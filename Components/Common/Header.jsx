// import { Link } from "lucide-react";

// const Header = () => {
//   return (
//     <header className="fixed top-0 left-0 right-0 z-50 bg-paper backdrop-blur-sm border-b-2 border-foreground">
//       <div className="container max-w-6xl mx-auto">
//         <div className="flex items-center justify-between h-20 px-6">
//           {/* Logo - Renamed to Fork_IIIT */}
//           <div className="flex items-center gap-3">
//             <div className="w-10 h-10 bg-primary border-2 border-foreground flex items-center justify-center shadow-sm">
//               <span className="text-primary-foreground font-display font-bold text-xl">
//                 F
//               </span>
//             </div>
//             <span className="font-display font-bold text-xl tracking-tight hidden sm:block">
//              Fork_IIIT
//             </span>
//           </div>

//           {/* Nav - Updated with Computational Gastronomy Links */}
//           <nav className="flex items-center gap-6">
//             <a
//               href="#inventory"
//               className="font-body text-sm font-medium text-muted-foreground hover:text-foreground transition-colors hidden lg:block"
//             >
//               Smart Inventory
//             </a>
//             <a
//               href="#recipes"
//               className="font-body text-sm font-medium text-muted-foreground hover:text-foreground transition-colors hidden lg:block"
//             >
//               RecipeDB
//             </a>
//             <a
//               href="#flavor-pairing"
//               className="font-body text-sm font-medium text-muted-foreground hover:text-foreground transition-colors hidden lg:block"
//             >
//               FlavorDB
//             </a>
            
//             <div className="flex items-center gap-3 ml-2">
//               <button className="px-5 py-2 text-sm font-bold border-2 border-black bg-green text-white shadow-brutal hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all">
//                 Features
//               </button>
            
//               <button className="px-5 py-2 text-sm bg-yellow-300 font-bold border-2 border-black text-black shadow-brutal hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all">
//                 Scan Fridge
//               </button>

//               <button className="px-5 py-2 text-sm font-bold border-2 border-black bg-green text-white shadow-brutal hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all">
//                 Login
//               </button>
//             </div>
//           </nav>
//         </div>
//       </div>
//     </header>
//   );
// };

// export default Header;


// import { Link } from "lucide-react";
// const Header = () => {
//   return (
//     <header className="fixed top-0 left-0 right-0 z-50 bg-paper backdrop-blur-sm border-b-2 border-foreground">
//       <div className="container max-w-5xl">
//         <div className="flex items-center justify-between h-16 px-4 ml-16">
//           {/* Logo */}
//           <div className="flex items-center gap-2">
//             <div className="w-8 h-8 bg-primary border-2 border-foreground flex items-center justify-center">
//               <span className="text-primary-foreground font-display font-bold text-sm">
//                 F
//               </span>
//             </div>
//             <span className="font-display font-semibold text-lg hidden sm:block">
//               Fork_IIIT
//             </span>
//           </div>
//           {/* Nav */}
//           <nav className="flex items-center gap-4">
//             <a
//               href="#about-us"
//               className="font-body text-xl text-bold text-black hover:text-foreground transition-colors hidden md:block"
//             >
//               About Us
//             </a>
//             <a
//               href="#features"
//               className="font-body text-xl text-bold text-black hover:text-foreground transition-colors hidden md:block"
//             >
//               Features
//             </a>
//             <a
//               href="#how-it-works"
//               className="font-body text-xl text-bold text-black hover:text-foreground transition-colors hidden md:block"
//             >
//               How It Works
//             </a>
//             <a
//               href="#recipes"
//               className="font-body text-xl text-bold text-black hover:text-foreground transition-colors hidden md:block"
//             >
//               Recipes
//             </a>
//             <button className="px-4 py-2 text-lg font-semibold border-2 border-black bg-green text-white shadow-brutal">
//               Try Demo
//             </button>
//             <button className="px-4 py-2 text-lg bg-yellow-300 font-semibold border-2 border-black bg-green text-black shadow-brutal">
//               Sign Up
//             </button>
//             <button className="px-4 py-2 text-lg font-semibold border-2 border-black bg-green text-white shadow-brutal">
//               Login
//             </button>
//           </nav>
//         </div>
//       </div>
//     </header>
//   );
// };
// export default Header;


// 'use client'

// import { useState } from 'react';
// import AuthModal from '@/Components/AuthModal'
// import Link from 'next/link'

// const Header = () => {
//   const [isModalOpen, setIsModalOpen] = useState(false);

//   return (
//     <>
//       <header className="fixed top-0 left-0 right-0 z-50 bg-paper backdrop-blur-sm border-b-2 border-foreground">
//         <div className="container max-w-5xl">
//           <div className="flex items-center justify-between h-16 px-4 ml-16">
//             {/* Logo */}
//               <Link href={'/'}>
//             <div className="flex items-center gap-2">
//               <div className="w-8 h-8 bg-primary border-2 border-foreground flex items-center justify-center">
//                 <span className="text-primary-foreground font-display font-bold text-sm">F</span>
//               </div>
//               <span className="font-display font-semibold text-lg hidden sm:block">Fork_IIIT</span>
//             </div>
//               </Link>

//             {/* Nav */}
//             <nav className="flex items-center gap-4">
//                 <Link
//                   href="/dashboard"
//                   className="font-body text-xl font-bold text-black hover:text-foreground transition-colors hidden md:block"
//                 >
//                   Dashboard 
//                 </Link>

