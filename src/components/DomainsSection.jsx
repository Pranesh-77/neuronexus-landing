import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  Brain,
  ChevronRight,
  Cpu,
  FileCode2,
  HeartPulse,
  Landmark,
  Shield,
  Sparkles,
  X,
} from "lucide-react";
import { eventData } from "../data/eventData";
import { DomainCharacterArtwork } from "./HeistCharacters";
import { SectionHeader } from "./HeistMotifs";
import MagneticWrap from "./MagneticWrap";
import { playTacticalClick } from "../utils/soundEngine";
import { triggerBurstFromEvent } from "../utils/heistEvents";

gsap.registerPlugin(ScrollTrigger);

const DOMAIN_ICONS = {
  brain: Brain,
  shield: Shield,
  landmark: Landmark,
  heartPulse: HeartPulse,
  cpu: Cpu,
  sparkles: Sparkles,
};

function getTargetNumber(codename, index) {
  return codename.match(/\d+/)?.[0] || String(index + 1).padStart(2, "0");
}

function getCrewCodename(codename) {
  return codename.split("//")[1]?.trim() || codename;
}

export default function DomainsSection() {
  const { domains, eventMeta } = eventData;
  const [activeBlueprint, setActiveBlueprint] = useState(null);
  const [activePreview, setActivePreview] = useState(null);
  const sectionRef = useRef(null);
  const listRef = useRef(null);
  const previewRef = useRef(null);
  const previewMotionRef = useRef(null);
  const finePointerRef = useRef(false);

  const regTarget = eventMeta.openRegistrationInNewTab ? "_blank" : undefined;
  const regRel = eventMeta.openRegistrationInNewTab ? "noreferrer" : undefined;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    finePointerRef.current =
      !reduced &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    const context = gsap.context(() => {
      if (!reduced) {
        const rows = gsap.utils.toArray(".domain-target-row");
        gsap.fromTo(
          rows,
          { y: 24, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.72,
            stagger: 0.075,
            ease: "power3.out",
            scrollTrigger: {
              trigger: listRef.current,
              start: "top 82%",
              once: true,
            },
          }
        );
      }

      if (!reduced && finePointerRef.current) {
        const preview = previewRef.current;
        gsap.set(preview, { transformPerspective: 900, transformOrigin: "center" });
        previewMotionRef.current = {
          x: gsap.quickTo(preview, "x", { duration: 0.24, ease: "power3.out" }),
          y: gsap.quickTo(preview, "y", { duration: 0.24, ease: "power3.out" }),
          rotateX: gsap.quickTo(preview, "rotationX", {
            duration: 0.35,
            ease: "power3.out",
          }),
          rotateY: gsap.quickTo(preview, "rotationY", {
            duration: 0.35,
            ease: "power3.out",
          }),
        };
      }
    }, section);

    return () => {
      previewMotionRef.current = null;
      context.revert();
    };
  }, []);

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

  const movePreview = (event) => {
    const motion = previewMotionRef.current;
    if (!motion) return;

    const cardWidth = 340;
    const cardHeight = 370;
    const x = Math.max(
      12,
      Math.min(event.clientX + 24, window.innerWidth - cardWidth - 12)
    );
    const y = Math.max(
      12,
      Math.min(event.clientY + 20, window.innerHeight - cardHeight - 12)
    );
    const normalizedX = (event.clientX / window.innerWidth - 0.5) * 2;
    const normalizedY = (event.clientY / window.innerHeight - 0.5) * 2;

    motion.x(x);
    motion.y(y);
    motion.rotateX(normalizedY * -5);
    motion.rotateY(normalizedX * 7);
  };

  const openBlueprint = (item) => {
    playTacticalClick();
    setActivePreview(null);
    setActiveBlueprint(item);
  };

  const closeBlueprint = () => {
    playTacticalClick();
    setActiveBlueprint(null);
  };

  return (
    <section
      ref={sectionRef}
      id="domains"
      className="relative border-b border-white/10 bg-[#09090D]/75 heist-blueprint-grid"
      onPointerLeave={() => setActivePreview(null)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setActivePreview(null);
        }
      }}
    >
      <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-28">
        <SectionHeader
          eyebrow={domains.eyebrow}
          heading={domains.heading}
          subheading={domains.subheading}
          decodeEyebrow
        />

        <div ref={listRef} className="domain-target-index mt-12 border-t border-white/20">
          {domains.items.map((item, index) => {
            const Icon = DOMAIN_ICONS[item.icon] || Brain;
            const targetNumber = getTargetNumber(item.codename, index);
            const isActive = activePreview?.id === item.id;
            const isDimmed = activePreview && !isActive;

            return (
              <button
                type="button"
                key={item.id}
                className={`domain-target-row group w-full text-left ${
                  isActive ? "is-active" : ""
                } ${isDimmed ? "is-dimmed" : ""}`}
                aria-expanded={activeBlueprint?.id === item.id}
                onPointerEnter={(event) => {
                  if (!finePointerRef.current) return;
                  setActivePreview(item);
                  movePreview(event);
                }}
                onPointerMove={movePreview}
                onFocus={() => {
                  if (finePointerRef.current) setActivePreview(item);
                }}
                onClick={() => openBlueprint(item)}
              >
                <span className="domain-row-index">
                  <span>TARGET_{targetNumber}</span>
                  <span className="domain-row-codename">
                    {targetNumber} // {getCrewCodename(item.codename)}
                  </span>
                </span>

                <span className="domain-row-main">
                  <span className="domain-row-title">{item.title}</span>
                  <span className="domain-row-summary">{item.summary}</span>
                </span>

                <span className="domain-row-meta">
                  <span className="domain-row-tags">
                    {item.techTags.slice(0, 3).map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </span>
                  <span className="domain-row-action">
                    <Icon aria-hidden="true" />
                    <span>{item.tier}</span>
                    <ChevronRight aria-hidden="true" />
                  </span>
                </span>
                <span className="domain-row-laser" aria-hidden="true" />
              </button>
            );
          })}
        </div>
      </div>

      <div
        ref={previewRef}
        className={`domain-preview ${activePreview ? "is-visible" : ""}`}
        aria-hidden="true"
      >
        {activePreview && (
          <div className="domain-preview-tilt" data-domain={activePreview.id}>
            <div className="domain-preview-head">
              <span>{activePreview.codename}</span>
              <span>{activePreview.tier}</span>
            </div>
            <div className="domain-preview-art">
              <span className="domain-preview-index">
                {getTargetNumber(activePreview.codename, 0)}
              </span>
              <DomainCharacterArtwork domainId={activePreview.id} />
              <span className="domain-preview-crosshair" />
            </div>
            <div className="domain-preview-foot">
              <span>{activePreview.title}</span>
              <span>VISUAL DOSSIER</span>
            </div>
          </div>
        )}
      </div>

      {activeBlueprint && (
        <div
          className="domain-modal-backdrop fixed inset-0 z-[60] flex items-center justify-center bg-black/75 p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-labelledby="blueprint-modal-title"
          onClick={closeBlueprint}
        >
          <div
            className="ios-glass-modal domain-modal-panel relative w-full max-w-2xl rounded-2xl p-6 sm:rounded-3xl sm:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeBlueprint}
              aria-label="Close blueprint modal"
              className="absolute right-4 top-4 rounded-full border border-white/15 bg-white/[0.07] p-2 text-[#D4D4D8] transition-colors hover:border-[#FF1E27]/60 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mb-4 flex flex-wrap items-center gap-2 pr-10">
              <span className="domain-modal-codename">
                {activeBlueprint.codename}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#D4D4D8]/80 sm:text-xs">
                {activeBlueprint.tier}
              </span>
            </div>

            <h3
              id="blueprint-modal-title"
              className="mb-3 font-display text-3xl uppercase tracking-wide text-[#F8FAFC] sm:text-4xl"
            >
              {activeBlueprint.title}
            </h3>
            <p className="mb-4 max-w-xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
              {activeBlueprint.summary}
            </p>
            <p className="mb-6 text-sm leading-relaxed text-[#D4D4D8] sm:text-base">
              {activeBlueprint.challengeBrief}
            </p>

            <div className="mb-6 border-y border-white/10 py-4">
              <div className="mb-2 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#FF1E27] sm:text-xs">
                <FileCode2 className="h-4 w-4" />
                <span>{activeBlueprint.deliverables}</span>
              </div>
              <div className="flex flex-wrap gap-2 pt-2">
                {activeBlueprint.techTags.map((tag) => (
                  <span key={tag} className="domain-modal-tech-tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={closeBlueprint}
                className="rounded-full border border-white/15 bg-white/[0.06] px-4 py-2.5 font-mono text-xs uppercase tracking-wider text-[#D4D4D8] transition-colors hover:text-white"
              >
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
                  className="inline-flex items-center gap-1.5 rounded-full ios-glass-cta px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-white"
                >
                  Register Now <ArrowUpRight className="h-4 w-4" />
                </a>
              </MagneticWrap>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
