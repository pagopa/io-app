Pod::Spec.new do |s|
  s.name = 'ExpoPaymentLiveActivity'
  s.version = '1.0.0'
  s.summary = 'Local prototype for the pending payment Live Activity'
  s.license = { :type => 'MIT' }
  s.author = 'PagoPA'
  s.homepage = 'https://github.com/pagopa/io-app'
  s.source = { :git => 'https://github.com/pagopa/io-app.git' }
  s.platform = :ios, '16.4'
  s.swift_version = '5.9'
  s.static_framework = true
  s.dependency 'ExpoModulesCore'
  s.source_files = 'PaymentActivityAttributes.swift', 'PaymentLiveActivityModule.swift'
end
