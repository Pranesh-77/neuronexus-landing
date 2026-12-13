import React, { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import "./VaultPreloader.css";

// Discover all frames in public/vault-frames/ sorted naturally by filename
const frameModules = import.meta.glob("/public/vault-frames/*.{jpg,jpeg,png,webp}", {
  eager: true,
  query: "?url",
  import: "default",
});

const FRAME_URLS = Object.keys(frameModules)
  .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" }))
  .map((key) => frameModules[key]);

function drawCoverImage(ctx, img, width, height) {
  if (!img || !img.complete || img.naturalWidth === 0) return;
  const imgRatio = img.naturalWidth / img.naturalHeight;
  const canvasRatio = width / height;
  let drawWidth, drawHeight, offsetX, offsetY;

  if (canvasRatio > imgRatio) {
    drawWidth = width;
    drawHeight = width / imgRatio;
    offsetX = 0;
    offsetY = (height - drawHeight) / 2;
  } else {
    drawHeight = height;
    drawWidth = height * imgRatio;
    offsetX = (width - drawWidth) / 2;
    offsetY = 0;
  }

  ctx.clearRect(0, 0, width, height);
  ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
}

export default function VaultPreloader({ onComplete }) {
  const rootRef = useRef(null);
  const canvasRef = useRef(null);
  const imagesRef = useRef([]);
  const frameIndexRef = useRef({ index: 0 });

  const revealRef = useRef(null);
  const flareRef = useRef(null);
  const leftPanelRef = useRef(null);
  const rightPanelRef = useRef(null);
  const bypassBtnRef = useRef(null);
  const telemetryRef = useRef(null);

  const [framesLoaded, setFramesLoaded] = useState(FRAME_URLS.length === 0);
  const [percent, setPercent] = useState(0);
  const [isReady, setIsReady] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const [isDone, setIsDone] = useState(false);

  const exitTimelineRef = useRef(null);
  const autoExitTimerRef = useRef(null);

  const renderFrame = useCallback((idx) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const imgs = imagesRef.current;
    if (!imgs.length) return;
    const clamped = Math.max(0, Math.min(imgs.length - 1, Math.round(idx)));
    drawCoverImage(ctx, imgs[clamped], canvas.width, canvas.height);
  }, []);

  // Resize canvas to 100vw x 100vh
  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      renderFrame(frameIndexRef.current.index);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [renderFrame]);

  // Preload all frames into memory on mount
  useEffect(() => {
    if (FRAME_URLS.length === 0) {
      setFramesLoaded(true);
      return undefined;
    }

    let cancelled = false;
    let loadedCount = 0;
    const loadedImages = new Array(FRAME_URLS.length);

    FRAME_URLS.forEach((url, i) => {
      const img = new Image();
      img.src = url;
      const onFinish = () => {
        if (cancelled) return;
        loadedCount += 1;
        if (loadedCount === FRAME_URLS.length) {
          imagesRef.current = loadedImages;
          setFramesLoaded(true);
          renderFrame(0);
        }
      };
      img.onload = onFinish;
      img.onerror = onFinish;
      loadedImages[i] = img;
    });

    return () => {
      cancelled = true;
    };
  }, [renderFrame]);

  const triggerExit = useCallback(() => {
    if (isExiting || isDone) return;
    setIsExiting(true);
    clearTimeout(autoExitTimerRef.current);

    const tl = gsap.timeline({
      onComplete: () => {
        setIsDone(true);
        if (onComplete) {
          onComplete();
        } else if (window.location.pathname === "/preloader") {
          window.location.assign("/");
        }
      },
    });

    exitTimelineRef.current = tl;

    tl.set([leftPanelRef.current, rightPanelRef.current], { opacity: 1 })
      .fromTo(
        flareRef.current,
        { scale: 0.4, opacity: 1 },
        { scale: 30, opacity: 0, duration: 0.5, ease: "power2.out" }
      )
      .to(
        [revealRef.current, telemetryRef.current],
        { opacity: 0, duration: 0.2, ease: "power1.out" },
        "<"
      )
      .to(
        leftPanelRef.current,
        { xPercent: -100, duration: 0.75, ease: "power3.inOut" },
        "-=0.1"
      )
      .to(
        rightPanelRef.current,
        { xPercent: 100, duration: 0.75, ease: "power3.inOut" },
        "<"
      );
  }, [isDone, isExiting, onComplete]);

  // Run 4.8s 2-phase GSAP timeline once frames are preloaded
  useEffect(() => {
    if (!framesLoaded) return undefined;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const totalFrames = Math.max(imagesRef.current.length - 1, 0);

    if (reducedMotion) {
      renderFrame(totalFrames);
      setPercent(100);
      setIsReady(true);
      gsap.set(revealRef.current, { scale: 1, opacity: 1, filter: "blur(0px)" });
      gsap.set(bypassBtnRef.current, { opacity: 1 });
      return undefined;
    }

    const ctx = gsap.context(() => {
      const progressObj = { value: 0 };
      const master = gsap.timeline();

      // 0% -> 100% over 4.8s
      master.to(
        progressObj,
        {
          value: 100,
          duration: 4.8,
          ease: "none",
          onUpdate: () => setPercent(Math.round(progressObj.value)),
          onComplete: () => {
            setIsReady(true);
            autoExitTimerRef.current = setTimeout(() => {
              triggerExit();
            }, 1500);
          },
        },
        0
      );

      // PHASE 1 (0% - 70% = 0s - 3.36s): Scrub 100% of frames uninterrupted
      master.to(
        frameIndexRef.current,
        {
          index: totalFrames,
          duration: 3.36,
          ease: "none",
          onUpdate: () => renderFrame(frameIndexRef.current.index),
        },
        0
      );

      // PHASE 2 (70% - 100% = 3.36s - 4.8s): 3D Zoom-Out Reveal Inside Open Vault
      master.fromTo(
        revealRef.current,
        { scale: 0.25, opacity: 0, filter: "blur(12px)" },
        { scale: 1, opacity: 1, filter: "blur(0px)", duration: 0.9, ease: "power3.out" },
        3.36
      );

      master.to(
        bypassBtnRef.current,
        { opacity: 1, duration: 0.4, ease: "power2.out" },
        4.3
      );
    }, rootRef);

    return () => {
      ctx.revert();
      clearTimeout(autoExitTimerRef.current);
      exitTimelineRef.current?.kill();
    };
  }, [framesLoaded, renderFrame, triggerExit]);

  if (isDone) {
    return null;
  }

  let statusText = `BREACHING VAULT SECURITY... ${percent}%`;
  if (percent >= 70 && percent < 100) {
    statusText = `DECRYPTING CHAMBER... ${percent}%`;
  } else if (percent >= 100) {
    statusText = "100% VAULT BREACHED // ACCESS GRANTED";
  }

  return (
    <div
      ref={rootRef}
      className="vault-preloader"
      role="status"
      aria-live="polite"
      aria-label="Neuro Nexus 2.0 Vault Preloader"
    >
      {/* Full-screen sequence canvas */}
      <canvas ref={canvasRef} className="vault-preloader__canvas" />

      {/* Split steel panels for exit */}
      <div
        ref={leftPanelRef}
        className="vault-preloader__panel vault-preloader__panel--left"
      />
      <div
        ref={rightPanelRef}
        className="vault-preloader__panel vault-preloader__panel--right"
      />

      {/* Top-right SKIP >> */}
      <button
        type="button"
        className="vault-preloader__skip"
        onClick={triggerExit}
      >
        SKIP &gt;&gt;
      </button>

      {/* Crimson Light Flare */}
      <div ref={flareRef} className="vault-preloader__flare" />

      {/* Phase 2: 3D Zoom-Out Reveal Container */}
      <div ref={revealRef} className="vault-preloader__reveal">
        <div className="vault-preloader__credits">
          <span className="vault-preloader__dept">
            DEPARTMENT OF COMPUTER SCIENCE AND ENGINEERING, SVCE
          </span>
          <span className="vault-preloader__presents">KNOW-I PRESENTS</span>
        </div>

        <div className="vault-preloader__logo-wrap">
          <img
            src="/nuro%20logo.svg"
            alt="Neuro Nexus Logo"
            className="vault-preloader__logo-img"
          />
        </div>

        <h1 className="vault-preloader__title">
          NEUR<span className="vault-preloader__rupee">₹</span>ONEXUS 2.0
        </h1>
      </div>

      {/* Bottom Telemetry & Controls */}
      <div ref={telemetryRef} className="vault-preloader__telemetry">
        <span className="vault-preloader__status">{statusText}</span>
        <div className="vault-preloader__progress-track">
          <div
            className="vault-preloader__progress-fill"
            style={{ width: `${percent}%` }}
          />
        </div>
        <button
          ref={bypassBtnRef}
          type="button"
          className={`vault-preloader__bypass ${isReady ? "is-ready" : ""}`}
          disabled={!isReady}
          onClick={triggerExit}
        >
          BYPASS PROTOCOL &gt;&gt;
        </button>
      </div>
    </div>
  );
}
