import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { eventData } from "../data/eventData";
import { SectionHeader } from "./HeistMotifs";
import MemoriesRibbonCanvas from "./MemoriesRibbonCanvas";
import { MemoryArchiveCard, MemoryLightboxModal } from "./GalleryMedia";
import { playTacticalClick } from "../utils/soundEngine";

/**
 * NEURONEXUS 1.0 Event Memories gallery powered by the Vante 3D Video Ribbon spec:
 * 161-point centripetal CatmullRomCurve3 -> 1201-entry rail table -> curved DoubleSide UV-flipped
 * cards landing seamlessly into a z=-8 3x2 (2x3 narrow) interactive gallery grid.
 */
export default function MemoriesSection() {
  const { memories } = eventData;
  const items = memories.items;
  const gridItems = useMemo(() => items.slice(0, 6), [items]);

  const wrapperRef = useRef(null);
  const introGlowRef = useRef(null);
  const crosshairRef = useRef(null);
  const lineLeftRef = useRef(null);
  const lineRightRef = useRef(null);
  const captionRef = useRef(null);
  const rowDividerRef = useRef(null);
  const gridHeaderRef = useRef(null);
  const gridTitleRef = useRef(null);
  const cursorPillRef = useRef(null);
  const progressFillRef = useRef(null);

  const hudRefs = useMemo(
    () => ({
      introGlow: introGlowRef,
      crosshair: crosshairRef,
      lineLeft: lineLeftRef,
      lineRight: lineRightRef,
      caption: captionRef,
      rowDivider: rowDividerRef,
      gridHeader: gridHeaderRef,
      gridTitle: gridTitleRef,
      cursorPill: cursorPillRef,
      progressFill: progressFillRef,
    }),
    []
  );

  const [reducedMotion, setReducedMotion] = useState(false);
  const [gridActive, setGridActive] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState(null);

  useEffect(() => {
    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!mq) return undefined;
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const handleSelectItem = useCallback((idx) => {
    playTacticalClick();
    setLightboxIdx(idx);
  }, []);

  const handleGridActiveChange = useCallback((active) => {
    setGridActive(active);
  }, []);

  if (reducedMotion) {
    return (
      <section
        id="gallery"
        className="relative border-b border-white/5 bg-[#070709] heist-blueprint-grid py-20 px-6"
      >
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            eyebrow={memories.eyebrow}
            heading={`${memories.headingLeft} ${memories.headingRight}`}
            subheading={memories.subheading}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {gridItems.map((item, idx) => (
              <MemoryArchiveCard
                key={item.id}
                item={item}
                index={idx}
                onSelect={handleSelectItem}
              />
            ))}
          </div>
        </div>
        {lightboxIdx !== null && (
          <MemoryLightboxModal
            items={items}
            activeIndex={lightboxIdx}
            onClose={() => setLightboxIdx(null)}
            onNavigate={setLightboxIdx}
          />
        )}
      </section>
    );
  }

  return (
    <section
      id="gallery"
      aria-label="NEURONEXUS 1.0 Event Memories"
      className="relative border-b border-white/5 bg-[#070709]"
    >
      {/* Scroll Runway driving Vante ribbon trajectory -> z=-8 3x2 archive grid */}
      <div ref={wrapperRef} className="relative w-full h-[500vh] md:h-[680vh]">
        <div className="sticky top-0 h-screen w-full overflow-hidden heist-blueprint-grid">
          {/* Vante First Frame: soft top glow fading down over 42% + hairline '+' crosshair at 37.5% (fades out by p = .05) */}
          <div
            ref={introGlowRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-[42vh]"
            style={{
              background:
                "linear-gradient(180deg, rgba(229, 9, 20, 0.16) 0%, rgba(245, 158, 11, 0.03) 45%, transparent 100%)",
            }}
          />
          <div
            ref={crosshairRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-8 z-[2] h-px bg-white/[0.14]"
            style={{ top: "37.5%" }}
          >
            <i className="not-italic absolute left-1/2 -top-[0.62em] -ml-[0.3em] bg-[#070709] px-[0.3em] font-mono text-[13px] leading-[1.2] text-[#E50914]">
              +
            </i>
          </div>

          {/* Interactive Three.js Spiral Ribbon & z=-8 Landed Grid Canvas */}
          <div className={`absolute inset-0 z-[10] ${gridActive ? "pointer-events-auto" : "pointer-events-none"}`}>
            <MemoriesRibbonCanvas
              items={items}
              wrapperRef={wrapperRef}
              hudRefs={hudRefs}
              reducedMotion={reducedMotion}
              onSelectItem={handleSelectItem}
              onGridActiveChange={handleGridActiveChange}
            />
          </div>

          {/* Opposite-Sliding Vante Display Headlines (l1 top: 50%-.98em mr-[15vw]; l2 top: 50%+.03em ml-[15vw]; cap centered) */}
          <div className="pointer-events-none absolute inset-0 z-[15] overflow-hidden select-none">
            <h2 aria-label={`${memories.headingLeft} ${memories.headingRight}`}>
              <div
                ref={lineLeftRef}
                aria-hidden="true"
                className="absolute inset-x-0 whitespace-nowrap text-center font-tight font-normal uppercase leading-none tracking-[-0.055em] text-[#F8FAFC] drop-shadow-[0_8px_32px_rgba(0,0,0,0.85)]"
                style={{
                  top: "calc(50% - 1.15em)",
                  fontSize: "clamp(40px, 6.7vw, 130px)",
                  willChange: "transform",
                }}
              >
                <span className="inline-block mr-[15vw]">{memories.headingLeft}</span>
              </div>

              <div
                ref={lineRightRef}
                aria-hidden="true"
                className="absolute inset-x-0 whitespace-nowrap text-center font-tight font-normal uppercase leading-none tracking-[-0.055em] text-[#E50914] drop-shadow-[0_8px_36px_rgba(229,9,20,0.45)]"
                style={{
                  top: "calc(50% + 0.15em)",
                  fontSize: "clamp(40px, 6.7vw, 130px)",
                  willChange: "transform",
                }}
              >
                <span className="inline-block ml-[15vw]">{memories.headingRight}</span>
              </div>
            </h2>

            {/* Positioned cleanly in open upper canvas above MEMORIES IN / MOTION (zero center congestion) */}
            <div
              ref={captionRef}
              className="pointer-events-none absolute left-1/2 top-[84px] sm:top-[92px] flex w-[min(92vw,560px)] flex-col items-center text-center"
              style={{ opacity: 0, willChange: "transform, opacity" }}
            >
              <span className="inline-flex items-baseline font-tight text-[15px] sm:text-[18px] leading-none tracking-[-0.02em] drop-shadow-[0_4px_18px_rgba(0,0,0,0.92)]">
                <span className="font-bold text-white">NEU</span>
                <span className="font-bold text-[#FF1E27]">R</span>
                <span className="font-bold text-white">ONEXUS</span>
                <span className="ml-1.5 font-normal text-[#A1A1AA]">1.0</span>
              </span>
              <p className="mt-1.5 font-display text-lg sm:text-2xl font-semibold uppercase tracking-[0.14em] text-white drop-shadow-[0_6px_24px_rgba(0,0,0,0.92)]">
                Last Year at SVCE
              </p>
              <p className="mt-1 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#D4D4D8]/85 drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
                Photos &amp; Live Event Reels
              </p>
              <span
                aria-hidden="true"
                className="mt-2 h-[2px] w-16 bg-gradient-to-r from-transparent via-[#E50914] to-transparent"
              />
            </div>
          </div>

          {/* Landed Grid Header Caption (centered between sticky navbar and z=-8 Row 1, variable weight 400 -> 800 on scroll) */}
          <div
            ref={gridHeaderRef}
            className="pointer-events-none absolute inset-x-0 top-[102px] z-[18] mx-auto flex max-w-6xl items-center justify-center px-6 text-center"
            style={{ opacity: 0, willChange: "transform, opacity" }}
          >
            <h2
              ref={gridTitleRef}
              className="font-tight text-3xl sm:text-[2.5rem] lg:text-[3.05rem] uppercase leading-none tracking-[-0.025em] text-white"
              style={{
                fontWeight: 400,
                fontVariationSettings: "'wght' 400",
                willChange: "font-weight, font-variation-settings",
              }}
            >
              Event Memories Archive
            </h2>
          </div>

          {/* p = .72 -> .86 Hairline Drawing Left-to-Right Between the Two Landed Rows */}
          <div
            ref={rowDividerRef}
            aria-hidden="true"
            className="pointer-events-none absolute left-[3.5vw] right-[3.5vw] z-[16] h-px origin-left bg-white/[0.14]"
            style={{ top: "calc(50% + 3.2vh)", transform: "scaleX(0)", willChange: "transform" }}
          />

          {/* Subtle Bottom Ribbon Scrub Progress Bar */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-[25] h-[2px] bg-white/10"
          >
            <div
              ref={progressFillRef}
              className="h-full w-full origin-left bg-gradient-to-r from-[#E50914] via-[#FF1E27] to-[#F59E0B]"
              style={{ transform: "scaleX(0)" }}
            />
          </div>
        </div>
      </div>

      {/* Hover Ink Pill Following Cursor Past p = .86 (Zero setState on pointermove) */}
      <div
        ref={cursorPillRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[45] rounded-full border border-[#E50914]/70 bg-[#0B0B0F]/90 px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-white shadow-[0_8px_24px_rgba(229,9,20,0.35)] backdrop-blur-sm transition-opacity duration-150"
        style={{ opacity: 0 }}
      />

      {lightboxIdx !== null && (
        <MemoryLightboxModal
          items={items}
          activeIndex={lightboxIdx}
          onClose={() => setLightboxIdx(null)}
          onNavigate={setLightboxIdx}
        />
      )}
    </section>
  );
}
