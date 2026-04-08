import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Icon } from './Icon';
import { cn } from '../lib/utils';
import { fetchRankings, RankingItem } from '../lib/api';

export const Statistics = () => {
  const [rankings, setRankings] = useState<RankingItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'expense' | 'income'>('expense');

  useEffect(() => {
    fetchRankings()
      .then(setRankings)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const totalExpense = rankings.reduce((s, r) => s + r.amount, 0);
  const now = new Date();

  return (
    <div className="max-w-2xl mx-auto space-y-8 pb-24">
      {/* Month Switcher & Toggle */}
      <section className="flex flex-col gap-8">
        <div className="flex items-center justify-between bg-surface-container-low p-2 rounded-2xl">
          <button className="p-2 hover:bg-surface-container-highest rounded-xl transition-colors">
            <Icon name="ChevronLeft" size={20} />
          </button>
          <div className="text-center">
            <span className="block text-[10px] font-bold text-outline tracking-widest uppercase mb-1">CURRENT MONTH</span>
            <h2 className="text-lg font-bold font-headline">
              {now.getFullYear()}年 {now.getMonth() + 1}月
            </h2>
          </div>
          <button className="p-2 hover:bg-surface-container-highest rounded-xl transition-colors">
            <Icon name="ChevronRight" size={20} />
          </button>
        </div>

        {/* Segmented Control */}
        <div className="flex bg-surface-container p-1 rounded-2xl">
          <button
            onClick={() => setActiveTab('expense')}
            className={cn(
              "flex-1 py-3 px-4 rounded-xl text-sm font-bold transition-all duration-200",
              activeTab === 'expense'
                ? "bg-surface-container-lowest shadow-sm text-primary"
                : "text-on-surface-variant hover:text-on-surface"
            )}
          >
            支出統計
          </button>
          <button
            onClick={() => setActiveTab('income')}
            className={cn(
              "flex-1 py-3 px-4 rounded-xl text-sm font-bold transition-all duration-200",
              activeTab === 'income'
                ? "bg-surface-container-lowest shadow-sm text-primary"
                : "text-on-surface-variant hover:text-on-surface"
            )}
          >
            收入統計
          </button>
        </div>
      </section>

      {/* Main Chart Section */}
      <div className="bg-surface-container-lowest rounded-[2rem] p-8 flex flex-col items-center justify-center relative overflow-hidden shadow-sm">
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
        </div>
        <div className="relative w-64 h-64">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
            <circle cx="50" cy="50" fill="transparent" r="40" stroke="#edeeef" strokeWidth="12" />
            <motion.circle
              cx="50" cy="50" fill="transparent" r="40"
              stroke="#000666" strokeWidth="12"
              strokeDasharray="160 251.2"
              initial={{ strokeDashoffset: 251.2 }}
              animate={{ strokeDashoffset: 0 }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
            />
            <motion.circle
              cx="50" cy="50" fill="transparent" r="40"
              stroke="#006b5f" strokeWidth="12"
              strokeDasharray="40 251.2"
              strokeDashoffset="-160"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            />
            <motion.circle
              cx="50" cy="50" fill="transparent" r="40"
              stroke="#400007" strokeWidth="12"
              strokeDasharray="25 251.2"
              strokeDashoffset="-200"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-xs font-bold text-outline tracking-wider">總支出</span>
            <span className="text-3xl font-extrabold font-headline text-primary mt-1">
              ${loading ? '---' : totalExpense.toLocaleString()}
            </span>
          </div>
        </div>
      </div>

      {/* Expense Ranking List */}
      <section className="space-y-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-bold text-on-surface-variant tracking-wide px-1">支出排行榜</h3>
          <span className="text-xs font-semibold text-primary underline underline-offset-4 cursor-pointer">查看詳情</span>
        </div>

        {loading ? (
          <p className="text-center text-on-surface-variant py-8">載入中...</p>
        ) : rankings.length === 0 ? (
          <p className="text-center text-on-surface-variant py-8">尚無支出紀錄</p>
        ) : (
          rankings.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-surface-container-low p-5 rounded-3xl flex items-center justify-between group hover:bg-surface-container-high transition-colors duration-300"
            >
              <div className="flex items-center gap-4">
                <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center", item.color)}>
                  <Icon
                    name={item.icon}
                    className={cn(item.color === 'bg-surface-container-highest' ? 'text-on-surface-variant' : 'text-white')}
                    size={20}
                  />
                </div>
                <div>
                  <h4 className="font-bold text-on-surface">{item.label}</h4>
                  <div className="flex items-center gap-2 mt-1">
                    <span className={cn(
                      "text-xs font-semibold px-2 py-0.5 rounded-full",
                      idx === 0 ? "bg-secondary-container text-on-secondary-container" : "bg-surface-container-highest text-on-surface-variant"
                    )}>
                      {item.percentage}
                    </span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-bold font-headline text-lg">${item.amount.toLocaleString()}</div>
                <div className="text-[10px] text-outline font-medium tracking-tighter">
                  {now.toLocaleString('en-US', { month: 'long' }).toUpperCase()} {now.getFullYear()}
                </div>
              </div>
            </motion.div>
          ))
        )}
      </section>
    </div>
  );
};
