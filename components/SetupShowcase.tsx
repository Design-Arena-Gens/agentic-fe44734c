"use client";

import { useState } from "react";

type Setup = {
  name: string;
  marketContext: string;
  trigger: string[];
  execution: string[];
  management: string[];
  stats: {
    expectancy: string;
    hitRate: string;
    avgHold: string;
  };
};

const setups: Setup[] = [
  {
    name: "Momentum Gap & Go",
    marketContext: "Earnings surprises, sector momentum, strong pre-market volume.",
    trigger: [
      "Gap above prior swing high with >3% pre-market move.",
      "Opening range breakout clears pre-market high with volume > 2x average.",
      "VWAP holds as dynamic support on first pullback."
    ],
    execution: [
      "Starter position on opening range break.",
      "Add on first higher low reclaim of VWAP.",
      "Stop below OR low or 5-minute swing depending on volatility."
    ],
    management: [
      "Scale 1/2 at +1.5R.",
      "Trail stop using 9/21 EMA cross.",
      "Exit remainder at first failed higher low or afternoon VWAP loss."
    ],
    stats: {
      expectancy: "+0.48R",
      hitRate: "52%",
      avgHold: "2 - 6 hours"
    }
  },
  {
    name: "Pullback to Value",
    marketContext: "Trending market with aligned weekly/daily EMAs and sector leadership.",
    trigger: [
      "Price pulls back to 20 EMA or anchored VWAP from breakout.",
      "Volume contraction on pullback (Dry-Up).",
      "RSI resets to 40-50 then hooks higher."
    ],
    execution: [
      "Enter on reclaim of prior day high or bullish reversal candle.",
      "Size so stop is below structural low by 0.8 ATR.",
      "Optional add when price clears last swing pivot."
    ],
    management: [
      "Target 2R at retest of swing high.",
      "Trail remainder with 20 EMA or swing pivots.",
      "Stop-out on close below 20 EMA with volume expansion."
    ],
    stats: {
      expectancy: "+0.62R",
      hitRate: "48%",
      avgHold: "3 - 7 days"
    }
  },
  {
    name: "Failed Break Reversal",
    marketContext: "Exhausted trend, momentum divergence, sentiment skew.",
    trigger: [
      "Breakout fails above key level and closes back inside range.",
      "Bearish engulfing or shooting star with volume spike.",
      "Intraday lower high forms under failed breakout zone."
    ],
    execution: [
      "Short entry on break below failed candle low.",
      "Stop above failed breakout wick.",
      "Add on rejection of VWAP or breakdown retest."
    ],
    management: [
      "Cover 1/3 at 1.2R to reduce risk.",
      "Trail by 8 EMA or descending trendline.",
      "Exit remainder into capitulation or when positive divergence builds."
    ],
    stats: {
      expectancy: "+0.55R",
      hitRate: "46%",
      avgHold: "1 - 4 days"
    }
  }
];

export function SetupShowcase() {
  const [active, setActive] = useState<Setup>(setups[0]);

  return (
    <section id="setups" className="bg-slate-950/95">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center">
          <div className="flex-1">
            <h2 className="font-space text-3xl font-semibold text-slate-50">Farley Core Setups</h2>
            <p className="mt-4 text-slate-300">
              Focus on a narrow playbook. Farley stresses pattern mastery over constant innovation.
              Use the interactive panel to drill each setup&apos;s narrative and execution rules.
            </p>
            <div className="mt-6 flex gap-3 overflow-x-auto pb-2">
              {setups.map((setup) => (
                <button
                  key={setup.name}
                  onClick={() => setActive(setup)}
                  className={`rounded-full border px-4 py-2 text-sm transition ${
                    active.name === setup.name
                      ? "border-primary-400 bg-primary-500/20 text-primary-100"
                      : "border-white/10 bg-white/5 text-slate-300 hover:border-primary-300/60"
                  }`}
                >
                  {setup.name}
                </button>
              ))}
            </div>
          </div>
          <div className="flex-1 rounded-3xl border border-white/10 bg-white/5 p-6">
            <h3 className="text-xl font-semibold text-primary-200">{active.name}</h3>
            <p className="mt-2 text-sm text-slate-300">{active.marketContext}</p>
            <div className="mt-6 grid gap-4 text-sm text-slate-300 md:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-4">
                <p className="text-xs uppercase tracking-wide text-primary-200/80">Expectancy</p>
                <p className="mt-2 text-lg font-semibold text-slate-50">{active.stats.expectancy}</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-4">
                <p className="text-xs uppercase tracking-wide text-primary-200/80">Hit Rate</p>
                <p className="mt-2 text-lg font-semibold text-slate-50">{active.stats.hitRate}</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-4">
                <p className="text-xs uppercase tracking-wide text-primary-200/80">Avg Hold</p>
                <p className="mt-2 text-lg font-semibold text-slate-50">{active.stats.avgHold}</p>
              </div>
            </div>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              <Checklist title="Trigger" items={active.trigger} />
              <Checklist title="Execution" items={active.execution} />
              <Checklist title="Management" items={active.management} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Checklist({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-slate-900/50 p-4">
      <p className="text-xs uppercase tracking-wide text-primary-200/80">{title}</p>
      <ul className="mt-3 space-y-2 text-xs text-slate-300">
        {items.map((item) => (
          <li key={item} className="rounded-xl border border-white/10 bg-slate-950/80 px-3 py-2">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
