export interface HeartRate {
  min: number;
  max: number;
  average: number;
}

export interface Activity {
  date: string;
  distance: number;
  duration: number;
  heartRate: HeartRate;
  caloriesBurned: number;
}
