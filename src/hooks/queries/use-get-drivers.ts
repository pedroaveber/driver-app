import { useQuery } from "@tanstack/react-query";

import { getDrivers } from "@/api/get-drivers";

const queryKey = ["drivers", "list"] as const;

export function useGetDrivers() {
  return useQuery({
    queryKey,
    queryFn: () => getDrivers(),
  });
}
