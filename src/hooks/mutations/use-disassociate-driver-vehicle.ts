import { useMutation } from "@tanstack/react-query";

import {
  disassociateDriverVehicle,
  type DisassociateDriverVehicleParams,
} from "@/api/disassociate-driver-vehicle";

export function useDisassociateDriverVehicle() {
  return useMutation({
    mutationFn: (params: DisassociateDriverVehicleParams) =>
      disassociateDriverVehicle(params),
  });
}
