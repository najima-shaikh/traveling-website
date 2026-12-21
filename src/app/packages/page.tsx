import type { Metadata } from "next";
import { getTourPackages } from "@/lib/queries/public";
import { PackagesExplorer } from "@/components/packages/PackagesExplorer";

export const metadata: Metadata = {
  title: "Curated Tour Packages & Timetables",
  description:
    "Browse handcrafted Indian tour packages with day-wise itineraries for Kashmir, Kolhapur, Solapur, Goa, Kerala, Ladakh, and Jaipur.",
  alternates: { canonical: "/packages" },
};

export default async function PackagesPage() {
  const packages = await getTourPackages();

  return (
    <div className="bg-[#F6F0E6] pt-32 pb-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D96B27]">
            Signature Itineraries
          </p>
          <h1 className="mt-3 font-display text-5xl font-semibold tracking-tight text-[#0F1D2C] sm:text-6xl">
            Tour Packages & Timetables
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#0F1D2C]/75">
            Filter by destination or duration to inspect day-by-day routes,
            handpicked heritage stays, and transparent starting prices.
          </p>
        </div>

        <div className="mt-12">
          <PackagesExplorer packages={packages} />
        </div>
      </div>
    </div>
  );
}
