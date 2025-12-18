'use client';

export function GhanaMap() {
  return (
    <div className="fixed inset-0 pointer-events-none flex items-center justify-center opacity-20">
      <svg
        width="400"
        height="400"
        viewBox="0 0 200 200"
        className="animate-pulse-slow"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Simplified Ghana map outline */}
        <path
          d="M 100 30 
             C 120 30, 140 40, 150 60
             C 160 80, 160 100, 150 120
             C 140 140, 120 150, 100 150
             C 80 150, 60 140, 50 120
             C 40 100, 40 80, 50 60
             C 60 40, 80 30, 100 30 Z"
          fill="none"
          stroke="#FCD116"
          strokeWidth="2"
          className="drop-shadow-2xl"
        />
        
        {/* Inner details for more recognizable shape */}
        <path
          d="M 100 50
             C 110 50, 120 55, 125 65
             C 130 75, 130 85, 125 95
             C 120 105, 110 110, 100 110
             C 90 110, 80 105, 75 95
             C 70 85, 70 75, 75 65
             C 80 55, 90 50, 100 50 Z"
          fill="none"
          stroke="#CE1126"
          strokeWidth="1"
          opacity="0.7"
        />
        
        {/* Central black star */}
        <path
          d="M 100 70 L 103 78 L 111 79 L 105 84 L 107 92 L 100 87 L 93 92 L 95 84 L 89 79 L 97 78 Z"
          fill="black"
          className="animate-sparkle"
        />
      </svg>
    </div>
  );
}