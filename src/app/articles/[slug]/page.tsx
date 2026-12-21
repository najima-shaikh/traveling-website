import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock, MapPin } from "lucide-react";
import { ARTICLES_DATA, getArticleBySlug } from "@/data/articles";

export function generateStaticParams() {
  return ARTICLES_DATA.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: "Story Not Found" };

  return {
    title: article.title,
    description: article.subtitle,
    alternates: { canonical: `/articles/${article.slug}` },
    openGraph: {
      title: `${article.title} | Explore India`,
      description: article.subtitle,
      images: [{ url: article.heroImage, alt: article.title }],
    },
  };
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  return (
    <article className="bg-[#FFFDF8] pt-32 pb-24">
      <div className="mx-auto max-w-4xl px-6 lg:px-10">
        <Link
          href="/articles"
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#0B1F3A]/70 hover:text-[#FF6B00]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>All Travel Stories</span>
        </Link>

        <div className="mt-6 flex flex-wrap items-center gap-3 text-xs">
          <span className="rounded-full bg-[#FFF3E0] px-3.5 py-1 font-bold uppercase tracking-wider text-[#FF6B00]">
            {article.category}
          </span>
          <span className="inline-flex items-center gap-1 text-[#0B1F3A]/65">
            <MapPin className="h-3.5 w-3.5 text-[#138808]" />
            {article.destinationName}
          </span>
          <span className="inline-flex items-center gap-1 text-[#0B1F3A]/65">
            <Clock className="h-3.5 w-3.5" />
            {article.readTime}
          </span>
        </div>

        <h1 className="mt-4 font-display text-4xl font-bold leading-tight text-[#0B1F3A] sm:text-5xl lg:text-6xl">
          {article.title}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-[#0B1F3A]/75">
          {article.subtitle}
        </p>
        <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-[#0B1F3A]/55">
          By {article.author} · {article.publishedAt}
        </p>

        <div className="relative mt-10 h-[340px] w-full overflow-hidden rounded-3xl sm:h-[460px]">
          <Image
            src={article.heroImage}
            alt={article.title}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 896px"
            className="object-cover"
          />
        </div>

        <div className="mt-12 space-y-10">
          <p className="font-display text-2xl leading-relaxed text-[#0B1F3A]">
            {article.excerpt}
          </p>

          {article.sections.map((sec) => (
            <section key={sec.heading}>
              <h2 className="font-display text-3xl font-bold text-[#0B1F3A]">
                {sec.heading}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#0B1F3A]/80">
                {sec.body}
              </p>
            </section>
          ))}
        </div>

        {/* Related Destination CTA */}
        <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-3xl bg-[#0B1F3A] p-8 text-white sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FFB703]">
              Ready to Go?
            </p>
            <h3 className="mt-1 font-display text-3xl font-bold">
              Plan Your {article.destinationName} Journey
            </h3>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href={`/destinations/${article.destinationSlug}`}
              className="rounded-full border border-white/25 px-5 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-white/10"
            >
              Destination Guide
            </Link>
            <Link
              href={`/contact?destination=${encodeURIComponent(article.destinationName)}`}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FF6B00] to-[#FFB703] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#0B1F3A]"
            >
              <span>Inquire Now</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
