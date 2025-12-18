'use client';

import { useEffect, useState, memo } from 'react';

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  velocityX: number;
  velocityY: number;
  lifetime: number;
}

const Particle = memo(({ particle }: { particle: Particle }) => (
  <div
    className="absolute rounded-full"
    style={{
      left: `${particle.x}%`,
      top: `${particle.y}%`,
      width: `${particle.size}px`,
      height: `${particle.size}px`,
      backgroundColor: particle.color,
      opacity: particle.lifetime / 15,
      boxShadow: `0 0 ${particle.size * 2}px ${particle.color}`,
    }}
  />
));

Particle.displayName = 'Particle';

export function ParticleSystem() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const generateParticles = () => {
      const newParticles: Particle[] = [];
      const colors = ['#CE1126', '#FCD116', '#006B3F', '#FFFFFF'];
      
      for (let i = 0; i < 25; i++) {
        newParticles.push({
          id: i,
          x: Math.random() * 100,
          y: Math.random() * 100,
          size: Math.random() * 4 + 1,
          color: colors[Math.floor(Math.random() * colors.length)],
          velocityX: (Math.random() - 0.5) * 0.5,
          velocityY: (Math.random() - 0.5) * 0.5,
          lifetime: Math.random() * 10 + 5,
        });
      }
      
      setParticles(newParticles);
    };

    generateParticles();

    const interval = setInterval(() => {
      setParticles(prevParticles => 
        prevParticles.map(particle => ({
          ...particle,
          x: (particle.x + particle.velocityX + 100) % 100,
          y: (particle.y + particle.velocityY + 100) % 100,
          lifetime: particle.lifetime - 0.1,
        })).filter(particle => particle.lifetime > 0)
      );
    }, 100);

    return () => clearInterval(interval);
  }, []);

  return (
  <div className="fixed inset-0 pointer-events-none overflow-hidden">
    {particles.map((particle) => (
      <Particle key={particle.id} particle={particle} />
    ))}
  </div>
);
}