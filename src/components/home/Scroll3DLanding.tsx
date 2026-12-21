"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  Check,
  MapPin,
  Sparkles,
  Ticket,
  Utensils,
} from "lucide-react";
import { TravelGuideVector } from "@/components/vector/TravelGuideVector";
import { cn, formatINR } from "@/lib/utils";

interface ChapterData {
  key: "agra" | "kashmir";
  chapter: "Agra" | "Kashmir";
  slug: string;
  stageLabel: string;
  specialityTitle: string;
  specialityDetail: string;
  specialityTag: string;
  packageTitle: string;
  duration: string;
  priceInr: number;
  offerings: string[];
  guideName: string;
  guideLine: string;
  bookLabel: string;
  exploreLabel: string;
}

const CHAPTERS: Record<"agra" | "kashmir", ChapterData> = {
  agra: {
    key: "agra",
    chapter: "Agra",
    slug: "agra",
    stageLabel: "Speciality 01 · Taj Mahal, Agra",
    specialityTitle: "Agra Petha & Mughlai Biryani",
    specialityDetail:
      "Rose & saffron-infused translucent winter melon petha paired with slow-cooked dum biryani and Pietra Dura marble inlay.",
    specialityTag: "Agra Culinary & Marble Heritage",
    packageTitle: "Taj Mahal Sunrise Express",
    duration: "2D / 1N",
    priceInr: 14500,
    offerings: [
      "Priority sunrise Taj Mahal entry",
      "Agra Fort & Mehtab Bagh sunset",
      "Private chauffeur & Mughlai dinner",
    ],
    guideName: "Aarav · Agra Guide",
    guideLine: "Namaste! Ready for priority sunrise Taj entry & Agra Petha?",
    bookLabel: "Book Agra Ticket",
    exploreLabel: "Explore Agra",
  },
  kashmir: {
    key: "kashmir",
    chapter: "Kashmir",
    slug: "kashmir",
    stageLabel: "Speciality 02 · Himalayas & Dal Lake",
    specialityTitle: "Saffron Kahwa & Royal Wazwan",
    specialityDetail:
      "Steaming almond-cardamom saffron tea and 36-course Kashmiri Wazwan served beside snow-capped Himalayan peaks and Dal Lake.",
    specialityTag: "Kashmir Mountain Kitchen",
    packageTitle: "Lakes, Snow & Houseboats",
    duration: "6D / 5N",
    priceInr: 48500,
    offerings: [
      "2 nights cedar houseboat on Nigeen Lake",
      "Gulmarg Gondola snow peak ascent",
      "Pahalgam valley & shikara sunrise ride",
    ],
    guideName: "Tariq · Kashmir Guide",
    guideLine: "Welcome to Kashmir! Sip warm Kahwa while we book your houseboat.",
    bookLabel: "Book Kashmir Ticket",
    exploreLabel: "Explore Kashmir",
  },
};

