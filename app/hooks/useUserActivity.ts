import type { Activity } from "../types/activity";
import { ApiError } from "../services/ApiError";
import { useEffect, useState } from "react";

import { getUserActivity } from "../services/activityService";
import { useAuth } from "../context/AuthContext";

interface ActivityResult {
  startDate: string;
  endDate: string;
  token: string;
  activities: Activity[];
  error: string | null;
}

export function useUserActivity(startDate: string | null, endDate: string | null) {
  const { logout, token } = useAuth();
  const enabled = Boolean(startDate && endDate && token);
  const [result, setResult] = useState<ActivityResult | null>(null);

  useEffect(() => {
    if (!startDate || !endDate || !token) return;

    const period = { startDate, endDate, token };

    let isMounted = true;
    const controller = new AbortController();

    async function loadActivities() {
      // Invalide le résultat précédent, même si on revient à cette période.
      setResult(null);

      try {
        const activities = await getUserActivity(period.startDate, period.endDate, controller.signal);

        if (isMounted) {
          setResult({ ...period, activities, error: null });
        }
      } catch (error) {
        if (!isMounted) return;

        if (error instanceof ApiError && (error.status === 401 || error.status === 403)) {
          logout();
          return;
        }

        setResult({
          ...period,
          activities: [],
          error: error instanceof Error ? error.message : "Une erreur est survenue.",
        });
      }
    }

    loadActivities();

    return () => {
      isMounted = false;
      controller.abort();
    };
  }, [enabled, startDate, endDate, token, logout]);

  const matchingResult = enabled && result && result.startDate === startDate &&
    result.endDate === endDate && result.token === token ? result : null;

  // Ne jamais afficher les données d'une période avec le libellé d'une autre.
  return {
    activities: matchingResult?.activities ?? [],
    isLoading: enabled && !matchingResult,
    error: matchingResult?.error ?? null,
  };
}
