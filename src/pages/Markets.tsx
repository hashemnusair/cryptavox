import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Search, RefreshCw } from 'lucide-react';
import { CoinGeckoService } from '../services/coingecko';
import { CryptoCurrency } from '../types';

export const Markets: React.FC = () => {
  const [coins, setCoins] = useState<CryptoCurrency[]>([]);
  const [filteredCoins, setFilteredCoins] = useState<CryptoCurrency[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const coinGecko = CoinGeckoService.getInstance();

  const fetchCoins = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await coinGecko.getCoins(50);
      if (Array.isArray(data) && data.length > 0) {
        setCoins(data);
        setFilteredCoins(data);
      } else {
        // Keep previously shown data if the API returns nothing (rate limit or outage)
        setError('Unable to fetch latest market data. Showing last available data.');
      }
    } catch (error) {
      console.error('Failed to fetch market data:', error);
      setError('Unable to fetch market data. Showing last available data.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCoins();
    const interval = setInterval(fetchCoins, 60000); // Refresh every minute
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const filtered = coins.filter((coin) =>
      coin.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      coin.symbol.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredCoins(filtered);
  }, [searchTerm, coins]);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: value < 1 ? 6 : 2,
    }).format(value);
  };

  const formatMarketCap = (value: number) => {
    if (value >= 1e12) return `$${(value / 1e12).toFixed(2)}T`;
    if (value >= 1e9) return `$${(value / 1e9).toFixed(2)}B`;
    if (value >= 1e6) return `$${(value / 1e6).toFixed(2)}M`;
    return `$${value.toLocaleString()}`;
  };

  const formatPercentage = (value: number) => {
    return `${value >= 0 ? '+' : ''}${value?.toFixed(2)}%`;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-white mb-2">Cryptocurrency Markets</h1>
          <p className="text-slate-400">Live prices and market data for top cryptocurrencies</p>
        </div>
        
        <button
          onClick={fetchCoins}
          disabled={isLoading}
          className="flex items-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white rounded-lg transition-colors"
        >
          <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
          <span>Refresh</span>
        </button>
      </div>

      <div className="bg-slate-800 rounded-xl p-3 sm:p-4 border border-slate-700">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            placeholder="Search cryptocurrencies..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-700 border border-slate-600 rounded-lg pl-10 pr-4 py-2 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        {error && (
          <p className="text-amber-300 bg-amber-900/20 border border-amber-500/30 mt-3 px-3 py-2 rounded text-sm">
            {error}
          </p>
        )}
      </div>

      <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
        {isLoading ? (
          <div className="p-8 text-center">
            <div className="animate-spin w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full mx-auto"></div>
            <p className="text-slate-400 mt-2">Loading market data...</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px]">
              <thead className="bg-slate-700/50">
                <tr>
                  <th className="text-left p-4 text-slate-300 font-medium">Rank</th>
                  <th className="text-left p-4 text-slate-300 font-medium">Name</th>
                  <th className="text-right p-4 text-slate-300 font-medium">Price</th>
                  <th className="text-right p-4 text-slate-300 font-medium">24h %</th>
                  <th className="text-right p-4 text-slate-300 font-medium">Market Cap</th>
                  <th className="text-right p-4 text-slate-300 font-medium">Volume (24h)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700">
                {filteredCoins.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="p-6 text-center text-slate-400">
                      No market data available. Try Refresh.
                    </td>
                  </tr>
                ) : (
                filteredCoins.map((coin) => (
                  <tr key={coin.id} className="hover:bg-slate-700/30 transition-colors">
                    <td className="p-4">
                      <span className="text-slate-400 font-medium">#{coin.market_cap_rank}</span>
                    </td>
                    
                    <td className="p-4">
                      <div className="flex items-center space-x-3">
                        <img
                          src={coin.image}
                          alt={coin.name}
                          className="w-8 h-8 rounded-full"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = 'https://via.placeholder.com/32/64748b/ffffff?text=' + coin.symbol.charAt(0).toUpperCase();
                          }}
                        />
                        <div>
                          <p className="font-medium text-white">{coin.name}</p>
                          <p className="text-sm text-slate-400 uppercase">{coin.symbol}</p>
                        </div>
                      </div>
                    </td>
                    
                    <td className="p-4 text-right">
                      <p className="text-white font-medium">
                        {formatCurrency(coin.current_price)}
                      </p>
                    </td>
                    
                    <td className="p-4 text-right">
                      <div className={`flex items-center justify-end space-x-1 ${
                        coin.price_change_percentage_24h >= 0 ? 'text-green-400' : 'text-red-400'
                      }`}>
                        {coin.price_change_percentage_24h >= 0 ? (
                          <TrendingUp className="w-4 h-4" />
                        ) : (
                          <TrendingDown className="w-4 h-4" />
                        )}
                        <span className="font-medium">
                          {formatPercentage(coin.price_change_percentage_24h)}
                        </span>
                      </div>
                    </td>
                    
                    <td className="p-4 text-right">
                      <p className="text-white font-medium">
                        {formatMarketCap(coin.market_cap)}
                      </p>
                    </td>
                    
                    <td className="p-4 text-right">
                      <p className="text-slate-300">
                        {formatMarketCap(coin.total_volume)}
                      </p>
                    </td>
                  </tr>
                ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};