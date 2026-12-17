import {
  Body,
  H2,
  IoButton,
  IoColorPalette,
  VSpacer
} from "@io-app/design-system";
import { Alert, View } from "react-native";

import { IoScrollView } from "../../../components/ui/IoScrollView";

export const DSIOScrollView = () => (
  <IoScrollView
    actions={{
      type: "ThreeButtons",
      primary: {
        label: "Primary action",
        onPress: () => Alert.alert("Primary action pressed! (⁠⁠ꈍ⁠ᴗ⁠ꈍ⁠)")
      },
      secondary: {
        label: "Secondary action",
        onPress: () => Alert.alert("Secondary action pressed! (⁠⁠ꈍ⁠ᴗ⁠ꈍ⁠)")
      },
      tertiary: {
        label: "Tertiary action",
        onPress: () => Alert.alert("Tertiary action pressed! (⁠⁠ꈍ⁠ᴗ⁠ꈍ⁠)")
      }
    }}
    debugMode
  >
    <H2>Start</H2>
    {[...Array(50)].map((_el, i) => (
      <Body key={`body-${i}`}>Repeated text</Body>
    ))}
    <VSpacer />
    <View
      style={{
        width: "100%",
        aspectRatio: 16 / 9,
        borderRadius: 32,
        backgroundColor: IoColorPalette.blueIO[850]
      }}
    />
    <VSpacer />
    <IoButton
      label="Test"
      onPress={() => Alert.alert("Test button")}
      variant="outline"
    />
    {[...Array(2)].map((_el, i) => (
      <Body key={`body-${i}`}>Repeated text</Body>
    ))}
    <H2>End</H2>
  </IoScrollView>
);
