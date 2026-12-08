import React, { useEffect, useRef } from "react";
import { HEIST_BURST_EVENT } from "../utils/heistEvents";
import { createHeistBitmapCache, NOTE_VARIANTS } from "../utils/banknoteSprites";

const MAX_BURST_PARTICLES = 35;
const FRAME_INTERVAL_MS = 1000 / 60;

function createAmbientBill(w, h, startRandomY = true) {
  const depth = 0.55 + Math.random() * 0.55;
  return {
    x: Math.random() * w,
    y: startRandomY ? Math.random() * h : -50 - Math.random() * 100,
    vx: (Math.random() - 0.5) * 26, // px/sec
    vy: (32 + Math.random() * 38) * depth, // px/sec
    rot: Math.random() * Math.PI * 2,
    vRot: (Math.random() - 0.5) * 1.1,
    pitch: Math.random() * Math.PI * 2,
    vPitch: 1.4 + Math.random() * 1.6,
    swayPhase: Math.random() * Math.PI * 2,
    scale: (0.42 + Math.random() * 0.24) * depth,
    alpha: 0.22 + depth * 0.2,
    variant: NOTE_VARIANTS[Math.floor(Math.random() * NOTE_VARIANTS.length)],
  };
}

/**
 * Ultra-fast 60 FPS Money Heist Currency Canvas.
 * - Pre-baked offscreen <canvas> bitmaps (zero per-frame SVG/gradient/shadowBlur)
 * - Real deltaTime (clamped <= 0.033s)
 * - Strict caps: 10 ambient bills desktop / 5 mobile; max 35 active burst particles
 * - Single fixed canvas behind interactive content (z-index: 1, pointer-events: none)
 */
