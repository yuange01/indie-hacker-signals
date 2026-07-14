import Link from "next/link";

export default function DisclaimerPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-wrap items-center gap-2 text-sm text-slate-600">
        <Link href="/" className="font-medium text-emerald-700">Signals</Link>
        <span>/</span>
        <span className="font-medium text-slate-950">Disclaimer</span>
      </div>
      <h1 className="text-3xl font-semibold tracking-tight text-slate-950">Disclaimer</h1>
      <div className="mt-6 space-y-4 text-base leading-7 text-slate-600">
        <p>
          Signals are curated from public conversations and market observations. They are not financial advice or guaranteed business opportunities.
        </p>
        <p>
          Validate demand, competition, and willingness to pay before building.
        </p>
      </div>
    </div>
  );
}
