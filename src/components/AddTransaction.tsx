import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Icon } from './Icon';
import { CATEGORIES } from '../constants';
import { cn } from '../lib/utils';
import { createTransaction } from '../lib/api';

interface AddTransactionProps {
  onSuccess?: () => void;
}

export const AddTransaction = ({ onSuccess }: AddTransactionProps) => {
  const [amount, setAmount] = useState('');
  const [title, setTitle] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedCategory, setSelectedCategory] = useState('2');
  const [note, setNote] = useState('');
  const [type, setType] = useState<'expense' | 'income'>('expense');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const selectedCat = CATEGORIES.find(c => c.id === selectedCategory);

  const handleSubmit = async () => {
    if (!amount || !title) {
      setError('請填寫金額與名稱');
      return;
    }
    setError('');
    setSubmitting(true);

    // 日期格式轉換：2023-10-27 → 2023年10月27日
    const [y, m, d] = date.split('-');
    const formattedDate = `${y}年${parseInt(m)}月${parseInt(d)}日`;

    try {
      await createTransaction({
        title: title || note || '新交易',
        amount: type === 'expense' ? -Math.abs(Number(amount)) : Math.abs(Number(amount)),
        date: formattedDate,
        category: selectedCat?.name ?? '其他',
        type,
        icon: selectedCat?.icon ?? 'MoreHorizontal',
      });
      onSuccess?.();
    } catch (e) {
      setError('儲存失敗，請確認後端是否正常運作');
      console.error(e);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-md mx-auto space-y-8 pb-32">
      {/* Type Toggle */}
      <div className="flex bg-surface-container p-1 rounded-2xl">
        <button
          onClick={() => setType('expense')}
          className={cn(
            "flex-1 py-3 px-4 rounded-xl text-sm font-bold transition-all duration-200",
            type === 'expense' ? "bg-surface-container-lowest shadow-sm text-primary" : "text-on-surface-variant"
          )}
        >
          支出
        </button>
        <button
          onClick={() => setType('income')}
          className={cn(
            "flex-1 py-3 px-4 rounded-xl text-sm font-bold transition-all duration-200",
            type === 'income' ? "bg-surface-container-lowest shadow-sm text-secondary" : "text-on-surface-variant"
          )}
        >
          收入
        </button>
      </div>

      {/* Amount Input Area (Hero) */}
      <section className="space-y-2">
        <label className="text-xs font-bold uppercase tracking-widest text-outline ml-1">輸入金額</label>
        <div className="relative group">
          <div className="absolute inset-0 bg-primary/5 rounded-3xl blur-xl group-focus-within:bg-primary/10 transition-all"></div>
          <div className="relative flex items-baseline justify-center gap-2 p-8 bg-surface-container-lowest rounded-3xl shadow-sm">
            <span className="text-3xl font-headline font-bold text-primary">$</span>
            <input
              autoFocus
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full bg-transparent border-none focus:ring-0 text-5xl font-headline font-extrabold text-primary text-center placeholder:text-primary/20"
              placeholder="0.00"
              type="number"
            />
          </div>
        </div>
      </section>

      {/* Form Grid */}
      <div className="space-y-6">
        {/* Title Input */}
        <div className="bg-surface-container-low p-4 rounded-2xl space-y-1">
          <label className="text-[10px] font-bold text-outline uppercase tracking-wider">名稱</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="bg-transparent border-none p-0 text-sm focus:ring-0 w-full font-semibold"
            placeholder="輸入交易名稱..."
          />
        </div>

        {/* Date & Account Selection Row */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-surface-container-low p-4 rounded-2xl space-y-1">
            <label className="text-[10px] font-bold text-outline uppercase tracking-wider">日期</label>
            <div className="flex items-center gap-2 text-on-surface font-semibold">
              <input
                className="bg-transparent border-none p-0 text-sm focus:ring-0 w-full font-headline"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>
          </div>
          <div className="bg-surface-container-low p-4 rounded-2xl space-y-1">
            <label className="text-[10px] font-bold text-outline uppercase tracking-wider">帳戶</label>
            <select className="bg-transparent border-none p-0 text-sm focus:ring-0 font-semibold w-full appearance-none">
              <option>現金</option>
              <option>銀行卡</option>
              <option>信用卡</option>
            </select>
          </div>
        </div>

        {/* Category Grid */}
        <section className="space-y-4">
          <div className="flex justify-between items-center px-1">
            <h2 className="text-sm font-bold text-on-surface">交易類別</h2>
          </div>
          <div className="grid grid-cols-4 gap-3">
            {CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={cn(
                    "flex flex-col items-center justify-center gap-2 p-4 rounded-2xl transition-all active:scale-90",
                    isActive
                      ? "bg-secondary-container/30 border-2 border-secondary/20"
                      : "bg-surface-container-low hover:bg-secondary-container/10"
                  )}
                >
                  <div className={cn(
                    "w-12 h-12 flex items-center justify-center rounded-full shadow-sm",
                    isActive ? "bg-secondary text-white shadow-md" : "bg-white text-secondary"
                  )}>
                    <Icon name={cat.icon} size={20} />
                  </div>
                  <span className={cn(
                    "text-xs",
                    isActive ? "font-bold text-on-secondary-container" : "font-medium text-on-surface"
                  )}>
                    {cat.name}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Note Input */}
        <section className="space-y-2">
          <label className="text-sm font-bold text-on-surface px-1">備註</label>
          <div className="bg-surface-container-low rounded-3xl p-4 flex items-start gap-3 focus-within:bg-surface-container-high transition-colors">
            <Icon name="MoreHorizontal" className="text-outline mt-1" size={20} />
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="w-full bg-transparent border-none focus:ring-0 text-sm p-0 min-h-[80px] resize-none text-on-surface-variant"
              placeholder="點擊輸入交易說明..."
            />
          </div>
        </section>

        {error && (
          <p className="text-sm text-red-500 text-center">{error}</p>
        )}
      </div>

      {/* Fixed Bottom Action */}
      <div className="fixed bottom-24 left-0 w-full px-6 py-4 z-50">
        <div className="max-w-md mx-auto">
          <button
            onClick={handleSubmit}
            disabled={submitting}
            className="w-full bg-gradient-to-r from-primary to-primary-container text-white py-4 rounded-2xl font-headline font-bold text-lg shadow-[0_12px_24px_rgba(0,6,102,0.15)] active:scale-95 transition-all flex items-center justify-center gap-2 disabled:opacity-60"
          >
            <Icon name="CheckCircle2" className="fill-current" size={20} />
            {submitting ? '儲存中...' : '儲存交易'}
          </button>
        </div>
      </div>
    </div>
  );
};
