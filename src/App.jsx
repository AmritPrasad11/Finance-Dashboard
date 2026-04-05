import { useState, useEffect } from 'react';
import Header from './components/Header';
import DashboardPage from './pages/DashboardPage';
import TransactionsPage from './pages/TransactionsPage';
import { useFinance } from './hooks/useFinance';

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const { theme, toggleTheme, toggleRole, role, resetData } = useFinance();

  // Apply dark class to html element
  useEffect(() => {
    const html = document.documentElement;
    if (theme === 'dark') {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
  }, [theme]);

  return (
    <div>
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors">
        <Header
          title="Finance Dashboard"
          onThemeToggle={toggleTheme}
          currentTheme={theme}
          onRoleChange={toggleRole}
          currentRole={role}
          onResetData={resetData}
        />

        <main className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-4 sm:py-6 md:py-8 pb-20 sm:pb-8">
          {currentPage === 'dashboard' && <DashboardPage />}
          {currentPage === 'transactions' && <TransactionsPage />}
        </main>

        {/* Navigation Tabs */}
        <div className="fixed bottom-0 left-0 right-0 bg-white dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700 sm:relative sm:border-t-0 sm:max-w-7xl sm:mx-auto sm:px-3 sm:pt-4">
          <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 sm:px-0">
            <div className="flex gap-4 sm:gap-8">
              <button
                onClick={() => setCurrentPage('dashboard')}
                className={`px-3 sm:px-4 py-3 sm:py-4 font-medium text-xs sm:text-sm transition-colors border-b-2 flex-1 sm:flex-initial ${
                  currentPage === 'dashboard'
                    ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                    : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-300'
                }`}
              >
                <span className="sm:hidden">📊</span>
                <span className="hidden sm:inline">📊 Dashboard</span>
              </button>
              <button
                onClick={() => setCurrentPage('transactions')}
                className={`px-3 sm:px-4 py-3 sm:py-4 font-medium text-xs sm:text-sm transition-colors border-b-2 flex-1 sm:flex-initial ${
                  currentPage === 'transactions'
                    ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                    : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-300'
                }`}
              >
                <span className="sm:hidden">📝</span>
                <span className="hidden sm:inline">📝 Transactions</span>
              </button>
            </div>
          </div>
        </div>

        {/* Spacer for bottom navigation */}
        <div className="h-20" />
      </div>
    </div>
  );
}

export default App;
