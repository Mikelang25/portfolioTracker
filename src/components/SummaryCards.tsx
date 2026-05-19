import type { PortfolioSummary } from "../types";

interface SummaryCardsProps {
  summary: PortfolioSummary;
}

export function SummaryCards({ summary }: SummaryCardsProps) {
  const isPositive = summary.totalGainLoss >= 0;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      <Card label="Total Value" value={`$${summary.totalValue.toFixed(2)}`} />
      <Card label="Total Cost" value={`$${summary.totalCost.toFixed(2)}`} />
      <Card
        label="Total Gain / Loss"
        value={`${isPositive ? "+" : ""}$${summary.totalGainLoss.toFixed(2)} (${summary.totalGainLossPct.toFixed(2)}%)`}
        color={isPositive ? "#16a34a" : "#dc2626"}
      />
    </div>
  );
}

interface CardProps {
  label: string;
  value: string;
  color?: string;
}

function Card({ label, value, color }: CardProps) {
  return (
    <div style={{
      background: "white",
      borderRadius: "10px",
      padding: "16px 24px",
      boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
      minWidth: "180px",
    }}>
      <div style={{ fontSize: "12px", color: "#6b7280", marginBottom: "4px" }}>{label}</div>
      <div style={{ fontSize: "22px", fontWeight: 700, color: color ?? "#111827" }}>{value}</div>
    </div>
  );
}
