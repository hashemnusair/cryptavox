import React from 'react';
import { AlertCircle, Clock } from 'lucide-react';
import { usePortfolio } from '../../contexts/PortfolioContext';
import { format } from 'date-fns';

export const PendingAlert: React.FC = () => {
  const { pendingTransaction } = usePortfolio();

  return (
    <div className="bg-amber-900/20 border border-amber-500/30 rounded-xl p-3 sm:p-4">
      <div className="flex items-start space-x-3">
        <AlertCircle className="w-5 h-5 text-amber-400 mt-0.5" />
        <div className="flex-1">
          <h4 className="text-amber-400 font-medium mb-1">Pending Withdrawal</h4>
          <p className="text-slate-300 text-sm mb-2">{pendingTransaction.description}</p>
          <div className="flex flex-wrap gap-x-4 gap-y-2 items-center text-sm">
            <div className="flex items-center space-x-1">
              <Clock className="w-4 h-4 text-slate-400" />
              <span className="text-slate-400">
                Initiated: {format(pendingTransaction.initiated, 'MMM dd, yyyy')}
              </span>
            </div>
            <span className="text-amber-400 font-medium">
              ${pendingTransaction.amount.toLocaleString()}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};