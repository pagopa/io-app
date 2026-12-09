import {
  Alert,
  Badge,
  Banner,
  ContentWrapper,
  Divider,
  H6,
  IOButton,
  IODimensions,
  ListItemHeader,
  ModuleCredential,
  TabItem,
  TabNavigation,
  useIOColors,
  VStack
} from "@io-app/design-system";
import { RouteProp, useFocusEffect, useRoute } from "@react-navigation/native";
import I18n from "i18next";
import { clamp, partition } from "lodash";
import { useCallback, useMemo, useState } from "react";
import { StyleSheet, View } from "react-native";

import { IOScrollViewWithLargeHeader } from "../../../../components/ui/IOScrollViewWithLargeHeader";
import { useOfflineToastGuard } from "../../../../hooks/useOfflineToastGuard";
import {
  IOStackNavigationRouteProps,
  useIONavigation
} from "../../../../navigation/params/AppParamsList.ts";
import { useIODispatch, useIOSelector } from "../../../../store/hooks";
import { openWebUrl } from "../../../../utils/url.ts";
import { cgnActivationStart } from "../../../bonus/cgn/store/actions/activation.ts";
import {
  isCgnDetailsLoading,
  isCgnInformationAvailableSelector
} from "../../../bonus/cgn/store/reducers/details.ts";
import { loadAvailableBonuses } from "../../../bonus/common/store/actions/availableBonusesTypes.ts";
import { PaymentsOnboardingRoutes } from "../../../payments/onboarding/navigation/routes.ts";
import {
  trackItwDiscoveryBanner,
  trackItwDiscoveryBannerTap,
  trackShowCredentialsList,
  trackStartAddNewCredential
} from "../../analytics";
import { ITW_SCREENVIEW_EVENTS } from "../../analytics/enum";
import { PoweredByItWalletText } from "../../common/components/PoweredByItWalletText.tsx";
import { selectItwEnv } from "../../common/store/selectors/environment.ts";
import {
  itwCredentialToUpgradeTypesSelector,
  itwIsL2FallbackSelector,
  itwIsL3EnabledSelector
} from "../../common/store/selectors/index.ts";
import { itwIsActivationDisabledSelector } from "../../common/store/selectors/preferences.ts";
import { itwCanUpgradeToL3Selector } from "../../common/store/selectors/upgrade.ts";
import {
  isL2Credential,
  isUpcomingCredential
} from "../../common/utils/itwCredentialUtils.ts";
import { makeItwCredentialsByPresenceSelector } from "../../credentials/store/selectors";
import { itwAvailableCredentialsListSelector } from "../../credentialsCatalogue/store/selectors";
import {
  itwLifecycleIsITWalletValidSelector,
  itwLifecycleIsValidSelector
} from "../../lifecycle/store/selectors";
import {
  ItwParamsList,
  useItwNavigation
} from "../../navigation/ItwParamsList.ts";
import { ITW_ROUTES } from "../../navigation/routes.ts";
import { AsyncCredentialsCatalogue } from "../components/AsyncCredentialsCatalogueWrapper.tsx";
import { ItwOnboardingModuleCredentialsList } from "../components/ItwOnboardingModuleCredentialsList.tsx";
import { ItwCredentialsCatalogueParams } from "../types/index.ts";

const MAX_INDEX = 1;

const fallbackBannerTrackingProperties = {
  banner_id: "itwL2FallbackUpgradeBanner",
  banner_page: ITW_ROUTES.L3_ONBOARDING,
  banner_landing: ITW_SCREENVIEW_EVENTS.ITW_INTRO
};

const NFC_NOT_SUPPORTED_FAQ_URL =
  "https://assistenza.ioapp.it/hc/it/articles/35541811236113-Cosa-serve-per-usare-IT-Wallet";

export type ItwCardOnboardingL3NavigationParams =
  ItwCredentialsCatalogueParams & {
    page?: number;
  };

type Props = IOStackNavigationRouteProps<
  ItwParamsList,
  "ITW_CARD_L3_ONBOARDING"
>;

