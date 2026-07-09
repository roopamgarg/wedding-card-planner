"use client";

import { Check, ArrowRight, Laptop, Smartphone, TrendingUp, BarChart3 } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function PrinterPartnerSection() {
  const benefits = [
    "Offer digital invitations with every card order",
    "Increase customer satisfaction",
    "Earn more with high-margin add-ons",
    "Easy-to-use platform for your team",
  ];

  return (
    <section id="for-printers" className="py-16 lg:py-24 bg-[#FAF0EE] rounded-[32px] px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto my-10 shadow-warm relative overflow-hidden">
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Side: Benefits & CTA */}
        <div className="lg:col-span-4 space-y-6 text-left">
          <span className="text-xs uppercase tracking-wider text-primary font-bold bg-primary/5 px-3 py-1 rounded-full border border-primary/10">
            For Wedding Card Printers
          </span>
          
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal leading-[1.1]">
            Delight your customers. Grow your business.
          </h2>
          
          <ul className="space-y-3.5 text-sm text-charcoal/80 font-medium">
            {benefits.map((benefit, i) => (
              <li key={i} className="flex items-center gap-3">
                <span className="h-5 w-5 rounded-full bg-primary/5 text-primary flex items-center justify-center border border-primary/20 shrink-0">
                  <Check className="h-3 w-3" strokeWidth={3} />
                </span>
                {benefit}
              </li>
            ))}
          </ul>
          
          <div className="pt-2">
            <Link
              href="https://calendly.com/hello-viralengine/30min"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-warm hover:bg-primary-dark transition-all duration-300 active:scale-95"
            >
              Get a quote
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* Center: Laptop Dashboard & Phone Mockup Image */}
        <div className="lg:col-span-5 flex justify-center items-center relative py-6">
          <div className="w-full max-w-[430px] rounded-2xl overflow-hidden shadow-warm-lg border border-border-warm bg-white select-none">
            <img 
              src="/printer_mockup.png" 
              alt="Invitee Partner Web App Printer Dashboard and mobile invite mockup" 
              className="w-full h-auto object-cover" 
            />
          </div>
        </div>

        {/* Right Side: Testimonial Card */}
        <div className="lg:col-span-3 flex justify-center items-center">
          <div className="bg-white border border-border-warm rounded-[24px] p-6 shadow-warm text-left relative max-w-[260px] hover:shadow-warm-lg transition-shadow duration-300">
            {/* Quote marks */}
            <span className="text-5xl font-serif text-primary/10 absolute top-2 left-4 select-none pointer-events-none">“</span>
            
            <p className="text-xs text-charcoal/80 leading-relaxed italic z-10 relative pt-2">
              Our couples love the digital invites. It has become an essential part of our wedding card package offering, and is bringing in high-margin add-ons.
            </p>
            
            <div className="mt-4 pt-4 border-t border-border-warm/50 flex items-center justify-between">
              <div>
                <p className="text-[10px] font-bold text-charcoal">— Oberoi Cards</p>
                <p className="text-[8.5px] text-charcoal/40 mt-0.5">Premium Printers since 1994</p>
              </div>
              
              <span className="text-[8px] font-bold text-primary bg-primary/5 border border-primary/10 px-2 py-0.5 rounded">
                Partnered
              </span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
