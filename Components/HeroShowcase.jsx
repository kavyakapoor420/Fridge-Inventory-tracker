// 'use client'

// import { ShieldCheck, Clock, AlertTriangle, Brain } from "lucide-react";

// const stats = [
//   {
//     label: "Focus Status",
//     value: "Active",
//     sub: "NeuroDroid running",
//     icon: Brain,
//     bg: "bg-[#cfdedd]",
//   },
//   {
//     label: "Focus Time Today",
//     value: "2h 40m",
//     sub: "Across all sessions",
//     icon: Clock,
//     bg: "bg-[#ead9ad]",
//   },
//   {
//     label: "Distractions Blocked",
//     value: "6",
//     sub: "Short-form & infinite scroll",
//     icon: ShieldCheck,
//     bg: "bg-[#d7ddd2]",
//   },
//   {
//     label: "Attention Drops",
//     value: "2",
//     sub: "Auto-corrected",
//     icon: AlertTriangle,
//     bg: "bg-[#efd6c8]",
//   },
// ];

// const Dashboard = () => {
//   return (
//     <section className="section-asymmetric bg-paper relative overflow-hidden">
//       <div className="absolute inset-0 bg-square-grid opacity-40 pointer-events-none" />

//       <div className="container max-w-6xl mx-auto">

//         {/* HEADER */}
//         <div className="mb-12 max-w-xl">
//           <span className="inline-block bg-[#2f5d4a] text-[#f4f1ea] px-4 py-1 text-sm font-semibold border-2 border-foreground">
//             Parent Dashboard
//           </span>

//           <h2 className="text-4xl font-display mt-5 mb-3">
//             Child focus overview
//           </h2>

//           <p className="text-muted-foreground text-lg">
//             See how NeuroDroid protects attention — without constant supervision.
//           </p>
//         </div>

//         {/* STATS GRID */}
//         <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
//           {stats.map((item) => {
//             const Icon = item.icon;
//             return (
//               <div
//                 key={item.label}
//                 className={`${item.bg} border-[3px] border-foreground p-6`}
//               >
//                 <div className="flex gap-4 items-start">
//                   <div className="bg-foreground text-background p-3">
//                     <Icon size={22} strokeWidth={2.5} />
//                   </div>

//                   <div>
//                     <p className="text-sm text-muted-foreground">
//                       {item.label}
//                     </p>
//                     <h3 className="text-2xl font-display">
//                       {item.value}
//                     </h3>
//                     <p className="text-sm text-muted-foreground">
//                       {item.sub}
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             );
//           })}
//         </div>

//         {/* ACTIVITY LOG */}
//         <div className="brutal-card bg-accent/40 p-8">
//           <h3 className="text-2xl font-display mb-4">
//             Recent activity
//           </h3>

//           <ul className="space-y-4 text-muted-foreground">
//             <li>
//               • 10:42 AM — Infinite scrolling detected, session redirected
//             </li>
//             <li>
//               • 9:15 AM — Focus session started (Homework)
//             </li>
//             <li>
//               • Yesterday — 3 distraction attempts auto-blocked
//             </li>
//           </ul>
//         </div>

//         {/* FOOTNOTE */}
//         <p className="mt-10 text-sm text-muted-foreground max-w-2xl">
//           NeuroDroid does not record content or messages.  
//           Parents see patterns — not private activity.
//         </p>

//       </div>
//     </section>
//   );
// };

// export default Dashboard;


// 'use client'

// import { Refrigerator, ThermometerSnowflake, AlertCircle, UtensilsCrossed } from "lucide-react";

// const fridgeStats = [
//   {
//     label: "Vision Status",
//     value: "Connected",
//     sub: "Raspberry Pi Cam Active",
//     icon: Refrigerator,
//     bg: "bg-[#cfdedd]",
//   },
//   {
//     label: "Inventory Count",
//     value: "24 Items",
//     sub: "4 Categories detected",
//     icon: UtensilsCrossed,
//     bg: "bg-[#ead9ad]",
//   },
//   {
//     label: "Critical Expiry",
//     value: "3 Items",
//     sub: "Use within 48 hours",
//     icon: AlertCircle,
//     bg: "bg-[#efd6c8]",
//   },
//   {
//     label: "Fridge Temp",
//     value: "3.2°C",
//     sub: "Optimal freshness",
//     icon: ThermometerSnowflake,
//     bg: "bg-[#d7ddd2]",
//   },
// ];

