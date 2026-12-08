import React from "react";

/**
 * Inline React Money Heist Banknote component for Hero, About, Domains & Footer
 */
export function MiniMoneyHeistNote({
  variant = "professor",
  className = "w-36 h-[74px]",
}) {
  const isMint = variant === "mint";
  const isDali = variant === "dali";
  const denom = isMint ? "500" : "100";
  const serial = isMint ? "RM-2027-500" : isDali ? "LC-SVCE-100" : "NN-2027-001";
  const borderCol = isMint ? "#F59E0B" : "#E50914";
  const accent = isMint ? "#F59E0B" : "#FF1E27";

  return (
    <svg
      viewBox="0 0 220 112"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="1.5"
        y="1.5"
        width="217"
        height="109"
        rx="4"
        fill={isMint ? "#171108" : "#12090c"}
        stroke={borderCol}
        strokeWidth="1.8"
      />
      <rect
        x="6"
        y="6"
        width="208"
        height="100"
        rx="2"
        stroke="#D4D4D8"
        strokeOpacity="0.4"
        strokeWidth="0.8"
        strokeDasharray="3 2"
      />
      <rect x="78" y="6" width="5" height="100" fill={accent} fillOpacity="0.18" />

      <circle cx="19" cy="19" r="9.5" fill="#060608" stroke={borderCol} strokeWidth="1" />
      <text x="19" y="22.5" textAnchor="middle" fill="#F8FAFC" fontFamily="Oswald, sans-serif" fontSize="9.5" fontWeight="700">
        {denom}
      </text>

      <circle cx="201" cy="19" r="9.5" fill="#060608" stroke="#D4D4D8" strokeOpacity="0.55" strokeWidth="0.9" />
      <text x="201" y="22.5" textAnchor="middle" fill={accent} fontFamily="JetBrains Mono, monospace" fontSize="10.5" fontWeight="700">
        ₹
      </text>

      <circle cx="19" cy="93" r="9.5" fill="#060608" stroke="#D4D4D8" strokeOpacity="0.55" strokeWidth="0.9" />
      <text x="19" y="96.5" textAnchor="middle" fill={accent} fontFamily="JetBrains Mono, monospace" fontSize="10.5" fontWeight="700">
        €
      </text>

      <circle cx="201" cy="93" r="9.5" fill="#060608" stroke={borderCol} strokeWidth="1" />
      <text x="201" y="96.5" textAnchor="middle" fill="#F8FAFC" fontFamily="Oswald, sans-serif" fontSize="9.5" fontWeight="700">
        {denom}
      </text>

      <text x="110" y="18" textAnchor="middle" fill="#D4D4D8" fontFamily="Oswald, sans-serif" fontSize="8" fontWeight="700" letterSpacing="1.6">
        MONEY HEIST // NEU₹ONEXUS
      </text>
      <text x="110" y="26.5" textAnchor="middle" fill={accent} fontFamily="JetBrains Mono, monospace" fontSize="5.4" letterSpacing="1.2">
        ROYAL MINT OF CODE · SVCE
      </text>

      {/* Left Infinity Seal */}
      <ellipse cx="44" cy="58" rx="21" ry="24" fill="#060608" fillOpacity="0.45" stroke="#D4D4D8" strokeOpacity="0.3" strokeWidth="0.9" strokeDasharray="2 2" />
      <path
        d="M35 55 C30 55 27 57.5 27 60 C27 62.5 30 65 35 65 C39 65 42 61.5 44 60 C46 58.5 49 55 53 55 C58 55 61 57.5 61 60 C61 62.5 58 65 53 65 C49 65 46 61.5 44 60 C42 58.5 39 55 35 55 Z"
        stroke="#D4D4D8"
        strokeOpacity="0.8"
        strokeWidth="1.5"
      />
      <text x="44" y="76" textAnchor="middle" fill={accent} fontFamily="JetBrains Mono, monospace" fontSize="5.2">
        {serial}
      </text>

      {/* Right Engraved Portrait */}
      <ellipse cx="150" cy="59" rx="32" ry="28" stroke={borderCol} strokeOpacity="0.45" strokeWidth="1" />
      {isMint ? (
        <g>
          <polygon points="150,37 182,50 118,50" stroke="#D4D4D8" strokeWidth="1.1" />
          <line x1="116" y1="82" x2="184" y2="82" stroke="#D4D4D8" strokeWidth="1.1" />
          <rect x="126" y="53" width="5" height="27" stroke="#D4D4D8" strokeWidth="0.9" />
          <rect x="147.5" y="53" width="5" height="27" stroke="#F59E0B" strokeWidth="1" />
          <rect x="169" y="53" width="5" height="27" stroke="#D4D4D8" strokeWidth="0.9" />
        </g>
      ) : (
        <g>
          <path
            d="M150 33 C138 33 131 44 131 57 C131 71 139 84 150 86 C161 84 169 71 169 57 C169 44 162 33 150 33 Z"
            fill="#060608"
            fillOpacity="0.75"
            stroke="#D4D4D8"
            strokeWidth="1.2"
          />
          {isDali ? (
            <>
              <path d="M137 49 L146 52 M163 49 L154 52" stroke="#FF1E27" strokeWidth="1.5" />
              <circle cx="141" cy="56" r="1.4" fill="#FF1E27" />
              <circle cx="159" cy="56" r="1.4" fill="#FF1E27" />
              <path d="M150 68 C144 68 135 70 131 61 M150 68 C156 68 165 70 169 61" stroke="#D4D4D8" strokeWidth="1.5" strokeLinecap="round" />
            </>
          ) : (
            <>
              <rect x="135" y="50" width="12" height="8" rx="2.5" stroke="#F8FAFC" strokeWidth="1.2" fill="#060608" />
              <rect x="153" y="50" width="12" height="8" rx="2.5" stroke="#F8FAFC" strokeWidth="1.2" fill="#060608" />
              <line x1="147" y1="54" x2="153" y2="54" stroke="#FF1E27" strokeWidth="1.3" />
            </>
          )}
        </g>
      )}
    </svg>
  );
}
