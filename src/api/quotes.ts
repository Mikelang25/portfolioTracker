import axios from "axios";
import type { QuoteResponse } from "../types";

// Using Alpha Vantage free tier — get a free key at https://www.alphavantage.co/support/#api-key
const API_KEY = import.meta.env.VITE_ALPHA_VANTAGE_KEY ?? "demo";
const BASE_URL = "https://www.alphavantage.co/query";

export async function fetchQuote(ticker: string): Promise<QuoteResponse> {
  const { data } = await axios.get(BASE_URL, {
    params: {
      function: "GLOBAL_QUOTE",
      symbol: ticker,
      apikey: API_KEY,
    },
  });

  const quote = data["Global Quote"];

  if (!quote || !quote["05. price"]) {
    throw new Error(`No data returned for ticker: ${ticker}`);
  }

  return {
    ticker,
    price: parseFloat(quote["05. price"]),
    change: parseFloat(quote["09. change"]),
    changePct: parseFloat(quote["10. change percent"]),
  };
}
