import React, { useState } from 'react';
import AppShell from './components/AppShell';
import SwapInterface from './components/SwapInterface';
import TransactionHistory from './components/TransactionHistory';
import Analytics from './components/Analytics';

function App() {
  const [activeTab, setActiveTab] = useState('swap');
  const [transactions, setTransactions] = useState([
    {
      id: '1',
      fromToken: { symbol: 'SOL', name: 'Solana' },
      toToken: { symbol: 'USDC', name: 'USD Coin' },
      fromAmount: '2.5',
      toAmountExecuted: '543.21',
      timestamp: new Date('2024-01-15T10:30:00'),
      status: 'success',
      transactionHash: '5J7x8K9M2N3P4Q5R6S7T8U9V0W1X2Y3Z4A5B6C7D8E9F0G1H2I3J4K5L6M7N8O9P',
      slippageTolerance: 0.5,
      routeDetails: 'Jupiter → Raydium'
    },
    {
      id: '2',
      fromToken: { symbol: 'USDC', name: 'USD Coin' },
      toToken: { symbol: 'RAY', name: 'Raydium' },
      fromAmount: '100',
      toAmountExecuted: '45.67',
      timestamp: new Date('2024-01-14T15:45:00'),
      status: 'success',
      transactionHash: '2A3B4C5D6E7F8G9H0I1J2K3L4M5N6O7P8Q9R0S1T2U3V4W5X6Y7Z8A9B0C1D2E3F',
      slippageTolerance: 1.0,
      routeDetails: 'Orca → Jupiter'
    }
  ]);

  const addTransaction = (transaction) => {
    setTransactions(prev => [transaction, ...prev]);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'swap':
        return <SwapInterface onTransactionComplete={addTransaction} />;
      case 'history':
        return <TransactionHistory transactions={transactions} />;
      case 'analytics':
        return <Analytics transactions={transactions} />;
      default:
        return <SwapInterface onTransactionComplete={addTransaction} />;
    }
  };

  return (
    <AppShell activeTab={activeTab} onTabChange={setActiveTab}>
      {renderContent()}
    </AppShell>
  );
}

export default App;