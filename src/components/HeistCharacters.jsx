import React from "react";
import { MiniMoneyHeistNote } from "./MoneyHeistNoteSVG";

/**
 * Stylized Red-Jumpsuit Dalí-Masked Operative Silhouette
 * Crisp custom inline vector artwork for Hero, Preloader, Rules, Prizes, and Cards.
 */
export function RedJumpsuitOperativeSVG({
  className = "w-44 h-64",
  flip = false,
  hooded = true,
  glowEyes = true,
}) {
  return (
    <svg
      viewBox="0 0 180 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${flip ? "-scale-x-100" : ""} ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="jumpsuitCrimson" x1="30" y1="90" x2="150" y2="260" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E50914" />
          <stop offset="55%" stopColor="#99060D" />
          <stop offset="100%" stopColor="#2A0407" />
        </linearGradient>
        <linearGradient id="maskIvory" x1="90" y1="26" x2="90" y2="106" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F8FAFC" />
          <stop offset="100%" stopColor="#A1A1AA" />
        </linearGradient>
      </defs>

      {/* Red Jumpsuit Torso & Shoulders */}
      <path
        d="M22 256L34 156C38 128 58 112 90 112C122 112 142 128 146 156L158 256H22Z"
        fill="url(#jumpsuitCrimson)"
        stroke="#FF1E27"
        strokeOpacity="0.6"
        strokeWidth="1.5"
      />
      {/* Jumpsuit Center Zipper & Tactical Seam */}
      <path d="M90 118V256" stroke="#060608" strokeWidth="2.4" strokeDasharray="5 3" />
      <path d="M46 165L66 175M134 165L114 175" stroke="#FF1E27" strokeOpacity="0.45" strokeWidth="1.4" />

      {/* Hood / Collar */}
      {hooded ? (
        <path
          d="M90 14C56 14 40 38 40 72C40 100 54 118 90 120C126 118 140 100 140 72C140 38 124 14 90 14Z"
          fill="#7F050B"
          stroke="#FF1E27"
          strokeOpacity="0.7"
          strokeWidth="1.8"
        />
      ) : (
        <path
          d="M52 96C52 112 68 122 90 122C112 122 128 112 128 96"
          stroke="#E50914"
          strokeWidth="4"
        />
      )}

      {/* Dalí Mask Face */}
      <path
        d="M90 28C68 28 57 44 57 67C57 90 69 112 90 115C111 112 123 90 123 67C123 44 112 28 90 28Z"
        fill="url(#maskIvory)"
        fillOpacity="0.16"
        stroke="#D4D4D8"
        strokeOpacity="0.78"
        strokeWidth="1.8"
      />
      {/* Brows */}
      <path d="M68 55L82 59M112 55L98 59" stroke="#FF1E27" strokeWidth="2.4" strokeLinecap="round" />
      {/* Eyes */}
      <ellipse cx="75" cy="65" rx="6.5" ry="3.6" fill="#060608" stroke="#D4D4D8" strokeWidth="1.2" />
      <ellipse cx="105" cy="65" rx="6.5" ry="3.6" fill="#060608" stroke="#D4D4D8" strokeWidth="1.2" />
      {glowEyes && (
        <>
          <circle cx="75" cy="65" r="2.1" fill="#FF1E27" />
          <circle cx="105" cy="65" r="2.1" fill="#FF1E27" />
        </>
      )}
      {/* Dalí Handlebar Mustache */}
      <path
        d="M90 85C84 85 78 88 71 86C65 84 61 78 60 73M90 85C96 85 102 88 109 86C115 84 119 78 120 73"
        stroke="#F8FAFC"
        strokeOpacity="0.85"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path d="M85 98H95L90 107L85 98Z" stroke="#FF1E27" strokeWidth="1.4" />
    </svg>
  );
}

/**
 * Crimson Origami Crane / Bird SVG
 */
