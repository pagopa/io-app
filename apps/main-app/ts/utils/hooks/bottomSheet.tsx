import {
  BottomSheetModal,
  BottomSheetScrollView
} from "@expo/ui/community/bottom-sheet";
import { IoDimensions, useIOColors, VSpacer } from "@io-app/design-system";
import {
  JSX,
  ReactElement,
  ReactNode,
  useCallback,
  useRef,
  useState
} from "react";
import { StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { BottomSheetHeader } from "../../components/bottomSheet/BottomSheetHeader";
import { useHardwareBackButtonToDismiss } from "../../hooks/useHardwareBackButton";

const styles = StyleSheet.create({
  bottomSheet: {
    borderTopRightRadius: IoDimensions.radius.bottomSheet,
    borderTopLeftRadius: IoDimensions.radius.bottomSheet,
    borderCurve: "continuous",
    overflow: "hidden"
  }
});

export type IoBottomSheetModal = {
  bottomSheet: JSX.Element;
  dismiss: () => void;
  present: () => void;
};

type BottomSheetOptions = {
  component: ReactNode;
  footer?: ReactElement;
  forceFullscreen?: boolean;
  onDismiss?: () => void;
  snapPoint?: [number | string, ...Array<number | string>];
  title: ReactNode | string;
};

export const useIOBottomSheetModal = ({
  component,
  title,
  snapPoint,
  footer,
  onDismiss
}: BottomSheetOptions): IoBottomSheetModal => {
  const insets = useSafeAreaInsets();
  const bottomSheetModalRef = useRef<BottomSheetModal>(null);
  const dismiss = useCallback(() => bottomSheetModalRef.current?.dismiss(), []);
  const { onOpen, onClose } = useHardwareBackButtonToDismiss(dismiss);

  const colors = useIOColors();
  const backgroundColor = colors.background.default;

  // Expo can't render a custom handle, so the header is part of the content.
  // Mount it only once presented, to not duplicate the texts of a closed sheet
  const [hasBeenPresented, setHasBeenPresented] = useState(false);
  const bottomSheetContent = (
    <>
      {hasBeenPresented && (
        <BottomSheetHeader onClose={dismiss} title={title} />
      )}
      <BottomSheetScrollView
        overScrollMode={"never"}
        style={{
          paddingHorizontal: IoDimensions.padding.screen.default
        }}
      >
        {component}
      </BottomSheetScrollView>
      {footer ? (
        <View
          style={{
            paddingBottom: insets.bottom,
            backgroundColor
          }}
        >
          {footer}
          <VSpacer size={48} />
        </View>
      ) : (
        <View style={{ height: insets.bottom }} />
      )}
    </>
  );

  const handleDismiss = () => {
    onDismiss?.();
    onClose();
  };

  const present = useCallback(() => {
    setHasBeenPresented(true);
    bottomSheetModalRef.current?.present();
    onOpen();
  }, [onOpen]);

  const bottomSheet = (
    <BottomSheetModal
      backgroundStyle={{ backgroundColor }}
      enableDynamicSizing={!snapPoint}
      enablePanDownToClose={true}
      handleComponent={null}
      onDismiss={handleDismiss}
      ref={bottomSheetModalRef}
      snapPoints={snapPoint}
      style={styles.bottomSheet}
    >
      {bottomSheetContent}
    </BottomSheetModal>
  );

  return { present, dismiss, bottomSheet };
};
