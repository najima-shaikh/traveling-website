import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BedDouble,
  Check,
  Clock,
  MapPin,
  Sparkles,
  Users,
  Utensils,
  X,
} from "lucide-react";
import { getTourPackageBySlug, getTourPackages } from "@/lib/queries/public";
import { formatINR } from "@/lib/utils";

export async function generateStaticParams() {
  const packages = await getTourPackages();
  return packages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pkg = await getTourPackageBySlug(slug);
  if (!pkg) return { title: "Package Not Found" };

  return {
    title: `${pkg.title} (${pkg.duration_days}D/${pkg.duration_nights}N)`,
    description: pkg.subtitle,
    alternates: { canonical: `/packages/${pkg.slug}` },
    openGraph: {
      title: `${pkg.title} | Explore India`,
      description: pkg.subtitle,
      images: [{ url: pkg.hero_image_url, alt: pkg.title }],
    },
  };
}

export default async function PackageDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pkg = await getTourPackageBySlug(slug);

  if (!pkg) {
    notFound();
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: pkg.title,
    description: pkg.subtitle,
    itinerary: pkg.itinerary.map((d) => ({
      "@type": "TouristAttraction",
      name: `Day ${d.day}: ${d.title}`,
      description: d.description,
    })),
    offers: {
      "@type": "Offer",
      price: pkg.price_inr,
      priceCurrency: "INR",
    },
  };

  return (
    <div className="bg-[#F6F0E6] pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Package Hero */}
      <section className="relative overflow-hidden bg-[#0F1D2C] pt-28 pb-16 text-white lg:pt-36 lg:pb-24">
        <div className="absolute inset-0 opacity-40">
          <Image
            src={pkg.hero_image_url}
            alt={pkg.title}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F1D2C] via-[#0F1D2C]/50 to-transparent" />

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
          <Link
            href="/packages"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/80 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>All Packages</span>
          </Link>

          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <span className="inline-block rounded-full bg-[#D96B27] px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.2em]">
                {pkg.destination_name} · {pkg.duration_days} Days /{" "}
                {pkg.duration_nights} Nights
              </span>
              <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
                {pkg.title}
              </h1>
              <p className="mt-3 text-base text-white/80 sm:text-lg">
                {pkg.subtitle}
              </p>
            </div>

            <div className="rounded-3xl border border-white/15 bg-white/10 p-6 backdrop-blur-md lg:col-span-4">
              <p className="text-[11px] uppercase tracking-widest text-white/70">
                {pkg.price_label}
              </p>
              <p className="mt-1 font-display text-4xl font-semibold text-white">
                {formatINR(pkg.price_inr)}
              </p>
              <div className="mt-4 flex flex-wrap gap-4 text-xs text-white/80">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-[#EE8A46]" />
                  {pkg.duration_days}D / {pkg.duration_nights}N
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Users className="h-3.5 w-3.5 text-[#81B3D2]" />
                  {pkg.group_size}
                </span>
              </div>
              <Link
                href={`/contact?destination=${encodeURIComponent(
                  pkg.destination_name
                )}&duration=${encodeURIComponent(`${pkg.duration_days} Days`)}`}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#D96B27] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#1B3B2B]"
              >
                <span>Inquire & Customize</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto max-w-7xl px-6 pt-16 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Day-wise Itinerary Timeline */}
          <div className="lg:col-span-8">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D96B27]">
              Journey Timetable
            </p>
            <h2 className="mt-2 font-display text-4xl font-semibold text-[#0F1D2C]">
              Day-by-Day Itinerary
            </h2>

            <div className="relative mt-10 pl-7 sm:pl-10">
              <div
                className="absolute top-3 bottom-3 left-2.5 w-[2px] bg-gradient-to-b from-[#D96B27] via-[#1B3B2B] to-[#3A7CA5] sm:left-4"
                aria-hidden="true"
              />
              <div className="space-y-6">
                {pkg.itinerary.map((day) => (
                  <div
                    key={day.day}
                    className="relative rounded-3xl border border-[#0F1D2C]/10 bg-white p-7 shadow-sm"
                  >
                    <span
                      className="absolute -left-[29px] top-8 h-4 w-4 rounded-full border-2 border-[#F6F0E6] bg-[#D96B27] sm:-left-[34px]"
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

                    <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#0F1D2C]">
                      {day.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#0F1D2C]/75">
                      {day.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-5 border-t border-[#0F1D2C]/10 pt-4 text-xs text-[#0F1D2C]/75">
                      <span className="inline-flex items-center gap-1.5">
                        <BedDouble className="h-3.5 w-3.5 text-[#3A7CA5]" />
                        {day.stay}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Utensils className="h-3.5 w-3.5 text-[#D96B27]" />
                        {day.meals}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Highlights, Inclusions & Exclusions */}
          <div className="space-y-6 lg:col-span-4">
            <div className="rounded-3xl border border-[#0F1D2C]/10 bg-white p-7 shadow-sm">
              <h3 className="font-display text-2xl font-semibold text-[#0F1D2C]">
                Trip Highlights
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-[#0F1D2C]/80">
                {pkg.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5">
                    <Sparkles className="mt-1 h-4 w-4 shrink-0 text-[#D96B27]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-[#0F1D2C]/10 bg-white p-7 shadow-sm">
              <h3 className="font-display text-2xl font-semibold text-[#1B3B2B]">
                What&apos;s Included
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#0F1D2C]/80">
                {pkg.inclusions.map((inc) => (
                  <li key={inc} className="flex items-start gap-2.5">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-[#1B3B2B]" />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>

              <h3 className="mt-7 font-display text-2xl font-semibold text-[#0F1D2C]">
                Exclusions
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#0F1D2C]/70">
                {pkg.exclusions.map((exc) => (
                  <li key={exc} className="flex items-start gap-2.5">
                    <X className="mt-1 h-4 w-4 shrink-0 text-red-500" />
                    <span>{exc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
