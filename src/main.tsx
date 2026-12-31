import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { SaveFailureToast } from './components/SaveFailureToast';
import { BadgeUnlockToast } from './components/BadgeUnlockToast';
import './index.css';
import { registerSW } from 'virtual:pwa-register';

if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
  registerSW({ immediate: true });
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <>
      <App />
      <SaveFailureToast />
      <BadgeUnlockToast />
    </>
  </StrictMode>,
);
