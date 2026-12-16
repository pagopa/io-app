import {
  Body,
  H6,
  IoButton,
  IoSkeleton,
  useIOColors,
  VSpacer,
  VStack
} from "@io-app/design-system";
import I18n from "i18next";
import { StyleSheet, View } from "react-native";

import IoMarkdown from "../../../../components/IoMarkdown";
import { useIOBottomSheetModal } from "../../../../utils/hooks/bottomSheet";
import { markdownToPlainText } from "../../../../utils/markdown";
import { isAndroid } from "../../../../utils/platform";

type Props = {
  content: string;
};

const IdPayInitiativeRulesInfoBox = (props: Props) => {
  const colors = useIOColors();
  const { content } = props;

  const { bottomSheet, present } = useIOBottomSheetModal({
    component: (
      <>
        <IoMarkdown content={content} />
        {isAndroid && <VSpacer size={24} />}
      </>
    ),
    title: I18n.t("idpay.initiative.beneficiaryDetails.infoModal.title")
  });

  return (
    <>
      <View
        style={[
          styles.infoBox,
          // TODO: add a new theme key for more visible card border
          { borderColor: colors.stroke.divider }
        ]}
      >
        <H6>{I18n.t("idpay.initiative.beneficiaryDetails.infobox.title")}</H6>
        <VSpacer size={4} />
        <Body ellipsizeMode="tail" numberOfLines={3}>
          {markdownToPlainText(content)}
        </Body>
        <VSpacer size={16} />
        <View style={{ flexDirection: "row" }}>
          <IoButton
            icon="categLearning"
            iconPosition="end"
            label={I18n.t(
              "idpay.initiative.beneficiaryDetails.infobox.rulesButton"
            )}
            onPress={present}
            variant="link"
          />
        </View>
      </View>
      <VSpacer size={16} />
      {bottomSheet}
    </>
  );
};

const IdPayInitiativeRulesInfoBoxSkeleton = () => {
  const colors = useIOColors();

  return (
    <View style={[styles.infoBox, { borderColor: colors.stroke.divider }]}>
      <IoSkeleton height={24} radius={4} shape="rectangle" width={"40%"} />
      <VSpacer size={16} />
      <VStack space={4}>
        {Array.from({ length: 4 }).map((_, i) => (
          <IoSkeleton
            height={16}
            key={i}
            radius={4}
            shape="rectangle"
            width={"100%"}
          />
        ))}
      </VStack>
    </View>
  );
};

const styles = StyleSheet.create({
  infoBox: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 16
  }
});

export { IdPayInitiativeRulesInfoBox, IdPayInitiativeRulesInfoBoxSkeleton };
