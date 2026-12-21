"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Compass } from "lucide-react";

export function Footer() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <footer className="border-t border-white/10 bg-[#0F1D2C] text-[#F6F0E6]">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#D96B27] text-white">
                <Compass className="h-5 w-5" />
              </span>
              <div>
                <span className="font-display text-2xl font-semibold tracking-tight text-white">
                  Explore India
                </span>
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#81B3D2]">
                  Editorial Journeys
                </p>
              </div>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#F6F0E6]/70">
              Cinematic, slow-paced journeys across India&apos;s mountains,
              Deccan citadels, coastlines, and living craft ateliers.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#EE8A46]">
              Destinations
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F6F0E6]/75">
              <li>
                <Link href="/destinations/kashmir" className="hover:text-white">
                  Kashmir
                </Link>
              </li>
              <li>
                <Link href="/destinations/kolhapur" className="hover:text-white">
                  Kolhapur
                </Link>
              </li>
              <li>
                <Link href="/destinations/solapur" className="hover:text-white">
                  Solapur
                </Link>
              </li>
              <li>
                <Link href="/destinations/goa" className="hover:text-white">
                  Goa
                </Link>
              </li>
              <li>
                <Link href="/destinations/kerala" className="hover:text-white">
                  Kerala
                </Link>
              </li>
              <li>
                <Link href="/destinations/ladakh" className="hover:text-white">
                  Ladakh
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#EE8A46]">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F6F0E6]/75">
              <li>
                <Link href="/destinations" className="hover:text-white">
                  All Destinations
                </Link>
              </li>
              <li>
                <Link href="/packages" className="hover:text-white">
                  Tour Packages
                </Link>
              </li>
              <li>
                <Link href="/#itinerary" className="hover:text-white">
                  Timetables
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white">
                  Plan a Trip
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#EE8A46]">
              Concierge
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F6F0E6]/75">
              <li>concierge@exploreindia.in</li>
              <li>Pune & Mumbai, India</li>
              <li className="pt-2">
                <Link
                  href="/admin/login"
                  className="text-xs uppercase tracking-wider text-[#81B3D2] hover:text-white"
                >
                  Admin Portal →
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#F6F0E6]/50 sm:flex-row">
          <p>© 2026 Explore India. All rights reserved.</p>
          <p>Crafted with Next.js App Router, GSAP & Supabase</p>
        </div>
      </div>
    </footer>
  );
}
