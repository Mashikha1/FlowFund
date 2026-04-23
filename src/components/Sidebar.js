import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Plus, Wallet, Trash2 } from 'lucide-react';

const GROUP_EMOJIS = ['💰', '🍕', '✈️', '🏠', '🎉', '🚗', '🎮', '🛒', '⚡', '🌴'];

export default function Sidebar() {
  const { groups, activeGroupId, setActiveGroup, addGroup, deleteGroup } = useApp();
  const [showCreate, setShowCreate] = useState(false);
  const [newName, setNewName] = useState('');
  const [selectedEmoji, setSelectedEmoji] = useState('💰');

  function handleCreate(e) {
    e.preventDefault();
    if (!newName.trim()) return;
    addGroup(newName.trim(), selectedEmoji);
    setNewName('');
    setSelectedEmoji('💰');
    setShowCreate(false);
  }

  return (
    <aside style={{
      width: 260,
      flexShrink: 0,
      background: 'var(--bg-sidebar)',
      display: 'flex',
      flexDirection: 'column',
      height: '100vh',
      position: 'sticky',
      top: 0,
      color: 'var(--text-on-dark)',
      borderRight: '1px solid #222',
    }}>
      <div style={{ padding: '32px 24px 20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 32 }}>
          <div style={{
            width: 36, height: 36, background: '#fff',
            borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center',
            position: 'relative'
          }}>
            <Wallet size={18} color="#000" />
            <div style={{
              position: 'absolute',
              bottom: -2,
              right: -2,
              width: 8,
              height: 8,
              background: '#22c55e',
              border: '1px solid #000',
              borderRadius: '50%',
            }}></div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: 22, lineHeight: 1, letterSpacing: '-0.02em' }}>FlowFund</span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: '#22c55e', fontWeight: 600, marginTop: 4, letterSpacing: '0.1em' }}>SYNC ACTIVE</span>
          </div>
        </div>

        <button
          className="btn-primary"
          onClick={() => setShowCreate(!showCreate)}
          style={{ 
            width: '100%', 
            display: 'flex', 
            alignItems: 'center', 
            gap: 8, 
            justifyContent: 'center',
            background: '#fff',
            color: '#000',
            border: 'none',
            fontSize: 11,
          }}
        >
          <Plus size={14} /> NEW GROUP
        </button>

        {showCreate && (
          <form onSubmit={handleCreate} className="animate-in" style={{ marginTop: 16, padding: '12px', background: '#111', borderRadius: 4 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginBottom: 12 }}>
              {GROUP_EMOJIS.map(emoji => (
                <button
                  key={emoji}
                  type="button"
                  onClick={() => setSelectedEmoji(emoji)}
                  style={{
                    background: selectedEmoji === emoji ? '#333' : 'transparent',
                    border: 'none',
                    borderRadius: 2,
                    padding: '4px 6px',
                    fontSize: 16,
                    cursor: 'pointer',
                  }}
                >
                  {emoji}
                </button>
              ))}
            </div>
            <input
              placeholder="Name..."
              value={newName}
              onChange={e => setNewName(e.target.value)}
              autoFocus
              style={{ 
                marginBottom: 8, 
                background: '#000', 
                border: '1px solid #333', 
                color: '#fff',
                fontSize: 12,
                fontFamily: 'var(--font-mono)'
              }}
            />
            <div style={{ display: 'flex', gap: 6 }}>
              <button type="submit" className="btn-primary" style={{ flex: 1, background: '#fff', color: '#000', padding: '6px' }}>ADD</button>
              <button type="button" className="btn-ghost" onClick={() => setShowCreate(false)} style={{ flex: 1, padding: '6px', border: '1px solid #333' }}>ESC</button>
            </div>
          </form>
        )}
      </div>

      <div style={{ padding: '0 16px', flex: 1, overflowY: 'auto' }}>
        <p className="mono-label" style={{ padding: '0 8px', marginBottom: 12, color: '#555' }}>
          Directories
        </p>

        {groups.length === 0 ? (
          <p style={{ fontSize: 12, color: '#444', textAlign: 'center', padding: '20px 8px', fontFamily: 'var(--font-mono)' }}>
            EMPTY_LIST
          </p>
        ) : (
          groups.map((group, index) => (
            <div
              key={group.id}
              onClick={() => setActiveGroup(group.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: '10px 12px',
                borderRadius: 2,
                cursor: 'pointer',
                background: activeGroupId === group.id ? '#1A1A1A' : 'transparent',
                borderLeft: `2px solid ${activeGroupId === group.id ? '#fff' : 'transparent'}`,
                marginBottom: 2,
                transition: 'all 0.15s',
              }}
            >
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: '#444', width: 16 }}>
                {(index + 1).toString().padStart(2, '0')}
              </span>
              <span style={{ fontSize: 16 }}>{group.emoji}</span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ 
                  fontWeight: 500, 
                  fontSize: 13, 
                  whiteSpace: 'nowrap', 
                  overflow: 'hidden', 
                  textOverflow: 'ellipsis',
                  color: activeGroupId === group.id ? '#fff' : '#888'
                }}>
                  {group.name}
                </p>
              </div>
              <button
                style={{ 
                  background: 'transparent', 
                  border: 'none', 
                  color: '#444', 
                  padding: 4,
                  cursor: 'pointer',
                  display: activeGroupId === group.id ? 'block' : 'none'
                }}
                onClick={e => {
                  e.stopPropagation();
                  deleteGroup(group.id);
                }}
              >
                <Trash2 size={12} />
              </button>
            </div>
          ))
        )}
      </div>

      <div style={{ padding: '20px 24px', borderTop: '1px solid #111' }}>
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: '#444', letterSpacing: '0.05em' }}>
          FLOWFUND_CORE_v1.0.4
        </p>
      </div>
    </aside>
  );
}
