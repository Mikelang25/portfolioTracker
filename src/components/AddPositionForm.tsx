import { useState } from "react";
import type { FormEvent } from "react";

interface AddPositionFormProps {
  onAdd: (ticker: string, shares: number, costBasis: number) => void;
}

export function AddPositionForm({ onAdd }: AddPositionFormProps) {
  const [ticker, setTicker] = useState("");
  const [shares, setShares] = useState("");
  const [costBasis, setCostBasis] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!ticker || !shares || !costBasis) return;
    onAdd(ticker.toUpperCase(), parseFloat(shares), parseFloat(costBasis));
    setTicker("");
    setShares("");
    setCostBasis("");
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
      <input
        type="text"
        placeholder="Ticker (e.g. AAPL)"
        value={ticker}
        onChange={(e) => setTicker(e.target.value)}
        style={inputStyle}
      />
      <input
        type="number"
        placeholder="Shares"
        value={shares}
        onChange={(e) => setShares(e.target.value)}
        style={inputStyle}
        min="0"
        step="any"
      />
      <input
        type="number"
        placeholder="Cost per share ($)"
        value={costBasis}
        onChange={(e) => setCostBasis(e.target.value)}
        style={inputStyle}
        min="0"
        step="any"
      />
      <button type="submit" style={buttonStyle}>Add Position</button>
    </form>
  );
}

const inputStyle: React.CSSProperties = {
  padding: "8px 12px",
  borderRadius: "6px",
  border: "1px solid #ccc",
  fontSize: "14px",
  width: "180px",
};

const buttonStyle: React.CSSProperties = {
  padding: "8px 16px",
  borderRadius: "6px",
  background: "#2563eb",
  color: "white",
  border: "none",
  cursor: "pointer",
  fontSize: "14px",
};
