import React from "react";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import { eventData } from "../data/eventData";
import { DaliMaskMotif } from "./HeistMotifs";
import { RedJumpsuitOperativeSVG } from "./HeistCharacters";
import Tilt3DCard from "./Tilt3DCard";

export default function RulesSection() {
  const { rules } = eventData;

  return (
    <section
      id="rules"
      className="relative border-b border-white/5 bg-[#070709]/65 perspective-scene overflow-hidden"
    >
      {/* Sweeping Red Security Laser Beam across the section top divider */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] overflow-hidden"
      >
        <div className="w-1/3 h-full bg-gradient-to-r from-transparent via-[#FF1E27] to-transparent animate-marquee shadow-[0_0_14px_#FF1E27]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="js-reveal-header flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2.5 font-mono text-xs tracking-[0.22em] uppercase text-[#FF1E27] mb-3">
              <span className="h-[2px] w-6 bg-[#E50914]" />
              <span>{rules.eyebrow}</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-wide text-[#F8FAFC] leading-[1.08]">
              {rules.heading}
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#A1A1AA] leading-relaxed">
              {rules.subheading}
            </p>
          </div>

          {/* Vault Security / Red-Jumpsuit Sentry Badge */}
          <div className="inline-flex items-center gap-3 self-start lg:self-auto px-4 py-2.5 rounded-xl bg-[#111116] border border-[#E50914]/40 font-mono text-xs uppercase tracking-wider text-[#D4D4D8] relative overflow-hidden">
            <RedJumpsuitOperativeSVG className="w-7 h-9 shrink-0" />
            <div className="leading-tight">
              <div className="inline-flex items-center gap-1.5 text-[#FF1E27] font-semibold">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>VAULT SENTRY ACTIVE</span>
              </div>
              <div className="text-[10px] text-[#A1A1AA]">
                Protocol Compliance Mandatory
              </div>
            </div>
          </div>
        </div>

        {/* Numbered 3D Protocol Checklist Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rules.items.map((rule) => (
            <Tilt3DCard key={rule.number} maxTilt={7} className="js-reveal-card rounded-xl">
              <article className="heist-card h-full rounded-xl p-6 relative overflow-hidden group">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-2 -top-4 font-bebas text-8xl text-white/[0.03] group-hover:text-[#E50914]/10 transition-colors select-none"
                >
                  {rule.number}
                </span>

                {/* Rotating "THE PROFESSOR // VERIFIED" Stamp & Mini Dalí Mask on Hover */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 bottom-3 flex items-center gap-1.5 opacity-10 group-hover:opacity-45 transition-all duration-300"
                >
                  <span className="px-1.5 py-0.5 rounded border border-[#FF1E27]/60 font-mono text-[8px] tracking-widest uppercase text-[#FF1E27] rotate-[-8deg] group-hover:rotate-0 transition-transform duration-300">
                    PROFESSOR // VERIFIED
                  </span>
                  <DaliMaskMotif className="w-5 h-6 text-[#D4D4D8] group-hover:rotate-12 transition-transform duration-300" />
                </div>

                <div className="flex items-center justify-between mb-4 relative z-10">
                  <div className="inline-flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded-md bg-[#E50914]/15 border border-[#E50914]/45 flex items-center justify-center font-mono text-xs font-bold text-[#FF1E27]">
                      {rule.number}
                    </span>
                    <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#A1A1AA]">
                      {rule.tag}
                    </span>
                  </div>
                  <CheckCircle2 className="w-4 h-4 text-[#E50914]/75 group-hover:text-[#FF1E27] transition-colors" />
                </div>

                <h3 className="font-display text-xl sm:text-2xl uppercase tracking-wide text-[#F8FAFC] mb-2.5 relative z-10">
                  {rule.title}
                </h3>
                <p className="text-sm text-[#A1A1AA] leading-relaxed relative z-10 pb-4">
                  {rule.description}
                </p>
              </article>
            </Tilt3DCard>
          ))}
        </div>
      </div>
    </section>
  );
}
