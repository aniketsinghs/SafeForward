import React from 'react';
import { ShieldCheck, Type, Info } from 'lucide-react';

interface HeaderProps {
  fontSize: 'normal' | 'large';
  toggleFontSize: () => void;
  onShowGuide: () => void;
}

export const Header: React.FC<HeaderProps> = ({ fontSize, toggleFontSize, onShowGuide }) => {
  return (
    <header className="bg-slate-900 text-white shadow-md border-b border-slate-800">
      <div className="max-w-4xl mx-auto px-4 py-5 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 text-center sm:text-left">
          <div className="p-3 bg-emerald-500/20 text-emerald-400 rounded-2xl border border-emerald-500/30 flex items-center justify-center shadow-inner">
            <ShieldCheck className="w-8 h-8 sm:w-10 sm:h-10" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white flex items-center gap-2 justify-center sm:justify-start">
              SafeForward
              <span className="text-xs sm:text-sm font-semibold px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                Senior & Family Shield
              </span>
            </h1>
            <p className="text-slate-300 text-sm sm:text-base font-medium mt-0.5">
              Check forwarded WhatsApps, SMS, & emails for scams before you trust or share
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-center sm:self-auto">
          <button
            onClick={toggleFontSize}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-semibold border transition-all ${
              fontSize === 'large'
                ? 'bg-amber-400 text-slate-950 border-amber-300 shadow-sm'
                : 'bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-700'
            }`}
            title="Toggle larger text for easier reading"
            aria-label="Toggle text size"
          >
            <Type className="w-4 h-4" />
            <span>{fontSize === 'large' ? 'Text: Extra Large' : 'Text: Larger'}</span>
          </button>

          <button
            onClick={onShowGuide}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-semibold bg-slate-800 text-slate-200 border border-slate-700 hover:bg-slate-700 transition-all"
            title="How to use SafeForward"
          >
            <Info className="w-4 h-4" />
            <span className="hidden xs:inline">How It Works</span>
          </button>
        </div>
      </div>
    </header>
  );
};
