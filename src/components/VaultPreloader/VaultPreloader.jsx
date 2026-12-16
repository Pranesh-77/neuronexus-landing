import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { HEIST_INTRO_OPEN_EVENT } from "../../utils/heistEvents";
import { playVaultLockChime, playTacticalClick } from "../../utils/soundEngine";
import { prefersReducedMotion } from "../../utils/heistMotion";
import PlasmaShaderBackdrop from "./PlasmaShaderBackdrop";
import "./VaultPreloader.css";

export default function VaultPreloader({ onComplete }) {
  const rootRef = useRef(null);
  const logoWrapRef = useRef(null);
  const logoFloatRef = useRef(null);
  const glowRef = useRef(null);
  const dividerRef = useRef(null);
  const titleRef = useRef(null);
  const subLabelRef = useRef(null);
  const counterRef = useRef(null);
  const progressBarRef = useRef(null);
  const stageRef = useRef(null);
  const skipBtnRef = useRef(null);
  const telemetryRef = useRef(null);
  const pointerStateRef = useRef({ active: false, x: 0.5, y: 0.5, intensity: 0 });

  const tlRef = useRef(null);
  const finishedRef = useRef(false);

  const finishPreloader = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    onComplete?.();
  };

  const handlePointerMove = (e) => {
    const rect = rootRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0 || rect.height <= 0) return;
    pointerStateRef.current.active = true;
    pointerStateRef.current.x = (e.clientX - rect.left) / rect.width;
    pointerStateRef.current.y = (e.clientY - rect.top) / rect.height;
    pointerStateRef.current.intensity = 1;
  };

  const handlePointerLeave = () => {
    pointerStateRef.current.active = false;
    pointerStateRef.current.intensity = 0;
  };

  const runExitCurtain = () => {
    if (finishedRef.current) return;
    playVaultLockChime();
    window.dispatchEvent(new CustomEvent(HEIST_INTRO_OPEN_EVENT));

    const heroWrapper = document.querySelector(".hero-studio-content");
    const fadeEls = [
      stageRef.current,
      skipBtnRef.current,
      telemetryRef.current,
    ].filter(Boolean);

    const exitTl = gsap.timeline({
      onComplete: finishPreloader,
    });

    exitTl.to(fadeEls, {
      opacity: 0,
      duration: 0.22,
      ease: "power2.out",
    });

    if (heroWrapper) {
      exitTl.fromTo(
        heroWrapper,
        { scale: 1.04, transformOrigin: "50% 30%" },
        {
          scale: 1,
          duration: 0.68,
          ease: "power3.out",
          clearProps: "transform",
        },
        0.08
      );
    }

    if (rootRef.current) {
      exitTl.to(
        rootRef.current,
        {
          yPercent: -100,
          duration: 0.68,
          ease: "power4.inOut",
        },
        0.1
      );
    }
  };

  useLayoutEffect(() => {
    if (prefersReducedMotion()) {
      window.dispatchEvent(new CustomEvent(HEIST_INTRO_OPEN_EVENT));
      const t = window.setTimeout(finishPreloader, 120);
      return () => window.clearTimeout(t);
    }

    const ctx = gsap.context(() => {
      const proxy = { progress: 0 };

      gsap.set(logoWrapRef.current, {
        clipPath: "inset(0 50% 0 50%)",
        scale: 0.9,
        y: 0,
      });
      gsap.set(dividerRef.current, { scaleX: 0 });
      gsap.set(titleRef.current, { y: 0, yPercent: 110, autoAlpha: 1 });
      gsap.set(subLabelRef.current, { opacity: 0, y: 12 });

      const tl = gsap.timeline();
      tlRef.current = tl;

      // Synced 00% -> 100% counter & 2px plasma progress bar (0.0s -> 2.2s)
      tl.to(
        proxy,
        {
          progress: 100,
          duration: 2.2,
          ease: "power2.inOut",
          onUpdate: () => {
            const pct = Math.round(proxy.progress);
            if (counterRef.current) {
              counterRef.current.textContent = `${String(pct).padStart(2, "0")}%`;
            }
            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${pct / 100})`;
            }
          },
        },
        0
      );

      // Beat 1 (0.0s -> 1.1s): Precision Emblem Reveal (keep inline clipPath: none so CSS inset(0 50%) never re-clips)
      tl.to(
        logoWrapRef.current,
        {
          clipPath: "inset(0 0% 0 0%)",
          scale: 1,
          duration: 0.95,
          ease: "power3.out",
          onComplete: () => {
            if (logoWrapRef.current) {
              logoWrapRef.current.style.clipPath = "none";
            }
          },
        },
        0.05
      );

      // Continuous infinity emblem motion + crimson aura pulse that keeps running even after NEU₹ONEXUS 2.0 appears
      gsap.fromTo(
        glowRef.current,
        { opacity: 0.32, scale: 0.9 },
        {
          opacity: 0.96,
          scale: 1.14,
          duration: 0.72,
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut",
        }
      );

      gsap.fromTo(
        logoFloatRef.current,
        { y: -3, scale: 0.99, rotateY: -6, transformPerspective: 700 },
        {
          y: 3,
          scale: 1.035,
          rotateY: 6,
          transformPerspective: 700,
          duration: 1.35,
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut",
        }
      );

      // Beat 2 (1.1s -> 2.2s): Logo Glide + Divider + Masked Title & KNOW-I SVCE Sub-label
      tl.to(
        logoWrapRef.current,
        {
          y: -22,
          duration: 0.55,
          ease: "power3.out",
        },
        1.1
      )
        .to(
          dividerRef.current,
          {
            scaleX: 1,
            duration: 0.5,
            ease: "power3.out",
          },
          1.15
        )
        .to(
          titleRef.current,
          {
            yPercent: 0,
            duration: 0.72,
            ease: "power4.out",
          },
          1.25
        )
        .to(
          subLabelRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            ease: "power3.out",
          },
          1.55
        );

      // Beat 3 (2.75s): Reveal Hero cleanly while infinity emblem keeps pulsing until curtain lifts
      tl.call(runExitCurtain, [], 2.75);
    }, rootRef);

    return () => {
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSkip = () => {
    playTacticalClick();
    tlRef.current?.kill();
    if (counterRef.current) counterRef.current.textContent = "100%";
    if (progressBarRef.current) progressBarRef.current.style.transform = "scaleX(1)";
    runExitCurtain();
  };

  return (
    <div
      ref={rootRef}
      id="heist-preloader"
      className="vault-preloader"
      role="dialog"
      aria-modal="true"
      aria-label="NEURONEXUS 2.0 Preloader"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {/* Full-Viewport Animated Plasma WebGL Fragment Shader (#070203 / #8B0000 / #E50914) */}
      <PlasmaShaderBackdrop pointerStateRef={pointerStateRef} />

      <div className="vault-plasma-scrim" aria-hidden="true" />

      {/* Architectural Corner Ticks */}
      <span className="vault-corner-tick vault-corner-tick--tl" aria-hidden="true" />
      <span className="vault-corner-tick vault-corner-tick--tr" aria-hidden="true" />
      <span className="vault-corner-tick vault-corner-tick--bl" aria-hidden="true" />
      <span className="vault-corner-tick vault-corner-tick--br" aria-hidden="true" />

      {/* Minimal Top-Right Skip Button */}
      <button
        ref={skipBtnRef}
        type="button"
        onClick={handleSkip}
        className="vault-skip-btn"
      >
        SKIP &gt;&gt;
      </button>

      {/* Center Stage: Infinity Logo -> Plasma Divider -> Masked Title */}
      <div ref={stageRef} className="vault-preloader-stage">
        <div ref={logoWrapRef} className="vault-logo-wrap">
          <div ref={glowRef} className="vault-logo-glow" aria-hidden="true" />
          <div ref={logoFloatRef} className="vault-logo-float">
            <img
              src="/nuro-logo-red.png"
              alt="NEURONEXUS 2.0 Infinity Circuit Logo"
              className="vault-logo-img"
              width={544}
              height={264}
            />
          </div>
        </div>

        <div ref={dividerRef} className="vault-crimson-divider" aria-hidden="true" />

        <div className="vault-title-mask">
          <h1 ref={titleRef} className="vault-title-text">
            NEU<span className="vault-title-rupee">₹</span>ONEXUS 2.0
          </h1>
        </div>

        <p ref={subLabelRef} className="vault-sub-label">
          KNOW-I SVCE • DEPT. OF CSE
        </p>
      </div>

      {/* Bottom Edge Counter & 2px Plasma Progress Bar */}
      <div ref={telemetryRef} className="vault-bottom-telemetry" aria-hidden="true">
        <div className="vault-counter-row">
          <span>INITIALIZING VAULT</span>
          <span ref={counterRef} className="vault-counter-value">
            00%
          </span>
        </div>
        <div className="vault-progress-track">
          <div ref={progressBarRef} className="vault-progress-bar" />
        </div>
      </div>
    </div>
  );
}
