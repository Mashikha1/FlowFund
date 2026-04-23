import React from 'react';
import { useApp } from '../context/AppContext';
import { Trash2, Receipt } from 'lucide-react';

const CATEGORY_EMOJI = {
  Food: '🍕', Transport: '🚗', Accommodation: '🏠',
  Entertainment: '🎮', Utilities: '⚡', Shopping: '🛒', Other: '📝'
};

export default function ExpenseList({ group }) {
  const { deleteExpense, getColorForIndex, getInitials } = useApp();

  const sorted = [...group.expenses].sort((a, b) => new Date(b.date) - new Date(a.date));

  if (sorted.length === 0) {
    return (
      <div className="empty-state" style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 4 }}>
        <Receipt size={32} color="#ddd" />
        <p style={{ fontFamily: 'var(--font-heading)', fontSize: 18, marginBottom: 4 }}>No entries found</p>
        <p style={{ fontSize: 12, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>0.00_DATA_POINTS</p>
      </div>
    );
  }

  return (
    <div style={{ border: '1px solid var(--border)', borderRadius: 4, overflow: 'hidden', background: '#fff' }}>
      <div className="table-row" style={{ background: '#fafafa', borderBottom: '2px solid var(--border)' }}>
        <div className="mono-label" style={{ flex: 1 }}>Description</div>
        <div className="mono-label" style={{ width: 100, textAlign: 'right' }}>Amount</div>
        <div className="mono-label" style={{ width: 120, textAlign: 'right' }}>Paid By</div>
        <div style={{ width: 40 }}></div>
      </div>
      {sorted.map(expense => {
        const payer = group.members.find(m => m.id === expense.paidBy);
        const payerColor = payer ? getColorForIndex(payer.colorIndex) : { bg: '#eee', text: '#666' };

        return (
          <div
            key={expense.id}
            className="table-row animate-in"
          >
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
              <span style={{ fontSize: 18 }}>{CATEGORY_EMOJI[expense.category] || '📝'}</span>
              <div style={{ minWidth: 0 }}>
                <p style={{ fontWeight: 600, fontSize: 14, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {expense.description}
                </p>
                <p style={{ fontSize: 11, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                  {expense.category.toUpperCase()} / {new Date(expense.date).toLocaleDateString()}
                </p>
              </div>
            </div>

            <div style={{ width: 100, textAlign: 'right' }}>
              <p style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 14 }}>
                ${expense.amount.toFixed(2)}
              </p>
            </div>

            <div style={{ width: 120, display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 12, fontWeight: 500, color: 'var(--text-secondary)' }}>{payer?.name || 'Unknown'}</span>
              <div className="avatar" style={{ width: 22, height: 22, fontSize: 9, background: payerColor.bg, color: payerColor.text }}>
                {payer ? getInitials(payer.name) : '?'}
              </div>
            </div>

            <div style={{ width: 40, display: 'flex', justifyContent: 'flex-end' }}>
              <button
                style={{ 
                  background: 'transparent', 
                  border: 'none', 
                  color: '#ddd', 
                  cursor: 'pointer',
                  padding: 4
                }}
                className="delete-btn-hover"
                onClick={() => deleteExpense(group.id, expense.id)}
              >
                <Trash2 size={12} />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
