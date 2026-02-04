'use client'

import React from 'react';
import { 
  Eye, 
  Zap, 
  Beaker, 
  TrendingDown, 
  ShieldCheck, 
  ArrowRight,
  Database
} from 'lucide-react';
import { motion } from 'framer-motion';

const features = [
  {
    title: "Autonomous Vision Stream",
    description: "Low-cost Raspberry Pi vision modules automatically detect fruits, dairy, and packaged goods using CNN embeddings. No manual logging required",
    icon: Eye,
    tag: "HARDWARE",
    color: "bg-[#cfdedd]"
  },
  {
    title: "RecipeDB Intelligence",
    description: "Deep integration with RecipeDB suggests meals prioritizing soon-to-expire ingredients, supporting Keto, Vegan, and Low-Calorie diet.",
    icon: Database,
    tag: "COMPUTATIONAL",
    color: "bg-[#ead9ad]"
  },
  {
    title: "Molecular Flavor Pairing",
    description: "Powered by FlavorDB to identify complementary flavor compounds and suggest creative ingredient combinations",
    icon: Beaker,
    tag: "FLAVOR SCIENCE",
    color: "bg-[#efd6c8]"
  },
  {
    title: "Predictive Expiry Engine",
    description: "Analyzes visual freshness cues like color and texture against known shelf-life baselines to provide probabilistic alerts",
    icon: Zap,
    tag: "AI MODEL",
    color: "bg-[#d7ddd2]"
  },
  {
    title: "Waste Reduction Metrics",
    description: "Targeting the high intensity of household food waste originating from forgotten inventory and poor meal planning.",
    icon: TrendingDown,
    tag: "IMPACT",
    color: "bg-[#cfdedd]"
  },
  {
    title: "Privacy-First Processing",
    description: "On-device image processing and encrypted storage ensure household data stays private. No continuous video recording.",
    icon: ShieldCheck,
    tag: "ETHICS",
    color: "bg-[#ead9ad]"
  }
];

const FeaturesPage = () => {
  return (
    <div className="bg-paper bg-square-grid min-h-screen py-24 px-6 border-t-4 border-black">
      <div className="container max-w-6xl mx-auto">
        
        {/* SECTION HEADER */}
        <div className="mb-20">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="inline-block px-4 py-1 bg-[#2f5d4a] text-white font-black text-xs uppercase tracking-[0.3em] mb-6 border-2 border-black"
          >
            System Capabilities
          </motion.span>
          <h2 className="text-5xl md:text-7xl font-display text-black uppercase leading-[0.9] tracking-tighter mb-8">
            Engineered for <br />
            <span className="text-[#2f5d4a] italic">Zero Waste.</span>
          </h2>
          <p className="text-gray-700 max-w-2xl text-lg font-bold leading-tight uppercase">
            Fork_IIIT leverages specialized APIs and computer vision to transform your refrigerator into a data-driven culinary assistant.
          </p>
        </div>

        {/* FEATURES GRID */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="group relative bg-white border-[3px] border-black p-8 hover:shadow-[10px_10px_0px_0px_rgba(47,93,74,1)] transition-all cursor-default"
            >
              <div className={`${f.color} w-14 h-14 border-2 border-black flex items-center justify-center mb-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] group-hover:shadow-none group-hover:translate-x-1 group-hover:translate-y-1 transition-all`}>
                <f.icon size={28} className="text-black" />
              </div>
              
              <span className="text-[10px] font-black text-[#2f5d4a] tracking-widest uppercase block mb-2">
                {f.tag}
              </span>
              
              <h3 className="text-2xl font-display text-black uppercase mb-4 leading-tight group-hover:text-[#2f5d4a] transition-colors">
                {f.title}
              </h3>
              
              <p className="text-gray-600 text-sm font-bold leading-relaxed mb-6">
                {f.description}
              </p>

              <div className="pt-4 border-t-2 border-black flex items-center justify-between">
                <span className="text-[9px] font-black text-black uppercase tracking-widest">Protocol Active</span>
                <ArrowRight size={16} className="text-black group-hover:text-[#2f5d4a] transform group-hover:translate-x-2 transition-all" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* TECHNICAL ARCHITECTURE SUMMARY */}
        <div className="mt-24 bg-[#ead9ad] p-10 border-[4px] border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div>
              <h4 className="text-3xl font-display text-black uppercase leading-none mb-2 underline decoration-[#2f5d4a]">Technical Evaluation</h4>
              <p className="text-black max-w-xl text-sm font-bold uppercase tracking-tight">
                Our system architecture targets a reduction in food wastage, high recipe engagement, and precise prediction accuracy for expiry
              </p>
            </div>
            <div className="flex gap-4">
              <div className="bg-black text-white px-6 py-4 border-2 border-black font-display text-xl shadow-[4px_4px_0px_0px_rgba(47,93,74,1)]">
                RecipeDb-Api
              </div>
              <div className="bg-[#2f5d4a] text-white px-6 py-4 border-2 border-black font-display text-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                Convolution Neural Netwrok
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default FeaturesPage;