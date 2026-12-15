import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Shared editorial GSAP motion defaults across NEURONEXUS 2.0.
 * GPU-only (y + opacity), power3.out pacing, zero setState on scroll.
 */
export const HEIST_MOTION = {
  ease: "power3.out",
  headerDuration: 0.72,
  cardDuration: 0.62,
  stagger: 0.065,
  headerStagger: 0.08,
  yHeader: 20,
  yCard: 22,
  scrollStart: "top 86%",
};

export function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches)
  );
}

/**
 * Batch-reveal matching elements cleanly with power3.out and subtle stagger.
 * Must be called inside gsap.context().
 */
export function createRevealBatch({
  root,
  selector,
  y = HEIST_MOTION.yCard,
  duration = HEIST_MOTION.cardDuration,
  stagger = HEIST_MOTION.stagger,
  start = HEIST_MOTION.scrollStart,
}) {
  const scope = root || document;
  const elements = Array.from(scope.querySelectorAll(selector));
  if (!elements.length) return;

  if (prefersReducedMotion()) {
    gsap.set(elements, { opacity: 1, y: 0, clearProps: "transform" });
    return;
  }

  gsap.set(elements, { opacity: 0, y });

  ScrollTrigger.batch(elements, {
    start,
    once: true,
    onEnter: (batch) => {
      gsap.to(batch, {
        opacity: 1,
        y: 0,
        duration,
        stagger,
        ease: HEIST_MOTION.ease,
        overwrite: "auto",
        clearProps: "transform,opacity",
      });
    },
  });
}

/**
 * Stagger-reveal a list of elements triggered by a single parent container.
 * Must be called inside gsap.context().
 */
export function animateRevealStagger({
  targets,
  trigger,
  y = HEIST_MOTION.yCard,
  duration = HEIST_MOTION.cardDuration,
  stagger = HEIST_MOTION.stagger,
  start = HEIST_MOTION.scrollStart,
}) {
  const list = Array.from(targets || []).filter(Boolean);
  if (!list.length || !trigger) return;

  if (prefersReducedMotion()) {
    gsap.set(list, { opacity: 1, y: 0, clearProps: "transform" });
    return;
  }

  gsap.fromTo(
    list,
    { y, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration,
      stagger,
      ease: HEIST_MOTION.ease,
      clearProps: "transform,opacity",
      scrollTrigger: {
        trigger,
        start,
        once: true,
      },
    }
  );
}

/**
 * Fizzi-inspired kinetic masked headline + crimson laser underline + subtext stagger.
 * Must be called inside gsap.context().
 */
export function animateKineticSectionHeader({
  root,
  trigger,
  start = "top 84%",
}) {
  const scope = root || trigger;
  if (!scope || !trigger) return;

  const lines = Array.from(scope.querySelectorAll(".kinetic-line"));
  const underlines = Array.from(scope.querySelectorAll(".crimson-laser-line"));
  const subtexts = Array.from(scope.querySelectorAll(".kinetic-subtext"));

  if (prefersReducedMotion()) {
    if (lines.length) gsap.set(lines, { yPercent: 0, rotateX: 0, opacity: 1 });
    if (underlines.length) gsap.set(underlines, { scaleX: 1, opacity: 1 });
    if (subtexts.length) gsap.set(subtexts, { y: 0, opacity: 1 });
    return;
  }

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger,
      start,
      once: true,
    },
  });

  if (lines.length) {
    tl.fromTo(
      lines,
      {
        yPercent: 100,
        rotateX: -25,
        opacity: 0,
        transformPerspective: 1000,
        transformOrigin: "50% 100%",
      },
      {
        yPercent: 0,
        rotateX: 0,
        opacity: 1,
        duration: 0.85,
        stagger: 0.08,
        ease: "power4.out",
        clearProps: "transform",
      },
      0
    );
  }

  if (underlines.length) {
    tl.fromTo(
      underlines,
      { scaleX: 0, transformOrigin: "left center" },
      {
        scaleX: 1,
        duration: 0.65,
        ease: "power3.out",
      },
      0.18
    );
  }

  if (subtexts.length) {
    tl.fromTo(
      subtexts,
      { y: 20, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.65,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
      },
      0.24
    );
  }
}

/**
 * Reusable GSAP quickTo 3D cursor tilt + optional Z-lift.
 * Returns a cleanup function.
 */
export function attach3DCursorTilt(
  el,
  { maxRotateX = 3, maxRotateY = 5, liftZ = 0, duration = 0.35 } = {}
) {
  if (!el || prefersReducedMotion()) return () => {};

  const rxTo = gsap.quickTo(el, "rotationX", { duration, ease: "power3.out" });
  const ryTo = gsap.quickTo(el, "rotationY", { duration, ease: "power3.out" });
  const zTo = liftZ
    ? gsap.quickTo(el, "z", { duration, ease: "power3.out" })
    : null;

  const onMove = (e) => {
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    ryTo(nx * maxRotateY * 2);
    rxTo(-ny * maxRotateX * 2);
    if (zTo) zTo(liftZ);
  };

  const onLeave = () => {
    rxTo(0);
    ryTo(0);
    if (zTo) zTo(0);
  };

  el.addEventListener("pointermove", onMove);
  el.addEventListener("pointerleave", onLeave);

  return () => {
    el.removeEventListener("pointermove", onMove);
    el.removeEventListener("pointerleave", onLeave);
  };
}
