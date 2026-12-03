import {
  Body,
  FooterActions,
  useIOToast,
  VSpacer
} from "@io-app/design-system";
import { openAuthSessionAsync } from "expo-web-browser";
import I18n from "i18next";
import {
  createContext,
  PropsWithChildren,
  useContext,
  useEffect,
  useMemo,
  useState
} from "react";
import { Alert } from "react-native";

import { useIODispatch, useIOSelector } from "../../../store/hooks";
import {
  appFeedbackEnabledSelector,
  appFeedbackUriConfigSelector
} from "../../../store/reducers/backendStatus/remoteConfig";
import { useIOBottomSheetModal } from "../../../utils/hooks/bottomSheet";
import { isAndroid } from "../../../utils/platform";
import {
  appReviewNegativeFeedback,
  appReviewPositiveFeedback,
  TopicKeys
} from "../store/actions";
import { canAskFeedbackSelector } from "../store/selectors";
import { requestAppReview } from "../utils/storeReview";

type AppFeedbackContextType = {
  requestFeedback: (topic: TopicKeys) => void;
};

export const AppFeedbackContext = createContext<AppFeedbackContextType>({
  requestFeedback: () => null
});

export const AppFeedbackProvider = ({ children }: PropsWithChildren) => {
  const [topic, setTopic] = useState<TopicKeys | undefined>();
  const dispatch = useIODispatch();
  const { info } = useIOToast();
  const surveyUrl = useIOSelector(appFeedbackUriConfigSelector(topic));
  const appFeedbackEnabled = useIOSelector(appFeedbackEnabledSelector);
  const canAskFeedback = useIOSelector(canAskFeedbackSelector(topic));

  const { bottomSheet, present, dismiss } = useIOBottomSheetModal({
    title: I18n.t("appFeedback.bottomSheet.title"),
    component: (
      <>
        <Body>{I18n.t("appFeedback.bottomSheet.description")}</Body>
        <VSpacer size={32} />
        {isAndroid && <VSpacer size={32} />}
      </>
    ),
    footer: (
      <FooterActions
        actions={{
          type: "TwoButtons",
          primary: {
            label: I18n.t("appFeedback.bottomSheet.continue"),
            onPress: () => {
              if (surveyUrl) {
                void openAuthSessionAsync(surveyUrl, undefined, {
                  preferEphemeralSession: true
                });
              }
              setTopic(undefined);
              dismiss();
            }
          },
          secondary: {
            label: I18n.t("appFeedback.bottomSheet.discard"),
            onPress: () => {
              info(I18n.t("appFeedback.toast.negativeFeedback"));
              setTopic(undefined);
              dismiss();
            }
          }
        }}
      />
    )
  });

  useEffect(() => {
    if (topic === undefined) {
      return;
    }
    if (!canAskFeedback) {
      setTopic(undefined);
      return;
    }
    if (appFeedbackEnabled) {
      Alert.alert(
        I18n.t("appFeedback.alert.title"),
        I18n.t("appFeedback.alert.description"),
        [
          {
            text: I18n.t("appFeedback.alert.discard"),
            onPress: () => {
              dispatch(appReviewNegativeFeedback(topic));
              present();
            }
          },
          {
            text: I18n.t("appFeedback.alert.continue"),
            style: "default",
            onPress: () => {
              void requestAppReview();
              setTopic(undefined);
              dispatch(appReviewPositiveFeedback());
            }
          }
        ]
      );
    } else {
      void requestAppReview();
      setTopic(undefined);
    }
  }, [appFeedbackEnabled, canAskFeedback, dispatch, present, topic]);

  const contextValue = useMemo(
    () => ({ requestFeedback: setTopic }),
    [setTopic]
  );

  return (
    <AppFeedbackContext.Provider value={contextValue}>
      {children}
      {bottomSheet}
    </AppFeedbackContext.Provider>
  );
};

export const useAppFeedbackContext = () => useContext(AppFeedbackContext);
