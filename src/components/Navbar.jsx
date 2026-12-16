import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { eventData } from "../data/eventData";
import { CircuitInfinityEmblem } from "./HeistMotifs";
import MagneticWrap from "./MagneticWrap";
import { triggerBurstFromEvent } from "../utils/heistEvents";
import { playTacticalClick } from "../utils/soundEngine";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState("");
  const progressBarRef = useRef(null);
  const navListRef = useRef(null);
  const navDotRef = useRef(null);

  const { navbar, eventMeta, hero } = eventData;
  const regTarget = eventMeta.openRegistrationInNewTab ? "_blank" : undefined;
  const regRel = eventMeta.openRegistrationInNewTab ? "noreferrer" : undefined;

  // Track active section deterministically inside rAF scroll sync
  useEffect(() => {
    let rafId = 0;
    const trackedSections = [
      { id: "hero", href: "" },
      { id: "about", href: "#about" },
      { id: "domains", href: "#domains" },
      { id: "rules", href: "#rules" },
      { id: "timeline", href: "#timeline" },
      { id: "prizes", href: "#prizes" },
      { id: "gallery", href: "#gallery" },
      { id: "sponsors", href: "#sponsors" },
      { id: "faqs", href: "#faqs" },
      { id: "contact", href: "#contact" },
    ];

    const syncScroll = () => {
      const y = window.scrollY || 0;
      const pastThreshold = y > 24;
      setScrolled((prev) => (prev === pastThreshold ? prev : pastThreshold));

      if (progressBarRef.current) {
        const docHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        const ratio = docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0;
        progressBarRef.current.style.transform = `scaleX(${ratio.toFixed(4)})`;
      }

      const scanLineY = Math.min(window.innerHeight * 0.38, 300);
      const atBottom =
        y + window.innerHeight >= document.documentElement.scrollHeight - 24;

      let nextHref = "";
      if (atBottom) {
        nextHref = "#contact";
      } else {
        for (let i = 0; i < trackedSections.length; i += 1) {
          const item = trackedSections[i];
          const el = document.getElementById(item.id);
          if (el && el.getBoundingClientRect().top <= scanLineY) {
            nextHref = item.href;
          }
        }
      }
      setActiveHref((prev) => (prev === nextHref ? prev : nextHref));

      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(syncScroll);
      }
    };

    syncScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Smoothly glide the crimson active underline pill between desktop nav items
  useEffect(() => {
    const listEl = navListRef.current;
    const dotEl = navDotRef.current;
    if (!listEl || !dotEl) return;

    const activeLink = activeHref
      ? listEl.querySelector(`a[href="${activeHref}"]`)
      : null;

    if (!activeLink) {
      gsap.to(dotEl, { opacity: 0, scaleX: 0.4, duration: 0.25, ease: "power2.out" });
      return;
    }

    const listRect = listEl.getBoundingClientRect();
    const linkRect = activeLink.getBoundingClientRect();
    const targetX = linkRect.left - listRect.left + linkRect.width / 2 - 8;

    gsap.to(dotEl, {
      x: targetX,
      opacity: 1,
      scaleX: 1,
      duration: 0.36,
      ease: "power3.out",
    });
  }, [activeHref]);

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b transition-colors duration-200 ${
        scrolled
          ? "bg-[#070709]/92 border-white/[0.1] backdrop-blur-md"
          : "bg-[#070709]/75 border-white/[0.06] backdrop-blur-sm"
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-16 sm:h-[68px] max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-8"
      >
        {/* Left Clean Minimal Brand Lockup (Scrolltide composition adapted to NEURONEXUS 2.0) */}
        <a
          href="#hero"
          className="group flex shrink-0 items-center gap-3 focus:outline-none"
          onClick={() => setMobileOpen(false)}
        >
          <span className="grid h-9 w-9 place-items-center rounded-lg border border-white/15 bg-[#101015] transition-colors group-hover:border-[#E50914]/60">
            <CircuitInfinityEmblem className="h-4 w-auto" />
          </span>
          <div className="flex items-baseline font-tight text-[17px] sm:text-[19px] tracking-[-0.02em] leading-none">
            <span className="font-bold text-white">{hero.titleLeft}</span>
            <span className="font-bold text-[#FF1E27]">{hero.titleRupee}</span>
            <span className="font-bold text-white">{hero.titleRight}</span>
            <span className="ml-1 font-normal text-[#A1A1AA]">
              {hero.editionBadge}
            </span>
          </div>
        </a>

        {/* Center Clean Minimal Editorial Nav Links */}
        <ul
          ref={navListRef}
          className="relative hidden lg:flex items-center gap-4 xl:gap-6 min-w-0"
        >
          <span
            ref={navDotRef}
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-1.5 left-0 h-[2px] w-4 rounded-full bg-[#E50914] shadow-[0_0_10px_#E50914] opacity-0"
          />
          {navbar.links.map((link) => {
            const isActive = activeHref === link.href;
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => playTacticalClick()}
                  className={`inline-flex items-center whitespace-nowrap font-sans text-[13.5px] xl:text-[14px] font-medium tracking-[-0.01em] transition-colors ${
                    isActive
                      ? "text-white"
                      : "text-[#A1A1AA] hover:text-white"
                  }`}
                >
                  <span>{link.label}</span>
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right Clean Secondary Cue + High-Contrast White Rounded Pill CTA */}
        <div className="flex shrink-0 items-center gap-3 sm:gap-5">
          <a
            href="#domains"
            onClick={() => playTacticalClick()}
            className="hidden xl:inline-flex whitespace-nowrap font-sans text-[13.5px] font-medium text-[#A1A1AA] transition-colors hover:text-white"
          >
            Phase 1 Free
          </a>

          <MagneticWrap strength={0.22} className="hidden sm:inline-block">
            <a
              href={eventMeta.registrationUrl}
              target={regTarget}
              rel={regRel}
              aria-label={navbar.ctaLabel}
              onClick={(e) => {
                playTacticalClick();
                triggerBurstFromEvent(e, 18, true);
              }}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#F8FAFC] px-4.5 py-2 font-sans text-[13.5px] font-semibold tracking-[-0.01em] text-[#070709] shadow-[0_6px_20px_rgba(255,255,255,0.12)] transition-all duration-200 hover:bg-[#E50914] hover:text-white hover:shadow-[0_8px_24px_rgba(229,9,20,0.45)] active:translate-y-[1px]"
            >
              <span>Register Crew</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </MagneticWrap>

          <button
            type="button"
            onClick={() => {
              playTacticalClick();
              setMobileOpen((prev) => !prev);
            }}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="lg:hidden rounded-lg border border-white/15 bg-white/[0.06] p-2 text-[#F8FAFC] transition-colors hover:bg-white/[0.12]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Slim Crimson Scroll Progress Bar tucked along bottom edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-transparent"
      >
        <div
          ref={progressBarRef}
          style={{ transform: "scaleX(0)", transformOrigin: "left center" }}
          className="h-full w-full bg-gradient-to-r from-[#E50914] via-[#FF1E27] to-[#F59E0B] will-change-transform"
        />
      </div>

      {/* Mobile Clean Dark Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#070709]/95 px-4 py-4 backdrop-blur-xl">
          <ul className="grid grid-cols-2 gap-2 mb-3">
            {navbar.links.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between gap-2 rounded-lg px-3 py-2.5 font-sans text-xs font-medium transition-colors ${
                      isActive
                        ? "bg-white/10 text-white font-semibold border border-[#E50914]/50"
                        : "bg-white/[0.03] border border-white/10 text-[#D4D4D8] hover:text-white hover:bg-white/[0.08]"
                    }`}
                  >
                    <span>{link.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
          <a
            href={eventMeta.registrationUrl}
            target={regTarget}
            rel={regRel}
            onClick={(e) => {
              triggerBurstFromEvent(e, 18, true);
              setMobileOpen(false);
            }}
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#F8FAFC] px-4 py-2.5 font-sans text-xs font-semibold text-[#070709] hover:bg-[#E50914] hover:text-white transition-colors"
          >
            <span>Register Crew (Phase 1 — Free)</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      )}
    </header>
  );
}
