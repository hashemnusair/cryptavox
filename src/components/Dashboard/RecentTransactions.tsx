import React from 'react';
import { ArrowUpRight, ArrowDownLeft, ArrowRightLeft } from 'lucide-react';
import { usePortfolio } from '../../contexts/PortfolioContext';
import { format } from 'date-fns';

export const RecentTransactions: React.FC = () => {
  const { transactions } = usePortfolio();
  
  const recentTransactions = transactions.slice(0, 5);

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case 'deposit':
        return <ArrowDownLeft className="w-4 h-4 text-green-400" />;
      case 'withdrawal':
        return <ArrowUpRight className="w-4 h-4 text-red-400" />;
      default:
        return <ArrowRightLeft className="w-4 h-4 text-blue-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'text-green-400';
      case 'pending':
        return 'text-yellow-400';
      case 'processing':
        return 'text-blue-400';
      case 'failed':
        return 'text-red-400';
      default:
        return 'text-slate-400';
    }
  };

  return (
    <div className="bg-slate-800 rounded-xl p-4 sm:p-6 border border-slate-700">
      <h3 className="text-lg font-semibold text-white mb-4">Recent Activity</h3>
      
      <div className="space-y-4">
        {recentTransactions.map((transaction) => (
          <div key={transaction.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-700/50 transition-colors">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-slate-700 rounded-lg">
                {getTransactionIcon(transaction.type)}
              </div>
              <div>
                <p className="text-white font-medium capitalize">
                  {transaction.type} {transaction.currency}
                </p>
                <p className="text-slate-400 text-sm">
                  {format(transaction.timestamp, 'MMM dd, HH:mm')}
                </p>
              </div>
            </div>
            
            <div className="text-right">
              <p className="text-white font-medium">
                ${transaction.usdValue.toLocaleString()}
              </p>
              <p className={`text-sm capitalize ${getStatusColor(transaction.status)}`}>
                {transaction.status.replace('_', ' ')}
              </p>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-4 pt-4 border-t border-slate-700">
        <button className="text-blue-400 hover:text-blue-300 text-sm font-medium">
          View All Transactions
        </button>
      </div>
    </div>
  );
};