import React, { useState, useEffect } from 'react';
import { PlusCircle, Edit3, X } from 'lucide-react';
import { useExpense, EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '../context/ExpenseContext';
 
// ─── Blank form state ─────────────────────────────────────────────────────────
const blank = () => ({
  type: 'expense',
  amount: '',
  category: '',
  description: '',
  date: new Date().toISOString().split('T')[0],
});
 
// ─── Component ───────────────────────────────────────────────────────────────
const TransactionForm = ({ editTarget, onClose }) => {
  const { addTransaction, updateTransaction } = useExpense();
  const [form, setForm]     = useState(blank);
  const [errors, setErrors] = useState({});
  const isEdit = !!editTarget;
 
  // Pre-fill form when editing
  useEffect(() => {
    if (editTarget) {
      setForm({
        type:        editTarget.type,
        amount:      editTarget.amount,
        category:    editTarget.category,
        description: editTarget.description,
        date:        editTarget.date,
      });
    } else {
      setForm(blank());
    }
    setErrors({});
  }, [editTarget]);
 
  const categories = form.type === 'expense' ? EXPENSE_CATEGORIES : INCOME_CATEGORIES;
 
  // Reset category when type changes
  const handleTypeChange = (type) => {
    setForm(f => ({ ...f, type, category: '' }));
  };
 
  const validate = () => {
    const e = {};
    if (!form.amount || isNaN(form.amount) || Number(form.amount) <= 0)
      e.amount = 'Amount must be greater than 0';
    if (!form.category)     e.category    = 'Please select a category';
    if (!form.description.trim()) e.description = 'Description is required';
    if (!form.date)         e.date        = 'Date is required';
    return e;
  };
 
  const handleSubmit = (e) => {
    e.preventDefault();
    const e2 = validate();
    if (Object.keys(e2).length) { setErrors(e2); return; }
 
    const payload = { ...form, amount: Number(form.amount) };
 
    if (isEdit) {
      updateTransaction(editTarget.id, payload);
    } else {
      addTransaction(payload);
      setForm(blank());
    }
    setErrors({});
    if (onClose) onClose();
  };
 
  const field = (name) => ({
    value:    form[name],
    onChange: (e) => setForm(f => ({ ...f, [name]: e.target.value })),
  });
 
  return (
    <div className="form-card">
      <div className="form-card__header">
        <h2 className="form-card__title">
          {isEdit ? <><Edit3 size={18} /> Edit Transaction</> : <><PlusCircle size={18} /> Add Transaction</>}
        </h2>
        {isEdit && (
          <button className="icon-btn" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        )}
      </div>
 
      <form onSubmit={handleSubmit} noValidate>
        {/* Type toggle */}
        <div className="form-row">
          <label className="form-label">Transaction Type</label>
          <div className="type-toggle">
            {['expense', 'income'].map(t => (
              <button
                key={t}
                type="button"
                className={`type-btn type-btn--${t} ${form.type === t ? 'type-btn--active' : ''}`}
                onClick={() => handleTypeChange(t)}
              >
                {t.charAt(0).toUpperCase() + t.slice(1)}
              </button>
            ))}
          </div>
        </div>
 
        {/* Amount */}
        <div className="form-row">
          <label className="form-label" htmlFor="amount">Amount (₹)</label>
          <input
            id="amount"
            type="number"
            className={`form-input ${errors.amount ? 'form-input--error' : ''}`}
            placeholder="Enter amount"
            min="1"
            {...field('amount')}
          />
          {errors.amount && <span className="form-error">{errors.amount}</span>}
        </div>
 
        {/* Category */}
        <div className="form-row">
          <label className="form-label" htmlFor="category">Category</label>
          <select
            id="category"
            className={`form-input ${errors.category ? 'form-input--error' : ''}`}
            {...field('category')}
          >
            <option value="">Select category</option>
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          {errors.category && <span className="form-error">{errors.category}</span>}
        </div>
 
        {/* Description */}
        <div className="form-row">
          <label className="form-label" htmlFor="description">Description</label>
          <input
            id="description"
            type="text"
            className={`form-input ${errors.description ? 'form-input--error' : ''}`}
            placeholder="Brief description"
            {...field('description')}
          />
          {errors.description && <span className="form-error">{errors.description}</span>}
        </div>
 
        {/* Date */}
        <div className="form-row">
          <label className="form-label" htmlFor="date">Date</label>
          <input
            id="date"
            type="date"
            className={`form-input ${errors.date ? 'form-input--error' : ''}`}
            {...field('date')}
          />
          {errors.date && <span className="form-error">{errors.date}</span>}
        </div>
 
        <button type="submit" className={`submit-btn submit-btn--${form.type}`}>
          {isEdit ? 'Update Transaction' : `Add ${form.type.charAt(0).toUpperCase() + form.type.slice(1)}`}
        </button>
      </form>
    </div>
  );
};
 
export default TransactionForm;