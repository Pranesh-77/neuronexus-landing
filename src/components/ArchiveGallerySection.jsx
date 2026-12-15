import React, { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Crosshair,
  Expand,
  X,
} from "lucide-react";
import { eventData } from "../data/eventData";
import { SectionHeader } from "./HeistMotifs";
import { prefersReducedMotion } from "../utils/heistMotion";
import { playTacticalClick } from "../utils/soundEngine";

gsap.registerPlugin(ScrollTrigger);

// Symmetric 8-card fanned clutch geometry (desktop >= 768px)
const FAN_SLOTS = [
  { x: -336, y: 42, rotation: -14, scale: 0.93, zIndex: 11 },
  { x: -240, y: 22, rotation: -9, scale: 0.96, zIndex: 12 },
  { x: -144, y: 8, rotation: -4, scale: 0.99, zIndex: 13 },
  { x: -48, y: 0, rotation: -1, scale: 1.04, zIndex: 15 },
  { x: 48, y: 0, rotation: 1, scale: 1.04, zIndex: 15 },
  { x: 144, y: 8, rotation: 4, scale: 0.99, zIndex: 13 },
  { x: 240, y: 22, rotation: 9, scale: 0.96, zIndex: 12 },
  { x: 336, y: 42, rotation: 14, scale: 0.93, zIndex: 11 },
];

function lerp(start, end, t) {
  return start + (end - start) * t;
}

function EvidenceImage({ frame, isBroken, onMarkBroken, className = "" }) {
  if (isBroken) {
    return (
      <div
        className={`w-full h-full bg-[#08080A] flex flex-col items-center justify-center p-4 text-center select-none ${className}`}
      >
        <div className="w-10 h-10 rounded-[2px] border border-[#26262C] bg-[#0D0D10] flex items-center justify-center mb-3 text-[#E50914]">
          <Camera className="w-5 h-5" aria-hidden="true" />
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#E50914] mb-1">
          ARCHIVE FRAME // {frame.index}
        </span>
        <span className="font-mono text-[11px] text-[#F4F4F5] font-semibold leading-snug mb-2">
          {frame.title}
        </span>
        <span className="px-2 py-1 rounded-[2px] bg-[#121216] border border-[#26262C] font-mono text-[10px] text-[#A1A1AA] break-all">
          DROP PHOTO: {frame.placeholderPath}
        </span>
      </div>
    );
  }

  return (
    <img
      src={frame.src}
      alt={`${frame.camTag} — ${frame.title}`}
      loading="lazy"
      draggable={false}
      onError={() => onMarkBroken(frame.id)}
      className={`w-full h-full object-cover select-none ${className}`}
    />
  );
}

