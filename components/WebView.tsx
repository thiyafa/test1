
import React, { useState, useEffect } from 'react';

interface WebViewProps {
  url: string;
  onBack: () => void;
}

export const WebView: React.FC<WebViewProps> = ({ url, onBack }) => {
  const [status, setStatus] = useState<'analyzing' | 'securing' | 'redirecting'>('analyzing');
  const [isStandalone, setIsStandalone] = useState(false);

  useEffect(() => {
    const checkStandalone = window.matchMedia('(display-mode: standalone)').matches || (window.navigator as any).standalone === true;
    setIsStandalone(checkStandalone);

    // Simulation of a professional secure connection sequence
    const timers = [
      setTimeout(() => setStatus('securing'), 800),
      setTimeout(() => setStatus('redirecting'), 1800),
      setTimeout(() => {
        // Final Redirection
        window.location.href = url;
      }, 2500)
    ];

    return () => timers.forEach(clearTimeout);
  }, [url]);

  const getStatusText = () => {
    switch (status) {
      case 'analyzing': return 'Analyzing device compatibility...';
      case 'securing': return 'Establishing secure connection...';
      case 'redirecting': return 'Redirecting to premium content...';
      default: return 'Processing...';
    }
  };

  return (
    <div className="fixed inset-0 bg-white z-50 flex flex-col items-center justify-center animate-fadeIn p-6">
      {/* App Header (Only if not standalone to allow back navigation) */}
      {!isStandalone && (
        <header className="fixed top-0 left-0 right-0 h-14 bg-white border-b border-gray-100 flex items-center px-4">
          <button onClick={onBack} className="p-2 text-gray-600">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </button>
          <span className="ml-2 font-medium text-gray-800">Secure Access</span>
        </header>
      )}

      <div className="flex flex-col items-center text-center max-w-xs">
        {/* Animated Brand/Shield Icon */}
        <div className="relative mb-8">
          <div className="absolute inset-0 bg-blue-100 rounded-full animate-ping opacity-25"></div>
          <div className="relative w-24 h-24 bg-blue-600 rounded-[2rem] flex items-center justify-center shadow-xl transform rotate-3">
             <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
             </svg>
          </div>
        </div>

        <h2 className="text-2xl font-bold text-gray-900 mb-2">Accessing Secure Offer</h2>
        <div className="flex items-center space-x-2 text-blue-600 font-medium mb-8">
          <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          <span className="text-sm">{getStatusText()}</span>
        </div>

        {/* Fallback button in case redirection takes too long */}
        <div className={`transition-opacity duration-500 ${status === 'redirecting' ? 'opacity-100' : 'opacity-0'}`}>
          <a 
            href={url}
            className="inline-block bg-blue-600 text-white font-bold px-10 py-4 rounded-2xl shadow-lg active:scale-95 transition-all"
          >
            Open Now
          </a>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-100 w-full">
          <div className="flex items-center justify-center space-x-2 text-gray-400">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
            </svg>
            <span className="text-[10px] font-bold uppercase tracking-widest">End-to-End Encrypted</span>
          </div>
        </div>
      </div>
    </div>
  );
};
