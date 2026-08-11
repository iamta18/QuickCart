import React from 'react';
import { useApp } from '../../context/AppContext';
import { ProductCard } from './ProductCard';
import { SearchX, PackageX, Sparkles } from 'lucide-react';
import { Button } from '../ui/Button';

export const ProductGrid = () => {
  const {
    products,
    searchQuery,
    setSearchQuery,
    selectedCategories,
    setSelectedCategories,
    priceRange,
    inStockOnly,
    sortBy
  } = useApp();

  // Filter products based on search, category selection, price range, in-stock toggle
  let filteredProducts = products.filter((product) => {
    // Search query filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = product.title.toLowerCase().includes(q);
      const matchCategory = product.category.toLowerCase().includes(q);
      const matchSku = product.sku.toLowerCase().includes(q);
      if (!matchTitle && !matchCategory && !matchSku) return false;
    }

    // Category multi-select filter
    if (selectedCategories.length > 0) {
      if (!selectedCategories.includes(product.category)) return false;
    }

    // Price range filter
    if (product.price < priceRange[0] || product.price > priceRange[1]) {
      return false;
    }

    // In stock filter
    if (inStockOnly && product.stock <= 0) {
      return false;
    }

    return true;
  });

  // Sort products
  filteredProducts.sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'newest') return b.id.localeCompare(a.id);
    // default 'popular'
    return b.rating - a.rating || b.reviewsCount - a.reviewsCount;
  });

  return (
    <div className="flex-1 space-y-6">
      {/* Grid Stats Header */}
      <div className="flex items-center justify-between bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <h2 className="text-base font-bold text-slate-900">Product Catalog</h2>
          <p className="text-xs text-slate-500 font-medium">
            Showing <span className="font-bold text-slate-900 font-tabular">{filteredProducts.length}</span> of{' '}
            <span className="font-tabular">{products.length}</span> enterprise items
          </p>
        </div>

        {selectedCategories.length > 0 && (
          <div className="flex items-center gap-1.5 flex-wrap">
            {selectedCategories.map((cat) => (
              <span
                key={cat}
                className="bg-blue-50 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-full border border-blue-200 flex items-center gap-1"
              >
                {cat}
                <button
                  onClick={() =>
                    setSelectedCategories(
                      selectedCategories.filter((c) => c !== cat)
                    )
                  }
                  className="hover:text-blue-900 font-bold ml-1"
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Grid Content */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-4 max-w-md mx-auto my-12">
          <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto text-slate-400">
            <SearchX className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">No Products Found</h3>
          <p className="text-xs text-slate-500">
            We couldn't find any products matching your selected search query or active filter criteria.
          </p>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setSearchQuery('');
              setSelectedCategories([]);
            }}
          >
            Clear Search & Filters
          </Button>
        </div>
      )}
    </div>
  );
};
