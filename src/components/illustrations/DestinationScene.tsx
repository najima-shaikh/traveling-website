"use client";

import type { DestinationThemeKey } from "@/types";

interface DestinationSceneProps {
  themeKey: DestinationThemeKey;
  primaryColor: string;
  accentColor: string;
  className?: string;
}

export function DestinationScene({
  themeKey,
  primaryColor,
  accentColor,
  className = "",
}: DestinationSceneProps) {
  return (
    <div className={`relative overflow-hidden ${className}`} aria-hidden="true">
      {/* Kashmir Snowfall Particles */}
      {themeKey === "kashmir" && (
        <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
          {[12, 24, 38, 52, 67, 79, 91].map((left, idx) => (
            <span
              key={left}
              className="absolute top-0 h-1.5 w-1.5 rounded-full bg-white/80"
              style={{
                left: `${left}%`,
                animation: `snowfall ${5 + (idx % 3) * 1.8}s linear ${idx * 0.7}s infinite`,
              }}
            />
          ))}
        </div>
      )}

      <svg
        viewBox="0 0 640 360"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
      >
        {/* Atmospheric Sky */}
        <rect width="640" height="360" fill={primaryColor} fillOpacity="0.12" />
        <circle cx="510" cy="84" r="42" fill={accentColor} fillOpacity="0.28" />

        {themeKey === "kashmir" && (
          <>
            <path
              d="M0 260 L120 130 L240 215 L370 105 L510 205 L640 120 L640 360 L0 360 Z"
              fill="#1B4965"
              fillOpacity="0.35"
            />
            <path
              d="M370 105 L335 142 L362 135 L378 148 L398 134 Z"
              fill="#FFFFFF"
              fillOpacity="0.9"
            />
            <path
              d="M0 275 Q180 260 320 275 T640 270 L640 360 L0 360 Z"
              fill="#62B6CB"
              fillOpacity="0.4"
            />
            {/* Houseboat Silhouette */}
            <path d="M210 282 L370 282 L354 298 L226 298 Z" fill="#1B4965" />
            <rect x="240" y="254" width="98" height="28" rx="3" fill="#0F1D2C" />
            <path d="M234 254 L289 236 L344 254 Z" fill="#62B6CB" />
          </>
        )}

        {themeKey === "kolhapur" && (
          <>
            <path
              d="M0 250 Q160 175 320 230 T640 210 L640 360 L0 360 Z"
              fill="#7C3F1D"
              fillOpacity="0.28"
            />
            {/* Mahalaxmi / Maratha Temple Shikhara Silhouette */}
            <path
              d="M270 290 L270 210 L292 165 L312 125 L332 165 L354 210 L354 290 Z"
              fill="#7C3F1D"
              fillOpacity="0.85"
            />
            <rect x="240" y="245" width="144" height="45" fill="#7C3F1D" fillOpacity="0.65" />
            {/* Arch */}
            <path d="M298 290 L298 258 Q312 244 326 258 L326 290 Z" fill="#F9F1E7" />
            <rect y="290" width="640" height="70" fill="#D96B27" fillOpacity="0.25" />
          </>
        )}

        {themeKey === "solapur" && (
          <>
            {/* Deccan Plateau & Bhuikot Fort Bastions */}
            <path
              d="M0 265 Q210 220 430 255 L640 235 L640 360 L0 360 Z"
              fill="#8C5A2B"
              fillOpacity="0.28"
            />
            <rect x="160" y="210" width="320" height="75" fill="#8C5A2B" fillOpacity="0.72" />
            <path
              d="M160 210 h24 v-14 h24 v14 h24 v-14 h24 v14 h24 v-14 h24 v14 h24 v-14 h24 v14 h24 v-14 h24 v14 h24 v-14 h24 v14 h24 v-14 h16"
              fill="#8C5A2B"
            />
            {/* Woven Textile Motif Lines */}
            <path
              d="M0 315 L640 315 M0 330 L640 330"
              stroke="#C98A3E"
              strokeWidth="2"
              strokeDasharray="10 8"
            />
          </>
        )}

        {themeKey === "goa" && (
          <>
            {/* Ocean Waves */}
            <path
              d="M0 245 Q160 230 320 245 T640 240 L640 360 L0 360 Z"
              fill="#1B5E4A"
              fillOpacity="0.35"
            />
            <path
              d="M0 275 Q140 260 280 275 T560 275 L640 270 L640 360 L0 360 Z"
              fill="#E07A38"
              fillOpacity="0.28"
            />
            {/* Coconut Palm Trees */}
            <path d="M120 310 Q145 210 170 140" stroke="#1B5E4A" strokeWidth="8" fill="none" />
            <path d="M170 140 Q130 120 105 148 M170 140 Q210 118 232 148 M170 140 Q150 98 188 92" stroke="#1B5E4A" strokeWidth="5" fill="none" strokeLinecap="round" />
          </>
        )}

        {themeKey === "jaipur" && (
          <>
            <path d="M0 280 L640 280 L640 360 L0 360 Z" fill="#9E3B33" fillOpacity="0.24" />
            {/* Hawa Mahal Inspired Facade */}
            <rect x="190" y="155" width="260" height="130" rx="4" fill="#9E3B33" fillOpacity="0.78" />
            <path d="M220 155 Q320 100 420 155 Z" fill="#D98A2B" fillOpacity="0.65" />
            {[220, 265, 310, 355, 400].map((x) => (
              <rect key={x} x={x} y="185" width="18" height="28" rx="9" fill="#FBF2EC" />
            ))}
          </>
        )}

        {themeKey === "kerala" && (
          <>
            <path
              d="M0 250 Q200 220 420 250 T640 245 L640 360 L0 360 Z"
              fill="#1B4D3E"
              fillOpacity="0.32"
            />
            <path d="M0 285 Q180 272 360 285 T640 280 L640 360 L0 360 Z" fill="#6AA84F" fillOpacity="0.35" />
            {/* Kettuvallam Canopy */}
            <path d="M235 288 L395 288 L378 304 L252 304 Z" fill="#1B4D3E" />
            <path d="M265 288 Q315 240 365 288 Z" fill="#D96B27" fillOpacity="0.72" />
          </>
        )}

        {(themeKey === "manali" || themeKey === "ladakh") && (
          <>
            <path
              d="M0 255 L110 140 L230 220 L350 100 L480 205 L640 125 L640 360 L0 360 Z"
              fill={primaryColor}
              fillOpacity="0.45"
            />
            <path
              d="M0 290 L160 215 L310 265 L490 190 L640 260 L640 360 L0 360 Z"
              fill={primaryColor}
              fillOpacity="0.72"
            />
          </>
        )}

        {themeKey === "mumbai" && (
          <>
            {/* Marine Drive Promenade Curve & Gateway */}
            <path
              d="M0 275 Q280 240 640 280 L640 360 L0 360 Z"
              fill="#0F1D2C"
              fillOpacity="0.28"
            />
            <rect x="255" y="175" width="130" height="105" fill="#0F1D2C" fillOpacity="0.78" />
            <path d="M295 280 L295 225 Q320 198 345 225 L345 280 Z" fill="#F2EFE9" />
            <path d="M0 300 Q320 285 640 315" stroke="#D96B27" strokeWidth="4" fill="none" />
          </>
        )}

        {themeKey === "agra" && (
          <>
            {/* Taj Mahal Silhouette */}
            <rect y="280" width="640" height="80" fill="#138808" fillOpacity="0.22" />
            <rect x="220" y="210" width="200" height="70" fill="#FFFFFF" fillOpacity="0.92" />
            <path d="M275 210 Q320 120 365 210 Z" fill="#FFFFFF" fillOpacity="0.95" />
            <rect x="318" y="110" width="4" height="22" fill="#FFB703" />
            <rect x="195" y="165" width="12" height="115" fill="#FFFFFF" fillOpacity="0.88" />
            <rect x="433" y="165" width="12" height="115" fill="#FFFFFF" fillOpacity="0.88" />
            <path d="M300 280 L300 238 Q320 218 340 238 L340 280 Z" fill="#0B1F3A" fillOpacity="0.65" />
          </>
        )}
      </svg>
    </div>
  );
}
