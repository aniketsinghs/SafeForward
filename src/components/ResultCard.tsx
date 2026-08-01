import React, { useState, useEffect } from 'react';
import { AnalysisResult } from '../types';
import {
  ShieldCheck,
  ShieldAlert,
  AlertOctagon,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Volume2,
  VolumeX,
  Copy,
  Check,
  ArrowRight,
  Share2,
  RotateCcw,
  Sparkles,
} from 'lucide-react';

interface ResultCardProps {
  result: AnalysisResult;
  onReset: () => void;
  fontSize: 'normal' | 'large';
}

export const ResultCard: React.FC<ResultCardProps> = ({ result, onReset, fontSize }) => {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    // Stop speech synthesis if component unmounts or result changes
    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [result]);

  const handleSpeak = () => {
    if (!('speechSynthesis' in window)) {
      alert('Text-to-speech is not supported in this browser.');
      return;
    }

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    const textToRead = `Verdict: ${result.verdict}. Confidence: ${result.confidence} percent. ${result.plain_explanation}. What you should do next: ${result.safe_action}`;
    const utterance = new SpeechSynthesisUtterance(textToRead);
    utterance.rate = 0.9; // slightly slower for elderly listeners

    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const handleCopySummary = async () => {
    const summaryText = `[SafeForward Scam Check Result]
Verdict: ${result.verdict} (${result.confidence}% confidence)
Explanation: ${result.plain_explanation}
Recommended Action: ${result.safe_action}
Checked with SafeForward app.`;

    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch (err) {
      console.error('Failed to copy text', err);
    }
  };

  // Verdict design styling configuration
  const getVerdictDetails = () => {
    switch (result.verdict) {
      case 'SAFE':
        return {
          bg: 'bg-emerald-50 border-emerald-300',
          badgeBg: 'bg-emerald-600 text-white shadow-emerald-600/20',
          icon: <ShieldCheck className="w-8 h-8 sm:w-10 sm:h-10 text-white" />,
          title: 'LOOKS SAFE',
          subtitle: 'No common scam indicators detected',
          textColor: 'text-emerald-950',
          cardBorder: 'border-emerald-300',
          headerBg: 'bg-emerald-100/70',
          flagIcon: <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />,
          actionBg: 'bg-emerald-100/80 border-emerald-300 text-emerald-950',
        };
      case 'SUSPICIOUS':
        return {
          bg: 'bg-amber-50 border-amber-300',
          badgeBg: 'bg-amber-500 text-slate-950 shadow-amber-500/20',
          icon: <ShieldAlert className="w-8 h-8 sm:w-10 sm:h-10 text-slate-950" />,
          title: 'SUSPICIOUS MESSAGE',
          subtitle: 'Proceed with caution and verify independently',
          textColor: 'text-amber-950',
          cardBorder: 'border-amber-300',
          headerBg: 'bg-amber-100/70',
          flagIcon: <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0" />,
          actionBg: 'bg-amber-100/80 border-amber-300 text-amber-950',
        };
      case 'LIKELY SCAM':
      default:
        return {
          bg: 'bg-rose-50 border-rose-300',
          badgeBg: 'bg-rose-600 text-white shadow-rose-600/20',
          icon: <AlertOctagon className="w-8 h-8 sm:w-10 sm:h-10 text-white" />,
          title: 'LIKELY SCAM',
          subtitle: 'High risk of fraud or phishing attempt',
          textColor: 'text-rose-950',
          cardBorder: 'border-rose-300',
          headerBg: 'bg-rose-100/70',
          flagIcon: <XCircle className="w-5 h-5 text-rose-600 flex-shrink-0" />,
          actionBg: 'bg-rose-100/80 border-rose-300 text-rose-950',
        };
    }
  };

  const config = getVerdictDetails();

  return (
    <div
      className={`rounded-3xl border-3 shadow-xl overflow-hidden transition-all bg-white ${config.cardBorder}`}
    >
      {/* Top Banner Header with Badge & Read Aloud button */}
      <div className={`p-5 sm:p-6 border-b-2 ${config.headerBg} ${config.cardBorder}`}>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3 sm:gap-4">
            <div className={`p-3 rounded-2xl shadow-lg ${config.badgeBg} flex items-center justify-center`}>
              {config.icon}
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span
                  className={`px-4 py-1.5 rounded-full font-black tracking-wide text-lg sm:text-2xl uppercase shadow-sm ${config.badgeBg}`}
                >
                  {result.verdict}
                </span>
                <span className="text-sm font-extrabold bg-white/80 text-slate-800 px-3 py-1 rounded-full border border-slate-300">
                  {result.confidence}% Confidence
                </span>
              </div>
              <p className="text-slate-700 font-bold text-sm sm:text-base mt-1">{config.subtitle}</p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-stretch sm:self-auto justify-end">
            {'speechSynthesis' in window && (
              <button
                type="button"
                onClick={handleSpeak}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-sm sm:text-base transition-all border ${
                  isSpeaking
                    ? 'bg-rose-600 text-white border-rose-700 animate-pulse'
                    : 'bg-white text-slate-800 border-slate-300 hover:bg-slate-100 shadow-xs'
                }`}
                title="Listen to verdict read aloud"
              >
                {isSpeaking ? (
                  <>
                    <VolumeX className="w-5 h-5" />
                    <span>Stop Voice</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="w-5 h-5 text-indigo-600" />
                    <span>Read Aloud</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="p-5 sm:p-7 space-y-6">
        {/* Section 1: Plain Simple Explanation */}
        <div className="space-y-2">
          <h3
            className={`font-black text-slate-900 flex items-center gap-2 ${
              fontSize === 'large' ? 'text-xl sm:text-2xl' : 'text-lg sm:text-xl'
            }`}
          >
            <span className="text-indigo-600 font-bold">💬</span>
            What This Message Means:
          </h3>
          <div
            className={`p-4 sm:p-5 rounded-2xl bg-slate-50 border-2 border-slate-200 text-slate-800 font-medium ${
              fontSize === 'large' ? 'text-xl sm:text-2xl leading-relaxed' : 'text-base sm:text-lg leading-relaxed'
            }`}
          >
            {result.plain_explanation}
          </div>
        </div>

        {/* Section 2: Red Flags List */}
        {result.red_flags && result.red_flags.length > 0 && (
          <div className="space-y-3">
            <h3
              className={`font-black text-slate-900 flex items-center gap-2 ${
                fontSize === 'large' ? 'text-xl sm:text-2xl' : 'text-lg sm:text-xl'
              }`}
            >
              <span className="text-rose-600 font-bold">⚠️</span>
              Warning Signs Found ({result.red_flags.length}):
            </h3>
            <ul className="space-y-2.5">
              {result.red_flags.map((flag, idx) => (
                <li
                  key={idx}
                  className={`flex items-start gap-3 p-3.5 sm:p-4 rounded-xl bg-rose-50/70 border border-rose-200 text-slate-900 font-semibold ${
                    fontSize === 'large' ? 'text-lg sm:text-xl' : 'text-base sm:text-lg'
                  }`}
                >
                  {config.flagIcon}
                  <span>{flag}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Section 3: Recommended Action Box */}
        <div className="space-y-2">
          <h3
            className={`font-black text-slate-900 flex items-center gap-2 ${
              fontSize === 'large' ? 'text-xl sm:text-2xl' : 'text-lg sm:text-xl'
            }`}
          >
            <span className="text-emerald-600 font-bold">🛡️</span>
            What You Should Do Next:
          </h3>
          <div
            className={`p-5 sm:p-6 rounded-2xl border-2 font-bold ${config.actionBg} ${
              fontSize === 'large' ? 'text-xl sm:text-2xl leading-relaxed' : 'text-lg sm:text-xl leading-relaxed'
            }`}
          >
            {result.safe_action}
          </div>
        </div>

        {/* Action Controls & Share Buttons */}
        <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <button
            type="button"
            onClick={onReset}
            className={`w-full sm:w-auto px-6 py-3.5 rounded-xl font-bold bg-slate-900 text-white hover:bg-slate-800 transition-colors flex items-center justify-center gap-2 ${
              fontSize === 'large' ? 'text-lg' : 'text-base'
            }`}
          >
            <RotateCcw className="w-5 h-5" />
            <span>Check Another Message</span>
          </button>

          <button
            type="button"
            onClick={handleCopySummary}
            className={`w-full sm:w-auto px-5 py-3.5 rounded-xl font-bold border-2 border-slate-300 text-slate-800 hover:bg-slate-100 transition-colors flex items-center justify-center gap-2 ${
              fontSize === 'large' ? 'text-lg' : 'text-base'
            }`}
          >
            {copied ? (
              <>
                <Check className="w-5 h-5 text-emerald-600" />
                <span className="text-emerald-700">Copied to Clipboard!</span>
              </>
            ) : (
              <>
                <Share2 className="w-5 h-5 text-indigo-600" />
                <span>Copy Summary for Family</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
