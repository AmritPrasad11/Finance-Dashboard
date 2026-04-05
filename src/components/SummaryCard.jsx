import React from 'react';
import { formatCurrency } from '../utils/helpers';

const SummaryCard = ({ title, amount, icon, color, trend }) => {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl p-4 sm:p-6 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-3">
        <span className={`text-2xl sm:text-3xl ${color}`}>{icon}</span>
        {trend && (
          <span className={`text-xs sm:text-sm font-medium ${trend > 0 ? 'text-green-500' : 'text-red-500'}`}>
            {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}%
          </span>
        )}
      </div>
      <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm mb-2">{title}</p>
      <p className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white truncate">
        {formatCurrency(amount)}
      </p>
    </div>
  );
};

export default SummaryCard;
