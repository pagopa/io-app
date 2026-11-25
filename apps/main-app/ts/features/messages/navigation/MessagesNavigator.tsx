import { createStackNavigator } from "@react-navigation/stack";

import { isGestureEnabled } from "../../../utils/navigation";
import PN_ROUTES from "../../pn/navigation/routes";
import { MessageAttachmentScreen as PnMessageAttachmentScreen } from "../../pn/screens/MessageAttachmentScreen";
import { MessageDetailsScreen as PnMessageDetailsScreen } from "../../pn/screens/MessageDetailsScreen";
import { PaidPaymentScreen } from "../../pn/screens/PaidPaymentScreen";
import { MessageAttachmentScreen } from "../screens/MessageAttachmentScreen";
import { MessageCalendarScreen } from "../screens/MessageCalendarScreen";
import { MessageDetailsScreen } from "../screens/MessageDetailsScreen";
import { MessageGreenPassScreen } from "../screens/MessageGreenPassScreen";
import { MessagesParamsList } from "./params";
import { MESSAGES_ROUTES } from "./routes";

const Stack = createStackNavigator<MessagesParamsList>();

export const MessagesStackNavigator = () => (
  <Stack.Navigator
    screenOptions={{
      gestureEnabled: isGestureEnabled,
      headerMode: "screen"
    }}
  >
    <Stack.Group>
      <Stack.Screen
        component={MessageDetailsScreen}
        name={MESSAGES_ROUTES.MESSAGE_DETAIL}
      />

      <Stack.Screen
        component={MessageAttachmentScreen}
        name={MESSAGES_ROUTES.MESSAGE_DETAIL_ATTACHMENT}
      />

      <Stack.Screen
        component={MessageGreenPassScreen}
        name={MESSAGES_ROUTES.MESSAGE_GREEN_PASS}
      />

      <Stack.Screen
        component={PnMessageDetailsScreen}
        name={PN_ROUTES.MESSAGE_DETAILS}
      />

      <Stack.Screen
        component={PnMessageAttachmentScreen}
        name={PN_ROUTES.MESSAGE_ATTACHMENT}
      />

      <Stack.Screen
        component={PaidPaymentScreen}
        name={PN_ROUTES.CANCELLED_MESSAGE_PAID_PAYMENT}
      />
    </Stack.Group>

    <Stack.Group screenOptions={{ presentation: "modal" }}>
      <Stack.Screen
        component={MessageCalendarScreen}
        name={MESSAGES_ROUTES.MESSAGE_DETAIL_CALENDAR}
        options={{
          gestureEnabled: false,
          headerShown: false
        }}
      />
    </Stack.Group>
  </Stack.Navigator>
);
