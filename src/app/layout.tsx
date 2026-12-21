import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from "next/font/google";
import { LenisProvider } from "@/components/providers/LenisProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { RoyalSepoyWelcome } from "@/components/layout/RoyalSepoyWelcome";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://exploreindia.example";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Explore India — Bespoke, Cinematic Indian Journeys",
    template: "%s | Explore India",
  },
  description:
    "Discover India, one journey at a time. Curated luxury and heritage tours across Kashmir, Kolhapur, Solapur, Goa, Manali, Jaipur, Kerala, Ladakh, and Mumbai.",
  keywords: [
    "Explore India",
    "Indian Tourism",
    "Kashmir Tour Packages",
    "Kolhapur Heritage",
    "Solapur Tourism",
    "Kerala Backwaters",
    "Ladakh Expedition",
    "Bespoke India Travel",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Explore India",
    title: "Explore India — Discover India, One Journey at a Time",
    description:
      "Cinematic, slow-paced journeys across India's mountains, Deccan citadels, coastlines, and living craft ateliers.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Explore India — Bespoke Indian Journeys",
    description:
      "Curated editorial travel experiences across Kashmir, Kolhapur, Solapur, Goa, Kerala, Ladakh & more.",
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F6F0E6] text-[#0F1D2C]">
        <LenisProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <RoyalSepoyWelcome />
        </LenisProvider>
      </body>
    </html>
  );
}
