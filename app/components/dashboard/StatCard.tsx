import "../../styles/dashboard/StatCard.scss";

interface StatCardProps {
  label: string;
  value: number;
  unit: string;
  variant?: "primary" | "danger";
}

export default function StatCard({ label, value, unit, variant = "primary" }: StatCardProps) {
  return (
    <article className="dashboard-stat">
      <span>{label}</span>

      <strong
        className={variant === "danger" ? "dashboard-stat__distance" : ""}
      >
        {value}
        <small> {unit}</small>
      </strong>
    </article>
  );
}