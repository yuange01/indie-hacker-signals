import Link from "next/link";
import { NewsletterCard } from "@/components/newsletter-card";

export default function NewsletterPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-wrap items-center gap-2 text-sm text-slate-600">
        <Link href="/" className="font-medium text-emerald-700">Signals</Link>
        <span>/</span>
        <span className="font-medium text-slate-950">Newsletter</span>
      </div>
      <h1 className="text-3xl font-semibold tracking-tight text-slate-950">Weekly signals newsletter</h1>
      <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">
        Get 5 new indie hacker signals every week, including problem framing, MVP ideas, target users, and monetization notes.
      </p>
      <div className="mt-8">
        <NewsletterCard />
      </div>
    </div>
  );
}
