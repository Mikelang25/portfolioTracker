import type { Position } from "../types";

interface PositionsTableProps {
  positions: Position[];
  onRemove: (id: string) => void;
}

export function PositionsTable({ positions, onRemove }: PositionsTableProps) {
  if (positions.length === 0) {
    return <p style={{ color: "#888" }}>No positions yet. Add one above.</p>;
  }

  return (
    <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
      <thead>
        <tr style={{ background: "#f1f5f9", textAlign: "left" }}>
          <th style={th}>Ticker</th>
          <th style={th}>Shares</th>
          <th style={th}>Cost Basis</th>
          <th style={th}>Current Price</th>
          <th style={th}>Market Value</th>
          <th style={th}>Gain / Loss</th>
          <th style={th}></th>
        </tr>
      </thead>
      <tbody>
        {positions.map((pos) => {
          const marketValue = pos.shares * pos.currentPrice;
          const gainLoss = marketValue - pos.shares * pos.costBasis;
          const gainLossPct = ((pos.currentPrice - pos.costBasis) / pos.costBasis) * 100;
          const isPositive = gainLoss >= 0;

          return (
            <tr key={pos.id} style={{ borderBottom: "1px solid #e2e8f0" }}>
              <td style={td}><strong>{pos.ticker}</strong></td>
              <td style={td}>{pos.shares}</td>
              <td style={td}>${pos.costBasis.toFixed(2)}</td>
              <td style={td}>${pos.currentPrice.toFixed(2)}</td>
              <td style={td}>${marketValue.toFixed(2)}</td>
              <td style={{ ...td, color: isPositive ? "#16a34a" : "#dc2626" }}>
                {isPositive ? "+" : ""}${gainLoss.toFixed(2)} ({gainLossPct.toFixed(2)}%)
              </td>
              <td style={td}>
                <button onClick={() => onRemove(pos.id)} style={removeBtn}>✕</button>
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

const th: React.CSSProperties = { padding: "10px 12px", fontWeight: 600 };
const td: React.CSSProperties = { padding: "10px 12px" };
const removeBtn: React.CSSProperties = {
  background: "none",
  border: "none",
  cursor: "pointer",
  color: "#9ca3af",
  fontSize: "16px",
};
