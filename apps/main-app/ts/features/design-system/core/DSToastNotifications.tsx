import {
  H4,
  IoButton,
  IoToast,
  ToastNotification,
  VStack
} from "@io-app/design-system";

import { DesignSystemScreen } from "../components/DesignSystemScreen";

const sectionTitleMargin = 16;
const sectionMargin = 40;
const componentMargin = 8;

export const DSToastNotifications = () => (
  <DesignSystemScreen title={"Toast Notifications (NativeBase)"}>
    <VStack space={sectionMargin}>
      <VStack space={sectionTitleMargin}>
        <H4>Events</H4>
        <VStack space={componentMargin}>
          <IoButton
            accessibilityLabel="Error"
            fullWidth
            label="Error"
            onPress={() => IoToast.error("Error")}
            variant="outline"
          />
          <IoButton
            accessibilityLabel="Info"
            fullWidth
            label="Info"
            onPress={() => IoToast.info("Info")}
            variant="outline"
          />
          <IoButton
            accessibilityLabel="Success"
            fullWidth
            label="Success"
            onPress={() => IoToast.success("Success")}
            variant="outline"
          />
          <IoButton
            accessibilityLabel="Warning"
            fullWidth
            label="Warning"
            onPress={() => IoToast.warning("Warning")}
            variant="outline"
          />
          <IoButton
            accessibilityLabel="Hide all"
            fullWidth
            label="Hide all"
            onPress={() => IoToast.hideAll()}
            variant="outline"
          />
        </VStack>
      </VStack>

      <VStack space={sectionTitleMargin}>
        <H4>Component</H4>
        <VStack space={componentMargin}>
          <ToastNotification
            icon="errorFilled"
            message="Error"
            variant="error"
          />
          <ToastNotification icon="infoFilled" message="Info" variant="info" />
          <ToastNotification
            icon="success"
            message="Success"
            variant="success"
          />
          <ToastNotification
            icon="warningFilled"
            message="Warning"
            variant="warning"
          />
        </VStack>
      </VStack>
    </VStack>
  </DesignSystemScreen>
);
