import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  CheckCircle2,
  Layers,
  ShieldCheck,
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
const DOMAIN_CATEGORIES = [
  "All Sectors",
  ...Array.from(new Set(DOMAIN_ITEMS.map((item) => item.domain).filter(Boolean))),
];

export default function DomainsSection({ onOpenRegister }) {
  const [selectedCategory, setSelectedCategory] = useState("All Sectors");
  const items =
    selectedCategory === "All Sectors"
      ? DOMAIN_ITEMS
      : DOMAIN_ITEMS.filter((item) => item.domain === selectedCategory);

  const [activeDomain, setActiveDomain] = useState(null);

  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const gridRef = useRef(null);
  const modalBackdropRef = useRef(null);
  const modalCardRef = useRef(null);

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

  useEffect(() => {
    const frameId = window.requestAnimationFrame(() => {
      const cards = gridRef.current?.querySelectorAll(".mint-domain-card");
      if (cards?.length && !prefersReducedMotion()) {
        gsap.fromTo(
          cards,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.45,
            stagger: 0.055,
            ease: "power3.out",
            clearProps: "transform",
          }
        );
      }

      ScrollTrigger.refresh();
    });

    return () => window.cancelAnimationFrame(frameId);
  }, [selectedCategory]);

  // Close blueprint modal on Escape key & strictly lock background page scroll while open
  useEffect(() => {
    if (!activeDomain) return undefined;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    window.dispatchEvent(
      new CustomEvent("heist:lenis-toggle", { detail: { paused: true } })
    );

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setActiveDomain(null);
      }
    };

    // Trap wheel events inside the modal card so hovering anywhere over the modal
    // only scrolls the modal itself and never chains to the background page.
    const onBackdropWheel = (e) => {
      const card = modalCardRef.current;
      if (!card || !card.contains(e.target)) {
        if (e.cancelable) e.preventDefault();
        e.stopPropagation();
        return;
      }

      const maxScroll = card.scrollHeight - card.clientHeight;
      if (maxScroll <= 1) {
        if (e.cancelable) e.preventDefault();
        e.stopPropagation();
        return;
      }

      const atTop = card.scrollTop <= 0 && e.deltaY < 0;
      const atBottom = card.scrollTop >= maxScroll - 1 && e.deltaY > 0;
      if (atTop || atBottom) {
        if (e.cancelable) e.preventDefault();
      }
      e.stopPropagation();
    };

    const backdrop = modalBackdropRef.current;
    backdrop?.addEventListener("wheel", onBackdropWheel, { passive: false });
    window.addEventListener("keydown", onKeyDown);

    return () => {
      backdrop?.removeEventListener("wheel", onBackdropWheel);
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.dispatchEvent(
        new CustomEvent("heist:lenis-toggle", { detail: { paused: false } })
      );
    };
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
      {/* #D90A14 Dali Jumpsuit Crimson Problem Domains Band */}
      <div
        className="relative bg-[#D90A14] text-[#FFFFFF] py-20 sm:py-24 px-4 sm:px-6 lg:px-8"
        style={{
          backgroundImage:
            "linear-gradient(rgba(11, 11, 13, 0.14) 1px, transparent 1px), linear-gradient(90deg, rgba(11, 11, 13, 0.14) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      >
        <div className="max-w-7xl mx-auto">
          {/* Top Header Row + Dark Ink Stamp Badge */}
          <div
            ref={headerRef}
            className="mb-12 pb-6 border-b-2 border-[#0B0B0D] flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6"
          >
            <div>
              <p className="kinetic-subtext font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#0B0B0D] mb-2">
                PHASE 01 // ONLINE SCREENING TRACKS
              </p>
              <div className="overflow-hidden">
                <h2 className="kinetic-line font-display text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-[-0.03em] text-[#FFFFFF]">
                  Problem Domains{" "}
                  <span className="text-[#0B0B0D]">for Phase 1</span>
                </h2>
              </div>
              <p className="kinetic-subtext mt-3 max-w-2xl text-sm sm:text-base text-[#F4F4F5] leading-relaxed">
                Choose your crew&apos;s target sector for Phase 1 screening. Inspect the problem brief and expected deliverables before submitting your Phase 1 blueprint.
              </p>
            </div>

            <div className="kinetic-subtext shrink-0 self-start lg:self-end">
              <div className="inline-flex flex-col items-start rounded-[2px] border-2 border-[#0B0B0D] bg-[#0B0B0D] px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#FFFFFF] -rotate-2 shadow-[4px_4px_0px_rgba(11,11,13,0.45)]">
                <span>PHASE 01 // 11 OPEN STATEMENTS</span>
              </div>
            </div>
          </div>

          {/* Domain Category Filter Strip */}
          <div
            className="mb-8 flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Filter problem statements by domain"
          >
            {DOMAIN_CATEGORIES.map((category) => {
              const count =
                category === "All Sectors"
                  ? DOMAIN_ITEMS.length
                  : DOMAIN_ITEMS.filter((item) => item.domain === category).length;
              const isSelected = selectedCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    playTacticalClick();
                    setSelectedCategory(category);
                  }}
                  className={`inline-flex items-center gap-2 rounded-[2px] border-2 px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.12em] transition-all duration-150 cursor-pointer ${
                    isSelected
                      ? "border-[#0B0B0D] bg-[#FFFFFF] text-[#0B0B0D] shadow-[3px_3px_0px_#0B0B0D]"
                      : "border-[#0B0B0D] bg-[#0B0B0D]/80 text-[#F4F4F5] hover:bg-[#0B0B0D] hover:text-[#FFFFFF]"
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`rounded-[2px] px-1.5 py-0.5 text-[10px] ${
                      isSelected
                        ? "bg-[#E50914] text-white"
                        : "bg-white/15 text-[#F4F4F5]"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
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
                  className="mint-domain-card group flex flex-col rounded-[2px] border-2 border-[#0B0B0D] bg-[#0B0B0D] hover:bg-[#121216] p-6 transition-all duration-200 hover:-translate-y-1 cursor-pointer"
                  style={{
                    boxShadow: "6px 6px 0px #0B0B0D",
                  }}
                >
                  {/* Card Top Meta Row: Target Codename + Bullion Gold Clearance Badge */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#E50914]">
                      {domain.codename}
                    </span>
                    <span className="inline-flex items-center rounded-[2px] border border-[#D4AF37] bg-[#18181D] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#D4AF37] shrink-0">
                      {shortTier}
                    </span>
                  </div>

                  {/* Card Heading */}
                  <h3 className="mt-3.5 font-display text-2xl sm:text-[1.6rem] font-black uppercase leading-[1.08] tracking-[-0.02em] text-[#FFFFFF]">
                    {domain.title}
                  </h3>

                  {/* Full Domain Track Subtitle */}
                  {domain.domain && (
                    <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#A1A1AA]">
                      {domain.domain}
                    </p>
                  )}

                  {/* Summary */}
                  <p className="mt-2.5 text-sm text-[#D4D4D8] leading-relaxed line-clamp-4">
                    {domain.summary}
                  </p>

                  {/* Tech Stack Tags */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {domain.techTags?.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-[2px] border border-[#2E2E36] bg-[#18181D] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-[#F4F4F5]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Full-Width Crimson Action Button */}
                  <div className="mt-auto pt-6">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleOpenBlueprint(domain);
                      }}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-[2px] border-2 border-[#E50914] bg-[#E50914] px-4 py-3 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#FFFFFF] transition-colors duration-200 hover:border-[#D4AF37] cursor-pointer"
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

      {/* Phase 02 Surprise Header & Gold Bar Vault Reveal */}
      <div className="relative pt-16 sm:pt-20 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-black uppercase tracking-[-0.03em] text-white">
            Phase 2:{" "}
            <span className="text-[#E50914]">The Surprise Vault</span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-[#A1A1AA]">
            No leaked briefs. No pre-announced tracks. Shortlisted crews enter a high-stakes 8-hour surprise protocol unveiled only inside the SVCE Vault—scroll down to breach the core.
          </p>
        </div>

        <div className="max-w-7xl mx-auto mt-8">
          <VaultCoreScrollCanvas key={selectedCategory} />
        </div>
      </div>

      {/* Blueprint Dossier Modal (Portaled above sticky navbar) */}
      {activeDomain &&
        createPortal(
          <div
            ref={modalBackdropRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="domain-blueprint-title"
            data-lenis-prevent
            className="fixed inset-0 z-[90] flex items-center justify-center overflow-hidden bg-black/80 backdrop-blur-md p-4 pt-20 pb-6"
            onClick={() => setActiveDomain(null)}
          >
            <div
              ref={modalCardRef}
              data-lenis-prevent
              className="relative w-full max-w-2xl max-h-[calc(100vh-6.5rem)] overflow-y-auto overscroll-contain rounded-2xl border border-white/15 bg-[#0B0B0F]/95 p-6 sm:p-8 text-[#F4F4F5] shadow-[0_24px_80px_rgba(0,0,0,0.92)]"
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
                  {activeDomain.domain || activeDomain.tier}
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
                    <span>PROBLEM BRIEF</span>
                  </div>
                  <p className="text-sm sm:text-base text-[#E4E4E7] leading-relaxed">
                    {activeDomain.challengeBrief}
                  </p>
                </div>

                <div className="rounded-lg border border-white/10 bg-white/[0.03] p-4 sm:p-5">
                  <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#F59E0B] mb-3">
                    <Layers className="h-3.5 w-3.5" />
                    <span>EXPECTED DELIVERABLES</span>
                  </div>
                  {activeDomain.deliverablesList?.length ? (
                    <ul className="space-y-2">
                      {activeDomain.deliverablesList.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-[#D4D4D8] leading-relaxed"
                        >
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#E50914] mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-xs sm:text-sm text-[#D4D4D8] leading-relaxed">
                      {activeDomain.deliverables}
                    </p>
                  )}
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
