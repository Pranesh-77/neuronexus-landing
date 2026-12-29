import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import {
  Phone,
  Mail,
  ArrowUpRight,
  X,
  Copy,
  Check,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import { eventData } from "../data/eventData";
import {
  animateKineticSectionHeader,
  attach3DCursorTilt,
} from "../utils/heistMotion";
import { playTacticalClick } from "../utils/soundEngine";

function StudentCoordinatorCard({ person, onSelect }) {
  const cardRef = useRef(null);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return undefined;
    return attach3DCursorTilt(el, {
      maxRotateX: 5,
      maxRotateY: 6,
      liftZ: 14,
      duration: 0.4,
    });
  }, []);

  return (
    <button
      ref={cardRef}
      type="button"
      onClick={() => {
        playTacticalClick();
        onSelect(person);
      }}
      className="group w-full text-left rounded-[2px] bg-[#0D0D10] border-2 border-[#26262C] hover:border-[#E50914] p-6 transition-[border-color,box-shadow] duration-200 hover:shadow-[5px_5px_0px_#E50914] cursor-pointer"
      style={{ transformStyle: "preserve-3d" }}
    >
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#E50914]">
          {person.role || "STUDENT COORDINATOR"}
        </span>
        <span className="w-2 h-2 bg-[#26262C] group-hover:bg-[#E50914] transition-colors" aria-hidden="true" />
      </div>

      <h3 className="font-display text-2xl font-black uppercase tracking-tight text-[#FFFFFF]">
        {person.name}
      </h3>

      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#A1A1AA] mt-1">
        Know-I Club • CSE, SVCE
      </p>

      <div className="mt-5 pt-4 border-t border-[#26262C] flex items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2 font-mono text-xs text-[#F4F4F5]">
          <Phone className="w-3.5 h-3.5 text-[#E50914]" />
          <span>{person.phone}</span>
        </span>

        <span className="inline-flex items-center gap-1 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#E50914] group-hover:text-white transition-colors">
          <span>CONNECT / QUICK BRIEF</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </span>
      </div>
    </button>
  );
}

export default function ContactSection() {
  const { contacts, eventMeta } = eventData;
  const studentCoordinators =
    contacts?.studentCoordinators || contacts?.students || [];

  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const [selectedPerson, setSelectedPerson] = useState(null);
  const [copied, setCopied] = useState(false);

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

  useEffect(() => {
    if (!selectedPerson) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedPerson(null);
        setCopied(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedPerson]);

  const handleCopyPhone = (phone) => {
    navigator.clipboard?.writeText(phone).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const cleanDigits = (phone) => String(phone || "").replace(/[^\d]/g, "");

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative border-t-2 border-[#26262C] bg-[#050505] py-20 sm:py-28 px-4 sm:px-6 lg:px-8 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div
          ref={headerRef}
          className="mb-12 border-b-2 border-[#26262C] pb-6 flex flex-col md:flex-row md:items-end md:justify-between gap-4"
        >
          <div>
            <p className="kinetic-subtext font-mono text-xs uppercase tracking-[0.24em] text-[#E50914] mb-2">
              {contacts?.eyebrow || "DOSSIER 09 // DIRECT COMMAND"}
            </p>
            <div className="overflow-hidden">
              <h2 className="kinetic-line font-display text-3xl sm:text-5xl font-black uppercase tracking-[-0.03em] text-[#FFFFFF]">
                Student Coordinators
              </h2>
            </div>
            <div className="crimson-laser-line mt-3 h-[2px] w-28 bg-[#E50914]" />
          </div>
          <p className="kinetic-subtext text-sm sm:text-base text-[#D4D4D8] leading-[1.6] max-w-xl">
            {contacts?.subheading ||
              "Direct student command line for inter-college crew queries, Phase 1 registration, and sprint logistics."}
          </p>
        </div>

        {/* Student Coordinators Grid (2- or 3-Column) */}
        <div
          className={`grid grid-cols-1 md:grid-cols-2 ${
            studentCoordinators.length === 2 ? "lg:grid-cols-2" : "lg:grid-cols-3"
          } gap-6 perspective-1400`}
        >
          {studentCoordinators.map((person) => (
            <StudentCoordinatorCard
              key={`${person.name}-${person.phone}`}
              person={person}
              onSelect={(p) => {
                setCopied(false);
                setSelectedPerson(p);
              }}
            />
          ))}
        </div>
      </div>

      {/* Coordinator Direct Channel Pop-Up Modal (Solid Matte-Black, Zero Backdrop-Blur) */}
      {selectedPerson && (
        <div
          className="fixed inset-0 z-[130] bg-black/85 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Coordinator Direct Channel"
          onClick={() => setSelectedPerson(null)}
        >
          <div
            className="w-full max-w-md bg-[#0B0B0D] border-2 border-[#E50914] rounded-[2px] p-6 sm:p-7"
            style={{ boxShadow: "6px 6px 0px #E50914" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#26262C]">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#E50914]">
                DIRECT CHANNEL // {selectedPerson.role || "COORDINATOR"}
              </span>
              <button
                type="button"
                onClick={() => setSelectedPerson(null)}
                className="p-1.5 bg-[#141418] border border-[#26262C] text-[#D4D4D8] hover:border-[#E50914] hover:text-white cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-5">
              <h3 className="font-display text-2xl sm:text-3xl font-black uppercase text-[#FFFFFF]">
                {selectedPerson.name}
              </h3>
              <div className="mt-2 inline-flex items-center gap-2 px-2.5 py-1 bg-[#141418] border border-[#26262C] rounded-[2px] font-mono text-[10px] uppercase tracking-[0.16em] text-[#D4D4D8]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#E50914]" />
                <span>Know-I Club • Dept. of CSE, SVCE</span>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={`tel:${selectedPerson.phone.replace(/\s+/g, "")}`}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-[2px] bg-[#E50914] hover:bg-[#FF1E27] text-white font-mono text-xs font-bold uppercase tracking-wider border border-[#E50914]"
              >
                <Phone className="w-4 h-4" />
                <span>CALL NOW</span>
              </a>

              <a
                href={`https://wa.me/${cleanDigits(selectedPerson.phone)}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-[2px] bg-[#141418] hover:border-[#E50914] text-[#F4F4F5] font-mono text-xs font-bold uppercase tracking-wider border border-[#26262C]"
              >
                <MessageCircle className="w-4 h-4 text-[#E50914]" />
                <span>WHATSAPP</span>
              </a>

              <button
                type="button"
                onClick={() => handleCopyPhone(selectedPerson.phone)}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-[2px] bg-[#141418] hover:border-[#E50914] text-[#F4F4F5] font-mono text-xs font-bold uppercase tracking-wider border border-[#26262C] cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#22C55E]" />
                    <span className="text-[#22C55E]">COPIED ✓</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#E50914]" />
                    <span>COPY PHONE</span>
                  </>
                )}
              </button>

              <a
                href={`mailto:${selectedPerson.email || eventMeta.contactEmail}`}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-[2px] bg-[#141418] hover:border-[#E50914] text-[#F4F4F5] font-mono text-xs font-bold uppercase tracking-wider border border-[#26262C]"
              >
                <Mail className="w-4 h-4 text-[#E50914]" />
                <span>EMAIL</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
