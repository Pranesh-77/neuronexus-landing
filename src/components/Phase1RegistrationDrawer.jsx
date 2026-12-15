import React, { useEffect, useState } from "react";
import { X, ShieldCheck, CheckCircle2, ArrowRight } from "lucide-react";
import { eventData } from "../data/eventData";

const EMPTY_OPERATIVE = {
  fullName: "",
  registerNumber: "",
  deptYear: "",
  email: "",
  phone: "",
};

export default function Phase1RegistrationDrawer({
  isOpen,
  onClose,
  preselectedDomain = "",
}) {
  const domainTitles = (eventData.domains?.items || []).map((d) => d.title);

  const [crewName, setCrewName] = useState("");
  const [selectedDomain, setSelectedDomain] = useState(
    preselectedDomain || domainTitles[0] || ""
  );
  const [operatives, setOperatives] = useState([
    { ...EMPTY_OPERATIVE },
    { ...EMPTY_OPERATIVE },
    { ...EMPTY_OPERATIVE },
    { ...EMPTY_OPERATIVE },
  ]);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedDomain) {
      setSelectedDomain(preselectedDomain);
    }
  }, [preselectedDomain]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const updateOperative = (index, field, value) => {
    setOperatives((prev) =>
      prev.map((op, idx) => (idx === index ? { ...op, [field]: value } : op))
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    onClose();
  };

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
              Register 4-Member SVCE Crew
            </h3>
            <p className="font-mono text-[11px] text-[#A1A1AA] uppercase tracking-[0.14em] mt-1">
              SVCE UNDERGRADUATE STUDENTS ONLY • FIXED 4 OPERATIVES • ₹0 FEE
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

        {submitted ? (
          <div className="mt-8 bg-[#111114] border-2 border-[#22C55E] p-8 text-center">
            <CheckCircle2 className="w-12 h-12 text-[#22C55E] mx-auto mb-4" />
            <h4 className="font-display text-2xl font-black uppercase text-white mb-2">
              Phase 1 Dossier Logged
            </h4>
            <p className="text-sm text-[#A1A1AA] max-w-md mx-auto mb-6">
              Crew <strong className="text-white">{crewName || "UNIT"}</strong> has been queued for{" "}
              <strong className="text-[#E50914]">{selectedDomain}</strong>. Organizers will notify shortlisted crews for Phase 2 pass activation.
            </p>
            <button
              type="button"
              onClick={handleResetAndClose}
              className="px-6 py-3 bg-[#E50914] text-white font-mono text-xs font-bold uppercase tracking-[0.16em] border-2 border-[#E50914] cursor-pointer"
            >
              RETURN TO VAULT
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-6">
            {/* Crew & Domain */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#111114] border-2 border-[#26262C] p-5">
              <div>
                <label className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#A1A1AA] mb-1.5">
                  CREW / SQUAD NAME *
                </label>
                <input
                  type="text"
                  required
                  value={crewName}
                  onChange={(e) => setCrewName(e.target.value)}
                  placeholder="e.g. PROTOCOL_ZERO"
                  className="w-full bg-[#070709] border-2 border-[#26262C] focus:border-[#E50914] outline-none px-3 py-2.5 text-sm text-white"
                />
              </div>
              <div>
                <label className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#A1A1AA] mb-1.5">
                  SELECTED DOMAIN *
                </label>
                <select
                  required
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
            </div>

            {/* 4 SVCE Operative Slots */}
            <div className="space-y-4">
              {operatives.map((op, idx) => (
                <div
                  key={idx}
                  className="bg-[#111114] border-2 border-[#26262C] border-l-4 border-l-[#E50914] p-4 sm:p-5"
                >
                  <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#E50914] mb-3">
                    OPERATIVE 0{idx + 1} {idx === 0 ? "// CREW LEAD" : "// SVCE MEMBER"}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      required
                      value={op.fullName}
                      onChange={(e) => updateOperative(idx, "fullName", e.target.value)}
                      placeholder="Full Name *"
                      className="bg-[#070709] border border-[#26262C] focus:border-[#E50914] outline-none px-3 py-2 text-xs sm:text-sm text-white"
                    />
                    <input
                      type="text"
                      required
                      value={op.registerNumber}
                      onChange={(e) =>
                        updateOperative(idx, "registerNumber", e.target.value)
                      }
                      placeholder="SVCE Register Number *"
                      className="bg-[#070709] border border-[#26262C] focus:border-[#E50914] outline-none px-3 py-2 text-xs sm:text-sm text-white"
                    />
                    <input
                      type="text"
                      required
                      value={op.deptYear}
                      onChange={(e) => updateOperative(idx, "deptYear", e.target.value)}
                      placeholder="Dept / Year (e.g. CSE / III) *"
                      className="bg-[#070709] border border-[#26262C] focus:border-[#E50914] outline-none px-3 py-2 text-xs sm:text-sm text-white"
                    />
                    <input
                      type="email"
                      required
                      value={op.email}
                      onChange={(e) => updateOperative(idx, "email", e.target.value)}
                      placeholder="@svce.ac.in Email *"
                      className="bg-[#070709] border border-[#26262C] focus:border-[#E50914] outline-none px-3 py-2 text-xs sm:text-sm text-white"
                    />
                    <input
                      type="tel"
                      required
                      value={op.phone}
                      onChange={(e) => updateOperative(idx, "phone", e.target.value)}
                      placeholder="Phone Number *"
                      className="sm:col-span-2 bg-[#070709] border border-[#26262C] focus:border-[#E50914] outline-none px-3 py-2 text-xs sm:text-sm text-white"
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Confirmation Bar */}
            <div className="bg-[#070709] border-2 border-[#26262C] p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#22C55E]">
                  ₹0.00 — PHASE 1 FREE SUBMISSION
                </p>
                <p className="font-mono text-[10px] text-[#A1A1AA] uppercase tracking-[0.12em] mt-0.5">
                  Organiser shortlisting precedes Phase 2 pass activation.
                </p>
              </div>
              <button
                type="submit"
                className="px-6 py-3.5 bg-[#E50914] text-white font-mono text-xs font-bold uppercase tracking-[0.16em] border-2 border-[#E50914] hover:bg-[#c80812] active:translate-x-[3px] active:translate-y-[3px] transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
                style={{ boxShadow: "4px 4px 0px #26262C" }}
              >
                <span>SUBMIT CREW DOSSIER</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
