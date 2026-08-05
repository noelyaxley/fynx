"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface StickyQualifyBarProps {
  /** Id of the on-page enquiry section — the bar retires once it is in view. */
  formId: string;
}

/**
 * Mobile-only persistent conversion affordance. Appears once the hero has
 * scrolled past and stands down when the enquiry form itself is on screen.
 */
export function StickyQualifyBar({ formId }: StickyQualifyBarProps) {
  const [pastHero, setPastHero] = useState(false);
  const [formReached, setFormReached] = useState(false);

  useEffect(() => {
    function onScroll() {
      // The hero is min-h-screen, so one viewport of scroll clears it.
      setPastHero(window.scrollY > window.innerHeight);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const target = document.getElementById(formId);
    if (!target) return;
    // Hidden from the moment the form edge enters the viewport, and stays
    // hidden below it so the bar never sits over the form or the footer.
    const observer = new IntersectionObserver(([entry]) =>
      setFormReached(entry.boundingClientRect.top < window.innerHeight)
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, [formId]);

  const visible = pastHero && !formReached;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-fynx-dark/95 backdrop-blur-xl border-t border-fynx-border"
        >
          <div className="px-6 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
            <Link
              href="/contact"
              className="flex items-center justify-center gap-2 min-h-[48px] w-full px-6 py-3 bg-fynx-gold text-fynx-black font-display font-semibold tracking-wide text-sm hover:bg-fynx-gold-light transition-colors rounded-sm focus-visible:outline-2 focus-visible:outline-fynx-gold focus-visible:outline-offset-2"
            >
              See if your project qualifies
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
