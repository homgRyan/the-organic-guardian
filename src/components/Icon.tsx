import React from 'react';
import { 
  Home, 
  BarChart3, 
  PlusCircle, 
  Wallet, 
  Settings,
  Bell,
  Utensils,
  TrendingUp,
  TrendingDown,
  ShoppingBag,
  Car,
  Plus,
  Landmark,
  CreditCard,
  LayoutGrid,
  PiggyBank,
  Repeat,
  Share,
  Palette,
  ChevronRight,
  ChevronLeft,
  ArrowLeft,
  HelpCircle,
  Gamepad2,
  Activity,
  GraduationCap,
  CheckCircle2,
  MoreHorizontal
} from 'lucide-react';
import { cn } from '../lib/utils';

export const Icons = {
  Home,
  BarChart3,
  PlusCircle,
  Wallet,
  Settings,
  Bell,
  Utensils,
  TrendingUp,
  TrendingDown,
  ShoppingBag,
  Car,
  Plus,
  Landmark,
  CreditCard,
  LayoutGrid,
  PiggyBank,
  Repeat,
  Share,
  Palette,
  ChevronRight,
  ChevronLeft,
  ArrowLeft,
  HelpCircle,
  Gamepad2,
  Activity,
  GraduationCap,
  CheckCircle2,
  MoreHorizontal
};

export type IconName = keyof typeof Icons;

interface IconProps {
  name: string;
  className?: string;
  strokeWidth?: number;
  size?: number;
}

export const Icon = ({ name, className, strokeWidth = 2, size = 24 }: IconProps) => {
  const LucideIcon = Icons[name as IconName] || HelpCircle;
  return <LucideIcon className={className} strokeWidth={strokeWidth} size={size} />;
};
