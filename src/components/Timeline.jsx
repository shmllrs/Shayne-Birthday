import React from 'react';
import MemoryCard from './MemoryCard';

// Import local photos
import img1 from '../assets/images/1.JPG';
import img5 from '../assets/images/5.JPG';
import img9 from '../assets/images/9.JPG';
import img13 from '../assets/images/13.JPG';

export default function Timeline() {
  const memories = [
    {
      photo: img1,
      title: 'Boarding Pass',
      desc: 'your seat is reserved for another year of unforgettable adventures.',
    },
    {
      photo: img5,
      title: 'Departure Gate',
      desc: 'cleared for takeoff into a year filled with laughter, growth, and new memories.',
    },
    {
      photo: img9,
      title: 'Cruising Altitude',
      desc: 'enjoy every little moment along the way—sometimes they\'re the best part of the journey.',
    },
    {
      photo: img13,
      title: 'Final Destination',
      desc: 'wherever life takes you, i hope happiness is always waiting when you land. happy birthday!',
    },
  ];

  return (
    <div className="w-full max-w-4xl px-4 relative mt-12 mb-16">
      {/* Central vertical flight path guideline */}
      <div className="absolute left-[21px] md:left-1/2 top-0 bottom-0 w-0.5 bg-navy-blue/20 -translate-x-1/2 border-dashed border-l"></div>

      <div className="flex flex-col w-full relative">
        {memories.map((memory, index) => (
          <MemoryCard
            key={index}
            photo={memory.photo}
            title={memory.title}
            desc={memory.desc}
            index={index}
          />
        ))}
      </div>
    </div>
  );
}
