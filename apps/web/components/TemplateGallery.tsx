"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { asset } from "@/lib/assets";

export default function TemplateGallery() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const templates = [
    {
      id: "haldi",
      title: "Haldi Theme",
      description: "Warm ivory and yellow floral motif",
      img: asset("/haldi_invite.png")
    },
    {
      id: "sangeet",
      title: "Sangeet Theme",
      description: "Dark emerald and gold luxury",
      img: asset("/sangeet_invite.png")
    },
    {
      id: "wedding",
      title: "Wedding Theme",
      description: "Ivory floral with classical arches",
      img: asset("/wedding_invite.png")
    },
    {
      id: "reception",
      title: "Reception Theme",
      description: "Deep burgundy and gold heritage",
      img: asset("/reception_invite.png")
    }
  ];

  const handleScroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const container = scrollRef.current;
      const scrollVal = direction === "left" ? -240 : 240;
      container.scrollBy({ left: scrollVal, behavior: "smooth" });
    }
  };

  return (
    <section id="templates" className="py-16 lg:py-24 bg-blush px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto rounded-[32px] my-10 relative overflow-hidden shadow-warm">
      
      {/* Background patterns */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/20 rounded-full blur-3xl pointer-events-none"></div>
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column Content */}
        <div className="lg:col-span-4 flex flex-col justify-center text-left">
          <span className="font-handwritten text-xl text-primary font-semibold mb-3">Templates Gallery</span>
          
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal leading-[1.1] mb-6">
            Beautiful invites. Made for every kind of celebration.
          </h2>
          
          <p className="text-sm sm:text-base text-charcoal/70 leading-relaxed mb-8">
            Stunning templates in every style. Fully customizable. Always you.
          </p>
          
          <div className="flex items-center gap-4">
            <a
              href="#explore-all"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-warm hover:bg-primary-dark transition-all duration-300"
            >
              Explore Templates
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            
            {/* Carousel navigation controls inside left panel */}
            <div className="flex gap-2">
              <button
                onClick={() => handleScroll("left")}
                className="h-10 w-10 rounded-full border border-border-warm bg-white text-charcoal hover:bg-blush-light hover:text-primary transition-all flex items-center justify-center shadow-warm-sm cursor-pointer"
                aria-label="Previous template"
              >
                <ChevronLeft className="h-4.5 w-4.5" />
              </button>
              <button
                onClick={() => handleScroll("right")}
                className="h-10 w-10 rounded-full border border-border-warm bg-white text-charcoal hover:bg-blush-light hover:text-primary transition-all flex items-center justify-center shadow-warm-sm cursor-pointer"
                aria-label="Next template"
              >
                <ChevronRight className="h-4.5 w-4.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Horizontal Row of Phone Templates */}
        <div className="lg:col-span-8 relative">
          <div 
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto pb-4 scrollbar-none snap-x snap-mandatory px-4 -mx-4 scroll-smooth"
          >
            {templates.map((tmpl) => (
              <motion.div
                key={tmpl.id}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3 }}
                className="snap-start flex-shrink-0"
              >
                {/* Invitation Card */}
                <div className="relative w-[185px] h-[260px] rounded-[16px] border border-border-warm/60 overflow-hidden shadow-warm bg-white flex flex-col justify-between items-center text-center">
                  <img 
                    src={tmpl.img} 
                    alt={tmpl.title} 
                    className="w-full h-full object-cover" 
                  />
                </div>
                
                {/* Caption below cards */}
                <div className="mt-3 text-center">
                  <p className="text-[11px] font-bold text-charcoal">{tmpl.title}</p>
                  <p className="text-[9px] text-charcoal/40 mt-0.5">{tmpl.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
