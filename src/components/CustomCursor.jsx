import React, { useEffect, useState } from 'react';

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [particles, setParticles] = useState([]);
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
      setIsVisible(true);

      // Spawn cloud contrail puff on move (throttled)
      if (Math.random() < 0.4) {
        const id = Math.random().toString(36).substr(2, 9);
        const newParticle = {
          id,
          x: e.clientX - 4, // spawn slightly behind the airplane tip
          y: e.clientY + 4,
          size: Math.random() * 6 + 4, // 4px to 10px
          vx: (Math.random() - 0.5) * 0.8,
          vy: Math.random() * 0.5 + 0.2, // drift up/away slowly
          opacity: 0.8,
        };
        setParticles((prev) => [...prev, newParticle].slice(-25));
      }
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    const handleMouseOver = (e) => {
      const target = e.target;
      const isInteractive = target.closest('a, button, [role="button"], input, select, textarea');
      setIsHovering(!!isInteractive);
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  // Update cloud contrail particles loop
  useEffect(() => {
    if (particles.length === 0) return;

    const interval = setInterval(() => {
      setParticles((prev) =>
        prev
          .map((p) => ({
            ...p,
            x: p.x + p.vx,
            y: p.y - p.vy,
            size: p.size + 0.2, // expand slightly like real smoke/clouds
            opacity: p.opacity - 0.05,
          }))
          .filter((p) => p.opacity > 0)
      );
    }, 20);

    return () => clearInterval(interval);
  }, [particles]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 pointer-events-none hidden lg:block" style={{ zIndex: 9999999 }}>
      {/* Condensation contrail puffs */}
      {particles.map((p) => (
        <div
          key={p.id}
          style={{
            position: 'fixed',
            left: p.x,
            top: p.y,
            width: p.size,
            height: p.size,
            transform: 'translate(-50%, -50%)',
            opacity: p.opacity,
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            borderRadius: '50%',
            filter: 'blur(1px)',
            boxShadow: '0 0 5px rgba(255, 255, 255, 0.6)',
          }}
        />
      ))}

      {/* Tilted Paper Airplane Cursor */}
      <div
        className="fixed pointer-events-none transition-transform duration-75 ease-out"
        style={{
          left: position.x,
          top: position.y,
          transform: `translate(-50%, -50%) scale(${isHovering ? 1.3 : 1})`,
        }}
      >
        <svg
          className="w-5 h-5 text-navy-blue drop-shadow-[0_0_4px_rgba(135,206,235,0.9)] transform -rotate-[45deg] origin-center"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
        </svg>
      </div>
    </div>
  );
}
