import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowRight, Terminal } from "lucide-react";
import { eventData } from "../data/eventData";
import { KnowiCrestLogo, SvceBadgeLogo } from "./HeistMotifs";
import HeroOperative3D from "./HeroOperative3D";
import VaultSeamDivider from "./VaultSeamDivider";
import MagneticWrap from "./MagneticWrap";
import FuzzyText from "./FuzzyText";
import { triggerBurstFromEvent } from "../utils/heistEvents";
import { playTacticalClick } from "../utils/soundEngine";

const GHOST_BARS = [34, 52, 44, 70, 88];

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
 * Isolated 1-second timer glass tile so per-second ticks ONLY re-render this compact card,
 * keeping HeroOperative3D and the surrounding hero layout locked at 60 FPS.
 */
function CountdownGlassTile({
  countdownTarget,
  countdownLabel,
  expiredLabel,
  eventDatesLabel,
  collegeShort,
  vaultCoordinates,
}) {
  const [timeLeft, setTimeLeft] = useState(() =>
    computeTimeLeft(countdownTarget)
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(computeTimeLeft(countdownTarget));
    }, 1000);
    return () => clearInterval(timer);
  }, [countdownTarget]);

  const units = [
    { label: "DAYS", value: padTwo(timeLeft.days), isSeconds: false },
    { label: "HOURS", value: padTwo(timeLeft.hours), isSeconds: false },
    { label: "MINS", value: padTwo(timeLeft.minutes), isSeconds: false },
    { label: "SECS", value: padTwo(timeLeft.seconds), isSeconds: true },
  ];

  return (
    <div className="flux-countdown-wide">
      {/* Top Monospace Telemetry Row */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/10">
        <div className="inline-flex items-center gap-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-[#D4D4D8]">
          <span className="h-2 w-2 rounded-full bg-[#E50914] animate-pulse shadow-[0_0_8px_#E50914]" />
          <span>{timeLeft.expired ? expiredLabel : countdownLabel}</span>
        </div>
        <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[#F59E0B]">
          {eventDatesLabel} · {collegeShort}
        </span>
      </div>

      {/* 4 Balanced Recessed Glass Digit Wells */}
      <div className="my-3 flex items-stretch justify-between gap-2 sm:gap-3">
        {units.map((u, idx) => (
          <React.Fragment key={u.label}>
            <div className="flex-1 min-w-0 rounded-xl border border-white/[0.09] bg-black/45 px-2 py-2.5 sm:py-3 flex flex-col items-center justify-center shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
              <span
                className={`font-mono text-2xl sm:text-3xl lg:text-4xl font-bold tracking-wider tabular-nums leading-none ${
                  u.isSeconds ? "text-[#FF1E27]" : "text-white"
                }`}
              >
                {u.value}
              </span>
              <span
                className={`mt-1.5 font-mono text-[9px] sm:text-[10px] tracking-[0.2em] ${
                  u.isSeconds ? "text-[#F59E0B]" : "text-white/50"
                }`}
              >
                {u.label}
              </span>
            </div>

            {idx < units.length - 1 && (
              <div
                aria-hidden="true"
                className="flex items-center justify-center font-mono text-lg sm:text-xl font-bold text-[#E50914]/75 select-none"
              >
                :
              </div>
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Bottom Protocol & Coordinates Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-white/[0.08] font-mono text-[10px] uppercase tracking-[0.14em] text-white/55">
        <span className="inline-flex items-center gap-1.5">
          <Terminal className="h-3 w-3 text-[#E50914]" />
          <span>08-Hour On-Campus Sprint</span>
        </span>
        <span className="text-white/40">{vaultCoordinates}</span>
      </div>
    </div>
  );
}

export default function HeroSection() {
  const { hero, eventMeta } = eventData;
  const sectionRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const exitTween = reduced
      ? null
      : gsap.to(contentRef.current, {
          scale: 0.96,
          y: -32,
          opacity: 0.45,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        });

    const titleEl = document.getElementById("hero-title");
    const sectionEl = sectionRef.current;
    let cleanupTilt = null;
    if (titleEl && sectionEl && !reduced) {
      gsap.set(titleEl, {
        transformPerspective: 1200,
        transformStyle: "preserve-3d",
      });
      const rotX = gsap.quickTo(titleEl, "rotateX", {
        duration: 0.45,
        ease: "power3.out",
      });
      const rotY = gsap.quickTo(titleEl, "rotateY", {
        duration: 0.45,
        ease: "power3.out",
      });

      const onMove = (e) => {
        const rect = sectionEl.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        rotX(-ny * 5);
        rotY(nx * 6);
      };
      const onLeave = () => {
        rotX(0);
        rotY(0);
      };
      sectionEl.addEventListener("mousemove", onMove);
      sectionEl.addEventListener("mouseleave", onLeave);
      cleanupTilt = () => {
        sectionEl.removeEventListener("mousemove", onMove);
        sectionEl.removeEventListener("mouseleave", onLeave);
      };
    }

    return () => {
      cleanupTilt?.();
      exitTween?.scrollTrigger?.kill();
      exitTween?.kill();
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
      <div className="flux-hero-scrim" aria-hidden="true" />
      <div className="flux-hero-rules" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>

      {/* Right-anchored 3D Operative centerpiece so copy stays razor-sharp on the left */}
      <div className="flux-hero-operative-anchor" aria-hidden="true">
        <div className="hero-operative">
          <HeroOperative3D triggerSelector="#hero" />
        </div>
      </div>

      <div ref={contentRef} className="flux-hero-shell">
        <div className="flux-hero-inner">
          {/* Left Editorial Column (Compact KNOW-I x SVCE lockup + bigger FuzzyText title) */}
          <div className="flux-hero-lead">
            <div className="flux-hero-note flex-wrap gap-3 sm:gap-4 pb-1">
              <div className="flex items-center gap-2.5">
                <KnowiCrestLogo className="h-9 w-9 sm:h-10 sm:w-10 shrink-0" />
                <div className="font-mono text-[9.5px] uppercase leading-snug tracking-[0.16em] text-[#D4D4D8]">
                  <div className="text-white/55">Organized By</div>
                  <div className="font-semibold text-white">
                    {eventMeta.organizerFull}
                  </div>
                </div>
              </div>
              <span className="hidden sm:inline-block h-5 w-px bg-white/15" aria-hidden="true" />
              <SvceBadgeLogo className="h-6 sm:h-7 w-auto" />
            </div>

            <div className="mt-3">
              <div id="hero-title" aria-label="NEURONEXUS 2.0" className="overflow-visible">
                <FuzzyText
                  segments={[
                    { text: hero.titleLeft, color: "#F8FAFC" },
                    { text: hero.titleRupee, color: "#E50914" },
                    { text: `${hero.titleRight} `, color: "#F8FAFC" },
                    { text: hero.editionBadge, color: "#F59E0B" },
                  ]}
                  fontSize="clamp(3.3rem, 7.1vw, 6.5rem)"
                  fontWeight={700}
                  fontFamily="Oswald, 'Bebas Neue', sans-serif"
                  enableHover={true}
                  baseIntensity={0.07}
                  hoverIntensity={0.44}
                  fuzzRange={20}
                  direction="both"
                  transitionDuration={180}
                  clickEffect={true}
                  glitchMode={true}
                  glitchInterval={3600}
                  glitchDuration={180}
                  className="pointer-events-auto"
                >
                  {`${hero.titleLeft}${hero.titleRupee}${hero.titleRight} ${hero.editionBadge}`}
                </FuzzyText>
              </div>

              <h1 className="flux-hero-title">
                Assemble Your Crew
                <br />
                Crack the <em>Vault</em>
              </h1>
            </div>

            <p className="flux-hero-sub">{hero.subCopy}</p>

            <div className="flux-hero-cta-row">
              <MagneticWrap strength={0.2}>
                <a
                  href={eventMeta.registrationUrl}
                  target={regTarget}
                  rel={regRel}
                  onClick={(event) => {
                    playTacticalClick();
                    triggerBurstFromEvent(event, 18, true);
                  }}
                  className="flux-btn-crimson"
                >
                  <span>{hero.primaryCta.label}</span>
                  <span className="flux-go-dot" aria-hidden="true">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </a>
              </MagneticWrap>

              <a
                href={hero.secondaryCta.href}
                onClick={playTacticalClick}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#D4D4D8] transition-colors hover:border-[#E50914]/60 hover:text-white"
              >
                {hero.secondaryCta.label}
              </a>
            </div>

            {/* Wide Frosted Glass Live Countdown Dock */}
            <div className="flux-hero-stats">
              <CountdownGlassTile
                countdownTarget={eventMeta.countdownTarget}
                countdownLabel={hero.countdownLabel}
                expiredLabel={hero.expiredLabel}
                eventDatesLabel={eventMeta.eventDatesLabel}
                collegeShort={eventMeta.collegeShort}
                vaultCoordinates={eventMeta.vaultCoordinates}
              />
            </div>
          </div>

          {/* Right Atmospheric Ghost Telemetry Panel (>= 1120px) */}
          <aside className="flux-hero-ghost" aria-hidden="true">
            <div className="flex items-end gap-4">
              <div className="flux-ghost-bars">
                {GHOST_BARS.map((h, i) => (
                  <span key={i} style={{ height: `${h}%` }} />
                ))}
              </div>
              <p className="text-[11px] leading-snug">
                <strong className="block font-display text-[22px] font-semibold tracking-tight text-white/55">
                  PHASE 01
                </strong>
                Free Crew Entry
                <br />
                Open Now
              </p>
            </div>
            <h2 className="mt-7 font-display text-[22px] font-medium tracking-tight text-white/40">
              Crack Real Blueprints
            </h2>
            <p className="mt-2 text-[12.5px] leading-relaxed text-white/30">
              {hero.tagline}
            </p>
          </aside>
        </div>

        {/* Bottom Architectural Watermark & Telemetry Strip */}
        <div className="flux-hero-foot">
          <span className="flux-hero-watermark" aria-hidden="true">
            NN 2.0
          </span>

          <div className="flex flex-wrap items-center gap-4 font-mono text-[10px] uppercase tracking-[0.18em] text-white/45 ml-auto">
            <span>{eventMeta.vaultCoordinates}</span>
          </div>
        </div>
      </div>

      <VaultSeamDivider />
    </section>
  );
}
