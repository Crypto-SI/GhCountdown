'use client';

import { useEffect, useState, memo } from 'react';

interface FloatingColor {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  duration: number;
  delay: number;
}

const FloatingColor = memo(({ color }: { color: FloatingColor }) => (
  <div
    className="absolute rounded-full opacity-20 blur-xl animate-float"
    style={{
      left: `${color.x}%`,
      top: `${color.y}%`,
      width: `${color.size}px`,
      height: `${color.size}px`,
      backgroundColor: color.color,
      animationDuration: `${color.duration}s`,
      animationDelay: `${color.delay}s`,
    }}
  />
));

FloatingColor.displayName = 'FloatingColor';

export function FloatingColors() {
  const [colors, setColors] = useState<FloatingColor[]>([]);

  useEffect(() => {
    const generateColors = () => {
      const newColors: FloatingColor[] = [];
      const flagColors = ['#CE1126', '#FCD116', '#006B3F']; // Ghana flag colors
      
      for (let i = 0; i < 15; i++) {
        newColors.push({
          id: i,
          x: Math.random() * 100,
          y: Math.random() * 100,
          size: Math.random() * 60 + 20,
          color: flagColors[Math.floor(Math.random() * flagColors.length)],
          duration: Math.random() * 10 + 15,
          delay: Math.random() * 5,
        });
      }
      
      setColors(newColors);
    };

    generateColors();
  }, []);

  return (
  <div className="fixed inset-0 pointer-events-none overflow-hidden">
    {colors.map((color) => (
      <FloatingColor key={color.id} color={color} />
    ))}
  </div>
);
}