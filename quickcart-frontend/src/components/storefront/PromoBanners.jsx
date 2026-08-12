import React from 'react';
import { Button } from '../ui/Button';

export const PromoBanner = ({ bgClass = 'bg-teal-50', title, imgUrl }) => {
  return (
    <div className={`w-full ${bgClass} rounded-3xl p-8 flex items-center justify-between overflow-hidden relative border border-slate-200/50`}>
      <div className="z-10 max-w-xs space-y-4">
        <h3 className="text-3xl font-black text-slate-900 leading-tight">
          {title || 'Upgrade your everyday.'}
        </h3>
        <Button 
          onClick={() => document.getElementById('recommended')?.scrollIntoView({ behavior: 'smooth' })}
          className="bg-teal-700 hover:bg-teal-800 text-white rounded-full px-6"
        >
          Explore Collection
        </Button>
      </div>
      
      {/* Decorative Image */}
      {imgUrl && (
        <div className="absolute right-0 top-0 bottom-0 w-1/2 h-full">
          <img 
            src={imgUrl} 
            alt="Promo" 
            className="w-full h-full object-cover object-left mask-image-linear-to-l"
          />
        </div>
      )}
    </div>
  );
};
