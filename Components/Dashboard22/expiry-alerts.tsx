'use client';

import React from "react"
import { motion, Variants } from 'framer-motion';
// @ts-ignore - Ignoring potentially untyped mock data imports
import { expiryAlerts } from '@/lib/mock-data'
import { AlertTriangle, CheckCircle2, Info, ArrowRight } from 'lucide-react';

// 1. Defined the strict Status type
type AlertStatus = 'expired' | 'expiring' | 'warning';

interface Alert {
  id: number;
  item: string;
  status: AlertStatus;
  message: string;
  date: string;
}

// 2. Explicitly typed the config to match AlertStatus
const statusConfig: Record<
  AlertStatus,
  { bg: string; tag: string; icon: React.ReactElement; label: string }
> = {
  expired: {
    bg: 'bg-[#efd6c8]',
    tag: 'bg-red-500 text-white',
    icon: <AlertTriangle size={20} strokeWidth={2.5} className="text-red-700" />,
    label: 'Expired',
  },
  expiring: {
    bg: 'bg-[#ead9ad]',
    tag: 'bg-[#e8d9b5] text-black',
    icon: <Info size={20} strokeWidth={2.5} className="text-black" />,
    label: 'Expiring Soon',
  },
  warning: {
    bg: 'bg-[#cfdedd]',
    tag: 'bg-[#2f5d4a] text-white',
    icon: <CheckCircle2 size={20} strokeWidth={2.5} className="text-white" />,
    label: 'Recommended',
  },
};

export default function ExpiryAlerts() {
  const alertVariants: Variants = {
    hidden: { opacity: 0, y: 10 },
    visible: (custom: number) => ({
      opacity: 1,
      y: 0,
      transition: { 
        delay: custom * 0.1, 
        duration: 0.4, 
        ease: "easeOut" as const 
      },
    }),
  };

  return (
    <section className="relative p-1">
      {/* HEADER */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-2">
          <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
          <h2 className="text-3xl font-display uppercase tracking-tighter text-black">
            Expiry <span className="italic text-[#2f5d4a]">Timeline</span>
          </h2>
        </div>
        <p className="text-sm font-bold text-gray-500 uppercase tracking-widest">
          {expiryAlerts.length} Critical updates detected
        </p>
      </div>

      {/* ALERTS LIST */}
      <div className="space-y-4">
        {/* 3. Cast the map item as Alert to fix the status type error */}
        {(expiryAlerts as Alert[]).map((alert: Alert, index: number) => {
          const config = statusConfig[alert.status];
          return (
            <motion.div
              key={alert.id}
              custom={index}
              variants={alertVariants}
              initial="hidden"
              animate="visible"
              whileHover={{ x: 4, y: 4 }}
              className={`relative group cursor-pointer border-[3px] border-black ${config.bg} p-5 shadow-brutal hover:shadow-none transition-all duration-150`}
            >
              <div className="flex items-start gap-4">
                {/* ICON BOX */}
                <div className="bg-black p-2 border-2 border-black group-hover:bg-white transition-colors">
                  {/* 4. Fixed cloneElement by casting as any to bypass strict Lucide property checking */}
                  {React.cloneElement(config.icon as any, {
                    className: "group-hover:text-black transition-colors"
                  })}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-display uppercase text-black leading-none">
                      {alert.item}
                    </h3>
                    <span className={`text-[10px] font-black px-2 py-0.5 border-2 border-black uppercase tracking-tighter ${config.tag}`}>
                      {config.label}
                    </span>
                  </div>
                  
                  <p className="text-sm font-medium text-black/70 leading-tight mb-3">
                    {alert.message}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-black/40 uppercase font-mono">
                      LOGGED: {alert.date}
                    </span>
                    <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* ACTION BUTTON */}
      <button className="group w-full mt-8 py-4 bg-white border-[3px] border-black font-display text-xl uppercase tracking-widest shadow-brutal hover:bg-black hover:text-white hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all">
        Full History <span className="inline-block group-hover:translate-x-2 transition-transform">→</span>
      </button>
    </section>
  );
}