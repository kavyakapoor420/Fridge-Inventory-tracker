// 'use client'

// import React, { useState } from 'react';
// import { motion } from 'framer-motion';
// import { 
//   Apple, Milk, Package, Container, Clock, AlertTriangle, 
//   Leaf, Beaker, ShoppingCart, Info, Utensils, Zap 
// } from 'lucide-react';

// // --- DATA SYSTEM (DUMMY JSON) ---
// const DASHBOARD_DATA = {
//   inventory: [
//     { id: 1, name: 'Fresh Spinach', cat: 'Produce', freshness: 85, days: 2, icon: Apple, color: 'bg-[#d7f0e0]' },
//     { id: 2, name: 'Oat Milk', cat: 'Dairy', freshness: 92, days: 5, icon: Milk, color: 'bg-[#cfdedd]' },
//     { id: 3, name: 'Greek Yogurt', cat: 'Dairy', freshness: 15, days: 0, icon: Milk, color: 'bg-[#efd6c8]' },
//     { id: 4, name: 'Pasta Sauce', cat: 'Packaged', freshness: 100, days: 30, icon: Package, color: 'bg-[#f7f3eb]' },
//   ],
//   alerts: [
//     { id: 1, type: 'CRITICAL', text: 'Greek Yogurt expired today. Remove to prevent cross-contamination.', status: 'bg-tag' },
//     { id: 2, type: 'SUGGESTION', text: 'Spinach is at 85% freshness. Use in "Green Smoothie" to avoid waste.', status: 'bg-[#ead9ad]' }
//   ],
//   recipes: [
//     { id: 1, name: 'Rescue Stir-fry', saved: '250g', time: '15m', tags: ['Vegan', 'Quick'], ingredients: ['Spinach', 'Mushrooms'] },
//     { id: 2, name: 'Creamy Pasta', saved: '120g', time: '20m', tags: ['Vegetarian'], ingredients: ['Milk', 'Sauce'] }
//   ],
//   pairings: {
//     ingredient: 'Spinach',
//     compounds: ['Oxalic Acid', 'Iron', 'Nitrates'],
//     matches: ['Nutmeg', 'Garlic', 'Lemon', 'Parmesan'],
//     reason: 'Nutmeg neutralizes the metallic notes of iron, while lemon juice increases iron absorption via Vitamin C.'
//   }
// };

// const Dashbaord = () => {
//   return (
//     <div className="min-h-screen bg-paper relative py-12 px-6 mt-8">
//       {/* BACKGROUND OVERLAY */}
//       <div className="absolute inset-0 bg-square-grid opacity-40 pointer-events-none" />

//       <main className="container max-w-7xl mx-auto relative z-10 space-y-12">
        
//         {/* HEADER SECTION */}
//         <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
//           <div className="max-w-2xl">
//             <span className="inline-block mb-3 px-3 py-1 text-xs font-bold border border-black bg-tag uppercase tracking-widest">
//               Live Intelligence Center
//             </span>
//             <h1 className="text-5xl md:text-7xl font-display text-black">
//               Fridge <span className="italic text-[#2f5d4a]">Analytics</span>
//             </h1>
//           </div>
//           <div className="flex gap-4">
//             <div className="bg-[#f7f3eb] border border-black p-4 shadow-brutal text-center min-w-[120px]">
//               <p className="text-[10px] font-bold uppercase text-gray-500">Food Saved</p>
//               <p className="text-2xl font-display">12.4 kg</p>
//             </div>
//             <div className="bg-green border border-black p-4 shadow-brutal text-center min-w-[120px]">
//               <p className="text-[10px] font-bold uppercase text-[#f4f1ea]">Efficiency</p>
//               <p className="text-2xl font-display text-white">94%</p>
//             </div>
//           </div>
//         </header>

//         {/* 1. INVENTORY OVERVIEW */}
//         <section>
//           <div className="flex items-center gap-3 mb-6">
//             <Utensils className="text-[#2f5d4a]" size={24} />
//             <h2 className="text-3xl font-display uppercase tracking-tight">Current Inventory</h2>
//           </div>
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//             {DASHBOARD_DATA.inventory.map((item) => (
//               <InventoryCard key={item.id} item={item} />
//             ))}
//           </div>
//         </section>

