/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Showcase from './components/Showcase';
import About from './components/About';
import CTA from './components/CTA';
import CustomCursor from './components/CustomCursor';
import LoadingScreen from './components/LoadingScreen';
import Modal from './components/Modal';
import Playground from './components/Playground';
import { useState, useEffect } from 'react';

export default function App() {
  const [showPlayground, setShowPlayground] = useState(false);

  useEffect(() => {
    const handleOpen = () => setShowPlayground(true);
    window.addEventListener('open-playground', handleOpen);
    return () => window.removeEventListener('open-playground', handleOpen);
  }, []);

  if (showPlayground) {
    return (
      <div className="bg-[#050508] text-white min-h-screen selection:bg-neon-cyan/30 selection:text-white">
        <LoadingScreen />
        <div className="hidden md:block">
          <CustomCursor />
        </div>
        <Playground onBack={() => setShowPlayground(false)} />
      </div>
    );
  }

  return (
    <div className="bg-[#050508] text-white min-h-screen selection:bg-neon-cyan/30 selection:text-white">
      <LoadingScreen />
      <Modal />
      
      {/* Hide cursor on desktop to use custom one */}
      <div className="hidden md:block">
        <CustomCursor />
      </div>

      <Navbar />
      
      <main>
        <Hero />
        <Features />
        <Showcase />
        <About />
        <CTA />
      </main>
    </div>
  );
}
