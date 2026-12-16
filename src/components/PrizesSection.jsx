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
    tierIndex: 1,
    rankCode: "02 // 2ND PLACE — THE GOLD RESERVE",
    defaultAmount: 30000,
    icon: Award,
    orderClass: "lg:order-1",
    accentColor: "#D4AF37",
    isCenter: false,
  },
  {
    key: "first",
    tierIndex: 0,
    rankCode: "01 // 1ST PLACE — THE MASTERMIND VAULT",
    defaultAmount: 50000,
    icon: Crown,
    orderClass: "lg:order-2",
    accentColor: "#D4AF37",
    isCenter: true,
  },
  {
    key: "third",
    tierIndex: 2,
    rankCode: "03 // 3RD PLACE — THE MINT RUNNER",
    defaultAmount: 15000,
    icon: Shield,
    orderClass: "lg:order-3",
    accentColor: "#E50914",
    isCenter: false,
  },
];

function parseAmount(str, fallback) {
  const digits = String(str || "").replace(/[^\d]/g, "");
  const num = Number.parseInt(digits, 10);
  return Number.isFinite(num) && num > 0 ? num : fallback;
}

export default function PrizesSection() {
  const { prizes } = eventData;
  const topThree = (prizes?.tiers || []).slice(0, 3);

  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const podiumRef = useRef(null);
  const cardRefs = useRef([]);
  const amountRefs = useRef([]);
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

      // Scroll-triggered cash odometer
      PODIUM_SLOTS.forEach((slot, i) => {
        const tier = topThree[slot.tierIndex];
        const targetVal = parseAmount(tier?.amount, slot.defaultAmount);
        const amountEl = amountRefs.current[i];
        if (!amountEl) return;

        if (prefersReducedMotion()) {
          amountEl.textContent = `₹${targetVal.toLocaleString("en-IN")}`;
          return;
        }

        const proxy = { val: 0 };
        gsap.to(proxy, {
          val: targetVal,
          duration: 1.35,
          ease: "power3.out",
          snap: { val: 500 },
          scrollTrigger: {
            trigger: podium,
            start: "top 78%",
            once: true,
          },
          onUpdate: () => {
            amountEl.textContent = `₹${Math.round(proxy.val).toLocaleString("en-IN")}`;
          },
        });
      });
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
  }, [topThree.length]);

  return (
    <section
      id="prizes"
      ref={sectionRef}
      className="relative border-t-2 border-[#26262C] bg-[#050505] py-20 sm:py-28 px-4 sm:px-6 lg:px-8 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto">
        {/* Masked 3D Split-Line Header */}
        <div
          ref={headerRef}
          className="mb-14 border-b-2 border-[#26262C] pb-6 flex flex-col md:flex-row md:items-end md:justify-between gap-4"
        >
          <div>
            <p className="kinetic-subtext font-mono text-xs uppercase tracking-[0.24em] text-[#E50914] mb-2">
              THE ROYAL MINT // BOUNTY VAULT
            </p>
            <div className="overflow-hidden">
              <h2 className="kinetic-line font-display text-3xl sm:text-5xl font-black uppercase tracking-[-0.03em] text-[#F4F4F5]">
                {prizes?.heading || "Vault Bounty & Podium"}
              </h2>
            </div>
            <div className="crimson-laser-line mt-3 h-[2px] w-28 bg-[#E50914]" />
          </div>
          <p className="kinetic-subtext text-sm sm:text-base text-[#D4D4D8] leading-[1.6] max-w-xl">
            Strictly 3 podium vaults awarded at the conclusion of the 8-hour SVCE live sprint.
          </p>
        </div>

        {/* 3D V-Shaped Architectural Podium — Strictly 3 Monoliths */}
        <div
          ref={podiumRef}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-end perspective-1400"
        >
          {PODIUM_SLOTS.map((slot, idx) => {
            const tier = topThree[slot.tierIndex] || {};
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
                className={`${slot.orderClass} relative rounded-[2px] border-2 ${
                  slot.isCenter
                    ? "bg-[#0B0B0D] border-[#D4AF37] lg:-translate-y-5"
                    : "bg-[#111114] border-[#26262C] hover:border-[#E50914]"
                } transition-[opacity,border-color] duration-200`}
                style={{
                  transformStyle: "preserve-3d",
                  opacity: isDimmed ? 0.65 : 1,
                  boxShadow: slot.isCenter
                    ? "6px 6px 0px #D4AF37"
                    : "4px 4px 0px #E50914",
                }}
              >
                {/* Solid Top Accent Bar */}
                <div
                  className={`h-1.5 w-full ${
                    slot.isCenter ? "bg-[#E50914]" : "bg-[#26262C]"
                  }`}
                  aria-hidden="true"
                />

                <div className="p-6 sm:p-8" style={{ transformStyle: "preserve-3d" }}>
                  {/* Rank & Trophy */}
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <span
                      className={`font-mono text-[11px] font-bold uppercase tracking-[0.2em] ${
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

                  {/* Cash Odometer */}
                  <div style={{ transform: "translateZ(24px)" }}>
                    <div
                      ref={(el) => {
                        amountRefs.current[idx] = el;
                      }}
                      className={`font-display text-4xl sm:text-5xl font-black tracking-tight tabular-nums ${
                        slot.isCenter ? "text-[#D4AF37]" : "text-[#F4F4F5]"
                      }`}
                    >
                      ₹{slot.defaultAmount.toLocaleString("en-IN")}
                    </div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#A1A1AA] mt-1">
                      {tier.subtitle || "CASH BOUNTY + CERTIFICATE"}
                    </p>
                  </div>

                  {/* Perks List */}
                  <ul className="mt-6 pt-5 border-t border-[#26262C] space-y-2.5">
                    {(tier.perks || []).slice(0, 3).map((perk) => (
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
