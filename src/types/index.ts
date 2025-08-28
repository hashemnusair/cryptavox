export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  verified: boolean;
  country?: string;
  phone?: string;
}

export interface CryptoCurrency {
  id: string;
  symbol: string;
  name: string;
  image: string;
  current_price: number;
  market_cap: number;
  market_cap_rank: number;
  price_change_percentage_24h: number;
  total_volume: number;
  circulating_supply: number;
  total_supply: number;
  max_supply: number;
}

export interface PortfolioHolding {
  id: string;
  symbol: string;
  name: string;
  amount: number;
  currentPrice: number;
  value: number;
  change24h: number;
  icon: string;
}

export interface Transaction {
  id: string;
  type: 'deposit' | 'withdrawal' | 'transfer' | 'buy' | 'sell';
  status: 'completed' | 'pending' | 'processing' | 'failed' | 'under_review';
  amount: number;
  currency: string;
  usdValue: number;
  timestamp: Date;
  txHash?: string;
  description: string;
  fee?: number;
}

export interface PendingTransaction {
  id: string;
  type: 'withdrawal';
  status: 'processing' | 'under_review';
  amount: number;
  currency: 'USD';
  initiated: Date;
  description: string;
}