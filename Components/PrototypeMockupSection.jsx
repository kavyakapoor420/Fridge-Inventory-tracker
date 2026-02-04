


// 'use client'

// import Image from 'next/image'
// import HeroImage from '@/public/hero.png'
// import PrototypeImage from '@/public/Image.png'
// import PrototypeImage2 from '@/public/Image2.png'

// const PrototypeMockupSection = () => {
//   return (
//     <section className="relative min-h-screen bg-[#0f0f0f] flex items-center overflow-hidden bg-grid2">

//       <div className="container max-w-6xl mx-auto px-6 relative z-10">
//         <div className="grid md:grid-cols-2 gap-16 items-center">

//           {/* ================= LEFT TEXT ================= */}
//           <div>
//             <span className="inline-block mb-6 bg-[#e8d9b5] text-[#1a1a1a] px-4 py-1 text-sm font-medium">
//               Early system prototype
//             </span>

//             <h2 className="text-4xl md:text-5xl font-display text-[#f5f5f5] mb-6 leading-tight">
//               Built to intervene, not to distract you further
//             </h2>

//             <p className="text-[#bfbfbf] text-lg max-w-md mb-6 leading-relaxed">
//               NeuroDruoid does not give you dashboards or scores.
//               It runs quietly in the background, detects intent collapse,
//               and steps in only when focus is genuinely breaking.
//             </p>

//             <p className="text-[#8a8a8a] text-sm">
//               Runs locally. No accounts. No cloud dependency.
//             </p>
//           </div>

//           {/* ================= RIGHT IMAGE LAYOUT ================= */}
//           <div className="flex justify-center">
//             <div className="grid grid-cols-2 gap-4 w-full max-w-lg">

//               {/* LEFT STACK (50% + 50%) */}
//               <div className="flex flex-col gap-4">

//                 <div className="border border-[#2a2a2a] bg-[#121212] p-2 flex-1">
//                   <Image
//                     src={HeroImage}
//                     alt="NeuroDruoid system overview"
//                     className="rounded-md"
//                   />
//                 </div>

//                 <div className="border border-[#2a2a2a] bg-[#121212] p-2 flex-1">
//                   <Image
//                     src={PrototypeImage2}
//                     alt="NeuroDruoid focus enforcement"
//                     className="rounded-md"
//                   />
//                 </div>

//               </div>

//               {/* RIGHT TALL IMAGE */}
//               <div className="border border-[#2a2a2a] bg-[#121212] p-2">
//                 <Image
//                   src={PrototypeImage}
//                   alt="NeuroDroid intervention state"
//                   className="rounded-md h-full object-cover"
//                 />
//               </div>

//             </div>
//           </div>

//         </div>
//       </div>
//     </section>
//   )
// }

// export default PrototypeMockupSection


'use client'

import Image from 'next/image'
import Image1 from '@/public/Image1.png'
import Image3 from '@/public/Image3.png'

const PrototypeMockupSection = () => {
  return (
    <section className="relative min-h-screen bg-[#0f0f0f] flex items-center overflow-hidden bg-grid2">
      <div className="container max-w-6xl mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-center">

          {/* ================= LEFT TEXT ================= */}
          <div>
            <span className="inline-block mb-6 bg-[#e8d9b5] text-[#1a1a1a] px-4 py-1 text-sm font-medium">
              Early system prototype
            </span>

            <h2 className="text-4xl md:text-5xl font-display text-[#f5f5f5] mb-6 leading-tight">
              Built for seamless integration, not complexity
            </h2>

            <p className="text-[#bfbfbf] text-lg max-w-md mb-6 leading-relaxed">
              Fork_IIIT uses Raspberry Pi for vision-based tracking, 
              integrates RecipeDB and FlavorDB for smart suggestions, 
              and keeps everything simple with no manual hassle.
            </p>

            <p className="text-[#8a8a8a] text-sm">
              Low-cost hardware • Cloud-optional • Privacy first
            </p>
          </div>

          {/* ================= RIGHT IMAGE LAYOUT ================= */}
          <div className="flex justify-center">
            <div className="grid grid-cols-2 gap-4 w-full max-w-lg">

              {/* LEFT STACK (50% + 50%) */}
              <div className="flex flex-col gap-4">

                <div className="border border-[#2a2a2a] bg-[#121212] p-2 flex-1">
                  <Image
                    src={Image1}
                    alt="Fork_IIIT system architecture diagram"
                    width={400}
                    height={300}
                    className="rounded-md object-cover w-full h-full"
                  />
                </div>

                <div className="border border-[#2a2a2a] bg-[#121212] p-2 flex-1">
                  <Image
                    src="https://hackster.imgix.net/uploads/attachments/1619706/_2023-08-11__1_36_24_DDOwGxOYRi.png?auto=compress%2Cformat&w=1280&h=960&fit=max"
                    alt="Fork_IIIT Raspberry Pi camera prototype setup"
                    width={400}
                    height={300}
                    className="rounded-md object-cover w-full h-full"
                  />
                </div>

              </div>

              {/* RIGHT TALL IMAGE */}
              <div className="border border-[#2a2a2a] bg-[#121212] p-2">
                <Image
                  src={Image3}
                  alt="Fork_IIIT mobile app inventory and recipe mockup"
                  width={400}
                  height={600}
                  className="rounded-md h-full object-cover"
                />
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default PrototypeMockupSection