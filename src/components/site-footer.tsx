import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1fr_auto] lg:px-8">
        <div>
          <p className="text-sm font-semibold text-white">Indie Hacker Signals</p>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
            Curated startup ideas, pain point signals, and micro-SaaS opportunities from public market observations.
          </p>
        </div>
        <div className="flex flex-wrap gap-4 text-sm">
          <Link href="/about" className="hover:text-white">About</Link>
          <Link href="/newsletter" className="hover:text-white">Newsletter</Link>
          <Link href="/disclaimer" className="hover:text-white">Disclaimer</Link>
        </div>
      </div>
    </footer>
  );
}
