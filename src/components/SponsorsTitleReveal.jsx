import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "../utils/heistMotion";

gsap.registerPlugin(ScrollTrigger);

const CHAR_CONFIG = [
  { char: "O", rot: -2, y: 2, xCluster: 68, charIndex: 0 },
  { char: "U", rot: 3, y: -2, xCluster: 54, charIndex: 1 },
  { char: "R", rot: -4, y: 3, xCluster: 40, charIndex: 2 },
  { char: " ", isSpace: true },
  { char: "S", rot: 5, y: -4, xCluster: 16, charIndex: 3 },
  { char: "P", rot: -6, y: 4, xCluster: 2, charIndex: 4 },
  { char: "O", rot: 9, y: -6, xCluster: -14, charIndex: 5 },
  { char: "N", rot: -9, y: 5, xCluster: -30, charIndex: 6 },
  { char: "S", rot: 12, y: -10, xCluster: -46, charIndex: 7 },
  { char: "O", rot: -14, y: -6, xCluster: -62, charIndex: 8 },
  { char: "R", rot: 16, y: -15, xCluster: -78, charIndex: 9 },
  { char: "S", rot: -18, y: -20, xCluster: -94, charIndex: 10 },
];

const EXTRUSION_TEXT_SHADOW =
  "1px 1px 0 #990A10, 2px 1.5px 0 #990A10, 3px 2px 0 #A40C12, 4px 2.5px 0 #B91C1C, 5px 3.5px 0 #8F080E, 6px 4px 0 #700509";

/**
 * Kinetic 3-phase GSAP heading ("OUR SPONSORS") with hard-edged crimson 3D offset extrusion:
 * 1) Center Pop & Fan-Out (0.00s -> 0.45s)
 * 2) Elastic Snap-to-Baseline (0.45s -> 0.90s)
 * 3) Monumental Slow Push-In (0.90s -> 3.00s)
 */
