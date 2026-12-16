const { withPodfile } = require("@expo/config-plugins");

const marker =
  "# Build the vendored SDK before CocoaPods validates the local ExpoCie framework.";
const hook = `${marker}
pre_install do |_installer|
  cie_sdk_dir = File.expand_path("../../../libs/expo-cie/ios/CieSDK", __dir__)
  unless system("bash", ".build.sh", chdir: cie_sdk_dir)
    raise "Failed to build the local CIE SDK framework"
  end
end
`;

module.exports = function withCieSdkPodBuild(config) {
  return withPodfile(config, config => {
    const contents = config.modResults.contents;
    if (contents.includes(marker)) {
      return config;
    }

    const anchor = "prepare_react_native_project!";
    const anchorIndex = contents.indexOf(anchor);
    if (anchorIndex === -1) {
      throw new Error(`Could not find ${anchor} in the generated Podfile`);
    }

    const insertIndex = anchorIndex + anchor.length;
    config.modResults.contents =
      contents.slice(0, insertIndex) +
      `\n\n${hook}` +
      contents.slice(insertIndex);
    return config;
  });
};
