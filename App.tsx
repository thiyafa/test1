
import React, { useState, useEffect, useCallback } from 'react';
import { AppDetail } from './components/AppDetail';
import { WebView } from './components/WebView';
import { AppData, ViewMode, DeviceType } from './types';
import { supabase } from './supabase';

// High-quality fallback data in case Supabase is unreachable or empty
const DEFAULT_MOCK_APP: AppData = {
  id: 'default-app',
  name: 'Premium Rewards Pro',
  developer: 'Global Tech Solutions',
  icon: 'https://images.unsplash.com/photo-1614680376593-902f74cf0d41?w=200&h=200&fit=crop',
  rating: 4.9,
  reviewsCount: '1.2M',
  downloads: '50M+',
  description: 'Experience the ultimate premium application designed for high-performance tasks and exclusive rewards. Join millions of satisfied users worldwide who have transformed their digital experience with our cutting-edge features and intuitive interface. Get started today and unlock the full potential of your device with our secure and reliable platform.',
  screenshots: [
    'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=800&fit=crop',
    'https://images.unsplash.com/photo-1526498460520-4c246339dccb?w=400&h=800&fit=crop',
    'https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?w=400&h=800&fit=crop'
  ],
  category: 'Productivity',
  promoUrl: 'https://example.com/offer' // Placeholder URL
};

const App: React.FC = () => {
  const [currentApp, setCurrentApp] = useState<AppData | null>(null);
  const [view, setView] = useState<ViewMode>(ViewMode.DETAIL);
  const [device, setDevice] = useState<DeviceType>(DeviceType.ANDROID);
  const [isStandalone, setIsStandalone] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  console.log('DEBUG: App component rendering. Loading state:', isLoading);

  const updateManifest = (app: AppData) => {
    console.log('DEBUG: Updating PWA manifest for:', app.name);
    try {
      const manifest = {
        name: app.name,
        short_name: app.name.split(' ')[0],
        start_url: window.location.origin + `/?id=${app.id}`,
        display: "standalone",
        background_color: "#ffffff",
        theme_color: "#0066ff",
        icons: [
          { src: app.icon, sizes: "192x192", type: "image/png" },
          { src: app.icon, sizes: "512x512", type: "image/png" }
        ]
      };
      
      const stringManifest = JSON.stringify(manifest);
      const base64Manifest = btoa(unescape(encodeURIComponent(stringManifest)));
      const manifestElement = document.getElementById('pwa-manifest') as HTMLLinkElement;
      if (manifestElement) {
        manifestElement.href = `data:application/json;base64,${base64Manifest}`;
        console.log('DEBUG: Manifest updated successfully');
      }
      document.title = app.name;
    } catch (e) {
      console.error("DEBUG: Failed to update manifest:", e);
    }
  };

  const fetchAppData = async () => {
    console.log('DEBUG: Starting fetchAppData...');
    try {
      setIsLoading(true);
      const urlParams = new URLSearchParams(window.location.search);
      const appIdFromUrl = urlParams.get('id');
      const savedAppId = localStorage.getItem('last_viewed_app_id');
      
      console.log('DEBUG: URL Param ID:', appIdFromUrl, 'Saved ID:', savedAppId);

      let query = supabase.from('apps').select('*');
      
      if (appIdFromUrl) {
        query = query.eq('id', appIdFromUrl);
      } else if (savedAppId) {
        query = query.eq('id', savedAppId);
      } else {
        query = query.order('created_at', { ascending: false }).limit(1);
      }

      console.log('DEBUG: Executing Supabase query...');
      const { data, error } = await query.single();

      if (error) {
        console.warn('DEBUG: Supabase fetch error, trying simple fallback:', error.message);
        // Try fallback to ANY record in the table
        const { data: fallbackData, error: fallbackError } = await supabase.from('apps').select('*').limit(1).single();
        
        if (fallbackData && !fallbackError) {
          console.log('DEBUG: Fallback record found in DB:', fallbackData.name);
          handleAppData(fallbackData);
        } else {
          console.warn('DEBUG: No data in DB or connection failed. Using local MOCK_APP.');
          handleAppData(DEFAULT_MOCK_APP);
        }
      } else if (data) {
        console.log('DEBUG: App data received from DB:', data.name);
        handleAppData(data);
      } else {
        console.warn('DEBUG: Query returned null. Using local MOCK_APP.');
        handleAppData(DEFAULT_MOCK_APP);
      }
    } catch (err) {
      console.error('DEBUG: Critical fetch error (likely Network/CORS):', err);
      handleAppData(DEFAULT_MOCK_APP);
    } finally {
      setIsLoading(false);
      console.log('DEBUG: fetchAppData finished');
    }
  };

  const handleAppData = (data: any) => {
    const app: AppData = {
      id: data.id,
      name: data.name,
      developer: data.developer,
      icon: data.icon,
      rating: data.rating,
      reviewsCount: data.reviews_count || data.reviewsCount,
      downloads: data.downloads,
      description: data.description,
      screenshots: data.screenshots || [],
      category: data.category,
      promoUrl: data.promo_url || data.promoUrl
    };
    setCurrentApp(app);
    updateManifest(app);
    localStorage.setItem('last_viewed_app_id', app.id);
  };

  useEffect(() => {
    console.log('DEBUG: useEffect triggered');
    const ua = navigator.userAgent.toLowerCase();
    const isIOS = /iphone|ipad|ipod/.test(ua);
    const isAndroid = /android/.test(ua);
    setDevice(isIOS ? DeviceType.IOS : DeviceType.ANDROID);
    console.log('DEBUG: Device detected:', isIOS ? 'IOS' : 'ANDROID');

    fetchAppData();

    const checkStandalone = window.matchMedia('(display-mode: standalone)').matches || (window.navigator as any).standalone === true;
    setIsStandalone(checkStandalone);
    console.log('DEBUG: Is Standalone (PWA):', checkStandalone);
    
    if (checkStandalone) {
      console.log('DEBUG: Standalone mode - switching to WebView');
      setView(ViewMode.WEBVIEW);
    }
  }, []);

  const handleLaunchApp = useCallback(() => {
    console.log('DEBUG: Launching WebView');
    setView(ViewMode.WEBVIEW);
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-white">
        <div className="w-12 h-12 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin mb-4"></div>
        <p className="text-gray-400 text-sm font-medium animate-pulse">Checking connection...</p>
      </div>
    );
  }

  // With local mock fallback, currentApp should almost never be null here
  if (!currentApp) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 text-center">
        <button onClick={() => window.location.reload()} className="bg-blue-600 text-white px-6 py-2 rounded-lg font-bold">
          Reload App
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {view === ViewMode.DETAIL && (
        <AppDetail 
          device={device} 
          app={currentApp} 
          onLaunch={handleLaunchApp}
        />
      )}

      {view === ViewMode.WEBVIEW && (
        <WebView 
          url={currentApp.promoUrl} 
          onBack={() => {
            if (!isStandalone) setView(ViewMode.DETAIL);
          }} 
        />
      )}
    </div>
  );
};

export default App;
