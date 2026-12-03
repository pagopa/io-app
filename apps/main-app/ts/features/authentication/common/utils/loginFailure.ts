import { CieIdModuleErrorCodes } from "@pagopa/io-react-native-cieid";
import { Event as CieEvent } from "@pagopa/react-native-cie";
import {
  WebViewErrorEvent,
  WebViewHttpErrorEvent
} from "react-native-webview/lib/WebViewTypes";

import { safeUrlParse } from "../../../../utils/url";

/**
 * An event of the CIE SDK. `"Function not supported"` is sent by the iOS SDK
 * but missing from its typings.
 */
export type CieSdkEvent = "Function not supported" | CieEvent["event"];

export type LoginFailure = {
  [K in LoginFailureKind]: {
    details: LoginFailureDetailsMap[K];
    kind: K;
    /** The reason sent to Mixpanel, written by the source of the failure. */
    reason: string;
  };
}[LoginFailureKind];

/** The failures of the given kinds, for a source that produces only those. */
export type LoginFailureOf<K extends LoginFailureKind> = Extract<
  LoginFailure,
  { kind: K }
>;

export const getWebViewFailure = ({
  nativeEvent
}: WebViewErrorEvent | WebViewHttpErrorEvent): LoginFailure => {
  if ("statusCode" in nativeEvent) {
    const { description, statusCode, url } = nativeEvent;
    return {
      kind: "webViewHttp",
      details: { description, statusCode, url },
      reason: withHost(
        description
          ? `WebView HTTP error ${statusCode} (${description})`
          : `WebView HTTP error ${statusCode}`,
        url
      )
    };
  }
  const { code, description, domain, url } = nativeEvent;
  return {
    kind: "webViewNative",
    details: { code, description, domain, url },
    reason: withHost(
      domain ? `WebView error ${code} (${domain})` : `WebView error ${code}`,
      url
    )
  };
};

/** Appends the host of the page, which tells the IdP from the IO backend. */
const withHost = (reason: string, url: string): string => {
  const host = safeUrlParse(url).match(
    parsedUrl => parsedUrl.host,
    () => ""
  );
  return host ? `${reason} on ${host}` : reason;
};

/**
 * The error code, or else the message, of a `cieIdApp` or `loginErrorPage`
 * failure: it selects the `AuthErrorScreen` content and is tracked as the error
 * code.
 */
export const getErrorCodeOrMessage = (
  failure: LoginFailure
): string | undefined => {
  const { errorCode, errorMessage } =
    failure.kind === "cieIdApp" || failure.kind === "loginErrorPage"
      ? failure.details
      : {};
  return errorCode || errorMessage;
};

type LoginFailureDetailsMap = {
  /** The Lollipop check of the `SAMLRequest` failed. */
  assertionRefVerification: { url: string };
  /** The user cancelled the login while it was loading (CieID). */
  cancelled: Record<string, never>;
  /** The CIE SDK reported an event that halts the card reading (CIE + PIN). */
  cieCard: {
    /** Sent by the SDK with every event; it matters for the PIN events. */
    attemptsLeft: number;
    event: CieSdkEvent;
  };
  /** A page of the CIE + PIN authentication step loaded with an error title. */
  cieErrorPage: { title: string; url: string };
  /** The CieID app returned an error. */
  cieIdApp: {
    /** The error code of the CieID SDK, on Android only. */
    errorCode?: CieIdModuleErrorCodes;
    /** The `cieid_error_message` of the return deep link, on iOS only. */
    errorMessage?: string;
  };
  /** The URL the CieID app returned to IO has an origin that is not allowed. */
  cieIdUrlNotAllowed: { url: string };
  /** The app of the IdP could not be opened: today only the CieID app, on iOS. */
  idpAppNotOpened: {
    /** The code of the `Linking.openURL` rejection (e.g. `EUNSPECIFIED`). */
    code?: string;
    url: string;
  };
  /** The IdP list could not be loaded. */
  idpList: { url: string };
  /** The ephemeral Lollipop key could not be generated. */
  keyGeneration: {
    /**
     * The message of the crypto error, already tracked by
     * `regenerateEphemeralKey`.
     */
    description: string;
  };
  /**
   * The Session Manager ended the flow without a token: on its `error.html`
   * page, or on `profile.html` without a token (no code or message).
   */
  loginErrorPage: {
    errorCode?: string;
    errorMessage?: string;
  };
  /** Following the `/authorize` redirects natively, outside the WebView, failed. */
  nativeRedirects: {
    /**
     * The `/authorize` URL the redirects started from, or the last redirect
     * when it has no `SAMLRequest`.
     */
    url: string;
  };
  /** The `/reserve` request failed. */
  reserve: { url: string };
  /** A page of the flow answered with an HTTP error. */
  webViewHttp: {
    /** The HTTP reason phrase (e.g. "Forbidden"): empty on iOS. */
    description: string;
    statusCode: number;
    url: string;
  };
  /** A page of the flow could not be loaded (network, SSL, ...). */
  webViewNative: {
    code: number;
    /** The error message: localized on iOS. */
    description: string;
    /** The error domain (e.g. `NSURLErrorDomain`). iOS only. */
    domain?: string;
    url: string;
  };
};

type LoginFailureKind = keyof LoginFailureDetailsMap;
