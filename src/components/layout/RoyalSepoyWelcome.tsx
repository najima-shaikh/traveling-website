"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Compass, X } from "lucide-react";

interface GreetingItem {
  hello: string;
  language: string;
  subtitle: string;
}

const GREETINGS: GreetingItem[] = [
  {
    hello: "नमस्ते!",
    language: "Hindi",
    subtitle: "Royal welcome to Explore India",
  },
  {
    hello: "नमस्कार!",
    language: "Marathi",
    subtitle: "Kolhapur & Solapur await you",
  },
  {
    hello: "खम्मा घणी!",
    language: "Rajasthani",
    subtitle: "Padharo Mhare Desh · Jaipur",
  },
  {
    hello: "آداب!",
    language: "Kashmiri · Urdu",
    subtitle: "Step into Kashmir's valleys",
  },
  {
    hello: "നമസ്കാരം!",
    language: "Malayalam",
    subtitle: "Sail Kerala's emerald backwaters",
  },
  {
    hello: "வணக்கம்!",
    language: "Tamil",
    subtitle: "Warmest heritage greetings",
  },
  {
    hello: "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ!",
    language: "Punjabi",
    subtitle: "Himalayan trails & flavours",
  },
  {
    hello: "કેમ છો!",
    language: "Gujarati",
    subtitle: "Craft, colour & hospitality",
  },
  {
    hello: "নমস্কার!",
    language: "Bengali",
    subtitle: "Stories of art & architecture",
  },
  {
    hello: "Hello!",
    language: "English",
    subtitle: "Discover India, one journey at a time",
  },
];

