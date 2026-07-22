import { router } from "expo-router";
import { useEffect } from "react";
import { ActivityIndicator, Alert, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Button } from "@/components/ui/button";
import { useAssociation } from "@/contexts/association-context";
import { useDisassociateDriverVehicle } from "@/hooks/mutations/use-disassociate-driver-vehicle";
import { useElapsedDuration } from "@/hooks/use-elapsed-duration";
import { colors, theme } from "@/styles/theme";
import { formatCpf, formatDriverCpf } from "@/utils/formatters";

export default function ActiveShiftScreen() {
  const { activeShift, isLoading, removeActiveShift, resetAssociation } =
    useAssociation();

  const disassociateMutation = useDisassociateDriverVehicle();
  const elapsed = useElapsedDuration(activeShift?.inicioTurno);

  useEffect(() => {
    if (!isLoading && !activeShift) {
      router.replace("/associate");
    }
  }, [activeShift, isLoading]);

  if (isLoading || !activeShift) {
    return (
      <View style={theme.loadingContainer}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  const handleEndShift = async () => {
    try {
      await disassociateMutation.mutateAsync({
        id_turno: activeShift.idTurno,
        id_devmobile: activeShift.idDevMobile,
        OdometroFinalTurno: 0,
      });

      await removeActiveShift();
      resetAssociation();
      router.replace("/associate");
    } catch {
      Alert.alert(
        "Erro ao encerrar turno",
        "Não foi possível desassociar o motorista do veículo. Tente novamente.",
      );
    }
  };

  const isBusy = disassociateMutation.isPending;
  const { driver, vehicle, idTurno, inicioTurno } = activeShift;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView
        style={theme.screen}
        contentContainerStyle={{ paddingBottom: 24, gap: 24, flex: 1 }}
        showsVerticalScrollIndicator={false}
      >
        <Text style={theme.screenHeading}>Turno ativo</Text>

        <View style={theme.timerBlock}>
          <Text style={theme.elapsedDuration}>{elapsed}</Text>
          <Text style={theme.elapsedDurationLabel}>Tempo em turno</Text>
        </View>

        <View style={theme.card}>
          <Text style={theme.cardTitle}>Turno #{idTurno}</Text>
          <Text style={theme.cardText}>Início: {inicioTurno}</Text>
        </View>

        <View style={{ gap: 12 }}>
          <Text style={theme.sectionTitle}>Motorista</Text>
          <View style={theme.card}>
            <Text style={theme.cardTitle}>{driver.NomeSocorrista}</Text>
            <Text style={theme.cardText}>
              CPF: {formatCpf(formatDriverCpf(driver.CPFSocorrista))}
            </Text>
            <Text style={theme.cardText}>Unidade: {driver.NomeUnidade}</Text>
          </View>
        </View>

        <View style={{ gap: 12, flex: 1 }}>
          <Text style={theme.sectionTitle}>Veículo</Text>
          <View style={theme.card}>
            <Text style={theme.cardTitle}>{vehicle.Placa}</Text>
            <Text style={theme.cardText}>
              Frota: {vehicle.IdentificacaoFrota}
            </Text>
            <Text style={theme.cardText}>
              Modelo: {vehicle.Modelo ?? "—"}
            </Text>
          </View>
        </View>

        <Button
          label="Encerrar turno"
          variant="danger"
          loading={isBusy}
          disabled={isBusy}
          onPress={handleEndShift}
        />
      </ScrollView>
    </SafeAreaView>
  );
}
