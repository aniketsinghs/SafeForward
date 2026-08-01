import React from 'react';
import { Heart, ShieldCheck } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="mt-12 py-8 bg-slate-900 text-slate-300 border-t border-slate-800 text-center">
      <div className="max-w-4xl mx-auto px-4 space-y-3">
        <div className="flex items-center justify-center gap-2 text-emerald-400 font-extrabold text-lg sm:text-xl">
          <ShieldCheck className="w-6 h-6" />
          <span>SafeForward</span>
        </div>
        <p className="text-base sm:text-lg font-bold text-slate-200 flex items-center justify-center gap-2 flex-wrap">
          <span>Built to protect the people you love from digital scams</span>
          <Heart className="w-5 h-5 text-rose-500 fill-rose-500 inline" />
        </p>
        <p className="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto leading-relaxed">
          SafeForward uses AI to assist in identifying suspicious patterns, but always verify critical financial or medical decisions directly with trusted authorities or family.
        </p>
      </div>
    </footer>
  );
};
