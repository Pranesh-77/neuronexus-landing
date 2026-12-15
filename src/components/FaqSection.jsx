import React, { useState, useMemo } from "react";
import { Search, Plus, HelpCircle } from "lucide-react";
import { eventData } from "../data/eventData";
import { SectionHeader } from "./HeistMotifs";
import { ProfessorGlassesSVG, OrigamiBirdSVG } from "./HeistCharacters";

export default function FaqSection() {
  const { faqs } = eventData;
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [openId, setOpenId] = useState(faqs.items[0]?.id || null);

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

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faqs"
      className="relative border-b border-white/5 bg-[#070709]/65 overflow-hidden"
    >
      {/* Faint Professor Glasses Watermark — Interrogation Dossier feel */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-8 top-12 opacity-10 hidden md:flex flex-col items-end gap-1"
      >
        <ProfessorGlassesSVG className="w-28 h-11 text-[#D4D4D8]" />
        <span className="font-mono text-[9px] tracking-[0.24em] text-[#FF1E27]">
          INTERROGATION DOSSIER
        </span>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <SectionHeader
          eyebrow={faqs.eyebrow}
          heading={faqs.heading}
          subheading={faqs.subheading}
        />

        {/* Search & Category Filter Controls */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div className="relative w-full md:max-w-md">
            <Search className="w-4 h-4 text-[#A1A1AA] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search intel (e.g. fee, team, Wi-Fi, rules)..."
              aria-label="Search frequently asked questions"
              className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-[#111116] border border-[#E50914]/30 focus:border-[#FF1E27] focus:outline-none text-sm text-[#F8FAFC] placeholder:text-[#A1A1AA]/70"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-md font-mono text-xs uppercase tracking-wider border transition-colors ${
                  selectedCategory === cat
                    ? "bg-[#E50914] border-[#FF1E27] text-white"
                    : "bg-[#111116] border-white/10 text-[#A1A1AA] hover:border-[#E50914]/45 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Accordion List */}
        {filteredFaqs.length === 0 ? (
          <div className="heist-card rounded-xl p-8 text-center">
            <HelpCircle className="w-8 h-8 text-[#FF1E27] mx-auto mb-2" />
            <p className="font-mono text-sm text-[#D4D4D8]">
              No matching intelligence files found for &ldquo;{query}&rdquo;.
            </p>
          </div>
        ) : (
          <div className="space-y-3.5">
            {filteredFaqs.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className={`rounded-xl border transition-colors ${
                    isOpen
                      ? "bg-[#141117] border-[#FF1E27]/70 shadow-[0_0_24px_rgba(229,9,20,0.16)]"
                      : "bg-[#111116] border-[#E50914]/25 hover:border-[#E50914]/55"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${item.id}`}
                    className="w-full px-6 py-4.5 flex items-center justify-between gap-4 text-left"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
                      <span className="inline-flex items-center gap-1.5 w-fit px-2 py-0.5 rounded bg-[#070709] border border-[#E50914]/35 font-mono text-[10px] uppercase tracking-wider text-[#FF1E27]">
                        <OrigamiBirdSVG
                          className={`w-3.5 h-3.5 transition-transform duration-300 ${
                            isOpen ? "rotate-12 scale-110" : "scale-90 opacity-60"
                          }`}
                        />
                        <span>{item.category}</span>
                      </span>
                      <span className="font-sans font-semibold text-base sm:text-lg text-[#F8FAFC]">
                        {item.question}
                      </span>
                    </div>
                    <span
                      aria-hidden="true"
                      className={`w-7 h-7 rounded-md border flex items-center justify-center shrink-0 transition-all duration-300 ${
                        isOpen
                          ? "bg-[#E50914] border-[#E50914] text-white rotate-45 shadow-[0_0_12px_rgba(229,9,20,0.6)]"
                          : "bg-[#070709] border-[#E50914]/35 text-[#FF1E27] rotate-0"
                      }`}
                    >
                      <Plus className="w-4 h-4" />
                    </span>
                  </button>

                  <div
                    id={`faq-panel-${item.id}`}
                    data-open={isOpen}
                    className="accordion-panel"
                  >
                    <div className="accordion-inner">
                      <div className="px-6 pb-5 pt-2 text-sm sm:text-base text-[#A1A1AA] leading-relaxed border-t border-white/5 relative">
                        {/* Crimson laser accent tracing left edge of open answer */}
                        <span
                          aria-hidden="true"
                          className={`absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-[#FF1E27] to-[#E50914]/25 transition-all duration-300 ${
                            isOpen ? "opacity-100 scale-y-100" : "opacity-0 scale-y-0"
                          }`}
                        />
                        {item.answer}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
