'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { restockingData } from '@/lib/mock-data';
import { TrendingDown, TrendingUp, Minus, ShoppingCart, PackageSearch, AlertCircle, ArrowRight } from 'lucide-react';
import { Variants } from 'framer-motion';

interface RestockItem {
  id: number;
  item: string;
  stockLevel: number;
  threshold: number;
  trend: string;
  daysUntilEmpty: number;
  recommendedQuantity: number;
}

export default function SmartRestocking() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 }
    }
  };

//   const itemVariants = {
//     hidden: { opacity: 0, x: 20 },
//     visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease: "easeOut" } },
//   };

  const lowStockItems = restockingData.filter(
    (item) => item.stockLevel < item.threshold
  );

  

const itemVariants: Variants = {
  hidden: { opacity: 0, x: 20 },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: { duration: 0.4 } 
  },
};
  return (
    <section className="relative">
      {/* SECTION HEADER */}
      <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <PackageSearch size={18} className="text-[#2f5d4a]" />
            <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">Logistics Optimization</span>
          </div>
          <h2 className="text-4xl font-display uppercase tracking-tighter text-black">
            Smart <span className="italic text-[#2f5d4a]">Restocking</span>
          </h2>
        </div>
        <div className="bg-white border-2 border-black px-4 py-2 shadow-brutal flex items-center gap-3">
          <div className={`w-2 h-2 rounded-full ${lowStockItems.length > 0 ? 'bg-red-500 animate-pulse' : 'bg-green-500'}`} />
          <p className="text-[10px] font-black uppercase tracking-tighter">
            {lowStockItems.length} REORDERS PENDING
          </p>
        </div>
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-4"
      >
        {restockingData.map((item: RestockItem, index: number) => {
          const needsRestock = item.stockLevel < item.threshold;
          const statusBg = needsRestock ? 'bg-[#ead9ad]' : 'bg-[#f7f3eb]';
          
          return (
            <motion.div
              key={item.id}
              variants={itemVariants}
              whileHover={{ x: 4, y: 4 }}
              className={`border-[3px] border-black p-5 ${statusBg} shadow-brutal hover:shadow-none transition-all duration-150 relative overflow-hidden`}
            >
              <div className="flex items-start justify-between gap-6 relative z-10">
                {/* Left: Item Diagnostics */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-4">
                    <h3 className="text-2xl font-display uppercase text-black truncate leading-none">
                      {item.item}
                    </h3>
                    <div className={`px-2 py-0.5 border-2 border-black text-[9px] font-black uppercase tracking-tighter ${needsRestock ? 'bg-red-500 text-white' : 'bg-white text-black'}`}>
                      {needsRestock ? 'Shortage' : 'Stable'}
                    </div>
                  </div>

                  {/* Stock Gauge */}
                  <div className="mb-4 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <p className="text-[10px] font-bold uppercase text-black/40 tracking-widest">Inventory Level</p>
                      <p className="text-xs font-black font-mono">
                        {item.stockLevel} / <span className="opacity-50">{item.threshold}</span> UNIT
                      </p>
                    </div>
                    <div className="w-full h-4 border-[2.5px] border-black bg-white p-0.5 relative">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.min((item.stockLevel / item.threshold) * 100, 100)}%` }}
                        className={`h-full border-r-[2px] border-black transition-all ${needsRestock ? 'bg-[#d4a574]' : 'bg-[#2f5d4a]'}`}
                      />
                    </div>
                  </div>

                  {/* Trend Indicator */}
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1 bg-white/50 border border-black/10 px-2 py-1">
                      {item.trend === 'decreasing' ? (
                        <TrendingDown size={14} className="text-red-600" />
                      ) : (
                        <Minus size={14} className="text-gray-400" />
                      )}
                      <span className="text-[9px] font-black uppercase tracking-tighter">Velocity: {item.trend}</span>
                    </div>
                    <div className="flex items-center gap-1 text-[10px] font-bold text-black/60 uppercase">
                      <AlertCircle size={12} />
                      <span>Depletion in {item.daysUntilEmpty} days</span>
                    </div>
                  </div>
                </div>

                {/* Right: Fulfillment Action */}
                <div className="flex flex-col items-center justify-center border-l-2 border-black/10 pl-6 h-full min-w-[100px]">
                  <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">Optimum Qty</p>
                  <p className="text-4xl font-display text-[#2f5d4a] mb-3 leading-none">
                    +{item.recommendedQuantity}
                  </p>
                  <button
                    className="group bg-[#2f5d4a] text-white p-3 border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all"
                    title={`Queue ${item.recommendedQuantity} units`}
                  >
                    <ShoppingCart size={20} className="group-hover:scale-110 transition-transform" />
                  </button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* GLOBAL ACTION */}
      {lowStockItems.length > 0 && (
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full mt-8 py-5 bg-black text-[#f4f1ea] font-display text-xl uppercase tracking-[0.2em] border-[3px] border-black shadow-brutal hover:bg-[#2f5d4a] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all flex items-center justify-center gap-3"
        >
          Execute Batch Reorder ({lowStockItems.length}) <ArrowRight size={24} />
        </motion.button>
      )}
    </section>
  );
}