//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
//           {/* 2. EXPIRY & ALERTS (Left Column) */}
//           <div className="lg:col-span-1 space-y-8">
//             <section>
//               <h3 className="text-xl font-display mb-4 flex items-center gap-2">
//                 <AlertTriangle size={20} /> Critical Alerts
//               </h3>
//               <div className="space-y-4">
//                 {DASHBOARD_DATA.alerts.map(alert => (
//                   <div key={alert.id} className={`p-5 border-2 border-black ${alert.status} shadow-brutal`}>
//                     <p className="text-[10px] font-black uppercase mb-1 tracking-tighter">{alert.type}</p>
//                     <p className="text-sm font-medium leading-tight">{alert.text}</p>
//                   </div>
//                 ))}
//               </div>
//             </section>

//             {/* 5. NUTRITION INSIGHTS */}
//             <section className="bg-[#f7f3eb] border border-black p-6 shadow-brutal">
//               <h3 className="text-xl font-display mb-6">Weekly Macros</h3>
//               <div className="space-y-6">
//                 <MacroBar label="Protein" value={65} color="bg-[#2f5d4a]" />
//                 <MacroBar label="Carbs" value={40} color="bg-[#e8d9b5]" />
//                 <MacroBar label="Fats" value={25} color="bg-black" />
//               </div>
//             </section>
//           </div>

//           {/* 3. RECIPE RESCUE (Middle Column) */}
//           <div className="lg:col-span-2 space-y-8">
//             <section>
//               <div className="flex justify-between items-center mb-6">
//                 <h3 className="text-2xl font-display flex items-center gap-2">
//                   <Zap size={24} className="text-[#2f5d4a]" /> Recipe Rescue
//                 </h3>
//                 <span className="text-xs font-bold text-gray-500">Based on Expiring Items</span>
//               </div>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                 {DASHBOARD_DATA.recipes.map(recipe => (
//                   <RecipeCard key={recipe.id} recipe={recipe} />
//                 ))}
//               </div>
//             </section>

//             {/* 4. FLAVOR PAIRING */}
//             <section className="bg-black text-[#f4f1ea] p-8 border border-black shadow-brutal">
//               <div className="grid md:grid-cols-2 gap-8">
//                 <div>
//                   <h3 className="text-2xl font-display mb-2 flex items-center gap-2">
//                     <Beaker size={20} className="text-[#e8d9b5]" /> Flavor Synergy
//                   </h3>
//                   <p className="text-xs text-gray-400 mb-6 uppercase">Molecular Pairing: {DASHBOARD_DATA.pairings.ingredient}</p>
//                   <div className="flex flex-wrap gap-2 mb-6">
//                     {DASHBOARD_DATA.pairings.compounds.map(c => (
//                       <span key={c} className="px-2 py-1 text-[10px] border border-[#f4f1ea] text-[#f4f1ea] font-mono italic">{c}</span>
//                     ))}
//                   </div>
//                   <p className="text-sm leading-relaxed">{DASHBOARD_DATA.pairings.reason}</p>
//                 </div>
//                 <div className="bg-[#2f5d4a] p-6 border border-[#f4f1ea]/20">
//                   <p className="text-[10px] font-bold uppercase mb-4 text-[#e8d9b5]">Recommended Pairings</p>
//                   <div className="grid grid-cols-2 gap-3">
//                     {DASHBOARD_DATA.pairings.matches.map(m => (
//                       <div key={m} className="p-2 border border-white/20 text-center text-sm font-bold uppercase hover:bg-white hover:text-black transition-colors cursor-default">
//                         {m}
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               </div>
//             </section>
//           </div>
//         </div>

//         {/* 6. SMART RESTOCKING */}
//         <section className="pt-12 border-t-2 border-black/10">
//           <div className="flex flex-col md:flex-row justify-between items-center gap-8">
//             <div className="flex items-center gap-6">
//               <div className="p-4 bg-[#ead9ad] border-2 border-black rounded-full">
//                 <ShoppingCart size={32} />
//               </div>
//               <div>
//                 <h3 className="text-2xl font-display uppercase italic">Restock Intelligence</h3>
//                 <p className="text-sm text-gray-500">3 staples (Eggs, Butter, Onions) trending low based on monthly consumption.</p>
//               </div>
//             </div>
//             <button className="px-10 py-4 bg-green text-white font-bold border-2 border-black shadow-brutal hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all uppercase tracking-widest text-sm">
//               Generate Reorder List
//             </button>
//           </div>
//         </section>

