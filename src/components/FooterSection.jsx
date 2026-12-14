import React, { useEffect, useRef, useState } from "react";
import { Mail, RotateCcw } from "lucide-react";
import { eventData } from "../data/eventData";
import MagneticWrap from "./MagneticWrap";
import FooterCrew3D from "./FooterCrew3D";
import { FooterOperativeSVG, FooterProfessorSVG } from "./FooterCrewArtwork";
import { triggerBanknoteBurst } from "../utils/heistEvents";
import { playTacticalClick } from "../utils/soundEngine";

const FALLBACK_OPERATIVES = [
  { variant: "outer-left", slotClass: "footer-op-outer-left", mobileHidden: true },
  { variant: "inner-left", slotClass: "footer-op-inner-left", mobileHidden: false },
  { variant: "inner-right", slotClass: "footer-op-inner-right", mobileHidden: false },
  { variant: "outer-right", slotClass: "footer-op-outer-right", mobileHidden: true },
];

function SocialIcon({ name }) {
  if (name === "instagram") {
    return (
      <svg
        viewBox="0 0 24 24"
        className="h-3.5 w-3.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    );
  }
  if (name === "linkedin") {
    return (
      <svg
        viewBox="0 0 24 24"
        className="h-3.5 w-3.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    );
  }
  if (name === "github") {
    return (
      <svg
        viewBox="0 0 24 24"
        className="h-3.5 w-3.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
        <path d="M9 18c-4.51 2-5-2-7-2" />
      </svg>
    );
  }
  return <Mail className="h-3.5 w-3.5" aria-hidden="true" />;
}

function CrewSvgFallback() {
  return (
    <div className="footer-crew-fallback" aria-hidden="true">
      <div className="footer-crew-back">
        {FALLBACK_OPERATIVES.map((op) => (
          <div
            key={op.variant}
            className={`footer-operative-slot ${op.slotClass} ${
              op.mobileHidden ? "hidden sm:block" : ""
            }`}
          >
            <FooterOperativeSVG
              variant={op.variant}
              className="h-auto w-full drop-shadow-[0_12px_20px_rgba(0,0,0,0.6)]"
            />
          </div>
        ))}
      </div>
      <div className="footer-professor-fallback">
        <FooterProfessorSVG className="h-auto w-full drop-shadow-[0_14px_24px_rgba(0,0,0,0.65)]" />
      </div>
    </div>
  );
}

export default function FooterSection() {
  const { eventMeta, navbar, footer, hero } = eventData;
  const footerRef = useRef(null);
  const [cardHovered, setCardHovered] = useState(false);

  // Pause CSS laser animations whenever footer scrolls off-screen (zero React re-renders)
  useEffect(() => {
    const footerElement = footerRef.current;
    if (!footerElement) return undefined;

    if (typeof IntersectionObserver === "undefined") {
      footerElement.classList.remove("is-paused");
      return undefined;
    }

    footerElement.classList.add("is-paused");

    const observer = new IntersectionObserver(
      ([entry]) => {
        footerElement.classList.toggle("is-paused", !entry?.isIntersecting);
      },
      { threshold: 0.05 }
    );

    observer.observe(footerElement);
    return () => observer.disconnect();
  }, []);

  const handleRegisterClick = (event) => {
    playTacticalClick();
    const bounds = event.currentTarget.getBoundingClientRect();
    triggerBanknoteBurst(
      bounds.left + bounds.width / 2,
      bounds.top + bounds.height / 2,
      20,
      true,
      true
    );
  };

  return (
    <footer
      ref={footerRef}
      id="footer"
      className="footer-poster-root is-paused relative z-[10] overflow-x-clip border-t border-[#E50914]/30 bg-[#060608]"
    >
      {/* Obsidian Stage + Faint Diagonal Crimson Laser Streaks */}
      <div className="footer-laser-backdrop" aria-hidden="true">
        <div className="footer-laser-glow" />
        <div className="footer-laser-layer footer-laser-layer-a">
          <span className="footer-laser-beam footer-laser-beam-1" />
          <span className="footer-laser-beam footer-laser-beam-2" />
        </div>
        <div className="footer-laser-layer footer-laser-layer-b">
          <span className="footer-laser-beam footer-laser-beam-3" />
          <span className="footer-laser-beam footer-laser-beam-4" />
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 pb-8 pt-12 sm:px-8 sm:pt-16">
        {/* Money Heist 3D Poster Composition */}
        <div
          className={`footer-poster-stage-wrap ${cardHovered ? "is-card-hovered" : ""}`}
        >
          {/* Unified 3D Character Crew (4 Operatives + Centerpiece Professor) */}
          <FooterCrew3D cardHovered={cardHovered} fallback={<CrewSvgFallback />} />

          {/* Crimson CTA Poster Card */}
          <div
            className="footer-crimson-card"
            onMouseEnter={() => setCardHovered(true)}
            onMouseLeave={() => setCardHovered(false)}
          >
            {/* Glossy Diagonal Sheen */}
            <div className="footer-card-sheen" aria-hidden="true" />

            {/* Top-Right White Zig-Zag Motif */}
            <svg
              viewBox="0 0 64 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="footer-card-zigzag"
              aria-hidden="true"
            >
              <polyline
                points="4,15 14,5 24,15 34,5 44,15 54,5 60,11"
                stroke="#F8FAFC"
                strokeOpacity="0.88"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            {/* Oversized Condensed White Stencil Wordmark */}
            <h2 className="footer-card-wordmark" aria-label={eventMeta.fullTitle}>
              <span className="footer-card-wordmark-stencil">
                {hero.titleLeft}
                {hero.titleRupee}
                {hero.titleRight}
              </span>
              <span className="footer-card-edition-stencil">{hero.editionBadge}</span>
            </h2>

            {/* Physical 3D Press-Down CTA */}
            <div className="mt-6 sm:mt-8">
              <MagneticWrap strength={0.2}>
                <a
                  href="#register"
                  onClick={handleRegisterClick}
                  className="btn-brutalist-press inline-flex items-center justify-center px-8 py-4 rounded-[2px] bg-[#050505] text-[#FFFFFF] border-2 border-[#050505] font-mono text-sm font-bold uppercase tracking-[0.18em]"
                >
                  REGISTER CREW (PHASE 1 — FREE)
                </a>
              </MagneticWrap>
            </div>
          </div>
        </div>

        {/* Compact Hairline Bottom Utility Strip */}
        <div className="footer-utility-strip">
          <div className="footer-utility-top">
            <nav className="footer-utility-nav" aria-label="Footer navigation">
              {navbar.links.map((link) => (
                <a key={link.href} href={link.href} className="footer-utility-link">
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="footer-utility-actions">
              <div className="footer-utility-socials">
                {footer.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith("http") ? "_blank" : undefined}
                    rel={social.href.startsWith("http") ? "noreferrer" : undefined}
                    aria-label={social.label}
                    className="footer-utility-social-btn"
                  >
                    <SocialIcon name={social.icon} />
                  </a>
                ))}
              </div>

              <button
                type="button"
                className="footer-utility-ctrl"
                onClick={() => {
                  playTacticalClick();
                  window.replayHeistPreloader?.();
                }}
              >
                <RotateCcw className="h-3 w-3 text-[#FF1E27]" aria-hidden="true" />
                <span>[ REPLAY BREACH ]</span>
              </button>

              <a
                href="#hero"
                className="footer-utility-ctrl footer-utility-top-btn"
                onClick={playTacticalClick}
              >
                BACK TO TOP ↑
              </a>
            </div>
          </div>

          <div className="footer-utility-credits">
            <p>
              {eventMeta.organizer} × {eventMeta.collegeShort} CSE · {footer.copyright}
            </p>
            <a href={`mailto:${eventMeta.contactEmail}`} className="footer-utility-email">
              {eventMeta.contactEmail}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
