import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/storefront/Navbar';
import { FilterSidebar } from './components/storefront/FilterSidebar';
import { ProductGrid } from './components/storefront/ProductGrid';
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

import { ToastNotification } from './components/ui/ToastNotification';

const AppContent = () => {
  const { view } = useApp();

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900 selection:bg-blue-500 selection:text-white">
      {/* Top Navigation */}
      <Navbar />

      {/* Main Container View Routing */}
      {view === 'storefront' ? (
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col lg:flex-row gap-8 items-start">
            {/* Sticky Filter Sidebar */}
            <FilterSidebar />
            
            {/* Product Catalog Grid */}
            <ProductGrid />
          </div>
        </main>
      ) : (
        <main className="flex-1 flex flex-col bg-slate-100/70">
          <AdminTopbar />

          <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
            {/* Admin Metrics */}
            <KPICards />

            {/* Inventory Management Table */}
            <InventoryTable />

            {/* Order Management Table */}
            <OrderTable />
          </div>
        </main>
      )}

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 text-xs py-8 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <span className="font-bold text-white">NEXUSCART Enterprise Storefront & Admin Platform</span>
            <p className="text-slate-500 mt-0.5">Built with React, Vite, Tailwind CSS & Lucide Icons</p>
          </div>
          <div className="flex items-center gap-4 text-slate-400 font-medium">
            <span>Privacy Policy</span>
            <span>•</span>
            <span>Terms of Service</span>
            <span>•</span>
            <span>API Docs</span>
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
