import React, { createContext, useContext, useState, useEffect } from 'react';
import { PortfolioHolding, Transaction, PendingTransaction } from '../types';
import { mockPortfolioHoldings, mockTransactions, pendingTransaction } from '../data/mockData';
import { CoinGeckoService } from '../services/coingecko';

interface PortfolioContextType {
  holdings: PortfolioHolding[];
  transactions: Transaction[];
  pendingTransaction: PendingTransaction;
  totalValue: number;
  totalChange24h: number;
  isLoading: boolean;
  refreshPrices: () => Promise<void>;
}

const PortfolioContext = createContext<PortfolioContextType | undefined>(undefined);

export const usePortfolio = () => {
  const context = useContext(PortfolioContext);
  if (context === undefined) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return context;
};

export const PortfolioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const loadCachedHoldings = (): PortfolioHolding[] => {
    try {
      const raw = localStorage.getItem('portfolio-holdings');
      if (!raw) return mockPortfolioHoldings;
      const parsed = JSON.parse(raw) as PortfolioHolding[];
      return Array.isArray(parsed) && parsed.length ? parsed : mockPortfolioHoldings;
    } catch {
      return mockPortfolioHoldings;
    }
  };

  const [holdings, setHoldings] = useState<PortfolioHolding[]>(loadCachedHoldings());
  const [transactions] = useState<Transaction[]>(mockTransactions);
  const [isLoading, setIsLoading] = useState(true);

  const coinGecko = CoinGeckoService.getInstance();
  const TARGET_TOTAL_USD = 81516;

  const refreshPrices = async () => {
    setIsLoading(true);
    try {
      const coinIds = holdings.map(holding => holding.id);
      const prices = await coinGecko.getMultipleCoinPrices(coinIds);
      
      // Get market data for price changes
      // Prefer precise markets for current portfolio ids to avoid mismatches
      const marketData = await coinGecko.getMarketsForIds(coinIds);
      const priceChangeMap = marketData.reduce((acc: Record<string, number>, coin: any) => {
        acc[coin.id] = coin.price_change_percentage_24h || 0;
        return acc;
      }, {});
      const imageMap = marketData.reduce((acc: Record<string, string>, coin: any) => {
        acc[coin.id] = coin.image || '';
        return acc;
      }, {});

      setHoldings(prev => {
        const updated = prev.map(holding => ({
          ...holding,
          currentPrice: prices[holding.id] || holding.currentPrice,
          value: (prices[holding.id] || holding.currentPrice) * holding.amount,
          change24h: priceChangeMap[holding.id] || holding.change24h,
          icon: imageMap[holding.id] || holding.icon
        }));

        // Adjust BTC holdings down to match the target total, if current total exceeds the target
        if (TARGET_TOTAL_USD > 0) {
          const total = updated.reduce((sum, h) => sum + h.value, 0);
          if (total > TARGET_TOTAL_USD) {
            const btcIndex = updated.findIndex(h => h.id === 'bitcoin');
            if (btcIndex >= 0) {
              const btc = updated[btcIndex];
              const delta = total - TARGET_TOTAL_USD;
              const price = btc.currentPrice || 0;
              if (price > 0) {
                const newBtcValue = Math.max(0, btc.value - delta);
                const newBtcAmount = newBtcValue / price;
                const roundedAmount = Number(newBtcAmount.toFixed(6));
                const adjustedValue = roundedAmount * price;
                updated[btcIndex] = { ...btc, amount: roundedAmount, value: adjustedValue };
              }
            }
          }
        }

        try {
          localStorage.setItem('portfolio-holdings', JSON.stringify(updated));
        } catch {}
        return updated;
      });
    } catch (error) {
      console.error('Failed to refresh prices:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    refreshPrices();
    
    // Set up periodic price updates every 30 seconds
    const interval = setInterval(refreshPrices, 30000);
    
    return () => clearInterval(interval);
  }, []);

  const totalValue = holdings.reduce((sum, holding) => sum + holding.value, 0);
  const totalChange24h = holdings.reduce((sum, holding) => {
    const changeValue = (holding.change24h / 100) * holding.value;
    return sum + changeValue;
  }, 0);

  return (
    <PortfolioContext.Provider value={{
      holdings,
      transactions,
      pendingTransaction,
      totalValue,
      totalChange24h,
      isLoading,
      refreshPrices
    }}>
      {children}
    </PortfolioContext.Provider>
  );
};