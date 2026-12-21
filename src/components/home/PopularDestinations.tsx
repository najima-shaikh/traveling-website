"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";
import type { Destination } from "@/types";

export function PopularDestinations({
  destinations,
}: {
  destinations: Destination[];
}) {
  const featured = destinations.slice(0, 6);

  return (
    <section className="bg-[#F6F0E6] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D96B27]">
              Chapter II · Curated Regions
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-[#0F1D2C] sm:text-5xl">
              Destinations with a Distinct Pulse
            </h2>
          </div>
          <Link
            href="/destinations"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#1B3B2B] transition-colors hover:text-[#D96B27]"
          >
            <span>View All 9 Destinations</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Asymmetrical Editorial Grid */}
        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-12">
          {featured.map((dest, idx) => {
            const isWide = idx === 0 || idx === 3;
            return (
              <motion.article
                key={dest.slug}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: (idx % 3) * 0.1 }}
                className={
                  isWide ? "md:col-span-7" : "md:col-span-5"
                }
              >
                <Link
                  href={`/destinations/${dest.slug}`}
                  className="group relative block overflow-hidden rounded-3xl bg-[#0F1D2C]"
                >
                  <div className="relative h-[380px] w-full overflow-hidden sm:h-[430px]">
                    <Image
                      src={dest.hero_image_url}
                      alt={`${dest.name} landscape — ${dest.tagline}`}
                      fill
                      sizes={isWide ? "(max-width: 768px) 100vw, 58vw" : "(max-width: 768px) 100vw, 42vw"}
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F1D2C]/90 via-[#0F1D2C]/25 to-transparent" />
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-7 text-[#F6F0E6]">
                    <div className="flex items-center justify-between gap-4">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#EE8A46]">
                        <MapPin className="h-3 w-3" />
                        {dest.region}
                      </span>
                      <span className="rounded-full border border-white/25 px-3 py-1 text-[11px] text-white/90 backdrop-blur-sm">
                        {dest.estimated_duration}
                      </span>
                    </div>

                    <h3 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">
                      {dest.name}
                    </h3>
                    <p className="mt-1.5 max-w-lg text-sm text-[#F6F0E6]/80">
                      {dest.tagline}
                    </p>

                    <div className="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-transform duration-300 group-hover:translate-x-1.5">
                      <span>Read Destination Dossier</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#EE8A46]" />
                    </div>
                  </div>
                </Link>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
