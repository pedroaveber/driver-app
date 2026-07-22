import { useMutation } from "@tanstack/react-query";

import {
  associateDriverVehicle,
  type AssociateDriverVehicleParams,
} from "@/api/associate-driver-vehicle";

export function useAssociateDriverVehicle() {
  return useMutation({
    mutationFn: (params: AssociateDriverVehicleParams) =>
      associateDriverVehicle(params),
  });
}
