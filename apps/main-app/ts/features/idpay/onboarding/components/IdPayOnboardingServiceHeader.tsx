import { InitiativeDataDTO } from "@io-app/api-types/generated/definitions/idpay/InitiativeDataDTO";
import {
  ContentWrapper,
  H1,
  IoImage,
  IoSkeleton,
  VSpacer,
  VStack
} from "@io-app/design-system";
import { pipe } from "fp-ts/lib/function";
import * as O from "fp-ts/lib/Option";
import I18n from "i18next";

type Props = {
  initiative: O.Option<InitiativeDataDTO>;
};

const IdPayOnboardingServiceHeader = (props: Props) => {
  const { initiative } = props;

  return pipe(
    initiative,
    O.map(initiativeDetails => ({
      organizationName: initiativeDetails.organizationName,
      initiativeName: initiativeDetails.initiativeName,
      thumbnailUrl: initiativeDetails.thumbnailUrl
    })),
    O.fold(
      () => <Skeleton />,
      ({ initiativeName, thumbnailUrl }) => (
        <VStack>
          <IoImage
            alt={I18n.t("idpay.onboarding.initiativeImageAltText")}
            aspectRatio="4:3"
            imageProps={{
              source: { uri: thumbnailUrl }
            }}
          />
          <ContentWrapper>
            <VSpacer size={24} />
            <H1>{initiativeName}</H1>
          </ContentWrapper>
        </VStack>
      )
    )
  );
};

const Skeleton = () => (
  <VStack>
    <IoSkeleton height={270} shape="rectangle" width="auto" />
    <ContentWrapper>
      <VSpacer size={24} />
      <IoSkeleton height={16} radius={4} shape="rectangle" width="80%" />
    </ContentWrapper>
  </VStack>
);

export { IdPayOnboardingServiceHeader };
