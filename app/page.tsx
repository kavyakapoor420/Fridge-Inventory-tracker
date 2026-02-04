import HeroSection from '@/Components/HeroSection'
import PrototypeMockupSection from '@/Components/PrototypeMockupSection'
import HowItWorksSection from '@/Components/HowItWorksSections'
import InventoryTracker from '@/app/inventory-tracking/page'
import HeroShowcase from '@/Components/HeroShowcase'
import ScrollingTicker from '@/Components/Common/ScrollingTicker'
import Dashboard223 from '@/Components/Dashboard22/Dashboard223'

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      
      
      <HeroSection/>
      <ScrollingTicker/>
      <PrototypeMockupSection/>
      <HowItWorksSection/>
       <HeroShowcase/>
      {/*
      <InventoryTracker/> */}
     {/* <Dashboard223/> */}

      
      
      
    </div>
  );
}
