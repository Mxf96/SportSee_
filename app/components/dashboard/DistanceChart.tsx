import type { ChartPeriodProps, WeeklyDistance } from "../../types/dashboard";

import {
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import "../../styles/dashboard/DistanceChart.scss";

interface DistanceChartProps extends ChartPeriodProps {
  data: WeeklyDistance[];
  average: number;
}

export default function DistanceChart({
  data,
  average,
  periodLabel,
  onPrevious,
  onNext,
  disablePrevious = false,
  disableNext = false,
  isLoading = false,
  error = null,
  isEmpty = false,
}: DistanceChartProps) {
  return (
    <article className="dashboard-card dashboard-card--distance">
      <div className="dashboard-card__header">
        <div className="dashboard-card__heading">
          <strong className="dashboard-card__main-value">
            {isLoading || error ? "—" : average} km en moyenne
          </strong>

          <p>Total des kilomètres des 4 dernières semaines</p>
        </div>

        <div className="dashboard-card__period">
          <button
            type="button"
            onClick={onPrevious}
            disabled={disablePrevious}
            aria-label="Afficher la période précédente"
          >
            ‹
          </button>

          <span aria-live="polite">{periodLabel}</span>

          <button
            type="button"
            onClick={onNext}
            disabled={disableNext}
            aria-label="Afficher la période suivante"
          >
            ›
          </button>
        </div>
      </div>

      <div className="dashboard-card__chart" aria-busy={isLoading}>
        {isLoading || error ? (
          <p className="dashboard-card__status" role={error ? "alert" : "status"}>
            {error || "Chargement..."}
          </p>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              margin={{
                top: 15,
                right: 5,
                bottom: 5,
                left: 0,
              }}
            >
              <CartesianGrid vertical={false} strokeDasharray="3 3" />

              <XAxis dataKey="week" axisLine={false} tickLine={false} />

              <YAxis axisLine={false} tickLine={false} width={30} />

              <Tooltip
                cursor={false}
                contentStyle={{
                  backgroundColor: "#111111",
                  border: "none",
                  borderRadius: "10px",
                  padding: "12px 14px",
                  color: "#ffffff",
                }}
                labelStyle={{
                  color: "#ffffff",
                  fontSize: "11px",
                }}
                itemStyle={{
                  color: "#ffffff",
                  fontSize: "15px",
                  fontWeight: "500",
                }}
                formatter={(value) => [`${value} km`, "Distance"]}
              />

              <Bar
                dataKey="distance"
                fill="#aab5ff"
                radius={[8, 8, 8, 8]}
                barSize={16}
              />
            </BarChart>
          </ResponsiveContainer>
        )}
        {!isLoading && !error && isEmpty && (
          <p className="dashboard-card__status dashboard-card__status--empty" role="status">
            Aucune activité sur cette période.
          </p>
        )}
      </div>

      <div className="dashboard-card__legend">
        <span className="dashboard-card__legend-dot dashboard-card__legend-dot--distance" />

        <span>Km</span>
      </div>
    </article>
  );
}