function RoyalSepoySVG({ isWaving }: { isWaving: boolean }) {
  return (
    <svg
      viewBox="0 0 140 165"
      className="h-28 w-24 drop-shadow-[0_10px_18px_rgba(11,31,58,0.45)] sm:h-32 sm:w-28"
      role="img"
      aria-label="Royal Indian Palace Sepoy welcoming guests"
    >
      <defs>
        <linearGradient id="sepoyTunic" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#9F1239" />
          <stop offset="100%" stopColor="#6B0F2B" />
        </linearGradient>
        <linearGradient id="sepoyGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FDE68A" />
          <stop offset="50%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>
        <linearGradient id="sepoyTurban" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FF6B00" />
          <stop offset="50%" stopColor="#FFB703" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
      </defs>

      {/* Ground Shadow */}
      <ellipse cx="68" cy="156" rx="38" ry="6" fill="#0B1F3A" fillOpacity="0.28" />

      {/* Ceremonial Golden Spear (Bhala) in Left Hand */}
      <g>
        <line x1="25" y1="22" x2="25" y2="152" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
        {/* Golden Spearhead */}
        <path
          d="M25 4 L32 22 L25 27 L18 22 Z"
          fill="url(#sepoyGold)"
          stroke="#0B1F3A"
          strokeWidth="1.5"
        />
        {/* Decorative Crimson Tassel */}
        <path d="M25 28 L19 42 L31 42 Z" fill="#DC2626" stroke="#0B1F3A" strokeWidth="1.2" />
      </g>

      {/* Boots / Mojari */}
      <path d="M46 146 L58 146 L58 154 L42 154 C42 149 44 146 46 146 Z" fill="#0B1F3A" />
      <path d="M78 146 L90 146 C92 146 94 149 94 154 L78 154 Z" fill="#0B1F3A" />

      {/* Ivory Churidar Trousers */}
      <rect x="50" y="120" width="12" height="28" rx="4" fill="#FFFBEB" stroke="#0B1F3A" strokeWidth="1.8" />
      <rect x="74" y="120" width="12" height="28" rx="4" fill="#FFFBEB" stroke="#0B1F3A" strokeWidth="1.8" />

      {/* Royal Ruby Angarkha Coat */}
      <path
        d="M42 126 L46 76 C48 68 58 66 68 66 C78 66 88 68 90 76 L94 126 Z"
        fill="url(#sepoyTunic)"
        stroke="#0B1F3A"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />

      {/* Burnished Gold Collar & Frogging Buttons */}
      <path d="M56 67 L68 78 L80 67" fill="none" stroke="url(#sepoyGold)" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="68" y1="76" x2="68" y2="122" stroke="#FDE68A" strokeWidth="2" />
      {[84, 94, 104].map((by) => (
        <circle key={by} cx="72" cy={by} r="2.2" fill="#FDE68A" />
      ))}

      {/* Saffron-Gold Kamarbandh (Royal Waist Sash) */}
      <rect x="44" y="106" width="48" height="10" rx="3" fill="url(#sepoyGold)" stroke="#0B1F3A" strokeWidth="1.8" />
      <path d="M76 116 L84 134 L72 132 Z" fill="#FFB703" stroke="#0B1F3A" strokeWidth="1.5" />

      {/* Left Arm Holding Spear */}
      <path
        d="M46 78 C34 86 28 96 26 104"
        fill="none"
        stroke="#9F1239"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <circle cx="25" cy="105" r="5.5" fill="#FDBA74" stroke="#0B1F3A" strokeWidth="1.8" />

      {/* Animated Waving / Saluting Right Arm */}
      <motion.g
        animate={
          isWaving
            ? { rotate: [0, -14, 6, -12, 0] }
            : { rotate: 0 }
        }
        transition={{
          duration: 2.2,
          repeat: Infinity,
          repeatDelay: 1.5,
          ease: "easeInOut",
        }}
        style={{ originX: "90px", originY: "80px" }}
      >
        <path
          d="M90 78 C105 74 114 64 116 52"
          fill="none"
          stroke="#9F1239"
          strokeWidth="10"
          strokeLinecap="round"
        />
        {/* Golden Cuff */}
        <circle cx="114" cy="57" r="5.2" fill="#D4AF37" />
        {/* Welcoming Hand */}
        <circle cx="117" cy="49" r="5.8" fill="#FDBA74" stroke="#0B1F3A" strokeWidth="1.8" />
      </motion.g>

      {/* Head & Friendly Royal Face */}
      <circle cx="68" cy="50" r="17" fill="#FDBA74" stroke="#0B1F3A" strokeWidth="2.2" />
      {/* Expressive Eyes */}
      <circle cx="62" cy="48" r="2.1" fill="#0B1F3A" />
      <circle cx="74" cy="48" r="2.1" fill="#0B1F3A" />
      {/* Royal Handlebar Mustache */}
      <path
        d="M55 54 Q61 51 68 54 Q75 51 81 54"
        fill="none"
        stroke="#0B1F3A"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {/* Warm Smile */}
      <path
        d="M62 58 Q68 63 74 58"
        fill="none"
        stroke="#9F1239"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Ornate Royal Pagri (Turban) + Kalgi Plume */}
      <path
        d="M48 40 C48 22 88 22 88 40 C88 44 82 46 68 46 C54 46 48 44 48 40 Z"
        fill="url(#sepoyTurban)"
        stroke="#0B1F3A"
        strokeWidth="2.2"
      />
      <path d="M51 35 Q68 42 85 35" fill="none" stroke="#9F1239" strokeWidth="3.5" />
      <path d="M53 29 Q68 36 83 29" fill="none" stroke="#FFFBEB" strokeWidth="2" />
      {/* Kalgi Brooch & Feather */}
      <path
        d="M68 25 C64 14 70 8 76 12 C74 17 72 22 68 25 Z"
        fill="#FFFBEB"
        stroke="#0B1F3A"
        strokeWidth="1.4"
      />
      <circle cx="68" cy="27" r="3.8" fill="#D4AF37" stroke="#0B1F3A" strokeWidth="1.4" />
    </svg>
  );
}