const ItwCardOnboardingL3Screen = ({ route }: Props) => {
  const { params } = route;

  const [page, setPage] = useState<number>(
    clamp(Number(params?.page) || 0, 0, MAX_INDEX)
  );

  useFocusEffect(trackShowCredentialsList);

  return (
    <IOScrollViewWithLargeHeader
      headerActionsProp={{ showHelp: true }}
      title={{
        label: I18n.t("features.wallet.onboarding.title")
      }}
    >
      <View style={styles.tabs}>
        <TabNavigation
          key={`tab-${page}`}
          onItemPress={setPage}
          selectedIndex={page}
          tabAlignment="start"
        >
          <TabItem
            accessibilityLabel={I18n.t(
              "features.wallet.onboarding.l3-sections.itw"
            )}
            label={I18n.t("features.wallet.onboarding.l3-sections.itw")}
          />
          <TabItem
            accessibilityLabel={I18n.t(
              "features.wallet.onboarding.l3-sections.other"
            )}
            label={I18n.t("features.wallet.onboarding.l3-sections.other")}
          />
        </TabNavigation>
      </View>
      <ContentWrapper>
        {page === 0 && <ItwCredentialOnboardingSection />}
        {page === 1 && <OtherCardsOnboardingSection />}
      </ContentWrapper>
    </IOScrollViewWithLargeHeader>
  );
};

const ItwCredentialOnboardingSection = () => {
  const colors = useIOColors();
  const navigation = useItwNavigation();
  const { params } =
    useRoute<RouteProp<ItwParamsList, typeof ITW_ROUTES.L3_ONBOARDING>>();

  const env = useIOSelector(selectItwEnv);
  const isWalletEnabled = useIOSelector(itwLifecycleIsValidSelector);
  const isITWalletEnabled = useIOSelector(itwLifecycleIsITWalletValidSelector);
  const isL2Fallback = useIOSelector(itwIsL2FallbackSelector);
  const canUpgradeToL3 = useIOSelector(itwCanUpgradeToL3Selector);
  const isItWalletActivationDisabled = useIOSelector(
    itwIsActivationDisabledSelector
  );
  const catalogueCredentials = useIOSelector(
    itwAvailableCredentialsListSelector
  );
  const credentialTypesToUpgrade = useIOSelector(
    itwCredentialToUpgradeTypesSelector
  );
  const shouldRenderUpgradeBanner = isL2Fallback && canUpgradeToL3;

  useFocusEffect(
    useCallback(() => {
      if (shouldRenderUpgradeBanner) {
        trackItwDiscoveryBanner(fallbackBannerTrackingProperties);
      }
    }, [shouldRenderUpgradeBanner])
  );

  const startItWalletActivation = useOfflineToastGuard(() => {
    trackItwDiscoveryBannerTap(fallbackBannerTrackingProperties);
    navigation.navigate(ITW_ROUTES.MAIN, {
      screen: ITW_ROUTES.DISCOVERY.INFO,
      params: { level: "l3" }
    });
  });

  // Show upcoming credentials only if env is "pre"
  const shouldShowUpcoming = env === "pre";
  const shouldShowL2Credentials = isItWalletActivationDisabled || isL2Fallback;
  const shouldShowRestrictedAction =
    isWalletEnabled &&
    !isITWalletEnabled &&
    !isItWalletActivationDisabled &&
    !isL2Fallback;

  const credentialsToDisplay = useMemo(() => {
    if (shouldShowL2Credentials) {
      return catalogueCredentials.filter(c => isL2Credential(c.type));
    }
    if (shouldShowUpcoming) {
      return catalogueCredentials;
    }
    return catalogueCredentials.filter(c => !isUpcomingCredential(c.type));
  }, [catalogueCredentials, shouldShowUpcoming, shouldShowL2Credentials]);

  const { obtained, notObtained } = useIOSelector(
    makeItwCredentialsByPresenceSelector(credentialsToDisplay)
  );

  // Obtained credentials still to upgrade are listed first among the available
  // ones, to prompt the user to complete the upgrade
  const [obtainedToUpgrade, obtainedUpToDate] = useMemo(
    () => partition(obtained, c => credentialTypesToUpgrade.includes(c.type)),
    [obtained, credentialTypesToUpgrade]
  );

  return (
    <View>
      <View style={styles.header}>
        <H6 color={colors.text.content.tertiary} role="heading">
          {I18n.t("features.wallet.onboarding.sections.itw")}
        </H6>
        {!shouldShowL2Credentials && <PoweredByItWalletText />}
      </View>
      <VStack space={24}>
        {/* Available credentials for issuance */}
        <AsyncCredentialsCatalogue>
          <ItwOnboardingModuleCredentialsList
            credentialsToDisplay={
              isITWalletEnabled
                ? [...obtainedToUpgrade, ...notObtained]
                : notObtained
            }
            isL2Credential={shouldShowL2Credentials}
            withObtainedCredentialsActions={isITWalletEnabled}
          />
        </AsyncCredentialsCatalogue>

        {/* Obtained credentials are listed only to IT-Wallet users */}
        {isITWalletEnabled && obtainedUpToDate.length > 0 && (
          <View>
            <View style={styles.header}>
              <H6 color={colors.text.content.tertiary} role="heading">
                {I18n.t("features.wallet.onboarding.l3-sections.added")}
              </H6>
            </View>
            <VStack space={8}>
              <ItwOnboardingModuleCredentialsList
                credentialsToDisplay={obtainedUpToDate}
                isL2Credential={shouldShowL2Credentials}
                withObtainedCredentialsActions
              />
            </VStack>
          </View>
        )}

        {isItWalletActivationDisabled && (
          <Alert
            action={I18n.t("features.wallet.onboarding.no-nfc-banner.cta")}
            content={I18n.t("features.wallet.onboarding.no-nfc-banner.content")}
            onPress={() => openWebUrl(NFC_NOT_SUPPORTED_FAQ_URL)}
            variant="info"
          />
        )}

        {shouldShowRestrictedAction ? (
          <>
            <Divider />
            <IOButton
              accessibilityLabel={I18n.t(
                "features.wallet.onboarding.cta.addRestricted"
              )}
              label={I18n.t("features.wallet.onboarding.cta.addRestricted")}
              numberOfLines={2}
              onPress={() =>
                navigation.replace(ITW_ROUTES.L2_ONBOARDING, {
                  entryPoint: params?.entryPoint
                })
              }
              testID={"restricted-action-testID"}
              variant="link"
            />
          </>
        ) : null}

        {shouldRenderUpgradeBanner && (
          <Banner
            action={I18n.t(
              "features.itWallet.onboarding.fallbackBanner.action"
            )}
            color="turquoise"
            content={I18n.t(
              "features.itWallet.onboarding.fallbackBanner.content"
            )}
            onPress={startItWalletActivation}
            pictogramName="premiumCredentials"
            testID="itwL2FallbackUpgradeBannerTestID"
            title={I18n.t("features.itWallet.onboarding.fallbackBanner.title")}
          />
        )}
      </VStack>
    </View>
  );
};

