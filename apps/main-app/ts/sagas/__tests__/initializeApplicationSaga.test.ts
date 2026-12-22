import { VersionInfo } from "@io-app/api-types/generated/definitions/content/VersionInfo";
import { createMockTask } from "@redux-saga/testing-utils";
import * as O from "fp-ts/lib/Option";
import { testSaga } from "redux-saga-test-plan";

import {
  isAppSupportedSelector,
  versionInfoDataSelector
} from "../../common/versionInfo/store/reducers/versionInfo";
import { apiUrlPrefix } from "../../config";
import { createAuthenticatedSessionManagerClient } from "../../features/authentication/common/api";
import { checkSession } from "../../features/authentication/common/saga/watchCheckSessionSaga";
import { watchForceLogoutSaga } from "../../features/authentication/common/saga/watchForceLogoutSaga";
import { sessionExpired } from "../../features/authentication/common/store/actions";
import {
  sessionInfoSelector,
  sessionTokenSelector
} from "../../features/authentication/common/store/selectors";
import {
  SESSION_MANAGER_BASE_PATHS,
  sessionManagerBasePathSelector
} from "../../features/authentication/common/store/selectors/loginConfig";
import { refreshSessionToken } from "../../features/authentication/fastLogin/store/actions/tokenRefreshActions";
import { isFastLoginEnabledSelector } from "../../features/authentication/fastLogin/store/selectors";
import { shouldTrackLevelSecurityMismatchSaga } from "../../features/authentication/login/cie/sagas/trackLevelSecuritySaga";
import { userFromSuccessLoginSelector } from "../../features/authentication/loginInfo/store/selectors";
import { navigateAfterFinishedFciActiveSessionLoginFlowSaga } from "../../features/fci/saga";
import {
  shouldExitForOfflineAccess,
  watchSessionRefreshInOfflineSaga
} from "../../features/ingress/saga";
import { isBlockingScreenSelector } from "../../features/ingress/store/selectors";
import { watchItwSaga } from "../../features/itwallet/common/saga";
import { checkPublicKeyAndBlockIfNeeded } from "../../features/lollipop/navigation";
import {
  checkLollipopSessionAssertionAndInvalidateIfNeeded,
  generateLollipopKeySaga,
  getKeyInfo
} from "../../features/lollipop/saga";
import { lollipopPublicKeySelector } from "../../features/lollipop/store/reducers/lollipop";
import { notificationPermissionsListener } from "../../features/pushNotifications/sagas/notificationPermissionsListener";
import {
  loadProfile,
  watchProfile,
  watchProfileUpsertRequestsSaga
} from "../../features/settings/common/sagas/profile";
import { handleApplicationStartupTransientError } from "../../features/startup/sagas";
import { formatRequestedTokenString } from "../../features/zendesk/utils";
import { startApplicationInitialization } from "../../store/actions/application";
import { remoteConfigSelector } from "../../store/reducers/backendStatus/remoteConfig";
import { startupTransientErrorInitialState } from "../../store/reducers/startup";
import { trackKeychainFailures } from "../../utils/analytics";
import { previousInstallationDataDeleteSaga } from "../installation";
import {
  initMixpanel,
  watchForActionsDifferentFromRequestLogoutThatMustResetMixpanel
} from "../mixpanel";
import {
  initializeApplicationSaga,
  testWaitForNavigatorServiceInitialization
} from "../startup";
import { checkAppHistoryVersionSaga } from "../startup/appVersionHistorySaga";
import { loadRemoteLocalesSaga } from "../startup/loadRemoteLocalesSaga";

const aSessionToken = "mock-session-token";
const aRemoteLocalesTask = createMockTask();
const aSessionInfo = {
  spidLevel: "https://www.spid.gov.it/SpidL2",
  walletToken: "wallet_token",
  bpdToken: "bpd_token"
};
const anEmptySessionInfo = {
  spidLevel: "https://www.spid.gov.it/SpidL2"
};
const aPublicKey = O.some({
  crv: "P_256",
  kty: "EC",
  x: "nDbpq45jXUKfWxodyvec3F1e+r0oTSqhakbauVmB59Y=",
  y: "CtI6Cozk4O5OJ4Q6WyjiUw9/K6TyU0aDdssd25YHZxg="
});
const aVersionInfo: VersionInfo = {
  min_app_version: {
    android: "1.0.0",
    ios: "1.0.0"
  },
  latest_released_app_version: {
    android: "6.0.0",
    ios: "6.0.0"
  },
  rollout_app_version: {
    android: "6.0.0",
    ios: "6.0.0"
  }
};

