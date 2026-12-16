import React, { useEffect, useMemo } from "react";
import { createPortal } from "react-dom";
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Film,
  Maximize2,
  Play,
  X,
} from "lucide-react";
import { getMemoryPosterDataUrl } from "../utils/memoryTextures";
import { playTacticalClick } from "../utils/soundEngine";

export function MemoryArchiveCard({ item, index, onSelect }) {
  const posterSrc = useMemo(() => getMemoryPosterDataUrl(item, index), [item, index]);
  const isVideo = item.mediaType === "video";

  return (
    <button
      type="button"
      onClick={() => {
        playTacticalClick();
        onSelect(index);
      }}
      className="heist-card group relative flex flex-col overflow-hidden rounded-[4px] border border-white/15 bg-[#09090d] text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#E50914]/75 hover:shadow-[0_14px_36px_rgba(229,9,20,0.22)] focus-visible:outline-2 focus-visible:outline-[#FF1E27]"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#060608]">
        {item.mediaUrl && isVideo ? (
          <video
            src={item.mediaUrl}
            poster={posterSrc}
            muted
            loop
            playsInline
            preload="metadata"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <img
            src={item.mediaUrl || posterSrc}
            alt={item.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070709] via-transparent to-black/35 opacity-80"
        />

        {item.mediaUrl && (
          <div className="absolute inset-x-3 top-2.5 flex items-center justify-between gap-2">
            <span className="rounded-[2px] border border-[#F59E0B]/45 bg-black/75 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.16em] text-[#F59E0B]">
              {item.code}
            </span>
            <span className="inline-flex items-center gap-1 rounded-[2px] border border-[#E50914]/55 bg-[#E50914]/20 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-white">
              {isVideo ? <Film className="h-2.5 w-2.5" /> : <Camera className="h-2.5 w-2.5" />}
              {isVideo ? "REEL" : "PHOTO"}
            </span>
          </div>
        )}

        <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-black/75 text-white shadow-[0_0_24px_rgba(229,9,20,0.45)] backdrop-blur-sm">
            {isVideo ? <Play className="h-4 w-4 translate-x-0.5" /> : <Maximize2 className="h-4 w-4" />}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between gap-1.5 border-t border-white/10 p-3.5">
        <div>
          <div className="flex items-center justify-between gap-2 font-mono text-[9.5px] uppercase tracking-[0.14em]">
            <span className="text-[#F59E0B]">{item.timestamp}</span>
            <span className="inline-flex items-center gap-1 text-[#FF1E27]">
              {isVideo ? <Film className="h-2.5 w-2.5" /> : <Camera className="h-2.5 w-2.5" />}
              {isVideo ? "VIDEO REEL" : "PHOTO"}
            </span>
          </div>
          <h4 className="mt-1 font-display text-base sm:text-lg font-semibold uppercase tracking-wide text-[#F8FAFC] group-hover:text-white leading-tight">
            {item.title}
          </h4>
        </div>
        <p className="line-clamp-2 text-xs leading-relaxed text-[#A1A1AA]">
          {item.caption}
        </p>
      </div>
    </button>
  );
}

export function MemoryLightboxModal({ items, activeIndex, onClose, onNavigate }) {
  const item = items[activeIndex];
  const posterSrc = useMemo(
    () => (item ? getMemoryPosterDataUrl(item, activeIndex) : ""),
    [item, activeIndex]
  );

  useEffect(() => {
    if (!item) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onNavigate((activeIndex - 1 + items.length) % items.length);
      if (e.key === "ArrowRight") onNavigate((activeIndex + 1) % items.length);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [item, activeIndex, items.length, onClose, onNavigate]);

  if (!item) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center overflow-y-auto bg-black/85 p-4 sm:p-6 backdrop-blur-sm"
      role="presentation"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="memory-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="relative my-auto w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-[#0B0B0F] shadow-[0_28px_80px_rgba(0,0,0,0.85)]"
      >
        <div className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-3.5">
          <div className="flex flex-wrap items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.18em]">
            <span className="text-[#F59E0B]">{item.code}</span>
            <span className="text-white/30">/</span>
            <span className="text-[#D4D4D8]">{item.timestamp}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close memory preview"
            className="grid h-8 w-8 place-items-center rounded-full border border-white/15 bg-white/5 text-[#D4D4D8] transition-colors hover:border-[#E50914] hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="relative aspect-video w-full bg-[#050507]">
          {item.mediaUrl && item.mediaType === "video" ? (
            <video
              key={item.id}
              src={item.mediaUrl}
              poster={posterSrc}
              controls
              autoPlay
              playsInline
              className="h-full w-full object-contain"
            />
          ) : (
            <img
              src={item.mediaUrl || posterSrc}
              alt={item.title}
              className="h-full w-full object-contain"
            />
          )}

          <button
            type="button"
            aria-label="Previous memory"
            onClick={() => onNavigate((activeIndex - 1 + items.length) % items.length)}
            className="absolute left-3 top-1/2 -translate-y-1/2 grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-black/70 text-white transition-colors hover:border-[#E50914] hover:bg-[#E50914]/80"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            aria-label="Next memory"
            onClick={() => onNavigate((activeIndex + 1) % items.length)}
            className="absolute right-3 top-1/2 -translate-y-1/2 grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-black/70 text-white transition-colors hover:border-[#E50914] hover:bg-[#E50914]/80"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 py-4">
          <div>
            <h3
              id="memory-modal-title"
              className="font-display text-xl sm:text-2xl uppercase tracking-wide text-white"
            >
              {item.title}
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-[#A1A1AA]">{item.caption}</p>
          </div>
          <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.16em] text-[#F59E0B]">
            {activeIndex + 1} / {items.length}
          </span>
        </div>
      </div>
    </div>,
    document.body
  );
}
