"use client";

import { motion } from "framer-motion";
import { Compass, Flame, Mountain, Waves } from "lucide-react";

const EXPERIENCES = [
  {
    number: "01",
    title: "Himalayan Silence & High Passes",
    description:
      "Wake aboard cedar houseboats in Kashmir, cross Khardung La into Ladakh's cobalt lakes, and walk deodar trails in Manali with local mountain naturalists.",
    tag: "Mountains & Lakes",
    icon: Mountain,
    accent: "#3A7CA5",
  },
  {
    number: "02",
    title: "Maratha Citadels & Living Looms",
    description:
      "Step inside Kolhapur's royal Wadas and Panhala Fort before tracing GI-tagged jacquard chaddar weavers and ancient shrines across Solapur.",
    tag: "Deccan Heritage",
    icon: Compass,
    accent: "#D96B27",
  },
  {
    number: "03",
    title: "Backwaters, Lagoons & Spice Ports",
    description:
      "Drift along Alleppey's palm-shaded canals on a private kettuvallam, or cycle across Goa's Divar Island and southern coastal coves.",
    tag: "Coast & Canals",
    icon: Waves,
    accent: "#1B3B2B",
  },
  {
    number: "04",
    title: "Heirloom Kitchens & Craft Ateliers",
    description:
      "From Kolhapuri Tambda-Pandhra Rassa and Kashmiri Wazwan to Bagru natural indigo block-printing—every journey celebrates India's makers.",
    tag: "Culinary & Craft",
    icon: Flame,
    accent: "#9E3B33",
  },
];

export function FeaturedExperiences() {
  return (
    <section className="border-y border-[#0F1D2C]/10 bg-[#EAE0CF]/55 py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D96B27]">
            Chapter III · Sensory Storytelling
          </p>
          <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-[#0F1D2C] sm:text-5xl">
            Travel Shaped Around Immersion
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#0F1D2C]/75">
            Rather than rushing through checklists, each itinerary pairs scenic
            landscapes with intimate encounters—artisans, historians, boatmen,
            and regional kitchens.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2">
          {EXPERIENCES.map((exp, idx) => {
            const Icon = exp.icon;
            return (
              <motion.div
                key={exp.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                className="group relative flex flex-col justify-between rounded-3xl border border-[#0F1D2C]/10 bg-[#F6F0E6] p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold tracking-widest text-[#0F1D2C]/45">
                      {exp.number}
                    </span>
                    <span
                      className="flex h-11 w-11 items-center justify-center rounded-2xl text-white transition-transform duration-300 group-hover:scale-110"
                      style={{ backgroundColor: exp.accent }}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                  </div>

                  <p
                    className="mt-6 text-[11px] font-semibold uppercase tracking-[0.2em]"
                    style={{ color: exp.accent }}
                  >
                    {exp.tag}
                  </p>
                  <h3 className="mt-2 font-display text-3xl font-semibold text-[#0F1D2C]">
                    {exp.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#0F1D2C]/75">
                    {exp.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
