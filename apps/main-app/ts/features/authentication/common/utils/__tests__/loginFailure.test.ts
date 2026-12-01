import {
  WebViewErrorEvent,
  WebViewHttpErrorEvent
} from "react-native-webview/lib/WebViewTypes";

import {
  getAuthErrorKey,
  getLoginFailureReason,
  getWebViewFailure,
  LoginFailure,
  toRedirectsFailureReason
} from "../loginFailure";

const URL_WITH_QUERY = "https://example.com/page?token=secret";

describe("getWebViewFailure", () => {
  test.each<{
    event: WebViewErrorEvent | WebViewHttpErrorEvent;
    expected: LoginFailure;
    name: string;
  }>([
    {
      name: "an HTTP error",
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
        }
      }
    },
    {
      name: "a native error",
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
        }
      }
    }
  ])("should map $name with the fields of the event", ({ event, expected }) => {
    expect(getWebViewFailure(event)).toStrictEqual(expected);
  });
});

describe("getLoginFailureReason", () => {
  test.each<{ expected: string; failure: LoginFailure; name: string }>([
    {
      name: "code and message",
      failure: {
        kind: "loginErrorPage",
        details: { errorCode: "1001", errorMessage: "minor" }
      },
      expected: "login failure with code (1001) and message (minor)"
    },
    {
      name: "code only",
      failure: { kind: "loginErrorPage", details: { errorCode: "1001" } },
      expected: "login failure with code (1001)"
    },
    {
      name: "message only",
      failure: { kind: "loginErrorPage", details: { errorMessage: "minor" } },
      expected: "login failure with message (minor)"
    },
    {
      name: "no code or message",
      failure: { kind: "loginErrorPage", details: {} },
      expected: "login failure with no code or message"
    },
    {
      name: "the CieID app prefix",
      failure: {
        kind: "cieIdApp",
        details: { errorCode: "CIEID_OPERATION_CANCEL" }
      },
      expected: "CieID app failure with code (CIEID_OPERATION_CANCEL)"
    }
  ])("should describe $name", ({ expected, failure }) => {
    expect(getLoginFailureReason(failure)).toBe(expected);
  });

  test.each<{ expected: string; failure: LoginFailure; name: string }>([
    {
      name: "a CIE card failure",
      failure: {
        kind: "cieCard",
        details: { attemptsLeft: 2, event: "ON_PIN_ERROR" }
      },
      expected: "cie card failure (ON_PIN_ERROR)"
    },
    {
      name: "an IdP app not opened with code",
      failure: {
        kind: "idpAppNotOpened",
        details: { code: "EUNSPECIFIED", url: URL_WITH_QUERY }
      },
      expected: "idp app not opened (EUNSPECIFIED)"
    },
    {
      name: "an IdP app not opened without code",
      failure: { kind: "idpAppNotOpened", details: { url: URL_WITH_QUERY } },
      expected: "idp app not opened"
    },
    {
      name: "a WebView HTTP error",
      failure: {
        kind: "webViewHttp",
        details: { description: "", statusCode: 500, url: URL_WITH_QUERY }
      },
      expected: "webview http error (500)"
    },
    {
      name: "a WebView native error",
      failure: {
        kind: "webViewNative",
        details: { code: -2, description: "offline", url: URL_WITH_QUERY }
      },
      expected: "webview error (-2)"
    }
  ])("should describe $name without its URL", ({ expected, failure }) => {
    const reason = getLoginFailureReason(failure);

    expect(reason).toBe(expected);
    expect(reason).not.toContain(URL_WITH_QUERY);
  });
});

describe("getAuthErrorKey", () => {
  test.each<{
    expected: string | undefined;
    failure: LoginFailure;
    name: string;
  }>([
    {
      name: "the code of a login error page failure",
      failure: {
        kind: "loginErrorPage",
        details: { errorCode: "1004", errorMessage: "different fiscal code" }
      },
      expected: "1004"
    },
    {
      name: "the message of a login error page failure without code",
      failure: {
        kind: "loginErrorPage",
        details: { errorMessage: "Missing SAMLResponse in ACS" }
      },
      expected: "Missing SAMLResponse in ACS"
    },
    {
      name: "the message of a login error page failure with an empty code",
      failure: {
        kind: "loginErrorPage",
        details: { errorCode: "", errorMessage: "Missing SAMLResponse in ACS" }
      },
      expected: "Missing SAMLResponse in ACS"
    },
    {
      name: "nothing for a login error page failure with no code or message",
      failure: { kind: "loginErrorPage", details: {} },
      expected: undefined
    },
    {
      name: "the code of a CieID app failure",
      failure: {
        kind: "cieIdApp",
        details: { errorCode: "CIEID_OPERATION_CANCEL" }
      },
      expected: "CIEID_OPERATION_CANCEL"
    },
    {
      name: "the message of a CieID app failure",
      failure: {
        kind: "cieIdApp",
        details: { errorMessage: "Operazione_annullata_dall'utente" }
      },
      expected: "Operazione_annullata_dall'utente"
    },
    {
      name: "nothing for any other kind",
      failure: {
        kind: "webViewHttp",
        details: { description: "", statusCode: 500, url: URL_WITH_QUERY }
      },
      expected: undefined
    }
  ])("should return $name", ({ expected, failure }) => {
    expect(getAuthErrorKey(failure)).toBe(expected);
  });
});

describe("toRedirectsFailureReason", () => {
  test.each<{ expected: string; failure: LoginFailure; name: string }>([
    {
      name: "the legacy string for a key generation failure",
      failure: {
        kind: "keyGeneration",
        details: { reason: "Key generation failed" }
      },
      expected: "Missing publicKey"
    },
    {
      name: "the reason of any other failure",
      failure: {
        kind: "nativeRedirects",
        details: {
          reason: "Missing SAMLRequest parameter in URL",
          url: URL_WITH_QUERY
        }
      },
      expected: "Missing SAMLRequest parameter in URL"
    }
  ])("should return $name", ({ expected, failure }) => {
    expect(toRedirectsFailureReason(failure)).toBe(expected);
  });
});
