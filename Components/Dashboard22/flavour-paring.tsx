'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { flavorPairings } from '@/lib/mock-data';
import { Beaker, Zap, ArrowUpRight, FlaskConical } from 'lucide-react';
import { Variants } from 'framer-motion';

interface Pairing {
  compound: string;
  reason: string;
  pairing: string;
}

interface FlavorData {
  ingredient: string;
  pairings: Pairing[];
}

export default function FlavorPairing() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    },
  };

//   const itemVariants = {
//     hidden: { opacity: 0, y: 20 },
//     visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
//   };

const itemVariants: Variants = {
  hidden: { opacity: 0, x: 20 },
  visible: (i: number) => ({ // Ensure i is typed as number
    opacity: 1,
    x: 0,
    transition: { delay: i * 0.1, duration: 0.4, ease: "easeOut" }
  }),
};

  return (
    <section className="relative">
      {/* SECTION HEADER */}
      <div className="mb-10">
        <div className="flex items-center gap-3 mb-3">
          <div className="bg-[#2f5d4a] p-2 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
            <Beaker size={24} className="text-[#f4f1ea]" />
          </div>
          <h2 className="text-3xl font-display uppercase tracking-tighter text-black">
            Flavor <span className="italic text-[#2f5d4a]">Intelligence</span>
          </h2>
        </div>
        <p className="text-sm font-bold text-gray-500 uppercase tracking-[0.15em] max-w-xl">
          Molecular-level ingredient cross-referencing powered by <span className="text-black underline decoration-2 decoration-[#e8d9b5]">FlavorDB</span>.
        </p>
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-12"
      >
        {flavorPairings.map((data: FlavorData) => (
          <div key={data.ingredient} className="relative">
            {/* INGREDIENT HEADER CARD */}
            <div className="bg-black text-white p-4 border-[3px] border-black flex justify-between items-center mb-[-3px] relative z-20">
              <div className="flex items-center gap-3">
                <FlaskConical size={18} className="text-[#e8d9b5]" />
                <h3 className="text-xl font-display uppercase tracking-widest leading-none">
                  Base: {data.ingredient}
                </h3>
              </div>
              <span className="text-[10px] font-mono font-bold text-gray-400">ANALYSIS_ID: {data.ingredient.toUpperCase()}_001</span>
            </div>

            {/* PAIRINGS GRID */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border-[3px] border-black bg-black">
              {data.pairings.map((pairing: Pairing, pIndex: number) => (
                <motion.div
                  key={pIndex}
                  variants={itemVariants}
                  whileHover={{ backgroundColor: '#fdfcfb' }}
                  className="bg-[#f7f3eb] border-r-[3px] last:border-r-0 border-black p-6 group transition-colors relative"
                >
                  {/* COMPOUND TAG */}
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <span className="text-[10px] font-black bg-[#e8d9b5] border border-black px-2 py-0.5 uppercase mb-2 inline-block">
                        Flavor Profile
                      </span>
                      <h4 className="text-2xl font-display uppercase text-black leading-tight">
                        {pairing.compound}
                      </h4>
                    </div>
                    <ArrowUpRight size={20} className="text-black/20 group-hover:text-black group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                  </div>

                  {/* PAIRING CONTENT */}
                  <div className="space-y-4 mb-6">
                    <div>
                      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Recommended Pair</p>
                      <p className="text-lg font-bold text-[#2f5d4a] underline decoration-2 underline-offset-4 decoration-black/10">
                        {pairing.pairing}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Scientific Basis</p>
                      <p className="text-xs font-medium text-black/70 leading-relaxed italic">
                        "{pairing.reason}"
                      </p>
                    </div>
                  </div>

                  {/* FOOTER ACTION */}
                  <div className="pt-4 border-t-2 border-black/5">
                    <button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-tighter hover:text-[#2f5d4a] transition-colors">
                      <Zap size={12} className="fill-[#e8d9b5] text-black" />
                      View Recipe Suggestions
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </motion.div>

      {/* FOOTER INFO */}
      <div className="mt-10 flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase bg-white/50 w-fit p-2 border border-dashed border-black/20">
        <span className="w-1.5 h-1.5 bg-green-500 rounded-full" />
        Shared sulfurous and green flavor compounds detected via CNN Feature Mapping
      </div>
    </section>
  );
}