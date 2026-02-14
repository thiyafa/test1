
import React, { useState, useEffect } from 'react';
import { AppData, DeviceType } from '../types';

interface AppDetailProps {
  device: DeviceType;
  app: AppData;
  onLaunch: () => void;
}

export const AppDetail: React.FC<AppDetailProps> = ({ device, app, onLaunch }) => {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const isAndroid = device === DeviceType.ANDROID;

  useEffect(() => {
    const handleBeforeInstallPrompt = (e: any) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    if (window.matchMedia('(display-mode: standalone)').matches) {
      setIsInstalled(true);
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setDeferredPrompt(null);
      }
    } else {
      // If prompt isn't available (iOS or already installed), trigger launch/navigation
      onLaunch();
    }
  };

  return (
    <div className="flex flex-col animate-fadeIn bg-white min-h-screen">
      {/* Platform Specific Top Bars */}
      {isAndroid ? (
        <div className="p-4 flex items-center justify-between sticky top-0 bg-white z-20">
          <div className="flex items-center space-x-6">
            <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <div className="flex items-center space-x-4">
            <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"/>
            </svg>
          </div>
        </div>
      ) : (
        <div className="px-5 pt-12 pb-2 flex justify-end sticky top-0 bg-white/80 backdrop-blur-md z-20">
           <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white text-xs font-bold">M</div>
        </div>
      )}

      {/* Main App Info Section */}
      {isAndroid ? (
        <div className="px-5 py-2">
          <div className="flex space-x-6 items-start">
            <img src={app.icon} className="w-16 h-16 rounded-xl shadow-sm border border-gray-100" alt="App Icon" />
            <div className="flex-1">
              <h1 className="text-xl font-medium text-gray-900 leading-tight">{app.name}</h1>
              <p className="text-green-800 text-sm font-semibold mt-1">{app.developer}</p>
              <p className="text-gray-500 text-xs mt-0.5">Contains ads • In-app purchases</p>
            </div>
          </div>
          <div className="flex space-x-4 overflow-x-auto py-6 text-center scrollbar-hide">
            <div className="min-w-[80px]">
              <div className="flex items-center justify-center font-medium text-sm text-gray-900">{app.rating} ★</div>
              <div className="text-[10px] text-gray-500 mt-1 uppercase tracking-tighter font-bold">{app.reviewsCount} reviews</div>
            </div>
            <div className="min-w-[1px] h-8 bg-gray-200 self-center"></div>
            <div className="min-w-[80px]">
              <div className="font-medium text-sm text-gray-900">12 MB</div>
              <div className="text-[10px] text-gray-500 mt-1 uppercase tracking-tighter font-bold">Rated for 3+</div>
            </div>
            <div className="min-w-[1px] h-8 bg-gray-200 self-center"></div>
            <div className="min-w-[80px]">
              <div className="font-medium text-sm text-gray-900">{app.downloads}</div>
              <div className="text-[10px] text-gray-500 mt-1 uppercase tracking-tighter font-bold">Downloads</div>
            </div>
          </div>
          <button 
            onClick={handleInstallClick}
            className="w-full bg-green-700 text-white font-medium py-2 rounded-md active:bg-green-800 transition-colors mb-6 shadow-sm"
          >
            {isInstalled ? 'Open' : 'Install'}
          </button>
        </div>
      ) : (
        <div className="px-5 py-2">
          <div className="flex space-x-4 items-start mb-6">
            <img src={app.icon} className="w-28 h-28 rounded-[22%] shadow-xl border border-gray-100" alt="App Icon" />
            <div className="flex-1 pt-1">
              <h1 className="text-xl font-bold text-gray-900 leading-tight">{app.name}</h1>
              <p className="text-gray-400 text-sm font-medium">{app.category}</p>
              <div className="flex items-center space-x-2 mt-5">
                <button 
                  onClick={handleInstallClick}
                  className="bg-blue-600 text-white font-bold px-8 py-1.5 rounded-full text-sm active:bg-blue-700 shadow-md"
                >
                  {isInstalled ? 'OPEN' : 'GET'}
                </button>
                <div className="text-blue-600 p-1">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M15 8a3 3 0 10-2.977-2.63l-4.94 2.47a3 3 0 100 4.319l4.94 2.47a3 3 0 10.895-1.789l-4.94-2.47a3.027 3.027 0 000-.74l4.94-2.47C13.456 7.68 14.19 8 15 8z"/></svg>
                </div>
              </div>
              <p className="text-[10px] text-gray-400 mt-2 font-bold uppercase tracking-widest">In-App Purchases</p>
            </div>
          </div>
          <div className="flex justify-between border-t border-b border-gray-100 py-4 text-center">
            <div className="flex-1">
              <div className="text-[10px] text-gray-400 font-bold uppercase tracking-tighter">{app.reviewsCount} RATINGS</div>
              <div className="text-lg font-bold text-gray-500">4.8 ★</div>
            </div>
            <div className="w-[1px] bg-gray-100 h-8 self-center"></div>
            <div className="flex-1">
              <div className="text-[10px] text-gray-400 font-bold uppercase tracking-tighter">AGE</div>
              <div className="text-lg font-bold text-gray-500">4+</div>
            </div>
            <div className="w-[1px] bg-gray-100 h-8 self-center"></div>
            <div className="flex-1">
              <div className="text-[10px] text-gray-400 font-bold uppercase tracking-tighter">SIZE</div>
              <div className="text-lg font-bold text-gray-500">12MB</div>
            </div>
          </div>
        </div>
      )}

      {/* Media Section */}
      <div className="py-6 overflow-hidden">
        <div className="px-5 mb-3 flex justify-between items-baseline">
          <h3 className="font-bold text-lg text-gray-900">{isAndroid ? 'Data safety' : 'Preview'}</h3>
          {!isAndroid && <span className="text-blue-600 text-xs font-semibold">iPhone</span>}
        </div>
        <div className="flex space-x-3 overflow-x-auto px-5 no-scrollbar pb-2">
          {app.screenshots.map((s, i) => (
            <img 
              key={i} 
              src={s} 
              className={`${isAndroid ? 'h-64 rounded-xl' : 'h-80 rounded-2xl'} w-auto border border-gray-100 shadow-sm transition-transform active:scale-95`} 
              alt="Screenshot" 
            />
          ))}
        </div>
      </div>

      {/* Description Section */}
      <div className="px-5 py-4 border-t border-gray-100">
        <h3 className="font-bold text-lg mb-2 text-gray-900">{isAndroid ? 'About this app' : 'Description'}</h3>
        <p className="text-sm text-gray-600 leading-relaxed line-clamp-4">
          {app.description}
        </p>
        <button className={`mt-2 font-semibold text-sm ${isAndroid ? 'text-green-800' : 'text-blue-600'}`}>More info</button>
      </div>

      {/* Info Rows */}
      <div className={`px-5 py-8 ${isAndroid ? 'bg-white' : 'bg-gray-50'} pb-24`}>
        <div className="space-y-4">
          <div className="flex justify-between text-sm py-2 border-b border-gray-100">
            <span className="text-gray-400">Provider</span>
            <span className="font-medium text-gray-700">{app.developer}</span>
          </div>
          <div className="flex justify-between text-sm py-2 border-b border-gray-100">
            <span className="text-gray-400">Category</span>
            <span className="font-medium text-gray-700">{app.category}</span>
          </div>
          <div className="flex justify-between text-sm py-2 border-b border-gray-100">
            <span className="text-gray-400">Copyright</span>
            <span className="font-medium text-gray-700">© 2024 {app.developer}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
