export interface DatePeriod {
  startDate: string;
  endDate: string;
}

export interface WeeklyDistance {
  week: string;
  distance: number;
}

export interface DailyHeartRate {
  day: string;
  date: string;
  min: number | null;
  max: number | null;
  average: number | null;
}

export interface WeekStats {
  sessions: number;
  distance: number;
  duration: number;
}

export interface ChartPeriodProps {
  periodLabel: string;
  onPrevious: () => void;
  onNext: () => void;
  disablePrevious?: boolean;
  disableNext?: boolean;
  isLoading?: boolean;
  error?: string | null;
  isEmpty?: boolean;
}
