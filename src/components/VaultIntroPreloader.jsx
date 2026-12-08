import React, { useEffect, useRef, useState } from "react";
import { eventData } from "../data/eventData";
import { HEIST_INTRO_OPEN_EVENT, triggerBanknoteBurst } from "../utils/heistEvents";
import { playVaultLockChime, playTacticalClick } from "../utils/soundEngine";

const INTRO_PROGRESS_MS = 1700;
const SHUTTER_MS = 480;

export default function VaultIntroPreloader({ onComplete }) {
  const [opening, setOpening] = useState(false);
  const stageRef = useRef("loading");
  const counterRef = useRef(null);
  const progressRef = useRef(null);
  const completionTimerRef = useRef(0);

  const triggerBreach = () => {
    if (stageRef.current !== "loading") return;
    stageRef.current = "opening";
    setOpening(true);

    if (counterRef.current) counterRef.current.textContent = "100";
    if (progressRef.current) progressRef.current.style.transform = "scaleX(1)";

    playVaultLockChime();
    window.dispatchEvent(new CustomEvent(HEIST_INTRO_OPEN_EVENT));
    triggerBanknoteBurst(
      window.innerWidth / 2,
      window.innerHeight / 2,
      20,
      true,
      true
    );

    completionTimerRef.current = window.setTimeout(() => {
      stageRef.current = "done";
      onComplete?.();
    }, SHUTTER_MS);
  };

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const timer = window.setTimeout(triggerBreach, 50);
      return () => window.clearTimeout(timer);
    }

    let rafId = 0;
    const start = performance.now();
    let lastProgress = -1;

    const tick = (now) => {
      if (stageRef.current !== "loading") return;
      const ratio = Math.min(1, (now - start) / INTRO_PROGRESS_MS);
      const eased = 1 - Math.pow(1 - ratio, 2.2);
      const progress = Math.round(eased * 100);

      if (progress !== lastProgress) {
        lastProgress = progress;
        if (counterRef.current) {
          counterRef.current.textContent = String(progress).padStart(2, "0");
        }
        if (progressRef.current) {
          progressRef.current.style.transform = `scaleX(${progress / 100})`;
        }
      }

      if (ratio >= 1) {
        triggerBreach();
        return;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(completionTimerRef.current);
    };
    // The preloader runs once per mount; its callback is stable in App.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const { eventMeta, hero } = eventData;

  return (
    <div
      id="heist-preloader"
      className={opening ? "is-opening" : ""}
      role="dialog"
      aria-modal="true"
      aria-label={`${eventMeta.fullTitle} intro`}
    >
      <div className="heist-shutter heist-shutter-left" aria-hidden="true" />
      <div className="heist-shutter heist-shutter-right" aria-hidden="true" />
      <div className="heist-crosshair" aria-hidden="true">
        <span />
        <span />
      </div>

      <div className="heist-preloader-mark">
        <span className="heist-preloader-kicker">{eventMeta.operationCode}</span>
        <svg
          viewBox="0 0 240 240"
          className="heist-vault-ring"
          aria-hidden="true"
        >
          <circle cx="120" cy="120" r="105" className="ring-track" />
          <circle cx="120" cy="120" r="88" className="ring-track ring-inner" />
          {Array.from({ length: 48 }, (_, index) => {
            const angle = (index / 48) * 360;
            const length = index % 4 === 0 ? 13 : 7;
            return (
              <line
                key={index}
                x1="120"
                y1="8"
                x2="120"
                y2={8 + length}
                transform={`rotate(${angle} 120 120)`}
                className={index % 4 === 0 ? "ring-notch ring-notch-major" : "ring-notch"}
              />
            );
          })}
          <circle cx="120" cy="120" r="53" className="ring-core" />
          <path d="M88 120h64M120 88v64" className="ring-spoke" />
        </svg>
        <h1 className="heist-preloader-title">
          {hero.titleLeft}
          <span>{hero.titleRupee}</span>
          {hero.titleRight} <small>{hero.editionBadge}</small>
        </h1>
        <p className="heist-preloader-subtitle">
          {eventMeta.organizer} · {eventMeta.collegeShort} · {eventMeta.department}
        </p>
        <button
          className="heist-skip-btn"
          type="button"
          onClick={() => {
            playTacticalClick();
            triggerBreach();
          }}
          disabled={opening}
        >
          SKIP &gt;&gt;
        </button>
      </div>

      <div className="heist-preloader-counter" aria-live="off">
        <span>VAULT SEQUENCE</span>
        <strong ref={counterRef}>00</strong>
        <div className="heist-preloader-progress">
          <span ref={progressRef} />
        </div>
      </div>
    </div>
  );
}
