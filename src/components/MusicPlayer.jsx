import React, { useRef, useEffect } from 'react';
import countOnMe from '../assets/music/count_on_me.mp3';

export default function MusicPlayer() {
  const audioRef = useRef(null);
  const volume = 0.4; // Default volume

  // Autoplay attempt + global interaction fallback play-trigger
  useEffect(() => {
    const handleFirstInteraction = () => {
      if (audioRef.current && audioRef.current.paused) {
        audioRef.current.play()
          .catch((err) => console.log("Interaction background play blocked: ", err));
      }
      // Clean up listeners immediately
      window.removeEventListener('click', handleFirstInteraction);
      window.removeEventListener('touchstart', handleFirstInteraction);
    };

    window.addEventListener('click', handleFirstInteraction);
    window.addEventListener('touchstart', handleFirstInteraction);

    // Try playing immediately on mount
    if (audioRef.current) {
      audioRef.current.volume = volume;
      audioRef.current.play()
        .catch((err) => console.log("Immediate background autoplay blocked: ", err));
    }

    return () => {
      window.removeEventListener('click', handleFirstInteraction);
      window.removeEventListener('touchstart', handleFirstInteraction);
    };
  }, []);

  return (
    <audio
      ref={audioRef}
      src={countOnMe}
      loop
      autoPlay
    />
  );
}
