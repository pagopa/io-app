import { HStack, Image, Spacer, Text, VStack } from "@expo/ui/swift-ui";
import {
  containerBackground,
  font,
  foregroundStyle,
  padding,
  widgetURL
} from "@expo/ui/swift-ui/modifiers";
import { createWidget, type WidgetEnvironment } from "expo-widgets";

import { CGN_ROUTE_PATH } from "../../utils/deepLinkUtils";

type DemoProps = {
  action: string;
  background: string;
  badge: string;
  detail: string;
  foreground: string;
  kind: "cgn" | "wallet";
  title: string;
  url?: string;
};

const walletBackground = "#F9D7DF";
const walletForeground = "#4A1726";
const cgnBackground = "#DDD5F2";
const cgnForeground = "#24134A";
const demoLabels = { action: "Apri IO", badge: "DEMO" };

const IoDemoCard = (
  {
    action,
    background,
    badge,
    detail,
    foreground,
    kind,
    title,
    url
  }: DemoProps,
  environment: WidgetEnvironment
) => {
  "widget";

  const isWallet = kind === "wallet";
  const isMedium = environment.widgetFamily === "systemMedium";
  const cardInset = 16;
  const titleSize = isMedium ? 22 : 17;
  const detailSize = 12;

  return (
    <VStack
      alignment="leading"
      modifiers={[
        padding({ all: cardInset }),
        containerBackground(background, "widget"),
        ...(url === undefined ? [] : [widgetURL(url)])
      ]}
      spacing={4}
    >
      <HStack>
        {/* eslint-disable-next-line react-native-a11y/has-valid-accessibility-ignores-invert-colors -- This is a SwiftUI symbol, not a React Native Image. */}
        <Image
          modifiers={[foregroundStyle(foreground)]}
          systemName={isWallet ? "person.text.rectangle" : "star.circle"}
        />
        <Spacer />
        <Text
          modifiers={[
            font({ size: detailSize, weight: "bold" }),
            foregroundStyle(foreground)
          ]}
        >
          {badge}
        </Text>
      </HStack>
      <Spacer />
      <Text
        modifiers={[
          font({ size: titleSize, weight: "bold" }),
          foregroundStyle(foreground)
        ]}
      >
        {title}
      </Text>
      {isMedium && (
        <Text
          modifiers={[font({ size: detailSize }), foregroundStyle(foreground)]}
        >
          {detail}
        </Text>
      )}
      <Text
        modifiers={[
          font({ size: detailSize, weight: "semibold" }),
          foregroundStyle(foreground)
        ]}
      >
        {action}
      </Text>
    </VStack>
  );
};

export const IoWalletDemo = createWidget("IoWalletDemo", IoDemoCard, {
  ...demoLabels,
  background: walletBackground,
  detail: "Categorie AM, B · Scadenza 12/05/2031",
  foreground: walletForeground,
  kind: "wallet",
  title: "Patente di guida"
});

export const IoCgnDemo = createWidget("IoCgnDemo", IoDemoCard, {
  ...demoLabels,
  background: cgnBackground,
  detail: "Scadenza 02/2030",
  foreground: cgnForeground,
  kind: "cgn",
  title: "Carta Giovani Nazionale",
  url: CGN_ROUTE_PATH
});
