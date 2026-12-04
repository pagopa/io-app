/**
 * A screen to guide the user to proper read the CIE
 *
 * TODO: isolate cie event listener as saga
 *
 * TODO: when 100% is reached, the animation end
 */
import {
  Body,
  ContentWrapper,
  H3,
  IOButton,
  IOPictograms,
  triggerHaptic,
  useIOColors,
  VSpacer
} from "@io-app/design-system";
import {
  CieError,
  CieErrorSchema,
  CieLogger,
  CieManager,
  isNfcError,
  NfcError,
  NfcEvent
} from "@io-app/expo-cie";
import { useFocusEffect } from "@react-navigation/native";
import I18n from "i18next";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  AccessibilityInfo,
  Platform,
  ScrollView,
  StyleSheet,
  View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { IOStackNavigationRouteProps } from "../../../../../navigation/params/AppParamsList";
import { useIODispatch, useIOSelector } from "../../../../../store/hooks";
import { assistanceToolConfigSelector } from "../../../../../store/reducers/backendStatus/remoteConfig";
import { isScreenReaderEnabledSelector } from "../../../../../store/reducers/preferences";
import { setAccessibilityFocus } from "../../../../../utils/accessibility";
import { isDevEnv } from "../../../../../utils/environment";
import { unknownToString } from "../../../../../utils/errors";
import { useOnFirstRender } from "../../../../../utils/hooks/useOnFirstRender";
import {
  assistanceToolRemoteConfig,
  handleSendAssistanceLog
} from "../../../../../utils/supportAssistance";
import {
  trackLoginCieCardReaderScreen,
  trackLoginCieCardReadingError,
  trackLoginCieCardReadingSuccess
} from "../../../common/analytics/cieAnalytics";
import { AuthenticationParamsList } from "../../../common/navigation/params/AuthenticationParamsList";
import { AUTHENTICATION_ROUTES } from "../../../common/navigation/routes";
import {
  accessibityTimeout,
  cieErrorMessagesMap,
  WAIT_TIMEOUT_NAVIGATION,
  WAIT_TIMEOUT_NAVIGATION_ACCESSIBILITY
} from "../../../common/utils/constants";
import { ReauthLoginType } from "../../../common/utils/index";
import CieCardReadingAnimation, {
  ReadingState
} from "../../../login/cie/components/CieCardReadingAnimation";
import { cieAuthenticationError } from "../../../login/cie/store/actions";
import { cieEnvSelector } from "../../../login/cie/store/selectors";
import { CieEnv } from "../../../login/cie/utils";
import { getCieIdpUrl } from "../../../login/cie/utils/endpoints";
import { getTextForState, TextForState } from "../../shared/utils";

export type ActiveSessionCieCardReaderScreenNavigationParams = {
  authorizationUri: string;
  ciePin: string;
  loginType: ReauthLoginType;
};

const IOS_ALERT_MESSAGES: ReadonlyArray<
  readonly [Parameters<typeof CieManager.setAlertMessage>[0], string]
> = [
  [
    "readingInstructions",
    I18n.t("authentication.cie.card.iosAlert.readingInstructions")
  ],
  ["moreTags", I18n.t("authentication.cie.card.iosAlert.moreTags")],
  [
    "readingInProgress",
    I18n.t("authentication.cie.card.iosAlert.readingInProgress")
  ],
  ["readingSuccess", I18n.t("authentication.cie.card.iosAlert.readingSuccess")],
  ["invalidCard", I18n.t("authentication.cie.card.iosAlert.invalidCard")],
  ["tagLost", I18n.t("authentication.cie.card.iosAlert.tagLost")],
  ["cardLocked", I18n.t("authentication.cie.card.iosAlert.cardLocked")],
  [
    "wrongPin1AttemptLeft",
    I18n.t("authentication.cie.card.iosAlert.wrongPin1AttemptLeft")
  ],
  [
    "wrongPin2AttemptLeft",
    I18n.t("authentication.cie.card.iosAlert.wrongPin2AttemptLeft")
  ],
  ["genericError", I18n.t("authentication.cie.card.iosAlert.genericError")]
];

const getPictogramName = (state: ReadingState): IOPictograms => {
  switch (state) {
    case ReadingState.completed:
      return "success";
    case ReadingState.error:
      return "empty";
    case ReadingState.reading:
    case ReadingState.waiting_card:
    default:
      return Platform.select({
        ios: "nfcScaniOS",
        default: "nfcScanAndroid"
      });
  }
};

type ActiveSessionLoginCieCardReaderScreenProps = IOStackNavigationRouteProps<
  AuthenticationParamsList,
  "CIE_CARD_READER_SCREEN_ACTIVE_SESSION_LOGIN"
>;

