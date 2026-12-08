/**
 * Global Money Heist Currency & Particle Event Bus
 * Enforces a 400ms cooldown and fires crisp radial banknote/coin bursts on intentional clicks.
 */

import { playBanknoteFlutter } from "./soundEngine";

export const HEIST_BURST_EVENT = "heist:banknote-burst";
export const HEIST_INTRO_OPEN_EVENT = "heist:intro-open";

let lastBurstTimestamp = 0;
const COOLDOWN_MS = 400;

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches);

/**
 * Trigger a radial banknote & optional gold-coin burst at viewport coordinates (x, y).
 * Enforces a 400ms global cooldown (bypassed when force=true for multi-point rain).
 */
export function triggerBanknoteBurst(
  x,
  y,
  count = 18,
  includeGoldCoins = true,
  force = false
) {
  if (typeof window === "undefined" || prefersReducedMotion()) return;

  const now = performance.now();
  if (!force && now - lastBurstTimestamp < COOLDOWN_MS) return;
  lastBurstTimestamp = now;

  const safeX = Number.isFinite(x) ? x : window.innerWidth / 2;
  const safeY = Number.isFinite(y) ? y : window.innerHeight / 2;

  playBanknoteFlutter();

  window.dispatchEvent(
    new CustomEvent(HEIST_BURST_EVENT, {
      detail: {
        x: safeX,
        y: safeY,
        count: Math.max(6, Math.min(20, count)),
        includeGoldCoins: Boolean(includeGoldCoins),
      },
    })
  );
}

/**
 * Convenience helper to fire a burst from the center of a clicked DOM element.
 */
export function triggerBurstFromEvent(event, count = 18, includeGoldCoins = true) {
  if (typeof window === "undefined") return;
  const target = event?.currentTarget;
  if (target && typeof target.getBoundingClientRect === "function") {
    const rect = target.getBoundingClientRect();
    triggerBanknoteBurst(
      rect.left + rect.width / 2,
      rect.top + rect.height / 2,
      count,
      includeGoldCoins
    );
    return;
  }
  triggerBanknoteBurst(
    event?.clientX ?? window.innerWidth / 2,
    event?.clientY ?? window.innerHeight / 2,
    count,
    includeGoldCoins
  );
}

/**
 * Celebratory burst for the footer [ MAKE IT RAIN ] button (respects 400ms cooldown).
 */
export function triggerMakeItRain() {
  if (typeof window === "undefined" || prefersReducedMotion()) return;
  const now = performance.now();
  if (now - lastBurstTimestamp < COOLDOWN_MS) return;
  lastBurstTimestamp = now;

  const w = window.innerWidth;
  const h = window.innerHeight;
  triggerBanknoteBurst(w * 0.35, h * 0.55, 10, true, true);
  triggerBanknoteBurst(w * 0.65, h * 0.55, 10, true, true);
}
