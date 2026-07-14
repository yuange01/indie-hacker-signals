"use client";

import { useSearchParams } from "next/navigation";
import { SignalCard } from "@/components/signal-card";
import { searchSignals } from "@/lib/signals";

export function SearchResults() {
  const searchParams = useSearchParams();
  const q = searchParams.get("q") ?? "";
  const results = searchSignals(q);

  return (
    <>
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
    </>
  );
}
