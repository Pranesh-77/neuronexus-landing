import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, ChevronRight, FileCode2, Shield, X } from "lucide-react";
import { eventData } from "../data/eventData";
import {
  OrigamiBirdSVG,
  ProfessorGlassesSVG,
  RedJumpsuitOperativeSVG,
} from "./HeistCharacters";
import MagneticWrap from "./MagneticWrap";
import { MiniMoneyHeistNote } from "./MoneyHeistNoteSVG";
import SectorTickerStrip from "./SectorTickerStrip";
import VaultCoreScrollCanvas from "./VaultCoreScrollCanvas";
import { animateRevealStagger, HEIST_MOTION } from "../utils/heistMotion";
import { playTacticalClick } from "../utils/soundEngine";
import { triggerBurstFromEvent } from "../utils/heistEvents";

gsap.registerPlugin(ScrollTrigger);

function getTargetNumber(codename, index) {
  return codename.match(/\d+/)?.[0] || String(index + 1).padStart(2, "0");
}

function getTrackCodename(codename) {
  return codename.split("//")[1]?.trim() || codename;
}

function DossierArtwork({ index }) {
  if (index === 5) {
    return (
      <>
        <ProfessorGlassesSVG className="domain-preview-glasses" />
        <OrigamiBirdSVG className="domain-preview-crane" />
      </>
    );
  }

  return (
    <>
      <RedJumpsuitOperativeSVG
        hooded
        className="domain-preview-operative"
      />
      {index === 2 && (
        <MiniMoneyHeistNote
          variant="mint"
          className="domain-preview-banknote"
        />
      )}
    </>
  );
}

function createPreviewMotion(preview) {
  return {
    x: gsap.quickTo(preview, "x", { duration: 0.32, ease: "power3.out" }),
    y: gsap.quickTo(preview, "y", { duration: 0.32, ease: "power3.out" }),
    rotateX: gsap.quickTo(preview, "rotationX", {
      duration: 0.38,
      ease: "power3.out",
    }),
    rotateY: gsap.quickTo(preview, "rotationY", {
      duration: 0.38,
      ease: "power3.out",
    }),
  };
}

