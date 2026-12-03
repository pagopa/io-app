import { OtpCode } from "@io-app/api-types/generated/definitions/cgn/OtpCode";
import { IOColors } from "@io-app/design-system";
import { act, fireEvent, waitFor } from "@testing-library/react-native";
import { createStore } from "redux";

import {
  remoteError,
  remoteLoading,
  remoteReady
} from "../../../../../../common/model/RemoteValue";
import { applicationChangeState } from "../../../../../../store/actions/application";
import { appReducer } from "../../../../../../store/reducers";
import { GlobalState } from "../../../../../../store/reducers/types";
import {
  findAllByStyle,
  withDarkTheme
} from "../../../../../../utils/testColors";
import { renderScreenWithNavigationStoreContext } from "../../../../../../utils/testWrapper";
import CGN_ROUTES from "../../../navigation/routes";
import { setMerchantDiscountCode } from "../../../store/actions/merchants";
import { cgnGenerateOtp } from "../../../store/actions/otp";
import CgnDiscountCodeScreen from "../CgnDiscountCodeScreen";

const renderComponent = (
  state: GlobalState,
  theme: "dark" | "light" = "light"
) => {
  const store = createStore(appReducer, state as any);

  return renderScreenWithNavigationStoreContext(
    theme === "dark"
      ? withDarkTheme(CgnDiscountCodeScreen)
      : CgnDiscountCodeScreen,
    CGN_ROUTES.DETAILS.MERCHANTS.DISCOUNT_CODE,
    {},
    store
  );
};

const mockNavigate = jest.fn();
const mockPop = jest.fn();
const mockSetOptions = jest.fn();

jest.mock("@react-navigation/native", () => ({
  ...jest.requireActual<typeof import("@react-navigation/native")>(
    "@react-navigation/native"
  ),
  useNavigation: () => ({
    addListener: jest.fn(),
    navigate: mockNavigate,
    pop: mockPop,
    setOptions: mockSetOptions
  })
}));

const globalState = appReducer(undefined, applicationChangeState("active"));

const defaultState: GlobalState = {
  ...globalState,
  bonus: {
    ...globalState.bonus,
    cgn: {
      ...globalState.bonus.cgn,
      otp: {
        ...globalState.bonus.cgn.otp,
        data: remoteReady({
          code: "123456" as OtpCode,
          expires_at: new Date(),
          ttl: 100
        })
      }
    }
  }
};

