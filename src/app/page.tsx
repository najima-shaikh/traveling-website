import dynamic from "next/dynamic";
import { getDestinations, getTourPackages } from "@/lib/queries/public";
import { PopularDestinations } from "@/components/home/PopularDestinations";
import { FeaturedExperiences } from "@/components/home/FeaturedExperiences";
import { WhyTravelWithUs } from "@/components/home/WhyTravelWithUs";
import { PopularPackages } from "@/components/home/PopularPackages";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { TravelInquiryCTA } from "@/components/home/TravelInquiryCTA";

// Dynamically import heavy Three.js / GSAP client sections for optimal initial load
const Scroll3DLanding = dynamic(
  () =>
    import("@/components/home/Scroll3DLanding").then(
      (mod) => mod.Scroll3DLanding
    ),
  { ssr: true }
);

const DestinationJourney = dynamic(
  () =>
    import("@/components/home/DestinationJourney").then(
      (mod) => mod.DestinationJourney
    ),
  { ssr: true }
);

const InteractiveItinerarySection = dynamic(
  () =>
    import("@/components/home/InteractiveItinerarySection").then(
      (mod) => mod.InteractiveItinerarySection
    ),
  { ssr: true }
);

export default async function HomePage() {
  const [destinations, packages] = await Promise.all([
    getDestinations(),
    getTourPackages(),
  ]);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: "Explore India",
    description:
      "Bespoke, editorial Indian tourism experiences across Kashmir, Kolhapur, Solapur, Goa, Manali, Jaipur, Kerala, Ladakh, and Mumbai.",
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://exploreindia.example",
    areaServed: "IN",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Scroll3DLanding />
      <DestinationJourney destinations={destinations} />
      <PopularDestinations destinations={destinations} />
      <FeaturedExperiences />
      <WhyTravelWithUs />
      <PopularPackages packages={packages} />
      <InteractiveItinerarySection packages={packages} />
      <TestimonialsSection />
      <TravelInquiryCTA />
    </>
  );
}
