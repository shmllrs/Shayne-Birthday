import React from 'react';
import { motion } from 'framer-motion';

export default function MemoryCard({ photo, date, title, desc, index }) {
  const isEven = index % 2 === 0;

  // Render authentic rubber stamps that bounce-slam down when scrolled into view
  const renderStamp = (idx) => {
    switch (idx) {
      case 0:
        return (
          <motion.div
            initial={{ scale: 2.2, opacity: 0, rotate: 20 }}
            whileInView={{ scale: 1, opacity: 0.75, rotate: -8 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ type: 'spring', stiffness: 110, damping: 10, delay: 0.2 }}
            className="absolute -top-4 -left-4 border-4 border-emerald-600/80 text-emerald-600/80 rounded-full w-24 h-24 flex flex-col items-center justify-center font-mono text-[9px] font-extrabold uppercase tracking-tighter select-none pointer-events-none bg-[#FDFBF7]/40 shadow-sm"
          >
            <span className="border-b border-emerald-500 pb-0.5">PASSPORT DEPART</span>
            <span className="font-extrabold text-[10px] my-1">APPROVED</span>
            <span className="text-[7px]">FLIGHT BOARDED</span>
          </motion.div>
        );
      case 1:
        return (
          <motion.div
            initial={{ scale: 2.2, opacity: 0, rotate: -25 }}
            whileInView={{ scale: 1, opacity: 0.75, rotate: 6 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ type: 'spring', stiffness: 110, damping: 10, delay: 0.2 }}
            className="absolute -top-4 -right-4 border-4 border-indigo-600/80 text-indigo-600/80 rounded-[15px] w-28 h-18 flex flex-col items-center justify-center font-mono text-[8px] font-extrabold uppercase tracking-tighter select-none pointer-events-none bg-[#FDFBF7]/40 shadow-sm"
          >
            <span className="border-b border-indigo-500 pb-0.5">ALTITUDE DECK</span>
            <span className="font-extrabold text-[9px] my-1">CRUISING / 35K</span>
            <span className="text-[7px]">AUTOPILOT ON</span>
          </motion.div>
        );
      case 2:
        return (
          <motion.div
            initial={{ scale: 2.2, opacity: 0, rotate: 30 }}
            whileInView={{ scale: 1, opacity: 0.75, rotate: -12 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ type: 'spring', stiffness: 110, damping: 10, delay: 0.2 }}
            className="absolute -top-4 -left-4 border-4 border-dashed border-purple-600/80 text-purple-600/80 rounded-[35px] w-24 h-24 flex flex-col items-center justify-center font-mono text-[8px] font-extrabold uppercase tracking-tighter select-none pointer-events-none bg-[#FDFBF7]/40 shadow-sm"
          >
            <span>VISA IN-FLIGHT</span>
            <span className="font-extrabold text-[9px] my-1">★ STARGAZING ★</span>
            <span className="text-[7px]">CLEAR SKY VIEW</span>
          </motion.div>
        );
      case 3:
      default:
        return (
          <motion.div
            initial={{ scale: 2.2, opacity: 0, rotate: -15 }}
            whileInView={{ scale: 1, opacity: 0.85, rotate: 4 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ type: 'spring', stiffness: 110, damping: 10, delay: 0.2 }}
            className="absolute -top-4 -right-4 border-4 border-rose-pink/80 text-rose-pink/80 rounded-full w-24 h-24 flex flex-col items-center justify-center font-mono text-[9px] font-extrabold uppercase tracking-tighter select-none pointer-events-none bg-[#FDFBF7]/40 shadow-sm"
          >
            <span className="border-b border-rose-pink/80 pb-0.5">TOUCHDOWN</span>
            <span className="font-extrabold text-[10px] my-1">CELEBRATION</span>
            <span className="text-[7px]">JULY 8 ARRIVAL</span>
          </motion.div>
        );
    }
  };

  return (
    <div className={`flex w-full mb-12 justify-between items-center ${isEven ? 'flex-row-reverse' : 'flex-row'}`}>
      {/* Empty space for timeline alignment */}
      <div className="w-[45%] hidden md:block"></div>

      {/* Timeline Node Center Pin */}
      <div className="z-10 flex items-center justify-center bg-rose-pink w-6 h-6 rounded-full border-4 border-white shadow-sm glow-pink">
        <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
      </div>

      {/* Memory Content Passport visa Card */}
      <motion.div
        initial={{ opacity: 0, x: isEven ? 50 : -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="w-[90%] md:w-[45%] bg-[#FDFBF7] bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] p-6 rounded-2xl border-2 border-dashed border-gray-250 shadow-md hover:shadow-lg transition-shadow duration-300 relative overflow-hidden"
      >
        {/* Rubber Stamp overlay */}
        {renderStamp(index)}

        <div className="flex flex-col sm:flex-row gap-4 mt-2 relative z-10">
          {/* Polaroid photo style */}
          <div className="w-full sm:w-28 h-28 shrink-0 rounded bg-white p-1.5 shadow-sm border border-gray-150 transform rotate-[-2deg]">
            <img src={photo} alt={title} className="w-full h-full object-cover" />
          </div>

          {/* Details */}
          <div className="flex flex-col justify-between pt-1">
            <div>
              <h4 className="font-handwritten text-2xl font-bold text-gray-700 mt-1 leading-none">
                {title}
              </h4>
              <p className="text-xs text-gray-500 font-medium leading-relaxed mt-2.5">
                {desc}
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
