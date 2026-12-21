"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDownRight, Compass, MapPin } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cloudsRef = useRef<SVGGElement>(null);
  const birdsRef = useRef<SVGGElement>(null);
  const farMountainsRef = useRef<SVGGElement>(null);
  const midMountainsRef = useRef<SVGGElement>(null);
  const nearHillsRef = useRef<SVGGElement>(null);
  const foregroundRef = useRef<SVGGElement>(null);
  const balloonRef = useRef<SVGGElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Staggered editorial text reveal
      gsap.from(".hero-reveal", {
        y: 36,
        opacity: 0,
        duration: 1.1,
        stagger: 0.14,
        ease: "power3.out",
        clearProps: "transform",
      });

      // Continuous slow horizontal cloud drift
      if (cloudsRef.current) {
        gsap.to(cloudsRef.current, {
          x: 65,
          duration: 24,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }

      // Gentle soaring birds
      if (birdsRef.current) {
        gsap.to(birdsRef.current, {
          x: 80,
          y: -16,
          duration: 16,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }

      // Floating hot air balloon
      if (balloonRef.current) {
        gsap.to(balloonRef.current, {
          y: -18,
          x: 10,
          duration: 5.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }

      // Scroll-triggered multi-layer parallax
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1.2,
        },
      });

      if (farMountainsRef.current) {
        scrollTl.to(farMountainsRef.current, { y: 55, ease: "none" }, 0);
      }
      if (midMountainsRef.current) {
        scrollTl.to(midMountainsRef.current, { y: 95, ease: "none" }, 0);
      }
      if (nearHillsRef.current) {
        scrollTl.to(nearHillsRef.current, { y: 130, ease: "none" }, 0);
      }
      if (foregroundRef.current) {
        scrollTl.to(
          foregroundRef.current,
          { y: -35, scale: 1.04, transformOrigin: "center bottom", ease: "none" },
          0
        );
      }
      if (headlineRef.current) {
        scrollTl.to(
          headlineRef.current,
          { y: 70, opacity: 0.25, ease: "none" },
          0
        );
      }
    }, sectionRef);

    // Subtle mouse-based 2D depth parallax
    const xFar = farMountainsRef.current
      ? gsap.quickTo(farMountainsRef.current, "x", { duration: 1.2, ease: "power2.out" })
      : null;
    const xMid = midMountainsRef.current
      ? gsap.quickTo(midMountainsRef.current, "x", { duration: 1.0, ease: "power2.out" })
      : null;
    const xFore = foregroundRef.current
      ? gsap.quickTo(foregroundRef.current, "x", { duration: 0.8, ease: "power2.out" })
      : null;

    const handleMouseMove = (e: MouseEvent) => {
      if (window.innerWidth < 768) return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      xFar?.(nx * -8);
      xMid?.(nx * -16);
      xFore?.(nx * -26);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-gradient-to-b from-[#48CAE4] via-[#FFF3D6] to-[#FFFDF8] pt-28 pb-10"
    >
      {/* 2D Illustrated Indian Landscape Layer */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
        >
          <defs>
            <linearGradient id="skySun" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#7EB2CF" stopOpacity="0.85" />
              <stop offset="52%" stopColor="#F5E5CE" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#F6F0E6" stopOpacity="1" />
            </linearGradient>
            <radialGradient id="sunGlow" cx="72%" cy="28%" r="28%">
              <stop offset="0%" stopColor="#F4A261" stopOpacity="0.55" />
              <stop offset="60%" stopColor="#E9C46A" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#F6F0E6" stopOpacity="0" />
            </radialGradient>
          </defs>

          <rect width="1440" height="900" fill="url(#skySun)" />
          <circle cx="1040" cy="240" r="240" fill="url(#sunGlow)" />
          <circle cx="1040" cy="240" r="52" fill="#E8823A" fillOpacity="0.32" />

          {/* Animated Clouds */}
          <g ref={cloudsRef} fill="#FFFFFF" fillOpacity="0.68">
            <path d="M120 190c0-18 15-32 34-32 4-16 19-28 38-28 21 0 38 15 40 34 15 2 27 14 27 29 0 16-14 29-31 29H150c-17 0-30-14-30-32z" />
            <path d="M620 135c0-14 12-25 27-25 3-13 15-22 30-22 17 0 31 12 32 27 12 2 22 11 22 23 0 13-11 23-25 23H644c-13 0-24-11-24-26z" />
            <path d="M1110 175c0-16 14-29 31-29 4-15 18-26 35-26 20 0 36 14 38 32 14 2 25 13 25 27 0 15-13 27-29 27h-72c-16 0-28-13-28-31z" />
          </g>

          {/* Moving Birds */}
          <g
            ref={birdsRef}
            stroke="#0F1D2C"
            strokeOpacity="0.45"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          >
            <path d="M360 220 q10 -10 20 0 q10 -10 20 0" />
            <path d="M410 245 q8 -8 16 0 q8 -8 16 0" />
            <path d="M385 268 q7 -7 14 0 q7 -7 14 0" />
            <path d="M890 190 q9 -9 18 0 q9 -9 18 0" />
            <path d="M930 210 q7 -7 14 0 q7 -7 14 0" />
          </g>

          {/* Floating Hot Air Balloon */}
          <g ref={balloonRef} transform="translate(1165, 235)">
            <ellipse cx="0" cy="0" rx="22" ry="28" fill="#D96B27" fillOpacity="0.82" />
            <path d="M-12,-24 Q0,0 -10,25" stroke="#F6F0E6" strokeWidth="1.5" fill="none" />
            <path d="M12,-24 Q0,0 10,25" stroke="#F6F0E6" strokeWidth="1.5" fill="none" />
            <line x1="-6" y1="27" x2="-4" y2="38" stroke="#0F1D2C" strokeWidth="1.2" />
            <line x1="6" y1="27" x2="4" y2="38" stroke="#0F1D2C" strokeWidth="1.2" />
            <rect x="-6" y="38" width="12" height="8" rx="1.5" fill="#1B3B2B" />
          </g>

          {/* Far Mountain Range (Himalayan Peaks) */}
          <g ref={farMountainsRef}>
            <path
              d="M-60 650 L140 430 L290 520 L490 360 L670 495 L860 340 L1070 470 L1270 375 L1500 540 L1500 900 L-60 900 Z"
              fill="#6C91A8"
              fillOpacity="0.45"
            />
            {/* Snow Caps */}
            <path
              d="M490 360 L440 412 L475 404 L495 422 L525 398 L545 410 Z"
              fill="#FFFFFF"
              fillOpacity="0.65"
            />
            <path
              d="M860 340 L805 400 L842 390 L868 412 L895 388 L918 400 Z"
              fill="#FFFFFF"
              fillOpacity="0.65"
            />
          </g>

          {/* Mid Mountains (Sahyadri & Deccan Ridges) */}
          <g ref={midMountainsRef}>
            <path
              d="M-60 710 Q180 510 380 610 T820 560 T1240 595 L1500 530 L1500 900 L-60 900 Z"
              fill="#2B5241"
              fillOpacity="0.68"
            />
          </g>

          {/* Near Hills & Winding Travel Road */}
          <g ref={nearHillsRef}>
            <path
              d="M-60 755 Q260 640 580 715 T1180 675 L1500 720 L1500 900 L-60 900 Z"
              fill="#1B3B2B"
            />
            {/* Winding Road / Travel Path */}
            <path
              d="M660 900 C690 830, 810 800, 770 750 C740 712, 845 695, 920 678"
              stroke="#EAE0CF"
              strokeWidth="22"
              strokeLinecap="round"
              fill="none"
              opacity="0.9"
            />
            <path
              d="M660 900 C690 830, 810 800, 770 750 C740 712, 845 695, 920 678"
              stroke="#D96B27"
              strokeWidth="2.5"
              strokeDasharray="10 12"
              strokeLinecap="round"
              fill="none"
            />
          </g>

          {/* Foreground Trees & Silhouettes */}
          <g ref={foregroundRef} fill="#0F1D2C">
            {/* Left Pines */}
            <path d="M55 900 L85 720 L115 900 Z" fill="#132A1F" />
            <path d="M105 900 L145 690 L185 900 Z" fill="#0F1D2C" />
            <path d="M165 900 L195 755 L225 900 Z" fill="#1B3B2B" />
            {/* Right Banyan / Coastal Palms */}
            <path d="M1260 900 L1295 730 L1330 900 Z" fill="#132A1F" />
            <path d="M1325 900 L1365 695 L1405 900 Z" fill="#0F1D2C" />
            {/* Ground blend into next section */}
            <rect x="0" y="875" width="1440" height="30" fill="#F6F0E6" fillOpacity="0.95" />
          </g>
        </svg>
      </div>

      {/* Central Editorial Content */}
      <div
        ref={headlineRef}
        className="relative z-10 mx-auto my-auto flex max-w-5xl flex-col items-center px-6 text-center"
      >
        <div className="hero-reveal mb-6 inline-flex items-center gap-2 rounded-full border-2 border-[#FF6B00]/30 bg-white/90 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#0B1F3A] shadow-sm backdrop-blur-sm">
          <Compass className="h-3.5 w-3.5 text-[#FF6B00]" />
          <span>Vibrant Journeys Across India</span>
        </div>

        <h1 className="hero-reveal font-display text-5xl font-bold leading-[1.04] tracking-tight text-[#0B1F3A] sm:text-6xl md:text-7xl lg:text-[5.25rem]">
          Discover India,{" "}
          <span className="italic font-semibold text-[#FF6B00]">
            One Journey
          </span>{" "}
          at a Time.
        </h1>

        <p className="hero-reveal mt-6 max-w-2xl text-base leading-relaxed text-[#0B1F3A]/85 sm:text-lg">
          Ride through colourful Indian villages to the Taj Mahal in 3D, drift
          across Kashmiri lakes, and explore Kolhapur, Solapur, Goa, and Kerala
          with handcrafted itineraries.
        </p>

        <div className="hero-reveal mt-9 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="#bus-journey-3d"
            className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#FF6B00] to-[#FFB703] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-[#0B1F3A] shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
          >
            <span>Watch 3D Bus &amp; Taj Tour</span>
            <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
          </Link>

          <Link
            href="#journey"
            className="inline-flex items-center gap-2 rounded-full bg-[#0B1F3A] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#138808]"
          >
            <MapPin className="h-3.5 w-3.5 text-[#FFB703]" />
            <span>Explore Destinations</span>
          </Link>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="relative z-10 mx-auto flex flex-col items-center gap-2 text-[#0F1D2C]/65">
        <span className="text-[10px] font-semibold uppercase tracking-[0.26em]">
          Scroll to begin the trail
        </span>
        <div className="h-8 w-[1px] bg-gradient-to-b from-[#0F1D2C]/60 to-transparent" />
      </div>
    </section>
  );
}
