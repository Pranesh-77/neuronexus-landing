import React from "react";
import SponsorsTitleReveal from "./SponsorsTitleReveal";

const OFFICIAL_SPONSORS = [
  {
    name: "Vercel",
    iconSrc: "/logos/sponsors/vercel.svg",
    wordmarkClass: "font-tight font-semibold tracking-tight text-white",
  },
  {
    name: "GitHub",
    iconSrc: "/logos/sponsors/github.svg",
    wordmarkClass: "font-tight font-semibold tracking-tight text-white",
  },
  {
    name: "Claude AI",
    iconSrc: "/logos/sponsors/claude.svg",
    wordmarkClass: "font-tight font-medium tracking-tight text-white",
  },
  {
    name: "Clerk",
    iconSrc: "/logos/sponsors/clerk.svg",
    wordmarkClass: "font-tight font-semibold tracking-tight text-white",
  },
  {
    name: "NVIDIA",
    iconSrc: "/logos/sponsors/nvidia.svg",
    wordmarkClass: "font-tight font-bold uppercase tracking-[0.06em] text-white",
  },
  {
    name: "supabase",
    iconSrc: "/logos/sponsors/supabase.svg",
    wordmarkClass: "font-tight font-bold lowercase tracking-[-0.02em] text-white",
  },
  {
    name: "OpenAI",
    iconSrc: "/logos/sponsors/openai.svg",
    wordmarkClass: "font-tight font-semibold tracking-tight text-white",
  },
  {
    name: "TURSO",
    iconSrc: "/logos/sponsors/turso.svg",
    wordmarkClass: "font-tight font-bold uppercase tracking-[0.08em] text-white",
  },
];

function SponsorLockupRow({ prefix }) {
  return (
    <div className="flex shrink-0 items-center gap-12 sm:gap-16 pr-12 sm:pr-16">
      {OFFICIAL_SPONSORS.map((sponsor) => (
        <div
          key={`${prefix}-${sponsor.name}`}
          className="group/item flex shrink-0 select-none items-center gap-2.5 opacity-65 transition-all duration-300 hover:opacity-100 hover:scale-[1.03]"
        >
          <img
            src={sponsor.iconSrc}
            alt={sponsor.name}
            loading="lazy"
            decoding="async"
            className="h-6 w-6 shrink-0 object-contain"
          />
          <span
            className={`whitespace-nowrap text-[17px] sm:text-[19px] leading-none ${sponsor.wordmarkClass}`}
          >
            {sponsor.name}
          </span>
        </div>
      ))}
    </div>
  );
}

/**
 * Sponsors Section (#sponsors) combining the kinetic OUR SPONSORS 3D heading
 * with official local SVG sponsor lockups in a seamless infinite marquee.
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
          Trusted by experts.{" "}
          <span className="font-semibold text-white">Used by the leaders.</span>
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
