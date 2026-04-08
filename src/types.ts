export type Transaction = {
  id: string;
  title: string;
  amount: number;
  date: string;
  category: string;
  type: 'income' | 'expense';
  icon: string;
};

export type Account = {
  id: string;
  name: string;
  type: string;
  balance: number;
  icon: string;
};

export type Category = {
  id: string;
  name: string;
  icon: string;
  color: string;
};
