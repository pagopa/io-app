import { StyleSheet, View } from "react-native";

import { IoColorPalette, withAlpha } from "../../core";
import { WithTestID } from "../../utils/types";
/* Logos */
import LogoPaymentCardBancomatPay from "./svg/LogoPaymentCardBancomatPay";
import LogoPaymentCardPayPal from "./svg/LogoPaymentCardPayPal";
import { SVGCardLogoProps } from "./types";

export const IoPaymentCardLogos = {
  payPal: LogoPaymentCardPayPal,
  bancomatPay: LogoPaymentCardBancomatPay
} as const;

export type IoLogoPaymentCardType = keyof typeof IoPaymentCardLogos;

type IoPaymentLogos = WithTestID<{
  accessibilityLabel: string;
  align: "center" | "end" | "start";
  debugMode?: boolean;
  height?: number;
  name: IoLogoPaymentCardType;
  width?: "100%" | number;
}>;

const preserveAspectRatioValues: Record<
  IoPaymentLogos["align"],
  SVGCardLogoProps["preserveAspectRatio"]
> = {
  start: "xMinYMin meet",
  center: "xMidYMid meet",
  end: "xMaxYMax meet"
};

const styles = StyleSheet.create({
  /* Debug only, from the palette */
  debugMode: {
    backgroundColor: withAlpha(IoColorPalette.red[500], 0.2)
  }
});

const LogoPaymentCard = ({
  name,
  width = "100%",
  height = 32,
  align = "center",
  accessibilityLabel,
  testID,
  debugMode = false,
  ...props
}: IoPaymentLogos) => {
  const LogoElement = IoPaymentCardLogos[name];
  return (
    <View
      accessibilityLabel={accessibilityLabel}
      accessible={true}
      style={[{ width, height }, debugMode && styles.debugMode]}
      testID={testID}
    >
      <LogoElement
        preserveAspectRatio={preserveAspectRatioValues[align]}
        {...props}
      />
    </View>
  );
};

export default LogoPaymentCard;