// const Dashboard = () => {
//   return (
//     <section className="section-asymmetric  bg-grid2 bg-[#0f0f0f] relative overflow-hidden min-h-screen py-20">
//       <div className="absolute inset-0  opacity-20 pointer-events-none" />

//       <div className="container max-w-6xl mx-auto px-6 relative z-10">

//         {/* HEADER */}
//         <div className="mb-12 max-w-2xl">
//           <span className="inline-block bg-[#2f5d4a] text-[#f4f1ea] px-4 py-1 text-sm font-semibold border-2 border-[#f4f1ea] shadow-brutal">
//             Live Gastro-Intelligence
//           </span>

//           <h2 className="text-4xl md:text-5xl font-display mt-6 mb-4 text-white">
//             Smart Fridge Command Center
//           </h2>

//           <p className="text-gray-400 text-lg leading-relaxed">
//             Real-time visual tracking powered by <strong>RecipeDB</strong> instructions and 
//             <strong> FlavorDB</strong> compound mapping.
//           </p>
//         </div>

//         {/* STATS GRID */}
//         <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
//           {fridgeStats.map((item) => {
//             const Icon = item.icon;
//             return (
//               <div
//                 key={item.label}
//                 className={`${item.bg} border-[3px] border-foreground p-6 shadow-brutal transform hover:-translate-y-1 transition-transform`}
//               >
//                 <div className="flex gap-4 items-start">
//                   <div className="bg-foreground text-background p-3">
//                     <Icon size={24} strokeWidth={2.5} />
//                   </div>

//                   <div>
//                     <p className="text-[10px] uppercase tracking-wider font-bold text-foreground/60">
//                       {item.label}
//                     </p>
//                     <h3 className="text-2xl font-display text-foreground">
//                       {item.value}
//                     </h3>
//                     <p className="text-xs font-medium text-foreground/70">
//                       {item.sub}
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             );
//           })}
//         </div>

//         {/* MAIN CONTENT GRID */}
//         <div className="grid lg:grid-cols-3 gap-8">
          
//           {/* ACTIVITY LOG - VISION SYSTEM */}
//           <div className="lg:col-span-2 brutal-card bg-paper border-[3px] border-foreground p-8 shadow-brutal">
//             <div className="flex justify-between items-center mb-6">
//               <h3 className="text-2xl font-display">Recent Vision Events</h3>
//               <span className="text-[10px] bg-green-600 text-white px-2 py-1 font-bold animate-pulse">LIVE FEED</span>
//             </div>

//             <div className="space-y-4">
//               {[
//                 { time: "10:42 AM", event: "New Item Detected", detail: "Fresh Spinach (Bagged) - Added to Crisper Drawer", color: "text-green-700" },
//                 { time: "09:15 AM", event: "Expiry Alert", detail: "Mushrooms (White Button) have reached 60% freshness decay.", color: "text-red-600" },
//                 { time: "Yesterday", event: "Auto-Restock", detail: "Milk levels low. Added to digital shopping list.", color: "text-blue-700" }
//               ].map((log, i) => (
//                 <div key={i} className="flex items-center gap-4 border-b-2 border-foreground/10 pb-4 last:border-0">
//                   <span className="text-xs font-mono font-bold bg-foreground text-background px-2 py-1">{log.time}</span>
//                   <div>
//                     <p className={`text-sm font-bold ${log.color}`}>{log.event}</p>
//                     <p className="text-sm text-muted-foreground">{log.detail}</p>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* API SIDEBAR - FLAVORDB / RECIPEDB */}
//           <div className="space-y-6">
//             <div className="bg-[#efd6c8] border-[3px] border-foreground p-6 shadow-brutal">
//               <h4 className="font-display text-lg mb-3 flex items-center gap-2">
//                 <UtensilsCrossed size={18}/> RecipeDB Pick
//               </h4>
//               <p className="text-xs mb-4 text-foreground/80">Based on your expiring <strong>Mushrooms</strong>:</p>
//               <div className="bg-white/50 p-3 border-2 border-foreground mb-4">
//                 <p className="text-sm font-bold italic">Creamy Mushroom & Spinach Risotto</p>
//                 <p className="text-[10px] mt-1">Utilizes 4 nearing-expiry items.</p>
//               </div>
//               <button className="w-full bg-foreground text-background py-2 text-xs font-bold hover:bg-foreground/80 transition-colors">
//                 VIEW INSTRUCTIONS
//               </button>
//             </div>

