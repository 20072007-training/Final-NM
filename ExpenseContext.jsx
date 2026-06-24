import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
 
// ─── Constants ───────────────────────────────────────────────────────────────
 
export const EXPENSE_CATEGORIES = ['Food', 'Travel', 'Shopping', 'Medical', 'Bills', 'Entertainment', 'Other'];
export const INCOME_CATEGORIES  = ['Salary', 'Freelance', 'Bonus', 'Other'];
 
const STORAGE_KEY  = 'expense_dashboard_transactions';
const THEME_KEY    = 'expense_dashboard_theme';
 
// ─── Seed data so the app isn't empty on first load ──────────────────────────
const SEED_TRANSACTIONS = [
  { id: '1', type: 'income',  amount: 85000, category: 'Salary',        description: 'Monthly salary',          date: '2025-06-01' },
  { id: '2', type: 'expense', amount: 3200,  category: 'Food',          description: 'Groceries & dining',      date: '2025-06-03' },
  { id: '3', type: 'expense', amount: 1500,  category: 'Travel',        description: 'Cab & metro commute',      date: '2025-06-05' },
  { id: '4', type: 'income',  amount: 12000, category: 'Freelance',     description: 'Website project payment', date: '2025-06-07' },
  { id: '5', type: 'expense', amount: 4800,  category: 'Shopping',      description: 'Clothes & accessories',   date: '2025-06-10' },
  { id: '6', type: 'expense', amount: 950,   category: 'Medical',       description: 'Pharmacy & checkup',      date: '2025-06-12' },
  { id: '7', type: 'expense', amount: 2200,  category: 'Bills',         description: 'Electricity & internet',  date: '2025-06-15' },
  { id: '8', type: 'expense', amount: 1800,  category: 'Entertainment', description: 'OTT & weekend outing',    date: '2025-06-18' },
  { id: '9', type: 'income',  amount: 5000,  category: 'Bonus',         description: 'Performance bonus',       date: '2025-06-20' },
  { id:'10', type: 'expense', amount: 600,   category: 'Other',         description: 'Miscellaneous',           date: '2025-06-22' },
];
 
// ─── Context ─────────────────────────────────────────────────────────────────
const ExpenseContext = createContext(null);
 
export const ExpenseProvider = ({ children }) => {
  // ── State ──────────────────────────────────────────────────────────────────
  const [transactions, setTransactions] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : SEED_TRANSACTIONS;
    } catch {
      return SEED_TRANSACTIONS;
    }
  });
 
  const [darkMode, setDarkMode] = useState(() => {
    try {
      return localStorage.getItem(THEME_KEY) === 'dark';
    } catch {
      return false;
    }
  });
 
  // Filters state
  const [filters, setFilters] = useState({
    type: 'all',
    category: 'all',
    search: '',
    dateFrom: '',
    dateTo: '',
  });
 
  // ── Persist to localStorage ────────────────────────────────────────────────
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  }, [transactions]);
 
  useEffect(() => {
    localStorage.setItem(THEME_KEY, darkMode ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);
 
  // ── CRUD operations ────────────────────────────────────────────────────────
  const addTransaction = useCallback((txn) => {
    const newTxn = { ...txn, id: crypto.randomUUID() };
    setTransactions(prev => [newTxn, ...prev]);
  }, []);
 
  const updateTransaction = useCallback((id, updated) => {
    setTransactions(prev => prev.map(t => t.id === id ? { ...t, ...updated } : t));
  }, []);
 
  const deleteTransaction = useCallback((id) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  }, []);
 
  // ── Derived values ─────────────────────────────────────────────────────────
  const totalIncome   = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const totalExpenses = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const balance       = totalIncome - totalExpenses;
 
  // ── Filtered transactions ──────────────────────────────────────────────────
  const filteredTransactions = transactions.filter(t => {
    if (filters.type !== 'all' && t.type !== filters.type) return false;
    if (filters.category !== 'all' && t.category !== filters.category) return false;
    if (filters.search && !t.description.toLowerCase().includes(filters.search.toLowerCase())) return false;
    if (filters.dateFrom && t.date < filters.dateFrom) return false;
    if (filters.dateTo   && t.date > filters.dateTo)   return false;
    return true;
  });
 
  // ── Top spending category ──────────────────────────────────────────────────
  const categoryTotals = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => { acc[t.category] = (acc[t.category] || 0) + t.amount; return acc; }, {});
 
  const topCategory = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1])[0] || null;
 
  // ── Monthly data for bar chart ─────────────────────────────────────────────
  const monthlyData = (() => {
    const months = {};
    transactions.forEach(t => {
      const month = t.date.slice(0, 7); // "YYYY-MM"
      if (!months[month]) months[month] = { month, income: 0, expense: 0 };
      months[month][t.type] += t.amount;
    });
    return Object.values(months).sort((a, b) => a.month.localeCompare(b.month)).slice(-6);
  })();
 
  // ── Pie chart data ─────────────────────────────────────────────────────────
  const pieData = EXPENSE_CATEGORIES.map(cat => ({
    name: cat,
    value: transactions.filter(t => t.type === 'expense' && t.category === cat).reduce((s, t) => s + t.amount, 0),
  })).filter(d => d.value > 0);
 
  // ── CSV export ─────────────────────────────────────────────────────────────
  const exportCSV = useCallback(() => {
    const header = 'ID,Type,Amount,Category,Description,Date\n';
    const rows   = transactions.map(t =>
      `${t.id},${t.type},${t.amount},${t.category},"${t.description}",${t.date}`
    ).join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv' });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a');
    a.href     = url;
    a.download = 'transactions.csv';
    a.click();
    URL.revokeObjectURL(url);
  }, [transactions]);
 
  return (
    <ExpenseContext.Provider value={{
      transactions,
      filteredTransactions,
      addTransaction,
      updateTransaction,
      deleteTransaction,
      totalIncome,
      totalExpenses,
      balance,
      topCategory,
      monthlyData,
      pieData,
      categoryTotals,
      filters,
      setFilters,
      darkMode,
      setDarkMode,
      exportCSV,
    }}>
      {children}
    </ExpenseContext.Provider>
  );
};
 
// ─── Custom hook ─────────────────────────────────────────────────────────────
export const useExpense = () => {
  const ctx = useContext(ExpenseContext);
  if (!ctx) throw new Error('useExpense must be used inside ExpenseProvider');
  return ctx;
};