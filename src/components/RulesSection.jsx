import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import { eventData } from "../data/eventData";
import { DaliMaskMotif } from "./HeistMotifs";
import { RedJumpsuitOperativeSVG } from "./HeistCharacters";
import { prefersReducedMotion } from "../utils/heistMotion";

gsap.registerPlugin(ScrollTrigger);

export default function RulesSection() {
  const { rules } = eventData;
  const gridRef = useRef(null);
  const [activeCard, setActiveCard] = useState(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || prefersReducedMotion()) return undefined;

    const cards = grid.querySelectorAll(".js-rule-plate");
    if (!cards.length) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cards,
        {
          rotateX: -35,
          y: 50,
          opacity: 0,
          transformOrigin: "top center",
        },
        {
          rotateX: 0,
          y: 0,
          opacity: 1,
          duration: 0.72,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: grid,
            start: "top 82%",
            once: true,
          },
        }
      );
    }, grid);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="rules"
      className="relative border-b-2 border-[#222226] bg-[#070709] perspective-1400 overflow-hidden"
    >
      {/* Hard Crimson Top Structural Divider */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 right-0 h-[3px] bg-[#E50914]"
      />

      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="js-reveal-header flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2.5 font-mono text-xs tracking-[0.22em] uppercase text-[#E50914] mb-3">
              <span className="h-[3px] w-6 bg-[#E50914]" />
              <span>{rules.eyebrow}</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-wide text-[#FFFFFF] leading-[1.08]">
              {rules.heading}
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#A1A1AA] leading-relaxed">
              {rules.subheading}
            </p>
          </div>

          {/* Vault Security / Red-Jumpsuit Sentry Badge */}
          <div className="inline-flex items-center gap-3 self-start lg:self-auto px-4 py-2.5 rounded-[2px] bg-[#0D0D10] border-2 border-[#222226] border-l-4 border-l-[#E50914] font-mono text-xs uppercase tracking-wider text-[#D4D4D8]">
            <RedJumpsuitOperativeSVG className="w-7 h-9 shrink-0" />
            <div className="leading-tight">
              <div className="inline-flex items-center gap-1.5 text-[#E50914] font-semibold">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>VAULT SENTRY ACTIVE</span>
              </div>
              <div className="text-[10px] text-[#A1A1AA]">
                Protocol Compliance Mandatory
              </div>
            </div>
          </div>
        </div>

        {/* Numbered 3D Solid Steel Plate Checklist Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 perspective-1400"
        >
          {rules.items.map((rule) => {
            const isSelected = activeCard === rule.number;
            return (
              <article
                key={rule.number}
                onClick={() =>
                  setActiveCard((prev) => (prev === rule.number ? null : rule.number))
                }
                className={`js-rule-plate steel-plate-notch group relative h-full cursor-pointer bg-[#0D0D10] border-2 border-l-4 p-6 transition-all duration-200 ${
                  isSelected
                    ? "border-[#E50914] border-l-[#E50914] shadow-[6px_6px_0px_#E50914] [transform:rotateY(6deg)_rotateX(-4deg)_translateZ(16px)]"
                    : "border-[#222226] border-l-[#222226] hover:border-[#E50914] hover:border-l-[#E50914] hover:shadow-[6px_6px_0px_#E50914] hover:[transform:rotateY(6deg)_rotateX(-4deg)_translateZ(16px)]"
                }`}
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* Red Corner Notch Accent */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 right-0 w-5 h-5 bg-[#E50914]"
                  style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%)" }}
                />

                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-1 -top-3 font-bebas text-8xl text-[#1A1A1E] group-hover:text-[#E50914]/25 transition-colors select-none"
                >
                  {rule.number}
                </span>

                {/* "THE PROFESSOR // VERIFIED" Stamp */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 bottom-3 flex items-center gap-1.5 opacity-25 group-hover:opacity-80 transition-opacity duration-200"
                >
                  <span className="px-1.5 py-0.5 border border-[#E50914] bg-[#050505] font-mono text-[8px] tracking-widest uppercase text-[#E50914]">
                    PROFESSOR // VERIFIED
                  </span>
                  <DaliMaskMotif className="w-4 h-5 text-[#E50914]" />
                </div>

                <div className="relative z-10 flex items-center justify-between mb-4">
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#E50914] font-bold">
                    PROTOCOL {rule.number}
                  </span>
                  <CheckCircle2 className="w-4 h-4 text-[#E50914]" />
                </div>

                <h3 className="relative z-10 font-display text-xl uppercase tracking-wide text-[#FFFFFF] mb-2.5">
                  {rule.title}
                </h3>

                <p className="relative z-10 text-sm text-[#D4D4D8] leading-relaxed">
                  {rule.detail}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
