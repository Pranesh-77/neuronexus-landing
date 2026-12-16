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

function injectCompressaFont() {
  if (typeof document === "undefined") return;
  if (document.getElementById("text-pressure-font-style")) return;
  const styleEl = document.createElement("style");
  styleEl.id = "text-pressure-font-style";
  styleEl.textContent = COMPRESSA_FONT_FACE_CSS;
  document.head.appendChild(styleEl);
}

/**
 * Pressure-sensitive variable font heading supporting wght (100-900),
 * wdth (50-100), and ital (0-1) driven smoothly at 60 FPS via requestAnimationFrame.
 */
export default function TextPressure({
  text,
  className = "",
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
  const mouseRef = useRef({ x: -9999, y: -9999, hasMoved: false });
  const cursorRef = useRef({ x: -9999, y: -9999 });
  const inViewRef = useRef(true);

  useEffect(() => {
    injectCompressaFont();
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const spans = spanRefs.current.filter(Boolean);
    if (!spans.length) return undefined;

    const applyUniform = (wght, wdth, ital) => {
      const val = `'wght' ${wght}, 'wdth' ${wdth}, 'ital' ${ital}`;
      for (let i = 0; i < spans.length; i += 1) {
        spans[i].style.fontVariationSettings = val;
      }
    };

    if (prefersReducedMotion()) {
      applyUniform(700, 85, 0);
      return undefined;
    }

    // Start at baseline condensed thin axes until cursor nears the headline
    applyUniform(minWeight, minWidth, minItal);

    const onMouseMove = (e) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
      if (!mouseRef.current.hasMoved) {
        cursorRef.current.x = e.clientX;
        cursorRef.current.y = e.clientY;
        mouseRef.current.hasMoved = true;
      }
    };

    const onTouchMove = (e) => {
      if (!e.touches?.[0]) return;
      const t = e.touches[0];
      mouseRef.current.x = t.clientX;
      mouseRef.current.y = t.clientY;
      mouseRef.current.hasMoved = true;
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });

    let rafId = 0;
    let observer = null;

    const tick = () => {
      if (inViewRef.current && mouseRef.current.hasMoved) {
        cursorRef.current.x += (mouseRef.current.x - cursorRef.current.x) * 0.12;
        cursorRef.current.y += (mouseRef.current.y - cursorRef.current.y) * 0.12;

        // Batch all DOM bounding-box reads before style writes to avoid layout thrashing
        const centers = new Array(spans.length);
        for (let i = 0; i < spans.length; i += 1) {
          const rect = spans[i].getBoundingClientRect();
          centers[i] = {
            cx: rect.left + rect.width * 0.5,
            cy: rect.top + rect.height * 0.5,
          };
        }

        const cx = cursorRef.current.x;
        const cy = cursorRef.current.y;

        for (let i = 0; i < spans.length; i += 1) {
          const dist = Math.hypot(cx - centers[i].cx, cy - centers[i].cy);
          const ratio = dist < maxDistance ? 1 - dist / maxDistance : 0;

          const wght = Math.round(minWeight + (maxWeight - minWeight) * ratio);
          const wdth = Math.round(minWidth + (maxWidth - minWidth) * ratio);
          const ital = (minItal + (maxItal - minItal) * ratio).toFixed(2);

          spans[i].style.fontVariationSettings = `'wght' ${wght}, 'wdth' ${wdth}, 'ital' ${ital}`;
        }
      }

      if (inViewRef.current) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          const visible = Boolean(entries[0]?.isIntersecting);
          inViewRef.current = visible;
          if (visible && !rafId) {
            rafId = window.requestAnimationFrame(tick);
          } else if (!visible && rafId) {
            window.cancelAnimationFrame(rafId);
            rafId = 0;
          }
        },
        { threshold: 0.05 }
      );
      observer.observe(container);
    }

    rafId = window.requestAnimationFrame(tick);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      observer?.disconnect();
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("touchmove", onTouchMove);
    };
  }, [maxDistance, minWeight, maxWeight, minWidth, maxWidth, minItal, maxItal, text]);

  const words = String(text || "").split(" ");
  let globalIdx = 0;

  return (
    <span
      ref={containerRef}
      className={`text-pressure-root inline-block uppercase select-none ${className}`}
      style={{ fontFamily: "'Compressa VF', 'Oswald', 'Bebas Neue', sans-serif" }}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, wIdx) => (
          <React.Fragment key={`${word}-${wIdx}`}>
            <span className="inline-block whitespace-nowrap">
              {Array.from(word).map((char) => {
                const idx = globalIdx;
                globalIdx += 1;
                return (
                  <span
                    key={idx}
                    ref={(el) => {
                      spanRefs.current[idx] = el;
                    }}
                    className="inline-block will-change-[font-variation-settings]"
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
        ))}
      </span>
    </span>
  );
}
