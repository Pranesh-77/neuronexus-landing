import React, { useRef, useEffect } from "react";

/**
 * Lightweight GPU-only magnetic pull wrapper for desktop hover CTAs.
 * Automatically disabled on touch devices and prefers-reduced-motion.
 * Zero React setState calls.
 */
export default function MagneticWrap({ children, strength = 0.24, className = "" }) {
  const ref = useRef(null);
  const rafRef = useRef(0);
  const enabledRef = useRef(false);

  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    const finePointer = window.matchMedia?.("(hover: hover) and (pointer: fine)")?.matches;
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    enabledRef.current = Boolean(finePointer && !reduced);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleMouseMove = (e) => {
    if (!enabledRef.current || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = ((e.clientX - (rect.left + rect.width / 2)) * strength).toFixed(2);
    const dy = ((e.clientY - (rect.top + rect.height / 2)) * strength).toFixed(2);

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      if (ref.current) {
        ref.current.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
      }
    });
  };

  const handleMouseLeave = () => {
    if (!enabledRef.current || !ref.current) return;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      if (ref.current) {
        ref.current.style.transform = "translate3d(0px, 0px, 0)";
      }
    });
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transition: "transform 200ms cubic-bezier(0.22, 1, 0.36, 1)" }}
      className={`inline-block ${className}`}
    >
      {children}
    </div>
  );
}