export default function DomainsSection() {
  const { domains, eventMeta } = eventData;
  const [activeBlueprint, setActiveBlueprint] = useState(null);
  const [activePreview, setActivePreview] = useState(null);
  const [finePointerEnabled, setFinePointerEnabled] = useState(false);
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const listRef = useRef(null);
  const previewRef = useRef(null);
  const previewMotionRef = useRef(null);
  const finePointerRef = useRef(false);

  const regTarget = eventMeta.openRegistrationInNewTab ? "_blank" : undefined;
  const regRel = eventMeta.openRegistrationInNewTab ? "noreferrer" : undefined;

  useEffect(() => {
    const pointerQuery = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (min-width: 900px)"
    );
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const syncMedia = () => {
      const enabled = pointerQuery.matches && !motionQuery.matches;
      finePointerRef.current = enabled;
      setFinePointerEnabled(enabled);
    };
    syncMedia();
    pointerQuery.addEventListener("change", syncMedia);
    motionQuery.addEventListener("change", syncMedia);

    const context = gsap.context(() => {
      if (headerRef.current) {
        animateRevealStagger({
          targets: headerRef.current.children,
          trigger: headerRef.current,
          y: HEIST_MOTION.yHeader,
          duration: HEIST_MOTION.headerDuration,
          stagger: HEIST_MOTION.headerStagger,
          start: HEIST_MOTION.scrollStart,
        });
      }

      if (listRef.current) {
        const rows = listRef.current.querySelectorAll(".domain-target-row");
        animateRevealStagger({
          targets: rows,
          trigger: listRef.current,
          y: HEIST_MOTION.yCard,
          duration: HEIST_MOTION.cardDuration,
          stagger: HEIST_MOTION.stagger,
          start: "top 82%",
        });
      }
    }, sectionRef);

    return () => {
      pointerQuery.removeEventListener("change", syncMedia);
      motionQuery.removeEventListener("change", syncMedia);
      context.revert();
    };
  }, []);

  useEffect(() => {
    const preview = previewRef.current;
    if (!finePointerRef.current || !preview) {
      previewMotionRef.current = null;
      return undefined;
    }

    const context = gsap.context(() => {
      gsap.set(preview, {
        transformPerspective: 900,
        transformOrigin: "center",
      });
      previewMotionRef.current = createPreviewMotion(preview);
    }, sectionRef);

    return () => {
      previewMotionRef.current = null;
      gsap.killTweensOf(preview);
      context.revert();
    };
  }, [finePointerEnabled]);

  useEffect(() => {
    if (!activeBlueprint) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        playTacticalClick();
        setActiveBlueprint(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeBlueprint]);

  const openBlueprint = (item) => {
    playTacticalClick();
    setActiveBlueprint(item);
  };

  const closeBlueprint = () => {
    playTacticalClick();
    setActiveBlueprint(null);
  };

  const resetPreview = () => {
    setActivePreview(null);
    const motion = previewMotionRef.current;
    if (!motion) return;
    motion.x(0);
    motion.y(0);
    motion.rotateX(0);
    motion.rotateY(0);
  };

  const movePreview = (event, immediate = false) => {
    const motion = previewMotionRef.current;
    if (!motion || !finePointerRef.current) return;
    const normalizedX = (event.clientX / window.innerWidth - 0.5) * 2;
    const normalizedY = (event.clientY / window.innerHeight - 0.5) * 2;
    const card = previewRef.current;
    const cardWidth = (card?.offsetWidth || 290) + 24;
    const cardHeight = (card?.offsetHeight || 360) + 52;
    const x = Math.max(
      12,
      Math.min(event.clientX + 20, window.innerWidth - cardWidth - 12)
    );
    const y = Math.max(
      12,
      Math.min(event.clientY + 18, window.innerHeight - cardHeight - 12)
    );
    const rotationX = normalizedY * -5;
    const rotationY = normalizedX * 7;

    if (immediate) {
      gsap.killTweensOf(card);
      gsap.set(card, { x, y, rotationX, rotationY });
      previewMotionRef.current = createPreviewMotion(card);
      return;
    }
    motion.x(x);
    motion.y(y);
    motion.rotateX(rotationX);
    motion.rotateY(rotationY);
  };

  return (
    <section
      ref={sectionRef}
      id="domains"
      className="domains-vault-section"
      onPointerLeave={resetPreview}
      onPointerMove={movePreview}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          resetPreview();
        }
      }}
    >
      <VaultCoreScrollCanvas />
      <SectorTickerStrip />

      <div className="domains-vault-shell">
        <header ref={headerRef} className="domains-vault-header">
          <div className="domains-vault-overline">
            <span>— {domains.eyebrow}</span>
          </div>
          <h2>{domains.heading}</h2>
          <p>{domains.subheading}</p>
        </header>

        <div className="domains-vault-layout">
          <div ref={listRef} className="domain-target-index">
            {domains.items.map((item, index) => {
              const targetNumber = getTargetNumber(item.codename, index);
              const isActive = activePreview?.id === item.id;
              const isDimmed = activePreview && !isActive;

              return (
                <button
                  type="button"
                  key={item.id}
                  className={`domain-target-row${isActive ? " is-active" : ""}${
                    isDimmed ? " is-dimmed" : ""
                  }`}
                  aria-expanded={activeBlueprint?.id === item.id}
                  onPointerEnter={(event) => {
                    if (finePointerRef.current) {
                      setActivePreview(item);
                      movePreview(event, true);
                    }
                  }}
                  onClick={() => openBlueprint(item)}
                >
                  <span className="domain-row-index">
                    <span className="domain-row-target">
                      TARGET_{targetNumber}
                    </span>
                    <span className="domain-row-codename">
                      {targetNumber} // {getTrackCodename(item.codename)}
                    </span>
                  </span>

                  <span className="domain-row-main">
                    <span className="domain-row-title">{item.title}</span>
                    <span className="domain-row-summary">{item.summary}</span>
                  </span>

                  <span className="domain-row-meta">
                    <span className="domain-row-tags">
                      {item.techTags.slice(0, 3).map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </span>
                    <span className="domain-row-action">
                      <Shield aria-hidden="true" />
                      <span>{item.tier}</span>
                      <ChevronRight aria-hidden="true" />
                    </span>
                  </span>
                  <span className="domain-row-laser" aria-hidden="true" />
                </button>
              );
            })}
          </div>

        </div>
      </div>

      <aside
        ref={previewRef}
        className={`domain-preview-card${
          activePreview && finePointerEnabled && !activeBlueprint
            ? " is-visible"
            : ""
        }`}
        aria-hidden="true"
      >
        {activePreview && (
          <>
            <div className="domain-preview-card-head">
              <span>
                TARGET {getTargetNumber(activePreview.codename, 0)}{" "}
                <b>// {getTrackCodename(activePreview.codename)}</b>
              </span>
              <span>{activePreview.tier}</span>
            </div>
            <div className="domain-preview-emblem">
              <span className="domain-preview-index">
                {getTargetNumber(activePreview.codename, 0)}
              </span>
              <DossierArtwork
                index={domains.items.findIndex(
                  (item) => item.id === activePreview.id
                )}
              />
              <span className="domain-preview-crosshair" />
            </div>
            <div className="domain-preview-card-foot">
              <span>{activePreview.title}</span>
              <span>VISUAL DOSSIER</span>
            </div>
          </>
        )}
      </aside>

      {activeBlueprint && (
        <div
          className="domain-modal-backdrop"
          role="presentation"
          onClick={closeBlueprint}
        >
          <div
            className="ios-glass-modal domain-modal-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="blueprint-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeBlueprint}
              aria-label="Close blueprint modal"
              className="domain-modal-close"
            >
              <X aria-hidden="true" />
            </button>

            <div className="domain-modal-overline">
              <span>{activeBlueprint.codename}</span>
              <span>{activeBlueprint.tier}</span>
            </div>
            <h3 id="blueprint-modal-title">{activeBlueprint.title}</h3>
            <p className="domain-modal-summary">{activeBlueprint.summary}</p>

            <section className="domain-modal-brief">
              <h4>Challenge Angles</h4>
              <p>{activeBlueprint.challengeBrief}</p>
            </section>

            <section className="domain-modal-deliverables">
              <h4>
                <FileCode2 aria-hidden="true" />
                Expected Deliverables
              </h4>
              <p>{activeBlueprint.deliverables}</p>
            </section>

            <div className="domain-modal-tags" aria-label="Suggested technologies">
              {activeBlueprint.techTags.map((tag) => (
                <span key={tag} className="domain-modal-tech-tag">
                  {tag}
                </span>
              ))}
            </div>

            <div className="domain-modal-actions">
              <button type="button" onClick={closeBlueprint}>
                Close Dossier
              </button>
              <MagneticWrap strength={0.2}>
                <a
                  href={eventMeta.registrationUrl}
                  target={regTarget}
                  rel={regRel}
                  onClick={(event) => {
                    playTacticalClick();
                    triggerBurstFromEvent(event, 18, true);
                  }}
                >
                  Register Now <ArrowUpRight aria-hidden="true" />
                </a>
              </MagneticWrap>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
