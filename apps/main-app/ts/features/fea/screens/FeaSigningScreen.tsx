/* eslint-disable i18next/no-literal-string -- dev-only copy: the FEA flow is only exercised from the dev playground */
import { LoadingScreenContent } from "../../../components/screens/LoadingScreenContent";
import { useAvoidHardwareBackButton } from "../../../utils/useAvoidHardwareBackButton";

/** Shown while the machine unlocks the user and signs the body */
export const FeaSigningScreen = () => {
  useAvoidHardwareBackButton();

  return <LoadingScreenContent title="Signing in progress" />;
};
