export const formatCurrency = (value) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(value);
};

export const formatDate = (date) => {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(new Date(date));
};

export const getCategoryColor = (category) => {
  const colors = {
    Groceries: '#10b981',
    Salary: '#3b82f6',
    Entertainment: '#f59e0b',
    Utilities: '#ef4444',
    Transportation: '#8b5cf6',
    Healthcare: '#ec4899',
    Shopping: '#06b6d4',
    Dining: '#f97316',
    Other: '#6b7280',
  };
  return colors[category] || '#6b7280';
};

export const getTransactionStats = (transactions) => {
  const income = transactions
    .filter(t => t.type === 'Income')
    .reduce((sum, t) => sum + t.amount, 0);

  const expenses = transactions
    .filter(t => t.type === 'Expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = income - expenses;

  return { income, expenses, balance };
};

export const getCategoryBreakdown = (transactions) => {
  const expenses = transactions.filter(t => t.type === 'Expense');
  const breakdown = {};

  expenses.forEach(t => {
    breakdown[t.category] = (breakdown[t.category] || 0) + t.amount;
  });

  return Object.entries(breakdown).map(([name, value]) => ({
    name,
    value,
  }));
};

export const getHighestSpendingCategory = (transactions) => {
  const breakdown = getCategoryBreakdown(transactions);
  if (breakdown.length === 0) return null;
  return breakdown.reduce((max, curr) =>
    curr.value > max.value ? curr : max
  );
};

export const getMonthlyTrend = (transactions) => {
  const monthlyData = {};

  transactions.forEach(t => {
    const [year, month] = t.date.split('-');
    const monthKey = `${year}-${month}`;
    if (!monthlyData[monthKey]) {
      monthlyData[monthKey] = { income: 0, expenses: 0 };
    }
    if (t.type === 'Income') {
      monthlyData[monthKey].income += t.amount;
    } else {
      monthlyData[monthKey].expenses += t.amount;
    }
  });

  return Object.entries(monthlyData)
    .sort()
    .map(([date, data]) => ({
      date,
      income: data.income,
      expenses: data.expenses,
      balance: data.income - data.expenses,
    }));
};
