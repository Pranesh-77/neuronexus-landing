import React from "react";
import ScrambleText from "./ScrambleText";

/**
 * Chrome / Silver Circuit-Infinity Emblem matching the official NEURONEXUS 2.0 poster
 * Tight 260x110 viewBox (exact 26:11 ratio) with uniform obsidian PCB channel & clean crossover.
 */
export function CircuitInfinityEmblem({ className = "h-20 w-auto" }) {
  return (
    <svg
      viewBox="0 0 260 110"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid meet"
      className={`aspect-[26/11] ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="nnChromeBevel" x1="18" y1="12" x2="242" y2="98" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="28%" stopColor="#E4E4E7" />
          <stop offset="55%" stopColor="#9CA3AF" />
          <stop offset="82%" stopColor="#F4F4F5" />
          <stop offset="100%" stopColor="#D4D4D8" />
        </linearGradient>
      </defs>

      {/* Outer crisp metallic chrome infinity shell (no expensive SVG filter) */}
      <path
        d="M68 18C38 18 18 33 18 55C18 77 38 92 68 92C97 92 114 71 130 55C146 39 163 18 192 18C222 18 242 33 242 55C242 77 222 92 192 92C163 92 146 71 130 55C114 39 97 18 68 18Z"
        stroke="url(#nnChromeBevel)"
        strokeWidth="22"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Deep obsidian interior PCB channel */}
      <path
        d="M68 18C38 18 18 33 18 55C18 77 38 92 68 92C97 92 114 71 130 55C146 39 163 18 192 18C222 18 242 33 242 55C242 77 222 92 192 92C163 92 146 71 130 55C114 39 97 18 68 18Z"
        stroke="#08080C"
        strokeWidth="15.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Left Loop Dual PCB Traces */}
      <path
        d="M67 14C40 14 21 26 16 46M68 22C45 22 28 32 24 49M20 63C27 79 44 88 69 88M28 67C37 78 51 83 70 83"
        stroke="#F4F4F5"
        strokeOpacity="0.9"
        strokeWidth="1.35"
        strokeLinecap="round"
      />

      {/* Right Loop Dual PCB Traces */}
      <path
        d="M193 14C220 14 239 26 244 46M192 22C215 22 232 32 236 49M240 63C233 79 216 88 191 88M232 67C223 78 209 83 190 83"
        stroke="#F4F4F5"
        strokeOpacity="0.9"
        strokeWidth="1.35"
        strokeLinecap="round"
      />

      {/* Center X-bridge circuit traces */}
      <path
        d="M84 21L125 60M92 86L127 51M176 21L135 60M168 86L133 51"
        stroke="#FFFFFF"
        strokeOpacity="0.95"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M78 25L103 49M182 25L157 49"
        stroke="#E4E4E7"
        strokeOpacity="0.7"
        strokeWidth="1.2"
        strokeLinecap="round"
      />

      {/* PCB Solder Pad Nodes */}
      <circle cx="48" cy="18" r="2.3" fill="#FFFFFF" />
      <circle cx="23" cy="52" r="2.5" fill="#FF1E27" />
      <circle cx="52" cy="87" r="2.3" fill="#FFFFFF" />
      <circle cx="84" cy="21" r="2.3" fill="#FFFFFF" />
      <circle cx="92" cy="86" r="2.3" fill="#FFFFFF" />

      <circle cx="212" cy="18" r="2.3" fill="#FFFFFF" />
      <circle cx="237" cy="52" r="2.5" fill="#FF1E27" />
      <circle cx="208" cy="87" r="2.3" fill="#FFFFFF" />
      <circle cx="176" cy="21" r="2.3" fill="#FFFFFF" />
      <circle cx="168" cy="86" r="2.3" fill="#FFFFFF" />

      {/* Center Neural Junction */}
      <circle cx="130" cy="55" r="4.2" fill="#08080C" stroke="#FFFFFF" strokeWidth="2" />
      <circle cx="130" cy="55" r="1.6" fill="#FF1E27" />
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
      alt="KNOW-I Technical Society"
      className={`aspect-square shrink-0 rounded-full object-contain mix-blend-screen contrast-[1.45] brightness-105 select-none ${className}`}
    />
  );
}

/**
 * SVCE official emblem matching uploaded SVCE logo (3-pair petal V + rounded S C E + vertical rule)
 * Rendered in high-contrast dark-theme colors (white letters + crimson top accent petals) at exact ratio.
 */
export function SvceBadgeLogo({ className = "h-8 sm:h-9 w-auto" }) {
  return (
    <div className={`inline-flex items-center gap-2.5 sm:gap-3 shrink-0 ${className}`}>
      <svg
        viewBox="0 0 236 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid meet"
        className="h-full w-auto aspect-[236/64]"
        role="img"
        aria-label="SVCE"
      >
        {/* Rounded S */}
        <path
          d="M41.5 14.5C38.2 10.8 32.5 9 25.5 9C15.5 9 9.5 14.5 9.5 22.2C9.5 30.2 16 33.4 26 35.6C33.5 37.2 37.5 39.2 37.5 43.8C37.5 48.2 33 51.2 26.2 51.2C20 51.2 15.2 48.8 11.8 44.5C10.2 42.5 7.2 42.5 5.6 44.3C4 46.1 4.1 49.1 5.9 51.2C10.6 56.6 17.8 59.5 26.5 59.5C38.2 59.5 46.5 53.2 46.5 43.2C46.5 34.4 39.6 30.2 28.8 27.8C21.2 26.1 18.2 24.4 18.2 21.4C18.2 18.2 21.5 16.5 25.8 16.5C30.4 16.5 34 18.2 36.2 20.6C37.9 22.4 40.8 22.4 42.4 20.5C43.9 18.7 43.4 16.3 41.5 14.5Z"
          fill="#F8FAFC"
        />

        {/* 3-Pair Petal V (Top pair crimson accent, middle & outer pairs white) */}
        {/* Top inner petals */}
        <path
          d="M78 30C75 21 70 13 61 6C65 14 71 21 78 30Z"
          fill="#FF1E27"
        />
        <path
          d="M84 30C87 21 92 13 101 6C97 14 91 21 84 30Z"
          fill="#FF1E27"
        />
        {/* Middle petals */}
        <path
          d="M77 45C73 33 65 25 53 19C59 29 68 35 77 45Z"
          fill="#F8FAFC"
        />
        <path
          d="M85 45C89 33 97 25 109 19C103 29 94 35 85 45Z"
          fill="#F8FAFC"
        />
        {/* Outer bottom V petals */}
        <path
          d="M81 59C74 47 60 39 51 31C56 44 68 51 81 59Z"
          fill="#F8FAFC"
        />
        <path
          d="M81 59C88 47 102 39 111 31C106 44 94 51 81 59Z"
          fill="#F8FAFC"
        />

        {/* Rounded C */}
        <path
          d="M155.5 46.2C153.6 44.2 150.5 44.4 148.6 46.4C145.8 49.4 142 51.2 137.4 51.2C128.8 51.2 123 44.4 123 34.2C123 24 128.8 17.2 137.4 17.2C142 17.2 145.6 19 148.4 22C150.3 24 153.4 24.2 155.3 22.3C157.2 20.4 157.2 17.3 155.2 15.2C150.6 10.6 144.4 8.5 137.4 8.5C123.2 8.5 113.5 19 113.5 34.2C113.5 49.4 123.2 59.8 137.4 59.8C144.6 59.8 151 57.5 155.5 52.8C157.4 50.8 157.4 48 155.5 46.2Z"
          fill="#F8FAFC"
        />

        {/* Rounded E */}
        <path
          d="M174 9.5C170.8 9.5 168.5 11.8 168.5 15V53.5C168.5 56.7 170.8 59 174 59H203C205.8 59 208 56.8 208 54C208 51.2 205.8 49 203 49H178.5V38.5H197.5C200.3 38.5 202.5 36.3 202.5 33.5C202.5 30.7 200.3 28.5 197.5 28.5H178.5V19H202.5C205.3 19 207.5 16.8 207.5 14C207.5 11.2 205.3 9.5 202.5 9.5H174Z"
          fill="#F8FAFC"
        />

        {/* Vertical Crimson Divider Bar */}
        <rect x="223" y="10" width="4.5" height="48" rx="2.25" fill="#FF1E27" />
      </svg>

      <div className="hidden sm:block font-sans text-[10px] leading-[1.2] font-medium tracking-wide text-[#F8FAFC] text-left">
        Sri Venkateswara
        <br />
        College of
        <br />
        Engineering
      </div>
    </div>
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
