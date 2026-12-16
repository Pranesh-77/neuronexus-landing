import React, { useMemo, useState } from "react";
import { Camera, Film, LayoutGrid } from "lucide-react";
import { eventData } from "../data/eventData";
import { SectionHeader } from "./HeistMotifs";
import { MemoryArchiveCard, MemoryLightboxModal } from "./GalleryMedia";
import { playTacticalClick } from "../utils/soundEngine";

const FILTER_TABS = [
  { id: "all", label: "ALL ARCHIVES", icon: LayoutGrid },
  { id: "image", label: "PHOTOS", icon: Camera },
  { id: "video", label: "VIDEOS", icon: Film },
];

/**
 * Dedicated filterable static Event Gallery section (#gallery) placed below the 3D Ribbon
 * showcase and immediately before SponsorsSection so photos and reels stay permanently browsable.
 */
export default function GallerySection() {
  const { memories } = eventData;
  const items = memories.items;

  const [filter, setFilter] = useState("all");
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const counts = useMemo(
    () => ({
      all: items.length,
      image: items.filter((it) => it.mediaType === "image").length,
      video: items.filter((it) => it.mediaType === "video").length,
    }),
    [items]
  );

  const filteredItems = useMemo(() => {
    if (filter === "all") return items;
    return items.filter((it) => it.mediaType === filter);
  }, [items, filter]);

  return (
    <section
      id="gallery"
      aria-label="NEURONEXUS 1.0 Photo and Video Gallery"
      className="relative border-b border-white/5 bg-[#070709] heist-blueprint-grid overflow-hidden"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-2">
          <span className="px-2.5 py-1 rounded bg-[#E50914]/15 border border-[#E50914]/45 font-mono text-[10px] tracking-[0.2em] uppercase text-[#FF1E27]">
            NEURONEXUS 1.0 ARCHIVE
          </span>
          <a
            href="#memories"
            onClick={playTacticalClick}
            className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A1A1AA] hover:text-[#F59E0B] transition-colors"
          >
            REPLAY 3D RIBBON ↑
          </a>
        </div>

        <SectionHeader
          eyebrow={memories.galleryEyebrow || "DOSSIER 05.5 // EVENT GALLERY"}
          heading={memories.galleryHeading || "Last Year Vault Gallery"}
          subheading={memories.subheading}
        />

        {/* Filter Bar: All / Photos / Videos */}
        <div
          role="tablist"
          aria-label="Filter gallery by media type"
          className="mb-8 flex flex-wrap items-center gap-2.5"
        >
          {FILTER_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  playTacticalClick();
                  setFilter(tab.id);
                }}
                className={`inline-flex items-center gap-2 rounded-[2px] border px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] transition-all cursor-pointer ${
                  isActive
                    ? "border-[#E50914] bg-[#E50914] text-white shadow-[0_0_18px_rgba(229,9,20,0.35)]"
                    : "border-[#26262C] bg-[#0B0B0D] text-[#A1A1AA] hover:border-[#E50914]/65 hover:text-white"
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {tab.label} ({counts[tab.id]})
                </span>
              </button>
            );
          })}
        </div>

        {/* Always-Visible Symmetric Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredItems.map((item, visibleIdx) => (
            <MemoryArchiveCard
              key={item.id}
              item={item}
              index={visibleIdx}
              onSelect={setLightboxIdx}
            />
          ))}
        </div>
      </div>

      {lightboxIdx !== null && (
        <MemoryLightboxModal
          items={filteredItems}
          activeIndex={lightboxIdx}
          onClose={() => setLightboxIdx(null)}
          onNavigate={setLightboxIdx}
        />
      )}
    </section>
  );
}
