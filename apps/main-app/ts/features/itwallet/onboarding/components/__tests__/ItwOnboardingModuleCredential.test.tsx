import { render } from "@testing-library/react-native";
import I18n from "i18next";

import { TranslationKeys } from "../../../../../i18n";
import { withStore } from "../../../../../utils/jest/withStore";
import * as itwCommonSelectors from "../../../common/store/selectors";
import { CredentialType } from "../../../common/utils/itwMocksUtils";
import { ItwCredentialStatus } from "../../../common/utils/itwTypesUtils";
import * as itwCredentialsSelectors from "../../../credentials/store/selectors";
import * as displayStatusHook from "../../../presentation/details/hooks/useItwDisplayCredentialStatus";
import { ItwOnboardingModuleCredential as ItwOnboardingModuleCredentialComponent } from "../ItwOnboardingModuleCredential";

const ItwOnboardingModuleCredential = withStore(
  ItwOnboardingModuleCredentialComponent
);

const type = CredentialType.DRIVING_LICENSE;

const renderComponent = (
  status: ItwCredentialStatus | undefined,
  props: Partial<
    React.ComponentProps<typeof ItwOnboardingModuleCredentialComponent>
  > = {}
) => {
  jest
    .spyOn(itwCredentialsSelectors, "itwCredentialStatusSelector")
    .mockReturnValue({ status });
  jest
    .spyOn(displayStatusHook, "useItwDisplayCredentialStatus")
    .mockImplementation(credentialStatus => credentialStatus);

  return render(
    <ItwOnboardingModuleCredential
      credentialName="Patente di guida"
      onPress={jest.fn()}
      type={type}
      {...props}
    />
  );
};

describe("ItwOnboardingModuleCredential", () => {
  beforeEach(() => {
    jest.restoreAllMocks();
    jest
      .spyOn(itwCommonSelectors, "itwIsL3EnabledSelector")
      .mockReturnValue(true);
  });

  test.each<{
    label: TranslationKeys;
    name: string;
    status: ItwCredentialStatus;
  }>([
    {
      name: "expired",
      status: "expired",
      label: "features.itWallet.card.status.expired"
    },
    {
      name: "expiring",
      status: "expiring",
      label: "features.itWallet.card.status.expiring"
    },
    {
      name: "invalid",
      status: "invalid",
      label: "features.itWallet.card.status.invalid"
    },
    {
      name: "suspended",
      status: "suspended",
      label: "features.itWallet.card.status.suspended"
    },
    {
      name: "jwtExpired",
      status: "jwtExpired",
      label: "features.itWallet.card.status.verificationExpired"
    },
    {
      name: "jwtExpiring",
      status: "jwtExpiring",
      label: "features.itWallet.card.status.verificationExpiring"
    },
    {
      name: "unknown",
      status: "unknown",
      label: "features.itWallet.card.status.unknown"
    },
    {
      name: "valid",
      status: "valid",
      label: "features.wallet.onboarding.badge.valid"
    }
  ])(
    "should show the credential status label for an obtained $name credential",
    ({ status, label }) => {
      const { getByText } = renderComponent(status, { isActive: true });
      expect(getByText(I18n.t(label))).toBeTruthy();
    }
  );

  it("should show the upgrade label over the credential status", () => {
    const { getByText, queryByText } = renderComponent("expired", {
      isActive: true,
      needsUpgrade: true
    });
    expect(
      getByText(I18n.t("features.itWallet.card.status.upgradePending"))
    ).toBeTruthy();
    expect(
      queryByText(I18n.t("features.itWallet.card.status.expired"))
    ).toBeNull();
  });

  it("should not show the credential status label when not obtained", () => {
    const { queryByText } = renderComponent(undefined, { isNew: true });
    expect(
      queryByText(I18n.t("features.wallet.onboarding.badge.new"))
    ).toBeTruthy();
    expect(
      queryByText(I18n.t("features.wallet.onboarding.badge.valid"))
    ).toBeNull();
  });
});