export default function HeistCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

    if (prefersReduced) return undefined;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return undefined;

    const bitmaps = createHeistBitmapCache();

    let vw = window.innerWidth;
    let vh = window.innerHeight;
    let isMobile = vw < 768;
    let dpr = isMobile ? 1 : Math.min(window.devicePixelRatio || 1, 1.25);

    const resize = () => {
      vw = window.innerWidth;
      vh = window.innerHeight;
      isMobile = vw < 768;
      dpr = isMobile ? 1 : Math.min(window.devicePixelRatio || 1, 1.25);
      canvas.width = Math.floor(vw * dpr);
      canvas.height = Math.floor(vh * dpr);
      canvas.style.width = `${vw}px`;
      canvas.style.height = `${vh}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const maxAmbient = isMobile ? 5 : 10;
    const ambientBills = Array.from({ length: maxAmbient }, () =>
      createAmbientBill(vw, vh, true)
    );
    const burstParticles = [];
    let scrollVelocity = 0;
    let lastScrollY = window.scrollY || 0;
    let lastScrollTime = performance.now();

    const onScroll = () => {
      const now = performance.now();
      const elapsed = Math.max(16, now - lastScrollTime) / 1000;
      const scrollY = window.scrollY || 0;
      scrollVelocity = Math.min(2400, Math.abs(scrollY - lastScrollY) / elapsed);
      lastScrollY = scrollY;
      lastScrollTime = now;
    };

    const onBurst = (e) => {
      const { x, y, count = 18, includeGoldCoins = true } = e.detail || {};
      const spawnCount = Math.min(20, count);

      for (let i = 0; i < spawnCount; i += 1) {
        if (burstParticles.length >= MAX_BURST_PARTICLES) {
          burstParticles.shift(); // Recycle oldest particle immediately
        }
        const angle = (Math.PI * 2 * i) / spawnCount + (Math.random() - 0.5) * 0.4;
        const speed = 340 + Math.random() * 340; // px/s — crisp outward blast
        const isCoin = includeGoldCoins && i % 3 === 0;
        const maxLife = 1.15 + Math.random() * 0.35; // Clears cleanly within 1.2–1.5s

        burstParticles.push({
          kind: isCoin ? "coin" : "bill",
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 180,
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 7.5,
          pitch: Math.random() * Math.PI * 2,
          vPitch: 5.5 + Math.random() * 4.5,
          scale: isCoin ? 0.65 + Math.random() * 0.25 : 0.46 + Math.random() * 0.2,
          life: maxLife,
          maxLife,
          variant: NOTE_VARIANTS[i % NOTE_VARIANTS.length],
        });
      }
    };

    window.addEventListener("resize", resize);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener(HEIST_BURST_EVENT, onBurst);

    let rafId = 0;
    let lastTime = performance.now();
    let lastFrameTime = lastTime;

    const frame = (now) => {
      if (now - lastFrameTime < FRAME_INTERVAL_MS) {
        rafId = window.requestAnimationFrame(frame);
        return;
      }

      const dt = Math.min(0.033, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      lastFrameTime = now;
      const velocityBoost = Math.min(0.22, scrollVelocity / 11000);
      scrollVelocity *= Math.exp(-dt * 2.4);

      ctx.clearRect(0, 0, vw, vh);

      // 1. Ambient Fluttering Banknotes (Single fast drawImage per bill)
      for (let i = 0; i < ambientBills.length; i += 1) {
        const b = ambientBills[i];
        b.swayPhase += dt * 1.8;
        b.x += (b.vx + Math.sin(b.swayPhase) * 18) * dt;
        b.y += b.vy * (1 + velocityBoost) * dt;
        b.rot += b.vRot * dt;
        b.pitch += b.vPitch * dt;

        if (b.y > vh + 60) {
          Object.assign(b, createAmbientBill(vw, vh, false));
        }
        if (b.x < -70) b.x = vw + 60;
        else if (b.x > vw + 70) b.x = -60;

        const tiltY = Math.max(0.2, Math.abs(Math.cos(b.pitch)));
        const sprite = bitmaps.bills[b.variant];
        const dw = sprite.width * b.scale;
        const dh = sprite.height * b.scale;

        ctx.save();
        ctx.translate(b.x, b.y);
        ctx.rotate(b.rot);
        ctx.scale(1, tiltY);
        ctx.globalAlpha = b.alpha * (0.65 + 0.35 * tiltY);
        ctx.drawImage(sprite, -dw / 2, -dh / 2, dw, dh);
        ctx.restore();
      }

      // 2. Short-Lived Radial Banknote + Gold Coin Bursts (1.2s–1.5s)
      for (let i = burstParticles.length - 1; i >= 0; i -= 1) {
        const p = burstParticles[i];
        p.life -= dt;
        if (p.life <= 0) {
          burstParticles.splice(i, 1);
          continue;
        }

        const drag = p.kind === "coin" ? 0.96 : 0.91;
        const gravity = p.kind === "coin" ? 680 : 380;
        const dampFactor = Math.pow(drag, dt * 60);

        p.vx *= dampFactor;
        p.vy = p.vy * dampFactor + gravity * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.rot += p.vRot * dt;
        p.pitch += p.vPitch * dt;

        const fadeRatio = Math.min(1, p.life / (p.maxLife * 0.45));
        const tilt = Math.max(0.22, Math.abs(Math.cos(p.pitch)));

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = fadeRatio * 0.95;

        if (p.kind === "coin") {
          ctx.scale(tilt, 1);
          const d = bitmaps.coin.width * p.scale;
          ctx.drawImage(bitmaps.coin, -d / 2, -d / 2, d, d);
        } else {
          ctx.scale(1, tilt);
          const sprite = bitmaps.bills[p.variant];
          const dw = sprite.width * p.scale;
          const dh = sprite.height * p.scale;
          ctx.drawImage(sprite, -dw / 2, -dh / 2, dw, dh);
        }

        ctx.restore();
      }

      rafId = window.requestAnimationFrame(frame);
    };

    rafId = window.requestAnimationFrame(frame);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener(HEIST_BURST_EVENT, onBurst);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1]"
    />
  );
}
