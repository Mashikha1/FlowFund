import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { X, DollarSign } from 'lucide-react';

export default function AddExpenseModal({ group, onClose }) {
  const { addExpense, CATEGORIES } = useApp();
  const [form, setForm] = useState({
    description: '',
    amount: '',
    paidBy: group.members[0]?.id || '',
    splitAmong: group.members.map(m => m.id),
    category: 'Food',
  });

  function toggleMember(id) {
    setForm(f => ({
      ...f,
      splitAmong: f.splitAmong.includes(id)
        ? f.splitAmong.filter(x => x !== id)
        : [...f.splitAmong, id],
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.description || !form.amount || !form.paidBy || form.splitAmong.length === 0) return;
    addExpense(group.id, form);
    onClose();
  }

  const perPersonAmount = form.amount && form.splitAmong.length
    ? (parseFloat(form.amount) / form.splitAmong.length).toFixed(2)
    : null;

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal animate-in">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 28 }}>
          <div>
            <h2 style={{ fontSize: 24, fontWeight: 800 }}>New Entry</h2>
            <p className="mono-label" style={{ marginTop: 4 }}>TX_INIT_SEQUENCE</p>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: 4 }}>
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Description</label>
            <input
              placeholder="e.g. Server hosting"
              value={form.description}
              onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
              autoFocus
            />
          </div>

          <div className="form-group">
            <label className="form-label">Amount (USD)</label>
            <div style={{ position: 'relative' }}>
              <DollarSign size={14} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input
                type="number"
                min="0.01"
                step="0.01"
                placeholder="0.00"
                value={form.amount}
                onChange={e => setForm(f => ({ ...f, amount: e.target.value }))}
                style={{ paddingLeft: 32, fontFamily: 'var(--font-mono)', fontWeight: 700 }}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Category</label>
            <div className="chip-select">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  type="button"
                  className={`chip ${form.category === cat ? 'selected' : ''}`}
                  onClick={() => setForm(f => ({ ...f, category: cat }))}
                >
                  {cat.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Paid by</label>
            <select
              value={form.paidBy}
              onChange={e => setForm(f => ({ ...f, paidBy: e.target.value }))}
              style={{ fontFamily: 'var(--font-body)', fontWeight: 500 }}
            >
              {group.members.map(m => (
                <option key={m.id} value={m.id}>{m.name}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Split among</label>
            <div className="chip-select">
              {group.members.map(m => (
                <button
                  key={m.id}
                  type="button"
                  className={`chip ${form.splitAmong.includes(m.id) ? 'selected' : ''}`}
                  onClick={() => toggleMember(m.id)}
                >
                  {m.name}
                </button>
              ))}
            </div>
            {perPersonAmount && form.splitAmong.length > 0 && (
              <p style={{ marginTop: 12, fontSize: 11, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                [ ${perPersonAmount} / PERS ]
              </p>
            )}
          </div>

          <div style={{ display: 'flex', gap: 12, marginTop: 32 }}>
            <button type="submit" className="btn-primary" style={{ flex: 1, padding: '12px' }}>
              COMMIT_ENTRY
            </button>
            <button type="button" className="btn-ghost" onClick={onClose} style={{ padding: '12px 20px', fontFamily: 'var(--font-mono)' }}>
              CANCEL
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
