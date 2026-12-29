import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Download, Globe, Lock } from "lucide-react";
import { animateKineticSectionHeader, prefersReducedMotion } from "../utils/heistMotion";
import { playTacticalClick } from "../utils/soundEngine";

gsap.registerPlugin(ScrollTrigger);

const PHASE_2_TIMELINE = [
  {
    slot: "SLOT 01",
    time: "[TIME TBD]",
    tag: "LOG_01",
    title: "[PHASE 02 — CHECKPOINT 01 PLACEHOLDER]",
    detail: "[Schedule details and instructions for this checkpoint will be updated here.]",
  },
  {
    slot: "SLOT 02",
    time: "[TIME TBD]",
    tag: "LOG_02",
    title: "[PHASE 02 — CHECKPOINT 02 PLACEHOLDER]",
    detail: "[Schedule details and instructions for this checkpoint will be updated here.]",
  },
  {
    slot: "SLOT 03",
    time: "[TIME TBD]",
    tag: "LOG_03",
    title: "[PHASE 02 — CHECKPOINT 03 PLACEHOLDER]",
    detail: "[Schedule details and instructions for this checkpoint will be updated here.]",
  },
  {
    slot: "SLOT 04",
    time: "[TIME TBD]",
    tag: "LOG_04",
    title: "[PHASE 02 — CHECKPOINT 04 PLACEHOLDER]",
    detail: "[Schedule details and instructions for this checkpoint will be updated here.]",
  },
  {
    slot: "SLOT 05",
    time: "[TIME TBD]",
    tag: "LOG_05",
    title: "[PHASE 02 — CHECKPOINT 05 PLACEHOLDER]",
    detail: "[Schedule details and instructions for this checkpoint will be updated here.]",
  },
];

