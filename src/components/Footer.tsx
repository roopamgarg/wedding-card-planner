"use client";

import { Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full bg-primary text-white/80 py-12 px-4 sm:px-6 lg:px-8 border-t border-primary-dark">
      <div className="max-w-3xl mx-auto flex flex-col items-center text-center gap-6">
        
        {/* Logo */}
        <div className="flex flex-col items-center">
          <span className="font-serif text-3xl font-bold tracking-tight text-white">
            Invitee
          </span>
          <span className="text-[9px] uppercase tracking-wider text-white/50 font-semibold mt-1">
            Invite better. Celebrate better.
          </span>
        </div>
        
        {/* Description */}
        <p className="text-xs sm:text-sm text-white/60 leading-relaxed max-w-lg">
          The all-in-one platform to create, manage, and track wedding invitations across every event. Streamline RSVPs and keep guests updated in real time.
        </p>

        {/* Bottom copyright banner */}
        <div className="w-full border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-white/40">
          <p>© {new Date().getFullYear()} Invitee. All rights reserved.</p>
          <p className="flex items-center gap-1.5 font-medium">
            Designed with <Heart className="h-3 w-3 fill-current text-rose-400" /> for elegant celebrations.
          </p>
        </div>

      </div>
    </footer>
  );
}
