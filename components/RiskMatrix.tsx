const scenarios = [
  {
    label: "Breakout Continuation",
    entryTiming: "Aggressive entry → size 0.5R, add on confirmation",
    stopPlacement: "Below breakout bar low or structure pivot - 1 ATR",
    riskNote: "Volume must expand. Abort if breakout fails within two bars."
  },
  {
    label: "Pullback Continuation",
    entryTiming: "Stagger entries: initial at reclaim, add at higher low",
    stopPlacement: "Under swing low - 0.8 ATR padding",
    riskNote: "Avoid when market breadth is negative or leader diverges."
  },
  {
    label: "Reversal Fade",
    entryTiming: "Wait for confirmation (lower high / higher low)",
    stopPlacement: "Beyond failed breakout wick",
    riskNote: "Partial size only if counter-trend to primary timeframe."
  },
  {
    label: "Mean Reversion Day Trade",
    entryTiming: "Scale in closer to VWAP extremes",
    stopPlacement: "Hard stop 0.6 ATR beyond entry with time stop",
    riskNote: "Cap exposure to max 0.75R per session."
  }
];

const guardrails = [
  "Account risk per trade capped at 1R (1% baseline).",
  "Max open risk: 3R aggregate unless two trades highly correlated.",
  "Stop-outs executed mechanically—no relocation unless trade plan states.",
  "Daily loss limit 3R; halt trading for 24 hours after being hit.",
  "Weekly focus review every Friday: rate setup quality, emotional control, execution."
];

const evaluation = [
  {
    metric: "Process Score",
    description: "Checklist adherence per trade (entry trigger, stop, journaling).",
    target: "≥ 85% compliance"
  },
  {
    metric: "Risk Utilization",
    description: "Actual risk deployed vs. planned when A+, A, B setups appear.",
    target: "A+ setups fully sized; B setups ≤ 0.5R."
  },
  {
    metric: "Drawdown Recovery",
    description: "Number of trades to recover 5R drawdown.",
    target: "≤ 12 trades while maintaining process score."
  }
];

export function RiskMatrix() {
  return (
    <section id="management" className="border-t border-white/5 bg-slate-950">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-3xl">
          <h2 className="font-space text-3xl font-semibold text-slate-50">
            Risk Architecture & Trade Management
          </h2>
          <p className="mt-4 text-slate-300">
            Farley stressed risk-first thinking. Treat these guardrails as non-negotiables, then
            adjust trade-specific tactics to protect capital while allowing edge to express.
          </p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {scenarios.map((scenario) => (
            <article
              key={scenario.label}
              className="flex flex-col gap-3 rounded-3xl border border-white/10 bg-white/5 p-6"
            >
              <h3 className="text-lg font-semibold text-primary-200">{scenario.label}</h3>
              <p className="text-sm text-slate-300">
                <span className="font-semibold text-slate-100">Entry: </span>
                {scenario.entryTiming}
              </p>
              <p className="text-sm text-slate-300">
                <span className="font-semibold text-slate-100">Stop: </span>
                {scenario.stopPlacement}
              </p>
              <p className="text-sm text-slate-300">
                <span className="font-semibold text-slate-100">Guardrail: </span>
                {scenario.riskNote}
              </p>
            </article>
          ))}
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          <div className="rounded-3xl border border-white/10 bg-primary-500/10 p-6 text-slate-100">
            <h3 className="text-lg font-semibold text-primary-100">Non-Negotiable Guardrails</h3>
            <ul className="mt-4 space-y-2 text-sm text-primary-50/90">
              {guardrails.map((guardrail) => (
                <li key={guardrail} className="rounded-2xl border border-primary-400/40 p-3">
                  {guardrail}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-2">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <h3 className="text-lg font-semibold text-primary-200">Performance Dashboard</h3>
              <p className="mt-2 text-sm text-slate-300">
                Track the lead indicators that actually matter. Farley emphasized expectancy and
                discipline; let these metrics drive improvement rather than chasing equity curves.
              </p>
              <div className="mt-6 grid gap-4 md:grid-cols-3">
                {evaluation.map((item) => (
                  <div
                    key={item.metric}
                    className="rounded-2xl border border-white/10 bg-slate-900/60 p-4"
                  >
                    <p className="text-xs uppercase tracking-wide text-primary-200/80">
                      {item.metric}
                    </p>
                    <p className="mt-2 text-sm text-slate-300">{item.description}</p>
                    <p className="mt-3 text-sm font-semibold text-primary-100">Target: {item.target}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
