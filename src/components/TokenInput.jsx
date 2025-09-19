import React, { useState } from 'react';
import { ChevronDown, Loader2 } from 'lucide-react';

const TokenInput = ({ 
  label, 
  token, 
  amount, 
  onAmountChange, 
  onTokenChange, 
  showBalance = false, 
  readOnly = false,
  loading = false 
}) => {
  const [showTokenSelector, setShowTokenSelector] = useState(false);

  const availableTokens = [
    { symbol: 'SOL', name: 'Solana', balance: '12.5432' },
    { symbol: 'USDC', name: 'USD Coin', balance: '1,234.56' },
    { symbol: 'RAY', name: 'Raydium', balance: '45.789' },
    { symbol: 'mSOL', name: 'Marinade SOL', balance: '8.9123' },
    { symbol: 'ORCA', name: 'Orca', balance: '156.78' },
  ];

  const handleMaxClick = () => {
    if (onAmountChange && token.balance) {
      onAmountChange(token.balance);
    }
  };

  return (
    <div className="bg-dark-surface-elevated rounded-lg p-4 border border-gray-600">
      <div className="flex justify-between items-center mb-3">
        <span className="text-sm font-medium text-dark-text-secondary">{label}</span>
        {showBalance && token.balance && (
          <span className="text-sm text-dark-text-secondary">
            Balance: {token.balance} {token.symbol}
          </span>
        )}
      </div>

      <div className="flex items-center space-x-3">
        {/* Token Selector */}
        <div className="relative">
          <button
            onClick={() => setShowTokenSelector(true)}
            className="flex items-center space-x-2 bg-dark-surface px-3 py-2 rounded-lg border border-gray-600 hover:bg-dark-surface-elevated transition-colors"
          >
            <div className="w-6 h-6 rounded-full bg-gradient-primary flex items-center justify-center">
              <span className="text-xs font-bold text-white">{token.symbol.slice(0, 2)}</span>
            </div>
            <span className="font-medium text-dark-text-primary">{token.symbol}</span>
            <ChevronDown className="w-4 h-4 text-dark-text-secondary" />
          </button>

          {/* Token Selector Modal */}
          {showTokenSelector && (
            <div className="absolute top-full left-0 z-50 mt-2 w-64 bg-dark-surface rounded-lg border border-gray-600 shadow-modal-dark">
              <div className="p-4">
                <h3 className="font-semibold text-dark-text-primary mb-3">Select Token</h3>
                <div className="space-y-2">
                  {availableTokens.map((t) => (
                    <button
                      key={t.symbol}
                      onClick={() => {
                        onTokenChange && onTokenChange(t);
                        setShowTokenSelector(false);
                      }}
                      className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-dark-surface-elevated transition-colors"
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-primary flex items-center justify-center">
                          <span className="text-sm font-bold text-white">{t.symbol.slice(0, 2)}</span>
                        </div>
                        <div className="text-left">
                          <div className="font-medium text-dark-text-primary">{t.symbol}</div>
                          <div className="text-sm text-dark-text-secondary">{t.name}</div>
                        </div>
                      </div>
                      {showBalance && (
                        <div className="text-right">
                          <div className="text-sm text-dark-text-primary">{t.balance}</div>
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Amount Input */}
        <div className="flex-1 relative">
          <input
            type="number"
            value={amount}
            onChange={(e) => onAmountChange && onAmountChange(e.target.value)}
            placeholder="0.00"
            readOnly={readOnly}
            className="w-full bg-transparent text-right text-xl font-semibold text-dark-text-primary placeholder-dark-text-secondary focus:outline-none"
          />
          {loading && (
            <div className="absolute right-0 top-1/2 transform -translate-y-1/2">
              <Loader2 className="w-5 h-5 text-accent animate-spin" />
            </div>
          )}
        </div>

        {/* Max Button */}
        {showBalance && !readOnly && (
          <button
            onClick={handleMaxClick}
            className="px-3 py-1 text-sm font-medium text-accent hover:text-accent/80 transition-colors"
          >
            MAX
          </button>
        )}
      </div>

      {/* Close modal on outside click */}
      {showTokenSelector && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => setShowTokenSelector(false)}
        />
      )}
    </div>
  );
};

export default TokenInput;