//                 <Link
//                   href="#features"
//                   className="font-body text-xl font-bold text-black hover:text-foreground transition-colors hidden md:block"
//                 >
//                   Features
//                 </Link>
//                 <Link
//                   href="/inventory-tracking"
//                   className="font-body text-xl font-bold text-black hover:text-foreground transition-colors hidden md:block"
//                 >
//                   Inventory Tracking
//                 </Link>
//               {/* Buttons trigger modal */}
//               <button 
//                 onClick={() => setIsModalOpen(true)}
//                 className="px-4 py-2 text-lg bg-yellow-300 font-semibold border-2 border-black shadow-brutal hover:translate-x-1 transition-all"
//               >
//                 Sign Up
//               </button>
//               <button 
//                 onClick={() => setIsModalOpen(true)}
//                 className="px-4 py-2 text-lg font-semibold border-2 border-black bg-green text-white shadow-brutal hover:translate-x-1 transition-all"
//               >
//                 Login
//               </button>
//             </nav>
//           </div>
//         </div>
//       </header>

//       {/* The Modal Component */}
//       <AuthModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
//     </>
//   );
// };

// export default Header;


'use client'

import { useState } from 'react';
import AuthModal from '@/Components/AuthModal'
import Link from 'next/link'

const Header = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 border-b-4 border-black bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo Section */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="flex items-center justify-center w-10 h-10 border-2 border-black bg-yellow-300 font-bold text-lg hover:scale-110 transition-transform duration-200">
                F
              </div>
              <span className="text-xl font-bold text-black tracking-tight group-hover:translate-x-1 transition-transform">
                Fork_IIIT
              </span>
            </Link>

            {/* Navigation Links */}
            <nav className="hidden md:flex items-center gap-8">
              <Link href="/dashboard" className="text-xl font-medium text-black hover:text-green-700 transition-colors">
                Dashboard
              </Link>
              <Link href="/features" className="text-xl font-medium text-black hover:text-green-700 transition-colors">
                Features
              </Link>
              <Link href="/inventory-tracking" className="text-xl font-medium text-black hover:text-green-700 transition-colors">
                Inventory Tracking
              </Link>
              <Link href="/aiChat" className="text-xl font-medium text-black hover:text-green-700 transition-colors">
                Ai-Chat
              </Link>
            </nav>

            {/* Action Buttons */}
            <div className="flex items-center gap-3">
              <button 
                onClick={() => setIsModalOpen(true)}
                className="px-4 py-2 text-lg bg-yellow-300 font-semibold border-2 border-black shadow-brutal hover:translate-x-1 transition-all"
              >
                Sign Up
              </button>
              <button 
                onClick={() => setIsModalOpen(true)}
                className="px-4 py-2 text-lg font-semibold border-2 border-black bg-green-600 text-white shadow-brutal hover:translate-x-1 transition-all"
              >
                Login
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* FIXED MODAL CALL */}
      <AuthModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </>
  );
};

export default Header;


// 'use client'

// import { useState } from 'react';
// import AuthModal from '@/Components/AuthModal'
// import Link from 'next/link'

// const Header = () => {
//   const [isModalOpen, setIsModalOpen] = useState(false);

//   return (
//     <>
//       <header className="fixed top-0 left-0 right-0 z-50 bg-paper backdrop-blur-sm border-b-2 border-foreground">
//         {/* Changed to w-full and added px-12 for consistent side spacing */}
//         <div className="w-full h-16 flex items-center justify-between px-12 relative">
          
//           {/* LEFT: LOGO */}
//           <Link href={'/'} className="flex-shrink-0">
//             <div className="flex items-center gap-2">
//               <div className="w-8 h-8 bg-primary border-2 border-foreground flex items-center justify-center">
//                 <span className="text-primary-foreground font-display font-bold text-sm">F</span>
//               </div>
//               <span className="font-display font-semibold text-lg hidden sm:block">Fork_IIIT</span>
//             </div>
//           </Link>

//           {/* MIDDLE: NAV LINKS (Centered) */}
//           <nav className="hidden md:flex items-center gap-8 absolute left-1/2 transform -translate-x-1/2">
//             <Link
//               href="/dashboard"
//               className="font-body text-xl font-bold text-black hover:text-foreground transition-colors"
//             >
//               Dashboard 
//             </Link>

//             <Link
//               href="#features"
//               className="font-body text-xl font-bold text-black hover:text-foreground transition-colors"
//             >
//               Features
//             </Link>
            
//             <Link
//               href="/inventory-tracking"
//               className="font-body text-xl font-bold text-black hover:text-foreground transition-colors"
//             >
//               Inventory Tracking
//             </Link>
//           </nav>

//           {/* RIGHT: AUTH BUTTONS */}
//           <div className="flex items-center gap-4 flex-shrink-0">
//             <button 
//               onClick={() => setIsModalOpen(true)}
//               className="px-4 py-2 text-lg bg-yellow-300 font-semibold border-2 border-black shadow-brutal hover:translate-x-1 transition-all"
//             >
//               Sign Up
//             </button>
//             <button 
//               onClick={() => setIsModalOpen(true)}
//               className="px-4 py-2 text-lg font-semibold border-2 border-black bg-green text-white shadow-brutal hover:translate-x-1 transition-all"
//             >
//               Login
//             </button>
//           </div>
//         </div>
//       </header>

//       {/* The Modal Component */}
//       <AuthModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
//     </>
//   );
// };

// export default Header;