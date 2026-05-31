/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Sparkles } from 'lucide-react';

export default function MarqueeTicker() {
  const words = [
    'Smart Scheduling',
    'Advanced CRM',
    'Real-Time Analytics',
    'Marketing Automation',
    'Unified Ledger',
    'WhatsApp Campaigns',
    'Lead Attribution',
    'Franchise Master Console',
    'Staff Optimization',
    'Client VIP Segmentation',
    'Automated Retention Loops'
  ];

  // Repeat items to fill space and enable continuous infinite seamless wrap scrolling
  const repeatedWords = [...words, ...words, ...words];

  return (
    <div className="relative w-full overflow-hidden bg-dark-950 py-6 border-y border-gold-300/10 z-10 select-none">
      {/* Absolute side fade overlays for luxury atmosphere */}
      <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-dark-950 to-transparent z-20 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-dark-950 to-transparent z-20 pointer-events-none" />
      
      <div className="animate-marquee whitespace-nowrap flex items-center gap-12">
        {repeatedWords.map((word, index) => (
          <div key={index} className="inline-flex items-center gap-3.5 mx-2">
            <span className="font-serif text-lg sm:text-xl font-light uppercase tracking-widest text-gold-300">
              {word}
            </span>
            <Sparkles className="w-4 h-4 text-gold-300/45 shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
}
