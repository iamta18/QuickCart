import React, { useEffect, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ProductCard } from './ProductCard';
import { LayoutGrid, Frown } from 'lucide-react';
import { api } from '../../api';

export const CategoryPage = ({ categoryName }) => {
  const { addToast } = useApp();
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchCategoryProducts = async () => {
      setIsLoading(true);
      try {
        const results = await api.searchProducts(categoryName);
        setProducts(results);
      } catch (error) {
        addToast("Failed to load category", "error");
      } finally {
        setIsLoading(false);
      }
    };
    if (categoryName) {
      fetchCategoryProducts();
    }
  }, [categoryName]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 min-h-screen">
      <div className="flex items-center gap-3 mb-8 border-b border-slate-200 pb-4">
        <div className="w-10 h-10 bg-teal-50 rounded-full flex items-center justify-center text-teal-600">
          <LayoutGrid className="w-5 h-5 text-teal-600" />
        </div>
        <div>
          <h2 className="text-2xl font-black text-slate-900 leading-none">{categoryName}</h2>
          <p className="text-sm text-slate-500 mt-1">
            {isLoading ? 'Loading...' : `${products.length} products available`}
          </p>
        </div>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600"></div>
        </div>
      ) : products.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center text-center py-20 bg-slate-50 rounded-3xl border border-dashed border-slate-200">
          <Frown className="w-12 h-12 text-slate-300 mb-4" />
          <h3 className="text-lg font-bold text-slate-900 mb-2">No products found</h3>
          <p className="text-sm text-slate-500 max-w-sm">
            Check back later for new arrivals in {categoryName}.
          </p>
        </div>
      )}
    </div>
  );
};
