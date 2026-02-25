import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function CreateErrandStep1() {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categories = [
    { id: 'grocery', icon: 'shopping_cart', label: 'Grocery Shopping', desc: 'Supermarkets, convenience stores' },
    { id: 'package', icon: 'package_2', label: 'Package Delivery', desc: 'Post office, returns, drop-offs' },
    { id: 'pharmacy', icon: 'medication', label: 'Pharmacy Pickup', desc: 'Prescriptions, OTC meds' },
    { id: 'food', icon: 'restaurant', label: 'Food Takeout', desc: 'Restaurants without delivery' },
    { id: 'laundry', icon: 'dry_cleaning', label: 'Laundry/Dry Cleaning', desc: 'Drop-off or pickup' },
    { id: 'custom', icon: 'construction', label: 'Custom Task', desc: 'Anything else you need' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-background-dark flex flex-col">
      {/* Header */}
      <header className="bg-white dark:bg-surface-dark border-b border-slate-200 dark:border-border-dark px-6 py-4 sticky top-0 z-50">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/user-dashboard" className="p-2 -ml-2 rounded-full hover:bg-slate-100 dark:hover:bg-background-dark transition-colors">
              <span className="material-symbols-outlined">close</span>
            </Link>
            <h1 className="text-xl font-bold">Create New Errand</h1>
          </div>
          <div className="text-sm font-bold text-slate-500">Step 1 of 3</div>
        </div>
      </header>
      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-6">
        <div className="max-w-3xl mx-auto">
          {/* Progress Bar */}
          <div className="flex items-center gap-2 mb-8">
            <div className="h-2 flex-1 bg-primary rounded-full"></div>
            <div className="h-2 flex-1 bg-slate-200 dark:bg-border-dark rounded-full"></div>
            <div className="h-2 flex-1 bg-slate-200 dark:bg-border-dark rounded-full"></div>
          </div>
          <div className="mb-10">
            <h2 className="text-3xl font-black mb-2">What do you need help with?</h2>
            <p className="text-slate-500 dark:text-slate-400">Select a category to help us match you with the right runner.</p>
          </div>
          {/* Category Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`text-left p-6 rounded-2xl border-2 transition-all ${
                  selectedCategory === cat.id
                    ? 'border-primary bg-primary/5 dark:bg-primary/10 shadow-md'
                    : 'border-slate-200 dark:border-border-dark bg-white dark:bg-surface-dark hover:border-primary/30 hover:shadow-sm'
                }`}
              >
                <div className={`size-12 rounded-xl flex items-center justify-center mb-4 ${
                  selectedCategory === cat.id ? 'bg-primary text-white' : 'bg-slate-100 dark:bg-background-dark text-slate-600 dark:text-slate-400'
                }`}>
                  <span className="material-symbols-outlined text-[28px]">{cat.icon}</span>
                </div>
                <h3 className="text-lg font-bold mb-1">{cat.label}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">{cat.desc}</p>
              </button>
            ))}
          </div>
        </div>
      </main>
      {/* Footer Actions */}
      <footer className="bg-white dark:bg-surface-dark border-t border-slate-200 dark:border-border-dark p-6 sticky bottom-0">
        <div className="max-w-3xl mx-auto flex justify-between items-center">
          <button className="px-6 py-3 font-bold text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors">
            Cancel
          </button>
          <button
            onClick={() => navigate('/create-errand/step2')}
            disabled={!selectedCategory}
            className={`px-8 py-3 rounded-xl font-bold flex items-center gap-2 transition-all ${
              selectedCategory
                ? 'bg-primary text-white hover:bg-primary/90 shadow-lg shadow-primary/20 active:scale-95'
                : 'bg-slate-200 dark:bg-border-dark text-slate-400 cursor-not-allowed'
            }`}
          >
            Continue <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
          </button>
        </div>
      </footer>
    </div>
  );
}
