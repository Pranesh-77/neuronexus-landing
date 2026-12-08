import React, { useEffect, useRef, useState } from "react";
import { Building2, ExternalLink } from "lucide-react";
import { eventData } from "../data/eventData";
import { SectionHeader } from "./HeistMotifs";
import Tilt3DCard from "./Tilt3DCard";

const GRID_COLS = {
  2: "grid-cols-1 sm:grid-cols-2",
  3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
  4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
};

export default function SponsorsSection() {
  const { sponsors } = eventData;
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return undefined;
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      id="sponsors"
      ref={sectionRef}
      className="relative border-b border-white/5 bg-[#09090d]/70 heist-blueprint-grid overflow-hidden"
    >
      {/* Soft upward-drifting golden dust particles behind sponsors */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
          inView ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="absolute left-[14%] bottom-8 w-2 h-2 rounded-full bg-[#F59E0B]/35 animate-float-3d" />
        <div
          className="absolute left-[46%] bottom-16 w-1.5 h-1.5 rounded-full bg-[#F59E0B]/40 animate-float-3d"
          style={{ animationDelay: "1.4s" }}
        />
        <div
          className="absolute right-[18%] bottom-12 w-2 h-2 rounded-full bg-[#FDE68A]/30 animate-float-3d"
          style={{ animationDelay: "2.2s" }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-2">
          <span className="px-2.5 py-1 rounded bg-[#F59E0B]/10 border border-[#F59E0B]/40 font-mono text-[10px] tracking-[0.2em] uppercase text-[#F59E0B]">
            ROYAL MINT BACKERS
          </span>
        </div>

        <SectionHeader
          eyebrow={sponsors.eyebrow}
          heading={sponsors.heading}
          subheading={sponsors.subheading}
        />

        <div className="space-y-12">
          {sponsors.tiers.map((tier) => (
            <div key={tier.tierName}>
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-5 border-b border-[#E50914]/25">
                <h3 className="font-display text-2xl uppercase tracking-wider text-[#F8FAFC]">
                  {tier.tierName}
                </h3>
                <span className="font-mono text-xs tracking-[0.18em] text-[#FF1E27]">
                  {tier.tierCode}
                </span>
              </div>

              <div className={`grid gap-5 ${GRID_COLS[tier.columns] || GRID_COLS[3]}`}>
                {tier.partners.map((partner) => (
                  <Tilt3DCard key={partner.name} maxTilt={8} className="js-reveal-card rounded-xl">
                    <a
                      href={partner.website || "#sponsors"}
                      className="heist-card gold-shimmer-sweep h-full rounded-xl p-6 flex flex-col items-center justify-center text-center min-h-[150px] group backdrop-blur-md hover:border-[#F59E0B]/65"
                    >
                      {partner.logoUrl ? (
                        <img
                          src={partner.logoUrl}
                          alt={partner.name}
                          className="max-h-14 w-auto object-contain mb-3 opacity-90 group-hover:opacity-100 transition-opacity"
                        />
                      ) : (
                        <div className="w-12 h-12 rounded-lg bg-[#070709] border border-dashed border-[#F59E0B]/45 flex items-center justify-center text-[#A1A1AA] group-hover:text-[#F59E0B] group-hover:border-[#F59E0B] transition-colors mb-3">
                          <Building2 className="w-5 h-5" />
                        </div>
                      )}
                      <div className="font-display text-lg uppercase tracking-wide text-[#F8FAFC] inline-flex items-center gap-1.5">
                        <span>{partner.name}</span>
                        <ExternalLink className="w-3.5 h-3.5 opacity-0 group-hover:opacity-80 text-[#F59E0B] transition-opacity" />
                      </div>
                      <div className="mt-1 font-mono text-[11px] text-[#A1A1AA]">
                        {partner.tagline}
                      </div>
                    </a>
                  </Tilt3DCard>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
