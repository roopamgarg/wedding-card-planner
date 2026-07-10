"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { asset } from "@/lib/assets";
import { 
  Play, 
  ArrowRight, 
  FileSpreadsheet, 
  Users, 
  Calendar, 
  Mail, 
  CheckSquare, 
  Bell, 
  Settings, 
  Lock,
  TrendingUp,
  Heart
} from "lucide-react";

export default function Hero() {
  const pathVariants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: { 
      pathLength: 1, 
      opacity: 0.35,
      transition: { duration: 1.5, ease: "easeInOut" as const, delay: 0.5 } 
    }
  };

  return (
    <section className="relative overflow-x-clip pt-12 pb-20 lg:pt-16 lg:pb-32 px-4 sm:px-6 lg:px-8 w-full max-w-[1440px] mx-auto text-center flex flex-col items-center">
      
      {/* 1. Pill Badge */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF0EE] border border-border-warm px-4 py-1.5 text-xs font-bold text-primary mb-6 shadow-warm-sm"
      >
        <Heart className="h-3.5 w-3.5 fill-current" />
        <span>Made for real weddings. Built for real chaos.</span>
      </motion.div>

      {/* 2. Handwritten Opening Phrase */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="font-handwritten text-4xl sm:text-5xl text-charcoal/90 leading-tight mb-3 tracking-wide"
      >
        500 guests. 5 events. 17 WhatsApp groups.
      </motion.div>

      {/* 3. Title */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold text-primary leading-[1.15] mb-6 max-w-4xl"
      >
        One place to<br />
        <span className="hand-drawn-underline">manage it all.</span>
      </motion.h1>

      {/* Ribbon flourish icon under title */}
      <div className="text-primary/20 text-lg mb-8 select-none">❧ ❦ ❧</div>

      {/* 4. Supporting Copy */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.3 }}
        className="text-base sm:text-lg text-charcoal/70 leading-relaxed max-w-2xl mb-8"
      >
        Create beautiful invitations, decide who’s invited where, send the right invite, and track every RSVP without juggling spreadsheets and family WhatsApp groups.
      </motion.p>

      {/* 5. Centered CTAs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.4 }}
        className="flex flex-wrap justify-center items-center gap-4 mb-16"
      >
        <Link
          href="/signup"
          className="group inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 text-base font-semibold text-white shadow-warm hover:bg-primary-dark transition-all duration-300 active:scale-95"
        >
          Get Started
          <ArrowRight className="h-4.5 w-4.5 transition-transform group-hover:translate-x-1" />
        </Link>
        
        <a
          href="https://calendly.com/hello-viralengine/30min"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-medium text-charcoal/50 hover:text-primary transition-colors"
        >
          Book a demo
        </a>
        
        <a
          href="#how-it-works"
          className="group inline-flex items-center gap-2 px-6 py-4 text-base font-semibold text-charcoal hover:text-primary transition-colors duration-300"
        >
          <span className="flex items-center justify-center h-10 w-10 rounded-full border border-border-warm bg-white text-primary group-hover:bg-blush transition-colors shadow-warm-sm">
            <Play className="h-4.5 w-4.5 fill-current ml-0.5" />
          </span>
          See How It Works
        </a>
      </motion.div>

      {/* 6. Dashboard Mockup & Floating Cards Area */}
      <div className="relative w-full max-w-md sm:max-w-xl md:max-w-2xl lg:max-w-3xl xl:max-w-4xl mx-auto z-10">

        {/* Centralized Breakpoint-Specific Symmetrical SVG connectors */}
        <div className="absolute inset-0 pointer-events-none z-0 hidden lg:block overflow-visible">
          
          {/* ================= 2XL Screens SVG (Dashboard width: 896px) ================= */}
          <svg className="hidden 2xl:block absolute inset-0 overflow-visible w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <marker id="arrow-2xl" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#5B112B" />
              </marker>
            </defs>
            {/* Left Connectors (pointing right) */}
            <motion.path d="M -70,70 Q -20,60 20,70" fill="none" stroke="#5B112B" strokeWidth="1.2" strokeDasharray="3 3" variants={pathVariants} initial="hidden" animate="visible" markerEnd="url(#arrow-2xl)" />
            <motion.path d="M -70,230 Q -20,220 20,230" fill="none" stroke="#5B112B" strokeWidth="1.2" strokeDasharray="3 3" variants={pathVariants} initial="hidden" animate="visible" markerEnd="url(#arrow-2xl)" />
            <motion.path d="M -100,450 C -40,430 -25,330 20,310" fill="none" stroke="#5B112B" strokeWidth="1.2" variants={pathVariants} initial="hidden" animate="visible" markerEnd="url(#arrow-2xl)" />
            
            {/* Right Connectors (pointing left) */}
            <motion.path d="M 966,80 Q 910,70 876,80" fill="none" stroke="#5B112B" strokeWidth="1.2" variants={pathVariants} initial="hidden" animate="visible" markerEnd="url(#arrow-2xl)" />
            <motion.path d="M 976,190 Q 920,200 876,230" fill="none" stroke="#5B112B" strokeWidth="1.2" strokeDasharray="3 3" variants={pathVariants} initial="hidden" animate="visible" markerEnd="url(#arrow-2xl)" />
            <motion.path d="M 996,410 C 940,390 910,360 876,350" fill="none" stroke="#5B112B" strokeWidth="1.2" variants={pathVariants} initial="hidden" animate="visible" markerEnd="url(#arrow-2xl)" />
          </svg>

          {/* ================= XL Screens SVG (Dashboard width: 896px) ================= */}
          <svg className="hidden xl:block 2xl:hidden absolute inset-0 overflow-visible w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <marker id="arrow-xl" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#5B112B" />
              </marker>
            </defs>
            {/* Left Connectors (pointing right) */}
            <motion.path d="M -10,70 Q 10,65 20,70" fill="none" stroke="#5B112B" strokeWidth="1.2" strokeDasharray="3 3" variants={pathVariants} initial="hidden" animate="visible" markerEnd="url(#arrow-xl)" />
            <motion.path d="M -10,230 Q 10,225 20,230" fill="none" stroke="#5B112B" strokeWidth="1.2" strokeDasharray="3 3" variants={pathVariants} initial="hidden" animate="visible" markerEnd="url(#arrow-xl)" />
            <motion.path d="M -40,450 C -10,430 5,335 20,310" fill="none" stroke="#5B112B" strokeWidth="1.2" variants={pathVariants} initial="hidden" animate="visible" markerEnd="url(#arrow-xl)" />
            
            {/* Right Connectors (pointing left) */}
            <motion.path d="M 906,80 Q 885,75 876,80" fill="none" stroke="#5B112B" strokeWidth="1.2" variants={pathVariants} initial="hidden" animate="visible" markerEnd="url(#arrow-xl)" />
            <motion.path d="M 916,190 Q 890,205 876,230" fill="none" stroke="#5B112B" strokeWidth="1.2" strokeDasharray="3 3" variants={pathVariants} initial="hidden" animate="visible" markerEnd="url(#arrow-xl)" />
            <motion.path d="M 936,410 C 900,390 890,365 876,350" fill="none" stroke="#5B112B" strokeWidth="1.2" variants={pathVariants} initial="hidden" animate="visible" markerEnd="url(#arrow-xl)" />
          </svg>

          {/* ================= LG Screens SVG (Dashboard width: 768px) ================= */}
          <svg className="hidden lg:block xl:hidden absolute inset-0 overflow-visible w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <marker id="arrow-lg" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#5B112B" />
              </marker>
            </defs>
            {/* Left Connectors (pointing right) */}
            <motion.path d="M 60,70 Q 40,65 20,70" fill="none" stroke="#5B112B" strokeWidth="1.2" strokeDasharray="3 3" variants={pathVariants} initial="hidden" animate="visible" markerEnd="url(#arrow-lg)" />
            <motion.path d="M 70,230 Q 45,225 20,230" fill="none" stroke="#5B112B" strokeWidth="1.2" strokeDasharray="3 3" variants={pathVariants} initial="hidden" animate="visible" markerEnd="url(#arrow-lg)" />
            <motion.path d="M 40,450 C 35,430 28,335 20,310" fill="none" stroke="#5B112B" strokeWidth="1.2" variants={pathVariants} initial="hidden" animate="visible" markerEnd="url(#arrow-lg)" />
            
            {/* Right Connectors (pointing left) */}
            <motion.path d="M 708,80 Q 725,75 748,80" fill="none" stroke="#5B112B" strokeWidth="1.2" variants={pathVariants} initial="hidden" animate="visible" markerEnd="url(#arrow-lg)" />
            <motion.path d="M 708,190 Q 720,205 748,230" fill="none" stroke="#5B112B" strokeWidth="1.2" strokeDasharray="3 3" variants={pathVariants} initial="hidden" animate="visible" markerEnd="url(#arrow-lg)" />
            <motion.path d="M 728,410 C 730,390 735,365 748,350" fill="none" stroke="#5B112B" strokeWidth="1.2" variants={pathVariants} initial="hidden" animate="visible" markerEnd="url(#arrow-lg)" />
          </svg>
          
        </div>

        {/* Symmetrical foliage SVG backgrounds behind dashboard */}
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-between pointer-events-none opacity-10 z-0 overflow-visible">
          {/* Left Leaf illustration */}
          <svg className="w-48 h-64 -translate-x-12 hidden lg:block" viewBox="0 0 100 150" fill="none" stroke="#5B112B" strokeWidth="1.5">
            <path d="M10 130 C30 100 60 70 70 30" />
            <path d="M35 110 C50 100 60 90 70 80" />
            <path d="M45 90 C60 80 70 70 75 55" />
            <path d="M15 125 C25 120 40 120 50 125" />
          </svg>
          {/* Right Leaf illustration */}
          <svg className="w-48 h-64 translate-x-12 scale-x-[-1] hidden lg:block" viewBox="0 0 100 150" fill="none" stroke="#5B112B" strokeWidth="1.5">
            <path d="M10 130 C30 100 60 70 70 30" />
            <path d="M35 110 C50 100 60 90 70 80" />
            <path d="M45 90 C60 80 70 70 75 55" />
            <path d="M15 125 C25 120 40 120 50 125" />
          </svg>
        </div>

        {/* Mobile Mockup Image (Visible on mobile/tablet below md, hidden on md and up) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="block md:hidden w-full max-w-lg mx-auto z-10 rounded-[20px] overflow-hidden border border-border-warm shadow-warm bg-white"
        >
          <img 
            src={asset("/hero_mockup_mobile.png")} 
            alt="Invitee Wedding Dashboard Mockup Preview" 
            className="w-full h-auto object-cover" 
          />
        </motion.div>

        {/* Dashboard Mockup Panel (Centered) - Visible on md and up, hidden on mobile */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="hidden md:flex w-full bg-white border border-border-warm rounded-[24px] shadow-warm-lg overflow-hidden flex-col md:flex-row h-auto md:h-[550px] lg:h-[580px] z-10 relative pb-6 md:pb-0"
        >
          {/* Sidebar Mockup */}
          <div className="w-full md:w-48 bg-[#FAF6F0]/50 border-b md:border-b-0 md:border-r border-border-warm p-4 flex flex-row md:flex-col justify-between md:justify-start gap-1 shrink-0 overflow-x-auto md:overflow-x-visible">
            <div className="flex md:flex-col gap-1 items-center md:items-stretch w-full">
              <div className="hidden md:flex items-center gap-2 px-3 py-4 mb-4">
                <div className="h-6 w-6 rounded-full bg-primary flex items-center justify-center text-white text-[10px] font-bold">I</div>
                <span className="font-serif font-bold text-sm text-primary">Invitee</span>
              </div>
              
              {[
                { name: "Overview", icon: TrendingUp, active: true },
                { name: "Events", icon: Calendar },
                { name: "Guests", icon: Users },
                { name: "Invitations", icon: Mail },
                { name: "RSVPs", icon: CheckSquare },
                { name: "Updates", icon: Bell },
                { name: "Settings", icon: Settings },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.name}
                    className={`flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
                      item.active 
                        ? "bg-primary text-white shadow-warm" 
                        : "text-charcoal/60 hover:bg-blush-light hover:text-primary"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {item.name}
                  </button>
                );
              })}
            </div>
            
            <div className="hidden md:flex items-center gap-2 mt-auto p-2 border-t border-border-warm/60">
              <div className="h-7 w-7 rounded-full bg-primary/10 flex items-center justify-center text-[10px] font-bold text-primary border border-primary/20">
                K&A
              </div>
              <div className="text-[10px] text-left">
                <p className="font-bold text-charcoal">Karan & Ananya</p>
                <p className="text-charcoal/40">20 Dec 2025</p>
              </div>
            </div>
          </div>

          {/* Dashboard Content Mockup */}
          <div className="flex-1 p-4 sm:p-6 md:overflow-y-auto bg-white flex flex-col gap-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { label: "Total Guests", val: "847", sub: "View all guests →", color: "text-primary" },
                { label: "Invited", val: "721", sub: "84% sent", color: "text-charcoal" },
                { label: "Confirmed", val: "489", sub: "58% attending", color: "text-emerald-700" },
                { label: "Awaiting", val: "182", sub: "21% pending", color: "text-amber-600" },
              ].map((stat, i) => (
                <div key={i} className="bg-blush-light/30 border border-border-warm/60 rounded-xl p-3 flex flex-col justify-between shadow-warm-sm text-left">
                  <span className="text-[9px] uppercase font-bold tracking-wider text-charcoal/50 leading-tight">{stat.label}</span>
                  <span className={`text-2xl font-extrabold font-sans tracking-tight ${stat.color} my-1`}>{stat.val}</span>
                  <span className="text-[8.5px] font-medium text-charcoal/45">{stat.sub}</span>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start text-left">
              <div className="md:col-span-7 bg-[#FAF6F0]/20 border border-border-warm/50 rounded-xl p-4 flex flex-col gap-4">
                <h3 className="text-xs font-bold text-charcoal uppercase tracking-wider">Guests by Event</h3>
                <div className="flex flex-col gap-3">
                  {[
                    { name: "All Events", count: 312, total: 312, color: "bg-primary" },
                    { name: "Wedding Only", count: 185, total: 312, color: "bg-primary-light" },
                    { name: "Reception Only", count: 96, total: 312, color: "bg-primary/50" },
                    { name: "Custom", count: 254, total: 312, color: "bg-amber-600/60" },
                  ].map((ev, i) => (
                    <div key={i} className="space-y-1">
                      <div className="flex justify-between text-xs font-medium">
                        <span className="text-charcoal/80">{ev.name}</span>
                        <span className="text-charcoal/50 font-bold">{ev.count} guests</span>
                      </div>
                      <div className="h-2 w-full bg-border-warm rounded-full overflow-hidden">
                        <div className={`h-full rounded-full ${ev.color}`} style={{ width: `${(ev.count / ev.total) * 100}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="md:col-span-5 flex flex-col gap-3">
                <h3 className="text-xs font-bold text-charcoal uppercase tracking-wider">Recent RSVP Activity</h3>
                <div className="flex flex-col gap-2">
                  {[
                    { name: "Sharma Family", status: "Attending", time: "2m ago", style: "bg-emerald-50 text-emerald-700 border-emerald-100" },
                    { name: "Rahul & Priya", status: "Attending", time: "10m ago", style: "bg-emerald-50 text-emerald-700 border-emerald-100" },
                    { name: "Office Team", status: "Opened", time: "1h ago", style: "bg-blue-50 text-blue-700 border-blue-100" },
                    { name: "Verma Family", status: "Attending", time: "2h ago", style: "bg-emerald-50 text-emerald-700 border-emerald-100" },
                  ].map((rsvp, i) => (
                    <div key={i} className="flex justify-between items-center p-2 rounded-lg border border-border-warm bg-[#FCF9F3]/30 text-xs shadow-warm-sm">
                      <div>
                        <p className="font-bold text-charcoal">{rsvp.name}</p>
                        <p className="text-[9px] text-charcoal/40">{rsvp.time}</p>
                      </div>
                      <span className={`px-2 py-0.5 rounded text-[9px] font-bold border ${rsvp.style}`}>
                        {rsvp.status}
                      </span>
                    </div>
                  ))}
                </div>
                <button className="text-[9.5px] font-bold text-primary text-center hover:underline mt-1">View all responses</button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* 7. LEFT SIDE SYMMETRICAL CHAOS CARDS (Responsive Absolute offsets) */}
        <div className="hidden lg:block pointer-events-none">
          
          {/* Chachi note (top left) */}
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[20px] lg:left-[-90px] xl:left-[-160px] 2xl:left-[-220px] bg-[#FFFDE8] border border-amber-200/80 rounded-xl p-3 shadow-warm text-[11px] text-charcoal w-[150px] text-left pointer-events-auto rotate-[-4deg] z-20"
          >
            <div className="font-bold text-amber-800 border-b border-amber-100 pb-1 mb-1 flex justify-between items-center">
              <span>Chachi</span>
              <span className="text-[8px] bg-amber-100 px-1.5 rounded">Note</span>
            </div>
            &ldquo;Beta add these 14 people also - Chachi&rdquo;
          </motion.div>

          {/* Symmetrical Spreadsheet List card (middle left) */}
          <motion.div
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[130px] lg:left-[-100px] xl:left-[-180px] 2xl:left-[-240px] bg-white border border-border-warm rounded-2xl p-4 shadow-warm flex flex-col gap-2.5 w-[170px] text-left pointer-events-auto hover:border-emerald-600 transition-colors z-20"
          >
            {[
              { name: "Mom's Guest List", label: "FINAL.xlsx" },
              { name: "Dad Guest List", label: "FINAL 2.xlsx" },
              { name: "Office Guests.xlsx", label: "" }
            ].map((file, i) => (
              <div key={i} className="flex items-center gap-2 text-xs">
                <FileSpreadsheet className="h-4.5 w-4.5 text-emerald-600 shrink-0" />
                <div className="truncate">
                  <p className="font-bold text-charcoal leading-none truncate">{file.name}</p>
                  {file.label && <p className="text-[9px] text-charcoal/40 mt-0.5 truncate">{file.label}</p>}
                </div>
              </div>
            ))}
            <span className="text-[10px] text-charcoal/40 font-bold border-t border-border-warm/60 pt-2 block text-center">+24 more files</span>
          </motion.div>

          {/* WhatsApp bubble (Kavita Chachi) */}
          <motion.div
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[310px] lg:left-[-90px] xl:left-[-170px] 2xl:left-[-230px] bg-white border border-[#EFE3DF] rounded-xl rounded-tl-none p-3 shadow-warm text-[11px] w-[160px] text-left pointer-events-auto z-20"
          >
            <p className="font-bold text-primary mb-0.5 text-[9.5px]">Kavita Chachi</p>
            <p className="text-charcoal leading-snug">Did we invite Sharma uncle to Sangeet?</p>
            <span className="text-[8px] text-charcoal/30 block text-right mt-0.5">10:23 AM</span>
          </motion.div>

          {/* WhatsApp bubble (Rohit Bhai) */}
          <motion.div
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[400px] lg:left-[-110px] xl:left-[-190px] 2xl:left-[-250px] bg-[#E8F8F5] border border-teal-100 rounded-xl rounded-tl-none p-3 shadow-warm text-[11px] w-[150px] text-left pointer-events-auto z-20"
          >
            <p className="font-bold text-teal-800 mb-0.5 text-[9.5px]">Rohit Bhai</p>
            <p className="text-charcoal leading-snug">Who has sent invites to office people?</p>
            <span className="text-[8px] text-teal-800/40 block text-right mt-0.5 flex justify-end gap-0.5 items-center">
              10:24 AM <span className="text-teal-600 font-bold">✓✓</span>
            </span>
          </motion.div>

        </div>

        {/* 8. RIGHT SIDE SYMMETRICAL CHAOS CARDS (Responsive Absolute offsets) */}
        <div className="hidden lg:block pointer-events-none">
          
          {/* WhatsApp bubble (Manoj) */}
          <motion.div
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 4.9, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[30px] lg:right-[-90px] xl:right-[-160px] 2xl:right-[-220px] bg-white border border-[#EFE3DF] rounded-xl rounded-tr-none p-3 shadow-warm text-[11px] w-[150px] text-left pointer-events-auto z-20"
          >
            <p className="font-bold text-primary mb-0.5 text-[9.5px]">Manoj</p>
            <p className="text-charcoal leading-snug">Venue changed, did everyone get the message?</p>
            <span className="text-[8px] text-charcoal/30 block text-right mt-0.5">10:37 AM</span>
          </motion.div>

          {/* WhatsApp bubble (Papa - green card) */}
          <motion.div
            animate={{ y: [0, 3, 0] }}
            transition={{ duration: 4.1, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[130px] lg:right-[-100px] xl:right-[-180px] 2xl:right-[-240px] bg-[#E8F8F5] border border-teal-100 rounded-xl rounded-tr-none p-3 shadow-warm text-[11px] w-[160px] text-left pointer-events-auto z-20"
          >
            <p className="font-bold text-teal-800 mb-0.5 text-[9.5px]">Papa</p>
            <p className="text-charcoal leading-snug">Beta add these 14 people also 😅</p>
            <span className="text-[8px] text-teal-800/40 block text-right mt-0.5 flex justify-end gap-0.5 items-center">
              10:29 AM <span className="text-teal-600 font-bold">✓✓</span>
            </span>
          </motion.div>

          {/* WhatsApp bubble (Mausi) */}
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[240px] lg:right-[-90px] xl:right-[-170px] 2xl:right-[-230px] bg-white border border-[#EFE3DF] rounded-xl rounded-tr-none p-3 shadow-warm text-[11px] w-[165px] text-left pointer-events-auto z-20"
          >
            <p className="font-bold text-primary mb-0.5 text-[9.5px]">Mausi</p>
            <p className="text-charcoal leading-snug">Send the new invite to the entire family group too!</p>
            <span className="text-[8px] text-charcoal/30 block text-right mt-0.5">10:40 AM</span>
          </motion.div>

          {/* WhatsApp bubble (Nidhi - green card) */}
          <motion.div
            animate={{ y: [0, 3, 0] }}
            transition={{ duration: 3.9, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[360px] lg:right-[-110px] xl:right-[-190px] 2xl:right-[-250px] bg-[#E8F8F5] border border-teal-100 rounded-xl rounded-tr-none p-3 shadow-warm text-[11px] w-[150px] text-left pointer-events-auto z-20"
          >
            <p className="font-bold text-teal-800 mb-0.5 text-[9.5px]">Nidhi</p>
            <p className="text-charcoal leading-snug">What time is the Reception?</p>
            <span className="text-[8px] text-teal-800/40 block text-right mt-0.5 flex justify-end gap-0.5 items-center">
              10:41 AM <span className="text-teal-600 font-bold">✓✓</span>
            </span>
          </motion.div>

        </div>

      </div>

      {/* 9. Secure badge under dashboard */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="flex items-center gap-1.5 justify-center text-xs text-charcoal/45 font-medium mt-6"
      >
        <Lock className="h-3.5 w-3.5" />
        <span>Secure • Private • Only invited guests can view</span>
      </motion.div>


      
    </section>
  );
}
