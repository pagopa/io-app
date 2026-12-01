import { Platform } from "react-native";

import { NfcError } from "./types";

export const BASE_IDP_URL = "https://idserver.servizicie.interno.gov.it/idp/";

export const getDefaultIdpUrl = () =>
  Platform.select({
    ios: `${BASE_IDP_URL}Authn/SSL/Login2?`,
    android: BASE_IDP_URL
  });

/** Type guard that verifies if the given value is an {@link NfcError} */
export const isNfcError = (failure: unknown): failure is NfcError =>
  NfcError.safeParse(failure).success;