//             <div className="bg-[#d7ddd2] border-[3px] border-foreground p-6 shadow-brutal">
//               <h4 className="font-display text-lg mb-3">FlavorDB Insight</h4>
//               <p className="text-xs leading-relaxed">
//                 Your detected <strong>Spinach</strong> shares high concentration of <strong>Oxalic Acid</strong>. 
//                 Pair with Nutmeg or Garlic to neutralize bitterness.
//               </p>
//             </div>
//           </div>

//         </div>

//         {/* FOOTNOTE */}
//         <div className="mt-12 p-4 border-4 border-[#2f5d4a] bg-paper/50">
//           <p className="text-xs text-gray-400 max-w-3xl italic">
//             Fork_IIIT Privacy Protocol: Camera images are processed locally via CNN embeddings on your Raspberry Pi. 
//             Only metadata (item tags/freshness scores) is synced to the cloud-native backend for API orchestration.
//           </p>
//         </div>

//       </div>
//     </section>
//   );
// };

// export default Dashboard;


// 'use client'

// import { useState, useEffect } from 'react';
// import { Apple, Milk, Clock, AlertCircle, ChefHat, Leaf } from "lucide-react";

// const API_KEY = "sWN2pC3Nt1QA-P8FPF0EwX3CbIdzjUEJJ9AcIOwLZzD5mNfI";
// const API_BASE = '' // Assumed base URL based on site info

// const stats = [
//   {
//     label: "Inventory Items",
//     value: "12",
//     sub: "Detected in fridge",
//     icon: Apple,
//     bg: "bg-[#d7f0e0]", // Soft green for fresh
//   },
//   {
//     label: "Expiring Soon",
//     value: "3",
//     sub: "Within 48 hours",
//     icon: Clock,
//     bg: "bg-[#fff3d6]", // Soft yellow for warning
//   },
//   {
//     label: "Recipes Suggested",
//     value: "5",
//     sub: "Based on inventory",
//     icon: ChefHat,
//     bg: "bg-[#e8f5ff]", // Soft blue for suggestions
//   },
//   {
//     label: "Waste Reduced",
//     value: "15%",
//     sub: "This week",
//     icon: Leaf,
//     bg: "bg-[#f0e0d7]", // Earthy tone for sustainability
//   },
// ];

// const Dashboard = () => {
//   const [recipes, setRecipes] = useState([]);
//   const [inventory, setInventory] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

  
//     useEffect(() => {
//   const fetchData = async () => {
//     try {
//       const res = await fetch("/api/recipes-carbs");
//       if (!res.ok) throw new Error("Failed to fetch recipes");

//       const json = await res.json();

//       // IMPORTANT FIX 👇
//       setRecipes(json.data.slice(0, 6));
//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   fetchData();
// }, []);



//   return (
//     <section className="section-asymmetric  bg-grid2 bg-[#0f0f0f] relative overflow-hidden py-20">
//       <div className="absolute inset-0 bg-grdi2 opacity-20 pointer-events-none" />

//       <div className="container max-w-6xl mx-auto">
//         {/* HEADER */}
//         <div className="mb-12 max-w-xl">
//           <span className="inline-block bg-[#22c55e] text-white px-5 py-2 text-sm font-semibold border-2 border-[#15803d] rounded-full shadow-md">
//             Fork_IIIT Dashboard
//           </span>

//           <h2 className="text-4xl md:text-5xl font-display mt-6 mb-4 text-[#346dbc] leading-tight">
//             Your Smart Fridge Overview
//           </h2>

//           <p className="text-[#4b5563] text-lg leading-relaxed">
//             Monitor inventory, get expiry alerts, and discover flavor-optimized recipes powered by RecipeDB and FlavorDB.
//           </p>
//         </div>

