import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Star, ShoppingCart, Eye, Check } from 'lucide-react';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';

export const ProductCard = ({ product }) => {
  const { addToCart, setSelectedProductDetail } = useApp();
  const [isAdded, setIsAdded] = useState(false);

  const handleQuickAdd = (e) => {
    e.stopPropagation();
    if (product.stock <= 0) return;
    addToCart(product, 1);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1500);
  };

  const getBadgeVariant = (badgeText, stock) => {
    if (stock === 0) return 'rose';
    if (stock < 10) return 'amber';
    if (badgeText === 'Best Seller') return 'emerald';
    if (badgeText === 'New') return 'blue';
    return 'slate';
  };

  return (
    <div
      onClick={() => setSelectedProductDetail(product)}
      className="group bg-white rounded-2xl border border-slate-200 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden cursor-pointer relative"
    >
      {/* Image Container */}
      <div className="relative aspect-4/3 overflow-hidden bg-slate-100">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Badge Pill */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          <Badge variant={getBadgeVariant(product.badge, product.stock)}>
            {product.stock === 0 ? 'Out of Stock' : product.stock < 10 ? `Low Stock (${product.stock} left)` : product.badge}
          </Badge>
        </div>

        {/* Hover Quick View Overlay */}
        <div className="absolute inset-0 bg-slate-900/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 backdrop-blur-[2px]">
          <span className="bg-white text-slate-900 text-xs font-bold px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1.5 transform translate-y-2 group-hover:translate-y-0 transition-transform">
            <Eye className="w-3.5 h-3.5 text-blue-600" />
            Quick View
          </span>
        </div>
      </div>

      {/* Product Details */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        <div>
          <div className="flex items-center justify-between text-xs text-slate-400 font-medium mb-1">
            <span>{product.category}</span>
            <span className="font-mono text-[11px] text-slate-400">{product.sku}</span>
          </div>

          <h3 className="text-sm font-bold text-slate-900 line-clamp-1 group-hover:text-blue-600 transition-colors">
            {product.title}
          </h3>

          {/* Rating Stars */}
          <div className="flex items-center gap-1.5 mt-1.5">
            <div className="flex items-center text-amber-400">
              <Star className="w-3.5 h-3.5 fill-amber-400" />
            </div>
            <span className="text-xs font-bold text-slate-800 font-tabular">
              {product.rating}
            </span>
            <span className="text-xs text-slate-400">
              ({product.reviewsCount})
            </span>
          </div>
        </div>

        {/* Pricing & Add Button */}
        <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
          <div>
            <div className="text-lg font-black text-slate-900 font-tabular tracking-tight">
              ${product.price.toFixed(2)}
            </div>
            {product.originalPrice && (
              <div className="text-xs text-slate-400 font-tabular line-through">
                ${product.originalPrice.toFixed(2)}
              </div>
            )}
          </div>

          <Button
            size="sm"
            variant={isAdded ? 'success' : product.stock <= 0 ? 'outline' : 'primary'}
            disabled={product.stock <= 0}
            onClick={handleQuickAdd}
            icon={isAdded ? Check : ShoppingCart}
            className="shrink-0"
          >
            {isAdded ? 'Added' : product.stock <= 0 ? 'Sold Out' : 'Add'}
          </Button>
        </div>
      </div>
    </div>
  );
};
