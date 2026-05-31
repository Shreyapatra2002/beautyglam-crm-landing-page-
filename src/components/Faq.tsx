/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, HelpCircle, Sparkles } from 'lucide-react';
import { FaqItem } from '../types';

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs: FaqItem[] = [
    {
      category: 'OPERATIONS',
      question: 'What is BeautyGlam luxury CRM and how is it customized for premium salons?',
      answer: 'Unlike generic CRM solutions, BeautyGlam is architected exclusively for luxury beauty environments. We focus heavily on repeat guest visit loops, premium booking catalogs, detailed stylist rosters, and Indian standard payment ledgers (with direct logging for Paytm, GPay, PhonePe, Card, and Cash). Our aesthetics are matched to high-end salon brand guidelines.',
    },
    {
      category: 'MIGRATION',
      question: 'Can we import our historical spreadsheets from old software or diaries?',
      answer: 'Absolutely. BeautyGlam features a secure CSV/Excel data parser. You can import up to 10,000 guest history logs, old phone books, and treatment records in seconds. Our technical boarding team handles formatting mapping automatically during integration setup.',
    },
    {
      category: 'AUTOMATIONS',
      question: 'How do the Automated WhatsApp reminders and loops function?',
      answer: 'BeautyGlam hooks directly into the official WhatsApp Business API. You define customized triggered rules (e.g., Send reminder 3 hours before appointment, text invoice after payment, nudges to Occasional clients after 30 days dormant). Your clients receive standard rich notifications directly onto their phones to verify bookings, entirely white-labeled under your brand logo.',
    },
    {
      category: 'PAYMENTS',
      question: 'How are UPI and Cash balances tracked in the ledger?',
      answer: 'Every customer visit features split-payment capability. You can click to log payments via Cash, Credit Card, or specific UPI providers (GPay, PhonePe). If a treatment has a pending balance registered, the ledger marks it red and lets you trigger an offline collection invoice with a deep-link QR directly via WhatsApp.',
    },
    {
      category: 'ACCESS',
      question: 'Can stylists or receptionists log in? Is multi-branch supported?',
      answer: 'Yes. BeautyGlam supports role-based access controls. Receptionists can handle check-ins and payments, stylists can view their daily treatment calendars and customer notes, while owners have complete master dashboards to observe multi-branch revenue lines, lead attribution metrics, and customer satisfaction logs.',
    },
  ];

  return (
    <section id="faq" className="py-24 bg-dark-950 border-t border-dark-800 relative select-none">
      <div className="absolute top-1/3 left-1/4 w-[300px] h-[300px] bg-gold-300/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-4xl mx-auto px-6 relative z-10 text-left">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <p className="text-xs font-mono text-gold-300 uppercase tracking-[0.25em] inline-flex items-center gap-1.5 justify-center">
            <Sparkles className="w-3.5 h-3.5" /> HELPFUL INFORMATION
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white leading-tight">
            Frequently Answered Curiosities
          </h2>
          <p className="text-dark-300 text-sm sm:text-base font-light">
            Everything you need to know about implementing premium digital guest management inside your salon workspace.
          </p>
        </div>

        {/* Accorion lists */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="bg-dark-900 border border-white/5 rounded-xl overflow-hidden transition-all duration-300 hover:border-gold-300/15"
              >
                {/* Question item button */}
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-start gap-4 pr-4">
                    <span className="hidden sm:inline-block text-[9px] font-mono text-gold-300 bg-gold-950 px-2 py-0.5 rounded shrink-0 font-bold mt-1.5 tracking-wider">
                      {faq.category}
                    </span>
                    <span className="text-sm sm:text-base font-semibold text-white tracking-wide">
                      {faq.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-gold-300 transition-transform duration-300 shrink-0 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {/* Animated expandable content */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-6 pt-1 text-xs sm:text-sm text-dark-300 leading-relaxed font-light pl-6 sm:pl-20 border-t border-dark-850">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Call to direct help banner */}
        <div className="bg-gradient-to-r from-gold-500/10 via-transparent to-transparent border border-gold-300/10 p-6 rounded-2xl mt-12 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <HelpCircle className="w-6 h-6 text-gold-300" />
            <div>
              <p className="text-sm font-semibold text-white">Have a highly tailored franchise request?</p>
              <p className="text-xs text-dark-400 mt-0.5">Connect with our dedicated premium boarding concierge team anytime.</p>
            </div>
          </div>
          <a
            href="#tour"
            className="px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider bg-gold-400 text-dark-950 whitespace-nowrap hover:bg-gold-300 transition-all text-center"
          >
            Speak to Sales Concierge
          </a>
        </div>

      </div>
    </section>
  );
}