export function OrigamiBirdSVG({ className = "w-8 h-8" }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M8 38L28 24L56 20L34 40L8 38Z" fill="#E50914" stroke="#FF6B73" strokeWidth="1.2" />
      <path d="M24 27L30 8L40 23L24 27Z" fill="#FF1E27" stroke="#F8FAFC" strokeOpacity="0.55" strokeWidth="1" />
      <path d="M28 38L22 54L36 40L28 38Z" fill="#99060D" stroke="#FF1E27" strokeWidth="1" />
      <path d="M56 20L61 15L52 24" stroke="#FF1E27" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

/**
 * The Professor Wire-Frame Glasses Crest
 */
export function ProfessorGlassesSVG({ className = "w-14 h-6" }) {
  return (
    <svg
      viewBox="0 0 120 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect x="6" y="8" width="44" height="28" rx="10" stroke="currentColor" strokeWidth="2.4" />
      <rect x="70" y="8" width="44" height="28" rx="10" stroke="currentColor" strokeWidth="2.4" />
      <path d="M50 20C55 15 65 15 70 20" stroke="#FF1E27" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M14 16L26 28M78 16L90 28" stroke="#FF1E27" strokeOpacity="0.65" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Animated "The Professor's Command Table" SVG Graphic for About Section
 */
export function ProfessorCommandTableSVG({ className = "w-full h-auto" }) {
  return (
    <svg
      viewBox="0 0 420 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="profLensGlint" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="transparent" />
          <stop offset="50%" stopColor="#FF1E27" stopOpacity="0.85" />
          <stop offset="100%" stopColor="transparent" />
        </linearGradient>
        <radialGradient id="tableGlow" cx="50%" cy="78%" r="50%">
          <stop offset="0%" stopColor="#E50914" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#070709" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Ambient Vault Table Glow */}
      <ellipse cx="210" cy="205" rx="190" ry="52" fill="url(#tableGlow)" />

      {/* Isometric Wireframe Command Table / Mint Floorplan */}
      <polygon
        points="210,148 390,196 210,244 30,196"
        fill="#101015"
        fillOpacity="0.85"
        stroke="#E50914"
        strokeOpacity="0.65"
        strokeWidth="1.5"
      />
      <polygon
        points="210,162 342,196 210,230 78,196"
        stroke="#FF1E27"
        strokeOpacity="0.45"
        strokeDasharray="4 4"
        strokeWidth="1"
      />
      <line x1="120" y1="172" x2="300" y2="220" stroke="#D4D4D8" strokeOpacity="0.22" strokeWidth="1" />
      <line x1="300" y1="172" x2="120" y2="220" stroke="#D4D4D8" strokeOpacity="0.22" strokeWidth="1" />

      {/* Floorplan Target Nodes */}
      <circle cx="210" cy="196" r="6" fill="#FF1E27" fillOpacity="0.85" />
      <circle cx="210" cy="196" r="14" stroke="#FF1E27" strokeOpacity="0.45" strokeWidth="1" />
      <circle cx="152" cy="196" r="3" fill="#F59E0B" />
      <circle cx="268" cy="196" r="3" fill="#F59E0B" />

      {/* The Professor Silhouette */}
      <path
        d="M148 164C154 128 176 112 210 112C244 112 266 128 272 164H148Z"
        fill="#14141B"
        stroke="#D4D4D8"
        strokeOpacity="0.4"
        strokeWidth="1.4"
      />
      {/* Suit Tie & Collar */}
      <path d="M196 114L210 144L224 114" stroke="#E50914" strokeWidth="1.6" />
      {/* Head & Beard */}
      <path
        d="M210 34C191 34 180 48 180 68C180 90 192 108 210 110C228 108 240 90 240 68C240 48 229 34 210 34Z"
        fill="#111116"
        stroke="#D4D4D8"
        strokeOpacity="0.6"
        strokeWidth="1.6"
      />
      {/* Iconic Hair & Beard Accent */}
      <path
        d="M180 62C180 42 194 30 210 30C226 30 240 42 240 62"
        stroke="#A1A1AA"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M186 84C192 103 200 109 210 110C220 109 228 103 234 84"
        fill="#0B0B10"
        stroke="#71717A"
        strokeWidth="1.4"
      />

      {/* Professor's Wire-Frame Glasses with subtle crimson holographic lens */}
      <rect x="186" y="61" width="20" height="13" rx="4" stroke="#F8FAFC" strokeWidth="1.8" fill="#060608" />
      <rect x="214" y="61" width="20" height="13" rx="4" stroke="#F8FAFC" strokeWidth="1.8" fill="#060608" />
      <path d="M206 67H214" stroke="#FF1E27" strokeWidth="1.8" />
      <rect x="188" y="63" width="16" height="9" rx="2" fill="url(#profLensGlint)" opacity="0.65" />
      <rect x="216" y="63" width="16" height="9" rx="2" fill="url(#profLensGlint)" opacity="0.65" />

      {/* Crisp Static Red Origami Crane (GPU-animated on container hover) */}
      <g className="transition-transform duration-300 group-hover:-translate-y-2">
        <path d="M312 108L332 94L356 90L338 110L312 108Z" fill="#E50914" stroke="#FF6B73" strokeWidth="1" />
        <path d="M328 96L334 78L344 93L328 96Z" fill="#FF1E27" />
        <path d="M332 108L326 122L339 110L332 108Z" fill="#99060D" />
      </g>

      {/* Telemetry Tags */}
      <text x="36" y="42" fill="#FF1E27" fontSize="9" fontFamily="JetBrains Mono, monospace" letterSpacing="2">
        OP // PROFESSOR&apos;S COMMAND
      </text>
      <text x="275" y="246" fill="#A1A1AA" fontSize="8.5" fontFamily="JetBrains Mono, monospace" letterSpacing="1.6">
        MINT FLOORPLAN v2.0
      </text>
    </svg>
  );
}

/**
 * Custom Domain Character Artwork & Micro-Animations for Targets 01–06
 */
export function DomainCharacterArtwork({ domainId }) {
  if (domainId === "agentic-ai") {
    // TARGET 01 // TOKYO: Hooded red-jumpsuit + dynamic crimson laser slash sweep
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit] opacity-15 group-hover:opacity-45 transition-opacity duration-300">
        <RedJumpsuitOperativeSVG
          hooded
          className="absolute -right-4 -bottom-6 w-36 h-48"
        />
        <div className="absolute -left-10 top-1/2 w-[140%] h-[2px] bg-gradient-to-r from-transparent via-[#FF1E27] to-transparent -rotate-12 opacity-40 group-hover:opacity-100 group-hover:translate-x-8 transition-all duration-500" />
      </div>
    );
  }

  if (domainId === "cyber-vault") {
    // TARGET 02 // BERLIN: Aristocratic silhouette + rotating precision vault-lock dial rings
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit] opacity-15 group-hover:opacity-45 transition-opacity duration-300">
        <svg viewBox="0 0 160 160" className="absolute -right-6 -bottom-6 w-40 h-40 group-hover:rotate-45 transition-transform duration-700" fill="none" aria-hidden="true">
          <circle cx="80" cy="80" r="62" stroke="#D4D4D8" strokeWidth="1.5" strokeDasharray="6 6" />
          <circle cx="80" cy="80" r="44" stroke="#FF1E27" strokeWidth="2" strokeDasharray="12 6" />
          <circle cx="80" cy="80" r="24" stroke="#E50914" strokeWidth="1.4" />
        </svg>
        <RedJumpsuitOperativeSVG
          hooded={false}
          className="absolute right-2 -bottom-6 w-28 h-40"
        />
      </div>
    );
  }

  if (domainId === "fintech-mint") {
    // TARGET 03 // DENVER: Dalí-masked operative + tumbling vintage Money Heist banknotes
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit] opacity-15 group-hover:opacity-45 transition-opacity duration-300">
        <RedJumpsuitOperativeSVG className="absolute -right-3 -bottom-6 w-32 h-44" />
        <MiniMoneyHeistNote
          variant="mint"
          className="absolute right-16 bottom-10 w-20 h-auto -rotate-12 group-hover:-translate-y-4 group-hover:rotate-6 transition-transform duration-500"
        />
        <MiniMoneyHeistNote
          variant="dali"
          className="absolute right-24 bottom-4 w-16 h-auto rotate-12 group-hover:-translate-y-5 group-hover:-rotate-6 transition-transform duration-700"
        />
      </div>
    );
  }

  if (domainId === "healthtech") {
    // TARGET 04 // NAIROBI: Operative silhouette + GPU-sliding mint-note press strip on hover
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit] opacity-15 group-hover:opacity-45 transition-opacity duration-300">
        <RedJumpsuitOperativeSVG flip className="absolute -right-4 -bottom-6 w-32 h-44" />
        <div className="absolute inset-x-0 bottom-0 h-8 border-t border-[#E50914]/40 bg-[#070709]/80 overflow-hidden">
          <div className="flex items-center gap-3 py-1 px-2 group-hover:-translate-x-8 transition-transform duration-500">
            <MiniMoneyHeistNote variant="professor" className="w-12 h-auto shrink-0" />
            <MiniMoneyHeistNote variant="dali" className="w-12 h-auto shrink-0" />
            <MiniMoneyHeistNote variant="mint" className="w-12 h-auto shrink-0" />
            <MiniMoneyHeistNote variant="professor" className="w-12 h-auto shrink-0" />
          </div>
        </div>
      </div>
    );
  }

  if (domainId === "smart-campus") {
    // TARGET 05 // RIO: Tech-operative silhouette with pulsing digital visor scanlines
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit] opacity-15 group-hover:opacity-45 transition-opacity duration-300">
        <RedJumpsuitOperativeSVG hooded className="absolute -right-3 -bottom-6 w-32 h-44" />
        <svg viewBox="0 0 140 80" className="absolute right-2 bottom-10 w-32 h-20" fill="none" aria-hidden="true">
          <path d="M10 20H130M20 35H120M30 50H110" stroke="#FF1E27" strokeWidth="1" strokeDasharray="4 4" />
          <circle cx="32" cy="20" r="2.5" fill="#FF1E27" />
          <circle cx="96" cy="35" r="2.5" fill="#F59E0B" />
          <circle cx="64" cy="50" r="2.5" fill="#F8FAFC" />
        </svg>
      </div>
    );
  }

  // TARGET 06 // PROFESSOR: Glasses silhouette + gliding red origami crane
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit] opacity-15 group-hover:opacity-45 transition-opacity duration-300">
      <ProfessorGlassesSVG className="absolute right-4 bottom-10 w-28 h-12 text-[#D4D4D8]" />
      <OrigamiBirdSVG className="absolute right-10 bottom-20 w-10 h-10 group-hover:-translate-y-2 group-hover:translate-x-2 transition-transform duration-500" />
    </div>
  );
}

