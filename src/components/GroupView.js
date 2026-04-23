import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import MembersPanel from './MembersPanel';
import ExpenseList from './ExpenseList';
import BalancesPanel from './BalancesPanel';
import AddExpenseModal from './AddExpenseModal';
import { Plus, ReceiptText, Scale, Users } from 'lucide-react';

const TABS = [
  { id: 'expenses', label: 'EXPENSES', Icon: ReceiptText },
  { id: 'balances', label: 'BALANCES', Icon: Scale },
  { id: 'members', label: 'DIRECTORY', Icon: Users },
];

export default function GroupView() {
  const { activeGroup } = useApp();
  const [tab, setTab] = useState('expenses');
  const [showAddExpense, setShowAddExpense] = useState(false);

  if (!activeGroup) {
    return (
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 16, color: 'var(--text-muted)' }}>
        <div style={{ fontSize: 40, opacity: 0.2 }}>📁</div>
        <div style={{ textAlign: 'center' }}>
          <p style={{ fontFamily: 'var(--font-heading)', fontSize: 24, fontWeight: 800, color: 'var(--text-primary)' }}>
            SELECT_DIRECTORY
          </p>
          <p style={{ fontSize: 12, fontFamily: 'var(--font-mono)', marginTop: 4 }}>NO_GROUP_ACTIVE_STATUS</p>
        </div>
      </div>
    );
  }

  const canAddExpense = activeGroup.members.length >= 2;

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: '100vh', overflowY: 'auto', background: 'var(--bg)' }}>
      {/* Header */}
      <div style={{
        padding: '40px 48px 0',
        background: 'var(--bg)',
        position: 'sticky',
        top: 0,
        zIndex: 10,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 32 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <span style={{ fontSize: 40 }}>{activeGroup.emoji}</span>
            <div>
              <h1 style={{ fontSize: 32, fontWeight: 800, letterSpacing: '-0.02em' }}>{activeGroup.name}</h1>
              <p style={{ fontSize: 12, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', marginTop: 4 }}>
                {activeGroup.members.length.toString().padStart(2, '0')}_NODES // {activeGroup.expenses.length.toString().padStart(2, '0')}_LOGS
              </p>
            </div>
          </div>
          <button
            className="btn-primary"
            disabled={!canAddExpense}
            onClick={() => setShowAddExpense(true)}
            style={{
              display: 'flex', alignItems: 'center', gap: 10,
              opacity: canAddExpense ? 1 : 0.4,
              cursor: canAddExpense ? 'pointer' : 'not-allowed',
              padding: '12px 20px',
              fontSize: 11,
              background: 'var(--border-strong)',
              color: '#fff',
            }}
          >
            <Plus size={16} /> NEW ENTRY
          </button>
        </div>

        {!canAddExpense && activeGroup.members.length < 2 && (
          <div style={{
            background: '#fff',
            border: '1px solid var(--border-strong)',
            borderRadius: 4,
            padding: '10px 16px',
            marginBottom: 24,
            fontSize: 11,
            color: 'var(--text-primary)',
            fontFamily: 'var(--font-mono)',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
          }}>
            <span style={{ fontSize: 16 }}>⚠️</span>
            <span>CRITICAL: ADD_MINIMUM_2_MEMBERS_TO_ENABLE_SPLITTING</span>
          </div>
        )}

        {/* Tabs */}
        <div style={{ display: 'flex', gap: 32, borderBottom: '1px solid var(--border)', marginBottom: 40 }}>
          {TABS.map(({ id, label, Icon }) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              style={{
                background: 'transparent',
                border: 'none',
                borderBottom: tab === id ? '2px solid var(--border-strong)' : '2px solid transparent',
                color: tab === id ? 'var(--text-primary)' : 'var(--text-muted)',
                borderRadius: 0,
                padding: '12px 0',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                fontSize: 11,
                fontFamily: 'var(--font-mono)',
                fontWeight: tab === id ? 700 : 500,
                cursor: 'pointer',
              }}
            >
              <Icon size={14} /> {label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: '0 48px 60px', flex: 1 }}>
        <div className="animate-in">
          {tab === 'expenses' && <ExpenseList group={activeGroup} />}
          {tab === 'balances' && <BalancesPanel group={activeGroup} />}
          {tab === 'members' && <MembersPanel group={activeGroup} />}
        </div>
      </div>

      {showAddExpense && (
        <AddExpenseModal
          group={activeGroup}
          onClose={() => setShowAddExpense(false)}
        />
      )}
    </div>
  );
}
