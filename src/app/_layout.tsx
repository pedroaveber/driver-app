import { Stack } from "expo-router";

import { AssociationProvider } from "@/contexts/association-context";
import { QueryProvider } from "@/providers/query-provider";

export default function RootLayout() {
  return (
    <QueryProvider>
      <AssociationProvider>
        <Stack screenOptions={{ headerShown: false }} />
      </AssociationProvider>
    </QueryProvider>
  );
}
