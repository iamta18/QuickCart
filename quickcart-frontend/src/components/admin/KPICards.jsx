import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  DollarSign,
  ShoppingBag,
  AlertTriangle,
  Users,
  TrendingUp,
  TrendingDown,
  ArrowUpRight
} from 'lucide-react';

export const KPICards = () => {
  const { products, orders } = useApp();

  // Dynamic calculations based on live state
  const totalRevenue = orders.reduce((acc, order) => acc + (order.totalAmount || order.total || 0), 0);
  const totalOrdersCount = orders.length;
  const lowStockCount = products.filter((p) => p.stock < 10).length;
  const uniqueCustomers = new Set(orders.map((o) => o.userId)).size;

  const kpis = [
    {
      title: 'Total Revenue',
      value: `₹${totalRevenue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      change: '+14.2%',
      isPositive: true,
      subtext: 'vs. previous 30 days',
      icon: DollarSign,
      color: 'bg-emerald-500/10 text-emerald-600 border-emerald-200'
    },
    {
      title: 'Total Orders',
      value: totalOrdersCount.toString(),
      change: '+8.7%',
      isPositive: true,
      subtext: `${orders.filter(o => (o.status || o.fulfillmentStatus) === 'Delivered').length} fulfilled`,
      icon: ShoppingBag,
      color: 'bg-blue-500/10 text-blue-600 border-blue-200'
    },
    {
      title: 'Low Stock Items',
      value: lowStockCount.toString(),
      change: lowStockCount > 0 ? 'Action Needed' : 'Healthy',
      isPositive: lowStockCount === 0,
      subtext: 'Products with stock < 10',
      icon: AlertTriangle,
      color: lowStockCount > 0 ? 'bg-amber-500/10 text-amber-600 border-amber-200' : 'bg-slate-500/10 text-slate-600 border-slate-200'
    },
    {
      title: 'Active Customers',
      value: (uniqueCustomers + 142).toString(), // Base + active mock users
      change: '+22.5%',
      isPositive: true,
      subtext: 'Registered buyers',
      icon: Users,
      color: 'bg-indigo-500/10 text-indigo-600 border-indigo-200'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {kpis.map((kpi, index) => {
        const Icon = kpi.icon;
        return (
          <div
            key={index}
            className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-3 hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                {kpi.title}
              </span>
              <div className={`p-2.5 rounded-xl border ${kpi.color}`}>
                <Icon className="w-5 h-5" />
              </div>
            </div>

            <div>
              <div className="text-2xl font-black text-slate-900 font-tabular tracking-tight">
                {kpi.value}
              </div>
              <div className="flex items-center justify-between mt-1 text-xs">
                <span className="text-slate-400 font-medium">{kpi.subtext}</span>
                <span
                  className={`font-bold flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[11px] ${
                    kpi.isPositive
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'bg-amber-50 text-amber-700'
                  }`}
                >
                  {kpi.isPositive ? (
                    <TrendingUp className="w-3 h-3" />
                  ) : (
                    <AlertTriangle className="w-3 h-3" />
                  )}
                  {kpi.change}
                </span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
