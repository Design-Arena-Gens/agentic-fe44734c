type RoadmapItem = {
  title: string;
  focus: string;
  actions: string[];
  metric: string;
};

const roadmap: RoadmapItem[] = [
  {
    title: "Foundation & Market Context",
    focus: "Decode trend structure across multiple time frames.",
    actions: [
      "Weekly bias from index + sector breadth.",
      "Daily chart: 50/200 EMA slope, price location versus value area.",
      "Intraday confirms bias with volume profile and VWAP reactions."
    ],
    metric: "Bias accuracy ≥ 60% over last 20 trades."
  },
  {
    title: "Setup Qualification",
    focus: "Only engage with high-probability, low-risk formations.",
    actions: [
      "Trend ignition bars with 2x average volume.",
      "Pullbacks that hold prior breakout level or anchored VWAP.",
      "Reversal pivots with RSI divergence + volume dry-up."
    ],
    metric: "Maintain trade expectancy > 0.35R."
  },
  {
    title: "Execution & Risk",
    focus: "Standardize entries, stops, and scaling methods.",
    actions: [
      "Place stops beyond structural invalidation (ATR * 1.2).",
      "Initial size sized so stop hit equals 1R account risk.",
      "Scale out at 1R, trail with structure or 8/21 EMA cross."
    ],
    metric: "Average loss ≤ 0.9R, win rate ≥ 45%."
  },
  {
    title: "Feedback Loop",
    focus: "Codify playbook improvements via journaling.",
    actions: [
      "Capture screenshot + narrative before entry and after exit.",
      "Tag trades by setup, market regime, emotional state.",
      "Weekly batch review to adjust filters and execution rules."
    ],
    metric: "Process compliance ≥ 85% over rolling 30 trades."
  }
];

export function Roadmap() {
  return (
    <section id="roadmap" className="bg-slate-950">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-3xl">
          <h2 className="font-space text-3xl font-semibold text-slate-50">90-Day Roadmap</h2>
          <p className="mt-4 text-slate-300">
            Follow Farley&apos;s emphasis on market structure first, then setups, execution, and
            review. Each block stacks probabilistic edges while reinforcing discipline.
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {roadmap.map((block) => (
            <article
              key={block.title}
              className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-lg shadow-primary-500/5"
            >
              <div>
                <h3 className="text-xl font-semibold text-primary-200">{block.title}</h3>
                <p className="mt-2 text-sm text-slate-300">{block.focus}</p>
              </div>
              <ul className="space-y-2 text-sm text-slate-300">
                {block.actions.map((action) => (
                  <li
                    key={action}
                    className="rounded-2xl border border-white/10 bg-slate-900/60 px-4 py-3"
                  >
                    {action}
                  </li>
                ))}
              </ul>
              <div className="rounded-2xl border border-primary-500/30 bg-primary-500/10 px-4 py-3 text-sm text-primary-100">
                Success Metric: {block.metric}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
