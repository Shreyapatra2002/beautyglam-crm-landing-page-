/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight, Star, TrendingUp, Calendar, Inbox } from 'lucide-react';

export default function Hero() {
  // Track mouse position over the 3D scene to calculate smooth tilt angles
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  // Custom interactive state for brand performance charts
  const [activeRange, setActiveRange] = useState<'7D' | '30D'>('7D');
  const [hoveredPoint, setHoveredPoint] = useState<{ x: number; y: number; val: number; label: string } | null>(null);

  // Elite simulated metrics dataset representing SaaS operations
  const trendData = {
    '7D': [
      { label: 'Mon', val: 54000 },
      { label: 'Tue', val: 68000 },
      { label: 'Wed', val: 59000 },
      { label: 'Thu', val: 75000 },
      { label: 'Fri', val: 92000 },
      { label: 'Sat', val: 120000 },
      { label: 'Sun', val: 114000 }
    ],
    '30D': [
      { label: 'Week 1', val: 180000 },
      { label: 'Week 2', val: 240000 },
      { label: 'Week 3', val: 210000 },
      { label: 'Week 4', val: 320000 }
    ]
  };

  const currentPoints = trendData[activeRange];
  const maxVal = Math.max(...currentPoints.map(p => p.val), 1);
  const minVal = Math.min(...currentPoints.map(p => p.val), 0) * 0.9;
  
  // Custom responsive viewport chart calculations
  const chartWidth = 260;
  const chartHeight = 130;
  const paddingX = 15;
  const paddingY = 15;

  const svgPoints = currentPoints.map((item, i) => {
    const x = paddingX + (i / (currentPoints.length - 1)) * (chartWidth - paddingX * 2);
    const y = chartHeight - paddingY - ((item.val - minVal) / (maxVal - minVal)) * (chartHeight - paddingY * 2);
    return { ...item, x, y };
  });

  // Calculate clean SVG paths for lines & area grids
  const linePath = svgPoints.length > 0
    ? `M ${svgPoints[0].x} ${svgPoints[0].y} ` + svgPoints.slice(1).map(p => `L ${p.x} ${p.y}`).join(' ')
    : '';

  const areaPath = svgPoints.length > 0
    ? `${linePath} L ${svgPoints[svgPoints.length - 1].x} ${chartHeight - 5} L ${svgPoints[0].x} ${chartHeight - 5} Z`
    : '';

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const cx = (e.clientX - rect.left) / rect.width - 0.5;
    const cy = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: cx * 18, y: -cy * 14 }); // rotate levels
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 }); // reset tilt smoothly
  };

  return (
    <section 
      id="hero"
      className="relative min-h-screen pt-32 pb-24 flex items-center overflow-hidden bg-dark-900 gold-grid select-none"
    >
      {/* Exquisite Ambient Lighting Glares */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold-300/5 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute top-1/3 left-10 w-[300px] h-[300px] bg-gold-400/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* LEFT SIDE: Brand Copy and Elite Markers */}
          <div className="lg:col-span-7 space-y-8 text-left">
            
            {/* Enterprise Tag Badge with blinking dot */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2.5 px-4 h-9 rounded-full bg-gold-300/10 border border-gold-300/20 text-gold-300"
            >
              <span className="w-2 h-2 rounded-full bg-gold-300 animate-pulse relative">
                <span className="absolute inset-0 bg-gold-100 rounded-full animate-ping opacity-75" />
              </span>
              <span className="text-[10px] font-mono font-bold uppercase tracking-[0.25em]">
                Enterprise Beauty CRM Platform
              </span>
            </motion.div>

            {/* Majestic Cormorant Display Title */}
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-serif text-5xl sm:text-6xl lg:text-7.5xl font-light text-white leading-[1.05] tracking-tight"
            >
              Run Your Entire <br />
              <span className="font-light italic text-gradient bg-gradient-to-r from-gold-100 via-gold-300 to-gold-400 bg-clip-text text-transparent">
                Spa & Salon
              </span> <br className="sm:hidden" />
              From One Platform
            </motion.h1>

            {/* Editorial Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-base sm:text-lg text-dark-300 leading-relaxed max-w-xl font-light"
            >
              BeautyGlam is an enterprise-grade Spa & Salon Management + CRM SaaS — built to streamline multi-location operations, automate high-converting WhatsApp loops, map campaign leads, and scale your brand with unparalleled elegance.
            </motion.p>

            {/* Actions aligned with design metrics */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 pt-2"
            >
              <a
                href="#tour"
                className="px-8 py-4 rounded-xl text-xs sm:text-sm font-semibold uppercase tracking-wider bg-gold-300 hover:bg-gold-100 text-dark-950 shadow-lg shadow-gold-300/10 transition-all duration-300 text-center flex items-center justify-center gap-2 group"
              >
                Let's Explore Demo inside
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
              </a>
              <a
                href="#calculator"
                className="px-8 py-4 rounded-xl text-xs sm:text-sm font-semibold uppercase tracking-wider bg-dark-800 border border-gold-300/20 hover:border-gold-300/40 text-gold-50 transition-all duration-300 text-center hover:bg-dark-700/80"
              >
                Estimate ROI Uplift
              </a>
            </motion.div>

            {/* Minimal Stat Columns */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="grid grid-cols-3 gap-4 xl:gap-8 pt-8 border-t border-dark-800"
            >
              <div>
                <p className="font-serif text-3xl sm:text-4xl font-light text-gold-300">500+</p>
                <p className="text-[9px] sm:text-[10px] font-sans text-dark-300 uppercase tracking-widest mt-1">Salons & Spas</p>
              </div>
              <div className="border-x border-dark-800/80 px-4 xl:px-6">
                <p className="font-serif text-3xl sm:text-4xl font-light text-gold-300">50K+</p>
                <p className="text-[9px] sm:text-[10px] font-sans text-dark-300 uppercase tracking-widest mt-1">Bookings / Month</p>
              </div>
              <div>
                <p className="font-serif text-3xl sm:text-4xl font-light text-gold-300">98%</p>
                <p className="text-[9px] sm:text-[10px] font-sans text-dark-300 uppercase tracking-widest mt-1">Retention Rate</p>
              </div>
            </motion.div>
          </div>

          {/* RIGHT SIDE: Interactive 3D Perspective Stack */}
          <div className="lg:col-span-5 relative mt-12 lg:mt-0">
            <div 
              className="relative w-full h-[520px] cursor-pointer"
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{ perspective: '1200px' }}
            >
              <div 
                className="w-full h-full relative transition-transform duration-200 preserve-3d animate-fade-in"
                style={{ 
                  transform: `rotateY(${tilt.x}deg) rotateX(${tilt.y}deg)` 
                }}
              >
                
                {/* 1. Main elegant visual card representing Revenue Trend Analytics */}
                <div className="absolute top-[30px] right-0 w-[285px] sm:w-[325px] h-[390px] sm:h-[430px] rounded-2xl shadow-2xl shadow-black/90 border border-gold-300/20 translate-z-[40px] preserve-3d bg-dark-800/95 p-5 flex flex-col justify-between">
                  <div className="space-y-4">
                    {/* Header */}
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-[9px] font-mono font-bold tracking-widest text-[#C9A96E] uppercase block mb-1">
                          Enterprise Analytics
                        </span>
                        <h4 className="text-sm font-semibold text-white tracking-tight">
                          Revenue & Appointment Funnel
                        </h4>
                      </div>
                      <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-green-500/10 border border-green-500/20">
                        <TrendingUp className="w-3 h-3 text-green-400" />
                        <span className="text-[9px] font-mono font-bold text-green-400">+16.8%</span>
                      </div>
                    </div>

                    {/* Timeline Pill Selector */}
                    <div className="flex justify-between items-center bg-dark-950/60 p-1 rounded-lg border border-gold-300/10">
                      <div className="flex gap-1 text-[9px] font-mono">
                        {(['7D', '30D'] as const).map((r) => (
                          <button
                            key={r}
                            onClick={(e) => {
                              e.stopPropagation();
                              setActiveRange(r);
                              setHoveredPoint(null);
                            }}
                            className={`px-3 py-1 rounded-md font-semibold transition-all duration-300 ${
                              activeRange === r
                                ? 'bg-gold-300 text-dark-950 shadow-md scale-105'
                                : 'text-dark-300 hover:text-white'
                            }`}
                          >
                            {r}
                          </button>
                        ))}
                      </div>
                      <span className="text-[9px] font-mono font-bold text-gold-300/85 pr-1.5 uppercase tracking-wider">
                        {activeRange === '7D' ? 'Weekly Outlook' : 'Monthly Sum'}
                      </span>
                    </div>

                    {/* SVG Curve Performance Area Line graph */}
                    <div 
                      className="relative w-full h-[140px] mt-2 bg-[#0e0c0a] border border-gold-300/10 rounded-xl p-1 overflow-hidden"
                      onMouseLeave={() => setHoveredPoint(null)}
                    >
                      {/* Ambient Grid Stripes */}
                      <div className="absolute inset-x-0 top-1/4 border-b border-gold-300/[0.03]" />
                      <div className="absolute inset-x-0 top-2/4 border-b border-gold-300/[0.03]" />
                      <div className="absolute inset-x-0 top-3/4 border-b border-gold-300/[0.03]" />
                      
                      <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="w-full h-full">
                        <defs>
                          <linearGradient id="chartGradientGlow" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#C9A96E" stopOpacity="0.22" />
                            <stop offset="100%" stopColor="#C9A96E" stopOpacity="0.0" />
                          </linearGradient>
                        </defs>

                        {/* Area glow filled under line */}
                        {areaPath && (
                          <path
                            d={areaPath}
                            fill="url(#chartGradientGlow)"
                            className="transition-all duration-500 ease-in-out"
                          />
                        )}

                        {/* Spark curve path line */}
                        {linePath && (
                          <path
                            d={linePath}
                            fill="none"
                            stroke="#C9A96E"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            className="transition-all duration-500 ease-in-out"
                          />
                        )}

                        {/* Data Points */}
                        {svgPoints.map((pt, i) => (
                          <g key={i}>
                            <circle
                              cx={pt.x}
                              cy={pt.y}
                              r={hoveredPoint?.label === pt.label ? "6" : "3.5"}
                              fill={hoveredPoint?.label === pt.label ? "#FFFFFF" : "#C9A96E"}
                              stroke="#0d0a08"
                              strokeWidth="2"
                              onMouseEnter={(e) => {
                                e.stopPropagation();
                                setHoveredPoint({ x: pt.x, y: pt.y, val: pt.val, label: pt.label });
                              }}
                              className="cursor-pointer transition-all duration-150"
                            />
                          </g>
                        ))}
                      </svg>

                      {/* Tooltip HUD displaying point breakdown */}
                      {hoveredPoint && (
                        <div 
                          className="absolute bg-dark-950/95 border border-gold-300/30 p-2 rounded-lg shadow-xl text-left pointer-events-none z-30 transition-all duration-200"
                          style={{
                            left: `${Math.min(chartWidth - 95, Math.max(10, hoveredPoint.x - 45))}px`,
                            top: `${Math.min(chartHeight - 45, Math.max(10, hoveredPoint.y - 45))}px`
                          }}
                        >
                          <p className="text-[8px] font-mono uppercase text-dark-300 tracking-wider mb-0.5">{hoveredPoint.label}</p>
                          <p className="text-[11px] font-bold text-gold-300">₹{(hoveredPoint.val / 1000).toFixed(1)}k Sale</p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Multi-Location Multi-Tenant Branches Breakdown */}
                  <div className="grid grid-cols-2 gap-2.5 pt-3 border-t border-gold-300/10">
                    <div className="bg-dark-900/80 p-2.5 rounded-xl border border-gold-300/5 text-left">
                      <p className="text-[8px] font-mono text-dark-300 uppercase tracking-widest">Bandra Branch</p>
                      <p className="text-base font-serif text-white font-light mt-0.5">₹2.82L</p>
                      <div className="w-full bg-dark-950 h-1 rounded-full mt-1.5 overflow-hidden">
                        <div className="bg-gold-300 h-full w-[82%]" />
                      </div>
                    </div>
                    <div className="bg-dark-900/80 p-2.5 rounded-xl border border-gold-300/5 text-left">
                      <p className="text-[8px] font-mono text-dark-300 uppercase tracking-widest">South Delhi</p>
                      <p className="text-base font-serif text-white font-light mt-0.5">₹2.00L</p>
                      <div className="w-full bg-dark-950 h-1 rounded-full mt-1.5 overflow-hidden">
                        <div className="bg-gold-500 h-full w-[65%]" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* 2. Overlapping Campaign WhatsApp CRM ROI conversion horizontal bar graph */}
                <div className="absolute top-[60px] left-0 w-[165px] sm:w-[195px] h-[225px] sm:h-[265px] rounded-xl shadow-2xl shadow-black/80 border border-gold-300/20 -translate-z-[10px] transition-transform duration-300 hover:translate-z-[20px] bg-dark-950/95 p-4 flex flex-col justify-between">
                  <div className="text-left space-y-3">
                    <div className="flex justify-between items-center border-b border-gold-300/10 pb-2">
                      <span className="text-[8px] font-mono font-bold text-gold-300 uppercase tracking-widest">
                        WhatsApp CRM Channels
                      </span>
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                    </div>

                    <div className="space-y-3">
                      {/* Reminders Row */}
                      <div className="space-y-1">
                        <div className="flex justify-between text-[8px] font-medium text-dark-100">
                          <span>Re-booking Alerts</span>
                          <span className="text-gold-300 font-bold">94%</span>
                        </div>
                        <div className="w-full h-1 bg-dark-800 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: "94%" }}
                            transition={{ duration: 1.2, delay: 0.5 }}
                            className="bg-gradient-to-r from-gold-300 to-gold-100 h-full rounded-full" 
                          />
                        </div>
                      </div>

                      {/* Lead Attribution Row */}
                      <div className="space-y-1">
                        <div className="flex justify-between text-[8px] font-medium text-dark-100">
                          <span>Meta Lead Maps</span>
                          <span className="text-gold-300 font-bold">81%</span>
                        </div>
                        <div className="w-full h-1 bg-dark-800 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: "81%" }}
                            transition={{ duration: 1.2, delay: 0.7 }}
                            className="bg-gradient-to-r from-gold-300 to-gold-400 h-full rounded-full" 
                          />
                        </div>
                      </div>

                      {/* Feedback Loop Row */}
                      <div className="space-y-1">
                        <div className="flex justify-between text-[8px] font-medium text-dark-100">
                          <span>Feedback & NPS</span>
                          <span className="text-gold-300 font-bold">64%</span>
                        </div>
                        <div className="w-full h-1 bg-dark-800 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: "64%" }}
                            transition={{ duration: 1.2, delay: 0.9 }}
                            className="bg-gradient-to-r from-gold-400 to-gold-600 h-full rounded-full" 
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Tiny Conversion Stats Bottom Indicator */}
                  <div className="bg-gold-300/5 border border-gold-300/10 rounded-lg p-2.5 flex items-center justify-between">
                    <div>
                      <p className="text-[7.5px] font-mono text-dark-300 uppercase tracking-widest">Active Loops</p>
                      <p className="text-[10px] font-mono font-bold text-white">412 Threads</p>
                    </div>
                    <span className="text-[8px] font-mono text-green-400 bg-green-500/10 px-1.5 py-0.5 rounded border border-green-500/20 font-bold">
                      +38% ROI
                    </span>
                  </div>
                </div>

                {/* 3. Floating live metrics badge (Left upper side) */}
                <div className="absolute top-[10px] left-[40px] z-20 bg-dark-800/90 border border-gold-300/25 rounded-xl p-3 shadow-xl backdrop-blur-md animate-bounce [animation-duration:6s]">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-[8px] font-mono uppercase text-dark-300 tracking-wider">Live Now</span>
                  </div>
                  <p className="text-xl font-serif font-light text-gold-300 mt-0.5">48</p>
                  <p className="text-[8px] font-sans text-dark-400 uppercase tracking-widest">Active Bookings</p>
                </div>

                {/* 4. Floating value badge (Right lower side) */}
                <div className="absolute bottom-[40px] left-[20px] sm:left-[60px] z-20 bg-dark-800/95 border border-gold-300/20 rounded-xl p-3.5 shadow-xl backdrop-blur-md animate-bounce [animation-delay:2s] [animation-duration:5.5s]">
                  <p className="text-[8px] font-sans text-dark-400 uppercase tracking-widest">Today's Revenue</p>
                  <p className="text-2xl font-serif text-gradient bg-gradient-to-r from-gold-100 to-gold-300 font-light mt-0.5">₹2.4L</p>
                  <p className="text-[8px] font-mono text-green-400 uppercase">↑ 100% Secure</p>
                </div>

                {/* 5. Floating star rating ratings (Far right lower side) */}
                <div className="absolute bottom-[100px] right-2 z-20 bg-dark-950/90 border border-gold-300/20 rounded-xl p-3 shadow-xl backdrop-blur-md animate-bounce [animation-delay:4s] [animation-duration:5s]">
                  <div className="flex items-center gap-0.5 mb-1.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-2.5 h-2.5 fill-gold-300 text-gold-300" />
                    ))}
                  </div>
                  <p className="text-[9px] font-sans text-white uppercase tracking-wider font-semibold">98% Satisfaction</p>
                  <p className="text-[8px] font-mono text-dark-300 uppercase mt-0.5">Elite Client Index</p>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
