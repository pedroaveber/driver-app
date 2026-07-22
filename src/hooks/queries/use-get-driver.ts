import { useQuery } from "@tanstack/react-query";

import { getDriver, type GetDriverParams } from "@/api/get-driver";

const queryKey = (params: GetDriverParams) =>
  ["drivers", "detail", params] as const;

export function useGetDriver(params: GetDriverParams) {
  return useQuery({
    queryKey: queryKey(params),
    queryFn: () => getDriver(params),
    enabled: Boolean(params.cpf ?? params.id),
  });
}