/** This screen shown while reading the card */
const ActiveSessionLoginCieCardReaderScreen = ({
  navigation,
  route
}: ActiveSessionLoginCieCardReaderScreenProps) => {
  const { authorizationUri, ciePin, loginType } = route.params;

  const colors = useIOColors();
  const dispatch = useIODispatch();

  const assistanceToolConfig = useIOSelector(assistanceToolConfigSelector);
  const cieEnv = useIOSelector(cieEnvSelector);
  const isScreenReaderEnabled = useIOSelector(isScreenReaderEnabledSelector);

  const [readingState, setReadingState] = useState<ReadingState>(
    ReadingState.waiting_card
  );

  // To avoid re-triggering effects, we keep a ref to the reading state for the success handler
  const readingStateRef = useRef(readingState);
  readingStateRef.current = readingState;

  const choosenTool = useMemo(
    () => assistanceToolRemoteConfig(assistanceToolConfig),
    [assistanceToolConfig]
  );

  const textState = useMemo<TextForState>(() => {
    switch (readingState) {
      case ReadingState.completed:
        return {
          title: I18n.t("authentication.cie.card.cieCardValid"),
          subtitle: "",
          content: isScreenReaderEnabled
            ? I18n.t("authentication.cie.card.cieCardValid")
            : ""
        };
      case ReadingState.error:
        return getTextForState(ReadingState.error);
      case ReadingState.reading:
        return {
          title: I18n.t("authentication.cie.card.readerCardTitle"),
          subtitle: "",
          content: I18n.t("authentication.cie.card.readerCardFooter")
        };
      default:
        // waiting_card
        return getTextForState(ReadingState.waiting_card);
    }
  }, [readingState, isScreenReaderEnabled]);

  useEffect(() => {
    if (textState.content) {
      AccessibilityInfo.announceForAccessibility(textState.content);
    }
  }, [textState.content]);

  const setError = useCallback(
    ({
      error,
      navigation: navAction
    }: {
      error: CieError | NfcError;
      navigation?: () => void;
    }) => {
      trackLoginCieCardReadingError(loginType);

      const { reason, cieDescription } = isNfcError(error)
        ? {
            reason: error.name,
            cieDescription:
              error.message ?? cieErrorMessagesMap[error.name] ?? ""
          }
        : {
            reason: error.code,
            cieDescription: error.message
          };

      handleSendAssistanceLog(choosenTool, reason);

      dispatch(
        cieAuthenticationError({
          reason,
          cieDescription,
          flow: loginType
        })
      );

      setReadingState(ReadingState.error);
      triggerHaptic("notificationError");
      navAction?.();
    },
    [dispatch, loginType, choosenTool]
  );

  const handleCieSuccess = useCallback(
    (cieConsentUri: string) => {
      setReadingState(ReadingState.completed);

      handleSendAssistanceLog(choosenTool, "authentication SUCCESS");
      void trackLoginCieCardReadingSuccess(loginType);

      setTimeout(
        () =>
          navigation.replace(
            AUTHENTICATION_ROUTES.CIE_CONSENT_DATA_USAGE_ACTIVE_SESSION_LOGIN,
            { cieConsentUri, loginType }
          ),
        isScreenReaderEnabled
          ? WAIT_TIMEOUT_NAVIGATION_ACCESSIBILITY
          : WAIT_TIMEOUT_NAVIGATION
      );
    },
    [choosenTool, navigation, isScreenReaderEnabled, loginType]
  );

  const handleCieEvent = useCallback(
    (event: NfcEvent) => {
      // Once in error, ignore late SDK events so they don't overwrite the error state.
      // A new reading resets the state via startCie.
      setReadingState(prev =>
        prev === ReadingState.error ? prev : ReadingState.reading
      );
      handleSendAssistanceLog(choosenTool, event.name);

      if (event.name === "ON_TAG_DISCOVERED") {
        triggerHaptic("impactLight");
      }
    },
    [choosenTool]
  );

  const handleCieError = useCallback(
    (error: NfcError) => {
      CieManager.stopReading().catch(() => {
        // Ignore errors on stop reading
      });
      // iOS only: the user dismissed the native NFC sheet.
      // Stay on the reading screen.
      if (error.name === "CANCELLED_BY_USER") {
        return;
      }

      switch (error.name) {
        case "APDU_ERROR":
          setError({
            error,
            navigation: () =>
              navigation.replace(
                AUTHENTICATION_ROUTES.CIE_EXTENDED_APDU_NOT_SUPPORTED_SCREEN
              )
          });
          break;
        case "AUTHENTICATION_ERROR":
        case "GENERIC_ERROR":
        case "NO_INTERNET_CONNECTION":
          setError({
            error,
            navigation: () =>
              navigation.replace(AUTHENTICATION_ROUTES.CIE_UNEXPECTED_ERROR)
          });
          break;
        // The card is temporarily locked. Unlock is available by CieID app
        case "CARD_BLOCKED":
        case "WRONG_PIN":
          setError({
            error,
            navigation: () =>
              navigation.replace(AUTHENTICATION_ROUTES.CIE_WRONG_PIN_SCREEN, {
                remainingCount:
                  error.name === "WRONG_PIN" ? error.attemptsLeft : 0
              })
          });
          break;
        // CIE is Expired or Revoked
        case "CERTIFICATE_EXPIRED":
        case "CERTIFICATE_REVOKED":
          setError({
            error,
            navigation: () =>
              navigation.replace(AUTHENTICATION_ROUTES.CIE_EXPIRED_SCREEN)
          });
          break;
        case "NOT_A_CIE":
          setError({
            error,
            navigation: () =>
              navigation.replace(AUTHENTICATION_ROUTES.CIE_WRONG_CARD_SCREEN)
          });
          break;
        case "TAG_LOST":
          setError({
            error
          });
          break;
      }
    },
    [navigation, setError]
  );

  const startCie = useCallback(
    async (env: CieEnv) => {
      setReadingState(ReadingState.waiting_card);

      if (Platform.OS === "ios") {
        CieLogger.setLogMode(isDevEnv ? "FILE" : "DISABLED");

        IOS_ALERT_MESSAGES.forEach(([key, message]) => {
          CieManager.setAlertMessage(key, message);
        });
      }
      CieManager.setCustomIdpUrl(getCieIdpUrl(env));

      try {
        await CieManager.startReading(ciePin, authorizationUri);
      } catch (e) {
        const parsed = CieErrorSchema.safeParse(e);
        const error: CieError = parsed.success
          ? parsed.data
          : {
              code: "ERR_UNEXPECTED",
              message: unknownToString(e)
            };
        setError({
          error,
          navigation: () =>
            navigation.replace(AUTHENTICATION_ROUTES.CIE_UNEXPECTED_ERROR)
        });
      }
    },
    [authorizationUri, ciePin, navigation, setError]
  );

  useOnFirstRender(() => {
    void trackLoginCieCardReaderScreen(loginType);
  });

  useEffect(() => {
    const cleanup = [
      CieManager.addListener("onEvent", handleCieEvent),
      CieManager.addListener("onError", handleCieError),
      CieManager.addListener("onSuccess", handleCieSuccess)
    ];

    void startCie(cieEnv);

    return () => {
      cleanup.forEach(remove => remove());
      CieManager.stopReading().catch(() => {
        // Ignore errors on stop listening NFC
      });
    };
    // Run once. Retry calls startCie directly and must not restart NFC.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const renderActions = () => {
    if (readingState === ReadingState.completed) {
      return null;
    }

    const shouldRenderRetry =
      Platform.OS === "ios" || readingState === ReadingState.error;

    return (
      <View style={{ alignItems: "center", gap: 24 }}>
        {shouldRenderRetry && (
          <View>
            <IOButton
              label={I18n.t("authentication.cie.nfc.retry")}
              onPress={() => void startCie(cieEnv)}
              variant="solid"
            />
          </View>
        )}
        <View>
          <IOButton
            label={I18n.t("global.buttons.close")}
            onPress={navigation.popToTop}
            variant="link"
          />
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <SafeAreaView style={{ flex: 1 }} testID="cie-card-reader-screen-test-id">
        <ScrollView
          centerContent={true}
          contentContainerStyle={styles.contentContainer}
        >
          <ContentWrapper>
            <CieCardReadingAnimation
              circleColor={colors.foreground.accent}
              pictogramName={getPictogramName(readingState)}
              readingState={readingState}
            />
            <VSpacer size={32} />
            <Title
              accessibilityLabel={
                textState.subtitle
                  ? `${textState.title}. ${textState.subtitle}`
                  : textState.title
              }
              text={textState.title}
            />
            <VSpacer size={8} />
            {textState.subtitle && (
              <Body style={styles.centerText}>{textState.subtitle}</Body>
            )}
            <VSpacer size={24} />
            {renderActions()}
          </ContentWrapper>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
};

const Title = (props: { accessibilityLabel: string; text: string }) => {
  const titleRef = useRef<View>(null);

  useFocusEffect(
    useCallback(() => {
      if (!titleRef.current && Platform.OS === "android") {
        setAccessibilityFocus(titleRef, accessibityTimeout);
      }
    }, [])
  );

  return (
    <View accessible ref={titleRef}>
      <H3 style={styles.centerText}>{props.text}</H3>
    </View>
  );
};

export default ActiveSessionLoginCieCardReaderScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  centerText: {
    textAlign: "center"
  },
  contentContainer: {
    flexGrow: 1,
    alignContent: "center",
    justifyContent: "center"
  }
});
