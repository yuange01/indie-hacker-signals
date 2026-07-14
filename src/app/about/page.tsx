import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-wrap items-center gap-2 text-sm text-slate-600">
        <Link href="/" className="font-medium text-emerald-700">Signals</Link>
        <span>/</span>
        <span className="font-medium text-slate-950">About</span>
      </div>
      <h1 className="text-3xl font-semibold tracking-tight text-slate-950">About Indie Hacker Signals</h1>
      <div className="mt-6 space-y-4 text-base leading-7 text-slate-600">
        <p>
          Indie Hacker Signals curates startup ideas, market signals, and pain points from public conversations so solo founders can find problems worth solving.
        </p>
        <p>
          The project focuses on actionable opportunity framing: who is struggling, why current tools fall short, and what a small MVP might look like.
        </p>
      </div>
    </div>
  );
}
