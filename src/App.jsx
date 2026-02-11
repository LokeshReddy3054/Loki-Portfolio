import React from 'react';
import StatementHero from './components/sections/StatementHero';
import LiveTrackingPro from './components/sections/LiveTrackingPro';
import AppShowcase from './components/sections/AppShowcase'; // To be implemented
import TechWall from './components/sections/TechWall'; // To be implemented
import DynamicDock from './components/layout/DynamicDock'; // To be implemented

function App() {
  return (
    <div className="bg-black min-h-screen text-white selection:bg-[#ff4d00] selection:text-white">
      <main>
        <StatementHero />
        <LiveTrackingPro />
        <AppShowcase />
        <TechWall />
      </main>

      <DynamicDock />
    </div>
  );
}

export default App;
