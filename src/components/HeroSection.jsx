import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { Terminal, ArrowUpRight, ShieldAlert } from "lucide-react";
import { eventData } from "../data/eventData";
import {
  KnowiCrestLogo,
  SvceBadgeLogo,
} from "./HeistMotifs";
import { RedJumpsuitOperativeSVG } from "./HeistCharacters";
import VaultSeamDivider from "./VaultSeamDivider";
import Tilt3DCard from "./Tilt3DCard";
import MagneticWrap from "./MagneticWrap";
import {
  HEIST_INTRO_OPEN_EVENT,
  triggerBurstFromEvent,
} from "../utils/heistEvents";
import { playTacticalClick } from "../utils/soundEngine";

function computeTimeLeft(targetIso) {
  const targetMs = new Date(targetIso).getTime();
  const diff = targetMs - Date.now();
  if (Number.isNaN(targetMs) || diff <= 0) {
    return { expired: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  return {
    expired: false,
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function padTwo(val) {
  return String(val).padStart(2, "0");
}

/**
 * Isolated 1-second timer dock so per-second ticks ONLY re-render this small glass box,
 * never re-rendering the surrounding HeroSection, 3D canvas, or flanking operatives.
 */
function CountdownGlassDock({
  countdownTarget,
  countdownLabel,
  expiredLabel,
  eventDatesLabel,
  vaultCoordinates,
  location,
}) {
  const [timeLeft, setTimeLeft] = useState(() => computeTimeLeft(countdownTarget));

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(computeTimeLeft(countdownTarget));
    }, 1000);
    return () => clearInterval(timer);
  }, [countdownTarget]);

  const vaultUnits = [
    { label: "DAYS", value: padTwo(timeLeft.days), isSeconds: false },
    { label: "HOURS", value: padTwo(timeLeft.hours), isSeconds: false },
    { label: "MINS", value: padTwo(timeLeft.minutes), isSeconds: false },
    { label: "SECS", value: padTwo(timeLeft.seconds), isSeconds: true },
  ];

  return (
    <div className="mt-6 w-full max-w-2xl">
      <Tilt3DCard
        maxTilt={4}
        className="ios-glass-countdown rounded-2xl sm:rounded-3xl p-4 sm:p-6 overflow-hidden"
      >
        {/* Top Monospace Telemetry Strip */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 mb-4 border-b border-white/10">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] sm:text-xs tracking-[0.18em] text-[#F8FAFC] uppercase">
            <span className="w-2 h-2 rounded-full bg-[#FF1E27] shadow-[0_0_8px_#FF1E27] animate-pulse" />
            <span>
              {timeLeft.expired ? expiredLabel : `EVENT BEGINS IN // ${countdownLabel}`}
            </span>
          </div>
          <span className="font-mono text-[11px] text-[#D4D4D8]/80">
            {eventDatesLabel}
          </span>
        </div>

        {/* 4 Recessed Smoked-Glass Digit Wells (zero nested backdrop-filter) */}
        <div className="flex items-stretch justify-between gap-1.5 sm:gap-2.5">
          {vaultUnits.map((unit, idx) => (
            <React.Fragment key={unit.label}>
              <div className="ios-glass-digit-well flex-1 min-w-0 rounded-xl sm:rounded-2xl px-1.5 py-3 sm:py-4 flex flex-col items-center justify-center">
                <span
                  className={`font-mono text-2xl sm:text-4xl lg:text-5xl font-bold tracking-wider tabular-nums leading-none ${
                    unit.isSeconds ? "text-[#FF1E27]" : "text-[#F8FAFC]"
                  }`}
                >
                  {unit.value}
                </span>
                <span
                  className={`mt-1.5 font-mono text-[9px] sm:text-[11px] tracking-[0.2em] ${
                    unit.isSeconds ? "text-[#F59E0B]" : "text-[#D4D4D8]"
                  }`}
                >
                  {unit.label}
                </span>
              </div>

              {idx < vaultUnits.length - 1 && (
                <div
                  aria-hidden="true"
                  className="hidden xs:flex sm:flex items-center justify-center font-mono text-lg sm:text-2xl font-bold text-[#FF1E27]/75 select-none px-0.5"
                >
                  :
                </div>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Bottom Coordinates & Venue Row */}
        <div className="mt-4 pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[10px] sm:text-[11px] font-mono text-[#A1A1AA]">
          <span className="inline-flex items-center gap-1.5">
            <Terminal className="w-3.5 h-3.5 text-[#E50914]" />
            {vaultCoordinates}
          </span>
          <span className="inline-flex items-center gap-1.5 text-[#D4D4D8]">
            <ShieldAlert className="w-3.5 h-3.5 text-[#FF1E27]" />
            {location}
          </span>
        </div>
      </Tilt3DCard>
    </div>
  );
}

export default function HeroSection() {
  const { hero, eventMeta } = eventData;
  const sectionRef = useRef(null);
  const contentRef = useRef(null);
  const headlineRef = useRef(null);
  const editionRef = useRef(null);
  const operativeRef = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const headlineParts = [headlineRef.current, editionRef.current].filter(Boolean);

    const revealHeadline = () => {
      if (reduced) {
        gsap.set(headlineParts, { yPercent: 0 });
        return;
      }
      gsap.set(headlineParts, { yPercent: 110 });
      gsap.to(headlineParts, {
        yPercent: 0,
        duration: 1.15,
        stagger: 0.08,
        ease: "power4.out",
        overwrite: true,
      });
    };

    gsap.set(headlineParts, { yPercent: 110 });
    window.addEventListener(HEIST_INTRO_OPEN_EVENT, revealHeadline);

    const exitTween = reduced
      ? null
      : gsap.to(contentRef.current, {
          scale: 0.95,
          y: -28,
          opacity: 0.72,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.65,
          },
        });

    let quickX;
    let quickY;
    let quickRotation;
    if (!reduced && window.matchMedia("(pointer: fine)").matches) {
      quickX = gsap.quickTo(operativeRef.current, "x", {
        duration: 0.8,
        ease: "power3.out",
      });
      quickY = gsap.quickTo(operativeRef.current, "y", {
        duration: 0.8,
        ease: "power3.out",
      });
      quickRotation = gsap.quickTo(operativeRef.current, "rotationY", {
        duration: 0.8,
        ease: "power3.out",
      });
    }

    const onPointerMove = (event) => {
      if (!quickX || !sectionRef.current) return;
      const bounds = sectionRef.current.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      quickX(x * 30);
      quickY(y * 20);
      quickRotation(x * 8);
    };
    const onPointerLeave = () => {
      if (!quickX) return;
      quickX(0);
      quickY(0);
      quickRotation(0);
    };

    const section = sectionRef.current;
    const operative = operativeRef.current;
    section?.addEventListener("pointermove", onPointerMove, { passive: true });
    section?.addEventListener("pointerleave", onPointerLeave, { passive: true });

    return () => {
      window.removeEventListener(HEIST_INTRO_OPEN_EVENT, revealHeadline);
      section?.removeEventListener("pointermove", onPointerMove);
      section?.removeEventListener("pointerleave", onPointerLeave);
      exitTween?.scrollTrigger?.kill();
      exitTween?.kill();
      gsap.killTweensOf(headlineParts);
      if (operative) gsap.killTweensOf(operative);
    };
  }, []);

  const regTarget = eventMeta.openRegistrationInNewTab ? "_blank" : undefined;
  const regRel = eventMeta.openRegistrationInNewTab ? "noreferrer" : undefined;

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="hero-studio-section relative flex min-h-[calc(100svh-4rem)] flex-col justify-between overflow-hidden border-b border-[#E50914]/25"
      aria-labelledby="hero-title"
    >
      <div className="hero-studio-glow" aria-hidden="true" />
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between gap-4 px-5 pt-7 sm:px-8 sm:pt-9">
        <div className="flex items-center gap-3">
          <KnowiCrestLogo className="h-11 w-11 sm:h-14 sm:w-14" />
          <div className="font-mono text-[9px] uppercase leading-relaxed tracking-[0.16em] text-[#D4D4D8] sm:text-[10px]">
            <div>{eventMeta.organizerFull}</div>
            <div className="text-[#FF1E27]">{eventMeta.operationCode}</div>
          </div>
        </div>
        <div className="hero-metadata-rail hidden text-right font-mono text-[10px] uppercase leading-relaxed tracking-[0.16em] text-[#D4D4D8] sm:block">
          <div>{eventMeta.department}</div>
          <div>{eventMeta.collegeShort} · {eventMeta.organizer}</div>
        </div>
        <SvceBadgeLogo />
      </div>

      <div ref={contentRef} className="hero-studio-content relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col items-center justify-center px-4 pb-8 pt-10 text-center sm:px-8">
        <div className="hero-operative-anchor" aria-hidden="true">
          <div className="hero-operative" ref={operativeRef}>
            <RedJumpsuitOperativeSVG className="h-[min(55vh,460px)] w-auto" />
          </div>
        </div>
        <div className="relative z-[1] w-full">
          <p className="mb-3 font-mono text-[9px] uppercase tracking-[0.32em] text-[#F59E0B] sm:text-[11px]">
            {eventMeta.organizer} · {eventMeta.collegeShort} · {eventMeta.department}
          </p>
          <h1 id="hero-title" className="hero-headline">
            <span className="hero-headline-mask">
              <span className="hero-headline-line" ref={headlineRef}>
                {hero.titleLeft}
                <span className="hero-headline-rupee">{hero.titleRupee}</span>
                {hero.titleRight}
              </span>
            </span>
            <span className="hero-edition-mask">
              <span className="hero-edition-line" ref={editionRef}>
                {hero.editionBadge}
              </span>
            </span>
          </h1>
          <p className="mt-5 font-display text-base uppercase tracking-[0.1em] text-[#F8FAFC] sm:text-xl md:text-2xl">
            {hero.tagline}
          </p>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
            {hero.subCopy}
          </p>

          <div className="mx-auto mt-7 w-full max-w-2xl">
            <CountdownGlassDock
              countdownTarget={eventMeta.countdownTarget}
              countdownLabel={hero.countdownLabel}
              expiredLabel={hero.expiredLabel}
              eventDatesLabel={eventMeta.eventDatesLabel}
              vaultCoordinates={eventMeta.vaultCoordinates}
              location={eventMeta.location}
            />
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <MagneticWrap strength={0.2}>
              <a
                href={eventMeta.registrationUrl}
                target={regTarget}
                rel={regRel}
                onClick={(event) => {
                  playTacticalClick();
                  triggerBurstFromEvent(event, 18, true);
                }}
                className="hero-register-cta inline-flex items-center gap-2 px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-white sm:px-8 sm:text-sm"
              >
                {hero.primaryCta.label}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </MagneticWrap>
            <a
              href={hero.secondaryCta.href}
              onClick={playTacticalClick}
              className="inline-flex items-center gap-2 border border-white/20 bg-[#101015]/75 px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#D4D4D8] transition-colors hover:border-[#FF1E27]/65 hover:text-white sm:px-7 sm:text-sm"
            >
              {hero.secondaryCta.label}
            </a>
          </div>
        </div>
      </div>

      <VaultSeamDivider />
    </section>
  );
}
