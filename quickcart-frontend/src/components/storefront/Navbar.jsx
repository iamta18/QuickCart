import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import {
  ShoppingCart,
  Search,
  User,
  Heart,
  MapPin,
  Package,
  ChevronDown,
  X,
  Home
} from 'lucide-react';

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
    performSearch,
    setSelectedCategory,
    isLoggedIn,
    logout
  } = useApp();

  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const searchRef = useRef(null);

  const navCategories = [
    'Electronics', 'Fashion', 'Home & Kitchen', 'Beauty', 'Grocery', 'Sports', 'Books', 'Toys', 'Deals'
  ];

  // Filter autocomplete suggestions
  const searchSuggestions = searchQuery.trim()
    ? products
        .filter(
          (p) =>
            p.title.toLowerCase().includes(searchQuery.toLowerCase())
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
    <header className="bg-white text-slate-900 border-b border-slate-200 sticky top-0 z-40 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Layer */}
        <div className="flex items-center justify-between h-20 gap-4">
          
          {/* Logo */}
          <div className="flex items-center shrink-0">
            <button
              onClick={() => {
                setView('storefront');
                setSearchQuery('');
              }}
              className="flex items-center gap-2 text-left group focus:outline-none"
            >
              <ShoppingCart className="w-8 h-8 text-teal-700" />
              <div>
                <span className="text-xl font-black tracking-tight text-slate-900 block leading-none">
                  QuickCart
                </span>
                <span className="text-[10px] text-slate-500 font-medium block mt-0.5">
                  Everything you need. Delivered simply.
                </span>
              </div>
            </button>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-2xl relative hidden md:block" ref={searchRef}>
            <form onSubmit={(e) => {
              e.preventDefault();
              if (searchQuery.trim()) {
                performSearch(searchQuery);
                setIsSearchFocused(false);
              }
            }} className="relative flex items-center">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
                placeholder="Search for products, brands and more..."
                className="w-full bg-slate-100/70 text-sm text-slate-900 placeholder-slate-500 pl-4 pr-12 py-2.5 rounded-full border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all"
              />
              <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
                {searchQuery && (
                  <button type="button" onClick={() => setSearchQuery('')} className="text-slate-400 hover:text-slate-600">
                    <X className="w-4 h-4" />
                  </button>
                )}
                <button type="submit">
                  <Search className="w-4 h-4 text-slate-500 cursor-pointer hover:text-teal-700" />
                </button>
              </div>
            </form>

            {/* Autocomplete Dropdown Popup */}
            {isSearchFocused && searchSuggestions.length > 0 && (
              <div className="absolute left-0 right-0 top-full mt-2 bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden z-50 text-slate-900 animate-fade-in">
                <div className="px-4 py-2 bg-slate-50 border-b border-slate-100 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                  Suggested Products
                </div>
                <div className="divide-y divide-slate-100 max-h-72 overflow-y-auto">
                  {searchSuggestions.map((prod) => (
                    <div
                      key={prod.id}
                      onClick={() => {
                        setSelectedProductDetail(prod);
                        setIsSearchFocused(false);
                      }}
                      className="flex items-center gap-3 p-3 hover:bg-slate-50 cursor-pointer transition-colors"
                    >
                      <img
                        src={prod.image}
                        alt={prod.title}
                        className="w-10 h-10 rounded-lg object-cover bg-slate-100 shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-slate-900 truncate">
                          {prod.title}
                        </p>
                      </div>
                      <span className="text-sm font-bold text-teal-700 font-tabular">
                        ₹{(prod.price / 100).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Action Icons */}
          <div className="flex items-center gap-3 md:gap-5 shrink-0">
            <button
              onClick={() => {
                setView('storefront');
                setSearchQuery('');
              }}
              className="hidden md:flex flex-col items-center gap-1 text-slate-500 hover:text-teal-600 transition-colors group"
            >
              <Home className="w-5 h-5 group-hover:scale-110 transition-transform" />
              <span className="text-[10px] font-bold">Home</span>
            </button>
            
            {isLoggedIn ? (
              <>
                <button 
                  onClick={() => setView('admin')}
                  className="hidden md:flex flex-col items-center gap-1 text-slate-500 hover:text-teal-600 transition-colors group"
                >
                  <div className="relative">
                    <User className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  </div>
                  <span className="text-[10px] font-bold">Admin</span>
                </button>
                <button 
                  onClick={() => setView('orders')}
                  className="hidden md:flex flex-col items-center gap-1 text-slate-500 hover:text-teal-600 transition-colors group"
                >
                  <Package className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  <span className="text-[10px] font-bold">Orders</span>
                </button>
                <button 
                  onClick={() => setView('wishlist')}
                  className="flex flex-col items-center gap-1 text-slate-500 hover:text-rose-500 transition-colors group"
                >
                  <Heart className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  <span className="text-[10px] font-bold hidden md:block">Wishlist</span>
                </button>
              </>
            ) : (
              <button 
                onClick={() => setIsAuthModalOpen(true)}
                className="hidden md:flex flex-col items-center gap-1 text-slate-500 hover:text-teal-600 transition-colors group"
              >
                <User className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span className="text-[10px] font-bold">Sign In</span>
              </button>
            )}

            <button 
              onClick={() => setIsCartOpen(true)}
              className="flex flex-col items-center gap-1 text-slate-500 hover:text-teal-600 transition-colors group relative"
            >
              <div className="relative">
                <ShoppingCart className="w-5 h-5 group-hover:scale-110 transition-transform" />
                {cartItemsCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-rose-500 text-white text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center shadow-sm">
                    {cartItemsCount}
                  </span>
                )}
              </div>
              <span className="text-[10px] font-bold hidden md:block">Cart</span>
            </button>
          </div>
        </div>

        {/* Bottom Layer - Categories */}
        <div className="hidden lg:flex items-center justify-center gap-8 py-3 border-t border-slate-100">
          {navCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setSelectedCategory(cat);
                setView('category_page');
              }}
              className="text-xs font-bold text-slate-700 hover:text-teal-700 transition-colors"
            >
              {cat}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
};
