import { fireEvent, render } from "@testing-library/react-native";
import { Platform } from "react-native";

import { useScaleAnimation } from "../../../../hooks";
import { IoButton } from "../IoButton";
import { useButtonAnimatedStyles } from "../useButtonAnimatedStyles";

jest.mock("../useButtonAnimatedStyles", () => ({
  useButtonAnimatedStyles: jest.fn(() => ({}))
}));

jest.mock("../../../../hooks", () => ({
  ...jest.requireActual("../../../../hooks"),
  useScaleAnimation: jest.fn(
    jest.requireActual("../../../../hooks").useScaleAnimation
  )
}));

describe("IoButton press feedback", () => {
  const originalOS = Platform.OS;

  afterEach(() => {
    Object.defineProperty(Platform, "OS", { value: originalOS });
    jest.clearAllMocks();
  });

  test.each([
    { name: "Android", os: "android", source: "isPressed" },
    { name: "iOS", os: "ios", source: "progress" }
  ] as const)("uses $source for colors on $name", ({ os, source }) => {
    Object.defineProperty(Platform, "OS", { value: os });
    const onPress = jest.fn();
    const { getByRole } = render(<IoButton label="Test" onPress={onPress} />);
    const button = getByRole("button");
    const animation = jest.mocked(useScaleAnimation).mock.results[0].value;
    const colors = jest.mocked(useButtonAnimatedStyles).mock.calls[0][2];

    expect(colors).toBe(animation[source]);
    fireEvent(button, "pressIn");
    expect(animation.isPressed.value).toBe(1);
    fireEvent(button, "pressOut");
    expect(animation.isPressed.value).toBe(0);
    expect(onPress).not.toHaveBeenCalled();
  });
});
