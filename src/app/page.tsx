import Link from "next/link";
import { CategoryLinks } from "@/components/category-links";
import { NewsletterCard } from "@/components/newsletter-card";
import { SignalCard } from "@/components/signal-card";
import { signals } from "@/lib/signals";

const featuredSignals = [...signals].sort((a, b) => b.opportunityScore - a.opportunityScore).slice(0, 3);
const latestSignals = [...signals].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

export default function Home() {
  return (
    <div>
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          <div className="grid gap-8 lg:grid-cols-[1fr_420px] lg:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700">Startup opportunity radar</p>
              <h1 className="mt-4 max-w-4xl text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
                Discover startup ideas from real indie hacker signals.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600">
                Curated pain points, market signals, possible MVPs, and monetization angles for solo founders and micro-SaaS builders.
              </p>
            </div>
            <form action="/search" className="border border-slate-200 bg-slate-50 p-4">
              <label htmlFor="q" className="text-sm font-semibold text-slate-950">Search signals</label>
              <div className="mt-3 flex gap-2">
                <input
                  id="q"
                  name="q"
                  placeholder="AI email, GitHub, creator CRM..."
                  className="h-11 min-w-0 flex-1 border border-slate-300 bg-white px-3 text-sm outline-none focus:border-emerald-700"
                />
                <button className="h-11 bg-slate-950 px-4 text-sm font-semibold text-white hover:bg-emerald-700" type="submit">
                  Search
                </button>
              </div>
            </form>
          </div>
          <div className="mt-8">
            <CategoryLinks />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-slate-950">Strongest signals</h2>
            <p className="mt-2 text-sm text-slate-600">Highest-scoring opportunities based on pain intensity, buildability, and monetization potential.</p>
          </div>
          <Link href="/weekly" className="hidden text-sm font-semibold text-emerald-700 hover:text-emerald-900 sm:block">View weekly picks</Link>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {featuredSignals.map((signal) => <SignalCard key={signal.slug} signal={signal} />)}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
        <NewsletterCard />
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
        <div className="mb-6">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-950">Latest signals</h2>
          <p className="mt-2 text-sm text-slate-600">Browse the current MVP database. Each signal includes a pain point, MVP angle, and monetization path.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {latestSignals.map((signal) => <SignalCard key={signal.slug} signal={signal} />)}
        </div>
      </section>
    </div>
  );
}
