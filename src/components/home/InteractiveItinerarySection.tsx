"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, BedDouble, CalendarDays, MapPin, Sparkles, Utensils } from "lucide-react";
import type { TourPackage } from "@/types";
import { cn, formatINR } from "@/lib/utils";

export function InteractiveItinerarySection({
  packages,
}: {
  packages: TourPackage[];
}) {
  const [selectedSlug, setSelectedSlug] = useState(packages[0]?.slug ?? "");
  const activePkg =
    packages.find((p) => p.slug === selectedSlug) ?? packages[0];

  if (!activePkg) return null;

  return (
    <section
      id="itinerary"
      className="border-t border-[#0F1D2C]/10 bg-[#EAE0CF]/45 py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D96B27]">
              Chapter VI · Interactive Timetable
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-[#0F1D2C] sm:text-5xl">
              Explore Day-Wise Itineraries
            </h2>
            <p className="mt-3 text-base text-[#0F1D2C]/75">
              Select a curated route below to preview its day-by-day rhythm,
              handpicked stays, and regional highlights.
            </p>
          </div>
          <Link
            href={`/packages/${activePkg.slug}`}
            className="inline-flex w-fit items-center gap-2 rounded-full bg-[#1B3B2B] px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#F6F0E6] transition-colors hover:bg-[#D96B27]"
          >
            <span>Open Full Package</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Destination & Duration Selector Tabs */}
        <div className="mt-10 flex flex-wrap gap-3">
          {packages.map((pkg) => {
            const isActive = pkg.slug === activePkg.slug;
            return (
              <button
                key={pkg.slug}
                type="button"
                onClick={() => setSelectedSlug(pkg.slug)}
                className={cn(
                  "flex items-center gap-2.5 rounded-full border px-5 py-2.5 text-xs font-semibold transition-all duration-300",
                  isActive
                    ? "border-[#0F1D2C] bg-[#0F1D2C] text-[#F6F0E6] shadow-md"
                    : "border-[#0F1D2C]/15 bg-white/80 text-[#0F1D2C]/80 hover:border-[#D96B27] hover:bg-white"
                )}
              >
                <span>{pkg.destination_name}</span>
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 font-mono text-[10px]",
                    isActive
                      ? "bg-[#D96B27] text-white"
                      : "bg-[#EAE0CF] text-[#0F1D2C]/70"
                  )}
                >
                  {pkg.duration_days}D/{pkg.duration_nights}N
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Itinerary Timetable */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activePkg.slug}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
            className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12"
          >
            {/* Left Summary Card */}
            <div className="lg:col-span-4">
              <div className="sticky top-28 rounded-3xl border border-[#0F1D2C]/10 bg-white p-7 shadow-sm">
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D96B27]">
                  {activePkg.difficulty} Pace · {activePkg.group_size}
                </span>
                <h3 className="mt-2 font-display text-3xl font-semibold text-[#0F1D2C]">
                  {activePkg.title}
                </h3>
                <p className="mt-2 text-sm text-[#0F1D2C]/70">
                  {activePkg.subtitle}
                </p>

                <div className="mt-6 flex items-baseline justify-between border-y border-[#0F1D2C]/10 py-4">
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[#0F1D2C]/55">
                      Estimated Package
                    </p>
                    <p className="font-display text-3xl font-semibold text-[#1B3B2B]">
                      {formatINR(activePkg.price_inr)}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F6F0E6] px-3 py-1 font-mono text-xs text-[#0F1D2C]">
                    <CalendarDays className="h-3.5 w-3.5 text-[#D96B27]" />
                    {activePkg.duration_days} Days
                  </span>
                </div>

                <div className="mt-6">
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#0F1D2C]/60">
                    Journey Highlights
                  </p>
                  <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-[#0F1D2C]/80">
                    {activePkg.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D96B27]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={`/contact?destination=${encodeURIComponent(
                    activePkg.destination_name
                  )}&duration=${encodeURIComponent(
                    `${activePkg.duration_days} Days`
                  )}`}
                  className="mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-[#D96B27] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:bg-[#1B3B2B]"
                >
                  <span>Customize This Itinerary</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* Right Animated Timeline */}
            <div className="lg:col-span-8">
              <div className="relative pl-6 sm:pl-10">
                {/* Vertical Connecting Line */}
                <div
                  className="absolute top-3 bottom-3 left-2.5 w-[2px] bg-gradient-to-b from-[#D96B27] via-[#1B3B2B] to-[#3A7CA5] sm:left-4"
                  aria-hidden="true"
                />

                <div className="space-y-6">
                  {activePkg.itinerary.map((day, idx) => (
                    <motion.div
                      key={day.day}
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.35, delay: idx * 0.06 }}
                      className="relative rounded-2xl border border-[#0F1D2C]/10 bg-white/95 p-6 shadow-sm"
                    >
                      {/* Timeline Node Marker */}
                      <span
                        className="absolute -left-[25px] top-7 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#F6F0E6] bg-[#D96B27] text-[10px] font-bold text-white shadow sm:-left-[34px]"
                        aria-hidden="true"
                      />

                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#D96B27]">
                          Day 0{day.day}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-[#1B3B2B]">
                          <MapPin className="h-3.5 w-3.5" />
                          {day.location}
                        </span>
                      </div>

                      <h4 className="mt-1.5 font-display text-2xl font-semibold text-[#0F1D2C]">
                        {day.title}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-[#0F1D2C]/75">
                        {day.description}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-4 border-t border-[#0F1D2C]/10 pt-3.5 text-xs text-[#0F1D2C]/70">
                        <span className="inline-flex items-center gap-1.5">
                          <BedDouble className="h-3.5 w-3.5 text-[#3A7CA5]" />
                          {day.stay}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Utensils className="h-3.5 w-3.5 text-[#D96B27]" />
                          {day.meals}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