export default function ArchiveGallerySection() {
  const { archive } = eventData;
  const frames = archive.frames;

  const sectionRef = useRef(null);
  const clutchRef = useRef(null);
  const cardRefs = useRef([]);
  const quickSettersRef = useRef([]);
  const fanProgressRef = useRef(0);
  const hoveredIndexRef = useRef(null);
  const touchStartXRef = useRef(null);

  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [mobileIndex, setMobileIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [brokenImages, setBrokenImages] = useState({});

  const markImageBroken = useCallback((id) => {
    setBrokenImages((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  }, []);

  // Compute & apply desktop card transforms via gsap.quickTo
  const applyClutchLayout = useCallback(
    (activeHover, progress, immediate = false) => {
      const setters = quickSettersRef.current;
      const cards = cardRefs.current;
      const reduced = prefersReducedMotion();

      frames.forEach((_, idx) => {
        const card = cards[idx];
        const q = setters[idx];
        const slot = FAN_SLOTS[idx] || FAN_SLOTS[0];
        if (!card || !q) return;

        // Scroll-scrubbed base arc position
        let targetX = lerp(0, slot.x, progress);
        let targetY = lerp(0, slot.y, progress);
        let targetRot = lerp(0, slot.rotation, progress);
        let targetScale = lerp(0.94, slot.scale, progress);
        let targetZ = slot.zIndex;

        // Tactile hover spreading: straighten hovered card, lift, and part neighbors
        if (activeHover !== null) {
          if (idx === activeHover) {
            targetY -= 36;
            targetRot = 0;
            targetScale = 1.08;
            targetZ = 40;
          } else {
            const direction = idx < activeHover ? -1 : 1;
            const distance = Math.abs(idx - activeHover);
            const spread = distance === 1 ? 26 : 18;
            targetX += direction * spread;
          }
        }

        card.style.zIndex = String(targetZ);

        if (immediate || reduced) {
          gsap.set(card, {
            x: targetX,
            y: targetY,
            rotation: targetRot,
            scale: targetScale,
          });
        } else {
          q.x(targetX);
          q.y(targetY);
          q.rotation(targetRot);
          q.scale(targetScale);
        }
      });
    },
    [frames]
  );

  // Initialize gsap.quickTo setters + ScrollTrigger scrub fan-out
  useEffect(() => {
    const section = sectionRef.current;
    const clutch = clutchRef.current;
    if (!section || !clutch) return undefined;

    const reduced = prefersReducedMotion();

    const ctx = gsap.context(() => {
      quickSettersRef.current = cardRefs.current.map((card) => {
        if (!card) return null;
        return {
          x: gsap.quickTo(card, "x", { duration: 0.34, ease: "power3.out" }),
          y: gsap.quickTo(card, "y", { duration: 0.34, ease: "power3.out" }),
          rotation: gsap.quickTo(card, "rotation", {
            duration: 0.34,
            ease: "power3.out",
          }),
          scale: gsap.quickTo(card, "scale", {
            duration: 0.3,
            ease: "power3.out",
          }),
        };
      });

      if (reduced) {
        fanProgressRef.current = 1;
        applyClutchLayout(null, 1, true);
        return;
      }

      // Start stacked tightly at center
      fanProgressRef.current = 0;
      applyClutchLayout(null, 0, true);

      ScrollTrigger.create({
        trigger: clutch,
        start: "top 85%",
        end: "center 50%",
        scrub: 0.6,
        onUpdate: (self) => {
          fanProgressRef.current = self.progress;
          applyClutchLayout(hoveredIndexRef.current, self.progress, false);
        },
      });
    }, section);

    return () => ctx.revert();
  }, [applyClutchLayout]);

  const handleCardEnter = (idx) => {
    hoveredIndexRef.current = idx;
    setHoveredIndex(idx);
    applyClutchLayout(idx, fanProgressRef.current, false);
  };

  const handleCardLeave = () => {
    hoveredIndexRef.current = null;
    setHoveredIndex(null);
    applyClutchLayout(null, fanProgressRef.current, false);
  };

  const openLightbox = (idx) => {
    playTacticalClick();
    setLightboxIndex(idx);
  };

  const closeLightbox = useCallback(() => {
    playTacticalClick();
    setLightboxIndex(null);
  }, []);

  const stepLightbox = useCallback(
    (delta) => {
      playTacticalClick();
      setLightboxIndex((prev) => {
        if (prev === null) return null;
        return (prev + delta + frames.length) % frames.length;
      });
    },
    [frames.length]
  );

  // Keyboard navigation for Classified Evidence Lightbox
  useEffect(() => {
    if (lightboxIndex === null) return undefined;

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeLightbox();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        stepLightbox(-1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        stepLightbox(1);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, closeLightbox, stepLightbox]);

  // Mobile swipe handlers
  const stepMobile = (delta) => {
    playTacticalClick();
    setMobileIndex((prev) => (prev + delta + frames.length) % frames.length);
  };

  const handleTouchStart = (event) => {
    touchStartXRef.current = event.changedTouches?.[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event) => {
    if (touchStartXRef.current === null) return;
    const endX = event.changedTouches?.[0]?.clientX ?? touchStartXRef.current;
    const diff = endX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(diff) > 36) {
      stepMobile(diff < 0 ? 1 : -1);
    }
  };

  const activeLightboxFrame =
    lightboxIndex !== null ? frames[lightboxIndex] : null;
  const activeMobileFrame = frames[mobileIndex];

  return (
    <section
      id="archive"
      ref={sectionRef}
      className="relative border-b border-white/5 bg-[#070709]/80 overflow-hidden"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        {/* Accurate SVCE Know-I Club Previous Edition Attribution */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <span className="px-2.5 py-1 rounded-[2px] bg-[#0D0D10] border border-[#26262C] font-mono text-[10px] tracking-[0.2em] uppercase text-[#E50914]">
            {archive.editionBadge}
          </span>
          <span className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.2em] uppercase text-[#A1A1AA]">
            <Crosshair className="w-3.5 h-3.5 text-[#E50914]" aria-hidden="true" />
            <span>8 SURVEILLANCE FRAMES // CLICK TO INSPECT</span>
          </span>
        </div>

        <SectionHeader
          eyebrow={archive.eyebrow}
          heading={archive.heading}
          subheading={archive.subheading}
        />

        {/* DESKTOP: Scroll-Scrubbed #c-clutch Fanned Card Deck (>= 768px) */}
        <div
          ref={clutchRef}
          onMouseLeave={handleCardLeave}
          className="hidden md:flex relative h-[440px] lg:h-[470px] items-center justify-center select-none mt-4"
          aria-label="NEURONEXUS 1.0 fanned evidence card clutch"
        >
          {frames.map((frame, idx) => {
            const isHovered = hoveredIndex === idx;
            return (
              <button
                key={frame.id}
                type="button"
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                onMouseEnter={() => handleCardEnter(idx)}
                onFocus={() => handleCardEnter(idx)}
                onBlur={handleCardLeave}
                onClick={() => openLightbox(idx)}
                style={{ transformOrigin: "50% 85%" }}
                aria-label={`Inspect ${frame.camTag}: ${frame.title}`}
                className={`group absolute w-[220px] lg:w-[238px] h-[310px] lg:h-[332px] rounded-[2px] bg-[#0D0D10] border-2 border-t-[3px] border-t-[#E50914] flex flex-col overflow-hidden text-left cursor-pointer focus:outline-none transition-[border-color,box-shadow] duration-200 ${
                  isHovered
                    ? "border-[#E50914] shadow-[4px_4px_0px_#E50914]"
                    : "border-[#26262C] shadow-[0_14px_28px_rgba(0,0,0,0.72)]"
                }`}
              >
                {/* Top Camera Feed Strip */}
                <div className="px-2.5 py-2 bg-[#111115] border-b border-[#26262C] flex items-center justify-between gap-2 shrink-0">
                  <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#D4D4D8] truncate">
                    {frame.camTag}
                  </span>
                  <span className="px-1.5 py-0.5 rounded-[2px] bg-[#E50914] font-mono text-[10px] font-bold text-white shrink-0">
                    {frame.index}
                  </span>
                </div>

                {/* Crisp Evidence Photo Frame */}
                <div className="relative flex-1 bg-[#08080A] overflow-hidden">
                  <EvidenceImage
                    frame={frame}
                    isBroken={Boolean(brokenImages[frame.id])}
                    onMarkBroken={markImageBroken}
                    className="transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="absolute right-2 bottom-2 w-6 h-6 rounded-[2px] bg-[#0D0D10] border border-[#26262C] flex items-center justify-center text-[#D4D4D8] group-hover:border-[#E50914] group-hover:text-[#E50914] transition-colors">
                    <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>

                {/* Bottom Plate Caption */}
                <div className="px-3 py-2.5 bg-[#0D0D10] border-t border-[#26262C] shrink-0">
                  <p className="font-display text-xs uppercase tracking-[0.06em] text-[#F4F4F5] truncate">
                    {frame.title}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* MOBILE: Touch-Swipe / Stacked Clutch Deck (< 768px) */}
        <div className="md:hidden mt-2">
          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="relative max-w-sm mx-auto"
          >
            {/* Subtle stacked card backing plates for physical deck depth */}
            <div
              aria-hidden="true"
              className="absolute inset-x-3 -bottom-2 h-full rounded-[2px] bg-[#0B0B0E] border-2 border-[#26262C] translate-y-1"
            />
            <button
              type="button"
              onClick={() => openLightbox(mobileIndex)}
              aria-label={`Inspect ${activeMobileFrame.camTag}: ${activeMobileFrame.title}`}
              className="relative w-full rounded-[2px] bg-[#0D0D10] border-2 border-[#26262C] border-t-[3px] border-t-[#E50914] shadow-[4px_4px_0px_#E50914] overflow-hidden text-left flex flex-col"
            >
              <div className="px-3 py-2.5 bg-[#111115] border-b border-[#26262C] flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#D4D4D8] truncate">
                  {activeMobileFrame.camTag}
                </span>
                <span className="px-1.5 py-0.5 rounded-[2px] bg-[#E50914] font-mono text-[10px] font-bold text-white shrink-0">
                  {activeMobileFrame.index}
                </span>
              </div>

              <div className="relative h-64 w-full bg-[#08080A]">
                <EvidenceImage
                  frame={activeMobileFrame}
                  isBroken={Boolean(brokenImages[activeMobileFrame.id])}
                  onMarkBroken={markImageBroken}
                />
                <span className="absolute right-2.5 bottom-2.5 px-2 py-1 rounded-[2px] bg-[#0D0D10] border border-[#26262C] font-mono text-[10px] uppercase tracking-[0.14em] text-[#F4F4F5] inline-flex items-center gap-1">
                  <Expand className="w-3 h-3 text-[#E50914]" aria-hidden="true" />
                  INSPECT
                </span>
              </div>

              <div className="p-3.5 bg-[#0D0D10] border-t border-[#26262C]">
                <p className="font-display text-sm uppercase tracking-[0.06em] text-[#F4F4F5]">
                  {activeMobileFrame.title}
                </p>
                <p className="text-xs text-[#A1A1AA] mt-1 line-clamp-2">
                  {activeMobileFrame.caption}
                </p>
              </div>
            </button>
          </div>

          {/* Mobile Detent Controls */}
          <div className="mt-6 max-w-sm mx-auto flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => stepMobile(-1)}
              className="px-3.5 py-2 rounded-[2px] bg-[#0D0D10] border-2 border-[#26262C] hover:border-[#E50914] font-mono text-xs uppercase tracking-[0.16em] text-[#F4F4F5] inline-flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <ChevronLeft className="w-4 h-4 text-[#E50914]" aria-hidden="true" />
              PREV
            </button>

            <span className="font-mono text-xs tracking-[0.2em] text-[#A1A1AA]">
              <strong className="text-[#F4F4F5]">{activeMobileFrame.index}</strong> / 0
              {frames.length}
            </span>

            <button
              type="button"
              onClick={() => stepMobile(1)}
              className="px-3.5 py-2 rounded-[2px] bg-[#0D0D10] border-2 border-[#26262C] hover:border-[#E50914] font-mono text-xs uppercase tracking-[0.16em] text-[#F4F4F5] inline-flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              NEXT
              <ChevronRight className="w-4 h-4 text-[#E50914]" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* CLASSIFIED EVIDENCE LIGHTBOX MODAL (Zero Backdrop Blur) */}
      {activeLightboxFrame && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="archive-lightbox-title"
          onClick={closeLightbox}
          className="fixed inset-0 z-[90] bg-[rgba(5,5,5,0.94)] flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-4xl rounded-[2px] bg-[#08080A] border-2 border-[#E50914] shadow-[8px_8px_0px_#E50914] overflow-hidden flex flex-col"
          >
            {/* Lightbox Header */}
            <div className="px-4 sm:px-5 py-3 bg-[#0D0D10] border-b border-[#26262C] flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="px-2 py-0.5 rounded-[2px] bg-[#E50914] font-mono text-[11px] font-bold text-white shrink-0">
                  {activeLightboxFrame.index}
                </span>
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#D4D4D8] truncate">
                  {activeLightboxFrame.camTag}
                </span>
              </div>

              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close evidence lightbox"
                className="w-8 h-8 rounded-[2px] bg-[#141418] border border-[#26262C] hover:border-[#E50914] text-[#D4D4D8] hover:text-white flex items-center justify-center cursor-pointer transition-colors shrink-0"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Full-Resolution Frame */}
            <div className="relative bg-[#050507] h-[46vh] sm:h-[58vh] max-h-[540px] w-full flex items-center justify-center overflow-hidden">
              <EvidenceImage
                frame={activeLightboxFrame}
                isBroken={Boolean(brokenImages[activeLightboxFrame.id])}
                onMarkBroken={markImageBroken}
              />
            </div>

            {/* Caption + Steel Navigation Controls */}
            <div className="p-4 sm:p-5 bg-[#0D0D10] border-t border-[#26262C] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <h3
                  id="archive-lightbox-title"
                  className="font-display text-lg sm:text-xl uppercase tracking-[0.04em] text-[#F4F4F5]"
                >
                  {activeLightboxFrame.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                  {activeLightboxFrame.caption}
                </p>
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => stepLightbox(-1)}
                  className="px-3.5 py-2 rounded-[2px] bg-[#141418] border-2 border-[#26262C] hover:border-[#E50914] font-mono text-xs uppercase tracking-[0.14em] text-[#F4F4F5] inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                >
                  <ChevronLeft className="w-4 h-4 text-[#E50914]" aria-hidden="true" />
                  PREV FRAME
                </button>
                <button
                  type="button"
                  onClick={() => stepLightbox(1)}
                  className="px-3.5 py-2 rounded-[2px] bg-[#141418] border-2 border-[#26262C] hover:border-[#E50914] font-mono text-xs uppercase tracking-[0.14em] text-[#F4F4F5] inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                >
                  NEXT FRAME
                  <ChevronRight className="w-4 h-4 text-[#E50914]" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
