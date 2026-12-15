import React, { useState } from "react";
import { ArrowUpRight, Crosshair } from "lucide-react";
import { eventData } from "../data/eventData";
import VaultCoreScrollCanvas from "./VaultCoreScrollCanvas";
import DomainMatrix3D from "./DomainMatrix3D";
import DomainBlueprintDrawer from "./DomainBlueprintDrawer";

export default function DomainsSection({ onOpenRegister }) {
  const { domains } = eventData;
  const items = domains.items || [];

  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [drawerDomain, setDrawerDomain] = useState(null);

  const activeDomain = items[activeIndex] || items[0];

  const handleLockAndRegister = (domain) => {
    setDrawerDomain(null);
    if (onOpenRegister) {
      onOpenRegister(domain?.title || "");
    }
  };

  return (
    <section id="domains" className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
      {/* PRESERVED: 999.9 NEURONEXUS Gold Bullion Section (100% Untouched) */}
      <div className="max-w-7xl mx-auto mb-20">
        <VaultCoreScrollCanvas />
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-12 border-b-2 border-[#26262C] pb-6 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#E50914] mb-2">
              {domains.eyebrow}
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-black uppercase tracking-tight text-white">
              {domains.heading}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#A1A1AA] max-w-xl">
            {domains.subheading}
          </p>
        </div>

        {/* 2-Column Split: Tactical Slabs (Left) + 3D Holographic Matrix (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Solid Matte-Black Tactical Slabs */}
          <div className="lg:col-span-6 space-y-4">
            {items.map((domain, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={domain.id || domain.codename || idx}
                  type="button"
                  onMouseEnter={() => {
                    setActiveIndex(idx);
                    setIsHovered(true);
                  }}
                  onMouseLeave={() => setIsHovered(false)}
                  onFocus={() => setActiveIndex(idx)}
                  onClick={() => {
                    setActiveIndex(idx);
                    setDrawerDomain(domain);
                  }}
                  className={`w-full text-left relative bg-[#0B0B0D] border-2 ${
                    isSelected ? "border-[#E50914]" : "border-[#26262C]"
                  } border-l-4 border-l-[#E50914] p-5 transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer group`}
                  style={{
                    boxShadow: isSelected
                      ? "6px 6px 0px #E50914"
                      : "4px 4px 0px #18181D",
                  }}
                >
                  {/* Riveted Corner Brackets */}
                  <span
                    className="absolute top-1.5 right-1.5 w-2 h-2 border-t border-r border-[#52525B] group-hover:border-[#E50914]"
                    aria-hidden="true"
                  />
                  <span
                    className="absolute bottom-1.5 right-1.5 w-2 h-2 border-b border-r border-[#52525B] group-hover:border-[#E50914]"
                    aria-hidden="true"
                  />

                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#E50914]">
                        <Crosshair className="w-3.5 h-3.5" />
                        <span>{domain.codename || `TARGET_0${idx + 1}`}</span>
                      </div>
                      <h3 className="font-display text-xl sm:text-2xl font-bold uppercase text-white mt-1.5 group-hover:text-[#E50914] transition-colors">
                        {domain.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#A1A1AA] mt-1.5 line-clamp-2">
                        {domain.summary || domain.description}
                      </p>
                    </div>
                    <span className="shrink-0 p-2 bg-[#111114] border border-[#26262C] text-[#A1A1AA] group-hover:bg-[#E50914] group-hover:text-white group-hover:border-[#E50914] transition-colors">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: Live 3D Wireframe Matrix */}
          <div className="lg:col-span-6 lg:sticky lg:top-24">
            <DomainMatrix3D
              activeDomain={activeDomain}
              activeIndex={activeIndex}
              isHovered={isHovered}
            />
          </div>
        </div>
      </div>

      {/* Slide-Over Classified Blueprint Drawer */}
      <DomainBlueprintDrawer
        domain={drawerDomain}
        isOpen={Boolean(drawerDomain)}
        onClose={() => setDrawerDomain(null)}
        onLockAndRegister={handleLockAndRegister}
      />
    </section>
  );
}
