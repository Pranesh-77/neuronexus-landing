import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  Layers,
  ShieldCheck,
  Target,
  Terminal,
  X,
} from "lucide-react";
import { eventData } from "../data/eventData";
import VaultCoreScrollCanvas from "./VaultCoreScrollCanvas";
import {
  animateKineticSectionHeader,
  prefersReducedMotion,
} from "../utils/heistMotion";
import { playTacticalClick } from "../utils/soundEngine";

gsap.registerPlugin(ScrollTrigger);

const DOMAIN_ITEMS = eventData.domains.items || [];

export default function DomainsSection({ onOpenRegister }) {
  const { domains } = eventData;
  const items = DOMAIN_ITEMS;

  const [activeDomain, setActiveDomain] = useState(null);

  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const gridRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      if (headerRef.current) {
        animateKineticSectionHeader({
          root: headerRef.current,
          trigger: headerRef.current,
        });
      }

      const cards = gridRef.current?.querySelectorAll(".mint-domain-card");
      if (cards?.length) {
        gsap.fromTo(
          cards,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: gridRef.current,
              start: "top 84%",
              once: true,
            },
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  // Close blueprint modal on Escape key
  useEffect(() => {
    if (!activeDomain) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setActiveDomain(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeDomain]);

  const handleOpenBlueprint = (domain) => {
    playTacticalClick();
    setActiveDomain(domain);
  };

  return (
    <section
      ref={sectionRef}
      id="domains"
      className="relative overflow-x-clip bg-[#070709]"
    >
      {/* #F3EFE6 Royal Mint Paper Problem Domains Band */}
      <div
        className="relative bg-[#F3EFE6] text-[#111115] py-20 sm:py-24 px-4 sm:px-6 lg:px-8"
        style={{
          backgroundImage:
            "linear-gradient(rgba(17, 17, 21, 0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(17, 17, 21, 0.045) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      >
        <div className="max-w-7xl mx-auto">
          {/* Top Header Row + Crimson Ink Stamp Badge */}
          <div
            ref={headerRef}
            className="mb-12 pb-6 border-b border-[#111115]/15 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6"
          >
            <div>
              <p className="kinetic-subtext font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#52525B] mb-2">
                02. SECTION 02 // ROYAL MINT SECTORS
              </p>
              <div className="overflow-hidden">
                <h2 className="kinetic-line font-display text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-[-0.03em] text-[#0B0B0D]">
                  Problem Domains
                </h2>
              </div>
              <p className="kinetic-subtext mt-3 max-w-2xl text-sm sm:text-base text-[#3F3F46] leading-relaxed">
                {domains.subheading}
              </p>
            </div>

            <div className="kinetic-subtext shrink-0 self-start lg:self-end">
              <div className="inline-flex flex-col items-start rounded-[4px] border-2 border-[#D90429] bg-[#F3EFE6]/90 px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#D90429] -rotate-2 shadow-[2px_3px_0px_rgba(217,4,41,0.25)]">
                <span>{domains.eyebrow}</span>
              </div>
            </div>
          </div>

          {/* 3-Column Royal Mint Paper Dossier Cards Grid */}
          <div
            ref={gridRef}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7"
          >
            {items.map((domain) => {
              const shortTier = domain.tier
                .replace(/^CLEARANCE:\s*/i, "")
                .trim();

              return (
                <article
                  key={domain.id}
                  onClick={() => handleOpenBlueprint(domain)}
                  className="mint-domain-card group flex flex-col rounded-xl border-2 border-[#D90429] bg-[#FAF7F0] p-6 transition-all duration-200 hover:-translate-y-1 cursor-pointer"
                  style={{
                    boxShadow: "0 5px 0 #D90429, 0 14px 28px rgba(17, 17, 21, 0.08)",
                  }}
                >
                  {/* Card Top Meta Row: Target Codename + Solid Crimson Clearance Pill */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#D90429]">
                      {domain.codename}
                    </span>
                    <span className="inline-flex items-center rounded-full bg-[#D90429] px-3 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-white shrink-0">
                      {shortTier}
                    </span>
                  </div>

                  {/* Card Heading */}
                  <h3 className="mt-3.5 font-display text-2xl sm:text-[1.6rem] font-black uppercase leading-[1.08] tracking-[-0.02em] text-[#0B0B0D]">
                    {domain.title}
                  </h3>

                  {/* Summary */}
                  <p className="mt-2.5 text-sm text-[#3F3F46] leading-relaxed">
                    {domain.summary}
                  </p>

                  {/* Tech Stack Tags */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {domain.techTags?.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-[4px] border border-[#0B0B0D]/15 bg-[#ECE6DA] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-[#18181B]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Full-Width Obsidian Action Button */}
                  <div className="mt-auto pt-6">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleOpenBlueprint(domain);
                      }}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#0B0B0D] px-4 py-3 font-mono text-xs font-bold uppercase tracking-[0.16em] text-white transition-colors duration-200 group-hover:bg-[#D90429] cursor-pointer"
                    >
                      <span>INSPECT BLUEPRINT</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      {/* Signature Crimson Band Transition */}
      <div
        className="h-2.5 w-full bg-gradient-to-r from-[#8B0000] via-[#E50914] to-[#D90429]"
        aria-hidden="true"
      />

      {/* Phase 02 Locked Teaser below Phase 1 */}
      <div className="max-w-7xl mx-auto mt-20 px-4 sm:px-6 lg:px-8 pb-20">
        <VaultCoreScrollCanvas />
      </div>

      {/* Blueprint Dossier Modal (Portaled above sticky navbar) */}
      {activeDomain &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="domain-blueprint-title"
            className="fixed inset-0 z-[90] flex items-center justify-center overflow-y-auto bg-black/80 backdrop-blur-md p-4 pt-20 pb-6"
            onClick={() => setActiveDomain(null)}
          >
            <div
              className="relative w-full max-w-2xl rounded-2xl border border-white/15 bg-[#0B0B0F]/95 p-6 sm:p-8 text-[#F4F4F5] shadow-[0_24px_80px_rgba(0,0,0,0.92)]"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                aria-label="Close dossier"
                onClick={() => {
                  playTacticalClick();
                  setActiveDomain(null);
                }}
                className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-white/[0.06] text-[#D4D4D8] transition-colors hover:border-[#E50914] hover:bg-[#E50914] hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex flex-wrap items-center gap-2.5 pr-10 font-mono text-[11px] uppercase tracking-[0.2em]">
                <span className="text-[#E50914] font-bold">
                  {activeDomain.codename}
                </span>
                <span className="rounded bg-[#F59E0B]/15 border border-[#F59E0B]/40 px-2.5 py-0.5 text-[10px] text-[#F59E0B]">
                  {activeDomain.tier}
                </span>
              </div>

              <h3
                id="domain-blueprint-title"
                className="mt-3 font-display text-3xl sm:text-4xl font-black uppercase tracking-tight text-white"
              >
                {activeDomain.title}
              </h3>

              <div className="mt-5 space-y-4">
                <div>
                  <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#E50914] mb-1.5">
                    <Terminal className="h-3.5 w-3.5" />
                    <span>CHALLENGE BRIEF</span>
                  </div>
                  <p className="text-sm sm:text-base text-[#E4E4E7] leading-relaxed">
                    {activeDomain.challengeBrief}
                  </p>
                  <p className="mt-2 text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                    {activeDomain.summary}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="rounded-lg border border-white/10 bg-white/[0.03] p-4">
                    <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#F59E0B] mb-1.5">
                      <Layers className="h-3.5 w-3.5" />
                      <span>EXPECTED DELIVERABLES</span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#D4D4D8] leading-relaxed">
                      {activeDomain.deliverables}
                    </p>
                  </div>

                  <div className="rounded-lg border border-white/10 bg-white/[0.03] p-4">
                    <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#E50914] mb-1.5">
                      <Target className="h-3.5 w-3.5" />
                      <span>JUDGING FOCUS</span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#D4D4D8] leading-relaxed">
                      {activeDomain.judgingFocus}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {activeDomain.techTags?.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-white/15 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#F4F4F5]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-white/10 flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => {
                    playTacticalClick();
                    setActiveDomain(null);
                  }}
                  className="rounded-full border border-white/15 px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#D4D4D8] hover:border-white/40 hover:text-white transition-colors cursor-pointer"
                >
                  CLOSE DOSSIER
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playTacticalClick();
                    const domainTitle = activeDomain.title;
                    setActiveDomain(null);
                    onOpenRegister?.(domainTitle);
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#E50914] hover:bg-[#FF1E27] px-6 py-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-white transition-colors cursor-pointer"
                >
                  <ShieldCheck className="h-4 w-4" />
                  <span>SELECT DOMAIN FOR CREW</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
