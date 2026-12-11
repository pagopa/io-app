import { ServiceId } from "@io-app/api-types/generated/definitions/services/ServiceId";
import { GestureResponderEvent } from "react-native";

import {
  getServiceActionsProps,
  getServiceShareUrl,
  isServiceShareable
} from "..";
import { IOScrollViewActions } from "../../../../../components/ui/IOScrollView";
import { CTA, CTAS } from "../../../../../types/LocalizedCTAs";

const mockSpecialAction: IOScrollViewActions["primary"] = {
  label: "Special action",
  onPress: jest.fn()
};
const mockCta1: CTA = { text: "CTA 1", action: "" };
const mockCta2: CTA = { text: "CTA 2", action: "" };
const mockBothCTAs: CTAS = { cta_1: mockCta1, cta_2: mockCta2 };
const mockOnlyCTA1: CTAS = { cta_1: mockCta1 };

const mockPressCta = jest.fn();
const mockEvent = {} as GestureResponderEvent;

describe("getServiceActionsProps", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("returns ThreeButtons when Special Action, CTA 1 and CTA 2 are present", () => {
    const actions = getServiceActionsProps(
      mockSpecialAction,
      mockBothCTAs,
      mockPressCta
    );
    expect(actions).toBeDefined();
    expect(actions?.type).toBe("ThreeButtons");
    expect(actions?.primary).toEqual(mockSpecialAction);
    expect(actions?.secondary?.label).toBe(mockCta1.text);
    expect(actions?.tertiary?.label).toBe(mockCta2.text);

    actions?.secondary?.onPress(mockEvent);
    expect(mockPressCta).toHaveBeenCalledWith(mockCta1, "custom_1");
    actions?.tertiary?.onPress(mockEvent);
    expect(mockPressCta).toHaveBeenCalledWith(mockCta2, "custom_2");
  });

  it("returns TwoButtons when Special Action and CTA 1 are present", () => {
    const actions = getServiceActionsProps(
      mockSpecialAction,
      mockOnlyCTA1,
      mockPressCta
    );
    expect(actions?.type).toBe("TwoButtons");
    expect(actions?.primary).toEqual(mockSpecialAction);
    expect(actions?.secondary?.label).toBe(mockCta1.text);

    actions?.secondary?.onPress(mockEvent);
    expect(mockPressCta).toHaveBeenCalledWith(mockCta1, "custom_1");
  });

  it("returns TwoButtons when CTA 1 and CTA 2 are present", () => {
    const actions = getServiceActionsProps(
      undefined,
      mockBothCTAs,
      mockPressCta
    );
    expect(actions?.type).toBe("TwoButtons");
    expect(actions?.primary?.label).toBe(mockCta1.text);
    expect(actions?.secondary?.label).toBe(mockCta2.text);

    actions?.primary?.onPress(mockEvent);
    expect(mockPressCta).toHaveBeenCalledWith(mockCta1, "custom_1");
    actions?.secondary?.onPress(mockEvent);
    expect(mockPressCta).toHaveBeenCalledWith(mockCta2, "custom_2");
  });

  it("returns SingleButton when only Special Action is present", () => {
    const actions = getServiceActionsProps(
      mockSpecialAction,
      undefined,
      mockPressCta
    );
    expect(actions?.type).toBe("SingleButton");
    expect(actions?.primary).toEqual(mockSpecialAction);
  });

  it("returns SingleButton when only CTA 1 is present", () => {
    const actions = getServiceActionsProps(
      undefined,
      mockOnlyCTA1,
      mockPressCta
    );
    expect(actions?.type).toBe("SingleButton");
    expect(actions?.primary?.label).toBe(mockCta1.text);

    actions?.primary?.onPress(mockEvent);
    expect(mockPressCta).toHaveBeenCalledWith(mockCta1, "custom_1");
  });

  it("returns undefined when no actions are present", () => {
    const actions = getServiceActionsProps(undefined, undefined, mockPressCta);
    expect(actions).toBeUndefined();
  });
});

describe("isServiceShareable", () => {
  const fimsCta: CTA = { text: "SSO", action: "iosso://https://example.com" };
  const webCta: CTA = { text: "Web", action: "https://example.com" };

  it.each([
    { name: "no CTAs", ctas: undefined, expected: false },
    { name: "only non SSO CTAs", ctas: { cta_1: webCta }, expected: false },
    { name: "SSO as cta_1", ctas: { cta_1: fimsCta }, expected: true },
    {
      name: "SSO as cta_2",
      ctas: { cta_1: webCta, cta_2: fimsCta },
      expected: true
    }
  ])("returns $expected with $name", ({ ctas, expected }) => {
    expect(isServiceShareable(ctas as CTAS | undefined)).toBe(expected);
  });
});

describe("getServiceShareUrl", () => {
  it("builds the universal link to the service detail", () => {
    expect(getServiceShareUrl("a b" as ServiceId)).toBe(
      "https://continua.io.pagopa.it/services/service-detail?serviceId=a%20b"
    );
  });
});
