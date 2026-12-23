require "fileutils"
require "json"
require "pathname"
require "xcodeproj"

project_path, app_name, bundle_identifier, version, build_number, device_family, light_icon, dark_icon = ARGV
project = Xcodeproj::Project.open(project_path)
target_name = "PaymentLiveActivity"
catalog_name = "PaymentLiveActivityAssets.xcassets"
catalog = Pathname.new(project_path).dirname.join(catalog_name)
icon_set = catalog.join("PaymentAppIcon.imageset")
FileUtils.mkdir_p(icon_set)
info_metadata = { author: "xcode", version: 1 }
catalog.join("Contents.json").write(JSON.generate(info: info_metadata))

# ActivityKit needs the artwork at its presentation size, not the 1024px launcher size.
icon_pixels = 30 * 3
images = { light: light_icon, dark: dark_icon }.map do |appearance, source|
  filename = "#{appearance}.png"
  unless system("sips", "-z", icon_pixels.to_s, icon_pixels.to_s, source, "--out", icon_set.join(filename).to_s, out: File::NULL)
    raise "Could not resize the #{appearance} app icon for the payment Live Activity"
  end
  image = { filename: filename, idiom: "universal", scale: "3x" }
  image[:appearances] = [{ appearance: "luminosity", value: "dark" }] if appearance == :dark
  image
end
icon_set.join("Contents.json").write(JSON.generate(images: images, info: info_metadata))

widget = project.targets.find { |target| target.name == target_name }
catalog_reference = project.main_group.files.find { |file| file.path == catalog_name } ||
  project.main_group.new_file(catalog_name)
if widget
  widget.resources_build_phase.add_file_reference(catalog_reference, true)
  project.save
  exit
end

app = project.targets.find { |target| target.name == app_name }
raise "App target #{app_name} not found" unless app

sources = Pathname.new(__dir__).join("../modules/payment-live-activity/ios").realpath
group_path = sources.relative_path_from(Pathname.new(project_path).dirname)
group = project.main_group.new_group(target_name, group_path.to_s)

widget = project.new_target(:app_extension, target_name, :ios, "16.4")
widget.add_file_references(%w[PaymentActivityAttributes.swift PaymentLiveActivityWidget.swift].map do |name|
  group.new_file(name)
end)
info = group.new_file("PaymentLiveActivity-Info.plist")
widget.resources_build_phase.add_file_reference(catalog_reference)

widget.build_configurations.each do |config|
  app_config = app.build_configurations.find { |candidate| candidate.name == config.name }
  raise "App build configuration #{config.name} not found" unless app_config

  settings = config.build_settings
  app_settings = app_config.build_settings
  settings["APPLICATION_EXTENSION_API_ONLY"] = "YES"
  settings["CURRENT_PROJECT_VERSION"] = build_number
  settings["INFOPLIST_FILE"] = info.real_path.relative_path_from(Pathname.new(project_path).dirname).to_s
  settings["MARKETING_VERSION"] = version
  settings["PRODUCT_BUNDLE_IDENTIFIER"] = "#{bundle_identifier}.PaymentLiveActivity"
  settings["PRODUCT_NAME"] = target_name
  settings["SKIP_INSTALL"] = "YES"
  settings["SWIFT_VERSION"] = "5.0"
  settings["TARGETED_DEVICE_FAMILY"] = device_family
  settings["DEVELOPMENT_TEAM"] = app_settings["DEVELOPMENT_TEAM"] if app_settings.key?("DEVELOPMENT_TEAM")
end

app.add_dependency(widget)
embed = app.new_copy_files_build_phase("Embed Payment Live Activity")
embed.symbol_dst_subfolder_spec = :plug_ins
embed.add_file_reference(widget.product_reference).settings = { "ATTRIBUTES" => ["RemoveHeadersOnCopy"] }
project.save
