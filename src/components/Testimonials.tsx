/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Star, Quote, Sparkles } from 'lucide-react';
import { Testimonial } from '../types';

export default function Testimonials() {
  const testimonials: Testimonial[] = [
    {
      name: 'Ananya Sharma',
      role: 'Creative Director',
      salonName: 'Glamour Lounge, Mumbai',
      quote: "BeautyGlam transformed how we manage regular clients. The automatic VIP Loyalty Segmentation divides our list in real-time, allowing us to send direct, bespoke premium invitations. Our booking capacity increased by 22% in the first quarter itself!",
      highlightText: 'Spiked capacity by 22%!',
      avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&q=80',
    },
    {
      name: 'Rohan Malhotra',
      role: 'Franchise Director',
      salonName: 'The Royal Treatment Spa, Delhi & Lucknow',
      quote: "Keeping track of pending deposits used to be a scheduling headache. With BeautyGlam's Indian LED payment system, outstanding card or GPay values are chased with a quiet, elegant SMS reminder. Dues plummeted by 90% in under a month.",
      highlightText: 'Dues resolved by 90%!',
      avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80',
    },
    {
      name: 'Sinthee Chatterji',
      role: 'Salon Owner',
      salonName: 'Crowning Glory Unisex Salon, Kolkata',
      quote: "The Lead Attribution module is sheer genius. We always know whether our facials and styling requests originate from Meta Ads, Google local pins, or word of mouth. I finally feel in full dashboard control of our promotional investments.",
      highlightText: 'Absolute attribution tracking!',
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80',
    },
  ];

  return (
    <section id="testimonials" className="py-24 bg-dark-900 border-t border-dark-800 relative select-none">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(223,182,91,0.01),transparent)]" />
      
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10 text-left">
        
        {/* Section Title */}
        <div className="max-w-3xl mb-16 space-y-4">
          <p className="text-xs font-mono text-gold-300 uppercase tracking-[0.25em] inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" /> ELITE ENDORSEMENTS
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
            Endorsed by Leading Salon Owners Across India
          </h2>
          <p className="text-dark-300 text-sm sm:text-base font-light">
            Read how top-tier spas, independent boutiques, and premier luxury beauty chains scaled repeat customer visit margins automatically with BeautyGlam.
          </p>
        </div>

        {/* Testimonial Cards Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {testimonials.map((test, index) => (
            <motion.div
              key={test.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10px' }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="bg-dark-950 border border-white/5 rounded-2xl p-6 sm:p-8 flex flex-col justify-between relative hover:border-gold-300/20 transition-all duration-300 transform hover:-translate-y-1"
            >
              {/* Luxury Quote Indicator */}
              <Quote className="absolute top-6 right-6 w-10 h-10 text-gold-300/10 pointer-events-none" />

              <div className="space-y-6">
                {/* Gold Stars */}
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-gold-300 text-gold-300 shrink-0" />
                  ))}
                </div>

                {/* Main Quote Copy */}
                <p className="text-xs sm:text-sm text-dark-200 leading-relaxed font-light italic">
                  "{test.quote}"
                </p>
              </div>

              {/* Author Profiles */}
              <div className="pt-6 mt-6 border-t border-dark-800/80 flex items-center gap-4">
                <img
                  src={test.avatarUrl}
                  alt={test.name}
                  referrerPolicy="no-referrer"
                  className="w-11 h-11 rounded-full object-cover border border-gold-300/25 shrink-0"
                />
                <div>
                  <h4 className="text-xs sm:text-sm font-semibold text-white">
                    {test.name}
                  </h4>
                  <p className="text-[10px] font-mono text-gold-300 mt-0.5">
                    {test.role}
                  </p>
                  <p className="text-[10px] text-dark-400">
                    {test.salonName}
                  </p>
                </div>
              </div>

              {/* Little highlighted badge at top or bottom */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-gold-500 to-gold-400 text-dark-950 font-mono text-[9px] uppercase font-bold tracking-wider px-3 py-1 rounded-full border border-dark-900 shadow">
                {test.highlightText}
              </div>

            </motion.div>
          ))}
        </div>

        {/* Dynamic client logo trust ticker strip */}
        <div className="mt-16 pt-8 border-t border-dark-800/60 text-center space-y-4">
          <p className="text-[10px] uppercase tracking-[0.25em] text-dark-400 font-mono">
            Optimizing salons in:
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs sm:text-sm font-semibold text-dark-300 font-serif tracking-widest">
            <span className="hover:text-gold-300 transition-colors uppercase">✧ Mumbai Grooming Lab</span>
            <span className="hover:text-gold-300 transition-colors uppercase">✧ Delhi Dermal Centers</span>
            <span className="hover:text-gold-300 transition-colors uppercase">✧ Royal Kolkata Hair Spa</span>
            <span className="hover:text-gold-300 transition-colors uppercase">✧ Bangalore Aesthetics</span>
          </div>
        </div>

      </div>
    </section>
  );
}
