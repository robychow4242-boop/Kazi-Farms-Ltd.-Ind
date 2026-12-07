import {Capacitor} from '@capacitor/core';
import {Download, X} from 'lucide-react';
import React, {useState} from 'react';
import {usePWAInstall} from '../hooks/usePWAInstall';

export const PWAInstallButton: React.FC = () => {
  const {isInstallable, isInstalled, isIOS, install} = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  if (isInstalled || dismissed || Capacitor.isNativePlatform()) {
    return null;
  }

  if (isInstallable) {
    return (
      <div className="fixed right-3 top-[74px] z-20 flex items-center gap-1 rounded-xl border border-[#ecdcda] bg-white/95 p-1 shadow-md backdrop-blur">
        <button
          type="button"
          onClick={install}
          className="flex items-center gap-1.5 rounded-lg bg-[#c8141f] px-3 py-1.5 text-xs font-bold text-white transition active:scale-95"
        >
          <Download className="h-3.5 w-3.5" />
          Install App
        </button>
        <button
          type="button"
          aria-label="Dismiss install prompt"
          onClick={() => setDismissed(true)}
          className="rounded-lg p-1.5 text-[#7a6a68] hover:bg-[#fdeaea]"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    );
  }

  if (isIOS) {
    return (
      <>
        <div className="fixed right-3 top-[74px] z-20 flex items-center gap-1 rounded-xl border border-[#ecdcda] bg-white/95 p-1 shadow-md backdrop-blur">
          <button
            type="button"
            onClick={() => setShowIOSGuide(true)}
            className="flex items-center gap-1.5 rounded-lg bg-[#c8141f] px-3 py-1.5 text-xs font-bold text-white"
          >
            <Download className="h-3.5 w-3.5" />
            Install App
          </button>
          <button
            type="button"
            aria-label="Dismiss install prompt"
            onClick={() => setDismissed(true)}
            className="rounded-lg p-1.5 text-[#7a6a68]"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        {showIOSGuide && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="w-full max-w-sm rounded-2xl bg-white p-5 shadow-xl">
              <h3 className="text-base font-bold text-[#2b1a1a]">
                Install KFK Orders on iPhone / iPad
              </h3>
              <p className="mt-2 text-sm text-[#7a6a68]">
                1. Tap the <strong>Share</strong> button in Safari toolbar.
                <br />
                2. Scroll down and tap <strong>Add to Home Screen</strong>.
              </p>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-4 w-full rounded-xl bg-[#fdeaea] py-2.5 text-sm font-bold text-[#c8141f]"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};