export function Scroll3DLanding() {
  const sectionRef = useRef<HTMLElement>(null);
  const percentTextRef = useRef<HTMLSpanElement>(null);
  const [isKashmirPhase, setIsKashmirPhase] = useState(false);
  const [isTajHidden, setIsTajHidden] = useState(false);
  const [showCards, setShowCards] = useState(false);
  const [selectedCardKey, setSelectedCardKey] = useState<"agra" | "kashmir">(
    "kashmir"
  );

  // Direct 1:1 scroll-linked progress (Lenis already provides smooth inertia)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const pct = Math.round(v * 100);
    if (percentTextRef.current && pct < 78) {
      percentTextRef.current.textContent = `Scroll · ${pct}%`;
    }
    const nextTajHidden = pct >= 38;
    const nextKashmirPhase = pct >= 42;
    const nextShowCards = v >= 0.78;

    setIsTajHidden((prev) => (prev === nextTajHidden ? prev : nextTajHidden));
    setIsKashmirPhase((prev) =>
      prev === nextKashmirPhase ? prev : nextKashmirPhase
    );
    setShowCards((prev) => (prev === nextShowCards ? prev : nextShowCards));
  });

  // =========================================================
  // SECTION 1: AGRA / TAJ MAHAL (0.00 -> 0.45) — Warm Amber Glow
  // =========================================================
  const tajBgY = useTransform(scrollYProgress, [0, 0.45], ["0%", "-12%"]);
  const tajBgScale = useTransform(scrollYProgress, [0, 0.45], [1, 1.16]);
  const tajTextY = useTransform(scrollYProgress, [0, 0.36], ["0%", "-40%"]);
  const tajTextOpacity = useTransform(scrollYProgress, [0, 0.28, 0.4], [1, 1, 0]);
  const tajForegroundY = useTransform(scrollYProgress, [0, 0.45], ["0%", "-26%"]);

  // =========================================================
  // ORGANIC SILHOUETTE CURTAIN WIPE (0.20 -> 0.68)
  // =========================================================
  const curtainY = useTransform(
    scrollYProgress,
    [0.2, 0.44, 0.68],
    ["105%", "0%", "-115%"]
  );

  // =========================================================
  // SECTION 2: KASHMIR HIMALAYAS (0.42 -> 1.00) — Cool Volumetric Cyan
  // =========================================================
  const kashmirOpacity = useTransform(scrollYProgress, [0.38, 0.46], [0, 1]);
  const kashmirBgY = useTransform(scrollYProgress, [0.42, 1], ["8%", "-8%"]);
  const kashmirBgScale = useTransform(scrollYProgress, [0.42, 1], [1.08, 1.22]);
  const kashmirTextY = useTransform(scrollYProgress, [0.44, 0.78], ["26%", "-16%"]);
  const kashmirTextOpacity = useTransform(
    scrollYProgress,
    [0.44, 0.54, 0.74, 0.82],
    [0, 1, 1, 0]
  );
  const kashmirBouldersY = useTransform(
    scrollYProgress,
    [0.42, 0.82],
    ["45%", "0%"]
  );

  const activeCard = CHAPTERS[selectedCardKey];

  return (
    <section
      ref={sectionRef}
      id="bus-journey-3d"
      className="relative h-[340vh] w-full bg-[#060911]"
    >
      {/* Sticky Full-Screen 4-Layer Parallax Diorama */}
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        {/* ===================================================== */}
        {/* LAYER 1 (SECTION 1): REAL TAJ MAHAL + WARM AMBER GLOW */}
        {/* ===================================================== */}
        <motion.div
          className="absolute inset-0 will-change-transform"
          style={{ y: tajBgY, scale: tajBgScale }}
        >
          <Image
            src="https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1400&q=80"
            alt="Taj Mahal, Agra — India's iconic marble wonder at golden sunrise"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center brightness-95 contrast-105"
          />
          {/* Warm Amber Horizon Radial Glow */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 50% 44%, rgba(255, 183, 3, 0.24) 0%, rgba(11, 19, 43, 0.68) 78%)",
            }}
          />
        </motion.div>

        {/* Section 1 Foreground Silhouetted Mountain/Mughal Framing (moves faster) */}
        <motion.div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-44 will-change-transform"
          style={{ y: tajForegroundY }}
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 1440 220"
            preserveAspectRatio="none"
            className="h-full w-full"
          >
            <path
              d="M0 220 L0 110 L140 65 L290 135 L430 95 L540 165 L720 185 L900 165 L1010 95 L1150 135 L1300 65 L1440 110 L1440 220 Z"
              fill="#060911"
            />
          </svg>
        </motion.div>

        {/* Section 1 Centered Uppercase Editorial Typography & Pill CTA */}
        <motion.div
          className={cn(
            "pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center",
            isTajHidden && "hidden"
          )}
          style={{ y: tajTextY, opacity: tajTextOpacity }}
        >
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#FFB703]/40 bg-[#060911]/70 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.24em] text-[#FFB703] backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Agra · The Crown of Marble</span>
          </span>
          <h1 className="max-w-4xl font-display text-4xl font-bold uppercase leading-[1.04] tracking-[0.06em] text-white drop-shadow-[0_6px_28px_rgba(0,0,0,0.8)] sm:text-6xl lg:text-7xl">
            Discover India,
            <br />
            <span className="text-[#FFB703]">Crafted</span> by Time.
          </h1>
          <p className="mt-4 max-w-lg text-xs leading-relaxed text-white/85 sm:text-sm">
            From the ivory-marble splendour of the Taj Mahal to the timeless
            craftsmanship and flavours of Agra.
          </p>
          <div className="pointer-events-auto mt-7">
            <Link
              href="/destinations/agra"
              className="inline-flex items-center gap-2 rounded-full bg-[#0B1F3A]/90 px-7 py-3 text-[11px] font-bold uppercase tracking-[0.2em] text-white ring-1 ring-[#FFB703]/50 backdrop-blur-md transition-all hover:-translate-y-0.5 hover:bg-[#FFB703] hover:text-[#060B14]"
            >
              <span>Explore Agra</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </motion.div>

        {/* ===================================================== */}
        {/* LAYER 2 (SECTION 2): REAL KASHMIR HIMALAYAS + CYAN MIST */}
        {/* ===================================================== */}
        <motion.div
          className={cn(
            "absolute inset-0 z-10 overflow-hidden bg-[#060B14]",
            !isKashmirPhase && "pointer-events-none"
          )}
          style={{ opacity: kashmirOpacity }}
        >
          {/* Background Snow-Capped Kashmir Himalayas & Dal Lake */}
          <motion.div
            className="absolute inset-0 will-change-transform"
            style={{ y: kashmirBgY, scale: kashmirBgScale }}
          >
            <Image
              src="https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1400&q=80"
              alt="Snow-capped Kashmir Himalayas and Dal Lake — India's crown jewel"
              fill
              sizes="100vw"
              className="object-cover object-center brightness-95 contrast-105"
            />
            {/* Volumetric Cool Cyan-Blue Mist & Spotlight */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at 50% 45%, rgba(56, 189, 248, 0.22) 0%, rgba(6, 11, 20, 0.72) 82%)",
              }}
            />
          </motion.div>

          {/* Soft Realistic Snowfall */}
          <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
            {[8, 17, 26, 35, 46, 57, 68, 77, 86, 94].map((left, idx) => (
              <span
                key={left}
                className="absolute top-0 rounded-full bg-white/85 blur-[0.4px]"
                style={{
                  left: `${left}%`,
                  width: idx % 2 === 0 ? "4px" : "3px",
                  height: idx % 2 === 0 ? "4px" : "3px",
                  animation: `snowfall ${4.2 + (idx % 3) * 1.2}s linear ${idx * 0.4}s infinite`,
                }}
              />
            ))}
          </div>

          {/* Section 2 Midground Floating Headline & Pill CTA */}
          <motion.div
            className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center"
            style={{ y: kashmirTextY, opacity: kashmirTextOpacity }}
          >
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/40 bg-[#060B14]/75 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.24em] text-[#7DD3FC] backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Kashmir · The Himalayan Crown</span>
            </span>
            <h2 className="max-w-4xl font-display text-4xl font-bold uppercase leading-[1.04] tracking-[0.06em] text-white drop-shadow-[0_6px_28px_rgba(0,0,0,0.85)] sm:text-6xl lg:text-7xl">
              Our Showcase,
              <br />
              <span className="text-[#7DD3FC]">Your</span> Adventure.
            </h2>
            <p className="mt-4 max-w-lg text-xs leading-relaxed text-white/85 sm:text-sm">
              Glide across Dal Lake aboard cedar houseboats beneath snow-dusted
              Himalayan ridges and saffron-scented valleys.
            </p>
            <div className="pointer-events-auto mt-7">
              <Link
                href="/destinations/kashmir"
                className="inline-flex items-center gap-2 rounded-full bg-[#0B1F3A]/90 px-7 py-3 text-[11px] font-bold uppercase tracking-[0.2em] text-white ring-1 ring-[#7DD3FC]/50 backdrop-blur-md transition-all hover:-translate-y-0.5 hover:bg-[#38BDF8] hover:text-[#060B14]"
              >
                <span>Explore Kashmir</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </motion.div>

          {/* Section 2 Foreground Craggy Himalayan Boulders Framing Left & Right (1.4x speed) */}
          <motion.div
            className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-60 will-change-transform"
            style={{ y: kashmirBouldersY }}
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 1440 280"
              preserveAspectRatio="none"
              className="h-full w-full"
            >
              <path
                d="M0 280 L0 60 L130 105 L240 165 L370 215 L520 265 L920 265 L1070 215 L1200 165 L1310 105 L1440 60 L1440 280 Z"
                fill="#060911"
              />
            </svg>
          </motion.div>
        </motion.div>

        {/* ===================================================== */}
        {/* ORGANIC JAGGED SILHOUETTE CURTAIN WIPE (1.5x Speed)   */}
        {/* ===================================================== */}
        <motion.div
          className="pointer-events-none absolute inset-x-0 -top-[20vh] z-30 h-[140vh] will-change-transform"
          style={{ y: curtainY }}
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 1440 1000"
            preserveAspectRatio="none"
            className="h-full w-full"
          >
            <path
              d="M0 160 L120 75 L240 135 L390 40 L530 120 L680 30 L830 125 L980 45 L1120 130 L1270 60 L1440 145 L1440 840 L1280 925 L1110 855 L950 940 L780 865 L610 950 L450 860 L280 935 L130 850 L0 915 Z"
              fill="#060911"
            />
          </svg>
        </motion.div>

        {/* Minimal Top-Right Scroll Indicator */}
        <div className="pointer-events-none absolute top-20 right-5 z-40 sm:top-22 sm:right-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#060911]/80 px-4 py-2 text-[11px] font-bold uppercase tracking-wider text-white shadow-lg">
            <ArrowDown className="h-3.5 w-3.5 animate-bounce text-[#FFB703]" />
            <span ref={percentTextRef}>
              {showCards ? "Specialities Ready · Scroll" : "Scroll · 0%"}
            </span>
          </div>
        </div>

        {/* ===================================================== */}
        {/* POST-ANIMATION REVEAL: Cards appear AFTER animation!  */}
        {/* ===================================================== */}
        <div
          className={cn(
            "absolute inset-x-0 bottom-6 z-40 mx-auto max-w-6xl px-5 transition-all duration-700 sm:bottom-8 sm:px-8",
            showCards
              ? "pointer-events-auto translate-y-0 opacity-100"
              : "pointer-events-none translate-y-10 opacity-0"
          )}
        >
          {/* Destination Switcher */}
          <div className="mb-4 flex justify-center gap-2.5">
            {(["agra", "kashmir"] as const).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setSelectedCardKey(key)}
                className={cn(
                  "rounded-full px-5 py-2 text-xs font-bold uppercase tracking-wider shadow-md transition-all",
                  selectedCardKey === key
                    ? "bg-gradient-to-r from-[#FF6B00] to-[#FFB703] text-[#0B1F3A]"
                    : "bg-[#0B1F3A]/85 text-white/85 ring-1 ring-white/25 hover:bg-[#0B1F3A]"
                )}
              >
                {key === "agra" ? "Agra · Taj Mahal" : "Kashmir · Himalayas"}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:items-end">
            {/* LEFT CARD: Indian Speciality */}
            <aside className="rounded-3xl border border-[#FF6B00]/30 bg-[#FFFDF8]/95 p-5 shadow-2xl backdrop-blur-md md:col-span-6">
              <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-[#FF6B00]">
                <MapPin className="h-3.5 w-3.5" />
                <span>{activeCard.stageLabel}</span>
              </div>

              <div className="mt-3 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#138808]">
                <Utensils className="h-3.5 w-3.5" />
                <span>{activeCard.chapter} Speciality</span>
              </div>

              <h2 className="mt-1 font-display text-3xl font-bold leading-tight text-[#0B1F3A]">
                {activeCard.specialityTitle}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#0B1F3A]/75">
                {activeCard.specialityDetail}
              </p>
              <p className="mt-4 inline-block rounded-full bg-[#FFF3E0] px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#FF6B00]">
                {activeCard.specialityTag}
              </p>
            </aside>

            {/* RIGHT CARD: Travel Guide & Booking */}
            <aside className="rounded-3xl border border-white/20 bg-[#0B1F3A]/95 p-5 text-white shadow-2xl backdrop-blur-md md:col-span-6">
              <div className="flex items-center gap-3 rounded-2xl bg-white/10 p-3">
                <TravelGuideVector
                  city={activeCard.slug}
                  className="h-14 w-14 shrink-0"
                />
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#FFB703]">
                    {activeCard.guideName}
                  </p>
                  <p className="mt-0.5 text-xs leading-snug text-white/90">
                    &ldquo;{activeCard.guideLine}&rdquo;
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-2xl font-bold text-white">
                  {activeCard.packageTitle}
                </h3>
                <span className="font-display text-2xl font-bold text-[#FFB703]">
                  {formatINR(activeCard.priceInr)}{" "}
                  <span className="font-sans text-xs font-normal text-white/70">
                    / {activeCard.duration}
                  </span>
                </span>
              </div>

              <ul className="mt-3 space-y-1.5 text-xs text-white/85">
                {activeCard.offerings.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4ADE80]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  href={`/contact?destination=${encodeURIComponent(activeCard.chapter)}`}
                  className="flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FF6B00] to-[#FFB703] px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#0B1F3A] shadow-md transition-transform hover:-translate-y-0.5"
                >
                  <Ticket className="h-4 w-4" />
                  <span>{activeCard.bookLabel}</span>
                </Link>
                <Link
                  href={`/destinations/${activeCard.slug}`}
                  className="flex items-center justify-center gap-1.5 rounded-full border border-white/25 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-white/10"
                >
                  <span>{activeCard.exploreLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
