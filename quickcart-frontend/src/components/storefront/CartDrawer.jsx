import React from 'react';
import { useApp } from '../../context/AppContext';
import { Drawer } from '../ui/Drawer';
import { Button } from '../ui/Button';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, Truck, Check } from 'lucide-react';

export const CartDrawer = () => {
  const {
    isCartOpen,
    setIsCartOpen,
    cart,
    updateCartQty,
    removeFromCart,
    cartSubtotal,
    cartTax,
    cartShipping,
    cartTotal,
    setIsCheckoutOpen
  } = useApp();

  const freeShippingThreshold = 1000;
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - cartSubtotal);
  const freeShippingProgress = Math.min(100, (cartSubtotal / freeShippingThreshold) * 100);

  return (
    <Drawer
      isOpen={isCartOpen}
      onClose={() => setIsCartOpen(false)}
      title={`Your Cart (${cart.reduce((a, b) => a + b.quantity, 0)})`}
      width="max-w-md"
    >
      <div className="flex flex-col h-full justify-between">
        
        {/* Free Shipping Progress Indicator */}
        <div className="mb-4 bg-slate-50 p-3 rounded-xl border border-slate-200">
          <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
            <span className="flex items-center gap-1.5 text-slate-700">
              <Truck className="w-4 h-4 text-blue-600" />
              {remainingForFreeShipping > 0
                ? `Add ₹${remainingForFreeShipping.toFixed(0)} for FREE Shipping`
                : '🎉 You unlocked FREE Express Shipping!'}
            </span>
            <span className="text-blue-600 font-bold font-tabular">
              {freeShippingProgress.toFixed(0)}%
            </span>
          </div>
          <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
            <div
              className="bg-emerald-500 h-full transition-all duration-500 rounded-full"
              style={{ width: `${freeShippingProgress}%` }}
            />
          </div>
        </div>

        {/* Item List */}
        {cart.length > 0 ? (
          <div className="flex-1 overflow-y-auto divide-y divide-slate-100 pr-1 space-y-4">
            {cart.map(({ product, quantity }) => (
              <div key={product.id} className="pt-4 first:pt-0 flex gap-4 items-center">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-16 h-16 rounded-xl object-cover bg-slate-100 border border-slate-200 shrink-0"
                />
                
                <div className="flex-1 min-w-0">
                  <h4 className="text-xs font-bold text-slate-900 truncate">
                    {product.title}
                  </h4>
                  <p className="text-[11px] text-slate-400 font-mono">
                    SKU: {product.sku}
                  </p>
                  <p className="text-xs font-extrabold text-slate-900 font-tabular mt-0.5">
                    ₹{product.price.toFixed(0)}
                  </p>

                  {/* Quantity Control Row */}
                  <div className="flex items-center gap-2 mt-2">
                    <div className="flex items-center border border-slate-200 rounded-lg bg-slate-50">
                      <button
                        onClick={() => updateCartQty(product.id, -1)}
                        className="px-2 py-0.5 text-slate-600 hover:bg-slate-200 text-xs font-bold"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-2.5 py-0.5 text-xs font-bold text-slate-900 font-tabular">
                        {quantity}
                      </span>
                      <button
                        onClick={() => updateCartQty(product.id, 1)}
                        className="px-2 py-0.5 text-slate-600 hover:bg-slate-200 text-xs font-bold"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <button
                      onClick={() => removeFromCart(product.id)}
                      className="p-1 text-slate-400 hover:text-rose-600 transition-colors"
                      title="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-sm font-extrabold text-slate-900 font-tabular">
                    ₹{(product.price * quantity).toFixed(0)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-8 space-y-3">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center text-slate-400">
              <ShoppingBag className="w-8 h-8" />
            </div>
            <h3 className="text-base font-bold text-slate-900">Your Cart is Empty</h3>
            <p className="text-xs text-slate-500 max-w-xs">
              Explore our enterprise store catalog to add high-performance gear to your order.
            </p>
          </div>
        )}

        {/* Pricing Breakdown & Checkout Trigger */}
        {cart.length > 0 && (
          <div className="pt-4 border-t border-slate-200 space-y-3 bg-white">
            <div className="space-y-1.5 text-xs text-slate-600">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-bold text-slate-900 font-tabular">
                  ₹{cartSubtotal.toFixed(0)}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Estimated Tax (8%)</span>
                <span className="font-bold text-slate-900 font-tabular">
                  ₹{cartTax.toFixed(0)}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="font-bold text-slate-900 font-tabular">
                  {cartShipping === 0 ? (
                    <span className="text-emerald-600 font-extrabold">FREE</span>
                  ) : (
                    `₹${cartShipping.toFixed(0)}`
                  )}
                </span>
              </div>
              <div className="flex justify-between text-base font-black text-slate-900 pt-2 border-t border-slate-100">
                <span>Total Amount</span>
                <span className="font-tabular text-teal-700">
                  ₹{cartTotal.toFixed(0)}
                </span>
              </div>
            </div>

            <Button
              variant="primary"
              size="lg"
              className="w-full bg-teal-700 hover:bg-teal-800 shadow-lg shadow-teal-700/30 py-3 border-transparent"
              onClick={() => {
                setIsCartOpen(false);
                setIsCheckoutOpen(true);
              }}
              icon={ArrowRight}
            >
              Proceed to Checkout (₹{cartTotal.toFixed(0)})
            </Button>
          </div>
        )}

      </div>
    </Drawer>
  );
};
