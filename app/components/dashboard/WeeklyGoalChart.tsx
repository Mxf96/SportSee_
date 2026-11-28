import { Pie, PieChart, ResponsiveContainer } from "recharts";

import "../../styles/dashboard/WeeklyGoalChart.scss";

interface WeeklyGoalChartProps {
  sessions: number;
  goal: number;
}

export default function WeeklyGoalChart({ sessions, goal }: WeeklyGoalChartProps) {
  const remainingSessions = Math.max(goal - sessions, 0);

  const goalData = [
    {
      name: "Réalisées",
      value: sessions,
      fill: "#1735f5",
    },
    {
      name: "Restantes",
      value: remainingSessions,
      fill: "#aab5ff",
    },
  ];

  return (
    <article className="dashboard-card dashboard-card--goal">
      <div>
        <strong className="dashboard-card__goal-value">X{sessions}</strong>

        <span className="dashboard-card__goal-target">
          sur objectif de {goal}
        </span>

        <p>Courses hebdomadaires réalisées</p>
      </div>

      <div className="dashboard-card__donut">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={goalData}
              dataKey="value"
              innerRadius={48}
              outerRadius={70}
              startAngle={90}
              endAngle={-270}
              stroke="none"
            />
          </PieChart>
        </ResponsiveContainer>

        <div className="dashboard-card__goal-legend dashboard-card__goal-legend--done">
          <span className="dashboard-card__legend-dot dashboard-card__legend-dot--goal" />

          <span>{sessions} réalisées</span>
        </div>

        <div className="dashboard-card__goal-legend dashboard-card__goal-legend--remaining">
          <span className="dashboard-card__legend-dot dashboard-card__legend-dot--remaining" />

          <span>{remainingSessions} restantes</span>
        </div>
      </div>
    </article>
  );
}