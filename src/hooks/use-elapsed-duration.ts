import { useEffect, useState } from "react";

import {
  formatElapsedDuration,
  parseShiftTimestamp,
} from "@/utils/formatters";

export function useElapsedDuration(startAt: string | undefined): string {
  const [elapsed, setElapsed] = useState("00:00:00");

  useEffect(() => {
    if (!startAt) {
      setElapsed("00:00:00");
      return;
    }

    const startMs = parseShiftTimestamp(startAt).getTime();

    const tick = () => {
      setElapsed(formatElapsedDuration(Date.now() - startMs));
    };

    tick();
    const intervalId = setInterval(tick, 1000);

    return () => clearInterval(intervalId);
  }, [startAt]);

  return elapsed;
}
