
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

console.log('DEBUG: index.tsx loaded');

const rootElement = document.getElementById('root');
if (!rootElement) {
  console.error("DEBUG: Root element NOT found in DOM");
  throw new Error("Could not find root element to mount to");
}

console.log('DEBUG: Mounting React application...');
const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Register service worker for PWA functionality
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').then(() => {
      console.log('DEBUG: Service Worker registered successfully');
    }).catch(err => {
      console.log('DEBUG: SW registration failed: ', err);
    });
  });
}
