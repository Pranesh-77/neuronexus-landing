import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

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
  const laserRef = useRef(null);
  const plateRefs = useRef([]);

  useEffect(() => {
    const section = sectionRef.current;
    const laser = laserRef.current;
    if (!section || !laser) return undefined;

    const ctx = gsap.context(() => {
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
            scrub: true,
          },
        }
      );

      plateRefs.current.forEach((plate) => {
        if (!plate) return;
        gsap.fromTo(
          plate,
          { x: -18, opacity: 0.55 },
          {
            x: 0,
            opacity: 1,
            duration: 0.45,
            ease: "power3.out",
            scrollTrigger: {
              trigger: plate,
              start: "top 78%",
              toggleActions: "play none none reverse",
            },
          }
        );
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
        <div className="mb-14 border-b-2 border-[#26262C] pb-6">
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#E50914] mb-2">
            DOSSIER 04 // 8-HOUR HEIST EXECUTION
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-black uppercase tracking-tight text-white">
            Sprint Timeline &amp; Checkpoints
          </h2>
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
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] bg-[#111114] border border-[#26262C] text-[#22C55E] px-2 py-0.5">
                    STATUS // ARMED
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
