import React from 'react';

const Header = ({ title, onThemeToggle, currentTheme, onRoleChange, currentRole, onResetData }) => {
  return (
    <header className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-3 sm:py-4 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
            <span className="text-white font-bold text-sm sm:text-lg">💰</span>
          </div>
          <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-slate-900 dark:text-white truncate">{title}</h1>
        </div>

        <div className="flex items-center gap-1 sm:gap-4 flex-shrink-0">
          {/* Reset Data Button */}
          <button
            onClick={onResetData}
            className="hidden md:inline-flex px-3 py-1.5 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg text-xs font-medium hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
            title="Reset data to original"
          >
            ↻ Reset
          </button>

          {/* Role Selector */}
          <div className="hidden sm:flex items-center gap-2">
            <span className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">Role:</span>
            <button
              onClick={onRoleChange}
              className="px-3 sm:px-4 py-1.5 sm:py-2 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-lg text-xs sm:text-sm font-medium hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors"
            >
              {currentRole}
            </button>
          </div>

          {/* Mobile Role Button */}
          <button
            onClick={onRoleChange}
            className="sm:hidden p-1.5 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors text-sm font-medium" title="Toggle role"
          >
            {currentRole === 'Personal' ? '👤' : '💼'}
          </button>

          {/* Theme Toggle */}
          <button
            onClick={onThemeToggle}
            className="p-1.5 sm:p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
            title="Toggle theme"
          >
            {currentTheme === 'light' ? '🌙' : '☀️'}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
