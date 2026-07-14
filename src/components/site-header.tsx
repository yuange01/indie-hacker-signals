import Link from "next/link";

const navItems = [
  { href: "/", label: "Signals" },
  { href: "/categories/saas", label: "Categories" },
  { href: "/weekly", label: "Weekly" },
  { href: "/newsletter", label: "Newsletter" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3" aria-label="Indie Hacker Signals home">
          <span className="grid size-9 place-items-center rounded-md bg-emerald-600 text-sm font-black text-white">
            IH
          </span>
          <span className="text-base font-semibold tracking-tight text-slate-950">Indie Hacker Signals</span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-slate-950">
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/search"
          className="rounded-md border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:border-slate-500 hover:text-slate-950"
        >
          Search
        </Link>
      </div>
    </header>
  );
}
