const resources = [
  {
    title: "Farley Core Chapters",
    description:
      "Trend architecture, pattern recognition, risk control, and daily routine. Re-read quarterly.",
    actions: ["Ch. 1-4 structural bias", "Ch. 5-9 setups", "Ch. 11 risk management"],
    links: [
      {
        label: "Book Summary Notes",
        href: "https://www.smbtraining.com/blog/the-master-swing-trader-summary"
      }
    ]
  },
  {
    title: "Chart Study Repositories",
    description:
      "Build your pattern recognition. Screenshot and tag ideal setups vs. failed trades.",
    actions: ["Use TradingView lists to save examples.", "Annotate volume + moving average context."],
    links: [
      { label: "TradingView Paper Portfolio", href: "https://www.tradingview.com/features/paper-trading/" }
    ]
  },
  {
    title: "Stat Tracking & Journals",
    description:
      "Measure expectancy and process. Farley emphasized numbers-driven refinement.",
    actions: [
      "Track MA slope, volume, ATR, gap % for each trade.",
      "Run rolling expectancy per setup monthly."
    ],
    links: [
      { label: "Edgewonk", href: "https://edgewonk.com/" },
      { label: "TraderVue", href: "https://www.tradervue.com/" }
    ]
  },
  {
    title: "Market Internals & Breadth",
    description: "Keep the macro lens Farley loved—market internals signal when to press or protect.",
    actions: [
      "Monitor $ADD, $TICK, and sector ETFs each open.",
      "Compare leaders to laggards to spot rotation."
    ],
    links: [
      { label: "Thinkorswim Market Monitor", href: "https://www.tdameritrade.com/tools-and-platforms/thinkorswim/desktop.html" }
    ]
  }
];

export function Resources() {
  return (
    <section id="resources" className="bg-slate-950">
      <div className="mx-auto max-w-6xl px-6 pb-20">
        <div className="max-w-3xl">
          <h2 className="font-space text-3xl font-semibold text-slate-50">Resources & Next Steps</h2>
          <p className="mt-4 text-slate-300">
            Combine Farley&apos;s playbook with modern tools. Each resource supports one of the four
            pillars—structure, setup mastery, risk, and review.
          </p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {resources.map((resource) => (
            <article
              key={resource.title}
              className="flex h-full flex-col gap-4 rounded-3xl border border-white/10 bg-white/5 p-6"
            >
              <div>
                <h3 className="text-xl font-semibold text-primary-200">{resource.title}</h3>
                <p className="mt-2 text-sm text-slate-300">{resource.description}</p>
              </div>
              <ul className="space-y-2 text-sm text-slate-300">
                {resource.actions.map((action) => (
                  <li key={action} className="rounded-xl border border-white/10 bg-slate-900/60 px-4 py-2">
                    {action}
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex flex-wrap gap-2 text-sm">
                {resource.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-primary-300/50 bg-primary-500/10 px-3 py-1 text-primary-100"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
