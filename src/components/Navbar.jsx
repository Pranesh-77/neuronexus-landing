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

  // Toggle scrolled glass state strictly at threshold & update scroll progress bar directly via GPU transform ref
  useEffect(() => {
    let rafId = 0;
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
      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(syncScroll);
      }
    };

    syncScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Track active section cleanly via IntersectionObserver (zero per-pixel scroll state updates)
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return undefined;

    const sectionIds = ["hero", ...navbar.links.map((l) => l.href.replace("#", ""))];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            setActiveHref(id === "hero" ? "" : `#${id}`);
          }
        });
      },
      {
        rootMargin: "-35% 0px -55% 0px",
        threshold: 0,
      }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [navbar.links]);

  // Smoothly glide the active crimson indicator dot between nav links
  useEffect(() => {
    const listEl = navListRef.current;
    const dotEl = navDotRef.current;
    if (!listEl || !dotEl) return;

    if (!activeHref) {
      gsap.to(dotEl, { opacity: 0, scale: 0.4, duration: 0.25, ease: "power2.out" });
      return;
    }

    const activeLink = listEl.querySelector(`a[href="${activeHref}"]`);
    if (!activeLink) return;

    const listRect = listEl.getBoundingClientRect();
    const linkRect = activeLink.getBoundingClientRect();
    const targetX = linkRect.left - listRect.left + linkRect.width / 2 - 3;

    gsap.to(dotEl, {
      x: targetX,
      opacity: 1,
      scale: 1,
      duration: 0.38,
      ease: "power3.out",
    });
  }, [activeHref]);

  return (
    <header className="sticky top-0 z-50 px-3 sm:px-6 pt-3 sm:pt-3.5 pointer-events-none">
      {/* Floating iOS Dark Liquid Glass Capsule */}
      <nav
        aria-label="Primary Navigation"
        className={`pointer-events-auto ios-glass-capsule ${
          scrolled ? "is-scrolled" : ""
        } max-w-7xl mx-auto rounded-2xl lg:rounded-full px-4 sm:px-6 h-14 sm:h-15 flex items-center justify-between gap-3 overflow-hidden`}
      >
        {/* Brand lockup with independent, unboxed Circuit-Infinity Logo */}
        <a
          href="#hero"
          className="flex items-center gap-3 group focus:outline-none shrink-0"
          onClick={() => setMobileOpen(false)}
        >
          <CircuitInfinityEmblem className="h-5 sm:h-6 w-auto shrink-0 transition-transform duration-300 group-hover:scale-105" />
          <div className="flex flex-col justify-center leading-none">
            <div className="flex items-baseline font-display text-[17px] sm:text-[19px] font-bold tracking-[0.04em] uppercase text-[#F8FAFC] group-hover:text-white">
              <span>{hero.titleLeft}</span>
              <span
                className="text-[#FF2E38] text-[1.06em] leading-none"
                style={{ filter: "drop-shadow(0 0 8px rgba(255, 46, 56, 0.75))" }}
              >
                {hero.titleRupee}
              </span>
              <span>{hero.titleRight}</span>
              <span className="ml-1.5 text-[#F59E0B]">{hero.editionBadge}</span>
            </div>
            <div className="mt-0.5 font-mono text-[8.5px] sm:text-[9px] tracking-[0.24em] uppercase text-[#A1A1AA]">
              {navbar.brandSubtitle}
            </div>
          </div>
        </a>

        {/* Desktop Glass Tab Bar Links */}
        <ul ref={navListRef} className="hidden lg:flex items-center gap-1 relative">
          <span
            ref={navDotRef}
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-1 left-0 w-1.5 h-1.5 rounded-full bg-[#E50914] shadow-[0_0_10px_#E50914] opacity-0"
          />
          {navbar.links.map((link) => {
            const isActive = activeHref === link.href;
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => playTacticalClick()}
                  className={`relative px-3 py-1.5 rounded-full text-[11px] font-mono uppercase tracking-[0.13em] transition-colors flex items-center gap-1.5 ${
                    isActive
                      ? "ios-glass-tab-active text-white font-semibold"
                      : "text-[#D4D4D8]/80 hover:text-white hover:bg-white/[0.06]"
                  }`}
                >
                  <span>{link.label}</span>
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right Glossy Magnetic Crimson CTA + Mobile Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <MagneticWrap strength={0.25} className="hidden sm:inline-block">
            <a
              href={eventMeta.registrationUrl}
              target={regTarget}
              rel={regRel}
              onClick={(e) => {
                playTacticalClick();
                triggerBurstFromEvent(e, 18, true);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full ios-glass-cta text-white font-mono text-xs font-semibold uppercase tracking-wider hover:shadow-[0_0_22px_rgba(229,9,20,0.75)] active:translate-y-[1px] transition-all duration-200"
            >
              <span>{navbar.ctaLabel}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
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
            className="lg:hidden p-2 rounded-full bg-white/[0.08] border border-white/20 text-[#F8FAFC] hover:bg-white/[0.14] transition-colors"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>

        {/* Slim Crimson Scroll Progress Bar clipped cleanly to rounded bottom edge */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-white/[0.04]"
        >
          <div
            ref={progressBarRef}
            style={{ transform: "scaleX(0)", transformOrigin: "left center" }}
            className="h-full w-full bg-gradient-to-r from-[#E50914] via-[#FF1E27] to-[#F59E0B] will-change-transform"
          />
        </div>
      </nav>

      {/* Mobile Floating Frosted Glass Navigation Sheet */}
      {mobileOpen && (
        <div className="pointer-events-auto lg:hidden ios-glass-capsule is-scrolled max-w-7xl mx-auto mt-2.5 rounded-2xl p-4">
          <ul className="grid grid-cols-2 gap-2 mb-3">
            {navbar.links.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-2 px-3 py-2.5 rounded-xl font-mono text-xs uppercase tracking-wider transition-colors ${
                      isActive
                        ? "ios-glass-tab-active text-white font-semibold"
                        : "bg-white/[0.04] border border-white/10 text-[#D4D4D8] hover:text-white hover:bg-white/[0.08]"
                    }`}
                  >
                    {isActive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FF1E27]" />
                    )}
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
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl ios-glass-cta text-white font-mono text-xs font-semibold uppercase tracking-wider"
          >
            <span>{navbar.ctaLabel}</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      )}
    </header>
  );
}
