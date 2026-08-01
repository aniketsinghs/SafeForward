import React, { useState } from 'react';
import { Header } from './components/Header';
import { SampleButtons } from './components/SampleButtons';
import { MessageInput } from './components/MessageInput';
import { ResultCard } from './components/ResultCard';
import { GuideModal } from './components/GuideModal';
import { Footer } from './components/Footer';
import { SampleMessage, AnalysisResult } from './types';
import { ShieldCheck, AlertCircle, RefreshCw, Sparkles, HeartHandshake } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [message, setMessage] = useState('');
  const [activeSampleId, setActiveSampleId] = useState<string | undefined>();
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fontSize, setFontSize] = useState<'normal' | 'large'>('normal');
  const [isGuideOpen, setIsGuideOpen] = useState(false);

  const handleSelectSample = (sample: SampleMessage) => {
    setMessage(sample.text);
    setActiveSampleId(sample.id);
    setError(null);
    setResult(null);
  };

  const handleClear = () => {
    setMessage('');
    setActiveSampleId(undefined);
    setError(null);
    setResult(null);
  };

  const toggleFontSize = () => {
    setFontSize((prev) => (prev === 'normal' ? 'large' : 'normal'));
  };

  const handleAnalyze = async () => {
    if (!message.trim()) return;

    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message }),
      });

      const contentType = response.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        const rawText = await response.text();
        console.error('Non-JSON server response:', response.status, rawText);
        if (response.status === 404) {
          throw new Error('API route /api/analyze returned 404 Not Found. If using Vercel, please verify that GEMINI_API_KEY is configured in Environment Variables and redeploy.');
        }
        throw new Error(`Server returned status ${response.status}. Please check your server environment variables.`);
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to analyze message.');
      }

      setResult(data);
    } catch (err: any) {
      console.error('Analysis error:', err);
      setError(
        err.message ||
          'Something went wrong while checking the message. Please check your internet connection and try again.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 flex flex-col font-sans selection:bg-emerald-200">
      {/* Header */}
      <Header
        fontSize={fontSize}
        toggleFontSize={toggleFontSize}
        onShowGuide={() => setIsGuideOpen(true)}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-6 sm:py-10 space-y-8">
        {/* Intro banner for senior users */}
        <div className="bg-emerald-900 text-emerald-50 rounded-2xl p-5 sm:p-6 border-2 border-emerald-700 shadow-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-xl sm:text-2xl font-black flex items-center gap-2">
              <ShieldCheck className="w-6 h-6 text-emerald-400" />
              Not sure if a message is real or a scam?
            </h2>
            <p className="text-emerald-200 text-base sm:text-lg font-medium">
              Copy any text you received on WhatsApp, SMS, or Email and paste it below. SafeForward will analyze it for you in seconds.
            </p>
          </div>
          <button
            onClick={() => setIsGuideOpen(true)}
            className="px-4 py-2.5 bg-emerald-800 hover:bg-emerald-700 text-emerald-100 font-bold rounded-xl border border-emerald-600 transition-colors text-sm sm:text-base flex-shrink-0 self-start sm:self-auto"
          >
            Safety Tips 💡
          </button>
        </div>

        {/* 1. Quick Example Buttons */}
        <section aria-label="Example Messages">
          <SampleButtons
            onSelectSample={handleSelectSample}
            activeSampleId={activeSampleId}
            fontSize={fontSize}
          />
        </section>

        {/* 2. Message Input Box */}
        <section aria-label="Message Input">
          <MessageInput
            message={message}
            setMessage={(msg) => {
              setMessage(msg);
              setActiveSampleId(undefined);
            }}
            onAnalyze={handleAnalyze}
            isLoading={isLoading}
            fontSize={fontSize}
            onClear={handleClear}
          />
        </section>

        {/* Error Alert */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="p-5 rounded-2xl bg-rose-50 border-2 border-rose-300 text-rose-900 space-y-3 shadow-md"
            >
              <div className="flex items-center gap-3">
                <AlertCircle className="w-6 h-6 text-rose-600 flex-shrink-0" />
                <h3 className="font-extrabold text-lg">Unable to check message</h3>
              </div>
              <p className="text-base font-medium">{error}</p>
              <button
                onClick={handleAnalyze}
                className="flex items-center gap-2 px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl text-sm transition-colors"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Try Again</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 3. Loading Animation & Status */}
        <AnimatePresence>
          {isLoading && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl p-8 sm:p-12 border-2 border-emerald-200 text-center shadow-lg space-y-6"
            >
              <div className="relative w-20 h-20 mx-auto flex items-center justify-center">
                <div className="absolute inset-0 border-4 border-emerald-200 border-t-emerald-600 rounded-full animate-spin" />
                <ShieldCheck className="w-10 h-10 text-emerald-600" />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-black text-slate-900">
                  Analyzing Your Message...
                </h3>
                <p className="text-slate-600 text-base sm:text-lg font-semibold max-w-md mx-auto">
                  Checking against known scam tactics, fake bank alerts, phishing links, and viral misinformation.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 4. Analysis Result Section */}
        <AnimatePresence>
          {result && !isLoading && (
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              aria-label="Analysis Results"
            >
              <ResultCard
                result={result}
                onReset={handleClear}
                fontSize={fontSize}
              />
            </motion.section>
          )}
        </AnimatePresence>
      </main>

      {/* Safety Tips Guide Modal */}
      <GuideModal
        isOpen={isGuideOpen}
        onClose={() => setIsGuideOpen(false)}
        fontSize={fontSize}
      />

      {/* Footer */}
      <Footer />
    </div>
  );
}
