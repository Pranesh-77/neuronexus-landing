import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, ShieldCheck, Users, GitCommitHorizontal, Lock, Terminal, ChevronDown } from "lucide-react";
import {
  animateKineticSectionHeader,
  attach3DCursorTilt,
  prefersReducedMotion,
} from "../utils/heistMotion";

gsap.registerPlugin(ScrollTrigger);

const TILT_TILES = [
  {
    code: "03 // ZERO PRE-BUILT VAULTS",
    title: "Fresh Code Only",
    body: "All repositories must be initialized at 09:00 AM when the 8-hour sprint begins. Pre-built projects or recycled templates result in immediate disqualification.",
    auditDetail: "AUDIT PROTOCOL: Repo creation timestamp & initial commit hash verified at 09:00 AM.",
    icon: Terminal,
  },
  {
    code: "04 // HOURLY GIT AUDITS",
    title: "Verified Commit Trail",
    body: "Organizers and mentors run periodic Git commit checks and live progress audits. Every crew must push verifiable commits throughout the 8-hour window.",
    auditDetail: "AUDIT PROTOCOL: Minimum 1 verifiable commit per 90-minute sprint block.",
    icon: GitCommitHorizontal,
  },
  {
    code: "05 // 8-HOUR CODE LOCKDOWN",
    title: "Hard Freeze at 05:00 PM",
    body: "At 05:00 PM sharp, repository access locks. Crews pitch their working prototype live to the judging panel immediately after code freeze.",
    auditDetail: "AUDIT PROTOCOL: Branch protection & SHA-256 final commit lock at 17:00 IST.",
    icon: Lock,
  },
];

function TiltSteelPlate({ tile, idx }) {
  const cardRef = useRef(null);
  const detailRef = useRef(null);
  const [expanded, setExpanded] = useState(false);
  const Icon = tile.icon;

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return undefined;
    return attach3DCursorTilt(el, { maxRotateX: 4, maxRotateY: 4, liftZ: 18 });
  }, []);

  useEffect(() => {
    const detail = detailRef.current;
    if (!detail) return;
    if (expanded) {
      gsap.fromTo(
        detail,
        { height: 0, opacity: 0 },
        { height: "auto", opacity: 1, duration: 0.35, ease: "power3.out" }
      );
    } else {
      gsap.to(detail, { height: 0, opacity: 0, duration: 0.25, ease: "power2.in" });
    }
  }, [expanded]);

  return (
    <button
      type="button"
      ref={cardRef}
      onClick={() => setExpanded((prev) => !prev)}
      aria-expanded={expanded}
      data-flip-dir={idx % 2 === 0 ? "left" : "right"}
      className="rule-flip-card w-full text-left relative bg-[#111114] border-2 border-[#26262C] p-6 transition-[border-color,box-shadow] duration-200 hover:border-[#E50914] cursor-pointer"
      style={{
        transformStyle: "preserve-3d",
        boxShadow: "4px 4px 0px #E50914",
      }}
    >
      <div className="flex items-center justify-between mb-4">
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E50914] font-bold">
          {tile.code}
        </span>
        <div className="flex items-center gap-2">
          <Icon className="w-4 h-4 text-[#A1A1AA]" />
          <ChevronDown
            className={`w-3.5 h-3.5 text-[#E50914] transition-transform duration-200 ${
              expanded ? "rotate-180" : ""
            }`}
          />
        </div>
      </div>
      <h3 className="font-display text-xl font-black uppercase text-white mb-2">
        {tile.title}
      </h3>
      <p className="text-sm text-[#D4D4D8] leading-[1.6]">{tile.body}</p>
      <div ref={detailRef} className="overflow-hidden h-0 opacity-0">
        <div className="mt-4 pt-3 border-t border-[#26262C] font-mono text-[11px] text-[#E50914] tracking-wider">
          {tile.auditDetail}
        </div>
      </div>
    </button>
  );
}

