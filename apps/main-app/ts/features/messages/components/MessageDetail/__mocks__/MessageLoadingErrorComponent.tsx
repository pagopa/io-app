import { IOButton } from "@io-app/design-system";
import { View } from "react-native";

export const MessageLoadingErrorComponent = ({
  onRetry,
  onCancel,
  messageId
}: {
  messageId: string;
  onCancel: () => void;
  onRetry: () => void;
}) => (
  <>
    <View testID="mock-messageLoadingError">{`Message Id: ${messageId}`}</View>
    <IOButton
      label="Mock retry button"
      onPress={onRetry}
      testID="messageLoadingError-retry-button"
      variant="solid"
    />
    <IOButton
      label="Mock cancel button"
      onPress={onCancel}
      testID="messageLoadingError-cancel-button"
      variant="solid"
    />
  </>
);
