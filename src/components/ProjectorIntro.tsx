"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * Tasteful, brisk (~1.5s) 35mm Film-Leader Countdown Intro.
 * Plays once per browser session, skippable with one click, respects reduced motion.
 */
export function ProjectorIntro() {
  const [visible, setVisible] = useState(false);
  const [count, setCount] = useState(3);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const alreadySeen = sessionStorage.getItem("tk27-intro-seen");

    if (prefersReduced || alreadySeen) {
      return;
    }

    setVisible(true);
    sessionStorage.setItem("tk27-intro-seen", "1");

    const t1 = window.setTimeout(() => setCount(2), 420);
    const t2 = window.setTimeout(() => setCount(1), 840);
    const t3 = window.setTimeout(() => setVisible(false), 1320);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-label="Projector countdown intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          onClick={() => setVisible(false)}
          className="fixed inset-0 z-[120] flex cursor-pointer flex-col items-center justify-center bg-charcoal-deep text-cream select-none"
        >
          {/* Film leader crosshairs */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
          >
            <div className="h-px w-full bg-cream/15" />
            <div className="absolute h-full w-px bg-cream/15" />
          </div>

          <div className="relative flex h-56 w-56 items-center justify-center rounded-full border-[3px] border-cream/75 bg-charcoal/90 shadow-poster sm:h-64 sm:w-64">
            <div className="absolute inset-3 rounded-full border border-dashed border-mustard/60" />
            <motion.span
              key={count}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 1.15, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="font-poster text-[7rem] leading-none text-cream sm:text-[8.5rem]"
            >
              {count}
            </motion.span>
          </div>

          <div className="mt-8 text-center">
            <p className="font-condensed text-xs tracking-[0.38em] text-mustard uppercase">
              VIT TALKIES × VIBRANCE 2027
            </p>
            <p className="mt-1.5 font-mono text-[10px] tracking-[0.22em] text-cream/45 uppercase">
              CLICK ANYWHERE TO SKIP
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
