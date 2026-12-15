import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ScrambleText from "./ScrambleText";
import { prefersReducedMotion } from "../utils/heistMotion";

gsap.registerPlugin(ScrollTrigger);

// Critical event-fact phrases highlighted with interactive crimson underline draws
const KEYWORD_PATTERN =
  /(SVCE students only|exclusively for SVCE undergraduate students|SVCE undergraduate students|SVCE teams of 4|4 SVCE builders|4 SVCE members|4 SVCE operatives|4 operatives|8-hour sprint|8-hour|Phase 1:\s*Free|Phase 1 registration is completely free|Phase 1|Phase 2)/gi;

function HighlightedCopy({ text }) {
  if (!text) return null;
  const parts = String(text).split(KEYWORD_PATTERN);

  return parts.map((part, index) => {
    if (!part) return null;
    const isKeyword = index % 2 === 1;
    if (!isKeyword) {
      return <React.Fragment key={index}>{part}</React.Fragment>;
    }
    return (
      <span
        key={index}
        className="relative inline-block text-[#F4F4F5] font-medium"
      >
        <span>{part}</span>
        <span
          aria-hidden="true"
          className="dossier-kw-line absolute left-0 right-0 -bottom-[2px] h-[2px] bg-[#E50914] origin-left"
        />
      </span>
    );
  });
}

/**
 * Global Scroll-Choreographed 3D Dossier Header
 * - 3D Masked Headline Unfold (perspective: 1200px, yPercent: 115, rotateX: -45 -> 0)
 * - Kinetic Eyebrow (ScrambleText) + 2px solid crimson laser rule draw (scaleX: 0 -> 1)
 * - Scroll-scrubbed parallax & contrast shift on body copy (y: 24 -> 0, opacity: 0.35 -> 1)
 * - Interactive crimson underline draws on key event rules
 */
export default function AnimatedDossierHeader({
  eyebrow,
  heading,
  subheading,
  align = "left",
  extraNote = null,
  className = "",
}) {
  const rootRef = useRef(null);
  const eyebrowRef = useRef(null);
  const ruleRef = useRef(null);
  const bodyRef = useRef(null);

  const isCenter = align === "center";
  const words = String(heading || "").trim().split(/\s+/).filter(Boolean);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const wordEls = Array.from(root.querySelectorAll(".dossier-word"));
    const kwLines = Array.from(root.querySelectorAll(".dossier-kw-line"));
    const ruleEl = ruleRef.current;
    const bodyEl = bodyRef.current;
    const eyebrowEl = eyebrowRef.current;

    if (prefersReducedMotion()) {
      if (wordEls.length) {
        gsap.set(wordEls, { yPercent: 0, rotateX: 0, opacity: 1 });
      }
      if (ruleEl) gsap.set(ruleEl, { scaleX: 1 });
      if (kwLines.length) gsap.set(kwLines, { scaleX: 1 });
      if (eyebrowEl) gsap.set(eyebrowEl, { opacity: 1, x: 0 });
      if (bodyEl) gsap.set(bodyEl, { y: 0, opacity: 1 });
      return undefined;
    }

    const ctx = gsap.context(() => {
      if (wordEls.length) {
        gsap.set(wordEls, {
          yPercent: 115,
          rotateX: -45,
          opacity: 0,
        });
      }
      if (ruleEl) gsap.set(ruleEl, { scaleX: 0 });
      if (kwLines.length) gsap.set(kwLines, { scaleX: 0 });
      if (eyebrowEl) gsap.set(eyebrowEl, { opacity: 0, x: -12 });

      // 1. Entry choreography: eyebrow + laser rule + 3D masked word unfold + keyword underlines
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top 85%",
          once: true,
        },
      });

      if (eyebrowEl) {
        tl.to(
          eyebrowEl,
          { opacity: 1, x: 0, duration: 0.45, ease: "power3.out" },
          0
        );
      }

      if (ruleEl) {
        tl.to(
          ruleEl,
          {
            scaleX: 1,
            duration: 0.65,
            ease: "power3.out",
          },
          0.04
        );
      }

      if (wordEls.length) {
        tl.to(
          wordEls,
          {
            yPercent: 0,
            rotateX: 0,
            opacity: 1,
            stagger: 0.04,
            duration: 0.85,
            ease: "power4.out",
            clearProps: "transform,opacity",
          },
          0.08
        );
      }

      if (kwLines.length) {
        tl.to(
          kwLines,
          {
            scaleX: 1,
            stagger: 0.08,
            duration: 0.55,
            ease: "power3.out",
          },
          0.36
        );
      }

      // 2. Scroll-scrubbed parallax & contrast shift on body copy
      if (bodyEl) {
        gsap.fromTo(
          bodyEl,
          { y: 24, opacity: 0.35 },
          {
            y: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: bodyEl,
              start: "top 92%",
              end: "top 60%",
              scrub: 0.5,
            },
          }
        );
      }
    }, root);

    return () => ctx.revert();
  }, [heading, subheading]);

  return (
    <div
      ref={rootRef}
      className={`mb-12 ${
        isCenter ? "text-center max-w-3xl mx-auto" : "max-w-3xl"
      } ${className}`}
    >
      {/* Kinetic Eyebrow & Crimson Laser Rule */}
      <div
        className={`flex flex-col ${isCenter ? "items-center" : "items-start"} mb-3`}
      >
        <div
          ref={eyebrowRef}
          className={`inline-flex items-center gap-2.5 font-mono text-xs tracking-[0.22em] uppercase text-[#E50914] ${
            isCenter ? "justify-center" : ""
          }`}
        >
          <span className="h-[2px] w-5 bg-[#E50914]" aria-hidden="true" />
          <ScrambleText text={eyebrow} trigger="visible" speed={24} />
        </div>
        <div
          ref={ruleRef}
          aria-hidden="true"
          className="mt-2 h-[2px] w-32 bg-[#E50914] origin-left"
        />
      </div>

      {/* 3D Masked Headline Unfold */}
      <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-wide text-[#F4F4F5] leading-[1.08]">
        {words.map((word, idx) => (
          <span
            key={`${word}-${idx}`}
            className="inline-block overflow-hidden align-bottom mr-[0.26em] pb-[0.06em]"
            style={{ perspective: "1200px" }}
          >
            <span
              className="dossier-word inline-block will-change-transform"
              style={{ transformOrigin: "50% 100%" }}
            >
              {word}
            </span>
          </span>
        ))}
      </h2>

      {/* Scroll-Scrubbed Body Copy with Interactive Keyword Highlights */}
      {(subheading || extraNote) && (
        <div ref={bodyRef} className="mt-4 space-y-2 will-change-transform">
          {subheading && (
            <p className="text-base sm:text-lg text-[#A1A1AA] leading-relaxed">
              <HighlightedCopy text={subheading} />
            </p>
          )}
          {extraNote}
        </div>
      )}
    </div>
  );
}
