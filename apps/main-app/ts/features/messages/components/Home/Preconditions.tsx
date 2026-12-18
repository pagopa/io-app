import { useLinkTo } from "@react-navigation/native";
import { useCallback, useEffect, useState } from "react";
import { Keyboard } from "react-native";

import { useIONavigation } from "../../../../navigation/params/AppParamsList";
import {
  useIODispatch,
  useIOSelector,
  useIOStore
} from "../../../../store/hooks";
import { useIOBottomSheetModal } from "../../../../utils/hooks/bottomSheet";
import { trackDisclaimerOpened } from "../../analytics";
import { MESSAGES_ROUTES } from "../../navigation/routes";
import {
  idlePreconditionStatusAction,
  retrievingDataPreconditionStatusAction,
  toIdlePayload,
  toRetrievingDataPayload,
  toUpdateRequiredPayload,
  updateRequiredPreconditionStatusAction
} from "../../store/actions/preconditions";
import {
  messageRequiresAppUpdateSelector,
  preconditionsCategoryTagSelector,
  preconditionsRequireAppUpdateSelector,
  shouldPresentPreconditionsBottomSheetSelector
} from "../../store/reducers/messagePrecondition";
import { PreconditionsContent } from "./PreconditionsContent";
import { PreconditionsFooter } from "./PreconditionsFooter";
import { PreconditionsTitle } from "./PreconditionsTitle";

export const Preconditions = () => {
  const [footerHeight, setFooterHeight] = useState<number>(0);
  const navigation = useIONavigation();
  const linkTo = useLinkTo();
  const dispatch = useIODispatch();
  const store = useIOStore();
  const onDismissCallback = useCallback(() => {
    dispatch(idlePreconditionStatusAction(toIdlePayload()));
  }, [dispatch]);
  const onNavigationCallback = useCallback(
    (messageId: string) => {
      navigation.navigate(MESSAGES_ROUTES.MESSAGES_NAVIGATOR, {
        screen: MESSAGES_ROUTES.MESSAGE_ROUTER,
        params: {
          messageId,
          fromNotification: false
        }
      });
    },
    [navigation]
  );
  const modal = useIOBottomSheetModal({
    snapPoint: [550],
    title: <PreconditionsTitle />,
    component: (
      <PreconditionsContent footerHeight={footerHeight} linkTo={linkTo} />
    ),
    footer: (
      <PreconditionsFooter
        onDismiss={() => modal.dismiss()}
        onFooterHeightAvailable={setFooterHeight}
        onNavigation={onNavigationCallback}
      />
    ),
    onDismiss: onDismissCallback
  });
  const shouldPresentBottomSheet = useIOSelector(
    shouldPresentPreconditionsBottomSheetSelector
  );

  useEffect(() => {
    if (shouldPresentBottomSheet) {
      const state = store.getState();
      const categoryTag = preconditionsCategoryTagSelector(state);
      // The message details update request is not a disclaimer, so
      // it should not be tracked as such
      if (
        categoryTag !== undefined &&
        !messageRequiresAppUpdateSelector(state, categoryTag)
      ) {
        trackDisclaimerOpened(categoryTag);
      }
      // Preconditions shown while searching messages should dismiss the keyboard
      Keyboard.dismiss();
      modal.present();

      const requiresAppUpdate = preconditionsRequireAppUpdateSelector(state);
      if (requiresAppUpdate) {
        dispatch(
          updateRequiredPreconditionStatusAction(toUpdateRequiredPayload())
        );
      } else {
        dispatch(
          retrievingDataPreconditionStatusAction(toRetrievingDataPayload())
        );
      }
    }
  }, [dispatch, modal, shouldPresentBottomSheet, store]);
  return modal.bottomSheet;
};
