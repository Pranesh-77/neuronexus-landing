import React from "react";
import { ArrowUpRight, CheckCircle2, ShieldCheck, Users } from "lucide-react";
import { eventData } from "../data/eventData";
import { SectionHeader, DaliMaskMotif } from "./HeistMotifs";
import Tilt3DCard from "./Tilt3DCard";
import { triggerBurstFromEvent } from "../utils/heistEvents";

export default function RegistrationSection() {
  const { registration, eventMeta } = eventData;
  const regTarget = eventMeta.openRegistrationInNewTab ? "_blank" : undefined;
  const regRel = eventMeta.openRegistrationInNewTab ? "noreferrer" : undefined;

  return (
    <section
      id="register"
      className="relative border-b border-white/5 bg-[#09090d]/70 heist-blueprint-grid overflow-hidden"
    >
      {/* Animated "Printing Press" horizontal banknote ribbon behind CTA */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 opacity-15 overflow-hidden"
      >
        <div className="animate-marquee font-mono text-xs tracking-[0.3em] text-[#F59E0B] py-2">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 pr-8">
              <span className="px-3 py-1 rounded border border-[#E50914]/50 bg-[#120608] text-[#F8FAFC]">
                ₹ ROYAL MINT OF CODE · €
              </span>
              <span className="px-3 py-1 rounded border border-[#F59E0B]/50 bg-[#161108] text-[#F59E0B]">
                CREW CLEARANCE PASS · ₹
              </span>
              <span className="px-3 py-1 rounded border border-[#E50914]/50 bg-[#120608] text-[#F8FAFC]">
                NEU₹ONEXUS 2.0 · SVCE
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <SectionHeader
          eyebrow={registration.eyebrow}
          heading={registration.heading}
          subheading={registration.subheading}
        />

        <Tilt3DCard
          maxTilt={4}
          className="js-reveal-card rounded-[2px] bg-[#0A0A0C] border-2 border-[#222226] shadow-[6px_6px_0px_#E50914] relative overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch relative z-10">
            <div className="lg:col-span-8 p-7 sm:p-10 space-y-5 bg-[#0A0A0C] relative">
              {/* Stylized Dalí-Mask Crew Emblem Watermark */}
              <DaliMaskMotif className="pointer-events-none hidden md:block absolute right-6 top-6 w-20 h-24 text-[#E50914]/20" />

              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[2px] bg-[#050505] border border-[#E50914] font-mono text-xs uppercase tracking-[0.18em] text-[#E50914]">
                <Users className="w-3.5 h-3.5" />
                <span>{registration.slotsLabel}</span>
              </div>

              <h3 className="font-display text-3xl sm:text-4xl uppercase tracking-wide text-[#FFFFFF]">
                Enlist Your Crew On The Official Registration Portal
              </h3>

              <ul className="space-y-2.5">
                {registration.checklist.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm sm:text-base text-[#D4D4D8]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#E50914] shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2 flex flex-wrap items-center gap-6 font-mono text-xs text-[#A1A1AA]">
                <span>
                  DEADLINE:{" "}
                  <strong className="text-[#FFFFFF]">
                    {eventMeta.registrationDeadlineLabel}
                  </strong>
                </span>
                <span>
                  ENTRY:{" "}
                  <strong className="text-[#D4D4D8]">{registration.feeLabel}</strong>
                </span>
              </div>
            </div>

            <div className="lg:col-span-4 p-7 sm:p-10 bg-[#E50914] border-t-2 lg:border-t-0 lg:border-l-2 border-[#050505] flex flex-col items-stretch justify-center gap-4">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#050505] font-bold">
                PHASE 01 // FREE INITIAL ENTRY
              </div>
              <a
                href={eventMeta.registrationUrl}
                target={regTarget}
                rel={regRel}
                onClick={(e) => triggerBurstFromEvent(e, 45, true)}
                className="btn-brutalist-press inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-[2px] bg-[#050505] text-[#FFFFFF] border-2 border-[#050505] font-mono text-sm font-bold uppercase tracking-wider"
              >
                <span>{registration.ctaLabel}</span>
                <ArrowUpRight className="w-4 h-4 text-[#E50914]" />
              </a>
              <div className="inline-flex items-center justify-center gap-2 font-mono text-[11px] text-[#050505] font-semibold">
                <ShieldCheck className="w-4 h-4 text-[#050505]" />
                <span>SVCE · KNOW-I Official Gateway</span>
              </div>
            </div>
          </div>
        </Tilt3DCard>
      </div>
    </section>
  );
}
