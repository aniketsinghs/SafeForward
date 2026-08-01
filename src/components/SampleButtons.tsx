import React from 'react';
import { SAMPLE_MESSAGES } from '../data/samples';
import { SampleMessage } from '../types';
import { Sparkles, Gift, AlertCircle, HeartPulse, HeartHandshake } from 'lucide-react';

interface SampleButtonsProps {
  onSelectSample: (sample: SampleMessage) => void;
  activeSampleId?: string;
  fontSize: 'normal' | 'large';
}

export const SampleButtons: React.FC<SampleButtonsProps> = ({
  onSelectSample,
  activeSampleId,
  fontSize,
}) => {
  const getIcon = (id: string) => {
    switch (id) {
      case 'lottery':
        return <Gift className="w-4 h-4 text-amber-600" />;
      case 'bank':
        return <AlertCircle className="w-4 h-4 text-rose-600" />;
      case 'health':
        return <HeartPulse className="w-4 h-4 text-purple-600" />;
      case 'family':
        return <HeartHandshake className="w-4 h-4 text-emerald-600" />;
      default:
        return <Sparkles className="w-4 h-4 text-slate-600" />;
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label
          className={`font-bold text-slate-800 flex items-center gap-1.5 ${
            fontSize === 'large' ? 'text-lg sm:text-xl' : 'text-base'
          }`}
        >
          <Sparkles className="w-5 h-5 text-amber-500 fill-amber-100" />
          <span>Don't have a message ready? Try an example:</span>
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
        {SAMPLE_MESSAGES.map((sample) => {
          const isActive = activeSampleId === sample.id;
          return (
            <button
              key={sample.id}
              type="button"
              onClick={() => onSelectSample(sample)}
              className={`flex items-center justify-between p-3 rounded-xl border text-left font-medium transition-all shadow-xs ${
                isActive
                  ? 'bg-amber-50 border-amber-400 ring-2 ring-amber-400 text-amber-950 font-bold'
                  : 'bg-white border-slate-300 text-slate-800 hover:bg-slate-50 hover:border-slate-400 hover:shadow-md'
              } ${fontSize === 'large' ? 'text-base sm:text-lg py-3.5' : 'text-sm sm:text-base'}`}
            >
              <div className="flex items-center gap-2.5">
                {getIcon(sample.id)}
                <span>{sample.label}</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
