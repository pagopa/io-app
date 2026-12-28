import { AccessibilityInfo } from "react-native";
import { useSharedValue } from "react-native-reanimated";
import { type Metrics, SafeAreaProvider } from "react-native-safe-area-context";

import { renderWithExperimentalEnabledContextProvider } from "../../../utils/testing";
import {
  hasReachedTitleVisibilityThreshold,
  HeaderSecondLevel
} from "../HeaderSecondLevel";

const safeAreaMetrics: Metrics = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 47, left: 0, right: 0, bottom: 34 }
};

const HeaderTestHarness = ({
  hideTitleUntilScroll,
  ignoreAccessibilityCheck
}: {
  hideTitleUntilScroll: boolean;
  ignoreAccessibilityCheck: boolean;
}) => {
  const contentOffsetY = useSharedValue(0);

  return (
    <HeaderSecondLevel
      backAccessibilityLabel="Indietro"
      firstAction={{
        accessibilityLabel: "Aiuto contestuale",
        icon: "help",
        onPress: jest.fn()
      }}
      goBack={jest.fn()}
      ignoreAccessibilityCheck={ignoreAccessibilityCheck}
      scrollValues={
        hideTitleUntilScroll ? { contentOffsetY, triggerOffset: 1 } : undefined
      }
      title="Carta giovani nazionale"
      type="singleAction"
    />
  );
};

const renderHeader = (
  ignoreAccessibilityCheck: boolean,
  hideTitleUntilScroll = false
) =>
  renderWithExperimentalEnabledContextProvider(
    <SafeAreaProvider initialMetrics={safeAreaMetrics}>
      <HeaderTestHarness
        hideTitleUntilScroll={hideTitleUntilScroll}
        ignoreAccessibilityCheck={ignoreAccessibilityCheck}
      />
    </SafeAreaProvider>
  );

describe("HeaderSecondLevel", () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it("does not focus the visible title when accessibility focus checks are ignored", () => {
    const setAccessibilityFocusSpy = jest.spyOn(
      AccessibilityInfo,
      "setAccessibilityFocus"
    );

    const { getByRole, UNSAFE_getByProps } = renderHeader(true);

    expect(setAccessibilityFocusSpy).not.toHaveBeenCalled();
    expect(
      getByRole("header", { name: "Carta giovani nazionale" })
    ).toBeTruthy();
    expect(
      UNSAFE_getByProps({ accessibilityLabel: "Carta giovani nazionale" }).props
    ).toMatchObject({
      accessible: true,
      accessibilityElementsHidden: false
    });
    expect(getByRole("button", { name: "Indietro" })).toBeTruthy();
    expect(getByRole("button", { name: "Aiuto contestuale" })).toBeTruthy();
  });

  it("hides the title from accessibility while it is visually hidden", () => {
    const setAccessibilityFocusSpy = jest.spyOn(
      AccessibilityInfo,
      "setAccessibilityFocus"
    );

    const { getByRole, queryByRole, UNSAFE_getByProps } = renderHeader(
      false,
      true
    );

    expect(setAccessibilityFocusSpy).not.toHaveBeenCalled();
    expect(
      UNSAFE_getByProps({ accessibilityLabel: "Carta giovani nazionale" }).props
    ).toMatchObject({
      accessible: false,
      accessibilityElementsHidden: true
    });
    expect(
      queryByRole("header", { name: "Carta giovani nazionale" })
    ).toBeNull();
    expect(getByRole("button", { name: "Indietro" })).toBeTruthy();
    expect(getByRole("button", { name: "Aiuto contestuale" })).toBeTruthy();
  });

  it("continues focusing the title when accessibility focus checks are enabled", () => {
    const setAccessibilityFocusSpy = jest.spyOn(
      AccessibilityInfo,
      "setAccessibilityFocus"
    );

    const { getByRole } = renderHeader(false);

    expect(setAccessibilityFocusSpy).toHaveBeenCalled();
    expect(
      getByRole("header", { name: "Carta giovani nazionale" })
    ).toBeTruthy();
  });
});

describe("hasReachedTitleVisibilityThreshold", () => {
  it.each([
    {
      name: "at a positive threshold",
      offset: 1,
      threshold: 1,
      expected: true
    },
    {
      name: "below a positive threshold",
      offset: 0.9,
      threshold: 1,
      expected: false
    },
    { name: "at zero", offset: 0, threshold: 0, expected: false },
    { name: "past zero", offset: 0.1, threshold: 0, expected: true }
  ])("$name", ({ offset, threshold, expected }) => {
    expect(hasReachedTitleVisibilityThreshold(offset, threshold)).toBe(
      expected
    );
  });
});
