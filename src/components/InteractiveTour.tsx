/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BarChart3, 
  Calendar, 
  PieChart, 
  CreditCard,
  Layers, 
  Search, 
  Bell, 
  Plus, 
  CircleDot,
  CheckCircle2, 
  Users, 
  Smartphone,
  Check,
  Send,
  Sparkles,
  X,
  Volume2,
  RefreshCw,
  TrendingUp,
  Sliders,
  Settings,
  HelpCircle,
  MessageSquare
} from 'lucide-react';
import { DemoTab } from '../types';

export default function InteractiveTour() {
  const [activeTab, setActiveTab] = useState<DemoTab>('overview');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Stateful notifications array for simulated HUD feedback
  const [hudToasts, setHudToasts] = useState<{ id: string; msg: string; type: 'info' | 'success' | 'warn' }[]>([]);

  const triggerHudToast = (msg: string, type: 'info' | 'success' | 'warn' = 'success') => {
    const id = Math.random().toString(36).substr(2, 9);
    setHudToasts(prev => [...prev, { id, msg, type }]);
    setTimeout(() => {
      setHudToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  };

  // State for Overview: Live Salon Stations
  const [liveStations, setLiveStations] = useState([
    { id: 1, name: 'Hair Unit 1 (Raima)', status: 'In service', service: 'Hydra Facial', type: 'Hair' },
    { id: 2, name: 'Styling Station 2 (Asif)', status: 'AVAILABLE', service: '', type: 'Styling' },
    { id: 3, name: 'Treatment Chair 3 (Maya)', status: 'In service', service: 'Hair Highlight', type: 'Treatment' },
  ]);

  // Toggle Live Stations between AVAILABLE and in service
  const handleToggleStation = (id: number) => {
    setLiveStations(prev => prev.map(st => {
      if (st.id === id) {
        const isAvail = st.status === 'AVAILABLE';
        const nextStatus = isAvail ? 'In service' : 'AVAILABLE';
        const randomServices = ['Classic Facial', 'Bridal Glow Spa', 'Luxury Hair Cut', 'Balayage Color'];
        const nextService = isAvail ? randomServices[Math.floor(Math.random() * randomServices.length)] : '';
        
        triggerHudToast(
          `${st.name} is now ${nextStatus === 'AVAILABLE' ? 'free and AVAILABLE!' : `occupied for ${nextService}.`}`,
          isAvail ? 'info' : 'success'
        );

        return {
          ...st,
          status: nextStatus,
          service: nextService
        };
      }
      return st;
    }));
  };

  // Overview Customer filter segment state
  const [activeSegmentFilter, setActiveSegmentFilter] = useState<'ALL' | 'ELITE' | 'OCCASIONAL'>('ALL');

  // Overview Recent visits table representation (stateful)
  const [recentVisits, setRecentVisits] = useState([
    { id: 1, name: 'Arjun Singh', service: 'Hydra facial', amount: 4000, status: 'Paid', tier: 'Elite' },
    { id: 2, name: 'Priya Sharma', service: 'Hair Highlights', amount: 3230, status: 'Paid', tier: 'Elite' },
    { id: 3, name: 'Ishita Verma', service: 'Manicure Luxury', amount: 1500, status: 'Pending', tier: 'Occasional' },
    { id: 4, name: 'Bhavya Rao', service: 'Classic Facial', amount: 2500, status: 'Paid', tier: 'Occasional' },
    { id: 5, name: 'Reema Sen', service: 'Bridal Glow Spa', amount: 7500, status: 'Pending', tier: 'Elite' },
  ]);

  // Toggle a recent visit paid status
  const handleTogglePaymentStatus = (id: number) => {
    setRecentVisits(prev => prev.map(v => {
      if (v.id === id) {
        const nextStatus = v.status === 'Paid' ? 'Pending' : 'Paid';
        triggerHudToast(
          `Payment for ${v.name} marked as ${nextStatus.toUpperCase()}`,
          nextStatus === 'Paid' ? 'success' : 'warn'
        );
        return { ...v, status: nextStatus };
      }
      return v;
    }));
  };

  // State for appointments book
  const [newCustName, setNewCustName] = useState('');
  const [newCustService, setNewCustService] = useState('Classic Facial');
  const [newCustStylist, setNewCustStylist] = useState('Raima');
  const [appointments, setAppointments] = useState([
    { id: 1, name: 'Shruu Sen', service: 'Hydra Facial', stylist: 'Raima', time: 'Today 05:15 pm', status: 'BOOKED' },
    { id: 2, name: 'Priya Khan', service: 'Hair Coloring', stylist: 'Asif', time: 'Yesterday 06:20 pm', status: 'COMPLETED' },
    { id: 3, name: 'Sneha Gupta', service: 'Eyebrow Threading', stylist: 'Rahul', time: 'Yesterday 06:25 pm', status: 'COMPLETED' },
    { id: 4, name: 'Ashok Sharma', service: 'Full Grooming', stylist: 'Asif', time: '2 Days Ago 06:13 pm', status: 'PENDING' },
  ]);

  // Handle mock appointment booking
  const handleAddAppointment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCustName.trim()) {
      triggerHudToast('Please specify a client name.', 'warn');
      return;
    }
    const nextItem = {
      id: Date.now(),
      name: newCustName.trim(),
      service: newCustService,
      stylist: newCustStylist,
      time: 'In 30 Minutes',
      status: 'BOOKED',
    };
    setAppointments([nextItem, ...appointments]);
    triggerHudToast(`New slot booked for ${newCustName.trim()} with ${newCustStylist}!`, 'success');
    setNewCustName('');
  };

  // Cycle appointment status
  const cycleAppointmentStatus = (id: number) => {
    setAppointments(prev => prev.map(ap => {
      if (ap.id === id) {
        let nextStatus = 'BOOKED';
        if (ap.status === 'BOOKED') nextStatus = 'COMPLETED';
        else if (ap.status === 'COMPLETED') nextStatus = 'PENDING';
        else nextStatus = 'BOOKED';

        triggerHudToast(`Appointment status for ${ap.name} updated to ${nextStatus}`, 'info');
        return { ...ap, status: nextStatus };
      }
      return ap;
    }));
  };

  // Remove appointment
  const handleRemoveAppointment = (id: number, name: string) => {
    setAppointments(prev => prev.filter(ap => ap.id !== id));
    triggerHudToast(`Appointment for ${name} removed.`, 'warn');
  };

  // Leads state: selected lead category highlight
  const [activeLeadFilter, setActiveLeadFilter] = useState<'ALL' | 'GOOGLE' | 'INSTAGRAM' | 'WHATSAPP' | 'WALKIN'>('ALL');
  const leadPipeline = [
    { name: 'Bhavya Rao', source: 'INSTAGRAM', sourceLabel: 'Instagram Bio Ad', date: 'Just now', designClass: 'text-pink-400 bg-pink-950/40 border-pink-500/20' },
    { name: 'Reema Sen', source: 'GOOGLE', sourceLabel: 'Google local maps', date: '1 hour ago', designClass: 'text-[#C9A96E] bg-gold-950 border-gold-300/20' },
    { name: 'Divya Dutta', source: 'WHATSAPP', sourceLabel: 'WhatsApp Direct Campaign', date: '4 hours ago', designClass: 'text-green-400 bg-green-950/40 border-green-500/20' },
    { name: 'Simran Jolly', source: 'GOOGLE', sourceLabel: 'Google Search Link', date: 'Yesterday', designClass: 'text-[#C9A96E] bg-gold-950 border-gold-300/20' },
    { name: 'Amrita Pritam', source: 'WALKIN', sourceLabel: 'Referral Walk-In', date: '2 Days Ago', designClass: 'text-purple-400 bg-purple-950/40 border-purple-500/20' },
  ];

  // Loyalty states
  const [msgDiscount, setMsgDiscount] = useState(15);
  const [customMsg, setCustomMsg] = useState('Hey Shruu, we miss you at BeautyGlam! Book any hair highlight or organic body spa session and receive an exclusive 15% discount as a VIP. Redeem: bglam.io/shruu');
  const [broadcastStep, setBroadcastStep] = useState<'idle' | 'preparing' | 'sending' | 'completed'>('idle');

  // Automatically update the message template when the slider changes
  useEffect(() => {
    setCustomMsg(`Hey Shruu, we miss you at BeautyGlam! Book any hair highlight or organic body spa session and receive an exclusive ${msgDiscount}% discount as a VIP. Redeem: bglam.io/shruu`);
  }, [msgDiscount]);

  const handleBroadcastTrigger = () => {
    if (broadcastStep !== 'idle') return;
    setBroadcastStep('preparing');
    setTimeout(() => {
      setBroadcastStep('sending');
      setTimeout(() => {
        setBroadcastStep('completed');
        triggerHudToast(`Successfully sent personalized WhatsApp campaign to Shruu Sen!`, 'success');
      }, 1400);
    }, 1000);
  };

  const handleResetBroadcast = () => {
    setBroadcastStep('idle');
  };

  // Platform Integrations state
  const [integrations, setIntegrations] = useState([
    { id: 'google', name: 'Google Business Profile', desc: 'Sync reviews, listings & map cards.', status: 'Connected', badge: 'Active', isLoading: false },
    { id: 'whatsapp', name: 'WhatsApp Business API', desc: 'Auto-send booking alerts & bills.', status: 'Connected', badge: 'Active', isLoading: false },
    { id: 'meta', name: 'Meta Business Manager', desc: 'Track booking attribution on Ads.', status: 'Disconnected', badge: 'Paused', isLoading: false },
    { id: 'instagram', name: 'Instagram Shop Sync', desc: 'Book direct from bio and messages.', status: 'Connected', badge: 'Active', isLoading: false },
  ]);

  const toggleConnection = (id: string, name: string) => {
    // Show quick loading spinner animation for realism
    setIntegrations(prev => prev.map(item => {
      if (item.id === id) {
        return { ...item, isLoading: true };
      }
      return item;
    }));

    setTimeout(() => {
      setIntegrations(prev => prev.map(item => {
        if (item.id === id) {
          const nextConnected = item.status !== 'Connected';
          triggerHudToast(
            `${name} is now ${nextConnected ? 'CONNECTED' : 'DISCONNECTED'}.`,
            nextConnected ? 'success' : 'warn'
          );
          return {
            ...item,
            status: nextConnected ? 'Connected' : 'Disconnected',
            badge: nextConnected ? 'Active' : 'Paused',
            isLoading: false
          };
        }
        return item;
      }));
    }, 800);
  };

  // Sidebar items definition
  const sidebarItems: { id: DemoTab; label: string; icon: any }[] = [
    { id: 'overview', label: 'Overview Dashboard', icon: BarChart3 },
    { id: 'appointments', label: 'Appointments Book', icon: Calendar },
    { id: 'leads', label: 'Leads Attribution', icon: PieChart },
    { id: 'loyalty', label: 'VIP Loyalty Segments', icon: Users },
    { id: 'integrations', label: 'Platform Integrations', icon: Layers },
  ];

  // Dynamic values linking the calculations together!
  const paidVisitsCount = recentVisits.filter(v => v.status === 'Paid').length;
  const pendingVisitsCount = recentVisits.filter(v => v.status === 'Pending').length;
  const computedRevenue = recentVisits.reduce((acc, curr) => curr.status === 'Paid' ? acc + curr.amount : acc, 300000);
  const computedPending = recentVisits.reduce((acc, curr) => curr.status === 'Pending' ? acc + curr.amount : acc, 15100);

  // Filter lists based on Search bar (Universal per tab query integration)
  const filteredRecentVisits = recentVisits.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.service.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSegment = activeSegmentFilter === 'ALL' || 
                           (activeSegmentFilter === 'ELITE' && item.tier === 'Elite') || 
                           (activeSegmentFilter === 'OCCASIONAL' && item.tier === 'Occasional');
    return matchesSearch && matchesSegment;
  });

  const filteredAppointments = appointments.filter(item => {
    return item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
           item.service.toLowerCase().includes(searchQuery.toLowerCase()) ||
           item.stylist.toLowerCase().includes(searchQuery.toLowerCase());
  });

  const filteredLeads = leadPipeline.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.sourceLabel.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSource = activeLeadFilter === 'ALL' || item.source === activeLeadFilter;
    return matchesSearch && matchesSource;
  });

  return (
    <section id="tour" className="py-24 bg-dark-900 border-t border-dark-800 relative select-none">
      <div className="absolute top-1/4 right-1/4 w-[350px] h-[350px] bg-gold-300/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10 text-left">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <p className="text-xs font-mono text-gold-300 uppercase tracking-[0.25em] inline-flex items-center gap-1.5 justify-center">
            <Sparkles className="w-3.5 h-3.5 animate-pulse" /> LIVE INTERACTIVE CRM PREVIEW
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
            Take a Live Trial Inside BeautyGlam
          </h2>
          <p className="text-dark-300 text-sm sm:text-base font-light">
            No registration or credit card required. Experience first-hand how our state-linked dashboard updates in real-time. Toggle connections, schedule guests, complete salon sessions, or run custom automated campaigns.
          </p>
        </div>

        {/* Dashboard Frame Interface */}
        <div className="bg-dark-950 border border-gold-300/10 rounded-2xl shadow-2xl p-4 sm:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 relative overflow-hidden backdrop-blur-xl">
          
          {/* Visual reflection across the screen frame */}
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/1 to-transparent pointer-events-none z-20" />

          {/* Left tab controls (Mimicking salon dashboard menu bar) */}
          <div className="lg:col-span-3 space-y-4 border-r border-dark-800 lg:pr-6 flex flex-row lg:flex-col overflow-x-auto lg:overflow-x-visible pb-4 lg:pb-0 gap-2 lg:gap-0">
            <div className="hidden lg:block pb-4 mb-2">
              <span className="font-serif text-lg font-bold tracking-wider text-gold-300 uppercase block">
                BeautyGlam
              </span>
              <p className="text-[9px] uppercase tracking-[0.25em] text-gold-200/50 font-mono">
                Luxury Salon CRM v4.2
              </p>
            </div>

            {sidebarItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setSearchQuery('');
                  }}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg text-xs font-medium tracking-wide transition-all duration-300 w-full whitespace-nowrap lg:whitespace-normal group ${
                    activeTab === item.id 
                      ? 'bg-gradient-to-r from-gold-500/15 to-gold-400/5 border-l-2 border-gold-300 text-gold-300 font-semibold' 
                      : 'text-dark-300 hover:text-white hover:bg-dark-800/40 border-l-2 border-transparent'
                  }`}
                >
                  <Icon className={`w-4 h-4 shrink-0 transition-transform duration-300 ${activeTab === item.id ? 'scale-110 text-gold-300' : 'group-hover:scale-105'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}

            <div className="hidden lg:block pt-12 border-t border-dark-800 mt-auto">
              <div className="flex items-center gap-2 px-3 py-2 bg-dark-900 rounded-lg border border-gold-300/5">
                <div id="status-glow" className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse shrink-0" />
                <p className="text-[10px] text-dark-300 font-mono">Cloud Connection Stable</p>
              </div>
            </div>
          </div>

          {/* Right simulated app display viewport */}
          <div className="lg:col-span-9 flex flex-col min-h-[480px] relative">
            
            {/* Live Interactive Notification Toasters inside the CRM Frame */}
            <div className="absolute top-16 right-4 z-40 space-y-2 pointer-events-none max-w-[280px]">
              <AnimatePresence>
                {hudToasts.map((toast) => (
                  <motion.div
                    key={toast.id}
                    initial={{ opacity: 0, y: -20, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                    className={`p-3 rounded-lg border text-xs font-mono shadow-xl relative flex items-start gap-2 ${
                      toast.type === 'success' 
                        ? 'bg-green-950/95 border-green-500/30 text-green-300' 
                        : toast.type === 'warn'
                          ? 'bg-rose-950/95 border-rose-500/30 text-rose-300'
                          : 'bg-dark-900/95 border-gold-300/20 text-gold-200'
                    }`}
                  >
                    <span className="font-bold flex-shrink-0">●</span>
                    <span className="leading-snug">{toast.msg}</span>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Mock Header Search, Alerts, & Global Navigation */}
            <div className="flex items-center justify-between border-b border-dark-800 pb-4 mb-6 gap-4">
              <div className="relative">
                <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-400" />
                <input
                  type="text"
                  placeholder={`Filter active ${activeTab}...`}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-dark-900 border border-dark-800 rounded-lg pl-9 pr-4 py-1.5 text-xs text-white placeholder-dark-400 focus:outline-none focus:border-gold-300/50 w-44 sm:w-60 transition-all font-mono"
                />
              </div>
              
              <div className="flex items-center gap-3 shrink-0">
                <div 
                  role="img" 
                  aria-label="Notifications" 
                  onClick={() => triggerHudToast("Demo alert status: All automated WhatsApp systems fully synced and ready.", "info")}
                  className="p-2 bg-dark-900 rounded-lg border border-dark-800 hover:border-gold-300/20 text-dark-300 hover:text-gold-300 cursor-pointer relative"
                >
                  <Bell className="w-4 h-4" />
                  <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-gold-300 rounded-full animate-ping" />
                </div>
                <div className="flex items-center gap-2 px-2.5 py-1 bg-dark-900 rounded-lg border border-dark-800">
                  <span className="w-5 h-5 rounded-full bg-gradient-to-tr from-gold-500 to-gold-300 p-[1px] flex items-center justify-center font-mono text-[9px] text-dark-950 font-bold">
                    SO
                  </span>
                  <span className="text-[10px] font-mono text-dark-200 hidden sm:inline">Salon Owner</span>
                </div>
              </div>
            </div>

            {/* Simulated Live Viewport Area */}
            <div className="flex-1">
              <AnimatePresence mode="wait">
                
                {/* TAB 1: OVERVIEW */}
                {activeTab === 'overview' && (
                  <motion.div
                    key="overview"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="space-y-6"
                  >
                    {/* Top Stats Trio linked dynamically to state */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="bg-dark-900 p-4 rounded-xl border border-gold-300/10 hover:border-gold-300/20 transition-colors">
                        <p className="text-[10px] font-mono text-dark-400 uppercase tracking-wider">Revenue Collected</p>
                        <h4 className="font-serif text-2xl font-bold text-gold-300 mt-1">₹{computedRevenue.toLocaleString('en-IN')}</h4>
                        <div className="text-[9px] text-green-400 font-mono mt-1 flex items-center gap-1 uppercase">
                          <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                          ↑ {paidVisitsCount} Paid visits this week
                        </div>
                      </div>
                      
                      <div className="bg-dark-900 p-4 rounded-xl border border-gold-300/10 hover:border-gold-300/20 transition-colors">
                        <p className="text-[10px] font-mono text-dark-400 uppercase tracking-wider">Active Repeat Rate</p>
                        <h4 className="font-serif text-2xl font-bold text-gold-300 mt-1">68.2%</h4>
                        <div className="text-[9px] text-[#C9A96E] font-mono mt-1 flex items-center gap-1 uppercase">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                          Loop status: Elite VIP High
                        </div>
                      </div>

                      <div className="bg-dark-900 p-4 rounded-xl border border-gold-300/10 hover:border-gold-300/20 transition-colors">
                        <p className="text-[10px] font-mono text-dark-400 uppercase tracking-wider">Pending Collection</p>
                        <h4 className="font-serif text-2xl font-bold text-rose-400 mt-1">₹{computedPending.toLocaleString('en-IN')}</h4>
                        <div className="text-[9px] text-rose-400 font-mono mt-1 uppercase">
                          {pendingVisitsCount > 0 ? `⚠️ ${pendingVisitsCount} outstanding logs require SMS` : '✓ All accounts fully settled'}
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                      
                      {/* Left: Dynamic interactive tables & station controls (6 cols) */}
                      <div className="md:col-span-6 space-y-4">
                        
                        {/* Live Station Monitors (State-driven & Toggleable!) */}
                        <div className="bg-dark-900 p-4 rounded-xl border border-gold-300/5 text-left">
                          <div className="flex justify-between items-center mb-3">
                            <h5 className="text-[10px] font-mono text-gold-200 uppercase tracking-widest">Live Salon Stations</h5>
                            <span className="text-[8px] text-dark-400 font-mono uppercase">Click rows to toggle chair occupancy</span>
                          </div>
                          
                          <div className="space-y-2">
                            {liveStations.map((station) => (
                              <button
                                key={station.id}
                                onClick={() => handleToggleStation(station.id)}
                                className="w-full flex justify-between items-center bg-dark-950/80 hover:bg-dark-950 p-2.5 rounded border border-white/5 hover:border-gold-300/20 transition-all text-left group"
                              >
                                <div>
                                  <span className="text-xs text-white font-serif tracking-wide block group-hover:text-gold-300 transition-colors">{station.name}</span>
                                  <span className="text-[9px] text-dark-400 font-mono uppercase">{station.type} Module</span>
                                </div>
                                <div className="text-right flex items-center gap-2">
                                  {station.status !== 'AVAILABLE' ? (
                                    <span className="text-[8px] font-mono text-gold-300 bg-gold-950/80 px-2 py-0.5 rounded uppercase border border-gold-300/10 font-semibold group-hover:bg-rose-950/30 group-hover:text-rose-400 group-hover:border-rose-500/20 transition-all">
                                      {station.service} ● OCCUPIED
                                    </span>
                                  ) : (
                                    <span className="text-[8px] font-mono text-green-400 bg-green-950/20 px-2 py-0.5 rounded uppercase border border-green-500/10 font-bold group-hover:bg-gold-950/30 group-hover:text-gold-300 group-hover:border-gold-300/20 transition-all">
                                      AVAILABLE
                                    </span>
                                  )}
                                </div>
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Interactive Customer Segment filter toggles */}
                        <div className="bg-dark-900 p-4 rounded-xl border border-gold-300/10 text-left">
                          <h5 className="text-[10px] font-mono text-gold-200 uppercase mb-3 tracking-widest">Interactive Segment Queries</h5>
                          <div className="grid grid-cols-3 gap-2">
                            {(['ALL', 'ELITE', 'OCCASIONAL'] as const).map((seg) => (
                              <button
                                key={seg}
                                onClick={() => {
                                  setActiveSegmentFilter(seg);
                                  triggerHudToast(`Overview filtered: showing ${seg} client records.`, 'info');
                                }}
                                className={`py-1.5 px-2 rounded font-mono text-[9px] uppercase tracking-wider text-center border transition-all ${
                                  activeSegmentFilter === seg 
                                    ? 'bg-gold-400/25 text-gold-300 border-gold-300/40 font-bold' 
                                    : 'bg-dark-950 border-white/5 hover:border-white/10 text-dark-300'
                                }`}
                              >
                                {seg === 'ALL' ? 'Total (5)' : seg === 'ELITE' ? 'Elite VIP' : 'Occasional'}
                              </button>
                            ))}
                          </div>
                        </div>

                      </div>

                      {/* Right: Beautiful Photo banner with Glassmorphic Overlay (6 cols) */}
                      <div className="md:col-span-6 flex flex-col justify-between">
                        
                        {/* Stateful Recent Visits sub-table inside beautiful widget */}
                        <div className="bg-dark-900/40 p-4 border border-white/5 rounded-xl text-left backdrop-blur flex-1 flex flex-col justify-between">
                          <div>
                            <div className="flex justify-between items-center mb-3 pb-1 border-b border-dark-800">
                              <h5 className="text-[10px] font-mono text-gold-200 uppercase tracking-widest">Interactive Live Billing</h5>
                              <span className="text-[8px] text-dark-400 font-mono uppercase">Click status tags to settle payments</span>
                            </div>
                            
                            <div className="space-y-1.5 overflow-hidden">
                              {filteredRecentVisits.length > 0 ? (
                                filteredRecentVisits.slice(0, 3).map((v) => (
                                  <div key={v.id} className="flex justify-between items-center text-xs font-mono py-1.5 border-b border-dark-900">
                                    <div>
                                      <p className="font-serif text-white font-medium">{v.name}</p>
                                      <span className="text-[9px] text-dark-400 uppercase">{v.service} ({v.tier})</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                      <span className="text-white">₹{v.amount.toLocaleString('en-IN')}</span>
                                      <button 
                                        onClick={() => handleTogglePaymentStatus(v.id)}
                                        className={`text-[8px] px-1.5 py-0.5 rounded cursor-pointer uppercase transition-all font-bold ${
                                          v.status === 'Paid' 
                                            ? 'text-green-400 bg-green-950/40 border border-green-500/20 hover:bg-rose-950/20 hover:text-rose-400 hover:border-rose-500/30' 
                                            : 'text-amber-400 bg-amber-950/40 border border-amber-500/20 hover:bg-green-950/20 hover:text-green-400 hover:border-green-500/30'
                                        }`}
                                      >
                                        {v.status}
                                      </button>
                                    </div>
                                  </div>
                                ))
                              ) : (
                                <p className="text-xs text-dark-400 font-mono text-center py-4">No matching records found.</p>
                              )}
                            </div>
                          </div>

                          <div className="relative overflow-hidden rounded-xl border border-gold-300/10 group h-[140px] mt-4">
                            <img 
                              src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&auto=format&fit=crop&q=80" 
                              alt="Aesthetic beauty treatment front-desk" 
                              className="w-full h-full object-cover filter brightness-[0.7] group-hover:scale-105 transition-transform duration-700"
                              referrerPolicy="no-referrer"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/20 to-transparent" />
                            
                            {/* Decorative Glassmorphic HUD overlay */}
                            <div className="absolute bottom-2.5 left-2.5 right-2.5 bg-dark-950/90 border border-gold-300/20 backdrop-blur-md p-2.5 rounded-lg text-left">
                              <span className="text-[8px] font-mono text-[#C9A96E] uppercase tracking-widest font-bold">
                                FRONT DESK DIGITAL LEDGER
                              </span>
                              <h5 className="font-serif text-xs text-white font-medium">
                                Settle bookings directly for tablets
                              </h5>
                            </div>
                          </div>

                        </div>

                      </div>

                    </div>
                  </motion.div>
                )}

                {/* TAB 2: APPOINTMENTS BOOK */}
                {activeTab === 'appointments' && (
                  <motion.div
                    key="appointments"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="grid grid-cols-1 md:grid-cols-12 gap-6"
                  >
                    {/* Left Panel: Create Appointment Dynamic Form (6 cols) */}
                    <div className="md:col-span-6 bg-dark-900 p-4 rounded-xl border border-gold-300/10 flex flex-col justify-between text-left">
                      <div>
                        <h5 className="text-[10px] font-mono text-gold-200 uppercase tracking-widest mb-3">Create Appointment</h5>
                        <form onSubmit={handleAddAppointment} className="space-y-3">
                          <div>
                            <label className="text-[9px] font-mono text-dark-400 block mb-1">Guest Choice</label>
                            <input 
                              type="text" 
                              required
                              placeholder="e.g. Shraddha Kapoor"
                              value={newCustName}
                              onChange={(e) => setNewCustName(e.target.value)}
                              className="w-full bg-dark-950 border border-dark-800 text-xs text-white rounded p-2 focus:outline-none focus:border-gold-300/40"
                            />
                          </div>
                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <label className="text-[9px] font-mono text-dark-400 block mb-1">Service</label>
                              <select 
                                value={newCustService}
                                onChange={(e) => setNewCustService(e.target.value)}
                                className="w-full bg-dark-950 border border-dark-800 text-xs text-white rounded p-2 focus:outline-none focus:border-gold-300/30"
                              >
                                <option value="Classic Facial">Classic Facial (₹2.5k)</option>
                                <option value="Luxury Hair Cut">Luxury Hair Cut (₹1.5k)</option>
                                <option value="Bridal Glow Spa">Bridal Glow Spa (₹7.5k)</option>
                                <option value="Organic Oil Spa">Organic Oil Spa (₹3k)</option>
                              </select>
                            </div>
                            <div>
                              <label className="text-[9px] font-mono text-dark-400 block mb-1">Stylist Allocation</label>
                              <select 
                                value={newCustStylist}
                                onChange={(e) => setNewCustStylist(e.target.value)}
                                className="w-full bg-dark-950 border border-dark-800 text-xs text-white rounded p-2 focus:outline-none focus:border-gold-300/30"
                              >
                                <option value="Raima">Raima (Expert)</option>
                                <option value="Asif">Asif (Director)</option>
                                <option value="Rahul">Rahul (Master)</option>
                              </select>
                            </div>
                          </div>
                          <button
                            type="submit"
                            className="w-full py-2 bg-gradient-to-r from-gold-500 to-gold-400 hover:from-gold-400 hover:to-gold-300 text-dark-950 font-bold text-[10px] rounded uppercase tracking-widest transition-colors flex items-center justify-center gap-1 mt-1 cursor-pointer"
                          >
                            <Plus className="w-4 h-4" /> Book Appointment
                          </button>
                        </form>
                      </div>

                      {/* Display live state scroll below form */}
                      <div className="mt-4 pt-4 border-t border-dark-800">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-[9px] font-mono text-gold-200 uppercase">Live Queue ({filteredAppointments.length})</span>
                          <span className="text-[8px] text-dark-400 font-mono">Click status badges to cycle</span>
                        </div>
                        <div className="space-y-1.5 max-h-[160px] overflow-y-auto pr-1">
                          {filteredAppointments.map((ap) => (
                            <div key={ap.id} className="bg-dark-950/80 p-2 rounded border border-white/5 flex items-center justify-between text-[11px] font-mono">
                              <div>
                                <span className="text-white block font-serif tracking-wide">{ap.name}</span>
                                <span className="text-[9px] text-dark-400 uppercase">{ap.service} | By {ap.stylist}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <button
                                  onClick={() => cycleAppointmentStatus(ap.id)}
                                  className={`text-[8px] px-1.5 py-0.5 rounded uppercase font-bold transition-all ${
                                    ap.status === 'COMPLETED' 
                                      ? 'text-green-400 bg-green-950/40 border border-green-500/10' 
                                      : ap.status === 'PENDING'
                                        ? 'text-amber-400 bg-amber-950/40 border border-amber-500/10'
                                        : 'text-[#C9A96E] bg-gold-950/30 border border-gold-300/15'
                                  }`}
                                >
                                  {ap.status}
                                </button>
                                <button
                                  onClick={() => handleRemoveAppointment(ap.id, ap.name)}
                                  className="text-dark-400 hover:text-rose-400 p-0.5 rounded transition-all"
                                  title="Cancel Appointment"
                                >
                                  <X className="w-3 h-3" />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Right Panel: Portrait Artwork with assign reaction (6 cols) */}
                    <div className="md:col-span-6 relative overflow-hidden rounded-xl border border-gold-300/20 group h-[290px] md:h-auto min-h-[350px] flex flex-col justify-end">
                      <img 
                        src="https://images.unsplash.com/photo-1562322140-8baeececf3df?w=800&auto=format&fit=crop&q=80" 
                        alt="Luxury salon stylist treatment consulting" 
                        className="absolute inset-0 w-full h-full object-cover filter brightness-[0.7] group-hover:scale-105 transition-transform duration-700"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/20 to-transparent" />
                      
                      {/* Reactive HUD Overlay detailing assigned stylist dynamically on option choice! */}
                      <div className="absolute top-4 left-4 bg-gold-950/95 border border-gold-300/30 px-3.5 py-2 rounded-xl text-left backdrop-blur-md z-30">
                        <span className="text-[8px] font-mono text-[#C9A96E] uppercase font-bold tracking-widest block mb-0.5">
                          ACTIVE STYLIST TRACKER
                        </span>
                        <p className="text-white text-xs font-serif italic">
                          Assigned: {newCustStylist} (Art Expert)
                        </p>
                      </div>

                      <div className="absolute bottom-4 left-4 right-4 bg-dark-950/90 border border-gold-300/20 backdrop-blur-md p-3.5 rounded-lg text-left z-30">
                        <span className="text-[8px] font-mono text-[#C9A96E] uppercase tracking-widest font-bold">
                          SCHEDULER & BOOKINGS PIPELINE
                        </span>
                        <h5 className="font-serif text-sm text-white font-light mt-0.5">
                          Cross-allocation without overlaps
                        </h5>
                        <p className="text-[9px] text-dark-300 mt-1.5">
                          Restricts double-booking with real-time stylist status checking. Adjust selections to inspect live tracker.
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* TAB 3: LEADS ATTRIBUTION */}
                {activeTab === 'leads' && (
                  <motion.div
                    key="leads"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="grid grid-cols-1 md:grid-cols-12 gap-6"
                  >
                    {/* Left: Lead attribution charts (6 cols) */}
                    <div className="md:col-span-6 bg-dark-900 p-4 rounded-xl border border-gold-300/10 text-left flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-center mb-4">
                          <h5 className="text-[10px] font-mono text-gold-200 uppercase tracking-widest">Lead Source Attribution Map</h5>
                          <button 
                            onClick={() => {
                              setActiveLeadFilter('ALL');
                              triggerHudToast("Leads filtered: showing ALL attribution pipelines.", "info");
                            }}
                            className="text-[8px] text-gold-300 hover:text-gold-200 uppercase tracking-wider font-mono font-bold"
                          >
                            Reset Focus / View All
                          </button>
                        </div>

                        <div className="space-y-3.5">
                          <button 
                            onClick={() => {
                              setActiveLeadFilter('GOOGLE');
                              triggerHudToast("Leads filtered: Google Business Map selected.", "success");
                            }}
                            className={`w-full text-left p-1 rounded transition-all block ${activeLeadFilter === 'GOOGLE' ? 'bg-dark-950 ring-1 ring-gold-300/30' : ''}`}
                          >
                            <div className="flex justify-between text-[10px] font-mono text-dark-300 mb-1">
                              <span className="flex items-center gap-1">🗺️ Google My Business Map {activeLeadFilter === 'GOOGLE' && '🎯'}</span>
                              <span className="text-gold-300 font-bold">42%</span>
                            </div>
                            <div className="w-full bg-dark-950 h-2.5 rounded-full overflow-hidden">
                              <div className="bg-gradient-to-r from-gold-500 to-gold-300 h-full w-[42%] transition-all" />
                            </div>
                          </button>

                          <button 
                            onClick={() => {
                              setActiveLeadFilter('INSTAGRAM');
                              triggerHudToast("Leads filtered: Instagram Ad source focused.", "success");
                            }}
                            className={`w-full text-left p-1 rounded transition-all block ${activeLeadFilter === 'INSTAGRAM' ? 'bg-dark-950 ring-1 ring-gold-300/30' : ''}`}
                          >
                            <div className="flex justify-between text-[10px] font-mono text-dark-300 mb-1">
                              <span className="flex items-center gap-1">📸 Meta Instagram Bio {activeLeadFilter === 'INSTAGRAM' && '🎯'}</span>
                              <span className="text-gold-300 font-bold">28%</span>
                            </div>
                            <div className="w-full bg-dark-950 h-2.5 rounded-full overflow-hidden">
                              <div className="bg-gradient-to-r from-orange-400 to-pink-500 h-full w-[28%] transition-all" />
                            </div>
                          </button>

                          <button 
                            onClick={() => {
                              setActiveLeadFilter('WHATSAPP');
                              triggerHudToast("Leads filtered: WhatsApp campaign channels focused.", "success");
                            }}
                            className={`w-full text-left p-1 rounded transition-all block ${activeLeadFilter === 'WHATSAPP' ? 'bg-dark-950 ring-1 ring-gold-300/30' : ''}`}
                          >
                            <div className="flex justify-between text-[10px] font-mono text-dark-300 mb-1">
                              <span className="flex items-center gap-1">💬 WhatsApp Direct Ads {activeLeadFilter === 'WHATSAPP' && '🎯'}</span>
                              <span className="text-gold-300 font-bold">20%</span>
                            </div>
                            <div className="w-full bg-dark-950 h-2.5 rounded-full overflow-hidden">
                              <div className="bg-gradient-to-r from-green-500 to-green-400 h-full w-[20%] transition-all" />
                            </div>
                          </button>

                          <button 
                            onClick={() => {
                              setActiveLeadFilter('WALKIN');
                              triggerHudToast("Leads filtered: Offline walk-ins focused.", "success");
                            }}
                            className={`w-full text-left p-1 rounded transition-all block ${activeLeadFilter === 'WALKIN' ? 'bg-dark-950 ring-1 ring-gold-300/30' : ''}`}
                          >
                            <div className="flex justify-between text-[10px] font-mono text-dark-300 mb-1">
                              <span className="flex items-center gap-1">🚶 Referral / Walk-in walk-ins {activeLeadFilter === 'WALKIN' && '🎯'}</span>
                              <span className="text-zinc-400 font-bold">10%</span>
                            </div>
                            <div className="w-full bg-dark-950 h-2.5 rounded-full overflow-hidden">
                              <div className="bg-[#5c503b] h-full w-[10%] transition-all" />
                            </div>
                          </button>
                        </div>
                      </div>

                      <div className="bg-dark-950 p-3 rounded border border-white/5 mt-4 text-[9px] font-mono text-dark-300 flex justify-between items-center">
                        <span>⚡ Clustered channel: {activeLeadFilter === 'ALL' ? 'Show All Areas' : `Category ${activeLeadFilter}`}</span>
                        <span>Click categories above to filter list below</span>
                      </div>
                    </div>

                    {/* Right: Picture display with lists of filtered lead tracks (6 cols) */}
                    <div className="md:col-span-6 relative overflow-hidden rounded-xl border border-gold-300/20 group min-h-[350px] flex flex-col justify-between p-4 bg-dark-800">
                      
                      {/* Attributed leads sub-list */}
                      <div className="z-30 text-left bg-dark-950/90 border border-white/5 p-4 rounded-xl backdrop-blur-md flex-1 overflow-y-auto max-h-[190px]">
                        <h6 className="text-[10px] font-mono text-[#C9A96E] uppercase mb-2">Lead pipeline matching</h6>
                        <div className="space-y-2">
                          {filteredLeads.map((item, i) => (
                            <div key={i} className="flex justify-between items-center text-xs font-mono py-1 border-b border-dark-900 pb-2">
                              <div>
                                <p className="font-semibold text-white">{item.name}</p>
                                <span className="text-[9px] text-[#C9A96E] uppercase">{item.sourceLabel}</span>
                              </div>
                              <span className="text-[8px] text-dark-400 font-light">{item.date}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Photo banner card */}
                      <div className="relative overflow-hidden rounded-lg border border-white/5 h-[120px] mt-4">
                        <img 
                          src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=80" 
                          alt="Digital marketing analytics laptop view" 
                          className="absolute inset-0 w-full h-full object-cover filter brightness-[0.7] group-hover:scale-105 transition-transform duration-700"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/20 to-transparent" />
                        
                        <div className="absolute top-3 right-3 bg-dark-950/90 border border-green-500/30 px-2.5 py-0.5 rounded-full text-left backdrop-blur-sm z-30">
                          <span className="text-[8px] font-mono text-green-400 uppercase font-bold tracking-widest flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" /> Map Synced
                          </span>
                        </div>

                        <div className="absolute bottom-3 left-3 right-3 bg-dark-950/90 border border-gold-300/10 backdrop-blur-md p-2 rounded-lg text-left z-30">
                          <span className="text-[8px] font-mono text-[#C9A96E] uppercase tracking-widest font-bold block">
                            CAMPAIGN LINK ATTRIBUTION
                          </span>
                          <span className="font-serif text-[11px] text-white font-light">
                            Trace every booking to exact marketing budget spend
                          </span>
                        </div>
                      </div>

                    </div>
                  </motion.div>
                )}

                {/* TAB 4: VIP LOYALTY SEGMENTS */}
                {activeTab === 'loyalty' && (
                  <motion.div
                    key="loyalty"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="grid grid-cols-1 md:grid-cols-12 gap-6"
                  >
                    {/* Left: Loyalty tiers HUD & Campaign Builder (6 cols) */}
                    <div className="md:col-span-6 bg-dark-900 p-4 rounded-xl border border-gold-300/10 text-left flex flex-col justify-between">
                      <div>
                        <h5 className="text-[10px] font-mono text-gold-200 uppercase tracking-widest mb-4">Loyalty Levels & Retention</h5>
                        
                        {/* Discount interactive slider widget */}
                        <div className="bg-dark-950 border border-white/5 p-3 rounded-lg text-left space-y-2 mb-4">
                          <div className="flex justify-between items-center text-[10px] font-mono">
                            <span className="text-[#C9A96E] font-bold">Campaign Discount Level</span>
                            <span className="text-white font-bold bg-gold-950 border border-gold-300/20 px-2 py-0.5 rounded">
                              {msgDiscount}% Off
                            </span>
                          </div>
                          
                          <input 
                            type="range"
                            min="10"
                            max="50"
                            step="5"
                            value={msgDiscount}
                            onChange={(e) => setMsgDiscount(Number(e.target.value))}
                            className="w-full accent-[#C9A96E] h-1.5 bg-dark-900 rounded cursor-pointer mt-1"
                          />
                        </div>

                        {/* Automated Text Broadcast preview */}
                        <div className="space-y-1.5 font-mono text-xs">
                          <span className="text-[9px] text-dark-400 uppercase tracking-wider block">WhatsApp SMS Draft Editor</span>
                          <textarea
                            value={customMsg}
                            onChange={(e) => setCustomMsg(e.target.value)}
                            rows={3}
                            className="w-full bg-dark-950 border border-dark-800 text-[11px] text-white rounded p-2.5 focus:outline-none focus:border-gold-300/30 font-sans leading-relaxed"
                          />
                        </div>
                      </div>

                      {/* Stateful process handler for simulated broadcaster */}
                      <div className="p-3 bg-dark-950/80 rounded border border-white/5 space-y-2.5 mt-4">
                        <div className="flex justify-between items-center text-[10px] font-mono">
                          <span className="font-semibold text-white">Shruu Sen (Elite VIP occupant)</span>
                          <span className="text-[8px] text-amber-500 bg-amber-950 border border-amber-500/10 px-1.5 py-0.5 rounded font-bold">Dormant 45d</span>
                        </div>

                        {broadcastStep === 'idle' && (
                          <button 
                            onClick={handleBroadcastTrigger}
                            className="w-full py-2 bg-gradient-to-r from-gold-500 to-gold-400 hover:from-gold-400 hover:to-gold-300 text-dark-950 text-[10px] font-bold rounded uppercase tracking-wider transition-all flex items-center justify-center gap-1 cursor-pointer"
                          >
                            <Send className="w-3.5 h-3.5" /> Dispatch WhatsApp win-back loop
                          </button>
                        )}

                        {broadcastStep === 'preparing' && (
                          <div className="w-full bg-dark-900 border border-white/5 p-2 rounded-lg text-center">
                            <span className="text-[9px] font-mono text-[#C9A96E] uppercase tracking-widest animate-pulse block mb-1">
                              [1/3] ASSEMBLING TARGET ARRAYS...
                            </span>
                            <div className="w-full bg-dark-950 h-1 rounded-full overflow-hidden">
                              <div className="bg-gold-400 h-full w-[45%] animate-pulse" />
                            </div>
                          </div>
                        )}

                        {broadcastStep === 'sending' && (
                          <div className="w-full bg-dark-900 border border-white/5 p-2 rounded-lg text-center">
                            <span className="text-[9px] font-mono text-green-400 uppercase tracking-widest animate-pulse block mb-1">
                              [2/3] GATEWAY HANDSHAKE SYNCED...
                            </span>
                            <div className="w-full bg-dark-950 h-1 rounded-full overflow-hidden">
                              <div className="bg-green-400 h-full w-[80%] animate-pulse" />
                            </div>
                          </div>
                        )}

                        {broadcastStep === 'completed' && (
                          <div className="w-full bg-green-950/20 border border-green-500/20 p-2 rounded-lg flex items-center justify-between">
                            <span className="text-[9px] font-mono text-green-400 uppercase tracking-widest font-bold flex items-center gap-1.5">
                              <CheckCircle2 className="w-3.5 h-3.5 text-green-400" /> DISPATCH COMPLETED!
                            </span>
                            <button 
                              onClick={handleResetBroadcast}
                              className="text-[8px] font-mono text-white underline tracking-wider uppercase font-bold"
                            >
                              Send Again
                            </button>
                          </div>
                        )}

                      </div>
                    </div>

                    {/* Right: Beautiful luxury spa treatment client portrait with real preview mockup! (6 cols) */}
                    <div className="md:col-span-6 relative overflow-hidden rounded-xl border border-gold-300/20 group h-[290px] md:h-auto min-h-[350px] flex flex-col justify-between p-4 bg-dark-900/50">
                      
                      {/* SMS Chat bubble mockup live preview */}
                      <div className="z-30 text-left max-w-[290px] bg-dark-950/95 border border-white/5 p-3 rounded-2xl shadow-xl backdrop-blur-md self-start relative">
                        <div className="absolute -left-2 top-4 w-0 h-0 border-t-8 border-t-dark-950/95 border-r-8 border-r-transparent border-l-8 border-l-transparent" />
                        <div className="flex items-center gap-1.5 mb-1.5">
                          <Smartphone className="w-3 h-3 text-[#C9A96E]" />
                          <span className="text-[9px] font-mono text-[#C9A96E] uppercase font-bold tracking-widest">
                            WhatsApp Live Preview
                          </span>
                        </div>
                        <p className="text-[10px] text-white leading-normal font-sans pr-2">
                          {customMsg}
                        </p>
                        <span className="text-[8px] font-mono text-dark-400 mt-2 block text-right">
                          Delivering immediately via API
                        </span>
                      </div>

                      <div className="relative overflow-hidden rounded-lg border border-white/5 h-[130px] mt-4">
                        <img 
                          src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&auto=format&fit=crop&q=80" 
                          alt="Luxury spa guest facial treatment" 
                          className="absolute inset-0 w-full h-full object-cover filter brightness-[0.7] group-hover:scale-105 transition-transform duration-700"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/20 to-transparent" />
                        
                        <div className="absolute bottom-3 left-3 right-3 bg-dark-950/90 border border-gold-300/20 backdrop-blur-sm p-2.5 rounded text-left z-30">
                          <span className="text-[8px] font-mono text-[#C9A96E] uppercase tracking-widest font-bold block">
                            ELITE VIP RETENTION LOOPS
                          </span>
                          <span className="font-serif text-[11px] text-white font-light">
                            Trigger highly styled win-backs automatically
                          </span>
                        </div>
                      </div>

                    </div>
                  </motion.div>
                )}

                {/* TAB 5: PLATFORM INTEGRATIONS */}
                {activeTab === 'integrations' && (
                  <motion.div
                    key="integrations"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="grid grid-cols-1 md:grid-cols-12 gap-6"
                  >
                    {/* Left: Integration state controls toggles (6 cols) */}
                    <div className="md:col-span-6 space-y-3">
                      {integrations.map((item) => (
                        <div 
                          key={item.id} 
                          className="bg-dark-900 border border-gold-300/10 hover:border-gold-300/20 p-3.5 rounded-xl flex flex-col justify-between transition-all text-left"
                        >
                          <div className="flex justify-between items-start">
                            <div>
                              <h6 className="text-[10px] font-mono font-bold text-white uppercase">{item.name}</h6>
                              <p className="text-[9px] text-dark-300 font-light mt-0.5 leading-snug">{item.desc}</p>
                            </div>
                            <span className={`text-[8px] px-1.5 py-0.5 font-mono rounded font-bold uppercase border ${
                              item.badge === 'Active' 
                                ? 'text-green-400 bg-green-950/30 border-green-500/20' 
                                : 'text-zinc-400 bg-zinc-900/30 border-zinc-700/20'
                            }`}>
                              {item.badge}
                            </span>
                          </div>
                          
                          <div className="pt-2.5 mt-2.5 border-t border-dark-900 flex items-center justify-between text-[10px] font-mono">
                            <span className={item.status === 'Connected' ? "text-green-400 font-semibold" : "text-dark-400"}>
                              ● {item.status === 'Connected' ? 'SYNCED' : 'INACTIVE'}
                            </span>
                            
                            <button 
                              onClick={() => toggleConnection(item.id, item.name)}
                              disabled={item.isLoading}
                              className={`px-3 py-1 rounded text-[8px] font-extrabold uppercase transition-all tracking-wider shrink-0 cursor-pointer ${
                                item.isLoading 
                                  ? 'bg-dark-950 text-gold-300 border border-gold-300/10 animate-pulse'
                                  : item.status === 'Connected' 
                                    ? 'bg-rose-950/40 text-red-400 border border-red-500/20 hover:bg-red-900/10' 
                                    : 'bg-gold-400 text-dark-950 hover:bg-gold-300'
                              }`}
                            >
                              {item.isLoading ? (
                                <RefreshCw className="w-3 h-3 animate-spin mx-auto" />
                              ) : item.status === 'Connected' ? (
                                'Disconnect'
                              ) : (
                                'Connect Link'
                              )}
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Right: Beautiful high-quality image of cloud comms/technology (6 cols) */}
                    <div className="md:col-span-6 relative overflow-hidden rounded-xl border border-gold-300/20 group h-[290px] md:h-auto min-h-[350px] flex flex-col justify-end">
                      <img 
                        src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop&q=80" 
                        alt="High-speed connected cloud communication layout" 
                        className="absolute inset-0 w-full h-full object-cover filter brightness-[0.7] group-hover:scale-105 transition-transform duration-700"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/20 to-transparent" />
                      
                      <div className="absolute top-4 left-4 bg-dark-950/95 border border-gold-300/30 px-3.5 py-1.5 rounded-full text-left backdrop-blur z-30">
                        <span className="text-[8px] font-mono text-[#C9A96E] uppercase font-bold tracking-widest block">
                          SHARED BROADCAST GATEWAY
                        </span>
                      </div>

                      <div className="absolute bottom-4 left-4 right-4 bg-dark-950/90 border border-gold-300/20 backdrop-blur-md p-3.5 rounded-lg text-left z-30">
                        <span className="text-[8px] font-mono text-[#C9A96E] uppercase tracking-widest font-bold">
                          FEDERATED LEDGER SERVICES
                        </span>
                        <h5 className="font-serif text-sm text-white font-light mt-0.5">
                          Instant platform mapping
                        </h5>
                        <p className="text-[9px] text-dark-300 mt-1.5">
                          Streamline Meta booking pixels, GMB map listings, and WhatsApp secure payment invoices. Adjust indicators to toggle connection endpoints directly.
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Custom interactive notice strip */}
            <div className="mt-8 pt-4 border-t border-dark-800 flex flex-col sm:flex-row items-center justify-between text-xs text-dark-400 gap-3 font-mono">
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-gold-300 animate-ping shrink-0" />
                💡 Touch form items, click state indicators, or change the discount slider to trigger live updates!
              </span>
              <a 
                href="#calculator" 
                className="text-gold-300 hover:text-gold-200 transition-colors uppercase font-bold tracking-wider text-[10px] flex items-center gap-1 group shrink-0"
              >
                Go estimate business ROI next <span className="text-[12px] group-hover:translate-x-1 duration-150 transition-transform">→</span>
              </a>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
