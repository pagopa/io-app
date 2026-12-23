import { Badge, IoIcons, ModuleCredential } from "@io-app/design-system";
import I18n from "i18next";
import { memo, useMemo } from "react";

import { useIOSelector } from "../../../../store/hooks";
import { itwIsL3EnabledSelector } from "../../common/store/selectors";
import { useTagPropsByStatus } from "../../common/utils/itwCredentialUtils";
import { CredentialType } from "../../common/utils/itwMocksUtils";
import { ItwCredentialStatus } from "../../common/utils/itwTypesUtils";
import { itwCredentialStatusSelector } from "../../credentials/store/selectors";
import { useItwDisplayCredentialStatus } from "../../presentation/details/hooks/useItwDisplayCredentialStatus";

type Props = {
  credentialName: string;
  isActive?: boolean;
  /** Whether an obtained credential can be pressed, for example to open it */
  isActivePressable?: boolean;
  isCredentialIssuancePending?: boolean;
  isDisabled?: boolean;
  isNew?: boolean;
  isRequested?: boolean;
  isSelectedCredential?: boolean;
  isUpcoming?: boolean;
  needsUpgrade?: boolean;
  onPress: (type: string) => void;
  showIcon?: boolean;
  type: string;
};

const credentialIconByType: Record<string, IoIcons> = {
  [CredentialType.DRIVING_LICENSE]: "car",
  [CredentialType.EUROPEAN_DISABILITY_CARD]: "accessibility",
  [CredentialType.EUROPEAN_HEALTH_INSURANCE_CARD]: "healthCard",
  [CredentialType.EDUCATION_DEGREE]: "messageLegal",
  [CredentialType.EDUCATION_ENROLLMENT]: "messageLegal",
  [CredentialType.RESIDENCY]: "messageLegal",
  [CredentialType.EDUCATION_DIPLOMA]: "messageLegal",
  [CredentialType.EDUCATION_ATTENDANCE]: "messageLegal"
};

const badgeVariantByStatus: Record<ItwCredentialStatus, Badge["variant"]> = {
  valid: "success",
  expiring: "warning",
  jwtExpiring: "warning",
  expired: "error",
  jwtExpired: "error",
  invalid: "error",
  suspended: "error",
  unknown: "default"
};

const ItwOnboardingModuleCredential = ({
  type,
  onPress,
  showIcon = true,
  isActive,
  isActivePressable,
  isDisabled,
  isUpcoming,
  isNew,
  isSelectedCredential,
  isCredentialIssuancePending,
  isRequested = false,
  needsUpgrade,
  credentialName
}: Props) => {
  const isL3Enabled = useIOSelector(itwIsL3EnabledSelector);
  const { status: rawStatus } = useIOSelector(state =>
    itwCredentialStatusSelector(state, type)
  );
  const status = useItwDisplayCredentialStatus(rawStatus ?? "valid", type);
  const tagPropsByStatus = useTagPropsByStatus();

  const badge = useMemo((): Badge | undefined => {
    if (needsUpgrade) {
      return {
        variant: "error",
        text: I18n.t("features.itWallet.card.status.upgradePending")
      };
    }
    // Obtained credentials show the same status label as the credential card
    const statusText = tagPropsByStatus[status]?.text;
    if (isActive && statusText) {
      return { variant: badgeVariantByStatus[status], text: statusText };
    }
    if (isActive) {
      return {
        variant: "success",
        text: I18n.t(
          isL3Enabled
            ? "features.wallet.onboarding.badge.valid"
            : "features.wallet.onboarding.badge.active"
        )
      };
    }
    if (isDisabled) {
      return {
        variant: "default",
        text: I18n.t("features.wallet.onboarding.badge.unavailable")
      };
    }
    if (isRequested) {
      return {
        variant: "highlight",
        text: I18n.t("features.wallet.onboarding.badge.requested")
      };
    }
    if (isUpcoming) {
      return {
        variant: "default",
        text: I18n.t("features.wallet.onboarding.badge.upcoming")
      };
    }
    if (isNew) {
      return {
        variant: "default",
        text: I18n.t("features.wallet.onboarding.badge.new")
      };
    }
    return undefined;
  }, [
    needsUpgrade,
    isActive,
    isDisabled,
    isRequested,
    isUpcoming,
    isNew,
    isL3Enabled,
    status,
    tagPropsByStatus
  ]);

  const handleOnPress = () => {
    onPress(type);
  };

  const isPressable = !isDisabled && (!isActive || isActivePressable);

  const baseProps = {
    testID: `${type}ModuleTestID`,
    label: credentialName,
    onPress: isPressable ? handleOnPress : undefined,
    isFetching: isCredentialIssuancePending && isSelectedCredential,
    badge
  };

  const icon = showIcon ? credentialIconByType[type] : undefined;

  return icon ? (
    <ModuleCredential {...baseProps} icon={icon as IoIcons} />
  ) : (
    <ModuleCredential {...baseProps} />
  );
};

const MemoizedComponent = memo(ItwOnboardingModuleCredential);
export { MemoizedComponent as ItwOnboardingModuleCredential };
