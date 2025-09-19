import React from 'react';
import { TrendingUp, DollarSign, Activity, Award } from 'lucide-react';

const Analytics = ({ transactions }) => {
  // Calculate analytics
  const totalTransactions = transactions.length;
  const successfulTransactions = transactions.filter(tx => tx.status === 'success').length;
  const totalVolume = transactions
    .filter(tx => tx.status === 'success')
    .reduce((sum, tx) => sum + parseFloat(tx.fromAmount || 0), 0);
  
  const averageSavings = transactions.length > 0 ? 
    (totalVolume * 0.002) / transactions.length : 0; // Mock savings calculation

  const successRate = totalTransactions > 0 ? 
    (successfulTransactions / totalTransactions * 100).toFixed(1) : 0;

  const stats = [
    {
      title: 'Total Volume',
      value: `$${(totalVolume * 218.5).toLocaleString(undefined, { maximumFractionDigits: 0 })}`,
      change: '+12.4%',
      icon: DollarSign,
      color: 'text-success'
    },
    {
      title: 'Total Swaps',
      value: totalTransactions.toString(),
      change: '+5.2%',
      icon: Activity,
      color: 'text-accent'
    },
    {
      title: 'Success Rate',
      value: `${successRate}%`,
      change: '+0.8%',
      icon: Award,
      color: 'text-success'
    },
    {
      title: 'Avg. Savings',
      value: `$${averageSavings.toFixed(2)}`,
      change: '+3.1%',
      icon: TrendingUp,
      color: 'text-accent'
    }
  ];

  const topTokens = [
    { symbol: 'SOL', volume: '$1,245', trades: 15, change: '+8.2%' },
    { symbol: 'USDC', volume: '$892', trades: 12, change: '+5.7%' },
    { symbol: 'RAY', volume: '$456', trades: 8, change: '+12.1%' },
    { symbol: 'mSOL', volume: '$234', trades: 5, change: '+3.4%' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-dark-text-primary">Trading Analytics</h2>
        <div className="flex items-center space-x-2 text-sm text-dark-text-secondary">
          <span>Last 30 days</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="card">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-2 rounded-lg bg-dark-surface-elevated ${stat.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className={`text-sm font-medium ${stat.color}`}>{stat.change}</span>
              </div>
              <div className="space-y-1">
                <div className="text-2xl font-bold text-dark-text-primary">{stat.value}</div>
                <div className="text-sm text-dark-text-secondary">{stat.title}</div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Trading Performance Chart Placeholder */}
        <div className="card">
          <h3 className="text-lg font-semibold text-dark-text-primary mb-6">Trading Performance</h3>
          <div className="h-64 bg-dark-surface-elevated rounded-lg flex items-center justify-center">
            <div className="text-center">
              <TrendingUp className="w-12 h-12 text-accent mx-auto mb-3" />
              <div className="text-dark-text-primary font-medium mb-1">Performance Chart</div>
              <div className="text-dark-text-secondary text-sm">
                Interactive chart showing your trading performance over time
              </div>
            </div>
          </div>
        </div>

        {/* Top Trading Pairs */}
        <div className="card">
          <h3 className="text-lg font-semibold text-dark-text-primary mb-6">Top Trading Tokens</h3>
          <div className="space-y-4">
            {topTokens.map((token, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-dark-surface-elevated rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center">
                    <span className="text-sm font-bold text-white">{token.symbol.slice(0, 2)}</span>
                  </div>
                  <div>
                    <div className="font-medium text-dark-text-primary">{token.symbol}</div>
                    <div className="text-sm text-dark-text-secondary">{token.trades} trades</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-medium text-dark-text-primary">{token.volume}</div>
                  <div className="text-sm text-success">{token.change}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activity Summary */}
      <div className="card">
        <h3 className="text-lg font-semibold text-dark-text-primary mb-6">Activity Summary</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-4 bg-dark-surface-elevated rounded-lg">
            <div className="text-2xl font-bold text-accent mb-2">{totalTransactions}</div>
            <div className="text-dark-text-secondary">Total Transactions</div>
          </div>
          <div className="text-center p-4 bg-dark-surface-elevated rounded-lg">
            <div className="text-2xl font-bold text-success mb-2">{successfulTransactions}</div>
            <div className="text-dark-text-secondary">Successful Swaps</div>
          </div>
          <div className="text-center p-4 bg-dark-surface-elevated rounded-lg">
            <div className="text-2xl font-bold text-primary mb-2">
              {transactions.filter(tx => tx.status === 'pending').length}
            </div>
            <div className="text-dark-text-secondary">Pending</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;