import { FlashList } from "@shopify/flash-list";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { ActivityIndicator, Pressable, Text, View } from "react-native";
import { z } from "zod";

import type { Vehicle } from "@/api/get-vehicle";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Tabs } from "@/components/ui/tabs";
import { useAssociation } from "@/contexts/association-context";
import { useGetVehicle } from "@/hooks/queries/use-get-vehicle";
import { useGetVehicles } from "@/hooks/queries/use-get-vehicles";
import { colors, theme } from "@/styles/theme";
import { standardSchemaResolver } from "@hookform/resolvers/standard-schema";

const vehicleFormSchema = z.object({
  plate: z
    .string()
    .trim()
    .min(1, { message: "Informe a placa do veículo." })
    .transform((value) => value.toUpperCase()),
});

type VehicleFormSchema = z.input<typeof vehicleFormSchema>;

type VehicleTab = "plate" | "list";

const TABS: { value: VehicleTab; label: string }[] = [
  { value: "plate", label: "Buscar por placa" },
  { value: "list", label: "Listagem geral" },
];

export function AssociationWizardVehicleStep() {
  const { goToConfirmStep, goBack } = useAssociation();
  const [activeTab, setActiveTab] = useState<VehicleTab>("plate");
  const [searchPlate, setSearchPlate] = useState<string | undefined>();
  const [dialogOpen, setDialogOpen] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<VehicleFormSchema>({
    resolver: standardSchemaResolver(vehicleFormSchema),
    defaultValues: { plate: "" },
  });

  const {
    data: vehicles,
    isLoading: isLoadingList,
    error: listError,
  } = useGetVehicles();

  const {
    data: vehicleByPlate,
    error: searchError,
    isFetching: isSearchingPlate,
    isSuccess: isPlateSearchSuccess,
    refetch: refetchVehicle,
  } = useGetVehicle({ placa: searchPlate });

  const isLocked = isSubmitting || isSearchingPlate;

  const onSubmit = handleSubmit(async ({ plate }) => {
    setSearchPlate(plate);

    if (searchPlate === plate) {
      await refetchVehicle();
    }
  });

  const handleSelectVehicle = (vehicle: Vehicle) => {
    if (isLocked) {
      return;
    }

    goToConfirmStep(vehicle);
  };

  const hasSearchedPlate = Boolean(searchPlate);
  const vehicleFound =
    hasSearchedPlate && isPlateSearchSuccess && vehicleByPlate !== null;
  const plateNotFound =
    hasSearchedPlate &&
    isPlateSearchSuccess &&
    !isSearchingPlate &&
    vehicleByPlate === null;

  useEffect(() => {
    if (!isSearchingPlate && vehicleFound && vehicleByPlate) {
      setDialogOpen(true);
    }
  }, [isSearchingPlate, vehicleFound, vehicleByPlate]);

  const renderVehicleDetails = (vehicle: Vehicle) => (
    <>
      <Text style={theme.cardText}>
        Frota: {vehicle.IdentificacaoFrota}
      </Text>
      <Text style={theme.cardText}>Modelo: {vehicle.Modelo ?? "—"}</Text>
      <Text style={theme.cardText}>
        Unidade: {vehicle.NomeUnidade} · Base: {vehicle.NomeBase}
      </Text>
      {vehicle.Categoria ? (
        <Text style={theme.cardText}>Categoria: {vehicle.Categoria}</Text>
      ) : null}
    </>
  );

  return (
    <View style={{ flex: 1, gap: 24 }}>
      <View style={theme.titleBlock}>
        <Text style={theme.title}>Veículo</Text>
        <Text style={theme.subtitle}>
          Selecione a viatura que você está pegando.
        </Text>
      </View>

      <Tabs value={activeTab} onChange={setActiveTab} items={TABS} />

      {activeTab === "plate" ? (
        <View style={{ gap: 24 }}>
          <View>
            <Text style={theme.label}>Placa</Text>
            <Controller
              control={control}
              name="plate"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  value={value}
                  onBlur={onBlur}
                  onChangeText={onChange}
                  placeholder="Ex: GIW0059"
                  autoCapitalize="characters"
                  returnKeyType="search"
                  disabled={isLocked}
                  onSubmitEditing={onSubmit}
                />
              )}
            />
            {errors.plate ? (
              <Text style={theme.errorText}>{errors.plate.message}</Text>
            ) : null}
          </View>

          <Button
            label="Buscar placa"
            loading={isLocked}
            disabled={isLocked}
            onPress={onSubmit}
          />

          {searchError ? (
            <Text style={theme.errorText}>
              Não foi possível buscar o veículo. Tente novamente.
            </Text>
          ) : null}

          {plateNotFound ? (
            <Text style={theme.errorText}>
              Veículo não encontrado para esta placa.
            </Text>
          ) : null}
        </View>
      ) : (
        <View style={{ flex: 1, gap: 12 }}>
          {isLoadingList ? (
            <ActivityIndicator color={colors.primary} />
          ) : null}

          {listError ? (
            <Text style={theme.errorText}>
              Não foi possível carregar a lista de veículos.
            </Text>
          ) : null}

          <FlashList
            style={{ flex: 1 }}
            data={vehicles ?? []}
            keyExtractor={(item) => String(item.IdVeiculos)}
            renderItem={({ item }) => (
              <Pressable
                style={[
                  theme.card,
                  { marginBottom: 12 },
                  isLocked && theme.buttonDisabled,
                ]}
                disabled={isLocked}
                onPress={() => handleSelectVehicle(item)}
              >
                <Text style={theme.cardTitle}>{item.Placa}</Text>
                {renderVehicleDetails(item)}
              </Pressable>
            )}
            contentContainerStyle={{ paddingBottom: 16 }}
            showsVerticalScrollIndicator={false}
          />
        </View>
      )}

      {vehicleByPlate ? (
        <Dialog
          visible={dialogOpen}
          onClose={() => setDialogOpen(false)}
          title="Veículo encontrado"
          subtitle={vehicleByPlate.Placa}
          actions={[
            {
              label: "Continuar",
              onPress: () => {
                setDialogOpen(false);
                goToConfirmStep(vehicleByPlate);
              },
            },
            {
              label: "Buscar outro",
              variant: "secondary",
              onPress: () => setDialogOpen(false),
            },
          ]}
        >
          {renderVehicleDetails(vehicleByPlate)}
        </Dialog>
      ) : null}

      <Button
        label="Voltar"
        variant="secondary"
        disabled={isLocked}
        onPress={goBack}
      />
    </View>
  );
}
