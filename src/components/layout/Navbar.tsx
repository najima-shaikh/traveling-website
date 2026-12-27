"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Compass, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";

const BASE_NAV_LINKS = [
  { href: "/destinations", label: "Destinations" },
  { href: "/packages", label: "Tour Packages" },
  { href: "/articles", label: "Stories" },
  { href: "/#itinerary", label: "Itineraries" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [customerSignedIn, setCustomerSignedIn] = useState(false);

  const isAdminRoute = pathname?.startsWith("/admin");

  useEffect(() => {
    if (
      !process.env.NEXT_PUBLIC_SUPABASE_URL ||
      !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    ) {
      return;
    }

    const supabase = createClient();
    let active = true;

    const refreshUser = async () => {
      const { data, error } = await supabase.auth.getUser();
      if (active) {
        setCustomerSignedIn(!error && Boolean(data.user));
      }
    };

    void refreshUser();
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (active) {
        setCustomerSignedIn(Boolean(session?.user));
      }
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (isAdminRoute) {
    return null;
  }

  const navLinks = [
    ...BASE_NAV_LINKS,
    {
      href: customerSignedIn ? "/customer" : "/customer/login",
      label: customerSignedIn ? "My Account" : "Customer Login",
    },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-white/95 backdrop-blur-md border-b-2 border-[#FF6B00]/25 py-2.5 shadow-md"
          : "bg-white/85 backdrop-blur-md border-b border-[#0B1F3A]/10 py-3"
      )}
    >
      {/* Subtle Tricolour Top Accent Strip */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#FF6B00] via-[#FFB703] to-[#138808]" />

      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
        <Link
          href="/"
          className="group flex items-center gap-3"
          aria-label="Explore India Home"
        >
          <div className="relative h-12 w-12 overflow-hidden rounded-2xl bg-[#0B1F3A] p-0.5 shadow-md ring-2 ring-[#FF6B00]/60 transition-transform duration-300 group-hover:scale-105">
            <Image
              src="/images/explore-india-logo.jpg"
              alt="Explore India Logo"
              fill
              sizes="48px"
              className="object-cover"
              priority
            />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-display text-2xl font-bold tracking-tight text-[#0B1F3A]">
              Explore <span className="text-[#FF6B00]">India</span>
            </span>
            <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#138808]">
              Editorial Travel Guides
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {navLinks.map((link) => {
            const active =
              !link.href.startsWith("/#") && pathname?.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative text-sm font-semibold tracking-wide transition-colors hover:text-[#FF6B00]",
                  active ? "text-[#FF6B00]" : "text-[#0B1F3A]"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FF6B00] to-[#FFB703] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[#0B1F3A] shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
          >
            <Compass className="h-3.5 w-3.5" />
            <span>Plan Your Trip</span>
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#0B1F3A]/15 bg-white text-[#0B1F3A] lg:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="border-b border-[#0B1F3A]/10 bg-white px-6 pb-6 pt-4 lg:hidden"
          >
            <nav className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="font-display text-2xl font-semibold text-[#0B1F3A] hover:text-[#FF6B00]"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex w-fit items-center gap-2 rounded-full bg-gradient-to-r from-[#FF6B00] to-[#FFB703] px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#0B1F3A]"
              >
                <Compass className="h-4 w-4" />
                <span>Plan Your Trip</span>
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
