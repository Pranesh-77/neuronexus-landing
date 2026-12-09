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
