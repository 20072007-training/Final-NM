import React from 'react';
import { TrendingUp, TrendingDown, Wallet, BarChart2, Award, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { useExpense } from '../context/ExpenseContext';
 
// ─── Utility ─────────────────────────────────────────────────────────────────
const fmt = (n) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);
 
// ─── Single stat card ─────────────────────────────────────────────────────────
const StatCard = ({ label, value, icon: Icon, accent, sub }) => (
  <div className={`stat-card stat-card--${accent}`}>
    <div className="stat-card__header">
      <span className="stat-card__label">{label}</span>
      <span className={`stat-card__icon stat-card__icon--${accent}`}>
        <Icon size={18} />
      </span>
    </div>
    <div className="stat-card__value">{value}</div>
    {sub && <div className="stat-card__sub">{sub}</div>}
  </div>
);
 
// ─── Component ───────────────────────────────────────────────────────────────
const DashboardCards = () => {
  const { totalIncome, totalExpenses, balance, transactions, topCategory } = useExpense();
 
  const savingsRate = totalIncome > 0
    ? ((balance / totalIncome) * 100).toFixed(1)
    : 0;
 
  return (
    <section className="dashboard-cards">
      <StatCard
        label="Total Income"
        value={fmt(totalIncome)}
        icon={TrendingUp}
        accent="income"
        sub={<><ArrowUpRight size={12} /> All time earnings</>}
      />
      <StatCard
        label="Total Expenses"
        value={fmt(totalExpenses)}
        icon={TrendingDown}
        accent="expense"
        sub={<><ArrowDownRight size={12} /> All time spending</>}
      />
      <StatCard
        label="Current Balance"
        value={fmt(balance)}
        icon={Wallet}
        accent={balance >= 0 ? 'balance-pos' : 'balance-neg'}
        sub={`Savings rate: ${savingsRate}%`}
      />
      <StatCard
        label="Transactions"
        value={transactions.length}
        icon={BarChart2}
        accent="neutral"
        sub="Total records"
      />
      {topCategory && (
        <StatCard
          label="Top Spending"
          value={topCategory[0]}
          icon={Award}
          accent="top"
          sub={`${fmt(topCategory[1])} spent`}
        />
      )}
    </section>
  );
};
 
export default DashboardCards;
 