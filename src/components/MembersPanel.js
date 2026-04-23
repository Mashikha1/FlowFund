import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { UserPlus, X } from 'lucide-react';

export default function MembersPanel({ group }) {
  const { addMember, removeMember, getColorForIndex, getInitials } = useApp();
  const [name, setName] = useState('');

  function handleAdd(e) {
    e.preventDefault();
    if (!name.trim()) return;
    addMember(group.id, name.trim());
    setName('');
  }

  return (
    <div className="card" style={{ background: '#fff' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
        <div>
          <h3 style={{ fontSize: 16, fontWeight: 700, fontFamily: 'var(--font-heading)' }}>Directory</h3>
          <p className="mono-label" style={{ marginTop: 2 }}>ACTIVE_PARTICIPANTS</p>
        </div>
        <span className="badge">{group.members.length.toString().padStart(2, '0')}</span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 2, marginBottom: 20 }}>
        {group.members.map(member => {
          const color = getColorForIndex(member.colorIndex);
          return (
            <div
              key={member.id}
              className="table-row animate-in"
              style={{ padding: '8px 12px', border: '1px solid var(--border)', borderRadius: 4, marginBottom: 4 }}
            >
              <div className="avatar" style={{ width: 24, height: 24, fontSize: 9, background: color.bg, color: color.text }}>
                {getInitials(member.name)}
              </div>
              <span style={{ fontSize: 13, fontWeight: 600, flex: 1, marginLeft: 12 }}>{member.name}</span>
              <button
                onClick={() => removeMember(group.id, member.id)}
                style={{ background: 'none', border: 'none', padding: 4, color: '#ddd', cursor: 'pointer' }}
                className="delete-btn-hover"
              >
                <X size={12} />
              </button>
            </div>
          );
        })}

        {group.members.length === 0 && (
          <p style={{ fontSize: 12, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', textAlign: 'center', padding: '20px 0' }}>
            NO_MEMBERS_FOUND
          </p>
        )}
      </div>

      <form onSubmit={handleAdd} style={{ display: 'flex', gap: 8 }}>
        <input
          placeholder="New name..."
          value={name}
          onChange={e => setName(e.target.value)}
          style={{ flex: 1, fontSize: 13, fontFamily: 'var(--font-mono)' }}
        />
        <button type="submit" className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11 }}>
          <UserPlus size={14} /> ADD
        </button>
      </form>
    </div>
  );
}
