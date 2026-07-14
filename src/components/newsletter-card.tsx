export function NewsletterCard() {
  return (
    <section className="border border-emerald-200 bg-emerald-50 p-6 sm:p-8">
      <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700">Weekly signals</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950">Get 5 new indie hacker signals every week.</h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-700">
            A focused digest of pain points, product opportunities, MVP angles, and monetization notes for solo founders.
          </p>
        </div>
        <form className="flex w-full flex-col gap-3 sm:w-[360px]">
          <label className="sr-only" htmlFor="newsletter-email">Email address</label>
          <input
            id="newsletter-email"
            name="email"
            type="email"
            placeholder="founder@example.com"
            className="h-11 border border-emerald-300 bg-white px-3 text-sm text-slate-950 outline-none focus:border-emerald-700"
          />
          <button className="h-11 bg-emerald-700 px-4 text-sm font-semibold text-white hover:bg-emerald-800" type="button">
            Join the digest
          </button>
          <p className="text-xs leading-5 text-emerald-800">
            MVP mode: connect this form to Resend, Buttondown, or Beehiiv when you are ready to collect subscribers.
          </p>
        </form>
      </div>
    </section>
  );
}