//         {/* STATS GRID */}
//         <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
//           {stats.map((item) => {
//             const Icon = item.icon;
//             return (
//               <div
//                 key={item.label}
//                 className={`${item.bg} border-[3px] border-[#e5e7eb] p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300`}
//               >
//                 <div className="flex gap-4 items-start">
//                   <div className="bg-[#15803d] text-white p-3 rounded-lg">
//                     <Icon size={24} strokeWidth={2} />
//                   </div>

//                   <div>
//                     <p className="text-sm text-[#6b7280] font-medium">
//                       {item.label}
//                     </p>
//                     <h3 className="text-3xl font-display text-[#1f2937]">
//                       {item.value}
//                     </h3>
//                     <p className="text-sm text-[#6b7280]">
//                       {item.sub}
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             );
//           })}
//         </div>

//         {/* INVENTORY LIST */}
//         <div className="brutal-card bg-white/90 p-8 rounded-2xl shadow-xl mb-12">
//           <h3 className="text-2xl font-display mb-6 text-[#1f2937] flex items-center gap-2">
//             <Milk size={24} /> Current Inventory
//           </h3>

//           {loading ? (
//             <p className="text-[#4b5563]">Scanning fridge...</p>
//           ) : error ? (
//             <p className="text-red-500">Error: {error}</p>
//           ) : (
//             <ul className="space-y-4 text-[#4b5563]">
//               {inventory.map((item, idx) => (
//                 <li key={idx} className="flex justify-between items-center border-b pb-3">
//                   <span className="font-medium">{item.name}</span>
//                   <span className="text-sm text-[#6b7280]">{item.quantity} • Expires in {item.expiry}</span>
//                 </li>
//               ))}
//             </ul>
//           )}
//         </div>

//         {/* RECIPE SUGGESTIONS */}
//         <div className="brutal-card bg-white/90 p-8 rounded-2xl shadow-xl">
//           <h3 className="text-2xl font-display mb-6 text-[#1f2937] flex items-center gap-2">
//             <ChefHat size={24} /> Recommended Recipes
//           </h3>

//           {loading ? (
//             <p className="text-[#4b5563]">Fetching from Foodoscope API...</p>
//           ) : error ? (
//             <p className="text-red-500">Error: {error}</p>
//           ) : recipes.length > 0 ? (
//             <div className="grid md:grid-cols-3 gap-6">
//               {recipes.map((recipe, idx) => (
//   <div key={idx} className="border border-[#e5e7eb] p-4 rounded-lg hover:bg-[#f3f4f6] transition-colors">
//     <h4 className="font-semibold mb-1 text-[#1f2937]">
//       {recipe.Recipe_title}
//     </h4>
//     <p className="text-xs text-[#6b7280] mb-1">
//       Calories: {recipe.Calories}
//     </p>
//     <p className="text-xs text-[#6b7280] mb-1">
//       Carbs: {recipe["Carbohydrate, by difference (g)"]} g
//     </p>
//     <p className="text-xs text-[#6b7280]">
//       Total Time: {recipe.total_time} min
//     </p>
//   </div>
// ))}

//             </div>
//           ) : (
//             <p className="text-[#4b5563]">No recipes found. Try adding more items!</p>
//           )}
//         </div>

//         {/* FOOTNOTE */}
//         <p className="mt-10 text-sm text-[#6b7280] max-w-2xl">
//           All data processed on-device for privacy. Integrates with RecipeDB and FlavorDB via Foodoscope API.
//         </p>
//       </div>
//     </section>
//   );
// };

// export default Dashboard;



'use client'

import { useState, useEffect } from 'react';
import { Apple, Milk, Clock, ChefHat, Leaf, Beaker, Search, Github, Twitter, Instagram, ArrowRight } from "lucide-react";
import { motion } from 'framer-motion';

const stats = [
  {
    label: "Inventory Items",
    value: "12",
    sub: "AI Detected",
    icon: Apple,
    bg: "bg-[#cfdedd]", 
  },
  {
    label: "Expiring Soon",
    value: "3",
    sub: "Priority Rescue",
    icon: Clock,
    bg: "bg-[#ead9ad]", 
  },
  {
    label: "Recipe Matches",
    value: "5",
    sub: "From RecipeDB",
    icon: ChefHat,
    bg: "bg-[#efd6c8]", 
  },
  {
    label: "Waste Saved",
    value: "15%",
    sub: "Efficiency",
    icon: Leaf,
    bg: "bg-[#d7ddd2]", 
  },
];

