import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, ChevronRight, FileCode2, Shield, X } from "lucide-react";
import { eventData } from "../data/eventData";
import {
  OrigamiBirdSVG,
  ProfessorGlassesSVG,
  RedJumpsuitOperativeSVG,
} from "./HeistCharacters";
import MagneticWrap from "./MagneticWrap";
import { MiniMoneyHeistNote } from "./MoneyHeistNoteSVG";
import SectorTickerStrip from "./SectorTickerStrip";
import VaultCoreScrollCanvas from "./VaultCoreScrollCanvas";
import { animateRevealStagger, HEIST_MOTION } from "../utils/heistMotion";
import { playTacticalClick } from "../utils/soundEngine";
import { triggerBurstFromEvent } from "../utils/heistEvents";

gsap.registerPlugin(ScrollTrigger);

function getTargetNumber(codename, index) {
  return codename.match(/\d+/)?.[0] || String(index + 1).padStart(2, "0");
}

function getTrackCodename(codename) {
  return codename.split("//")[1]?.trim() || codename;
}

function DossierArtwork({ index }) {
  if (index === 5) {
    return (
      <>
        <ProfessorGlassesSVG className="domain-preview-glasses" />
        <OrigamiBirdSVG className="domain-preview-crane" />
      </>
    );
  }

  return (
    <>
      <RedJumpsuitOperativeSVG
        hooded
        className="domain-preview-operative"
      />
      {index === 2 && (
        <MiniMoneyHeistNote
          variant="mint"
          className="domain-preview-banknote"
        />
      )}
    </>
  );
}

function createPreviewMotion(preview) {
  return {
    x: gsap.quickTo(preview, "x", { duration: 0.32, ease: "power3.out" }),
    y: gsap.quickTo(preview, "y", { duration: 0.32, ease: "power3.out" }),
    rotateX: gsap.quickTo(preview, "rotationX", {
      duration: 0.38,
      ease: "power3.out",
    }),
    rotateY: gsap.quickTo(preview, "rotationY", {
      duration: 0.38,
      ease: "power3.out",
    }),
  };
}

