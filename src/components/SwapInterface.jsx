import React, { useState, useEffect } from 'react';
import { ArrowUpDown, Settings, Info, Zap } from 'lucide-react';
import TokenInput from './TokenInput';
import SwapConfirmation from './SwapConfirmation';
import { useWallet } from '@solana/wallet-adapter-react';

const SwapInterface = ({ onTransactionComplete }) => {
  const { connected, publicKey } = useWallet();
  const [fromToken, setFromToken] = useState({ symbol: 'SOL', name: 'Solana', balance: '12.5432' });
  const [toToken, setToToken] = useState({ symbol: 'USDC', name: 'USD Coin', balance: '0' });
  const [fromAmount, setFromAmount] = useState('');
  const [toAmount, setToAmount] = useState('');
  const [slippageTolerance, setSlippageTolerance] = useState(0.5);
  const [isLoading, setIsLoading] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [routeInfo, setRouteInfo] = useState(null);

  // Mock price calculation
  useEffect(() => {
    if (fromAmount && fromToken && toToken) {
      setIsLoading(true);
      
      // Simulate API call delay
      const timer = setTimeout(() => {
        const mockRate = fromToken.symbol === 'SOL' ? 218.5 : 0.00457;
        const calculatedAmount = (parseFloat(fromAmount) * mockRate).toFixed(6);
        setToAmount(calculatedAmount);
        
        setRouteInfo({
          route: 'Jupiter → Raydium → Orca',
          priceImpact: 0.12,
          minimumReceived: (calculatedAmount * (1 - slippageTolerance / 100)).toFixed(6),
          networkFee: 0.00025,
          platformFee: parseFloat(fromAmount) * 0.001
        });
        
        setIsLoading(false);
      }, 1000);

      return () => clearTimeout(timer);
    } else {
      setToAmount('');
      setRouteInfo(null);
    }
  }, [fromAmount, fromToken, toToken, slippageTolerance]);

  const handleSwapTokens = () => {
    const temp = fromToken;
    setFromToken(toToken);
    setToToken(temp);
    setFromAmount('');
    setToAmount('');
  };

  const handleSwapConfirm = () => {
    if (!connected) {
      alert('Please connect your wallet first');
      return;
    }
    setShowConfirmation(true);
  };

  const executeSwap = () => {
    // Simulate transaction
    const transaction = {
      id: Date.now().toString(),
      fromToken,
      toToken,
      fromAmount,
      toAmountExecuted: toAmount,
      timestamp: new Date(),
      status: 'success',
      transactionHash: Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15),
      slippageTolerance,
      routeDetails: routeInfo?.route || 'Direct swap'
    };
    
    onTransactionComplete(transaction);
    setShowConfirmation(false);
    setFromAmount('');
    setToAmount('');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Main Swap Interface */}
      <div className="lg:col-span-2">
        <div className="card max-w-md mx-auto">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-dark-text-primary">Swap Tokens</h2>
            <button className="p-2 text-dark-text-secondary hover:text-dark-text-primary transition-colors">
              <Settings className="w-5 h-5" />
            </button>
          </div>

          <div className="space-y-4">
            {/* From Token */}
            <TokenInput
              label="From"
              token={fromToken}
              amount={fromAmount}
              onAmountChange={setFromAmount}
              onTokenChange={setFromToken}
              showBalance={connected}
            />

            {/* Swap Button */}
            <div className="flex justify-center">
              <button
                onClick={handleSwapTokens}
                className="p-2 bg-dark-surface-elevated rounded-lg border border-gray-600 hover:bg-dark-surface transition-colors"
              >
                <ArrowUpDown className="w-5 h-5 text-dark-text-secondary" />
              </button>
            </div>

            {/* To Token */}
            <TokenInput
              label="To"
              token={toToken}
              amount={toAmount}
              onTokenChange={setToToken}
              readOnly
              loading={isLoading}
            />

            {/* Route Info */}
            {routeInfo && (
              <div className="bg-dark-surface-elevated rounded-lg p-4 space-y-3">
                <div className="flex items-center space-x-2 text-sm">
                  <Zap className="w-4 h-4 text-accent" />
                  <span className="text-dark-text-secondary">Best Route:</span>
                  <span className="text-dark-text-primary font-medium">{routeInfo.route}</span>
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex justify-between">
                    <span className="text-dark-text-secondary">Price Impact:</span>
                    <span className={`font-medium ${routeInfo.priceImpact > 1 ? 'text-danger' : 'text-success'}`}>
                      {routeInfo.priceImpact}%
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-dark-text-secondary">Min. Received:</span>
                    <span className="text-dark-text-primary font-medium">{routeInfo.minimumReceived}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-dark-text-secondary">Network Fee:</span>
                    <span className="text-dark-text-primary font-medium">{routeInfo.networkFee} SOL</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-dark-text-secondary">Platform Fee:</span>
                    <span className="text-dark-text-primary font-medium">{routeInfo.platformFee.toFixed(6)} {fromToken.symbol}</span>
                  </div>
                </div>
              </div>
            )}

            {/* Slippage Settings */}
            <div className="bg-dark-surface-elevated rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-dark-text-primary">Slippage Tolerance</span>
                <Info className="w-4 h-4 text-dark-text-secondary" />
              </div>
              <div className="flex space-x-2">
                {[0.1, 0.5, 1.0].map((value) => (
                  <button
                    key={value}
                    onClick={() => setSlippageTolerance(value)}
                    className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-colors ${
                      slippageTolerance === value
                        ? 'bg-accent text-white'
                        : 'bg-dark-surface border border-gray-600 text-dark-text-secondary hover:text-dark-text-primary'
                    }`}
                  >
                    {value}%
                  </button>
                ))}
                <input
                  type="number"
                  value={slippageTolerance}
                  onChange={(e) => setSlippageTolerance(parseFloat(e.target.value) || 0)}
                  className="w-20 py-2 px-3 rounded-md text-sm bg-dark-surface border border-gray-600 text-dark-text-primary"
                  step="0.1"
                  min="0"
                  max="50"
                />
              </div>
            </div>

            {/* Swap Button */}
            <button
              onClick={handleSwapConfirm}
              disabled={!fromAmount || !toAmount || isLoading || !connected}
              className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {!connected ? 'Connect Wallet' : isLoading ? 'Finding Best Route...' : 'Swap Tokens'}
            </button>
          </div>
        </div>
      </div>

      {/* Side Panel - Market Info */}
      <div className="space-y-6">
        <div className="card">
          <h3 className="text-lg font-semibold text-dark-text-primary mb-4">Market Overview</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-dark-text-secondary">SOL Price</span>
              <div className="text-right">
                <div className="text-dark-text-primary font-semibold">$218.42</div>
                <div className="text-success text-sm">+2.4%</div>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-dark-text-secondary">24h Volume</span>
              <div className="text-right">
                <div className="text-dark-text-primary font-semibold">$2.1B</div>
                <div className="text-success text-sm">+12.8%</div>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-dark-text-secondary">Total Swaps</span>
              <div className="text-right">
                <div className="text-dark-text-primary font-semibold">1,234</div>
                <div className="text-dark-text-secondary text-sm">Today</div>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold text-dark-text-primary mb-4">Popular Pairs</h3>
          <div className="space-y-3">
            {[
              { from: 'SOL', to: 'USDC', volume: '$45.2M' },
              { from: 'RAY', to: 'SOL', volume: '$12.8M' },
              { from: 'USDC', to: 'mSOL', volume: '$8.9M' },
            ].map((pair, index) => (
              <div key={index} className="flex justify-between items-center py-2">
                <div className="flex items-center space-x-2">
                  <span className="text-dark-text-primary font-medium">{pair.from}</span>
                  <ArrowUpDown className="w-3 h-3 text-dark-text-secondary" />
                  <span className="text-dark-text-primary font-medium">{pair.to}</span>
                </div>
                <span className="text-dark-text-secondary text-sm">{pair.volume}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Swap Confirmation Modal */}
      {showConfirmation && (
        <SwapConfirmation
          fromToken={fromToken}
          toToken={toToken}
          fromAmount={fromAmount}
          toAmount={toAmount}
          routeInfo={routeInfo}
          slippageTolerance={slippageTolerance}
          onConfirm={executeSwap}
          onCancel={() => setShowConfirmation(false)}
        />
      )}
    </div>
  );
};

export default SwapInterface;