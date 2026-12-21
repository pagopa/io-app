import {
  H3,
  IoButton,
  IoDimensions,
  IoMarkdownLite,
  IoPictograms,
  Pictogram,
  VStack
} from "@io-app/design-system";
import { ComponentProps } from "react";
import { View } from "react-native";

import {
  IoScrollView,
  IoScrollViewActions,
  IoScrollViewProps
} from "./IoScrollView";

export type IoScrollViewCentredContentProps = Omit<
  IoScrollViewProps,
  "actions" | "centerContent"
> & {
  actions: IoScrollViewActions;
  additionalLink?: Pick<
    ComponentProps<typeof IoButton>,
    "accessibilityLabel" | "label" | "onPress" | "testID"
  >;
  description?: string;
  pictogram: IoPictograms;
  title: string;
};

/**
 * Istance of `IoScrollView` where the main content is centred, and a
 * pictogram->title->description->link layout is provided.
 */
export const IoScrollViewCentredContent = ({
  title,
  description,
  additionalLink,
  pictogram,
  actions,
  children,
  ...scrollViewProps
}: IoScrollViewCentredContentProps) => (
  <IoScrollView
    actions={actions}
    alwaysBounceVertical={false}
    centerContent
    {...scrollViewProps}
  >
    <VStack space={16} style={{ alignItems: "center" }}>
      <Pictogram name={pictogram} size={IoDimensions.size.pictogram.screen} />
      <View style={{ paddingHorizontal: 24 }}>
        <VStack space={8} style={{ alignItems: "center" }}>
          <H3 accessibilityRole="header" style={{ textAlign: "center" }}>
            {title}
          </H3>
          {description && (
            <IoMarkdownLite content={description} textAlign="center" />
          )}
        </VStack>
      </View>
      {additionalLink && (
        <View style={{ alignSelf: "center" }}>
          <IoButton variant="link" {...additionalLink} />
        </View>
      )}
    </VStack>
    {children}
  </IoScrollView>
);
