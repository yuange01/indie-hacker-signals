import Link from "next/link";
import { Signal, scoreLabel } from "@/lib/signals";

export function SignalCard({ signal }: { signal: Signal }) {
  return (
    <article className="border border-slate-200 bg-white p-5 transition hover:border-slate-400">
      <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-600">
        <Link href={`/categories/${signal.category.toLowerCase().replace(/&/g, "and").replace(/\s+/g, "-")}`} className="bg-slate-100 px-2 py-1 text-slate-800">
          {signal.category}
        </Link>
        <span>{signal.sourceTypes.slice(0, 2).join(" / ")}</span>
      </div>
      <Link href={`/signals/${signal.slug}`}>
        <h3 className="mt-4 text-xl font-semibold tracking-tight text-slate-950 hover:text-emerald-700">{signal.title}</h3>
      </Link>
      <p className="mt-3 text-sm leading-6 text-slate-600">{signal.summary}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {signal.tags.slice(0, 3).map((tag) => (
          <span key={tag} className="border border-slate-200 px-2 py-1 text-xs text-slate-500">
            {tag}
          </span>
        ))}
      </div>
      <div className="mt-5 grid grid-cols-3 gap-3 border-t border-slate-100 pt-4 text-sm">
        <div>
          <p className="text-xs text-slate-500">Score</p>
          <p className="font-semibold text-slate-950">{signal.opportunityScore}</p>
          <p className="text-xs text-emerald-700">{scoreLabel(signal.opportunityScore)}</p>
        </div>
        <div>
          <p className="text-xs text-slate-500">Difficulty</p>
          <p className="font-semibold text-slate-950">{signal.difficulty}</p>
        </div>
        <div>
          <p className="text-xs text-slate-500">Monetization</p>
          <p className="font-semibold text-slate-950">{signal.monetization.split(" ")[0]}</p>
        </div>
      </div>
    </article>
  );
}
