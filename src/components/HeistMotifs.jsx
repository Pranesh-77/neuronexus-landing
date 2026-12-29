import React from "react";
import ScrambleText from "./ScrambleText";

/**
 * Chrome / Silver Circuit-Infinity Emblem matching the official NEURONEXUS 2.0 poster
 * Tight 260x110 viewBox (exact 26:11 ratio) with uniform obsidian PCB channel & clean crossover.
 */
export function CircuitInfinityEmblem({ className = "h-7 w-auto" }) {
  return (
    <svg
      viewBox="0 0 120 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid meet"
      className={`aspect-[15/7] ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="nnChromeBevel" x1="8" y1="8" x2="112" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="35%" stopColor="#E4E4E7" />
          <stop offset="68%" stopColor="#A1A1AA" />
          <stop offset="100%" stopColor="#F4F4F5" />
        </linearGradient>
      </defs>

      {/* Outer crisp metallic chrome infinity shell */}
      <path
        d="M32 10C18 10 9 17.5 9 28C9 38.5 18 46 32 46C45.5 46 53.5 36.5 60 28C66.5 19.5 74.5 10 88 10C102 10 111 17.5 111 28C111 38.5 102 46 88 46C74.5 46 66.5 36.5 60 28C53.5 19.5 45.5 10 32 10Z"
        stroke="url(#nnChromeBevel)"
        strokeWidth="9.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Deep obsidian interior PCB channel */}
      <path
        d="M32 10C18 10 9 17.5 9 28C9 38.5 18 46 32 46C45.5 46 53.5 36.5 60 28C66.5 19.5 74.5 10 88 10C102 10 111 17.5 111 28C111 38.5 102 46 88 46C74.5 46 66.5 36.5 60 28C53.5 19.5 45.5 10 32 10Z"
        stroke="#08080C"
        strokeWidth="5.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Crisp internal PCB trace highlight */}
      <path
        d="M32 10C18 10 9 17.5 9 28C9 38.5 18 46 32 46C45.5 46 53.5 36.5 60 28C66.5 19.5 74.5 10 88 10C102 10 111 17.5 111 28C111 38.5 102 46 88 46C74.5 46 66.5 36.5 60 28C53.5 19.5 45.5 10 32 10Z"
        stroke="#F4F4F5"
        strokeOpacity="0.85"
        strokeWidth="1.25"
        strokeDasharray="10 6"
        strokeLinecap="round"
      />

      {/* Crimson end nodes + center neural core */}
      <circle cx="9.5" cy="28" r="2.2" fill="#FF1E27" />
      <circle cx="110.5" cy="28" r="2.2" fill="#FF1E27" />
      <circle cx="60" cy="28" r="3.4" fill="#08080C" stroke="#FFFFFF" strokeWidth="1.6" />
      <circle cx="60" cy="28" r="1.4" fill="#FF1E27" />
    </svg>
  );
}

/**
 * Official KNOW-I circular laurel & neural-brain logo (exact uploaded crest)
 * Uses mix-blend-screen so the black background blends seamlessly into dark surfaces.
 */
export function KnowiCrestLogo({ className = "w-14 h-14" }) {
  return (
    <img
      src="/knowi-logo.png"
      alt="KNOW-I SVCE"
      className={`aspect-square shrink-0 rounded-full object-contain mix-blend-screen contrast-[1.45] brightness-105 select-none ${className}`}
    />
  );
}

/**
 * Official SVCE institutional logo (exact uploaded crest + wordmark)
 * Housed in a matching off-white capsule so its cobalt & saffron palette stays crisp on dark surfaces.
 */
export function SvceBadgeLogo({ className = "" }) {
  return (
    <span
      className={`inline-flex items-center justify-center shrink-0 rounded-full bg-white px-3.5 py-1.5 shadow-[0_2px_12px_rgba(0,0,0,0.4)] ${className}`}
    >
      <img
        src="/svce-logo.png"
        alt="Sri Venkateswara College of Engineering (SVCE)"
        width={1410}
        height={279}
        decoding="async"
        className="h-5 sm:h-6 w-auto object-contain select-none"
      />
    </span>
  );
}

/**
 * Distressed metallic NEU₹ONEXUS 2.0 display title matching the poster's typography & Rupee glyph
 */
export function NeuronexusPosterTitle({
  left = "NEU",
  rupee = "₹",
  right = "ONEXUS",
  edition = "2.0",
}) {
  return (
    <div className="relative inline-flex flex-col items-center select-none">
      <h1 className="poster-grunge-text text-5xl sm:text-7xl md:text-8xl lg:text-[6.25rem] uppercase leading-[0.95] tracking-[0.04em] flex flex-wrap items-baseline justify-center gap-x-3">
        <span className="inline-flex items-center">
          <span className="metallic-title">{left}</span>
          <svg
            viewBox="0 0 68 88"
            preserveAspectRatio="xMidYMid meet"
            className="inline-block h-[0.82em] w-auto aspect-[68/88] mx-[0.02em] -translate-y-[0.03em]"
            role="img"
            aria-label={rupee}
          >
            <defs>
              <linearGradient id="rupeeMetal" x1="0" y1="0" x2="0" y2="88" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="38%" stopColor="#E4E4E7" />
                <stop offset="56%" stopColor="#9CA3AF" />
                <stop offset="78%" stopColor="#D4D4D8" />
                <stop offset="100%" stopColor="#71717A" />
              </linearGradient>
            </defs>
            <path
              d="M8 8H60V19H43C46.5 23.2 48.5 28.5 48.5 34H60V45H48C46.5 57.5 36.5 65 22 65H19L49 84H31L6 66V55H21C30 55 35.5 51 36.5 45H8V34H36.5C35.5 25.5 29.5 19 19 19H8V8Z"
              fill="url(#rupeeMetal)"
            />
          </svg>
          <span className="metallic-title">{right}</span>
        </span>
        <span className="metallic-title text-[0.92em]">{edition}</span>
      </h1>
    </div>
  );
}

/**
 * Geometric Dalí heist mask motif
 */
export function DaliMaskMotif({ className = "w-12 h-12" }) {
  return (
    <svg
      viewBox="0 0 120 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid meet"
      className={`aspect-[6/7] ${className}`}
      aria-hidden="true"
    >
      <path
        d="M60 10C35 10 22 28 22 55C22 86 35 124 60 128C85 124 98 86 98 55C98 28 85 10 60 10Z"
        stroke="currentColor"
        strokeWidth="2.4"
        fill="#111116"
        fillOpacity="0.55"
      />
      <path d="M35 46L51 50M85 46L69 50" stroke="#E50914" strokeWidth="2.6" strokeLinecap="round" />
      <path
        d="M36 56C40 52 47 52 51 56C47 60 40 60 36 56Z"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M69 56C73 52 80 52 84 56C80 60 73 60 69 56Z"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <circle cx="43.5" cy="56" r="2" fill="#E50914" />
      <circle cx="76.5" cy="56" r="2" fill="#E50914" />
      <path d="M60 54V74L56 77H64" stroke="currentColor" strokeOpacity="0.7" strokeWidth="1.6" strokeLinecap="round" />
      <path
        d="M60 85C53 85 47 89 39 87C32 85 28 77 27 71M60 85C67 85 73 89 81 87C88 85 92 77 93 71"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path d="M55 102H65L60 112L55 102Z" stroke="#E50914" strokeWidth="1.8" />
    </svg>
  );
}

/**
 * Reusable dossier section header
 */
export function SectionHeader({
  eyebrow,
  heading,
  subheading,
  align = "left",
  decodeEyebrow = false,
}) {
  const isCenter = align === "center";

  return (
    <div className={`js-reveal-header mb-12 ${isCenter ? "text-center max-w-3xl mx-auto" : "max-w-3xl"}`}>
      <div
        className={`inline-flex items-center gap-2.5 font-mono text-xs tracking-[0.22em] uppercase text-[#FF1E27] mb-3 ${
          isCenter ? "justify-center" : ""
        }`}
      >
        <span className="h-[2px] w-6 bg-[#E50914]" />
        {decodeEyebrow ? <ScrambleText text={eyebrow} /> : <span>{eyebrow}</span>}
        {isCenter && <span className="h-[2px] w-6 bg-[#E50914]" />}
      </div>
      <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-wide text-[#F8FAFC] leading-[1.08]">
        {heading}
      </h2>
      {subheading && (
        <p className="mt-4 text-base sm:text-lg text-[#A1A1AA] leading-relaxed">
          {subheading}
        </p>
      )}
    </div>
  );
}
