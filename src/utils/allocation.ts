import type { Position, AllocationSlice } from "../types";

export function calculateAllocations(positions: Position[]): AllocationSlice[] {
  const totalValue = positions.reduce(
    (sum, pos) => sum + pos.shares * pos.currentPrice,
    0
  );

  if (totalValue === 0) return [];

  return positions.map((pos) => {
    const value = pos.shares * pos.currentPrice;
    return {
      ticker: pos.ticker,
      value,
      percentage: (value / totalValue) * 100,
    };
  });
}
