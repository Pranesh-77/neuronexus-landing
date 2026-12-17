import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { Lock, ShieldCheck } from "lucide-react";
import { eventData } from "../data/eventData";
import ProfessorModel3D from "./ProfessorModel3D";
import TextPressure from "./TextPressure";
import ColourfulText from "@/components/ui/colourful-text";
import PixelCard from "@/components/ui/PixelCard";
import { animateRevealStagger, HEIST_MOTION } from "../utils/heistMotion";

const PHASE_OVERVIEW = [
  {
    code: "PHASE 01 // FREE ONLINE SCREENING",
    icon: ShieldCheck,
    colors: ["#fecdd3", "#ff1e27", "#e50914"],
    glowColor: "#e50914",
    shape: "square",
    title: "Blueprint Submission & Squad Selection",
    body: "Form a 4-member SVCE squad and enter Phase 1 at zero cost. Pick one of the Phase 1 Problem Domains below, engineer your architecture & prototype pitch, and submit for screening. Top crews shortlist for the campus finale—and your Phase 1 score carries forward as leverage.",
  },
  {
    code: "PHASE 02 // 8-HOUR ON-CAMPUS FINALE",
    icon: Lock,
    colors: ["#fecdd3", "#ff1e27", "#e50914"],
    glowColor: "#e50914",
    shape: "square",
    title: "The Surprise Vault Lock-In at SVCE",
    body: "Shortlisted squads unlock Phase 2 entry and converge on campus for the live 8-hour build sprint. Unlike Phase 1, the real Phase 2 escalation, surprise rule twists, and final vault constraints remain sealed until opening lockdown—forcing crews to adapt, build, and pitch live.",
  },
];

export default function AboutSection() {
  const { about } = eventData;
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) return undefined;

    const context = gsap.context(() => {
      const headerItems = section.querySelectorAll("header > *");
      animateRevealStagger({
        targets: headerItems,
        trigger: section,
        y: HEIST_MOTION.yHeader,
        duration: HEIST_MOTION.headerDuration,
        stagger: HEIST_MOTION.headerStagger,
        start: "top 82%",
      });

      const phaseCards = section.querySelectorAll(".about-phase-card");
      animateRevealStagger({
        targets: phaseCards,
        trigger: phaseCards[0] || section,
        y: HEIST_MOTION.yCard,
        duration: HEIST_MOTION.cardDuration,
        stagger: HEIST_MOTION.stagger,
        start: HEIST_MOTION.scrollStart,
      });
    }, section);

    return () => context.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative border-b border-white/10 bg-[#070709]/65"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-28">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-16">
          <div className="order-2 lg:order-1 lg:col-span-7">
            <header className="mb-8">
              <h2
                id="about-heading"
                className="max-w-3xl text-4xl uppercase leading-[1.02] tracking-[-0.02em] text-[#F4F4F5] sm:text-5xl lg:text-6xl"
              >
                <TextPressure text={about.heading} maxDistance={240} brandHighlight />
              </h2>
            </header>

            <div className="about-mission-copy">
              <p className="text-[#F4F4F5]">
                {String(about.lead || "")
                  .split(/(Know-I|NEUR₹ONEXUS 2\.0|hackathon)/gi)
                  .map((part, idx) =>
                    /^(Know-I|NEUR₹ONEXUS 2\.0|hackathon)$/i.test(part) ? (
                      <ColourfulText key={`${idx}-${part}`} text={part} />
                    ) : (
                      <React.Fragment key={`${idx}-txt`}>{part}</React.Fragment>
                    )
                  )}
              </p>
            </div>
          </div>

          <aside className="order-first lg:order-2 lg:col-span-5">
            <div className="about-blueprint-sticky">
              <div className="about-professor-stage" aria-hidden="true">
                <div className="about-professor-aura" />
                <ProfessorModel3D
                  fallback={
                    <svg
                      viewBox="0 0 360 260"
                      className="about-professor-glasses"
                      fill="none"
                    >
                      <path
                        d="M56 104h33l12 12h80l12-12h111"
                        stroke="#D4D4D8"
                        strokeWidth="2"
                      />
                      <path
                        d="M66 110c0-25 16-39 40-39s39 14 39 39-12 42-39 42-40-17-40-42Zm148 0c0-25 16-39 40-39s39 14 39 39-12 42-39 42-40-17-40-42Z"
                        stroke="#D4D4D8"
                        strokeWidth="2"
                      />
                      <path
                        d="M89 111c10-8 22-8 34 0m113 0c10-8 22-8 34 0"
                        stroke="#E50914"
                        strokeWidth="2"
                      />
                      <path
                        d="M115 183c29 13 83 13 112 0"
                        stroke="#F59E0B"
                        strokeOpacity=".7"
                        strokeWidth="1.5"
                      />
                      <circle cx="180" cy="112" r="95" stroke="#D4D4D8" strokeOpacity=".17" />
                    </svg>
                  }
                />
              </div>
            </div>
          </aside>
        </div>

        {/* Same-Row Horizontal Rectangular Phase 01 & Phase 02 PixelCards */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {PHASE_OVERVIEW.map((phase, index) => {
            const Icon = phase.icon;
            return (
              <div key={phase.code} className="about-phase-card flex">
                <PixelCard
                  colors={phase.colors}
                  glowColor={phase.glowColor}
                  shape={phase.shape}
                  origin="pointer"
                  gap={7}
                  pixelSize={2}
                  speed={34}
                  revealDuration={600}
                  spotlight={0.35}
                  glow={0.3}
                  opacity={0.26}
                  fade={0.65}
                  trigger="hover"
                  radius={16}
                  clickPulse
                  intro
                  introDelay={index * 160}
                  theme="dark"
                  className="w-full h-full border border-[#E50914]/35 transition-colors duration-200 hover:border-[#E50914]/70"
                  style={{
                    width: "100%",
                    height: "100%",
                    display: "block",
                    "--pixel-card-surface":
                      "linear-gradient(135deg, rgba(16, 14, 20, 0.94) 0%, rgba(10, 9, 13, 0.96) 100%)",
                  }}
                >
                  <article className="flex h-full w-full flex-col justify-between p-5 sm:px-7 sm:py-6 text-left select-text">
                    <div>
                      <div className="flex items-center gap-2.5">
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-black/50">
                          <Icon
                            className="h-4 w-4 text-[#E50914]"
                            aria-hidden="true"
                          />
                        </span>
                        <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#D4D4D8]">
                          {phase.code}
                        </span>
                      </div>

                      <h3 className="mt-3.5 font-display text-xl sm:text-2xl font-bold uppercase tracking-wide text-[#F4F4F5]">
                        {phase.title}
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-[#B4B4BD]">
                        {phase.body}
                      </p>
                    </div>
                  </article>
                </PixelCard>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
