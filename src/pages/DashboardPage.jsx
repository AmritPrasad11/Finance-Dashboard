import React from 'react';
import {
  BalanceTrendChart,
  CategoryPieChart,
} from '../components/Charts';
import SummaryCard from '../components/SummaryCard';
import Insights from '../components/Insights';
import TransactionsTable from '../components/TransactionsTable';
import { useFinance } from '../hooks/useFinance';
import {
  getTransactionStats,
  getCategoryBreakdown,
  getMonthlyTrend,
} from '../utils/helpers';

const DashboardPage = () => {
  const { transactions } = useFinance();

  const { income, expenses, balance } = getTransactionStats(transactions);
  const categoryBreakdown = getCategoryBreakdown(transactions);
  const monthlyTrend = getMonthlyTrend(transactions);

  return (
    <div className="space-y-4 sm:space-y-6 md:space-y-8">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-6">
        <SummaryCard
          title="Total Balance"
          amount={balance}
          icon="💰"
          color="text-blue-500"
        />
        <SummaryCard
          title="Total Income"
          amount={income}
          icon="📈"
          color="text-green-500"
        />
        <SummaryCard
          title="Total Expenses"
          amount={expenses}
          icon="📉"
          color="text-red-500"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4 md:gap-6">
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-4 sm:p-6 shadow-sm">
          <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white mb-4">
            Balance Trend
          </h2>
          <BalanceTrendChart data={monthlyTrend} />
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-2xl p-4 sm:p-6 shadow-sm">
          <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white mb-4">
            Expense Breakdown
          </h2>
          <CategoryPieChart data={categoryBreakdown} />
        </div>
      </div>

      {/* Insights */}
      <div>
        <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white mb-4">
          Insights
        </h2>
        <Insights transactions={transactions} />
      </div>

      {/* Recent Transactions */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-4 sm:p-6 shadow-sm">
        <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white mb-4">
          Recent Transactions
        </h2>
        <TransactionsTable transactions={transactions} maxRows={5} />
      </div>
    </div>
  );
};

export default DashboardPage;
