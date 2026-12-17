import { IoToast } from "@io-app/design-system";
import { useFocusEffect } from "@react-navigation/native";
import I18n from "i18next";
import { useCallback, useEffect, useRef, useState } from "react";
import { Platform } from "react-native";
import { useBottomTabBarHeight } from "react-native-bottom-tabs";
import Animated, { useAnimatedRef } from "react-native-reanimated";

import {
  IoScrollView,
  IoScrollViewActions
} from "../../../components/ui/IoScrollView";
import { useHeaderFirstLevel } from "../../../hooks/useHeaderFirstLevel";
import { useOfflineToastGuard } from "../../../hooks/useOfflineToastGuard";
import { useTabItemPressWhenScreenActive } from "../../../hooks/useTabItemPressWhenScreenActive";
import { useCurrentRouteName } from "../../../navigation/NavigationService";
import {
  IOStackNavigationRouteProps,
  useIONavigation
} from "../../../navigation/params/AppParamsList";
import { MainTabParamsList } from "../../../navigation/params/MainTabParamsList";
import ROUTES from "../../../navigation/routes";
import { useIODispatch, useIOSelector } from "../../../store/hooks";
import { useOnFirstRender } from "../../../utils/hooks/useOnFirstRender";
import {
  trackOpenWalletScreen,
  trackWalletAdd
} from "../../itwallet/analytics";
import { itwMixPanelCredentialDetailsSelector } from "../../itwallet/analytics/store/selectors";
import { useItwActivationExitSurveyBottomSheet } from "../../itwallet/common/hooks/useItwActivationExitSurveyBottomSheet";
import { useItwCredentialExitSurveyBottomSheet } from "../../itwallet/common/hooks/useItwCredentialExitSurveyBottomSheet";
import {
  isItwProximityEnabledSelector,
  itwIsL3EnabledSelector
} from "../../itwallet/common/store/selectors";
import { ITW_ROUTES } from "../../itwallet/navigation/routes";
import { trackItwProximityShowQrCode } from "../../itwallet/presentation/proximity/analytics";
import { ITW_PROXIMITY_ROUTES } from "../../itwallet/presentation/proximity/navigation/routes";
import {
  ITW_TOUR_GROUP_ID,
  ITW_TOUR_STEP_QR_BUTTON
} from "../../itwallet/tour/utils/constants";
import { WalletCardsContainer } from "../components/WalletCardsContainer";
import { WalletCategoryFilterTabs } from "../components/WalletCategoryFilterTabs";
import { walletUpdate } from "../store/actions";
import { walletToggleLoadingState } from "../store/actions/placeholders";
import {
  isWalletScreenRefreshingSelector,
  shouldRenderWalletEmptyStateSelector
} from "../store/selectors";

export type WalletHomeNavigationParams = Readonly<{
  // Triggers the "New element added" toast display once the user returns to this screen
  newMethodAdded?: boolean;
}>;

type ScreenProps = IOStackNavigationRouteProps<
  MainTabParamsList,
  "WALLET_HOME"
>;

