export interface JwtPayload {
  userId: number;
  email: string;
}

export interface Position {
  id: number;
  user_id: number;
  ticker: string;
  shares: number;
  cost_basis: number;
  current_price: number;
  created_at: string;
}
