import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Star, Truck, Heart } from 'lucide-react';
import { Badge } from '../ui/Badge';

export const ProductCard = ({ product }) => {
  const { addToCart, setSelectedProductDetail, wishlist, toggleWishlist } = useApp();
  const [isAdded, setIsAdded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const isFavorited = wishlist.some(p => p.id === product.id);

  const handleQuickAdd = (e) => {
    e.stopPropagation();
    if (product.stock <= 0) return;
    addToCart(product, 1);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1500);
  };

  const handleToggleWishlist = (e) => {
    e.stopPropagation();
    toggleWishlist(product);
  };

  return (
    <div
      onClick={() => setSelectedProductDetail(product)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group bg-white rounded-2xl p-3 border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col cursor-pointer relative"
    >
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden bg-slate-100 rounded-xl mb-4">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-cover mix-blend-multiply group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Rating Badge on Image */}
        <div className="absolute bottom-2 left-2 bg-emerald-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded flex items-center gap-1 shadow-sm">
          <Star className="w-3 h-3 fill-white" />
          {product.rating}
        </div>
        
        {/* Heart icon on top right */}
        <button 
          onClick={handleToggleWishlist}
          className={`absolute top-2 right-2 p-1.5 rounded-full shadow-sm transition-colors ${
            isFavorited ? 'bg-rose-50 text-rose-500' : 'bg-white/80 hover:bg-white text-slate-400 hover:text-rose-500'
          }`}
        >
          <Heart className={`w-4 h-4 ${isFavorited ? 'fill-rose-500 text-rose-500' : ''}`} />
        </button>
      </div>

      {/* Product Details */}
      <div className="flex-1 flex flex-col justify-between">
        <div>
          <h3 className="text-sm font-bold text-slate-900 line-clamp-2 leading-tight group-hover:text-teal-700 transition-colors mb-1">
            {product.title}
          </h3>
          
          <div className="text-[10px] text-slate-500 mb-2">
            {product.reviewsCount} reviews
          </div>

          <div className="flex items-baseline gap-2 mb-1">
            <span className="text-sm font-black text-slate-900 tracking-tight">
              ₹{product.price.toFixed(0)}
            </span>
            {product.originalPrice && (
              <>
                <span className="text-[11px] text-slate-400 line-through">
                  ₹{product.originalPrice.toFixed(0)}
                </span>
                <span className="text-[10px] font-bold text-rose-600">
                  {Math.round((1 - product.price / product.originalPrice) * 100)}% off
                </span>
              </>
            )}
          </div>
          
          <div className="flex items-center gap-1 text-[10px] font-medium text-slate-600 mb-3">
            <Truck className="w-3 h-3 text-slate-400" />
            FREE delivery
          </div>
        </div>

        {/* Add Button */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleQuickAdd}
            disabled={product.stock <= 0}
            className={`flex-1 py-1.5 rounded-full text-xs font-bold transition-colors ${
              isAdded 
                ? 'bg-emerald-600 text-white' 
                : product.stock <= 0
                  ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                  : 'bg-teal-700 hover:bg-teal-800 text-white'
            }`}
          >
            {isAdded ? 'Added' : product.stock <= 0 ? 'Out of Stock' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
};
