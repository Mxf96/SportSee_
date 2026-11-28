import type { Activity } from "../types/activity";
import type { UserInfo } from "../types/user";
import type { MockAuthUser } from "../types/auth";
import profilePicture from "./sophie.jpg";
import { addDays, getCurrentWeekPeriod, getTodayDate } from "../utils/dashboardData";

// Dates relatives à la semaine actuelle pour conserver des données de test
// sur les graphiques, même lorsque la date du jour change.
const today = getTodayDate();
const { startDate: currentWeekStart } = getCurrentWeekPeriod(today);

export const mockAuthUser: MockAuthUser = {
  username: "sophiemartin",
  password: "password123",
  token: "sportsee-mock-token",
  userId: "mock-sophie",
};

export const mockUserInfo: UserInfo = {
  profile: {
    firstName: "Sophie",
    lastName: "Martin",
    createdAt: "2025-01-01",
    age: 32,
    weight: 60,
    height: 165,
    profilePicture,
  },

  statistics: {
    totalDistance: "2250.2",
    totalSessions: 348,
    totalDuration: 14625,
  },
};

export const mockUserActivity: Activity[] = [
  {
    date: addDays(currentWeekStart, -35),
    distance: 5.8,
    duration: 38,
    heartRate: {
      min: 140,
      max: 178,
      average: 163,
    },
    caloriesBurned: 422,
  },
  {
    date: addDays(currentWeekStart, -20),
    distance: 3.2,
    duration: 20,
    heartRate: {
      min: 148,
      max: 200,
      average: 171,
    },
    caloriesBurned: 248,
  },
  {
    date: addDays(currentWeekStart, -13),
    distance: 6.4,
    duration: 42,
    heartRate: {
      min: 140,
      max: 176,
      average: 163,
    },
    caloriesBurned: 468,
  },
  {
    date: addDays(currentWeekStart, -10),
    distance: 7.5,
    duration: 50,
    heartRate: {
      min: 138,
      max: 178,
      average: 162,
    },
    caloriesBurned: 532,
  },
  {
    date: addDays(currentWeekStart, -6),
    distance: 5.1,
    duration: 34,
    heartRate: {
      min: 141,
      max: 177,
      average: 165,
    },
    caloriesBurned: 378,
  },
  {
    date: today === currentWeekStart ? addDays(currentWeekStart, -2) : currentWeekStart,
    distance: 4.8,
    duration: 32,
    heartRate: {
      min: 143,
      max: 179,
      average: 166,
    },
    caloriesBurned: 352,
  },
  {
    date: today,
    distance: 3.5,
    duration: 22,
    heartRate: {
      min: 146,
      max: 183,
      average: 170,
    },
    caloriesBurned: 265,
  },
];
