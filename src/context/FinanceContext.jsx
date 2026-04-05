import React, { createContext, useState, useEffect } from 'react';
import { MOCK_TRANSACTIONS } from '../data/mockTransactions';

export const FinanceContext = createContext();

export const FinanceProvider = ({ children }) => {
  const [transactions, setTransactions] = useState(() => {
    // Initialize transactions from localStorage or use mock data
    const savedTransactions = localStorage.getItem('transactions');
    if (savedTransactions) {
      try {
        const parsed = JSON.parse(savedTransactions);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      } catch (e) {
        console.error('Error parsing transactions:', e);
      }
    }
    return MOCK_TRANSACTIONS;
  });
  
  const [role, setRole] = useState(() => {
    return localStorage.getItem('role') || 'Viewer';
  });
  
  const [theme, setTheme] = useState(() => {
    // Initialize theme from localStorage
    const savedTheme = localStorage.getItem('theme');
    return savedTheme || 'light';
  });

  // Save transactions on change
  useEffect(() => {
    if (transactions.length > 0) {
      localStorage.setItem('transactions', JSON.stringify(transactions));
    }
  }, [transactions]);

  // Save role on change
  useEffect(() => {
    localStorage.setItem('role', role);
  }, [role]);

  // Save theme on change
  useEffect(() => {
    localStorage.setItem('theme', theme);
  }, [theme]);

  const addTransaction = (transaction) => {
    const newTransaction = {
      ...transaction,
      id: Date.now(),
      date: new Date().toISOString().split('T')[0],
    };
    setTransactions([newTransaction, ...transactions]);
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
  };

  const toggleRole = () => {
    setRole(prevRole => prevRole === 'Viewer' ? 'Admin' : 'Viewer');
  };

  const resetData = () => {
    if (window.confirm('Are you sure you want to reset all data to the original mock data? This cannot be undone.')) {
      setTransactions(MOCK_TRANSACTIONS);
      localStorage.removeItem('transactions');
    }
  };

  return (
    <FinanceContext.Provider
      value={{
        transactions,
        addTransaction,
        deleteTransaction,
        role,
        toggleRole,
        theme,
        toggleTheme,
        resetData,
      }}
    >
      {children}
    </FinanceContext.Provider>
  );
};
