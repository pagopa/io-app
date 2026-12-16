import {
  ContentWrapper,
  H6,
  IoDimensions,
  VStack,
  WithTestID
} from "@io-app/design-system";

import {
  AnimatedPictogram,
  IoAnimatedPictograms
} from "../../../../components/ui/AnimatedPictogram";

export type EmptyListProps = WithTestID<{
  pictogram: IoAnimatedPictograms;
  title: string;
}>;

export const EmptyList = ({ pictogram, title, testID }: EmptyListProps) => (
  <ContentWrapper testID={testID}>
    <VStack space={24} style={{ alignItems: "center" }}>
      <AnimatedPictogram
        name={pictogram}
        size={IoDimensions.size.pictogram.screen}
      />
      <H6 style={{ textAlign: "center" }}>{title}</H6>
    </VStack>
  </ContentWrapper>
);