const OtherCardsOnboardingSection = () => {
  const dispatch = useIODispatch();
  const navigation = useIONavigation();

  const isCgnLoading = useIOSelector(isCgnDetailsLoading);
  const isCgnActive = useIOSelector(isCgnInformationAvailableSelector);
  const isL3Enabled = useIOSelector(itwIsL3EnabledSelector);

  const startCgnActivation = useCallback(() => {
    trackStartAddNewCredential("CGN");
    dispatch(loadAvailableBonuses.request());
    dispatch(cgnActivationStart());
  }, [dispatch]);

  const navigateToPaymentMethodOnboarding = () => {
    trackStartAddNewCredential("payment_method");
    navigation.navigate(PaymentsOnboardingRoutes.PAYMENT_ONBOARDING_NAVIGATOR, {
      screen: PaymentsOnboardingRoutes.PAYMENT_ONBOARDING_SELECT_METHOD
    });
  };

  const cgnBaseProps = useMemo(() => {
    const activeBadge: Badge = {
      variant: "success",
      text: I18n.t("features.wallet.onboarding.badge.active")
    };

    return {
      testID: "cgnModuleTestID",
      label: I18n.t("features.wallet.onboarding.options.cgn"),
      onPress: !isCgnActive ? startCgnActivation : undefined,
      badge: isCgnActive ? activeBadge : undefined
    };
  }, [startCgnActivation, isCgnActive]);

  const cgnModule = useMemo(
    () =>
      isCgnLoading ? (
        <ModuleCredential isLoading={true} testID="cgnModuleLoadingTestID" />
      ) : isL3Enabled ? (
        <ModuleCredential {...cgnBaseProps} />
      ) : (
        <ModuleCredential
          {...cgnBaseProps}
          image={require("../../../../../img/bonus/cgn/cgn_logo.png")}
        />
      ),
    [isCgnLoading, cgnBaseProps, isL3Enabled]
  );

  const baseProps = {
    testID: "paymentsModuleTestID",
    label: I18n.t("features.wallet.onboarding.options.payments"),
    onPress: navigateToPaymentMethodOnboarding
  };

  return (
    <View>
      <ListItemHeader
        label={I18n.t("features.wallet.onboarding.sections.other")}
      />
      <VStack space={8}>
        {cgnModule}
        {isL3Enabled ? (
          <ModuleCredential {...baseProps} />
        ) : (
          <ModuleCredential {...baseProps} icon="creditCard" />
        )}
      </VStack>
    </View>
  );
};

const styles = StyleSheet.create({
  tabs: {
    paddingTop: 8,
    paddingBottom: 16
  },
  header: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: IODimensions.padding.listItem.default.vertical,
    paddingHorizontal: IODimensions.padding.listItem.default.horizontal,
    marginHorizontal: -IODimensions.padding.listItem.default.horizontal
  }
});

export { ItwCardOnboardingL3Screen };
