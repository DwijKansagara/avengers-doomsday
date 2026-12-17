"use client";

import { useEffect } from "react";

/**
 * Loads React Scan strictly in local development builds. Dead-code eliminated
 * from production static exports when process.env.NODE_ENV !== "development".
 */
export default function ReactScanDev() {
  useEffect(() => {
    if (process.env.NODE_ENV === "development") {
      void import("react-scan").then(({ scan }) => {
        scan({ enabled: true });
      });
    }
  }, []);

  return null;
}