//       </main>
//     </div>
//   );
// };

// // --- SUB-COMPONENTS ---

// const InventoryCard = ({ item }) => {
//   const Icon = item.icon;
//   return (
//     <motion.div 
//       whileHover={{ scale: 1.02 }}
//       className="bg-[#f7f3eb] border border-[#2a2a2a] p-5 shadow-brutal group hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all"
//     >
//       <div className="flex justify-between items-start mb-6">
//         <div className="p-3 bg-white border border-black group-hover:bg-[#e8d9b5] transition-colors">
//           <Icon size={24} />
//         </div>
//         <span className="text-[10px] font-black bg-white border border-black px-2 py-0.5 uppercase tracking-tighter">
//           {item.cat}
//         </span>
//       </div>
//       <h4 className="text-xl font-display mb-4">{item.name}</h4>
//       <div className="space-y-3">
//         <div className="flex justify-between text-[10px] font-bold uppercase">
//           <span>Freshness</span>
//           <span>{item.freshness}%</span>
//         </div>
//         <div className="h-3 w-full bg-white border border-black overflow-hidden">
//           <motion.div 
//             initial={{ width: 0 }}
//             animate={{ width: `${item.freshness}%` }}
//             className={`h-full ${item.color} border-r border-black`}
//           />
//         </div>
//         <p className="text-[10px] font-bold text-gray-400">
//           {item.days === 0 ? '!!! EXPIRED TODAY' : `USE WITHIN ${item.days} DAYS`}
//         </p>
//       </div>
//     </motion.div>
//   );
// };

// const RecipeCard = ({ recipe }) => (
//   <motion.div 
//     whileHover={{ scale: 1.01 }}
//     className="bg-white border-2 border-black p-6 shadow-brutal hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all"
//   >
//     <div className="flex justify-between items-start mb-4">
//       <h4 className="text-2xl font-display leading-none">{recipe.name}</h4>
//       <div className="bg-[#ead9ad] px-2 py-1 border border-black text-[10px] font-bold flex items-center gap-1">
//         <Leaf size={10} /> Saved {recipe.saved}
//       </div>
//     </div>
//     <div className="flex flex-wrap gap-2 mb-6">
//       {recipe.tags.map(tag => (
//         <span key={tag} className="text-[10px] uppercase font-bold text-gray-400 italic">#{tag}</span>
//       ))}
//     </div>
//     <div className="flex justify-between items-center border-t border-black/10 pt-4">
//       <div className="flex items-center gap-1 text-xs font-bold uppercase">
//         <Clock size={14} /> {recipe.time}
//       </div>
//       <button className="text-[10px] font-black uppercase text-[#2f5d4a] underline decoration-2 underline-offset-4">
//         Start Cooking →
//       </button>
//     </div>
//   </motion.div>
// );

// const MacroBar = ({ label, value, color }) => (
//   <div className="space-y-2">
//     <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest">
//       <span>{label}</span>
//       <span>{value}g</span>
//     </div>
//     <div className="h-2 w-full bg-white border border-black overflow-hidden">
//       <div className={`h-full ${color}`} style={{ width: `${(value / 100) * 100}%` }} />
//     </div>
//   </div>
// );

// export default Dashbaord 


// 'use client'

// import React, { useState } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import { 
//   Apple, Milk, Clock, AlertOctagon, Beaker, 
//   ChefHat, TrendingDown, Thermometer, Zap, 
//   Trash2, ShoppingCart, Info, CheckCircle2
// } from 'lucide-react';

