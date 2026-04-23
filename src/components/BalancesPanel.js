import React from 'react';
import { useApp } from '../context/AppContext';
import { CheckCircle2 } from 'lucide-react';

export default function BalancesPanel({ group }) {
  const { calculateBalances, calculateSettlements, getColorForIndex, getInitials } = useApp();

  const balances = calculateBalances(group);
  const settlements = calculateSettlements(group);
  const totalSpent = group.expenses.reduce((sum, e) => sum + e.amount, 0);

  if (group.members.length === 0) return null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* Summary cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: 12 }}>
        <div className="card" style={{ padding: '16px 20px' }}>
          <p className="mono-label" style={{ marginBottom: 6 }}>Total Spent</p>
          <p style={{ fontSize: 24, fontWeight: 800, fontFamily: 'var(--font-heading)' }}>${totalSpent.toFixed(2)}</p>
        </div>
        <div className="card" style={{ padding: '16px 20px' }}>
          <p className="mono-label" style={{ marginBottom: 6 }}>Entries</p>
          <p style={{ fontSize: 24, fontWeight: 800, fontFamily: 'var(--font-heading)' }}>{group.expenses.length.toString().padStart(2, '0')}</p>
        </div>
        <div className="card" style={{ padding: '16px 20px' }}>
          <p className="mono-label" style={{ marginBottom: 6 }}>Avg / Pers</p>
          <p style={{ fontSize: 24, fontWeight: 800, fontFamily: 'var(--font-heading)' }}>
            ${group.members.length ? (totalSpent / group.members.length).toFixed(2) : '0.00'}
          </p>
        </div>
      </div>

      {/* Individual balances */}
      <div className="card">
        <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 18, fontFamily: 'var(--font-heading)' }}>Individual Balances</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {group.members.map(member => {
            const bal = balances[member.id] || 0;
            const color = getColorForIndex(member.colorIndex);
            const isPositive = bal > 0.01;
            const isNegative = bal < -0.01;

            return (
              <div key={member.id} style={{ display: 'flex', alignItems: 'center', gap: 12, paddingBottom: 12, borderBottom: '1px solid #eee' }}>
                <div className="avatar" style={{ width: 28, height: 28, fontSize: 10, background: color.bg, color: color.text, flexShrink: 0 }}>
                  {getInitials(member.name)}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: 14, fontWeight: 600 }}>{member.name}</span>
                    <span style={{
                      fontSize: 14, fontWeight: 700, fontFamily: 'var(--font-mono)',
                      color: isPositive ? 'var(--green)' : isNegative ? 'var(--red)' : 'var(--text-muted)'
                    }}>
                      {isPositive ? '+' : ''}{bal.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Settlement suggestions */}
      <div className="card" style={{ border: '2px solid var(--border-strong)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
          <div>
            <h3 style={{ fontSize: 16, fontWeight: 700, fontFamily: 'var(--font-heading)' }}>Settlement Plan</h3>
            <p style={{ fontSize: 11, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', marginTop: 2 }}>OPTIMIZED_TX_PATH</p>
          </div>
          {settlements.length > 0 && (
            <span className="badge" style={{ color: 'var(--red)', borderColor: 'var(--red)' }}>PENDING</span>
          )}
        </div>

        {settlements.length === 0 ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--green)', padding: '10px 0', fontFamily: 'var(--font-mono)', fontSize: 13 }}>
            <CheckCircle2 size={16} />
            <span>0_DEBTS_DETECTED</span>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {settlements.map((s, i) => (
              <div key={i} className="animate-in" style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: '12px 0',
                borderBottom: i === settlements.length - 1 ? 'none' : '1px dashed var(--border)',
              }}>
                <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: 13, fontWeight: 600 }}>{s.from}</span>
                  <span style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', fontSize: 12 }}>————></span>
                  <span style={{ fontSize: 13, fontWeight: 600 }}>{s.to}</span>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 15 }}>
                    ${s.amount.toFixed(2)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
