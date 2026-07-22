import { useQuery } from "@tanstack/react-query";

import { getVehicles } from "@/api/get-vehicles";

const queryKey = ["vehicles", "list"] as const;

export function useGetVehicles() {
  return useQuery({
    queryKey,
    queryFn: () => getVehicles(),
  });
}