jest.mock("react-native-background-timer", () => ({
  startTimer: jest.fn()
}));

jest.mock("expo-sharing", () => ({
  shareAsync: jest.fn()
}));

jest.mock("../../api/IdentityClientManager");
jest.mock("../../api/CommunicationClientManager");

// jest.requireMock returns the same module instance that Jest injects when the
// saga imports these paths, so mock client references are identical at runtime.
const { mockIdentityClient } = jest.requireMock(
  "../../api/IdentityClientManager"
);

const mockSessionManagerClient = {
  getSessionState: jest.fn(),
  logout: jest.fn()
};

jest.mock("../../features/authentication/common/api", () => ({
  ...jest.requireActual("../../features/authentication/common/api"),
  createAuthenticatedSessionManagerClient: jest.fn(
    () => mockSessionManagerClient
  )
}));

describe("initializeApplicationSaga", () => {
  it("should call handleTransientError if check session response is 200 but session is none", () => {
    testSaga(initializeApplicationSaga)
      .next()
      .call(checkAppHistoryVersionSaga)
      .next()
      .call(initMixpanel)
      .next()
      .call(testWaitForNavigatorServiceInitialization!)
      .next()
      .call(previousInstallationDataDeleteSaga)
      .next()
      .next()
      .next()
      .fork(notificationPermissionsListener)
      .next()
      .next(generateLollipopKeySaga)
      .call(checkPublicKeyAndBlockIfNeeded) // is device unsupported?
      .next(false) // the device is supported
      .fork(watchItwSaga)
      .next()
      .call(shouldExitForOfflineAccess)
      .next()
      .fork(watchSessionRefreshInOfflineSaga)
      .next()
      .fork(loadRemoteLocalesSaga)
      .next(aRemoteLocalesTask)
      .select(remoteConfigSelector)
      .next(O.some({}))
      .select(versionInfoDataSelector)
      .next(aVersionInfo)
      .select(isAppSupportedSelector)
      .next(true)
      .select(isBlockingScreenSelector)
      .next()
      .join(aRemoteLocalesTask)
      .next()
      .select(sessionTokenSelector)
      .next(aSessionToken)
      .next(trackKeychainFailures)
      .next(getKeyInfo)
      .call(getKeyInfo)
      .next()
      .fork(watchForceLogoutSaga)
      .next()
      .fork(watchForActionsDifferentFromRequestLogoutThatMustResetMixpanel)
      .next()
      .select(sessionManagerBasePathSelector)
      .next(SESSION_MANAGER_BASE_PATHS.V1)
      .next(200) // checkSession
      .next()
      .next()
      .next()
      .next()
      .next()
      .call(navigateAfterFinishedFciActiveSessionLoginFlowSaga, false)
      .next()
      .select(sessionInfoSelector)
      .next(undefined)
      .next(undefined) // loadSessionInformationSaga
      .next(handleApplicationStartupTransientError)
      .next(startupTransientErrorInitialState);
  });

  it("should dispatch sessionExpired if check session response is 401 & FastLogin disabled", () => {
    testSaga(initializeApplicationSaga)
      .next()
      .call(checkAppHistoryVersionSaga)
      .next()
      .call(initMixpanel)
      .next()
      .call(testWaitForNavigatorServiceInitialization!)
      .next()
      .call(previousInstallationDataDeleteSaga)
      .next()
      .next()
      .next()
      .fork(notificationPermissionsListener)
      .next()
      .next(generateLollipopKeySaga)
      .call(checkPublicKeyAndBlockIfNeeded) // is device unsupported?
      .next(false) // the device is supported
      .fork(watchItwSaga)
      .next()
      .call(shouldExitForOfflineAccess)
      .next()
      .fork(watchSessionRefreshInOfflineSaga)
      .next()
      .fork(loadRemoteLocalesSaga)
      .next(aRemoteLocalesTask)
      .select(remoteConfigSelector)
      .next(O.some({}))
      .select(versionInfoDataSelector)
      .next(aVersionInfo)
      .select(isAppSupportedSelector)
      .next(true)
      .select(isBlockingScreenSelector)
      .next()
      .join(aRemoteLocalesTask)
      .next()
      .select(sessionTokenSelector)
      .next(aSessionToken)
      .next(trackKeychainFailures)
      .next(getKeyInfo)
      .call(getKeyInfo)
      .next()
      .fork(watchForceLogoutSaga)
      .next()
      .fork(watchForActionsDifferentFromRequestLogoutThatMustResetMixpanel)
      .next()
      .select(sessionManagerBasePathSelector)
      .next(SESSION_MANAGER_BASE_PATHS.V2)
      .call(
        checkSession,
        mockSessionManagerClient.getSessionState,
        formatRequestedTokenString()
      )
      .next(401)
      .select(isFastLoginEnabledSelector)
      .next(false) // FastLogin FF
      .put(sessionExpired());

    expect(createAuthenticatedSessionManagerClient).toHaveBeenLastCalledWith(
      apiUrlPrefix,
      SESSION_MANAGER_BASE_PATHS.V2,
      aSessionToken
    );
  });

  it("should dispatch refreshTokenRequest if check session response is 401 & FastLogin enabled", () => {
    testSaga(initializeApplicationSaga)
      .next()
      .call(checkAppHistoryVersionSaga)
      .next()
      .call(initMixpanel)
      .next()
      .call(testWaitForNavigatorServiceInitialization!)
      .next()
      .call(previousInstallationDataDeleteSaga)
      .next()
      .next()
      .next()
      .fork(notificationPermissionsListener)
      .next()
      .next(generateLollipopKeySaga)
      .call(checkPublicKeyAndBlockIfNeeded) // is device unsupported?
      .next(false) // the device is supported
      .fork(watchItwSaga)
      .next()
      .call(shouldExitForOfflineAccess)
      .next()
      .fork(watchSessionRefreshInOfflineSaga)
      .next()
      .fork(loadRemoteLocalesSaga)
      .next(aRemoteLocalesTask)
      .select(remoteConfigSelector)
      .next(O.some({}))
      .select(versionInfoDataSelector)
      .next(aVersionInfo)
      .select(isAppSupportedSelector)
      .next(true)
      .select(isBlockingScreenSelector)
      .next()
      .join(aRemoteLocalesTask)
      .next()
      .select(sessionTokenSelector)
      .next(aSessionToken)
      .next(trackKeychainFailures)
      .next(getKeyInfo)
      .call(getKeyInfo)
      .next()
      .fork(watchForceLogoutSaga)
      .next()
      .fork(watchForActionsDifferentFromRequestLogoutThatMustResetMixpanel)
      .next()
      .select(sessionManagerBasePathSelector)
      .next(SESSION_MANAGER_BASE_PATHS.V1)
      .call(
        checkSession,
        mockSessionManagerClient.getSessionState,
        formatRequestedTokenString()
      )
      .next(401)
      .next(true) // FastLogin FF
      .put(
        refreshSessionToken.request({
          withUserInteraction: false,
          showIdentificationModalAtStartup: true,
          showLoader: false
        })
      );
  });

  it("should dispatch loadprofile if installation id response is 200 and session is still valid", () => {
    testSaga(initializeApplicationSaga)
      .next()
      .call(checkAppHistoryVersionSaga)
      .next()
      .call(initMixpanel)
      .next()
      .call(testWaitForNavigatorServiceInitialization!)
      .next()
      .call(previousInstallationDataDeleteSaga)
      .next()
      .next()
      .next()
      .fork(notificationPermissionsListener)
      .next()
      .next(generateLollipopKeySaga)
      .call(checkPublicKeyAndBlockIfNeeded) // is device unsupported?
      .next(false) // the device is supported
      .fork(watchItwSaga)
      .next()
      .call(shouldExitForOfflineAccess)
      .next()
      .fork(watchSessionRefreshInOfflineSaga)
      .next()
      .fork(loadRemoteLocalesSaga)
      .next(aRemoteLocalesTask)
      .select(remoteConfigSelector)
      .next(O.some({}))
      .select(versionInfoDataSelector)
      .next(aVersionInfo)
      .select(isAppSupportedSelector)
      .next(true)
      .select(isBlockingScreenSelector)
      .next()
      .join(aRemoteLocalesTask)
      .next()
      .select(sessionTokenSelector)
      .next(aSessionToken)
      .next(trackKeychainFailures)
      .next(getKeyInfo)
      .call(getKeyInfo)
      .next()
      .fork(watchForceLogoutSaga)
      .next()
      .fork(watchForActionsDifferentFromRequestLogoutThatMustResetMixpanel)
      .next()
      .select(sessionManagerBasePathSelector)
      .next(SESSION_MANAGER_BASE_PATHS.V1)
      .next(200) // check session
      .next()
      .next()
      .next()
      .next()
      .next()
      .call(navigateAfterFinishedFciActiveSessionLoginFlowSaga, false)
      .next()
      .select(sessionInfoSelector)
      .next(aSessionInfo)
      .select(userFromSuccessLoginSelector)
      .next()
      .select(lollipopPublicKeySelector)
      .next(aPublicKey)
      .call(
        checkLollipopSessionAssertionAndInvalidateIfNeeded,
        aPublicKey,
        aSessionInfo
      ) // assertionRef is valid?
      .next(true) // assertionRef is valid!
      .fork(watchProfileUpsertRequestsSaga, mockIdentityClient.updateProfile)
      .next()
      .fork(watchProfile, mockIdentityClient.startEmailValidationProcess)
      .next()
      .call(loadProfile, mockIdentityClient.getUserProfile);
  });

  it("should dispatch handleApplicationStartupTransientError if session information is none", () => {
    testSaga(initializeApplicationSaga)
      .next()
      .call(checkAppHistoryVersionSaga)
      .next()
      .call(initMixpanel)
      .next()
      .call(testWaitForNavigatorServiceInitialization!)
      .next()
      .call(previousInstallationDataDeleteSaga)
      .next()
      .next()
      .next()
      .fork(notificationPermissionsListener)
      .next()
      .next(generateLollipopKeySaga)
      .call(checkPublicKeyAndBlockIfNeeded) // is device unsupported?
      .next(false) // the device is supported
      .fork(watchItwSaga)
      .next()
      .call(shouldExitForOfflineAccess)
      .next()
      .fork(watchSessionRefreshInOfflineSaga)
      .next()
      .fork(loadRemoteLocalesSaga)
      .next(aRemoteLocalesTask)
      .select(remoteConfigSelector)
      .next(O.some({}))
      .select(versionInfoDataSelector)
      .next(aVersionInfo)
      .select(isAppSupportedSelector)
      .next(true)
      .select(isBlockingScreenSelector)
      .next()
      .join(aRemoteLocalesTask)
      .next()
      .select(sessionTokenSelector)
      .next(aSessionToken)
      .next(trackKeychainFailures)
      .next(getKeyInfo)
      .call(getKeyInfo)
      .next()
      .fork(watchForceLogoutSaga)
      .next()
      .fork(watchForActionsDifferentFromRequestLogoutThatMustResetMixpanel)
      .next()
      .select(sessionManagerBasePathSelector)
      .next(SESSION_MANAGER_BASE_PATHS.V1)
      .next(200) // check session
      .next()
      .next()
      .next()
      .next()
      .next()
      .call(navigateAfterFinishedFciActiveSessionLoginFlowSaga, false)
      .next()
      .select(sessionInfoSelector)
      .next(undefined)
      .next(undefined)
      .call(handleApplicationStartupTransientError, "GET_SESSION_DOWN");
  });

  it("should dispatch handleApplicationStartupTransientError if session information is some but walletToken and bpdToken are missing", () => {
    testSaga(initializeApplicationSaga)
      .next()
      .call(checkAppHistoryVersionSaga)
      .next()
      .call(initMixpanel)
      .next()
      .call(testWaitForNavigatorServiceInitialization!)
      .next()
      .call(previousInstallationDataDeleteSaga)
      .next()
      .next()
      .next()
      .fork(notificationPermissionsListener)
      .next()
      .next(generateLollipopKeySaga)
      .call(checkPublicKeyAndBlockIfNeeded) // is device unsupported?
      .next(false) // the device is supported
      .fork(watchItwSaga)
      .next()
      .call(shouldExitForOfflineAccess)
      .next()
      .fork(watchSessionRefreshInOfflineSaga)
      .next()
      .fork(loadRemoteLocalesSaga)
      .next(aRemoteLocalesTask)
      .select(remoteConfigSelector)
      .next(O.some({}))
      .select(versionInfoDataSelector)
      .next(aVersionInfo)
      .select(isAppSupportedSelector)
      .next(true)
      .select(isBlockingScreenSelector)
      .next()
      .join(aRemoteLocalesTask)
      .next()
      .select(sessionTokenSelector)
      .next(aSessionToken)
      .next(trackKeychainFailures)
      .next(getKeyInfo)
      .call(getKeyInfo)
      .next()
      .fork(watchForceLogoutSaga)
      .next()
      .fork(watchForActionsDifferentFromRequestLogoutThatMustResetMixpanel)
      .next()
      .select(sessionManagerBasePathSelector)
      .next(SESSION_MANAGER_BASE_PATHS.V1)
      .next(200) // check session
      .next()
      .next()
      .next()
      .next()
      .next()
      .call(navigateAfterFinishedFciActiveSessionLoginFlowSaga, false)
      .next()
      .select(sessionInfoSelector)
      .next(anEmptySessionInfo)
      .next(anEmptySessionInfo)
      .call(handleApplicationStartupTransientError, "GET_SESSION_DOWN");
  });

  it("should resume FCI signature flow after successful L3 active session login", () => {
    const startupAction = startApplicationInitialization({
      handleSessionExpiration: false,
      showIdentificationModalAtStartup: false,
      isActiveLoginSuccess: true
    });

    testSaga(initializeApplicationSaga, startupAction)
      .next()
      .call(checkAppHistoryVersionSaga)
      .next()
      .call(initMixpanel)
      .next()
      .call(testWaitForNavigatorServiceInitialization!)
      .next()
      .call(previousInstallationDataDeleteSaga)
      .next()
      .next()
      .next()
      .fork(notificationPermissionsListener)
      .next()
      .next(generateLollipopKeySaga)
      .call(checkPublicKeyAndBlockIfNeeded)
      .next(false) // the device is supported
      .fork(watchItwSaga)
      .next()
      .call(shouldExitForOfflineAccess)
      .next()
      .fork(watchSessionRefreshInOfflineSaga)
      .next()
      .fork(loadRemoteLocalesSaga)
      .next(aRemoteLocalesTask)
      .select(remoteConfigSelector)
      .next(O.some({}))
      .select(versionInfoDataSelector)
      .next(aVersionInfo)
      .select(isAppSupportedSelector)
      .next(true)
      .select(isBlockingScreenSelector)
      .next()
      .join(aRemoteLocalesTask)
      .next()
      .select(sessionTokenSelector)
      .next(aSessionToken)
      .next(trackKeychainFailures)
      .next(getKeyInfo)
      .call(getKeyInfo)
      .next()
      .fork(watchForceLogoutSaga)
      .next()
      .fork(watchForActionsDifferentFromRequestLogoutThatMustResetMixpanel)
      .next()
      .select(sessionManagerBasePathSelector)
      .next(SESSION_MANAGER_BASE_PATHS.V1)
      .next(200) // check session
      .next()
      .next()
      .next()
      .next()
      .next()
      // Simulating successful L3 active session login with ongoing FCI flow
      .call(navigateAfterFinishedFciActiveSessionLoginFlowSaga, true)
      .next()
      .select(sessionInfoSelector)
      .next(aSessionInfo)
      .select(userFromSuccessLoginSelector)
      .next()
      .call(shouldTrackLevelSecurityMismatchSaga, aSessionInfo, true)
      .next()
      .select(lollipopPublicKeySelector)
      .next(aPublicKey)
      .call(
        checkLollipopSessionAssertionAndInvalidateIfNeeded,
        aPublicKey,
        aSessionInfo
      )
      .next(true)
      .fork(watchProfileUpsertRequestsSaga, mockIdentityClient.updateProfile)
      .next()
      .fork(watchProfile, mockIdentityClient.startEmailValidationProcess)
      .next()
      .call(loadProfile, mockIdentityClient.getUserProfile);
  });
});
