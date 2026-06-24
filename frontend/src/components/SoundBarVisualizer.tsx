import React from 'react';

interface SoundBarVisualizerProps {
  playing: boolean;
}

export const SoundBarVisualizer: React.FC<SoundBarVisualizerProps> = ({ playing }) => {
  if (!playing) return null;

  return (
    <div className="absolute inset-0 pointer-events-none flex justify-between items-end pb-24 px-4 opacity-50 z-10 overflow-hidden">
      {/* Left side bars */}
      <div className="flex gap-1.5 h-24 items-end">
        {[...Array(12)].map((_, i) => (
          <div
            key={`l-${i}`}
            className="w-2.5 bg-blue-500 rounded-t-sm shadow-[0_0_8px_rgba(59,130,246,0.8)]"
            style={{
              animation: `soundbar ${Math.random() * 0.4 + 0.4}s ease-in-out infinite alternate`,
              animationDelay: `${Math.random()}s`,
              height: '10%'
            }}
          />
        ))}
      </div>
      
      {/* Right side bars */}
      <div className="flex gap-1.5 h-24 items-end">
        {[...Array(12)].map((_, i) => (
          <div
            key={`r-${i}`}
            className="w-2.5 bg-blue-500 rounded-t-sm shadow-[0_0_8px_rgba(59,130,246,0.8)]"
            style={{
              animation: `soundbar ${Math.random() * 0.4 + 0.4}s ease-in-out infinite alternate`,
              animationDelay: `${Math.random()}s`,
              height: '10%'
            }}
          />
        ))}
      </div>

      <style>{`
        @keyframes soundbar {
          0% { height: 10%; opacity: 0.6; }
          100% { height: 100%; opacity: 1; }
        }
      `}</style>
    </div>
  );
};
