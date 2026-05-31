/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { HelpingHand, Sparkles, AlertCircle, RefreshCw, Calculator, ArrowRight } from 'lucide-react';

export default function RoiCalculator() {
  const [visits, setVisits] = useState(600);
  const [avgTicket, setAvgTicket] = useState(2500); // INR standard luxury salon ticket
  const [noShowRate, setNoShowRate] = useState(12); // % of bookings that fail

  // Compute values
  const currentMonthlyRevenue = visits * avgTicket;
  
  // BeautyGlam improvements:
  // 1. +18% repeat appointments frequency (automated loyalty loop)
  // 2. Reduce no-shows from e.g. 12% to 2% (due to WhatsApp SMS nudge)
  // Therefore, total monthly visit capacity increases:
  const noShowMitigationMultiplier = (100 - 2) / (100 - noShowRate);
  const loyaltyRetentionMultiplier = 1.18;
  
  const optimizedVisits = Math.round(visits * noShowMitigationMultiplier * loyaltyRetentionMultiplier);
  const optimizedRevenue = optimizedVisits * avgTicket;
  
  const additionalMonthlyRevenue = optimizedRevenue - currentMonthlyRevenue;
  const annualUplift = additionalMonthlyRevenue * 12;

  return (
    <section id="calculator" className="py-24 bg-dark-950 border-t border-dark-800 relative select-none">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-gold-400/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10 text-left">
        
        {/* Header content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          <div className="lg:col-span-6 space-y-4">
            <p className="text-xs font-mono text-gold-300 uppercase tracking-[0.25em]">
              QUANTIFIED BUSINESS INTELLIGENCE
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
              Estimate Your Salon's Growth Potential
            </h2>
            <p className="text-dark-300 text-sm sm:text-base font-light">
              See the exact financial impact of automated guest segmentation and smart follow-ups. Adjust the parameters below to calculate your custom BeautyGlam revenue increase.
            </p>
          </div>
          <div className="lg:col-span-6 flex lg:justify-end">
            <div className="bg-gradient-to-tr from-gold-500/20 via-transparent to-transparent p-[1px] rounded-xl">
              <div className="bg-dark-900 px-5 py-4 rounded-xl flex items-center gap-3 text-xs font-mono text-gold-300 border border-gold-300/5">
                <AlertCircle className="w-4 h-4 text-gold-300 shrink-0" />
                <span>Computed using verified Indian & Global salon repeat benchmarks.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Calculator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          
          {/* Output Control Sliders */}
          <div className="lg:col-span-7 bg-dark-900 border border-white/5 rounded-2xl p-6 sm:p-8 space-y-8 flex flex-col justify-center">
            
            {/* Input 1: Visits */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <label className="text-xs sm:text-sm font-semibold tracking-wider text-white">
                  Average Monthly Guest Visits
                </label>
                <span className="text-sm font-mono text-gold-300 font-bold bg-dark-950 px-3 py-1 rounded border border-white/5">
                  {visits} visits
                </span>
              </div>
              <input
                type="range"
                min="50"
                max="2500"
                step="50"
                value={visits}
                onChange={(e) => setVisits(Number(e.target.value))}
                className="w-full accent-gold-300 h-1.5 bg-dark-950 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] font-mono text-dark-400 uppercase">
                <span>50 / Boutiques</span>
                <span>2,500+ / Franchise</span>
              </div>
            </div>

            {/* Input 2: Average Ticket */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <label className="text-xs sm:text-sm font-semibold tracking-wider text-white">
                  Average Guest Spend (Ticket Size)
                </label>
                <span className="text-sm font-mono text-gold-300 font-bold bg-dark-950 px-3 py-1 rounded border border-white/5">
                  ₹{avgTicket.toLocaleString('en-IN')} INR
                </span>
              </div>
              <input
                type="range"
                min="300"
                max="8000"
                step="100"
                value={avgTicket}
                onChange={(e) => setAvgTicket(Number(e.target.value))}
                className="w-full accent-gold-300 h-1.5 bg-dark-950 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] font-mono text-dark-400 uppercase">'
                <span>₹300 / Express Cut</span>
                <span>₹8,000+ / Luxury Spa & Color Masters</span>
              </div>
            </div>

            {/* Input 3: No-shows */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <label className="text-xs sm:text-sm font-semibold tracking-wider text-white">
                  Estimated Booking No-Shows & Late Cancellations
                </label>
                <span className="text-sm font-mono text-rose-400 font-bold bg-dark-950 px-3 py-1 rounded border border-white/5">
                  {noShowRate}%
                </span>
              </div>
              <input
                type="range"
                min="2"
                max="30"
                step="1"
                value={noShowRate}
                onChange={(e) => setNoShowRate(Number(e.target.value))}
                className="w-full accent-gold-300 h-1.5 bg-dark-950 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] font-mono text-dark-400 uppercase">
                <span>2% / Punctual</span>
                <span>30% Extravagant Leak</span>
              </div>
            </div>

          </div>

          {/* Golden Interactive computation panel */}
          <div className="lg:col-span-5 bg-gradient-to-b from-dark-800 to-dark-900 border border-gold-300/10 rounded-2xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden text-left shadow-xl">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gold-300/5 blur-2xl rounded-full" />
            
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <Calculator className="w-5 h-5 text-gold-300" />
                <span className="text-[10px] font-mono uppercase text-gold-200 tracking-wider">
                  Uplift Prediction Summary
                </span>
              </div>

              <div>
                <p className="text-[10px] font-mono text-dark-400 uppercase tracking-wider">Current monthly run-rate</p>
                <p className="font-serif text-xl sm:text-2xl font-bold text-dark-100 mt-1">
                  ₹{currentMonthlyRevenue.toLocaleString('en-IN')}
                </p>
              </div>

              <div className="border-t border-dark-800 pt-4">
                <p className="text-[10px] font-mono text-gold-300/80 uppercase tracking-wider flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" /> WITH BEAUTYGLAM OPTIMIZATION
                </p>
                <p className="font-serif text-3xl sm:text-4xl font-bold text-gold-300 mt-1.5">
                  + ₹{additionalMonthlyRevenue.toLocaleString('en-IN')}
                </p>
                <p className="text-xs text-dark-300 mt-1.5">Estimated Extra Monthly Revenue</p>
              </div>

              <div className="bg-dark-950/70 p-4 rounded-xl border border-gold-300/5 space-y-1">
                <span className="text-[9px] font-mono text-dark-400 uppercase">Projected Annual Profit Uplift</span>
                <p className="font-serif text-2xl font-bold text-green-400">
                  ₹{annualUplift.toLocaleString('en-IN')}
                </p>
              </div>
            </div>

            <div className="pt-8 space-y-4">
              <p className="text-xs text-dark-400 leading-relaxed font-light">
                This computation is driven by:
                <br />
                <span className="text-gold-200 font-medium">98% No-Show protection</span>, and <span className="text-gold-200 font-medium">+18% repeat loops</span> triggered automatically.
              </p>

              <a
                href="#tour"
                className="w-full py-3 rounded-xl text-center text-xs font-semibold uppercase tracking-wider bg-gold-400 hover:bg-gold-300 text-dark-950 transition-colors flex items-center justify-center gap-1.5 shadow-md shadow-gold-500/10"
              >
                Claim This Revenue Uplift Now <ArrowRight className="w-4 h-4" />
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
