'use client';

import React from 'react';
import { motion } from 'framer-motion';

const tickerData = [
  { label: "Vision Module", status: "SYSTEM ONLINE", detail: "LATENCY: 24ms" },
  { label: "Organic Spinach", status: "89% FRESH", detail: "SHELF-LIFE: 4 DAYS" },
  { label: "RecipeDB", status: "5 MATCHES", detail: "QUERY: HIGH-PROTEIN" },
  { label: "FlavorDB", status: "NEW PAIRING", detail: "MUSHROOM + THYME" },
  { label: "Inventory", status: "12 ITEMS", detail: "3 EXPIRING SOON" },
  { label: "Internal Environment", status: "4°C", detail: "HUMIDITY: 42%" },
];

const ScrollingTicker = () => {
  // Triplicate the data to ensure the loop is seamless on wider screens
  const duplicatedData = [...tickerData, ...tickerData, ...tickerData];

  return (
    <div className="w-full bg-[#0f0f0f]  border-y-2 border-red-500 overflow-hidden py-5">
      <motion.div
        className="flex whitespace-nowrap gap-12"
        animate={{ x: [0, -1500] }}
        transition={{
          repeat: Infinity,
          duration: 30, // Increased duration for a smoother, readable scroll
          ease: "linear",
        }}
      >
        {duplicatedData.map((item, idx) => (
          <div key={idx} className="flex items-center gap-4 font-mono ">
            {/* Component Label */}
            <span className="text-white font-bold uppercase tracking-tight">
              {item.label}
            </span>
            
            {/* Primary Status (Yellow Highlight) */}
            <div className="flex items-center gap-2">
              <span className="text-[#facc15] font-black uppercase">
                {item.status}
              </span>
              
              {/* Secondary Details */}
              <span className="text-gray-500 text-[10px] font-bold uppercase">
                {item.detail}
              </span>
            </div>
            
            {/* Separator */}
            <span className="text-gray-800 font-black ml-4">//</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default ScrollingTicker;