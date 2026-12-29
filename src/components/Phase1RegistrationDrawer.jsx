import React, { useEffect, useState } from "react";
import { X, ShieldCheck, ArrowRight } from "lucide-react";
import { eventData } from "../data/eventData";

export default function Phase1RegistrationDrawer({
  isOpen,
  onClose,
  preselectedDomain = "",
}) {
  const domainTitles = (eventData.domains?.items || []).map((d) => d.title);

  const [selectedDomain, setSelectedDomain] = useState(
    preselectedDomain || domainTitles[0] || ""
  );

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[130] flex justify-end bg-black/80"
      role="dialog"
      aria-modal="true"
      aria-label="Phase 1 Crew Enlistment"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl h-full bg-[#0B0B0D] border-l-2 border-[#E50914] text-[#F8FAFC] overflow-y-auto p-6 sm:p-8"
        style={{ boxShadow: "-8px 0px 0px #111114" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b-2 border-[#26262C] pb-5">
          <div>
            <span className="inline-flex items-center gap-2 bg-[#E50914] text-white font-mono text-[10px] font-bold uppercase tracking-[0.2em] px-2.5 py-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              PHASE 1 // FREE CREW ENLISTMENT
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-black uppercase tracking-tight text-white mt-3">
              Register 4-Member Crew
            </h3>
            <p className="font-mono text-[11px] text-[#A1A1AA] uppercase tracking-[0.14em] mt-1">
              INTER-COLLEGE UNDERGRADUATE TEAMS • FIXED 4 OPERATIVES • ₹0 FEE
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close registration drawer"
            className="p-2 bg-[#111114] border-2 border-[#26262C] text-[#A1A1AA] hover:text-white hover:border-[#E50914] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-6 space-y-6">
          <div className="bg-[#111114] border-2 border-[#26262C] p-5">
            <label
              htmlFor="selected-domain"
              className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#A1A1AA] mb-1.5"
            >
              SELECTED DOMAIN
            </label>
            <select
              id="selected-domain"
              value={selectedDomain}
              onChange={(e) => setSelectedDomain(e.target.value)}
              className="w-full bg-[#070709] border-2 border-[#26262C] focus:border-[#E50914] outline-none px-3 py-2.5 text-sm text-white"
            >
              {domainTitles.map((title) => (
                <option key={title} value={title}>
                  {title}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {["4-member inter-college crew", "College ID for every operative", "Phase 1 is free & 100% online", "Final venue details for Phase 2"].map((item) => (
              <div key={item} className="border border-[#26262C] bg-[#111114] p-4 font-mono text-[11px] uppercase tracking-[0.12em] text-[#D4D4D8]">
                {item}
              </div>
            ))}
          </div>

          <div className="bg-[#070709] border-2 border-[#26262C] p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#22C55E]">
                CONTINUE TO OFFICIAL REGISTRATION
              </p>
              <p className="font-mono text-[10px] text-[#A1A1AA] uppercase tracking-[0.12em] mt-0.5">
                Submit crew details only through the official portal.
              </p>
            </div>
            <a
              href={eventData.eventMeta.registrationUrl}
              target={eventData.eventMeta.openRegistrationInNewTab ? "_blank" : undefined}
              rel={eventData.eventMeta.openRegistrationInNewTab ? "noreferrer" : undefined}
              className="px-6 py-3.5 bg-[#E50914] text-white font-mono text-xs font-bold uppercase tracking-[0.16em] border-2 border-[#E50914] hover:bg-[#c80812] transition-all inline-flex items-center justify-center gap-2"
            >
              <span>OPEN REGISTRATION</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
