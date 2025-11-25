const terms = [
  {
    term: "2B Reversal",
    definition:
      "Farley's classic double-top/double-bottom fakeout where price breaks prior swing then snaps back, signaling trapped participants."
  },
  {
    term: "Shock & Awe",
    definition:
      "Momentum surge driven by news or volume expansion that forces shorts to cover. Look for gap-and-go opportunities."
  },
  {
    term: "Time Symmetry",
    definition:
      "Balance swings by comparing the duration of upswings vs. pullbacks. Asymmetry often precedes a reversal."
  },
  {
    term: "Noise Floor",
    definition:
      "Average volatility threshold measured via ATR or prior lows/highs. Stops must live beyond it to survive whipsaws."
  },
  {
    term: "Process Score",
    definition:
      "Quantified grade for how well you followed entry, risk, and review rules—Farley measured discipline, not just P&L."
  }
];

export function Glossary() {
  return (
    <section className="bg-slate-950">
      <div className="mx-auto max-w-6xl px-6">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
          <h2 className="font-space text-3xl font-semibold text-slate-50">Key Farley Terminology</h2>
          <p className="mt-3 text-sm text-slate-300">
            Speak the same language as your charts. Use these definitions in your journal to stay
            consistent with Farley&apos;s framework.
          </p>
          <dl className="mt-6 grid gap-4 md:grid-cols-2">
            {terms.map((item) => (
              <div
                key={item.term}
                className="rounded-2xl border border-white/10 bg-slate-900/60 p-4 text-sm text-slate-300"
              >
                <dt className="text-base font-semibold text-primary-200">{item.term}</dt>
                <dd className="mt-2">{item.definition}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
