import React from 'react';

const categories = [
  { name: 'Electronics', icon: '💻', bg: 'bg-teal-50' },
  { name: 'Fashion', icon: '👗', bg: 'bg-rose-50' },
  { name: 'Grocery', icon: '🛒', bg: 'bg-amber-50' },
  { name: 'Sports', icon: '🏀', bg: 'bg-emerald-50' },
  { name: 'Books', icon: '📚', bg: 'bg-blue-50' },
  { name: 'Toys', icon: '🧸', bg: 'bg-orange-50' }
];

export const QuickCategories = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h2 className="text-2xl font-black text-slate-900 mb-6">Quick Categories</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {categories.map((cat, idx) => (
          <button 
            key={idx}
            className={`${cat.bg} rounded-3xl p-6 flex flex-col items-center justify-center gap-4 hover:shadow-md hover:scale-[1.02] transition-all cursor-pointer`}
          >
            <span className="text-4xl">{cat.icon}</span>
            <span className="text-sm font-bold text-slate-800">{cat.name}</span>
          </button>
        ))}
      </div>
    </section>
  );
};
