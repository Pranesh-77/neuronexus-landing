import React from "react";

const VARIANT_CONFIG = {
  "outer-left": {
    headTilt: -3,
    gazeX: 1.5,
    hoodShade: "#8F050D",
    suitGradStart: "#C40A16",
    suitGradEnd: "#6B0409",
  },
  "inner-left": {
    headTilt: 1.5,
    gazeX: 1,
    hoodShade: "#9E060F",
    suitGradStart: "#DC0C19",
    suitGradEnd: "#78040B",
  },
  "inner-right": {
    headTilt: -1.5,
    gazeX: -1,
    hoodShade: "#9E060F",
    suitGradStart: "#DC0C19",
    suitGradEnd: "#78040B",
  },
  "outer-right": {
    headTilt: 3,
    gazeX: -1.5,
    hoodShade: "#8F050D",
    suitGradStart: "#C40A16",
    suitGradEnd: "#6B0409",
  },
};

/**
 * Reusable Dalí mask face used both inside operative hoods and held by The Professor.
 */
function DaliMaskFace({ idPrefix, gazeX = 0 }) {
  const skinGradId = `${idPrefix}-mask-skin`;
  return (
    <g>
      <defs>
        <linearGradient id={skinGradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F5CCB0" />
          <stop offset="65%" stopColor="#E6AE8A" />
          <stop offset="100%" stopColor="#C98A65" />
        </linearGradient>
      </defs>

      {/* Mask Base Contour */}
      <path
        d="M90 42 C68 42 56 59 57 84 C58 107 69 128 90 132 C111 128 122 107 123 84 C124 59 112 42 90 42 Z"
        fill={`url(#${skinGradId})`}
        stroke="#09090B"
        strokeWidth="3"
        strokeLinejoin="round"
      />

      {/* Temple & Jaw Comic Shading */}
      <path
        d="M62 72 C61 95 69 117 86 127 C74 120 67 101 66 76 Z"
        fill="#B67652"
        opacity="0.45"
      />
      <path
        d="M118 72 C119 95 111 117 94 127 C106 120 113 101 114 76 Z"
        fill="#B67652"
        opacity="0.35"
      />

      {/* Forehead / Cheekbone Creases */}
      <path d="M77 56 Q90 53 103 56" stroke="#8C5336" strokeWidth="1.3" strokeLinecap="round" fill="none" />

      {/* Expressive Dalí Brows */}
      <path
        d="M65 69 Q74 60 84 67"
        stroke="#09090B"
        strokeWidth="3.2"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M96 67 Q106 60 115 69"
        stroke="#09090B"
        strokeWidth="3.2"
        strokeLinecap="round"
        fill="none"
      />

      {/* Wide Expressive Eyes */}
      <ellipse cx="75" cy="77" rx="7.2" ry="6.2" fill="#FFFFFF" stroke="#09090B" strokeWidth="2.2" />
      <ellipse cx="105" cy="77" rx="7.2" ry="6.2" fill="#FFFFFF" stroke="#09090B" strokeWidth="2.2" />
      <circle cx={75 + gazeX} cy="77.2" r="2.9" fill="#09090B" />
      <circle cx={105 + gazeX} cy="77.2" r="2.9" fill="#09090B" />
      <circle cx={73.8 + gazeX} cy="75.8" r="1" fill="#FFFFFF" />
      <circle cx={103.8 + gazeX} cy="75.8" r="1" fill="#FFFFFF" />

      {/* Sculpted Nose */}
      <path
        d="M89.5 76 L87 95 Q90 98 93.5 95 L91.5 78"
        stroke="#09090B"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="#D89872"
      />

      {/* Iconic Upturned Dalí Handlebar Mustache */}
      <path
        d="M90 103 C83 102 74 108 66 105 C60 103 59 95 62 91 C63 97 67 101 73 100 C80 99 85 96 90 99 C95 96 100 99 107 100 C113 101 117 97 118 91 C121 95 120 103 114 105 C106 108 97 102 90 103 Z"
        fill="#09090B"
      />

      {/* Subtle Mouth & Chin Dimple */}
      <path d="M82 114 Q90 116 98 114" stroke="#09090B" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      <path d="M86 122 Q90 124 94 122" stroke="#8C5336" strokeWidth="1.5" strokeLinecap="round" fill="none" />
    </g>
  );
}

/**
 * Red-hooded Dalí-masked operative SVG seated behind the crimson card's top border.
 */
export function FooterOperativeSVG({ variant = "inner-left", className = "" }) {
  const cfg = VARIANT_CONFIG[variant] || VARIANT_CONFIG["inner-left"];
  const suitId = `footer-op-suit-${variant}`;
  const hoodId = `footer-op-hood-${variant}`;

  return (
    <svg
      viewBox="0 0 180 205"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={suitId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={cfg.suitGradStart} />
          <stop offset="100%" stopColor={cfg.suitGradEnd} />
        </linearGradient>
        <linearGradient id={hoodId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#EB1422" />
          <stop offset="65%" stopColor={cfg.hoodShade} />
          <stop offset="100%" stopColor="#420206" />
        </linearGradient>
      </defs>

      {/* Jumpsuit Torso & Shoulders */}
      <path
        d="M14 205 L24 162 C29 143 47 134 68 130 L112 130 C133 134 151 143 156 162 L166 205 Z"
        fill={`url(#${suitId})`}
        stroke="#09090B"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      {/* Shoulder Fold Highlights */}
      <path
        d="M32 162 C41 149 54 143 66 141"
        stroke="#FF5C66"
        strokeOpacity="0.45"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M148 162 C139 149 126 143 114 141"
        stroke="#520207"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      {/* Zipper & Lapel Stitching */}
      <path d="M90 135 V205" stroke="#09090B" strokeWidth="3.2" />
      <path d="M72 135 L90 156 L108 135" stroke="#09090B" strokeWidth="2.6" strokeLinejoin="round" fill="#520308" />
      <path d="M48 176 L58 205M132 176 L122 205" stroke="#09090B" strokeWidth="2.4" strokeLinecap="round" />

      {/* Hood & Masked Head */}
      <g transform={`rotate(${cfg.headTilt} 90 86)`}>
        {/* Outer Hood */}
        <path
          d="M90 18 C52 18 37 47 39 86 C41 117 56 138 90 140 C124 138 139 117 141 86 C143 47 128 18 90 18 Z"
          fill={`url(#${hoodId})`}
          stroke="#09090B"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        {/* Deep Inner Hood Shadow */}
        <path
          d="M90 29 C61 29 48 53 49 85 C50 112 63 130 90 132 C117 130 130 112 131 85 C132 53 119 29 90 29 Z"
          fill="#260205"
          stroke="#09090B"
          strokeWidth="2.4"
        />
        {/* Dalí Mask */}
        <DaliMaskFace idPrefix={`op-${variant}`} gazeX={cfg.gazeX} />
      </g>
    </svg>
  );
}

/**
 * Centerpiece Professor SVG seated ON the crimson card's top border with legs overlapping in front.
 * Exposes separate refs for the waving wrist, crimson motion ticks, and held Dalí mask.
 */
export function FooterProfessorSVG({
  waveHandRef,
  waveTicksRef,
  heldMaskRef,
  className = "",
}) {
  return (
    <svg
      viewBox="0 0 340 340"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="profSuitDark" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3B3B45" />
          <stop offset="55%" stopColor="#26262E" />
          <stop offset="100%" stopColor="#141419" />
        </linearGradient>
        <linearGradient id="profTrousers" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2D2D36" />
          <stop offset="100%" stopColor="#17171C" />
        </linearGradient>
        <linearGradient id="profSkin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F2C3A3" />
          <stop offset="100%" stopColor="#D79973" />
        </linearGradient>
        <linearGradient id="profHair" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3A2419" />
          <stop offset="100%" stopColor="#1A0F0A" />
        </linearGradient>
      </defs>

      {/* Subtle Seated Shadow Under Legs */}
      <ellipse cx="182" cy="238" rx="74" ry="11" fill="#060608" opacity="0.45" />

      {/* Crimson Motion Ticks Near Waving Hand */}
      <g ref={waveTicksRef} style={{ transformOrigin: "88px 72px" }}>
        <path
          d="M72 62 C64 53 62 46 66 44 C70 43 76 50 78 59 C79 63 74 65 72 62 Z"
          fill="#FF1E27"
          stroke="#09090B"
          strokeWidth="1.8"
        />
        <path
          d="M84 52 C80 43 81 36 85 36 C89 36 91 44 89 52 C88 55 85 55 84 52 Z"
          fill="#FF1E27"
          stroke="#09090B"
          strokeWidth="1.8"
        />
      </g>

      {/* Raised Right Arm + Animated Waving Hand */}
      <g>
        {/* Sleeve */}
        <path
          d="M126 116 L96 164 C91 171 81 171 76 164 L54 134 L72 121 L88 143 L112 106 Z"
          fill="url(#profSuitDark)"
          stroke="#09090B"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        {/* White Shirt Cuff */}
        <path
          d="M52 136 L73 121 L76 127 L55 142 Z"
          fill="#F4F4F5"
          stroke="#09090B"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Animated Waving Hand Group (origin at wrist) */}
        <g
          ref={waveHandRef}
          style={{ transformOrigin: "61px 128px", transformBox: "view-box" }}
        >
          <path
            d="M56 130 C49 124 38 119 30 113 C26 110 30 105 35 108 L46 116 L36 99 C33 94 38 90 42 95 L52 110 L48 91 C47 85 53 84 55 90 L59 108 L60 91 C61 85 67 86 67 92 L65 111 L72 103 C75 99 80 103 77 108 C73 115 72 123 68 128 Z"
            fill="url(#profSkin)"
            stroke="#09090B"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          {/* Palm crease */}
          <path d="M53 120 Q60 117 65 121" stroke="#B67652" strokeWidth="1.6" strokeLinecap="round" />
        </g>
      </g>

      {/* Suit Torso, White Shirt & Diagonal Striped Tie */}
      <g>
        {/* Inner Jacket Back / Waist */}
        <path
          d="M116 108 C120 96 136 90 162 90 C188 90 202 98 206 114 L208 194 L112 192 Z"
          fill="url(#profSuitDark)"
          stroke="#09090B"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        {/* White Dress Shirt V-Front */}
        <path
          d="M144 92 L182 93 L167 188 L153 188 Z"
          fill="#F8FAFC"
          stroke="#09090B"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Diagonal Striped Tie */}
        <g>
          <path
            d="M159 102 L169 102 L167 114 L161 114 Z"
            fill="#27272A"
            stroke="#09090B"
            strokeWidth="2"
          />
          <path
            d="M161 114 L167 114 L172 174 L163 187 L155 174 Z"
            fill="#1F1F24"
            stroke="#09090B"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Diagonal Stripes clipped manually within tie */}
          <path d="M158 130 L169 124" stroke="#D4D4D8" strokeWidth="2.4" />
          <path d="M157 146 L170 139" stroke="#E50914" strokeWidth="2.4" />
          <path d="M156 162 L171 155" stroke="#D4D4D8" strokeWidth="2.4" />
          <path d="M157 175 L169 169" stroke="#E50914" strokeWidth="2.2" />
        </g>
        {/* Jacket Lapels */}
        <path
          d="M143 92 L130 112 L143 121 L137 131 L154 188 L143 188 L119 132 Z"
          fill="#32323B"
          stroke="#09090B"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <path
          d="M182 93 L194 114 L181 122 L187 132 L168 188 L178 188 L201 133 Z"
          fill="#2B2B33"
          stroke="#09090B"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
      </g>

      {/* Left Arm + Held Dalí Mask (Subtle Tilt Group) */}
      <g>
        {/* Back Arm */}
        <path
          d="M196 112 L222 152 L212 194 L194 188 L202 154 L186 130 Z"
          fill="#222229"
          stroke="#09090B"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {/* Animated Held Dalí Mask */}
        <g
          ref={heldMaskRef}
          style={{ transformOrigin: "238px 168px", transformBox: "view-box" }}
        >
          <g transform="translate(174, 88) scale(0.72) rotate(11 90 86)">
            <DaliMaskFace idPrefix="prof-held" gazeX={-1} />
          </g>
        </g>
        {/* Fingers Holding Mask Edge */}
        <path
          d="M232 162 C239 158 245 162 243 168 C247 172 246 179 240 181 C242 186 237 191 230 188 C224 186 223 177 226 170 Z"
          fill="url(#profSkin)"
          stroke="#09090B"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
      </g>

      {/* Seated Legs & Black Dress Shoes Overlapping Crimson Card Top Edge */}
      <g>
        {/* Back/Right Leg Thigh + Shin */}
        <path
          d="M168 184 L224 181 C238 181 247 192 251 212 L263 266 L236 271 L222 214 L170 218 Z"
          fill="#1D1D24"
          stroke="#09090B"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        {/* Front/Left Seated Leg Thigh + Shin */}
        <path
          d="M120 186 C115 204 123 220 144 222 L193 224 L208 282 L236 276 L218 205 C215 191 203 185 186 185 Z"
          fill="url(#profTrousers)"
          stroke="#09090B"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        {/* Trouser Crease Lines */}
        <path d="M148 204 L196 206 L217 272" stroke="#52525E" strokeOpacity="0.45" strokeWidth="2" strokeLinecap="round" />

        {/* Back Shoe (Viewer's Right) */}
        <g>
          <path d="M240 268 L259 264 L261 274 L242 278 Z" fill="#18181B" stroke="#09090B" strokeWidth="2" />
          <path
            d="M238 273 L263 271 L281 279 C289 283 291 290 284 293 L242 294 C235 294 234 285 238 273 Z"
            fill="#1A1A20"
            stroke="#09090B"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path d="M254 276 L264 281 M259 274 L269 279" stroke="#52525B" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M238 291 H286" stroke="#3F3F46" strokeWidth="2.5" strokeLinecap="round" />
        </g>

        {/* Front Shoe (Viewer's Left) */}
        <g>
          <path d="M212 279 L232 275 L234 286 L214 289 Z" fill="#18181B" stroke="#09090B" strokeWidth="2" />
          <path
            d="M209 284 L235 282 L254 291 C262 295 263 304 256 306 L213 307 C205 307 204 296 209 284 Z"
            fill="#222229"
            stroke="#09090B"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path d="M225 288 L236 293 M230 286 L241 291" stroke="#71717A" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M209 304 H257" stroke="#3F3F46" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      </g>

      {/* Professor Head, Beard, Hair & Wire-Rimmed Glasses */}
      <g>
        {/* Neck & Shirt Collar */}
        <path d="M154 80 V97 H172 V80 Z" fill="#D49570" stroke="#09090B" strokeWidth="2.4" />
        <path
          d="M145 86 L159 102 L164 94 L152 84 Z"
          fill="#FFFFFF"
          stroke="#09090B"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M180 86 L168 102 L164 94 L175 84 Z"
          fill="#FFFFFF"
          stroke="#09090B"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />

        {/* Ears */}
        <ellipse cx="141" cy="60" rx="4.5" ry="7.5" fill="#D79973" stroke="#09090B" strokeWidth="2.4" />
        <ellipse cx="187" cy="61" rx="4.5" ry="7.5" fill="#D79973" stroke="#09090B" strokeWidth="2.4" />

        {/* Head Base */}
        <path
          d="M142 46 C142 30 186 30 186 46 L185 69 C184 85 174 94 164 94 C153 94 143 85 142 69 Z"
          fill="url(#profSkin)"
          stroke="#09090B"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />

        {/* Beard & Mustache */}
        <path
          d="M142 66 C144 77 151 82 158 82 C161 82 162 80 164 80 C166 80 167 82 170 82 C177 82 184 77 186 66 L185 73 C182 88 173 95 164 95 C154 95 145 88 143 73 Z"
          fill="#1B120E"
          stroke="#09090B"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* Mustache & Calm Lip Line */}
        <path
          d="M154 75 Q164 71 174 75 Q170 79 164 78 Q158 79 154 75 Z"
          fill="#1B120E"
        />
        <path d="M158 80 Q164 82 170 80" stroke="#E5B293" strokeWidth="1.6" strokeLinecap="round" fill="none" />

        {/* Tousled Dark Hair */}
        <path
          d="M138 56 C135 38 143 21 163 18 C181 15 193 29 190 49 C189 55 186 58 184 55 C184 44 179 38 171 37 C163 36 155 41 148 41 C144 46 144 53 142 58 C140 59 139 58 138 56 Z"
          fill="url(#profHair)"
          stroke="#09090B"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <path
          d="M151 28 C160 24 171 24 179 30"
          stroke="#593B2C"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Eyes & Nose */}
        <path d="M149 51 Q154 49 159 51" stroke="#09090B" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M169 51 Q174 49 179 51" stroke="#09090B" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="154" cy="57" r="2.1" fill="#09090B" />
        <circle cx="174" cy="57" r="2.1" fill="#09090B" />
        <path d="M164 56 L162 68 Q164 70 167 68" stroke="#09090B" strokeWidth="1.9" strokeLinecap="round" fill="none" />

        {/* Signature Thick-Rimmed Glasses */}
        <rect
          x="145"
          y="50.5"
          width="16.5"
          height="12.5"
          rx="3.2"
          fill="#FFFFFF"
          fillOpacity="0.12"
          stroke="#09090B"
          strokeWidth="2.8"
        />
        <rect
          x="166.5"
          y="50.5"
          width="16.5"
          height="12.5"
          rx="3.2"
          fill="#FFFFFF"
          fillOpacity="0.12"
          stroke="#09090B"
          strokeWidth="2.8"
        />
        <path d="M161.5 55.5 H166.5" stroke="#09090B" strokeWidth="2.6" />
        <path d="M142 54.5 H145M183 54.5 H186" stroke="#09090B" strokeWidth="2.2" />
        {/* Lens Glint */}
        <path d="M148 53 L152 60M170 53 L174 60" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="1.4" strokeLinecap="round" />
      </g>
    </svg>
  );
}
