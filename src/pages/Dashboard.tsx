import React from 'react';
import { Wallet, TrendingUp, ArrowUpDown, DollarSign } from 'lucide-react';
import { StatsCard } from '../components/Dashboard/StatsCard';
import { PortfolioChart } from '../components/Dashboard/PortfolioChart';
import { RecentTransactions } from '../components/Dashboard/RecentTransactions';
import { PendingAlert } from '../components/Dashboard/PendingAlert';
import { usePortfolio } from '../contexts/PortfolioContext';

export const Dashboard: React.FC = () => {
  const { totalValue, totalChange24h, holdings, isLoading } = usePortfolio();

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const formatChange = (value: number) => {
    const sign = value >= 0 ? '+' : '';
    return `${sign}${formatCurrency(value)} (${((value / totalValue) * 100).toFixed(2)}%)`;
  };

  const totalHoldings = holdings.length;
  const avgHolding = totalValue / totalHoldings;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white mb-2">Portfolio Dashboard</h1>
        <p className="text-slate-400">Track your cryptocurrency investments in real-time</p>
      </div>

      <PendingAlert />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <StatsCard
          title="Total Portfolio Value"
          value={formatCurrency(totalValue)}
          change={formatChange(totalChange24h)}
          changeType={totalChange24h >= 0 ? 'positive' : 'negative'}
          icon={DollarSign}
          loading={isLoading}
        />
        
        <StatsCard
          title="24h Change"
          value={formatCurrency(Math.abs(totalChange24h))}
          change={`${((totalChange24h / totalValue) * 100).toFixed(2)}%`}
          changeType={totalChange24h >= 0 ? 'positive' : 'negative'}
          icon={TrendingUp}
          loading={isLoading}
        />
        
        <StatsCard
          title="Total Holdings"
          value={totalHoldings.toString()}
          change="Active assets"
          changeType="neutral"
          icon={Wallet}
        />
        
        <StatsCard
          title="Avg. Position Size"
          value={formatCurrency(avgHolding)}
          change="Per asset"
          changeType="neutral"
          icon={ArrowUpDown}
          loading={isLoading}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        <PortfolioChart />
        <RecentTransactions />
      </div>
    </div>
  );
};