'use client';

import { useState, useEffect } from 'react';
import { useCountdown } from '@/hooks/useCountdown';
import { formatNumber } from '@/lib/countdown';

interface CountdownTimerProps {
  targetDate: Date;
}

export function CountdownTimer({ targetDate }: CountdownTimerProps) {
  const [mounted, setMounted] = useState(false);
  const timeLeft = useCountdown(targetDate);
  const [showTotalDays, setShowTotalDays] = useState(false);

  // Prevent hydration mismatch by only rendering countdown after client mount
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4 text-center animate-pulse-slow">
          Ghana Countdown
        </h1>
        <p className="text-xl md:text-2xl text-white/90 mb-12 text-center">
          Journey to Ghana with Family
        </p>
        <div className="grid grid-cols-2 gap-4 md:gap-6 mb-12">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="bg-black/30 backdrop-blur-md rounded-2xl p-6 md:p-8 text-center border-2 border-white/20 shadow-2xl">
              <div className="text-4xl md:text-6xl lg:text-7xl font-bold text-white/50 mb-2">
                --
              </div>
              <div className="text-sm md:text-lg text-white/50 uppercase tracking-wider">
                Loading...
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4">
      <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4 text-center animate-pulse-slow">
        Ghana Countdown
      </h1>
      <p className="text-xl md:text-2xl text-white/90 mb-12 text-center">
        Journey to Ghana with Family
      </p>
      
      <div className="grid grid-cols-2 gap-4 md:gap-6 mb-12">
        {/* Months Card */}
        <div className="bg-black/30 backdrop-blur-md rounded-2xl p-6 md:p-8 text-center border-2 border-yellow-400/50 shadow-2xl transform hover:scale-105 transition-transform duration-300">
          <div className="text-4xl md:text-6xl lg:text-7xl font-bold text-yellow-400 mb-2">
            {formatNumber(timeLeft.months)}
          </div>
          <div className="text-sm md:text-lg text-white/80 uppercase tracking-wider">
            Months
          </div>
        </div>
        
        {/* Weeks Card */}
        <div className="bg-black/30 backdrop-blur-md rounded-2xl p-6 md:p-8 text-center border-2 border-red-500/50 shadow-2xl transform hover:scale-105 transition-transform duration-300">
          <div className="text-4xl md:text-6xl lg:text-7xl font-bold text-red-500 mb-2">
            {formatNumber(timeLeft.weeks)}
          </div>
          <div className="text-sm md:text-lg text-white/80 uppercase tracking-wider">
            Weeks
          </div>
        </div>
        
        {/* Days Card - Clickable to show total days */}
        <div
          className="bg-black/30 backdrop-blur-md rounded-2xl p-6 md:p-8 text-center border-2 border-green-500/50 shadow-2xl transform hover:scale-105 transition-transform duration-300 cursor-pointer"
          onClick={() => setShowTotalDays(!showTotalDays)}
        >
          <div className="text-4xl md:text-6xl lg:text-7xl font-bold text-green-400 mb-2">
            {showTotalDays ? formatNumber(timeLeft.totalDays) : formatNumber(timeLeft.days)}
          </div>
          <div className="text-sm md:text-lg text-white/80 uppercase tracking-wider">
            {showTotalDays ? 'Total Days' : 'Days'}
          </div>
        </div>
        
        {/* Hours Card */}
        <div className="bg-black/30 backdrop-blur-md rounded-2xl p-6 md:p-8 text-center border-2 border-yellow-400/50 shadow-2xl transform hover:scale-105 transition-transform duration-300">
          <div className="text-4xl md:text-6xl lg:text-7xl font-bold text-yellow-300 mb-2">
            {formatNumber(timeLeft.hours)}
          </div>
          <div className="text-sm md:text-lg text-white/80 uppercase tracking-wider">
            Hours
          </div>
        </div>
        
        {/* Minutes Card */}
        <div className="bg-black/30 backdrop-blur-md rounded-2xl p-6 md:p-8 text-center border-2 border-red-500/50 shadow-2xl transform hover:scale-105 transition-transform duration-300">
          <div className="text-4xl md:text-6xl lg:text-7xl font-bold text-red-400 mb-2">
            {formatNumber(timeLeft.minutes)}
          </div>
          <div className="text-sm md:text-lg text-white/80 uppercase tracking-wider">
            Minutes
          </div>
        </div>
        
        {/* Seconds Card */}
        <div className="bg-black/30 backdrop-blur-md rounded-2xl p-6 md:p-8 text-center border-2 border-green-400/50 shadow-2xl transform hover:scale-105 transition-transform duration-300">
          <div className="text-4xl md:text-6xl lg:text-7xl font-bold text-green-300 mb-2">
            {formatNumber(timeLeft.seconds)}
          </div>
          <div className="text-sm md:text-lg text-white/80 uppercase tracking-wider">
            Seconds
          </div>
        </div>
      </div>
      
      <div className="text-center">
        <p className="text-lg md:text-xl text-white/90 mb-2">
          Departing on July 9th, 2026 at 12:00 PM
        </p>
        <div className="flex items-center justify-center space-x-2">
          <div className="w-8 h-8 bg-yellow-400 rounded-full animate-pulse"></div>
          <div className="w-8 h-8 bg-red-500 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
          <div className="w-8 h-8 bg-green-500 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>
      </div>
    </div>
  );
}