export default function SponsorsTitleReveal({
  replayOnHover = false,
  replayKey = 0,
  className = "",
}) {
  const triggerRef = useRef(null);
  const headingRef = useRef(null);
  const charRefs = useRef([]);
  const blobARef = useRef(null);
  const blobBRef = useRef(null);
  const tlRef = useRef(null);
  const blobTweenRef = useRef(null);

  useEffect(() => {
    const root = triggerRef.current;
    const heading = headingRef.current;
    const chars = charRefs.current.filter(Boolean);
    if (!root || !heading || !chars.length) return undefined;

    if (prefersReducedMotion()) {
      gsap.set(heading, { scale: 1, clearProps: "willChange" });
      gsap.set(chars, {
        opacity: 1,
        scale: 1,
        x: 0,
        y: 0,
        rotate: 0,
        clearProps: "willChange",
      });
      return undefined;
    }

    const activeConfigs = CHAR_CONFIG.filter((item) => !item.isSpace);

    const ctx = gsap.context(() => {
      // Subtle ambient drifting crimson blobs behind title
      if (blobARef.current && blobBRef.current) {
        blobTweenRef.current = gsap
          .timeline({ repeat: -1, yoyo: true })
          .to(
            blobARef.current,
            {
              x: 28,
              y: -14,
              scale: 1.08,
              duration: 5.5,
              ease: "sine.inOut",
            },
            0
          )
          .to(
            blobBRef.current,
            {
              x: -26,
              y: 12,
              scale: 1.06,
              duration: 6.2,
              ease: "sine.inOut",
            },
            0
          );
      }

      const resetToStart = () => {
        gsap.set(heading, { scale: 1, willChange: "transform" });
        chars.forEach((el, idx) => {
          const cfg = activeConfigs[idx];
          gsap.set(el, {
            opacity: 0,
            scale: 0.35,
            x: cfg ? cfg.xCluster : 0,
            y: cfg ? cfg.y * 0.45 : 0,
            rotate: cfg ? cfg.rot * 0.45 : 0,
            willChange: "transform, opacity",
          });
        });
      };

      resetToStart();

      const buildMasterTimeline = () => {
        const tl = gsap.timeline({
          onComplete: () => {
            heading.style.willChange = "auto";
            chars.forEach((el) => {
              el.style.willChange = "auto";
            });
          },
        });

        // Phase 1 (0.00s -> 0.45s): Explosive Center Pop & Fan-Out into tilted staggered arc
        tl.to(
          chars,
          {
            opacity: 1,
            scale: 1,
            x: 0,
            y: (i) => activeConfigs[i]?.y ?? 0,
            rotate: (i) => activeConfigs[i]?.rot ?? 0,
            duration: 0.45,
            ease: "expo.out",
          },
          0
        );

        // Phase 2 (0.45s -> 0.90s): Left-to-right Elastic Snap-to-Baseline
        tl.to(
          chars,
          {
            y: 0,
            rotate: 0,
            duration: 0.2,
            stagger: 0.025,
            ease: "back.out(1.6)",
          },
          0.45
        );

        // Phase 3 (0.90s -> 3.00s): Monumental Slow Push-In zoom (1.0 -> 1.10)
        tl.to(
          heading,
          {
            scale: 1.1,
            duration: 2.1,
            ease: "power1.out",
          },
          0.9
        );

        return tl;
      };

      const tl = buildMasterTimeline();
      tl.pause(0);
      tlRef.current = tl;

      ScrollTrigger.create({
        trigger: root,
        start: "top 80%",
        once: true,
        onEnter: () => {
          tl.play(0);
        },
      });
    }, root);

    return () => {
      blobTweenRef.current?.kill();
      tlRef.current?.kill();
      ctx.revert();
    };
  }, [replayKey]);

  const handleMouseEnter = () => {
    if (!replayOnHover || prefersReducedMotion()) return;
    if (tlRef.current) {
      headingRef.current?.style.setProperty("will-change", "transform");
      tlRef.current.restart(true);
    }
  };

  return (
    <div
      ref={triggerRef}
      onMouseEnter={handleMouseEnter}
      className={`relative flex items-center justify-center py-4 sm:py-6 overflow-visible ${className}`}
    >
      {/* Out-of-focus slow-drifting dark crimson radial blobs (#3B0B0F / #521015) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-visible"
      >
        <div
          ref={blobARef}
          className="absolute -translate-x-24 h-44 w-72 rounded-full opacity-80 blur-[56px]"
          style={{
            background: "radial-gradient(circle, #521015 0%, #3B0B0F 55%, transparent 80%)",
          }}
        />
        <div
          ref={blobBRef}
          className="absolute translate-x-24 h-44 w-72 rounded-full opacity-75 blur-[60px]"
          style={{
            background: "radial-gradient(circle, #3B0B0F 0%, #521015 50%, transparent 80%)",
          }}
        />
      </div>

      {/* Main Extruded Display Heading */}
      <h2
        ref={headingRef}
        className="relative z-10 inline-flex items-center justify-center whitespace-nowrap font-display font-black uppercase tracking-tight text-white select-none"
        style={{
          fontSize: "clamp(2.25rem, 6.2vw, 4.75rem)",
          lineHeight: 0.96,
          textShadow: EXTRUSION_TEXT_SHADOW,
          transformOrigin: "50% 50%",
        }}
      >
        <span className="sr-only">OUR SPONSORS</span>
        <span aria-hidden="true" className="inline-flex items-baseline whitespace-nowrap">
          {CHAR_CONFIG.map((item, idx) => {
            if (item.isSpace) {
              return (
                <span key={`space-${idx}`} className="inline-block w-[0.26em]">
                  &nbsp;
                </span>
              );
            }
            return (
              <span
                key={`char-${idx}`}
                ref={(el) => {
                  charRefs.current[item.charIndex] = el;
                }}
                className="inline-block"
                style={{ transformOrigin: "50% 65%" }}
              >
                {item.char}
              </span>
            );
          })}
        </span>
      </h2>
    </div>
  );
}
