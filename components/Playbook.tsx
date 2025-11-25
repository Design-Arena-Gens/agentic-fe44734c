const routine = [
  {
    phase: "Pre-Market (60 min)",
    objectives: [
      "Index futures bias, overnight news, economic calendar.",
      "Sector rotation map: % change vs. 5-day relative strength.",
      "Focus list refinement: 8-12 tickers with fresh catalysts."
    ],
    tools: "Finviz / Koyfin scans, TradingView multi-timeframe layout, volume filters."
  },
  {
    phase: "Execution Window",
    objectives: [
      "Mark levels: prior high/low, VWAP, liquidity pools.",
      "Set alerts for triggers (TrendSpider / TradingView).",
      "Log pre-trade narrative in journal."
    ],
    tools: "Broker DOM, TradingView alerts, Notion / Edgewonk journal."
  },
  {
    phase: "Midday Audit",
    objectives: ["Rate trade quality so far.", "Note emotional markers.", "Update trailing stops."],
    tools: "Checklist automation, risk dashboard spreadsheets."
  },
  {
    phase: "Post-Market Review",
    objectives: [
      "Screenshot + annotate entries/exits.",
      "Tag setups, market regime, process score.",
      "Summarize lessons; update watchlist for next session."
    ],
    tools: "Snagit, Google Sheets, video recap."
  }
];

const journalPrompts = [
  {
    title: "Structure Alignment",
    prompt: "Was the trade aligned across weekly, daily, intraday bias as per Farley's multi-lens?"
  },
  {
    title: "Trigger Integrity",
    prompt: "Did the setup fire exactly as defined? If not, why was an exception made?"
  },
  {
    title: "Risk Discipline",
    prompt: "Were stop placement and position sizing executed without deviation?"
  },
  {
    title: "Emotional State",
    prompt: "Identify emotional spikes (>6/10). What triggered them and how were they managed?"
  },
  {
    title: "Playbook Upgrade",
    prompt: "What micro-adjustment can be codified for future trades?"
  }
];

export function Playbook() {
  return (
    <section id="playbook" className="bg-slate-950">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <h2 className="font-space text-3xl font-semibold text-slate-50">Daily Operator Playbook</h2>
            <p className="mt-3 text-sm text-slate-300">
              Consistency is your edge. Adopt Farley&apos;s structured routine to shrink decision
              fatigue and focus on executing the playbook.
            </p>
            <div className="mt-6 space-y-4">
              {routine.map((block) => (
                <div
                  key={block.phase}
                  className="rounded-2xl border border-white/10 bg-slate-900/50 p-4"
                >
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-lg font-semibold text-primary-200">{block.phase}</h3>
                    <span className="rounded-full border border-primary-400/60 bg-primary-500/10 px-3 py-1 text-xs text-primary-100">
                      Tools: {block.tools}
                    </span>
                  </div>
                  <ul className="mt-3 space-y-2 text-sm text-slate-300">
                    {block.objectives.map((objective) => (
                      <li
                        key={objective}
                        className="rounded-xl border border-white/10 bg-slate-950/70 px-3 py-2"
                      >
                        {objective}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-6">
            <div className="rounded-3xl border border-primary-400/40 bg-primary-500/10 p-6 text-primary-100">
              <h3 className="text-xl font-semibold">Journal Scorecard</h3>
              <p className="mt-3 text-sm text-primary-50/90">
                Grade each trade on a 1-5 scale across the five prompts. Multiply by risk units
                captured to reinforce process over outcome.
              </p>
              <ul className="mt-4 space-y-2 text-sm">
                {journalPrompts.map((item) => (
                  <li key={item.title} className="rounded-2xl border border-primary-300/40 p-3">
                    <p className="font-semibold">{item.title}</p>
                    <p className="text-primary-50/80">{item.prompt}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <h3 className="text-lg font-semibold text-slate-100">Review Cadence</h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-300">
                <li className="rounded-xl border border-white/10 bg-slate-900/60 px-3 py-3">
                  <span className="font-semibold text-primary-200">Daily:</span> Quick win/loss recap,
                  emotional triggers, process score.
                </li>
                <li className="rounded-xl border border-white/10 bg-slate-900/60 px-3 py-3">
                  <span className="font-semibold text-primary-200">Weekly:</span> Aggregate stats by
                  setup, adjust watchlist, note market regime shifts.
                </li>
                <li className="rounded-xl border border-white/10 bg-slate-900/60 px-3 py-3">
                  <span className="font-semibold text-primary-200">Monthly:</span> Deep analytics,
                  expectancy update, capital allocation review.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
