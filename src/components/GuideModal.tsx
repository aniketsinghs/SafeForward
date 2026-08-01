import React from 'react';
import { X, ShieldCheck, AlertTriangle, PhoneCall, Key, Gift } from 'lucide-react';

interface GuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  fontSize: 'normal' | 'large';
}

export const GuideModal: React.FC<GuideModalProps> = ({ isOpen, onClose, fontSize }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-2xl w-full border-2 border-slate-300 shadow-2xl overflow-hidden my-8">
        <div className="bg-slate-900 text-white p-5 sm:p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-7 h-7 text-emerald-400" />
            <h2 className="text-xl sm:text-2xl font-extrabold">Golden Rules for Digital Safety</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-slate-800 text-slate-300 hover:text-white transition-colors"
            aria-label="Close guide"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
          <div className="space-y-4">
            <div className="flex items-start gap-4 p-4 rounded-2xl bg-amber-50 border border-amber-200">
              <PhoneCall className="w-6 h-6 text-amber-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-slate-900 text-lg">1. Banks never ask for secret passwords or PINs</h3>
                <p className="text-slate-700 text-sm sm:text-base mt-1">
                  If someone calls or texts claiming to be your bank and asking for an OTP code, hang up immediately. Call the phone number listed on your physical bank card.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-2xl bg-rose-50 border border-rose-200">
              <Gift className="w-6 h-6 text-rose-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-slate-900 text-lg">2. Nobody gives away millions or gift cards for free</h3>
                <p className="text-slate-700 text-sm sm:text-base mt-1">
                  If a message claims you won a lottery or draw you never entered, it is 100% a scam to steal your money or identity.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-2xl bg-purple-50 border border-purple-200">
              <Key className="w-6 h-6 text-purple-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-slate-900 text-lg">3. Always verify family emergency messages</h3>
                <p className="text-slate-700 text-sm sm:text-base mt-1">
                  If a relative texts from an unknown number asking for money urgently because of an accident or lost phone, call them directly on their regular number before sending anything.
                </p>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 text-center">
            <button
              onClick={onClose}
              className="w-full sm:w-auto px-8 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold rounded-xl text-lg transition-colors shadow-md"
            >
              Got It, Back to Checking Messages
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
