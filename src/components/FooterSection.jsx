import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUp, Banknote, Mail, MapPin, RotateCcw } from "lucide-react";
import { eventData } from "../data/eventData";
import { CircuitInfinityEmblem } from "./HeistMotifs";
import { RoyalMintFacadeSVG } from "./HeistCharacters";
import MagneticWrap from "./MagneticWrap";
import { triggerBanknoteBurst } from "../utils/heistEvents";
import { playTacticalClick } from "../utils/soundEngine";

gsap.registerPlugin(ScrollTrigger);

function SocialIcon({ name }) {
  if (name === "instagram") {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    );
  }
  if (name === "linkedin") {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    );
  }
  if (name === "github") {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
        <path d="M9 18c-4.51 2-5-2-7-2" />
      </svg>
    );
  }
  return <Mail className="h-4 w-4" aria-hidden="true" />;
}

export default function FooterSection() {
  const { eventMeta, navbar, footer, hero } = eventData;
  const footerRef = useRef(null);
  const contentRef = useRef(null);
  const wordmarkRef = useRef(null);
  const architectureRef = useRef(null);
  const regTarget = eventMeta.openRegistrationInNewTab ? "_blank" : undefined;
  const regRel = eventMeta.openRegistrationInNewTab ? "noreferrer" : undefined;

  useEffect(() => {
    const footerElement = footerRef.current;
    if (!footerElement) return undefined;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) return undefined;

    const context = gsap.context(() => {
      gsap.fromTo(
        contentRef.current,
        { y: 30 },
        {
          y: 0,
          ease: "none",
          scrollTrigger: {
            trigger: footerElement,
            start: "top bottom",
            end: "top 35%",
            scrub: 0.75,
          },
        }
      );
      gsap.fromTo(
        wordmarkRef.current,
        { x: -18, y: 12 },
        {
          x: 18,
          y: -8,
          ease: "none",
          scrollTrigger: {
            trigger: footerElement,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.9,
          },
        }
      );
      gsap.to(architectureRef.current, {
        y: -24,
        ease: "none",
        scrollTrigger: {
          trigger: footerElement,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });
    }, footerElement);

    return () => context.revert();
  }, []);

  const releaseVault = (event) => {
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
      className="footer-studio relative z-[10] border-t border-[#E50914]/30 bg-[#060608]"
    >
      <section
        id="footer"
        className="footer-studio-content relative z-10 mx-auto max-w-[1440px] px-5 pt-14 sm:px-8 sm:pt-20"
      >
        <div ref={contentRef}>
          <div className="footer-studio-grid">
            <div className="footer-grid-cell footer-credit-cell">
              <div className="flex items-center gap-3">
                <CircuitInfinityEmblem className="h-8 w-auto" />
                <div>
                  <p className="font-display text-xl font-bold uppercase tracking-wide text-[#F8FAFC]">
                    {eventMeta.fullTitle}
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#FF1E27]">
                    {eventMeta.organizer} × {eventMeta.collegeShort}
                  </p>
                </div>
              </div>
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#A1A1AA]">
                {footer.summary}
              </p>
              <div className="mt-5 flex items-start gap-2 font-mono text-[10px] leading-relaxed text-[#D4D4D8] sm:text-xs">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E50914]" />
                <span>
                  {eventMeta.department}, {eventMeta.collegeFull} ({eventMeta.collegeShort}), {eventMeta.location}
                </span>
              </div>
            </div>

            <nav className="footer-grid-cell" aria-label="Footer navigation">
              <h3 className="footer-cell-label">NAVIGATION</h3>
              <ul className="footer-link-list">
                {navbar.links.map((link) => (
                  <li key={link.href}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
                <li>
                  <a
                    href={eventMeta.registrationUrl}
                    target={regTarget}
                    rel={regRel}
                    className="footer-register-link"
                  >
                    Register Now <span aria-hidden="true">↗</span>
                  </a>
                </li>
              </ul>
            </nav>

            <div className="footer-grid-cell">
              <h3 className="footer-cell-label">KNOW-I × SVCE CSE</h3>
              <div className="footer-social-links">
                {footer.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith("http") ? "_blank" : undefined}
                    rel={social.href.startsWith("http") ? "noreferrer" : undefined}
                    aria-label={social.label}
                    className="footer-social-link"
                  >
                    <SocialIcon name={social.icon} />
                  </a>
                ))}
              </div>
              <a
                href={`mailto:${eventMeta.contactEmail}`}
                className="footer-contact-link"
              >
                {eventMeta.contactEmail}
              </a>
            </div>

            <div className="footer-grid-cell footer-action-cell">
              <h3 className="footer-cell-label">STUDIO CONTROLS</h3>
              <button
                type="button"
                className="footer-studio-pill"
                onClick={() => {
                  playTacticalClick();
                  window.replayHeistPreloader?.();
                }}
              >
                <RotateCcw aria-hidden="true" />
                <span>[ REPLAY BREACH ]</span>
              </button>
              <button
                type="button"
                className="footer-studio-pill footer-release-pill"
                onClick={releaseVault}
              >
                <Banknote aria-hidden="true" />
                <span>[ RELEASE VAULT ]</span>
              </button>
              <MagneticWrap strength={0.18} className="footer-top-control">
                <a
                  href="#hero"
                  className="footer-top-link"
                  aria-label="Back to top"
                  onClick={playTacticalClick}
                >
                  <ArrowUp aria-hidden="true" />
                </a>
              </MagneticWrap>
              <span className="footer-top-label">BACK TO TOP</span>
            </div>
          </div>

          <div className="footer-poster-stage">
            <div
              ref={architectureRef}
              className="footer-poster-wireframe"
              aria-hidden="true"
            >
              <RoyalMintFacadeSVG className="h-full w-full" />
            </div>
            <h2 className="footer-poster-wordmark" ref={wordmarkRef}>
              <span>
                {hero.titleLeft}
                <em>{hero.titleRupee}</em>
                {hero.titleRight}
              </span>
              <small>{hero.editionBadge}</small>
            </h2>
          </div>

          <div className="footer-endline">
            <p>{footer.copyright}</p>
            <span>{eventMeta.operationCode}</span>
          </div>
        </div>
      </section>
    </footer>
  );
}
