import { CountdownTimer } from '@/components/CountdownTimer';
import { FloatingColors } from '@/components/FloatingColors';
import { AnimatedStars } from '@/components/AnimatedStars';
import { GhanaMap } from '@/components/GhanaMap';
import { ParticleSystem } from '@/components/ParticleSystem';
import { PWAInstallButton } from '@/components/PWAInstallButton';

export default function Home() {
  // Target date: July 9th, 2026 at 12:00 PM (midday)
  const targetDate = new Date('2026-07-09T12:00:00');

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Background layers */}
      <FloatingColors />
      <ParticleSystem />
      <GhanaMap />
      <AnimatedStars />
      
      {/* Main content */}
      <CountdownTimer targetDate={targetDate} />
      
      {/* PWA Install Button - Mobile Only */}
      <PWAInstallButton />
    </div>
  );
}
