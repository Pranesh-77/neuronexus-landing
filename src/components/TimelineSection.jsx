import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { animateKineticSectionHeader, prefersReducedMotion } from "../utils/heistMotion";

gsap.registerPlugin(ScrollTrigger);

const TIMELINE_CHECKPOINTS = [
  {
    time: "08:00 AM",
    code: "08:00 AM // BREACH & SVCE ID CHECK-IN",
    title: "Vault Entry & Operative Verification",
    detail:
      "All 4 SVCE crew members report on campus with valid SVCE ID cards. Shortlisted Phase 2 passes are verified and lab workstations assigned.",
  },
  {
    time: "09:00 AM",
    code: "09:00 AM // 8H SPRINT BEGINS",
    title: "Repository Initialization & Build Lock",
    detail:
      "The 8-hour clock starts. Crews initialize fresh Git repositories and begin architecting their domain solution.",
  },
  {
    time: "01:00 PM",
    code: "01:00 PM // CHECKPOINT ALPHA",
    title: "Mid-Sprint Mentor & Git Audit",
    detail:
      "Organizers and technical mentors inspect live progress, verify commit history, and stress-test core architecture.",
  },
  {
    time: "05:00 PM",
    code: "05:00 PM // FINAL CODE FREEZE",
    title: "Hard Lockdown & Live Jury Pitch",
    detail:
      "Repositories lock at 05:00 PM sharp. Crews present working prototypes to the judging panel for final vault bounty evaluation.",
  },
];

export default function TimelineSection() {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const laserRef = useRef(null);
  const plateRefs = useRef([]);
  const [activeIdx, setActiveIdx] = useState(-1);

  useEffect(() => {
    const section = sectionRef.current;
    const laser = laserRef.current;
    if (!section || !laser) return undefined;

    const ctx = gsap.context(() => {
      animateKineticSectionHeader({
        root: headerRef.current,
        trigger: headerRef.current,
      });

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

      plateRefs.current.forEach((plate, idx) => {
        if (!plate) return;
        if (!prefersReducedMotion()) {
          gsap.fromTo(
            plate,
            {
              scale: 0.96,
              rotateX: 12,
              opacity: 0.55,
              transformPerspective: 1200,
              transformOrigin: "50% 0%",
            },
            {
              scale: 1.02,
              rotateX: 0,
              opacity: 1,
              ease: "none",
              scrollTrigger: {
                trigger: plate,
                start: "top 85%",
                end: "top 55%",
                scrub: 0.6,
              },
            }
          );
        }

        ScrollTrigger.create({
          trigger: plate,
          start: "top 65%",
          end: "bottom 45%",
          onEnter: () => setActiveIdx(idx),
          onEnterBack: () => setActiveIdx(idx),
        });
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="timeline"
      ref={sectionRef}
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-t-2 border-[#26262C]"
    >
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div ref={headerRef} className="mb-14 border-b-2 border-[#26262C] pb-6">
          <p className="kinetic-subtext font-mono text-xs uppercase tracking-[0.24em] text-[#E50914] mb-2">
            DOSSIER 04 // 8-HOUR HEIST EXECUTION
          </p>
          <div className="overflow-hidden">
            <h2 className="kinetic-line font-display text-3xl sm:text-5xl font-black uppercase tracking-[-0.03em] text-white">
              Sprint Timeline &amp; Checkpoints
            </h2>
          </div>
          <div className="crimson-laser-line mt-3 h-[2px] w-28 bg-[#E50914]" />
        </div>

        {/* Vertical Steel Conduit Rail + Armor Plates */}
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

          <div className="space-y-8">
            {TIMELINE_CHECKPOINTS.map((cp, idx) => (
              <div
                key={cp.code}
                ref={(el) => {
                  plateRefs.current[idx] = el;
                }}
                className="relative bg-[#0B0B0D] border-2 border-[#26262C] border-l-4 border-l-[#E50914] p-6 sm:p-7"
                style={{ boxShadow: "6px 6px 0px #E50914" }}
              >
                {/* Conduit Node Connector */}
                <span
                  className="absolute -left-[34px] sm:-left-[42px] top-7 w-4 h-4 bg-[#E50914] border-2 border-[#0B0B0D]"
                  aria-hidden="true"
                />

                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#E50914]">
                    {cp.code}
                  </span>
                  <span
                    className={`font-mono text-[10px] uppercase tracking-[0.18em] px-2.5 py-0.5 border transition-colors duration-200 ${
                      activeIdx === idx
                        ? "bg-[#E50914] border-[#E50914] text-white shadow-[0_0_12px_rgba(229,9,20,0.8)]"
                        : "bg-[#111114] border-[#26262C] text-[#A1A1AA]"
                    }`}
                  >
                    {activeIdx === idx ? "ACTIVE CHECKPOINT" : "SCHEDULED"}
                  </span>
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-black uppercase text-white mb-2">
                  {cp.title}
                </h3>
                <p className="text-sm text-[#A1A1AA] leading-relaxed">{cp.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
