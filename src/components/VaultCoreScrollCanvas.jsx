import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const FRAME_COUNT = 60;
const CROP_SCALE = 1.04;
const VAULT_OPEN_END = 0.38;
const SPARK_EMIT_THRESHOLD = 0.4;
const POST_LOCK_BLUR_THRESHOLD = 0.88;

const getFrameSrc = (index) =>
  `/frames/vault-core/ezgif-frame-${String(index + 1).padStart(3, "0")}.jpg`;

function PadlockBadgeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5 shrink-0 text-[#F59E0B] md:h-6 md:w-6"
      aria-hidden="true"
    >
      <rect x="4" y="11" width="16" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </svg>
  );
}

/**
 * Prominent circular frosted padlock emblem with a '?' symbol above the final Beat 3 copy.
 */
function MysteryPadlockEmblem() {
  return (
    <div
      className="relative inline-flex items-center justify-center rounded-full border-2 border-[#F59E0B]/60 bg-black/65 p-5 backdrop-blur-sm shadow-[0_0_38px_rgba(245,158,11,0.34),0_0_54px_rgba(229,9,20,0.42),inset_0_0_20px_rgba(245,158,11,0.16)] sm:p-6"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 64 72"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-20 w-20 drop-shadow-[0_0_16px_rgba(245,158,11,0.5)] md:h-28 md:w-28"
      >
        {/* Subtle #E50914 outer halo */}
        <path
          d="M18 30V20C18 11.7157 24.7157 5 32 5C39.2843 5 46 11.7157 46 20V30"
          stroke="#E50914"
          strokeOpacity="0.45"
          strokeWidth="6.8"
          strokeLinecap="round"
        />
        <rect
          x="9"
          y="30"
          width="46"
          height="36"
          rx="9"
          stroke="#E50914"
          strokeOpacity="0.4"
          strokeWidth="6"
        />

        {/* Crisp thick-stroked #F59E0B gold padlock body & shackle */}
        <path
          d="M18 30V20C18 11.7157 24.7157 5 32 5C39.2843 5 46 11.7157 46 20V30"
          stroke="#F59E0B"
          strokeWidth="3.8"
          strokeLinecap="round"
        />
        <rect
          x="9"
          y="30"
          width="46"
          height="36"
          rx="9"
          fill="#07070A"
          stroke="#F59E0B"
          strokeWidth="3.6"
        />

        {/* Bold '?' symbol */}
        <path
          d="M25.5 42.5C25.5 39.2 28.4 36.8 32 36.8C35.6 36.8 38.5 39.2 38.5 42.5C38.5 45.2 36.6 46.9 34.1 47.9C32.7 48.5 32 49.4 32 50.8V52"
          stroke="#F59E0B"
          strokeWidth="3.6"
          strokeLinecap="round"
        />
        <circle cx="32" cy="58" r="2.4" fill="#FF1E2D" />
      </svg>
    </div>
  );
}

