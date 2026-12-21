import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import { ARTICLES_DATA } from "@/data/articles";

export const metadata: Metadata = {
  title: "Travel Stories, Guides & Field Notes",
  description:
    "Editorial travel stories, insider destination guides, and regional food trails across Agra, Kashmir, Kolhapur, Solapur, Goa, and Kerala.",
  alternates: { canonical: "/articles" },
};

export default function ArticlesPage() {
  const [lead, ...rest] = ARTICLES_DATA;

  return (
    <div className="bg-[#FFFDF8] pt-32 pb-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Editorial Header */}
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.24em] text-[#FF6B00]">
            <BookOpen className="h-3.5 w-3.5" />
            <span>Explore India Journal</span>
          </p>
          <h1 className="mt-3 font-display text-5xl font-bold tracking-tight text-[#0B1F3A] sm:text-6xl">
            Travel Stories &amp; Field Guides
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#0B1F3A]/75">
            In-depth destination dispatches, regional culinary trails, and
            practical trip-planning notes written by our on-ground Indian
            storytellers.
          </p>
        </div>

        {/* Lead Feature Story */}
        {lead && (
          <article className="mt-12 overflow-hidden rounded-3xl border border-[#0B1F3A]/10 bg-white shadow-sm transition-shadow hover:shadow-xl">
            <Link
              href={`/articles/${lead.slug}`}
              className="grid grid-cols-1 lg:grid-cols-12"
            >
              <div className="relative min-h-[320px] lg:col-span-7 lg:min-h-[420px]">
                <Image
                  src={lead.heroImage}
                  alt={lead.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col justify-between p-8 lg:col-span-5 lg:p-10">
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="rounded-full bg-[#FFF3E0] px-3 py-1 font-bold uppercase tracking-wider text-[#FF6B00]">
                      {lead.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#0B1F3A]/60">
                      <Clock className="h-3.5 w-3.5" />
                      {lead.readTime}
                    </span>
                  </div>
                  <h2 className="mt-5 font-display text-3xl font-bold leading-tight text-[#0B1F3A] sm:text-4xl">
                    {lead.title}
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-[#0B1F3A]/75">
                    {lead.excerpt}
                  </p>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-[#0B1F3A]/10 pt-5 text-xs">
                  <span className="font-medium text-[#0B1F3A]/70">
                    {lead.author}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-bold uppercase tracking-wider text-[#FF6B00]">
                    Read Story <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          </article>
        )}

        {/* Stories Grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {rest.map((article) => (
            <article
              key={article.slug}
              className="group flex flex-col overflow-hidden rounded-3xl border border-[#0B1F3A]/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <Link
                href={`/articles/${article.slug}`}
                className="flex flex-1 flex-col"
              >
                <div className="relative h-60 w-full overflow-hidden">
                  <Image
                    src={article.heroImage}
                    alt={article.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-7">
                  <div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold uppercase tracking-wider text-[#FF6B00]">
                        {article.category} · {article.destinationName}
                      </span>
                      <span className="text-[#0B1F3A]/60">{article.readTime}</span>
                    </div>
                    <h2 className="mt-3 font-display text-2xl font-bold leading-snug text-[#0B1F3A] sm:text-3xl">
                      {article.title}
                    </h2>
                    <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[#0B1F3A]/75">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#0B1F3A]/10 pt-4 text-xs">
                    <span className="text-[#0B1F3A]/65">{article.publishedAt}</span>
                    <span className="inline-flex items-center gap-1.5 font-bold uppercase tracking-wider text-[#0B1F3A] group-hover:text-[#FF6B00]">
                      Read Article <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
