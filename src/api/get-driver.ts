import { z } from "zod";

import { api } from "../lib/api";

const getDriverParamsSchema = z.object({
  cpf: z.number().optional(),
  id: z.number().optional(),
});

export const driverSchema = z.object({
  IdSocorrista: z.coerce.number(),
  NomeSocorrista: z.string(),
  CPFSocorrista: z.coerce.number(),
  UnidadeSocorrista: z.coerce.number(),
  NomeUnidade: z.string(),
  IdBase: z.coerce.number(),
  NomeBase: z.string(),
});

const getDriverResponseSchema = z.object({
  status: z.array(z.string()),
  data: z.array(driverSchema),
});

export type Driver = z.infer<typeof driverSchema>;

export type GetDriverParams = z.infer<typeof getDriverParamsSchema>;
export type GetDriverResponse = Driver | null;

export async function getDriver(
  params: GetDriverParams,
): Promise<GetDriverResponse> {
  const result = await api.get("/motoristas/buscarmotorista", { params });
  const parsed = getDriverResponseSchema.parse(result.data);
  return parsed.data[0] ?? null;
}
