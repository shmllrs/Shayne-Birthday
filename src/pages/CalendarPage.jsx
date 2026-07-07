import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Calendar from '../components/Calendar';

export default function CalendarPage({ isUnlocked }) {
  const navigate = useNavigate();

  // Redirect back to landing countdown if locked
  useEffect(() => {
    if (!isUnlocked) {
      navigate('/');
    }
  }, [isUnlocked, navigate]);

  if (!isUnlocked) return null;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center pt-20 pb-4 px-4 relative overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-4xl text-center z-10 flex flex-col items-center"
      >
        <h2 className="font-heading-elegant text-5xl text-navy-blue drop-shadow-[0_1px_1px_rgba(255,255,255,0.7)] mb-8">
          Passport Travel Schedule
        </h2>
        <p className="-mt-4 mb-6 text-lg md:text-xl font-semibold text-[#8C4D5C] font-sans italic">
          Stamp your day!
        </p>
        <Calendar />
      </motion.div>
    </div>
  );
}
