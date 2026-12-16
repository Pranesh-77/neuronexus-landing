import React, { useEffect, useMemo, useRef, useState } from "react";
import { prefersReducedMotion } from "../utils/heistMotion";

function getTokenClass(word) {
  if (/know-i/i.test(word)) return "text-[#F59E0B] font-semibold";
  if (/neu[r₹]*onexus|neur₹?onexus/i.test(word)) return "text-[#FF1E27] font-semibold";
  if (/^2\.0\b/.test(word)) return "text-[#F59E0B] font-semibold";
  if (/hackathon|heist|crew|sprint/i.test(word)) return "text-[#E50914]";
  return "text-[#F4F4F5]";
}

/**
 * Character-by-character typing animation revealing one character quickly
 * once scrolled into view, with an invisible full-text flow layer preventing height shift.
 */
export default function TypingText({ text, delayMs = 18, className = "" }) {
  const containerRef = useRef(null);
  const { tokenEntries, totalChars } = useMemo(() => {
    const rawTokens = String(text || "").split(/(\s+)/);
    let offset = 0;
    const entries = rawTokens.map((tok, idx) => {
      const chars = Array.from(tok);
      const start = offset;
      offset += chars.length;
      return {
        key: `${idx}-${start}`,
        chars,
        start,
        toneClass: /^\s+$/.test(tok) ? undefined : getTokenClass(tok),
      };
    });
    return { tokenEntries: entries, totalChars: offset };
  }, [text]);

  const [visibleCount, setVisibleCount] = useState(() =>
    prefersReducedMotion() ? totalChars : 0
  );
  const [hasStarted, setHasStarted] = useState(() => prefersReducedMotion());

  useEffect(() => {
    const el = containerRef.current;
    if (!el || prefersReducedMotion()) return undefined;

    if (!("IntersectionObserver" in window)) {
      const fallbackId = window.setTimeout(() => setHasStarted(true), 0);
      return () => window.clearTimeout(fallbackId);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setHasStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasStarted) return undefined;
    if (visibleCount >= totalChars) return undefined;

    const timerId = window.setTimeout(() => {
      setVisibleCount((prev) => Math.min(totalChars, prev + 1));
    }, delayMs);

    return () => window.clearTimeout(timerId);
  }, [hasStarted, visibleCount, totalChars, delayMs]);

  const isTypingDone = visibleCount >= totalChars;

  return (
    <span ref={containerRef} className={`relative block ${className}`}>
      <span className="sr-only">{text}</span>

      {/* Invisible flow copy reserves exact wrapped height with zero layout jump while typing */}
      <span className="invisible select-none" aria-hidden="true">
        {text}
      </span>

      {/* Live typed overlay with colored tokens + blinking crimson cursor */}
      <span className="absolute inset-0" aria-hidden="true">
        {tokenEntries.map((entry) => {
          if (visibleCount <= entry.start) return null;

          const revealedCount = Math.min(
            entry.chars.length,
            visibleCount - entry.start
          );
          const slice = entry.chars.slice(0, revealedCount).join("");

          return (
            <span key={entry.key} className={entry.toneClass}>
              {slice}
            </span>
          );
        })}
        {!isTypingDone && (
          <span
            className="inline-block h-[0.9em] w-[2px] translate-y-[0.08em] bg-[#E50914] ml-0.5 animate-pulse"
            aria-hidden="true"
          />
        )}
      </span>
    </span>
  );
}
