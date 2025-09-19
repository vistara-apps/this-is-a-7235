import React, { useState } from 'react';
import { ExternalLink, Search, Filter, TrendingUp, TrendingDown } from 'lucide-react';
import { formatDistanceToNow } from '../utils/dateUtils';

const TransactionHistory = ({ transactions }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const filteredTransactions = transactions.filter(tx => {
    const matchesSearch = tx.fromToken.symbol.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tx.toToken.symbol.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || tx.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'success': return 'text-success';
      case 'failed': return 'text-danger';
      case 'pending': return 'text-accent';
      default: return 'text-dark-text-secondary';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'success': return <TrendingUp className="w-4 h-4" />;
      case 'failed': return <TrendingDown className="w-4 h-4" />;
      default: return null;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h2 className="text-2xl font-bold text-dark-text-primary">Transaction History</h2>
        
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-dark-text-secondary" />
            <input
              type="text"
              placeholder="Search tokens..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 bg-dark-surface-elevated border border-gray-600 rounded-lg text-dark-text-primary placeholder-dark-text-secondary focus:border-accent focus:outline-none"
            />
          </div>

          {/* Filter */}
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-dark-text-secondary" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="pl-10 pr-8 py-2 bg-dark-surface-elevated border border-gray-600 rounded-lg text-dark-text-primary focus:border-accent focus:outline-none appearance-none"
            >
              <option value="all">All Status</option>
              <option value="success">Success</option>
              <option value="pending">Pending</option>
              <option value="failed">Failed</option>
            </select>
          </div>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="card overflow-hidden">
        {filteredTransactions.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-dark-surface-elevated rounded-full flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="w-8 h-8 text-dark-text-secondary" />
            </div>
            <h3 className="text-lg font-semibold text-dark-text-primary mb-2">No transactions found</h3>
            <p className="text-dark-text-secondary">
              {searchTerm || filterStatus !== 'all' ? 'Try adjusting your search or filter criteria.' : 'Start trading to see your transaction history here.'}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b border-gray-700">
                <tr className="text-left">
                  <th className="py-4 px-6 text-sm font-medium text-dark-text-secondary">Pair</th>
                  <th className="py-4 px-6 text-sm font-medium text-dark-text-secondary">Amount</th>
                  <th className="py-4 px-6 text-sm font-medium text-dark-text-secondary">Received</th>
                  <th className="py-4 px-6 text-sm font-medium text-dark-text-secondary">Route</th>
                  <th className="py-4 px-6 text-sm font-medium text-dark-text-secondary">Status</th>
                  <th className="py-4 px-6 text-sm font-medium text-dark-text-secondary">Time</th>
                  <th className="py-4 px-6 text-sm font-medium text-dark-text-secondary">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-700">
                {filteredTransactions.map((tx) => (
                  <tr key={tx.id} className="hover:bg-dark-surface-elevated transition-colors">
                    <td className="py-4 px-6">
                      <div className="flex items-center space-x-3">
                        <div className="flex items-center space-x-2">
                          <div className="w-8 h-8 bg-gradient-primary rounded-full flex items-center justify-center">
                            <span className="text-xs font-bold text-white">{tx.fromToken.symbol.slice(0, 2)}</span>
                          </div>
                          <span className="text-dark-text-primary font-medium">{tx.fromToken.symbol}</span>
                        </div>
                        <span className="text-dark-text-secondary">→</span>
                        <div className="flex items-center space-x-2">
                          <div className="w-8 h-8 bg-gradient-purple rounded-full flex items-center justify-center">
                            <span className="text-xs font-bold text-white">{tx.toToken.symbol.slice(0, 2)}</span>
                          </div>
                          <span className="text-dark-text-primary font-medium">{tx.toToken.symbol}</span>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="text-dark-text-primary font-medium">{tx.fromAmount}</div>
                      <div className="text-dark-text-secondary text-sm">{tx.fromToken.symbol}</div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="text-dark-text-primary font-medium">{tx.toAmountExecuted}</div>
                      <div className="text-dark-text-secondary text-sm">{tx.toToken.symbol}</div>
                    </td>
                    <td className="py-4 px-6">
                      <span className="text-dark-text-secondary text-sm">{tx.routeDetails}</span>
                    </td>
                    <td className="py-4 px-6">
                      <div className={`flex items-center space-x-2 ${getStatusColor(tx.status)}`}>
                        {getStatusIcon(tx.status)}
                        <span className="capitalize font-medium">{tx.status}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <span className="text-dark-text-secondary text-sm">
                        {formatDistanceToNow(tx.timestamp)}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <button
                        onClick={() => window.open(`https://solscan.io/tx/${tx.transactionHash}`, '_blank')}
                        className="flex items-center space-x-1 text-accent hover:text-accent/80 transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span className="text-sm font-medium">View</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default TransactionHistory;