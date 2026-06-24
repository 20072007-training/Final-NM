import React, { useState } from 'react';
import { Moon, Sun, Download, Clock } from 'lucide-react';
import { useExpense } from '../context/ExpenseContext';
import DashboardCards  from '../components/DashboardCards';
import TransactionForm from '../components/TransactionForm';
import TransactionList from '../components/TransactionList';
import Filters         from '../components/Filters';
import Analytics       from '../components/Analytics';
 
// ─── Recent transactions sidebar widget ───────────────────────────────────────
const RecentWidget = () => {
  const { transactions } = useExpense();
  const recent = transactions.slice(0, 5);
 
  const fmt = (n) =>
    new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);
 
  return (
    <div className="recent-widget">
      <div className="recent-widget__header">
        <Clock size={15} />
        <span>Recent Activity</span>
      </div>
      {recent.length === 0 ? (
        <p className="recent-widget__empty">No transactions yet.</p>
      ) : (
        <ul className="recent-list">
          {recent.map(t => (
            <li key={t.id} className="recent-item">
              <div className="recent-item__left">
                <span className="recent-item__desc">{t.description}</span>
                <span className="recent-item__cat">{t.category}</span>
              </div>
              <span className={`recent-item__amount recent-item__amount--${t.type}`}>
                {t.type === 'income' ? '+' : '−'}{fmt(t.amount)}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
 
// ─── Home page ────────────────────────────────────────────────────────────────
const Home = () => {
  const { darkMode, setDarkMode, exportCSV } = useExpense();
 
  return (
    <div className="app-layout">
      {/* ── Top nav ── */}
      <header className="app-header">
        <div className="app-header__brand">
          <span className="app-header__logo">💰</span>
          <div>
            <h1 className="app-header__title">Expense Dashboard</h1>
            <p className="app-header__sub">Track · Analyse · Save</p>
          </div>
        </div>
 
        <div className="app-header__actions">
          <button className="icon-action-btn" onClick={exportCSV} title="Export CSV">
            <Download size={17} />
            <span>Export</span>
          </button>
          <button
            className="icon-action-btn"
            onClick={() => setDarkMode(d => !d)}
            title="Toggle theme"
          >
            {darkMode ? <Sun size={17} /> : <Moon size={17} />}
            <span>{darkMode ? 'Light' : 'Dark'}</span>
          </button>
        </div>
      </header>
 
      <main className="app-main">
        {/* ── Stat cards ── */}
        <DashboardCards />
 
        {/* ── Main content grid ── */}
        <div className="content-grid">
          {/* Left: form + recent */}
          <aside className="content-grid__aside">
            <TransactionForm />
            <RecentWidget />
          </aside>
 
          {/* Right: filters + list + analytics */}
          <section className="content-grid__main">
            <Filters />
            <TransactionList />
            <Analytics />
          </section>
        </div>
      </main>
    </div>
  );
};
 
export default Home;
 