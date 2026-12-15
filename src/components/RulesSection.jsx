import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowUpRight, ShieldCheck, Users, GitCommitHorizontal, Lock, Terminal } from "lucide-react";

const TILT_TILES = [
  {
    code: "03 // ZERO PRE-BUILT VAULTS",
    title: "Fresh Code Only",
    body: "All repositories must be initialized at 09:00 AM when the 8-hour sprint begins. Pre-built projects or recycled templates result in immediate disqualification.",
    icon: Terminal,
  },
  {
    code: "04 // HOURLY GIT AUDITS",
    title: "Verified Commit Trail",
    body: "Organizers and mentors run periodic Git commit checks and live progress audits. Every crew must push verifiable commits throughout the 8-hour window.",
    icon: GitCommitHorizontal,
  },
  {
    code: "05 // 8-HOUR CODE LOCKDOWN",
    title: "Hard Freeze at 05:00 PM",
    body: "At 05:00 PM sharp, repository access locks. Crews pitch their working prototype live to the judging panel immediately after code freeze.",
    icon: Lock,
  },
];

function TiltSteelPlate({ tile }) {
  const cardRef = useRef(null);
  const Icon = tile.icon;

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return undefined;

    const rotX = gsap.quickTo(el, "rotationX", { duration: 0.35, ease: "power3.out" });
    const rotY = gsap.quickTo(el, "rotationY", { duration: 0.35, ease: "power3.out" });

    const onMove = (e) => {
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      rotX(-py * 8);
      rotY(px * 8);
    };

    const onLeave = () => {
      rotX(0);
      rotY(0);
    };

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={cardRef}
      className="relative bg-[#111114] border-2 border-[#26262C] p-6 transition-shadow duration-150 hover:border-[#E50914]"
      style={{
        transformStyle: "preserve-3d",
        boxShadow: "6px 6px 0px #E50914",
      }}
    >
      <div className="flex items-center justify-between mb-4">
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E50914] font-bold">
          {tile.code}
        </span>
        <Icon className="w-4 h-4 text-[#A1A1AA]" />
      </div>
      <h3 className="font-display text-xl font-black uppercase text-white mb-2">
        {tile.title}
      </h3>
      <p className="text-sm text-[#A1A1AA] leading-relaxed">{tile.body}</p>
    </div>
  );
}

export default function RulesSection({ onOpenRegister }) {
  return (
    <section id="rules" className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-t-2 border-[#26262C]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12 border-b-2 border-[#26262C] pb-6">
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#E50914] mb-2">
            DOSSIER 03 // NON-NEGOTIABLE HEIST PROTOCOLS
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-black uppercase tracking-tight text-white">
            Rules &amp; Operational Directives
          </h2>
        </div>

        {/* Asymmetrical Brutalist Bento */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10">
          {/* Tile 01: Solid #E50914 Crimson Steel Plate */}
          <div
            className="lg:col-span-7 relative bg-[#E50914] border-2 border-[#26262C] p-7 sm:p-8 text-white overflow-hidden"
            style={{ boxShadow: "6px 6px 0px #18181D" }}
          >
            <div className="flex items-center justify-between mb-4">
              <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] bg-[#0B0B0D] text-white px-2.5 py-1">
                01 // ELIGIBILITY — STRICTLY SVCE STUDENTS ONLY
              </span>
              <ShieldCheck className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-black uppercase tracking-tight mb-3">
              SVCE Undergraduate Exclusivity
            </h3>
            <p className="text-sm sm:text-base text-white/95 max-w-xl leading-relaxed">
              Valid Sri Venkateswara College of Engineering (SVCE) student ID card is mandatory at check-in. Inter-college participants are strictly prohibited.
            </p>

            {/* Angled Ink-Stamp Seal */}
            <div
              className="mt-6 inline-block border-2 border-white px-3 py-1 font-mono text-[11px] font-black uppercase tracking-[0.22em] -rotate-3"
              aria-hidden="true"
            >
              VERIFIED // SVCE CAMPUS ONLY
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
                Every squad must consist of exactly <strong className="text-white">4 SVCE undergraduate members</strong>. Solo entries, duos, or 5-member squads are not permitted.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-[#26262C] font-mono text-xs uppercase tracking-[0.18em] text-[#E50914]">
              FIXED ROSTER // 4 / 4 SLOTS REQUIRED
            </div>
          </div>
        </div>

        {/* Tiles 03-05: Solid Carbon Steel Plates with gsap.quickTo 3D Tilt */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12" style={{ perspective: "1000px" }}>
          {TILT_TILES.map((tile) => (
            <TiltSteelPlate key={tile.code} tile={tile} />
          ))}
        </div>

        {/* Bottom Full-Width Split Dossier */}
        <div
          className="relative border-2 border-[#26262C] grid grid-cols-1 lg:grid-cols-2"
          style={{ boxShadow: "6px 6px 0px #E50914" }}
        >
          {/* Left Half: Solid #0B0B0D */}
          <div className="bg-[#0B0B0D] p-7 sm:p-10 border-b-2 lg:border-b-0 lg:border-r-2 border-[#26262C]">
            <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#E50914]">
              PHASE 1 // INITIAL ENTRY — FREE
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-black uppercase text-white mt-2 mb-3">
              ₹0 Registration &amp; Idea Blueprint
            </h3>
            <p className="text-sm text-[#A1A1AA] leading-relaxed">
              Submit your 4-member SVCE crew roster and problem domain blueprint at zero cost. Organizers evaluate all submissions and shortlist top crews.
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
                Shortlisted crews activate their Phase 2 pass to unlock on-campus lab access for the 8-hour live sprint at SVCE.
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
