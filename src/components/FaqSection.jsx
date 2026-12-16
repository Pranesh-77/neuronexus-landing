import React, { useState, useMemo, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Search, Plus, HelpCircle, Shield } from "lucide-react";
import { eventData } from "../data/eventData";
import { animateKineticSectionHeader, prefersReducedMotion } from "../utils/heistMotion";
import { playTacticalClick } from "../utils/soundEngine";

gsap.registerPlugin(ScrollTrigger);

function FaqAccordionItem({ item, index, isOpen, onToggle }) {
  const panelRef = useRef(null);
  const innerRef = useRef(null);

  useEffect(() => {
    const panel = panelRef.current;
    const inner = innerRef.current;
    if (!panel || !inner) return;

    if (prefersReducedMotion()) {
      gsap.set(panel, { height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 });
      gsap.set(inner, { rotateX: 0, opacity: isOpen ? 1 : 0 });
      return;
    }

    if (isOpen) {
      gsap.set(panel, { height: "auto" });
      const targetH = panel.offsetHeight;
      gsap.fromTo(
        panel,
        { height: 0, opacity: 0 },
        { height: targetH, opacity: 1, duration: 0.38, ease: "power3.out" }
      );
      gsap.fromTo(
        inner,
        { rotateX: -15, opacity: 0, transformPerspective: 900, transformOrigin: "50% 0%" },
        { rotateX: 0, opacity: 1, duration: 0.42, ease: "power3.out", delay: 0.04 }
      );
    } else {
      gsap.to(panel, { height: 0, opacity: 0, duration: 0.28, ease: "power2.inOut" });
    }
  }, [isOpen]);

  const numLabel = String(index + 1).padStart(2, "0");

  return (
    <div
      className={`faq-dossier-strip group relative rounded-[2px] border border-[#26262C] bg-[#0B0B0D] transition-colors duration-200 ${
        isOpen ? "border-[#E50914]" : "hover:border-[#E50914]/70"
      }`}
    >
      {/* Left 4px solid crimson bar on hover / open */}
      <span
        aria-hidden="true"
        className={`absolute left-0 top-0 bottom-0 w-[4px] bg-[#E50914] transition-transform duration-200 origin-top ${
          isOpen ? "scale-y-100" : "scale-y-0 group-hover:scale-y-100"
        }`}
      />

      <button
        type="button"
        onClick={() => {
          playTacticalClick();
          onToggle(item.id);
        }}
        aria-expanded={isOpen}
        aria-controls={`faq-panel-${item.id}`}
        className="w-full px-5 sm:px-6 py-4.5 flex items-center justify-between gap-4 text-left cursor-pointer"
      >
        <div className="flex items-start sm:items-center gap-3.5 min-w-0">
          <span className="font-mono text-xs font-bold tracking-[0.18em] text-[#E50914] shrink-0 mt-0.5 sm:mt-0">
            {numLabel} //
          </span>
          <span className="font-sans font-semibold text-sm sm:text-base text-[#F4F4F5] group-hover:text-white group-hover:translate-x-[6px] transition-transform duration-200">
            {item.question}
          </span>
        </div>

        <span
          aria-hidden="true"
          className={`w-7 h-7 rounded-[2px] border flex items-center justify-center shrink-0 transition-all duration-300 ${
            isOpen
              ? "bg-[#E50914] border-[#E50914] text-white rotate-45"
              : "bg-[#111114] border-[#26262C] text-[#E50914] group-hover:rotate-90 group-hover:border-[#E50914]"
          }`}
        >
          <Plus className="w-4 h-4" />
        </span>
      </button>

      <div
        id={`faq-panel-${item.id}`}
        ref={panelRef}
        className="overflow-hidden"
        style={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
      >
        <div
          ref={innerRef}
          className="px-5 sm:px-6 pb-5 pt-3 border-t border-[#26262C] text-sm text-[#D4D4D8] leading-[1.65]"
        >
          {item.answer}
        </div>
      </div>
    </div>
  );
}

export default function FaqSection() {
  const { faqs } = eventData;
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [openId, setOpenId] = useState(faqs.items[0]?.id || null);

  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const listRef = useRef(null);
  const emblemRef = useRef(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(faqs.items.map((item) => item.category)));
    return ["All", ...unique];
  }, [faqs.items]);

  const filteredFaqs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return faqs.items.filter((item) => {
      const matchesCategory =
        selectedCategory === "All" || item.category === selectedCategory;
      const matchesQuery =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [faqs.items, query, selectedCategory]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const ctx = gsap.context(() => {
      animateKineticSectionHeader({
        root: headerRef.current,
        trigger: headerRef.current,
      });

      if (emblemRef.current && !prefersReducedMotion()) {
        gsap.to(emblemRef.current, {
          rotateY: 360,
          duration: 14,
          repeat: -1,
          ease: "none",
        });
      }

      const strips = Array.from(
        listRef.current?.querySelectorAll(".faq-dossier-strip") || []
      );
      if (strips.length && !prefersReducedMotion()) {
        gsap.fromTo(
          strips,
          { x: 32, rotateY: -8, opacity: 0, transformPerspective: 1100 },
          {
            x: 0,
            rotateY: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.06,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: listRef.current,
              start: "top 84%",
              once: true,
            },
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faqs"
      ref={sectionRef}
      className="relative border-t-2 border-[#26262C] bg-[#050505] py-20 sm:py-28 px-4 sm:px-6 lg:px-8 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column (35% Sticky Briefing Terminal) */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
            <div ref={headerRef} className="border-b border-[#26262C] pb-5">
              <p className="kinetic-subtext font-mono text-xs uppercase tracking-[0.24em] text-[#E50914] mb-2">
                DOSSIER 07 // CLASSIFIED BRIEFING
              </p>
              <div className="overflow-hidden">
                <h2 className="kinetic-line font-display text-3xl sm:text-4xl font-black uppercase tracking-[-0.03em] text-[#F4F4F5]">
                  {faqs.heading}
                </h2>
              </div>
              <div className="crimson-laser-line mt-3 h-[2px] w-24 bg-[#E50914]" />
            </div>

            {/* Live Search Input */}
            <div className="relative">
              <Search className="w-4 h-4 text-[#A1A1AA] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search intel (SVCE, crew, fee)..."
                aria-label="Search frequently asked questions"
                className="w-full pl-10 pr-4 py-2.5 rounded-[2px] bg-[#0B0B0D] border border-[#26262C] focus:border-[#E50914] focus:outline-none text-sm text-[#F4F4F5] placeholder:text-[#A1A1AA]/70 font-mono"
              />
            </div>

            {/* Category Filter Tabs */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    playTacticalClick();
                    setSelectedCategory(cat);
                  }}
                  className={`px-3 py-1.5 rounded-[2px] font-mono text-[11px] uppercase tracking-wider border transition-colors cursor-pointer ${
                    selectedCategory === cat
                      ? "bg-[#E50914] border-[#E50914] text-white"
                      : "bg-[#0B0B0D] border-[#26262C] text-[#A1A1AA] hover:border-[#E50914] hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* 3D Rotating Wireframe Security Clearance Emblem */}
            <div className="bg-[#0B0B0D] border border-[#26262C] rounded-[2px] p-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 bg-[#111114] border border-[#E50914]/50 rounded-[2px] flex items-center justify-center"
                  style={{ perspective: "600px" }}
                >
                  <div ref={emblemRef} style={{ transformStyle: "preserve-3d" }}>
                    <Shield className="w-5 h-5 text-[#E50914]" />
                  </div>
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A1A1AA]">
                    SECURITY CLEARANCE
                  </div>
                  <div className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#F4F4F5] tabular-nums">
                    ACTIVE INTEL: {String(filteredFaqs.length).padStart(2, "0")} PROTOCOLS
                  </div>
                </div>
              </div>
              <span className="w-2 h-2 bg-[#E50914]" aria-hidden="true" />
            </div>
          </div>

          {/* Right Column (65% 3D Mechanical Accordion Stack) */}
          <div ref={listRef} className="lg:col-span-8 space-y-2.5 perspective-1400">
            {filteredFaqs.length === 0 ? (
              <div className="bg-[#0B0B0D] border border-[#26262C] rounded-[2px] p-8 text-center">
                <HelpCircle className="w-8 h-8 text-[#E50914] mx-auto mb-2" />
                <p className="font-mono text-sm text-[#D4D4D8]">
                  No matching intelligence files found for &ldquo;{query}&rdquo;.
                </p>
              </div>
            ) : (
              filteredFaqs.map((item, idx) => (
                <FaqAccordionItem
                  key={item.id}
                  item={item}
                  index={idx}
                  isOpen={openId === item.id}
                  onToggle={toggleItem}
                />
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