export default function TimelineSection() {
  const [activePhase, setActivePhase] = useState("phase1");
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const laserRef = useRef(null);
  const plateRefs = useRef([]);

  const checkpoints = activePhase === "phase2" ? PHASE_2_TIMELINE : [];

  // Kinetic section header (runs once)
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;
    const ctx = gsap.context(() => {
      animateKineticSectionHeader({
        root: headerRef.current,
        trigger: headerRef.current,
      });
    }, section);
    return () => ctx.revert();
  }, []);

  // Re-run staggered reveal & reset vertical crimson laser rail on phase switch
  useEffect(() => {
    const section = sectionRef.current;
    const laser = laserRef.current;
    if (!section || !laser || checkpoints.length === 0) return undefined;

    const plates = plateRefs.current.slice(0, checkpoints.length).filter(Boolean);

    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) {
        gsap.set(laser, { scaleY: 1 });
        gsap.set(plates, { y: 0, opacity: 1 });
        return;
      }

      gsap.fromTo(
        plates,
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          stagger: 0.06,
          ease: "power3.out",
          clearProps: "transform,opacity",
        }
      );

      gsap.fromTo(
        laser,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          transformOrigin: "top center",
          scrollTrigger: {
            trigger: section,
            start: "top 65%",
            end: "bottom 75%",
            scrub: 0.6,
          },
        }
      );
    }, section);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [activePhase, checkpoints.length]);

  return (
    <section
      id="timeline"
      ref={sectionRef}
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-t-2 border-[#26262C] bg-[#050505]"
    >
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div
          ref={headerRef}
          className="mb-8 border-b-2 border-[#26262C] pb-6 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4"
        >
          <div>
            <p className="kinetic-subtext font-mono text-xs uppercase tracking-[0.24em] text-[#E50914] mb-2">
              DOSSIER 04 // EXECUTION TIMELINE
            </p>
            <div className="overflow-hidden">
              <h2 className="kinetic-line font-display text-3xl sm:text-5xl font-black uppercase tracking-[-0.03em] text-[#FFFFFF]">
                Sprint Timeline &amp; Checkpoints
              </h2>
            </div>
            <div className="crimson-laser-line mt-3 h-[2px] w-28 bg-[#E50914]" />
          </div>

          <span className="kinetic-subtext self-start sm:self-end px-3 py-1.5 rounded-[2px] border border-[#D4AF37]/60 bg-[#0B0B0D] font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#D4AF37]">
            PHASE 01: JAN 04, 2027 · PHASE 02: JAN 09, 2027
          </span>
        </div>

        {/* Interactive Two-Phase Steel Switchboard */}
        <div className="mb-5 grid grid-cols-1 sm:grid-cols-2 gap-3 p-2 bg-[#0B0B0D] border-2 border-[#26262C] rounded-[2px]">
          <button
            type="button"
            onClick={() => {
              playTacticalClick();
              setActivePhase("phase1");
            }}
            className={`px-5 py-3.5 rounded-[2px] text-left border-2 transition-colors cursor-pointer ${
              activePhase === "phase1"
                ? "bg-[#E50914] border-[#E50914] text-[#FFFFFF] shadow-[4px_4px_0px_#0B0B0D]"
                : "bg-[#0B0B0D] border-[#26262C] text-[#A1A1AA] hover:border-[#E50914] hover:text-white"
            }`}
          >
            <div className="font-display text-xl font-black uppercase tracking-wide">
              PHASE 01
            </div>
            <div
              className={`font-mono text-[11px] uppercase tracking-[0.16em] mt-0.5 ${
                activePhase === "phase1" ? "text-[#F4F4F5]" : "text-[#A1A1AA]"
              }`}
            >
              ONLINE SCREENING
            </div>
          </button>

          <button
            type="button"
            disabled
            aria-label="Phase 2 timeline locked"
            className="px-5 py-3.5 rounded-[2px] text-left border-2 border-[#26262C] bg-[#0B0B0D] text-[#71717A] opacity-60 cursor-not-allowed"
          >
            <div className="flex items-center gap-2 font-display text-xl font-black uppercase tracking-wide">
              PHASE 02
              <Lock className="h-4 w-4" aria-hidden="true" />
            </div>
            <div className="font-mono text-[11px] uppercase tracking-[0.16em] mt-0.5">
              LOCKED // DETAILS SEALED
            </div>
          </button>
        </div>

        {/* Phase Status Telemetry Strip */}
        <div className="mb-8 bg-[#0B0B0D] border border-[#26262C] border-l-4 border-l-[#D4AF37] rounded-[2px] px-4 py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-[#D4D4D8]">
          {activePhase === "phase1"
            ? "PHASE 01 // ONLINE SCREENING ONLY"
            : "PHASE 02 LOG // JAN 09, 2027 · SVCE · SCHEDULE RELEASING SOON"}
        </div>

        {activePhase === "phase1" ? (
          <div
            className="relative bg-[#0B0B0D] border-2 border-[#26262C] border-l-4 border-l-[#E50914] rounded-[2px] p-7 sm:p-9"
            style={{ boxShadow: "6px 6px 0px #0B0B0D" }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <span className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#E50914]">
                <Globe className="h-4 w-4" aria-hidden="true" />
                <span>PHASE 01 // ONLINE SCREENING</span>
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] px-2.5 py-0.5 rounded-[2px] bg-[#111114] border border-[#26262C] text-[#D4AF37]">
                NO ON-SITE TIMELINE · FREE ENTRY
              </span>
            </div>

            <h3 className="font-display text-2xl sm:text-3xl font-black uppercase text-[#FFFFFF] mb-2">
              Online Screening · Jan 04, 2027
            </h3>
            <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed max-w-3xl">
              Phase 1 is a completely online screening round with no sprint schedule or on-site checkpoints. Register your 4-member crew and submit your problem blueprint online—shortlisted teams advance to Phase 2 on Jan 09, 2027 at SVCE.
            </p>
            <a
              href="/NEURONEXUS%202.0%20PPT_Template.pdf"
              download="NEURONEXUS-2.0-PPT-Template.pdf"
              onClick={playTacticalClick}
              className="mt-6 inline-flex items-center gap-2.5 border-2 border-[#D4AF37] bg-[#111114] px-5 py-3 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#D4AF37] transition-colors hover:bg-[#D4AF37] hover:text-[#0B0B0D]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download Phase 1 PPT Template
            </a>
          </div>
        ) : (
          /* Vertical Steel Conduit Rail + Armor Plates (Phase 2) */
          <div className="relative pl-10 sm:pl-14">
            {/* Outer Steel Conduit */}
            <div
              className="absolute left-3 sm:left-5 top-0 bottom-0 w-3 bg-[#111114] border-2 border-[#26262C]"
              aria-hidden="true"
            >
              {/* Inner Crimson Laser Core */}
              <div
                ref={laserRef}
                className="w-full h-full bg-[#E50914]"
                style={{
                  transformOrigin: "top center",
                  boxShadow: "0 0 14px rgba(229, 9, 20, 0.75)",
                }}
              />
            </div>

            <div className="space-y-6">
              {checkpoints.map((cp, idx) => (
                <div
                  key={`${activePhase}-${cp.slot}`}
                  ref={(el) => {
                    plateRefs.current[idx] = el;
                  }}
                  className="relative bg-[#0B0B0D] border-2 border-[#26262C] border-l-4 border-l-[#E50914] rounded-[2px] p-6 sm:p-7"
                  style={{ boxShadow: "6px 6px 0px #0B0B0D" }}
                >
                  {/* Conduit Node Connector */}
                  <span
                    className="absolute -left-[34px] sm:-left-[42px] top-7 w-4 h-4 bg-[#E50914] border-2 border-[#0B0B0D]"
                    aria-hidden="true"
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                    <div className="flex items-center gap-2.5 font-mono text-xs font-bold uppercase tracking-[0.18em]">
                      <span className="text-[#E50914]">{cp.slot}</span>
                      <span className="text-[#52525B]">|</span>
                      <span className="text-[#D4AF37]">{cp.time}</span>
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] px-2.5 py-0.5 rounded-[2px] bg-[#111114] border border-[#26262C] text-[#A1A1AA]">
                      {cp.tag}
                    </span>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-black uppercase text-[#FFFFFF] mb-2">
                    {cp.title}
                  </h3>
                  <p className="text-sm text-[#A1A1AA] leading-relaxed">{cp.detail}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
