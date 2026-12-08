import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Lock } from "lucide-react";
import { eventData } from "../data/eventData";
import { OrigamiBirdSVG } from "./HeistCharacters";

gsap.registerPlugin(ScrollTrigger);

/**
 * "Banknote Security Foil & Vault Calibration Seam"
 * Architectural divider between Section 1 (Hero) and Section 2 (About).
 * - Zero infinite marquee or "//" slashes
 * - Scroll-linked crimson vernier needle & hover foil glint driven purely via DOM refs (zero React setState)
 * - Zero backdrop-filter
 */
export default function VaultSeamDivider() {
  const { hero, eventMeta, about } = eventData;
  const bandRef = useRef(null);
  const vernierRef = useRef(null);

  const defaultNodes = [
    {
      id: "mint",
      label: hero.tickerItems?.[0] || "24H ROYAL MINT",
      kind: "dot-red",
    },
    {
      id: "org",
      label:
        hero.tickerItems?.[1] ||
        `${eventMeta.collegeShort} × ${eventMeta.organizer}`,
      kind: "rupee",
    },
    {
      id: "crew",
      label:
        hero.tickerItems?.[2] ||
        `CREW: ${about.highlights?.[1]?.value || "2 – 4"}`,
      kind: "lock",
    },
    {
      id: "breach",
      label: hero.tickerItems?.[3] || "VAULT BREACH",
      kind: "dot-gold",
    },
  ];

  // Scroll-linked vernier needle position via direct GPU translate3d (zero setState)
  useEffect(() => {
    const band = bandRef.current;
    const vernier = vernierRef.current;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced || !band || !vernier) return undefined;

    const setX = gsap.quickSetter(vernier, "x", "px");
    const progress = { value: 0 };
    const setPosition = (progress) => {
      setX((band.clientWidth || window.innerWidth) * (0.08 + progress * 0.84));
    };
    const tween = gsap.to(progress, {
      value: 1,
      ease: "none",
      onUpdate: () => setPosition(progress.value),
      scrollTrigger: {
        start: 0,
        end: () => ScrollTrigger.maxScroll(window),
        scrub: 0.55,
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  // Desktop hover holographic foil tilt via CSS variable (zero setState)
  const handleMouseMove = (e) => {
    if (!bandRef.current) return;
    const rect = bandRef.current.getBoundingClientRect();
    const pct = (((e.clientX - rect.left) / Math.max(1, rect.width)) * 100).toFixed(1);
    bandRef.current.style.setProperty("--foil-x", `${pct}%`);
  };

  const renderBadge = (kind) => {
    if (kind === "rupee") {
      return (
        <span className="inline-flex items-center justify-center w-4 h-4 rounded-sm border border-[#F59E0B]/55 bg-[#161108] text-[#F59E0B] font-mono text-[10px] font-bold leading-none shrink-0">
          ₹
        </span>
      );
    }
    if (kind === "lock") {
      return <Lock className="w-3.5 h-3.5 text-[#FF1E27] shrink-0" aria-hidden="true" />;
    }
    if (kind === "dot-gold") {
      return (
        <span
          aria-hidden="true"
          className="w-1.5 h-1.5 rounded-full bg-[#F59E0B] shadow-[0_0_8px_#F59E0B] shrink-0"
        />
      );
    }
    return (
      <span
        aria-hidden="true"
        className="w-1.5 h-1.5 rounded-full bg-[#FF1E27] shadow-[0_0_8px_#FF1E27] shrink-0"
      />
    );
  };

  return (
    <div
      ref={bandRef}
      onMouseMove={handleMouseMove}
      role="region"
      aria-label="Vault Calibration Telemetry Seam"
      className="vault-seam-band relative z-10 w-full overflow-hidden select-none"
    >
      {/* Top & Bottom Precision Millimeter Calibration Rulers */}
      <div aria-hidden="true" className="vault-seam-ruler vault-seam-ruler-top" />
      <div aria-hidden="true" className="vault-seam-ruler vault-seam-ruler-bottom" />

      {/* Angled Metallic Gold + Crimson Foil Glint (reactive to --foil-x on desktop hover) */}
      <div aria-hidden="true" className="vault-seam-foil" />

      {/* Scroll-Linked Crimson Laser Vernier Needle */}
      <div ref={vernierRef} aria-hidden="true" className="vault-seam-vernier">
        <span className="vault-seam-vernier-cap top" />
        <span className="vault-seam-vernier-cap bottom" />
      </div>

      {/* Symmetrical Content Layout: 2 Left · Central Origami Diamond Seal · 2 Right */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-3.5 lg:py-0 lg:h-[60px] flex flex-col lg:flex-row items-center justify-between gap-3 lg:gap-6">
        {/* Left Pair */}
        <div className="w-full lg:w-[42%] grid grid-cols-2 gap-3 items-center">
          {defaultNodes.slice(0, 2).map((node) => (
            <div
              key={node.id}
              className="flex items-center justify-center lg:justify-start gap-2 font-mono text-[11px] sm:text-xs tracking-[0.18em] uppercase text-[#D4D4D8]"
            >
              {renderBadge(node.kind)}
              <span className="truncate">{node.label}</span>
            </div>
          ))}
        </div>

        {/* Centerpiece Vault Seal / Red Origami Diamond Emblem */}
        <div className="shrink-0 flex items-center justify-center">
          <div className="relative w-9 h-9 rotate-45 rounded-sm bg-[#060608] border border-[#E50914]/70 shadow-[0_0_16px_rgba(229,9,20,0.4)] flex items-center justify-center">
            <span className="absolute inset-[2px] border border-[#F59E0B]/30 rounded-[1px]" />
            <OrigamiBirdSVG className="-rotate-45 w-5 h-5" />
          </div>
        </div>

        {/* Right Pair */}
        <div className="w-full lg:w-[42%] grid grid-cols-2 gap-3 items-center">
          {defaultNodes.slice(2, 4).map((node) => (
            <div
              key={node.id}
              className="flex items-center justify-center lg:justify-end gap-2 font-mono text-[11px] sm:text-xs tracking-[0.18em] uppercase text-[#D4D4D8]"
            >
              {renderBadge(node.kind)}
              <span className="truncate">{node.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
