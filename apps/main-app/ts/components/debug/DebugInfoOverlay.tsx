import {
  HStack,
  IoColorPalette,
  IoText,
  useIOColors,
  VStack,
  withAlpha
} from "@io-app/design-system";
import { useState } from "react";
import { Platform, Pressable, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { selectItwEnv } from "../../features/itwallet/common/store/selectors/environment";
import { useCurrentRouteName } from "../../navigation/NavigationService";
import { useIOSelector } from "../../store/hooks";
import { isPagoPATestEnabledSelector } from "../../store/reducers/persistedPreferences";
import { getAppVersion } from "../../utils/appVersion";
import { clipboardSetStringWithFeedback } from "../../utils/clipboard";
import PagoPATestIndicator from "../PagoPATestIndicator";
import { DebugDataIndicator } from "./DebugDataIndicator";
import { DebugDataOverlay } from "./DebugDataOverlay";

const debugItemBgColor = withAlpha(IoColorPalette.greyscale.white, 0.4);
const debugItemBorderColor = withAlpha(IoColorPalette.greyscale.black, 0.1);

const styles = StyleSheet.create({
  versionContainer: {
    ...StyleSheet.absoluteFill,
    top: Platform.OS === "android" ? 0 : -8,
    justifyContent: "flex-start",
    alignItems: "center",
    zIndex: 1000
  },
  versionTextWrapper: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderColor: debugItemBorderColor,
    borderWidth: 1,
    paddingHorizontal: 4,
    borderRadius: 8,
    backgroundColor: debugItemBgColor
  },
  routeText: {
    borderColor: debugItemBorderColor,
    borderWidth: 1,
    borderRadius: 8,
    maxWidth: "80%",
    paddingHorizontal: 8,
    backgroundColor: debugItemBgColor
  }
});

const DebugInfoOverlay = () => {
  const colors = useIOColors();
  const appVersion = getAppVersion();
  const [showRootName, setShowRootName] = useState(true);
  const [isDebugDataVisibile, showDebugData] = useState(false);
  const isPagoPATestEnabled = useIOSelector(isPagoPATestEnabledSelector);
  const screenNameDebug = useCurrentRouteName();

  const insets = useSafeAreaInsets();

  const appVersionText = `v. ${appVersion}`;

  return (
    <>
      <View
        pointerEvents="box-none"
        style={[styles.versionContainer, { paddingTop: insets.top }]}
      >
        <VStack space={4} style={{ alignItems: "center" }}>
          <HStack space={4}>
            <Pressable
              accessibilityHint={"Tap here to show/hide the root name"}
              accessibilityLabel={appVersionText}
              accessibilityRole="button"
              onPress={() => setShowRootName(prevState => !prevState)}
              style={styles.versionTextWrapper}
            >
              <IoText
                color={colors.text.content.secondary}
                font="TitilliumSansPro"
                lineHeight={16}
                size={12}
                weight="Semibold"
              >
                {appVersionText}
              </IoText>
            </Pressable>
            {isPagoPATestEnabled && <PagoPATestIndicator />}
            <ItwPreIndicator />
          </HStack>
          {showRootName && (
            <Pressable
              accessibilityHint={"Copy the technical screen name"}
              accessibilityRole="button"
              onPress={() => clipboardSetStringWithFeedback(screenNameDebug)}
              style={styles.routeText}
            >
              <IoText
                color={colors.text.content.secondary}
                font="TitilliumSansPro"
                lineHeight={16}
                size={12}
                style={{
                  textAlign: "center"
                }}
                weight="Regular"
              >
                {screenNameDebug}
              </IoText>
            </Pressable>
          )}
          <DebugDataIndicator
            onPress={() => showDebugData(prevState => !prevState)}
          />
        </VStack>
      </View>
      {isDebugDataVisibile && (
        <DebugDataOverlay onDismissed={() => showDebugData(false)} />
      )}
    </>
  );
};

const ItwPreIndicator = () => {
  const itwEnv = useIOSelector(selectItwEnv);

  if (itwEnv !== "pre") {
    return null;
  }

  return (
    <View
      style={[
        styles.versionTextWrapper,
        {
          backgroundColor: withAlpha(IoColorPalette.red[500], 0.4),
          borderColor: withAlpha(IoColorPalette.red[850], 0.1)
        }
      ]}
    >
      <IoText
        color={IoColorPalette.red[850]}
        font="TitilliumSansPro"
        lineHeight={16}
        size={12}
        weight="Semibold"
      >
        ITW PRE
      </IoText>
    </View>
  );
};

export default DebugInfoOverlay;
