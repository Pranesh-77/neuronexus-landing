"use client";

import React, { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

export type InfiniteSliderProps = {
  children: React.ReactNode;
  gap?: number;
  speed?: number;
  speedOnHover?: number;
  direction?: "horizontal" | "vertical";
  reverse?: boolean;
  className?: string;
};

/**
 * Smooth 60 FPS GPU-translated continuous marquee supporting dynamic hover deceleration,
 * reverse direction, off-screen pausing via IntersectionObserver, and reduced-motion stillness.
 */
export function InfiniteSlider({
  children,
  gap = 16,
  speed = 60,
  speedOnHover,
  direction = "horizontal",
  reverse = false,
  className,
}: InfiniteSliderProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const hoverRef = useRef(false);
  const inViewRef = useRef(true);

  useEffect(() => {
    const container = containerRef.current;
    const track = trackRef.current;
    if (!container || !track) return undefined;

    const reducedMotion =
      typeof window !== "undefined" &&
      Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches);

    if (reducedMotion) {
      track.style.transform = "translate3d(0, 0, 0)";
      return undefined;
    }

    let offset = 0;
    let currentSpeed = speed;
    let lastTime = performance.now();
    let rafId = 0;
    let observer: IntersectionObserver | null = null;

    const getLoopSpan = () => {
      if (direction === "vertical") {
        return Math.max(1, (track.scrollHeight + gap) * 0.5);
      }
      return Math.max(1, (track.scrollWidth + gap) * 0.5);
    };

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) * 0.001, 0.05);
      lastTime = now;

      if (inViewRef.current) {
        const targetSpeed =
          hoverRef.current && typeof speedOnHover === "number"
            ? speedOnHover
            : speed;
        currentSpeed += (targetSpeed - currentSpeed) * 0.12;

        const span = getLoopSpan();
        const dirSign = reverse ? 1 : -1;
        offset += dirSign * currentSpeed * dt;

        // Wrap cleanly in [-span, 0) so seam stays invisible in either direction
        offset = ((offset % span) + span) % span;
        offset -= span;

        if (direction === "vertical") {
          track.style.transform = `translate3d(0, ${offset.toFixed(2)}px, 0)`;
        } else {
          track.style.transform = `translate3d(${offset.toFixed(2)}px, 0, 0)`;
        }
      }

      if (inViewRef.current) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        ([entry]) => {
          const visible = Boolean(entry?.isIntersecting);
          inViewRef.current = visible;
          if (visible && !rafId) {
            lastTime = performance.now();
            rafId = window.requestAnimationFrame(tick);
          } else if (!visible && rafId) {
            window.cancelAnimationFrame(rafId);
            rafId = 0;
          }
        },
        { threshold: 0.02 }
      );
      observer.observe(container);
    }

    rafId = window.requestAnimationFrame(tick);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      observer?.disconnect();
    };
  }, [gap, speed, speedOnHover, direction, reverse]);

  return (
    <div
      ref={containerRef}
      className={cn("overflow-hidden", className)}
      onMouseEnter={() => {
        if (typeof speedOnHover === "number") hoverRef.current = true;
      }}
      onMouseLeave={() => {
        hoverRef.current = false;
      }}
    >
      <div
        ref={trackRef}
        className={cn(
          "flex w-max will-change-transform",
          direction === "vertical" ? "flex-col" : "flex-row items-center"
        )}
        style={{ gap: `${gap}px` }}
      >
        {children}
        {children}
      </div>
    </div>
  );
}

export default InfiniteSlider;
