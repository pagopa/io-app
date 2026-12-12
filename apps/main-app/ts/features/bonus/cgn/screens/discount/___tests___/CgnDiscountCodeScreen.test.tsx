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

  it("should allow closing but not generating another code while renewal is pending", () => {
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
    expect(component.queryByTestId("generate-button")).toBeNull();
    fireEvent.press(component.getByTestId("close-button"));
    expect(mockPop).toHaveBeenCalledTimes(1);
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

  it("should clear the code on countdown expiry and accept a renewal with the same digits", async () => {
    const validOtp = {
      code: "123456" as OtpCode,
      expires_at: new Date(Date.now() + 60_000),
      ttl: 60
    };
    // Let the countdown expire before the absolute timestamp.
    const firstOtp = { ...validOtp, ttl: 1 };
    const initialState: GlobalState = {
      ...defaultState,
      bonus: {
        ...defaultState.bonus,
        cgn: {
          ...defaultState.bonus.cgn,
          merchants: {
            ...defaultState.bonus.cgn.merchants,
            selectedDiscountCode: firstOtp.code
          },
          otp: {
            ...defaultState.bonus.cgn.otp,
            data: remoteReady(firstOtp)
          }
        }
      }
    };
    const store = createStore(appReducer, initialState as any);
    const component = renderScreenWithNavigationStoreContext(
      CgnDiscountCodeScreen,
      CGN_ROUTES.DETAILS.MERCHANTS.DISCOUNT_CODE,
      {},
      store
    );

    expect(component.getByText(firstOtp.code)).toBeTruthy();
    await waitFor(
      () => expect(component.getByTestId("expired-screen")).toBeTruthy(),
      { timeout: 5_000 }
    );
    expect(
      store.getState().bonus.cgn.merchants.selectedDiscountCode
    ).toBeUndefined();
    fireEvent.press(component.getByTestId("generate-button"));
    expect(component.queryByTestId("expired-screen")).toBeNull();
    expect(component.getByTestId("discount-code-loading")).toBeTruthy();

    act(() => {
      store.dispatch(cgnGenerateOtp.success(validOtp));
      store.dispatch(setMerchantDiscountCode(validOtp.code));
    });

    expect(component.queryByTestId("expired-screen")).toBeNull();
    expect(component.getByText("123456")).toBeTruthy();
    expect(store.getState().bonus.cgn.merchants.selectedDiscountCode).toBe(
      "123456"
    );
  });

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
