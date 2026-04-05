import React, { useState, useMemo } from 'react';
import TransactionsTable from '../components/TransactionsTable';
import Modal from '../components/Modal';
import TransactionForm from '../components/TransactionForm';
import Button from '../components/Button';
import { useFinance } from '../hooks/useFinance';

const TransactionsPage = () => {
  const { transactions, addTransaction, deleteTransaction, role } = useFinance();
  const [showModal, setShowModal] = useState(false);
  const [filter, setFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('date-desc');

  // Filter and sort transactions
  const filtered = useMemo(() => {
    let result = [...transactions];

    // Filter by type
    if (filter !== 'All') {
      result = result.filter(t => t.type === filter);
    }

    // Search filter
    if (searchTerm) {
      result = result.filter(
        t =>
          t.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
          t.category.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Sort
    if (sortBy === 'date-desc') {
      result.sort((a, b) => new Date(b.date) - new Date(a.date));
    } else if (sortBy === 'date-asc') {
      result.sort((a, b) => new Date(a.date) - new Date(b.date));
    } else if (sortBy === 'amount-desc') {
      result.sort((a, b) => b.amount - a.amount);
    } else if (sortBy === 'amount-asc') {
      result.sort((a, b) => a.amount - b.amount);
    }

    return result;
  }, [transactions, filter, searchTerm, sortBy]);

  const handleAddTransaction = (formData) => {
    addTransaction(formData);
    setShowModal(false);
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Header with Add Button */}
      <div className="flex flex-col gap-3 sm:gap-4">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
          Transactions
        </h1>
        {role === 'Admin' && (
          <Button
            variant="primary"
            onClick={() => setShowModal(true)}
          >
            + Add Transaction
          </Button>
        )}
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-4 sm:p-6 shadow-sm space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {/* Search */}
          <div>
            <label className="block text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Search
            </label>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search..."
              className="w-full px-3 sm:px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            />
          </div>

          {/* Type Filter */}
          <div>
            <label className="block text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Filter by Type
            </label>
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="w-full px-3 sm:px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            >
              <option value="All">All</option>
              <option value="Income">Income</option>
              <option value="Expense">Expense</option>
            </select>
          </div>

          {/* Sort By */}
          <div>
            <label className="block text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Sort By
            </label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full px-3 sm:px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            >
              <option value="date-desc">Newest First</option>
              <option value="date-asc">Oldest First</option>
              <option value="amount-desc">Highest Amount</option>
              <option value="amount-asc">Lowest Amount</option>
            </select>
          </div>
        </div>

        {/* Results Count */}
        <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          Showing {filtered.length} of {transactions.length} transactions
        </div>
      </div>

      {/* Transactions Table */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-4 sm:p-6 shadow-sm\">
        <TransactionsTable
          transactions={filtered}
          onDelete={deleteTransaction}
          canDelete={role === 'Admin'}
        />
      </div>

      {/* Add Transaction Modal */}
      <Modal
        isOpen={showModal}
        title="Add New Transaction"
        onClose={() => setShowModal(false)}
      >
        <TransactionForm
          onSubmit={handleAddTransaction}
          onCancel={() => setShowModal(false)}
        />
      </Modal>
    </div>
  );
};

export default TransactionsPage;
