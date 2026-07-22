import { z } from "zod";

import { api } from "../lib/api";

const getVehicleParamsSchema = z.object({
  identificacaofrota: z.string().optional(),
  placa: z.string().optional(),
});

export const vehicleSchema = z.object({
  IdVeiculos: z.coerce.number(),
  IdentificacaoFrota: z.string(),
  Placa: z.string(),
  Modelo: z.string().nullish(),
  IdBase: z.coerce.number(),
  NomeBase: z.string(),
  UnidadeVeiculo: z.coerce.number(),
  NomeUnidade: z.string(),
  OdometroFinal: z.coerce.number().nullish(),
  Categoria: z.string().nullish(),
});

const getVehicleResponseSchema = z.object({
  status: z.array(z.string()),
  data: z.array(vehicleSchema),
});

export type Vehicle = z.infer<typeof vehicleSchema>;

export type GetVehicleParams = z.infer<typeof getVehicleParamsSchema>;
export type GetVehicleResponse = Vehicle | null;

export async function getVehicle(
  params: GetVehicleParams,
): Promise<GetVehicleResponse> {
  const result = await api.get("/veiculos/buscarveiculo", { params });
  const parsed = getVehicleResponseSchema.parse(result.data);
  return parsed.data[0] ?? null;
}
