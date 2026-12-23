import { Divider, H6, IconButton, useIOColors } from "@io-app/design-system";
import I18n from "i18next";
import { Fragment, useMemo } from "react";
import { View } from "react-native";

import { useIODispatch, useIOSelector } from "../../../../../store/hooks.ts";
import { ItwCredentialClaim } from "../../../common/components/ItwCredentialClaim.tsx";
import { ItwIssuanceMetadata } from "../../../common/components/ItwIssuanceMetadata.tsx";
import { itwSetClaimValuesHidden } from "../../../common/store/actions/preferences.ts";
import { itwIsClaimValueHiddenSelector } from "../../../common/store/selectors/preferences.ts";
import {
  parseClaims,
  WellKnownClaim
} from "../../../common/utils/itwClaimsUtils.ts";
import { getCredentialStatus } from "../../../common/utils/itwCredentialStatusUtils.ts";
import { CredentialMetadata } from "../../../common/utils/itwTypesUtils.ts";
import { useItwCopyClaimValue } from "../hooks/useItwCopyClaimValue.ts";

type ItwPresentationClaimsSectionProps = {
  credential: CredentialMetadata;
};

export const ItwPresentationClaimsSection = ({
  credential
}: ItwPresentationClaimsSectionProps) => {
  const colors = useIOColors();
  const dispatch = useIODispatch();
  const copyClaimValue = useItwCopyClaimValue(credential.credentialType);

  const credentialStatus = useMemo(
    () => getCredentialStatus(credential),
    [credential]
  );

  const claims = parseClaims(credential.parsedCredential, {
    exclude: [
      WellKnownClaim.unique_id,
      WellKnownClaim.content,
      WellKnownClaim.link_qr_code,
      WellKnownClaim.issuing_authority
    ]
  });

  const valuesHidden = useIOSelector(itwIsClaimValueHiddenSelector);

  const handleToggleClaimVisibility = () => {
    dispatch(itwSetClaimValuesHidden(!valuesHidden));
  };

  const toggleAccessibilityLabel = I18n.t(
    valuesHidden
      ? "features.itWallet.presentation.credentialDetails.actions.showClaimValues"
      : "features.itWallet.presentation.credentialDetails.actions.hideClaimValues"
  );

  const renderHideValuesToggle = () => (
    <IconButton
      accessibilityLabel={toggleAccessibilityLabel}
      icon={valuesHidden ? "eyeHide" : "eyeShow"}
      onPress={handleToggleClaimVisibility}
      testID="toggle-claim-visibility"
    />
  );

  return (
    <View>
      {
        // If do not have claims, we should not render the title and the toggle
        claims.length > 0 && (
          <>
            <View
              style={{ flexDirection: "row", justifyContent: "space-between" }}
            >
              <H6 color={colors.text.heading.tertiary}>
                {I18n.t(
                  "features.itWallet.presentation.credentialDetails.documentDataTitle"
                )}
              </H6>
              {renderHideValuesToggle()}
            </View>
          </>
        )
      }
      {claims.map((claim, index) => (
        <Fragment key={index}>
          {index !== 0 && <Divider />}
          <ItwCredentialClaim
            claim={claim}
            credentialStatus={credentialStatus}
            credentialType={credential.credentialType}
            hidden={valuesHidden}
            isPreview={false}
            onLongPress={copyClaimValue}
          />
        </Fragment>
      ))}
      {claims.length > 0 && <Divider />}
      <ItwIssuanceMetadata credential={credential} isPreview={false} />
    </View>
  );
};
