import { Redirect } from "expo-router";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { AssociationWizardConfirmStep } from "@/components/association-wizard-confirm-step";
import { AssociationWizardDriverStep } from "@/components/association-wizard-driver-step";
import { AssociationWizardStepIndicator } from "@/components/association-wizard-step-indicator";
import { AssociationWizardVehicleStep } from "@/components/association-wizard-vehicle-step";
import { useAssociation } from "@/contexts/association-context";
import { colors, theme } from "@/styles/theme";

export default function AssociateScreen() {
  const { step, activeShift, isLoading } = useAssociation();

  if (isLoading) {
    return (
      <View style={theme.loadingContainer}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  if (activeShift) {
    return <Redirect href="/active-shift" />;
  }

  const content = (() => {
    switch (step) {
      case "driver":
        return <AssociationWizardDriverStep />;
      case "vehicle":
        return <AssociationWizardVehicleStep />;
      case "confirm":
        return <AssociationWizardConfirmStep />;
    }
  })();

  if (step === "vehicle") {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
        <View style={[theme.screen, { flex: 1, gap: 24, paddingBottom: 24 }]}>
          <AssociationWizardStepIndicator current={step} />
          {content}
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          style={theme.screen}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{ paddingBottom: 32, gap: 24 }}
          showsVerticalScrollIndicator={false}
        >
          <AssociationWizardStepIndicator current={step} />
          {content}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
