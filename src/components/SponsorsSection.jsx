import React from "react";
import SponsorsTitleReveal from "./SponsorsTitleReveal";

const PLACEHOLDER_SPONSORS = [
  { name: "Sponsor 01", tier: "Title Partner" },
  { name: "Sponsor 02", tier: "Co-Sponsor" },
  { name: "Partner 03", tier: "Cloud Ally" },
  { name: "Partner 04", tier: "AI Track" },
  { name: "Partner 05", tier: "DevTools" },
  { name: "Partner 06", tier: "Cybersecurity" },
  { name: "Partner 07", tier: "Community" },
  { name: "Partner 08", tier: "Ecosystem" },
];

function PlaceholderLogoMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="h-5 w-5 shrink-0 text-[#E50914]/85"
    >
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeDasharray="3 2.5"
      />
      <circle cx="12" cy="12" r="3" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="1.4" />
    </svg>
  );
}

function SponsorLockupRow({ prefix }) {
  return (
    <div className="flex shrink-0 items-center gap-10 sm:gap-14 pr-10 sm:pr-14">
      {PLACEHOLDER_SPONSORS.map((sponsor) => (
        <div
          key={`${prefix}-${sponsor.name}`}
          className="group/item flex shrink-0 select-none items-center gap-3 rounded-lg border border-dashed border-white/20 bg-white/[0.02] px-4 py-2.5 opacity-75 transition-all duration-300 hover:border-[#E50914]/60 hover:bg-white/[0.04] hover:opacity-100 hover:scale-[1.03]"
        >
          <PlaceholderLogoMark />
          <div className="flex flex-col leading-none">
            <span className="whitespace-nowrap font-tight text-[15px] sm:text-[17px] font-semibold uppercase tracking-[0.08em] text-white/90">
              {sponsor.name}
            </span>
            <span className="mt-1 whitespace-nowrap font-mono text-[9px] uppercase tracking-[0.18em] text-zinc-400">
              {sponsor.tier}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

/**
 * Sponsors Section (#sponsors) combining the kinetic OUR SPONSORS 3D heading
 * with placeholder sponsor slots in a seamless infinite marquee.
 */
export default function SponsorsSection() {
  return (
    <section
      id="sponsors"
      aria-label="Our Sponsors"
      className="relative w-full overflow-hidden border-b border-white/10 bg-[#050507] py-20 sm:py-28 px-4 sm:px-6 lg:px-8"
    >
      {/* Ambient crimson & spotlight radial wash matching the OUR SPONSORS title glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[min(92vw,760px)] -translate-x-1/2 rounded-full opacity-75"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(229, 9, 20, 0.22) 0%, rgba(120, 10, 18, 0.1) 42%, transparent 72%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-4xl">
        <SponsorsTitleReveal replayOnHover className="mb-3" />

        <p className="mb-6 text-center font-tight text-xl sm:text-3xl tracking-tight text-zinc-400">
          Partner slots open.{" "}
          <span className="font-semibold text-white">Sponsors unveiling soon.</span>
        </p>

        {/* Center spotlight highlight beneath the marquee track */}
        <div className="relative mx-auto max-w-3xl">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-24 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              background:
                "radial-gradient(ellipse at center, rgba(255, 255, 255, 0.06) 0%, transparent 72%)",
            }}
          />

          <div
            className="sponsors-marquee-root relative overflow-hidden py-5"
            style={{
              maskImage:
                "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
              WebkitMaskImage:
                "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
            }}
          >
            <div className="sponsors-marquee-track relative z-[1]">
              <SponsorLockupRow prefix="a" />
              <SponsorLockupRow prefix="b" />
            </div>
          </div>

          {/* Fading horizontal divider rule beneath the marquee */}
          <div
            aria-hidden="true"
            className="mx-auto mt-1 h-px w-full bg-white/15"
            style={{
              maskImage: "linear-gradient(to right, transparent, black, transparent)",
              WebkitMaskImage: "linear-gradient(to right, transparent, black, transparent)",
            }}
          />
        </div>
      </div>
    </section>
  );
}
