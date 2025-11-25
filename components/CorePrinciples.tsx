const principles = [
  {
    title: "Structure Dictates Strategy",
    description:
      "Farley insisted on reading multiple timeframes to define participation bias. Align weekly, daily, and intraday structures before hunting entries."
  },
  {
    title: "Pattern Recognition + Volume",
    description:
      "Volume validates price. Track spikes, dry-ups, and accumulation to confirm that crowd behavior supports your setup."
  },
  {
    title: "Risk First, Profit Second",
    description:
      "Define stop placement and size before thinking about targets. Protect capital so edge can express over sample size."
  },
  {
    title: "Feedback Loops",
    description:
      "Journaling and statistical reviews convert experience into refinement. Every trade funds your future decisions."
  }
];

export function CorePrinciples() {
  return (
    <section className="bg-slate-950">
      <div className="mx-auto max-w-6xl px-6">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6 md:p-10">
          <h2 className="font-space text-3xl font-semibold text-slate-50">
            Farley&apos;s Four Core Principles
          </h2>
          <p className="mt-3 text-sm text-slate-300">
            Every tactic in this playbook flows from these beliefs. Revisit them before each trading
            session to align mindset and execution.
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {principles.map((principle) => (
              <div
                key={principle.title}
                className="rounded-2xl border border-white/10 bg-slate-900/50 p-5"
              >
                <h3 className="text-lg font-semibold text-primary-200">{principle.title}</h3>
                <p className="mt-2 text-sm text-slate-300">{principle.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
