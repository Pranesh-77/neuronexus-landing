import React, { useEffect, useRef } from "react";
import { prefersReducedMotion } from "../utils/heistMotion";

const COMPRESSA_FONT_FACE_CSS = `
@font-face {
  font-family: 'Compressa VF';
  src: url('https://res.cloudinary.com/dr6lvwubh/raw/upload/v1529908256/CompressaPRO-GX.woff2') format('woff2');
  font-style: normal;
  font-display: swap;
}
`;

const AUTO_LEAD_IN_MS = 280;
const AUTO_SWEEP_DURATION_MS = 1450;
const AUTO_SWEEP_GAP_MS = 220;
const AUTO_TOTAL_SWEEPS = 2;

function injectCompressaFont() {
  if (typeof document === "undefined") return;
  if (document.getElementById("text-pressure-font-style")) return;
  const styleEl = document.createElement("style");
  styleEl.id = "text-pressure-font-style";
  styleEl.textContent = COMPRESSA_FONT_FACE_CSS;
  document.head.appendChild(styleEl);
}

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/**
 * Pressure-sensitive variable font heading supporting wght (100-900),
 * wdth (50-100), and ital (0-1). Runs an automatic pressure sweep 2 times
 * when scrolled into view on each visit, then responds strictly on hover.
 */
