import React, { useState } from 'react';
import { Search, Filter, Download, ArrowUpRight, ArrowDownLeft, ArrowRightLeft } from 'lucide-react';
import { usePortfolio } from '../contexts/PortfolioContext';
import { format } from 'date-fns';
import { Transaction } from '../types';

export const Transactions: React.FC = () => {
  const { transactions } = usePortfolio();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');

  const filteredTransactions = transactions.filter((transaction) => {
    const matchesSearch = transaction.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         transaction.currency.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         transaction.id.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || transaction.status === statusFilter;
    const matchesType = typeFilter === 'all' || transaction.type === typeFilter;
    
    return matchesSearch && matchesStatus && matchesType;
  });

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
        return 'bg-green-900/20 text-green-400 border-green-500/30';
      case 'pending':
        return 'bg-yellow-900/20 text-yellow-400 border-yellow-500/30';
      case 'processing':
        return 'bg-blue-900/20 text-blue-400 border-blue-500/30';
      case 'under_review':
        return 'bg-purple-900/20 text-purple-400 border-purple-500/30';
      case 'failed':
        return 'bg-red-900/20 text-red-400 border-red-500/30';
      default:
        return 'bg-slate-900/20 text-slate-400 border-slate-500/30';
    }
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
    }).format(value);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-white mb-2">Transaction History</h1>
          <p className="text-slate-400">Complete record of all your account activity</p>
        </div>
        
        <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors">
          <Download className="w-4 h-4" />
          <span>Export CSV</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search transactions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-800 border border-slate-700 rounded-lg pl-10 pr-4 py-2 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="all">All Status</option>
          <option value="completed">Completed</option>
          <option value="pending">Pending</option>
          <option value="processing">Processing</option>
          <option value="under_review">Under Review</option>
          <option value="failed">Failed</option>
        </select>
        
        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="all">All Types</option>
          <option value="deposit">Deposits</option>
          <option value="withdrawal">Withdrawals</option>
          <option value="transfer">Transfers</option>
          <option value="buy">Buys</option>
          <option value="sell">Sells</option>
        </select>
      </div>

      <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-700/50">
              <tr>
                <th className="text-left p-4 text-slate-300 font-medium">Date</th>
                <th className="text-left p-4 text-slate-300 font-medium">Type</th>
                <th className="text-left p-4 text-slate-300 font-medium">Description</th>
                <th className="text-right p-4 text-slate-300 font-medium">Amount</th>
                <th className="text-right p-4 text-slate-300 font-medium">USD Value</th>
                <th className="text-center p-4 text-slate-300 font-medium">Status</th>
                <th className="text-left p-4 text-slate-300 font-medium">TX Hash</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700">
              {filteredTransactions.map((transaction) => (
                <tr key={transaction.id} className="hover:bg-slate-700/30 transition-colors">
                  <td className="p-4">
                    <div className="text-white font-medium">
                      {format(transaction.timestamp, 'MMM dd, yyyy')}
                    </div>
                    <div className="text-slate-400 text-sm">
                      {format(transaction.timestamp, 'HH:mm:ss')}
                    </div>
                  </td>
                  
                  <td className="p-4">
                    <div className="flex items-center space-x-2">
                      {getTransactionIcon(transaction.type)}
                      <span className="text-white capitalize">{transaction.type}</span>
                    </div>
                  </td>
                  
                  <td className="p-4">
                    <p className="text-white">{transaction.description}</p>
                    {transaction.fee && (
                      <p className="text-slate-400 text-sm">Fee: {formatCurrency(transaction.fee)}</p>
                    )}
                  </td>
                  
                  <td className="p-4 text-right">
                    <p className="text-white font-medium">
                      {transaction.amount.toLocaleString()} {transaction.currency}
                    </p>
                  </td>
                  
                  <td className="p-4 text-right">
                    <p className="text-white font-medium">
                      {formatCurrency(transaction.usdValue)}
                    </p>
                  </td>
                  
                  <td className="p-4">
                    <div className="flex justify-center">
                      <span className={`px-2 py-1 rounded-full text-xs border capitalize ${getStatusColor(transaction.status)}`}>
                        {transaction.status.replace('_', ' ')}
                      </span>
                    </div>
                  </td>
                  
                  <td className="p-4">
                    {transaction.txHash ? (
                      <button className="text-blue-400 hover:text-blue-300 text-sm font-mono">
                        {transaction.txHash.slice(0, 10)}...{transaction.txHash.slice(-8)}
                      </button>
                    ) : (
                      <span className="text-slate-500">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {filteredTransactions.length === 0 && (
          <div className="p-8 text-center">
            <p className="text-slate-400">No transactions found matching your criteria.</p>
          </div>
        )}
      </div>

      <div className="text-center text-slate-400 text-sm">
        Showing {filteredTransactions.length} of {transactions.length} transactions
      </div>
    </div>
  );
};