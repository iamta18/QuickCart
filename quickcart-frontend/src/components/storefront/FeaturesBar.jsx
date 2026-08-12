import React from 'react';
import { Truck, CreditCard, RefreshCw, ShieldCheck, HeadphonesIcon } from 'lucide-react';

const features = [
  { label: 'Fast Delivery', icon: Truck },
  { label: 'Secure Payments', icon: CreditCard },
  { label: 'Easy Returns', icon: RefreshCw },
  { label: 'Verified Products', icon: ShieldCheck },
  { label: '24/7 Support', icon: HeadphonesIcon },
];

export const FeaturesBar = () => {
  return (
    <div className="w-full bg-white border-y border-slate-200 py-8 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 divide-x divide-slate-100">
          {features.map((Feature, idx) => (
            <div key={idx} className="flex flex-col items-center justify-center gap-3 text-center px-4">
              <div className="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center text-slate-700">
                <Feature.icon className="w-6 h-6" />
              </div>
              <span className="text-sm font-bold text-slate-800">{Feature.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