const HeroShowcase = () => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("/api/recipes-carbs");
        if (!res.ok) throw new Error("Failed");
        const json = await res.json();
        setRecipes(json.data.slice(0, 4)); // Showing 4 for a cleaner landing page grid
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="bg-[#0f0f0f]">
      <section className="relative min-h-screen bg-grid2 overflow-hidden py-24 border-b-[4px] border-black">
        {/* DECORATIVE ELEMENTS */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-[#2f5d4a] opacity-20 blur-3xl rounded-full" />
        
        <div className="container max-w-6xl mx-auto px-6 relative z-10">
          
          {/* LANDING PAGE HEADER */}
          <div className="text-center mb-20">
            <motion.span 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-block mb-4 px-6 py-2 text-xs font-black uppercase tracking-widest border-2 border-white bg-black text-[#e8d9b5]"
            >
              The Future of Kitchen Management
            </motion.span>
            <h1 className="text-6xl md:text-8xl font-display leading-[0.9] text-white mb-6 uppercase tracking-tighter">
              Fridge <span className="italic text-[#2f5d4a] block md:inline">Intelligence.</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed font-medium">
              Experience <span className="text-white font-bold underline decoration-[#2f5d4a]">Computational Gastronomy</span>. 
              Our AI analyzes your inventory to bridge the gap between waste and world-class dining.
            </p>
          </div>

          {/* PREVIEW STATS */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {stats.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.1 }}
                  key={item.label}
                  className={`${item.bg} border-[3px] border-black p-6 shadow-[8px_8px_0px_0px_rgba(47,93,74,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all`}
                >
                  <div className="flex flex-col gap-4">
                    <div className="bg-black text-white w-fit p-3 border-2 border-white">
                      <Icon size={24} strokeWidth={2.5} />
                    </div>
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-[0.2em] text-black/50 mb-1">
                        {item.label}
                      </p>
                      <h3 className="text-4xl font-display text-black uppercase leading-none">
                        {item.value}
                      </h3>
                      <p className="text-xs font-bold text-black/70 italic mt-1">
                        {item.sub}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* LIVE SYSTEM PREVIEW */}
          <div className="grid lg:grid-cols-3 gap-10">
            
            {/* INVENTORY PANEL */}
            <div className="lg:col-span-1 border-[3px] border-white bg-white p-8 shadow-[8px_8px_0px_0px_rgba(255,255,255,0.1)]">
              <div className="flex items-center gap-2 mb-8 pb-4 border-b-2 border-black/10">
                <Search size={22} className="text-[#2f5d4a]" />
                <h3 className="text-2xl font-display uppercase tracking-tighter">Vision Stream</h3>
              </div>
              <div className="space-y-5">
                {[
                  { name: "Organic Spinach", status: "89% Fresh", color: "bg-[#cfdedd]" },
                  { name: "Button Mushrooms", status: "Expiring in 2 Days", color: "bg-[#ead9ad]" },
                  { name: "Greek Yogurt", status: "Critical Expiry", color: "bg-[#efd6c8]" },
                ].map((item, idx) => (
                  <div key={idx} className="group cursor-default">
                    <div className="flex items-baseline justify-between">
                      <span className="font-display text-xl uppercase tracking-tighter">{item.name}</span>
                    </div>
                    <div className={`text-[10px] font-black uppercase w-full p-2 mt-2 border-2 border-black ${item.color}`}>
                      Sensor Data: {item.status}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* RECIPE PANEL */}
            {/* <div className="lg:col-span-2">
              <div className="flex items-center justify-between mb-8">
                 <h3 className="text-3xl font-display flex items-center gap-3 text-white uppercase tracking-tighter">
                  <ChefHat size={28} className="text-[#2f5d4a]" /> Rescue Protocols
                </h3>
              </div>

              {loading ? (
                <div className="p-20 border-[3px] border-[#2f5d4a] border-dashed flex justify-center items-center">
                  <span className="text-white font-display animate-pulse uppercase tracking-[0.3em]">Querying Engine...</span>
                </div>
              ) : (
                <div className="grid md:grid-cols-2 gap-6">
                  {recipes.map((recipe, idx) => (
                    <div key={idx} className="bg-[#1a1a1a] border-[3px] border-white/20 p-6 hover:border-[#2f5d4a] transition-all flex flex-col justify-between group">
                      <div>
                        <h4 className="font-display text-2xl leading-[0.9] text-white uppercase mb-4 group-hover:text-[#2f5d4a] transition-colors">
                          {recipe.Recipe_title}
                        </h4>
                        <div className="flex gap-4">
                           <div className="text-[10px] font-bold text-gray-500 uppercase">
                             {recipe.Calories} KCAL
                           </div>
                           <div className="text-[10px] font-bold text-[#2f5d4a] uppercase">
                             {recipe.total_time} MINS
                           </div>
                        </div>
                      </div>
                      <button className="w-fit mt-6 flex items-center gap-2 text-xs font-black text-white uppercase border-b-2 border-[#2f5d4a] pb-1 hover:text-[#2f5d4a] transition-all">
                        Algorithm Details <ArrowRight size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div> */}

       <div className="lg:col-span-2">
  <div className="flex items-center justify-between mb-8">
    <h3 className="text-3xl font-display flex items-center gap-3 text-white uppercase tracking-tighter">
      <ChefHat size={28} className="text-[#2f5d4a]" /> Rescue Protocols
    </h3>
    <div className="text-[10px] font-black border-2 border-white/20 px-3 py-1 text-[#2f5d4a] uppercase bg-black shadow-[4px_4px_0px_0px_rgba(47,93,74,1)]">
      Live Engine
    </div>
  </div>

  {loading ? (
    <div className="p-20 border-[3px] border-[#2f5d4a] border-dashed flex justify-center items-center bg-white/5">
      <span className="text-white font-display animate-pulse uppercase tracking-[0.3em]">Querying Engine...</span>
    </div>
  ) : (
    <div className="grid md:grid-cols-2 gap-6">
      {recipes.map((recipe, idx) => (
        <motion.div 
          key={idx} 
          whileHover={{ y: -5, x: -5 }}
          className="bg-[#1a1a1a] border-[3px] border-white p-6 flex flex-col justify-between group transition-all hover:border-[#2f5d4a] hover:shadow-[8px_8px_0px_0px_rgba(47,93,74,1)]"
        >
          <div>
            <h4 className="font-display text-2xl leading-[1] text-white uppercase mb-6 group-hover:text-[#2f5d4a] transition-colors">
              {recipe.Recipe_title}
            </h4>
            
            <div className="flex gap-3 mb-8">
               <div className="text-[10px] font-black bg-white text-black px-2 py-1 uppercase">
                 {recipe.Calories} KCAL
               </div>
               <div className="text-[10px] font-black border-2 border-[#2f5d4a] text-[#2f5d4a] px-2 py-1 uppercase">
                 {recipe.total_time} MINS
               </div>
            </div>
          </div>

          <button className="w-full py-3 bg-white text-black font-black text-xs uppercase tracking-widest hover:bg-[#2f5d4a] hover:text-white transition-all flex items-center justify-center gap-2 border-2 border-black">
            Algorithm Details <ArrowRight size={14} />
          </button>
        </motion.div>
      ))}
    </div>
  )}
</div>

          </div>

          {/* CTA / MOLECULAR BANNER */}
          <div className="mt-20 border-[4px] border-white bg-[#2f5d4a] p-10 shadow-brutal flex flex-col md:flex-row items-center gap-8">
            <div className="bg-black p-6 border-2 border-white rotate-[-3deg]">
              <Beaker className="text-[#e8d9b5]" size={48} />
            </div>
            <div className="text-center md:text-left">
              <h4 className="text-3xl font-display text-white uppercase leading-none mb-2">Computational Pairing Enabled</h4>
              <p className="text-white/80 max-w-xl font-medium">
                Our FlavorDB integration identifies molecular overlaps to suggest pairings you never thought possible. 
                Don't just cookengineer.
              </p>
            </div>
            <button className="md:ml-auto px-10 py-5 bg-black text-[#e8d9b5] font-display text-xl uppercase tracking-widest border-2 border-white hover:bg-white hover:text-black transition-all shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
              Get Started
            </button>
          </div>
        </div>
      </section>

     
    </div>
  );
};

export default HeroShowcase;