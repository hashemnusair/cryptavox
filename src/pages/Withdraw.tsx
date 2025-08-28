import React, { useState } from 'react';
import { AlertTriangle, Clock, CheckCircle, DollarSign } from 'lucide-react';
import { usePortfolio } from '../contexts/PortfolioContext';
import { format } from 'date-fns';

export const Withdraw: React.FC = () => {
  const { pendingTransaction } = usePortfolio();
  const [amount, setAmount] = useState('');
  const [selectedMethod, setSelectedMethod] = useState('bank');

  const withdrawalMethods = [
    {
      id: 'bank',
      name: 'Bank Transfer',
      description: 'USD withdrawal to your linked bank account',
      processingTime: '5-7 business days',
      fee: '$25',
      minAmount: 100,
      maxAmount: 50000,
      available: 45730.50
    },
    {
      id: 'crypto',
      name: 'Cryptocurrency',
      description: 'Withdraw as cryptocurrency to external wallet',
      processingTime: '10-30 minutes',
      fee: 'Network fees apply',
      minAmount: 50,
      maxAmount: 100000,
      available: 81247.89
    }
  ];

  const selectedWithdrawal = withdrawalMethods.find(method => method.id === selectedMethod)!;

  const handleWithdrawal = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle withdrawal logic here
    alert('Withdrawal request submitted successfully!');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white mb-2">Withdraw Funds</h1>
        <p className="text-slate-400">Transfer your funds to external accounts or wallets</p>
      </div>

      {/* Pending Withdrawal Alert */}
      <div className="bg-amber-900/20 border border-amber-500/30 rounded-xl p-3 sm:p-4">
        <div className="flex items-start gap-3">
          <Clock className="w-5 h-5 text-amber-400 mt-0.5" />
          <div className="flex-1">
            <h4 className="text-amber-400 font-medium mb-1">Pending Withdrawal</h4>
            <p className="text-slate-300 text-sm mb-2">{pendingTransaction.description}</p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
              <span className="text-slate-400">
                Initiated: {format(pendingTransaction.initiated, 'MMM dd, yyyy')}
              </span>
              <span className="text-amber-400 font-medium">
                ${pendingTransaction.amount.toLocaleString()}
              </span>
              <span className="px-2 py-1 bg-amber-900/30 text-amber-300 rounded-full text-xs">
                {pendingTransaction.status.replace('_', ' ').toUpperCase()}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        <div className="space-y-6">
          <div className="bg-slate-800 rounded-xl p-4 sm:p-6 border border-slate-700">
            <h3 className="text-lg font-semibold text-white mb-4">Withdrawal Method</h3>
            
            <div className="space-y-3">
              {withdrawalMethods.map((method) => (
                <label
                  key={method.id}
                  className={`flex items-start space-x-3 p-4 rounded-lg border cursor-pointer transition-colors ${
                    selectedMethod === method.id
                      ? 'border-blue-500 bg-blue-500/10'
                      : 'border-slate-700 bg-slate-700/20 hover:bg-slate-700/40'
                  }`}
                >
                  <input
                    type="radio"
                    name="method"
                    value={method.id}
                    checked={selectedMethod === method.id}
                    onChange={(e) => setSelectedMethod(e.target.value)}
                    className="mt-1"
                  />
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      {method.id === 'bank' ? (
                        <DollarSign className="w-5 h-5 text-green-400" />
                      ) : (
                        <div className="w-5 h-5 bg-blue-500 rounded-full"></div>
                      )}
                      <h4 className="text-white font-medium">{method.name}</h4>
                    </div>
                    <p className="text-slate-400 text-sm mb-2">{method.description}</p>
                    <div className="grid grid-cols-2 gap-3 sm:gap-4 text-xs">
                      <div>
                        <span className="text-slate-500">Available:</span>
                        <span className="text-green-400 ml-1">${method.available.toLocaleString()}</span>
                      </div>
                      <div>
                        <span className="text-slate-500">Fee:</span>
                        <span className="text-white ml-1">{method.fee}</span>
                      </div>
                      <div>
                        <span className="text-slate-500">Min:</span>
                        <span className="text-white ml-1">${method.minAmount}</span>
                      </div>
                      <div>
                        <span className="text-slate-500">Processing:</span>
                        <span className="text-white ml-1">{method.processingTime}</span>
                      </div>
                    </div>
                  </div>
                </label>
              ))}
            </div>
          </div>

          <div className="bg-slate-800 rounded-xl p-4 sm:p-6 border border-slate-700">
            <h3 className="text-lg font-semibold text-white mb-4">Withdrawal Amount</h3>
            
            <form onSubmit={handleWithdrawal} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Amount (USD)
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400">$</span>
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full bg-slate-700 border border-slate-600 rounded-lg pl-8 pr-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="0.00"
                    min={selectedWithdrawal.minAmount}
                    max={selectedWithdrawal.maxAmount}
                  />
                </div>
                <p className="text-slate-400 text-sm mt-1">
                  Available: ${selectedWithdrawal.available.toLocaleString()}
                </p>
              </div>

              {selectedMethod === 'bank' && (
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Bank Account
                  </label>
                  <div className="bg-slate-700 border border-slate-600 rounded-lg p-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-white font-medium">Capital Bank</p>
                        <p className="text-slate-400 text-sm">****4578 (Checking)</p>
                      </div>
                      <CheckCircle className="w-5 h-5 text-green-400" />
                    </div>
                  </div>
                </div>
              )}

              <div className="bg-slate-700/50 rounded-lg p-4">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-slate-400">Withdrawal Amount:</span>
                  <span className="text-white">${amount || '0.00'}</span>
                </div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-slate-400">Fee:</span>
                  <span className="text-red-400">-{selectedWithdrawal.fee}</span>
                </div>
                <div className="border-t border-slate-600 pt-2">
                  <div className="flex justify-between font-medium">
                    <span className="text-white">You will receive:</span>
                    <span className="text-green-400">
                      ${amount ? (parseFloat(amount) - (selectedMethod === 'bank' ? 25 : 0)).toFixed(2) : '0.00'}
                    </span>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={!amount || parseFloat(amount) < selectedWithdrawal.minAmount}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-medium py-3 rounded-lg transition-colors"
              >
                Submit Withdrawal Request
              </button>
            </form>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-800 rounded-xl p-4 sm:p-6 border border-slate-700">
            <h3 className="text-lg font-semibold text-white mb-4">Security & Verification</h3>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <div>
                  <p className="text-white font-medium">Identity Verified</p>
                  <p className="text-slate-400 text-sm">KYC verification complete</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <div>
                  <p className="text-white font-medium">2FA Enabled</p>
                  <p className="text-slate-400 text-sm">Email verification active</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <div>
                  <p className="text-white font-medium">Bank Account Linked</p>
                  <p className="text-slate-400 text-sm">Capital Bank ****4578</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-red-900/20 border border-red-500/30 rounded-xl p-3 sm:p-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-red-400 mt-0.5" />
              <div>
                <h4 className="text-red-400 font-medium mb-2">Important Notice</h4>
                <ul className="text-slate-300 text-sm space-y-1">
                  <li>• Withdrawals are processed within 1-3 business days</li>
                  <li>• Large withdrawals may require additional verification</li>
                  <li>• Withdrawal limits apply based on your verification level</li>
                  <li>• All withdrawals are subject to security review</li>
                  <li>• Contact support if you have any questions</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-slate-800 rounded-xl p-4 sm:p-6 border border-slate-700">
            <h4 className="text-white font-medium mb-3">Daily Limits</h4>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-slate-400">Bank Withdrawals</span>
                  <span className="text-white">$35,000 / $50,000</span>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-2">
                  <div className="bg-blue-500 h-2 rounded-full" style={{ width: '70%' }}></div>
                </div>
              </div>
              
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-slate-400">Crypto Withdrawals</span>
                  <span className="text-white">$0 / $100,000</span>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{ width: '0%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};