export default function RulesSection({ onOpenRegister }) {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const gridRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      animateKineticSectionHeader({
        root: headerRef.current,
        trigger: headerRef.current,
      });

      const cards = Array.from(
        gridRef.current?.querySelectorAll(".rule-flip-card") || []
      );
      if (cards.length && !prefersReducedMotion()) {
        cards.forEach((card, i) => {
          const dir = card.dataset.flipDir || (i % 2 === 0 ? "left" : "right");
          const startRotY = dir === "left" ? -20 : 20;
          gsap.fromTo(
            card,
            {
              rotateY: startRotY,
              z: -60,
              opacity: 0.25,
              transformPerspective: 1200,
            },
            {
              rotateY: 0,
              z: 0,
              opacity: 1,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top 92%",
                end: "top 55%",
                scrub: 0.6,
              },
            }
          );
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="rules"
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-t-2 border-[#26262C]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div ref={headerRef} className="mb-12 border-b-2 border-[#26262C] pb-6">
          <p className="kinetic-subtext font-mono text-xs uppercase tracking-[0.24em] text-[#E50914] mb-2">
            DOSSIER 03 // NON-NEGOTIABLE HEIST PROTOCOLS
          </p>
          <div className="overflow-hidden">
            <h2 className="kinetic-line font-display text-3xl sm:text-5xl font-black uppercase tracking-[-0.03em] text-white">
              Rules &amp; Operational Directives
            </h2>
          </div>
          <div className="crimson-laser-line mt-3 h-[2px] w-28 bg-[#E50914]" />
        </div>

        {/* Asymmetrical Brutalist Bento */}
        <div ref={gridRef} className="perspective-1400">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10">
            {/* Tile 01: Solid #E50914 Crimson Steel Plate */}
            <div
              data-flip-dir="left"
              className="rule-flip-card lg:col-span-7 relative bg-[#E50914] border-2 border-[#26262C] p-7 sm:p-8 text-white overflow-hidden"
              style={{ boxShadow: "6px 6px 0px #18181D" }}
            >
            <div className="flex items-center justify-between mb-4">
              <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] bg-[#0B0B0D] text-white px-2.5 py-1">
                01 // ELIGIBILITY — INTER-COLLEGE UNDERGRADUATES
              </span>
              <ShieldCheck className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-black uppercase tracking-tight mb-3">
              Open Inter-College Eligibility
            </h3>
            <p className="text-sm sm:text-base text-white/95 max-w-xl leading-relaxed">
              Open to undergraduate students from any recognized college or engineering institution. Valid college student ID card is mandatory at on-campus check-in.
            </p>

            {/* Angled Ink-Stamp Seal */}
            <div
              className="mt-6 inline-block border-2 border-white px-3 py-1 font-mono text-[11px] font-black uppercase tracking-[0.22em] -rotate-3"
              aria-hidden="true"
            >
              VERIFIED // INTER-COLLEGE OPEN
            </div>
          </div>

          {/* Tile 02: Solid #0D0D10 Obsidian Plate with #E50914 border */}
          <div
            className="lg:col-span-5 relative bg-[#0D0D10] border-2 border-[#E50914] p-7 sm:p-8 text-white flex flex-col justify-between"
            style={{ boxShadow: "6px 6px 0px #E50914" }}
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#E50914]">
                  02 // CREW SIZE
                </span>
                <Users className="w-6 h-6 text-[#E50914]" />
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-black uppercase tracking-tight mb-3">
                4 Operatives Per Crew (Fixed)
              </h3>
              <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
                Every squad must consist of exactly <strong className="text-white">4 undergraduate members</strong> from any college. Solo entries, duos, or 5-member squads are not permitted.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-[#26262C] font-mono text-xs uppercase tracking-[0.18em] text-[#E50914]">
              FIXED ROSTER // 4 / 4 SLOTS REQUIRED
            </div>
          </div>
        </div>

        {/* Tiles 03-05: Solid Carbon Steel Plates with gsap.quickTo 3D Tilt */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12" style={{ perspective: "1000px" }}>
          {TILT_TILES.map((tile, idx) => (
            <TiltSteelPlate key={tile.code} tile={tile} idx={idx} />
          ))}
        </div>
        </div>

        {/* Bottom Full-Width Split Dossier */}
        <div
          className="relative border-2 border-[#26262C] grid grid-cols-1 lg:grid-cols-2"
          style={{ boxShadow: "6px 6px 0px #E50914" }}
        >
          {/* Left Half: Solid #0B0B0D */}
          <div className="bg-[#0B0B0D] p-7 sm:p-10 border-b-2 lg:border-b-0 lg:border-r-2 border-[#26262C]">
            <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#E50914]">
              PHASE 1 // ONLINE SCREENING — FREE
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-black uppercase text-white mt-2 mb-3">
              ₹0 Registration &amp; Online Blueprint
            </h3>
            <p className="text-sm text-[#A1A1AA] leading-relaxed">
              Phase 1 is a completely free online screening round. Submit your 4-member crew roster and problem domain blueprint online—organizers evaluate all entries and shortlist top crews for Phase 2.
            </p>
          </div>

          {/* Right Half: Solid #E50914 */}
          <div className="bg-[#E50914] p-7 sm:p-10 text-white flex flex-col justify-between">
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] bg-[#0B0B0D] text-white px-2.5 py-1">
                PHASE 2 // SHORTLISTING &amp; VAULT ACCESS
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-black uppercase mt-3 mb-3">
                Shortlisted Crew Pass Activation
              </h3>
              <p className="text-sm text-white/95 leading-relaxed">
                Shortlisted crews activate their Phase 2 pass to unlock on-campus lab access for the 8-hour live sprint. Phase 2 venue will be announced.
              </p>
            </div>

            <div className="mt-6">
              <button
                type="button"
                onClick={() => onOpenRegister && onOpenRegister("")}
                className="inline-flex items-center gap-2 bg-[#0B0B0D] text-white font-mono text-xs sm:text-sm font-bold uppercase tracking-[0.16em] px-6 py-3.5 border-2 border-white hover:bg-[#111114] active:translate-x-[4px] active:translate-y-[4px] transition-transform cursor-pointer"
                style={{ boxShadow: "4px 4px 0px #000000" }}
              >
                <span>REGISTER CREW (PHASE 1 — FREE)</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
