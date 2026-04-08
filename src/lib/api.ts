const API_BASE = import.meta.env.VITE_API_URL ?? 'http://localhost:8000';

export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: string;
  title: string;
  amount: number;
  date: string;
  category: string;
  type: TransactionType;
  icon: string;
}

export interface Account {
  id: string;
  name: string;
  type: string;
  balance: number;
  icon: string;
}

export interface DashboardSummary {
  remaining_budget: number;
  total_budget: number;
  monthly_income: number;
  monthly_expense: number;
  income_growth: number;
}

export interface RankingItem {
  label: string;
  amount: number;
  percentage: string;
  icon: string;
  color: string;
}

async function apiFetch<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) {
    const err = await res.text();
    throw new Error(`API Error ${res.status}: ${err}`);
  }
  return res.json();
}

export const fetchTransactions = (limit?: number) =>
  apiFetch<Transaction[]>(`/api/transactions${limit ? `?limit=${limit}` : ''}`);

export const createTransaction = (data: Omit<Transaction, 'id'>) =>
  apiFetch<Transaction>('/api/transactions', {
    method: 'POST',
    body: JSON.stringify(data),
  });

export const fetchAccounts = () => apiFetch<Account[]>('/api/accounts');

export const fetchSummary = () => apiFetch<DashboardSummary>('/api/summary');

export const fetchRankings = () => apiFetch<RankingItem[]>('/api/statistics/rankings');
