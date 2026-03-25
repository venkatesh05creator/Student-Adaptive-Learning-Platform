import React from 'react';

const CosmicBackground = ({ children }) => {
  // Generate 50 random particles for the cosmic dust effect
  const particles = Array.from({ length: 50 }).map((_, i) => {
    const size = Math.random() * 3 + 1; // 1px to 4px
    const left = Math.random() * 100;
    const top = Math.random() * 100;
    const animationDelay = Math.random() * 20;
    const animationDuration = Math.random() * 10 + 15; // 15s to 25s

    return (
      <div
        key={i}
        className="particle"
        style={{
          width: `${size}px`,
          height: `${size}px`,
          left: `${left}%`,
          top: `${top}%`,
          animationDelay: `-${animationDelay}s`,
          animationDuration: `${animationDuration}s`,
        }}
      />
    );
  });

  return (
    <div className="relative min-h-screen bg-space-void overflow-hidden text-text-bright">
      {/* Deep Space Gradients */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        {/* Purple Orb Top Left */}
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full opacity-30 blur-[120px] bg-glow-primary mix-blend-screen" />
        
        {/* Cyan Orb Bottom Right */}
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full opacity-20 blur-[100px] bg-glow-accent mix-blend-screen" />
        
        {/* Particles */}
        {particles}
      </div>

      {/* Main Content Layer */}
      <div className="relative z-10 min-h-screen flex flex-col">
        {children}
      </div>
    </div>
  );
};

export default CosmicBackground;
