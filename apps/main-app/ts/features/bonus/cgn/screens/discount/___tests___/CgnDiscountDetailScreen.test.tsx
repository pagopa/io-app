import { Discount } from "@io-app/api-types/generated/definitions/cgn/merchants/Discount";
import { DiscountCodeTypeEnum } from "@io-app/api-types/generated/definitions/cgn/merchants/DiscountCodeType";
import { Merchant } from "@io-app/api-types/generated/definitions/cgn/merchants/Merchant";
import { SupportTypeEnum } from "@io-app/api-types/generated/definitions/cgn/merchants/SupportType";
import { NonEmptyString } from "@pagopa/ts-commons/lib/strings";
import { act, fireEvent, userEvent } from "@testing-library/react-native";
import { createStore } from "redux";
import { isActionOf } from "typesafe-actions";

import { remoteReady } from "../../../../../../common/model/RemoteValue";
import { applicationChangeState } from "../../../../../../store/actions/application";
import { appReducer } from "../../../../../../store/reducers";
import { GlobalState } from "../../../../../../store/reducers/types";
import { renderScreenWithNavigationStoreContext } from "../../../../../../utils/testWrapper";
import CGN_ROUTES from "../../../navigation/routes";
import { setMerchantDiscountCode } from "../../../store/actions/merchants";
import { cgnGenerateOtp } from "../../../store/actions/otp";
import CgnDiscountDetailScreen from "../CgnDiscountDetailScreen";

const renderComponent = (state: GlobalState) => {
  const store = createStore(appReducer, state as any);
  const dispatch = jest.spyOn(store, "dispatch");

  return {
    component: renderScreenWithNavigationStoreContext(
      CgnDiscountDetailScreen,
      CGN_ROUTES.DETAILS.MERCHANTS.DISCOUNT,
      {},
      store
    ),
    dispatch,
    store
  };
};

const mockNavigate = jest.fn();
const mockIsFocused = jest.fn();

jest.mock("@react-navigation/native", () => ({
  ...jest.requireActual<typeof import("@react-navigation/native")>(
    "@react-navigation/native"
  ),
  useNavigation: () => ({
    addListener: jest.fn(),
    isFocused: mockIsFocused,
    navigate: mockNavigate,
    setOptions: jest.fn()
  })
}));

const discountDetailsMock: Discount = {
  id: "12345" as NonEmptyString,
  name: "Test Discount" as NonEmptyString,
  startDate: new Date(),
  endDate: new Date(),
  productCategories: [],
  description: "Description of test discount" as NonEmptyString,
  discount: 10,
  condition: "Test condition" as NonEmptyString,
  discountUrl: "https://example.com" as NonEmptyString
};

const mockSelectedMerchant: Merchant = {
  id: "12345" as NonEmptyString,
  name: "Test Merchant" as NonEmptyString,
  description: "Description of test merchant" as NonEmptyString,
  websiteUrl: "https://example.com" as NonEmptyString,
  allNationalAddresses: false,
  discounts: [],
  supportType: SupportTypeEnum.EMAILADDRESS,
  supportValue: "10" as NonEmptyString,
  discountCodeType: DiscountCodeTypeEnum.api
};

const globalState = appReducer(undefined, applicationChangeState("active"));

describe("CgnDiscountDetailScreen", () => {
  beforeEach(() => {
    mockNavigate.mockClear();
    mockIsFocused.mockReturnValue(true);
  });

  it("should render correctly", () => {
    const { component } = renderComponent(globalState);

    expect(component.toJSON()).toMatchSnapshot();
  });

  it("should navigate to discount code screen on button press", async () => {
    const initialState = {
      ...globalState,
      bonus: {
        ...globalState.bonus,
        cgn: {
          ...globalState.bonus.cgn,
          merchants: {
            ...globalState.bonus.cgn.merchants,
            selectedDiscount: remoteReady(discountDetailsMock),
            selectedMerchant: remoteReady(mockSelectedMerchant)
          }
        }
      }
    };

    const { component, store } = renderComponent(initialState);

    act(() => {
      store.dispatch(setMerchantDiscountCode("12345"));
    });
    const navigationButton = component.getByTestId("discount-code-button");
    expect(navigationButton).toBeTruthy();

    userEvent.setup();
    await userEvent.press(navigationButton);

    expect(mockNavigate).toHaveBeenCalledWith(
      CGN_ROUTES.DETAILS.MERCHANTS.DISCOUNT_CODE
    );
  });

  it.each([
    { name: "success", callback: "onSuccess", focused: true },
    { name: "failure", callback: "onError", focused: true },
    { name: "leaving the detail screen", callback: "onSuccess", focused: false }
  ] as const)(
    "should wait for the OTP result: $name",
    ({ callback, focused }) => {
      const initialState = {
        ...globalState,
        bonus: {
          ...globalState.bonus,
          cgn: {
            ...globalState.bonus.cgn,
            merchants: {
              ...globalState.bonus.cgn.merchants,
              selectedDiscount: remoteReady(discountDetailsMock),
              selectedMerchant: remoteReady(mockSelectedMerchant)
            }
          }
        }
      };

      const { component, dispatch } = renderComponent(initialState);

      fireEvent.press(component.getByTestId("discount-code-button"));

      expect(component.getByTestId("discount-code-button")).toBeDisabled();
      expect(mockNavigate).not.toHaveBeenCalled();

      const request = dispatch.mock.calls
        .map(([action]) => action)
        .find(isActionOf(cgnGenerateOtp.request));
      expect(request).toBeDefined();
      mockIsFocused.mockReturnValue(focused);
      request?.payload[callback]();
      if (focused) {
        expect(mockNavigate).toHaveBeenCalledWith(
          CGN_ROUTES.DETAILS.MERCHANTS.DISCOUNT_CODE
        );
      } else {
        expect(mockNavigate).not.toHaveBeenCalled();
      }
    }
  );

  it("should show footer actions if applicable", () => {
    const initialState = {
      ...globalState,
      bonus: {
        ...globalState.bonus,
        cgn: {
          ...globalState.bonus.cgn,
          merchants: {
            ...globalState.bonus.cgn.merchants,
            selectedDiscount: remoteReady(discountDetailsMock),
            selectedMerchant: remoteReady(mockSelectedMerchant)
          }
        }
      }
    };

    const { component } = renderComponent(initialState);

    expect(component.getByTestId("discount-code-button")).toBeTruthy();
    expect(component.getByTestId("discount-url-button")).toBeTruthy();
  });

  it("should navigate to landing page webview on button press", async () => {
    const initialState = {
      ...globalState,
      bonus: {
        ...globalState.bonus,
        cgn: {
          ...globalState.bonus.cgn,
          merchants: {
            ...globalState.bonus.cgn.merchants,
            selectedDiscount: remoteReady({
              ...discountDetailsMock,
              landingPageUrl: "https://example.com/landing" as NonEmptyString,
              landingPageReferrer: "referrer" as NonEmptyString
            }),
            selectedMerchant: remoteReady({
              ...mockSelectedMerchant,
              discountCodeType: DiscountCodeTypeEnum.landingpage
            })
          }
        }
      }
    };

    const { component } = renderComponent(initialState);

    fireEvent.press(component.getByTestId("discount-code-button"));

    expect(mockNavigate).toHaveBeenCalledWith(CGN_ROUTES.DETAILS.MAIN, {
      screen: CGN_ROUTES.DETAILS.MERCHANTS.LANDING_WEBVIEW,
      params: {
        landingPageUrl: "https://example.com/landing",
        landingPageReferrer: "referrer"
      }
    });
  });
});
