import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { Modal } from '../ui/Modal';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Star, ShoppingCart, Check, ShieldCheck, Truck, RefreshCw, Heart } from 'lucide-react';

export const ProductDetailModal = () => {
  const { selectedProductDetail, setSelectedProductDetail, addToCart, wishlist, toggleWishlist } = useApp();
  const [qty, setQty] = useState(1);
  const [isAdded, setIsAdded] = useState(false);
  const [liveStock, setLiveStock] = useState(0);

  const isFavorited = selectedProductDetail ? wishlist.some(p => p.id === selectedProductDetail.id) : false;

  useEffect(() => {
    if (selectedProductDetail) {
      setLiveStock(selectedProductDetail.stock);
      const ws = new WebSocket('ws://localhost:3000');
      ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          if (data.productId === selectedProductDetail.id) {
            setLiveStock(data.newStock);
          }
        } catch (e) {
          console.error(e);
        }
      };
      return () => ws.close();
    }
  }, [selectedProductDetail]);

  if (!selectedProductDetail) return null;

  const product = selectedProductDetail;

  const handleAddToCart = () => {
    if (liveStock <= 0) return;
    addToCart(product, qty);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1500);
  };

  return (
    <Modal
      isOpen={!!selectedProductDetail}
      onClose={() => setSelectedProductDetail(null)}
      title="Product Quick View"
      maxWidth="max-w-3xl"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Gallery Image */}
        <div className="space-y-3">
          <div className="aspect-square rounded-2xl overflow-hidden bg-slate-100 border border-slate-200">
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-500 justify-center">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>2-Year Enterprise Warranty Included</span>
          </div>
        </div>

        {/* Info Column */}
        <div className="flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between gap-2 mb-1">
              <div className="flex items-center gap-2">
                <Badge variant="blue">{typeof product.category === 'object' ? product.category?.name : (product.category || 'N/A')}</Badge>
                <span className="text-xs font-mono text-slate-400">SKU: {product.sku || 'N/A'}</span>
              </div>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  toggleWishlist(product);
                }}
                className={`p-2 rounded-full shadow-sm transition-colors ${
                  isFavorited ? 'bg-rose-50 text-rose-500' : 'bg-slate-100 hover:bg-slate-200 text-slate-400 hover:text-rose-500'
                }`}
              >
                <Heart className={`w-5 h-5 ${isFavorited ? 'fill-rose-500 text-rose-500' : ''}`} />
              </button>
            </div>

            <h2 className="text-xl font-extrabold text-slate-900 leading-tight">
              {product.title}
            </h2>

            {/* Rating Stars */}
            <div className="flex items-center gap-2 mt-2">
              <div className="flex items-center text-amber-400">
                <Star className="w-4 h-4 fill-amber-400" />
              </div>
              <span className="text-sm font-bold text-slate-800 font-tabular">
                {product.rating}
              </span>
              <span className="text-xs text-slate-400">
                ({product.reviewsCount} verified customer reviews)
              </span>
            </div>

            {/* Price */}
            <div className="mt-3 flex items-baseline gap-3">
              <span className="text-2xl font-black text-slate-900 font-tabular">
                ₹{product.price.toFixed(2)}
              </span>
              {product.originalPrice && (
                <span className="text-sm text-slate-400 font-tabular line-through">
                  ₹{product.originalPrice.toFixed(2)}
                </span>
              )}
            </div>

            {/* Description */}
            <p className="text-xs sm:text-sm text-slate-600 mt-3 leading-relaxed">
              {product.description}
            </p>

            {/* Features List */}
            {product.features && (
              <div className="mt-4 space-y-1.5">
                <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Key Specifications:
                </h4>
                <div className="grid grid-cols-2 gap-1.5">
                  {product.features.map((feat, i) => (
                    <div key={i} className="text-xs text-slate-600 flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Action Row */}
          <div className="space-y-4 pt-4 border-t border-slate-100">
            {/* Quantity Selector & Add Button */}
            <div className="flex items-center gap-3">
              <div className="flex items-center border border-slate-300 rounded-lg overflow-hidden bg-slate-50">
                <button
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  className="px-3 py-2 text-slate-600 hover:bg-slate-200 font-bold"
                >
                  -
                </button>
                <span className="px-4 py-2 text-sm font-bold text-slate-900 font-tabular min-w-[2.5rem] text-center">
                  {qty}
                </span>
                <button
                  onClick={() => setQty(qty + 1)}
                  className="px-3 py-2 text-slate-600 hover:bg-slate-200 font-bold"
                >
                  +
                </button>
              </div>

              <Button
                variant={isAdded ? 'success' : liveStock <= 0 ? 'outline' : 'primary'}
                disabled={liveStock <= 0}
                onClick={handleAddToCart}
                icon={isAdded ? Check : ShoppingCart}
                className="flex-1 py-2.5"
              >
                {isAdded
                  ? 'Added to Cart!'
                  : liveStock <= 0
                  ? 'Out of Stock'
                  : `Add ${qty} to Cart - ₹${(product.price * qty).toFixed(2)}`}
              </Button>
            </div>

            {/* Guarantees */}
            <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-500 pt-2 border-t border-slate-100">
              <div className="flex items-center gap-1.5">
                <Truck className="w-3.5 h-3.5 text-blue-600" />
                <span>Express 2-Day Delivery</span>
              </div>
              <div className="flex items-center gap-1.5">
                <RefreshCw className="w-3.5 h-3.5 text-emerald-600" />
                <span>30-Day Hassle Free Returns</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </Modal>
  );
};
