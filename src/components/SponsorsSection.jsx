import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Building2, RotateCcw, ShieldCheck } from "lucide-react";
import { eventData } from "../data/eventData";
import { SectionHeader } from "./HeistMotifs";
import { prefersReducedMotion } from "../utils/heistMotion";
import { playTacticalClick } from "../utils/soundEngine";

gsap.registerPlugin(ScrollTrigger);

const GRID_COLS = {
  2: "grid-cols-1 sm:grid-cols-2",
  3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
  4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
};

const TIER_PERKS = [
  [
    "Main-stage & Vault Core branding at SVCE",
    "Jury seat & keynote spotlight during Final Pitch",
    "Priority access to SVCE finalist talent dossier",
  ],
  [
    "Dedicated 8-hour sprint tech booth & API showcase",
    "Co-branded problem statement & mentor badge",
    "Social & campus-wide digital dossier placement",
  ],
  [
    "Community partner emblem on event & digital passes",
    "Swag & developer kit distribution to 240+ builders",
    "Direct shoutout during Opening & Closing Ceremonies",
  ],
];

function SponsorVaultPlaque({ partner, tierCode, tierIndex, contactEmail }) {
  const plaqueRef = useRef(null);
  const quickRotXRef = useRef(null);
  const quickRotYRef = useRef(null);

  const [isHovered, setIsHovered] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);

  const isTitleTier = tierIndex === 0;
  const accentHex = isTitleTier ? "#D4AF37" : "#E50914";
  const perks = TIER_PERKS[tierIndex] || TIER_PERKS[2];

  useEffect(() => {
    const el = plaqueRef.current;
    if (!el || prefersReducedMotion()) return undefined;

    quickRotXRef.current = gsap.quickTo(el, "rotationX", {
      duration: 0.32,
      ease: "power3.out",
    });
    quickRotYRef.current = gsap.quickTo(el, "rotationY", {
      duration: 0.36,
      ease: "power3.out",
    });

    return () => {
      quickRotXRef.current = null;
      quickRotYRef.current = null;
    };
  }, []);

  // Sync flip angle when toggled
  useEffect(() => {
    const el = plaqueRef.current;
    if (!el) return;
    const baseY = isFlipped ? 180 : 0;

    if (prefersReducedMotion()) {
      gsap.set(el, { rotationX: 0, rotationY: baseY });
      return;
    }

    if (quickRotYRef.current) {
      quickRotYRef.current(baseY);
    } else {
      gsap.to(el, { rotationY: baseY, duration: 0.5, ease: "power3.out" });
    }
  }, [isFlipped]);

  const handleMouseMove = (event) => {
    const el = plaqueRef.current;
    if (!el || prefersReducedMotion()) return;

    const rect = el.getBoundingClientRect();
    const px = ((event.clientX - rect.left) / rect.width) * 100;
    const py = ((event.clientY - rect.top) / rect.height) * 100;

    el.style.setProperty("--mouse-x", `${px.toFixed(1)}%`);
    el.style.setProperty("--mouse-y", `${py.toFixed(1)}%`);

    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;

    const tiltX = -ny * 20; // ±10deg
    const tiltY = nx * 24; // ±12deg
    const baseY = isFlipped ? 180 : 0;

    quickRotXRef.current?.(tiltX);
    quickRotYRef.current?.(baseY + (isFlipped ? -tiltY : tiltY));
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    const el = plaqueRef.current;
    if (!el || prefersReducedMotion()) return;
    quickRotXRef.current?.(0);
    quickRotYRef.current?.(isFlipped ? 180 : 0);
  };

  const handleFlip = () => {
    playTacticalClick();
    setIsFlipped((prev) => !prev);
  };

  const inquiryHref = `mailto:${contactEmail}?subject=${encodeURIComponent(
    `NEURONEXUS 2.0 Sponsorship Inquiry — ${partner.name}`
  )}`;

  const activeBorderShadow = isHovered || isFlipped
    ? isTitleTier
      ? "border-[#D4AF37] shadow-[6px_6px_0px_#D4AF37]"
      : "border-[#E50914] shadow-[6px_6px_0px_#E50914]"
    : "border-[#26262C] shadow-[4px_4px_0px_#141418]";

  return (
    <div
      className="sponsor-hinge-slot h-full min-h-[210px]"
      style={{ perspective: "1400px" }}
    >
      <div
        ref={plaqueRef}
        role="button"
        tabIndex={0}
        aria-pressed={isFlipped}
        aria-label={`${partner.name} — ${partner.tagline}. Click to flip for partner details.`}
        onClick={handleFlip}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleFlip();
          }
        }}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          transformStyle: "preserve-3d",
          "--mouse-x": "50%",
          "--mouse-y": "50%",
        }}
        className="relative w-full h-full min-h-[210px] cursor-pointer focus:outline-none select-none"
      >
        {/* FRONT FACE: Solid Matte Carbon Steel Vault Plaque */}
        <div
          style={{
            backfaceVisibility: "hidden",
            transformStyle: "preserve-3d",
            borderTopColor: accentHex,
          }}
          className={`absolute inset-0 rounded-[2px] bg-[#0B0B0D] border-2 border-t-[3px] p-6 flex flex-col items-center justify-center text-center transition-[border-color,box-shadow] duration-200 ${activeBorderShadow}`}
        >
          {/* Dynamic Diagonal Metallic Sheen Sweep */}
          <div
            aria-hidden="true"
            style={{
              background:
                "radial-gradient(280px circle at var(--mouse-x) var(--mouse-y), rgba(255,255,255,0.09), transparent 65%)",
              opacity: isHovered ? 1 : 0,
            }}
            className="pointer-events-none absolute inset-0 transition-opacity duration-200"
          />

          {/* Z-Plane 8px: Riveted Steel Frame */}
          <div
            aria-hidden="true"
            style={{ transform: "translateZ(8px)" }}
            className="pointer-events-none absolute inset-2.5 border border-[#26262C]"
          >
            <span className="absolute -top-1 -left-1 w-2 h-2 rounded-[1px] bg-[#26262C]" />
            <span className="absolute -top-1 -right-1 w-2 h-2 rounded-[1px] bg-[#26262C]" />
            <span className="absolute -bottom-1 -left-1 w-2 h-2 rounded-[1px] bg-[#26262C]" />
            <span className="absolute -bottom-1 -right-1 w-2 h-2 rounded-[1px] bg-[#26262C]" />
          </div>

          {/* Z-Plane 28px: Floating Sponsor Emblem / Logo Badge */}
          <div
            style={{ transform: "translateZ(28px)" }}
            className="relative mb-3"
          >
            {partner.logoUrl ? (
              <img
                src={partner.logoUrl}
                alt={partner.name}
                className="max-h-14 w-auto object-contain"
              />
            ) : (
              <div
                style={{
                  borderColor: isHovered ? accentHex : "#26262C",
                  color: isHovered ? accentHex : "#A1A1AA",
                }}
                className="w-12 h-12 rounded-[2px] bg-[#111114] border-2 flex items-center justify-center transition-colors"
              >
                <Building2 className="w-5 h-5" aria-hidden="true" />
              </div>
            )}
          </div>

          {/* Z-Plane 18px: Sponsor Title & Tier Tag */}
          <div
            style={{ transform: "translateZ(18px)" }}
            className="relative space-y-1"
          >
            <div className="font-display text-lg uppercase tracking-wide text-[#F4F4F5]">
              {partner.name}
            </div>
            <div className="font-mono text-[11px] text-[#A1A1AA]">
              {partner.tagline}
            </div>
            <div
              style={{ color: accentHex }}
              className="pt-2 font-mono text-[10px] uppercase tracking-[0.2em]"
            >
              [ CLICK TO INSPECT SLOT ]
            </div>
          </div>
        </div>

        {/* BACK FACE: Partner Perks & Inquiry Trigger (180deg Y) */}
        <div
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
            borderTopColor: accentHex,
          }}
          className={`absolute inset-0 rounded-[2px] bg-[#111114] border-2 border-t-[3px] p-5 flex flex-col justify-between text-left ${activeBorderShadow}`}
        >
          <div className="flex items-center justify-between gap-2 border-b border-[#26262C] pb-2">
            <span
              style={{ color: accentHex }}
              className="font-mono text-[10px] uppercase tracking-[0.18em] inline-flex items-center gap-1.5"
            >
              <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
              {tierCode}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#A1A1AA] inline-flex items-center gap-1">
              <RotateCcw className="w-3 h-3" aria-hidden="true" />
              FLIP
            </span>
          </div>

          <ul className="space-y-1.5 my-2">
            {perks.map((perk) => (
              <li
                key={perk}
                className="font-mono text-[11px] text-[#D4D4D8] leading-snug flex items-start gap-2"
              >
                <span style={{ color: accentHex }} aria-hidden="true">
                  ▪
                </span>
                <span>{perk}</span>
              </li>
            ))}
          </ul>

          <a
            href={partner.website && partner.website !== "#register" ? partner.website : inquiryHref}
            onClick={(e) => {
              e.stopPropagation();
              playTacticalClick();
            }}
            style={{
              backgroundColor: accentHex,
              color: isTitleTier ? "#070709" : "#FFFFFF",
            }}
            className="w-full py-2 px-3 rounded-[2px] font-mono text-[10px] font-bold uppercase tracking-[0.16em] inline-flex items-center justify-center gap-1.5 hover:brightness-110 transition-all"
          >
            <span>BECOME A ROYAL MINT PARTNER</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}

