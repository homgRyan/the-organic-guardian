import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Icon } from './Icon';
import { cn } from '../lib/utils';
import { fetchAccounts, Account } from '../lib/api';

export const Accounts = () => {
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAccounts()
      .then(setAccounts)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const totalBalance = accounts.reduce((sum, a) => {
    return a.type === 'CREDIT' ? sum - a.balance : sum + a.balance;
  }, 0);

  return (
    <div className="space-y-10 pb-24">
      <section>
        <div className="flex items-end justify-between mb-6">
          <div>
            <span className="font-headline text-xs font-bold tracking-widest text-outline uppercase">Total Balance</span>
            <h2 className="font-headline text-4xl font-extrabold text-primary tracking-tight mt-1">
              NT$ {loading ? '---' : totalBalance.toLocaleString()}
            </h2>
          </div>
          <div className="bg-secondary-container px-3 py-1 rounded-full flex items-center gap-1">
            <Icon name="TrendingUp" className="text-on-secondary-container" size={14} />
            <span className="text-[11px] font-bold text-on-secondary-container font-headline">+2.4%</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {loading ? (
            <p className="text-center text-on-surface-variant col-span-3 py-8">載入中...</p>
          ) : (
            accounts.map((account) => (
              <motion.div
                key={account.id}
                whileHover={{ y: -4 }}
                className="bg-surface-container-lowest p-6 rounded-3xl border border-transparent hover:border-primary/10 transition-all group shadow-sm"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className={cn(
                    "p-2 rounded-xl",
                    account.type === 'CASH' ? "bg-primary/5 text-primary" :
                      account.type === 'SALARY' ? "bg-secondary/5 text-secondary" :
                        "bg-tertiary/5 text-tertiary"
                  )}>
                    <Icon name={account.icon} size={20} />
                  </div>
                  <span className="text-xs font-bold text-outline">{account.type}</span>
                </div>
                <div className="space-y-1">
                  <p className="text-on-surface-variant font-medium text-sm">{account.name}</p>
                  <p className={cn(
                    "font-headline text-xl font-bold",
                    account.type === 'CREDIT' ? "text-tertiary" : "text-on-surface"
                  )}>
                    NT$ {account.balance.toLocaleString()}
                  </p>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="font-headline text-lg font-bold text-on-surface px-1">偏好設定</h3>
        <div className="bg-surface-container-low rounded-3xl overflow-hidden">
          <div className="divide-y divide-white/40">
            {[
              { label: '類別管理', sub: '自定義收支分類標籤', icon: 'LayoutGrid' },
              { label: '預算設置', sub: '設定每月支出限額與提醒', icon: 'PiggyBank' },
              { label: '定期記帳', sub: '自動建立週期性收支項目', icon: 'Repeat' },
              { label: '匯出資料', sub: '支援 CSV 與 PDF 格式匯出', icon: 'Share' },
              { label: 'App 主題設定', sub: '切換深色模式與品牌色', icon: 'Palette', badge: 'Light' },
            ].map((item, idx) => (
              <button
                key={idx}
                className="w-full flex items-center justify-between p-5 hover:bg-surface-container-high transition-colors active:scale-[0.99] duration-200"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-primary shadow-sm">
                    <Icon name={item.icon} size={20} />
                  </div>
                  <div className="text-left">
                    <p className="font-bold text-on-surface">{item.label}</p>
                    <p className="text-xs text-on-surface-variant">{item.sub}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {item.badge && (
                    <span className="text-xs font-bold text-primary px-2 py-0.5 bg-primary-fixed rounded">
                      {item.badge}
                    </span>
                  )}
                  <Icon name="ChevronRight" className="text-outline" size={20} />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="pt-4 flex flex-col items-center justify-center space-y-2 opacity-50">
        <p className="font-headline text-sm font-bold text-primary">Fiscal Sanctuary</p>
        <p className="text-[10px] tracking-widest text-outline uppercase">Version 2.4.0 • Secure Encryption</p>
      </div>
    </div>
  );
};
