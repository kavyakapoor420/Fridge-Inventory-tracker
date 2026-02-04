'use client';

import React from 'react';
import { motion, Variants } from 'framer-motion';
// @ts-ignore - Ignoring potentially untyped mock data imports
import { inventoryItems } from '@/lib/mock-data';
import { 
  UtensilsCrossed, Leaf, Fish, Wheat, 
  Cherry, Feather, Club as Cup, Clock, 
  Activity, ChevronRight 
} from 'lucide-react';

// 1. Defined the strict Status type
type InventoryStatus = 'fresh' | 'expiring' | 'expired';

interface InventoryItemType {
  id: number;
  name: string;
  category: string;
  icon: string;
  freshness: number;
  expiryDate: string;
  daysRemaining: number;
  status: InventoryStatus;
}

const iconMap: Record<string, React.ReactNode> = {
  UtensilsCrossed: <UtensilsCrossed size={20} />,
  Leaf: <Leaf size={20} />,
  Fish: <Fish size={20} />,
  Wheat: <Wheat size={20} />,
  Cherry: <Cherry size={20} />,
  Feather: <Feather size={20} />,
  Cup: <Cup size={20} />,
};

// 2. Explicitly typed the config to match InventoryStatus
const statusConfig: Record<
  InventoryStatus,
  { bg: string; tag: string; label: string; ring: string }
> = {
  fresh: {
    bg: 'bg-[#cfdedd]',
    tag: 'bg-[#2f5d4a] text-[#f4f1ea]',
    label: 'Optimal',
    ring: 'border-green-700/20'
  },
  expiring: {
    bg: 'bg-[#ead9ad]',
    tag: 'bg-[#e8d9b5] text-black',
    label: 'Expiring',
    ring: 'border-yellow-700/20'
  },
  expired: {
    bg: 'bg-[#efd6c8]',
    tag: 'bg-red-500 text-white',
    label: 'Expired',
    ring: 'border-red-700/20'
  },
};

export default function InventoryOverview() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05 }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, x: 20 },
    visible: (i: number) => ({
      opacity: 1,
      x: 0,
      transition: { 
        delay: i * 0.1, 
        duration: 0.4, 
        ease: "easeOut" as const 
      }
    }),
  };

  return (
    <section className="relative">
      {/* SECTION HEADER */}
      <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Activity size={18} className="text-[#2f5d4a]" />
            <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">Live Inventory Stream</span>
          </div>
          <h2 className="text-4xl font-display uppercase tracking-tighter text-black">
            Refrigerator <span className="italic text-[#2f5d4a]">Contents</span>
          </h2>
        </div>
        <p className="text-xs font-bold bg-white border-2 border-black px-4 py-2 shadow-brutal">
          {inventoryItems.length} SENSORS ACTIVE • <span className="text-green-600">SYNCED</span>
        </p>
      </div>

      {/* INVENTORY GRID */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {/* 3. Cast inventoryItems as InventoryItemType[] to fix the status mismatch error */}
        {(inventoryItems as InventoryItemType[]).map((item: InventoryItemType, index: number) => {
          const config = statusConfig[item.status];
          
          return (
            <motion.div
              key={item.id}
              custom={index}
              variants={itemVariants}
              whileHover={{ x: 4, y: 4 }}
              className={`relative group cursor-pointer border-[3px] border-black p-6 ${config.bg} shadow-brutal hover:shadow-none transition-all duration-150`}
            >
              {/* TOP TAG */}
              <div className="flex items-center justify-between mb-6">
                <div className="bg-black text-white p-2 border-2 border-black group-hover:bg-white group-hover:text-black transition-colors">
                  {iconMap[item.icon] || <UtensilsCrossed size={20} />}
                </div>
                <span className={`text-[10px] font-black px-3 py-1 border-2 border-black uppercase tracking-tighter ${config.tag}`}>
                  {config.label}
                </span>
              </div>

              {/* ITEM DETAILS */}
              <div className="mb-6">
                <h3 className="text-3xl font-display uppercase text-black leading-none mb-1">
                  {item.name}
                </h3>
                <p className="text-[10px] font-bold text-black/50 uppercase tracking-widest">
                  Category: {item.category}
                </p>
              </div>

              {/* FRESHNESS BAR */}
              <div className="mb-6 space-y-2">
                <div className="flex justify-between items-end">
                  <p className="text-[10px] font-black uppercase tracking-tighter text-black/40">Visual Integrity</p>
                  <p className="text-sm font-display text-black">{item.freshness}%</p>
                </div>
                <div className="w-full h-4 border-[2.5px] border-black bg-white/50 p-0.5 relative">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${item.freshness}%` }}
                    className={`h-full border-r-[2px] border-black transition-all ${item.status === 'expired' ? 'bg-red-400' : item.status === 'expiring' ? 'bg-[#e8d9b5]' : 'bg-[#2f5d4a]'}`}
                  />
                </div>
              </div>

              {/* FOOTER */}
              <div className="flex items-center justify-between pt-4 border-t-2 border-black/10">
                <div className="flex items-center gap-2 text-[10px] font-bold uppercase text-black/60">
                  <Clock size={14} strokeWidth={2.5} />
                  <span>{item.status === 'expired' ? 'Expired' : `Expires in ${item.daysRemaining}d`}</span>
                </div>
                <ChevronRight size={18} className="text-black/20 group-hover:text-black transition-all" />
              </div>
            </motion.div> // 4. This closing tag was missing or causing the error
          );
        })}
      </motion.div>
    </section>
  );
}