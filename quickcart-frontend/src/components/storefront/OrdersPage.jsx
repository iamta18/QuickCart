import React from 'react';
import { useApp } from '../../context/AppContext';
import { Package, Clock, CheckCircle, Truck } from 'lucide-react';
import { Badge } from '../ui/Badge';

export const OrdersPage = () => {
  const { orders } = useApp();

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Pending': return <Clock className="w-4 h-4 text-amber-500" />;
      case 'Processing': return <Package className="w-4 h-4 text-blue-500" />;
      case 'Shipped': return <Truck className="w-4 h-4 text-purple-500" />;
      case 'Delivered': return <CheckCircle className="w-4 h-4 text-emerald-500" />;
      default: return <Clock className="w-4 h-4 text-slate-500" />;
    }
  };

  const getStatusVariant = (status) => {
    switch (status) {
      case 'Pending': return 'amber';
      case 'Processing': return 'blue';
      case 'Shipped': return 'purple';
      case 'Delivered': return 'emerald';
      default: return 'slate';
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 min-h-screen">
      <div className="flex items-center gap-3 mb-8 border-b border-slate-200 pb-4">
        <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center text-blue-600">
          <Package className="w-5 h-5 text-blue-600" />
        </div>
        <div>
          <h2 className="text-2xl font-black text-slate-900 leading-none">Order History</h2>
          <p className="text-sm text-slate-500 mt-1">{orders.length} orders found</p>
        </div>
      </div>

      {orders.length > 0 ? (
        <div className="space-y-6">
          {orders.map((order) => (
            <div key={order.id} className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
              <div className="bg-slate-50 border-b border-slate-200 px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div>
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-0.5">Order Number</p>
                    <p className="text-sm font-mono font-bold text-slate-900">{order.id}</p>
                  </div>
                  <div className="h-8 w-px bg-slate-200 hidden sm:block"></div>
                  <div>
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-0.5">Date Placed</p>
                    <p className="text-sm font-medium text-slate-900">{new Date(order.createdAt || order.date).toLocaleDateString()}</p>
                  </div>
                  <div className="h-8 w-px bg-slate-200 hidden sm:block"></div>
                  <div>
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-0.5">Total Amount</p>
                    <p className="text-sm font-black text-slate-900 font-tabular">₹{(order.totalAmount || order.total || 0).toFixed(0)}</p>
                  </div>
                </div>
                
                <Badge variant={getStatusVariant(order.status || order.fulfillmentStatus)} className="flex items-center gap-1.5 w-max">
                  {getStatusIcon(order.status || order.fulfillmentStatus)}
                  {order.status || order.fulfillmentStatus}
                </Badge>
              </div>
              
              <div className="p-6 divide-y divide-slate-100">
                {order.items.map((item, idx) => (
                  <div key={idx} className="py-4 first:pt-0 last:pb-0 flex items-center gap-4">
                    <div className="w-16 h-16 bg-slate-100 rounded-xl flex items-center justify-center font-bold text-slate-400">
                      {item.quantity}x
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-bold text-slate-900">{item.product?.title || item.title}</h4>
                      <p className="text-xs text-slate-500 font-mono">SKU: {item.product?.sku || item.sku || 'N/A'}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-black text-slate-900 font-tabular">₹{(item.unitPrice || item.price || 0).toFixed(0)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center text-center py-20 bg-slate-50 rounded-3xl border border-dashed border-slate-200">
          <Package className="w-12 h-12 text-slate-300 mb-4" />
          <h3 className="text-lg font-bold text-slate-900 mb-2">No orders found</h3>
          <p className="text-sm text-slate-500 max-w-sm">
            You haven't placed any orders yet. Discover great products on our store!
          </p>
        </div>
      )}
    </div>
  );
};
