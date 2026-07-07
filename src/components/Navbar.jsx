import React from 'react';
import { NavLink } from 'react-router-dom';
import { FiStar, FiCalendar, FiImage, FiMail, FiClock, FiLock, FiMap } from 'react-icons/fi';

export default function Navbar({ isUnlocked }) {
  const links = [
    { to: '/', label: 'Countdown', icon: <FiClock className="mr-1" /> },
    { to: '/calendar', label: 'Schedule', icon: <FiCalendar className="mr-1" /> },
    { to: '/gallery', label: 'Travel Log', icon: <FiMap className="mr-1" /> },
    { to: '/letter', label: 'In-Flight Letter', icon: <FiMail className="mr-1" /> },
  ];

  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-xl px-4 py-2.5 rounded-full glass-card border border-white/40 flex justify-center items-center shadow-md">
      <div className="flex space-x-1 sm:space-x-2">
        {links.map((link) => {
          const isLinkLocked = !isUnlocked && link.to !== '/';

          return (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `flex items-center px-2.5 py-1.5 rounded-full text-xs md:text-sm font-medium transition-all duration-300 ${
                  isLinkLocked
                    ? 'text-gray-400 opacity-60 cursor-not-allowed pointer-events-none'
                    : isActive
                    ? 'bg-navy-blue text-white shadow-sm glow-pink scale-105'
                    : 'text-gray-600 hover:bg-sky-blue/20 hover:text-navy-blue hover:scale-102'
                }`
              }
            >
              {link.icon}
              <span className="hidden sm:inline mr-1">{link.label}</span>
              {isLinkLocked && <FiLock className="w-3 h-3 text-gray-400 shrink-0 ml-0.5" />}
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}
