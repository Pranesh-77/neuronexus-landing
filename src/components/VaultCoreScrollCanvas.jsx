import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const FRAME_COUNT = 71;
const CROP_SCALE = 1.04;

const getFrameSrc = (index) =>
  `/frames/vault-core/ezgif-frame-${String(index + 1).padStart(3, "0")}.jpg`;

const STORY_BEATS = [
  {
    id: "beat-sealed",
    tag: "PHASE 01 // ROYAL MINT VAULT",
    lead: "VAULT SEALED //",
    accent: "TARGET ASSETS",
    accentColor: "#F59E0B",
  },
  {
    id: "beat-breach",
    tag: "PHASE 02 // SYSTEM INFILTRATION",
    lead: "BREACHING THE CORE //",
    accent: "AI × SECURITY",
    accentColor: "#E50914",
  },
  {
    id: "beat-select",
    tag: "PHASE 03 // DOSSIERS UNLOCKED",
    lead: "SELECT YOUR",
    accent: "BLUEPRINT ↓",
    accentColor: "#F59E0B",
  },
];

function VaultCoreScrollCanvas() {
  const wrapperRef = useRef(null);
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const beatRefs = useRef([]);

  const framesRef = useRef(new Array(FRAME_COUNT));
  const currentTargetIndexRef = useRef(0);
  const lastDrawnIndexRef = useRef(-1);
  const isVisibleRef = useRef(false);
  const canvasSizeRef = useRef({ width: 0, height: 0, dpr: 1 });

  const [reducedMotion, setReducedMotion] = useState(false);

  // Detect prefers-reduced-motion cleanly
  useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!query) return undefined;

    const sync = () => setReducedMotion(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!wrapper || !stage || !canvas) return undefined;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return undefined;

    let cancelled = false;
    let preloadStarted = false;

    const resolveReadyFrame = (targetIndex) => {
      const cache = framesRef.current;
      const direct = cache[targetIndex];
      if (direct && direct.complete && direct.naturalWidth > 0) {
        return { img: direct, actualIndex: targetIndex };
      }

      // Nearest already-loaded fallback prevents black flashes on fast jumps
      for (let offset = 1; offset < FRAME_COUNT; offset += 1) {
        const prev = targetIndex - offset;
        if (prev >= 0) {
          const prevImg = cache[prev];
          if (prevImg && prevImg.complete && prevImg.naturalWidth > 0) {
            return { img: prevImg, actualIndex: prev };
          }
        }
        const next = targetIndex + offset;
        if (next < FRAME_COUNT) {
          const nextImg = cache[next];
          if (nextImg && nextImg.complete && nextImg.naturalWidth > 0) {
            return { img: nextImg, actualIndex: next };
          }
        }
      }
      return null;
    };

    const drawFrame = (targetIndex, force = false) => {
      if (cancelled) return;
      const clamped = Math.max(0, Math.min(FRAME_COUNT - 1, targetIndex));
      currentTargetIndexRef.current = clamped;

      const resolved = resolveReadyFrame(clamped);
      if (!resolved) return;

      if (!force && resolved.actualIndex === lastDrawnIndexRef.current) {
        return;
      }

      const { width, height } = canvasSizeRef.current;
      if (width <= 0 || height <= 0) return;

      const { img, actualIndex } = resolved;
      const iw = img.naturalWidth;
      const ih = img.naturalHeight;
      if (!iw || !ih) return;

      // 1.04x aspect-cover crop hides corner artifacts cleanly inside the compact stage
      const scale = Math.max(width / iw, height / ih) * CROP_SCALE;
      const drawW = iw * scale;
      const drawH = ih * scale;
      const drawX = (width - drawW) * 0.5;
      const drawY = (height - drawH) * 0.5;

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.fillStyle = "#000000";
      ctx.fillRect(0, 0, width, height);
      ctx.drawImage(img, drawX, drawY, drawW, drawH);

      // Feather corner watermark to #000000 so mix-blend-mode: lighten dissolves identically into #060608
      const badgeX = drawX + drawW * 0.915;
      const badgeY = drawY + drawH * 0.86;
      const badgeR = Math.max(18, drawW * 0.11);
      const badgeMask = ctx.createRadialGradient(
        badgeX,
        badgeY,
        badgeR * 0.25,
        badgeX,
        badgeY,
        badgeR
      );
      badgeMask.addColorStop(0, "#000000");
      badgeMask.addColorStop(0.65, "rgba(0, 0, 0, 0.94)");
      badgeMask.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = badgeMask;
      ctx.fillRect(badgeX - badgeR, badgeY - badgeR, badgeR * 2, badgeR * 2);

      lastDrawnIndexRef.current = actualIndex;
    };

    const syncCanvasSize = () => {
      const width = Math.max(1, Math.round(stage.clientWidth || stage.getBoundingClientRect().width));
      const height = Math.max(1, Math.round(stage.clientHeight || stage.getBoundingClientRect().height));
      const isTouchOrMobile =
        window.innerWidth < 768 ||
        Boolean(window.matchMedia?.("(hover: none) and (pointer: coarse)")?.matches);
      const dpr = isTouchOrMobile
        ? 1
        : Math.min(window.devicePixelRatio || 1, 1.5);

      if (
        canvasSizeRef.current.width === width &&
        canvasSizeRef.current.height === height &&
        canvasSizeRef.current.dpr === dpr
      ) {
        return;
      }

      canvasSizeRef.current = { width, height, dpr };
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";

      drawFrame(currentTargetIndexRef.current, true);
    };

    const loadSingleFrame = (index, onReady) => {
      const existing = framesRef.current[index];
      if (existing) {
        if (existing.complete && existing.naturalWidth > 0 && onReady) {
          onReady();
        }
        return;
      }

      const img = new Image();
      img.decoding = "async";
      img.onload = () => {
        if (cancelled) return;
        if (onReady) onReady();
        if (isVisibleRef.current) {
          const target = currentTargetIndexRef.current;
          const drawn = lastDrawnIndexRef.current;
          const isCloserFrame =
            drawn < 0 || Math.abs(target - index) < Math.abs(target - drawn);
          if (isCloserFrame) {
            drawFrame(target, true);
          }
        }
      };
      img.onerror = () => {
        if (!cancelled && onReady) onReady();
      };
      img.src = getFrameSrc(index);
      framesRef.current[index] = img;
    };

    const startSmoothPreload = () => {
      if (preloadStarted || cancelled) return;
      preloadStarted = true;

      const priority = [FRAME_COUNT - 1, Math.floor((FRAME_COUNT - 1) / 2)];
      const seen = new Set([0, ...priority]);
      const queue = [...priority];
      for (let step = 4; step >= 1; step = Math.floor(step / 2)) {
        for (let i = 1; i < FRAME_COUNT; i += step) {
          if (!seen.has(i)) {
            seen.add(i);
            queue.push(i);
          }
        }
      }

      const CONCURRENCY = 6;
      let cursor = 0;

      const loadNext = () => {
        if (cancelled || cursor >= queue.length) return;
        const idx = queue[cursor];
        cursor += 1;
        loadSingleFrame(idx, () => {
          if (!cancelled && cursor < queue.length) {
            loadNext();
          }
        });
      };

      for (let i = 0; i < CONCURRENCY; i += 1) {
        loadNext();
      }
    };

    syncCanvasSize();

    const resizeObserver = new ResizeObserver(() => {
      syncCanvasSize();
    });
    resizeObserver.observe(stage);

    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        const visible = Boolean(entry?.isIntersecting);
        isVisibleRef.current = visible;
        if (visible) {
          startSmoothPreload();
          drawFrame(currentTargetIndexRef.current, false);
        }
      },
      { rootMargin: "900px 0px" }
    );
    visibilityObserver.observe(wrapper);

    if (reducedMotion) {
      const finalIndex = FRAME_COUNT - 1;
      currentTargetIndexRef.current = finalIndex;
      loadSingleFrame(finalIndex, () => drawFrame(finalIndex, true));

      return () => {
        cancelled = true;
        resizeObserver.disconnect();
        visibilityObserver.disconnect();
      };
    }

    currentTargetIndexRef.current = 0;
    loadSingleFrame(0, () => drawFrame(0, true));

    let idleHandle = 0;
    let idleTimeout = 0;
    if (typeof window.requestIdleCallback === "function") {
      idleHandle = window.requestIdleCallback(() => startSmoothPreload(), {
        timeout: 1800,
      });
    } else {
      idleTimeout = window.setTimeout(startSmoothPreload, 900);
    }

    const context = gsap.context(() => {
      const [beat1, beat2, beat3] = beatRefs.current;

      if (beat1) gsap.set(beat1, { opacity: 1, y: 0 });
      if (beat2) gsap.set(beat2, { opacity: 0, y: 18 });
      if (beat3) gsap.set(beat3, { opacity: 0, y: 18 });

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: wrapper,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.25,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const frameIndex = Math.min(
              FRAME_COUNT - 1,
              Math.max(0, Math.round(self.progress * (FRAME_COUNT - 1)))
            );
            currentTargetIndexRef.current = frameIndex;
            if (!isVisibleRef.current || frameIndex === lastDrawnIndexRef.current) {
              return;
            }
            drawFrame(frameIndex);
          },
        },
      });

      if (beat1) {
        timeline.to(beat1, { opacity: 0, y: -16, duration: 0.08, ease: "power2.in" }, 0.22);
      }
      if (beat2) {
        timeline
          .to(beat2, { opacity: 1, y: 0, duration: 0.08, ease: "power3.out" }, 0.35)
          .to(beat2, { opacity: 0, y: -16, duration: 0.08, ease: "power2.in" }, 0.60);
      }
      if (beat3) {
        timeline.to(beat3, { opacity: 1, y: 0, duration: 0.08, ease: "power3.out" }, 0.72);
      }

      timeline.set({}, {}, 1);
    }, wrapper);

    return () => {
      cancelled = true;
      if (idleHandle && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleHandle);
      }
      if (idleTimeout) {
        window.clearTimeout(idleTimeout);
      }
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      context.revert();
    };
  }, [reducedMotion]);

  return (
    <div
      ref={wrapperRef}
      className="relative w-full bg-[#060608]"
      style={{ height: reducedMotion ? "auto" : "175vh" }}
    >
      <div
        className="sticky top-0 flex w-full flex-col items-center justify-center overflow-hidden bg-[#060608] px-4 pb-8 pt-20 sm:px-8 sm:pb-10 sm:pt-24"
        style={{
          height: reducedMotion ? "auto" : "100vh",
          minHeight: reducedMotion ? "480px" : undefined,
        }}
      >
        {/* Compact Centered Stage (~54vh max height desktop, clean mobile sizing) */}
        <div
          ref={stageRef}
          className="relative mx-auto aspect-video w-full max-w-3xl max-h-[58vh] overflow-hidden"
          style={{
            WebkitMaskImage:
              "radial-gradient(ellipse 70% 68% at 50% 50%, #000 50%, rgba(0, 0, 0, 0.65) 74%, transparent 94%)",
            maskImage:
              "radial-gradient(ellipse 70% 68% at 50% 50%, #000 50%, rgba(0, 0, 0, 0.65) 74%, transparent 94%)",
            mixBlendMode: "lighten",
            filter: "none",
          }}
          aria-hidden="true"
        >
          <canvas
            ref={canvasRef}
            className="block h-full w-full"
            style={{ width: "100%", height: "100%", filter: "none" }}
          />
        </div>

        {/* Clean Lower Story Beats Separated Below the Compact Gold Bar Stage */}
        <div
          className="mt-4 grid w-full max-w-3xl place-items-center px-2 text-center sm:mt-6"
          aria-hidden="true"
        >
          {STORY_BEATS.map((beat, idx) => (
            <div
              key={beat.id}
              ref={(el) => {
                beatRefs.current[idx] = el;
              }}
              className={`col-start-1 row-start-1 flex flex-col items-center gap-2 ${
                reducedMotion && idx !== 2 ? "hidden" : ""
              }`}
              style={{
                willChange: "transform, opacity",
                ...(reducedMotion && idx === 2
                  ? { opacity: 1, transform: "none" }
                  : {}),
              }}
            >
              <span
                className="font-mono text-[10px] uppercase tracking-[0.2em] sm:text-xs"
                style={{
                  color: beat.accentColor === "#E50914" ? "#FF3B45" : beat.accentColor,
                }}
              >
                {beat.tag}
              </span>
              <h3 className="m-0 font-display text-2xl font-bold uppercase leading-[1.04] tracking-[0.02em] text-white sm:text-4xl lg:text-5xl">
                <span>{beat.lead}</span>{" "}
                <span style={{ color: beat.accentColor }}>{beat.accent}</span>
              </h3>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default React.memo(VaultCoreScrollCanvas);
