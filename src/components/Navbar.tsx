"use client";

import React, { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { NAV_LINKS, SITE } from "@/data/site";
import { TicketButton } from "./CinemaElements";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("#home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);

      const offsets = NAV_LINKS.map((link) => {
        const el = document.querySelector(link.href);
        if (!el) return { href: link.href, top: Infinity };
        return { href: link.href, top: Math.abs(el.getBoundingClientRect().top - 120) };
      });
      offsets.sort((a, b) => a.top - b.top);
      if (offsets[0]) setActiveId(offsets[0].href);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-mustard/25 bg-charcoal-deep/95 py-2.5 backdrop-blur-sm shadow-poster"
            : "border-b border-cream/10 bg-charcoal-deep/70 py-3.5 backdrop-blur-[2px]"
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
          {/* Logo */}
          <a
            href="#home"
            className="group flex shrink-0 items-center gap-3 text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mustard"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/logos/film-society-logo-cream.png"
              alt="Film Society — Lights, Lens, Legacy"
              width={479}
              height={127}
              className="h-7 w-auto object-contain transition-opacity duration-300 group-hover:opacity-90 sm:h-8"
            />
            <span
              aria-hidden="true"
              className="hidden h-7 w-px bg-mustard/40 sm:block"
            />
            <div className="hidden leading-none sm:block">
              <span className="block font-poster text-[1.15rem] tracking-[0.04em] text-cream">
                {SITE.title}
              </span>
              <span className="mt-0.5 block font-mono text-[8px] tracking-[0.2em] text-mustard/85 uppercase">
                VIT CHENNAI VIBRANCE
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden xl:flex items-center gap-5">
            {NAV_LINKS.map((link) => {
              const active = activeId === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`relative py-1 font-condensed text-xs font-medium tracking-[0.16em] uppercase transition-colors ${
                    active ? "text-mustard" : "text-cream/80 hover:text-cream"
                  }`}
                >
                  {link.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-mustard"
                      transition={{ duration: 0.25 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Desktop CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <TicketButton
              href="#contact"
              variant="mustard"
              className="hidden sm:inline-flex !px-4 !py-2 !text-[11px]"
            >
              Become a Sponsor
            </TicketButton>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center border border-mustard/40 bg-charcoal text-cream transition hover:border-mustard hover:text-mustard xl:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Film-Slate Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[70] bg-charcoal-deep/80 backdrop-blur-sm xl:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="ml-auto flex h-full w-full max-w-sm flex-col border-l-2 border-mustard/40 bg-charcoal text-cream shadow-poster"
            >
              {/* Clapper-style Header */}
              <div className="flex items-center justify-between border-b border-mustard/30 bg-burgundy px-6 py-4">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.24em] text-mustard uppercase">
                    DIRECTOR&apos;S INDEX
                  </p>
                  <p className="font-poster text-xl text-cream">{SITE.title}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="flex h-9 w-9 items-center justify-center border border-cream/40 text-cream hover:border-mustard hover:text-mustard"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="film-sprockets-x h-2.5 w-full opacity-60" />

              <nav className="flex-1 overflow-y-auto px-6 py-6" aria-label="Mobile navigation">
                <ul className="space-y-1">
                  {NAV_LINKS.map((link, idx) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        onClick={() => setMobileOpen(false)}
                        className={`flex items-baseline justify-between border-b border-cream/10 py-3.5 font-display text-xl transition hover:pl-2 hover:text-mustard ${
                          activeId === link.href ? "text-mustard" : "text-cream"
                        }`}
                      >
                        <span>{link.label}</span>
                        <span className="font-mono text-[10px] tracking-[0.2em] text-cream/45">
                          0{idx + 1}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <TicketButton
                    href="#contact"
                    variant="mustard"
                    onClick={() => setMobileOpen(false)}
                    className="w-full"
                  >
                    Become a Sponsor
                  </TicketButton>
                </div>
              </nav>

              <div className="border-t border-cream/10 px-6 py-4 font-mono text-[10px] tracking-[0.2em] text-cream/55 uppercase">
                {SITE.subtitle} · {SITE.institution}
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
