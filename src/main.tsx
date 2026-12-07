import {App as CapacitorApp} from '@capacitor/app';
import {Capacitor} from '@capacitor/core';
import {createRoot} from 'react-dom/client';
import {registerSW} from 'virtual:pwa-register';
import App from './App.tsx';
import './index.css';

declare global {
  interface Window {
    __kfkShowPage?: (page: string) => void;
    __kfkToggleMenu?: (open?: boolean) => void;
    __kfkCurrentPage?: () => string;
  }
}

if (Capacitor.isNativePlatform()) {
  CapacitorApp.addListener('backButton', () => {
    const sheet = document.getElementById('sheet');
    if (sheet?.classList.contains('open')) {
      document.getElementById('shBg')?.click();
      return;
    }

    const stkSheet = document.getElementById('stkSheet');
    if (stkSheet?.classList.contains('open')) {
      document.getElementById('stkBg')?.click();
      return;
    }

    const syncDlg = document.getElementById('syncDlg');
    if (syncDlg?.classList.contains('open')) {
      syncDlg.classList.remove('open');
      return;
    }

    const menu = document.getElementById('menu');
    if (menu?.classList.contains('open')) {
      window.__kfkToggleMenu?.(false);
      return;
    }

    const current = window.__kfkCurrentPage?.() || 'home';
    if (current !== 'home') {
      window.__kfkShowPage?.('home');
      return;
    }

    CapacitorApp.exitApp();
  });
} else {
  registerSW({immediate: true});
}

createRoot(document.getElementById('root')!).render(<App />);
