'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { rescipeRecipes } from '@/lib/mock-data';
import { Clock, Zap, ChefHat, ArrowUpRight, Scale } from 'lucide-react';
import { Variants } from 'framer-motion';

interface Recipe {
  id: number;
  name: string;
  expiringIngredients: string[];
  dietTags: string[];
  cookTime: string;
  difficulty: string;
  foodSaved: number;
}

export default function RecipeRescue() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const recipeVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (custom: number) => ({
    opacity: 1,
    y: 0,
    transition: { 
      delay: custom * 0.06, 
      duration: 0.4, 
      ease: "easeOut" // TypeScript now accepts this because of the :Variants type
    },
  }),
};

 

  return (
    <section className="relative">
      {/* SECTION HEADER */}
      <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="bg-black p-1.5 border border-black shadow-[2px_2px_0px_0px_rgba(47,93,74,1)]">
              <ChefHat size={18} className="text-[#f4f1ea]" />
            </div>
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">
              Emergency Culinary Protocols
            </span>
          </div>
          <h2 className="text-4xl font-display uppercase tracking-tighter text-black">
            Recipe <span className="italic text-[#2f5d4a]">Rescue</span>
          </h2>
        </div>
        <p className="text-xs font-bold text-black/60 max-w-xs leading-tight uppercase">
          Prioritizing inventory with <span className="text-red-600">low freshness scores</span> to minimize household waste.
        </p>
      </div>

      {/* RECIPE GRID */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 gap-8"
      >
        {rescipeRecipes.map((recipe: Recipe) => (
          <motion.div
            key={recipe.id}
            variants={recipeVariants}
            whileHover={{ x: 4, y: 4 }}
            className="group relative border-[3px] border-black bg-[#f7f3eb] shadow-brutal hover:shadow-none transition-all duration-150 flex flex-col overflow-hidden"
          >
            {/* CARD TOP BAR */}
            <div className="bg-[#2f5d4a] px-4 py-2 border-b-[3px] border-black flex justify-between items-center">
              <div className="flex gap-1">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className={`w-2 h-2 rounded-full border border-black ${i === 0 ? 'bg-red-500' : 'bg-white/20'}`} />
                ))}
              </div>
              <span className="text-[10px] font-black text-[#f4f1ea] uppercase tracking-widest italic">
                {recipe.difficulty} Intensity
              </span>
            </div>

            <div className="p-6 flex-1 flex flex-col">
              {/* TITLE & INGREDIENTS */}
              <div className="mb-6">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-3xl font-display uppercase leading-none text-black group-hover:text-[#2f5d4a] transition-colors">
                    {recipe.name}
                  </h3>
                  <ArrowUpRight size={20} className="text-black/20 group-hover:text-black transition-all" />
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {recipe.expiringIngredients.map((ingredient) => (
                    <span
                      key={ingredient}
                      className="text-[10px] font-black px-2 py-1 bg-[#ead9ad] border-2 border-black uppercase tracking-tighter shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                    >
                      {ingredient}
                    </span>
                  ))}
                </div>
              </div>

              {/* TAGS & META */}
              <div className="flex flex-wrap gap-3 mb-6">
                {recipe.dietTags.map((tag) => (
                  <span key={tag} className="text-[10px] font-bold text-black/40 uppercase tracking-widest border-b border-black/10">
                    #{tag}
                  </span>
                ))}
                <div className="ml-auto flex items-center gap-1.5 text-xs font-black uppercase text-black">
                  <Clock size={14} strokeWidth={3} />
                  <span>{recipe.cookTime}</span>
                </div>
              </div>

              {/* IMPACT METRIC - "THE RESCUE SCORE" */}
              
              <div className="mt-auto pt-6 border-t-2 border-black/10">
                <div className="flex items-end justify-between mb-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Scale size={14} className="text-[#2f5d4a]" />
                      <span className="text-[10px] font-black uppercase tracking-widest text-[#2f5d4a]">
                        Waste Mitigation
                      </span>
                    </div>
                    <p className="text-[10px] font-bold text-gray-400 italic">Target: Prevent items from landfill</p>
                  </div>
                  <div className="text-right">
                    <span className="text-2xl font-display text-black">
                      {Math.round(recipe.foodSaved * 100)}%
                    </span>
                  </div>
                </div>

                {/* BRUTALIST IMPACT WELL */}
                <div className="w-full h-5 border-[2.5px] border-black bg-white p-0.5 relative overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${recipe.foodSaved * 100}%` }}
                    transition={{ duration: 1.2, ease: "circOut" }}
                    className="h-full bg-[#e8d9b5] border-r-2 border-black relative"
                  >
                    <div className="absolute inset-0 bg-stripe-pattern opacity-10" />
                  </motion.div>
                </div>
              </div>

              {/* ACTION BUTTON */}
              <button className="w-full mt-6 py-4 bg-white border-[3px] border-black font-display text-lg uppercase tracking-widest shadow-brutal hover:bg-black hover:text-white hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all group-last:bg-green">
                Cook Now
              </button>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}