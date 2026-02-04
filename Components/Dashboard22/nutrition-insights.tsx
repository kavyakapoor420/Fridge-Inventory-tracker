'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { nutritionData } from '@/lib/mock-data';
import { Zap, AlertCircle, PieChart, Activity, Info } from 'lucide-react';

export default function NutritionInsights() {
  const macros = nutritionData.macros;
  const vitamins = nutritionData.vitaminHighlights;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  };

  return (
    <section className="relative">
      {/* HEADER */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-2">
          <Activity size={18} className="text-[#2f5d4a]" />
          <h2 className="text-3xl font-display uppercase tracking-tighter text-black">
            Nutrition <span className="italic text-[#2f5d4a]">Analytics</span>
          </h2>
        </div>
        <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">
          Aggregate data based on current shelf inventory
        </p>
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-6"
      >
        {/* TOTAL CALORIES COMMAND CARD */}
        <motion.div
          variants={itemVariants}
          className="border-[3px] border-black p-8 bg-[#f7f3eb] shadow-brutal relative overflow-hidden"
        >
          {/* Subtle Background Icon */}
          <PieChart className="absolute -bottom-4 -right-4 text-black/5 w-32 h-32" />

          <div className="flex items-center gap-6 mb-8 relative z-10">
            <div className="p-4 bg-[#2f5d4a] border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
              <Zap size={32} className="text-[#e8d9b5]" fill="#e8d9b5" />
            </div>
            <div>
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Total Bio-Energy</span>
              <div className="flex items-baseline gap-2">
                <p className="text-6xl font-display text-black leading-none">
                  {nutritionData.totalCalories}
                </p>
                <p className="text-xl font-display text-[#2f5d4a] uppercase italic">Kcal</p>
              </div>
            </div>
          </div>

          {/* MACROS BREAKDOWN */}
          <div className="space-y-6 relative z-10">
            <div className="flex items-center gap-2 pb-2 border-b-2 border-black/5">
              <Info size={14} className="text-[#2f5d4a]" />
              <p className="text-[10px] font-black text-[#2f5d4a] uppercase tracking-widest">
                Macronutrient Distribution
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5">
              {Object.entries(macros).map(([key, value]) => (
                <div key={key} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-display uppercase tracking-tighter text-black">
                      {key}
                    </span>
                    <span className="text-xs font-black font-mono bg-white border border-black px-2 py-0.5">
                      {value.value}{value.unit} — {value.percentage}%
                    </span>
                  </div>
                  {/* BRUTALIST PROGRESS WELL */}
                  <div className="w-full h-4 border-[2.5px] border-black bg-white p-0.5 relative overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${value.percentage}%` }}
                      transition={{ duration: 1, ease: "circOut" }}
                      className={`h-full border-r-[2px] border-black ${
                        key === 'protein' ? 'bg-[#2f5d4a]' : 
                        key === 'carbs' ? 'bg-[#e8d9b5]' : 'bg-[#ead9ad]'
                      }`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* BOTTOM GRID: ALLERGENS & MICROS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* ALLERGEN ALERT BOX */}
          <motion.div
            variants={itemVariants}
            className="border-[3px] border-black p-5 bg-[#efd6c8] shadow-brutal flex gap-4"
          >
            <div className="mt-1">
              <AlertCircle size={28} className="text-red-700" strokeWidth={2.5} />
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-tighter text-red-800 mb-1">Critical Allergen Warning</p>
              <p className="text-lg font-display uppercase leading-tight text-red-950">
                Detected: {nutritionData.allergens.join(' / ')}
              </p>
            </div>
          </motion.div>

          {/* MICRONUTRIENT READOUT */}
          <motion.div
            variants={itemVariants}
            className="border-[3px] border-black p-5 bg-white shadow-brutal"
          >
            <p className="text-[10px] font-black text-[#2f5d4a] uppercase tracking-widest mb-4 border-b border-black/10 pb-2">
              Micronutrient Highlights
            </p>
            <div className="grid grid-cols-2 gap-y-4 gap-x-6">
              {[
                { label: 'Vit C', val: vitamins.vitaminC, unit: 'mg' },
                { label: 'Calcium', val: vitamins.calcium, unit: 'mg' },
                { label: 'Vit D', val: vitamins.vitaminD, unit: 'µg' },
                { label: 'Iron', val: vitamins.iron, unit: 'mg' },
              ].map((m) => (
                <div key={m.label} className="flex justify-between items-end border-b border-dashed border-black/20 pb-1">
                  <span className="text-[10px] font-bold text-gray-400 uppercase">{m.label}</span>
                  <span className="text-lg font-display text-black">{m.val}<span className="text-[10px] ml-0.5">{m.unit}</span></span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}