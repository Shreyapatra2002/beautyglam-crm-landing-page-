/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { 
  Compass, 
  Calendar, 
  Award, 
  CreditCard, 
  Cpu, 
  ShieldCheck, 
  CheckCircle,
  TrendingDown
} from 'lucide-react';

export default function BentoFeatures() {
  const bentoItems = [
    {
      id: 'leads',
      title: 'Precision Lead Attribution',
      desc: 'Quit guessing which campaign drove that ₹4,000 balayage. Trace client acquisitions instantly across Meta, FaceBook, Google Business, Instagram, WhatsApp, and hand-uploaded spreadsheets.',
      span: 'lg:col-span-8',
      icon: Compass,
      metric: '79% Google & Meta leads mapped',
      gradient: 'from-gold-300/10 to-transparent',
    },
    {
      id: 'appointments',
      title: 'Luxury Appointment HUD',
      desc: 'Seamless booking pipeline with live tracking for Stylists, Timings, and status updates (Booked, Completed, Cancelled, and No-Shows). Always know which treatment chairs are filled.',
      span: 'lg:col-span-4',
      icon: Calendar,
      metric: 'Zero double-bookings',
      gradient: 'from-zinc-800/10 to-transparent',
    },
    {
      id: 'segments',
      title: 'VIP Loyalty Segments',
      desc: 'Automatically cluster lists into Elite, Frequent, Regular, or Occasional tiers based on historical spend and visits. Target dormant high-spenders with tailored VIP packages.',
      span: 'lg:col-span-4',
      icon: Award,
      metric: '68% Average Repeat Rate',
      gradient: 'from-zinc-800/10 to-transparent',
    },
    {
      id: 'ledger',
      title: 'Smart Payments Ledger (INR-Ready)',
      desc: 'Complete tracking for cash, credit card, net-banking, and direct GPay, PhonePe or Paytm UPI. Features auto-alerts for pending amounts to gently recover outstanding payments on WhatsApp.',
      span: 'lg:col-span-8',
      icon: CreditCard,
      metric: '100% Secure Transaction Tracking',
      gradient: 'from-gold-300/10 to-transparent',
    },
    {
      id: 'automations',
      title: 'Automations Control & WhatsApp Triggers',
      desc: 'Command center for real-time customer marketing. Automatically trigger reminders 3 hours before appointments, send custom post-treatment thank-yous, and auto-update client logs safely.',
      span: 'lg:col-span-12',
      icon: Cpu,
      metric: '2.5k automated messages sent daily',
      gradient: 'from-gold-500/15 via-gold-400/5 to-transparent',
    },
  ];

  return (
    <section id="features" className="py-24 bg-dark-950 border-t border-dark-800 relative select-none">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(223,182,91,0.02),transparent)]" />
      
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10 text-left">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 space-y-4">
          <p className="text-xs font-mono text-gold-300 uppercase tracking-[0.25em]">
            EXQUISITE INTEGRATED UTILITIES
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
            Designed Exclusively for Premium Spa & Salon Operations
          </h2>
          <p className="text-dark-300 text-sm sm:text-base font-light">
            Generic CRM software dilutes luxury experiences. BeautyGlam provides a high-fidelity visual engine styled specifically for VIP brand aesthetics, Indian banking schemes, and WhatsApp-driven marketing loops.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {bentoItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-10px' }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`group relative overflow-hidden rounded-2xl bg-dark-800 border border-white/5 hover:border-gold-300/20 transition-all duration-500 hover:-translate-y-1 p-8 ${item.span} flex flex-col justify-between`}
              >
                {/* Visual glow on hover */}
                <div className={`absolute inset-0 bg-gradient-to-tr ${item.gradient} opacity-20 group-hover:opacity-40 transition-opacity duration-500`} />
                <div className="absolute top-0 right-0 w-32 h-32 bg-gold-300/5 blur-3xl rounded-full" />
                
                <div className="space-y-6 relative z-10">
                  <div className="flex items-center justify-between">
                    {/* Circle icon container */}
                    <div className="w-12 h-12 rounded-xl bg-gold-400/5 flex items-center justify-center border border-gold-300/10 group-hover:border-gold-300/30 group-hover:bg-gold-400/10 transition-all duration-300">
                      <Icon className="w-6 h-6 text-gold-300 group-hover:scale-110 transition-transform duration-300" />
                    </div>
                    {/* Premium metric pill */}
                    <span className="text-[10px] font-mono text-gold-200 bg-gold-950/60 px-2.5 py-1 rounded-full border border-gold-300/15">
                      {item.metric}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-white group-hover:text-gold-300 transition-colors duration-300">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-dark-300 leading-relaxed font-light">
                      {item.desc}
                    </p>
                  </div>
                </div>

                {/* Micro interactive footer hint inside the bento */}
                <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-dark-400 relative z-10 group-hover:text-gold-300 transition-colors">
                  <span className="uppercase tracking-widest">BEAUTYGLAM ECOSYSTEM</span>
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                    Explore module <span className="text-gold-200">→</span>
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Extra trust feature bars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 pt-8 border-t border-dark-800">
          <div className="flex items-start gap-3">
            <CheckCircle className="w-5 h-5 text-gold-300 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm font-semibold text-white">Full SEO & Discovery Optimization</h4>
              <p className="text-xs text-dark-400 mt-1">Connect directly with Google Business Profiles to turn web searches into booked seats effortlessly.</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle className="w-5 h-5 text-gold-300 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm font-semibold text-white">High Security Cloud Guard</h4>
              <p className="text-xs text-dark-400 mt-1">Your premium guest contacts, logs, and billing ledgers are encrypted with banking-grade firewalls.</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle className="w-5 h-5 text-gold-300 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm font-semibold text-white">Seamless Excel/CSV Imports</h4>
              <p className="text-xs text-dark-400 mt-1">Migrate 5,000+ guest profiles and old payments diaries in seconds with zero formatting loss.</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
