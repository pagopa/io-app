import { View } from "react-native";

import { useIOColors } from "../../context";
import { IoDimensions } from "../../core";

type StepperProps = {
  currentStep: number;
  steps: number;
};

export const Stepper = ({ steps, currentStep }: StepperProps) => {
  const stepperColors = useIOColors().component.stepper;

  return (
    <View style={{ paddingHorizontal: IoDimensions.padding.screen.default }}>
      <View
        style={{
          flex: 1,
          flexDirection: "row",
          justifyContent: "space-between",
          gap: IoDimensions.gap.stepper.items
        }}
      >
        {[...Array(steps)].map((_, i) => (
          <View
            key={i}
            style={{
              /* Rounded ends */
              borderRadius: IoDimensions.stroke.stepper,
              borderCurve: "continuous",
              borderBottomColor:
                i > currentStep - 1
                  ? stepperColors.default
                  : stepperColors.active,
              borderBottomWidth: IoDimensions.stroke.stepper,
              flex: 1
            }}
          />
        ))}
      </View>
    </View>
  );
};
