import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Modal } from '../ui/Modal';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import {
  CreditCard,
  Lock,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  User,
  Mail,
  MapPin,
  Loader2
} from 'lucide-react';

export const StripeCheckout = () => {
  const {
    isCheckoutOpen,
    setIsCheckoutOpen,
    cart,
    cartSubtotal,
    cartTax,
    cartShipping,
    cartTotal,
    createOrder,
    user
  } = useApp();

  const [step, setStep] = useState('payment'); // 'payment' | 'processing' | 'success'
  const [placedOrder, setPlacedOrder] = useState(null);

  // Form State
  const [customerName, setCustomerName] = useState(user ? user.name : 'Sarah Jenkins');
  const [customerEmail, setCustomerEmail] = useState(user ? user.email : 'sarah.j@example.com');
  const [address, setAddress] = useState('742 Evergreen Terrace, Springfield, OR 97477');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvc, setCvc] = useState('');
  const [zip, setZip] = useState('');

  // 1-Click Test Card Filler Preset
  const handleFillTestCard = () => {
    setCardNumber('4242 4242 4242 4242');
    setExpiry('12/28');
    setCvc('424');
    setZip('97477');
  };

  const handlePaySubmit = (e) => {
    e.preventDefault();
    setStep('processing');

    // Simulate 1.5s processing delay
    setTimeout(async () => {
      try {
        const newOrderData = {
          customerDetails: {
            customerName: customerName || 'Valued Customer',
            customerEmail: customerEmail || 'customer@example.com',
            shippingAddress: address
          },
          items: cart.map(({ product, quantity }) => ({
            id: product.id,
            title: product.title,
            price: product.price,
            quantity
          }))
        };

        const res = await createOrder(newOrderData);
        setPlacedOrder(res); // Note: backend returns { newOrder, calculatedTotal } or similar. We rely on the returned object having an 'id'.
        setStep('success');
      } catch (err) {
        console.error('Checkout failed', err);
        setStep('payment');
      }
    }, 1500);
  };

  const handleClose = () => {
    setStep('payment');
    setPlacedOrder(null);
    setIsCheckoutOpen(false);
  };

  return (
    <Modal
      isOpen={isCheckoutOpen}
      onClose={handleClose}
      title={
        step === 'success'
          ? 'Payment Confirmed'
          : 'Stripe Secure Checkout'
      }
      maxWidth="max-w-2xl"
    >
      {step === 'processing' && (
        <div className="py-12 flex flex-col items-center justify-center text-center space-y-4">
          <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center animate-spin">
            <Loader2 className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">
            Processing Secure Payment with Stripe...
          </h3>
          <p className="text-xs text-slate-500 max-w-sm">
            Encrypting payment data using 256-bit SSL certificate. Please do not close or refresh this window.
          </p>
        </div>
      )}

      {step === 'payment' && (
        <form onSubmit={handlePaySubmit} className="space-y-6">
          {/* Test Mode Banner */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-3 flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-semibold text-blue-900">
              <Sparkles className="w-4 h-4 text-blue-600 shrink-0" />
              <span>Stripe Test Mode Activated</span>
            </div>
            <button
              type="button"
              onClick={handleFillTestCard}
              className="text-xs bg-blue-600 hover:bg-blue-700 text-white font-bold px-3 py-1 rounded-lg transition-colors shadow-xs"
            >
              Fill Test Card
            </button>
          </div>

          {/* Grid Layout: Customer info & Card details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Full Name"
              icon={User}
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              required
            />
            <Input
              label="Email Address"
              type="email"
              icon={Mail}
              value={customerEmail}
              onChange={(e) => setCustomerEmail(e.target.value)}
              required
            />
            <div className="sm:col-span-2">
              <Input
                label="Shipping Address"
                icon={MapPin}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Card Info Box */}
          <div className="space-y-3 pt-2">
            <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center justify-between">
              <span>Card Details</span>
              <span className="flex items-center gap-1 text-[11px] text-slate-400 font-normal">
                <Lock className="w-3 h-3 text-emerald-600" />
                End-to-End Encrypted
              </span>
            </h4>

            <div className="space-y-3 bg-slate-50 p-4 rounded-xl border border-slate-200">
              <Input
                placeholder="4242 4242 4242 4242"
                icon={CreditCard}
                value={cardNumber}
                onChange={(e) => setCardNumber(e.target.value)}
                required
              />
              <div className="grid grid-cols-3 gap-3">
                <Input
                  placeholder="MM / YY"
                  value={expiry}
                  onChange={(e) => setExpiry(e.target.value)}
                  required
                />
                <Input
                  placeholder="CVC"
                  value={cvc}
                  onChange={(e) => setCvc(e.target.value)}
                  required
                />
                <Input
                  placeholder="ZIP Code"
                  value={zip}
                  onChange={(e) => setZip(e.target.value)}
                  required
                />
              </div>
            </div>
          </div>

          {/* Order Summary Line Items */}
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2 text-xs">
            <div className="flex justify-between text-slate-600">
              <span>Subtotal ({cart.length} items)</span>
              <span className="font-bold text-slate-900 font-tabular">
                ?{cartSubtotal.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>Tax & Shipping</span>
              <span className="font-bold text-slate-900 font-tabular">
                ?{(cartTax + cartShipping).toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between text-sm font-black text-slate-900 pt-2 border-t border-slate-200">
              <span>Total Charge</span>
              <span className="text-blue-600 font-tabular">
                ?{cartTotal.toFixed(2)}
              </span>
            </div>
          </div>

          {/* Pay Button */}
          <Button
            type="submit"
            variant="success"
            size="lg"
            className="w-full shadow-lg shadow-emerald-600/30 py-3"
            icon={Lock}
          >
            Authorize & Pay ?{cartTotal.toFixed(2)}
          </Button>
        </form>
      )}

      {step === 'success' && placedOrder && (
        <div className="py-6 text-center space-y-6 animate-fade-in">
          <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/20">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <div>
            <h3 className="text-2xl font-black text-slate-900">
              Payment Successful!
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Order Reference:{' '}
              <span className="font-mono font-bold text-slate-800">
                {placedOrder.id || placedOrder.orderId}
              </span>
            </p>
          </div>

          {/* Receipt Breakdown */}
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-left space-y-3 max-w-md mx-auto text-xs">
            <div className="flex justify-between border-b border-slate-200 pb-2">
              <span className="font-bold text-slate-700">Customer:</span>
              <span className="text-slate-900">{placedOrder.customerName || customerName}</span>
            </div>
            <div className="flex justify-between border-b border-slate-200 pb-2">
              <span className="font-bold text-slate-700">Payment Status:</span>
              <span className="text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 uppercase">
                {placedOrder.status || 'PENDING'}
              </span>
            </div>
            <div className="flex justify-between border-b border-slate-200 pb-2">
              <span className="font-bold text-slate-700">Method:</span>
              <span className="text-slate-900">Stripe Card</span>
            </div>
            <div className="flex justify-between">
              <span className="font-bold text-slate-700">Total Paid:</span>
              <span className="text-slate-900 font-extrabold font-tabular text-sm">
                ?{placedOrder.totalAmount ? placedOrder.totalAmount.toFixed(2) : cartTotal.toFixed(2)}
              </span>
            </div>
          </div>

          <Button variant="primary" size="md" onClick={handleClose}>
            Back to Storefront
          </Button>
        </div>
      )}
    </Modal>
  );
};

