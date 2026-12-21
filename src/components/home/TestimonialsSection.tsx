"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const TESTIMONIALS = [
  {
    quote:
      "Waking up to mist drifting past our cedar houseboat on Nigeen Lake felt like stepping inside a painting. Every transfer, shikara boatman, and saffron walk was seamless.",
    author: "Ananya & Rohan Kulkarni",
    trip: "Kashmir · 6 Days",
  },
  {
    quote:
      "We asked for an offbeat Maharashtra trail—Kolhapur's Panhala ramparts, leather artisans, and Solapur's handloom weavers. Explore India turned it into our favourite trip.",
    author: "Dr. Vikram Deshmukh",
    trip: "Kolhapur & Solapur · 4 Days",
  },
  {
    quote:
      "From Fontainhas' quiet bakeries to our private kettuvallam in Alleppey, the pacing never felt rushed. The custom quotation was transparent down to every stay.",
    author: "Meera Nair & Family",
    trip: "Kerala & Goa · 9 Days",
  },
];

export function TestimonialsSection() {
  return (
    <section className="bg-[#0F1D2C] py-24 text-[#F6F0E6] lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#EE8A46]">
            Chapter VII · Traveller Notes
          </p>
          <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
            Stories Carried Home
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
          {TESTIMONIALS.map((item, idx) => (
            <motion.blockquote
              key={item.author}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.55, delay: idx * 0.1 }}
              className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[#16293D] p-8"
            >
              <div>
                <Quote className="h-7 w-7 text-[#EE8A46]/80" />
                <p className="mt-5 font-display text-xl leading-relaxed text-[#F6F0E6]/92">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>
              <footer className="mt-8 border-t border-white/10 pt-4">
                <p className="text-sm font-semibold text-white">
                  {item.author}
                </p>
                <p className="mt-0.5 text-xs uppercase tracking-wider text-[#81B3D2]">
                  {item.trip}
                </p>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
