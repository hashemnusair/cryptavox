import { Transaction, PendingTransaction, PortfolioHolding } from '../types';
import { subDays, subWeeks, subMonths } from 'date-fns';

export const mockUser = {
  id: '1',
  name: 'Omar Abu Moghli',
  email: 'omar.abumoghli@gmail.com',
  avatar: 'https://images.pexels.com/photos/1933873/pexels-photo-1933873.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2',
  verified: true
};

// Portfolio holdings with realistic amounts for ~$81k total
export const mockPortfolioHoldings: PortfolioHolding[] = [
  {
    id: 'bitcoin',
    symbol: 'BTC',
    name: 'Bitcoin',
    amount: 0.85,
    currentPrice: 0, // Will be updated from API
    value: 0, // Will be calculated
    change24h: 0, // Will be updated from API
    icon: 'https://cryptologos.cc/logos/bitcoin-btc-logo.png'
  },
  {
    id: 'ethereum',
    symbol: 'ETH',
    name: 'Ethereum',
    amount: 8.5,
    currentPrice: 0,
    value: 0,
    change24h: 0,
    icon: 'https://cryptologos.cc/logos/ethereum-eth-logo.png'
  },
  {
    id: 'solana',
    symbol: 'SOL',
    name: 'Solana',
    amount: 45.2,
    currentPrice: 0,
    value: 0,
    change24h: 0,
    icon: 'https://cryptologos.cc/logos/solana-sol-logo.png'
  },
  {
    id: 'binancecoin',
    symbol: 'BNB',
    name: 'Binance Coin',
    amount: 12.8,
    currentPrice: 0,
    value: 0,
    change24h: 0,
    icon: 'https://cryptologos.cc/logos/bnb-bnb-logo.png'
  },
  {
    id: 'sui',
    symbol: 'SUI',
    name: 'Sui',
    amount: 850.0,
    currentPrice: 0,
    value: 0,
    change24h: 0,
    icon: 'https://cryptologos.cc/logos/sui-sui-logo.png'
  }
];

export const pendingTransaction: PendingTransaction = {
  id: 'pending-001',
  type: 'withdrawal',
  status: 'processing',
  amount: 35000,
  currency: 'USD',
  initiated: new Date('2025-08-26'),
  description: 'Bank withdrawal to Capital Bank ****4578'
};

// Generate realistic transaction history for the past 6+ months
export const generateMockTransactions = (): Transaction[] => {
  const transactions: Transaction[] = [];
  
  // Required successful withdrawal
  transactions.push({
    id: 'tx-success-001',
    type: 'withdrawal',
    status: 'completed',
    amount: 6430,
    currency: 'USD',
    usdValue: 6430,
    timestamp: new Date('2025-08-26'),
    description: 'Bank withdrawal to Capital Bank ****3267',
    fee: 25
  });

  const cryptos = ['BTC', 'ETH', 'SOL', 'BNB', 'SUI', 'USDC', 'USDT'];
  const types: Transaction['type'][] = ['deposit', 'withdrawal', 'transfer', 'buy', 'sell'];
  const statuses: Transaction['status'][] = ['completed', 'completed', 'completed', 'completed', 'pending'];
  
  // Generate transactions for the past 7 months
  for (let i = 0; i < 150; i++) {
    const daysAgo = Math.floor(Math.random() * 210); // 7 months
    const timestamp = subDays(new Date(), daysAgo);
    
    const type = types[Math.floor(Math.random() * types.length)];
    const status = statuses[Math.floor(Math.random() * statuses.length)];
    const crypto = cryptos[Math.floor(Math.random() * cryptos.length)];
    
    let amount: number;
    let usdValue: number;
    
    if (crypto === 'BTC') {
      amount = Number((Math.random() * 2).toFixed(4));
      usdValue = amount * (45000 + Math.random() * 20000);
    } else if (crypto === 'ETH') {
      amount = Number((Math.random() * 10).toFixed(3));
      usdValue = amount * (2000 + Math.random() * 1500);
    } else if (crypto === 'SOL') {
      amount = Number((Math.random() * 50).toFixed(2));
      usdValue = amount * (80 + Math.random() * 120);
    } else if (crypto === 'USDC' || crypto === 'USDT') {
      amount = Number((Math.random() * 10000).toFixed(2));
      usdValue = amount;
    } else {
      amount = Number((Math.random() * 100).toFixed(2));
      usdValue = amount * (Math.random() * 500 + 50);
    }

    let description: string;
    switch (type) {
      case 'deposit':
        description = `${crypto} deposit from external wallet`;
        break;
      case 'withdrawal':
        description = status === 'completed' ? 
          `${crypto} withdrawal to external wallet` : 
          `Pending ${crypto} withdrawal`;
        break;
      case 'transfer':
        description = `Internal transfer - ${crypto}`;
        break;
      case 'buy':
        description = `Buy ${crypto} with USD`;
        break;
      case 'sell':
        description = `Sell ${crypto} for USD`;
        break;
      default:
        description = `${type} ${crypto}`;
    }

    transactions.push({
      id: `tx-${i.toString().padStart(6, '0')}`,
      type,
      status,
      amount,
      currency: crypto,
      usdValue: Number(usdValue.toFixed(2)),
      timestamp,
      txHash: Math.random() > 0.5 ? `0x${Math.random().toString(16).substring(2, 66)}` : undefined,
      description,
      fee: Math.random() > 0.7 ? Number((Math.random() * 50).toFixed(2)) : undefined
    });
  }

  return transactions.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
};

export const mockTransactions = generateMockTransactions();