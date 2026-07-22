import { useQuery } from "@tanstack/react-query";

import { getVehicle, type GetVehicleParams } from "@/api/get-vehicle";

const queryKey = (params: GetVehicleParams) =>
  ["vehicles", "detail", params] as const;

export function useGetVehicle(params: GetVehicleParams) {
  return useQuery({
    queryKey: queryKey(params),
    queryFn: () => getVehicle(params),
    enabled: Boolean(params.placa ?? params.identificacaofrota),
  });
}
