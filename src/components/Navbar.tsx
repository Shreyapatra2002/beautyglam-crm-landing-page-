/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Menu, X, Crown, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Dashboard Features', href: '#features' },
    { name: 'Interactive Tour', href: '#tour' },
    { name: 'ROI Calculator', href: '#calculator' },
    { name: 'Client Stories', href: '#testimonials' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    <nav
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-dark-900/90 backdrop-blur-md border-b border-gold-300/10 py-4 shadow-lg' 
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between">
          {/* Logo & Luxury Brand Title */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-tr from-gold-600 via-gold-400 to-gold-200 p-[1px]">
              <div className="w-full h-full bg-dark-900 rounded-lg flex items-center justify-center">
                <Crown className="w-5 h-5 text-gold-300 group-hover:rotate-12 transition-transform duration-300" />
              </div>
            </div>
            <div>
              <span className="font-serif text-xl sm:text-2xl font-bold tracking-wider text-gold-300 group-hover:text-gold-200 transition-colors">
                BeautyGlam
              </span>
              <p className="text-[9px] uppercase tracking-[0.25em] text-gold-100/60 font-mono -mt-1">
                Luxury Salon CRM
              </p>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-8 lg:gap-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-dark-200 hover:text-gold-300 tracking-wide transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Call to Actions */}
          <div className="hidden md:flex items-center gap-4">
            <a 
              href="#calculator" 
              className="text-xs font-mono text-gold-300/80 hover:text-gold-300 tracking-wider uppercase"
            >
              Estimate Uplift
            </a>
            <a
              href="#tour"
              className="px-5 py-2.5 rounded-lg text-xs font-semibold uppercase tracking-wider bg-gradient-to-r from-gold-500 to-gold-300 hover:from-gold-400 hover:to-gold-200 text-dark-950 shadow-md shadow-gold-500/10 transition-all duration-300 text-center flex items-center gap-2 group"
            >
              Get Free Tour
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          {/* Mobile hamburger menu trigger */}
          <button
            id="mobile-menu-toggle"
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg text-gold-300 hover:bg-dark-800 focus:outline-none"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-dark-950 border-b border-gold-300/10 overflow-hidden"
          >
            <div className="px-6 py-6 space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block text-base font-medium text-dark-200 hover:text-gold-300 tracking-wide transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4 border-t border-dark-800 space-y-4">
                <a
                  href="#calculator"
                  onClick={() => setIsOpen(false)}
                  className="block text-center text-sm font-semibold tracking-wider uppercase text-gold-300"
                >
                  ROI Estimate
                </a>
                <a
                  href="#tour"
                  onClick={() => setIsOpen(false)}
                  className="block w-full py-3 rounded-lg text-sm font-semibold uppercase tracking-wider bg-gradient-to-r from-gold-500 to-gold-300 text-dark-950 shadow-md shadow-gold-500/10 hover:shadow-gold-500/20 text-center"
                >
                  Get Private Demo Tour
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