export default function DomainsSection() {
  const { domains, eventMeta } = eventData;
  const [activeBlueprint, setActiveBlueprint] = useState(null);
  const [activePreview, setActivePreview] = useState(null);
  const [finePointerEnabled, setFinePointerEnabled] = useState(false);
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const listRef = useRef(null);
  const previewRef = useRef(null);
  const previewMotionRef = useRef(null);
  const finePointerRef = useRef(false);

  const regTarget = eventMeta.openRegistrationInNewTab ? "_blank" : undefined;
  const regRel = eventMeta.openRegistrationInNewTab ? "noreferrer" : undefined;

  useEffect(() => {
    const pointerQuery = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (min-width: 900px)"
    );
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const syncMedia = () => {
      const enabled = pointerQuery.matches && !motionQuery.matches;
      finePointerRef.current = enabled;
      setFinePointerEnabled(enabled);
    };
    syncMedia();
    pointerQuery.addEventListener("change", syncMedia);
    motionQuery.addEventListener("change", syncMedia);

    const context = gsap.context(() => {
      if (headerRef.current) {
        animateRevealStagger({
          targets: headerRef.current.children,
          trigger: headerRef.current,
          y: HEIST_MOTION.yHeader,
          duration: HEIST_MOTION.headerDuration,
          stagger: HEIST_MOTION.headerStagger,
          start: HEIST_MOTION.scrollStart,
        });
      }

      if (listRef.current) {
        const rows = listRef.current.querySelectorAll(".domain-target-row");
        animateRevealStagger({
          targets: rows,
          trigger: listRef.current,
          y: HEIST_MOTION.yCard,
          duration: HEIST_MOTION.cardDuration,
          stagger: HEIST_MOTION.stagger,
          start: "top 82%",
        });
      }
    }, sectionRef);

    return () => {
      pointerQuery.removeEventListener("change", syncMedia);
      motionQuery.removeEventListener("change", syncMedia);
      context.revert();
    };
  }, []);

  useEffect(() => {
    const preview = previewRef.current;
    if (!finePointerRef.current || !preview) {
      previewMotionRef.current = null;
      return undefined;
    }

    const context = gsap.context(() => {
      gsap.set(preview, {
        transformPerspective: 900,
        transformOrigin: "center",
      });
      previewMotionRef.current = createPreviewMotion(preview);
    }, sectionRef);

    return () => {
      previewMotionRef.current = null;
      gsap.killTweensOf(preview);
      context.revert();
    };
  }, [finePointerEnabled]);

  useEffect(() => {
    if (!activeBlueprint) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        playTacticalClick();
        setActiveBlueprint(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeBlueprint]);

  const openBlueprint = (item) => {
    playTacticalClick();
    setActiveBlueprint(item);
  };

  const closeBlueprint = () => {
    playTacticalClick();
    setActiveBlueprint(null);
  };

  const resetPreview = () => {
    setActivePreview(null);
    const motion = previewMotionRef.current;
    if (!motion) return;
    motion.x(0);
    motion.y(0);
    motion.rotateX(0);
    motion.rotateY(0);
  };

  const movePreview = (event, immediate = false) => {
    const motion = previewMotionRef.current;
    if (!motion || !finePointerRef.current) return;
    const normalizedX = (event.clientX / window.innerWidth - 0.5) * 2;
    const normalizedY = (event.clientY / window.innerHeight - 0.5) * 2;
    const card = previewRef.current;
    const cardWidth = (card?.offsetWidth || 290) + 24;
    const cardHeight = (card?.offsetHeight || 360) + 52;
    const x = Math.max(
      12,
      Math.min(event.clientX + 20, window.innerWidth - cardWidth - 12)
    );
    const y = Math.max(
      12,
      Math.min(event.clientY + 18, window.innerHeight - cardHeight - 12)
    );
    const rotationX = normalizedY * -5;
    const rotationY = normalizedX * 7;

    if (immediate) {
      gsap.killTweensOf(card);
      gsap.set(card, { x, y, rotationX, rotationY });
      previewMotionRef.current = createPreviewMotion(card);
      return;
    }
    motion.x(x);
    motion.y(y);
    motion.rotateX(rotationX);
    motion.rotateY(rotationY);
  };

  return (
    <section
      ref={sectionRef}
      id="domains"
      className="domains-vault-section"
      onPointerLeave={resetPreview}
      onPointerMove={movePreview}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          resetPreview();
        }
      }}
    >
      <SectorTickerStrip />

      <div className="domains-vault-shell">
        <header ref={headerRef} className="domains-vault-header">
          <div className="domains-vault-overline">
            <span>— {domains.eyebrow}</span>
          </div>
          <h2>{domains.heading}</h2>
          <p>{domains.subheading}</p>
        </header>

        <div className="domains-vault-layout">
          <div ref={listRef} className="space-y-4 perspective-1400">
            {domains.items.map((item, index) => {
              const targetNumber = getTargetNumber(item.codename, index);
              const isExpanded = activeBlueprint?.id === item.id;

              return (
                <div
                  key={item.id}
                  className={`transition-all duration-200 ${
                    isExpanded
                      ? "shadow-[6px_6px_0px_#E50914] [transform:translateZ(12px)]"
                      : "hover:shadow-[6px_6px_0px_#E50914] hover:[transform:translateZ(8px)]"
                  }`}
                  style={{ transformStyle: "preserve-3d" }}
                >
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() => {
                      playTacticalClick();
                      setActiveBlueprint(isExpanded ? null : item);
                    }}
                    className={`w-full text-left p-5 sm:p-6 border-2 border-l-4 rounded-[2px] flex flex-col lg:flex-row lg:items-center justify-between gap-4 transition-colors duration-200 ${
                      isExpanded
                        ? "bg-[#E50914] border-[#E50914] border-l-[#050505] text-[#FFFFFF]"
                        : "bg-[#0D0D10] border-[#222226] border-l-[#E50914] text-[#F8FAFC] hover:border-[#E50914]"
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
                      <div className="shrink-0">
                        <div
                          className={`font-mono text-[10px] uppercase tracking-[0.22em] ${
                            isExpanded ? "text-[#050505] font-bold" : "text-[#E50914]"
                          }`}
                        >
                          TARGET_{targetNumber}
                        </div>
                        <div
                          className={`font-mono text-xs font-bold uppercase tracking-wider ${
                            isExpanded ? "text-[#FFFFFF]" : "text-[#D4D4D8]"
                          }`}
                        >
                          {targetNumber} // {getTrackCodename(item.codename)}
                        </div>
                      </div>

                      <div>
                        <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-wide">
                          {item.title}
                        </h3>
                        <p
                          className={`text-sm mt-1 ${
                            isExpanded ? "text-[#FFFFFF]/90" : "text-[#A1A1AA]"
                          }`}
                        >
                          {item.summary}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 shrink-0">
                      <div className="flex flex-wrap gap-1.5">
                        {item.techTags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className={`px-2 py-1 font-mono text-[10px] uppercase tracking-wider border ${
                              isExpanded
                                ? "bg-[#050505] border-[#050505] text-[#FFFFFF]"
                                : "bg-[#050505] border-[#222226] text-[#D4D4D8]"
                            }`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-wider border ${
                          isExpanded
                            ? "bg-[#050505] border-[#050505] text-[#FFFFFF]"
                            : "bg-[#141418] border-[#222226] text-[#E50914]"
                        }`}
                      >
                        <Shield className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{item.tier}</span>
                        <ChevronRight
                          className={`w-4 h-4 transition-transform duration-200 ${
                            isExpanded ? "rotate-90" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </button>

                  {isExpanded && (
                    <div className="bg-[#08080A] border-2 border-t-0 border-[#E50914] p-6 sm:p-7 space-y-5 origin-top">
                      <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                        <div className="space-y-3 max-w-3xl">
                          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E50914] font-bold">
                            VAULT BLUEPRINT // PROBLEM BRIEF
                          </div>
                          <p className="text-sm sm:text-base text-[#D4D4D8] leading-relaxed">
                            {item.problemStatement || item.summary}
                          </p>
                        </div>

                        <div className="shrink-0">
                          <a
                            href={eventMeta.registrationUrl || "#register"}
                            target={regTarget}
                            rel={regRel}
                            onClick={(e) => {
                              playTacticalClick();
                              triggerBurstFromEvent(e);
                            }}
                            className="btn-brutalist-press inline-flex items-center gap-2 px-5 py-3 bg-[#E50914] text-[#FFFFFF] font-mono text-xs font-bold uppercase tracking-[0.16em] border-2 border-[#050505]"
                          >
                            <span>SELECT DOMAIN FOR CREW</span>
                            <ArrowUpRight className="w-4 h-4" />
                          </a>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-[#222226] flex flex-wrap items-center gap-2">
                        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A1A1AA] mr-2">
                          TECH STACK:
                        </span>
                        {item.techTags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 bg-[#0D0D10] border border-[#222226] font-mono text-[11px] text-[#F8FAFC]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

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
    </section>
  );
}
