import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Countdown from '../components/Countdown';
import FloatingClouds from '../components/FloatingClouds';

export default function CountdownPage({ isUnlocked, setIsUnlocked, targetDate }) {
  const navigate = useNavigate();
  
  const checkIsPastTarget = () => {
    return +new Date() >= +new Date(targetDate);
  };

  const [isFinished, setIsFinished] = useState(checkIsPastTarget);

  const handleComplete = () => {
    setIsFinished(true);
    setIsUnlocked(true);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 relative overflow-hidden">
      {/* Background clouds drifting down */}
      <FloatingClouds count={14} />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl w-full text-center z-10 flex flex-col items-center"
      >
        <h2 className="font-heading-elegant text-5xl text-navy-blue drop-shadow-[0_1px_1px_rgba(255,255,255,0.7)] mb-8">
          Flight Departure Board
        </h2>

        <Countdown 
          targetDate={targetDate} 
          onComplete={handleComplete} 
        />

        <AnimatePresence>
          {isFinished && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ delay: 1, duration: 0.5 }}
              className="mt-6"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/calendar')}
                className="px-8 py-3.5 bg-rose-pink hover:bg-rose-pink/90 text-white rounded-full font-bold shadow-md hover:shadow-lg transition-all duration-300 flex items-center gap-2 mx-auto glow-pink uppercase tracking-widest text-xs font-mono"
              >
                Board Flight SH-0708
                <span>→</span>
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