/**
 * Crimson Wireframe Royal Mint of Spain / Vault Facade for Footer
 */
export function RoyalMintFacadeSVG({ className = "w-full h-28" }) {
  return (
    <svg
      viewBox="0 0 1200 130"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMax slice"
      className={className}
      aria-hidden="true"
    >
      {/* Classical Pediment & Roof */}
      <polygon points="600,12 810,50 390,50" stroke="#E50914" strokeOpacity="0.35" strokeWidth="1.4" />
      <line x1="80" y1="50" x2="1120" y2="50" stroke="#E50914" strokeOpacity="0.28" strokeWidth="1.2" />
      <line x1="60" y1="124" x2="1140" y2="124" stroke="#E50914" strokeOpacity="0.4" strokeWidth="1.4" />

      {/* Classical Columns */}
      {[140, 210, 280, 350, 420, 480, 540, 600, 660, 720, 780, 850, 920, 990, 1060].map(
        (x) => (
          <g key={x}>
            <rect
              x={x - 6}
              y="54"
              width="12"
              height="68"
              stroke="#E50914"
              strokeOpacity="0.24"
              strokeWidth="1"
            />
          </g>
        )
      )}

      {/* Vault Center Arch */}
      <path
        d="M565 124V86C565 68 635 68 635 86V124"
        stroke="#FF1E27"
        strokeOpacity="0.45"
        strokeWidth="1.6"
      />
    </svg>
  );
}
