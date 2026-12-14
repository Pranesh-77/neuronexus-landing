import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MapPin, Clock, Radio, CheckCircle2, CircleDot, Cog, ShieldAlert, Coins } from "lucide-react";
import { eventData } from "../data/eventData";
import { OrigamiBirdSVG } from "./HeistCharacters";
import { triggerBurstFromEvent } from "../utils/heistEvents";
import { prefersReducedMotion } from "../utils/heistMotion";

gsap.registerPlugin(ScrollTrigger);

function getPhaseStatus(phase, nowMs) {
  const startMs = new Date(phase.startIso).getTime();
  const endMs = new Date(phase.endIso).getTime();
  if (nowMs >= endMs) return "completed";
  if (nowMs >= startMs && nowMs < endMs) return "active";
  return "upcoming";
}

export default function TimelineSection() {
  const { timeline } = eventData;
  const [simulateMidHeist, setSimulateMidHeist] = useState(false);
  const [nowMs, setNowMs] = useState(() => Date.now());
  const railRef = useRef(null);
  const spineRef = useRef(null);
  const trackerRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion() || !spineRef.current || !railRef.current) return undefined;
    const tween = gsap.fromTo(
      spineRef.current,
      { scaleY: 0, transformOrigin: "top center" },
      {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: railRef.current,
          start: "top 75%",
          end: "bottom 70%",
          scrub: true,
        },
      }
    );
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  useEffect(() => {
    const interval = setInterval(() => setNowMs(Date.now()), 30000);
    return () => clearInterval(interval);
  }, []);

  // Zero-setState ScrollTrigger rail progress + 3D armor plate snap
  useEffect(() => {
    const rail = railRef.current;
    const tracker = trackerRef.current;
    if (!rail) return undefined;

    if (simulateMidHeist || prefersReducedMotion()) {
      if (tracker) tracker.style.top = simulateMidHeist ? "42%" : "8%";
      return undefined;
    }

    const context = gsap.context(() => {
      if (tracker) {
        ScrollTrigger.create({
          trigger: rail,
          start: "top 65%",
          end: "bottom 45%",
          onUpdate: (self) => {
            if (!trackerRef.current) return;
            const pct = (4 + self.progress * 90).toFixed(2);
            trackerRef.current.style.top = `${pct}%`;
          },
        });
      }

      const plates = rail.querySelectorAll(".js-timeline-plate");
      plates.forEach((plate) => {
        const badge = plate.querySelector(".js-timeline-badge");
        ScrollTrigger.create({
          trigger: plate,
          start: "top 62%",
          end: "bottom 38%",
          onToggle: ({ isActive }) => {
            gsap.to(plate, {
              z: isActive ? 20 : 0,
              scale: isActive ? 1.02 : 1,
              borderColor: isActive ? "#E50914" : "#222226",
              duration: 0.28,
              ease: "power2.out",
            });
            if (badge) {
              badge.classList.toggle("bg-[#E50914]", isActive);
              badge.classList.toggle("text-[#FFFFFF]", isActive);
              badge.classList.toggle("border-[#E50914]", isActive);
              badge.classList.toggle("bg-[#050505]", !isActive);
              badge.classList.toggle("text-[#E50914]", !isActive);
            }
          },
        });
      });
    }, rail);

    return () => context.revert();
  }, [simulateMidHeist]);

  const phaseThreeStart = timeline.phases[2]?.startIso;
  const effectiveNowMs =
    simulateMidHeist && phaseThreeStart
      ? new Date(phaseThreeStart).getTime() + 15 * 60 * 1000
      : nowMs;

  return (
    <section
      id="timeline"
      className="relative border-b border-white/5 bg-[#09090d]/70"
    >
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="js-reveal-header flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2.5 font-mono text-xs tracking-[0.22em] uppercase text-[#FF1E27] mb-3">
              <span className="h-[2px] w-6 bg-[#E50914]" />
              <span>{timeline.eyebrow}</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-wide text-[#F8FAFC] leading-[1.08]">
              {timeline.heading}
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#A1A1AA] leading-relaxed">
              {timeline.subheading}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setSimulateMidHeist((prev) => !prev)}
            className={`self-start lg:self-auto inline-flex items-center gap-2 px-4 py-2 rounded-md border font-mono text-xs uppercase tracking-wider transition-all ${
              simulateMidHeist
                ? "bg-[#E50914]/20 border-[#FF1E27] text-white shadow-[0_0_18px_rgba(229,9,20,0.35)]"
                : "bg-[#111116] border-white/15 text-[#A1A1AA] hover:border-[#E50914]/50 hover:text-white"
            }`}
          >
            <Radio className={`w-3.5 h-3.5 ${simulateMidHeist ? "text-[#FF1E27] animate-pulse" : ""}`} />
            <span>{simulateMidHeist ? "Preview: Mid-Heist Active" : "Preview Mid-Heist State"}</span>
          </button>
        </div>

        {/* Active Heist Progression Rail */}
        <div ref={railRef} className="relative pl-6 sm:pl-10">
          {/* Glowing vertical crimson spine */}
          <div
            ref={spineRef}
            aria-hidden="true"
            className="absolute left-2 sm:left-4 top-2 bottom-2 w-[2px] bg-gradient-to-b from-[#FF1E27] via-[#E50914]/60 to-[#E50914]/15 shadow-[0_0_12px_rgba(229,9,20,0.45)]"
          />

          {/* Sliding Mini Red Origami Tracker Icon along the Progression Rail */}
          <div
            ref={trackerRef}
            aria-hidden="true"
            style={{ top: simulateMidHeist ? "42%" : "8%" }}
            className="pointer-events-none absolute -left-[7px] sm:left-[1px] z-20 -translate-y-1/2 transition-[top] duration-150 ease-out"
          >
            <div className="p-1 rounded-full bg-[#070709] border border-[#FF1E27] shadow-[0_0_16px_rgba(255,30,39,0.75)]">
              <OrigamiBirdSVG className="w-4 h-4" />
            </div>
          </div>

          <div className="space-y-6 perspective-1400">
            {timeline.phases.map((phase) => {
              const status = getPhaseStatus(phase, effectiveNowMs);
              const isCompleted = status === "completed";
              const isActive = status === "active";
              const isVaultOpen = phase.id === "phase-2";
              const isCodeFreeze = phase.id === "phase-5";
              const isVaultPayout = phase.id === "phase-6";

              return (
                <div key={phase.id} className="js-reveal-card relative" style={{ transformStyle: "preserve-3d" }}>
                  {/* Timeline node marker */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[22px] sm:-left-[30px] top-6 w-4 h-4 rounded-[2px] border-2 flex items-center justify-center ${
                      isActive
                        ? "bg-[#E50914] border-[#FFFFFF] scale-110"
                        : isCompleted
                        ? "bg-[#E50914] border-[#E50914]"
                        : "bg-[#0B0B0D] border-[#E50914]"
                    }`}
                  />

                  <article
                    onMouseEnter={
                      isVaultPayout
                        ? (e) => triggerBurstFromEvent(e, 14, true)
                        : undefined
                    }
                    className={`js-timeline-plate rounded-[2px] p-6 transition-all border-2 border-l-4 border-l-[#E50914] group relative overflow-hidden bg-[#0B0B0D] ${
                      isActive
                        ? "border-[#E50914] shadow-[6px_6px_0px_#E50914]"
                        : "border-[#222226] hover:border-[#E50914] hover:shadow-[6px_6px_0px_#E50914]"
                    }`}
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    {/* Phase 05: Crimson laser lockdown bar sweep */}
                    {isCodeFreeze && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-[#E50914] opacity-70 group-hover:opacity-100 transition-opacity"
                      />
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="js-timeline-badge px-2.5 py-1 rounded-[2px] bg-[#050505] border border-[#222226] font-mono text-xs font-bold text-[#E50914] transition-colors duration-200">
                          {phase.phase}
                        </span>
                        <span className="font-mono text-xs text-[#D4D4D8]">
                          {phase.dateLabel}
                        </span>

                        {/* Phase-specific micro-icons */}
                        {isVaultOpen && (
                          <Cog className="w-4 h-4 text-[#D4D4D8] group-hover:rotate-180 transition-transform duration-700" />
                        )}
                        {isCodeFreeze && (
                          <ShieldAlert className="w-4 h-4 text-[#FF1E27] group-hover:animate-pulse" />
                        )}
                        {isVaultPayout && (
                          <Coins className="w-4 h-4 text-[#F59E0B] group-hover:scale-125 transition-transform" />
                        )}
                      </div>

                      {/* Automatic status badge */}
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-mono text-[11px] uppercase tracking-wider border ${
                          isActive
                            ? "bg-[#E50914] border-[#FF1E27] text-white"
                            : isCompleted
                            ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-300"
                            : "bg-[#070709] border-white/15 text-[#A1A1AA]"
                        }`}
                      >
                        {isActive && <CircleDot className="w-3 h-3 animate-pulse" />}
                        {isCompleted && <CheckCircle2 className="w-3 h-3" />}
                        {isActive ? "Active Now" : isCompleted ? "Completed" : "Scheduled"}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl uppercase tracking-wide text-[#F8FAFC] mb-2">
                      {phase.title}
                    </h3>

                    <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed mb-4">
                      {phase.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-5 font-mono text-xs text-[#D4D4D8]">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-[#FF1E27]" />
                        {phase.displayTime}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#FF1E27]" />
                        {phase.location}
                      </span>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
