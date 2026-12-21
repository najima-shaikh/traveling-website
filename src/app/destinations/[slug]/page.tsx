import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Clock,
  Compass,
  MapPin,
  Sparkles,
  Utensils,
} from "lucide-react";
import {
  getDestinationBySlug,
  getDestinations,
  getTourPackages,
} from "@/lib/queries/public";
import { DestinationScene } from "@/components/illustrations/DestinationScene";
import { formatINR } from "@/lib/utils";

export async function generateStaticParams() {
  const destinations = await getDestinations();
  return destinations.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const dest = await getDestinationBySlug(slug);
  if (!dest) {
    return { title: "Destination Not Found" };
  }

  return {
    title: `${dest.name} — ${dest.tagline}`,
    description: dest.overview.slice(0, 155),
    alternates: { canonical: `/destinations/${dest.slug}` },
    openGraph: {
      title: `${dest.name} | Explore India`,
      description: dest.tagline,
      images: [{ url: dest.hero_image_url, alt: dest.name }],
    },
  };
}

export default async function DestinationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [dest, allPackages] = await Promise.all([
    getDestinationBySlug(slug),
    getTourPackages(),
  ]);

  if (!dest) {
    notFound();
  }

  const relatedPackages = allPackages.filter(
    (p) =>
      p.destination_slug === dest.slug ||
      p.destination_name.toLowerCase().includes(dest.name.toLowerCase())
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TouristDestination",
    name: dest.name,
    description: dest.overview,
    image: dest.hero_image_url,
    touristType: "Cultural & Nature Travellers",
  };

  return (
    <div style={{ backgroundColor: dest.bg_tint }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Themed Hero with 2D Atmospheric Illustration */}
      <section
        className="relative overflow-hidden pt-28 pb-16 text-white lg:pt-36 lg:pb-24"
        style={{ backgroundColor: dest.primary_color }}
      >
        <div className="absolute inset-0 opacity-35">
          <Image
            src={dest.hero_image_url}
            alt={dest.name}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <DestinationScene
          themeKey={dest.theme_key}
          primaryColor={dest.primary_color}
          accentColor={dest.accent_color}
          className="absolute inset-0 opacity-75"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F1D2C]/85 via-[#0F1D2C]/35 to-transparent" />

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
          <Link
            href="/destinations"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/80 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>All Destinations</span>
          </Link>

          <div className="mt-8 max-w-3xl">
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-white"
              style={{ backgroundColor: dest.accent_color }}
            >
              <MapPin className="h-3.5 w-3.5" />
              {dest.region}
            </span>
            <h1 className="mt-4 font-display text-5xl font-semibold tracking-tight sm:text-6xl lg:text-7xl">
              {dest.name}
            </h1>
            <p className="mt-3 font-display text-2xl italic text-white/90">
              {dest.tagline}
            </p>
          </div>

          {/* Key Metadata Strip */}
          <div className="mt-10 grid grid-cols-1 gap-4 rounded-2xl border border-white/15 bg-[#0F1D2C]/55 p-6 backdrop-blur-md sm:grid-cols-3">
            <div className="flex items-center gap-3">
              <Calendar className="h-5 w-5 text-[#EE8A46]" />
              <div>
                <p className="text-[11px] uppercase tracking-wider text-white/60">
                  Best Time to Visit
                </p>
                <p className="text-sm font-medium">{dest.best_time_to_visit}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="h-5 w-5 text-[#81B3D2]" />
              <div>
                <p className="text-[11px] uppercase tracking-wider text-white/60">
                  Estimated Duration
                </p>
                <p className="text-sm font-medium">{dest.estimated_duration}</p>
              </div>
            </div>
            <div className="flex items-center justify-start sm:justify-end">
              <Link
                href={`/contact?destination=${encodeURIComponent(dest.name)}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#D96B27] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-transform hover:-translate-y-0.5"
              >
                <span>Plan {dest.name} Trip</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Overview */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p
              className="text-xs font-semibold uppercase tracking-[0.24em]"
              style={{ color: dest.accent_color }}
            >
              Destination Overview
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold text-[#0F1D2C]">
              The Spirit of {dest.name}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#0F1D2C]/80 sm:text-lg">
              {dest.overview}
            </p>

            {/* Travel Experiences */}
            <div className="mt-12">
              <h3 className="font-display text-3xl font-semibold text-[#0F1D2C]">
                Signature Travel Experiences
              </h3>
              <div className="mt-6 space-y-4">
                {dest.travel_experiences.map((exp) => (
                  <div
                    key={exp.title}
                    className="rounded-2xl border border-[#0F1D2C]/10 bg-white p-6 shadow-sm"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <h4 className="font-display text-2xl font-semibold text-[#0F1D2C]">
                        {exp.title}
                      </h4>
                      <span className="rounded-full bg-[#F6F0E6] px-3 py-1 font-mono text-xs text-[#0F1D2C]/75">
                        {exp.duration}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#0F1D2C]/75">
                      {exp.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Popular Attractions Sidebar */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-[#0F1D2C]/10 bg-white p-8 shadow-sm">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#D96B27]">
                <Compass className="h-4 w-4" />
                <span>Popular Attractions</span>
              </div>
              <div className="mt-6 space-y-6">
                {dest.popular_attractions.map((attr) => (
                  <div
                    key={attr.name}
                    className="border-b border-[#0F1D2C]/10 pb-5 last:border-b-0 last:pb-0"
                  >
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#3A7CA5]">
                      {attr.category}
                    </span>
                    <h4 className="mt-1 font-display text-2xl font-semibold text-[#0F1D2C]">
                      {attr.name}
                    </h4>
                    <p className="mt-1.5 text-sm text-[#0F1D2C]/75">
                      {attr.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* What Makes This Place Special + Famous Local Food */}
        <div className="mt-16 grid grid-cols-1 gap-10 border-t border-[#0F1D2C]/10 pt-16 lg:grid-cols-12">
          {/* Local Specialities */}
          {dest.specialities?.length > 0 && (
            <div className="lg:col-span-5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#D96B27]">
                <Sparkles className="h-4 w-4" />
                <span>Regional Speciality</span>
              </div>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#0F1D2C] sm:text-4xl">
                What Makes {dest.name} Special
              </h2>
              <div className="mt-6 space-y-4">
                {dest.specialities.map((spec) => (
                  <div
                    key={spec.title}
                    className="rounded-2xl border border-[#0F1D2C]/10 bg-white p-6 shadow-sm"
                  >
                    <h3 className="font-display text-2xl font-semibold text-[#0F1D2C]">
                      {spec.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#0F1D2C]/75">
                      {spec.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Famous Food */}
          {dest.famous_foods?.length > 0 && (
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#138808]">
                <Utensils className="h-4 w-4" />
                <span>Famous Local Food</span>
              </div>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#0F1D2C] sm:text-4xl">
                Must-Try Flavours of {dest.name}
              </h2>
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {dest.famous_foods.map((food) => (
                  <div
                    key={food.name}
                    className="flex flex-col justify-between rounded-2xl border border-[#0F1D2C]/10 bg-white p-6 shadow-sm"
                  >
                    <div>
                      <span className="inline-block rounded-full bg-[#FFF3E0] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#FF6B00]">
                        {food.tag}
                      </span>
                      <h3 className="mt-3 font-display text-2xl font-semibold text-[#0F1D2C]">
                        {food.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#0F1D2C]/75">
                        {food.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Available Tour Packages */}
        <div className="mt-20 border-t border-[#0F1D2C]/10 pt-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D96B27]">
                Available Tour Packages
              </p>
              <h2 className="mt-2 font-display text-4xl font-semibold text-[#0F1D2C]">
                Curated {dest.name} Itineraries
              </h2>
            </div>
            <Link
              href={`/contact?destination=${encodeURIComponent(dest.name)}`}
              className="inline-flex items-center gap-2 rounded-full bg-[#1B3B2B] px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-white hover:bg-[#D96B27]"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Request Custom {dest.name} Quote</span>
            </Link>
          </div>

          {relatedPackages.length > 0 ? (
            <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
              {relatedPackages.map((pkg) => (
                <div
                  key={pkg.slug}
                  className="flex flex-col justify-between rounded-3xl border border-[#0F1D2C]/10 bg-white p-7 shadow-sm"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold uppercase tracking-wider text-[#D96B27]">
                        {pkg.duration_days} Days / {pkg.duration_nights} Nights
                      </span>
                      <span className="font-mono text-[#0F1D2C]/60">
                        {pkg.difficulty}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-3xl font-semibold text-[#0F1D2C]">
                      {pkg.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#0F1D2C]/75">
                      {pkg.subtitle}
                    </p>
                  </div>
                  <div className="mt-6 flex items-center justify-between border-t border-[#0F1D2C]/10 pt-5">
                    <p className="font-display text-2xl font-semibold text-[#1B3B2B]">
                      {formatINR(pkg.price_inr)}
                    </p>
                    <Link
                      href={`/packages/${pkg.slug}`}
                      className="inline-flex items-center gap-2 rounded-full bg-[#0F1D2C] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-[#D96B27]"
                    >
                      <span>Explore More</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-8 rounded-3xl border border-[#0F1D2C]/10 bg-white p-8">
              <p className="text-base text-[#0F1D2C]/80">
                We craft private, tailor-made journeys to{" "}
                <strong>{dest.name}</strong> for couples, families, and small
                groups. Share your dates for a custom day-wise itinerary and
                quotation.
              </p>
              <Link
                href={`/contact?destination=${encodeURIComponent(dest.name)}`}
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#D96B27] px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-white"
              >
                <span>Inquire About {dest.name}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
