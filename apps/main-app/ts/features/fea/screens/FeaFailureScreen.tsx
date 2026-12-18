/* eslint-disable i18next/no-literal-string -- dev-only copy: the FEA flow is only exercised from the dev playground */
import { OperationResultScreenContent } from "../../../components/screens/OperationResultScreenContent";
import { useAvoidHardwareBackButton } from "../../../utils/useAvoidHardwareBackButton";
import { FeaFailureType } from "../machine/failure";
import { FeaMachineContext } from "../machine/provider";

const FAILURE_MESSAGES: Record<FeaFailureType, string> = {
  [FeaFailureType.KEY_UNAVAILABLE]: "LolliPoP key not available",
  [FeaFailureType.SIGNING_ERROR]: "Signature failed",
  [FeaFailureType.UNLOCK_CANCELLED]: "Unlock cancelled"
};

/** Lets the user retry or close the FEA flow after a failure */
export const FeaFailureScreen = () => {
  useAvoidHardwareBackButton();
  const actorRef = FeaMachineContext.useActorRef();
  const failure = FeaMachineContext.useSelector(
    ({ context }) => context.failure
  );

  return (
    <OperationResultScreenContent
      action={{
        accessibilityLabel: "Retry",
        label: "Retry",
        onPress: () => actorRef.send({ type: "retry" })
      }}
      pictogram="umbrella"
      secondaryAction={{
        accessibilityLabel: "Close",
        label: "Close",
        onPress: () => actorRef.send({ type: "close" })
      }}
      subtitle={failure ? FAILURE_MESSAGES[failure.type] : undefined}
      title="Something went wrong"
    />
  );
};
