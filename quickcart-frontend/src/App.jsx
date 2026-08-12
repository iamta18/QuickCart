import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/storefront/Navbar';
import { HeroSection } from './components/storefront/HeroSection';
import { QuickCategories } from './components/storefront/QuickCategories';
import { FlashDeals } from './components/storefront/FlashDeals';
import { PromoBanner } from './components/storefront/PromoBanners';
import { FeaturesBar } from './components/storefront/FeaturesBar';
import { ProductCard } from './components/storefront/ProductCard';

import { ProductDetailModal } from './components/storefront/ProductDetailModal';
import { CartDrawer } from './components/storefront/CartDrawer';
import { StripeCheckout } from './components/storefront/StripeCheckout';
import { AuthModal } from './components/storefront/AuthModal';

import { AdminTopbar } from './components/admin/AdminTopbar';
import { KPICards } from './components/admin/KPICards';
import { InventoryTable } from './components/admin/InventoryTable';
import { OrderTable } from './components/admin/OrderTable';
import { AddEditProductModal } from './components/admin/AddEditProductModal';
import { DeleteConfirmModal } from './components/admin/DeleteConfirmModal';

import { Wishlist } from './components/storefront/Wishlist';
import { OrdersPage } from './components/storefront/OrdersPage';
import { SearchResults } from './components/storefront/SearchResults';
import { CategoryPage } from './components/storefront/CategoryPage';

import { ToastNotification } from './components/ui/ToastNotification';

const AppContent = () => {
  const { view, products, selectedCategory } = useApp();

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans text-slate-900 selection:bg-teal-500 selection:text-white">
      {/* Top Navigation */}
      <Navbar />

      {/* Main Container View Routing */}
      {view === 'storefront' && (
        <main className="flex-1 w-full pb-12">
          <HeroSection />
          
          <QuickCategories />

          {products.length >= 5 && (
            <FlashDeals products={products.slice(0, 5)} />
          )}

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <PromoBanner 
              title="Upgrade your everyday."
              imgUrl="https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=800&q=80"
              bgClass="bg-teal-50"
            />
          </div>

          {/* Trending Now */}
          {products.length >= 10 && (
            <section id="trending-now" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              <h2 className="text-2xl font-black text-slate-900 mb-6">Trending Now</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
                {products.slice(5, 10).map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </section>
          )}

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <PromoBanner 
              title="Power up your productivity."
              imgUrl="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=800&q=80"
              bgClass="bg-rose-50"
            />
          </div>

          {/* Recommended For You */}
          {products.length >= 10 && (
            <section id="recommended" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              <h2 className="text-2xl font-black text-slate-900 mb-6">Recommended For You</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
                {products.slice(10, 20).map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </section>
          )}

          <FeaturesBar />
        </main>
      )}

      {view === 'search_results' && <SearchResults />}
      
      {view === 'category_page' && <CategoryPage categoryName={selectedCategory} />}
      
      {view === 'wishlist' && <Wishlist />}
      
      {view === 'orders' && <OrdersPage />}

      {view === 'admin' && (
        <main className="flex-1 flex flex-col bg-slate-100/70">
          <AdminTopbar />

          <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
            <KPICards />
            <InventoryTable />
            <OrderTable />
          </div>
        </main>
      )}

      {/* Footer */}
      <footer className="bg-[#1C1C1C] text-slate-400 py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            <div>
              <h4 className="text-white font-bold mb-4">Customer Service</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-teal-400 transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-teal-400 transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-teal-400 transition-colors">Returns</a></li>
                <li><a href="#" className="hover:text-teal-400 transition-colors">Shipping</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-teal-400 transition-colors">About</a></li>
                <li><a href="#" className="hover:text-teal-400 transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-teal-400 transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-teal-400 transition-colors">Terms</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Social</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-teal-400 transition-colors">Instagram</a></li>
                <li><a href="#" className="hover:text-teal-400 transition-colors">Twitter/X</a></li>
                <li><a href="#" className="hover:text-teal-400 transition-colors">LinkedIn</a></li>
                <li><a href="#" className="hover:text-teal-400 transition-colors">GitHub</a></li>
              </ul>
            </div>
            <div className="flex flex-col items-start md:items-end">
              <span className="text-2xl font-black text-white tracking-tight mb-2">QuickCart</span>
              <p className="text-sm text-right">Everything you need. Delivered simply.</p>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-800 text-xs flex flex-col md:flex-row justify-between items-center gap-4">
            <p>© 2026 QuickCart. All rights reserved.</p>
            <p>Built with React & Tailwind CSS</p>
          </div>
        </div>
      </footer>

      {/* Shared Modals & Drawers */}
      <ProductDetailModal />
      <CartDrawer />
      <StripeCheckout />
      <AuthModal />

      <AddEditProductModal />
      <DeleteConfirmModal />

      {/* Toast Notification Layer */}
      <ToastNotification />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
