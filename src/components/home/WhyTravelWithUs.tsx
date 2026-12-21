"use client";

import { motion } from "framer-motion";
import { Award, HeartHandshake, Leaf, ShieldCheck } from "lucide-react";

const PILLARS = [
  {
    icon: Award,
    title: "Editorial Curation",
    description:
      "Every route, heritage haveli, and houseboat is personally vetted for character, architecture, and unhurried pacing.",
  },
  {
    icon: HeartHandshake,
    title: "Local Storytellers",
    description:
      "Travel alongside regional historians, weavers, naturalists, and culinary hosts who bring every town to life.",
  },
  {
    icon: ShieldCheck,
    title: "Seamless Concierge",
    description:
      "Transparent custom quotations, private chauffeur logistics, permits, and 24/7 on-trip assistance.",
  },
  {
    icon: Leaf,
    title: "Responsible Footprints",
    description:
      "We partner directly with family-run estates, eco-lodges, and craft clusters so tourism sustains local communities.",
  },
];

export function WhyTravelWithUs() {
  return (
    <section className="bg-[#1B3B2B] py-24 text-[#F6F0E6] lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#EE8A46]">
              Chapter IV · Our Philosophy
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold leading-tight sm:text-5xl">
              Crafted Like a Magazine, Executed Like Clockwork.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#F6F0E6]/80">
              India rewards those who slow down. Whether you are navigating
              Himalayan passes or discovering Deccan heritage in Kolhapur and
              Solapur, we design journeys with breathing room, depth, and care.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
            {PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="rounded-2xl border border-[#F6F0E6]/12 bg-[#234B36]/60 p-6"
                >
                  <Icon className="h-6 w-6 text-[#EE8A46]" />
                  <h3 className="mt-4 font-display text-2xl font-semibold text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#F6F0E6]/75">
                    {pillar.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
