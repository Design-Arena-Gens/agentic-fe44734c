export function Hero() {
  const anchors = [
    { label: "Foundation", target: "#roadmap" },
    { label: "Setups", target: "#setups" },
    { label: "Risk", target: "#management" },
    { label: "Routine", target: "#playbook" }
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 py-20">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(30,134,255,0.25),transparent_45%)]" />
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 lg:flex-row lg:items-center">
        <div className="flex-1">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary-300/80">
            Swing Trading Framework
          </p>
          <h1 className="mt-4 font-sans text-4xl font-semibold tracking-tight text-slate-50 md:text-5xl lg:text-6xl">
            Master Farley&apos;s Momentum-First Approach
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-slate-300">
            Build a durable swing trading playbook with Farley&apos;s four-pillar system—market
            structure, tactical entries, position sizing, and disciplined trade management.
            This guide turns timeless lessons from &quot;The Master Swing Trader&quot; into
            practical checklists you can execute in modern markets.
          </p>
          <div className="mt-10 flex flex-wrap gap-3 text-sm font-medium">
            {anchors.map((anchor) => (
              <a
                key={anchor.target}
                href={anchor.target}
                className="rounded-full border border-primary-400/60 bg-primary-500/10 px-4 py-2 text-primary-200 backdrop-blur transition hover:border-primary-300 hover:text-primary-100"
              >
                {anchor.label}
              </a>
            ))}
          </div>
        </div>
        <div className="flex flex-1 justify-center lg:justify-end">
          <div className="relative w-full max-w-md rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur">
            <div className="absolute -left-24 -top-16 h-36 w-36 rounded-full bg-primary-400/20 blur-3xl" />
            <div className="absolute -right-16 -bottom-20 h-36 w-36 rounded-full bg-purple-500/20 blur-3xl" />
            <h2 className="font-sans text-xl font-semibold text-slate-100">
              Farley&apos;s Swing Cycle
            </h2>
            <ul className="mt-6 space-y-3 text-sm text-slate-300">
              <li className="rounded-xl border border-white/10 bg-slate-900/60 p-3">
                <span className="font-medium text-primary-200">Phase 1: Structural Bias</span>
                <p>Scan narratives, sector flow, and market internals to choose long/short bias.</p>
              </li>
              <li className="rounded-xl border border-white/10 bg-slate-900/60 p-3">
                <span className="font-medium text-primary-200">Phase 2: Tactical Setup</span>
                <p>Locate momentum surges, pullbacks to moving averages, and reversal pivots.</p>
              </li>
              <li className="rounded-xl border border-white/10 bg-slate-900/60 p-3">
                <span className="font-medium text-primary-200">Phase 3: Execution Plan</span>
                <p>Define entry triggers, bracket stops outside noise, and stage exits in layers.</p>
              </li>
              <li className="rounded-xl border border-white/10 bg-slate-900/60 p-3">
                <span className="font-medium text-primary-200">Phase 4: Post-Trade Review</span>
                <p>Journaling and statistical feedback close the loop for continuous improvement.</p>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
