import { IoColorPalette, IoText } from "@io-app/design-system";
import * as Clipboard from "expo-clipboard";
import { Alert, Platform, Share, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { IoScrollView } from "../../../../../../components/ui/IoScrollView";
import { useHeaderSecondLevel } from "../../../../../../hooks/useHeaderSecondLevel";
import { IOStackNavigationRouteProps } from "../../../../../../navigation/params/AppParamsList";
import { CiePlaygroundsParamsList } from "../navigation/CiePlaygroundsParamsList";

export type Props = IOStackNavigationRouteProps<
  CiePlaygroundsParamsList,
  "CIE_PLAYGROUNDS_RESULT"
>;

export function CieResultScreen({ route }: Props) {
  const { title, data } = route.params;

  useHeaderSecondLevel({
    title
  });

  const handleCopy = () => {
    void Clipboard.setStringAsync(JSON.stringify(data, null, 2));
    Alert.alert("Copied", "Result copied to clipboard");
  };

  const handleShare = async () => {
    try {
      await Share.share(
        {
          message: JSON.stringify(data, null, 2),
          title,
          // Workaround for iOS to set the subject sharing email in some apps
          ...(Platform.OS === "ios" ? { url: title } : {})
        },
        {
          subject: `${title} "Result"`,
          dialogTitle: `Share ${title} "Result"`
        }
      );
    } catch {
      Alert.alert("Error", "Could not share the result");
    }
  };

  return (
    <SafeAreaView edges={["bottom"]} style={styles.container}>
      <IoScrollView
        actions={{
          type: "TwoButtons",
          primary: {
            label: "Share",
            onPress: () => void handleShare()
          },
          secondary: {
            label: "Copy",
            onPress: () => void handleCopy()
          }
        }}
        contentContainerStyle={styles.contentContainer}
      >
        <View pointerEvents="box-only" style={styles.content}>
          <IoText
            color={IoColorPalette.greyscale[700]}
            font="FiraCode"
            lineHeight={18}
            size={12}
            weight="Medium"
          >
            {JSON.stringify(data, null, 2)}
          </IoText>
        </View>
      </IoScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginHorizontal: 4,
    gap: 4
  },
  contentContainer: {
    paddingTop: 16,
    paddingBottom: 128
  },
  content: {
    backgroundColor: IoColorPalette.greyscale[50],
    padding: 8
  }
});
