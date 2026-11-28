import type { ChartPeriodProps, DailyHeartRate } from "../../types/dashboard";

import { useState } from "react";

import {
  Bar,
  CartesianGrid,
  ComposedChart,
  Line,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

import "../../styles/dashboard/HeartRateChart.scss";

interface HeartRateChartProps extends ChartPeriodProps {
  data: DailyHeartRate[];
  average: number | null;
}

export default function HeartRateChart({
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
}: HeartRateChartProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <article
      className="dashboard-card dashboard-card--heart"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="dashboard-card__header">
        <div className="dashboard-card__heading">
          <strong className="dashboard-card__main-value">{isLoading || error || average === null ? "—" : average} BPM</strong>

          <p>Fréquence cardiaque moyenne</p>
        </div>

        <div className="dashboard-card__period">
          <button type="button" onClick={onPrevious} disabled={disablePrevious} aria-label="Afficher la période précédente">
            ‹
          </button>

          <span aria-live="polite">{periodLabel}</span>

          <button type="button" onClick={onNext} disabled={disableNext} aria-label="Afficher la période suivante">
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
            <ComposedChart
              data={data}
              margin={{
                top: 15,
                right: 5,
                bottom: 5,
                left: 0,
              }}
            >
              <CartesianGrid vertical={false} strokeDasharray="3 3" />

              <XAxis dataKey="day" axisLine={false} tickLine={false} />

              <YAxis
                domain={isEmpty ? [100, 200] : ["dataMin - 10", "dataMax + 10"]}
                axisLine={false}
                tickLine={false}
                width={35}
              />

              <Tooltip
                cursor={false}
                contentStyle={{
                  backgroundColor: "#111111",
                  border: "none",
                  borderRadius: "10px",
                  padding: "12px 14px",
                  color: "#ffffff",
                }}
                labelStyle={{ color: "#ffffff", fontSize: "11px" }}
                itemStyle={{ color: "#ffffff", fontSize: "12px" }}
                formatter={(value, name) => [`${value} BPM`, name ?? ""]}
              />

              <Bar
                dataKey="min"
                name="Min BPM"
                fill="#fcc1b6"
                radius={[8, 8, 8, 8]}
                barSize={9}
              />

              <Bar
                dataKey="max"
                name="Max BPM"
                fill="#f4320b"
                radius={[8, 8, 8, 8]}
                barSize={9}
              />

              <Line
                type="monotone"
                dataKey="average"
                name="BPM moyen"
                connectNulls={false}
                stroke={isHovered ? "#0b23f4" : "#eff0ff"}
                strokeWidth={2}
                dot={{
                  r: 3,
                  fill: "#0b23f4",
                  strokeWidth: 0,
                }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        )}
        {!isLoading && !error && isEmpty && (
          <p className="dashboard-card__status dashboard-card__status--empty" role="status">
            Aucune activité sur cette période.
          </p>
        )}
      </div>

      <div className="dashboard-card__legend">
        <span className="dashboard-card__legend-dot dashboard-card__legend-dot--min" />
        <span>Min</span>

        <span className="dashboard-card__legend-dot dashboard-card__legend-dot--max" />
        <span>Max BPM</span>

        <span className="dashboard-card__legend-dot dashboard-card__legend-dot--average" />
        <span>BPM moyen</span>
      </div>
    </article>
  );
}
