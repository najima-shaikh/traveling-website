"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock, Sparkles, Users } from "lucide-react";
import type { TourPackage } from "@/types";
import { cn, formatINR } from "@/lib/utils";

export function PackagesExplorer({ packages }: { packages: TourPackage[] }) {
  const [selectedDest, setSelectedDest] = useState<string>("All");
  const [selectedDuration, setSelectedDuration] = useState<string>("All");

  const destinations = useMemo(
    () => ["All", ...Array.from(new Set(packages.map((p) => p.destination_name)))],
    [packages]
  );

  const filtered = useMemo(() => {
    return packages.filter((pkg) => {
      const matchDest =
        selectedDest === "All" || pkg.destination_name === selectedDest;
      const matchDur =
        selectedDuration === "All" ||
        (selectedDuration === "short" && pkg.duration_days <= 4) ||
        (selectedDuration === "medium" &&
          pkg.duration_days >= 5 &&
          pkg.duration_days <= 6) ||
        (selectedDuration === "long" && pkg.duration_days >= 7);
      return matchDest && matchDur;
    });
  }, [packages, selectedDest, selectedDuration]);

  return (
    <div>
      {/* Filter Controls */}
      <div className="flex flex-col gap-6 rounded-3xl border border-[#0F1D2C]/10 bg-white p-6 shadow-sm lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0F1D2C]/55">
            Filter by Destination
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {destinations.map((dest) => (
              <button
                key={dest}
                type="button"
                onClick={() => setSelectedDest(dest)}
                className={cn(
                  "rounded-full px-4 py-1.5 text-xs font-medium transition-colors",
                  selectedDest === dest
                    ? "bg-[#1B3B2B] text-white"
                    : "bg-[#F6F0E6] text-[#0F1D2C]/80 hover:bg-[#EAE0CF]"
                )}
              >
                {dest}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0F1D2C]/55">
            Travel Duration
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {[
              { id: "All", label: "Any Length" },
              { id: "short", label: "3 – 4 Days" },
              { id: "medium", label: "5 – 6 Days" },
              { id: "long", label: "7+ Days" },
            ].map((dur) => (
              <button
                key={dur.id}
                type="button"
                onClick={() => setSelectedDuration(dur.id)}
                className={cn(
                  "rounded-full px-4 py-1.5 text-xs font-medium transition-colors",
                  selectedDuration === dur.id
                    ? "bg-[#D96B27] text-white"
                    : "bg-[#F6F0E6] text-[#0F1D2C]/80 hover:bg-[#EAE0CF]"
                )}
              >
                {dur.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <div className="mt-12 rounded-3xl border border-[#0F1D2C]/10 bg-white p-12 text-center">
          <p className="font-display text-3xl font-semibold text-[#0F1D2C]">
            No exact package matches that filter
          </p>
          <p className="mt-2 text-sm text-[#0F1D2C]/70">
            We can craft a custom itinerary for any destination and duration.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#1B3B2B] px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-white"
          >
            <span>Request Custom Itinerary</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      ) : (
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {filtered.map((pkg) => (
            <article
              key={pkg.slug}
              className="group flex flex-col overflow-hidden rounded-3xl border border-[#0F1D2C]/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative h-64 w-full overflow-hidden">
                <Image
                  src={pkg.hero_image_url}
                  alt={pkg.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F1D2C]/75 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs text-white">
                  <span className="rounded-full bg-[#D96B27] px-3 py-1 font-semibold uppercase tracking-wider">
                    {pkg.destination_name}
                  </span>
                  <span className="rounded-full bg-[#0F1D2C]/75 px-3 py-1 font-mono">
                    {pkg.duration_days}D / {pkg.duration_nights}N
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-7">
                <div>
                  <h2 className="font-display text-3xl font-semibold text-[#0F1D2C]">
                    {pkg.title}
                  </h2>
                  <p className="mt-2 text-sm text-[#0F1D2C]/75">{pkg.subtitle}</p>
                  <ul className="mt-5 space-y-2 border-t border-[#0F1D2C]/10 pt-4 text-xs text-[#0F1D2C]/80">
                    {pkg.highlights.slice(0, 3).map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D96B27]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#0F1D2C]/10 pt-5">
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[#0F1D2C]/55">
                      Starting from
                    </p>
                    <p className="font-display text-2xl font-semibold text-[#1B3B2B]">
                      {formatINR(pkg.price_inr)}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-[#0F1D2C]/65">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" /> {pkg.duration_days}D
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Users className="h-3.5 w-3.5" /> {pkg.difficulty}
                    </span>
                  </div>
                  <Link
                    href={`/packages/${pkg.slug}`}
                    className="inline-flex items-center gap-2 rounded-full bg-[#0F1D2C] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-[#D96B27]"
                  >
                    <span>Day-Wise Timetable</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
