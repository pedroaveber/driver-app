import { z } from "zod";

import { api } from "../lib/api";
import { driverSchema, type Driver } from "./get-driver";

const getDriversParamsSchema = z.object({});

const getDriversResponseSchema = z.array(driverSchema);

export type { Driver };

export type GetDriversParams = z.infer<typeof getDriversParamsSchema>;
export type GetDriversResponse = z.infer<typeof getDriversResponseSchema>;

export async function getDrivers(
  _params: GetDriversParams = {},
): Promise<GetDriversResponse> {
  const result = await api.get("/motoristas");
  return getDriversResponseSchema.parse(result.data);
}
