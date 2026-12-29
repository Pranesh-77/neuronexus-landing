import React, { useEffect } from "react";
import { X, ShieldAlert, ArrowRight, CheckSquare } from "lucide-react";

export default function DomainBlueprintDrawer({
  domain,
  isOpen,
  onClose,
  onLockAndRegister,
}) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !domain) return null;

  const rubric = domain.rubric || [
    "Technical Architecture & Real-Time Execution (35%)",
    "Problem-Solution Fit & SVCE Campus/Industry Impact (25%)",
    "Code Quality, Live Demo Stability & Git Audit Trail (25%)",
    "Pitch Clarity & Security/Edge-Case Handling (15%)",
  ];

  return (
    <div
      className="fixed inset-0 z-[120] flex justify-end bg-black/80"
      role="dialog"
      aria-modal="true"
      aria-label={`Classified Blueprint: ${domain.title}`}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl h-full bg-[#0B0B0D] border-l-2 border-[#E50914] text-[#F8FAFC] flex flex-col justify-between overflow-y-auto p-6 sm:p-8"
        style={{ boxShadow: "-8px 0px 0px #111114" }}
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          {/* Top Bar */}
          <div className="flex items-start justify-between gap-4 border-b-2 border-[#26262C] pb-5">
            <div>
              <span className="inline-flex items-center gap-2 bg-[#E50914] text-white font-mono text-[10px] font-bold uppercase tracking-[0.2em] px-2.5 py-1">
                <ShieldAlert className="w-3.5 h-3.5" />
                CLASSIFIED BLUEPRINT // {domain.codename || "TARGET"}
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-black uppercase tracking-tight text-white mt-3">
                {domain.title}
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close blueprint drawer"
              className="p-2 bg-[#111114] border-2 border-[#26262C] text-[#A1A1AA] hover:text-white hover:border-[#E50914] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Problem Statement Brief */}
          <div className="mt-6 bg-[#111114] border-2 border-[#26262C] border-l-4 border-l-[#E50914] p-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#E50914] mb-2">
              MISSION BRIEFING
            </p>
            <p className="text-sm sm:text-base text-[#E4E4E7] leading-relaxed">
              {domain.description || domain.summary}
            </p>
          </div>

          {/* Judging Rubric */}
          <div className="mt-6 bg-[#111114] border-2 border-[#26262C] p-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A1A1AA] mb-3">
              EVALUATION & JUDGING RUBRIC
            </p>
            <ul className="space-y-2.5">
              {rubric.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-[#D4D4D8]">
                  <CheckSquare className="w-4 h-4 text-[#E50914] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Rules Reminder */}
          <div className="mt-6 bg-[#070709] border border-[#26262C] p-4 font-mono text-[11px] text-[#A1A1AA] uppercase tracking-[0.12em]">
            ELIGIBILITY: INTER-COLLEGE UNDERGRADUATE TEAMS • CREW: FIXED 4 MEMBERS • PHASE 1 FEE: ₹0
          </div>
        </div>

        {/* Sticky Bottom CTA */}
        <div className="mt-8 pt-5 border-t-2 border-[#26262C]">
          <button
            type="button"
            onClick={() => onLockAndRegister(domain)}
            className="w-full py-4 px-6 bg-[#E50914] text-white font-mono text-xs sm:text-sm font-bold uppercase tracking-[0.16em] border-2 border-[#E50914] hover:bg-[#c80812] active:translate-x-[3px] active:translate-y-[3px] transition-all flex items-center justify-center gap-2 cursor-pointer"
            style={{ boxShadow: "5px 5px 0px #26262C" }}
          >
            <span>LOCK DOMAIN &amp; REGISTER CREW</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
