import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Search, Edit3, Trash2, AlertTriangle, Plus, Filter } from 'lucide-react';

export const InventoryTable = () => {
  const {
    products,
    categories,
    setEditingProduct,
    setIsAddProductOpen,
    setDeleteConfirmationProduct
  } = useApp();

  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All Categories');

  // Filter products
  const filteredProducts = products.filter((prod) => {
    const matchSearch =
      (prod.title || '').toLowerCase().includes(search.toLowerCase()) ||
      (prod.sku || '').toLowerCase().includes(search.toLowerCase());

    const catName = typeof prod.category === 'object' ? prod.category?.name : prod.category;
    const matchCategory =
      categoryFilter === 'All Categories' || catName === categoryFilter;

    return matchSearch && matchCategory;
  });

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
      {/* Header Controls */}
      <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-50/50">
        <div>
          <h3 className="text-base font-bold text-slate-900">
            Inventory & Stock Control
          </h3>
          <p className="text-xs text-slate-500">
            Real-time stock tracking and product catalog management
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Search Input */}
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search SKU or Title..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="text-xs bg-white border border-slate-300 rounded-lg pl-9 pr-3 py-2 w-48 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Category Selector */}
          <div className="relative">
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="text-xs bg-white border border-slate-300 rounded-lg px-3 py-2 text-slate-700 font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
            >
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 text-[11px] font-bold text-slate-500 uppercase tracking-wider border-b border-slate-200">
              <th className="py-3.5 px-4">Product Details</th>
              <th className="py-3.5 px-4">SKU</th>
              <th className="py-3.5 px-4">Category</th>
              <th className="py-3.5 px-4">Price</th>
              <th className="py-3.5 px-4">Stock Status</th>
              <th className="py-3.5 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-xs text-slate-800 font-medium">
            {filteredProducts.map((prod) => {
              const isLowStock = prod.stock < 10 && prod.stock > 0;
              const isOutOfStock = prod.stock === 0;

              return (
                <tr key={prod.id} className="hover:bg-slate-50/80 transition-colors">
                  {/* Product Details */}
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={prod.image}
                        alt={prod.title}
                        className="w-10 h-10 rounded-lg object-cover bg-slate-100 border border-slate-200 shrink-0"
                      />
                      <div>
                        <div className="font-bold text-slate-900 line-clamp-1">
                          {prod.title}
                        </div>
                        <div className="text-[11px] text-slate-400 font-tabular">
                          ★ {prod.rating} ({prod.reviewsCount} reviews)
                        </div>
                      </div>
                    </div>
                  </td>

                  {/* SKU */}
                  <td className="py-3.5 px-4 font-mono text-[11px] text-slate-600">
                  {prod.sku || 'N/A'}
                  </td>

                  {/* Category */}
                  <td className="py-3.5 px-4">
                    <Badge variant="slate">{typeof prod.category === 'object' ? prod.category?.name : (prod.category || 'N/A')}</Badge>
                  </td>

                  {/* Price */}
                  <td className="py-3.5 px-4 font-bold font-tabular text-slate-900">
                    ₹{(prod.price || 0).toFixed(2)}
                  </td>

                  {/* Stock Pill */}
                  <td className="py-3.5 px-4">
                    {isOutOfStock ? (
                      <Badge variant="rose">Out of Stock (0)</Badge>
                    ) : isLowStock ? (
                      <Badge variant="amber" className="animate-pulse">
                        ⚠️ Low Stock ({prod.stock})
                      </Badge>
                    ) : (
                      <Badge variant="emerald">In Stock ({prod.stock})</Badge>
                    )}
                  </td>

                  {/* Action Buttons */}
                  <td className="py-3.5 px-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => {
                          setEditingProduct(prod);
                          setIsAddProductOpen(true);
                        }}
                        className="p-1.5 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="Edit Product"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>

                      <button
                        onClick={() => setDeleteConfirmationProduct(prod)}
                        className="p-1.5 text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                        title="Delete Product"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {filteredProducts.length === 0 && (
          <div className="p-8 text-center text-xs text-slate-500">
            No products match the selected criteria.
          </div>
        )}
      </div>
    </div>
  );
};
