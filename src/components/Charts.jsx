import React from 'react';
import {
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { getCategoryColor } from '../utils/helpers';

const BalanceTrendChart = ({ data }) => {
  const [height, setHeight] = React.useState(300);

  React.useEffect(() => {
    const updateHeight = () => {
      setHeight(window.innerWidth < 768 ? 250 : 300);
    };
    updateHeight();
    window.addEventListener('resize', updateHeight);
    return () => window.removeEventListener('resize', updateHeight);
  }, []);

  if (data.length === 0) {
    return (
      <div className="h-64 sm:h-80 flex items-center justify-center text-slate-500 dark:text-slate-400">
        No data available
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
        <XAxis dataKey="date" stroke="#64748b" />
        <YAxis stroke="#64748b" />
        <Tooltip
          contentStyle={{
            backgroundColor: '#1e293b',
            border: 'none',
            borderRadius: '8px',
          }}
          labelStyle={{ color: '#ffffff' }}
        />
        <Legend />
        <Line
          type="monotone"
          dataKey="income"
          stroke="#3b82f6"
          name="Income"
          strokeWidth={2}
          dot={{ fill: '#3b82f6' }}
        />
        <Line
          type="monotone"
          dataKey="expenses"
          stroke="#ef4444"
          name="Expenses"
          strokeWidth={2}
          dot={{ fill: '#ef4444' }}
        />
        <Line
          type="monotone"
          dataKey="balance"
          stroke="#10b981"
          name="Balance"
          strokeWidth={2}
          dot={{ fill: '#10b981' }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
};

const CategoryPieChart = ({ data }) => {
  const [height, setHeight] = React.useState(300);

  React.useEffect(() => {
    const updateHeight = () => {
      setHeight(window.innerWidth < 768 ? 250 : 300);
    };
    updateHeight();
    window.addEventListener('resize', updateHeight);
    return () => window.removeEventListener('resize', updateHeight);
  }, []);

  if (data.length === 0) {
    return (
      <div className="h-64 sm:h-80 flex items-center justify-center text-slate-500 dark:text-slate-400">
        No expenses to display
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={height}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          labelLine={false}
          label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
          outerRadius={80}
          fill="#8884d8"
          dataKey="value"
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={getCategoryColor(entry.name)} />
          ))}
        </Pie>
        <Tooltip
          contentStyle={{
            backgroundColor: '#1e293b',
            border: 'none',
            borderRadius: '8px',
          }}
          labelStyle={{ color: '#ffffff' }}
          formatter={(value) => `$${value.toFixed(2)}`}
        />
      </PieChart>
    </ResponsiveContainer>
  );
};

export { BalanceTrendChart, CategoryPieChart };
