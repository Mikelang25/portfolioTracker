import type { Transaction } from "../types";

interface TransactionTableProps {
    transactions: Transaction[];
    onRemove: (id: string) => void;
}

export function TransactionTable({ transactions, onRemove }: TransactionTableProps) {
    if (transactions.length === 0) {
        return <p style={{ color: "#888" }}>No transactions yet. Add one above.</p>;
    }

    return (
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
            <thead>
                <tr style={{ background: "#f1f5f9", textAlign: "left" }}>
                    <th style={th}>Ticker</th>
                    <th style={th}>Transaction Type</th>
                    <th style={th}>Shares</th>
                    <th style={th}>Price</th>
                    <th style={th}>Amount</th>
                    <th style={th}>Entry Date</th>
                    <th style={th}></th>
                </tr>
            </thead>
            <tbody>
                {transactions.map((trn) => {
                    const marketValue = trn.shares * trn.price;
                    return (
                        <tr key={trn.id} style={{ borderBottom: "1px solid #e2e8f0" }}>
                            <td style={td}><strong>{trn.ticker}</strong></td>
                            <td style={td}>{trn.transType}</td>
                            <td style={td}>{trn.shares.toFixed(2)}</td>                            
                            <td style={td}>${trn.price.toFixed(2)}</td>
                            <td style={td}>${marketValue.toFixed(2)}</td>
                            <td style={td}>{trn.entryDate}</td>
                            <td style={td}>
                                <button onClick={() => onRemove(trn.id)} style={removeBtn}>✕</button>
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
