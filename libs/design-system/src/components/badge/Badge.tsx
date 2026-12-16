import { Platform, StyleSheet, View, ViewStyle } from "react-native";

import { useIOColors } from "../../context";
import { IoDimensions } from "../../core";
import { useIOFontDynamicScale } from "../../utils/accessibility";
import { WithTestID } from "../../utils/types";
import { IoText } from "../typography";

export type Badge = WithTestID<{
  accessible?: boolean;
  allowFontScaling?: boolean;
  outline?: boolean;
  text: string;
  variant: "cgn" | "default" | "error" | "highlight" | "success" | "warning";
}>;

const styles = StyleSheet.create({
  badge: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    borderCurve: "continuous",
    ...Platform.select({
      android: {
        textAlignVertical: "center"
      }
    })
  },
  badgeStaticStyle: {
    borderRadius: IoDimensions.radius.badge,
    paddingHorizontal: IoDimensions.padding.badge.horizontal,
    paddingVertical: IoDimensions.padding.badge.vertical
  }
});

/** Official badge component */
export const Badge = ({
  text,
  outline = false,
  allowFontScaling = true,
  variant,
  accessible = true,
  testID
}: Badge) => {
  const { dynamicFontScale } = useIOFontDynamicScale();
  const colors = useIOColors();
  const badgeColors = colors.component.badge[variant];
  /* The outline variant uses it for the border too */
  const foreground = badgeColors.foreground.default;

  const dynamicStyle: ViewStyle = {
    borderRadius: IoDimensions.radius.badge * dynamicFontScale,
    paddingHorizontal: IoDimensions.padding.badge.horizontal * dynamicFontScale,
    paddingVertical: IoDimensions.padding.badge.vertical * dynamicFontScale
  };

  return (
    <View
      accessible={accessible}
      style={[
        styles.badge,
        allowFontScaling ? dynamicStyle : styles.badgeStaticStyle,
        outline
          ? {
              borderWidth: IoDimensions.stroke.default,
              borderColor: foreground
            }
          : { backgroundColor: badgeColors.background.default }
      ]}
      testID={testID}
    >
      <IoText
        allowFontScaling={allowFontScaling}
        color={foreground}
        ellipsizeMode="tail"
        lineHeight={16}
        numberOfLines={1}
        size={12}
        style={{
          alignSelf: "center",
          textTransform: "uppercase",
          letterSpacing: 0.5
        }}
        weight={"Semibold"}
      >
        {text}
      </IoText>
    </View>
  );
};
