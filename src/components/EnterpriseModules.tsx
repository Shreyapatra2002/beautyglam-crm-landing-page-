/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Calendar, 
  Users, 
  Receipt, 
  BarChart4, 
  Cpu, 
  Share2, 
  Layers
} from 'lucide-react';

export default function EnterpriseModules() {
  const modulesList = [
    {
      num: '01',
      icon: Calendar,
      title: 'Appointment Book',
      desc: 'Real-time multi-stylist allocation, treatment chair constraints, and seamless scheduling with zero overlaps.',
    },
    {
      num: '02',
      icon: Users,
      title: 'Advanced CRM',
      desc: 'Automated list segmentation, customer loyalty records, lifetime value trackers, and custom guest treatment logs.',
    },
    {
      num: '03',
      icon: Receipt,
      title: 'Smart Billing & UPI',
      desc: 'Double-entry ledgers matching card, cash, and direct UPI payments with automated deep-linked reminders for dues.',
    },
    {
      num: '04',
      icon: BarChart4,
      title: 'Live Analytics',
      desc: 'Deep financial metrics, customer retention parameters, stylist productivity, and detailed lead source attribution maps.',
    },
    {
      num: '05',
      icon: Cpu,
      title: 'Automations Control',
      desc: 'Marketing campaign scheduler, trigger-driven thank-you scripts, and automatic appointment reminders via WhatsApp.',
    },
    {
      num: '06',
      icon: Share2,
      title: 'Integrations Hub',
      desc: 'Instant lead sync pipelines with official Meta Ads, Google Local Pin targets, and third-party customer channels.',
    },
  ];

  return (
    <section id="modules" className="py-24 bg-dark-900 border-t border-dark-800 relative z-10 overflow-hidden select-none">
      {/* Light Golden Particle Halos */}
      <div className="absolute top-1/2 left-1/4 w-[250px] h-[250px] bg-gold-300/[0.02] blur-[80px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        
        {/* Header Block matches design */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 mb-16">
          <div className="max-w-xl text-left">
            <p className="text-xs font-mono text-gold-300 uppercase tracking-[0.25em] inline-flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-gold-300" /> COMPREHENSIVE SUITE
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-white leading-tight mt-3">
              The Six Unified Pillars <br />
              of the <span className="italic text-gold-300 font-light font-serif">BeautyGlam Ecosystem</span>
            </h2>
          </div>
          <div className="max-w-sm text-left">
            <p className="text-xs sm:text-sm text-dark-300 font-light leading-relaxed">
              Why use disconnected platforms that drop client data? BeautyGlam unites every module of luxury salon operations, client triggers, and local-to-cloud billing into one pristine database.
            </p>
          </div>
        </div>

        {/* 3D Grid container */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0.5 bg-gold-300/10 border border-gold-300/10 overflow-hidden rounded-2xl shadow-2xl">
          
          {modulesList.map((mod, i) => {
            const Icon = mod.icon;
            return (
              <div
                key={mod.num}
                className="group relative bg-[#100E0C] hover:bg-dark-800 p-8 sm:p-10 transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/60 text-left"
                style={{ contentVisibility: 'auto' }}
              >
                {/* Overlay gradient on hover */}
                <div className="absolute inset-0 bg-gradient-to-tr from-gold-300/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="flex justify-between items-start mb-6">
                  <div className="w-12 h-12 rounded-xl bg-gold-300/5 flex items-center justify-center border border-gold-300/10 group-hover:border-gold-300/30 group-hover:bg-gold-300/10 transition-all duration-300">
                    <Icon className="w-5 h-5 text-gold-300 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <span className="font-serif text-5xl font-light text-gold-300/10 group-hover:text-gold-300/20 transition-colors duration-400">
                    {mod.num}
                  </span>
                </div>

                <h3 className="font-serif text-xl sm:text-2xl text-white font-medium group-hover:text-gold-300 transition-colors duration-300 mb-3">
                  {mod.title}
                </h3>
                <p className="text-xs sm:text-sm text-dark-300 leading-relaxed font-light">
                  {mod.desc}
                </p>
              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}
