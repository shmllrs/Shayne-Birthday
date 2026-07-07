import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiStar, FiRotateCcw, FiBookOpen } from 'react-icons/fi';
import FloatingClouds from '../components/FloatingClouds';
import profilePhoto from '../assets/images/profile.png';

export default function LetterPage({ isUnlocked }) {
  const navigate = useNavigate();

  // Redirect back to landing countdown if locked
  useEffect(() => {
    if (!isUnlocked) {
      navigate('/');
    }
  }, [isUnlocked, navigate]);

  const letterText = `happy birthday, shayne! 🤍

thank you for being one of my one-call-away people. talagang ayain lang kita, nandiyan ka agad. thank you for always being there for me, especially during the times na sobrang stressed ako. thank you for being so patient with me and for always making time, kahit magkalayo tayo.

i'm really grateful to have someone like you in my life. i hope this year brings you so much happiness, peace, and all the things you've been hoping for because you truly deserve them. never stop being the kind and genuine person that you are.

happy birthday again! enjoy your day, and i'm always here for you too. love you! 🫶`;

  const [displayedText, setDisplayedText] = useState('');
  const [isDoneTyping, setIsDoneTyping] = useState(false);
  const [triggerReset, setTriggerReset] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isUnlocked || !isOpen) return;

    setDisplayedText('');
    setIsDoneTyping(false);
    
    let currentIndex = 0;
    const intervalTime = 20;
    
    const interval = setInterval(() => {
      if (currentIndex < letterText.length) {
        setDisplayedText((prev) => prev + letterText.charAt(currentIndex));
        currentIndex++;
      } else {
        setIsDoneTyping(true);
        clearInterval(interval);
      }
    }, intervalTime);

    return () => clearInterval(interval);
  }, [triggerReset, isUnlocked, isOpen]);

  const handleReadAgain = () => {
    setIsOpen(false);
  };

  if (!isUnlocked) return null;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center pt-28 pb-12 px-4 relative overflow-hidden">
      
      {/* Show drifting clouds inside the card only after typing completes */}
      {isDoneTyping && <FloatingClouds count={6} />}

      <AnimatePresence mode="wait">
        {!isOpen ? (
          /* ========================================================
             CLOSED PASSPORT FRONT COVER - SCALED UP
             ======================================================== */
          <motion.div
            key="passport-closed"
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ 
              rotateY: -90, 
              opacity: 0, 
              scale: 0.95,
              transition: { duration: 0.65, ease: "easeInOut" }
            }}
            whileHover={{ 
              rotateY: -12, 
              scale: 1.03,
              boxShadow: '0 25px 50px rgba(140, 77, 92, 0.38)'
            }}
            onClick={() => setIsOpen(true)}
            className="w-80 h-[480px] md:w-96 md:h-[550px] bg-[#8C4D5C] rounded-3xl p-8 relative flex flex-col justify-between items-center text-center cursor-pointer border border-[#723E4B] shadow-2xl select-none"
            style={{
              perspective: '1200px',
              transformStyle: 'preserve-3d',
              transformOrigin: 'left center',
              boxShadow: '0 20px 40px rgba(140, 77, 92, 0.28)'
            }}
          >
            {/* Elegant gold foil framing border */}
            <div className="absolute inset-2.5 border-2 border-double border-[#D4AF37]/50 rounded-2xl pointer-events-none" />

            {/* Top Text: Gold foil Header */}
            <div className="z-10 mt-6">
              <span className="block font-serif text-xs tracking-[0.25em] text-[#D4AF37] uppercase font-bold">
                Republic of
              </span>
              <span className="block font-serif text-base tracking-[0.2em] text-[#D4AF37] uppercase font-black mt-1.5">
                Friendship
              </span>
            </div>

            {/* Center Coat-of-Arms Gold Crest */}
            <div className="z-10 my-6 flex flex-col items-center">
              <svg viewBox="0 0 100 60" className="w-36 h-22 fill-[#D4AF37] drop-shadow-[0_1.5px_2px_rgba(0,0,0,0.25)]">
                <path d="M50 10c-3 0-5 2-5 5s2 5 5 5 5-2 5-5-2-5-5-5zm-5 18h10c1 0 1.5-.5 1.5-1.5S56 25 55 25H45c-1 0-1.5.5-1.5 1.5s.5 1.5 1.5 1.5z" />
                <path d="M50 5c-8 0-15 4-20 10-2.5-3.5-7.5-6-13-6C7 9 0 16 0 25c0 10 10 18 20 18 6.5 0 12-4 14.5-9.5C38 37.5 43.5 40 50 40s12-2.5 15.5-6.5C68 39 73.5 43 80 43c10 0 20-8 20-18 0-9-7-16-17-16-5.5 0-10.5 2.5-13 6C65 9 58 5 50 5zm0 30c-5.5 0-10-4.5-10-10s4.5-10 10-10 10 4.5 10 10-4.5 10-10 10z" />
              </svg>
              <div className="w-16 h-[1px] bg-[#D4AF37]/40 mt-4" />
            </div>

            {/* Bottom details: Passport Title & Biometric Chip Symbol */}
            <div className="z-10 mb-6 flex flex-col items-center w-full">
              {/* Biometric passport chip icon */}
              <div className="w-8 h-5.5 bg-[#D4AF37]/20 border-2 border-[#D4AF37]/80 rounded relative flex items-center justify-center mb-4">
                <div className="w-3 h-2 bg-[#D4AF37]/70 rounded-sm"></div>
                <div className="absolute w-5 h-[1.5px] bg-[#D4AF37]/80 left-1/2 -translate-x-1/2"></div>
              </div>
              <h1 className="font-serif text-3xl font-black tracking-[0.3em] text-[#D4AF37] uppercase pl-[0.3em]">
                Passport
              </h1>
              <span className="text-[8px] text-[#D4AF37]/70 tracking-widest font-mono uppercase mt-1.5">
                Click cover to open letter
              </span>
            </div>

            {/* Little open book icon hover indicator */}
            <div className="absolute bottom-4 right-5 text-[#D4AF37]/40">
              <FiBookOpen className="w-4.5 h-4.5" />
            </div>
          </motion.div>
        ) : (
          /* ========================================================
             OPENED PASSPORT BOOKLET - SCALED TO max-w-5xl
             ======================================================== */
          <motion.div
            key="passport-open"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-5xl bg-[#FFFDF9] rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row relative z-10 border-[12px] border-white"
            style={{
              boxShadow: '0 25px 60px rgba(140, 77, 92, 0.22)',
            }}
          >
            {/* Stitched Center Spine seam divider */}
            <div className="absolute top-0 bottom-0 left-1/2 w-[3px] bg-gradient-to-r from-black/5 via-black/15 to-transparent z-25 md:block hidden -translate-x-1/2">
              <div className="absolute inset-0 flex flex-col justify-around items-center py-2 opacity-40 pointer-events-none select-none">
                {Array.from({ length: 24 }).map((_, i) => (
                  <div key={i} className="w-[1.5px] h-2.5 bg-[#8C4D5C] rounded-full" />
                ))}
              </div>
            </div>
            
            {/* LEFT PAGE: Passport ID Identity Card - Enlarged details */}
            <div className="w-full md:w-1/2 p-6 md:p-10 bg-[#FAF6EE]/75 flex flex-col justify-between border-b md:border-b-0 md:border-r border-gray-250/50 relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none opacity-50 z-0" />

              {/* Sweeping Holographic security overlay laminate */}
              <motion.div 
                className="absolute inset-0 pointer-events-none z-10 opacity-[0.06]"
                style={{
                  background: 'linear-gradient(135deg, rgba(255,255,255,0) 30%, rgba(255,255,255,0.8) 50%, rgba(255,255,255,0) 70%)',
                  backgroundSize: '200% 100%'
                }}
                animate={{ backgroundPosition: ['200% 0%', '-200% 0%'] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
              />

              {/* Header */}
              <div className="flex justify-between items-center border-b border-gray-300/60 pb-2.5 mb-4 z-10 font-mono">
                <span className="text-[11px] font-bold text-[#8C4D5C] tracking-widest uppercase">PASSPORT / PASSEPORT</span>
                <span className="text-[10px] font-bold text-gray-400">NO. SH-07082026</span>
              </div>

              {/* Gold Coat-of-Arms Flight Crest */}
              <div className="flex justify-center mb-4 z-10">
                <div className="flex flex-col items-center">
                  <svg viewBox="0 0 100 60" className="w-20 h-12 fill-gold/90 drop-shadow-[0_0.5px_1px_rgba(0,0,0,0.1)]">
                    <path d="M50 10c-3 0-5 2-5 5s2 5 5 5 5-2 5-5-2-5-5-5zm-5 18h10c1 0 1.5-.5 1.5-1.5S56 25 55 25H45c-1 0-1.5.5-1.5 1.5s.5 1.5 1.5 1.5z" />
                    <path d="M50 5c-8 0-15 4-20 10-2.5-3.5-7.5-6-13-6C7 9 0 16 0 25c0 10 10 18 20 18 6.5 0 12-4 14.5-9.5C38 37.5 43.5 40 50 40s12-2.5 15.5-6.5C68 39 73.5 43 80 43c10 0 20-8 20-18 0-9-7-16-17-16-5.5 0-10.5 2.5-13 6C65 9 58 5 50 5zm0 30c-5.5 0-10-4.5-10-10s4.5-10 10-10 10 4.5 10 10-4.5 10-10 10z" />
                  </svg>
                  <span className="text-[7.5px] uppercase font-bold tracking-widest text-[#8C4D5C]/60 mt-1 font-mono">Republic of Friendship</span>
                </div>
              </div>

              {/* Photo & Details Row - Scaled up photo */}
              <div className="flex flex-col sm:flex-row gap-5 items-center sm:items-start z-10 my-2">
                {/* Custom Flight Attendant Avatar Photo Slot - Larger */}
                <div className="flex flex-col items-center">
                  <div className="w-36 h-40 bg-white border-2 border-gray-300 p-2 shadow-md rounded relative flex items-center justify-center overflow-hidden">
                    <div className="w-full h-full bg-[#FFE5EC]/35 rounded border border-gray-200 flex items-center justify-center relative overflow-hidden">
                      <img
                        src={profilePhoto}
                        alt="Profile photo"
                        className="w-full h-full object-cover object-center"
                      />
                    </div>
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(212,175,55,0.15)_30%,transparent_70%)] pointer-events-none" />
                    <div className="absolute bottom-2.5 right-2.5 w-10 h-10 rounded-full border border-red-500/30 flex items-center justify-center font-sans font-bold text-[5px] text-red-500/40 rotate-[15deg]">
                      VERIFIED
                    </div>
                  </div>
                  <span className="text-[8px] font-bold text-gray-400 uppercase tracking-widest mt-2 font-mono">Photo Attached</span>
                </div>

                {/* Passport Details Fields - Enlarged fonts */}
                <div className="flex-1 grid grid-cols-2 gap-x-4 gap-y-3.5 text-[10px] font-mono leading-tight">
                  <div className="col-span-2 border-b border-gray-100 pb-1">
                    <span className="text-gray-400 block uppercase text-[8px]">Surname / Nom</span>
                    <span className="text-sm font-bold text-navy-blue uppercase tracking-wider">Shayne Orosca</span>
                  </div>
                  
                  <div className="col-span-2 border-b border-gray-100 pb-1">
                    <span className="text-gray-400 block uppercase text-[8px]">Given Names / Prénoms</span>
                    <span className="text-sm font-bold text-navy-blue uppercase tracking-wider">Dayle</span>
                  </div>

                  <div>
                    <span className="text-gray-400 block uppercase text-[8px]">Nationality / Nationalité</span>
                    <span className="text-xs font-bold text-gray-700">Filipino</span>
                  </div>

                  <div>
                    <span className="text-gray-400 block uppercase text-[8px]">Passport No / No Passeport</span>
                    <span className="text-xs font-bold text-gray-700">SH-07082026</span>
                  </div>

                  <div>
                    <span className="text-gray-400 block uppercase text-[8px]">Date of Birth / Date de naissance</span>
                    <span className="text-xs font-bold text-[#D46A83] uppercase">08 JUL</span>
                  </div>

                  <div>
                    <span className="text-gray-400 block uppercase text-[8px]">Sex / Sexe</span>
                    <span className="text-xs font-bold text-gray-700">F</span>
                  </div>

                  <div>
                    <span className="text-gray-400 block uppercase text-[8px]">Date of Issue / Date de délivrance</span>
                    <span className="text-xs font-bold text-gray-700">08 JUL 2026</span>
                  </div>

                  <div>
                    <span className="text-gray-400 block uppercase text-[8px]">Authority / Autorité</span>
                    <span className="text-xs font-bold text-gray-700">Crew</span>
                  </div>
                </div>
              </div>

              {/* Machine Readable Zone (MRZ) - Enlarged text */}
              <div className="border-t-2 border-dashed border-gray-300/60 pt-4 mt-5 font-mono text-[10.5px] text-gray-400 tracking-[0.12em] leading-none select-none z-10 text-center md:text-left">
                <p>P&lt;FRN&lt;&lt;CELEBRANT&lt;&lt;&lt;&lt;CAPTAIN&lt;FRIEND&lt;&lt;&lt;&lt;&lt;&lt;</p>
                <p className="mt-1.5">SH07082026&lt;2F2607086&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;</p>
              </div>
            </div>

            {/* RIGHT PAGE: Visa Stamp & Typewritten Letter - Enlarged letter font */}
            <div className="w-full md:w-1/2 p-6 md:p-10 bg-[#FFFDF9] flex flex-col justify-between relative min-h-[420px]">
              <div className="absolute inset-0 bg-[linear-gradient(rgba(229,231,235,0.3)_1px,transparent_1px),linear-gradient(90deg,rgba(229,231,235,0.3)_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

              {/* Faint background visa stamps watermarks */}
              <div className="absolute top-16 left-6 w-24 h-24 rounded-full border-4 border-dashed border-teal-500/10 flex flex-col items-center justify-center rotate-[-15deg] pointer-events-none select-none z-0">
                <span className="text-[7px] font-bold text-teal-500/15">ARRIVED</span>
                <span className="text-[9px] font-black text-teal-500/20">MNL DEPT</span>
                <span className="text-[6px] text-teal-500/15">08 FEB 26</span>
              </div>

              <div className="absolute bottom-20 right-14 w-28 h-18 border-4 border-double border-blue-500/10 rounded flex flex-col items-center justify-center rotate-[8deg] pointer-events-none select-none z-0">
                <span className="text-[8px] font-black text-blue-500/20">CLEAR SKIES</span>
                <span className="text-[6px] text-blue-500/15">ALT: 36,000FT</span>
                <span className="text-[7px] font-bold text-blue-500/15">TOKYO ENTRY</span>
              </div>

              {/* Visa header & Stamp */}
              <div className="flex justify-between items-start border-b border-gray-300/40 pb-2.5 mb-4 z-10 font-mono">
                <span className="text-[11px] font-bold text-[#8C4D5C] tracking-widest uppercase">VISAS & ENDORSEMENTS</span>
                
                <div className="px-2.5 py-1 border-2 border-red-500 rounded text-red-500 font-bold text-[8px] rotate-[-5deg] tracking-widest animate-pulse shadow-[0_0_4px_rgba(239,68,68,0.15)]">
                  APPROVED JULY 8
                </div>
              </div>

              {/* Typewriter text content - Sized up to text-sm md:text-[15px] */}
              <div className="text-gray-700 font-quicksand font-semibold text-sm md:text-[15px] leading-relaxed whitespace-pre-wrap select-text z-10 my-2 pr-1 min-h-[280px]">
                {displayedText}
                {!isDoneTyping && (
                  <span className="inline-block w-1.5 h-4 ml-0.5 bg-[#8C4D5C] animate-pulse">|</span>
                )}
              </div>

              {/* Signature & Controls */}
              <AnimatePresence>
                {isDoneTyping && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6 }}
                    className="mt-4 pt-3.5 border-t border-[#E5DEC9] flex justify-between items-center gap-4 z-10"
                  >
                    {/* Handwritten Signature */}
                    <div>
                      <p className="text-[9px] text-gray-400 uppercase tracking-widest font-semibold font-mono">Captain & Crew,</p>
                      <p className="font-handwritten text-3xl text-navy-blue font-bold mt-0.5">Shamel</p>
                    </div>

                    {/* Read Again button */}
                    <button
                      onClick={handleReadAgain}
                      className="px-4.5 py-2 bg-white/70 hover:bg-white text-gray-700 hover:text-navy-blue rounded-full font-bold text-[10px] border border-gray-200/60 shadow-sm flex items-center gap-1.5 transition-all duration-300 scale-100 hover:scale-103"
                    >
                      <FiRotateCcw className="w-3.5 h-3.5" />
                      Close Passport
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
