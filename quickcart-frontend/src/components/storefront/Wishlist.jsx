import React from 'react';
import { useApp } from '../../context/AppContext';
import { ProductCard } from './ProductCard';
import { Heart } from 'lucide-react';

export const Wishlist = () => {
  const { wishlist, products } = useApp();

  const favoritedProducts = wishlist;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 min-h-screen">
      <div className="flex items-center gap-3 mb-8 border-b border-slate-200 pb-4">
        <div className="w-10 h-10 bg-rose-50 rounded-full flex items-center justify-center text-rose-500">
          <Heart className="w-5 h-5 fill-rose-500 text-rose-500" />
        </div>
        <div>
          <h2 className="text-2xl font-black text-slate-900 leading-none">Your Wishlist</h2>
          <p className="text-sm text-slate-500 mt-1">{favoritedProducts.length} items saved</p>
        </div>
      </div>

      {favoritedProducts.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
          {favoritedProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center text-center py-20 bg-slate-50 rounded-3xl border border-dashed border-slate-200">
          <Heart className="w-12 h-12 text-slate-300 mb-4" />
          <h3 className="text-lg font-bold text-slate-900 mb-2">No items saved yet</h3>
          <p className="text-sm text-slate-500 max-w-sm">
            Keep track of your favorite items by clicking the heart icon on any product.
          </p>
        </div>
      )}
    </div>
  );
};
