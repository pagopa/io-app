import { useEffect, useLayoutEffect, useRef } from "react";
import { View } from "react-native";
import PagerView from "react-native-pager-view";

import { useIONavigation } from "../../../../navigation/params/AppParamsList";
import { useIOSelector } from "../../../../store/hooks";
import { WalletPaymentHeader } from "../components/WalletPaymentHeader";
import { selectWalletPaymentCurrentStep } from "../store/selectors";
import { updatePaymentLiveActivity } from "../utils/paymentLiveActivity";
import { WalletPaymentConfirmScreen } from "./WalletPaymentConfirmScreen";
import { WalletPaymentPickMethodScreen } from "./WalletPaymentPickMethodScreen";
import { WalletPaymentPickPspScreen } from "./WalletPaymentPickPspScreen";

const WalletPaymentMakeScreen = () => {
  const navigation = useIONavigation();
  const ref = useRef<PagerView>(null);
  const currentStep = useIOSelector(selectWalletPaymentCurrentStep);

  useEffect(() => {
    ref.current?.setPage(currentStep - 1);
    if (__DEV__) {
      updatePaymentLiveActivity(currentStep === 3 ? 3 : currentStep + 1);
    }
  }, [ref, currentStep]);

  useLayoutEffect(() => {
    navigation.setOptions({
      header: () => <WalletPaymentHeader currentStep={currentStep} />,
      headerShown: true
    });
  }, [navigation, currentStep]);

  return (
    <PagerView
      initialPage={0}
      ref={ref}
      scrollEnabled={false}
      style={{ flex: 1 }}
    >
      <View key="1" style={{ flex: 1 }}>
        <WalletPaymentPickMethodScreen />
      </View>
      <View key="2" style={{ flex: 1 }}>
        <WalletPaymentPickPspScreen />
      </View>
      <View key="3" style={{ flex: 1 }}>
        <WalletPaymentConfirmScreen />
      </View>
      {/* This View is used by a11y purposes on Android in order to make the screen reader, read the correct total pages number. */}
      <View key="4">
        <View />
      </View>
    </PagerView>
  );
};

export { WalletPaymentMakeScreen };
