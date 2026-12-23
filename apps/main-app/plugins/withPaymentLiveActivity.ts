import { execFileSync } from "child_process";
import {
  AndroidConfig,
  type ConfigPlugin,
  withDangerousMod,
  withInfoPlist
} from "expo/config-plugins";
import path from "path";

const withPaymentLiveActivity: ConfigPlugin = appConfig => {
  const withPermission = AndroidConfig.Permissions.withPermissions(appConfig, [
    "android.permission.POST_PROMOTED_NOTIFICATIONS"
  ]);
  const withActivitySupport = withInfoPlist(withPermission, config => ({
    ...config,
    modResults: {
      ...config.modResults,
      NSSupportsLiveActivities: true
    }
  }));
  return withDangerousMod(withActivitySupport, [
    "ios",
    config => {
      const { projectRoot, platformProjectRoot, projectName } =
        config.modRequest;
      const { bundleIdentifier, buildNumber, icon, supportsTablet } =
        config.ios ?? {};
      const lightIcon = typeof icon === "string" ? icon : icon?.light;
      const darkIcon = typeof icon === "string" ? icon : icon?.dark;
      if (
        !projectName ||
        !bundleIdentifier ||
        !buildNumber ||
        !config.version ||
        !lightIcon
      ) {
        throw new Error(
          "Missing iOS project configuration for the payment Live Activity"
        );
      }

      execFileSync(
        "bundle",
        [
          "exec",
          "ruby",
          path.join(projectRoot, "plugins", "addPaymentLiveActivityTarget.rb"),
          path.join(platformProjectRoot, `${projectName}.xcodeproj`),
          projectName,
          bundleIdentifier,
          config.version,
          buildNumber,
          supportsTablet ? "1,2" : "1",
          path.resolve(projectRoot, lightIcon),
          path.resolve(projectRoot, darkIcon ?? lightIcon)
        ],
        { cwd: projectRoot, stdio: "inherit" }
      );
      return config;
    }
  ]);
};

export default withPaymentLiveActivity;
