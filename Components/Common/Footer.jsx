'use client';

import React from 'react';
import { Github, ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#f7f3eb] border-t-2 border-black px-4 py-2">
      <div className="max-w-6xl mx-auto flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#2a2a2a]">

        {/* LEFT */}
        <span className='text-2xl'>
          © 2026 <span className="text-[#2f5d4a]">Fork_IIIT</span>
        </span>

        {/* CENTER */}
        <div className="flex items-center gap-4">
          <a
            href="#"
            className="hover:text-[#2f5d4a] transition-colors"
          >
            <Github size={14} />
          </a>

          <span className="hidden sm:block text-2xl text-red-500 ">
            Created By Team Innovators 
          </span>
        </div>

        {/* RIGHT */}
        <button
          onClick={scrollToTop}
          className="flex items-center gap-1 border-2 border-black px-2 py-0.5 bg-white shadow-[2px_2px_0_0_#000] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all"
        >
          <ArrowUp size={12} />
          TOP
        </button>

      </div>
    </footer>
  );
};

export default Footer;
