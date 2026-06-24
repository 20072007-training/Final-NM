import React, { useState } from 'react';
import { Edit2, Trash2, AlertTriangle, Receipt } from 'lucide-react';
import { useExpense } from '../context/ExpenseContext';
import TransactionForm from './TransactionForm';
 
// ─── Utility ─────────────────────────────────────────────────────────────────
const fmt = (n) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);
 
const fmtDate = (d) =>
  new Date(d + 'T00:00:00').toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
 
// ─── Confirm dialog ───────────────────────────────────────────────────────────
const ConfirmDialog = ({ onConfirm, onCancel }) => (
  <div className="overlay" role="dialog" aria-modal="true">
    <div className="confirm-dialog">
      <AlertTriangle size={32} className="confirm-dialog__icon" />
      <h3>Delete Transaction?</h3>
      <p>This action cannot be undone.</p>
      <div className="confirm-dialog__actions">
        <button className="btn btn--ghost" onClick={onCancel}>Cancel</button>
        <button className="btn btn--danger" onClick={onConfirm}>Delete</button>
      </div>
    </div>
  </div>
);
 
// ─── Edit modal ───────────────────────────────────────────────────────────────
const EditModal = ({ txn, onClose }) => (
  <div className="overlay" role="dialog" aria-modal="true">
    <div className="modal-wrap">
      <TransactionForm editTarget={txn} onClose={onClose} />
    </div>
  </div>
);
 
// ─── Empty state ──────────────────────────────────────────────────────────────
const EmptyState = () => (
  <div className="empty-state">
    <Receipt size={48} className="empty-state__icon" />
    <h3>No transactions found</h3>
    <p>Try adjusting your filters or add a new transaction.</p>
  </div>
);
 
// ─── Main component ───────────────────────────────────────────────────────────
const TransactionList = () => {
  const { filteredTransactions, deleteTransaction } = useExpense();
  const [editTarget,   setEditTarget]   = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
 
  const handleDelete = () => {
    deleteTransaction(deleteTarget);
    setDeleteTarget(null);
  };
 
  return (
    <div className="txn-list-card">
      <div className="txn-list-card__header">
        <h2 className="txn-list-card__title">Transaction History</h2>
        <span className="txn-count">{filteredTransactions.length} records</span>
      </div>
 
      {filteredTransactions.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="txn-table-wrap">
          <table className="txn-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Description</th>
                <th>Category</th>
                <th>Type</th>
                <th className="text-right">Amount</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.map(txn => (
                <tr key={txn.id} className="txn-row">
                  <td className="txn-date">{fmtDate(txn.date)}</td>
                  <td className="txn-desc">{txn.description}</td>
                  <td>
                    <span className={`badge badge--cat badge--${txn.category.toLowerCase()}`}>
                      {txn.category}
                    </span>
                  </td>
                  <td>
                    <span className={`badge badge--type badge--${txn.type}`}>
                      {txn.type}
                    </span>
                  </td>
                  <td className={`txn-amount txn-amount--${txn.type} text-right`}>
                    {txn.type === 'income' ? '+' : '−'}{fmt(txn.amount)}
                  </td>
                  <td className="text-right">
                    <div className="action-btns">
                      <button
                        className="icon-btn icon-btn--edit"
                        onClick={() => setEditTarget(txn)}
                        aria-label="Edit"
                      >
                        <Edit2 size={15} />
                      </button>
                      <button
                        className="icon-btn icon-btn--delete"
                        onClick={() => setDeleteTarget(txn.id)}
                        aria-label="Delete"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
 
      {/* Edit Modal */}
      {editTarget && (
        <EditModal txn={editTarget} onClose={() => setEditTarget(null)} />
      )}
 
      {/* Delete Confirm */}
      {deleteTarget && (
        <ConfirmDialog
          onConfirm={handleDelete}
          onCancel={() => setDeleteTarget(null)}
        />
      )}
    </div>
  );
};
 
export default TransactionList;