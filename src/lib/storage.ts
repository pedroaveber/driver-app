import AsyncStorage from "@react-native-async-storage/async-storage";

import type { Driver } from "@/api/get-driver";
import type { Vehicle } from "@/api/get-vehicle";

export const ACTIVE_SHIFT_KEY = "@driver-app/active-shift";
export const DEVICE_MOBILE_ID_KEY = "@driver-app/device-mobile-id";

export type ActiveShift = {
  idTurno: number;
  idDevMobile: number;
  inicioTurno: string;
  driver: Driver;
  vehicle: Vehicle;
};

export async function get<T>(key: string): Promise<T | null> {
  const raw = await AsyncStorage.getItem(key);

  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw) as T;
  } catch {
    await AsyncStorage.removeItem(key);
    return null;
  }
}

export async function save<T>(key: string, value: T): Promise<void> {
  await AsyncStorage.setItem(key, JSON.stringify(value));
}

export async function clear(key: string): Promise<void> {
  await AsyncStorage.removeItem(key);
}

export async function getDeviceMobileId(): Promise<number> {
  const stored = await get<number>(DEVICE_MOBILE_ID_KEY);

  if (stored) {
    return stored;
  }

  const id = Math.floor(Math.random() * 900_000) + 100_000;
  await save(DEVICE_MOBILE_ID_KEY, id);
  return id;
}
