import React, { useState, useEffect, useRef, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  Crosshair,
  X,
  ShieldCheck,
  Terminal,
  Target,
  Layers,
} from "lucide-react";
import { eventData } from "../data/eventData";
import VaultCoreScrollCanvas from "./VaultCoreScrollCanvas";
import {
  animateKineticSectionHeader,
  prefersReducedMotion,
} from "../utils/heistMotion";
import { playTacticalClick } from "../utils/soundEngine";

gsap.registerPlugin(ScrollTrigger);

const NESTED_STEP = 56;
const FANNED_STEP = 92;
const DOMAIN_ITEMS = eventData.domains.items || [];

export default function DomainsSection({ onOpenRegister }) {
  const { domains } = eventData;
  const items = DOMAIN_ITEMS;
  const total = items.length;

  const [hoveredIdx, setHoveredIdx] = useState(null);
  const [extractedId, setExtractedId] = useState(null);

  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const deckWrapperRef = useRef(null);
  const cardRefs = useRef([]);
  const fanProgressRef = useRef(1);

  const extractedIdx = items.findIndex((d) => d.id === extractedId);

  // Sync GSAP positions for all cards based on fanProgress, hoveredIdx, and extractedIdx
  const layoutCards = useCallback(
    (animate = true) => {
      const cards = cardRefs.current;
      if (!cards.length) return;

      const fan = fanProgressRef.current;
      const step = NESTED_STEP + (FANNED_STEP - NESTED_STEP) * fan;
      const reduced = prefersReducedMotion();
      const dur = animate && !reduced ? 0.48 : 0;

      // Calculate dynamic deck container height so cards never clip or overlap next section
      if (deckWrapperRef.current) {
        const baseHeight = (total - 1) * step + 170;
        const targetHeight = extractedIdx !== -1 ? baseHeight + 300 : baseHeight;
        gsap.to(deckWrapperRef.current, {
          height: targetHeight,
          duration: dur,
          ease: "power3.out",
          overwrite: "auto",
        });
      }

      items.forEach((item, idx) => {
        const el = cards[idx];
        if (!el) return;

        // Back-to-front progressive scale: 0.94 at back -> 1.0 at front
        const baseScale = 0.94 + (0.06 * idx) / Math.max(1, total - 1);
        let targetY = idx * step;
        let targetScale = baseScale;
        let targetOpacity = 1;
        let targetZIndex = 10 + idx;

        if (extractedIdx !== -1) {
          if (idx === extractedIdx) {
            targetY = idx * 46;
            targetScale = 1;
            targetOpacity = 1;
            targetZIndex = 50;
          } else if (idx < extractedIdx) {
            targetY = idx * 40;
            targetScale = 0.95;
            targetOpacity = 0.45;
            targetZIndex = 10 + idx;
          } else {
            // Push cards below the expanded dossier down cleanly
            targetY = idx * 40 + 340;
            targetScale = 0.95;
            targetOpacity = 0.45;
            targetZIndex = 10 + idx;
          }
        } else if (hoveredIdx !== null) {
          if (idx === hoveredIdx) {
            targetY -= 28;
            targetScale = 1.02;
            targetZIndex = 40;
          } else if (idx < hoveredIdx) {
            targetY -= 10;
          } else {
            targetY += 18;
          }
        }

        el.style.zIndex = String(targetZIndex);

        if (dur === 0) {
          gsap.set(el, {
            y: targetY,
            scale: targetScale,
            opacity: targetOpacity,
            transformOrigin: "50% 0%",
          });
        } else {
          gsap.to(el, {
            y: targetY,
            scale: targetScale,
            opacity: targetOpacity,
            duration: dur,
            ease: "power3.out",
            transformOrigin: "50% 0%",
            overwrite: "auto",
          });
        }
      });
    },
    [extractedIdx, hoveredIdx, total]
  );

  const layoutCardsRef = useRef(layoutCards);
  useEffect(() => {
    layoutCardsRef.current = layoutCards;
  }, [layoutCards]);

  // Kinetic header + ScrollTrigger fanning choreography (runs ONCE on mount)
  useEffect(() => {
    const section = sectionRef.current;
    const deck = deckWrapperRef.current;
    if (!section || !deck) return undefined;

    fanProgressRef.current = prefersReducedMotion() ? 1 : 0;
    layoutCardsRef.current(false);

    const ctx = gsap.context(() => {
      animateKineticSectionHeader({
        root: headerRef.current,
        trigger: headerRef.current,
      });

      if (!prefersReducedMotion()) {
        const proxy = { progress: 0 };
        gsap.to(proxy, {
          progress: 1,
          ease: "none",
          scrollTrigger: {
            trigger: deck,
            start: "top 82%",
            end: "top 30%",
            scrub: 0.6,
            onUpdate: () => {
              fanProgressRef.current = proxy.progress;
              layoutCardsRef.current(false);
            },
          },
        });
      }
    }, section);

    return () => ctx.revert();
  }, []);

  // Re-layout whenever hover or active extraction changes
  useEffect(() => {
    layoutCards(true);
  }, [hoveredIdx, extractedIdx, layoutCards]);

  // Tap/click outside the deck tucks any extracted card back in
  useEffect(() => {
    if (!extractedId) return undefined;
    const handleOutside = (e) => {
      if (deckWrapperRef.current && !deckWrapperRef.current.contains(e.target)) {
        // Ignore clicks on the quick-filter pill bar
        if (e.target.closest?.("[data-vault-filter-bar]")) return;
        setExtractedId(null);
      }
    };
    document.addEventListener("pointerdown", handleOutside);
    return () => document.removeEventListener("pointerdown", handleOutside);
  }, [extractedId]);

  const handleCardToggle = (id) => {
    playTacticalClick();
    setHoveredIdx(null);
    setExtractedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      ref={sectionRef}
      id="domains"
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 overflow-x-clip"
    >
<<<<<<< HEAD
      <SectorTickerStrip />
=======
      {/* PRESERVED: 999.9 NEURONEXUS Gold Bullion Section (100% Untouched) */}
      <div className="max-w-7xl mx-auto mb-20">
        <VaultCoreScrollCanvas />
      </div>
>>>>>>> origin/feat/awwwards-industrial-3d

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div
          ref={headerRef}
          className="mb-8 border-b-2 border-[#26262C] pb-6 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5"
        >
          <div>
            <p className="kinetic-subtext font-mono text-xs uppercase tracking-[0.24em] text-[#E50914] mb-2">
              {domains.eyebrow}
            </p>
            <div className="overflow-hidden">
              <h2 className="kinetic-line font-display text-3xl sm:text-5xl font-black uppercase tracking-[-0.03em] text-white">
                {domains.heading}
              </h2>
            </div>
            <div className="crimson-laser-line mt-3 h-[2px] w-28 bg-[#E50914]" />
          </div>

          <div className="kinetic-subtext max-w-xl space-y-2">
            <p className="text-sm sm:text-base text-[#D4D4D8] leading-[1.6]">
              {domains.subheading}
            </p>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#E50914]">
              [ CLICK OR TAP ANY CARD IN THE VAULT STACK TO EXTRACT BRIEF ]
            </p>
          </div>
        </div>

        {/* Telemetry Quick-Filter & Direct Jump Bar */}
        <div
          data-vault-filter-bar="true"
          className="max-w-[920px] mx-auto mb-8 flex flex-wrap items-center gap-2"
        >
          <button
            type="button"
            onClick={() => {
              playTacticalClick();
              setExtractedId(null);
            }}
            className={`px-3 py-1.5 rounded-[2px] font-mono text-[11px] uppercase tracking-[0.16em] border-2 transition-colors cursor-pointer ${
              extractedId === null
                ? "bg-[#E50914] border-[#E50914] text-white"
                : "bg-[#0B0B0D] border-[#26262C] text-[#A1A1AA] hover:border-[#E50914] hover:text-white"
            }`}
          >
            ALL TARGETS ({total})
          </button>

          {items.map((domain, idx) => {
            const isActive = extractedId === domain.id;
            return (
              <button
                key={domain.id}
                type="button"
                onClick={() => handleCardToggle(domain.id)}
                className={`px-3 py-1.5 rounded-[2px] font-mono text-[11px] uppercase tracking-[0.16em] border-2 transition-colors cursor-pointer ${
                  isActive
                    ? "bg-[#E50914] border-[#E50914] text-white shadow-[3px_3px_0px_#FFFFFF]"
                    : "bg-[#141418] border-[#26262C] text-[#D4D4D8] hover:border-[#E50914] hover:text-white"
                }`}
              >
                TARGET 0{idx + 1}
              </button>
            );
          })}
        </div>

        {/* Interactive Vault Wallet-Stack Container */}
        <div
          id="c-vault-wallet-stack"
          ref={deckWrapperRef}
          className="relative max-w-[920px] mx-auto w-full select-none"
          style={{ minHeight: "560px" }}
        >
          {items.map((domain, idx) => {
            const isExtracted = extractedId === domain.id;
            const isEven = idx % 2 === 0;
            const plateBg = isEven ? "bg-[#0B0B0D]" : "bg-[#141418]";

            return (
              <article
                key={domain.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse" && extractedId === null) {
                    setHoveredIdx(idx);
                  }
                }}
                onPointerLeave={(e) => {
                  if (e.pointerType === "mouse" && hoveredIdx === idx) {
                    setHoveredIdx(null);
                  }
                }}
                className={`absolute left-0 right-0 top-0 ${plateBg} rounded-[2px] border-2 ${
                  isExtracted ? "border-[#E50914]" : "border-[#26262C]"
                } border-t-[1.5px] border-t-white/25 overflow-hidden transition-colors duration-200`}
                style={{
                  boxShadow: isExtracted
                    ? "4px 4px 0px #E50914, 0 24px 48px rgba(0, 0, 0, 0.9)"
                    : "0 -8px 24px rgba(0, 0, 0, 0.75), 0 18px 36px rgba(0, 0, 0, 0.85)",
                  willChange: "transform, opacity",
                }}
              >
                {/* Solid Crimson Top Bar on Extracted Card */}
                {isExtracted && (
                  <div className="h-1.5 w-full bg-[#E50914]" aria-hidden="true" />
                )}

                {/* Protruding Wallet Index Tab / Header Strip (Always Visible) */}
                <div
                  role="button"
                  tabIndex={0}
                  aria-expanded={isExtracted}
                  onClick={() => handleCardToggle(domain.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handleCardToggle(domain.id);
                    }
                  }}
                  className="px-5 sm:px-7 py-4 sm:py-5 flex flex-wrap items-center justify-between gap-3 cursor-pointer border-b border-[#26262C]"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#E50914] font-bold">
                      <Crosshair className="w-3.5 h-3.5 shrink-0" />
                      <span>{domain.codename}</span>
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl font-black uppercase tracking-tight text-white mt-1 truncate">
                      {domain.title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2.5 shrink-0">
                    <span className="px-2.5 py-1 rounded-[2px] bg-[#050505] border border-[#26262C] font-mono text-[10px] uppercase tracking-[0.18em] text-[#D4AF37]">
                      {domain.tier}
                    </span>

                    {isExtracted ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[2px] bg-[#E50914] text-white font-mono text-[10px] font-bold uppercase tracking-[0.16em]">
                        <span>CLOSE CARD</span>
                        <X className="w-3.5 h-3.5" />
                      </span>
                    ) : (
                      <span className="px-2.5 py-1 rounded-[2px] bg-[#1A1A20] border border-[#26262C] font-mono text-[10px] uppercase tracking-[0.16em] text-[#A1A1AA]">
                        EXTRACT ↗
                      </span>
                    )}
                  </div>
                </div>

                {/* Expanded Dossier Content (Visible when Extracted) */}
                {isExtracted && (
                  <div className="p-5 sm:p-7 space-y-5 bg-[#0B0B0D]">
                    {/* Problem Statement Brief */}
                    <div>
                      <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#E50914] mb-1.5">
                        <Terminal className="w-3.5 h-3.5" />
                        <span>PROBLEM STATEMENT BRIEF</span>
                      </div>
                      <p className="text-sm sm:text-base text-[#F4F4F5] leading-[1.6]">
                        {domain.challengeBrief}
                      </p>
                      <p className="text-xs sm:text-sm text-[#A1A1AA] mt-2 leading-[1.6]">
                        {domain.summary}
                      </p>
                    </div>

                    {/* Deliverables & Judging Focus Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-[#141418] border border-[#26262C] rounded-[2px] p-4">
                        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#D4AF37] mb-1.5">
                          <Layers className="w-3.5 h-3.5" />
                          <span>KEY TECHNICAL DELIVERABLES</span>
                        </div>
                        <p className="text-xs sm:text-sm text-[#D4D4D8] leading-relaxed">
                          {domain.deliverables}
                        </p>
                      </div>

                      <div className="bg-[#141418] border border-[#26262C] rounded-[2px] p-4">
                        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#E50914] mb-1.5">
                          <Target className="w-3.5 h-3.5" />
                          <span>JUDGING FOCUS</span>
                        </div>
                        <p className="text-xs sm:text-sm text-[#D4D4D8] leading-relaxed">
                          {domain.judgingFocus}
                        </p>
                      </div>
                    </div>

                    {/* Recommended Stack Tags + Registration CTA */}
                    <div className="pt-3 border-t border-[#26262C] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {domain.techTags?.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 rounded-[2px] bg-[#141418] border border-[#26262C] font-mono text-[11px] uppercase tracking-wider text-[#F4F4F5]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          playTacticalClick();
                          onOpenRegister?.(domain.title);
                        }}
                        className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-[2px] bg-[#E50914] hover:bg-[#FF1E27] text-white font-mono text-xs font-bold uppercase tracking-[0.14em] border-2 border-[#E50914] active:translate-x-[2px] active:translate-y-[2px] transition-all cursor-pointer shrink-0"
                        style={{ boxShadow: "4px 4px 0px #FFFFFF" }}
                      >
                        <ShieldCheck className="w-4 h-4" />
                        <span>LOCK THIS DOMAIN FOR CREW (PHASE 1 — FREE)</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
<<<<<<< HEAD

      {/* Phase 02 Locked Teaser anchored below Phase 1 Problem Statements */}
      <div className="border-t border-white/10">
        <VaultCoreScrollCanvas />
      </div>

      <aside
        ref={previewRef}
        className={`domain-preview-card${
          activePreview && finePointerEnabled && !activeBlueprint
            ? " is-visible"
            : ""
        }`}
        aria-hidden="true"
      >
        {activePreview && (
          <>
            <div className="domain-preview-card-head">
              <span>
                TARGET {getTargetNumber(activePreview.codename, 0)}{" "}
                <b>// {getTrackCodename(activePreview.codename)}</b>
              </span>
              <span>{activePreview.tier}</span>
            </div>
            <div className="domain-preview-emblem">
              <span className="domain-preview-index">
                {getTargetNumber(activePreview.codename, 0)}
              </span>
              <DossierArtwork
                index={domains.items.findIndex(
                  (item) => item.id === activePreview.id
                )}
              />
              <span className="domain-preview-crosshair" />
            </div>
            <div className="domain-preview-card-foot">
              <span>{activePreview.title}</span>
              <span>VISUAL DOSSIER</span>
            </div>
          </>
        )}
      </aside>

      {activeBlueprint && (
        <div
          className="domain-modal-backdrop"
          role="presentation"
          onClick={closeBlueprint}
        >
          <div
            className="ios-glass-modal domain-modal-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="blueprint-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeBlueprint}
              aria-label="Close blueprint modal"
              className="domain-modal-close"
            >
              <X aria-hidden="true" />
            </button>

            <div className="domain-modal-overline">
              <span>{activeBlueprint.codename}</span>
              <span>{activeBlueprint.tier}</span>
            </div>
            <h3 id="blueprint-modal-title">{activeBlueprint.title}</h3>
            <p className="domain-modal-summary">{activeBlueprint.summary}</p>

            <section className="domain-modal-brief">
              <h4>Challenge Angles</h4>
              <p>{activeBlueprint.challengeBrief}</p>
            </section>

            <section className="domain-modal-deliverables">
              <h4>
                <FileCode2 aria-hidden="true" />
                Expected Deliverables
              </h4>
              <p>{activeBlueprint.deliverables}</p>
            </section>

            <div className="domain-modal-tags" aria-label="Suggested technologies">
              {activeBlueprint.techTags.map((tag) => (
                <span key={tag} className="domain-modal-tech-tag">
                  {tag}
                </span>
              ))}
            </div>

            <div className="domain-modal-actions">
              <button type="button" onClick={closeBlueprint}>
                Close Dossier
              </button>
              <MagneticWrap strength={0.2}>
                <a
                  href={eventMeta.registrationUrl}
                  target={regTarget}
                  rel={regRel}
                  onClick={(event) => {
                    playTacticalClick();
                    triggerBurstFromEvent(event, 18, true);
                  }}
                >
                  SELECT DOMAIN FOR PHASE 1 CREW <ArrowUpRight aria-hidden="true" />
                </a>
              </MagneticWrap>
            </div>
          </div>
        </div>
      )}
=======
>>>>>>> origin/feat/awwwards-industrial-3d
    </section>
  );
}
