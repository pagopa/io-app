import {
  WebViewErrorEvent,
  WebViewHttpErrorEvent
} from "react-native-webview/lib/WebViewTypes";

import {
  getLoginFailureErrorInfo,
  getWebViewFailure,
  LoginFailure
} from "../loginFailure";

const URL_WITH_QUERY = "https://example.com/page?token=secret";

describe("getWebViewFailure", () => {
  test.each<{
    event: WebViewErrorEvent | WebViewHttpErrorEvent;
    expected: LoginFailure;
    name: string;
  }>([
    {
      name: "an HTTP error with its reason phrase (Android)",
      event: {
        nativeEvent: {
          description: "Forbidden",
          statusCode: 403,
          url: URL_WITH_QUERY
        }
      } as WebViewHttpErrorEvent,
      expected: {
        kind: "webViewHttp",
        details: {
          description: "Forbidden",
          statusCode: 403,
          url: URL_WITH_QUERY
        },
        reason: "WebView HTTP error 403 (description: Forbidden)"
      }
    },
    {
      name: "an HTTP error without its reason phrase (iOS)",
      event: {
        nativeEvent: { description: "", statusCode: 500, url: URL_WITH_QUERY }
      } as WebViewHttpErrorEvent,
      expected: {
        kind: "webViewHttp",
        details: { description: "", statusCode: 500, url: URL_WITH_QUERY },
        reason: "WebView HTTP error 500 (description: )"
      }
    },
    {
      name: "a native error with its domain (iOS)",
      event: {
        nativeEvent: {
          code: -1009,
          description: "The Internet connection appears to be offline.",
          domain: "NSURLErrorDomain",
          url: URL_WITH_QUERY
        }
      } as WebViewErrorEvent,
      expected: {
        kind: "webViewNative",
        details: {
          code: -1009,
          description: "The Internet connection appears to be offline.",
          domain: "NSURLErrorDomain",
          url: URL_WITH_QUERY
        },
        reason: "WebView error -1009 (domain: NSURLErrorDomain)"
      }
    },
    {
      name: "a native error without its domain (Android)",
      event: {
        nativeEvent: { code: -2, description: "offline", url: URL_WITH_QUERY }
      } as WebViewErrorEvent,
      expected: {
        kind: "webViewNative",
        details: {
          code: -2,
          description: "offline",
          domain: undefined,
          url: URL_WITH_QUERY
        },
        reason: "WebView error -2 (domain: undefined)"
      }
    }
  ])(
    "should map $name, without the URL in the reason",
    ({ event, expected }) => {
      const failure = getWebViewFailure(event);

      expect(failure).toStrictEqual(expected);
      expect(failure.reason).not.toContain("token=secret");
    }
  );
});

describe("getLoginFailureErrorInfo", () => {
  test.each<{
    expected: ReturnType<typeof getLoginFailureErrorInfo>;
    failure: LoginFailure | undefined;
    name: string;
  }>([
    {
      name: "the code of a login error page failure",
      failure: {
        kind: "loginErrorPage",
        details: { errorCode: "1004", errorMessage: "different fiscal code" },
        reason: "a reason"
      },
      expected: {
        errorCodeOrMessage: "1004",
        errorCode: "1004",
        errorMessage: "different fiscal code"
      }
    },
    {
      name: "the message of a login error page failure without code",
      failure: {
        kind: "loginErrorPage",
        details: { errorMessage: "Missing SAMLResponse in ACS" },
        reason: "a reason"
      },
      expected: {
        errorCodeOrMessage: "Missing SAMLResponse in ACS",
        errorCode: undefined,
        errorMessage: "Missing SAMLResponse in ACS"
      }
    },
    {
      name: "the message of a login error page failure with an empty code",
      failure: {
        kind: "loginErrorPage",
        details: { errorCode: "", errorMessage: "Missing SAMLResponse in ACS" },
        reason: "a reason"
      },
      expected: {
        errorCodeOrMessage: "Missing SAMLResponse in ACS",
        errorCode: "",
        errorMessage: "Missing SAMLResponse in ACS"
      }
    },
    {
      name: "nothing for a login error page failure with no code or message",
      failure: { kind: "loginErrorPage", details: {}, reason: "a reason" },
      expected: {
        errorCodeOrMessage: undefined,
        errorCode: undefined,
        errorMessage: undefined
      }
    },
    {
      name: "the code of a CieID app failure",
      failure: {
        kind: "cieIdApp",
        details: { errorCode: "CIEID_OPERATION_CANCEL" },
        reason: "a reason"
      },
      expected: { errorCodeOrMessage: "CIEID_OPERATION_CANCEL" }
    },
    {
      name: "the message of a CieID app failure",
      failure: {
        kind: "cieIdApp",
        details: { errorMessage: "Operazione_annullata_dall'utente" },
        reason: "a reason"
      },
      expected: { errorCodeOrMessage: "Operazione_annullata_dall'utente" }
    },
    {
      name: "nothing for any other kind",
      failure: {
        kind: "webViewHttp",
        details: { description: "", statusCode: 500, url: URL_WITH_QUERY },
        reason: "a reason"
      },
      expected: {}
    },
    { name: "nothing for no failure", failure: undefined, expected: {} }
  ])("should return $name", ({ expected, failure }) => {
    expect(getLoginFailureErrorInfo(failure)).toStrictEqual(expected);
  });
});
