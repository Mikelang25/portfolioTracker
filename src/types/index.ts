export interface Position {
  id: string;
  ticker: string;
  shares: number;
  costBasis: number;
  currentPrice: number;
}

export interface Transaction {
    id: string;
    ticker: string;
    transType: string;
    shares: number;
    price: number;
    entryDate: string;
}

export interface PortfolioSummary {
  totalValue: number;
  totalCost: number;
  totalGainLoss: number;
  totalGainLossPct: number;
}

export interface QuoteResponse {
  ticker: string;
  price: number;
  change: number;
  changePct: number;
}

export interface AllocationSlice {
    ticker: string;
    value: number;
    percentage: number;
}