import { IoDimensions, useIOColors } from "@io-app/design-system";
import { useLinkTo } from "@react-navigation/native";
import { memo, ReactNode } from "react";
import { StyleSheet, View } from "react-native";

import IoMarkdown from "../../../../components/IoMarkdown";
import { LoadingSkeleton } from "../../../../components/ui/LoadingSkeleton";
import { trackAppCaughtError } from "../../../../utils/analytics";
import { unknownToString } from "../../../../utils/errors";
import { generateMessagesAndServicesRules } from "../../../common/components/IoMarkdown/customRules";

const styles = StyleSheet.create({
  card: {
    borderRadius: 8,
    borderCurve: "continuous",
    borderWidth: 1,
    marginHorizontal: IoDimensions.padding.screen.default,
    padding: 24
  }
});

type CardWithMarkdownContentProps = {
  content: string;
};

const CardWrapper = ({ children }: { children: ReactNode }) => {
  const colors = useIOColors();

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: colors.surface.default,
          borderColor: colors.stroke.default
        }
      ]}
    >
      {children}
    </View>
  );
};

const CardWithMarkdownContent = memo(
  ({ content }: CardWithMarkdownContentProps) => {
    const linkTo = useLinkTo();

    const renderContent = () => (
      <IoMarkdown
        content={content}
        onError={(error, _stack) => {
          const errorString = unknownToString(error);
          trackAppCaughtError(
            "CardWithMarkdownContent",
            "Unable to render service's markdown",
            errorString
          );
        }}
        rules={generateMessagesAndServicesRules(linkTo)}
      />
    );

    return <CardWrapper>{renderContent()}</CardWrapper>;
  }
);

const CardWithMarkdownContentSkeleton = () => (
  <CardWrapper>
    <LoadingSkeleton />
  </CardWrapper>
);

export { CardWithMarkdownContent, CardWithMarkdownContentSkeleton };
