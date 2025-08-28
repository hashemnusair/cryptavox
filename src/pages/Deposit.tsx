import React, { useState, useEffect } from 'react';
import { Copy, Check, QrCode, AlertTriangle } from 'lucide-react';
import { CoinGeckoService } from '../services/coingecko';

export const Deposit: React.FC = () => {
  const [selectedCrypto, setSelectedCrypto] = useState('bitcoin');
  const [copiedAddress, setCopiedAddress] = useState('');

  const cryptoOptions = [
    {
      id: 'bitcoin',
      symbol: 'BTC',
      name: 'Bitcoin',
      address: '1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa',
      network: 'Bitcoin Network',
      minDeposit: 0.0001,
      confirmations: 3,
      icon: 'https://cryptologos.cc/logos/bitcoin-btc-logo.png'
    },
    {
      id: 'ethereum',
      symbol: 'ETH',
      name: 'Ethereum',
      address: '0x742d35Cc6634C0532925a3b8D357376C80C006e5',
      network: 'Ethereum Network (ERC-20)',
      minDeposit: 0.01,
      confirmations: 12,
      icon: 'https://cryptologos.cc/logos/ethereum-eth-logo.png'
    },
    {
      id: 'solana',
      symbol: 'SOL',
      name: 'Solana',
      address: '7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU',
      network: 'Solana Network',
      minDeposit: 0.1,
      confirmations: 1,
      icon: 'https://cryptologos.cc/logos/solana-sol-logo.png'
    },
    {
      id: 'binancecoin',
      symbol: 'BNB',
      name: 'Binance Coin',
      address: 'bnb1grpf0955h0ykzq3ar5nmum7y6gdfl6lxfn46h2',
      network: 'BNB Chain',
      minDeposit: 0.01,
      confirmations: 1,
      icon: 'https://cryptologos.cc/logos/bnb-bnb-logo.png'
    },
    {
      id: 'sui',
      symbol: 'SUI',
      name: 'Sui',
      address: '0x1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b',
      network: 'Sui Network',
      minDeposit: 1,
      confirmations: 1,
      icon: 'https://cryptologos.cc/logos/sui-sui-logo.png'
    }
  ];

  const selectedOption = cryptoOptions.find(option => option.id === selectedCrypto)!;
  const [logos, setLogos] = useState<Record<string, string>>({});

  useEffect(() => {
    const loadLogos = async () => {
      try {
        const ids = cryptoOptions.map(o => o.id);
        const data = await CoinGeckoService.getInstance().getMarketsForIds(ids);
        if (Array.isArray(data) && data.length) {
          const map: Record<string, string> = {};
          for (const coin of data) {
            if (coin?.id && coin?.image) {
              map[coin.id] = coin.image;
            }
          }
          setLogos(map);
        }
      } catch (e) {
        console.error('Failed to load CoinGecko logos for deposit options:', e);
      }
    };
    loadLogos();
  }, []);

  const getFallbackIcon = (symbol: string) => {
    const s = (symbol || '?').charAt(0).toUpperCase();
    const svg = `<?xml version="1.0" encoding="UTF-8"?>\
<svg xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='0 0 32 32'>\
  <rect width='32' height='32' rx='16' fill='#475569'/>\
  <text x='50%' y='57%' text-anchor='middle' font-family='Inter, system-ui, sans-serif' font-size='14' fill='white' font-weight='700'>${s}</text>\
  Sorry, your browser does not support inline SVG.\
</svg>`;
    return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedAddress(text);
    setTimeout(() => setCopiedAddress(''), 2000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white mb-2">Deposit Cryptocurrency</h1>
        <p className="text-slate-400">Add funds to your portfolio by depositing supported cryptocurrencies</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        <div className="space-y-6">
          <div className="bg-slate-800 rounded-xl p-4 sm:p-6 border border-slate-700">
            <h3 className="text-lg font-semibold text-white mb-4">Select Cryptocurrency</h3>
            
            <div className="grid grid-cols-1 gap-3">
              {cryptoOptions.map((option) => (
                <label
                  key={option.id}
                  className={`flex items-center space-x-3 p-3 rounded-lg border cursor-pointer transition-colors ${
                    selectedCrypto === option.id
                      ? 'border-blue-500 bg-blue-500/10'
                      : 'border-slate-700 bg-slate-700/20 hover:bg-slate-700/40'
                  }`}
                >
                  <input
                    type="radio"
                    name="crypto"
                    value={option.id}
                    checked={selectedCrypto === option.id}
                    onChange={(e) => setSelectedCrypto(e.target.value)}
                    className="sr-only"
                  />
                  <img
                    src={logos[option.id] || option.icon}
                    alt={option.symbol}
                    className="w-8 h-8 rounded-full object-cover bg-slate-700 flex-shrink-0"
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    draggable={false}
                    onError={(e) => {
                      const img = e.target as HTMLImageElement;
                      if (img.dataset.fallback !== '1') {
                        img.dataset.fallback = '1';
                        img.src = getFallbackIcon(option.symbol);
                      }
                    }}
                  />
                  <div className="flex-1">
                    <p className="text-white font-medium">{option.name}</p>
                    <p className="text-slate-400 text-sm">{option.symbol} • {option.network}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-slate-300 text-sm">Min: {option.minDeposit} {option.symbol}</p>
                    <p className="text-slate-400 text-xs">{option.confirmations} confirmations</p>
                  </div>
                </label>
              ))}
            </div>
          </div>

          <div className="bg-amber-900/20 border border-amber-500/30 rounded-xl p-3 sm:p-4">
            <div className="flex items-start space-x-3">
              <AlertTriangle className="w-5 h-5 text-amber-400 mt-0.5 flex-shrink-0" />
              <div>
                <h4 className="text-amber-400 font-medium mb-2">Important Deposit Information</h4>
                <ul className="text-slate-300 text-sm space-y-1">
                  <li>• Only send {selectedOption.symbol} to this address</li>
                  <li>• Minimum deposit: {selectedOption.minDeposit} {selectedOption.symbol}</li>
                  <li>• Requires {selectedOption.confirmations} network confirmations</li>
                  <li>• Sending other cryptocurrencies may result in loss of funds</li>
                  <li>• Double-check the address before sending</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-800 rounded-xl p-4 sm:p-6 border border-slate-700">
            <h3 className="text-lg font-semibold text-white mb-4">Deposit Address</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  {selectedOption.name} ({selectedOption.symbol}) Address
                </label>
                <div className="flex items-center space-x-2">
                  <div className="flex-1 bg-slate-700 border border-slate-600 rounded-lg p-3">
                    <p className="text-white font-mono text-sm break-all">
                      {selectedOption.address}
                    </p>
                  </div>
                  <button
                    onClick={() => copyToClipboard(selectedOption.address)}
                    className="p-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
                  >
                    {copiedAddress === selectedOption.address ? (
                      <Check className="w-5 h-5" />
                    ) : (
                      <Copy className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Network</label>
                <p className="text-slate-400 text-sm">{selectedOption.network}</p>
              </div>
            </div>
          </div>

          <div className="bg-slate-800 rounded-xl p-4 sm:p-6 border border-slate-700 text-center">
            <div className="w-48 h-48 bg-white rounded-lg mx-auto mb-4 flex items-center justify-center">
              <QrCode className="w-24 h-24 text-slate-800" />
            </div>
            <p className="text-slate-400 text-sm">QR Code for {selectedOption.symbol} address</p>
          </div>

          <div className="bg-slate-800 rounded-xl p-4 sm:p-6 border border-slate-700">
            <h4 className="text-white font-medium mb-3">Deposit Information</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-400">Minimum Deposit:</span>
                <span className="text-white">{selectedOption.minDeposit} {selectedOption.symbol}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Confirmations Required:</span>
                <span className="text-white">{selectedOption.confirmations}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Expected Arrival:</span>
                <span className="text-white">
                  {selectedOption.confirmations === 1 ? '~1 minute' : `~${selectedOption.confirmations * 10} minutes`}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Network Fee:</span>
                <span className="text-white">Paid by sender</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};