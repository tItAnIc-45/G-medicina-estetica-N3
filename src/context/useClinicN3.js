import { createContext, useContext } from "react";

export const ClinicN3Context = createContext(null);

export function useClinicN3() {
  const context = useContext(ClinicN3Context);
  if (!context) {
    throw new Error("useClinicN3 must be used within a ClinicN3Provider");
  }
  return context;
}
