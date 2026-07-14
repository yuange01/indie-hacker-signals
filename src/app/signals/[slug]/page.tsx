import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { NewsletterCard } from "@/components/newsletter-card";
import { SignalCard } from "@/components/signal-card";
import { getRelatedSignals, getSignal, signals, scoreLabel } from "@/lib/signals";

type PageProps = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return signals.map((signal) => ({ slug: signal.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const signal = getSignal(slug);

  if (!signal) {
    return { title: "Signal not found" };
  }

  return {
    title: signal.title,
    description: signal.summary,
  };
}

export default async function SignalPage({ params }: PageProps) {
  const { slug } = await params;
  const signal = getSignal(slug);

  if (!signal) {
    notFound();
  }

  const related = getRelatedSignals(signal);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-wrap items-center gap-2 text-sm text-slate-600">
        <Link href="/" className="font-medium text-emerald-700 hover:text-emerald-900">Signals</Link>
        <span>/</span>
        <Link href={`/categories/${signal.category.toLowerCase().replace(/&/g, "and").replace(/\s+/g, "-")}`} className="font-medium text-emerald-700 hover:text-emerald-900">
          {signal.category}
        </Link>
      </div>

      <article className="border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-600">
          <span className="bg-slate-100 px-2 py-1 text-slate-800">{signal.category}</span>
          <span>{signal.sourceTypes.join(" / ")}</span>
        </div>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">{signal.title}</h1>
        <p className="mt-4 text-base leading-7 text-slate-600">{signal.summary}</p>

        <div className="mt-8 grid gap-4 md:grid-cols-4">
          <Stat label="Score" value={`${signal.opportunityScore}`} note={scoreLabel(signal.opportunityScore)} />
          <Stat label="Difficulty" value={signal.difficulty} />
          <Stat label="Monetization" value={signal.monetization} />
          <Stat label="Updated" value={signal.updatedAt} />
        </div>

        <section className="mt-8 grid gap-6 md:grid-cols-2">
          <DetailBlock title="Evidence summary" body={signal.evidenceSummary} />
          <DetailBlock title="Pain point" body={signal.painPoint} />
          <DetailBlock title="Opportunity" body={signal.opportunity} />
          <DetailBlock title="Competition notes" body={signal.competitionNotes} />
        </section>

        <section className="mt-8">
          <h2 className="text-lg font-semibold text-slate-950">Possible MVP</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {signal.possibleMvp.map((item) => (
              <span key={item} className="border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-700">
                {item}
              </span>
            ))}
          </div>
        </section>

        <section className="mt-8 grid gap-6 md:grid-cols-2">
          <DetailBlock title="Target audience" body={signal.targetAudience.join(", ")} />
          <DetailBlock title="Source types" body={signal.sourceTypes.join(", ")} />
        </section>

        <section className="mt-8">
          <h2 className="text-lg font-semibold text-slate-950">Source links</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {signal.sourceUrls.map((url) => (
              <a
                key={url}
                href={url}
                target="_blank"
                rel="noreferrer"
                className="border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:border-emerald-700 hover:text-emerald-700"
              >
                {new URL(url).hostname.replace("www.", "")}
              </a>
            ))}
          </div>
        </section>

        <section className="mt-8 border border-slate-200 bg-slate-50 p-5">
          <h2 className="text-lg font-semibold text-slate-950">Validation checklist</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {[
              "Find 10 recent public complaints",
              "Interview 5 target users",
              "Identify a manual workaround",
              "Test a landing page or waitlist",
              "Estimate first-channel distribution",
              "Define a paid MVP under 2 weeks",
            ].map((item) => (
              <div key={item} className="flex gap-3 text-sm text-slate-700">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center border border-emerald-600 text-xs font-semibold text-emerald-700">
                  ✓
                </span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-8 border-t border-slate-200 pt-6">
          <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700">Disclaimer</p>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Signals are curated from public conversations and market observations. Validate demand before building.
          </p>
        </section>
      </article>

      <section className="mt-10">
        <NewsletterCard />
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-950">Related signals</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {related.length > 0 ? related.map((item) => <SignalCard key={item.slug} signal={item} />) : <p className="text-sm text-slate-600">No related signals yet.</p>}
        </div>
      </section>
    </div>
  );
}

function Stat({ label, value, note }: { label: string; value: string; note?: string }) {
  return (
    <div className="border border-slate-200 bg-slate-50 p-4">
      <p className="text-xs font-medium uppercase tracking-wide text-slate-500">{label}</p>
      <p className="mt-2 text-sm font-semibold text-slate-950">{value}</p>
      {note ? <p className="mt-1 text-xs text-emerald-700">{note}</p> : null}
    </div>
  );
}

function DetailBlock({ title, body }: { title: string; body: string }) {
  return (
    <div className="border border-slate-200 bg-slate-50 p-4">
      <h3 className="text-sm font-semibold text-slate-950">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-600">{body}</p>
    </div>
  );
}
