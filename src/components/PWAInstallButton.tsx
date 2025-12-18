'use client';

import { usePWAInstall } from '@/hooks/usePWAInstall';
import { useEffect, useState } from 'react';

export const PWAInstallButton = () => {
  const { isInstallable, isInstalled, install } = usePWAInstall();
  const [isMobile, setIsMobile] = useState(false);
  const [isInstalling, setIsInstalling] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      const userAgent = navigator.userAgent || navigator.vendor || (window as any).opera;
      const isMobileDevice = /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(userAgent);
      setIsMobile(isMobileDevice);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleInstall = async () => {
    if (isInstalling) return;
    
    setIsInstalling(true);
    const success = await install();
    setIsInstalling(false);
    
    if (success) {
      console.log('PWA installed successfully!');
    }
  };


  // Don't show if not mobile, not installable, or already installed
  if (!isMobile || !isInstallable || isInstalled) {
    return null;
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 md:hidden">
      <button
        onClick={handleInstall}
        disabled={isInstalling}
        className="bg-gradient-to-r from-red-600 to-yellow-500 text-white px-6 py-3 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center gap-2 font-semibold"
      >
        <svg
          className="w-5 h-5"
          fill="currentColor"
          viewBox="0 0 20 20"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" />
        </svg>
        {isInstalling ? 'Installing...' : 'Install App'}
      </button>
    </div>
  );
};