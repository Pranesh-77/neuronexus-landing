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
          className="js-reveal-card rounded-2xl bg-gradient-to-br from-[#190a0d] via-[#111116] to-[#0a0a0f] border border-[#E50914]/50 p-7 sm:p-10 shadow-[0_0_60px_rgba(229,9,20,0.2)] relative overflow-hidden"
        >
          {/* Stylized Dalí-Mask Crew Emblem Watermark */}
          <DaliMaskMotif className="pointer-events-none hidden md:block absolute right-6 top-6 w-20 h-24 text-[#FF1E27]/20" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-8 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#E50914]/15 border border-[#E50914]/40 font-mono text-xs uppercase tracking-[0.18em] text-[#FF1E27]">
                <Users className="w-3.5 h-3.5" />
                <span>{registration.slotsLabel}</span>
              </div>

              <h3 className="font-display text-3xl sm:text-4xl uppercase tracking-wide text-[#F8FAFC]">
                Enlist Your Crew On The Official Registration Portal
              </h3>

              <ul className="space-y-2.5">
                {registration.checklist.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm sm:text-base text-[#D4D4D8]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#FF1E27] shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2 flex flex-wrap items-center gap-6 font-mono text-xs text-[#A1A1AA]">
                <span>
                  DEADLINE:{" "}
                  <strong className="text-[#F8FAFC]">
                    {eventMeta.registrationDeadlineLabel}
                  </strong>
                </span>
                <span>
                  ENTRY:{" "}
                  <strong className="text-[#D4D4D8]">{registration.feeLabel}</strong>
                </span>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col items-stretch lg:items-end justify-center gap-4">
              <a
                href={eventMeta.registrationUrl}
                target={regTarget}
                rel={regRel}
                onClick={(e) => triggerBurstFromEvent(e, 45, true)}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-lg bg-[#E50914] hover:bg-[#FF1E27] text-white font-mono text-sm font-bold uppercase tracking-wider shadow-[0_0_30px_rgba(229,9,20,0.55)] hover:shadow-[0_0_42px_rgba(255,30,39,0.85)] transition-all"
              >
                <span>{registration.ctaLabel}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <div className="inline-flex items-center justify-center lg:justify-end gap-2 font-mono text-[11px] text-[#A1A1AA]">
                <ShieldCheck className="w-4 h-4 text-[#E50914]" />
                <span>SVCE · KNOW-I Official Gateway</span>
              </div>
            </div>
          </div>
        </Tilt3DCard>
      </div>
    </section>
  );
}
