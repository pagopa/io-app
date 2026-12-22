import { fireEvent, render } from "@testing-library/react-native";
import { ComponentType, PropsWithChildren } from "react";
import { Text, View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { useIOBottomSheetModal } from "../bottomSheet";

type MockBottomSheetModalProps = PropsWithChildren<{
  enableDynamicSizing?: boolean;
  enablePanDownToClose?: boolean;
  handleComponent?: ComponentType | null;
  snapPoints?: Array<number | string>;
}>;

const mockBottomSheetModal = jest.fn(
  ({ children }: MockBottomSheetModalProps) => children
);

jest.mock("@expo/ui/community/bottom-sheet", () => ({
  ...jest.requireActual("../../../__mocks__/@expo/ui/community/bottom-sheet"),
  BottomSheetModal: (props: MockBottomSheetModalProps) =>
    mockBottomSheetModal(props)
}));

describe(useIOBottomSheetModal, () => {
  beforeEach(jest.clearAllMocks);

  it("renders a dynamic native Expo bottom sheet", () => {
    renderBottomSheet();

    expect(mockBottomSheetModal).toHaveBeenCalled();
    expect(mockBottomSheetModal.mock.lastCall?.[0]).toMatchObject({
      enableDynamicSizing: true,
      enablePanDownToClose: true,
      handleComponent: null
    });
  });

  it("renders the header only once the sheet is presented", () => {
    const { queryByText, getByText } = renderBottomSheet();
    expect(queryByText("Title")).toBeNull();

    fireEvent.press(getByText("Present"));

    expect(queryByText("Title")).not.toBeNull();
  });

  it("passes explicit snap points to the Expo bottom sheet", () => {
    renderBottomSheet(true);

    expect(mockBottomSheetModal.mock.lastCall?.[0]).toMatchObject({
      enableDynamicSizing: false,
      snapPoints: [300, "80%"]
    });
  });
});

const renderBottomSheet = (withSnapPoints = false) => {
  const Component = () => {
    const { bottomSheet, present } = useIOBottomSheetModal({
      component: <View />,
      snapPoint: withSnapPoints
        ? ([300, "80%"] as [number, string])
        : undefined,
      title: "Title"
    });
    return (
      <>
        <Text onPress={present}>Present</Text>
        {bottomSheet}
      </>
    );
  };

  return render(
    <SafeAreaProvider
      initialMetrics={{
        frame: { height: 0, width: 0, x: 0, y: 0 },
        insets: { bottom: 0, left: 0, right: 0, top: 0 }
      }}
    >
      <Component />
    </SafeAreaProvider>
  );
};
