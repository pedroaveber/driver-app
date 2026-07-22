import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Text, View } from "react-native";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useAssociation } from "@/contexts/association-context";
import { useGetDriver } from "@/hooks/queries/use-get-driver";
import { formatCpf, formatDriverCpf, stripCpf } from "@/utils/formatters";
import { theme } from "@/styles/theme";
import { standardSchemaResolver } from "@hookform/resolvers/standard-schema";

const driverFormSchema = z.object({
  cpf: z.string().refine((value) => stripCpf(value).length === 11, {
    message: "Informe um CPF válido com 11 dígitos.",
  }),
});

type DriverFormSchema = z.infer<typeof driverFormSchema>;

export function AssociationWizardDriverStep() {
  const { goToVehicleStep } = useAssociation();
  const [searchCpf, setSearchCpf] = useState<string | undefined>();
  const [dialogOpen, setDialogOpen] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<DriverFormSchema>({
    resolver: standardSchemaResolver(driverFormSchema),
    defaultValues: { cpf: "" },
  });

  const { data, error, isFetching, isSuccess, refetch } = useGetDriver({
    cpf: searchCpf ? Number(searchCpf) : undefined,
  });

  const isLocked = isSubmitting || isFetching;

  const onSubmit = handleSubmit(async ({ cpf }) => {
    const digits = stripCpf(cpf);
    setSearchCpf(digits);

    if (searchCpf === digits) {
      await refetch();
    }
  });

  const hasSearched = Boolean(searchCpf);
  const driverFound = hasSearched && isSuccess && data !== null;
  const driverNotFound =
    hasSearched && isSuccess && !isFetching && data === null;

  useEffect(() => {
    if (!isFetching && driverFound && data) {
      setDialogOpen(true);
    }
  }, [isFetching, driverFound, data]);

  return (
    <View style={{ gap: 24 }}>
      <View style={theme.titleBlock}>
        <Text style={theme.title}>Identificação</Text>
        <Text style={theme.subtitle}>
          Informe seu CPF para localizar seu cadastro de motorista.
        </Text>
      </View>

      <View>
        <Text style={theme.label}>CPF</Text>
        <Controller
          control={control}
          name="cpf"
          render={({ field: { onChange, onBlur, value } }) => (
            <Input
              value={value}
              onBlur={onBlur}
              onChangeText={(text) => onChange(formatCpf(text))}
              placeholder="999.999.999-99"
              keyboardType="number-pad"
              maxLength={14}
              returnKeyType="search"
              disabled={isLocked}
              onSubmitEditing={onSubmit}
            />
          )}
        />
        {errors.cpf ? (
          <Text style={theme.errorText}>{errors.cpf.message}</Text>
        ) : null}
      </View>

      <Button
        label="Buscar motorista"
        loading={isLocked}
        disabled={isLocked}
        onPress={onSubmit}
      />

      {error ? (
        <Text style={theme.errorText}>
          Não foi possível buscar o motorista. Tente novamente.
        </Text>
      ) : null}

      {driverNotFound ? (
        <Text style={theme.errorText}>
          Motorista não encontrado para este CPF.
        </Text>
      ) : null}

      {data ? (
        <Dialog
          visible={dialogOpen}
          onClose={() => setDialogOpen(false)}
          title="Motorista encontrado"
          subtitle={data.NomeSocorrista}
          actions={[
            {
              label: "Continuar",
              onPress: () => {
                setDialogOpen(false);
                goToVehicleStep(data);
              },
            },
            {
              label: "Buscar outro",
              variant: "secondary",
              onPress: () => setDialogOpen(false),
            },
          ]}
        >
          <Text style={theme.cardText}>
            CPF: {formatCpf(formatDriverCpf(data.CPFSocorrista))}
          </Text>
          <Text style={theme.cardText}>Unidade: {data.NomeUnidade}</Text>
          <Text style={theme.cardText}>Base: {data.NomeBase}</Text>
        </Dialog>
      ) : null}
    </View>
  );
}
