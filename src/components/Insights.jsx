import React from 'react';
import { formatCurrency, getHighestSpendingCategory } from '../utils/helpers';

const Insights = ({ transactions }) => {
  const income = transactions
    .filter(t => t.type === 'Income')
    .reduce((sum, t) => sum + t.amount, 0);

  const expenses = transactions
    .filter(t => t.type === 'Expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const highestCategory = getHighestSpendingCategory(transactions);

  const avgTransaction =
    transactions.length > 0
      ? transactions.reduce((sum, t) => sum + t.amount, 0) / transactions.length
      : 0;

  const ratio = income > 0 ? ((expenses / income) * 100).toFixed(1) : '0';

  const insights = [
    {
      label: 'Highest Spending',
      value: highestCategory ? highestCategory.name : 'N/A',
      amount: highestCategory ? formatCurrency(highestCategory.value) : '-',
      icon: '📊',
    },
    {
      label: 'Income vs Expenses',
      value: `${ratio}%`,
      subtitle: `${formatCurrency(income)} income | ${formatCurrency(expenses)} expenses`,
      icon: '⚖️',
    },
    {
      label: 'Avg Transaction',
      value: formatCurrency(avgTransaction),
      subtitle: `${transactions.length} total transactions`,
      icon: '📈',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
      {insights.map((insight, idx) => (
        <div
          key={idx}
          className="bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-750 rounded-xl p-4 sm:p-5 border border-slate-200 dark:border-slate-700"
        >
          <div className="flex items-start justify-between mb-3">
            <span className="text-xl sm:text-2xl">{insight.icon}</span>
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase">
              {insight.label}
            </span>
          </div>
          <p className="text-base sm:text-lg font-bold text-slate-900 dark:text-white mb-1 break-words">
            {insight.value}
          </p>
          {insight.amount && (
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">{insight.amount}</p>
          )}
          {insight.subtitle && (
            <p className="text-xs text-slate-600 dark:text-slate-400">{insight.subtitle}</p>
          )}
        </div>
      ))}
    </div>
  );
};

export default Insights;
