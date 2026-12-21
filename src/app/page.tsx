import { getDestinations, getTourPackages } from "@/lib/queries/public";
import { Scroll3DLanding } from "@/components/home/Scroll3DLanding";
import { DestinationJourney } from "@/components/home/DestinationJourney";
import { PopularDestinations } from "@/components/home/PopularDestinations";
import { FeaturedExperiences } from "@/components/home/FeaturedExperiences";
import { WhyTravelWithUs } from "@/components/home/WhyTravelWithUs";
import { PopularPackages } from "@/components/home/PopularPackages";
import { InteractiveItinerarySection } from "@/components/home/InteractiveItinerarySection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { TravelInquiryCTA } from "@/components/home/TravelInquiryCTA";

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
