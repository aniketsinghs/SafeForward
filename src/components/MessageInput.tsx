import React from 'react';
import { ShieldCheck, Clipboard, X, Search, AlertCircle } from 'lucide-react';

interface MessageInputProps {
  message: string;
  setMessage: (msg: string) => void;
  onAnalyze: () => void;
  isLoading: boolean;
  fontSize: 'normal' | 'large';
  onClear: () => void;
}

export const MessageInput: React.FC<MessageInputProps> = ({
  message,
  setMessage,
  onAnalyze,
  isLoading,
  fontSize,
  onClear,
}) => {
  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        setMessage(text);
      }
    } catch (err) {
      console.warn('Clipboard read failed:', err);
    }
  };

  return (
    <div className="bg-white rounded-2xl border-2 border-slate-300 shadow-md p-4 sm:p-6 space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <label
          htmlFor="message-input"
          className={`font-extrabold text-slate-900 flex items-center gap-2 ${
            fontSize === 'large' ? 'text-xl sm:text-2xl' : 'text-lg sm:text-xl'
          }`}
        >
          <span className="flex items-center justify-center w-7 h-7 rounded-full bg-slate-900 text-white text-sm">
            1
          </span>
          Paste or type your forwarded message here:
        </label>

        <div className="flex items-center gap-2">
          {message.trim().length > 0 && (
            <button
              type="button"
              onClick={onClear}
              className="flex items-center gap-1 text-slate-600 hover:text-slate-900 hover:bg-slate-100 px-3 py-1.5 rounded-lg text-sm font-semibold transition-colors border border-slate-200"
            >
              <X className="w-4 h-4" />
              <span>Clear Text</span>
            </button>
          )}

          <button
            type="button"
            onClick={handlePaste}
            className="flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 px-3 py-1.5 rounded-lg text-sm font-semibold transition-colors border border-slate-300"
            title="Paste text from clipboard"
          >
            <Clipboard className="w-4 h-4 text-slate-600" />
            <span>Paste From Clipboard</span>
          </button>
        </div>
      </div>

      <div className="relative">
        <textarea
          id="message-input"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Paste WhatsApp message, SMS text, or email here... (e.g. 'Congratulations! You won $750,000 lottery! Click link to claim...')"
          rows={6}
          className={`w-full p-4 sm:p-5 rounded-xl border-2 border-slate-300 focus:border-emerald-600 focus:ring-4 focus:ring-emerald-500/20 outline-none transition-all text-slate-900 font-medium placeholder:text-slate-400 bg-slate-50/50 resize-y ${
            fontSize === 'large' ? 'text-xl sm:text-2xl leading-relaxed' : 'text-base sm:text-lg leading-relaxed'
          }`}
        />

        {message.trim().length > 0 && (
          <div className="text-right mt-1.5 text-xs sm:text-sm text-slate-500 font-medium">
            {message.trim().length} characters entered
          </div>
        )}
      </div>

      {/* Primary Action Button */}
      <button
        type="button"
        onClick={onAnalyze}
        disabled={isLoading || !message.trim()}
        className={`w-full py-4 sm:py-5 px-6 rounded-2xl font-extrabold text-white flex items-center justify-center gap-3 transition-all shadow-lg ${
          isLoading || !message.trim()
            ? 'bg-slate-300 text-slate-500 cursor-not-allowed border-0 shadow-none'
            : 'bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 shadow-emerald-700/20 hover:shadow-emerald-700/30 text-white cursor-pointer transform hover:-translate-y-0.5'
        } ${fontSize === 'large' ? 'text-xl sm:text-2xl' : 'text-lg sm:text-xl'}`}
      >
        {isLoading ? (
          <>
            <div className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin" />
            <span>Checking Message Safety...</span>
          </>
        ) : (
          <>
            <ShieldCheck className="w-7 h-7 sm:w-8 sm:h-8" />
            <span>Check This Message</span>
          </>
        )}
      </button>

      {!message.trim() && (
        <p className="text-center text-slate-500 text-sm font-medium flex items-center justify-center gap-1.5">
          <AlertCircle className="w-4 h-4 text-slate-400" />
          Paste a message above or tap one of the example buttons above to test.
        </p>
      )}
    </div>
  );
};
