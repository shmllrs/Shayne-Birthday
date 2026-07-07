import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX } from 'react-icons/fi';

export default function Calendar() {
  const [showModal, setShowModal] = useState(false);
  const [isStamped, setIsStamped] = useState(false);
  const today = new Date();
  const year = today.getFullYear();
  const month = 6; // Fixed to July (6 is 0-indexed July)

  // Birthday date (July 8)
  const birthdayDay = 8;

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const daysInMonth = 31; // July has 31 days
  const firstDayIndex = 3; // July 2026 starts on a Wednesday (3 is Wednesday: 0-Sun, 1-Mon, 2-Tue, 3-Wed)

  const blanks = Array(firstDayIndex).fill(null);
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const calendarCells = [...blanks, ...days];

  const handleBirthdayClick = () => {
    if (!isStamped) {
      setIsStamped(true);
      // Wait for stamp animation to slam down before launching modal
      setTimeout(() => {
        setShowModal(true);
      }, 750);
    } else {
      setShowModal(true);
    }
  };

  return (
    <div className="w-full flex flex-col items-center justify-center">
      
      {/* 1. Hanging Luggage Tag Elastic String - Shortened */}
      <div className="w-1.5 h-8 bg-red-500/80 rounded-full shadow-sm z-20 -mb-2.5 relative animate-pulse" />

      {/* 2. Compact Retro Baggage Tag Panel */}
      <div 
        className="w-full max-w-2xl bg-[#FAF6EE] border-4 border-[#E5DEC9] rounded-3xl p-4 md:p-6 shadow-2xl relative overflow-hidden flex flex-col items-center font-mono text-gray-700 max-h-[580px] md:max-h-[620px]"
        style={{
          backgroundImage: 'radial-gradient(#d5cdb2 0.7px, transparent 0.7px)',
          backgroundSize: '20px 20px',
        }}
      >
        {/* Reinforced eyelet hole */}
        <div className="w-6 h-6 rounded-full bg-[#FFE5EC] border-4 border-[#E5DEC9] shadow-inner absolute top-2.5 left-1/2 -translate-x-1/2 flex items-center justify-center z-10">
          <div className="w-2.5 h-2.5 rounded-full bg-slate-900/10 shadow-inner"></div>
        </div>

        {/* Airport acronym watermark watermark */}
        <span className="font-sans font-black text-[100px] md:text-[140px] text-gray-900/[0.04] absolute top-10 left-1/2 -translate-x-1/2 tracking-tighter select-none z-0">
          SHY
        </span>

        {/* Barcode check-in routing header */}
        <div className="w-full border-b-2 border-dashed border-[#D5CDB2] pb-3 mb-3 mt-4 flex flex-col items-center z-10">
          <span className="text-[8px] uppercase font-bold tracking-widest text-[#8C4D5C] mb-1">
            ★ Flight Cargo Routing tag ★
          </span>
          <div className="h-7 flex items-center justify-center space-x-[2px] bg-white p-1 border border-gray-300/40 rounded w-52 shadow-sm">
            {[1, 2, 4, 1, 3, 1, 2, 4, 1, 3, 2, 1, 4, 2, 1, 3, 1, 2, 4, 1, 3, 2, 1, 4, 2, 1].map((width, idx) => (
              <div
                key={idx}
                className="h-full bg-gray-800"
                style={{ width: `${width}px`, opacity: idx % 4 === 0 ? 0.35 : 0.85 }}
              />
            ))}
          </div>
          <span className="text-[8px] font-bold text-gray-500 tracking-wider mt-1 uppercase font-mono">
            FLIGHT SH-0708 / CARRIER: SURPRISE AIR
          </span>
        </div>

        {/* Calendar Title & Month Label */}
        <div className="w-full flex justify-between items-center text-[10px] font-bold text-[#8C4D5C] mb-3 uppercase tracking-wider px-2 z-10 border-b border-[#E5DEC9]/40 pb-1.5">
          <span>DESTINATION: JULY 2026</span>
          <span className="text-gray-400">BAG TAG: #0708-BDAY</span>
        </div>

        {/* Day Headers */}
        <div className="grid grid-cols-7 gap-2 text-center font-bold text-[#8C4D5C] text-xs mb-3 w-full z-10 font-mono">
          {['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'].map((d, i) => (
            <div key={i} className="py-0.5 text-[10px] tracking-wider border-b border-[#E5DEC9]/40">{d}</div>
          ))}
        </div>

        {/* Dates Grid */}
        <div className="grid grid-cols-7 gap-y-2.5 gap-x-1.5 w-full justify-items-center z-10">
          {calendarCells.map((day, index) => {
            if (day === null) {
              return <div key={`blank-${index}`} className="w-9 h-9 md:w-11 md:h-11"></div>;
            }

            const isBirthday = day === birthdayDay;
            const isToday = day === today.getDate() && today.getMonth() === month;

            return (
              <div key={`day-${day}`} className="relative flex items-center justify-center w-10 h-10 md:w-12 md:h-12">
                {isBirthday ? (
                  <button
                    onClick={handleBirthdayClick}
                    className="w-10 h-10 md:w-12 md:h-12 rounded-xl flex flex-col items-center justify-center text-xs md:text-sm font-extrabold border-2 border-dashed border-[#D46A83] text-[#D46A83] cursor-pointer hover:bg-[#D46A83]/5 hover:scale-105 active:scale-95 transition-all relative z-10 font-mono bg-[#FFFDF9]"
                  >
                    <span>{day}</span>
                    
                    {/* Animated rubber stamp over the date */}
                    {isStamped && (
                      <motion.div
                        initial={{ scale: 3.5, opacity: 0, rotate: 30 }}
                        animate={{ scale: 1, opacity: 0.9, rotate: -12 }}
                        transition={{ type: 'spring', stiffness: 130, damping: 9 }}
                        className="absolute w-12 h-12 md:w-14 md:h-14 rounded-full border-4 border-double border-red-600 text-red-600 flex flex-col items-center justify-center font-mono font-extrabold leading-none pointer-events-none z-35 bg-white/20"
                        style={{ 
                          fontSize: '6.5px',
                          boxShadow: '0 0 4px rgba(220, 38, 38, 0.15)',
                          textShadow: '0 0 1px rgba(220, 38, 38, 0.2)'
                        }}
                      >
                        <span className="scale-[0.8] tracking-tighter">DEPARTURE</span>
                        <span className="text-[7.5px] font-bold my-[0.5px]">PASSPORT</span>
                        <span className="scale-[0.8] tracking-tighter">APPROVED</span>
                      </motion.div>
                    )}
                  </button>
                ) : (
                  <button
                    disabled
                    className={`w-8.5 h-8.5 md:w-10.5 md:h-10.5 rounded-lg font-bold text-xs flex items-center justify-center transition-colors font-mono ${
                      isToday 
                        ? 'border border-[#D46A83] text-[#D46A83] bg-[#FFE5EC]/30 font-bold' 
                        : 'text-gray-400 opacity-60 border border-transparent'
                    }`}
                  >
                    {day}
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {/* Cargo footer */}
        <div className="w-full border-t border-[#E5DEC9] pt-3 mt-4 flex justify-between items-center text-[7.5px] text-gray-400 font-bold uppercase tracking-wider z-10">
          <span>DEST: GATE 18</span>
          <span>WEIGHT: BDAY-7.8KG</span>
          <span>SEAT: 1A LOCK</span>
        </div>
      </div>

      {/* Boarding Pass Ticket Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Modal Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowModal(false)}
              className="absolute inset-0 bg-navy-blue/20 backdrop-blur-sm"
            />

            {/* First Class Ticket Modal Box - HORIZONTAL LUGGAGE COUPON STYLE */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: 'spring', damping: 15 }}
              className="relative w-full max-w-2xl bg-[#FFFDF9] border border-gray-200 rounded-3xl overflow-hidden shadow-2xl z-10 flex flex-col font-mono"
            >
              
              {/* 1. Header ribbon across the ticket */}
              <div className="bg-[#8C4D5C] text-white px-6 py-3.5 flex justify-between items-center relative border-b-2 border-dashed border-white/20">
                <div className="flex items-center space-x-2">
                  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-gold animate-pulse">
                    <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L14 19v-5.5l7 2.5z" />
                  </svg>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-[#FFE5EC] font-sans">
                    First Class Boarding Pass Coupon
                  </span>
                </div>
                <button
                  onClick={() => setShowModal(false)}
                  className="text-gray-300 hover:text-white transition p-1 z-30"
                >
                  <FiX className="w-5 h-5" />
                </button>
              </div>

              {/* 2. Ticket Body - Split horizontally into Main Pass and Tear-Off stub */}
              <div className="flex flex-col md:flex-row relative bg-[#FFFDF9] min-h-[220px]">
                
                {/* Visual Circle Punch Notches (Mocking physically punched ticket edges) */}
                <div className="absolute top-[-12px] right-[28%] w-6 h-6 rounded-full bg-[#FFE5EC] border border-gray-250 z-20 md:block hidden"></div>
                <div className="absolute bottom-[-12px] right-[28%] w-6 h-6 rounded-full bg-[#FFE5EC] border border-gray-250 z-20 md:block hidden"></div>

                {/* Left Section: Main Boarding Pass Coupon (72% width) */}
                <div className="w-full md:w-[72%] p-6 flex flex-col justify-between relative border-r-2 border-dashed border-gray-200 pr-8">
                  {/* Decorative aircraft watermark */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-[0.02] pointer-events-none select-none z-0">
                    <svg viewBox="0 0 24 24" className="w-48 h-48 fill-navy-blue">
                      <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L14 19v-5.5l7 2.5z" />
                    </svg>
                  </div>

                  <div className="grid grid-cols-3 gap-4 border-b border-[#E5DEC9]/40 pb-3 mb-3 z-10">
                    <div>
                      <span className="text-[7px] text-gray-400 block uppercase tracking-wider">Flight</span>
                      <span className="text-xs font-bold text-navy-blue">SH-0708</span>
                    </div>
                    <div>
                      <span className="text-[7px] text-gray-400 block uppercase tracking-wider">Cabin Class</span>
                      <span className="text-xs font-bold text-[#D46A83]">FIRST CLASS</span>
                    </div>
                    <div>
                      <span className="text-[7px] text-gray-400 block uppercase tracking-wider">Board Gate</span>
                      <span className="text-xs font-bold text-navy-blue">GATE 18</span>
                    </div>
                  </div>

                  <div className="space-y-3.5 z-10 mb-2">
                    <div>
                      <span className="text-[7px] text-gray-400 block uppercase tracking-wider">Passenger Name</span>
                      <span className="text-sm font-bold text-navy-blue uppercase">Captain Friend</span>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <span className="text-[7px] text-gray-400 block uppercase tracking-wider">Departure Date</span>
                        <span className="text-xs font-bold text-gray-700">JULY 08, 2026</span>
                      </div>
                      <div>
                        <span className="text-[7px] text-gray-400 block uppercase tracking-wider">Seat Assignment</span>
                        <span className="text-xs font-bold text-[#D46A83]">SEAT 1A (COCKPIT)</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Section: Perforated Tear-off Stub (28% width) */}
                <div className="w-full md:w-[28%] p-6 bg-[#FAF6EE]/30 flex flex-col justify-between items-center z-10 border-t-2 border-dashed border-gray-200 md:border-t-0 pl-6 text-center">
                  <div className="w-full">
                    <span className="text-[7px] text-gray-400 block uppercase tracking-wider">Flight Coupon</span>
                    <span className="text-xs font-extrabold text-[#8C4D5C] block mt-0.5">SH-0708</span>
                  </div>
                  
                  <div className="my-3 text-center">
                    <span className="text-[7px] text-gray-400 block uppercase tracking-wider">Seat Assignment</span>
                    <span className="text-xs font-bold text-[#D46A83] block">1A</span>
                    <span className="text-[7px] text-gray-400 block uppercase mt-1">JULY 8</span>
                  </div>

                  {/* Vertical Barcode */}
                  <div className="w-full flex flex-col items-center mt-1">
                    <div className="w-full h-8 flex items-center justify-center space-x-[1.5px] bg-white p-1 border border-gray-200 rounded">
                      {[1, 2, 1, 3, 1, 2, 1, 3, 1, 2, 1, 2, 3, 1, 2, 1].map((width, idx) => (
                        <div
                          key={idx}
                          className="h-full bg-gray-800"
                          style={{ width: `${width}px`, opacity: idx % 3 === 0 ? 0.45 : 0.85 }}
                        />
                      ))}
                    </div>
                    <span className="text-[8px] text-gray-400 mt-1 font-semibold">SH0708</span>
                  </div>
                </div>

              </div>

              {/* 3. Bottom ticket footer stub */}
              <div className="bg-[#FAF6EE] border-t border-gray-150 px-6 py-3.5 text-center flex justify-between items-center text-[9px] text-[#8C4D5C] font-bold tracking-wider z-10">
                <span>CLASS: FIRST CLASS ONLY</span>
                <span>WISHING YOU CLEAR SKIES & HAPPY ALTITUDES! 🌸</span>
                <span>BOARDING: ACTIVE</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