// // --- DATA FROM USER ---
// const DATA = {
//   inventory: [
//     { id: "item_001", name: "Spinach", category: "Vegetable", quantity: "200g", freshnessScore: 42, daysRemaining: 2, status: 'expiring', visual: "Wilting/Darkened" },
//     { id: "item_002", name: "Milk", category: "Dairy", quantity: "1L", freshnessScore: 68, daysRemaining: 5, status: 'fresh', visual: "Optimal" },
//     { id: "item_003", name: "Leftover Pasta", category: "Leftovers", quantity: "1 container", freshnessScore: 25, daysRemaining: 0, status: 'expired', visual: "Discolored" }
//   ],
//   alerts: [
//     { type: "EXPIRING_SOON", item: "Spinach", msg: "Likely moisture loss & leaf discoloration", severity: "medium" },
//     { type: "EXPIRED", item: "Leftover Pasta", msg: "May cause foodborne illness. Remove immediately.", severity: "high" }
//   ],
//   recipe: {
//     name: "Spinach Mushroom Omelet",
//     items: ["Spinach", "Mushrooms", "Eggs"],
//     urgency: 92,
//     saved: "180g",
//     time: "15 mins"
//   },
//   flavor: {
//     base: "Spinach",
//     pairs: ["Garlic", "Mushroom", "Cheese"],
//     compounds: ["Earthy", "Umami"],
//     reason: "Shared sulfurous and green flavor compounds create deep synergy."
//   }
// };

// const Dashboard = () => {
//   return (
//     <div className="min-h-screen bg-paper text-black font-sans selection:bg-green selection:text-white pb-20">
//       {/* 40% Opacity Grid Overlay */}
//       <div className="fixed inset-0 bg-square-grid opacity-40 pointer-events-none" />

//       <main className="container max-w-7xl mx-auto px-6 relative z-10 pt-12">
        
//         {/* --- 0. TOP BAR & GLOBAL STATUS --- */}
//         <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
//           <div>
//             <div className="flex items-center gap-2 mb-2">
//               <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
//               <span className="text-[10px] font-black uppercase tracking-[0.2em]">System Status: Critical Attention Required</span>
//             </div>
//             <h1 className="text-6xl font-display uppercase tracking-tighter leading-none">
//               Fridge <span className="text-[#2f5d4a] italic">Intelligence</span>
//             </h1>
//           </div>
          
//           <div className="flex gap-4">
//             <div className="bg-[#f7f3eb] border-2 border-black p-4 shadow-brutal min-w-[140px]">
//               <p className="text-[10px] font-bold uppercase text-gray-500 mb-1">Waste Frequency</p>
//               <div className="flex items-center gap-2">
//                 <TrendingDown size={18} className="text-red-500" />
//                 <span className="text-2xl font-display uppercase">High</span>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
//           {/* --- 1. LIVE INVENTORY FEED (Left 8 Columns) --- */}
//           <div className="lg:col-span-8 space-y-8">
//             <section>
//               <div className="flex items-center justify-between mb-6">
//                 <h2 className="text-2xl font-display uppercase flex items-center gap-2">
//                   <Thermometer size={24} /> Visual Inventory
//                 </h2>
//                 <span className="text-xs font-bold border-b-2 border-black">3 Items Detected</span>
//               </div>

//               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                 {DATA.inventory.map((item) => (
//                   <InventoryCard key={item.id} item={item} />
//                 ))}
//               </div>
//             </section>

//             {/* --- 4. FLAVOR PAIRING & SYNERGY --- */}
//             <section className="bg-black text-[#f4f1ea] p-8 border-[3px] border-black shadow-brutal relative overflow-hidden">
//                <div className="absolute top-0 right-0 p-4 opacity-10">
//                   <Beaker size={120} />
//                </div>
//                <div className="relative z-10">
//                   <span className="bg-[#e8d9b5] text-black px-2 py-1 text-[10px] font-bold uppercase mb-4 inline-block">Computational Gastronomy Insight</span>
//                   <h3 className="text-4xl font-display mb-4 tracking-tight">Molecular Pairing: {DATA.flavor.base}</h3>
//                   <div className="flex flex-wrap gap-2 mb-6">
//                     {DATA.flavor.compounds.map(c => (
//                       <span key={c} className="border border-[#f4f1ea]/40 px-3 py-1 text-xs font-mono uppercase italic">{c}</span>
//                     ))}
//                   </div>
//                   <div className="grid md:grid-cols-2 gap-8 items-center">
//                     <p className="text-sm text-gray-300 leading-relaxed font-medium">
//                       {DATA.flavor.reason}
//                     </p>
//                     <div className="bg-[#2f5d4a] p-4 border border-white/20">
//                       <p className="text-[10px] uppercase font-bold text-[#e8d9b5] mb-3">Synergistic Pairings</p>
//                       <div className="flex flex-wrap gap-2">
//                         {DATA.flavor.pairs.map(p => (
//                           <span key={p} className="bg-white/10 px-3 py-1 text-xs font-bold border border-white/10 hover:bg-white hover:text-black transition-colors">{p}</span>
//                         ))}
//                       </div>
//                     </div>
//                   </div>
//                </div>
//             </section>
//           </div>