function subscribeReducedMotion(callback: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

export function RoyalSepoyWelcome() {
  const pathname = usePathname();
  const [greetingIndex, setGreetingIndex] = useState(0);
  const [minimized, setMinimized] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  const isAdminRoute = pathname?.startsWith("/admin");

  useEffect(() => {
    if (minimized || reducedMotion) return;
    const timer = setInterval(() => {
      setGreetingIndex((prev) => (prev + 1) % GREETINGS.length);
    }, 2800);
    return () => clearInterval(timer);
  }, [minimized, reducedMotion]);

  if (isAdminRoute) {
    return null;
  }

  const current = GREETINGS[greetingIndex];

  if (minimized) {
    return (
      <button
        type="button"
        onClick={() => setMinimized(false)}
        className="fixed right-5 bottom-5 z-40 inline-flex items-center gap-2 rounded-full border-2 border-[#D4AF37] bg-[#0B1F3A] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#FDE68A] shadow-xl transition-transform hover:-translate-y-0.5"
        aria-label="Show Royal Palace Guard greeting"
      >
        <Compass className="h-4 w-4 text-[#FF6B00]" />
        <span>Namaste · Darban</span>
      </button>
    );
  }

  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-2 sm:right-6 sm:bottom-6">
      {/* Optional Expanded Quick-Menu Popover */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="w-64 rounded-2xl border-2 border-[#D4AF37]/60 bg-[#0B1F3A] p-4 text-white shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#FFB703]">
                Royal Concierge
              </span>
              <button
                type="button"
                onClick={() => setExpanded(false)}
                className="rounded-full p-1 text-white/60 hover:bg-white/10 hover:text-white"
                aria-label="Close welcome menu"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
            <p className="mt-1.5 font-display text-xl font-bold text-white">
              Atithi Devo Bhava
            </p>
            <p className="mt-1 text-xs text-white/75">
              Our royal palace guard welcomes you to Explore India. Where shall we
              begin?
            </p>
            <div className="mt-3 flex flex-col gap-2">
              <Link
                href="/destinations"
                onClick={() => setExpanded(false)}
                className="flex items-center justify-between rounded-xl bg-white/10 px-3 py-2 text-xs font-semibold text-white hover:bg-white/20"
              >
                <span>Explore Destinations</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#FFB703]" />
              </Link>
              <Link
                href="/contact"
                onClick={() => setExpanded(false)}
                className="flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#FF6B00] to-[#FFB703] px-3 py-2 text-xs font-bold uppercase tracking-wider text-[#0B1F3A]"
              >
                <span>Plan Your Trip</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Speech Bubble + Royal Palace Sepoy Row */}
      <div className="flex items-end gap-2">
        {/* Multilingual Greeting Speech Bubble */}
        <div className="relative mb-7 max-w-[205px] rounded-2xl border-2 border-[#D4AF37] bg-[#FFFDF8] px-3.5 py-2.5 shadow-xl">
          <button
            type="button"
            onClick={() => setMinimized(true)}
            className="absolute -top-2 -left-2 flex h-5 w-5 items-center justify-center rounded-full border border-[#0B1F3A]/20 bg-white text-[#0B1F3A]/70 shadow-xs hover:bg-[#FF6B00] hover:text-white"
            aria-label="Minimize palace guard"
          >
            <X className="h-3 w-3" />
          </button>

          <button
            type="button"
            onClick={() =>
              setGreetingIndex((prev) => (prev + 1) % GREETINGS.length)
            }
            className="w-full text-left"
            title="Click to see next language greeting"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={current.language}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.22 }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-xl font-bold leading-none text-[#9F1239]">
                    {current.hello}
                  </span>
                  <span className="rounded-full bg-[#FFF3E0] px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[#FF6B00]">
                    {current.language}
                  </span>
                </div>
                <p className="mt-1 text-[11px] font-medium leading-snug text-[#0B1F3A]/80">
                  {current.subtitle}
                </p>
              </motion.div>
            </AnimatePresence>
          </button>

          {/* Speech Bubble Pointer Triangle */}
          <span
            className="absolute -right-2 bottom-4 h-3.5 w-3.5 rotate-45 border-t-2 border-r-2 border-[#D4AF37] bg-[#FFFDF8]"
            aria-hidden="true"
          />
        </div>

        {/* Animated Royal Palace Sepoy Character */}
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="group relative cursor-pointer transition-transform duration-300 hover:scale-105 focus:outline-none"
          aria-label="Royal Palace Guard — click to open welcome options"
        >
          <RoyalSepoySVG isWaving={!reducedMotion} />
        </button>
      </div>
    </div>
  );
}
