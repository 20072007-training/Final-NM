import React from 'react';
import { Search, Filter, X } from 'lucide-react';
import { useExpense, EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '../context/ExpenseContext';
 
const ALL_CATEGORIES = [...new Set([...EXPENSE_CATEGORIES, ...INCOME_CATEGORIES])];
 
const Filters = () => {
  const { filters, setFilters } = useExpense();
 
  const update = (key, val) => setFilters(f => ({ ...f, [key]: val }));
 
  const clearFilters = () =>
    setFilters({ type: 'all', category: 'all', search: '', dateFrom: '', dateTo: '' });
 
  const hasActive =
    filters.type !== 'all' ||
    filters.category !== 'all' ||
    filters.search ||
    filters.dateFrom ||
    filters.dateTo;
 
  return (
    <div className="filters-card">
      <div className="filters-card__header">
        <span className="filters-card__title"><Filter size={16} /> Filters</span>
        {hasActive && (
          <button className="clear-btn" onClick={clearFilters}>
            <X size={14} /> Clear all
          </button>
        )}
      </div>
 
      <div className="filters-grid">
        {/* Search */}
        <div className="filter-group filter-group--wide">
          <label className="filter-label">Search</label>
          <div className="search-wrap">
            <Search size={15} className="search-icon" />
            <input
              type="text"
              className="form-input search-input"
              placeholder="Search by description…"
              value={filters.search}
              onChange={e => update('search', e.target.value)}
            />
          </div>
        </div>
 
        {/* Type */}
        <div className="filter-group">
          <label className="filter-label">Type</label>
          <select
            className="form-input"
            value={filters.type}
            onChange={e => update('type', e.target.value)}
          >
            <option value="all">All</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </div>
 
        {/* Category */}
        <div className="filter-group">
          <label className="filter-label">Category</label>
          <select
            className="form-input"
            value={filters.category}
            onChange={e => update('category', e.target.value)}
          >
            <option value="all">All Categories</option>
            {ALL_CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
 
        {/* Date from */}
        <div className="filter-group">
          <label className="filter-label">From Date</label>
          <input
            type="date"
            className="form-input"
            value={filters.dateFrom}
            onChange={e => update('dateFrom', e.target.value)}
          />
        </div>
 
        {/* Date to */}
        <div className="filter-group">
          <label className="filter-label">To Date</label>
          <input
            type="date"
            className="form-input"
            value={filters.dateTo}
            onChange={e => update('dateTo', e.target.value)}
          />
        </div>
      </div>
    </div>
  );
};
 
export default Filters;
 