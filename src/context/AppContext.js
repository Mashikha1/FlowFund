import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { db } from '../firebase';
import { 
  collection, 
  onSnapshot, 
  addDoc, 
  deleteDoc, 
  doc, 
  updateDoc, 
  arrayUnion, 
  arrayRemove,
  query,
  orderBy
} from 'firebase/firestore';

const AppContext = createContext();

const AVATAR_COLORS = [
  { bg: '#EAE2D5', text: '#1A1A1A' },
  { bg: '#D5E0EA', text: '#1A1A1A' },
  { bg: '#EAD5D5', text: '#1A1A1A' },
  { bg: '#D5EAD5', text: '#1A1A1A' },
  { bg: '#EAD5EA', text: '#1A1A1A' },
  { bg: '#EAEAD5', text: '#1A1A1A' },
  { bg: '#1A1A1A', text: '#FFFFFF' },
  { bg: '#4A4A4A', text: '#FFFFFF' },
];

const CATEGORIES = ['Food', 'Transport', 'Accommodation', 'Entertainment', 'Utilities', 'Shopping', 'Other'];

function getColorForIndex(index) {
  return AVATAR_COLORS[index % AVATAR_COLORS.length];
}

function getInitials(name) {
  return name.trim().split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
}

const initialState = {
  groups: [],
  activeGroupId: null,
  loading: true,
};

function reducer(state, action) {
  switch (action.type) {
    case 'SET_GROUPS':
      return { ...state, groups: action.payload, loading: false };
    
    case 'SET_ACTIVE_GROUP':
      return { ...state, activeGroupId: action.payload };

    default:
      return state;
  }
}

function calculateBalances(group) {
  const balances = {};
  if (!group || !group.members) return balances;
  group.members.forEach(m => { balances[m.id] = 0; });

  if (group.expenses) {
    group.expenses.forEach(exp => {
      const share = exp.amount / exp.splitAmong.length;
      exp.splitAmong.forEach(memberId => {
        balances[memberId] = (balances[memberId] || 0) - share;
      });
      balances[exp.paidBy] = (balances[exp.paidBy] || 0) + exp.amount;
    });
  }

  return balances;
}

function calculateSettlements(group) {
  const balances = calculateBalances(group);
  const settlements = [];
  const debtors = [];
  const creditors = [];

  Object.entries(balances).forEach(([id, amount]) => {
    const member = group.members.find(m => m.id === id);
    if (!member) return;
    if (amount < -0.01) debtors.push({ id, name: member.name, amount: Math.abs(amount) });
    else if (amount > 0.01) creditors.push({ id, name: member.name, amount });
  });

  debtors.sort((a, b) => b.amount - a.amount);
  creditors.sort((a, b) => b.amount - a.amount);

  let i = 0, j = 0;
  while (i < debtors.length && j < creditors.length) {
    const d = debtors[i];
    const c = creditors[j];
    const amount = Math.min(d.amount, c.amount);
    if (amount > 0.01) settlements.push({ from: d.name, to: c.name, amount });
    d.amount -= amount;
    c.amount -= amount;
    if (d.amount < 0.01) i++;
    if (c.amount < 0.01) j++;
  }

  return settlements;
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  // Sync with Firestore
  useEffect(() => {
    const q = query(collection(db, 'groups'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const groups = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      dispatch({ type: 'SET_GROUPS', payload: groups });
    });

    return () => unsubscribe();
  }, []);

  const addGroup = async (name, emoji = '💰') => {
    const newGroup = {
      name,
      emoji,
      members: [],
      expenses: [],
      createdAt: new Date().toISOString(),
    };
    const docRef = await addDoc(collection(db, 'groups'), newGroup);
    dispatch({ type: 'SET_ACTIVE_GROUP', payload: docRef.id });
  };

  const deleteGroup = async (groupId) => {
    await deleteDoc(doc(db, 'groups', groupId));
    if (state.activeGroupId === groupId) {
      dispatch({ type: 'SET_ACTIVE_GROUP', payload: null });
    }
  };

  const addMember = async (groupId, name) => {
    const group = state.groups.find(g => g.id === groupId);
    const newMember = {
      id: Date.now().toString(),
      name,
      colorIndex: group.members.length,
    };
    await updateDoc(doc(db, 'groups', groupId), {
      members: arrayUnion(newMember)
    });
  };

  const removeMember = async (groupId, memberId) => {
    const group = state.groups.find(g => g.id === groupId);
    const memberToRemove = group.members.find(m => m.id === memberId);
    await updateDoc(doc(db, 'groups', groupId), {
      members: arrayRemove(memberToRemove)
    });
  };

  const addExpense = async (groupId, expenseData) => {
    const expense = {
      id: Date.now().toString(),
      description: expenseData.description,
      amount: parseFloat(expenseData.amount),
      paidBy: expenseData.paidBy,
      splitAmong: expenseData.splitAmong,
      category: expenseData.category || 'Other',
      date: new Date().toISOString(),
    };
    await updateDoc(doc(db, 'groups', groupId), {
      expenses: arrayUnion(expense)
    });
  };

  const deleteExpense = async (groupId, expenseId) => {
    const group = state.groups.find(g => g.id === groupId);
    const expenseToRemove = group.expenses.find(e => e.id === expenseId);
    await updateDoc(doc(db, 'groups', groupId), {
      expenses: arrayRemove(expenseToRemove)
    });
  };

  const setActiveGroup = (groupId) => {
    dispatch({ type: 'SET_ACTIVE_GROUP', payload: groupId });
  };

  const activeGroup = state.groups.find(g => g.id === state.activeGroupId) || null;

  const value = {
    ...state,
    activeGroup,
    dispatch,
    setActiveGroup,
    addGroup,
    deleteGroup,
    addMember,
    removeMember,
    addExpense,
    deleteExpense,
    getColorForIndex,
    getInitials,
    calculateBalances,
    calculateSettlements,
    CATEGORIES,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  return useContext(AppContext);
}
