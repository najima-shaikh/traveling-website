"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Clock, Users } from "lucide-react";
import type { TourPackage } from "@/types";
import { formatINR } from "@/lib/utils";

export function PopularPackages({ packages }: { packages: TourPackage[] }) {
  const featured = packages.slice(0, 4);

  return (
    <section className="bg-[#F6F0E6] py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D96B27]">
              Chapter V · Signature Trails
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-[#0F1D2C] sm:text-5xl">
              Popular Tour Packages
            </h2>
          </div>
          <Link
            href="/packages"
            className="inline-flex items-center gap-2 rounded-full border border-[#0F1D2C]/20 px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#0F1D2C] transition-colors hover:border-[#D96B27] hover:text-[#D96B27]"
          >
            <span>Explore All Packages</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2">
          {featured.map((pkg, idx) => (
            <motion.article
              key={pkg.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              className="group flex flex-col overflow-hidden rounded-3xl border border-[#0F1D2C]/10 bg-white shadow-sm transition-shadow duration-300 hover:shadow-xl"
            >
              <div className="relative h-64 w-full overflow-hidden">
                <Image
                  src={pkg.hero_image_url}
                  alt={pkg.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F1D2C]/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs text-white">
                  <span className="rounded-full bg-[#D96B27] px-3 py-1 font-semibold uppercase tracking-wider">
                    {pkg.destination_name}
                  </span>
                  <span className="rounded-full bg-[#0F1D2C]/75 px-3 py-1 font-mono backdrop-blur-sm">
                    {pkg.duration_days}D / {pkg.duration_nights}N
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-7">
                <div>
                  <h3 className="font-display text-2xl font-semibold text-[#0F1D2C] sm:text-3xl">
                    {pkg.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#0F1D2C]/70">{pkg.subtitle}</p>

                  <ul className="mt-5 space-y-2 border-t border-[#0F1D2C]/10 pt-4 text-xs text-[#0F1D2C]/80">
                    {pkg.highlights.slice(0, 3).map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D96B27]" />
                        <span>{item}</span>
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

                  <div className="flex items-center gap-4 text-xs text-[#0F1D2C]/65">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" /> {pkg.duration_days} Days
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Users className="h-3.5 w-3.5" /> Private
                    </span>
                  </div>

                  <Link
                    href={`/packages/${pkg.slug}`}
                    className="inline-flex items-center gap-2 rounded-full bg-[#0F1D2C] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F6F0E6] transition-colors hover:bg-[#D96B27]"
                  >
                    <span>View Itinerary</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
