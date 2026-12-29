import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Award, Crown, Shield, Check } from "lucide-react";
import { eventData } from "../data/eventData";
import {
  animateKineticSectionHeader,
  attach3DCursorTilt,
  prefersReducedMotion,
} from "../utils/heistMotion";

gsap.registerPlugin(ScrollTrigger);

const PODIUM_SLOTS = [
  {
    key: "second",
    tierIndex: 0,
    rankCode: "2ND PLACE",
    subtitle: "CASH PRIZES + GOODIES & TROPHY",
    perks: [
      "Bounty + Silver Vault Trophy",
      "Exciting Goodies & Swag Kits",
      "Merit Certificates & Mentorship",
    ],
    icon: Award,
    orderClass: "lg:order-1",
    isCenter: false,
  },
  {
    key: "first",
    tierIndex: 1,
    rankCode: "1ST PLACE",
    subtitle: "CASH PRIZES + GOODIES & TROPHY",
    perks: [
      "Grand Bounty + Champion Trophy",
      "Exclusive Goodies & Swag Kits",
      "VIP Mentorship & Certificates",
    ],
    icon: Crown,
    orderClass: "lg:order-2",
    isCenter: true,
  },
  {
    key: "third",
    tierIndex: 2,
    rankCode: "SPECIAL MENTION",
    subtitle: "JURY RECOGNITION",
    perks: [
      "Recognition Certificate",
      "Exciting Goodies & Swag Kits",
      "Developer Perks & Certificates",
    ],
    icon: Shield,
    orderClass: "lg:order-3",
    isCenter: false,
  },
];

export default function PrizesSection() {
  const { prizes } = eventData;

  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const podiumRef = useRef(null);
  const cardRefs = useRef([]);
  const [hoveredSlot, setHoveredSlot] = useState(null);

  useEffect(() => {
    const section = sectionRef.current;
    const podium = podiumRef.current;
    if (!section || !podium) return undefined;

    const cleanups = [];

    const ctx = gsap.context(() => {
      animateKineticSectionHeader({
        root: headerRef.current,
        trigger: headerRef.current,
      });

      const cards = cardRefs.current.filter(Boolean);
      if (cards.length && !prefersReducedMotion()) {
        // Scroll-unfolding 3D V-shaped architectural podium
        PODIUM_SLOTS.forEach((slot, i) => {
          const el = cards[i];
          if (!el) return;

          const startX = i === 0 ? 180 : i === 2 ? -180 : 0;
          const startRotY = i === 0 ? 18 : i === 2 ? -18 : 0;
          const endRotY = i === 0 ? 10 : i === 2 ? -10 : 0;
          const endZ = slot.isCenter ? 30 : 0;

          gsap.fromTo(
            el,
            {
              x: startX,
              scale: 0.9,
              rotateY: startRotY,
              z: -40,
              opacity: 0.25,
              transformPerspective: 1400,
            },
            {
              x: 0,
              scale: 1,
              rotateY: endRotY,
              z: endZ,
              opacity: 1,
              ease: "power3.out",
              scrollTrigger: {
                trigger: podium,
                start: "top 82%",
                end: "top 38%",
                scrub: 0.65,
              },
            }
          );
        });
      }
    }, section);

    cardRefs.current.forEach((card) => {
      if (card) {
        cleanups.push(
          attach3DCursorTilt(card, { maxRotateX: 5, maxRotateY: 6, liftZ: 40, duration: 0.4 })
        );
      }
    });

    return () => {
      cleanups.forEach((fn) => fn());
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="prizes"
      ref={sectionRef}
      className="relative border-t-2 border-[#0B0B0D] bg-[#E50914] py-20 sm:py-28 px-4 sm:px-6 lg:px-8 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto">
        {/* Masked 3D Split-Line Header */}
        <div
          ref={headerRef}
          className="mb-14 border-b-2 border-[#0B0B0D]/30 pb-6 flex flex-col md:flex-row md:items-end md:justify-between gap-4"
        >
          <div>
            <p className="kinetic-subtext font-mono text-xs uppercase tracking-[0.24em] text-[#0B0B0D] font-bold mb-2">
              THE ROYAL MINT // BOUNTY VAULT
            </p>
            <div className="overflow-hidden">
              <h2 className="kinetic-line font-display text-3xl sm:text-5xl font-black uppercase tracking-[-0.03em] text-[#FFFFFF]">
                {prizes?.heading || "Bounties, Trophies & Track Awards"}
              </h2>
            </div>
            <div className="crimson-laser-line mt-3 h-[2px] w-28 bg-[#0B0B0D]" />
          </div>
          <p className="kinetic-subtext text-sm sm:text-base text-[#F4F4F5] leading-[1.6] max-w-xl">
            CASH PRIZES + GOODIES &amp; TROPHY
          </p>
        </div>

        {/* 3D V-Shaped Architectural Podium — Strictly 3 Monoliths */}
        <div
          ref={podiumRef}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-end perspective-1400"
        >
          {PODIUM_SLOTS.map((slot, idx) => {
            const Icon = slot.icon;
            const isDimmed = hoveredSlot !== null && hoveredSlot !== idx;

            return (
              <article
                key={slot.key}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                onPointerEnter={() => setHoveredSlot(idx)}
                onPointerLeave={() => setHoveredSlot(null)}
                className={`${slot.orderClass} relative rounded-[2px] border-2 bg-[#0B0B0D] ${
                  slot.isCenter
                    ? "border-[#D4AF37] lg:-translate-y-5"
                    : "border-[#0B0B0D] hover:border-[#26262C]"
                } transition-[opacity,border-color] duration-200`}
                style={{
                  transformStyle: "preserve-3d",
                  opacity: isDimmed ? 0.65 : 1,
                  boxShadow: "6px 6px 0px #0B0B0D",
                }}
              >
                {/* Solid Top Accent Bar */}
                <div
                  className={`h-1.5 w-full ${
                    slot.isCenter ? "bg-[#D4AF37]" : "bg-[#E50914]"
                  }`}
                  aria-hidden="true"
                />

                <div className="p-6 sm:p-8" style={{ transformStyle: "preserve-3d" }}>
                  {/* Rank & Trophy */}
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <span
                      className={`font-display text-2xl sm:text-3xl font-black uppercase tracking-[-0.02em] ${
                        slot.isCenter ? "text-[#D4AF37]" : "text-[#E50914]"
                      }`}
                    >
                      {slot.rankCode}
                    </span>
                    <div
                      className={`w-10 h-10 rounded-[2px] border flex items-center justify-center ${
                        slot.isCenter
                          ? "bg-[#141418] border-[#D4AF37] text-[#D4AF37]"
                          : "bg-[#0B0B0D] border-[#26262C] text-[#F4F4F5]"
                      }`}
                      style={{ transform: "translateZ(24px)" }}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Prize Details */}
                  <div style={{ transform: "translateZ(24px)" }}>
                    <p
                      className={`font-display text-2xl sm:text-3xl font-black uppercase leading-[1.05] tracking-[-0.02em] ${
                        slot.isCenter ? "text-[#D4AF37]" : "text-[#FFFFFF]"
                      }`}
                    >
                      {slot.subtitle}
                    </p>
                  </div>

                  {/* Perks List */}
                  <ul className="mt-6 pt-5 border-t border-[#26262C] space-y-2.5">
                    {slot.perks.map((perk) => (
                      <li
                        key={perk}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-[#D4D4D8] leading-relaxed"
                      >
                        <Check
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            slot.isCenter ? "text-[#D4AF37]" : "text-[#E50914]"
                          }`}
                        />
                        <span>{perk}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
