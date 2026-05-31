/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, MessageSquare, TrendingUp, X, CheckSquare } from 'lucide-react';

/* Sub-components */
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MarqueeTicker from './components/MarqueeTicker';
import BentoFeatures from './components/BentoFeatures';
import EnterpriseModules from './components/EnterpriseModules';
import InteractiveTour from './components/InteractiveTour';
import RoiCalculator from './components/RoiCalculator';
import Testimonials from './components/Testimonials';
import Faq from './components/Faq';
import Footer from './components/Footer';

/* Combined Visual Overlays */
import ParticleBackground from './components/ParticleBackground';
import CustomCursor from './components/CustomCursor';

export default function App() {
  const [showToaster, setShowToaster] = useState(false);
  const [toasterStep, setToasterStep] = useState(0);

  // Simulated active user notifications inside Mumbai, Delhi, Kolkata, Bangalore
  const toasterAlerts = [
    { city: 'Mumbai', text: 'estimated an extra ₹4.2 Lakhs/year using our ROI Tool.', icon: TrendingUp },
    { city: 'Kolkata', text: 'synced 4,300 old VIP records using CSV Import.', icon: CheckSquare },
    { city: 'Delhi', text: 'completed a 15-minute Private Tour of BeautyGlam.', icon: MessageSquare },
  ];

  useEffect(() => {
    // Show first pop up after 5.5 seconds
    const timer1 = setTimeout(() => {
      setShowToaster(true);
    }, 5500);

    // Rotate active alerts periodically
    const interval = setInterval(() => {
      setShowToaster(false);
      setTimeout(() => {
        setToasterStep((prev) => (prev + 1) % toasterAlerts.length);
        setShowToaster(true);
      }, 1000);
    }, 15000);

    return () => {
      clearTimeout(timer1);
      clearInterval(interval);
    };
  }, []);

  const CurrentIcon = toasterAlerts[toasterStep].icon;

  return (
    <div id="beautyglam-landing-root" className="min-h-screen bg-dark-900 overflow-x-hidden antialiased text-dark-50 relative">
      
      {/* 1. HTML5 Canvas ambient background particles */}
      <ParticleBackground />

      {/* 2. Kinetic custom cursor overlay */}
      <CustomCursor />

      {/* 3. Navigation Header bar */}
      <Navbar />

      <main className="relative z-10">
        
        {/* Editorial layout B2B Hero */}
        <Hero />

        {/* Apple-style infinite branding marquee */}
        <MarqueeTicker />

        {/* Feature Grid Bento Utilities */}
        <BentoFeatures />

        {/* 3D Isometric Core Enterprise Modules with Super Admin block */}
        <EnterpriseModules />

        {/* Dynamic CRM Simulator Dashboard HUD */}
        <InteractiveTour />

        {/* Dynamic ROI Sliders Valuation tool */}
        <RoiCalculator />

        {/* Guest Endorsement Client Stories */}
        <Testimonials />

        {/* Editorial FAQs disclosures */}
        <Faq />

      </main>

      {/* Elite brand Footer layout */}
      <Footer />

      {/* Dynamic Animated Conversion Assist Toaster (Bottom Right Corner) */}
      <AnimatePresence>
        {showToaster && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="fixed bottom-6 right-6 z-50 max-w-[320px] bg-dark-950 border border-gold-300/20 p-4 rounded-xl shadow-2xl shadow-gold-500/5 select-none"
          >
            <div className="flex gap-3 relative items-start">
              <button 
                onClick={() => setShowToaster(false)}
                className="absolute top-0 right-0 p-0.5 hover:bg-dark-800 text-dark-400 hover:text-white rounded"
                aria-label="Dismiss Alert"
              >
                <X className="w-3.5 h-3.5" />
              </button>

              <div className="w-8 h-8 rounded-lg bg-gold-400/15 flex items-center justify-center text-gold-300 border border-gold-300/10 shrink-0">
                <CurrentIcon className="w-4 h-4" />
              </div>

              <div className="text-left font-mono pr-4">
                <span className="text-[10px] text-gold-300 font-bold uppercase tracking-wider block">
                  ● Salon in {toasterAlerts[toasterStep].city}
                </span>
                <p className="text-[11px] text-dark-200 mt-1 leading-normal font-light">
                  {toasterAlerts[toasterStep].text}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
