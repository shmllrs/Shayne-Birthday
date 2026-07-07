import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function FloatingClouds({ count = 12 }) {
  const [clouds, setClouds] = useState([]);

  useEffect(() => {
    const generated = Array.from({ length: count }).map((_, i) => ({
      id: i,
      size: Math.random() * 60 + 40, // 40px to 100px (larger for realistic clouds)
      left: `${Math.random() * 95}%`,
      delay: Math.random() * 6,
      duration: Math.random() * 12 + 10, // 10s to 22s slow drift
      opacity: Math.random() * 0.25 + 0.15,
    }));
    setClouds(generated);
  }, [count]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none -z-5">
      {clouds.map((c) => (
        <motion.div
          key={c.id}
          className="absolute"
          style={{
            left: c.left,
            top: '-15%',
            width: c.size,
            height: c.size * 0.6, // cloud proportions
            opacity: c.opacity,
          }}
          animate={{
            y: '115vh',
            x: ['0px', '30px', '-30px', '0px'],
            opacity: [0, c.opacity * 1.5, c.opacity * 1.5, 0],
          }}
          transition={{
            duration: c.duration,
            repeat: Infinity,
            delay: c.delay,
            ease: 'easeInOut',
          }}
        >
          <svg className="w-full h-full text-sky-blue/35 fill-current" viewBox="0 0 24 24">
            <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z" />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}
