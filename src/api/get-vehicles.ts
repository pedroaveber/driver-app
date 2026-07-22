import { z } from "zod";

import { api } from "../lib/api";
import { vehicleSchema, type Vehicle } from "./get-vehicle";

const getVehiclesParamsSchema = z.object({});

const getVehiclesResponseSchema = z.array(vehicleSchema);

export type { Vehicle };

export type GetVehiclesParams = z.infer<typeof getVehiclesParamsSchema>;
export type GetVehiclesResponse = z.infer<typeof getVehiclesResponseSchema>;

export async function getVehicles(
  _params: GetVehiclesParams = {},
): Promise<GetVehiclesResponse> {
  const result = await api.get("/veiculos");
  return getVehiclesResponseSchema.parse(result.data);
}
