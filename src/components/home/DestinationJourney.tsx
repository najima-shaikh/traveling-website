"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Calendar, Clock, MapPin, Sparkles, Utensils } from "lucide-react";
import { DestinationScene } from "@/components/illustrations/DestinationScene";
import type { Destination } from "@/types";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

interface DestinationJourneyProps {
  destinations: Destination[];
}

export function DestinationJourney({ destinations }: DestinationJourneyProps) {
  const containerRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const routePathRef = useRef<SVGPathElement>(null);
  const lastIdxRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);

  const activeDest = destinations[activeIndex] ?? destinations[0];

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !containerRef.current || !trackRef.current) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const track = trackRef.current;
      if (!track) return;

      const totalWidth = track.scrollWidth - window.innerWidth;
      const routeLen = routePathRef.current
        ? routePathRef.current.getTotalLength()
        : 0;
      if (routePathRef.current && routeLen > 0) {
        routePathRef.current.style.strokeDasharray = `${routeLen}`;
      }

      const tween = gsap.to(track, {
        x: -totalWidth,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          pin: true,
          scrub: true,
          end: () => `+=${Math.max(totalWidth, 1200)}`,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const idx = Math.min(
              destinations.length - 1,
              Math.max(0, Math.round(self.progress * (destinations.length - 1)))
            );
            if (lastIdxRef.current !== idx) {
              lastIdxRef.current = idx;
              setActiveIndex(idx);
            }

            if (routePathRef.current && routeLen > 0) {
              routePathRef.current.style.strokeDashoffset = `${routeLen * (1 - self.progress)}`;
            }
          },
        },
      });

      return () => {
        tween.kill();
      };
    });

    return () => mm.revert();
  }, [destinations.length]);

  return (
    <section
      id="journey"
      ref={containerRef}
      className="relative overflow-hidden transition-colors duration-700"
      style={{ backgroundColor: activeDest?.bg_tint || "#F6F0E6" }}
    >
      {/* Top Editorial Header + Animated Travel Route Bar */}
      <div className="mx-auto max-w-7xl px-6 pt-16 pb-6 lg:px-10 lg:pt-20">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D96B27]">
              Chapter I · The Living Atlas
            </p>
            <h2 className="mt-2 font-display text-4xl font-semibold tracking-tight text-[#0F1D2C] sm:text-5xl">
              An Unfolding Journey Across India
            </h2>
          </div>

          {/* Interactive Pin Strip */}
          <div className="flex flex-wrap items-center gap-2">
            {destinations.map((dest, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={dest.slug}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-300",
                    isActive
                      ? "bg-[#0F1D2C] text-[#F6F0E6] shadow-sm"
                      : "bg-white/65 text-[#0F1D2C]/75 hover:bg-white"
                  )}
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{
                      backgroundColor: isActive ? dest.accent_color : "#0F1D2C33",
                    }}
                  />
                  <span>{dest.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Animated SVG Travel Route Line */}
        <div className="relative mt-6 hidden h-8 w-full lg:block" aria-hidden="true">
          <svg viewBox="0 0 1200 32" className="h-full w-full overflow-visible">
            <path
              d="M 10 16 Q 300 4, 600 16 T 1190 16"
              stroke="#0F1D2C"
              strokeOpacity="0.14"
              strokeWidth="2"
              strokeDasharray="6 6"
              fill="none"
            />
            <path
              ref={routePathRef}
              d="M 10 16 Q 300 4, 600 16 T 1190 16"
              stroke={activeDest?.accent_color || "#D96B27"}
              strokeWidth="3"
              strokeLinecap="round"
              fill="none"
            />
          </svg>
        </div>
      </div>

      {/* Desktop Horizontal Scroll Track */}
      <div
        ref={trackRef}
        className="hidden will-change-transform lg:flex lg:items-stretch lg:gap-10 lg:px-10 lg:pb-16"
      >
        {destinations.map((dest, idx) => {
          const isCurrent = idx === activeIndex;
          return (
            <article
              key={dest.slug}
              className={cn(
                "group relative flex w-[72vw] max-w-[900px] shrink-0 flex-col overflow-hidden rounded-3xl border bg-white/95 transition-all duration-300",
                isCurrent
                  ? "border-[#0F1D2C]/20 shadow-xl scale-[1.01]"
                  : "border-[#0F1D2C]/10 opacity-90"
              )}
            >
              <div className="grid h-full grid-cols-12">
                {/* Visual Storytelling Half */}
                <div className="relative col-span-6 min-h-[380px] overflow-hidden">
                  <Image
                    src={dest.hero_image_url}
                    alt={`${dest.name} — ${dest.tagline}`}
                    fill
                    sizes="450px"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F1D2C]/70 via-transparent to-transparent" />
                  <DestinationScene
                    themeKey={dest.theme_key}
                    primaryColor={dest.primary_color}
                    accentColor={dest.accent_color}
                    className="absolute inset-x-0 bottom-0 h-36 opacity-85 mix-blend-screen"
                  />
                  <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-[#F6F0E6]">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0F1D2C]/70 px-3 py-1 text-[11px] font-medium uppercase tracking-wider backdrop-blur-sm">
                      <MapPin className="h-3 w-3 text-[#EE8A46]" />
                      {dest.region}
                    </span>
                    <span className="font-mono text-xs opacity-80">
                      0{idx + 1} / 0{destinations.length}
                    </span>
                  </div>
                </div>

                {/* Editorial Content Half */}
                <div className="col-span-6 flex flex-col justify-between p-8">
                  <div>
                    <p
                      className="text-xs font-semibold uppercase tracking-[0.2em]"
                      style={{ color: dest.accent_color }}
                    >
                      {dest.tagline}
                    </p>
                    <h3 className="mt-2 font-display text-4xl font-semibold text-[#0F1D2C]">
                      {dest.name}
                    </h3>
                    <p className="mt-4 line-clamp-4 text-sm leading-relaxed text-[#0F1D2C]/75">
                      {dest.overview}
                    </p>

                    <div className="mt-5 space-y-2 border-t border-[#0F1D2C]/10 pt-4 text-xs text-[#0F1D2C]/75">
                      {dest.specialities?.[0] && (
                        <div className="flex items-center gap-2">
                          <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#D96B27]" />
                          <span>
                            <strong className="text-[#0F1D2C]">Speciality:</strong>{" "}
                            {dest.specialities[0].title}
                          </span>
                        </div>
                      )}
                      {dest.famous_foods?.[0] && (
                        <div className="flex items-center gap-2">
                          <Utensils className="h-3.5 w-3.5 shrink-0 text-[#138808]" />
                          <span>
                            <strong className="text-[#0F1D2C]">Famous Food:</strong>{" "}
                            {dest.famous_foods[0].name}
                          </span>
                        </div>
                      )}
                      <div className="flex items-center gap-2">
                        <Calendar className="h-3.5 w-3.5 shrink-0 text-[#D96B27]" />
                        <span>
                          <strong className="text-[#0F1D2C]">Best Time:</strong>{" "}
                          {dest.best_time_to_visit}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-3.5 w-3.5 shrink-0 text-[#1B3B2B]" />
                        <span>
                          <strong className="text-[#0F1D2C]">Ideal Stay:</strong>{" "}
                          {dest.estimated_duration}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between">
                    <Link
                      href={`/destinations/${dest.slug}`}
                      className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#F6F0E6] transition-transform duration-300 hover:-translate-y-0.5"
                      style={{ backgroundColor: dest.primary_color }}
                    >
                      <span>Explore {dest.name}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Mobile & Tablet Vertical Journey Experience */}
      <div className="mx-auto max-w-2xl space-y-6 px-6 pb-16 lg:hidden">
        {destinations.map((dest, idx) => (
          <article
            key={dest.slug}
            className="relative overflow-hidden rounded-2xl border border-[#0F1D2C]/10 bg-white/90 shadow-md"
          >
            <div className="relative h-56 w-full">
              <Image
                src={dest.hero_image_url}
                alt={`${dest.name} — ${dest.tagline}`}
                fill
                sizes="(max-width: 768px) 100vw, 640px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F1D2C]/75 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white">
                <span className="text-xs font-semibold uppercase tracking-widest">
                  0{idx + 1} · {dest.region}
                </span>
                <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] backdrop-blur-sm">
                  {dest.estimated_duration}
                </span>
              </div>
            </div>
            <div className="p-5">
              <h3 className="font-display text-3xl font-semibold text-[#0F1D2C]">
                {dest.name}
              </h3>
              <p className="mt-1 text-xs font-medium text-[#D96B27]">
                {dest.tagline}
              </p>
              <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#0F1D2C]/75">
                {dest.overview}
              </p>
              {(dest.specialities?.[0] || dest.famous_foods?.[0]) && (
                <div className="mt-3 flex flex-wrap gap-2 text-[11px]">
                  {dest.specialities?.[0] && (
                    <span className="rounded-full bg-[#FFF3E0] px-2.5 py-1 font-semibold text-[#D96B27]">
                      ★ {dest.specialities[0].title}
                    </span>
                  )}
                  {dest.famous_foods?.[0] && (
                    <span className="rounded-full bg-[#ECFDF5] px-2.5 py-1 font-semibold text-[#138808]">
                      🍽 {dest.famous_foods[0].name}
                    </span>
                  )}
                </div>
              )}
              <Link
                href={`/destinations/${dest.slug}`}
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#1B3B2B] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F6F0E6]"
              >
                <span>Explore {dest.name}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
