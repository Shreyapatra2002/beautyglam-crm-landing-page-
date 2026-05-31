/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Crown, Heart, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="footer" className="bg-dark-950 border-t border-dark-800 pt-20 pb-12 relative select-none">
      <div className="absolute top-0 right-1/4 w-[120px] h-[120px] bg-gold-300/[0.02] blur-3xl pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10 text-left">
        
        {/* Footer Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 xl:gap-16 pb-16 border-b border-dark-850">
          
          {/* Logo & Headline */}
          <div className="md:col-span-4 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-tr from-gold-600 via-gold-400 to-gold-200 p-[1px]">
                <div className="w-full h-full bg-dark-900 rounded-lg flex items-center justify-center">
                  <Crown className="w-5 h-5 text-gold-300" />
                </div>
              </div>
              <div>
                <span className="font-serif text-2xl font-bold tracking-wider text-gold-300">
                  BeautyGlam
                </span>
                <p className="text-[9px] uppercase tracking-[0.25em] text-gold-200/60 font-mono -mt-1">
                  Luxury Salon CRM
                </p>
              </div>
            </div>
            
            <p className="text-xs sm:text-sm text-dark-300 font-light leading-relaxed">
              The gold-standard hospitality, booking, and WhatsApp automation platform architected specifically for high-end boutique hair studios, salon chains, luxury nail lounges, and holistic cosmetic clinics.
            </p>

            <p className="text-[10px] text-dark-400 leading-normal">
              © {currentYear} BeautyGlam CRM Tech Group. All rights reserved. Made for elite wellness businesses.
            </p>
          </div>

          {/* Links 1: Solutions */}
          <div className="md:col-span-2 space-y-4">
            <h5 className="text-[10px] font-mono text-gold-300 uppercase tracking-widest font-semibold">
              Ecosystem
            </h5>
            <ul className="space-y-2.5 text-xs sm:text-sm font-light text-dark-300">
              <li><a href="#features" className="hover:text-gold-300 transition-colors">Attribution Suite</a></li>
              <li><a href="#tour" className="hover:text-gold-300 transition-colors">Interactive HUD</a></li>
              <li><a href="#calculator" className="hover:text-gold-300 transition-colors font-semibold text-gold-300/80">ROI Estimator</a></li>
              <li><a href="#testimonials" className="hover:text-gold-300 transition-colors">Client Testimonials</a></li>
              <li><a href="#faq" className="hover:text-gold-300 transition-colors">Help Center</a></li>
            </ul>
          </div>

          {/* Links 2: Venues */}
          <div className="md:col-span-3 space-y-4">
            <h5 className="text-[10px] font-mono text-gold-300 uppercase tracking-widest font-semibold">
              Target Venues
            </h5>
            <ul className="space-y-2.5 text-xs sm:text-sm font-light text-dark-300">
              <li><a href="#tour" className="hover:text-gold-300 transition-colors">Premium Hair Salons</a></li>
              <li><a href="#tour" className="hover:text-gold-300 transition-colors">Luxury Spas & Hamams</a></li>
              <li><a href="#tour" className="hover:text-gold-300 transition-colors">Bespoke Grooming Bars</a></li>
              <li><a href="#tour" className="hover:text-gold-300 transition-colors">Dermal & Cosmetic Parlors</a></li>
              <li><a href="#tour" className="hover:text-gold-300 transition-colors">Nail & Lash Boutique Bars</a></li>
            </ul>
          </div>

          {/* Links 3: Contact concierge */}
          <div className="md:col-span-3 space-y-4">
            <h5 className="text-[10px] font-mono text-gold-300 uppercase tracking-widest font-semibold">
              Contact Concierge
            </h5>
            <div className="space-y-3.5 text-xs text-dark-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gold-300 shrink-0 mt-0.5" />
                <p className="font-light">
                  Bandra Kurla Complex (BKC), Mumbai, 400051 <br />
                  Sector V, Salt Lake, Kolkata, 700091
                </p>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-gold-300 shrink-0" />
                <a href="tel:18002328894" className="hover:text-gold-200 transition-colors">1800-BEAUTY-GLAM</a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-gold-300 shrink-0" />
                <a href="mailto:concierge@beautyglam.co" className="hover:text-gold-200 transition-colors font-mono">concierge@beautyglam.co</a>
              </div>
            </div>
          </div>

        </div>

        {/* Footer Bottom Metadata and SEO compliance block */}
        <div className="pt-10 flex flex-col md:flex-row items-center justify-between text-xs text-dark-400 gap-6 font-mono leading-relaxed">
          <p className="max-w-2xl text-left">
            🔒 <span className="text-dark-200">Data Integrity Notice:</span> All customer CRM data, follow-up parameters, ledgers, and WhatsApp compliance configurations remain sandbox-insulated. BeautyGlam utilizes secure API gateways to prevent client spoofing.
          </p>
          <div className="flex items-center gap-1">
            <span>Powering luxury guest retention</span>
            <Heart className="w-3.5 h-3.5 text-gold-300 fill-gold-300" />
            <span>worldwide.</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
