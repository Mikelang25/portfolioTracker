import { usePortfolio } from "./hooks/usePortfolio";
import { useAuth } from "./hooks/useAuth";
import { AddPositionForm } from "./components/AddPositionForm";
import { AddTransactionForm } from "./components/AddTransactionForm";
import { PositionsTable } from "./components/PositionsTable";
import { TransactionTable } from "./components/TransactionsTable";
import { SummaryCards } from "./components/SummaryCards";
import { AllocationChart } from "./components/assetAllocationChart";
import { AuthForm } from "./components/AuthForm";
import { calculateAllocations } from "./utils/allocation";
import "./App.css";
import { Modal } from "./components/Modal";
import React, { useState } from 'react';



function App() {
  const { isLoggedIn, login, register, logout, error: authError, loading: authLoading } = useAuth();
    const { positions, summary, loading, error, addPosition, removePosition, refreshPrices, addTransaction, transactions, removeTransaction } =
    usePortfolio(isLoggedIn);

    const allocations = calculateAllocations(positions);
    const [showAddPosition, setShowAddPosition] = useState(false);
    const [showAddTransaction, setShowAddTransaction] = useState(false);

  if (!isLoggedIn) {
    return <AuthForm onLogin={login} onRegister={register} error={authError} loading={authLoading} />;
  }

  return (
    <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "32px 24px", fontFamily: "sans-serif" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
        <h1 style={{ margin: 0, fontSize: "24px" }}>Portfolio Tracker</h1>
        <div style={{ display: "flex", gap: "8px" }}>
          <button onClick={refreshPrices} disabled={loading} style={refreshBtn}>
            {loading ? "Refreshing..." : "Refresh Prices"}
          </button>
          <button onClick={logout} style={logoutBtn}>Sign out</button>
        </div>
      </div>

      {error && (
        <div style={{ background: "#fef2f2", border: "1px solid #fca5a5", color: "#b91c1c", padding: "12px 16px", borderRadius: "8px", marginBottom: "16px" }}>
          {error}
        </div>
      )}
          {showAddPosition && (
              <Modal title="Add Position" onClose={() => setShowAddPosition(false)}>
                  <AddPositionForm onAdd={(ticker, shares, costBasis) => {
                      addPosition({ ticker, shares, costBasis });
                      setShowAddPosition(false);
                  }} />
              </Modal>
          )}

          {showAddTransaction && (
              <Modal title="Add Transaction" onClose={() => setShowAddTransaction(false)}>
                  <AddTransactionForm onAdd={(ticker, transType, shares, price, entryDate) => {
                      addTransaction({ ticker, transType, shares, price, entryDate });
                      setShowAddTransaction(false);
                  }} />
              </Modal>
          )}
      <div style={{ display: "flex", gap: "24px", alignItems: "flex-start", marginBottom: "24px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
          <SummaryCards summary={summary} />
        </div>
        <div style={{ flex: 1, background: "white", borderRadius: "10px", padding: "24px", boxShadow: "0 1px 4px rgba(0,0,0,0.08)" }}>
          <h2 style={{ marginTop: 0, fontSize: "16px" }}>Asset Allocation</h2>
          <AllocationChart allocations={allocations} />
        </div>
      </div>

    <div style={{ display: "flex", gap: "8px", margin: "24px 0" }}>
        <button onClick={() => setShowAddPosition(true)} style={refreshBtn}>
            + Add Position
        </button>
        <button onClick={() => setShowAddTransaction(true)} style={refreshBtn}>
            + Add Transaction
        </button>
    </div>
    <div style={{ background: "white", borderRadius: "10px", padding: "24px", boxShadow: "0 1px 4px rgba(0,0,0,0.08)", marginBottom: "24px" }}>
        <h2 style={{ marginTop: 0, fontSize: "16px" }}>Holdings</h2>
        <PositionsTable positions={positions} onRemove={removePosition} />
    </div>
    <div style={{ background: "white", borderRadius: "10px", padding: "24px", boxShadow: "0 1px 4px rgba(0,0,0,0.08)", marginBottom: "24px" }}>
        <h2 style={{ marginTop: 0, fontSize: "16px" }}>Transactions</h2>
        <TransactionTable transactions={transactions} onRemove={removeTransaction}/>
    </div>
      </div>

  );
}

const refreshBtn: React.CSSProperties = {
  padding: "8px 20px",
  borderRadius: "6px",
  background: "#2563eb",
  color: "white",
  border: "none",
  cursor: "pointer",
  fontSize: "14px",
};

const logoutBtn: React.CSSProperties = {
  padding: "8px 20px",
  borderRadius: "6px",
  background: "white",
  color: "#374151",
  border: "1px solid #d1d5db",
  cursor: "pointer",
  fontSize: "14px",
};

export default App;
