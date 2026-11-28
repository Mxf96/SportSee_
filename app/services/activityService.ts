import type { Activity } from "../types/activity";

import { API_URL, useMockData } from "../config/environment";

import { mockUserActivity } from "../data/mockData";

import { getTodayDate } from "../utils/dashboardData";

import { getAuthToken } from "../utils/authToken";

import { ApiError } from "./ApiError";

export async function getUserActivity(startDate: string, endDate: string, signal?: AbortSignal): Promise<Activity[]> {
  // =========================
  // MODE MOCK
  // =========================

  if (useMockData()) {
    const today = getTodayDate();
    return mockUserActivity.filter(
      (activity) => activity.date >= startDate && activity.date <= endDate &&
        activity.date <= today,
    );
  }

  // =========================
  // MODE API
  // =========================

  const token = getAuthToken();

  if (!token) {
    throw new ApiError("Aucun token d'authentification disponible.", 401);
  }

  const params = new URLSearchParams({
    startWeek: startDate,
    endWeek: endDate,
  });

  let response: Response;

  try {
    response = await fetch(
      `${API_URL}/api/user-activity?${params.toString()}`,
      {
        method: "GET",
        signal,

        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );
  } catch {
    throw new ApiError("Impossible de contacter le serveur.", 0);
  }

  if (!response.ok) {
    if (response.status === 401) {
      throw new ApiError(
        "Session expirée ou utilisateur non authentifié.",
        401,
      );
    }

    throw new ApiError(
      "Impossible de récupérer les activités utilisateur.",
      response.status,
    );
  }

  return response.json();
}