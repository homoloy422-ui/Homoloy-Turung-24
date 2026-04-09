import React, { useState, useEffect } from 'react';

const BackgroundGrid: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden bg-neutral-950">
      {/* Main Background Image (Fixed) */}
      <div className="absolute inset-0 opacity-60">
        <img 
          src="https://misleading-copper-kxh6ju7dbg.edgeone.app/Dotted%20lattice%20on%20black%20background.png" 
          alt="Background" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        {/* Base Dark Overlay */}
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* Spotlight Effect with Blue Light */}
      <div 
        className="absolute inset-0 z-0 transition-opacity duration-300"
        style={{
          background: `
            radial-gradient(800px circle at ${mousePos.x}px ${mousePos.y}px, rgba(37, 99, 235, 0.25), transparent 80%),
            radial-gradient(400px circle at ${mousePos.x}px ${mousePos.y}px, rgba(255, 255, 255, 0.12), transparent 60%)
          `,
        }}
      />

      {/* Noise Texture Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.05] mix-blend-overlay"
        style={{
          backgroundImage: 'url("https://grainy-gradients.vercel.app/noise.svg")',
          filter: 'contrast(150%) brightness(100%)',
        }}
      />
      
      {/* Radial Gradient for depth and vignette - subtle */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)]" />
    </div>
  );
};

export default BackgroundGrid;
