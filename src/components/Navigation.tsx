import React from 'react';
import { motion } from 'motion/react';
import { Icon } from './Icon';
import { cn } from '../lib/utils';

interface NavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const TABS = [
  { id: 'home', label: '首頁', icon: 'Home' },
  { id: 'stats', label: '統計', icon: 'BarChart3' },
  { id: 'add', label: '新增', icon: 'PlusCircle' },
  { id: 'accounts', label: '帳戶', icon: 'Wallet' },
  { id: 'settings', label: '設定', icon: 'Settings' },
];

export const Navigation = ({ activeTab, onTabChange }: NavigationProps) => {
  return (
    <nav className="fixed bottom-0 w-full z-50 pb-safe bg-white/80 backdrop-blur-xl shadow-[0_-8px_32px_rgba(25,28,29,0.06)]">
      <div className="flex justify-around items-center w-full px-2 py-3">
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={cn(
                "flex flex-col items-center justify-center px-4 py-1 transition-all active:scale-90 duration-150",
                isActive 
                  ? "text-secondary bg-secondary/10 rounded-2xl" 
                  : "text-outline hover:text-primary"
              )}
            >
              <Icon 
                name={tab.icon} 
                className={cn("mb-1", isActive && "fill-current")} 
                size={isActive && tab.id === 'add' ? 28 : 24}
              />
              <span className="font-headline text-[11px] font-semibold leading-[1.5]">
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
