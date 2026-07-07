import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Lightbox from 'yet-another-react-lightbox';
import 'yet-another-react-lightbox/styles.css';

// Import all 13 JPG images directly
import img1 from '../assets/images/1.JPG';
import img2 from '../assets/images/2.JPG';
import img3 from '../assets/images/3.JPG';
import img4 from '../assets/images/4.JPG';
import img5 from '../assets/images/5.JPG';
import img6 from '../assets/images/6.JPG';
import img7 from '../assets/images/7.JPG';
import img8 from '../assets/images/8.JPG';
import img9 from '../assets/images/9.JPG';
import img10 from '../assets/images/10.JPG';
import img11 from '../assets/images/11.JPG';
import img12 from '../assets/images/12.JPG';
import img13 from '../assets/images/13.JPG';

export default function Gallery() {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  const images = [
    { src: img1, title: 'Row 1: Fit Check', desc: 'Ready for flight operations. Sort of.' },
    { src: img2, title: 'Row 2: Co-Pilot Duty', desc: "Making sure we don't crash into any trees today." },
    { src: img3, title: 'Row 3: Fluffy Clouds', desc: 'Actual look out of the cockpit windows.' },
    { src: img4, title: 'Row 4: Inside Jokes', desc: 'Laughing at something that was probably not even funny.' },
    { src: img5, title: 'Row 5: Sunset Cruise', desc: 'Caught the golden hour at exactly 35,000 feet.' },
    { src: img6, title: 'Row 6: Cabin Safety', desc: 'Warning: High amounts of giggling detected in the front aisle.' },
    { src: img7, title: 'Row 7: Route Planning', desc: 'Checking logs and planning the next landing point.' },
    { src: img8, title: 'Row 8: Destination: Anywhere', desc: 'We don\'t need flight plans when we are cruising together.' },
    { src: img9, title: 'Row 9: Mid-Flight Snacks', desc: 'Always fuel up with chips before taking off again.' },
    { src: img10, title: 'Row 10: First Class Seating', desc: 'No economy class here. Premium cozy seating only.' },
    { src: img11, title: 'Row 11: Pastel Cruise', desc: 'Cruising through cotton candy skies.' },
    { src: img12, title: 'Row 12: Next Waypoint', desc: 'Plotting where we should fly off to next.' },
    { src: img13, title: 'Row 13: Birthday Gate!', desc: 'The ultimate touchdown landing destination.' },
  ];

  return (
    <div className="w-full flex flex-col items-center">
      {/* Scroll indicator instructions */}
      <div className="flex items-center gap-2 mb-4 text-xs font-bold text-navy-blue/70 uppercase tracking-widest font-mono animate-pulse">
        <span>Scroll Horizontally to Walk Down the Aisle</span>
        <span className="hidden sm:inline">→</span>
      </div>

      {/* Stylized Airplane Fuselage Horizontal Scroller */}
      <div className="w-full overflow-x-auto pb-10 flex justify-start items-center scrollbar-thin px-4 select-none">
        <div className="flex items-center min-w-max relative bg-white/40 border border-white/60 p-8 rounded-r-[100px] rounded-l-[40px] shadow-lg">
          
          {/* 1. Cockpit Nose Section */}
          <div 
            className="w-48 h-64 bg-sky-blue/30 border-4 border-white rounded-l-[180px] rounded-r-md flex items-center justify-end pr-8 relative overflow-hidden shadow-inner"
            style={{ borderRightWidth: '1px' }}
          >
            {/* Cockpit Window & Instrument Console */}
            <div className="w-24 h-20 bg-[#12161A] border-4 border-white rounded-tl-[100px] rounded-br-[20px] relative overflow-hidden flex flex-col justify-end p-2.5 shadow-md">
              {/* Glass Glare */}
              <div className="absolute inset-0 bg-gradient-to-tr from-cyan-400/20 via-sky-blue/10 to-white/30 pointer-events-none" />
              
              {/* Glowing flight dashboard console lights */}
              <div className="flex space-x-1.5 justify-center z-10 mb-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                <span className="w-1.5 h-1.5 rounded-full bg-rose-pink animate-pulse" />
                <span className="w-1.5 h-1.5 rounded-full bg-yellow-400 animate-pulse delay-75" />
              </div>
              {/* Steering Yoke control yoke console */}
              <div className="w-8 h-3 border-t-2 border-x-2 border-white/60 rounded-t-sm mx-auto z-10" />
            </div>
            {/* Aviation Stripe Accent */}
            <div className="absolute bottom-8 left-0 right-0 h-4 bg-rose-pink"></div>
          </div>

          {/* 2. Cabin Windows Container */}
          <div className="flex items-center space-x-8 px-12">
            {images.map((img, idx) => {
              // Alternate seats like A and F
              const seatNum = Math.floor(idx / 2) + 1;
              const seatLetter = idx % 2 === 0 ? 'A' : 'F';

              return (
                <div key={idx} className="flex flex-col items-center">
                  {/* Airplane Window Frame */}
                  <motion.div
                    whileHover="hover"
                    onClick={() => {
                      setIndex(idx);
                      setOpen(true);
                    }}
                    className="w-36 h-52 bg-white border-[10px] border-white rounded-[45px] shadow-lg overflow-hidden cursor-pointer relative"
                    style={{ 
                      boxShadow: '0 8px 24px rgba(140, 77, 92, 0.15)',
                      outline: '1px solid rgba(140,77,92,0.08)'
                    }}
                  >
                    {/* Image */}
                    <img
                      src={img.src}
                      alt={img.title}
                      className="w-full h-full object-cover rounded-[35px]"
                    />
                    
                    {/* Glass Bezel & Pressurized Window Glaze */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/10 to-white/25 rounded-[35px] pointer-events-none z-10" />
                    <div className="absolute inset-0 ring-1 ring-inset ring-black/5 rounded-[35px] pointer-events-none z-10" />

                    {/* Colorful Window Blind (Shade) with Hover-Open Motion */}
                    <motion.div
                      initial={{ y: '0%' }}
                      variants={{
                        hover: { y: '-100%' }
                      }}
                      transition={{ duration: 0.55, ease: 'easeInOut' }}
                      className="absolute inset-0 bg-gradient-to-b from-[#FFFDF9] via-[#FFE5EC] to-[#F8C8DC] border-b-4 border-[#F7A8B8] flex flex-col items-center justify-center p-3 z-20"
                    >
                      {/* Gold wings logo printed on the shade */}
                      <svg viewBox="0 0 24 24" className="w-7 h-5 fill-gold/80 mb-2 filter drop-shadow-[0_1px_1px_rgba(0,0,0,0.05)]">
                        <path d="M12 2C6.5 2 2 3.5.5 5c0 0 2.5.5 4.5 0 2-.5 4.5-2 5.5-2s3.5 1.5 5.5 2c2 .5 4.5 0 4.5 0-1.5-1.5-6-3-11-3zm0 4.5c-.8 0-1.5.7-1.5 1.5s.7 1.5 1.5 1.5 1.5-.7 1.5-1.5-.7-1.5-1.5-1.5z" />
                      </svg>

                      {/* Pull Handle */}
                      <div className="w-10 h-2 bg-white/90 rounded-full mb-3 shadow-inner border border-[#F7A8B8]/40"></div>
                      
                      <span className="text-[10px] text-navy-blue font-extrabold uppercase tracking-wider text-center font-mono leading-none">
                        Window {idx + 1}
                      </span>
                      <span className="text-[8px] text-rose-pink font-bold mt-1 font-mono uppercase tracking-wide">
                        Hover to Open
                      </span>
                    </motion.div>
                  </motion.div>

                  {/* Seat Code Label */}
                  <span className="text-[10px] text-navy-blue font-bold uppercase font-mono mt-3 tracking-widest bg-white/70 px-2 py-0.5 rounded-full border border-white/80 shadow-sm">
                    Seat {seatNum}{seatLetter}
                  </span>
                </div>
              );
            })}
          </div>

          {/* 3. Tail Wing Section */}
          <div className="w-64 h-64 bg-sky-blue/30 border-4 border-white rounded-r-[40px] flex items-center justify-center relative overflow-hidden shadow-inner">
            {/* Skewed stabilizer fin */}
            <div className="absolute right-0 top-0 bottom-0 w-36 bg-rose-pink transform skew-x-[24deg] origin-bottom-right"></div>
            {/* Gold flight wings stamp */}
            <div className="z-10 text-center pr-4">
              <svg viewBox="0 0 24 24" className="w-14 h-9 fill-gold mx-auto drop-shadow-md animate-pulse">
                <path d="M12 2C6.5 2 2 3.5.5 5c0 0 2.5.5 4.5 0 2-.5 4.5-2 5.5-2s3.5 1.5 5.5 2c2 .5 4.5 0 4.5 0-1.5-1.5-6-3-11-3zm0 4.5c-.8 0-1.5.7-1.5 1.5s.7 1.5 1.5 1.5 1.5-.7 1.5-1.5-.7-1.5-1.5-1.5z" />
              </svg>
              <span className="text-[10px] text-white font-extrabold tracking-widest block uppercase mt-2 font-mono">
                SH-0708
              </span>
            </div>
          </div>
          
        </div>
      </div>

      {/* Zoom Lightbox */}
      <Lightbox
        open={open}
        close={() => setOpen(false)}
        index={index}
        slides={images.map(img => ({ src: img.src }))}
        styles={{ container: { backgroundColor: 'rgba(255, 253, 249, 0.96)', backdropFilter: 'blur(8px)' } }}
      />
    </div>
  );
}