//           {/* --- SIDEBAR (Right 4 Columns) --- */}
//           <div className="lg:col-span-4 space-y-8">
            
//             {/* --- 2. ALERT PANEL --- */}
//             <section className="space-y-4">
//               <h3 className="text-xl font-display uppercase">Safety Alerts</h3>
//               {DATA.alerts.map((alert, i) => (
//                 <div key={i} className={`p-5 border-[3px] border-black shadow-brutal flex gap-4 ${alert.severity === 'high' ? 'bg-[#efd6c8]' : 'bg-[#ead9ad]'}`}>
//                   <div className="mt-1">
//                     {alert.severity === 'high' ? <AlertOctagon className="text-red-700" size={24}/> : <Clock size={24}/>}
//                   </div>
//                   <div>
//                     <p className="text-[10px] font-black uppercase mb-1">{alert.type}</p>
//                     <p className="text-sm font-bold leading-tight">{alert.msg}</p>
//                   </div>
//                 </div>
//               ))}
//             </section>

//             {/* --- 3. RECIPE RESCUE --- */}
//             <section className="bg-white border-[3px] border-black p-6 shadow-brutal relative">
//               <div className="absolute -top-4 -right-4 bg-green text-white p-3 border-2 border-black rotate-12 shadow-brutal">
//                 <Zap size={20} />
//               </div>
//               <h3 className="text-xl font-display uppercase mb-4 flex items-center gap-2">
//                 <ChefHat size={20} /> Recipe Rescue
//               </h3>
//               <div className="space-y-4">
//                 <div className="border-b-2 border-black/5 pb-4">
//                   <h4 className="text-2xl font-display leading-none mb-2">{DATA.recipe.name}</h4>
//                   <p className="text-xs font-bold text-gray-400">Targeting {DATA.recipe.saved} of waste reduction</p>
//                 </div>
//                 <div className="flex justify-between text-xs font-black uppercase">
//                   <span>Urgency Score</span>
//                   <span className="text-red-600">{DATA.recipe.urgency}%</span>
//                 </div>
//                 <button className="w-full py-4 bg-[#2f5d4a] text-[#f4f1ea] font-bold uppercase tracking-widest text-sm shadow-brutal hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all">
//                   Start Cooking
//                 </button>
//               </div>
//             </section>

//             {/* --- 6. SMART RESTOCKING --- */}
//             <section className="bg-[#cfdedd] border-[3px] border-black p-6 shadow-brutal">
//                <h3 className="text-xl font-display uppercase mb-4 flex items-center gap-2">
//                 <ShoppingCart size={20} /> Inventory Ops
//                </h3>
//                <div className="space-y-4">
//                   <div className="flex justify-between items-center bg-white/40 p-3 border border-black/10">
//                     <div>
//                       <p className="text-xs font-bold">Milk</p>
//                       <p className="text-[10px] uppercase text-gray-500">Low Stock (0.5L Remaining)</p>
//                     </div>
//                     <button className="bg-black text-white p-2">
//                       <Zap size={14} />
//                     </button>
//                   </div>
//                   <div className="p-3 bg-[#e8d9b5] border border-black/20">
//                     <p className="text-[10px] font-bold uppercase mb-1 flex items-center gap-1">
//                       <Info size={12}/> Optimization Tip
//                     </p>
//                     <p className="text-xs font-medium leading-tight">High waste frequency on Spinach. Recommend purchasing 100g packs instead of 200g.</p>
//                   </div>
//                </div>
//             </section>

//           </div>
//         </div>
//       </main>
//     </div>
//   );
// };

// // --- HELPER COMPONENT: INVENTORY CARD ---
// const InventoryCard = ({ item }) => {
//   const isExpired = item.daysRemaining === 0;
//   const isWarning = item.freshnessScore < 50 && !isExpired;

