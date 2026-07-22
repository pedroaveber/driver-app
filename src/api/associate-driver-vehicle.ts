import { z } from "zod";

import { api } from "../lib/api";

const associateDriverVehicleParamsSchema = z.object({
  idmotorista: z.number(),
  idvtr: z.number(),
  inicio_turno: z.string(),
  codigo_comando: z.number(),
  id_devmobile: z.number(),
  OdometroInicioTurno: z.number(),
});

const associateDriverVehicleResponseSchema = z.object({
  status: z.array(z.string()),
  message: z.array(z.string()),
  IdTurno: z.array(z.number()),
});

export type AssociateDriverVehicleParams = z.infer<
  typeof associateDriverVehicleParamsSchema
>;
export type AssociateDriverVehicleResponse = z.infer<
  typeof associateDriverVehicleResponseSchema
>;

export async function associateDriverVehicle(
  params: AssociateDriverVehicleParams,
): Promise<AssociateDriverVehicleResponse> {
  const result = await api.post("/loginmotorista", params);
  return associateDriverVehicleResponseSchema.parse(result.data);
}
