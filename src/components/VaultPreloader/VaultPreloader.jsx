import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { HEIST_INTRO_OPEN_EVENT } from "../../utils/heistEvents";
import { playVaultLockChime, playTacticalClick } from "../../utils/soundEngine";
import { prefersReducedMotion } from "../../utils/heistMotion";
import "./VaultPreloader.css";

export default function VaultPreloader({ onComplete }) {
  const rootRef = useRef(null);
  const logoWrapRef = useRef(null);
  const glowRef = useRef(null);
  const dividerRef = useRef(null);
  const titleRef = useRef(null);
  const subLabelRef = useRef(null);
  const counterRef = useRef(null);
  const progressBarRef = useRef(null);
  const shutterRefs = useRef([]);
  const stageRef = useRef(null);
  const skipBtnRef = useRef(null);
  const telemetryRef = useRef(null);

  const tlRef = useRef(null);
  const finishedRef = useRef(false);

  const finishPreloader = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    onComplete?.();
  };

  const runExitShutter = () => {
    if (finishedRef.current) return;
    playVaultLockChime();
    window.dispatchEvent(new CustomEvent(HEIST_INTRO_OPEN_EVENT));

    const heroWrapper = document.querySelector(".hero-studio-content");
    const shutters = shutterRefs.current.filter(Boolean);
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
      duration: 0.2,
      ease: "power2.out",
    });

    if (heroWrapper) {
      exitTl.fromTo(
        heroWrapper,
        { scale: 1.05, transformOrigin: "50% 30%" },
        {
          scale: 1,
          duration: 0.7,
          ease: "power3.out",
          clearProps: "transform",
        },
        0.08
      );
    }

    shutters.forEach((col, i) => {
      const yTarget = i % 2 === 0 ? -100 : 100;
      exitTl.to(
        col,
        {
          yPercent: yTarget,
          duration: 0.65,
          ease: "power4.inOut",
        },
        0.08 + i * 0.045
      );
    });
  };

  useEffect(() => {
    if (prefersReducedMotion()) {
      window.dispatchEvent(new CustomEvent(HEIST_INTRO_OPEN_EVENT));
      const t = window.setTimeout(finishPreloader, 80);
      return () => window.clearTimeout(t);
    }

    const ctx = gsap.context(() => {
      const proxy = { progress: 0 };

      gsap.set(logoWrapRef.current, {
        clipPath: "inset(0 50% 0 50%)",
        scale: 0.9,
        y: 0,
      });
      gsap.set(glowRef.current, { opacity: 0.25, scale: 0.85 });
      gsap.set(dividerRef.current, { scaleX: 0 });
      gsap.set(titleRef.current, { yPercent: 110 });
      gsap.set(subLabelRef.current, { opacity: 0, y: 12 });

      const tl = gsap.timeline();
      tlRef.current = tl;

      // Synced 00% -> 100% counter & 2px crimson bottom progress bar (0.0s -> 2.2s)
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

      // Beat 1 (0.0s -> 1.1s): Precision Emblem & Crimson Glow Pulse
      tl.to(
        logoWrapRef.current,
        {
          clipPath: "inset(0 0% 0 0%)",
          scale: 1,
          duration: 0.95,
          ease: "power3.out",
          clearProps: "clipPath",
        },
        0.05
      ).to(
        glowRef.current,
        {
          opacity: 0.9,
          scale: 1.08,
          duration: 0.55,
          yoyo: true,
          repeat: 1,
          ease: "sine.inOut",
        },
        0.1
      );

      // Beat 2 (1.1s -> 2.2s): Logo Glide + Divider + Masked Title & SVCE Sub-label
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

      // Beat 3 (2.2s -> 2.8s+): 0.35s Hold at 100%, then 4-column Architectural Shutter
      tl.call(runExitShutter, [], 2.55);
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
    runExitShutter();
  };

  return (
    <div
      ref={rootRef}
      className="vault-preloader"
      role="dialog"
      aria-modal="true"
      aria-label="NEURONEXUS 2.0 Preloader"
    >
      {/* 4 Staggered Solid Matte-Black Vertical Shutter Columns */}
      <div className="vault-preloader-shutters" aria-hidden="true">
        {[0, 1, 2, 3].map((idx) => (
          <div
            key={idx}
            ref={(el) => {
              shutterRefs.current[idx] = el;
            }}
            className={`vault-shutter-col ${
              idx % 2 === 0 ? "vault-shutter-col--up" : "vault-shutter-col--down"
            }`}
          />
        ))}
      </div>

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

      {/* Center Stage: Exact Logo -> Crimson Divider -> Masked Title */}
      <div ref={stageRef} className="vault-preloader-stage">
        <div ref={logoWrapRef} className="vault-logo-wrap">
          <div ref={glowRef} className="vault-logo-glow" aria-hidden="true" />
          <img
            src="/nuro-logo-red.png"
            alt="NEURONEXUS 2.0 Infinity Circuit Logo"
            className="vault-logo-img"
            width={544}
            height={264}
          />
        </div>

        <div ref={dividerRef} className="vault-crimson-divider" aria-hidden="true" />

        <div className="vault-title-mask">
          <h1 ref={titleRef} className="vault-title-text">
            NEUR<span className="vault-title-rupee">₹</span>ONEXUS 2.0
          </h1>
        </div>

        <p ref={subLabelRef} className="vault-sub-label">
          KNOW-I CLUB • DEPT. OF CSE, SVCE
        </p>
      </div>

      {/* Bottom Edge Counter & 2px Crimson Progress Bar */}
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
