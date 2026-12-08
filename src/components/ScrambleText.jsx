import React, { useEffect, useRef } from "react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789₹#/";

/**
 * Triggers a crisp 350ms monospace character-decode animation ONCE when scrolled into view.
 * Mutates textContent directly on the span ref (zero React re-renders).
 */
export default function ScrambleText({ text, className = "" }) {
  const spanRef = useRef(null);
  const hasPlayedRef = useRef(false);

  useEffect(() => {
    const el = spanRef.current;
    if (!el) return undefined;

    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

    if (reduced || typeof IntersectionObserver === "undefined") {
      el.textContent = text;
      return undefined;
    }

    let rafId = 0;

    const runDecode = () => {
      if (hasPlayedRef.current) return;
      hasPlayedRef.current = true;
      const start = performance.now();
      const duration = 350;

      const step = (now) => {
        const elapsed = now - start;
        const progress = Math.min(1, elapsed / duration);
        const lockedCount = Math.floor(progress * text.length);

        let out = "";
        for (let i = 0; i < text.length; i += 1) {
          const ch = text[i];
          if (ch === " " || ch === "·" || ch === "/" || ch === "-") {
            out += ch;
          } else if (i < lockedCount) {
            out += ch;
          } else {
            out += GLYPHS[(i * 7 + Math.floor(elapsed / 24)) % GLYPHS.length];
          }
        }
        el.textContent = out;

        if (progress < 1) {
          rafId = window.requestAnimationFrame(step);
        } else {
          el.textContent = text;
        }
      };

      rafId = window.requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            runDecode();
            observer.disconnect();
          }
        });
      },
      { rootMargin: "60px 0px", threshold: 0.1 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [text]);

  return (
    <span ref={spanRef} className={className}>
      {text}
    </span>
  );
}