const WalletHomeScreen = ({ route }: ScreenProps) => {
  const navigation = useIONavigation();
  const currentRouteName = useCurrentRouteName();
  const dispatch = useIODispatch();
  const tabBarHeight = useBottomTabBarHeight();
  const isRefreshingContent = useIOSelector(isWalletScreenRefreshingSelector);
  const mixPanelCredentialDetails = useIOSelector(
    itwMixPanelCredentialDetailsSelector
  );
  const isItWalletEnabled = useIOSelector(itwIsL3EnabledSelector);
  const isProximityEnabled = useIOSelector(isItwProximityEnabledSelector);

  const shouldRenderEmptyState = useIOSelector(
    shouldRenderWalletEmptyStateSelector
  );

  const isNewElementAdded = useRef(route.params?.newMethodAdded || false);
  const scrollViewContentRef = useAnimatedRef<Animated.ScrollView>();
  const activationExitSurvey = useItwActivationExitSurveyBottomSheet();
  const credentialExitSurvey = useItwCredentialExitSurveyBottomSheet();

  // We need to use a local state to separate the UI state from the redux state
  // This prevents to display the refresh indicator when the refresh is triggered by other components
  // For example, the payments section
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    // Mutate the local state only when the refresh ends
    if (!isRefreshingContent) {
      setIsRefreshing(false);
    }
  }, [isRefreshingContent]);

  const handleAddToWalletButtonPress = useCallback(() => {
    trackWalletAdd("header_button");

    navigation.navigate(ITW_ROUTES.MAIN, {
      screen: isItWalletEnabled
        ? ITW_ROUTES.L3_ONBOARDING
        : ITW_ROUTES.ONBOARDING,
      params: { entryPoint: currentRouteName }
    });
  }, [navigation, isItWalletEnabled, currentRouteName]);
  const guardedHandleAddToWalletButtonPress = useOfflineToastGuard(
    handleAddToWalletButtonPress
  );

  useHeaderFirstLevel({
    currentRoute: ROUTES.WALLET_HOME,
    headerProps: {
      testID: "wallet-home-header-title",
      title: I18n.t("wallet.wallet"),
      animatedRef: scrollViewContentRef,
      actions: [
        {
          accessibilityLabel: I18n.t("features.wallet.home.screen.legacy.cta"),
          icon: "add",
          onPress: guardedHandleAddToWalletButtonPress
        }
      ],
      variant: "primary"
    }
  });

  /** Return to the top of the screen when the tab item is pressed */
  useTabItemPressWhenScreenActive(
    useCallback(() => {
      scrollViewContentRef.current?.scrollTo({ y: 0, animated: true });
    }, [scrollViewContentRef]),
    false
  );

  /**
   * Fetch the wallet data and enable the loading state on first render ! Note:
   * to add new content to refresh, add an action dispatch to the `walletUpdate`
   * action handler saga
   */
  useOnFirstRender(() => {
    dispatch(walletToggleLoadingState(true));
    dispatch(walletUpdate());
  });

  useFocusEffect(
    useCallback(() => {
      trackOpenWalletScreen(mixPanelCredentialDetails);
    }, [mixPanelCredentialDetails])
  );

  /**
   * Handles the "New element added" toast display once the user returns to this
   * screen
   */
  useFocusEffect(
    useCallback(() => {
      if (isNewElementAdded.current) {
        IoToast.success(I18n.t("features.wallet.home.toast.newMethod"));
        isNewElementAdded.current = false;
      }
    }, [isNewElementAdded])
  );

  const handleRefreshWallet = useCallback(() => {
    setIsRefreshing(true);
    dispatch(walletUpdate());
  }, [dispatch]);

  const proximityActionProps: IoScrollViewActions["primary"] | undefined =
    isProximityEnabled
      ? {
          label: I18n.t("features.itWallet.presentation.ctas.present"),
          icon: "productITWallet",
          iconPosition: "end",
          onPress: () => {
            trackItwProximityShowQrCode({
              credential: "general",
              position: "WALLET_HOME"
            });
            navigation.navigate(ITW_PROXIMITY_ROUTES.MAIN, {
              screen: ITW_PROXIMITY_ROUTES.PRESENTMENT,
              params: {
                source: "WALLET_HOME"
              }
            });
          },
          tourGuideProps: {
            groupId: ITW_TOUR_GROUP_ID,
            index: ITW_TOUR_STEP_QR_BUTTON,
            title: I18n.t("features.itWallet.tour.qrCode.title"),
            description: I18n.t("features.itWallet.tour.qrCode.description")
          }
        }
      : undefined;

  return (
    <>
      <IoScrollView
        actions={
          proximityActionProps
            ? { type: "SingleButton", primary: proximityActionProps }
            : undefined
        }
        animatedRef={scrollViewContentRef}
        bottomInset={Platform.OS === "ios" ? tabBarHeight : 0}
        centerContent={shouldRenderEmptyState}
        contentInsetAdjustmentBehavior="automatic"
        excludeSafeAreaMargins={true}
        refreshControlProps={{
          tintColor: undefined,
          refreshing: isRefreshing,
          onRefresh: handleRefreshWallet
        }}
      >
        <WalletCategoryFilterTabs />
        <WalletCardsContainer />
      </IoScrollView>
      {activationExitSurvey.bottomSheet}
      {credentialExitSurvey.bottomSheet}
    </>
  );
};

export { WalletHomeScreen };
