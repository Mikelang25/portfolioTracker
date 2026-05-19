import { useState } from "react";
import type { FormEvent } from "react";

interface AddTransactionFormProps {
    onAdd: (ticker: string, transType: string, shares: number, price: number, entryDate:string) => void;
}

export function AddTransactionForm({ onAdd }: AddTransactionFormProps) {
    const [ticker, setTicker] = useState("");
    const [shares, setShares] = useState("");
    const [transType, setTransType] = useState("");
    const [price, setPrice] = useState("");
    const [entryDate, setEntryDate] = useState("");
    function handleSubmit(e: FormEvent) {
        e.preventDefault();
        if (!ticker || !shares || !transType || !price || !entryDate) return;
        onAdd(ticker.toUpperCase(), transType, parseFloat(shares), parseFloat(price), entryDate);
        setTicker("");
        setShares("");
        setTransType("");
        setPrice("");
        setEntryDate("");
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
            <select
                value={transType}
                onChange={(e) => setTransType(e.target.value)}
                style={inputStyle}
            >
                <option value="">Select type</option>
                <option value="buy">Buy</option>
                <option value="sell">Sell</option>
            </select>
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
                placeholder="Price per share ($)"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                style={inputStyle}
                min="0"
                step="any"
            />
            <input
                type="date"
                value={entryDate}
                onChange={(e) => setEntryDate(e.target.value)}
                style={inputStyle}
            />
            <button type="submit" style={buttonStyle}>Add Transaction</button>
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
