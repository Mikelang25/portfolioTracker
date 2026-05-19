import { useState, useEffect } from "react";
import type { Position, PortfolioSummary, Transaction } from "../types";
import { fetchQuote } from "../api/quotes";
import { api } from "../api/client";

interface ApiPosition {
  id: number;
  ticker: string;
  shares: string;
  cost_basis: string;
  current_price: string;
}

interface ApiTransaction {
    id: number;
    ticker: string; 
    trans_type: string;
    shares: string;
    price: string;
    entry_date: string;
}

function mapTransaction(t: ApiTransaction): Transaction {
    return {
        id: String(t.id),
        ticker: t.ticker,
        transType:t.trans_type,
        shares: parseFloat(t.shares),
        price: parseFloat(t.price),
        entryDate:t.entry_date
    }
}

function mapPosition(p: ApiPosition): Position {
  return {
    id: String(p.id),
    ticker: p.ticker,
    shares: parseFloat(p.shares),
    costBasis: parseFloat(p.cost_basis),
    currentPrice: parseFloat(p.current_price),
  };
}

export function usePortfolio(isLoggedIn: boolean) {
  const [positions, setPositions] = useState<Position[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isLoggedIn) {
        setPositions([]);
        setTransactions([]);
      return;
    }
    api.get<ApiPosition[]>("/positions")
      .then((rows) => setPositions(rows.map(mapPosition)))
        .catch(() => setError("Failed to load positions"));

      api.get<ApiTransaction[]>("/transactions")
          .then((rows) => setTransactions(rows.map(mapTransaction)))
          .catch(() => setError("Failed to load transactions"));
  }, [isLoggedIn]);

  async function refreshPrices() {
    if (positions.length === 0) return;
    setLoading(true);
    setError(null);
    try {
      const updated = await Promise.all(
        positions.map(async (pos) => {
          const quote = await fetchQuote(pos.ticker);
          await api.patch(`/positions/${pos.id}/price`, { current_price: quote.price });
          return { ...pos, currentPrice: quote.price };
        })
      );
      setPositions(updated);
    } catch {
      setError("Failed to refresh prices. Check your API key or ticker symbols.");
    } finally {
      setLoading(false);
    }
  }

  async function addPosition(position: Omit<Position, "id" | "currentPrice">) {
    try {
      const created = await api.post<ApiPosition>("/positions", {
        ticker: position.ticker,
        shares: position.shares,
        cost_basis: position.costBasis,
      });
      setPositions((prev) => [...prev, mapPosition(created)]);
    } catch {
      setError("Failed to add position");
    }
  }

    async function addTransaction(transaction: Omit<Transaction, "id">) {
        try {
            const created = await api.post<ApiTransaction>("/transactions", {
                ticker: transaction.ticker,
                trans_type:transaction.transType,
                shares: transaction.shares,
                price:transaction.price,
                entry_date: transaction.entryDate,
            });
            setTransactions((prev) => [...prev, mapTransaction(created)]);
        } catch {
            setError("Failed to add transaction");
        }
    }

  async function removePosition(id: string) {
    try {
      await api.delete(`/positions/${id}`);
      setPositions((prev) => prev.filter((p) => p.id !== id));
    } catch {
      setError("Failed to remove position");
    }
  }

    async function removeTransaction(id: string) {
        try {
            await api.delete(`/transactions/${id}`);
            setTransactions((prev) => prev.filter((t) => t.id !== id));
        } catch {
            setError("Failed to remove transaction");
        }
    }

  const summary: PortfolioSummary = positions.reduce(
    (acc, pos) => {
      const value = pos.shares * pos.currentPrice;
      const cost = pos.shares * pos.costBasis;
      acc.totalValue += value;
      acc.totalCost += cost;
      acc.totalGainLoss += value - cost;
      return acc;
    },
    { totalValue: 0, totalCost: 0, totalGainLoss: 0, totalGainLossPct: 0 }
  );

  if (summary.totalCost > 0) {
    summary.totalGainLossPct = (summary.totalGainLoss / summary.totalCost) * 100;
  }

    return { positions, summary, loading, error, addPosition, addTransaction, removePosition, removeTransaction, refreshPrices, transactions };
}
