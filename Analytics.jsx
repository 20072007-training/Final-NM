import React, { useState } from 'react';
import {
  PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  LineChart, Line,
} from 'recharts';
import { BarChart2 } from 'lucide-react';
import { useExpense } from '../context/ExpenseContext';
 
// ─── Palette ──────────────────────────────────────────────────────────────────
const PIE_COLORS = ['#6C63FF', '#FF6B6B', '#4ECDC4', '#FFE66D', '#A8E6CF', '#FF8B94', '#C7B8EA'];
 
const fmt = (n) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);
 
// ─── Custom tooltip ───────────────────────────────────────────────────────────
const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="chart-tooltip">
      {label && <p className="chart-tooltip__label">{label}</p>}
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.color || p.fill }}>
          {p.name}: <strong>{fmt(p.value)}</strong>
        </p>
      ))}
    </div>
  );
};
 
// ─── Tab button ───────────────────────────────────────────────────────────────
const Tab = ({ label, active, onClick }) => (
  <button className={`chart-tab ${active ? 'chart-tab--active' : ''}`} onClick={onClick}>
    {label}
  </button>
);
 
// ─── Analytics component ──────────────────────────────────────────────────────
const Analytics = () => {
  const { pieData, monthlyData, totalIncome, totalExpenses } = useExpense();
  const [activeTab, setActiveTab] = useState('pie');
 
  const incomeVsExpense = [
    { name: 'Income',   value: totalIncome },
    { name: 'Expenses', value: totalExpenses },
  ];
 
  const hasData = totalIncome > 0 || totalExpenses > 0;
 
  if (!hasData) {
    return (
      <div className="analytics-card">
        <div className="empty-state">
          <BarChart2 size={40} className="empty-state__icon" />
          <h3>No data to visualise</h3>
          <p>Add some transactions to see charts here.</p>
        </div>
      </div>
    );
  }
 
  return (
    <div className="analytics-card">
      <div className="analytics-card__header">
        <h2 className="analytics-card__title">Analytics</h2>
        <div className="chart-tabs">
          <Tab label="By Category"      active={activeTab === 'pie'}    onClick={() => setActiveTab('pie')} />
          <Tab label="Monthly Trend"    active={activeTab === 'bar'}    onClick={() => setActiveTab('bar')} />
          <Tab label="Income vs Expense" active={activeTab === 'cmp'}   onClick={() => setActiveTab('cmp')} />
        </div>
      </div>
 
      <div className="chart-area">
        {/* Pie chart – category breakdown */}
        {activeTab === 'pie' && (
          pieData.length === 0 ? (
            <div className="empty-state"><p>No expense data available.</p></div>
          ) : (
            <ResponsiveContainer width="100%" height={320}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  outerRadius={110}
                  innerRadius={55}
                  paddingAngle={3}
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  labelLine={false}
                >
                  {pieData.map((_, i) => (
                    <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
                <Legend iconType="circle" iconSize={10} />
              </PieChart>
            </ResponsiveContainer>
          )
        )}
 
        {/* Bar chart – monthly */}
        {activeTab === 'bar' && (
          monthlyData.length === 0 ? (
            <div className="empty-state"><p>No monthly data available.</p></div>
          ) : (
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={monthlyData} margin={{ top: 10, right: 20, left: 10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="month" tick={{ fill: 'var(--text-muted)', fontSize: 12 }} />
                <YAxis tickFormatter={v => `₹${(v / 1000).toFixed(0)}k`} tick={{ fill: 'var(--text-muted)', fontSize: 12 }} />
                <Tooltip content={<CustomTooltip />} />
                <Legend />
                <Bar dataKey="income"  name="Income"  fill="#4ECDC4" radius={[4, 4, 0, 0]} />
                <Bar dataKey="expense" name="Expense" fill="#FF6B6B" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )
        )}
 
        {/* Line / bar comparison */}
        {activeTab === 'cmp' && (
          <ResponsiveContainer width="100%" height={320}>
            <BarChart data={incomeVsExpense} margin={{ top: 10, right: 20, left: 10, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="name" tick={{ fill: 'var(--text-muted)', fontSize: 13 }} />
              <YAxis tickFormatter={v => `₹${(v / 1000).toFixed(0)}k`} tick={{ fill: 'var(--text-muted)', fontSize: 12 }} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="value" name="Amount" radius={[6, 6, 0, 0]}>
                {incomeVsExpense.map((entry, i) => (
                  <Cell key={i} fill={i === 0 ? '#4ECDC4' : '#FF6B6B'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
};
 
export default Analytics;