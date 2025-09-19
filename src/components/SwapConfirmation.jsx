import React from 'react';
import { X, ArrowRight, AlertTriangle } from 'lucide-react';

const SwapConfirmation = ({ 
  fromToken, 
  toToken, 
  fromAmount, 
  toAmount, 
  routeInfo, 
  slippageTolerance, 
  onConfirm, 
  onCancel 
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-dark-surface rounded-xl border border-gray-600 shadow-modal-dark max-w-md w-full">
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-dark-text-primary">Confirm Swap</h3>
            <button 
              onClick={onCancel}
              className="p-2 text-dark-text-secondary hover:text-dark-text-primary transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Swap Details */}
          <div className="space-y-6">
            {/* Token Swap Visual */}
            <div className="bg-dark-surface-elevated rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div className="text-center">
                  <div className="w-12 h-12 mx-auto mb-2 bg-gradient-primary rounded-full flex items-center justify-center">
                    <span className="text-sm font-bold text-white">{fromToken.symbol.slice(0, 2)}</span>
                  </div>
                  <div className="font-semibold text-dark-text-primary">{fromAmount} {fromToken.symbol}</div>
                  <div className="text-sm text-dark-text-secondary">{fromToken.name}</div>
                </div>
                
                <ArrowRight className="w-6 h-6 text-accent" />
                
                <div className="text-center">
                  <div className="w-12 h-12 mx-auto mb-2 bg-gradient-purple rounded-full flex items-center justify-center">
                    <span className="text-sm font-bold text-white">{toToken.symbol.slice(0, 2)}</span>
                  </div>
                  <div className="font-semibold text-dark-text-primary">{toAmount} {toToken.symbol}</div>
                  <div className="text-sm text-dark-text-secondary">{toToken.name}</div>
                </div>
              </div>
            </div>

            {/* Transaction Details */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-dark-text-secondary">Route</span>
                <span className="text-dark-text-primary font-medium">{routeInfo?.route}</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-dark-text-secondary">Price Impact</span>
                <span className={`font-medium ${routeInfo?.priceImpact > 1 ? 'text-danger' : 'text-success'}`}>
                  {routeInfo?.priceImpact}%
                </span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-dark-text-secondary">Minimum Received</span>
                <span className="text-dark-text-primary font-medium">
                  {routeInfo?.minimumReceived} {toToken.symbol}
                </span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-dark-text-secondary">Slippage Tolerance</span>
                <span className="text-dark-text-primary font-medium">{slippageTolerance}%</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-dark-text-secondary">Network Fee</span>
                <span className="text-dark-text-primary font-medium">{routeInfo?.networkFee} SOL</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-dark-text-secondary">Platform Fee (0.1%)</span>
                <span className="text-dark-text-primary font-medium">
                  {routeInfo?.platformFee?.toFixed(6)} {fromToken.symbol}
                </span>
              </div>
            </div>

            {/* Warning */}
            {routeInfo?.priceImpact > 1 && (
              <div className="flex items-start space-x-3 p-4 bg-danger/10 border border-danger/20 rounded-lg">
                <AlertTriangle className="w-5 h-5 text-danger mt-0.5" />
                <div className="text-sm">
                  <div className="font-medium text-danger mb-1">High Price Impact</div>
                  <div className="text-dark-text-secondary">
                    This swap has a price impact of {routeInfo.priceImpact}%. You may want to reduce your swap amount.
                  </div>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex space-x-3">
              <button
                onClick={onCancel}
                className="flex-1 btn-secondary"
              >
                Cancel
              </button>
              <button
                onClick={onConfirm}
                className="flex-1 btn-primary"
              >
                Confirm Swap
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SwapConfirmation;