import React from 'react';
import { formatCurrency, formatDate, getCategoryColor } from '../utils/helpers';
import Button from './Button';

const TransactionsTable = ({
  transactions,
  onDelete,
  canDelete = false,
  maxRows = null,
}) => {
  const displayTransactions = maxRows
    ? transactions.slice(0, maxRows)
    : transactions;

  if (displayTransactions.length === 0) {
    return (
      <div className="text-center py-8 text-slate-500 dark:text-slate-400">
        No transactions yet.
      </div>
    );
  }

  return (
    <>
      {/* Mobile Card View */}
      <div className="md:hidden space-y-3">
        {displayTransactions.map(transaction => (
          <div
            key={transaction.id}
            className="bg-slate-50 dark:bg-slate-700 rounded-lg p-4 border border-slate-200 dark:border-slate-600"
          >
            <div className="flex items-start justify-between mb-2">
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">
                  {formatDate(transaction.date)}
                </p>
                <p className="text-sm font-medium text-slate-900 dark:text-white">
                  {transaction.description}
                </p>
              </div>
              <span
                className={`text-sm font-semibold ${
                  transaction.type === 'Income'
                    ? 'text-green-600 dark:text-green-400'
                    : 'text-red-600 dark:text-red-400'
                }`}
              >
                {transaction.type === 'Income' ? '+' : '-'}
                {formatCurrency(transaction.amount)}
              </span>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-slate-200 dark:border-slate-600">
              <span
                className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium"
                style={{
                  backgroundColor: getCategoryColor(transaction.category) + '20',
                  color: getCategoryColor(transaction.category),
                }}
              >
                {transaction.category}
              </span>
              {canDelete && (
                <button
                  onClick={() => onDelete(transaction.id)}
                  className="text-red-500 hover:text-red-700 dark:hover:text-red-300 text-xs font-medium transition-colors"
                >
                  Delete
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Desktop Table View */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-700">
              <th className="px-4 py-3 text-left text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                Date
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                Description
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                Category
              </th>
              <th className="px-4 py-3 text-right text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                Amount
              </th>
              {canDelete && (
                <th className="px-4 py-3 text-center text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                  Action
                </th>
              )}
            </tr>
          </thead>
          <tbody>
            {displayTransactions.map(transaction => (
              <tr
                key={transaction.id}
                className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-750 transition-colors"
              >
                <td className="px-4 py-3 text-sm text-slate-600 dark:text-slate-400">
                  {formatDate(transaction.date)}
                </td>
                <td className="px-4 py-3 text-sm text-slate-900 dark:text-white">
                  {transaction.description}
                </td>
                <td className="px-4 py-3">
                  <span
                    className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium"
                    style={{
                      backgroundColor: getCategoryColor(transaction.category) + '20',
                      color: getCategoryColor(transaction.category),
                    }}
                  >
                    {transaction.category}
                  </span>
                </td>
                <td
                  className={`px-4 py-3 text-sm font-semibold text-right ${
                    transaction.type === 'Income'
                      ? 'text-green-600 dark:text-green-400'
                      : 'text-red-600 dark:text-red-400'
                  }`}
                >
                  {transaction.type === 'Income' ? '+' : '-'}
                  {formatCurrency(transaction.amount)}
                </td>
                {canDelete && (
                  <td className="px-4 py-3 text-center">
                    <button
                      onClick={() => onDelete(transaction.id)}
                      className="text-red-500 hover:text-red-700 dark:hover:text-red-300 text-sm font-medium transition-colors"
                    >
                      Delete
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default TransactionsTable;
