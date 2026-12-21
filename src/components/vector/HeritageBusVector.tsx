"use client";

interface HeritageBusVectorProps {
  wheelRotation?: number;
  className?: string;
}

/**
 * Photorealistic Real-World Luxury Indian Tour Coach (1-Point Rear Perspective):
 * - Sleek metallic pearl-white & deep navy body with saffron-gold express livery
 * - Tinted panoramic rear windshield with realistic sky reflection
 * - Glowing LED brake lights, chrome exhausts, mudflaps & realistic rubber tires
 * - Soft ambient contact shadow for seamless integration onto real photography
 */
export function HeritageBusVector({
  wheelRotation = 0,
  className = "",
}: HeritageBusVectorProps) {
  const treadOffset = Math.sin((wheelRotation * Math.PI) / 180) * 2.5;

  return (
    <svg
      viewBox="0 0 220 230"
      className={className}
      role="img"
      aria-label="Explore India Luxury Tour Coach"
    >
      <defs>
        <linearGradient id="coachShell" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="55%" stopColor="#E2E8F0" />
          <stop offset="100%" stopColor="#94A3B8" />
        </linearGradient>
        <linearGradient id="coachNavy" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1E3A8A" />
          <stop offset="100%" stopColor="#0B1F3A" />
        </linearGradient>
        <linearGradient id="coachGlass" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0F172A" />
          <stop offset="45%" stopColor="#1E293B" />
          <stop offset="70%" stopColor="#38BDF8" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#020617" />
        </linearGradient>
        <linearGradient id="coachSaffron" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#EA580C" />
          <stop offset="50%" stopColor="#FFB703" />
          <stop offset="100%" stopColor="#FF6B00" />
        </linearGradient>
        <radialGradient id="tailGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FCA5A5" />
          <stop offset="45%" stopColor="#EF4444" />
          <stop offset="100%" stopColor="#991B1B" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="groundShadow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#020617" stopOpacity="0.72" />
          <stop offset="70%" stopColor="#020617" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#020617" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Soft Realistic Ambient Ground Shadow */}
      <ellipse cx="110" cy="216" rx="76" ry="12" fill="url(#groundShadow)" />

      {/* Dual Rear Heavy-Duty Rubber Tires */}
      {[62, 158].map((wx) => (
        <g key={wx}>
          <rect x={wx - 12} y="176" width="24" height="38" rx="5" fill="#0F172A" />
          <rect x={wx - 9} y="178" width="18" height="34" rx="3" fill="#1E293B" />
          <line
            x1={wx - 8}
            y1={190 + treadOffset}
            x2={wx + 8}
            y2={190 + treadOffset}
            stroke="#334155"
            strokeWidth="2.5"
          />
          <line
            x1={wx - 8}
            y1={202 + treadOffset}
            x2={wx + 8}
            y2={202 + treadOffset}
            stroke="#334155"
            strokeWidth="2.5"
          />
          {/* Rubber Mudflap */}
          <rect x={wx - 11} y="198" width="22" height="10" rx="1" fill="#020617" opacity="0.85" />
        </g>
      ))}

      {/* Rooftop AC Pod (Modern Luxury Coach) */}
      <rect x="76" y="42" width="68" height="12" rx="6" fill="#CBD5E1" />
      <rect x="82" y="44" width="56" height="5" rx="2.5" fill="#F8FAFC" />

      {/* Main Coach Body Shell */}
      <path
        d="M50 182 L50 68 C50 56 60 52 110 52 C160 52 170 56 170 68 L170 182 C170 190 164 194 156 194 L64 194 C56 194 50 190 50 182 Z"
        fill="url(#coachShell)"
      />

      {/* Side Mirror Arms */}
      <path d="M50 86 L40 84 L40 96 L48 96" fill="none" stroke="#1E293B" strokeWidth="2.5" />
      <rect x="36" y="80" width="6" height="14" rx="2" fill="#0F172A" />
      <path d="M170 86 L180 84 L180 96 L172 96" fill="none" stroke="#1E293B" strokeWidth="2.5" />
      <rect x="178" y="80" width="6" height="14" rx="2" fill="#0F172A" />

      {/* Deep Navy Lower Livery Band */}
      <path
        d="M50 132 L170 132 L170 182 C170 190 164 194 156 194 L64 194 C56 194 50 190 50 182 Z"
        fill="url(#coachNavy)"
      />

      {/* Vibrant Saffron-Gold Express Livery Stripe */}
      <rect x="50" y="128" width="120" height="7" fill="url(#coachSaffron)" />

      {/* Tinted Panoramic Rear Windshield */}
      <rect x="60" y="64" width="100" height="52" rx="8" fill="url(#coachGlass)" />
      {/* Subtle Diagonal Glass Reflection */}
      <polygon
        points="66,68 106,68 82,112 64,112"
        fill="#FFFFFF"
        fillOpacity="0.12"
      />
      {/* High-Mount LED Brake Strip */}
      <rect x="92" y="57" width="36" height="3.5" rx="1.5" fill="#EF4444" />

      {/* Rear Engine Grille Louvers */}
      <rect x="76" y="146" width="68" height="18" rx="3" fill="#091322" />
      {[150, 155, 160].map((ly) => (
        <line key={ly} x1="80" y1={ly} x2="140" y2={ly} stroke="#334155" strokeWidth="1.5" />
      ))}

      {/* "EXPLORE INDIA" Illuminated Rear Badge */}
      <rect x="82" y="170" width="56" height="13" rx="2.5" fill="#F8FAFC" />
      <text
        x="110"
        y="179"
        textAnchor="middle"
        fill="#0B1F3A"
        fontSize="6.2"
        fontWeight="800"
        letterSpacing="0.6"
        fontFamily="sans-serif"
      >
        EXPLORE INDIA
      </text>

      {/* Realistic Glowing LED Taillight Clusters */}
      <circle cx="63" cy="162" r="13" fill="url(#tailGlow)" opacity="0.65" />
      <circle cx="157" cy="162" r="13" fill="url(#tailGlow)" opacity="0.65" />

      <rect x="55" y="152" width="16" height="22" rx="4" fill="#7F1D1D" />
      <rect x="57" y="154" width="12" height="10" rx="2" fill="#EF4444" />
      <rect x="57" y="166" width="12" height="5" rx="2" fill="#F59E0B" />

      <rect x="149" y="152" width="16" height="22" rx="4" fill="#7F1D1D" />
      <rect x="151" y="154" width="12" height="10" rx="2" fill="#EF4444" />
      <rect x="151" y="166" width="12" height="5" rx="2" fill="#F59E0B" />

      {/* Chrome Rear Bumper & Twin Exhaust Tips */}
      <rect x="48" y="186" width="124" height="9" rx="4" fill="#334155" />
      <rect x="52" y="187" width="116" height="3" rx="1.5" fill="#94A3B8" />
      <circle cx="66" cy="196" r="3.2" fill="#CBD5E1" />
      <circle cx="154" cy="196" r="3.2" fill="#CBD5E1" />
    </svg>
  );
}
