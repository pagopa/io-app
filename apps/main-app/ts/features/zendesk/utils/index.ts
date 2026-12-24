import { isReady } from "../../../common/model/RemoteValue";
import {
  AppParamsList,
  IOStackNavigationProp
} from "../../../navigation/params/AppParamsList";
import { isPanicModeActive } from "../../../utils/supportAssistance";
import { PublicSession } from "../../authentication/common/api/types";
import ZENDESK_ROUTES from "../navigation/routes";
import { type ZendeskAssistanceType } from "../store/actions";
import { ZendeskConfig } from "../store/reducers";

export const handleContactSupport = (
  navigation: IOStackNavigationProp<AppParamsList>,
  assistanceType: ZendeskAssistanceType,
  zendeskRemoteConfig: ZendeskConfig
) => {
  const canSkipCategoryChoice: boolean =
    !isReady(zendeskRemoteConfig) ||
    !!assistanceType.payment ||
    !!assistanceType.idPay;

  if (isPanicModeActive(zendeskRemoteConfig)) {
    // Go to panic mode screen
    navigation.navigate(ZENDESK_ROUTES.MAIN, {
      screen: ZENDESK_ROUTES.PANIC_MODE
    });
    return;
  }

  if (canSkipCategoryChoice) {
    navigation.navigate(ZENDESK_ROUTES.MAIN, {
      screen: ZENDESK_ROUTES.ASK_PERMISSIONS,
      params: { assistanceType }
    });
  } else {
    navigation.navigate(ZENDESK_ROUTES.MAIN, {
      screen: ZENDESK_ROUTES.CHOOSE_CATEGORY,
      params: { assistanceType }
    });
  }
};

type DefaultTokenType = Exclude<TokenType, "zendeskToken">;

type TokenType = keyof PublicSession;

const DEFAULT_TOKENS: ReadonlyArray<DefaultTokenType> = [
  "spidLevel",
  "walletToken",
  "bpdToken",
  "fimsToken",
  "lollipopAssertionRef",
  // TODO: Evaluate whether it makes sense to keep this value among the default tokens or not.
  // Depends on https://pagopa.atlassian.net/browse/IOPID-2750
  "expirationDate"
];

/**
 * @param needToRefreshZendeskToken A boolean value defining if it is necessary
 *   to add the zendesk token or not (in case it is not contained in tokenType
 *   array)
 * @param tokenType An array containing the tokens that must be transformed into
 *   a string to be passed as a parameter to the getSession(). The tokenType
 *   isn't mandatory
 * @returns A string. In the case where tokenType is passed, then the function
 *   returns a string that contains the elements included in the tokenType
 *   array, in the case where tokenType is not passed it returns a default
 *   string. In addition, if the prop needToRefreshZendeskToken is true and the
 *   value ‘zendeskToken’ is not present in the object, then it will be
 *   inserted.
 */
export const formatRequestedTokenString = (
  needToRefreshZendeskToken = false,
  tokenType: ReadonlyArray<TokenType> = []
): string => {
  const tokens = new Set<TokenType>(
    tokenType.length > 0 ? tokenType : DEFAULT_TOKENS
  );

  if (needToRefreshZendeskToken) {
    tokens.add("zendeskToken");
  }

  return `(${Array.from(tokens).join(",")})`;
};

/**
 * @param newValues Are the new values that need to be merged with the existing
 *   ones
 * @param currentValues Are the existing values
 * @returns An object containing the merge between existing and new values. If
 *   the value already exists, it is replaced with the new value. If the value
 *   is not defined, a new key is added.
 */
export const getOnlyNotAlreadyExistentValues = (
  newValues: PublicSession,
  currentValues?: PublicSession
): PublicSession => ({ ...currentValues, ...newValues });