export default function SponsorsSection() {
  const { sponsors, eventMeta } = eventData;
  const sectionRef = useRef(null);

  // 3D Scroll-In Hinge Entrance per tier
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      const grids = Array.from(section.querySelectorAll(".sponsors-tier-grid"));
      grids.forEach((grid) => {
        const slots = Array.from(grid.querySelectorAll(".sponsor-hinge-slot"));
        if (!slots.length) return;

        gsap.fromTo(
          slots,
          {
            rotateY: -22,
            rotateX: 12,
            z: -60,
            opacity: 0,
          },
          {
            rotateY: 0,
            rotateX: 0,
            z: 0,
            opacity: 1,
            duration: 0.78,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: grid,
              start: "top 86%",
              once: true,
            },
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="sponsors"
      ref={sectionRef}
      className="relative border-b border-white/5 bg-[#09090d] heist-blueprint-grid overflow-hidden"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-2">
          <span className="px-2.5 py-1 rounded-[2px] bg-[#0B0B0D] border border-[#D4AF37] font-mono text-[10px] tracking-[0.2em] uppercase text-[#D4AF37]">
            ROYAL MINT BACKERS // 3D VAULT PLAQUES
          </span>
        </div>

        <SectionHeader
          eyebrow={sponsors.eyebrow}
          heading={sponsors.heading}
          subheading={sponsors.subheading}
        />

        <div className="space-y-12">
          {sponsors.tiers.map((tier, tierIndex) => (
            <div key={tier.tierName}>
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-5 border-b border-[#26262C]">
                <h3 className="font-display text-2xl uppercase tracking-wider text-[#F4F4F5]">
                  {tier.tierName}
                </h3>
                <span className="font-mono text-xs tracking-[0.18em] text-[#E50914]">
                  {tier.tierCode}
                </span>
              </div>

              <div
                className={`sponsors-tier-grid grid gap-6 ${
                  GRID_COLS[tier.columns] || GRID_COLS[3]
                }`}
              >
                {tier.partners.map((partner) => (
                  <SponsorVaultPlaque
                    key={partner.name}
                    partner={partner}
                    tierCode={tier.tierCode}
                    tierIndex={tierIndex}
                    contactEmail={eventMeta.contactEmail}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
