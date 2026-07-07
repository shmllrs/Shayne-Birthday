import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

export default function Countdown({ targetDate, onComplete }) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [isZero, setIsZero] = useState(false);

  // Drawing Pad States
  const [showDrawing, setShowDrawing] = useState(false);
  const [planePos, setPlanePos] = useState(null); // { x, y, angle } for the follower plane

  const canvasRef = useRef(null);
  const isDrawingRef = useRef(false);
  const lastPosRef = useRef({ x: 0, y: 0 });
  const drawPointsRef = useRef([]); // holds recorded coordinates
  const animationFrameIdRef = useRef(null);

  // Play seatbelt sign chime ("Ding-Dong!")
  const playCabinChime = () => {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();

      const playTone = (freq, time, duration) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, time);

        gain.gain.setValueAtTime(0.2, time);
        gain.gain.exponentialRampToValueAtTime(0.0001, time + duration - 0.05);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(time);
        osc.stop(time + duration);
      };

      const now = ctx.currentTime;
      playTone(554.37, now, 0.9);         // C#5 (Ding)
      playTone(440.00, now + 0.42, 1.3);    // A4 (Dong)
    } catch (e) {
      console.log("Audio chime failed: ", e);
    }
  };

  const triggerCelebration = () => {
    setIsZero(true);
    playCabinChime();
    if (onComplete) onComplete();

    const duration = 6 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 35, spread: 360, ticks: 60, zIndex: 1000 };

    function randomInRange(min, max) {
      return Math.random() * (max - min) + min;
    }

    const interval = setInterval(() => {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 60 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);
  };

  useEffect(() => {
    if (isZero) return;

    const calculateTime = () => {
      const difference = +new Date(targetDate) - +new Date();
      if (difference <= 0) {
        triggerCelebration();
        return;
      }

      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);

    return () => clearInterval(interval);
  }, [targetDate, isZero]);

  // Cruise plane positioning logic
  const calculateProgress = () => {
    const totalDuration = 30 * 24 * 60 * 60 * 1000; // 30 days
    const diff = +new Date(targetDate) - +new Date();
    const progress = 100 - Math.max(0, Math.min(100, (diff / totalDuration) * 100));
    return isZero ? 88 : 8 + (progress * 0.8);
  };

  const progress = calculateProgress();
  const tProgress = (progress - 8) / 80;
  const radarPlaneTop = 65 - 55 * (1 - Math.pow(2 * tProgress - 1, 2));

  // Initialize and resize Canvas buffer
  useEffect(() => {
    if (!showDrawing || !canvasRef.current) return;
    const canvas = canvasRef.current;

    // Set display sizes matching container bounding rect
    const rect = canvas.parentNode.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;

    const ctx = canvas.getContext('2d');
    ctx.strokeStyle = '#D46A83'; // Rose pink vapor trail
    ctx.lineWidth = 3.5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.shadowColor = 'rgba(212, 106, 131, 0.45)';
    ctx.shadowBlur = 5;
  }, [showDrawing]);

  // Clean up animation frames on unmount
  useEffect(() => {
    return () => {
      if (animationFrameIdRef.current) cancelAnimationFrame(animationFrameIdRef.current);
    };
  }, []);

  // Coordinates helper
  const getCoordinates = (e) => {
    if (!canvasRef.current) return null;
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();

    let clientX, clientY;
    if (e.touches && e.touches.length > 0) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }

    return {
      x: clientX - rect.left,
      y: clientY - rect.top
    };
  };

  const startDrawing = (e) => {
    // Stop any current plane animation
    if (animationFrameIdRef.current) {
      cancelAnimationFrame(animationFrameIdRef.current);
      animationFrameIdRef.current = null;
    }
    setPlanePos(null);

    const coords = getCoordinates(e);
    if (!coords) return;
    isDrawingRef.current = true;
    lastPosRef.current = coords;

    // Clear and start recording coordinates
    drawPointsRef.current = [coords];
  };

  const draw = (e) => {
    if (!isDrawingRef.current || !canvasRef.current) return;
    const coords = getCoordinates(e);
    if (!coords) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    // Draw the vapor line segement
    ctx.beginPath();
    ctx.moveTo(lastPosRef.current.x, lastPosRef.current.y);
    ctx.lineTo(coords.x, coords.y);
    ctx.stroke();

    lastPosRef.current = coords;
    drawPointsRef.current.push(coords);
  };

  const stopDrawing = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;

    // Trigger plane drive animation along the drawn path
    if (drawPointsRef.current.length > 5) {
      animatePlaneTracing();
    }
  };

  // Simulates plane flying along path coordinates
  const animatePlaneTracing = () => {
    let index = 0;
    const points = drawPointsRef.current;

    const runFrame = () => {
      if (index < points.length) {
        const currentPt = points[index];

        // Calculate tangent flight rotation angle
        let angle = 0;
        if (index < points.length - 1) {
          const nextPt = points[index + 1];
          angle = Math.atan2(nextPt.y - currentPt.y, nextPt.x - currentPt.x) * (180 / Math.PI);
        } else if (index > 0) {
          const prevPt = points[index - 1];
          angle = Math.atan2(currentPt.y - prevPt.y, currentPt.x - prevPt.x) * (180 / Math.PI);
        }

        setPlanePos({ x: currentPt.x, y: currentPt.y, angle });

        index += 1; // Trace point-by-point to fly a little slower and gentler
        animationFrameIdRef.current = requestAnimationFrame(runFrame);
      } else {
        // Complete flight, clear tracing plane
        setTimeout(() => {
          setPlanePos(null);
        }, 1000);
      }
    };

    animationFrameIdRef.current = requestAnimationFrame(runFrame);
  };

  const clearCanvas = (e) => {
    if (e) e.stopPropagation();
    if (animationFrameIdRef.current) {
      cancelAnimationFrame(animationFrameIdRef.current);
      animationFrameIdRef.current = null;
    }
    setPlanePos(null);
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawPointsRef.current = [];
  };

  return (
    <div className="w-full flex flex-col items-center">
      <AnimatePresence mode="wait">
        {!isZero ? (
          <motion.div
            key="autopilot-panel"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="flex flex-col items-center w-full"
          >
            {/* 1. Cockpit Glass Navigation Display / SKYWRITER DRAWING CANVAS */}
            <div
              className="w-full bg-[#FFF9FA] border-4 border-[#E2C0C9] rounded-2xl p-5 shadow-xl relative overflow-hidden mb-6 flex flex-col items-center select-none"
            >

              {/* Radar circular markings - only shown in Radar mode */}
              {!showDrawing && (
                <>
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,106,131,0.06)_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
                  <div className="absolute w-[40rem] h-[40rem] border border-[#D46A83]/15 rounded-full z-0 pointer-events-none top-[-10rem]" />
                  <div className="absolute w-[20rem] h-[20rem] border border-[#D46A83]/15 rounded-full z-0 pointer-events-none top-[-2rem]" />
                  {/* Glowing Radar Sweep line */}
                  <motion.div
                    className="absolute top-[-100%] bottom-[-100%] left-1/2 w-[2px] bg-gradient-to-t from-[#D46A83]/0 via-[#D46A83]/20 to-[#D46A83]/0 origin-center z-5 pointer-events-none"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
                  />
                </>
              )}

              {/* HUD Flight details */}
              <div className="w-full flex justify-between items-center text-[10px] text-[#8C4D5C] font-mono font-bold uppercase tracking-widest mb-4 z-10 px-2 pointer-events-none">
                <span>{showDrawing ? "STATUS: TRACING PATH" : "ETA: JULY 8"}</span>
                {showDrawing ? (
                  <span className="text-rose-pink font-bold animate-pulse flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D46A83] animate-ping inline-block" />
                    VAPOR ENGINE ON
                  </span>
                ) : (
                  <span className="animate-pulse text-[#D46A83] flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D46A83] animate-ping inline-block" />
                    RADAR ACTIVE
                  </span>
                )}
              </div>

              {/* ========================================================
                  RADAR DISPLAY VIEW (Static countdown progress vector)
                  ======================================================== */}
              {!showDrawing ? (
                <div className="w-full h-28 flex items-center justify-between relative px-8 z-10 my-1 pointer-events-none">
                  {/* Curved flight path vector */}
                  <svg viewBox="0 0 500 100" preserveAspectRatio="none" className="absolute inset-0 w-full h-full pointer-events-none text-[#D46A83]/35" fill="none">
                    <path
                      d="M 40,65 Q 240,10 440,65"
                      stroke="currentColor"
                      strokeWidth="3.5"
                      strokeDasharray="8 8"
                    />
                  </svg>

                  {/* Waypoint 1: Shayne Departure */}
                  <div className="flex flex-col items-center translate-y-4">
                    <div className="w-3.5 h-3.5 rounded-full bg-[#D46A83] border-2 border-white shadow glow-pink animate-pulse" />
                    <span className="text-[9px] font-mono font-bold text-[#8C4D5C] mt-1.5">SH-DEP</span>
                  </div>

                  {/* Waypoint 2: Laughter */}
                  <div className="flex flex-col items-center -translate-y-1">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#D46A83]/30 border border-[#D46A83]/45" />
                    <span className="text-[9px] font-mono font-bold text-[#8C4D5C]/70 mt-1.5">LGT</span>
                  </div>

                  {/* Waypoint 3: Memories */}
                  <div className="flex flex-col items-center -translate-y-1">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#D46A83]/30 border border-[#D46A83]/45" />
                    <span className="text-[9px] font-mono font-bold text-[#8C4D5C]/70 mt-1.5">MEM</span>
                  </div>

                  {/* Waypoint 4: July 8 Destination */}
                  <div className="flex flex-col items-center translate-y-4">
                    <div className="w-4 h-4 rounded-full bg-[#D46A83] border-2 border-white shadow-lg glow-pink animate-pulse" />
                    <span className="text-[9px] font-mono font-bold text-[#8C4D5C] mt-1.5">JUL-08</span>
                  </div>

                  {/* Cruising Plane */}
                  <motion.div
                    className="absolute z-20 text-[#8C4D5C] drop-shadow-[0_0_6px_rgba(212,106,131,0.5)]"
                    style={{
                      left: `${progress}%`,
                      top: `${radarPlaneTop}%`,
                      transform: 'translate(-50%, -50%)',
                    }}
                    animate={{
                      y: [0, -2, 2, 0],
                      rotate: [5, 3, 7, 5]
                    }}
                    transition={{
                      y: { duration: 3, repeat: Infinity, ease: "easeInOut" },
                      rotate: { duration: 1.5, repeat: Infinity, ease: "easeInOut" }
                    }}
                  >
                    <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
                      <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L14 19v-5.5l7 2.5z" />
                    </svg>
                  </motion.div>
                </div>
              ) : (
                /* ========================================================
                   DRAWING CANVAS INTERFACE WITH LEAVE FLIGHT
                   ======================================================== */
                <div className="w-full h-28 relative border border-[#E2C0C9]/40 rounded-xl overflow-hidden z-10 bg-pink-100/5 cursor-crosshair">
                  <canvas
                    ref={canvasRef}
                    onMouseDown={startDrawing}
                    onMouseMove={draw}
                    onMouseUp={stopDrawing}
                    onMouseLeave={stopDrawing}
                    onTouchStart={startDrawing}
                    onTouchMove={draw}
                    onTouchEnd={stopDrawing}
                    className="absolute inset-0 w-full h-full z-10"
                  />

                  {/* Tracing Plane (only visible during post-draw animation) */}
                  {planePos && (
                    <div
                      className="absolute pointer-events-none z-20 text-[#8C4D5C] drop-shadow-[0_0_6px_rgba(212,106,131,0.65)]"
                      style={{
                        left: planePos.x,
                        top: planePos.y,
                        // SVG plane points up, so add 90 degrees to point forward
                        transform: `translate(-50%, -50%) rotate(${planePos.angle + 90}deg)`,
                      }}
                    >
                      <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
                        <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L14 19v-5.5l7 2.5z" />
                      </svg>
                    </div>
                  )}

                  {/* Drawing overlay text directions */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0 opacity-15">
                    <span className="font-mono text-xs font-bold text-gray-500 uppercase tracking-widest text-center px-4">
                      Draw a path & watch the plane follow it! ✈️
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* 2. Autopilot Mode Control Panel (MCP) - LIGHT-THEMED */}
            <div className="w-full bg-[#F9ECEF] border-4 border-[#E2C0C9] rounded-2xl p-6 shadow-xl relative flex flex-col items-center">
              {/* Screw rivets */}
              <div className="absolute top-2.5 left-2.5 w-2 h-2 rounded-full bg-white border border-[#E2C0C9] shadow-sm"></div>
              <div className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-white border border-[#E2C0C9] shadow-sm"></div>
              <div className="absolute bottom-2.5 left-2.5 w-2 h-2 rounded-full bg-white border border-[#E2C0C9] shadow-sm"></div>
              <div className="absolute bottom-2.5 right-2.5 w-2 h-2 rounded-full bg-white border border-[#E2C0C9] shadow-sm"></div>

              {/* HUD Flight Data headers */}
              <div className="w-full flex justify-between text-[10px] text-[#8C4D5C] font-mono font-bold tracking-widest uppercase mb-4 border-b border-[#E2C0C9]/40 pb-3 px-1">
                <span>FLT LVL: CRUISE ENGINE</span>
                <span className="text-[#D46A83] animate-pulse">AUTOPILOT ENGAGED</span>
              </div>

              {/* LED Readout Displays (Light Screen, Pink Digits) */}
              <div className="grid grid-cols-4 gap-4 w-full">
                {/* Days Dial */}
                <div className="flex flex-col items-center">
                  <span className="text-[9px] text-[#8C4D5C] font-mono font-bold uppercase mb-2">IAS (DAYS)</span>
                  <div className="bg-white/95 w-full py-3.5 rounded-lg border border-[#E2C0C9] shadow-inner flex items-center justify-center font-mono">
                    <span className="text-3xl font-extrabold text-[#FF5A79] tracking-widest drop-shadow-[0_0_4px_rgba(255,90,121,0.45)]">
                      {String(timeLeft.days).padStart(3, '0')}
                    </span>
                  </div>
                  <div className="w-5 h-5 rounded-full bg-white border border-[#E2C0C9] shadow mt-2.5 cursor-pointer hover:bg-[#FFF9FA] active:scale-95 transition-all"></div>
                </div>

                {/* Hours Dial */}
                <div className="flex flex-col items-center">
                  <span className="text-[9px] text-[#8C4D5C] font-mono font-bold uppercase mb-2">HDG (HRS)</span>
                  <div className="bg-white/95 w-full py-3.5 rounded-lg border border-[#E2C0C9] shadow-inner flex items-center justify-center font-mono">
                    <span className="text-3xl font-extrabold text-[#FF5A79] tracking-widest drop-shadow-[0_0_4px_rgba(255,90,121,0.45)]">
                      {String(timeLeft.hours).padStart(2, '0')}
                    </span>
                  </div>
                  <div className="w-5 h-5 rounded-full bg-white border border-[#E2C0C9] shadow mt-2.5 cursor-pointer hover:bg-[#FFF9FA] active:scale-95 transition-all"></div>
                </div>

                {/* Minutes Dial */}
                <div className="flex flex-col items-center">
                  <span className="text-[9px] text-[#8C4D5C] font-mono font-bold uppercase mb-2">ALT (MINS)</span>
                  <div className="bg-white/95 w-full py-3.5 rounded-lg border border-[#E2C0C9] shadow-inner flex items-center justify-center font-mono">
                    <span className="text-3xl font-extrabold text-[#FF5A79] tracking-widest drop-shadow-[0_0_4px_rgba(255,90,121,0.45)]">
                      {String(timeLeft.minutes).padStart(2, '0')}
                    </span>
                  </div>
                  <div className="w-5 h-5 rounded-full bg-white border border-[#E2C0C9] shadow mt-2.5 cursor-pointer hover:bg-[#FFF9FA] active:scale-95 transition-all"></div>
                </div>

                {/* Seconds Dial */}
                <div className="flex flex-col items-center">
                  <span className="text-[9px] text-[#8C4D5C] font-mono font-bold uppercase mb-2">V/S (SECS)</span>
                  <div className="bg-white/95 w-full py-3.5 rounded-lg border border-[#E2C0C9] shadow-inner flex items-center justify-center font-mono">
                    <span className="text-3xl font-extrabold text-[#FF5A79] tracking-widest drop-shadow-[0_0_4px_rgba(255,90,121,0.45)]">
                      {String(timeLeft.seconds).padStart(2, '0')}
                    </span>
                  </div>
                  <div className="w-5 h-5 rounded-full bg-white border border-[#E2C0C9] shadow mt-2.5 cursor-pointer hover:bg-[#FFF9FA] active:scale-95 transition-all"></div>
                </div>
              </div>
            </div>

            {/* Sub-controls Console */}
            <div className="w-full flex flex-col sm:flex-row justify-center items-center gap-4 mt-6">
              {/* Drawing Pad/Radar Toggle Button */}
              <button
                onClick={() => setShowDrawing(!showDrawing)}
                className="px-6 py-2.5 bg-navy-blue hover:bg-navy-blue/90 text-white rounded-full font-bold shadow-md hover:shadow-lg transition-all duration-300 flex items-center gap-2 uppercase tracking-widest text-xs font-mono select-none"
              >
                {showDrawing ? (
                  <>Show Flight Radar</>
                ) : (
                  <>Draw Skywrite Trails</>
                )}
              </button>

              {/* Clear Canvas button (only visible when in drawing mode) */}
              {showDrawing && (
                <button
                  onClick={clearCanvas}
                  className="px-6 py-2.5 bg-[#FFE5EC] hover:bg-[#FFD1DC] text-[#8C4D5C] rounded-full font-bold border border-[#E2C0C9] shadow-sm hover:shadow transition-all duration-300 flex items-center gap-1.5 uppercase tracking-widest text-xs font-mono select-none"
                >
                  Clear Trails
                </button>
              )}

            </div>
          </motion.div>
        ) : (
          <motion.div
            key="celebration-screen"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 100, damping: 12 }}
            className="text-center flex flex-col items-center py-6 w-full"
          >
            {/* Cockpit HUD Landing Screen */}
            <div className="w-full bg-[#FFF9FA] border-4 border-[#E2C0C9] rounded-2xl p-6 shadow-xl relative overflow-hidden mb-6 flex flex-col items-center">
              <div className="flex justify-between w-full border-b border-[#E2C0C9]/40 pb-2 mb-4 text-[9px] font-mono font-bold">
                <span className="text-[#8C4D5C]">FLIGHT SH-0708</span>
                <span className="text-[#D46A83] animate-pulse">TOUCHDOWN: ARRIVED</span>
              </div>

              <h1 className="font-heading-elegant text-6xl text-[#D46A83] animate-pulse drop-shadow-[0_0_8px_rgba(212,106,131,0.4)] py-4">
                Happy Birthday, Shayneee!
              </h1>
            </div>

            <p className="text-gray-600 font-semibold text-lg font-handwritten mb-8 animate-bounce">
              Safe touchdown at Gate 18!
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