//   return (
//     <motion.div 
//       whileHover={{ y: -4 }}
//       className={`border-[3px] border-black p-6 shadow-brutal transition-all relative overflow-hidden group
//         ${isExpired ? 'bg-[#efd6c8]' : isWarning ? 'bg-[#ead9ad]' : 'bg-[#f7f3eb]'}`}
//     >
//       <div className="flex justify-between items-start mb-6">
//         <div className="bg-black text-white p-3">
//           {item.category === 'Dairy' ? <Milk size={24} /> : <Apple size={24} />}
//         </div>
//         <span className="text-[10px] font-black border-2 border-black px-2 py-0.5 bg-white uppercase">
//           {item.category}
//         </span>
//       </div>

//       <h4 className="text-3xl font-display mb-1">{item.name}</h4>
//       <p className="text-xs font-bold text-gray-500 uppercase mb-4">{item.quantity} • {item.visual}</p>

//       <div className="space-y-3">
//         <div className="flex justify-between text-[10px] font-black uppercase">
//           <span>Freshness Analysis</span>
//           <span>{item.freshnessScore}%</span>
//         </div>
//         <div className="h-4 w-full bg-white border-2 border-black overflow-hidden p-0.5">
//           <motion.div 
//             initial={{ width: 0 }}
//             animate={{ width: `${item.freshnessScore}%` }}
//             className={`h-full border-r-2 border-black transition-all
//               ${isExpired ? 'bg-red-400' : isWarning ? 'bg-yellow-400' : 'bg-[#2f5d4a]'}`}
//           />
//         </div>
//         <div className="flex items-center gap-2 pt-2">
//           {isExpired ? <Trash2 size={14} className="text-red-700" /> : <Clock size={14} />}
//           <p className="text-[10px] font-bold uppercase tracking-wider">
//             {isExpired ? 'Item is Expired / Remove Now' : `Predicted Expiry: ${item.daysRemaining} Days`}
//           </p>
//         </div>
//       </div>
//     </motion.div>
//   );
// };

// export default Dashboard;



'use client';

import { motion } from 'framer-motion';
import InventoryOverview from '@/Components/Dashboard22/inventory-overview'
import ExpiryAlerts from '@/Components/Dashboard22/expiry-alerts'
import RecipeRescue from '@/Components/Dashboard22/recipe-rescue'
import FlavorPairing from '@/Components/Dashboard22/flavour-paring'
import NutritionInsights from '@/Components/Dashboard22/nutrition-insights'
import SmartRestocking from '@/Components/Dashboard22/smart-restocking'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

export default function Dashboard223() {
  return (
    <div className="min-h-screen relative bg-paper bg-sqaure-grid" >
      {/* Grid overlay background */}
      <div className="fixed inset-0 bg-square-grid opacity-40 pointer-events-none" />
      
      {/* Content */}
      <div className="relative z-10 mt-12">
        {/* Header */}
        <motion.header
          className="border-b"
          style={{ borderColor: '#000', backgroundColor: '#f9f7f3' }}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="max-w-7xl mx-auto px-6 py-8">
            <h1 className="text-4xl font-bold tracking-tight" style={{ color: '#2f5d4a' }}>
              Smart Fridge Analytics
            </h1>
            <p className="mt-2" style={{ color: '#666' }}>
              Real-time inventory insights. Reduce waste. Optimize meals.
            </p>
          </div>
        </motion.header>

        {/* Main content */}
        <main className="max-w-7xl mx-auto px-6 py-12">
          <motion.div
            className="space-y-12"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Inventory Overview */}
            <motion.div variants={itemVariants}>
              <InventoryOverview />
            </motion.div>

            {/* Two column layout for alerts and recipes */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <motion.div variants={itemVariants} className="lg:col-span-1">
                <ExpiryAlerts />
              </motion.div>
              <motion.div variants={itemVariants} className="lg:col-span-2">
                <RecipeRescue />
              </motion.div>
            </div>

            {/* Flavor Pairing */}
            <motion.div variants={itemVariants}>
              <FlavorPairing />
            </motion.div>

            {/* Nutrition and Restocking */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <motion.div variants={itemVariants}>
                <NutritionInsights />
              </motion.div>
              <motion.div variants={itemVariants}>
                <SmartRestocking />
              </motion.div>
            </div>
          </motion.div>
        </main>
      </div>
    </div>
  );
}
