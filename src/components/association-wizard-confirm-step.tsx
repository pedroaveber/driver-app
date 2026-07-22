import { router } from "expo-router";
import { useState } from "react";
import { Alert, Text, View } from "react-native";

import { Button } from "@/components/ui/button";
import { useAssociation } from "@/contexts/association-context";
import { useAssociateDriverVehicle } from "@/hooks/mutations/use-associate-driver-vehicle";
import { getDeviceMobileId } from "@/lib/storage";
import { theme } from "@/styles/theme";
import {
  formatCpf,
  formatDriverCpf,
  formatShiftTimestamp,
} from "@/utils/formatters";

const DEFAULT_COMMAND_CODE = 10;

export function AssociationWizardConfirmStep() {
  const {
    driver,
    vehicle,
    goBack,
    resetAssociation,
    setActiveShift,
  } = useAssociation();
  const associateMutation = useAssociateDriverVehicle();
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!driver || !vehicle) {
    return null;
  }

  const handleStartShift = async () => {
    setIsSubmitting(true);

    try {
      const idDevMobile = await getDeviceMobileId();
      const inicioTurno = formatShiftTimestamp(new Date());

      const response = await associateMutation.mutateAsync({
        idmotorista: driver.IdSocorrista,
        idvtr: vehicle.IdVeiculos,
        inicio_turno: inicioTurno,
        codigo_comando: DEFAULT_COMMAND_CODE,
        id_devmobile: idDevMobile,
        OdometroInicioTurno: 0,
      });

      const idTurno = response.IdTurno[0];

      if (!idTurno) {
        Alert.alert(
          "Turno iniciado",
          "O turno foi registrado, mas não foi possível salvar o identificador localmente. Entre em contato com o suporte.",
        );
        return;
      }

      await setActiveShift({
        idTurno,
        idDevMobile,
        inicioTurno,
        driver,
        vehicle,
      });

      resetAssociation();
      router.replace("/active-shift");
    } catch {
      Alert.alert(
        "Erro ao iniciar turno",
        "Não foi possível associar o motorista ao veículo. Tente novamente.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const isBusy = isSubmitting || associateMutation.isPending;

  return (
    <View style={{ gap: 24 }}>
      <View style={theme.titleBlock}>
        <Text style={theme.title}>Confirmar turno</Text>
        <Text style={theme.subtitle}>
          Revise os dados abaixo antes de iniciar o turno.
        </Text>
      </View>

      <View style={{ gap: 12 }}>
        <Text style={theme.sectionTitle}>Motorista</Text>
        <View style={theme.card}>
          <Text style={theme.cardTitle}>{driver.NomeSocorrista}</Text>
          <Text style={theme.cardText}>
            CPF: {formatCpf(formatDriverCpf(driver.CPFSocorrista))}
          </Text>
          <Text style={theme.cardText}>Unidade: {driver.NomeUnidade}</Text>
          <Text style={theme.cardText}>Base: {driver.NomeBase}</Text>
        </View>
      </View>

      <View style={{ gap: 12 }}>
        <Text style={theme.sectionTitle}>Veículo</Text>
        <View style={theme.card}>
          <Text style={theme.cardTitle}>{vehicle.Placa}</Text>
          <Text style={theme.cardText}>
            Frota: {vehicle.IdentificacaoFrota}
          </Text>
          <Text style={theme.cardText}>Modelo: {vehicle.Modelo ?? "—"}</Text>
          <Text style={theme.cardText}>
            Unidade: {vehicle.NomeUnidade} · Base: {vehicle.NomeBase}
          </Text>
        </View>
      </View>

      <View style={{ gap: 8 }}>
        <Button
          label="Iniciar turno"
          loading={isBusy}
          disabled={isBusy}
          onPress={handleStartShift}
        />

        <Button
          label="Voltar"
          variant="secondary"
          disabled={isBusy}
          onPress={goBack}
        />
      </View>
    </View>
  );
}
