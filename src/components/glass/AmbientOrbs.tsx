'use client';

import React from 'react';

export const AmbientOrbs: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Orb 1: Cyan / Sky glow at top left */}
      <div
        className="absolute top-[-5%] left-[10%] w-[380px] sm:w-[520px] h-[380px] sm:h-[520px] rounded-full bg-cyan-500/15 dark:bg-cyan-500/20 blur-[100px] sm:blur-[130px] animate-orb-1 transform-gpu"
        aria-hidden="true"
      />

      {/* Orb 2: Electric Indigo glow in middle right */}
      <div
        className="absolute top-[35%] right-[-5%] w-[420px] sm:w-[600px] h-[420px] sm:h-[600px] rounded-full bg-indigo-600/15 dark:bg-indigo-500/20 blur-[110px] sm:blur-[140px] animate-orb-2 transform-gpu"
        aria-hidden="true"
      />

      {/* Orb 3: Violet / Purple glow near bottom left */}
      <div
        className="absolute bottom-[10%] left-[5%] w-[400px] sm:w-[550px] h-[400px] sm:h-[550px] rounded-full bg-purple-600/12 dark:bg-purple-500/18 blur-[100px] sm:blur-[130px] animate-orb-3 transform-gpu"
        aria-hidden="true"
      />

      {/* Subtle background mesh grid */}
      <div
        className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-40"
        aria-hidden="true"
      />
    </div>
  );
};
