import { Redirect } from "expo-router";
import { ActivityIndicator, View } from "react-native";

import { useAssociation } from "@/contexts/association-context";
import { colors, theme } from "@/styles/theme";

export default function Index() {
  const { activeShift, isLoading } = useAssociation();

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

  return <Redirect href="/associate" />;
}
