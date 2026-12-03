import { NavigatorScreenParams } from "@react-navigation/native";

import { CgnMerchantDetailScreenNavigationParams } from "../screens/merchants/CgnMerchantDetailScreen";
import { CgnMerchantLandingWebviewNavigationParams } from "../screens/merchants/CgnMerchantLandingWebview";
import { CgnMerchantListByCategoryScreenNavigationParams } from "../screens/merchants/CgnMerchantsListByCategory";
import CGN_ROUTES from "./routes";

export type CgnActivationParamsList = {
  [CGN_ROUTES.ACTIVATION.COMPLETED]: undefined;
  [CGN_ROUTES.ACTIVATION.CTA_START_CGN]: undefined;
  [CGN_ROUTES.ACTIVATION.EXISTS]: undefined;
  [CGN_ROUTES.ACTIVATION.INELIGIBLE]: undefined;
  [CGN_ROUTES.ACTIVATION.INFORMATION_TOS]: undefined;
  [CGN_ROUTES.ACTIVATION.LOADING]: undefined;
  [CGN_ROUTES.ACTIVATION.PENDING]: undefined;
  [CGN_ROUTES.ACTIVATION.TIMEOUT]: undefined;
};

export type CgnDetailsParamsList = {
  [CGN_ROUTES.DETAILS.DETAILS]: undefined;
  [CGN_ROUTES.DETAILS.MERCHANTS.CATEGORIES]: undefined;
  [CGN_ROUTES.DETAILS.MERCHANTS
    .DETAIL]: CgnMerchantDetailScreenNavigationParams;
  [CGN_ROUTES.DETAILS.MERCHANTS.DISCOUNT_CODE_FAILURE]: undefined;
  [CGN_ROUTES.DETAILS.MERCHANTS.DISCOUNT_MAIN]:
    | NavigatorScreenParams<CgnDiscountParamsList>
    | undefined;
  [CGN_ROUTES.DETAILS.MERCHANTS
    .LANDING_WEBVIEW]: CgnMerchantLandingWebviewNavigationParams;
  [CGN_ROUTES.DETAILS.MERCHANTS
    .LIST_BY_CATEGORY]: CgnMerchantListByCategoryScreenNavigationParams;
  [CGN_ROUTES.DETAILS.MERCHANTS.SEARCH]: undefined;
};

export type CgnDiscountParamsList = {
  [CGN_ROUTES.DETAILS.MERCHANTS.DISCOUNT]: undefined;
  [CGN_ROUTES.DETAILS.MERCHANTS.DISCOUNT_CODE]: undefined;
};

export type CgnEYCAActivationParamsList = {
  [CGN_ROUTES.EYCA.ACTIVATION.LOADING]: undefined;
};
