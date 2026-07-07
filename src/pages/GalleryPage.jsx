import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Gallery from '../components/Gallery';
import Timeline from '../components/Timeline';

export default function GalleryPage({ isUnlocked }) {
  const navigate = useNavigate();

  // Redirect back to landing countdown if locked
  useEffect(() => {
    if (!isUnlocked) {
      navigate('/');
    }
  }, [isUnlocked, navigate]);

  if (!isUnlocked) return null;

  return (
    <div className="min-h-screen flex flex-col items-center pt-28 pb-12 px-4 relative overflow-hidden bg-gradient-to-b from-sky-blue/15 via-[#FFFDF9] to-lavender/25">

      {/* Main Page Title Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-10 z-10"
      >
        <h2 className="font-heading-elegant text-5xl md:text-6xl text-navy-blue drop-shadow-[0_1.5px_1px_rgba(255,255,255,0.8)]">
          The Travel Log
        </h2>
        <p className="text-gray-500 font-quicksand text-xs md:text-sm font-bold uppercase tracking-widest flex items-center justify-center gap-2">
          Flight route details & photo memories
        </p>
      </motion.div>

      {/* Horizontally scrolling Airplane Cabin Gallery */}
      <div className="w-full max-w-6xl z-10">
        <Gallery />
      </div>

      {/* Timeline Divider Header */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center mt-16 mb-8 z-10"
      >
        <h3 className="font-handwritten text-4xl text-navy-blue font-bold drop-shadow-[0_1px_1px_rgba(255,255,255,0.8)]">
          Flight Log Itinerary
        </h3>
        <div className="w-20 h-1 bg-rose-pink/40 rounded-full mx-auto mt-2.5"></div>
      </motion.div>

      {/* Scrollable Passport Stamping Timeline */}
      <div className="w-full flex justify-center z-10">
        <Timeline />
      </div>
    </div>
  );
}
