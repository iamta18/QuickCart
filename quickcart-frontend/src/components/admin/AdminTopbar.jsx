import React from 'react';
import { useApp } from '../../context/AppContext';
import { Store, Shield, Plus, Package } from 'lucide-react';
import { Button } from '../ui/Button';

export const AdminTopbar = () => {
  const { setView, setIsAddProductOpen, setEditingProduct } = useApp();

  return (
    <div className="bg-slate-900 text-white border-b border-slate-800 px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
          <Shield className="w-5 h-5" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-lg font-black tracking-tight text-white">
              Admin Management Console
            </h1>
            <span className="bg-blue-900/60 text-blue-300 text-[10px] font-bold px-2 py-0.5 rounded border border-blue-700/50 uppercase tracking-widest">
              Live
            </span>
          </div>
          <p className="text-xs text-slate-400 font-medium">
            Manage product catalog, inventory stock levels, and order fulfillments
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Button
          variant="primary"
          size="sm"
          icon={Plus}
          onClick={() => {
            setEditingProduct(null);
            setIsAddProductOpen(true);
          }}
        >
          Add New Product
        </Button>

        <button
          onClick={() => setView('storefront')}
          className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold transition-all hover:text-white"
        >
          <Store className="w-4 h-4 text-emerald-400" />
          <span>Exit to Storefront</span>
        </button>
      </div>
    </div>
  );
};
