import { IoColors } from "@io-app/design-system";
import { fireEvent, render } from "@testing-library/react-native";
import { Appearance } from "react-native";
import QRCode from "react-native-qrcode-svg";

import { findAllByStyle, withDarkTheme } from "../../../../../utils/testColors";
import { ItwRetryableQRCode } from "../ItwRetryableQRCode";

describe("ItwRetryableQRCode", () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it.each(["light", "dark"] as const)(
    "should render a dark QR code on a light background with the %s system theme",
    systemTheme => {
      jest.spyOn(Appearance, "getColorScheme").mockReturnValue(systemTheme);
      const Component =
        systemTheme === "dark"
          ? withDarkTheme(ItwRetryableQRCode)
          : ItwRetryableQRCode;
      const { UNSAFE_getByType } = render(
        <Component
          onRetry={jest.fn()}
          retryDescription="Retry description"
          retryLabel="Retry"
          size={200}
          value="value"
        />
      );

      const qrCode = UNSAFE_getByType(QRCode);
      expect(qrCode.props.color).toBe(IoColors.light.foreground.default);
      expect(qrCode.props.backgroundColor).toBe(
        IoColors.light.background.default
      );
      expect(qrCode.props.value).toBe("value");
    }
  );

  it("should call onRetry when the retry button is pressed", () => {
    const onRetry = jest.fn();
    const { getByText } = render(
      <ItwRetryableQRCode
        onRetry={onRetry}
        retryDescription="Retry description"
        retryLabel="Retry"
        shouldRetry={true}
        size={200}
        value="value"
      />
    );

    fireEvent.press(getByText("Retry"));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it("should use the dark neutral banner background for the retry box in dark mode", () => {
    const DarkQRCode = withDarkTheme(ItwRetryableQRCode);
    const { getByText, toJSON } = render(
      <DarkQRCode
        onRetry={jest.fn()}
        retryDescription="Retry description"
        retryLabel="Retry"
        shouldRetry={true}
        size={200}
        value="value"
      />
    );

    expect(getByText("Retry description")).toBeTruthy();
    expect(
      findAllByStyle(toJSON(), {
        aspectRatio: 1,
        backgroundColor: IoColors.dark.component.banner.background.neutral
      })
    ).toHaveLength(1);
  });
});
