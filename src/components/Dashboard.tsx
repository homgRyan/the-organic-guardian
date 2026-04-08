import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Icon } from './Icon';
import { cn } from '../lib/utils';
import { fetchTransactions, fetchSummary, Transaction, DashboardSummary } from '../lib/api';

export const Dashboard = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([fetchTransactions(4), fetchSummary()])
      .then(([txs, sum]) => {
        setTransactions(txs);
        setSummary(sum);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const usedPercent = summary
    ? Math.round(((summary.total_budget - summary.remaining_budget) / summary.total_budget) * 100)
    : 0;

  return (
    <div className="space-y-8 pb-24">
      {/* Hero Section: Budget Progress */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary to-primary-container p-8 rounded-3xl shadow-lg text-white">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-20 -mt-20 blur-3xl"></div>
        <div className="relative z-10">
          <p className="text-white/70 font-headline text-xs tracking-widest uppercase mb-2">本月剩餘預算</p>
          <div className="flex items-baseline gap-2 mb-6">
            <span className="font-headline text-5xl font-extrabold">
              ${loading ? '---' : (summary?.remaining_budget ?? 0).toLocaleString()}
            </span>
            <span className="text-white/60 font-sans">
              / ${(summary?.total_budget ?? 45000).toLocaleString()}
            </span>
          </div>
          <div className="space-y-3">
            <div className="h-3 w-full bg-white/20 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${usedPercent}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="h-full bg-secondary-container rounded-full shadow-[0_0_12px_rgba(141,245,228,0.5)]"
              />
            </div>
            <div className="flex justify-between items-center text-sm font-medium">
              <span>已使用 {usedPercent}%</span>
              <span>剩餘 {new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0).getDate() - new Date().getDate()} 天</span>
            </div>
          </div>
        </div>
      </section>

      {/* Income & Expense Overview */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-surface-container-low p-6 rounded-3xl space-y-4">
          <div className="flex items-center gap-3">
            <div className="bg-secondary-container/30 p-2 rounded-xl">
              <Icon name="TrendingUp" className="text-secondary" />
            </div>
            <span className="font-bold text-on-surface/80">本月收入</span>
          </div>
          <div>
            <h3 className="text-3xl font-headline font-bold text-secondary">
              ${loading ? '---' : (summary?.monthly_income ?? 0).toLocaleString()}
            </h3>
            <p className="text-on-surface-variant text-sm mt-1">
              {summary?.income_growth ? `比上月增加 ${summary.income_growth}%` : '載入中...'}
            </p>
          </div>
          <div className="pt-2">
            <div className="inline-flex items-center px-3 py-1 bg-secondary-container text-on-secondary-container text-xs font-bold rounded-full">
              收入良好
            </div>
          </div>
        </div>

        <div className="bg-surface-container-low p-6 rounded-3xl space-y-4">
          <div className="flex items-center gap-3">
            <div className="bg-tertiary-fixed/30 p-2 rounded-xl">
              <Icon name="TrendingDown" className="text-on-tertiary-fixed-variant" />
            </div>
            <span className="font-bold text-on-surface/80">本月支出</span>
          </div>
          <div>
            <h3 className="text-3xl font-headline font-bold text-on-tertiary-fixed-variant">
              ${loading ? '---' : (summary?.monthly_expense ?? 0).toLocaleString()}
            </h3>
            <p className="text-on-surface-variant text-sm mt-1">控制在預算範圍內</p>
          </div>
          <div className="pt-2">
            <div className="inline-flex items-center px-3 py-1 bg-tertiary-fixed text-on-tertiary-fixed-variant text-xs font-bold rounded-full">
              支出正常
            </div>
          </div>
        </div>
      </section>

      {/* Recent Transactions */}
      <section className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-extrabold text-primary font-headline">最近交易</h2>
          <button className="text-primary font-semibold text-sm hover:underline">查看全部</button>
        </div>
        <div className="space-y-4">
          {loading ? (
            <p className="text-center text-on-surface-variant py-8">載入中...</p>
          ) : transactions.length === 0 ? (
            <p className="text-center text-on-surface-variant py-8">尚無交易紀錄</p>
          ) : (
            transactions.map((tx) => (
              <motion.div
                key={tx.id}
                whileHover={{ scale: 1.01 }}
                className="group bg-surface-container-lowest p-5 rounded-2xl flex items-center justify-between transition-all hover:shadow-[0_8px_32px_rgba(25,28,29,0.04)]"
              >
                <div className="flex items-center gap-4">
                  <div className={cn(
                    "w-12 h-12 rounded-full flex items-center justify-center",
                    tx.type === 'income' ? "bg-secondary/10 text-secondary" : "bg-primary/10 text-primary"
                  )}>
                    <Icon name={tx.icon} size={20} />
                  </div>
                  <div>
                    <p className="font-bold text-on-surface">{tx.title}</p>
                    <p className="text-on-surface-variant text-xs mt-0.5">{tx.date} · {tx.category}</p>
                  </div>
                </div>
                <span className={cn(
                  "font-headline font-bold text-lg",
                  tx.type === 'income' ? "text-secondary" : "text-on-tertiary-fixed-variant"
                )}>
                  {tx.amount > 0 ? '+' : ''}{tx.amount.toLocaleString()}
                </span>
              </motion.div>
            ))
          )}
        </div>
      </section>
    </div>
  );
};
