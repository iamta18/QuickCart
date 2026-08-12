import React from 'react';
import { Button } from '../ui/Button';
import { ArrowRight } from 'lucide-react';

export const HeroSection = () => {
  return (
    <section className="bg-amber-50/50 rounded-3xl p-8 lg:p-12 my-6 mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-12 border border-orange-100/50">
      
      {/* Text Content */}
      <div className="flex-1 max-w-xl space-y-6">
        <h1 className="text-5xl lg:text-6xl font-black text-slate-900 leading-[1.1] tracking-tight">
          Shop smarter.<br />Live better.
        </h1>
        <p className="text-slate-600 text-lg leading-relaxed max-w-md">
          Discover thousands of products at great prices, delivered right to your doorstep.
        </p>
        <div className="flex items-center gap-4 pt-2">
          <Button 
            onClick={() => document.getElementById('trending-now')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-teal-700 hover:bg-teal-800 text-white border-transparent px-8 py-3 shadow-lg shadow-teal-700/20"
          >
            Shop Now
          </Button>
          <Button 
            onClick={() => document.getElementById('flash-deals')?.scrollIntoView({ behavior: 'smooth' })}
            variant="outline" 
            className="text-teal-700 border-teal-700 hover:bg-teal-50 px-8 py-3 font-semibold"
          >
            Explore Deals
          </Button>
        </div>
      </div>

      {/* Image Collage */}
      <div className="flex-1 relative w-full h-[400px] hidden md:block">
        <div className="absolute top-0 left-[10%] w-48 h-48 rounded-2xl overflow-hidden shadow-xl border-4 border-white z-20 hover:scale-105 transition-transform duration-500">
          <img 
            src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&q=80" 
            alt="Headphones" 
            className="w-full h-full object-cover bg-rose-100"
          />
        </div>
        <div className="absolute top-[40%] right-[5%] w-64 h-[250px] rounded-2xl overflow-hidden shadow-xl border-4 border-white z-10 hover:scale-105 transition-transform duration-500">
          <img 
            src="https://images.unsplash.com/photo-1580828369061-0428d003bba3?auto=format&fit=crop&w=600&q=80" 
            alt="Delivery Woman" 
            className="w-full h-full object-cover bg-amber-100"
          />
        </div>
        <div className="absolute bottom-[5%] left-[25%] w-40 h-40 rounded-2xl overflow-hidden shadow-xl border-4 border-white z-30 hover:scale-105 transition-transform duration-500">
          <img 
            src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=400&q=80" 
            alt="Smartwatch" 
            className="w-full h-full object-cover bg-slate-100"
          />
        </div>
      </div>
    </section>
  );
};
