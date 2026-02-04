


'use client'


const HeroSection = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center bg-paper overflow-hidden">

      {/* BACKGROUND GRID */}
      <div className="absolute inset-0 bg-square-grid opacity-40 pointer-events-none" />

      <div className="container max-w-6xl mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-center">

          {/* ================= LEFT ================= */}
          <div>
            {/* Tag - Reference: Computational Gastronomy & Vision Module [cite: 5, 7] */}
            <span className="inline-block mt-20 mb-3 px-4 py-2 text-sm font-semibold border-2 border-black bg-tag rotate-[-1deg]">
             RecipeDB × FlavorDB Powered
            </span>
             \

            {/* Heading - Reference: Food Wastage Problem [cite: 3, 4] */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display leading-tight text-black mb-6">
              Stop<span className="text-red-600 ml-2">wasting</span> food.{" "}
              <span className="highlight-marker">
                Start <span className="text-green-600">Innovating</span> with data.
              </span>
            </h1>

            {/* Description - Reference: RecipeDB, FlavorDB, & Inventory Tracking [cite: 6, 8, 16] */}
            <p className="text-lg text-gray-700 max-w-xl mb-10 leading-relaxed">
              Fork_IIIT transforms your refrigerator into a smart culinary assistant. 
              Using computer vision and CoSy Lab's <strong>RecipeDB</strong> and <strong>FlavorDB</strong>, 
               we detect expiring items and suggest the perfect flavor-optimized meal. 
              {/* [ Fork_IIIT uses in-fridge computer vision to track inventory, predict expiry, 
              and delivers hyper-personalized recipe recommendations powered by <strong>RecipeDB</strong> and <strong>FlavorDB</strong>.] */}
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="px-6 py-3 text-lg font-semibold border-2 border-black bg-green text-white shadow-brutal hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all">
                 Scan My Fridge
              </button>

              <button className="px-6 py-3 text-lg font-semibold border-2 border-black bg-tag shadow-brutal hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all">
               See How It Works
              </button>
            </div>

            {/* Trust text - Reference: Privacy  */}
            <p className="mt-8 text-sm text-gray-600">
              Encrypted cloud storage. On-device processing. No data resale. 
            </p>
          </div>

          {/* ================= RIGHT MOCKUP ================= */}
          <div className="flex justify-center md:justify-end">
            <div className="w-[320px] rounded-xl overflow-hidden border border-[#2a2a2a] bg-[#f7f3eb] shadow-xl">

              {/* Header */}
              <div className="bg-[#2f5d4a] px-4 py-3 flex justify-between items-center">
                <span className="text-[#f4f1ea] text-sm font-semibold">
                  Fork_IIIT Vision Module
                </span>
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              </div>

              {/* Chat / System Log - Reference: Expiry Alerts & Recipe Recommendations [cite: 52, 55] */}
              <div className="p-4 space-y-4 min-h-[360px]">
                <div className="bg-[#2f5d4a] text-[#f4f1ea] p-4 border border-[#1f3d31]">
                  <p className="text-sm font-bold mb-1">Inventory Scan Complete:</p>
                  <p className="text-xs">
                    Detected: Spinach (85% fresh), Mushrooms (Expiring in 2 days).
                  </p>
                </div>

                <div className="bg-[#e8d9b5] text-[#1a1a1a] p-4 border border-[#cdbf9a]">
                  <p className="text-sm font-semibold mb-2">
                    RecipeDB Recommendation:
                  </p>
                  <p className="text-sm italic">
                  Spinach & Mushroom Stir-fry
                  </p>
                  <p className="text-xs mt-2 text-[#5f5a4d]">
                    <strong>FlavorDB Insight:</strong> Pairing with garlic and soy sauce maximizes umami compounds. 
                  </p>
                  <p className="text-xs mt-3 text-blue-700 font-bold">
                    View full recipe -&gt;
                  </p>
                </div>
              </div>

              {/* Input - User correction loop [cite: 68] */}
              <div className="border-t border-[#d8d2c4] p-3 flex gap-2">
                <div className="flex-1 border border-[#cfc8b8] px-3 py-2 text-xs text-[#777]">
                  Wrong item detected? Correct here... 
                </div>
                <button className="bg-[#2f5d4a] text-white px-3 border border-[#2f5d4a]">
                  ✓
                </button>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default HeroSection




// 'use client'
// const HeroSection = () => {
//   return (
//     <section className="relative min-h-[90vh] flex items-center bg-paper overflow-hidden">
//       {/* BACKGROUND GRID */}
//       <div className="absolute inset-0 bg-square-grid opacity-40 pointer-events-none" />
      
//       <div className="container max-w-6xl mx-auto px-6 relative z-10">
//         <div className="grid md:grid-cols-2 gap-16 items-center">
          
//           {/* ================= LEFT ================= */}
//           <div>
//             {/* Tag */}
//             <span className="inline-block mt-6 mb-3 px-4 py-2 text-sm font-semibold border-2 border-black bg-tag rotate-[-1deg]">
//               RecipeDB × FlavorDB Powered
//             </span>

//             {/* Heading */}
//             <h1 className="text-4xl md:text-5xl lg:text-6xl font-display leading-tight text-black mb-6">
//               Your fridge just got{" "}
//               <span className="highlight-marker">
//                 gastronomically intelligent.
//               </span>
//             </h1>

//             {/* Description */}
//             <p className="text-lg text-gray-700 max-w-xl mb-10 leading-relaxed">
//               Fork_IIIT uses in-fridge computer vision to track inventory, predict expiry, 
//               and delivers hyper-personalized recipe recommendations powered by <strong>RecipeDB</strong> and <strong>FlavorDB</strong>.
//             </p>

//             {/* Buttons */}
//             <div className="flex flex-col sm:flex-row gap-4">
//               <button className="px-7 py-3 text-lg font-semibold border-2 border-black bg-green text-white shadow-brutal">
//                 Open My Fridge
//               </button>
//               <button className="px-6 py-3 text-lg font-semibold border-2 border-black bg-tag shadow-brutal">
//                 See How It Works
//               </button>
//             </div>

//             {/* Trust text */}
//             <p className="mt-8 text-sm text-gray-600">
//               No manual entry • Runs on Raspberry Pi • 100% private
//             </p>
//           </div>

//           {/* ================= RIGHT MOCKUP ================= */}
//           <div className="flex justify-center md:justify-end">
//             <div className="w-[320px] rounded-xl overflow-hidden border border-[#2a2a2a] bg-[#f7f3eb] shadow-xl">
              
//               {/* Header */}
//               <div className="bg-[#2f5d4a] px-4 py-3 flex justify-between items-center">
//                 <span className="text-[#f4f1ea] text-sm font-semibold">
//                   Fork_IIIT • Fridge Active
//                 </span>
//                 <span className="w-2 h-2 rounded-full bg-[#e8d9b5]" />
//               </div>

//               {/* Chat / System Messages */}
//               <div className="p-4 space-y-4 min-h-[360px]">
                
//                 {/* System Alert */}
//                 <div className="bg-[#2f5d4a] text-[#f4f1ea] p-4 border border-[#1f3d31] rounded-lg">
//                   <p className="text-sm font-medium">
//                     3 items nearing expiry
//                   </p>
//                   <p className="text-xs mt-1 opacity-90">
//                     Spinach • Mushrooms • Milk
//                   </p>
//                 </div>

//                 {/* AI Recommendation */}
//                 <div className="bg-[#e8d9b5] text-[#1a1a1a] p-4 border border-[#cdbf9a] rounded-lg">
//                   <p className="text-sm font-semibold mb-2">
//                     Best Match Found:
//                   </p>
//                   <p className="text-sm font-medium mb-1">
//                     Palak Mushroom Stir Fry
//                   </p>
//                   <p className="text-xs text-[#5f5a4d]">
//                     Uses 92% of expiring items • Ready in 14 mins • FlavorDB optimized
//                   </p>
//                   <p className="text-xs mt-3 font-semibold text-[#2f5d4a]">
//                     Tap to view full recipe →
//                   </p>
//                 </div>
//               </div>

//               {/* Footer Input Area */}
//               <div className="border-t border-[#d8d2c4] p-3">
//                 <div className="bg-[#e8e2d4] px-4 py-2.5 rounded-lg text-sm text-[#666] text-center">
//                   Auto-scanning every 30 mins
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   )
// }
// export default HeroSection