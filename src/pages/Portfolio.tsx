import React from 'react';
import { TrendingUp, TrendingDown, RefreshCw } from 'lucide-react';
import { usePortfolio } from '../contexts/PortfolioContext';

export const Portfolio: React.FC = () => {
  const { holdings, totalValue, totalChange24h, isLoading, refreshPrices } = usePortfolio();

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
    }).format(value);
  };

  const formatPercentage = (value: number) => {
    return `${value >= 0 ? '+' : ''}${value.toFixed(2)}%`;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-white mb-2">Portfolio Holdings</h1>
          <p className="text-slate-400">Detailed view of your cryptocurrency positions</p>
        </div>
        
        <button
          onClick={refreshPrices}
          disabled={isLoading}
          className="flex items-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white rounded-lg transition-colors"
        >
          <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
          <span>Refresh</span>
        </button>
      </div>

      <div className="bg-slate-800 rounded-xl p-4 sm:p-6 border border-slate-700">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-white">Total Portfolio Value</h3>
            <p className="text-3xl font-bold text-white mt-1">
              {formatCurrency(totalValue)}
            </p>
          </div>
          <div className="text-right">
            <p className="text-slate-400">24h Change</p>
            <div className={`flex items-center space-x-1 mt-1 ${
              totalChange24h >= 0 ? 'text-green-400' : 'text-red-400'
            }`}>
              {totalChange24h >= 0 ? (
                <TrendingUp className="w-5 h-5" />
              ) : (
                <TrendingDown className="w-5 h-5" />
              )}
              <span className="font-semibold">
                {formatCurrency(Math.abs(totalChange24h))} 
                ({formatPercentage((totalChange24h / totalValue) * 100)})
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[960px]">
            <thead className="bg-slate-700/50">
              <tr>
                <th className="text-left p-4 text-slate-300 font-medium whitespace-nowrap text-xs sm:text-sm">Asset</th>
                <th className="text-right p-4 text-slate-300 font-medium whitespace-nowrap text-xs sm:text-sm">Holdings</th>
                <th className="text-right p-4 text-slate-300 font-medium whitespace-nowrap text-xs sm:text-sm">Price</th>
                <th className="text-right p-4 text-slate-300 font-medium whitespace-nowrap text-xs sm:text-sm">24h Change</th>
                <th className="text-right p-4 text-slate-300 font-medium whitespace-nowrap text-xs sm:text-sm">Value</th>
                <th className="text-right p-4 text-slate-300 font-medium whitespace-nowrap text-xs sm:text-sm">Allocation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700">
              {holdings.map((holding) => {
                const allocation = (holding.value / totalValue) * 100;
                
                return (
                  <tr key={holding.id} className="hover:bg-slate-700/30 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center space-x-3">
                        <img
                          src={holding.icon}
                          alt={holding.symbol}
                          className="w-8 h-8 rounded-full flex-shrink-0 object-cover bg-slate-700"
                          onError={(e) => {
                            const img = e.target as HTMLImageElement;
                            if (img.dataset.fallback !== '1') {
                              img.dataset.fallback = '1';
                              img.src = 'https://via.placeholder.com/32/64748b/ffffff?text=' + holding.symbol.charAt(0);
                            }
                          }}
                        />
                        <div>
                          <p className="font-medium text-white">{holding.symbol}</p>
                          <p className="text-sm text-slate-400">{holding.name}</p>
                        </div>
                      </div>
                    </td>
                    
                    <td className="p-4 text-right">
                      <p className="text-white font-medium tabular-nums whitespace-nowrap text-sm sm:text-base">
                        {holding.amount.toLocaleString()} {holding.symbol}
                      </p>
                    </td>
                    
                    <td className="p-4 text-right">
                      <p className="text-white font-medium tabular-nums whitespace-nowrap text-sm sm:text-base">
                        {formatCurrency(holding.currentPrice)}
                      </p>
                    </td>
                    
                    <td className="p-4 text-right">
                      <div className={`flex items-center justify-end space-x-1 ${
                        holding.change24h >= 0 ? 'text-green-400' : 'text-red-400'
                      }`}>
                        {holding.change24h >= 0 ? (
                          <TrendingUp className="w-4 h-4" />
                        ) : (
                          <TrendingDown className="w-4 h-4" />
                        )}
                        <span className="font-medium tabular-nums whitespace-nowrap text-sm sm:text-base">
                          {formatPercentage(holding.change24h)}
                        </span>
                      </div>
                    </td>
                    
                    <td className="p-4 text-right">
                      <p className="text-white font-bold tabular-nums whitespace-nowrap text-sm sm:text-base">
                        {formatCurrency(holding.value)}
                      </p>
                    </td>
                    
                    <td className="p-4 text-right">
                      <div className="text-right">
                        <p className="text-slate-300 font-medium">
                          {allocation.toFixed(1)}%
                        </p>
                        <div className="w-16 h-2 bg-slate-700 rounded-full mt-1 ml-auto">
                          <div 
                            className="h-full bg-blue-500 rounded-full"
                            style={{ width: `${Math.min(allocation, 100)}%` }}
                          />
                        </div>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};