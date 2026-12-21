"use client";

import Image from "next/image";

interface KashmirVectorSceneProps {
  /** Local normalized progress within the Kashmir chapter (0 to 1) */
  localProgress: number;
}

/**
 * Real-World Cinematic Kashmir Himalayas & Dal Lake Scene:
 * - High-resolution snow-capped Himalayan mountain peaks & alpine valley photography
 * - Layered 2.5D forward parallax zoom & cross-dissolve from snowy Himalayan pass to Dal Lake
 * - Soft realistic falling snow & drifting alpine mist
 */
export function KashmirVectorScene({
  localProgress,
}: KashmirVectorSceneProps) {
  const himalayaScale = 1 + localProgress * 0.34;
  const dalLakeOpacity =
    localProgress <= 0.48 ? 0 : Math.min(1, (localProgress - 0.48) / 0.28);
  const dalLakeScale = 1 + Math.max(0, localProgress - 0.48) * 0.24;

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#0B1F3A]">
      {/* Layer 1: Real Snow-Capped Himalayan Peaks & Alpine Highway */}
      <div
        className="absolute inset-0 will-change-transform"
        style={{
          transform: `scale(${himalayaScale})`,
          transformOrigin: "50% 46%",
        }}
      >
        <Image
          src="https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1920&q=85"
          alt="Snow-capped Himalayan peaks and mountain road in Kashmir"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Layer 2: Real Kashmir Dal Lake & Mountain Backdrop */}
      {dalLakeOpacity > 0.01 && (
        <div
          className="absolute inset-0 will-change-transform"
          style={{
            opacity: dalLakeOpacity,
            transform: `scale(${dalLakeScale})`,
            transformOrigin: "50% 50%",
          }}
        >
          <Image
            src="https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1920&q=85"
            alt="Dal Lake houseboats and Himalayan mountains in Kashmir"
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
      )}

      {/* Soft Realistic Snowfall Particles */}
      <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
        {[6, 14, 22, 31, 40, 49, 58, 67, 76, 85, 93].map((left, idx) => (
          <span
            key={left}
            className="absolute top-0 rounded-full bg-white/80 blur-[0.5px]"
            style={{
              left: `${left}%`,
              width: idx % 2 === 0 ? "5px" : "3px",
              height: idx % 2 === 0 ? "5px" : "3px",
              animation: `snowfall ${4.2 + (idx % 4) * 1.2}s linear ${idx * 0.4}s infinite`,
            }}
          />
        ))}
      </div>

      {/* Crisp Alpine Atmospheric Vignette */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 42%, rgba(186, 230, 253, 0.08) 0%, rgba(11, 31, 58, 0.48) 100%)",
        }}
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#0B1F3A]/75 to-transparent" />
    </div>
  );
}