function VaultCoreScrollCanvas() {
  const wrapperRef = useRef(null);
  const stickyRef = useRef(null);
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const sparkCanvasRef = useRef(null);

  const scrimRef = useRef(null);
  const beat1Ref = useRef(null);
  const sheenRef = useRef(null);
  const beat2Ref = useRef(null);
  const hiddenWordRef = useRef(null);
  const beat3Ref = useRef(null);
  const emblemRef = useRef(null);

  const framesRef = useRef(new Array(FRAME_COUNT));
  const currentTargetIndexRef = useRef(0);
  const lastDrawnIndexRef = useRef(-1);
  const scrollProgressRef = useRef(0);
  const isBlurredRef = useRef(false);
  const isPreloadNearRef = useRef(false);
  const isInViewportRef = useRef(false);

  const sizeRef = useRef({
    stageW: 0,
    stageH: 0,
    sparkW: 0,
    sparkH: 0,
    dpr: 1,
    isMobile: false,
  });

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
    const sticky = stickyRef.current;
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    const sparkCanvas = sparkCanvasRef.current;
    if (!wrapper || !sticky || !stage || !canvas || !sparkCanvas) return undefined;

    const ctx = canvas.getContext("2d", { alpha: true });
    const sparkCtx = sparkCanvas.getContext("2d", { alpha: true });
    if (!ctx || !sparkCtx) return undefined;

    let cancelled = false;
    let preloadStarted = false;
    let sparkRafId = 0;
    let lastSparkTick = 0;
    let elapsedTime = 0;
    let coreFade = 0;
    let swellCooldown = 1.4;
    let swellAge = -1;
    let seededInitial = false;

    // Perspective-matched gold bar cavity geometry (-36 deg long axis, +29 deg split gap axis)
    const BAR_LONG_RAD = (-36 * Math.PI) / 180;
    const BAR_LONG_COS = Math.cos(BAR_LONG_RAD);
    const BAR_LONG_SIN = Math.sin(BAR_LONG_RAD);
    const SPLIT_AXIS_RAD = (29 * Math.PI) / 180;
    const SPLIT_COS = Math.cos(SPLIT_AXIS_RAD);
    const SPLIT_SIN = Math.sin(SPLIT_AXIS_RAD);

    const MAX_ARC_SLOTS = 4;
    const MAX_STREAM_SLOTS = 5;
    const STREAM_SEGMENTS = 8;

    const makePointList = (len) =>
      Array.from({ length: len }, () => ({ x: 0, y: 0 }));

    const arcSlots = Array.from({ length: MAX_ARC_SLOTS }, () => ({
      active: false,
      age: 0,
      snapLife: 0.11,
      mainPoints: makePointList(9), // depth 3 => 9 vertices for crisp tight cavity bridges
      hasFork: false,
      forkPoints: makePointList(5), // depth 2 => 5 vertices
    }));

    const streamSlots = Array.from({ length: MAX_STREAM_SLOTS }, () => ({
      active: false,
      age: 0,
      life: 2.8,
      uOffset: 0,
      vOffset: 0,
      height: 140,
      driftX: 0,
      swayAmp: 12,
      swayFreq: 2.2,
      phase: 0,
      isGoldLead: true,
      points: makePointList(STREAM_SEGMENTS),
    }));

    const resolveReadyFrame = (targetIndex) => {
      const cache = framesRef.current;
      const direct = cache[targetIndex];
      if (direct && direct.complete && direct.naturalWidth > 0) {
        return { img: direct, actualIndex: targetIndex };
      }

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

      const { stageW, stageH } = sizeRef.current;
      if (stageW <= 0 || stageH <= 0) return;

      const { img, actualIndex } = resolved;
      const iw = img.naturalWidth;
      const ih = img.naturalHeight;
      if (!iw || !ih) return;

      // Clean 1.04x aspect-cover crop hides corner artifacts inside compact stage
      const scale = Math.max(stageW / iw, stageH / ih) * CROP_SCALE;
      const drawW = iw * scale;
      const drawH = ih * scale;
      const drawX = (stageW - drawW) * 0.5;
      const drawY = (stageH - drawH) * 0.5;

      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, stageW, stageH);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(img, drawX, drawY, drawW, drawH);

      // Match near-black studio backdrop pixels to the exact #070709 root canvas
      ctx.globalCompositeOperation = "lighten";
      ctx.fillStyle = "#070709";
      ctx.fillRect(0, 0, stageW, stageH);

      // Erase corner watermark cleanly to transparent alpha
      const badgeX = drawX + drawW * 0.915;
      const badgeY = drawY + drawH * 0.86;
      const badgeR = Math.max(18, drawW * 0.11);
      ctx.globalCompositeOperation = "destination-out";
      const badgeMask = ctx.createRadialGradient(
        badgeX,
        badgeY,
        badgeR * 0.25,
        badgeX,
        badgeY,
        badgeR
      );
      badgeMask.addColorStop(0, "rgba(0, 0, 0, 1)");
      badgeMask.addColorStop(0.65, "rgba(0, 0, 0, 0.94)");
      badgeMask.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = badgeMask;
      ctx.beginPath();
      ctx.arc(badgeX, badgeY, badgeR, 0, Math.PI * 2);
      ctx.fill();

      // Dissolve outer frame edges softly into full alpha transparency
      ctx.globalCompositeOperation = "destination-in";
      ctx.save();
      const maskCx = stageW * 0.5;
      const maskCy = stageH * 0.5;
      const maskRx = stageW * 0.49;
      const maskRy = stageH * 0.48;
      ctx.translate(maskCx, maskCy);
      ctx.scale(1, maskRy / Math.max(1, maskRx));
      const edgeMask = ctx.createRadialGradient(0, 0, maskRx * 0.46, 0, 0, maskRx);
      edgeMask.addColorStop(0, "rgba(0, 0, 0, 1)");
      edgeMask.addColorStop(0.64, "rgba(0, 0, 0, 0.9)");
      edgeMask.addColorStop(0.86, "rgba(0, 0, 0, 0.28)");
      edgeMask.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = edgeMask;
      ctx.beginPath();
      ctx.arc(0, 0, maskRx, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.globalCompositeOperation = "source-over";

      lastDrawnIndexRef.current = actualIndex;
    };

    const syncCanvasSizes = () => {
      const stageW = Math.max(
        1,
        Math.round(stage.clientWidth || stage.getBoundingClientRect().width)
      );
      const stageH = Math.max(
        1,
        Math.round(stage.clientHeight || stage.getBoundingClientRect().height)
      );
      const sparkW = Math.max(
        1,
        Math.round(sticky.clientWidth || sticky.getBoundingClientRect().width)
      );
      const sparkH = Math.max(
        1,
        Math.round(sticky.clientHeight || sticky.getBoundingClientRect().height)
      );

      const isMobile =
        window.innerWidth < 768 ||
        Boolean(
          window.matchMedia?.("(hover: none) and (pointer: coarse)")?.matches
        );
      const dpr = isMobile ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);

      const prev = sizeRef.current;
      if (
        prev.stageW === stageW &&
        prev.stageH === stageH &&
        prev.sparkW === sparkW &&
        prev.sparkH === sparkH &&
        prev.dpr === dpr &&
        prev.isMobile === isMobile
      ) {
        return;
      }

      sizeRef.current = { stageW, stageH, sparkW, sparkH, dpr, isMobile };

      canvas.width = Math.round(stageW * dpr);
      canvas.height = Math.round(stageH * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";

      sparkCanvas.width = Math.round(sparkW * dpr);
      sparkCanvas.height = Math.round(sparkH * dpr);
      sparkCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

      drawFrame(currentTargetIndexRef.current, true);
    };

    /**
     * Fill a pre-allocated vertex array using iterative midpoint displacement (zero per-frame allocations).
     * len MUST be 2^depth + 1 (e.g. 17 or 9).
     */
    const fillMidpointDisplaced = (pts, len, x0, y0, x1, y1, maxJitter) => {
      pts[0].x = x0;
      pts[0].y = y0;
      pts[len - 1].x = x1;
      pts[len - 1].y = y1;

      let step = len - 1;
      let amp = maxJitter;
      while (step > 1) {
        const half = step >> 1;
        for (let i = 0; i < len - 1; i += step) {
          const a = pts[i];
          const b = pts[i + step];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dist = Math.hypot(dx, dy) || 1;
          const nx = -dy / dist;
          const ny = dx / dist;
          const offset = (Math.random() - 0.5) * 2 * amp;
          pts[i + half].x = (a.x + b.x) * 0.5 + nx * offset;
          pts[i + half].y = (a.y + b.y) * 0.5 + ny * offset;
        }
        step = half;
        amp *= 0.54;
      }
    };

    const toVaultPoint = (cavityX, cavityY, u, v) => ({
      x: cavityX + u * BAR_LONG_COS + v * SPLIT_COS,
      y: cavityY + u * BAR_LONG_SIN + v * SPLIT_SIN,
    });

    const regenerateArc = (arc, sparkW, sparkH, stageW, stageH, index) => {
      const cavityX = sparkW * 0.5 + stageW * 0.01;
      const cavityY = sparkH * 0.5 - stageH * 0.01;
      const uSpan = stageW * 0.115;

      let p0;
      let p1;
      if (index % 2 === 0) {
        // Bridge directly across the split air gap between central core and left/right hovering shells
        const side = Math.random() < 0.5 ? -1 : 1;
        const uAnchor = (Math.random() - 0.5) * uSpan * 1.5;
        const vInner = side * stageW * (0.048 + Math.random() * 0.018);
        const vOuter = side * stageW * (0.112 + Math.random() * 0.025);
        p0 = toVaultPoint(cavityX, cavityY, uAnchor, vInner);
        p1 = toVaultPoint(
          cavityX,
          cavityY,
          uAnchor + (Math.random() - 0.5) * stageW * 0.028,
          vOuter
        );
      } else {
        // Internal circuit-floor energy vein aligned along the open dark core tray
        const u0 = (Math.random() - 0.5) * uSpan * 0.7;
        const u1 = u0 + (Math.random() < 0.5 ? -1 : 1) * stageW * (0.055 + Math.random() * 0.045);
        const v0 = (Math.random() - 0.5) * stageW * 0.045;
        const v1 = (Math.random() - 0.5) * stageW * 0.05;
        p0 = toVaultPoint(cavityX, cavityY, u0, v0);
        p1 = toVaultPoint(cavityX, cavityY, u1, v1);
      }

      fillMidpointDisplaced(arc.mainPoints, 9, p0.x, p0.y, p1.x, p1.y, Math.min(stageW * 0.014, 11));

      arc.hasFork = Math.random() < 0.5;
      if (arc.hasFork) {
        const anchor = arc.mainPoints[3 + Math.floor(Math.random() * 3)];
        const branchAngle =
          Math.atan2(p1.y - p0.y, p1.x - p0.x) + (Math.random() < 0.5 ? 1 : -1) * (0.45 + Math.random() * 0.4);
        const branchLen = Math.hypot(p1.x - anchor.x, p1.y - anchor.y) * 0.52;
        fillMidpointDisplaced(
          arc.forkPoints,
          5,
          anchor.x,
          anchor.y,
          anchor.x + Math.cos(branchAngle) * branchLen,
          anchor.y + Math.sin(branchAngle) * branchLen,
          Math.min(stageW * 0.008, 6)
        );
      }

      arc.age = 0;
      arc.snapLife = 0.11 + Math.random() * 0.065; // smooth shimmering cavity arcs
      arc.active = true;
    };

    const spawnStream = (stream, stageW, stageH, seedProgress = 0) => {
      stream.age = seedProgress * stream.life;
      stream.life = 2.4 + Math.random() * 1.1;
      stream.uOffset = (Math.random() - 0.5) * stageW * 0.2;
      stream.vOffset = (Math.random() - 0.5) * stageW * 0.075;
      stream.height = Math.min(stageH * (0.3 + Math.random() * 0.16), 195);
      stream.driftX = (Math.random() - 0.5) * stageW * 0.045;
      stream.swayAmp = 8 + Math.random() * 11;
      stream.swayFreq = 1.8 + Math.random() * 1.4;
      stream.phase = Math.random() * Math.PI * 2;
      stream.isGoldLead = Math.random() < 0.65;
      stream.active = true;
    };

    const tracePoints = (ctxTarget, pts, len) => {
      ctxTarget.beginPath();
      ctxTarget.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < len; i += 1) {
        ctxTarget.lineTo(pts[i].x, pts[i].y);
      }
      ctxTarget.stroke();
    };

    const traceSmoothRibbon = (ctxTarget, pts, len) => {
      ctxTarget.beginPath();
      ctxTarget.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < len - 1; i += 1) {
        const mx = (pts[i].x + pts[i + 1].x) * 0.5;
        const my = (pts[i].y + pts[i + 1].y) * 0.5;
        ctxTarget.quadraticCurveTo(pts[i].x, pts[i].y, mx, my);
      }
      ctxTarget.lineTo(pts[len - 1].x, pts[len - 1].y);
      ctxTarget.stroke();
    };

    const drawThreePassArc = (ctxTarget, pts, len, intensity) => {
      ctxTarget.lineCap = "round";
      ctxTarget.lineJoin = "round";

      // 1) Soft crimson aura
      ctxTarget.strokeStyle = `rgba(229, 9, 20, ${(0.22 * intensity).toFixed(3)})`;
      ctxTarget.lineWidth = 4.6;
      tracePoints(ctxTarget, pts, len);

      // 2) Molten gold filament
      ctxTarget.strokeStyle = `rgba(245, 158, 11, ${(0.62 * intensity).toFixed(3)})`;
      ctxTarget.lineWidth = 1.7;
      tracePoints(ctxTarget, pts, len);

      // 3) Crisp warm-white core
      ctxTarget.strokeStyle = `rgba(255, 247, 214, ${(0.9 * intensity).toFixed(3)})`;
      ctxTarget.lineWidth = 0.75;
      tracePoints(ctxTarget, pts, len);
    };

    const countActiveEffects = () => {
      if (coreFade > 0.01 || swellAge >= 0) return 1;
      for (let i = 0; i < MAX_ARC_SLOTS; i += 1) {
        if (arcSlots[i].active) return 1;
      }
      for (let i = 0; i < MAX_STREAM_SLOTS; i += 1) {
        if (streamSlots[i].active) return 1;
      }
      return 0;
    };

    const stopSparkLoop = () => {
      if (sparkRafId) {
        window.cancelAnimationFrame(sparkRafId);
        sparkRafId = 0;
      }
      lastSparkTick = 0;
    };

    const tickSparks = (now) => {
      sparkRafId = 0;
      if (cancelled || reducedMotion || !isInViewportRef.current) {
        lastSparkTick = 0;
        return;
      }

      const { stageW, stageH, sparkW, sparkH, isMobile } = sizeRef.current;
      if (sparkW <= 0 || sparkH <= 0 || stageW <= 0 || stageH <= 0) {
        sparkRafId = window.requestAnimationFrame(tickSparks);
        return;
      }

      const dt = lastSparkTick
        ? Math.min((now - lastSparkTick) / 1000, 0.05)
        : 0.016;
      lastSparkTick = now;
      elapsedTime += dt;

      const emitting = scrollProgressRef.current >= SPARK_EMIT_THRESHOLD;
      const activeArcCount = isMobile ? 3 : MAX_ARC_SLOTS;
      const activeStreamCount = isMobile ? 3 : MAX_STREAM_SLOTS;

      coreFade = emitting
        ? Math.min(1, coreFade + dt * 2.8)
        : Math.max(0, coreFade - dt * 3.2);

      if (emitting) {
        if (!seededInitial) {
          seededInitial = true;
          for (let i = 0; i < activeArcCount; i += 1) {
            regenerateArc(arcSlots[i], sparkW, sparkH, stageW, stageH, i);
          }
          for (let i = 0; i < activeStreamCount; i += 1) {
            spawnStream(streamSlots[i], stageW, stageH, i / activeStreamCount);
          }
        }

        // Smooth thermal core swell cadence every ~3.2s (replaces harsh wireframe ring)
        if (swellAge >= 0) {
          swellAge += dt;
          if (swellAge >= 1.35) {
            swellAge = -1;
          }
        } else {
          swellCooldown -= dt;
          if (swellCooldown <= 0) {
            swellCooldown = 2.8 + Math.random() * 1.1;
            swellAge = 0;
          }
        }
      } else {
        seededInitial = false;
        swellAge = -1;
      }

      sparkCtx.clearRect(0, 0, sparkW, sparkH);
      sparkCtx.save();
      sparkCtx.globalCompositeOperation = "lighter";

      const cavityX = sparkW * 0.5 + stageW * 0.01;
      const cavityY = sparkH * 0.5 - stageH * 0.01;
      let anyEffectAlive = coreFade > 0.01;

      // 1) Perspective-Locked Breathing Reactor Core & Thermal Swell (oriented along -36 deg cavity axis)
      if (coreFade > 0.01) {
        const swellNorm = swellAge >= 0 ? swellAge / 1.35 : 0;
        const swellPulse = swellAge >= 0 ? Math.sin(swellNorm * Math.PI) : 0;
        const breathe =
          0.78 +
          0.14 * Math.sin(elapsedTime * 2.1) +
          0.08 * Math.sin(elapsedTime * 4.7 + 0.8) +
          0.35 * swellPulse;

        const rx = stageW * (0.21 + 0.045 * swellPulse);
        const ry = stageH * (0.13 + 0.03 * swellPulse);

        // Soft elliptical crimson-gold plasma aura tight around the open chamber
        sparkCtx.save();
        sparkCtx.translate(cavityX, cavityY);
        sparkCtx.rotate(BAR_LONG_RAD);
        sparkCtx.scale(1, ry / Math.max(1, rx));

        const aura = sparkCtx.createRadialGradient(0, 0, rx * 0.04, 0, 0, rx);
        aura.addColorStop(0, `rgba(255, 244, 210, ${(0.2 * breathe * coreFade).toFixed(3)})`);
        aura.addColorStop(0.28, `rgba(245, 158, 11, ${(0.24 * breathe * coreFade).toFixed(3)})`);
        aura.addColorStop(0.62, `rgba(229, 9, 20, ${(0.18 * breathe * coreFade).toFixed(3)})`);
        aura.addColorStop(1, "rgba(229, 9, 20, 0)");

        sparkCtx.fillStyle = aura;
        sparkCtx.beginPath();
        sparkCtx.arc(0, 0, rx, 0, Math.PI * 2);
        sparkCtx.fill();
        sparkCtx.restore();

        // Subtle upward volumetric heat shaft rising from the cracked vault floor
        const shaftW = stageW * 0.24;
        const shaftH = stageH * 0.42;
        const shaftGrad = sparkCtx.createLinearGradient(
          cavityX,
          cavityY + shaftH * 0.06,
          cavityX,
          cavityY - shaftH
        );
        shaftGrad.addColorStop(0, `rgba(245, 158, 11, ${(0.085 * breathe * coreFade).toFixed(3)})`);
        shaftGrad.addColorStop(0.38, `rgba(229, 9, 20, ${(0.075 * breathe * coreFade).toFixed(3)})`);
        shaftGrad.addColorStop(1, "rgba(229, 9, 20, 0)");
        sparkCtx.fillStyle = shaftGrad;
        sparkCtx.beginPath();
        sparkCtx.ellipse(cavityX, cavityY - shaftH * 0.42, shaftW * 0.5, shaftH * 0.54, 0, 0, Math.PI * 2);
        sparkCtx.fill();
      }

      // 2) Rising Sinuous Plasma Energy Ribbons escaping upward out of the vault crack
      for (let i = 0; i < activeStreamCount; i += 1) {
        const s = streamSlots[i];
        if (!s.active) {
          if (emitting) spawnStream(s, stageW, stageH, 0);
          else continue;
        }

        s.age += dt;
        if (s.age >= s.life) {
          if (emitting) {
            spawnStream(s, stageW, stageH, 0);
          } else {
            s.active = false;
            continue;
          }
        }

        anyEffectAlive = true;
        const lifeT = s.age / s.life;
        const basePt = toVaultPoint(cavityX, cavityY, s.uOffset, s.vOffset);
        const riseCenter = lifeT * s.height;
        const tailSpan = Math.min(s.height * 0.52, 92);

        for (let k = 0; k < STREAM_SEGMENTS; k += 1) {
          const segT = k / (STREAM_SEGMENTS - 1); // 0 = lower tail, 1 = leading rising tip
          const localRise = riseCenter - (1 - segT) * tailSpan;
          const clampedRise = Math.max(0, localRise);
          const progressY = clampedRise / Math.max(1, s.height);
          const sway =
            Math.sin(elapsedTime * s.swayFreq + s.phase - segT * 3.1) *
            s.swayAmp *
            (0.25 + progressY * 0.75);

          s.points[k].x = basePt.x + s.driftX * progressY + sway;
          s.points[k].y = basePt.y - clampedRise;
        }

        const env = Math.sin(Math.PI * lifeT) * (emitting ? coreFade : 1 - lifeT);
        if (env <= 0.01) continue;

        const startPt = s.points[0];
        const endPt = s.points[STREAM_SEGMENTS - 1];
        const ribbonGrad = sparkCtx.createLinearGradient(startPt.x, startPt.y, endPt.x, endPt.y);
        ribbonGrad.addColorStop(0, "rgba(229, 9, 20, 0)");
        ribbonGrad.addColorStop(
          0.45,
          s.isGoldLead
            ? `rgba(229, 9, 20, ${(0.28 * env).toFixed(3)})`
            : `rgba(229, 9, 20, ${(0.34 * env).toFixed(3)})`
        );
        ribbonGrad.addColorStop(
          0.78,
          s.isGoldLead
            ? `rgba(245, 158, 11, ${(0.52 * env).toFixed(3)})`
            : `rgba(245, 158, 11, ${(0.42 * env).toFixed(3)})`
        );
        ribbonGrad.addColorStop(1, `rgba(255, 247, 214, ${(0.36 * env).toFixed(3)})`);

        sparkCtx.lineCap = "round";
        sparkCtx.strokeStyle = `rgba(229, 9, 20, ${(0.12 * env).toFixed(3)})`;
        sparkCtx.lineWidth = 4.5;
        traceSmoothRibbon(sparkCtx, s.points, STREAM_SEGMENTS);

        sparkCtx.strokeStyle = ribbonGrad;
        sparkCtx.lineWidth = 1.4;
        traceSmoothRibbon(sparkCtx, s.points, STREAM_SEGMENTS);
      }

      // 3) Tight Split-Gap & Cavity-Floor Micro-Arcs (matched to the rendered gold bar cracks)
      const swellBoost = swellAge >= 0 ? 1 + 0.35 * Math.sin((swellAge / 1.35) * Math.PI) : 1;

      for (let i = 0; i < activeArcCount; i += 1) {
        const arc = arcSlots[i];
        if (!arc.active) {
          if (emitting) regenerateArc(arc, sparkW, sparkH, stageW, stageH, i);
          else continue;
        }

        arc.age += dt;
        if (arc.age >= arc.snapLife) {
          if (emitting) {
            regenerateArc(arc, sparkW, sparkH, stageW, stageH, i);
          } else {
            arc.active = false;
            continue;
          }
        }

        anyEffectAlive = true;
        const decay = Math.sin((1 - arc.age / arc.snapLife) * Math.PI * 0.5);
        const intensity = Math.min(1.25, (0.38 + 0.52 * decay) * swellBoost * Math.max(0.25, coreFade));

        drawThreePassArc(sparkCtx, arc.mainPoints, 9, intensity);
        if (arc.hasFork) {
          drawThreePassArc(sparkCtx, arc.forkPoints, 5, intensity * 0.65);
        }
      }

      sparkCtx.restore();

      if (emitting || anyEffectAlive) {
        sparkRafId = window.requestAnimationFrame(tickSparks);
      } else {
        lastSparkTick = 0;
      }
    };

    const ensureSparkLoop = () => {
      if (
        cancelled ||
        reducedMotion ||
        sparkRafId ||
        !isInViewportRef.current ||
        (scrollProgressRef.current < SPARK_EMIT_THRESHOLD && countActiveEffects() === 0)
      ) {
        return;
      }
      sparkRafId = window.requestAnimationFrame(tickSparks);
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
        if (isPreloadNearRef.current) {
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

    syncCanvasSizes();

    const resizeObserver = new ResizeObserver(() => {
      syncCanvasSizes();
    });
    resizeObserver.observe(sticky);
    resizeObserver.observe(stage);

    const preloadObserver = new IntersectionObserver(
      ([entry]) => {
        const near = Boolean(entry?.isIntersecting);
        isPreloadNearRef.current = near;
        if (near) {
          startSmoothPreload();
          drawFrame(currentTargetIndexRef.current, false);
        }
      },
      { rootMargin: "900px 0px" }
    );
    preloadObserver.observe(wrapper);

    const viewportObserver = new IntersectionObserver(
      ([entry]) => {
        const inView = Boolean(entry?.isIntersecting);
        isInViewportRef.current = inView;
        if (inView) {
          ensureSparkLoop();
        } else {
          stopSparkLoop();
        }
      },
      { rootMargin: "40px 0px", threshold: 0.01 }
    );
    viewportObserver.observe(wrapper);

    if (reducedMotion) {
      const finalIndex = FRAME_COUNT - 1;
      currentTargetIndexRef.current = finalIndex;
      loadSingleFrame(finalIndex, () => drawFrame(finalIndex, true));
      sparkCtx.clearRect(0, 0, sizeRef.current.sparkW, sizeRef.current.sparkH);
      canvas.style.filter = "blur(5px) brightness(0.65)";

      return () => {
        cancelled = true;
        stopSparkLoop();
        resizeObserver.disconnect();
        preloadObserver.disconnect();
        viewportObserver.disconnect();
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

    const syncVaultBlur = (shouldBlur) => {
      if (isBlurredRef.current === shouldBlur) return;
      isBlurredRef.current = shouldBlur;
      gsap.to(canvas, {
        filter: shouldBlur
          ? "blur(5px) brightness(0.65)"
          : "blur(0px) brightness(1)",
        duration: 0.45,
        ease: "power2.out",
        overwrite: "auto",
      });
    };

    const context = gsap.context(() => {
      if (scrimRef.current) gsap.set(scrimRef.current, { opacity: 0 });
      if (beat1Ref.current) gsap.set(beat1Ref.current, { scale: 0.72, y: 24, opacity: 0 });
      if (sheenRef.current) gsap.set(sheenRef.current, { xPercent: -150 });
      if (beat2Ref.current) gsap.set(beat2Ref.current, { scale: 0.72, y: 24, opacity: 0 });
      if (hiddenWordRef.current) {
        gsap.set(hiddenWordRef.current, { scale: 1, filter: "brightness(1)" });
      }
      if (beat3Ref.current) gsap.set(beat3Ref.current, { scale: 0.72, y: 24, opacity: 0 });
      if (emblemRef.current) gsap.set(emblemRef.current, { scale: 0.65, y: 18, opacity: 0 });
      gsap.set(canvas, { filter: "blur(0px) brightness(1)" });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapper,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.25,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const progress = self.progress;
            scrollProgressRef.current = progress;

            if (progress >= SPARK_EMIT_THRESHOLD) {
              ensureSparkLoop();
            }

            // Smooth subtle background blur & dim on the gold bar once locked (>= 0.88)
            syncVaultBlur(progress >= POST_LOCK_BLUR_THRESHOLD);

            // Gold bar finishes opening completely over 0.00 -> 0.38
            const frameProgress = Math.min(1, Math.max(0, progress / VAULT_OPEN_END));
            const frameIndex = Math.min(
              FRAME_COUNT - 1,
              Math.max(0, Math.round(frameProgress * (FRAME_COUNT - 1)))
            );
            currentTargetIndexRef.current = frameIndex;
            if (!isPreloadNearRef.current || frameIndex === lastDrawnIndexRef.current) {
              return;
            }
            drawFrame(frameIndex);
          },
        },
      });

      // Radial dark scrim fades in cleanly as sequential beats start
      if (scrimRef.current) {
        tl.to(scrimRef.current, { opacity: 1, duration: 0.08, ease: "power2.out" }, 0.34);
      }

      // Beat 1 (0.38 -> 0.56): PHASE 02 // RESTRICTED (0.72 -> 1.00 -> 1.08 + subtle diagonal sheen)
      if (beat1Ref.current) {
        tl.to(
          beat1Ref.current,
          { scale: 1, y: 0, opacity: 1, duration: 0.075, ease: "power3.out" },
          0.38
        ).to(
          beat1Ref.current,
          { scale: 1.08, y: -16, opacity: 0, duration: 0.06, ease: "power2.inOut" },
          0.5
        );
      }
      if (sheenRef.current) {
        tl.to(
          sheenRef.current,
          { xPercent: 260, duration: 0.14, ease: "power2.inOut" },
          0.39
        );
      }

      // Beat 2 (0.56 -> 0.75): THE REAL PLAY IS HIDDEN + brief crimson glow pulse at full scale
      if (beat2Ref.current) {
        tl.to(
          beat2Ref.current,
          { scale: 1, y: 0, opacity: 1, duration: 0.075, ease: "power3.out" },
          0.56
        ).to(
          beat2Ref.current,
          { scale: 1.08, y: -16, opacity: 0, duration: 0.06, ease: "power2.inOut" },
          0.69
        );
      }
      if (hiddenWordRef.current) {
        tl.to(
          hiddenWordRef.current,
          { scale: 1.06, filter: "brightness(1.3)", duration: 0.03, ease: "power2.out" },
          0.635
        ).to(
          hiddenWordRef.current,
          { scale: 1, filter: "brightness(1)", duration: 0.035, ease: "power2.in" },
          0.665
        );
      }

      // Beat 3 (0.75 -> 0.90): Subline scales smoothly 0.72 -> 1.00, y: 24 -> 0 and remains visible
      if (beat3Ref.current) {
        tl.to(
          beat3Ref.current,
          { scale: 1, y: 0, opacity: 1, duration: 0.13, ease: "power3.out" },
          0.75
        );
      }

      // Final Emblem (0.90 -> 1.00): Large frosted padlock '?' badge locks cleanly above Beat 3
      if (emblemRef.current) {
        tl.to(
          emblemRef.current,
          { scale: 1, y: 0, opacity: 1, duration: 0.095, ease: "power3.out" },
          0.9
        );
      }

      tl.set({}, {}, 1);
    }, wrapper);

    return () => {
      cancelled = true;
      stopSparkLoop();
      if (idleHandle && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleHandle);
      }
      if (idleTimeout) {
        window.clearTimeout(idleTimeout);
      }
      resizeObserver.disconnect();
      preloadObserver.disconnect();
      viewportObserver.disconnect();
      context.revert();
    };
  }, [reducedMotion]);

  return (
    <div
      ref={wrapperRef}
      className="relative w-full bg-transparent"
      style={{ height: reducedMotion ? "auto" : "280vh" }}
    >
      <div
        ref={stickyRef}
        className="sticky top-0 flex w-full flex-col items-center justify-center overflow-hidden bg-transparent px-4 py-16 sm:px-8 sm:py-20"
        style={{
          height: reducedMotion ? "auto" : "100vh",
          minHeight: reducedMotion ? "520px" : undefined,
        }}
      >
        {/* Subtle ambient red-gold atmosphere blending the vault bar into #070709 + grid */}
        <div
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            background:
              "radial-gradient(ellipse 58% 46% at 50% 50%, rgba(229, 9, 20, 0.055), rgba(245, 158, 11, 0.025) 45%, transparent 76%)",
          }}
          aria-hidden="true"
        />

        {/* Full-Size Transparent Spark & Bokeh Overlay Canvas (Stays Crisp Above Vault, Below Foreground HUD) */}
        <canvas
          ref={sparkCanvasRef}
          className="pointer-events-none absolute inset-0 z-[2] h-full w-full"
          style={{ width: "100%", height: "100%", filter: "none" }}
          aria-hidden="true"
        />

        {/* Compact Centered Gold Vault Canvas Stage */}
        <div
          ref={stageRef}
          className="relative z-[1] mx-auto aspect-video w-full max-w-3xl max-h-[60vh] overflow-hidden"
        >
          <div
            className="absolute inset-0"
            style={{
              WebkitMaskImage:
                "radial-gradient(ellipse 68% 66% at 50% 50%, #000 46%, rgba(0, 0, 0, 0.58) 72%, transparent 94%)",
              maskImage:
                "radial-gradient(ellipse 68% 66% at 50% 50%, #000 46%, rgba(0, 0, 0, 0.58) 72%, transparent 94%)",
              filter: "none",
            }}
            aria-hidden="true"
          >
            <canvas
              ref={canvasRef}
              className="block h-full w-full"
              style={{ width: "100%", height: "100%" }}
            />
          </div>
        </div>

        {/* Centered Sequential Center-Stage Overlay Stack */}
        <div className="pointer-events-none absolute inset-0 z-[3] flex items-center justify-center px-4">
          <div className="relative flex min-h-[300px] w-full max-w-6xl items-center justify-center text-center sm:min-h-[360px]">
            {/* Strengthened Radial Dark #070709 Scrim */}
            <div
              ref={scrimRef}
              className="pointer-events-none absolute inset-x-0 -inset-y-12 -z-10"
              style={{
                opacity: reducedMotion ? 1 : 0,
                background:
                  "radial-gradient(ellipse at center, rgba(7, 7, 9, 0.76) 0%, rgba(7, 7, 9, 0.36) 56%, transparent 82%)",
              }}
              aria-hidden="true"
            />

            {/* Beat 1 (0.38 -> 0.56): Scaled-Up Frosted Amber Pill */}
            <div
              ref={beat1Ref}
              className={`absolute flex items-center justify-center ${
                reducedMotion ? "hidden" : ""
              }`}
              style={{ willChange: "transform, opacity" }}
            >
              <div className="relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-[#F59E0B]/70 bg-black/75 px-6 py-3 font-mono text-base font-bold uppercase tracking-[0.28em] text-[#F59E0B] backdrop-blur-sm shadow-[inset_0_0_16px_rgba(245,158,11,0.28),0_0_32px_rgba(245,158,11,0.28)] md:text-2xl">
                <PadlockBadgeIcon />
                <span className="relative z-[1]">PHASE 02 // RESTRICTED</span>
                <span
                  ref={sheenRef}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-[#FEF3C7]/35 to-transparent"
                />
              </div>
            </div>

            {/* Beat 2 (0.56 -> 0.75): Monumental Display Headline */}
            <div
              ref={beat2Ref}
              className={`absolute flex items-center justify-center px-4 ${
                reducedMotion ? "hidden" : ""
              }`}
              style={{ willChange: "transform, opacity" }}
            >
              <h3 className="m-0 font-display text-5xl font-black uppercase leading-[0.98] tracking-[0.02em] text-white drop-shadow-[0_6px_22px_rgba(0,0,0,0.95)] md:text-7xl lg:text-8xl">
                THE REAL PLAY IS{" "}
                <span
                  ref={hiddenWordRef}
                  className="inline-block text-[#FF1E2D]"
                  style={{
                    textShadow:
                      "0 0 24px rgba(229, 9, 20, 0.85), 0 4px 18px rgba(0, 0, 0, 0.95)",
                    willChange: "transform, filter",
                  }}
                >
                  HIDDEN
                </span>
              </h3>
            </div>

            {/* Final Locked Stack: Large Circular Lock '?' Emblem Above Highlighted Beat 3 */}
            <div className="absolute flex max-w-3xl flex-col items-center justify-center px-4">
              <div
                ref={emblemRef}
                className="mb-5 sm:mb-6"
                style={
                  reducedMotion
                    ? { opacity: 1, transform: "none" }
                    : { willChange: "transform, opacity" }
                }
              >
                <MysteryPadlockEmblem />
              </div>

              <p
                ref={beat3Ref}
                className="m-0 font-sans text-xl font-semibold leading-snug text-white drop-shadow-[0_4px_18px_rgba(0,0,0,0.96)] md:text-3xl lg:text-4xl"
                style={
                  reducedMotion
                    ? { opacity: 1, transform: "none" }
                    : { willChange: "transform, opacity" }
                }
              >
                Every point you earn in{" "}
                <span className="font-bold text-[#F59E0B]">Phase 01</span> shapes what
                comes next.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default React.memo(VaultCoreScrollCanvas);
