"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { href: "/prefab-home-finance", label: "Home Finance" },
  { href: "/developer-finance", label: "Developer Finance" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
];

export function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false);

  // Escape closes the mobile menu
  useEffect(() => {
    if (!mobileOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setMobileOpen(false);
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-fynx-black/80 backdrop-blur-xl border-b border-fynx-border/50">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5">
          <Image
            src="/images/fynx-logo.png"
            alt="FYNX"
            width={28}
            height={28}
            className="w-7 h-7"
          />
          <span className="font-display text-xl font-bold tracking-wider text-fynx-text">
            FYNX
          </span>
        </Link>

        <div className="flex items-center gap-2 md:gap-5 lg:gap-8">
          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-5 lg:gap-8">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm whitespace-nowrap text-fynx-text-secondary hover:text-fynx-gold transition-colors font-medium focus-visible:outline-2 focus-visible:outline-fynx-gold focus-visible:outline-offset-4"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Persistent CTA — visible at every breakpoint */}
          <Link
            href="/contact"
            className="inline-flex items-center whitespace-nowrap min-h-[44px] md:min-h-0 text-xs md:text-sm font-semibold px-4 md:px-5 py-2 md:py-2.5 bg-fynx-gold text-fynx-black hover:bg-fynx-gold-light transition-colors rounded-sm focus-visible:outline-2 focus-visible:outline-fynx-gold focus-visible:outline-offset-2"
          >
            Talk to FYNX
          </Link>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden w-11 h-11 -mr-2 flex flex-col items-center justify-center gap-1.5 focus-visible:outline-2 focus-visible:outline-fynx-gold focus-visible:outline-offset-2"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            <span
              className={`w-5 h-0.5 bg-fynx-text transition-all ${mobileOpen ? "rotate-45 translate-y-1" : ""}`}
            />
            <span
              className={`w-5 h-0.5 bg-fynx-text transition-all ${mobileOpen ? "-rotate-45 -translate-y-1" : ""}`}
            />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-fynx-dark border-b border-fynx-border overflow-hidden"
          >
            <div className="px-6 py-4 flex flex-col gap-1">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center min-h-[44px] py-3 text-fynx-text-secondary hover:text-fynx-gold transition-colors text-lg focus-visible:outline-2 focus-visible:outline-fynx-gold focus-visible:outline-offset-2"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="mt-3 flex items-center justify-center min-h-[44px] text-center font-semibold px-5 py-3 bg-fynx-gold text-fynx-black hover:bg-fynx-gold-light transition-colors rounded-sm focus-visible:outline-2 focus-visible:outline-fynx-gold focus-visible:outline-offset-2"
              >
                Talk to FYNX
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
