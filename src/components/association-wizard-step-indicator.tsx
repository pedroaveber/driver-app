import { Text, View } from "react-native";

import type { AssociationStep } from "@/contexts/association-context";
import { theme } from "@/styles/theme";

const STEPS: { key: AssociationStep; label: string }[] = [
  { key: "driver", label: "Motorista" },
  { key: "vehicle", label: "Veículo" },
  { key: "confirm", label: "Confirmar" },
];

type AssociationWizardStepIndicatorProps = {
  current: AssociationStep;
};

export function AssociationWizardStepIndicator({
  current,
}: AssociationWizardStepIndicatorProps) {
  const currentIndex = STEPS.findIndex((step) => step.key === current);

  return (
    <View style={theme.stepIndicator}>
      {STEPS.map((step, index) => {
        const isActive = index === currentIndex;
        const isDone = index < currentIndex;
        const isHighlighted = isActive || isDone;

        return (
          <View key={step.key} style={theme.stepItem}>
            <View
              style={[theme.stepDot, isHighlighted && theme.stepDotActive]}
            >
              <Text
                style={[
                  theme.stepDotText,
                  isHighlighted && theme.stepDotTextActive,
                ]}
              >
                {index + 1}
              </Text>
            </View>
            <Text
              style={[theme.stepLabel, isActive && theme.stepLabelActive]}
            >
              {step.label}
            </Text>
          </View>
        );
      })}
    </View>
  );
}
