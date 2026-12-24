import {
  Alert,
  Body,
  LoadingSpinner,
  TextInputPassword,
  TextInputValidation,
  VSpacer
} from "@io-app/design-system";
import { useFocusEffect } from "@react-navigation/native";
import I18n from "i18next";
import { useCallback, useState } from "react";
import { View } from "react-native";

import { IoScrollView } from "../../../../components/ui/IoScrollView";
import { useHeaderSecondLevel } from "../../../../hooks/useHeaderSecondLevel";
import { useIODispatch, useIOSelector } from "../../../../store/hooks";
import { isMixpanelEnabled } from "../../../../store/reducers/persistedPreferences";
import { getAppVersion } from "../../../../utils/appVersion";
import { convertUnknownToError } from "../../../../utils/errors";
import { regenerateEphemeralKey } from "../../../lollipop";
import { ephemeralKeyTagSelector } from "../../../lollipop/store/reducers/lollipop";
import { testLoginCleanUp, testLoginRequest } from "../../common/store/actions";
import {
  FISCAL_CODE_REGEX,
  PasswordLogin,
  PasswordLoginSchema
} from "../api/types";
import { testLoginSelector } from "../store/reducers/testLogin";

const checkUsernameValid = (username: string): boolean =>
  FISCAL_CODE_REGEX.test(username);

const VersionView = () => (
  <View
    style={{ flex: 1, flexDirection: "row", justifyContent: "space-between" }}
    testID="appVersionView"
  >
    <Body>{I18n.t("profile.main.appVersion")}</Body>
    <Body numberOfLines={1} testID="appVersion" weight="Semibold">
      {getAppVersion()}
    </Body>
  </View>
);

const LoadingView = () => (
  <View style={{ flex: 1 }}>
    <VSpacer size={40} />
    <LoadingSpinner
      accessibilityHint={I18n.t("global.accessibility.activityIndicator.hint")}
      accessibilityLabel={I18n.t(
        "global.accessibility.activityIndicator.label"
      )}
      size={48}
      testID={"activityIndicator"}
    />
    <VSpacer size={40} />
  </View>
);

const ErrorView = (content: string) => (
  <View style={{ flex: 1 }} testID="errorView">
    <VSpacer size={16} />
    <Alert content={content} variant="error" />
    <VSpacer size={16} />
  </View>
);

const SuccessfulView = () => (
  <View style={{ flex: 1 }} testID="successView">
    <VSpacer size={16} />
    {/* eslint-disable-next-line i18next/no-literal-string -- developer-only screen */}
    <Alert content={"Success"} variant="success" />
    <VSpacer size={16} />
  </View>
);

const isConfirmButtonDisabled = (
  username: string,
  password: string,
  isLoading: boolean
) => password.length === 0 || !checkUsernameValid(username) || isLoading;

const isUsernameFieldValid = (username: string) =>
  username.length > 0 ? checkUsernameValid(username) : false;

const TestAuthenticationScreen = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const loginState = useIOSelector(testLoginSelector);
  const dispatch = useIODispatch();
  const isLoading = loginState.kind === "requested";
  const isError = loginState.kind === "failed";
  const isSuccessful = loginState.kind === "succedeed";
  const ephemeralKeyTag = useIOSelector(ephemeralKeyTagSelector);
  const mixpanelEnabled = useIOSelector(isMixpanelEnabled);

  const requestLogin = useCallback(
    (passwordLogin: PasswordLogin) => dispatch(testLoginRequest(passwordLogin)),
    [dispatch]
  );
  const cleanUpLogin = useCallback(
    () => dispatch(testLoginCleanUp()),
    [dispatch]
  );

  useFocusEffect(useCallback(() => cleanUpLogin, [cleanUpLogin]));

  const handlePressLoginButton = useCallback(async () => {
    try {
      await regenerateEphemeralKey(ephemeralKeyTag, mixpanelEnabled, dispatch);
    } catch (error) {
      // eslint-disable-next-line no-console
      console.error(convertUnknownToError(error));
      return undefined;
    }

    const passwordLogin = PasswordLoginSchema.safeParse({
      username,
      password
    });
    if (!passwordLogin.success) {
      // eslint-disable-next-line no-console
      console.error(passwordLogin.error);
      return undefined;
    }

    return requestLogin(passwordLogin.data);
  }, [
    ephemeralKeyTag,
    mixpanelEnabled,
    requestLogin,
    dispatch,
    username,
    password
  ]);

  useHeaderSecondLevel({
    title: "Test login"
  });

  return (
    <IoScrollView
      actions={{
        type: "SingleButton",
        primary: {
          label: I18n.t("global.buttons.confirm"),
          accessibilityLabel: I18n.t("global.buttons.confirm"),
          disabled: isConfirmButtonDisabled(username, password, isLoading),
          onPress: () => void handlePressLoginButton(),
          testID: "confirmButton"
        }
      }}
    >
      <TextInputValidation
        disabled={isLoading}
        errorMessage={`${I18n.t("global.username")} is invalid`}
        icon="profile"
        onChangeText={setUsername}
        onValidate={isUsernameFieldValid}
        placeholder={I18n.t("global.username")}
        testID={"usernameInput"}
        textInputProps={{
          inputMode: "text",
          returnKeyType: "done"
        }}
        value={username}
      />
      <VSpacer size={16} />
      <TextInputPassword
        buttonAccessibilityLabel={I18n.t(
          "global.accessibility.togglePasswordVisibility"
        )}
        disabled={isLoading}
        icon="locked"
        onChangeText={setPassword}
        placeholder={I18n.t("global.password")}
        testID={"passwordInput"}
        textInputProps={{
          returnKeyType: "done"
        }}
        value={password}
      />
      <VSpacer size={16} />
      <VersionView />
      {isLoading && <LoadingView />}
      {isError && ErrorView(loginState.errorMessage)}
      {isSuccessful && SuccessfulView()}
    </IoScrollView>
  );
};

export default TestAuthenticationScreen;