export default function TextPressure({
  text,
  className = "",
  brandHighlight = false,
  maxDistance = 240,
  minWeight = 100,
  maxWeight = 900,
  minWidth = 50,
  maxWidth = 100,
  minItal = 0,
  maxItal = 1,
}) {
  const containerRef = useRef(null);
  const spanRefs = useRef([]);
  const pointerRef = useRef({ x: 0, y: 0 });
  const smoothedRef = useRef({ x: 0, y: 0 });
  const isHoveredRef = useRef(false);
  const hoverBlendRef = useRef(0);
  const inViewRef = useRef(false);
  const autoStartTimeRef = useRef(null);
  const autoDoneRef = useRef(false);
  const startLoopRef = useRef(null);

  useEffect(() => {
    injectCompressaFont();
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const spans = spanRefs.current.filter(Boolean);
    if (!spans.length) return undefined;

    autoStartTimeRef.current = null;
    autoDoneRef.current = false;
    isHoveredRef.current = false;
    hoverBlendRef.current = 0;

    const applyUniform = (wght, wdth, ital) => {
      const val = `'wght' ${wght}, 'wdth' ${wdth}, 'ital' ${ital}`;
      for (let i = 0; i < spans.length; i += 1) {
        spans[i].style.fontVariationSettings = val;
      }
    };

    if (prefersReducedMotion()) {
      autoDoneRef.current = true;
      applyUniform(700, 85, 0);
      return undefined;
    }

    applyUniform(minWeight, minWidth, minItal);

    let rafId = 0;
    let observer = null;

    const cycleMs = AUTO_SWEEP_DURATION_MS + AUTO_SWEEP_GAP_MS;
    const totalAutoMs =
      AUTO_LEAD_IN_MS +
      AUTO_TOTAL_SWEEPS * AUTO_SWEEP_DURATION_MS +
      (AUTO_TOTAL_SWEEPS - 1) * AUTO_SWEEP_GAP_MS;

    const tick = (now) => {
      rafId = 0;
      if (!inViewRef.current) return;

      const hovered = isHoveredRef.current;
      if (hovered) {
        autoDoneRef.current = true;
        hoverBlendRef.current = Math.min(1, hoverBlendRef.current + 0.12);
      } else {
        hoverBlendRef.current = Math.max(0, hoverBlendRef.current - 0.08);
      }

      const inAutoPhase =
        !autoDoneRef.current && autoStartTimeRef.current !== null && !hovered;

      if (inAutoPhase) {
        const rawElapsed = now - autoStartTimeRef.current;
        if (rawElapsed >= totalAutoMs) {
          autoDoneRef.current = true;
          applyUniform(minWeight, minWidth, minItal);
        } else if (rawElapsed < AUTO_LEAD_IN_MS) {
          applyUniform(minWeight, minWidth, minItal);
          rafId = window.requestAnimationFrame(tick);
          return;
        } else {
          const elapsed = rawElapsed - AUTO_LEAD_IN_MS;
          const sweepIdx = Math.floor(elapsed / cycleMs);
          const sweepLocal = elapsed - sweepIdx * cycleMs;

          if (sweepLocal > AUTO_SWEEP_DURATION_MS) {
            // Brief rest pause between sweep 1 and sweep 2
            applyUniform(minWeight, minWidth, minItal);
          } else {
            const u = easeInOutCubic(sweepLocal / AUTO_SWEEP_DURATION_MS);
            const box = container.getBoundingClientRect();
            const sweepRadius = maxDistance * 1.15;
            const margin = sweepRadius * 0.55;
            const virtualX = box.left - margin + (box.width + margin * 2) * u;
            const virtualY = box.top + box.height * 0.5;

            const centers = new Array(spans.length);
            for (let i = 0; i < spans.length; i += 1) {
              const r = spans[i].getBoundingClientRect();
              centers[i] = {
                cx: r.left + r.width * 0.5,
                cy: r.top + r.height * 0.5,
              };
            }

            for (let i = 0; i < spans.length; i += 1) {
              const dx = virtualX - centers[i].cx;
              const dy = (virtualY - centers[i].cy) * 0.35;
              const dist = Math.hypot(dx, dy);
              const ratio = dist < sweepRadius ? 1 - dist / sweepRadius : 0;

              const wght = Math.round(minWeight + (maxWeight - minWeight) * ratio);
              const wdth = Math.round(minWidth + (maxWidth - minWidth) * ratio);
              const ital = (minItal + (maxItal - minItal) * ratio).toFixed(2);
              spans[i].style.fontVariationSettings = `'wght' ${wght}, 'wdth' ${wdth}, 'ital' ${ital}`;
            }
          }

          rafId = window.requestAnimationFrame(tick);
          return;
        }
      }

      const blend = hoverBlendRef.current;
      if (blend > 0.005) {
        smoothedRef.current.x += (pointerRef.current.x - smoothedRef.current.x) * 0.14;
        smoothedRef.current.y += (pointerRef.current.y - smoothedRef.current.y) * 0.14;

        const centers = new Array(spans.length);
        for (let i = 0; i < spans.length; i += 1) {
          const r = spans[i].getBoundingClientRect();
          centers[i] = {
            cx: r.left + r.width * 0.5,
            cy: r.top + r.height * 0.5,
          };
        }

        const cx = smoothedRef.current.x;
        const cy = smoothedRef.current.y;

        for (let i = 0; i < spans.length; i += 1) {
          const dist = Math.hypot(cx - centers[i].cx, cy - centers[i].cy);
          const rawRatio = dist < maxDistance ? 1 - dist / maxDistance : 0;
          const ratio = rawRatio * blend;

          const wght = Math.round(minWeight + (maxWeight - minWeight) * ratio);
          const wdth = Math.round(minWidth + (maxWidth - minWidth) * ratio);
          const ital = (minItal + (maxItal - minItal) * ratio).toFixed(2);
          spans[i].style.fontVariationSettings = `'wght' ${wght}, 'wdth' ${wdth}, 'ital' ${ital}`;
        }

        rafId = window.requestAnimationFrame(tick);
      } else {
        applyUniform(minWeight, minWidth, minItal);
      }
    };

    const startLoop = () => {
      if (!rafId && inViewRef.current) {
        rafId = window.requestAnimationFrame(tick);
      }
    };
    startLoopRef.current = startLoop;

    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          const visible = Boolean(entries[0]?.isIntersecting);
          inViewRef.current = visible;
          if (visible) {
            if (!autoDoneRef.current && autoStartTimeRef.current === null) {
              autoStartTimeRef.current = performance.now();
            }
            if (!autoDoneRef.current || isHoveredRef.current || hoverBlendRef.current > 0) {
              startLoop();
            }
          } else if (rafId) {
            window.cancelAnimationFrame(rafId);
            rafId = 0;
          }
        },
        { threshold: 0.2 }
      );
      observer.observe(container);
    } else {
      inViewRef.current = true;
      autoStartTimeRef.current = performance.now();
      startLoop();
    }

    return () => {
      startLoopRef.current = null;
      if (rafId) window.cancelAnimationFrame(rafId);
      observer?.disconnect();
    };
  }, [maxDistance, minWeight, maxWeight, minWidth, maxWidth, minItal, maxItal, text]);

  const handleMouseEnter = (e) => {
    pointerRef.current.x = e.clientX;
    pointerRef.current.y = e.clientY;
    smoothedRef.current.x = e.clientX;
    smoothedRef.current.y = e.clientY;
    isHoveredRef.current = true;
    startLoopRef.current?.();
  };

  const handleMouseMove = (e) => {
    pointerRef.current.x = e.clientX;
    pointerRef.current.y = e.clientY;
    if (!isHoveredRef.current) {
      smoothedRef.current.x = e.clientX;
      smoothedRef.current.y = e.clientY;
      isHoveredRef.current = true;
    }
    startLoopRef.current?.();
  };

  const handleMouseLeave = () => {
    isHoveredRef.current = false;
    startLoopRef.current?.();
  };

  const handleTouchStart = (e) => {
    const t = e.touches?.[0];
    if (!t) return;
    pointerRef.current.x = t.clientX;
    pointerRef.current.y = t.clientY;
    smoothedRef.current.x = t.clientX;
    smoothedRef.current.y = t.clientY;
    isHoveredRef.current = true;
    startLoopRef.current?.();
  };

  const handleTouchMove = (e) => {
    const t = e.touches?.[0];
    if (!t) return;
    pointerRef.current.x = t.clientX;
    pointerRef.current.y = t.clientY;
    isHoveredRef.current = true;
    startLoopRef.current?.();
  };

  const handleTouchEnd = () => {
    isHoveredRef.current = false;
    startLoopRef.current?.();
  };

  const words = String(text || "").split(" ");
  let globalIdx = 0;

  return (
    <span
      ref={containerRef}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      className={`text-pressure-root inline-block uppercase select-none cursor-default ${className}`}
      style={{ fontFamily: "'Compressa VF', 'Oswald', 'Bebas Neue', sans-serif" }}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, wIdx) => {
          const upperWord = word.toUpperCase();
          const isBrandWord = brandHighlight && /^NEUR₹?ONEXUS$/.test(upperWord);
          const isEditionWord = brandHighlight && upperWord === "2.0";

          return (
            <React.Fragment key={`${word}-${wIdx}`}>
              <span className="inline-block whitespace-nowrap">
                {Array.from(word).map((char, cIdx) => {
                  const idx = globalIdx;
                  globalIdx += 1;
                  let toneClass = "";
                  if (isBrandWord) {
                    toneClass =
                      (cIdx === 3 && (char.toUpperCase() === "R" || char === "₹")) ||
                      char === "₹"
                        ? "text-[#FF1E27]"
                        : "text-white";
                  } else if (isEditionWord) {
                    toneClass = "text-[#A1A1AA]";
                  }

                  return (
                    <span
                      key={idx}
                      ref={(el) => {
                        spanRefs.current[idx] = el;
                      }}
                      className={`inline-block will-change-[font-variation-settings] ${toneClass}`}
                      style={{
                        fontVariationSettings: `'wght' ${minWeight}, 'wdth' ${minWidth}, 'ital' ${minItal}`,
                      }}
                    >
                      {char}
                    </span>
                  );
                })}
              </span>
              {wIdx < words.length - 1 ? " " : null}
            </React.Fragment>
          );
        })}
      </span>
    </span>
  );
}
