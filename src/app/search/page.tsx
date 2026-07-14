import Link from "next/link";
import { SignalCard } from "@/components/signal-card";
import { searchSignals } from "@/lib/signals";

type PageProps = { searchParams: Promise<{ q?: string }> };

export default async function SearchPage({ searchParams }: PageProps) {
  const { q } = await searchParams;
  const results = searchSignals(q ?? "");

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-wrap items-center gap-2 text-sm text-slate-600">
        <Link href="/" className="font-medium text-emerald-700">Signals</Link>
        <span>/</span>
        <span className="font-medium text-slate-950">Search</span>
      </div>
      <h1 className="text-3xl font-semibold tracking-tight text-slate-950">Search signals</h1>
      <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">
        Find signals by keywords, pain points, categories, and target audiences.
      </p>
      <form className="mt-6 flex max-w-2xl gap-2" action="/search">
        <input
          name="q"
          defaultValue={q}
          placeholder="Try: email, onboarding, github, creator"
          className="h-11 min-w-0 flex-1 border border-slate-300 bg-white px-3 text-sm outline-none focus:border-emerald-700"
        />
        <button className="h-11 bg-slate-950 px-4 text-sm font-semibold text-white hover:bg-emerald-700" type="submit">
          Search
        </button>
      </form>

      <div className="mt-8">
        <p className="text-sm text-slate-600">{q ? `${results.length} result(s) for "${q}"` : "Showing all signals"}</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {results.length > 0 ? results.map((signal) => <SignalCard key={signal.slug} signal={signal} />) : <p className="text-sm text-slate-600">No matches found.</p>}
        </div>
      </div>
    </div>
  );
}
