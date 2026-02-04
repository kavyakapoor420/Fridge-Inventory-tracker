'use client'

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Apple, 
  Milk, 
  Package, 
  Container, 
  Search, 
  RefreshCw, 
  AlertCircle, 
  ChevronRight,
  Filter
} from 'lucide-react';

// --- DUMMY DATA ---
const INITIAL_INVENTORY = [
  { id: 1, name: 'Spinach', category: 'Produce', quantity: '200g', freshness: 85, icon: Apple },
  { id: 2, name: 'Whole Milk', category: 'Dairy', quantity: '1L', freshness: 95, icon: Milk },
  { id: 3, name: 'Pasta Sauce', category: 'Packaged', quantity: '1 jar', freshness: 40, icon: Package },
  { id: 4, name: 'Beef Stew', category: 'Leftovers', quantity: '1 bowl', freshness: 70, icon: Container },
  { id: 5, name: 'Blueberries', category: 'Produce', quantity: '125g', freshness: 20, icon: Apple },
  { id: 6, name: 'Greek Yogurt', category: 'Dairy', quantity: '500g', freshness: 100, icon: Milk },
];

const categories = ['All', 'Produce', 'Dairy', 'Packaged', 'Leftovers'];

const InventoryTracker = () => {
  const [items, setItems] = useState(INITIAL_INVENTORY);
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [isScanning, setIsScanning] = useState(false);

  // --- SIMULATED SCAN LOGIC ---
  const handleScan = () => {
    setIsScanning(true);
    // Simulate vision processing delay
    setTimeout(() => {
      setIsScanning(false);
      // Logic could "randomize" freshness slightly to show it's "live"
    }, 1500);
  };

  const filteredItems = useMemo(() => {
    return items.filter(item => {
      const matchesFilter = filter === 'All' || item.category === filter;
      const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase());
      return matchesFilter && matchesSearch;
    });
  }, [filter, search, items]);

  return (
    <section className="relative min-h-screen bg-paper overflow-hidden py-24">
      {/* BACKGROUND GRID (Matches Hero) */}
      <div className="absolute inset-0 bg-square-grid opacity-40 pointer-events-none" />

      <div className="container max-w-6xl mx-auto px-6 relative z-10">
        
        {/* HEADER SECTION */}
        <div className="mb-12">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block mb-4 px-4 py-2 text-sm font-semibold border-2 border-black bg-tag rotate-[-1deg]"
          >
            Vision Module: Active
          </motion.span>
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <h1 className="text-4xl md:text-6xl font-display leading-tight text-black mb-4">
                Automatic <span className="highlight-marker">Inventory</span> Tracking
              </h1>
              <p className="text-lg text-gray-700 leading-relaxed">
                The Fork_IIIT vision system automatically detects fruits, vegetables, dairy, 
                and leftovers. <span className="font-bold underline">No manual logging required.</span>
              </p>
            </div>
            
            <button 
              onClick={handleScan}
              disabled={isScanning}
              className="flex items-center gap-3 px-8 py-4 text-lg font-semibold border-2 border-black bg-green text-white shadow-brutal hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all disabled:opacity-50"
            >
              <RefreshCw className={`w-6 h-6 ${isScanning ? 'animate-spin' : ''}`} />
              {isScanning ? 'Processing Feed...' : 'Scan Refrigerator'}
            </button>
          </div>
        </div>

        {/* SEARCH & FILTERS */}
        <div className="flex flex-col lg:flex-row gap-4 mb-10 items-center">
          <div className="relative w-full lg:max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
            <input 
              type="text"
              placeholder="Search detected items..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border-2 border-black bg-white focus:bg-yellow-50 outline-none font-semibold transition-colors shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 w-full lg:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 text-sm font-bold border-2 border-black whitespace-nowrap transition-all ${
                  filter === cat ? 'bg-black text-white' : 'bg-white text-black hover:bg-tag'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* INVENTORY GRID */}
        <AnimatePresence mode="popLayout">
          {filteredItems.length > 0 ? (
            <motion.div 
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredItems.map((item) => (
                <InventoryCard key={item.id} item={item} />
              ))}
            </motion.div>
          ) : (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center py-20 border-4 border-dashed border-black/20 bg-f7f3eb rounded-xl"
            >
              <AlertCircle size={64} className="text-gray-400 mb-4" />
              <p className="text-2xl font-display text-gray-500">No items detected</p>
              <p className="text-gray-400">Open the fridge door to trigger a vision scan.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

// --- SUB-COMPONENT: INVENTORY CARD ---
const InventoryCard = ({ item }) => {
  const Icon = item.icon;
  
  // Dynamic color for freshness
  const getFreshnessColor = (score) => {
    if (score > 80) return 'text-green-600';
    if (score > 50) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getFreshnessBg = (score) => {
    if (score > 80) return 'bg-green-100';
    if (score > 50) return 'bg-yellow-100';
    return 'bg-red-100';
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ y: -5 }}
      className="group relative bg-[#f7f3eb] border-2 border-[#2a2a2a] overflow-hidden shadow-brutal hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all"
    >
      {/* CARD HEADER */}
      <div className="bg-[#2f5d4a] px-4 py-2 border-b-2 border-black flex justify-between items-center">
        <span className="text-[#f4f1ea] text-xs font-bold uppercase tracking-widest">
          {item.category}
        </span>
        <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
      </div>

      <div className="p-6">
        <div className="flex items-start justify-between mb-6">
          <div className="flex gap-4 items-center">
            <div className="p-3 bg-white border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
              <Icon size={28} className="text-black" />
            </div>
            <div>
              <h3 className="text-2xl font-display text-black">{item.name}</h3>
              <p className="text-sm font-bold text-gray-500">{item.quantity}</p>
            </div>
          </div>
        </div>

        {/* FRESHNESS INDICATOR */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs font-bold uppercase">
            <span>Freshness Score</span>
            <span className={getFreshnessColor(item.freshness)}>{item.freshness}%</span>
          </div>
          <div className="w-full h-4 bg-white border-2 border-black overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${item.freshness}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
              className={`h-full ${getFreshnessColor(item.freshness).replace('text', 'bg')}`}
            />
          </div>
          <p className="text-[10px] text-gray-400 italic">
            Visual indicators suggest {item.freshness > 50 ? 'safe consumption' : 'immediate use required'}.
          </p>
        </div>

        <button className="w-full mt-6 py-2 flex items-center justify-center gap-2 border-2 border-black font-bold text-sm bg-white hover:bg-tag transition-colors">
          Correction Loop <ChevronRight size={16} />
        </button>
      </div>
    </motion.div>
  );
};

export default InventoryTracker;