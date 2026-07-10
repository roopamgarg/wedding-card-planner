"use client";

import { motion } from "framer-motion";
import { Clock } from "lucide-react";
import { asset } from "@/lib/assets";

export default function ChaosSection() {
  const cards = [
    // Card 1: Spreadsheet Degree (Wide)
    {
      id: "card-1",
      num: 1,
      gridClass: "col-span-1 md:col-span-3",
      title: "Inviting people shouldn’t need a spreadsheet degree.",
      description: "Group guests, choose their events, and automatically give everyone the right invitation.",
      visual: (
        <div className="w-full max-w-md bg-white border border-border-warm rounded-2xl p-4 sm:p-5 relative min-h-[180px] flex flex-col justify-center select-none shadow-warm-sm">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border-warm text-charcoal/40 font-bold uppercase tracking-wider text-[8.5px] sm:text-[9px]">
                <th className="pb-2 font-semibold">Name</th>
                <th className="pb-2 font-semibold text-center">Haldi</th>
                <th className="pb-2 font-semibold text-center">Mehendi</th>
                <th className="pb-2 font-semibold text-center">Sangeet</th>
              </tr>
            </thead>
            <tbody>
              {[
                { name: "Kunal", haldi: "✓", mehendi: "✓", sangeet: "✓", haldiColor: "text-rose-900", mehendiColor: "text-rose-900", sangeetColor: "text-rose-900" },
                { name: "Rahul", haldi: "✓", mehendi: "✓", sangeet: "✓", haldiColor: "text-rose-900", mehendiColor: "text-rose-900", sangeetColor: "text-rose-900" },
                { name: "Spoorthi", haldi: "✓", mehendi: "✓", sangeet: "✗", haldiColor: "text-rose-900", mehendiColor: "text-rose-900", sangeetColor: "text-rose-500 font-bold" },
                { name: "Harini (mami)", haldi: "✓", mehendi: "✓", sangeet: "✓", haldiColor: "text-emerald-700", mehendiColor: "text-emerald-700", sangeetColor: "text-rose-900" },
                { name: "Dev", haldi: "✓", mehendi: "✓", sangeet: "✓", haldiColor: "text-rose-900", mehendiColor: "text-rose-900", sangeetColor: "text-emerald-700" },
              ].map((row, i) => (
                <tr key={i} className="border-b border-border-warm/30 last:border-0 text-[11px] sm:text-[11.5px]">
                  <td className="py-1.5 font-bold text-charcoal/90 truncate max-w-[120px] font-sans">{row.name}</td>
                  <td className="py-1.5 text-center font-bold">
                    <span className={row.haldiColor}>{row.haldi}</span>
                  </td>
                  <td className="py-1.5 text-center font-bold">
                    <span className={row.mehendiColor}>{row.mehendi}</span>
                  </td>
                  <td className="py-1.5 text-center font-bold">
                    <span className={row.sangeetColor}>{row.sangeet}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          {/* Handwriting annotations with better spacing */}
          <span className="absolute bottom-2.5 left-24 font-handwritten text-[12.5px] text-red-500/80 -rotate-3">
            duplicate?
          </span>
          
          <div className="absolute bottom-1 right-3 flex items-center gap-1 font-handwritten text-[12px] text-charcoal/70">
            {/* Curved arrow pointing to Dev */}
            <svg className="w-5.5 h-5.5 text-charcoal/40 -rotate-12" fill="none" stroke="currentColor" strokeWidth="1.2">
              <path d="M 18,3 Q 9,9 1,14" />
              <path d="M 1,9 L 1,14 L 6,14" />
            </svg>
            <span className="leading-none mt-1">who is coming?</span>
          </div>
        </div>
      ),
    },
    // Card 2: Invitation Pipeline (Wide)
    {
      id: "card-2",
      num: 2,
      gridClass: "col-span-1 md:col-span-3",
      title: "Wait... who’s actually been invited?",
      description: "Track every invite in real time and know exactly who’s responded and who needs a nudge.",
      visual: (
        <div className="w-full max-w-sm flex flex-col gap-3 min-h-[180px] justify-center select-none">
          {[
            { label: "Not Invited", val: "126", color: "text-[#D97706] bg-[#FAF3E5] border-amber-100", dot: "bg-[#D97706]" },
            { label: "Sent", val: "721", color: "text-[#5B112B] bg-[#FAF0EE] border-red-100", dot: "bg-[#5B112B]" },
            { label: "Opened", val: "312", color: "text-[#2563EB] bg-[#EEF2FF] border-blue-100", dot: "bg-[#2563EB]" },
            { label: "Responded", val: "489", color: "text-[#059669] bg-[#ECFDF5] border-emerald-100", dot: "bg-[#059669]" },
          ].map((item, i) => (
            <div key={i} className="flex justify-between items-center bg-white border border-border-warm/50 px-4 py-2.5 rounded-xl text-xs shadow-warm-sm">
              <div className="flex items-center gap-2.5">
                <span className={`h-2.5 w-2.5 rounded-full ${item.dot}`} />
                <span className="font-bold text-charcoal/70">{item.label}</span>
              </div>
              <span className={`px-2.5 py-0.5 rounded-lg font-bold border text-[11.5px] ${item.color}`}>
                {item.val}
              </span>
            </div>
          ))}
        </div>
      ),
    },
    // Card 3: Plans changed (Normal)
    {
      id: "card-3",
      num: 3,
      gridClass: "col-span-1 md:col-span-3 lg:col-span-2",
      title: "Plans changed. Again.",
      description: "Change details once and instantly update the right people—no more forwarding messages.",
      visual: (
        <div className="w-full relative min-h-[180px] flex flex-col justify-center items-center select-none">
          
          {/* Faint hand-drawn paper airplanes */}
          <div className="absolute top-2 right-4 text-primary/25 rotate-12">
            <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
              <path d="M22 2L11 13M22 2L15 22L11 13M22 2L2 9L11 13" />
            </svg>
          </div>
          
          <div className="absolute bottom-4 left-3 text-primary/20 -rotate-12 scale-75">
            <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
              <path d="M22 2L11 13M22 2L15 22L11 13M22 2L2 9L11 13" />
            </svg>
          </div>

          <div className="bg-white border border-[#EFE3DF] rounded-2xl p-4 shadow-warm-sm text-center w-[170px] flex flex-col items-center gap-2">
            {/* Red Alert icon */}
            <div className="h-7 w-7 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center border border-rose-100">
              <Clock className="h-4 w-4" />
            </div>
            
            <div>
              <p className="text-[11px] font-bold text-charcoal leading-snug">Sangeet venue changed</p>
              <p className="text-[9px] text-charcoal/45 mt-0.5">186 guests affected</p>
            </div>
            
            <button className="w-full py-2 bg-primary text-white text-[9px] font-bold rounded-lg hover:bg-primary-dark transition-all duration-300">
              Send update to affected guests
            </button>
          </div>
        </div>
      ),
    },
    // Card 4: Different invitations (Normal)
    {
      id: "card-4",
      num: 4,
      gridClass: "col-span-1 md:col-span-3 lg:col-span-2",
      title: "One wedding. Different invitations.",
      description: "The right invite, for the right guest. Automatically.",
      visual: (
        <div className="w-full flex justify-center items-end gap-3 min-h-[180px] pb-2 select-none">
          {[
            { 
              label: "Close Family", 
              events: [
                { name: "Haldi", checked: true },
                { name: "Mehendi", checked: true },
                { name: "Sangeet", checked: true },
                { name: "Wedding", checked: true },
                { name: "Reception", checked: true }
              ], 
              bg: "bg-[#FCFAF8] border-[#EAD2C9]",
              accentColor: "border-[#B59458]/35",
              titleColor: "text-rose-950"
            },
            { 
              label: "Friends", 
              events: [
                { name: "Haldi", checked: false },
                { name: "Mehendi", checked: true },
                { name: "Sangeet", checked: true },
                { name: "Wedding", checked: true },
                { name: "Reception", checked: true }
              ], 
              bg: "bg-[#FCF5F5] border-rose-100",
              accentColor: "border-rose-300/20",
              titleColor: "text-rose-900"
            },
            { 
              label: "Office", 
              events: [
                { name: "Haldi", checked: false },
                { name: "Mehendi", checked: false },
                { name: "Sangeet", checked: false },
                { name: "Wedding", checked: true },
                { name: "Reception", checked: true }
              ], 
              bg: "bg-[#F5FAF6] border-emerald-100",
              accentColor: "border-emerald-800/10",
              titleColor: "text-emerald-950"
            }
          ].map((phone, i) => (
            <div key={i} className="flex flex-col items-center flex-1 max-w-[84px]">
              {/* Group Label above phone */}
              <span className="text-[8.5px] font-bold text-charcoal/70 mb-1.5 tracking-tight truncate w-full text-center">
                {phone.label}
              </span>
              
              {/* Phone Frame */}
              <div className="w-full h-[142px] rounded-[18px] border-[3.5px] border-charcoal/90 overflow-hidden shadow-warm bg-white flex flex-col relative">
                {/* Mini Speaker Notch */}
                <div className="h-1.5 w-7.5 bg-charcoal/90 rounded-b-md absolute top-0 left-1/2 -translate-x-1/2 z-20" />
                
                {/* Phone Screen invite content */}
                <div className={`w-full h-full flex flex-col justify-between p-1.5 pt-4 ${phone.bg} border rounded-[14px] text-[5.5px]`}>
                  {/* Decorative Arch line */}
                  <div className={`absolute inset-[3px] border rounded-[11px] pointer-events-none opacity-45 ${phone.accentColor}`} />
                  
                  {/* Couple Title */}
                  <span className={`font-serif font-bold text-center leading-none text-[7px] block ${phone.titleColor} mt-0.5 z-10 truncate`}>
                    Aarya & Rohan
                  </span>
                  
                  {/* Event List */}
                  <div className="flex flex-col gap-[2px] my-1 z-10">
                    {phone.events.map((ev, idx) => (
                      <div 
                        key={idx} 
                        className={`flex justify-between items-center bg-white/75 border border-border-warm/30 rounded-[2.5px] p-[2px] px-1.5 text-[6px] font-bold ${
                          ev.checked ? "text-charcoal/80" : "text-charcoal/30"
                        }`}
                      >
                        <span className="truncate max-w-[36px]">{ev.name}</span>
                        {ev.checked ? (
                          <span className="text-[6px] font-bold text-emerald-600">✓</span>
                        ) : (
                          <span className="text-[6px] text-charcoal/20">—</span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ),
    },
    // Card 5: Celebrate stress free (Normal)
    {
      id: "card-5",
      num: 5,
      gridClass: "col-span-1 md:col-span-3 lg:col-span-2",
      title: "Celebrate, stress-free.",
      description: "Spend less time managing invites, more time making memories.",
      visual: (
        <div className="w-full relative min-h-[180px] flex flex-col justify-between items-center select-none pb-1">
          {/* Party Popper Image */}
          <div className="w-full h-[95px] flex items-center justify-center overflow-hidden">
            <img 
              src={asset("/chaos_popper.png")} 
              alt="Party popper confetti" 
              className="max-h-full max-w-full object-contain" 
            />
          </div>

          {/* All set card */}
          <div className="bg-white border border-border-warm/50 rounded-2xl p-3 shadow-warm-sm w-[140px] text-center flex flex-col items-center gap-1.5 z-10">
            <span className="text-rose-600 text-sm">❤️</span>
            <p className="text-[12.5px] font-bold text-charcoal leading-none">All set!</p>
            <p className="text-[9.5px] text-charcoal/50 leading-none">Enjoy the big day!</p>
          </div>
        </div>
      ),
    }
  ];

  return (
    <section id="features" className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-border-warm/40">
      
      {/* Editorial Headline */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal flex items-center justify-center gap-4">
          <span className="text-primary/30 text-lg sm:text-2xl select-none">❧</span>
          We built Invitee to solve the real chaos
          <span className="text-primary/30 text-lg sm:text-2xl select-none">❧</span>
        </h2>
      </div>

      {/* Grid of Editorial Cards */}
      {/* Desktop: Bento-style 2+3 layout. Tablet: 2 cols. Mobile: 1 col */}
      <div className="grid grid-cols-1 md:grid-cols-6 gap-8">
        {cards.map((card, index) => (
          <motion.div
            key={card.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className={`bg-white border border-border-warm rounded-[24px] p-6 sm:p-8 shadow-warm flex flex-col justify-between hover:shadow-warm-lg hover:border-border-active transition-all duration-300 group ${card.gridClass}`}
          >
            {/* Title Block with Red Circle Number */}
            <div className="flex items-start gap-4 mb-6">
              <span className="h-6.5 w-6.5 rounded-full bg-[#FAF0EE] border border-primary/20 flex items-center justify-center shrink-0 text-xs font-serif font-bold text-primary select-none">
                {card.num}
              </span>
              <h3 className="font-serif text-base sm:text-lg font-bold text-charcoal leading-snug group-hover:text-primary transition-colors pt-0.5">
                {card.title}
              </h3>
            </div>

            {/* Visual element container with generous space */}
            <div className="my-2 flex items-center justify-center min-h-[200px] bg-[#FAF6F0]/30 border border-border-warm/40 rounded-2xl p-4 sm:p-6">
              {card.visual}
            </div>

            {/* Description */}
            <p className="text-xs sm:text-sm text-charcoal/70 leading-relaxed mt-6">
              {card.description}
            </p>
          </motion.div>
        ))}
      </div>
      
    </section>
  );
}
