import type { Metadata } from "next";
import { Suspense } from "react";
import { InquiryForm } from "@/components/forms/InquiryForm";

export const metadata: Metadata = {
  title: "Plan Your Journey — Custom Travel Inquiry",
  description:
    "Submit a custom travel inquiry for Kashmir, Kolhapur, Solapur, Goa, Kerala, Ladakh, or anywhere in India and receive a bespoke quotation.",
  alternates: { canonical: "/contact" },
};

async function ContactFormWrapper({
  searchParams,
}: {
  searchParams: Promise<{ destination?: string; duration?: string }>;
}) {
  const resolved = await searchParams;
  return (
    <InquiryForm
      defaultDestination={resolved.destination || ""}
      defaultDuration={resolved.duration || ""}
    />
  );
}

export default function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ destination?: string; duration?: string }>;
}) {
  return (
    <div className="bg-[#F6F0E6] pt-32 pb-24">
      <div className="mx-auto max-w-4xl px-6 lg:px-10">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D96B27]">
            Bespoke Travel Concierge
          </p>
          <h1 className="mt-3 font-display text-5xl font-semibold tracking-tight text-[#0F1D2C] sm:text-6xl">
            Design Your Indian Journey
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-[#0F1D2C]/75">
            Tell us where you wish to wander, your preferred dates, and group
            size. Our curators will craft a custom itinerary and quotation.
          </p>
        </div>

        <div className="mt-12">
          <Suspense
            fallback={
              <div className="h-96 animate-pulse rounded-3xl bg-white/70" />
            }
          >
            <ContactFormWrapper searchParams={searchParams} />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
