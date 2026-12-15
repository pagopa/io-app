import { useLinkTo } from "@react-navigation/native";
import { useCallback, useEffect, useState } from "react";
import { Keyboard } from "react-native";

import {
  useIODispatch,
  useIOSelector,
  useIOStore
} from "../../../../store/hooks";
import { useIOBottomSheetModal } from "../../../../utils/hooks/bottomSheet";
import { trackDisclaimerOpened } from "../../analytics";
import { useOpenMessage } from "../../hooks/useOpenMessage";
import {
  idlePreconditionStatusAction,
  retrievingDataPreconditionStatusAction,
  toIdlePayload,
  toRetrievingDataPayload,
  toUpdateRequiredPayload,
  updateRequiredPreconditionStatusAction
} from "../../store/actions/preconditions";
import {
  preconditionsCategoryTagSelector,
  preconditionsRequireAppUpdateSelector,
  shouldPresentPreconditionsBottomSheetSelector
} from "../../store/reducers/messagePrecondition";
import { PreconditionsContent } from "./PreconditionsContent";
import { PreconditionsFooter } from "./PreconditionsFooter";
import { PreconditionsTitle } from "./PreconditionsTitle";

export const Preconditions = () => {
  const [footerHeight, setFooterHeight] = useState<number>(0);
  const linkTo = useLinkTo();
  const dispatch = useIODispatch();
  const store = useIOStore();
  const onDismissCallback = useCallback(() => {
    dispatch(idlePreconditionStatusAction(toIdlePayload()));
  }, [dispatch]);
  const openMessage = useOpenMessage();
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
        onNavigation={openMessage}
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
      if (categoryTag) {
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
