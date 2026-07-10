"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowRight } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Features", href: "#features" },
    { name: "How It Works", href: "#how-it-works" },
    { name: "Templates", href: "#templates" },
    { name: "For Printers", href: "#for-printers" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border-warm bg-ivory/95 backdrop-blur-md transition-all duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          <div className="flex flex-col items-start justify-center">
            <Link href="/" className="flex items-center gap-2 group">
              <span className="font-serif text-2xl font-bold tracking-tight text-primary transition-colors group-hover:text-primary-light">
                Invitee
              </span>
            </Link>
            <span className="hidden sm:block text-[10px] uppercase tracking-wider text-charcoal/40 font-semibold mt-0.5">
              Invite better. Celebrate better.
            </span>
          </div>

          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-charcoal/70 transition-colors hover:text-primary"
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="hidden sm:flex items-center gap-4">
            <Link
              href="/login"
              className="text-sm font-semibold text-charcoal/70 hover:text-primary transition-colors"
            >
              Log in
            </Link>
            <Link
              href="/signup"
              className="group inline-flex items-center gap-1.5 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-warm hover:bg-primary-dark transition-all duration-300 active:scale-95"
            >
              Get Started
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href="https://calendly.com/hello-viralengine/30min"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-medium text-charcoal/45 hover:text-primary transition-colors"
            >
              Book a demo
            </a>
          </div>

          <div className="flex lg:hidden items-center gap-3">
            <Link
              href="/signup"
              className="sm:hidden inline-flex items-center rounded-full bg-primary px-4 py-2 text-xs font-semibold text-white shadow-warm hover:bg-primary-dark transition-all duration-300"
            >
              Get Started
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="inline-flex items-center justify-center rounded-md p-2 text-charcoal/70 hover:bg-blush-light hover:text-primary focus:outline-none transition-colors"
              aria-controls="mobile-menu"
              aria-expanded={isOpen}
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="lg:hidden bg-ivory border-b border-border-warm px-4 py-6 space-y-4 shadow-warm-lg animate-fade-in">
          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-base font-medium text-charcoal/80 hover:text-primary block py-2 px-3 rounded-lg hover:bg-blush-light transition-all"
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="pt-4 border-t border-border-warm flex flex-col gap-3">
            <Link
              href="/signup"
              onClick={() => setIsOpen(false)}
              className="text-center font-semibold bg-primary text-white py-3 px-4 rounded-full hover:bg-primary-dark shadow-warm transition-all flex items-center justify-center gap-2"
            >
              Get Started
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/login"
              onClick={() => setIsOpen(false)}
              className="text-center font-semibold text-charcoal py-3 px-4 rounded-full border border-border-warm hover:bg-blush-light transition-all"
            >
              Log in
            </Link>
            <a
              href="https://calendly.com/hello-viralengine/30min"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              className="text-center text-sm text-charcoal/50 hover:text-primary py-2"
            >
              Book a demo
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
