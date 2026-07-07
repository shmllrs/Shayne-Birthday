import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function AnimatedBackground() {
  const [elements, setElements] = useState([]);

  useEffect(() => {
    const types = ['cloud', 'airplane', 'bubble'];
    const generated = Array.from({ length: 22 }).map((_, i) => {
      const type = types[Math.floor(Math.random() * types.length)];
      return {
        id: i,
        type,
        size: type === 'cloud' ? Math.random() * 50 + 50 : Math.random() * 18 + 14,
        left: `${Math.random() * 100}%`,
        top: Math.random() * 65 + 5, // Flight height (keep above sea of clouds)
        delay: Math.random() * 6,
        duration: type === 'airplane' ? Math.random() * 12 + 14 : Math.random() * 15 + 18,
        opacity: type === 'airplane' ? Math.random() * 0.15 + 0.15 : Math.random() * 0.25 + 0.2,
      };
    });
    setElements(generated);
  }, []);

  const getElementContent = (type) => {
    switch (type) {
      case 'cloud':
        return (
          <svg viewBox="0 0 24 24" className="fill-white/35 w-full h-full filter drop-shadow-[0_4px_8px_rgba(248,200,220,0.3)]">
            <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z" />
          </svg>
        );
      case 'airplane':
        return (
          <svg viewBox="0 0 24 24" className="fill-[#FFF]/15 w-full h-full transform rotate-[90deg] filter drop-shadow">
            <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L14 19v-5.5l7 2.5z" />
          </svg>
        );
      case 'bubble':
      default:
        return (
          <div className="w-full h-full rounded-full bg-white/10 border border-white/20" />
        );
    }
  };

  return (
    <div 
      className="fixed inset-0 pointer-events-none overflow-hidden -z-10"
      style={{
        backgroundColor: '#FFE5EC' // Solid pastel pink background
      }}
    >
      
      {/* 1. Slowly drifting clouds & cruising planes */}
      {elements.map((el) => {
        const isPlane = el.type === 'airplane';

        return (
          <motion.div
            key={el.id}
            className="absolute"
            style={{
              left: isPlane ? '-10%' : el.left,
              top: isPlane ? `${el.top}%` : undefined,
              width: el.size,
              height: isPlane ? el.size : el.size * 0.6,
              opacity: el.opacity,
              bottom: isPlane ? undefined : '-15%',
            }}
            animate={
              isPlane
                ? {
                    x: '120vw',
                    y: ['0px', '12px', '-12px', '0px'],
                  }
                : {
                    y: '-120vh',
                    x: ['0%', '6%', '-6%', '0%'],
                  }
            }
            transition={{
              duration: el.duration,
              repeat: Infinity,
              delay: el.delay,
              ease: 'linear',
            }}
          >
            {getElementContent(el.type)}
          </motion.div>
        );
      })}

      {/* 2. Parallax Sea of Clouds (Bottom backdrop) */}
      
      {/* Cloud Layer 1: Back (Indigo/Peach tint) */}
      <motion.div
        className="absolute bottom-[-10px] left-[-5%] right-[-5%] h-56 text-[#F8C8DC]/20 z-0 select-none pointer-events-none"
        animate={{ x: ['-1%', '1%', '-1%'], y: ['0px', '4px', '0px'] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      >
        <svg className="w-full h-full fill-current" viewBox="0 0 1440 320" preserveAspectRatio="none">
          <path d="M0,160 C320,240 480,80 800,200 C1120,320 1280,180 1440,240 L1440,320 L0,320 Z" />
        </svg>
      </motion.div>

      {/* Cloud Layer 2: Middle (Warm Peach) */}
      <motion.div
        className="absolute bottom-[-20px] left-[-8%] right-[-8%] h-48 text-[#FFE5D9]/30 z-1 select-none pointer-events-none"
        animate={{ x: ['2%', '-2%', '2%'], y: ['0px', '-5px', '0px'] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      >
        <svg className="w-full h-full fill-current" viewBox="0 0 1440 320" preserveAspectRatio="none">
          <path d="M0,120 C240,180 480,60 720,160 C960,260 1200,100 1440,200 L1440,320 L0,320 Z" />
        </svg>
      </motion.div>

      {/* Cloud Layer 3: Front (Sunset Pink) */}
      <motion.div
        className="absolute bottom-[-30px] left-[-6%] right-[-6%] h-36 text-white/40 z-2 select-none pointer-events-none"
        animate={{ x: ['-1.5%', '1.5%', '-1.5%'], y: ['0px', '3px', '0px'] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
      >
        <svg className="w-full h-full fill-current" viewBox="0 0 1440 320" preserveAspectRatio="none">
          <path d="M0,224 C288,180 576,280 864,200 C1152,120 1344,220 1440,160 L1440,320 L0,320 Z" />
        </svg>
      </motion.div>

      {/* Soft warm sunset gold mist overlay at the very bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-[#FFE5D9]/20 to-transparent pointer-events-none z-3" />
      
    </div>
  );
}
