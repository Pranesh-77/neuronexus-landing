import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Building2, ExternalLink, X, Mail, ShieldCheck } from "lucide-react";
import { eventData } from "../data/eventData";
import {
  animateKineticSectionHeader,
  attach3DCursorTilt,
  prefersReducedMotion,
} from "../utils/heistMotion";
import { playTacticalClick } from "../utils/soundEngine";

gsap.registerPlugin(ScrollTrigger);

function SponsorVaultPlaque({ partner, isTitleTier, onOpenModal }) {
  const cardRef = useRef(null);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return undefined;
    return attach3DCursorTilt(el, {
      maxRotateX: 8,
      maxRotateY: 10,
      liftZ: 16,
      duration: 0.4,
    });
  }, []);

  const isOpenSlot = !partner.url || partner.url === "#register";

  const handleClick = (e) => {
    if (isOpenSlot) {
      e.preventDefault();
      playTacticalClick();
      onOpenModal(partner);
    }
  };

  return (
    <a
      ref={cardRef}
      href={isOpenSlot ? "#sponsors" : partner.url}
      target={isOpenSlot ? undefined : "_blank"}
      rel={isOpenSlot ? undefined : "noreferrer"}
      onClick={handleClick}
      className={`group relative block rounded-[2px] border-2 border-[#0B0B0D] bg-[#0B0B0D] ${
        isTitleTier ? "p-7 sm:p-9" : "p-6"
      } overflow-hidden transition-[box-shadow,border-color] duration-200 shadow-[6px_6px_0px_#0B0B0D]`}
      style={{ transformStyle: "preserve-3d" }}
    >
      {/* Riveted Corner Plates */}
      <span
        className={`absolute top-2 left-2 w-1.5 h-1.5 ${
          isTitleTier ? "bg-[#D4AF37]" : "bg-[#E50914]"
        }`}
        aria-hidden="true"
      />
      <span
        className={`absolute top-2 right-2 w-1.5 h-1.5 ${
          isTitleTier ? "bg-[#D4AF37]" : "bg-[#E50914]"
        }`}
        aria-hidden="true"
      />
      <span
        className={`absolute bottom-2 left-2 w-1.5 h-1.5 ${
          isTitleTier ? "bg-[#D4AF37]" : "bg-[#E50914]"
        }`}
        aria-hidden="true"
      />
      <span
        className={`absolute bottom-2 right-2 w-1.5 h-1.5 ${
          isTitleTier ? "bg-[#D4AF37]" : "bg-[#E50914]"
        }`}
        aria-hidden="true"
      />

      {/* Diagonal Metallic Sheen Sweep */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/[0.06] to-transparent skew-x-[-20deg]"
      />

      <div className="relative z-10 flex flex-col justify-between h-full gap-5" style={{ transformStyle: "preserve-3d" }}>
        <div className="flex items-center justify-between gap-3">
          <div
            className={`rounded-[2px] border-2 flex items-center justify-center ${
              isTitleTier
                ? "w-14 h-14 bg-[#121216] border-[#D4AF37] text-[#D4AF37]"
                : "w-11 h-11 bg-[#121216] border-[#E50914] text-[#E50914]"
            }`}
            style={{ transform: "translateZ(30px)" }}
          >
            <Building2 className={isTitleTier ? "w-6 h-6" : "w-5 h-5"} />
          </div>

          <span
            className={`px-2.5 py-1 rounded-[2px] font-mono text-[10px] font-bold uppercase tracking-[0.18em] border ${
              isTitleTier
                ? "border-[#D4AF37]/60 bg-[#121216] text-[#D4AF37]"
                : "border-[#E50914]/60 bg-[#121216] text-[#E50914]"
            }`}
          >
            {isOpenSlot ? "SLOT OPEN // INQUIRE" : "VERIFIED PARTNER"}
          </span>
        </div>

        <div style={{ transform: "translateZ(18px)" }}>
          <h4
            className={`font-display font-black uppercase tracking-tight text-[#FFFFFF] ${
              isTitleTier ? "text-2xl sm:text-3xl" : "text-xl"
            }`}
          >
            {partner.name}
          </h4>
          <p className="text-xs sm:text-sm text-[#A1A1AA] mt-1.5 leading-relaxed">
            {partner.tagline}
          </p>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-[#26262C] font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#D4D4D8]">
          <span>{isTitleTier ? "ROYAL MINT PATRON" : "VAULT ARCHITECT"}</span>
          <ExternalLink className={`w-3.5 h-3.5 ${isTitleTier ? "text-[#D4AF37]" : "text-[#E50914]"}`} />
        </div>
      </div>

      {/* Bottom Accent Scan-Bar */}
      <div
        aria-hidden="true"
        className={`absolute bottom-0 left-0 right-0 h-[2px] ${
          isTitleTier ? "bg-[#D4AF37]" : "bg-[#E50914]"
        } scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 ease-out`}
      />
    </a>
  );
}

export default function SponsorsSection() {
  const { sponsors } = eventData;
  const tiers = sponsors?.tiers || [];
  const titleTier = tiers[0] || { tierName: "Title Sponsors", partners: [] };
  const associateTier = tiers[1] || { tierName: "Associate Partners", partners: [] };

  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const row1Ref = useRef(null);
  const row2Ref = useRef(null);
  const [modalPartner, setModalPartner] = useState(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const ctx = gsap.context(() => {
      animateKineticSectionHeader({
        root: headerRef.current,
        trigger: headerRef.current,
      });

      if (!prefersReducedMotion()) {
        if (row1Ref.current) {
          gsap.fromTo(
            row1Ref.current,
            { x: -24, rotateX: -20, opacity: 0.25, transformPerspective: 1200 },
            {
              x: 0,
              rotateX: 0,
              opacity: 1,
              ease: "none",
              scrollTrigger: {
                trigger: row1Ref.current,
                start: "top 88%",
                end: "top 55%",
                scrub: 0.6,
              },
            }
          );
        }

        if (row2Ref.current) {
          gsap.fromTo(
            row2Ref.current,
            { x: 24, rotateX: -20, opacity: 0.25, transformPerspective: 1200 },
            {
              x: 0,
              rotateX: 0,
              opacity: 1,
              ease: "none",
              scrollTrigger: {
                trigger: row2Ref.current,
                start: "top 88%",
                end: "top 55%",
                scrub: 0.6,
              },
            }
          );
        }
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="sponsors"
      ref={sectionRef}
      className="relative border-t-2 border-[#0B0B0D] bg-[#D90A14] py-20 sm:py-28 px-4 sm:px-6 lg:px-8 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto">
        {/* Masked Header */}
        <div
          ref={headerRef}
          className="mb-12 border-b-2 border-[#0B0B0D] pb-6 flex flex-col md:flex-row md:items-end md:justify-between gap-4"
        >
          <div>
            <p className="kinetic-subtext font-mono text-xs font-bold uppercase tracking-[0.24em] text-[#0B0B0D] mb-2">
              DOSSIER // ALLIES &amp; BACKERS
            </p>
            <div className="overflow-hidden">
              <h2 className="kinetic-line font-display text-3xl sm:text-5xl font-black uppercase tracking-[-0.03em] text-[#FFFFFF]">
                {sponsors?.heading || "Sponsors & Vault Partners"}
              </h2>
            </div>
            <div className="crimson-laser-line mt-3 h-[2px] w-28 bg-[#0B0B0D]" />
          </div>
          <p className="kinetic-subtext text-sm sm:text-base text-[#F4F4F5] leading-[1.6] max-w-xl">
            {sponsors?.subheading}
          </p>
        </div>

        {/* Row 1: Title Sponsors — 2 Oversized 3D Vault Doors */}
        <div ref={row1Ref} className="mb-10 perspective-1400">
          <div className="flex items-center justify-between border-b-2 border-[#0B0B0D] pb-2.5 mb-5">
            <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#0B0B0D]">
              TIER 01 // ROYAL MINT PATRONS
            </span>
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#FFFFFF]">
              {titleTier.tierCode || "TITLE"}
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {(titleTier.partners || []).slice(0, 2).map((partner) => (
              <SponsorVaultPlaque
                key={partner.name}
                partner={partner}
                isTitleTier
                onOpenModal={setModalPartner}
              />
            ))}
          </div>
        </div>

        {/* Row 2: Associate Partners — 3-Column 3D Hardware Plaques */}
        <div ref={row2Ref} className="perspective-1400">
          <div className="flex items-center justify-between border-b-2 border-[#0B0B0D] pb-2.5 mb-5">
            <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#0B0B0D]">
              TIER 02 // VAULT ARCHITECTS
            </span>
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#FFFFFF]">
              {associateTier.tierCode || "ASSOCIATE"}
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {(associateTier.partners || []).slice(0, 3).map((partner) => (
              <SponsorVaultPlaque
                key={partner.name}
                partner={partner}
                isTitleTier={false}
                onOpenModal={setModalPartner}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Sponsor / Partner Dossier Modal */}
      {modalPartner && (
        <div
          className="fixed inset-0 z-[130] bg-black/85 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Sponsor Dossier Inquiry"
          onClick={() => setModalPartner(null)}
        >
          <div
            className="w-full max-w-lg bg-[#0B0B0D] border-2 border-[#E50914] rounded-[2px] p-6 sm:p-8"
            style={{ boxShadow: "6px 6px 0px #E50914" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#26262C]">
              <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#E50914]">
                SPONSOR DOSSIER // KNOW-I CLUB, SVCE
              </span>
              <button
                type="button"
                onClick={() => setModalPartner(null)}
                className="p-1.5 bg-[#141418] border border-[#26262C] text-[#D4D4D8] hover:border-[#E50914] hover:text-white cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <h3 className="font-display text-2xl font-black uppercase text-white mt-5">
              Partner With NEUR₹ONEXUS 2.0
            </h3>
            <p className="text-sm text-[#D4D4D8] mt-2 leading-relaxed">
              Back 100+ SVCE engineering builders at the 8-hour intra-college hackathon hosted by{" "}
              <strong className="text-white">Know-I Club, Dept. of CSE, SVCE</strong>.
            </p>

            <div className="mt-5 bg-[#111114] border border-[#26262C] p-4 space-y-2 font-mono text-xs text-[#A1A1AA]">
              <div className="flex items-center gap-2 text-[#D4AF37]">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>SELECTED SLOT: {modalPartner.name}</span>
              </div>
              <p>Reach out to the Know-I Club organizing committee for prospectus &amp; branding.</p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setModalPartner(null)}
                className="px-4 py-2.5 bg-[#141418] border border-[#26262C] font-mono text-xs uppercase tracking-wider text-[#D4D4D8] hover:text-white cursor-pointer"
              >
                CLOSE
              </button>
              <a
                href="mailto:knowiclub@svce.ac.in?subject=NEURONEXUS%202.0%20Sponsorship%20Inquiry"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#E50914] text-white font-mono text-xs font-bold uppercase tracking-wider border border-[#E50914] hover:bg-[#FF1E27]"
              >
                <Mail className="w-4 h-4" />
                <span>CONTACT KNOW-I CLUB</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
