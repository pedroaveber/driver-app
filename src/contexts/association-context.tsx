import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import type { Driver } from "@/api/get-driver";
import type { Vehicle } from "@/api/get-vehicle";
import {
  ACTIVE_SHIFT_KEY,
  clear,
  get,
  save,
  type ActiveShift,
} from "@/lib/storage";

export type AssociationStep = "driver" | "vehicle" | "confirm";

type AssociationContextValue = {
  step: AssociationStep;
  driver: Driver | null;
  vehicle: Vehicle | null;
  activeShift: ActiveShift | null;
  isLoading: boolean;
  setStep: (step: AssociationStep) => void;
  setDriver: (driver: Driver | null) => void;
  setVehicle: (vehicle: Vehicle | null) => void;
  goToVehicleStep: (driver: Driver) => void;
  goToConfirmStep: (vehicle: Vehicle) => void;
  goBack: () => void;
  resetAssociation: () => void;
  setActiveShift: (shift: ActiveShift) => Promise<void>;
  removeActiveShift: () => Promise<void>;
};

const AssociationContext = createContext<AssociationContextValue | null>(null);

type AssociationProviderProps = {
  children: React.ReactNode;
};

export function AssociationProvider({ children }: AssociationProviderProps) {
  const [step, setStep] = useState<AssociationStep>("driver");
  const [driver, setDriver] = useState<Driver | null>(null);
  const [vehicle, setVehicle] = useState<Vehicle | null>(null);
  const [activeShift, setActiveShiftState] = useState<ActiveShift | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    get<ActiveShift>(ACTIVE_SHIFT_KEY)
      .then(setActiveShiftState)
      .finally(() => setIsLoading(false));
  }, []);

  const resetAssociation = useCallback(() => {
    setDriver(null);
    setVehicle(null);
    setStep("driver");
  }, []);

  const goToVehicleStep = useCallback((nextDriver: Driver) => {
    setDriver(nextDriver);
    setVehicle(null);
    setStep("vehicle");
  }, []);

  const goToConfirmStep = useCallback((nextVehicle: Vehicle) => {
    setVehicle(nextVehicle);
    setStep("confirm");
  }, []);

  const goBack = useCallback(() => {
    setStep((current) => {
      if (current === "confirm") {
        setVehicle(null);
        return "vehicle";
      }

      if (current === "vehicle") {
        setVehicle(null);
        return "driver";
      }

      return current;
    });
  }, []);

  const setActiveShift = useCallback(async (shift: ActiveShift) => {
    await save(ACTIVE_SHIFT_KEY, shift);
    setActiveShiftState(shift);
  }, []);

  const removeActiveShift = useCallback(async () => {
    await clear(ACTIVE_SHIFT_KEY);
    setActiveShiftState(null);
  }, []);

  const value = useMemo(
    () => ({
      step,
      driver,
      vehicle,
      activeShift,
      isLoading,
      setStep,
      setDriver,
      setVehicle,
      goToVehicleStep,
      goToConfirmStep,
      goBack,
      resetAssociation,
      setActiveShift,
      removeActiveShift,
    }),
    [
      step,
      driver,
      vehicle,
      activeShift,
      isLoading,
      goToVehicleStep,
      goToConfirmStep,
      goBack,
      resetAssociation,
      setActiveShift,
      removeActiveShift,
    ],
  );

  return (
    <AssociationContext.Provider value={value}>
      {children}
    </AssociationContext.Provider>
  );
}

export function useAssociation() {
  const context = useContext(AssociationContext);

  if (!context) {
    throw new Error("useAssociation must be used within AssociationProvider");
  }

  return context;
}
