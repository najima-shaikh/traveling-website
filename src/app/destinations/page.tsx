import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Calendar, Clock, MapPin } from "lucide-react";
import { getDestinations } from "@/lib/queries/public";
import { DestinationScene } from "@/components/illustrations/DestinationScene";

export const metadata: Metadata = {
  title: "Destinations Across India",
  description:
    "Explore curated Indian destinations: Kashmir, Kolhapur, Solapur, Goa, Manali, Jaipur, Kerala, Ladakh, and Mumbai.",
  alternates: { canonical: "/destinations" },
};

export default async function DestinationsPage() {
  const destinations = await getDestinations();

  return (
    <div className="bg-[#F6F0E6] pt-32 pb-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D96B27]">
            The Living Atlas
          </p>
          <h1 className="mt-3 font-display text-5xl font-semibold tracking-tight text-[#0F1D2C] sm:text-6xl">
            Every Region, Its Own Story
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#0F1D2C]/75">
            From high-altitude Himalayan lakes and Maratha stone forts to
            coastal lagoons and woven Deccan towns, discover our nine signature
            destinations.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {destinations.map((dest) => (
            <article
              key={dest.slug}
              className="group flex flex-col overflow-hidden rounded-3xl border border-[#0F1D2C]/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative h-60 w-full overflow-hidden">
                <Image
                  src={dest.hero_image_url}
                  alt={`${dest.name} — ${dest.tagline}`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <DestinationScene
                  themeKey={dest.theme_key}
                  primaryColor={dest.primary_color}
                  accentColor={dest.accent_color}
                  className="absolute inset-x-0 bottom-0 h-24 opacity-80 mix-blend-screen"
                />
                <div className="absolute top-4 left-4">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#0F1D2C]/75 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
                    <MapPin className="h-3 w-3 text-[#EE8A46]" />
                    {dest.region}
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h2 className="font-display text-3xl font-semibold text-[#0F1D2C]">
                    {dest.name}
                  </h2>
                  <p
                    className="mt-1 text-xs font-semibold uppercase tracking-wider"
                    style={{ color: dest.accent_color }}
                  >
                    {dest.tagline}
                  </p>
                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#0F1D2C]/75">
                    {dest.overview}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#0F1D2C]/10 pt-4">
                  <div className="flex items-center justify-between text-xs text-[#0F1D2C]/65">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {dest.estimated_duration}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      Seasonal
                    </span>
                  </div>

                  <Link
                    href={`/destinations/${dest.slug}`}
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-full py-3 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-opacity hover:opacity-90"
                    style={{ backgroundColor: dest.primary_color }}
                  >
                    <span>Explore {dest.name}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
