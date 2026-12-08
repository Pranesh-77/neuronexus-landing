import React, { useEffect, useRef, useState } from "react";
import { Award, Crown, Sparkles, Check } from "lucide-react";
import { eventData } from "../data/eventData";
import { SectionHeader } from "./HeistMotifs";
import { RedJumpsuitOperativeSVG } from "./HeistCharacters";
import Tilt3DCard from "./Tilt3DCard";
import { triggerBurstFromEvent } from "../utils/heistEvents";

/**
 * Localized Cascade of Vault-Gold Embers & Floating Banknote Silhouettes
 * Paused automatically via IntersectionObserver when #prizes is off-screen.
 */
function VaultCascadeBackdrop() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return undefined;
    const obs = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={sectionRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Flanking Red-Jumpsuit Dalí-Masked Vault Guards */}
      <RedJumpsuitOperativeSVG className="hidden xl:block absolute left-6 bottom-12 w-44 h-64 opacity-20" />
      <RedJumpsuitOperativeSVG
        flip
        className="hidden xl:block absolute right-6 bottom-12 w-44 h-64 opacity-20"
      />

      {/* Localized glowing vault-gold bar & banknote cascade behind 1st Place */}
      <div
        className={`absolute left-1/2 top-24 -translate-x-1/2 w-[560px] h-[420px] transition-opacity duration-500 ${
          isVisible ? "opacity-100" : "opacity-20"
        }`}
      >
        <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(245,158,11,0.16),rgba(229,9,20,0.12)_48%,transparent_72%)] blur-2xl" />

        {/* Subtle 3D-tilted gold bars */}
        <svg viewBox="0 0 400 220" className="w-full h-full opacity-25" fill="none">
          <g className={isVisible ? "animate-float-3d" : ""}>
            <polygon points="60,70 110,60 124,78 74,88" fill="#F59E0B" fillOpacity="0.45" stroke="#FDE68A" strokeWidth="1" />
            <polygon points="290,52 340,62 326,80 276,70" fill="#F59E0B" fillOpacity="0.4" stroke="#FDE68A" strokeWidth="1" />
            <rect x="165" y="24" width="42" height="20" rx="2" fill="#18080b" stroke="#FF1E27" strokeWidth="1.2" transform="rotate(-14 186 34)" />
            <rect x="215" y="42" width="40" height="19" rx="2" fill="#161108" stroke="#F59E0B" strokeWidth="1.2" transform="rotate(18 235 51)" />
          </g>
        </svg>
      </div>
    </div>
  );
}

export default function PrizesSection() {
  const { prizes } = eventData;

  return (
    <section
      id="prizes"
      className="relative border-b border-white/5 bg-[#070709]/65 overflow-hidden perspective-scene"
    >
      <VaultCascadeBackdrop />

      {/* Parallax Rupee industrial background watermark */}
      <div
        aria-hidden="true"
        className="js-parallax-watermark pointer-events-none absolute -right-10 top-12 font-bebas text-[220px] leading-none text-[#F59E0B]/[0.04] select-none"
      >
        ₹₹₹
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <SectionHeader
          eyebrow={prizes.eyebrow}
          heading={prizes.heading}
          subheading={prizes.subheading}
          align="center"
        />

        {/* Podium Cards with 3D Tilt, Gold/Crimson Sheen & Banknote Burst on Hover/Click */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-end mb-12">
          {prizes.podium.map((tier) => {
            const isFirst = tier.position === 1;
            const mobileOrder =
              tier.position === 1
                ? "order-1 lg:order-2 lg:-translate-y-4"
                : tier.position === 2
                ? "order-2 lg:order-1"
                : "order-3 lg:order-3";

            return (
              <Tilt3DCard
                key={tier.rank}
                maxTilt={isFirst ? 8 : 6}
                className={`${mobileOrder} js-reveal-card rounded-2xl`}
              >
                <article
                  onMouseEnter={(e) =>
                    triggerBurstFromEvent(e, isFirst ? 22 : 14, true)
                  }
                  onClick={(e) =>
                    triggerBurstFromEvent(e, isFirst ? 34 : 22, true)
                  }
                  className={`gold-shimmer-sweep rounded-2xl p-7 sm:p-8 relative overflow-hidden transition-all h-full cursor-pointer ${
                    isFirst
                      ? "bg-gradient-to-b from-[#23100b] via-[#141016] to-[#0c0c11] border-2 border-[#F59E0B]/80 shadow-[0_0_55px_rgba(245,158,11,0.22),0_0_40px_rgba(229,9,20,0.24)]"
                      : "heist-card"
                  }`}
                >
                  <div className="flex items-center justify-between mb-5">
                    <span
                      className={`px-3 py-1 rounded font-mono text-xs font-bold tracking-widest uppercase ${
                        isFirst
                          ? "bg-gradient-to-r from-[#E50914] to-[#F59E0B] text-white"
                          : "bg-[#070709] border border-[#E50914]/35 text-[#D4D4D8]"
                      }`}
                    >
                      {tier.rank}
                    </span>
                    <div
                      className={`p-2.5 rounded-lg ${
                        isFirst
                          ? "bg-[#F59E0B]/20 text-[#F59E0B]"
                          : "bg-[#070709] text-[#D4D4D8]"
                      }`}
                    >
                      {isFirst ? (
                        <Crown className="w-6 h-6" />
                      ) : (
                        <Award className="w-5 h-5" />
                      )}
                    </div>
                  </div>

                  <div
                    className={`font-mono text-xs tracking-[0.2em] uppercase mb-1 ${
                      isFirst ? "text-[#F59E0B]" : "text-[#FF1E27]"
                    }`}
                  >
                    {tier.codename}
                  </div>
                  <div
                    className={`font-bebas text-5xl sm:text-6xl tracking-wide mb-6 ${
                      isFirst ? "text-[#F8FAFC] crimson-glow" : "metallic-title"
                    }`}
                  >
                    {tier.amount}
                  </div>

                  <ul className="space-y-2.5 border-t border-white/10 pt-5">
                    {tier.perks.map((perk) => (
                      <li
                        key={perk}
                        className="flex items-start gap-2.5 text-sm text-[#D4D4D8]"
                      >
                        <Check
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            isFirst ? "text-[#F59E0B]" : "text-[#FF1E27]"
                          }`}
                        />
                        <span>{perk}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Tilt3DCard>
            );
          })}
        </div>

        {/* Special Track Awards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {prizes.specialAwards.map((award) => (
            <Tilt3DCard key={award.title} maxTilt={7} className="js-reveal-card rounded-xl">
              <article
                onMouseEnter={(e) => triggerBurstFromEvent(e, 12, true)}
                onClick={(e) => triggerBurstFromEvent(e, 20, true)}
                className="heist-card gold-shimmer-sweep h-full rounded-xl p-6 flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-[11px] tracking-[0.18em] text-[#FF1E27] uppercase">
                      {award.badge}
                    </span>
                    <Sparkles className="w-4 h-4 text-[#F59E0B]" />
                  </div>
                  <h3 className="font-display text-xl uppercase tracking-wide text-[#F8FAFC] mb-1">
                    {award.title}
                  </h3>
                  <div className="font-mono text-sm font-semibold text-[#F59E0B] mb-3">
                    {award.reward}
                  </div>
                  <p className="text-sm text-[#A1A1AA] leading-relaxed">
                    {award.description}
                  </p>
                </div>
              </article>
            </Tilt3DCard>
          ))}
        </div>
      </div>
    </section>
  );
}
