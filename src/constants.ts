import { Transaction, Account, Category } from './types';

export const MOCK_TRANSACTIONS: Transaction[] = [
  {
    id: '1',
    title: '午餐 - 日式拉麵',
    amount: -280,
    date: '2023年10月24日',
    category: '餐飲',
    type: 'expense',
    icon: 'Utensils',
  },
  {
    id: '2',
    title: '專案獎金收入',
    amount: 15000,
    date: '2023年10月23日',
    category: '獎金',
    type: 'income',
    icon: 'Wallet',
  },
  {
    id: '3',
    title: 'Uniqlo 購物',
    amount: -1250,
    date: '2023年10月22日',
    category: '購物',
    type: 'expense',
    icon: 'ShoppingBag',
  },
  {
    id: '4',
    title: '加油站',
    amount: -950,
    date: '2023年10月21日',
    category: '交通',
    type: 'expense',
    icon: 'Car',
  },
];

export const MOCK_ACCOUNTS: Account[] = [
  {
    id: '1',
    name: '現金資產',
    type: 'CASH',
    balance: 45000,
    icon: 'Wallet',
  },
  {
    id: '2',
    name: '薪資帳戶',
    type: 'SALARY',
    balance: 1120000,
    icon: 'Landmark',
  },
  {
    id: '3',
    name: '信用卡應繳',
    type: 'CREDIT',
    balance: 119500,
    icon: 'CreditCard',
  },
];

export const CATEGORIES: Category[] = [
  { id: '1', name: '飲食', icon: 'Utensils', color: 'secondary' },
  { id: '2', name: '交通', icon: 'Car', color: 'secondary' },
  { id: '3', name: '購物', icon: 'ShoppingBag', color: 'secondary' },
  { id: '4', name: '娛樂', icon: 'Gamepad2', color: 'secondary' },
  { id: '5', name: '居家', icon: 'Home', color: 'secondary' },
  { id: '6', name: '醫療', icon: 'Activity', color: 'secondary' },
  { id: '7', name: '教育', icon: 'GraduationCap', color: 'secondary' },
  { id: '8', name: '更多', icon: 'LayoutGrid', color: 'outline' },
];
