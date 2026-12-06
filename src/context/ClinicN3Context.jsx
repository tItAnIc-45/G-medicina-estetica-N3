import { useCallback, useEffect, useState } from "react";
import { ClinicN3Context } from "@/context/useClinicN3";

const FAVORITES_STORAGE_KEY = "ahri-clinic-n3-favorites";
const REQUESTS_STORAGE_KEY = "ahri-clinic-n3-requests";

const INITIAL_SAMPLE_REQUESTS = [
  {
    code: "SOL-204819",
    fullName: "Lucía Mendoza Ríos",
    phone: "987 654 321",
    email: "lucia.mendoza@ejemplo.pe",
    treatment: "Bioestimulación de Colágeno",
    preferredDate: "10/12/2026",
    timeSlot: "Mañana (09:00 – 12:30)",
    status: "confirmed",
    staffNote:
      "Evaluación médica confirmada (dato de ejemplo). Acudir con el rostro limpio y sin maquillaje.",
    createdAt: "2026-12-04T10:15:00.000Z",
  },
  {
    code: "SOL-204905",
    fullName: "Carlos Paredes Silva",
    phone: "986 412 890",
    email: "carlos.paredes@ejemplo.pe",
    treatment: "Depilación Láser Médica",
    preferredDate: "12/12/2026",
    timeSlot: "Sábado (09:00 – 14:00)",
    status: "pending",
    staffNote:
      "Solicitud recibida (dato de ejemplo). Pendiente de validación de disponibilidad y fototipo.",
    createdAt: "2026-12-05T09:30:00.000Z",
  },
];

function loadFavorites() {
  try {
    const raw = window.localStorage.getItem(FAVORITES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((id) => typeof id === "string") : [];
  } catch {
    return [];
  }
}

function loadRequests() {
  try {
    const raw = window.localStorage.getItem(REQUESTS_STORAGE_KEY);
    if (!raw) return INITIAL_SAMPLE_REQUESTS;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed;
    }
    return INITIAL_SAMPLE_REQUESTS;
  } catch {
    return INITIAL_SAMPLE_REQUESTS;
  }
}

export function ClinicN3Provider({ children }) {
  const [favoriteIds, setFavoriteIds] = useState(loadFavorites);
  const [requests, setRequests] = useState(loadRequests);
  const [trackedFocus, setTrackedFocus] = useState({ code: "", trigger: 0 });

  useEffect(() => {
    try {
      window.localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favoriteIds));
    } catch {
      // Ignorar errores de almacenamiento en navegadores restringidos
    }
  }, [favoriteIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(REQUESTS_STORAGE_KEY, JSON.stringify(requests));
    } catch {
      // Ignorar errores de almacenamiento en navegadores restringidos
    }
  }, [requests]);

  const toggleFavorite = useCallback((treatmentId) => {
    if (!treatmentId) return;
    setFavoriteIds((prev) =>
      prev.includes(treatmentId)
        ? prev.filter((id) => id !== treatmentId)
        : [...prev, treatmentId],
    );
  }, []);

  const isFavorite = useCallback(
    (treatmentId) => favoriteIds.includes(treatmentId),
    [favoriteIds],
  );

  const clearFavorites = useCallback(() => {
    setFavoriteIds([]);
  }, []);

  const addRequest = useCallback((data) => {
    const normalizedCode = data.code || `SOL-${Date.now().toString().slice(-6)}`;
    const newEntry = {
      code: normalizedCode,
      fullName: data.fullName || "",
      phone: data.phone || "",
      email: data.email || "",
      treatment: data.treatment || "",
      preferredDate: data.preferredDate || "",
      timeSlot: data.timeSlot || "",
      status: data.status || "pending",
      staffNote: data.staffNote || "",
      createdAt: new Date().toISOString(),
    };
    setRequests((prev) => [
      newEntry,
      ...prev.filter((item) => item.code !== normalizedCode),
    ]);
    return newEntry;
  }, []);

  const updateRequestStatus = useCallback((code, newStatus, staffNote) => {
    setRequests((prev) =>
      prev.map((item) => {
        if (item.code !== code) return item;
        return {
          ...item,
          status: newStatus,
          staffNote: staffNote !== undefined ? staffNote : item.staffNote,
        };
      }),
    );
  }, []);

  const focusTrackerCode = useCallback((code) => {
    const normalized = String(code || "").trim().toUpperCase();
    if (!normalized) return;
    setTrackedFocus({ code: normalized, trigger: Date.now() });
  }, []);

  const removeRequest = useCallback((code) => {
    if (!code) return;
    setRequests((prev) => prev.filter((item) => item.code !== code));
  }, []);

  return (
    <ClinicN3Context.Provider
      value={{
        favoriteIds,
        toggleFavorite,
        isFavorite,
        clearFavorites,
        requests,
        addRequest,
        updateRequestStatus,
        removeRequest,
        trackedFocus,
        focusTrackerCode,
      }}
    >
      {children}
    </ClinicN3Context.Provider>
  );
}
