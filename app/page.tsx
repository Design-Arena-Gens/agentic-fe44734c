import { CorePrinciples } from "@/components/CorePrinciples";
import { Glossary } from "@/components/Glossary";
import { Hero } from "@/components/Hero";
import { Playbook } from "@/components/Playbook";
import { Resources } from "@/components/Resources";
import { RiskMatrix } from "@/components/RiskMatrix";
import { Roadmap } from "@/components/Roadmap";
import { SetupShowcase } from "@/components/SetupShowcase";

const growthHabits = [
  {
    title: "Pattern Lab",
    description:
      "Collect 25 screenshots weekly of clean setups and failed trades. Annotate triggers, volume, and sentiment notes."
  },
  {
    title: "Risk Pulse",
    description:
      "Score each trade on risk discipline. If three infractions occur in a week, drop size by 50% until standards recover."
  },
  {
    title: "Market Narrative",
    description:
      "Summarize daily tape action in three sentences: who was in control, what levels mattered, and what changed."
  }
];

export default function Page() {
  return (
    <>
      <Hero />
      <CorePrinciples />
      <Roadmap />
      <SetupShowcase />
      <RiskMatrix />
      <Playbook />
      <section className="bg-slate-950">
        <div className="mx-auto max-w-6xl px-6">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 md:p-10">
            <h2 className="font-space text-3xl font-semibold text-slate-50">Habit Flywheel</h2>
            <p className="mt-3 text-sm text-slate-300">
              Layer deliberate practice around Farley&apos;s edge. These weekly rituals build your
              pattern memory, risk discipline, and market intuition.
            </p>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {growthHabits.map((habit) => (
                <div
                  key={habit.title}
                  className="rounded-2xl border border-white/10 bg-slate-900/50 p-5 text-sm text-slate-300"
                >
                  <h3 className="text-lg font-semibold text-primary-200">{habit.title}</h3>
                  <p className="mt-2">{habit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <Glossary />
      <Resources />
    </>
  );
}
