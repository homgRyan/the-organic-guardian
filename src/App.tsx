import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Icon } from './components/Icon';
import { Navigation } from './components/Navigation';
import { Dashboard } from './components/Dashboard';
import { Accounts } from './components/Accounts';
import { AddTransaction } from './components/AddTransaction';
import { Statistics } from './components/Statistics';
import { cn } from './lib/utils';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <Dashboard />;
      case 'stats':
        return <Statistics />;
      case 'add':
        return <AddTransaction onSuccess={() => setActiveTab('home')} />;
      case 'accounts':
      case 'settings':
        return <Accounts />;
      default:
        return <Dashboard />;
    }
  };

  const getTitle = () => {
    switch (activeTab) {
      case 'home': return '財務總覽';
      case 'stats': return '統計報表';
      case 'add': return '新增交易';
      case 'accounts': return '帳戶總覽';
      case 'settings': return '偏好設定';
      default: return '財務總覽';
    }
  };

  return (
    <div className="min-h-screen bg-surface flex flex-col">
      {/* Top AppBar */}
      <header className="bg-white/80 backdrop-blur-xl sticky top-0 z-50 shadow-[0_8px_32px_rgba(25,28,29,0.06)]">
        <div className="max-w-4xl mx-auto flex justify-between items-center px-6 py-4 w-full">
          <div className="flex items-center gap-3">
            {activeTab === 'add' ? (
              <button
                onClick={() => setActiveTab('home')}
                className="p-2 hover:bg-surface-container-low rounded-full transition-transform active:scale-90"
              >
                <Icon name="ArrowLeft" className="text-primary" />
              </button>
            ) : (
              <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary/10">
                <img
                  alt="User Profile"
                  className="w-full h-full object-cover"
                  src="https://picsum.photos/seed/user/200/200"
                  referrerPolicy="no-referrer"
                />
              </div>
            )}
            <h1 className="text-xl font-headline font-extrabold text-primary tracking-tight">
              {getTitle()}
            </h1>
          </div>
          <div className="flex items-center gap-2">
            {activeTab === 'add' && (
              <button className="p-2 text-outline hover:text-primary transition-colors">
                <Icon name="HelpCircle" size={24} />
              </button>
            )}
            <button className="p-2 text-primary hover:bg-surface-container-low rounded-full transition-all active:scale-95">
              <Icon name="Bell" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-4xl mx-auto w-full px-6 py-8 overflow-x-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Floating Action Button (Only on Home) */}
      {activeTab === 'home' && (
        <motion.button
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setActiveTab('add')}
          className="fixed bottom-24 right-6 w-16 h-16 bg-gradient-to-br from-primary to-primary-container text-white rounded-full shadow-2xl flex items-center justify-center z-50"
        >
          <Icon name="Plus" size={32} />
        </motion.button>
      )}

      {/* Bottom Navigation */}
      <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}

