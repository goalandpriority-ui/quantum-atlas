"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  hypeItems,
  phaseInfo,
  categoryLabels,
  curveY,
  HypeCategory,
  HypePhase,
  HypeItem,
} from "@/lib/content/hypeCycle";

const W = 100;
const H = 100;
const toY = (v: number) => 88 - v * 0.78; // expectations 0..100 -> svg y

export default function HypeChart() {
  const [category, setCategory] = useState<HypeCategory | "all">("all");
  const [selectedSlug, setSelectedSlug] = useState<string>(hypeItems[0].slug);

  const visible: HypeItem[] = useMemo(
    () => hypeItems.filter((i) => category === "all" || i.category === category),
    [category]
  );
  const numbered: { item: HypeItem; n: number }[] = useMemo(
    () => hypeItems.map((item, idx) => ({ item, n: idx + 1 })),
    []
  );
  const selected = hypeItems.find((i) => i.slug === selectedSlug) ?? hypeItems[0];

  const path: string = useMemo(() => {
    const pts: string[] = [];
    for (let x = 0; x <= 100; x += 1) pts.push(`${x === 0 ? "M" : "L"} ${x},${toY(curveY(x)).toFixed(2)}`);
    return pts.join(" ");
  }, []);

  const phaseBands: { phase: HypePhase; x0: number; x1: number }[] = [
    { phase: "trigger", x0: 0, x1: 18 },
    { phase: "peak", x0: 18, x1: 35 },
    { phase: "trough", x0: 35, x1: 65 },
    { phase: "slope", x0: 65, x1: 88 },
    { phase: "plateau", x0: 88, x1: 100 },
  ];

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-4" role="group" aria-label="Filter by category">
        <button
          onClick={() => setCategory("all")}
          className={`px-3 py-1.5 rounded-full text-xs border ${category === "all" ? "bg-quantum text-white border-quantum" : "border-line text-ink-muted hover:border-quantum"}`}
        >
          All ({hypeItems.length})
        </button>
        {(Object.keys(categoryLabels) as HypeCategory[]).map((c) => {
          const n = hypeItems.filter((i) => i.category === c).length;
          if (!n) return null;
          return (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`px-3 py-1.5 rounded-full text-xs border ${category === c ? "bg-quantum text-white border-quantum" : "border-line text-ink-muted hover:border-quantum"}`}
            >
              {categoryLabels[c]} ({n})
            </button>
          );
        })}
      </div>

      <div className="rounded-2xl border border-line bg-surface p-4 md:p-6 mb-6 overflow-x-auto">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full min-w-[640px] h-auto" role="img" aria-label="Hype cycle curve with numbered quantum technologies">
          {phaseBands.map((b, i) => (
            <g key={b.phase}>
              <rect
                x={b.x0}
                y={4}
                width={b.x1 - b.x0}
                height={84}
                fill="rgb(var(--color-line))"
                opacity={i % 2 === 0 ? 0.12 : 0.04}
              />
              <text
                x={(b.x0 + b.x1) / 2}
                y={95}
                fontSize="2.3"
                textAnchor="middle"
                fill="rgb(var(--color-ink-soft))"
                fontFamily="monospace"
              >
                {phaseInfo[b.phase].short.toUpperCase()}
              </text>
            </g>
          ))}
          <text x="1" y="8" fontSize="2.2" fill="rgb(var(--color-ink-soft))" fontFamily="monospace">EXPECTATIONS</text>
          <path d={path} fill="none" stroke="rgb(var(--color-ink-soft))" strokeWidth="0.6" />
          <line x1="0" y1="88" x2="100" y2="88" stroke="rgb(var(--color-line))" strokeWidth="0.4" />

          {numbered.map(({ item, n }) => {
            const dim = !visible.includes(item);
            const sel = item.slug === selected.slug;
            const cx = item.x;
            const cy = toY(curveY(item.x));
            return (
              <g
                key={item.slug}
                tabIndex={dim ? -1 : 0}
                role="button"
                aria-label={`${n}. ${item.name}`}
                onClick={() => !dim && setSelectedSlug(item.slug)}
                onKeyDown={(e) => {
                  if (!dim && (e.key === "Enter" || e.key === " ")) {
                    e.preventDefault();
                    setSelectedSlug(item.slug);
                  }
                }}
                opacity={dim ? 0.15 : 1}
                className="cursor-pointer outline-none"
              >
                <circle
                  cx={cx}
                  cy={cy}
                  r={sel ? 2.6 : 2.1}
                  fill={sel ? "rgb(var(--color-quantum))" : "rgb(var(--color-surface))"}
                  stroke={sel ? "rgb(var(--color-quantum))" : "rgb(var(--color-collapse))"}
                  strokeWidth="0.5"
                />
                <text
                  x={cx}
                  y={cy + 0.8}
                  fontSize="2.2"
                  textAnchor="middle"
                  fill={sel ? "#fff" : "rgb(var(--color-ink))"}
                  fontFamily="monospace"
                  style={{ pointerEvents: "none" }}
                >
                  {n}
                </text>
              </g>
            );
          })}
        </svg>
        <p className="text-xs text-ink-soft text-center mt-2">
          Click or tab to a number. Position along the curve is our editorial judgement, not a measurement.
        </p>
      </div>

      <div className="rounded-xl bg-quantum-50 border border-quantum-100 p-6 mb-8">
        <p className={`font-mono text-[11px] uppercase tracking-wide mb-1 ${phaseInfo[selected.phase].tone}`}>
          {phaseInfo[selected.phase].label} · {categoryLabels[selected.category]}
        </p>
        <h3 className="font-serif text-xl font-semibold text-ink mb-2">
          {numbered.find((n) => n.item.slug === selected.slug)?.n}. {selected.name}
        </h3>
        <p className="text-sm text-ink-muted leading-relaxed mb-4">{selected.summary}</p>
        <div className="grid grid-cols-3 gap-3 mb-4 max-w-md text-xs">
          {[
            ["Evidence", selected.scores.evidence],
            ["Readiness", selected.scores.readiness],
            ["Hype", selected.scores.hype],
          ].map(([label, v]) => (
            <div key={label as string}>
              <p className="text-ink-muted mb-1">{label}</p>
              <div className="h-1.5 rounded bg-line">
                <div className="h-1.5 rounded bg-quantum" style={{ width: `${(Number(v) / 5) * 100}%` }} />
              </div>
              <p className="font-mono mt-1 text-ink">{v}/5</p>
            </div>
          ))}
        </div>
        <Link href={`/hype-cycle/${selected.slug}`} className="text-sm text-quantum hover:underline">
          → Full assessment: claims vs evidence, sources, what would change our view
        </Link>
      </div>

      <ol className="grid sm:grid-cols-2 gap-2 text-sm">
        {numbered.map(({ item, n }) => {
          const dim = !visible.includes(item);
          return (
            <li key={item.slug} className={dim ? "opacity-30" : ""}>
              <button
                onClick={() => !dim && setSelectedSlug(item.slug)}
                className={`w-full text-left rounded-lg border px-3 py-2 ${item.slug === selected.slug ? "border-quantum bg-quantum-50" : "border-line bg-surface hover:border-quantum"}`}
              >
                <span className="font-mono text-xs text-quantum mr-2">{n}</span>
                <span className="text-ink">{item.name}</span>
                <span className="block text-[11px] text-ink-muted ml-5">{phaseInfo[item.phase].short}</span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
