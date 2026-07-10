"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Calendar, 
  MapPin, 
  Clock, 
  Plus, 
  Search, 
  Filter, 
  Copy, 
  Send,
  Sliders,
  Palette
} from "lucide-react";
import { asset } from "@/lib/assets";

export default function WorkflowSection() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    { num: "01", name: "Events", desc: "Define wedding schedule" },
    { num: "02", name: "Guests", desc: "Build guest-event matrix" },
    { num: "03", name: "Design", desc: "Customize invite theme" },
    { num: "04", name: "Share", desc: "Send via WhatsApp & track" },
  ];

  // Simulated events data
  const [events, setEvents] = useState([
    { id: "haldi", name: "Haldi Ceremony", active: true, date: "18 Dec 2025", time: "11:00 AM", venue: "Golden Lawn, Udaipur" },
    { id: "mehendi", name: "Mehendi & Sangeet", active: true, date: "19 Dec 2025", time: "4:00 PM", venue: "The Courtyard, Udaipur" },
    { id: "wedding", name: "The Wedding", active: true, date: "20 Dec 2025", time: "6:00 PM", venue: "The Leela Palace, Udaipur" },
    { id: "reception", name: "Reception Dinner", active: false, date: "21 Dec 2025", time: "7:30 PM", venue: "Grand Ballroom, Udaipur" },
  ]);

  const toggleEvent = (id: string) => {
    setEvents(events.map(ev => ev.id === id ? { ...ev, active: !ev.active } : ev));
  };

  // Guest list simulation
  const guests = [
    { name: "Sharma Family", category: "Family", events: ["Haldi", "Sangeet", "Wedding"], status: "Confirmed (4)", color: "text-emerald-700 bg-emerald-50 border-emerald-100" },
    { name: "Rohit & Riya (Office)", category: "Office", events: ["Wedding"], status: "Sent", color: "text-primary bg-primary/5 border-primary/10" },
    { name: "Dev & Priya (College)", category: "Friends", events: ["Sangeet", "Wedding"], status: "Opened", color: "text-blue-700 bg-blue-50 border-blue-100" },
    { name: "Kapoor Family", category: "Family", events: ["Haldi", "Sangeet", "Wedding", "Reception"], status: "Confirmed (5)", color: "text-emerald-700 bg-emerald-50 border-emerald-100" },
  ];

  // Theme customizer state
  const [selectedTheme, setSelectedTheme] = useState("royal");
  const themes = [
    { id: "royal", name: "Royal Heritage", primary: "#5B112B", bg: "#FCF9F3", desc: "Deep burgundy & ivory" },
    { id: "marigold", name: "Marigold Minimalist", primary: "#D97706", bg: "#FFFDF5", desc: "Warm yellow & saffron" },
    { id: "emerald", name: "Emerald Royale", primary: "#064E3B", bg: "#F4FDF7", desc: "Rich emerald & gold accents" },
  ];

  return (
    <section id="how-it-works" className="py-16 lg:py-24 bg-blush-light/30 border-t border-b border-border-warm/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <span className="font-handwritten text-xl text-primary font-semibold mb-2 block">Step-by-Step Flow</span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal mb-4 leading-tight">
            From guest list to sent invite. One simple flow.
          </h2>
          <p className="text-sm sm:text-base text-charcoal/70 max-w-lg mx-auto">
            Add your events, organize your guests, choose a beautiful design, and start sharing.
          </p>
        </div>

        {/* Step Navigation Tabs */}
        <div className="flex justify-between items-center max-w-4xl mx-auto mb-10 overflow-x-auto gap-4 pb-2 scrollbar-none">
          {steps.map((step, idx) => (
            <button
              key={step.name}
              onClick={() => setActiveStep(idx)}
              className={`flex-1 min-w-[150px] p-4 rounded-xl border text-left transition-all duration-300 ${
                activeStep === idx 
                  ? "bg-primary border-primary text-white shadow-warm" 
                  : "bg-white border-border-warm text-charcoal hover:border-border-active hover:bg-[#FCF9F3]/40"
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className={`text-[10px] uppercase font-bold tracking-wider ${activeStep === idx ? "text-white/70" : "text-charcoal/40"}`}>
                  {step.num}
                </span>
                {idx < activeStep && (
                  <span className="h-4.5 w-4.5 rounded-full bg-white/20 flex items-center justify-center text-[10px] text-white">✓</span>
                )}
              </div>
              <p className="font-bold text-sm">{step.name}</p>
              <p className={`text-[10px] mt-0.5 ${activeStep === idx ? "text-white/80" : "text-charcoal/50"}`}>{step.desc}</p>
            </button>
          ))}
        </div>

        {/* Browser Mockup Container */}
        <div className="max-w-5xl mx-auto bg-white border border-border-warm rounded-[24px] shadow-warm-lg overflow-hidden flex flex-col h-[520px] sm:h-[580px]">
          
          {/* Browser Header Bar */}
          <div className="h-12 border-b border-border-warm bg-[#FAF6F0]/40 flex items-center justify-between px-4 shrink-0">
            {/* Window Dots */}
            <div className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-full bg-red-400"></span>
              <span className="h-3 w-3 rounded-full bg-amber-400"></span>
              <span className="h-3 w-3 rounded-full bg-emerald-400"></span>
            </div>
            
            {/* Address Bar */}
            <div className="bg-white border border-border-warm text-[10px] font-medium text-charcoal/50 rounded-full px-8 py-1 max-w-sm w-full text-center truncate">
              invitee.app/wedding/karan-ananya/setup
            </div>
            
            {/* Dummy Menu */}
            <div className="w-12"></div>
          </div>

          {/* Browser Workspace Content (Interactive States) */}
          <div className="flex-1 overflow-hidden relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="w-full h-full p-4 sm:p-6"
              >
                
                {/* STEP 1: EVENTS */}
                {activeStep === 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-full overflow-y-auto">
                    {/* Left: Event Toggles & list */}
                    <div className="md:col-span-7 flex flex-col gap-4">
                      <h3 className="font-serif text-lg font-bold text-charcoal flex items-center gap-2">
                        Configure Your Events
                        <span className="text-[10px] font-sans font-semibold bg-primary/5 text-primary border border-primary/20 px-2 py-0.5 rounded-full">
                          3 Toggled On
                        </span>
                      </h3>
                      
                      <div className="flex flex-col gap-3">
                        {events.map((ev) => (
                          <div 
                            key={ev.id} 
                            className={`border rounded-xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors ${
                              ev.active ? "border-primary/30 bg-primary/[0.01]" : "border-border-warm bg-gray-50/30 opacity-70"
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <input
                                type="checkbox"
                                checked={ev.active}
                                onChange={() => toggleEvent(ev.id)}
                                className="h-4.5 w-4.5 rounded border-border-warm text-primary focus:ring-primary cursor-pointer accent-primary"
                              />
                              <div>
                                <p className="font-bold text-sm text-charcoal">{ev.name}</p>
                                <div className="flex flex-wrap gap-x-3 gap-y-1 text-[10.5px] text-charcoal/50 mt-1">
                                  <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {ev.date}</span>
                                  <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {ev.time}</span>
                                </div>
                              </div>
                            </div>
                            
                            {ev.active && (
                              <span className="inline-flex items-center gap-1 text-[10px] font-medium text-charcoal/55 bg-blush px-2 py-1 rounded-md max-w-max">
                                <MapPin className="h-2.5 w-2.5" />
                                {ev.venue.split(",")[0]}
                              </span>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    {/* Right: Detailed Event Form Preview */}
                    <div className="md:col-span-5 border border-border-warm bg-[#FAF6F0]/20 rounded-2xl p-4 flex flex-col justify-between h-full">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between border-b border-border-warm/60 pb-3">
                          <span className="text-xs uppercase font-bold text-charcoal/40">Event Details Form</span>
                          <span className="text-xs font-semibold text-primary">Edit mode</span>
                        </div>
                        
                        <div className="space-y-3 text-xs">
                          <div>
                            <label className="block text-charcoal/50 font-bold mb-1 uppercase tracking-wider text-[9px]">Event Name</label>
                            <input type="text" readOnly value="The Wedding" className="w-full border border-border-warm bg-white rounded-lg p-2 font-semibold text-charcoal focus:outline-none" />
                          </div>
                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <label className="block text-charcoal/50 font-bold mb-1 uppercase tracking-wider text-[9px]">Date</label>
                              <input type="text" readOnly value="20 Dec 2025" className="w-full border border-border-warm bg-white rounded-lg p-2 font-semibold text-charcoal focus:outline-none" />
                            </div>
                            <div>
                              <label className="block text-charcoal/50 font-bold mb-1 uppercase tracking-wider text-[9px]">Time</label>
                              <input type="text" readOnly value="6:00 PM" className="w-full border border-border-warm bg-white rounded-lg p-2 font-semibold text-charcoal focus:outline-none" />
                            </div>
                          </div>
                          <div>
                            <label className="block text-charcoal/50 font-bold mb-1 uppercase tracking-wider text-[9px]">Venue Location</label>
                            <textarea readOnly rows={2} className="w-full border border-border-warm bg-white rounded-lg p-2 font-semibold text-charcoal focus:outline-none resize-none">The Leela Palace, Outer Ring Road, Lake Pichola, Udaipur, Rajasthan</textarea>
                          </div>
                        </div>
                      </div>
                      
                      <button className="w-full py-2.5 bg-primary text-white text-xs font-bold rounded-lg hover:bg-primary-dark transition-all duration-300 mt-4">
                        Save Events & Continue
                      </button>
                    </div>
                  </div>
                )}

                {/* STEP 2: GUESTS */}
                {activeStep === 1 && (
                  <div className="flex flex-col h-full gap-4 overflow-hidden">
                    {/* Filter row */}
                    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-warm/60 pb-3 shrink-0">
                      <div className="flex items-center gap-2">
                        <div className="relative">
                          <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-charcoal/40" />
                          <input 
                            type="text" 
                            placeholder="Search guests..." 
                            className="pl-8 pr-3 py-1.5 border border-border-warm rounded-full text-xs w-[180px] focus:outline-none focus:border-border-active bg-white"
                          />
                        </div>
                        
                        <div className="hidden sm:flex items-center gap-1.5 border border-border-warm rounded-full px-3 py-1.5 text-xs text-charcoal/50 bg-[#FCF9F3]/30">
                          <Filter className="h-3 w-3" />
                          <span>All Categories</span>
                        </div>
                      </div>
                      
                      <button className="bg-primary text-white px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1 hover:bg-primary-dark shadow-warm-sm transition-all">
                        <Plus className="h-3.5 w-3.5" /> Add Guest Group
                      </button>
                    </div>

                    {/* Guest grid layout representing matrix setup */}
                    <div className="flex-1 overflow-y-auto border border-border-warm rounded-xl bg-[#FCF9F3]/30">
                      <table className="w-full text-xs text-left border-collapse">
                        <thead>
                          <tr className="bg-[#FAF6F0]/60 border-b border-border-warm font-bold text-charcoal/50 uppercase tracking-wider text-[9.5px]">
                            <th className="p-3">Guest / Group Name</th>
                            <th className="p-3">Category</th>
                            <th className="p-3">Invited Events</th>
                            <th className="p-3 text-right">Invite Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {guests.map((g, i) => (
                            <tr key={i} className="border-b border-border-warm/40 last:border-0 hover:bg-white/40 transition-colors">
                              <td className="p-3 font-bold text-charcoal">{g.name}</td>
                              <td className="p-3 text-charcoal/60">
                                <span className="px-2 py-0.5 bg-white border border-border-warm rounded-full text-[10px]">
                                  {g.category}
                                </span>
                              </td>
                              <td className="p-3">
                                <div className="flex flex-wrap gap-1">
                                  {g.events.map((ev, idx) => (
                                    <span key={idx} className="bg-primary/5 text-primary border border-primary/10 rounded px-1.5 py-0.5 text-[9px] font-bold">
                                      {ev}
                                    </span>
                                  ))}
                                </div>
                              </td>
                              <td className="p-3 text-right">
                                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${g.color}`}>
                                  {g.status}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* STEP 3: DESIGN */}
                {activeStep === 2 && (
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-full overflow-y-auto">
                    {/* Left Customizer Controls */}
                    <div className="md:col-span-6 flex flex-col gap-5">
                      <h3 className="font-serif text-lg font-bold text-charcoal flex items-center gap-2">
                        Customize Card Style
                      </h3>
                      
                      {/* Theme selector */}
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-wider text-charcoal/50 flex items-center gap-1">
                          <Palette className="h-3 w-3" /> Select Theme Template
                        </label>
                        <div className="flex flex-col gap-2">
                          {themes.map((theme) => (
                            <button
                              key={theme.id}
                              onClick={() => setSelectedTheme(theme.id)}
                              className={`p-3 rounded-xl border text-left flex items-center justify-between transition-all ${
                                selectedTheme === theme.id 
                                  ? "border-primary bg-primary/[0.02]" 
                                  : "border-border-warm hover:border-border-active bg-white"
                              }`}
                            >
                              <div>
                                <p className="text-xs font-bold text-charcoal">{theme.name}</p>
                                <p className="text-[10px] text-charcoal/50 mt-0.5">{theme.desc}</p>
                              </div>
                              <span 
                                className="h-4.5 w-4.5 rounded-full border border-border-warm"
                                style={{ backgroundColor: theme.primary }}
                              />
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Design parameters */}
                      <div className="bg-[#FAF6F0]/20 border border-border-warm rounded-xl p-3 flex flex-col gap-3 text-xs">
                        <div className="flex justify-between items-center border-b border-border-warm/50 pb-2">
                          <span className="font-bold text-charcoal flex items-center gap-1.5"><Sliders className="h-3 w-3" /> Typography & Assets</span>
                          <span className="text-[10px] text-primary hover:underline cursor-pointer">Fonts</span>
                        </div>
                        <div className="grid grid-cols-2 gap-2 text-[10px]">
                          <div className="border border-border-warm rounded p-2 bg-white">
                            <p className="text-charcoal/40 font-bold uppercase text-[8px]">Primary Font</p>
                            <p className="font-serif font-bold text-charcoal mt-0.5">Cormorant Serif</p>
                          </div>
                          <div className="border border-border-warm rounded p-2 bg-white">
                            <p className="text-charcoal/40 font-bold uppercase text-[8px]">Secondary Font</p>
                            <p className="font-sans font-bold text-charcoal mt-0.5">Plus Jakarta</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Right Live Phone Preview */}
                    <div className="md:col-span-6 flex justify-center items-center h-full">
                      <div className="relative w-[190px] h-[330px] rounded-[30px] border-4 border-charcoal/90 bg-white shadow-warm-lg overflow-hidden flex flex-col items-center">
                        {/* Phone Speaker Notch */}
                        <div className="h-4 w-24 bg-charcoal/90 rounded-b-xl absolute top-0 left-1/2 -translate-x-1/2 z-20 flex justify-center">
                          <span className="h-1 w-6 bg-gray-500 rounded-full mt-1.5"></span>
                        </div>
                        
                        {/* Live invite image cover */}
                        <img 
                          src={
                            selectedTheme === "royal" 
                              ? asset("/reception_invite.png") 
                              : selectedTheme === "marigold" 
                              ? asset("/haldi_invite.png") 
                              : asset("/sangeet_invite.png")
                          } 
                          alt="Live theme preview" 
                          className="w-full h-full object-cover relative z-10" 
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* STEP 4: SHARE */}
                {activeStep === 3 && (
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-full overflow-y-auto">
                    {/* Left: Share Console controls */}
                    <div className="md:col-span-7 flex flex-col gap-4">
                      <h3 className="font-serif text-lg font-bold text-charcoal flex items-center gap-2">
                        Share & Track Invites
                      </h3>

                      {/* Selector for active guest */}
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold uppercase tracking-wider text-charcoal/50">Send invite to</label>
                        <select className="w-full border border-border-warm bg-white rounded-lg p-2.5 text-xs font-bold text-charcoal focus:outline-none">
                          <option>Sharma Family (4 guests • Haldi, Sangeet, Wedding)</option>
                          <option>Rohit & Riya (Office) (1 guest • Wedding)</option>
                          <option>Kapoor Family (5 guests • All Events)</option>
                        </select>
                      </div>

                      {/* WhatsApp text generator preview */}
                      <div className="space-y-1 flex-1">
                        <label className="text-[10px] font-bold uppercase tracking-wider text-charcoal/50">WhatsApp Message Draft</label>
                        <div className="border border-border-warm bg-[#E8F8F5] rounded-xl p-3.5 text-xs text-charcoal flex flex-col gap-2 relative h-[140px] overflow-y-auto">
                          <span className="text-[9px] font-bold text-teal-800 absolute top-2 right-3 uppercase">Preview</span>
                          <p className="leading-relaxed text-charcoal mt-2.5">
                            Namaste Sharma Family, 🙏<br />
                            We invite you to join us on the auspicious occasion of the wedding of <strong>Karan & Ananya</strong>. Please view the digital invite card and schedule details using the link below:
                          </p>
                          <p className="text-teal-700 font-bold underline select-all">
                            invitee.app/karan-ananya?g=sharma-family
                          </p>
                        </div>
                      </div>

                      {/* Send Buttons */}
                      <div className="grid grid-cols-2 gap-3 mt-1.5">
                        <button className="py-2.5 border border-border-warm hover:border-border-active bg-white text-charcoal font-bold rounded-lg text-xs flex items-center justify-center gap-2 transition-all active:scale-95 cursor-pointer">
                          <Copy className="h-4 w-4" /> Copy Link
                        </button>
                        <button className="py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-xs flex items-center justify-center gap-2 transition-all shadow-warm-sm active:scale-95 cursor-pointer">
                          <Send className="h-4 w-4" /> Share on WhatsApp
                        </button>
                      </div>
                    </div>

                    {/* Right: Phone preview reflecting finalized link sent */}
                    <div className="md:col-span-5 flex justify-center items-center h-full">
                      <div className="relative w-[190px] h-[330px] rounded-[30px] border-4 border-charcoal/90 bg-white shadow-warm-lg overflow-hidden flex flex-col items-center">
                        {/* Phone Speaker Notch */}
                        <div className="h-4 w-24 bg-charcoal/90 rounded-b-xl absolute top-0 left-1/2 -translate-x-1/2 z-20 flex justify-center">
                          <span className="h-1 w-6 bg-gray-500 rounded-full mt-1.5"></span>
                        </div>
                        
                        {/* Final invite cover layout */}
                        <div className="w-full h-full relative overflow-hidden">
                          <img 
                            src={asset("/wedding_invite.png")} 
                            alt="Final Invitation Preview" 
                            className="w-full h-full object-cover" 
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
