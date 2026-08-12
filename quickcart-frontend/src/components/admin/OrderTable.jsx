import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Badge } from '../ui/Badge';
import { Search, Eye, CheckCircle, Clock, Truck, XCircle, Package } from 'lucide-react';
import { Modal } from '../ui/Modal';

export const OrderTable = () => {
  const { orders, updateOrderStatus } = useApp();
  const [search, setSearch] = useState('');
  const [selectedOrderDetails, setSelectedOrderDetails] = useState(null);

  const filteredOrders = orders.filter(
    (o) =>
      o.id.toLowerCase().includes(search.toLowerCase()) ||
      (o.customerName || o.userId || '').toLowerCase().includes(search.toLowerCase()) ||
      (o.customerEmail || '').toLowerCase().includes(search.toLowerCase())
  );

  const getFulfillmentBadgeVariant = (status) => {
    switch (status) {
      case 'Delivered':
        return 'emerald';
      case 'Shipped':
        return 'blue';
      case 'Processing':
        return 'amber';
      case 'Pending':
        return 'amber';
      case 'Cancelled':
        return 'rose';
      default:
        return 'slate';
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
      {/* Header */}
      <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-50/50">
        <div>
          <h3 className="text-base font-bold text-slate-900">
            Order Fulfillment & Sales Pipeline
          </h3>
          <p className="text-xs text-slate-500">
            Track customer payments and dispatch fulfillment status updates
          </p>
        </div>

        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search Order ID, Name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="text-xs bg-white border border-slate-300 rounded-lg pl-9 pr-3 py-2 w-56 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Orders Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 text-[11px] font-bold text-slate-500 uppercase tracking-wider border-b border-slate-200">
              <th className="py-3.5 px-4">Order ID</th>
              <th className="py-3.5 px-4">Customer</th>
              <th className="py-3.5 px-4">Date</th>
              <th className="py-3.5 px-4">Total</th>
              <th className="py-3.5 px-4">Payment Status</th>
              <th className="py-3.5 px-4">Fulfillment Status</th>
              <th className="py-3.5 px-4 text-right">View Items</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-xs text-slate-800 font-medium">
            {filteredOrders.map((order) => (
              <tr key={order.id} className="hover:bg-slate-50/80 transition-colors">
                {/* Order ID */}
                <td className="py-3.5 px-4 font-mono font-bold text-blue-600">
                  {order.id}
                </td>

                {/* Customer */}
                <td className="py-3.5 px-4">
                  <div className="font-bold text-slate-900">{order.customerName || order.userId}</div>
                  <div className="text-[11px] text-slate-400">{order.customerEmail || 'N/A'}</div>
                </td>

                {/* Date */}
                <td className="py-3.5 px-4 text-slate-600 font-tabular">
                  {new Date(order.createdAt || order.date).toLocaleDateString()}
                </td>

                {/* Total */}
                <td className="py-3.5 px-4 font-extrabold font-tabular text-slate-900">
                  ₹{(order.totalAmount || order.total || 0).toFixed(2)}
                </td>

                {/* Payment Badge */}
                <td className="py-3.5 px-4">
                  <Badge variant={(order.paymentStatus || 'paid') === 'paid' ? 'emerald' : 'rose'}>
                    Stripe • {(order.paymentStatus || 'paid').toUpperCase()}
                  </Badge>
                </td>

                {/* Fulfillment Status Selector */}
                <td className="py-3.5 px-4">
                  <div className="flex items-center gap-2">
                    <Badge variant={getFulfillmentBadgeVariant(order.status || order.fulfillmentStatus)}>
                      {order.status || order.fulfillmentStatus}
                    </Badge>
                    <select
                      value={order.status || order.fulfillmentStatus}
                      onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                      className="text-xs bg-slate-50 border border-slate-200 rounded px-2 py-1 text-slate-700 font-semibold focus:outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer"
                    >
                      <option value="Pending">Pending</option>
                      <option value="Processing">Processing</option>
                      <option value="Shipped">Shipped</option>
                      <option value="Delivered">Delivered</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </div>
                </td>

                {/* Actions */}
                <td className="py-3.5 px-4 text-right">
                  <button
                    onClick={() => setSelectedOrderDetails(order)}
                    className="p-1.5 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors inline-flex items-center gap-1 font-semibold text-xs"
                  >
                    <Eye className="w-4 h-4" />
                    <span>Items ({order.itemsCount || order.items.length})</span>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Order Item Inspection Modal */}
      {selectedOrderDetails && (
        <Modal
          isOpen={!!selectedOrderDetails}
          onClose={() => setSelectedOrderDetails(null)}
          title={`Order Breakdown - ${selectedOrderDetails.id}`}
        >
          <div className="space-y-4">
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="font-bold text-slate-700">Customer:</span>
                <span>{selectedOrderDetails.customerName || selectedOrderDetails.userId} ({selectedOrderDetails.customerEmail || 'N/A'})</span>
              </div>
              <div className="flex justify-between">
                <span className="font-bold text-slate-700">Address:</span>
                <span>{selectedOrderDetails.shippingAddress || 'N/A'}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-bold text-slate-700">Payment:</span>
                <span>{selectedOrderDetails.paymentMethod || 'Stripe'}</span>
              </div>
            </div>

            <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              Ordered Line Items
            </h4>

            <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden">
              {selectedOrderDetails.items.map((item, idx) => (
                <div key={idx} className="p-3 flex items-center justify-between text-xs bg-white">
                  <div>
                    <span className="font-bold text-slate-900">{item.product?.title || item.title}</span>
                    <span className="text-slate-400 block text-[11px]">
                      Quantity: {item.quantity} × ₹{(item.unitPrice || item.price || 0).toFixed(2)}
                    </span>
                  </div>
                  <span className="font-bold font-tabular text-slate-900">
                    ₹{(item.quantity * (item.unitPrice || item.price || 0)).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <div className="text-right text-sm font-black text-slate-900 font-tabular pt-2">
              Total Order Amount: ₹{(selectedOrderDetails.totalAmount || selectedOrderDetails.total || 0).toFixed(2)}
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};
