import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Filter, RotateCcw, Check, ArrowUpDown, X, SlidersHorizontal } from 'lucide-react';
import { Button } from '../ui/Button';

export const FilterSidebar = () => {
  const {
    products,
    categories,
    selectedCategories,
    setSelectedCategories,
    priceRange,
    setPriceRange,
    inStockOnly,
    setInStockOnly,
    sortBy,
    setSortBy
  } = useApp();

  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  const activeFiltersCount =
    selectedCategories.length + (inStockOnly ? 1 : 0) + (priceRange[1] < 500 ? 1 : 0);

  const handleCategoryToggle = (categoryName) => {
    if (selectedCategories.includes(categoryName)) {
      setSelectedCategories(
        selectedCategories.filter((c) => c !== categoryName)
      );
    } else {
      setSelectedCategories([...selectedCategories, categoryName]);
    }
  };

  const handleResetFilters = () => {
    setSelectedCategories([]);
    setPriceRange([0, 500]);
    setInStockOnly(false);
    setSortBy('popular');
  };

  const getCategoryCount = (catName) => {
    if (catName === 'All Categories') return products.length;
    return products.filter((p) => p.category === catName).length;
  };

  const FilterContent = () => (
    <div className="space-y-6">
      {/* Sorting Control */}
      <div className="space-y-2">
        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
          <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
          Sort Catalog
        </label>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="w-full text-xs font-semibold bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
        >
          <option value="popular">Popularity (High to Low)</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="newest">Newest Arrivals</option>
        </select>
      </div>

      {/* Category Multi-Select Checkboxes */}
      <div className="space-y-3">
        <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
          Categories
        </h4>
        <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
          {categories
            .filter((cat) => cat !== 'All Categories')
            .map((cat) => {
              const checked = selectedCategories.includes(cat);
              const count = getCategoryCount(cat);

              return (
                <label
                  key={cat}
                  onClick={() => handleCategoryToggle(cat)}
                  className="flex items-center justify-between p-2 rounded-lg hover:bg-slate-50 cursor-pointer transition-colors group"
                >
                  <div className="flex items-center gap-2.5">
                    <div
                      className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${
                        checked
                          ? 'bg-blue-600 border-blue-600 text-white'
                          : 'border-slate-300 bg-white group-hover:border-slate-400'
                      }`}
                    >
                      {checked && <Check className="w-3 h-3 stroke-[3]" />}
                    </div>
                    <span className="text-xs font-medium text-slate-800">
                      {cat}
                    </span>
                  </div>
                  <span className="text-[11px] font-semibold text-slate-400 font-tabular bg-slate-100 px-1.5 py-0.5 rounded">
                    {count}
                  </span>
                </label>
              );
            })}
        </div>
      </div>

      {/* Price Range Slider */}
      <div className="space-y-3 pt-2 border-t border-slate-100">
        <div className="flex items-center justify-between">
          <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
            Price Range
          </h4>
          <span className="text-xs font-bold text-blue-600 font-tabular">
            ${priceRange[0]} - ${priceRange[1]}
          </span>
        </div>
        <input
          type="range"
          min="0"
          max="500"
          step="10"
          value={priceRange[1]}
          onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
          className="w-full accent-blue-600 cursor-pointer"
        />
        <div className="flex items-center justify-between text-[11px] text-slate-400 font-medium font-tabular">
          <span>$0</span>
          <span>$250</span>
          <span>$500</span>
        </div>
      </div>

      {/* In-Stock Toggle Switch */}
      <div className="pt-2 border-t border-slate-100">
        <label className="flex items-center justify-between cursor-pointer group">
          <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
            In-Stock Items Only
          </span>
          <div
            onClick={() => setInStockOnly(!inStockOnly)}
            className={`w-10 h-6 rounded-full transition-colors relative p-0.5 ${
              inStockOnly ? 'bg-emerald-600' : 'bg-slate-300'
            }`}
          >
            <div
              className={`w-5 h-5 rounded-full bg-white shadow-md transform transition-transform ${
                inStockOnly ? 'translate-x-4' : 'translate-x-0'
              }`}
            />
          </div>
        </label>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile / Tablet Filter Action Bar (< lg) */}
      <div className="lg:hidden w-full flex items-center justify-between bg-white p-3.5 rounded-2xl border border-slate-200 shadow-xs mb-4">
        <button
          onClick={() => setIsMobileFilterOpen(true)}
          className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold shadow-sm"
        >
          <SlidersHorizontal className="w-4 h-4 text-blue-400" />
          <span>Filters & Sorting</span>
          {activeFiltersCount > 0 && (
            <span className="bg-blue-600 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-black">
              {activeFiltersCount}
            </span>
          )}
        </button>

        <button
          onClick={handleResetFilters}
          className="text-xs text-slate-500 hover:text-blue-600 font-semibold flex items-center gap-1"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset All
        </button>
      </div>

      {/* Mobile Slide-Over Filter Drawer Modal */}
      {isMobileFilterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden overflow-hidden">
          <div
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs animate-fade-in"
            onClick={() => setIsMobileFilterOpen(false)}
          />
          <div className="fixed inset-y-0 left-0 max-w-xs w-full bg-white shadow-2xl z-50 flex flex-col animate-slide-in">
            <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
                <Filter className="w-4 h-4 text-blue-600" />
                <span>Filters & Options</span>
              </div>
              <button
                onClick={() => setIsMobileFilterOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 flex-1 overflow-y-auto">
              <FilterContent />
            </div>
            <div className="p-4 border-t border-slate-100 bg-white">
              <Button
                variant="primary"
                className="w-full"
                onClick={() => setIsMobileFilterOpen(false)}
              >
                Apply Filters
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Desktop Sticky Sidebar (>= lg) */}
      <aside className="hidden lg:block w-64 bg-white rounded-2xl border border-slate-200 p-5 shadow-xs sticky top-24 self-start space-y-6 shrink-0">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2 text-slate-900 font-bold text-base">
            <Filter className="w-4 h-4 text-blue-600" />
            <span>Filters</span>
          </div>
          <button
            onClick={handleResetFilters}
            className="text-xs text-slate-500 hover:text-blue-600 font-medium flex items-center gap-1 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>

        <FilterContent />
      </aside>
    </>
  );
};
