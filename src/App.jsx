import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';

// Pages
import CountdownPage from './pages/CountdownPage';
import CalendarPage from './pages/CalendarPage';
import GalleryPage from './pages/GalleryPage';
import LetterPage from './pages/LetterPage';

// Components
import Navbar from './components/Navbar';
import MusicPlayer from './components/MusicPlayer';
import AnimatedBackground from './components/AnimatedBackground';
import CustomCursor from './components/CustomCursor';
import Footer from './components/Footer';

// Page animation wrapper
function PageWrapper({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.5, ease: 'easeInOut' }}
      className="w-full min-h-screen flex flex-col"
    >
      {children}
    </motion.div>
  );
}

function AnimatedRoutes({ isUnlocked, setIsUnlocked, targetDate }) {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route 
          path="/" 
          element={
            <PageWrapper>
              <CountdownPage 
                isUnlocked={isUnlocked} 
                setIsUnlocked={setIsUnlocked} 
                targetDate={targetDate} 
              />
            </PageWrapper>
          } 
        />
        <Route 
          path="/calendar" 
          element={
            <PageWrapper>
              <CalendarPage isUnlocked={isUnlocked} />
            </PageWrapper>
          } 
        />
        <Route 
          path="/gallery" 
          element={
            <PageWrapper>
              <GalleryPage isUnlocked={isUnlocked} />
            </PageWrapper>
          } 
        />
        <Route 
          path="/letter" 
          element={
            <PageWrapper>
              <LetterPage isUnlocked={isUnlocked} />
            </PageWrapper>
          } 
        />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  const targetDate = '2026-07-08T00:00:00';

  const [isUnlocked, setIsUnlocked] = useState(() => {
    return +new Date() >= +new Date(targetDate);
  });

  return (
    <Router>
      <div className="min-h-screen flex flex-col relative">
        {/* Custom cursor (desktop pointer fine only) */}
        <CustomCursor />

        {/* Global animated backdrop decoration */}
        <AnimatedBackground />

        {/* Sticky/Floating header navigation with locking capabilities */}
        <Navbar isUnlocked={isUnlocked} />

        {/* Main route view container */}
        <main className="flex-grow w-full">
          <AnimatedRoutes 
            isUnlocked={isUnlocked} 
            setIsUnlocked={setIsUnlocked} 
            targetDate={targetDate} 
          />
        </main>

        {/* Persistent bottom audio player controls */}
        <MusicPlayer />

        {/* Site Footer */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;
