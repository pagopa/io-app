/* eslint-disable functional/immutable-data -- config plugins edit the parsed native files in place */
import {
  type ConfigPlugin,
  IOSConfig,
  withAppDelegate,
  withDangerousMod
} from "expo/config-plugins";
import fs from "fs";
import path from "path";

import { insertOnce } from "./utils";

const FILE_NAME = "AppDelegate.swift";
const FACTORY_CONFIGURATION = `  let reactNativeFactoryModuleName = "IO"
private var backgroundLaunchOptions: [UIApplication.LaunchOptionsKey: Any]?
`;

const BACKGROUND_START = `  // With scenes, .background during didFinishLaunching does not identify a background launch.
  // Start without a scene only when iOS actually delivers background work.
  public override func application(
    _ application: UIApplication,
    didReceiveRemoteNotification userInfo: [AnyHashable: Any],
    fetchCompletionHandler completionHandler: @escaping (UIBackgroundFetchResult) -> Void
  ) {
    startReactNativeForBackgroundWork()
    super.application(application, didReceiveRemoteNotification: userInfo, fetchCompletionHandler: completionHandler)
  }

  public override func application(
    _ application: UIApplication,
    performFetchWithCompletionHandler completionHandler: @escaping (UIBackgroundFetchResult) -> Void
  ) {
    startReactNativeForBackgroundWork()
    super.application(application, performFetchWithCompletionHandler: completionHandler)
  }

  public override func application(
    _ application: UIApplication,
    handleEventsForBackgroundURLSession identifier: String,
    completionHandler: @escaping () -> Void
  ) {
    startReactNativeForBackgroundWork()
    super.application(application, handleEventsForBackgroundURLSession: identifier, completionHandler: completionHandler)
  }

  private func startReactNativeForBackgroundWork() {
    guard window == nil else {
      return
    }
    guard let factory = reactNativeFactory else {
      preconditionFailure("React Native factory must be configured before starting")
    }

    let window = UIWindow(frame: .zero)
    self.window = window
    factory.startReactNative(
      withModuleName: reactNativeFactoryModuleName,
      in: window,
      launchOptions: backgroundLaunchOptions
    )
    backgroundLaunchOptions = nil
  }
`;

const REUSE_BACKGROUND_WINDOW = `
  override func scene(
    _ scene: UIScene,
    willConnectTo session: UISceneSession,
    options connectionOptions: UIScene.ConnectionOptions
  ) {
    guard
      let windowScene = scene as? UIWindowScene,
      let appDelegate = UIApplication.shared.delegate as? AppDelegate,
      let backgroundWindow = appDelegate.window,
      backgroundWindow.windowScene == nil
    else {
      super.scene(scene, willConnectTo: session, options: connectionOptions)
      return
    }

    backgroundWindow.windowScene = windowScene
    backgroundWindow.frame = windowScene.coordinateSpace.bounds
    window = backgroundWindow
    backgroundWindow.makeKeyAndVisible()
    self.scene(scene, openURLContexts: connectionOptions.urlContexts)
    connectionOptions.userActivities.forEach { self.scene(scene, continue: $0) }
    if let shortcutItem = connectionOptions.shortcutItem {
      self.windowScene(windowScene, performActionFor: shortcutItem) { _ in }
    }
  }
`;

const editAppDelegate = (contents: string): string => {
  const steps: ReadonlyArray<(source: string) => string> = [
    source =>
      insertOnce(source, {
        anchor: "  var reactNativeFactory: RCTReactNativeFactory?\n",
        fileName: FILE_NAME,
        marker: "let reactNativeFactoryModuleName",
        position: "after",
        snippet: FACTORY_CONFIGURATION
      }),
    source =>
      insertOnce(source, {
        anchor: "    reactNativeFactory = factory\n",
        fileName: FILE_NAME,
        marker: "backgroundLaunchOptions = launchOptions",
        position: "after",
        snippet: "    backgroundLaunchOptions = launchOptions\n"
      }),
    source =>
      insertOnce(source, {
        anchor: "\n}\n\nclass ReactNativeDelegate:",
        fileName: FILE_NAME,
        marker: "func startReactNativeForBackgroundWork()",
        position: "before",
        snippet: `\n\n${BACKGROUND_START.trimEnd()}`
      })
  ];
  return steps.reduce((source, step) => step(source), contents);
};

/**
 * Registers the "IO" JS component, defers the React Native start until a scene
 * connects or background work arrives. Expo handles scene events and links; a
 * scene connecting after background work reuses the already-started window.
 */
const withIosAppDelegate: ConfigPlugin = config => {
  const withDelegate = withAppDelegate(config, delegateConfig => {
    if (delegateConfig.modResults.language !== "swift") {
      throw new Error("[io-app config plugin] Expected a Swift AppDelegate");
    }
    delegateConfig.modResults.contents = editAppDelegate(
      delegateConfig.modResults.contents
    );
    return delegateConfig;
  });

  return withDangerousMod(withDelegate, [
    "ios",
    modConfig => {
      const fileName = "SceneDelegate.swift";
      const appDelegatePath = IOSConfig.Paths.getAppDelegateFilePath(
        modConfig.modRequest.projectRoot
      );
      const delegatePath = path.join(path.dirname(appDelegatePath), fileName);
      const source = fs.readFileSync(delegatePath, "utf8");
      const withUIKit = insertOnce(source, {
        anchor: "internal import Expo\n",
        marker: "import UIKit",
        position: "after",
        snippet: "import UIKit\n",
        fileName
      });
      const withBackgroundWindow = insertOnce(withUIKit, {
        anchor: "class SceneDelegate: ExpoAppSceneDelegate {\n",
        marker: "let backgroundWindow",
        position: "after",
        snippet: REUSE_BACKGROUND_WINDOW,
        fileName
      });
      fs.writeFileSync(delegatePath, withBackgroundWindow);
      return modConfig;
    }
  ]);
};

export default withIosAppDelegate;
