"use client";

import Image from "next/image";

interface TajMahalVectorSceneProps {
  /** Local normalized progress within the Agra chapter (0 to 1) */
  localProgress: number;
}

/**
 * Real-World Cinematic Taj Mahal Scene:
 * - High-resolution real Taj Mahal photography with 2.5D forward dolly-zoom
 *   aligned on the central walkway & archway
 * - Smooth atmospheric transition into real Mughal sandstone & marble interior
 *   as the luxury coach enters the monument
 */
export function TajMahalVectorScene({
  localProgress,
}: TajMahalVectorSceneProps) {
  const approachT = Math.min(1, localProgress / 0.62);
  const exteriorScale = 1 + approachT * 0.48;

  const interiorOpacity =
    localProgress <= 0.56 ? 0 : Math.min(1, (localProgress - 0.56) / 0.2);
  const interiorScale = 1 + Math.max(0, localProgress - 0.56) * 0.35;

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#0B1F3A]">
      {/* Real Taj Mahal Exterior (Symmetrical Central Pathway View) */}
      <div
        className="absolute inset-0 will-change-transform"
        style={{
          transform: `scale(${exteriorScale})`,
          transformOrigin: "50% 54%",
        }}
      >
        <Image
          src="https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1920&q=85"
          alt="Taj Mahal, Agra at golden hour"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Real Mughal Marble & Sandstone Interior Transition */}
      {interiorOpacity > 0.01 && (
        <div
          className="absolute inset-0 will-change-transform"
          style={{
            opacity: interiorOpacity,
            transform: `scale(${interiorScale})`,
            transformOrigin: "50% 50%",
          }}
        >
          <Image
            src="https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1920&q=85"
            alt="Inside Mughal monument archway in Agra"
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/65 via-transparent to-[#0B1F3A]/40" />
        </div>
      )}

      {/* Subtle Warm Golden-Hour Atmosphere & Edge Vignette */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgba(255, 183, 3, 0.14) 0%, rgba(11, 31, 58, 0.42) 100%)",
        }}
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0B1F3A]/65 to-transparent" />
    </div>
  );
}
