'use client';

import { useEffect, useState } from 'react';

export function InstallBanner() {
  const [show, setShow] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<Event & { prompt: () => void } | null>(null);

  useEffect(() => {
    // Already installed as PWA — hide banner
    const isStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      ('standalone' in navigator && (navigator as { standalone?: boolean }).standalone === true);
    if (isStandalone) return;

    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as Event & { prompt: () => void });
      setShow(true);
    };

    window.addEventListener('beforeinstallprompt', handler);

    // On iOS Safari there's no beforeinstallprompt — show manual instructions
    const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
    const isSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
    if (isIOS && isSafari) setShow(true);

    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  async function handleInstall() {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      setShow(false);
    }
  }

  if (!show) return null;

  return (
    <div
      className="flex items-center justify-between gap-3 px-4 py-2.5 text-sm font-semibold"
      style={{ background: 'var(--accent)', color: 'var(--bg-deep)' }}
    >
      <span>🎳 Install Lane Master for the best experience</span>
      {deferredPrompt ? (
        <button
          onClick={handleInstall}
          className="shrink-0 px-3 py-1 rounded-lg text-xs font-bold"
          style={{ background: 'var(--bg-deep)', color: 'var(--accent)' }}
        >
          Install
        </button>
      ) : (
        <span className="shrink-0 text-xs opacity-80">Tap ⋮ → Add to Home Screen</span>
      )}
      <button onClick={() => setShow(false)} className="shrink-0 opacity-70 text-base leading-none">✕</button>
    </div>
  );
}
