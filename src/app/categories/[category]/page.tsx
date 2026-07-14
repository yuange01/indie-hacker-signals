import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CategoryLinks } from "@/components/category-links";
import { NewsletterCard } from "@/components/newsletter-card";
import { SignalCard } from "@/components/signal-card";
import { categories, getSignalsByCategory, slugifyCategory } from "@/lib/signals";

type PageProps = { params: Promise<{ category: string }> };

export async function generateStaticParams() {
  return categories.map((category) => ({ category: slugifyCategory(category) }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category } = await params;
  const signals = getSignalsByCategory(category);

  if (!signals.length) {
    return { title: "Category not found" };
  }

  return {
    title: `${signals[0].category} Signals`,
    description: `Browse ${signals[0].category.toLowerCase()} indie hacker signals and startup opportunities.`,
  };
}

export default async function CategoryPage({ params }: PageProps) {
  const { category } = await params;
  const categorySignals = getSignalsByCategory(category);

  if (!categorySignals.length) notFound();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-wrap items-center gap-2 text-sm text-slate-600">
        <Link href="/" className="font-medium text-emerald-700">Signals</Link>
        <span>/</span>
        <span className="font-medium text-slate-950">{categorySignals[0].category}</span>
      </div>
      <h1 className="text-3xl font-semibold tracking-tight text-slate-950">{categorySignals[0].category} Signals</h1>
      <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">Browse curated signals in this category and compare pain points, opportunity scores, and MVP angles.</p>
      <div className="mt-8">
        <CategoryLinks />
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {categorySignals.map((signal) => <SignalCard key={signal.slug} signal={signal} />)}
      </div>
      <div className="mt-10">
        <NewsletterCard />
      </div>
    </div>
  );
}
