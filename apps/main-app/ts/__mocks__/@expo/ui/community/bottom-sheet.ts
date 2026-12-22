import { Component, PropsWithChildren } from "react";
import { ScrollView } from "react-native";

const NOOP = () => {};

class BottomSheetModal extends Component<PropsWithChildren> {
  close() {}
  dismiss() {}
  forceClose() {}
  present() {}
  render() {
    return this.props.children;
  }
  snapToIndex() {}
  snapToPosition() {}
}

const useBottomSheet = () => ({
  close: NOOP,
  collapse: NOOP,
  dismiss: NOOP,
  expand: NOOP,
  forceClose: NOOP,
  present: NOOP,
  snapToIndex: NOOP,
  snapToPosition: NOOP
});

export {
  BottomSheetModal,
  ScrollView as BottomSheetScrollView,
  useBottomSheet
};

export default BottomSheetModal;
