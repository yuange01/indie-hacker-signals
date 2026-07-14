import Link from "next/link";
import { Suspense } from "react";
import { SearchResults } from "@/components/search-results";

export default function SearchPage() {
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
      <Suspense fallback={<p className="mt-8 text-sm text-slate-600">Loading search...</p>}>
        <SearchResults />
      </Suspense>
    </div>
  );
}
