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
    <div className="min-h-screen relative" style={{ backgroundColor: '#f9f7f3' }}>
      {/* Grid overlay background */}
      <div className="fixed inset-0 bg-square-grid opacity-40 pointer-events-none" />
      
      {/* Content */}
      <div className="relative z-10">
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
