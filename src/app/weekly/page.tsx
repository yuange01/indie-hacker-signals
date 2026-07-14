import Link from "next/link";
import { NewsletterCard } from "@/components/newsletter-card";
import { SignalCard } from "@/components/signal-card";
import { signals } from "@/lib/signals";

export default function WeeklyPage() {
  const weekly = [...signals].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)).slice(0, 5);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-wrap items-center gap-2 text-sm text-slate-600">
        <Link href="/" className="font-medium text-emerald-700">Signals</Link>
        <span>/</span>
        <span className="font-medium text-slate-950">Weekly</span>
      </div>
      <h1 className="text-3xl font-semibold tracking-tight text-slate-950">Weekly picks</h1>
      <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">
        A compact archive of the most actionable signals from this week.
      </p>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {weekly.map((signal) => <SignalCard key={signal.slug} signal={signal} />)}
      </div>
      <div className="mt-10">
        <NewsletterCard />
      </div>
    </div>
  );
}
