import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import {
  ShoppingBag,
  Search,
  User,
  LogOut,
  LayoutDashboard,
  Store,
  ChevronDown,
  Sparkles,
  X
} from 'lucide-react';
import { Button } from '../ui/Button';

export const Navbar = () => {
  const {
    view,
    setView,
    products,
    cartItemsCount,
    setIsCartOpen,
    setIsAuthModalOpen,
    setSelectedProductDetail,
    searchQuery,
    setSearchQuery,
    selectedCategories,
    setSelectedCategories,
    categories,
    user,
    isLoggedIn,
    logout
  } = useApp();

  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const searchRef = useRef(null);

  // Filter autocomplete suggestions
  const searchSuggestions = searchQuery.trim()
    ? products
        .filter(
          (p) =>
            p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.category.toLowerCase().includes(searchQuery.toLowerCase())
        )
        .slice(0, 5)
    : [];

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setIsSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-slate-900 text-white border-b border-slate-800 shadow-md">
      {/* Top Notification Bar */}
      <div className="bg-gradient-to-r from-blue-700 via-indigo-700 to-blue-600 px-3 py-1 text-center text-[11px] sm:text-xs font-medium text-white flex items-center justify-center gap-2">
        <Sparkles className="w-3.5 h-3.5 shrink-0" />
        <span className="truncate">Enterprise Storefront • Free Shipping on orders over $100</span>
      </div>

      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-2 sm:gap-4">
          
          {/* Logo Brand */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => {
                setView('storefront');
                setSearchQuery('');
                setSelectedCategories([]);
              }}
              className="flex items-center gap-2 text-left group focus:outline-none"
            >
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold text-lg sm:text-xl shadow-lg shadow-blue-500/30 group-hover:scale-105 transition-transform">
                N
              </div>
              <div className="hidden min-[400px]:block">
                <span className="text-base sm:text-lg font-black tracking-tight text-white block leading-none">
                  NEXUS<span className="text-blue-500">CART</span>
                </span>
                <span className="text-[9px] sm:text-[10px] text-slate-400 font-medium uppercase tracking-widest block mt-0.5">
                  Enterprise Suite
                </span>
              </div>
            </button>
          </div>

          {/* Global Search with Instant Autocomplete */}
          <div className="flex-1 max-w-xl relative" ref={searchRef}>
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
                placeholder="Search products, SKU, category..."
                className="w-full bg-slate-800/90 text-xs sm:text-sm text-white placeholder-slate-400 pl-9 sm:pl-10 pr-8 py-2 rounded-xl border border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Autocomplete Dropdown Popup */}
            {isSearchFocused && searchSuggestions.length > 0 && (
              <div className="absolute left-0 right-0 top-full mt-2 bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden z-50 text-slate-900 animate-fade-in">
                <div className="px-3 py-2 bg-slate-50 border-b border-slate-100 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                  Suggested Products ({searchSuggestions.length})
                </div>
                <div className="divide-y divide-slate-100 max-h-72 overflow-y-auto">
                  {searchSuggestions.map((prod) => (
                    <div
                      key={prod.id}
                      onClick={() => {
                        setSelectedProductDetail(prod);
                        setIsSearchFocused(false);
                      }}
                      className="flex items-center gap-3 p-2.5 hover:bg-slate-50 cursor-pointer transition-colors"
                    >
                      <img
                        src={prod.image}
                        alt={prod.title}
                        className="w-9 h-9 rounded-lg object-cover bg-slate-100 shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-slate-900 truncate">
                          {prod.title}
                        </p>
                        <p className="text-[11px] text-slate-500 font-medium">
                          {prod.category} • SKU: {prod.sku}
                        </p>
                      </div>
                      <span className="text-xs font-bold text-slate-900 font-tabular">
                        ${prod.price.toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Action Bar */}
          <div className="flex items-center gap-1.5 sm:gap-3">
            
            {/* View Switcher Toggle (Storefront vs Admin) */}
            <button
              onClick={() => setView(view === 'storefront' ? 'admin' : 'storefront')}
              className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold transition-all hover:text-white"
              title="Toggle Storefront / Admin Console"
            >
              {view === 'storefront' ? (
                <>
                  <LayoutDashboard className="w-4 h-4 text-blue-400 shrink-0" />
                  <span className="hidden md:inline-block">Admin Console</span>
                </>
              ) : (
                <>
                  <Store className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span className="hidden md:inline-block">Storefront View</span>
                </>
              )}
            </button>

            {/* Cart Trigger Button */}
            {view === 'storefront' && (
              <button
                onClick={() => setIsCartOpen(true)}
                className="relative p-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-xl transition-colors focus:outline-none"
                aria-label="Open Shopping Cart"
              >
                <ShoppingBag className="w-5 h-5 sm:w-6 sm:h-6" />
                {cartItemsCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-[10px] font-extrabold w-4 h-4 sm:w-5 sm:h-5 rounded-full flex items-center justify-center shadow-lg border-2 border-slate-900 animate-pulse">
                    {cartItemsCount}
                  </span>
                )}
              </button>
            )}

            {/* Auth Login / User Dropdown */}
            {isLoggedIn && user ? (
              <div className="relative">
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="flex items-center gap-1.5 p-1 rounded-xl hover:bg-slate-800 transition-colors focus:outline-none"
                >
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg object-cover ring-2 ring-blue-500/50"
                  />
                  <span className="hidden lg:inline-block text-xs font-semibold text-slate-200">
                    {user.name}
                  </span>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400 hidden lg:inline-block" />
                </button>

                {isUserMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-2xl border border-slate-200 py-1 text-slate-900 z-50 animate-fade-in">
                    <div className="px-4 py-2 border-b border-slate-100">
                      <p className="text-xs font-bold text-slate-900">{user.name}</p>
                      <p className="text-[11px] text-slate-500 truncate">{user.email}</p>
                    </div>
                    <button
                      onClick={() => {
                        setView(view === 'storefront' ? 'admin' : 'storefront');
                        setIsUserMenuOpen(false);
                      }}
                      className="w-full text-left px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                    >
                      <LayoutDashboard className="w-4 h-4 text-slate-400" />
                      {view === 'storefront' ? 'Admin Dashboard' : 'Storefront View'}
                    </button>
                    <button
                      onClick={() => {
                        logout();
                        setIsUserMenuOpen(false);
                      }}
                      className="w-full text-left px-4 py-2 text-xs font-medium text-rose-600 hover:bg-rose-50 flex items-center gap-2 border-t border-slate-100"
                    >
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Button
                variant="primary"
                size="sm"
                icon={User}
                onClick={() => setIsAuthModalOpen(true)}
              >
                Sign In
              </Button>
            )}

          </div>

        </div>

        {/* Category Pills Menu (Storefront View) */}
        {view === 'storefront' && (
          <div className="flex items-center gap-2 py-2 overflow-x-auto no-scrollbar border-t border-slate-800/80">
            {categories.map((cat) => {
              const isSelected =
                cat === 'All Categories'
                  ? selectedCategories.length === 0
                  : selectedCategories.includes(cat);

              return (
                <button
                  key={cat}
                  onClick={() => {
                    if (cat === 'All Categories') {
                      setSelectedCategories([]);
                    } else {
                      if (selectedCategories.includes(cat)) {
                        setSelectedCategories(
                          selectedCategories.filter((c) => c !== cat)
                        );
                      } else {
                        setSelectedCategories([...selectedCategories, cat]);
                      }
                    }
                  }}
                  className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                    isSelected
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </header>
  );
};
