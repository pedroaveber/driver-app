import { z } from "zod";

import { api } from "../lib/api";

const disassociateDriverVehicleParamsSchema = z.object({
  id_turno: z.number(),
  id_devmobile: z.number(),
  OdometroFinalTurno: z.number(),
});

const disassociateDriverVehicleResponseSchema = z.object({
  status: z.array(z.string()),
  message: z.array(z.string()),
});

export type DisassociateDriverVehicleParams = z.infer<
  typeof disassociateDriverVehicleParamsSchema
>;
export type DisassociateDriverVehicleResponse = z.infer<
  typeof disassociateDriverVehicleResponseSchema
>;

export async function disassociateDriverVehicle(
  params: DisassociateDriverVehicleParams,
): Promise<DisassociateDriverVehicleResponse> {
  const result = await api.post("/logoffmotorista", params);
  return disassociateDriverVehicleResponseSchema.parse(result.data);
}
