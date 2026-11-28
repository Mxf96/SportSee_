import type { Activity } from "../types/activity";
import type { DatePeriod, WeeklyDistance, DailyHeartRate, WeekStats } from "../types/dashboard";

// =========================
// DATES ET PERIODES
// =========================

export function formatDateForApi(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export function getTodayDate() {
  return formatDateForApi(new Date());
}

// Manipulation de jours calendaires, sans calcul en millisecondes
// (les changements d'heure ne décalent pas les semaines).
export function addDays(date: string, days: number) {
  const result = new Date(`${date}T00:00:00`);
  result.setDate(result.getDate() + days);
  return formatDateForApi(result);
}

export function getCurrentWeekPeriod(date = getTodayDate()): DatePeriod {
  const day = new Date(`${date}T00:00:00`).getDay();
  const startDate = addDays(date, -((day + 6) % 7));

  return {
    startDate,
    endDate: addDays(startDate, 6),
  };
}

export function getDistancePeriod(date = getTodayDate()): DatePeriod {
  const { startDate, endDate } = getCurrentWeekPeriod(date);

  return {
    startDate: addDays(startDate, -21),
    endDate,
  };
}

// =========================
// LIBELLES DE PERIODE
// =========================

export function formatPeriodLabel(startDate: string, endDate: string) {
  if (!startDate || !endDate) return "";

  const formatDate = (date: string) =>
    new Date(`${date}T00:00:00`).toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "short",
    });

  return `${formatDate(startDate)} - ${formatDate(endDate)}`;
}

export function formatFullPeriodLabel(startDate: string, endDate: string) {
  if (!startDate || !endDate) return "";

  const formatDate = (date: string) =>
    new Date(`${date}T00:00:00`).toLocaleDateString("fr-FR");

  return `Du ${formatDate(startDate)} au ${formatDate(endDate)}`;
}

// =========================
// DISTANCE SUR 4 SEMAINES
// =========================

export function getWeeklyDistanceData(activities: Activity[], startDate: string): WeeklyDistance[] {
  return Array.from({ length: 4 }, (_, index) => {
    const weekStart = addDays(startDate, index * 7);
    const weekEnd = addDays(weekStart, 6);
    const distance = activities
      .filter((activity) => activity.date >= weekStart && activity.date <= weekEnd)
      .reduce((sum, activity) => sum + activity.distance, 0);

    return {
      week: `S${index + 1}`,
      distance: Number(distance.toFixed(1)),
    };
  });
}

export function getAverageWeeklyDistance(weeklyData: WeeklyDistance[]): number {
  if (!weeklyData.length) return 0;

  const total = weeklyData.reduce((sum, week) => sum + week.distance, 0);
  return Number((total / weeklyData.length).toFixed(1));
}

// =========================
// FREQUENCE CARDIAQUE SUR 7 JOURS
// =========================

const WEEK_DAYS = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];

export function getHeartRateData(activities: Activity[], startDate: string): DailyHeartRate[] {
  return WEEK_DAYS.map((day, index) => {
    const date = addDays(startDate, index);
    const dailyActivities = activities.filter((activity) => activity.date === date);

    // Une journée sans séance ne correspond pas à une fréquence de 0 BPM.
    if (!dailyActivities.length) {
      return { day, date, min: null, max: null, average: null };
    }

    return {
      day,
      date,
      min: Math.min(...dailyActivities.map((activity) => activity.heartRate.min)),
      max: Math.max(...dailyActivities.map((activity) => activity.heartRate.max)),
      average: getAverageHeartRate(dailyActivities),
    };
  });
}

export function getAverageHeartRate(activities: Activity[]): number | null {
  if (!activities.length) return null;

  const total = activities.reduce(
    (sum, activity) => sum + activity.heartRate.average,
    0,
  );

  return Math.round(total / activities.length);
}

// =========================
// STATISTIQUES DE LA SEMAINE ACTUELLE
// =========================

export function getCurrentWeekStats(activities: Activity[], today = getTodayDate()): WeekStats {
  const { startDate } = getCurrentWeekPeriod(today);
  const currentWeek = activities.filter(
    (activity) => activity.date >= startDate && activity.date <= today,
  );

  const distance = currentWeek.reduce((sum, activity) => sum + activity.distance, 0);
  const duration = currentWeek.reduce((sum, activity) => sum + activity.duration, 0);

  return {
    sessions: currentWeek.length,
    distance: Number(distance.toFixed(1)),
    duration,
  };
}