describe("CgnDiscountCodeScreen", () => {
  beforeEach(() => {
    mockNavigate.mockClear();
    mockPop.mockClear();
    mockSetOptions.mockClear();
  });

  it("should show an error screen when the OTP request fails", () => {
    const errorState: GlobalState = {
      ...globalState,
      bonus: {
        ...globalState.bonus,
        cgn: {
          ...globalState.bonus.cgn,
          otp: {
            ...globalState.bonus.cgn.otp,
            data: remoteError({
              kind: "generic",
              value: new Error("OTP request failed")
            })
          }
        }
      }
    };

    const component = renderComponent(errorState);
    fireEvent.press(component.getByTestId("close-button"));

    expect(mockPop).toHaveBeenCalledTimes(1);
  });

  it("should show a loading screen while the OTP request is pending", () => {
    const loadingState: GlobalState = {
      ...globalState,
      bonus: {
        ...globalState.bonus,
        cgn: {
          ...globalState.bonus.cgn,
          otp: {
            ...globalState.bonus.cgn.otp,
            data: remoteLoading
          }
        }
      }
    };

    const component = renderComponent(loadingState);

    expect(component.getByTestId("discount-code-loading")).toBeTruthy();
  });

  it("should hide the navigation header when the code has expired", () => {
    const expiredState: GlobalState = {
      ...defaultState,
      bonus: {
        ...defaultState.bonus,
        cgn: {
          ...defaultState.bonus.cgn,
          merchants: {
            ...defaultState.bonus.cgn.merchants,
            selectedDiscountCode: "123456"
          }
        }
      }
    };

    const component = renderComponent(expiredState);

    expect(component.getByTestId("expired-screen")).toBeTruthy();
    expect(mockSetOptions).toHaveBeenCalledWith({ headerShown: false });
  });

  it("should show the navigation header when a valid code is available", () => {
    const validState: GlobalState = {
      ...defaultState,
      bonus: {
        ...defaultState.bonus,
        cgn: {
          ...defaultState.bonus.cgn,
          merchants: {
            ...defaultState.bonus.cgn.merchants,
            selectedDiscountCode: "123456"
          },
          otp: {
            ...defaultState.bonus.cgn.otp,
            data: remoteReady({
              code: "123456" as OtpCode,
              expires_at: new Date(Date.now() + 60_000),
              ttl: 60
            })
          }
        }
      }
    };

    const component = renderComponent(validState);

    expect(component.getByText("123456")).toBeTruthy();
    expect(mockSetOptions).toHaveBeenCalledWith({ headerShown: true });
  });

  it("should render correctly", () => {
    const component = renderComponent(defaultState);
    expect(component.toJSON()).toMatchSnapshot();
  });

  it("should navigate back", () => {
    const component = renderComponent(defaultState);

    const back = component.getByTestId("close-button");
    fireEvent.press(back);

    expect(mockPop).toHaveBeenCalled();
  });

  it("should generate new discount code", () => {
    const state = {
      ...defaultState,
      bonus: {
        ...defaultState.bonus,
        cgn: {
          ...defaultState.bonus.cgn,
          otp: {
            ...defaultState.bonus.cgn.otp,
            data: remoteReady({
              code: "123456" as OtpCode,
              expires_at: new Date(),
              ttl: 0
            })
          }
        }
      }
    };
    const component = renderComponent(state);

    const generateButton = component.getByTestId("generate-button");
    fireEvent.press(generateButton);

    expect(mockNavigate).not.toHaveBeenCalled();
  });

  it("should show the generate button as loading while a new code is loading", () => {
    const expiredState: GlobalState = {
      ...defaultState,
      bonus: {
        ...defaultState.bonus,
        cgn: {
          ...defaultState.bonus.cgn,
          otp: {
            ...defaultState.bonus.cgn.otp,
            data: remoteReady({
              code: "123456" as OtpCode,
              expires_at: new Date(),
              ttl: 0
            })
          }
        }
      }
    };
    const store = createStore(appReducer, expiredState as any);
    const component = renderScreenWithNavigationStoreContext(
      CgnDiscountCodeScreen,
      CGN_ROUTES.DETAILS.MERCHANTS.DISCOUNT_CODE,
      {},
      store
    );
    expect(
      component.getByTestId("generate-button").props.accessibilityState
    ).not.toMatchObject({ busy: true });

    const generateButton = component.getByTestId("generate-button");
    const actionButtonContainer = component.getByTestId(
      "generate-button-container"
    );
    expect(actionButtonContainer.props.onLayout).toBeDefined();
    fireEvent(actionButtonContainer, "layout", {
      nativeEvent: {
        layout: {
          height: 48,
          width: 200,
          x: 0,
          y: 0
        }
      }
    });
    fireEvent.press(generateButton);

    const loadingButton = component.getByTestId("generate-button");
    expect(loadingButton.props.accessibilityState).toMatchObject({
      busy: true,
      disabled: true
    });
    expect(
      component.getByTestId("generate-button-container").props.style
    ).toMatchObject({
      width: 200
    });
  });

  it("should reset a newly generated code if it is already expired", () => {
    const expiredOtp = {
      code: "123456" as OtpCode,
      expires_at: new Date(),
      ttl: 0
    };
    const expiredState: GlobalState = {
      ...defaultState,
      bonus: {
        ...defaultState.bonus,
        cgn: {
          ...defaultState.bonus.cgn,
          otp: {
            ...defaultState.bonus.cgn.otp,
            data: remoteReady(expiredOtp)
          }
        }
      }
    };
    const store = createStore(appReducer, expiredState as any);
    renderScreenWithNavigationStoreContext(
      CgnDiscountCodeScreen,
      CGN_ROUTES.DETAILS.MERCHANTS.DISCOUNT_CODE,
      {},
      store
    );

    act(() => {
      store.dispatch(setMerchantDiscountCode("NEW-CODE"));
      store.dispatch(cgnGenerateOtp.success(expiredOtp));
    });

    expect(
      store.getState().bonus.cgn.merchants.selectedDiscountCode
    ).toBeUndefined();
  });

  it("should show a renewed code that repeats the expired six-digit code", () => {
    const expiredOtp = {
      code: "123456" as OtpCode,
      expires_at: new Date(),
      ttl: 0
    };
    const validOtp = {
      code: "123456" as OtpCode,
      expires_at: new Date(Date.now() + 60_000),
      ttl: 60
    };
    const expiredState: GlobalState = {
      ...defaultState,
      bonus: {
        ...defaultState.bonus,
        cgn: {
          ...defaultState.bonus.cgn,
          otp: {
            ...defaultState.bonus.cgn.otp,
            data: remoteReady(expiredOtp)
          }
        }
      }
    };
    const store = createStore(appReducer, expiredState as any);
    const component = renderScreenWithNavigationStoreContext(
      CgnDiscountCodeScreen,
      CGN_ROUTES.DETAILS.MERCHANTS.DISCOUNT_CODE,
      {},
      store
    );

    expect(component.getByTestId("expired-screen")).toBeTruthy();
    fireEvent.press(component.getByTestId("generate-button"));

    act(() => {
      store.dispatch(setMerchantDiscountCode("123456"));
      store.dispatch(cgnGenerateOtp.success(validOtp));
    });

    expect(component.queryByTestId("expired-screen")).toBeNull();
    expect(component.getByText("123456")).toBeTruthy();
    expect(store.getState().bonus.cgn.merchants.selectedDiscountCode).toBe(
      "123456"
    );
  });

  it("should reset the cached code when the countdown expires", async () => {
    const otp = {
      code: "123456" as OtpCode,
      expires_at: new Date(Date.now() + 10_000),
      ttl: 10
    };
    const state: GlobalState = {
      ...defaultState,
      bonus: {
        ...defaultState.bonus,
        cgn: {
          ...defaultState.bonus.cgn,
          merchants: {
            ...defaultState.bonus.cgn.merchants,
            selectedDiscountCode: "ABC123"
          },
          otp: {
            ...defaultState.bonus.cgn.otp,
            data: remoteReady(otp)
          }
        }
      }
    };
    const store = createStore(appReducer, state as any);
    const component = renderScreenWithNavigationStoreContext(
      CgnDiscountCodeScreen,
      CGN_ROUTES.DETAILS.MERCHANTS.DISCOUNT_CODE,
      {},
      store
    );
    expect(component.queryByTestId("expired-screen")).toBeNull();
    expect(store.getState().bonus.cgn.merchants.selectedDiscountCode).toBe(
      "ABC123"
    );

    await waitFor(
      () =>
        expect(
          store.getState().bonus.cgn.merchants.selectedDiscountCode
        ).toBeUndefined(),
      { timeout: 12_000 }
    );
  }, 15_000);

  it("should draw the code box border with the dark stroke token in dark mode", () => {
    const state: GlobalState = {
      ...defaultState,
      bonus: {
        ...defaultState.bonus,
        cgn: {
          ...defaultState.bonus.cgn,
          merchants: {
            ...defaultState.bonus.cgn.merchants,
            selectedDiscountCode: "ABC123"
          },
          otp: {
            ...defaultState.bonus.cgn.otp,
            data: remoteReady({
              code: "123456" as OtpCode,
              expires_at: new Date(Date.now() + 60_000),
              ttl: 60
            })
          }
        }
      }
    };
    const { toJSON } = renderComponent(state, "dark");

    expect(
      findAllByStyle(toJSON(), {
        borderColor: IOColors.dark.stroke.default,
        borderWidth: 1
      })
    ).toHaveLength(1);
  });
});
