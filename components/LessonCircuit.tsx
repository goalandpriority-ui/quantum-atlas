"use client";

import { useMemo, useState } from "react";
import type { CircuitBlock } from "@/lib/content/lessonTypes";
import { simulate, probabilities, mulberry32, type Op } from "@/lib/quantum/sim";

const COL_W = 52;
const ROW_H = 44;
const X0 = 54;

const wireY = (q: number) => 26 + q * ROW_H;
const colX = (c: number) => X0 + c * COL_W + COL_W / 2;

function opLabel(op: Op): string {
  const a = op.angle !== undefined ? `(${op.angle.toFixed(2)})` : "";
  return `${op.id}${a}`;
}

function describe(b: CircuitBlock): string {
  const parts: string[] = [];
  b.cols.forEach((col, i) => {
    col.forEach((op) => {
      parts.push(`step ${i + 1}: ${opLabel(op)} on ${op.qubits.map((q) => "q" + q).join(", ")}`);
    });
  });
  return `Circuit with ${b.n} qubits. ${parts.join("; ")}.`;
}

function Gate({ op, c }: { op: Op; c: number }) {
  const x = colX(c);
  const qs = op.qubits;
  const dot = (q: number) => <circle key={"d" + q} cx={x} cy={wireY(q)} r={4} className="fill-ink" />;
  const line = (a: number, bq: number) => (
    <line x1={x} x2={x} y1={wireY(Math.min(a, bq))} y2={wireY(Math.max(a, bq))} className="stroke-ink" strokeWidth={1.5} />
  );
  const target = (q: number) => (
    <g key={"t" + q}>
      <circle cx={x} cy={wireY(q)} r={11} className="fill-paper stroke-ink" strokeWidth={1.5} />
      <line x1={x - 11} x2={x + 11} y1={wireY(q)} y2={wireY(q)} className="stroke-ink" strokeWidth={1.5} />
      <line x1={x} x2={x} y1={wireY(q) - 11} y2={wireY(q) + 11} className="stroke-ink" strokeWidth={1.5} />
    </g>
  );
  const box = (q: number, text: string, sub?: string) => (
    <g key={"b" + q}>
      <rect x={x - 15} y={wireY(q) - 15} width={30} height={30} rx={5} className="fill-quantum-50 stroke-quantum" strokeWidth={1.5} />
      <text x={x} y={wireY(q) + (sub ? 1 : 5)} textAnchor="middle" fontSize={text.length > 2 ? 10 : 13} className="fill-ink" fontFamily="monospace" fontWeight={600}>
        {text}
      </text>
      {sub ? (
        <text x={x} y={wireY(q) + 11} textAnchor="middle" fontSize={7.5} className="fill-ink-muted" fontFamily="monospace">
          {sub}
        </text>
      ) : null}
    </g>
  );
  switch (op.id) {
    case "CX":
      return <g>{line(qs[0], qs[1])}{dot(qs[0])}{target(qs[1])}</g>;
    case "CCX":
      return <g>{line(Math.min(qs[0], qs[1], qs[2]), Math.max(qs[0], qs[1], qs[2]))}{dot(qs[0])}{dot(qs[1])}{target(qs[2])}</g>;
    case "CZ":
      return <g>{line(qs[0], qs[1])}{dot(qs[0])}{dot(qs[1])}</g>;
    case "CP":
      return <g>{line(qs[0], qs[1])}{dot(qs[0])}{box(qs[1], "P", (op.angle ?? 0).toFixed(2))}</g>;
    case "SWAP": {
      const cross = (q: number) => (
        <g key={"s" + q}>
          <line x1={x - 7} x2={x + 7} y1={wireY(q) - 7} y2={wireY(q) + 7} className="stroke-ink" strokeWidth={2} />
          <line x1={x - 7} x2={x + 7} y1={wireY(q) + 7} y2={wireY(q) - 7} className="stroke-ink" strokeWidth={2} />
        </g>
      );
      return <g>{line(qs[0], qs[1])}{cross(qs[0])}{cross(qs[1])}</g>;
    }
    case "RX":
    case "RY":
    case "RZ":
      return <g>{box(qs[0], op.id, (op.angle ?? 0).toFixed(2))}</g>;
    default:
      return <g>{box(qs[0], op.id === "TDG" ? "T†" : op.id === "SDG" ? "S†" : op.id)}</g>;
  }
}

function key(i: number, n: number, measured: number[]): string {
  let s = "";
  for (const q of [...measured].sort((a, b) => b - a)) s += (i >> (n - 1 - q)) & 1;
  return s;
}

type Row = { k: string; exact: number; obs?: number };

export default function LessonCircuit({ b }: { b: CircuitBlock }) {
  const shotChoices = [100, 1024, 8192];
  const [shots, setShots] = useState(b.shots ?? 1024);
  const [counts, setCounts] = useState<Record<string, number> | null>(null);
  const [runs, setRuns] = useState(0);

  const measured = useMemo(() => (b.measure && b.measure.length ? b.measure : Array.from({ length: b.n }, (_, i) => i)), [b]);

  const exact = useMemo(() => {
    const probs = probabilities(simulate({ n: b.n, init: b.init ?? new Array(b.n).fill(0), cols: b.cols }));
    const m: Record<string, number> = {};
    probs.forEach((p, i) => {
      if (p < 1e-12) return;
      const k = key(i, b.n, measured);
      m[k] = (m[k] ?? 0) + p;
    });
    return m;
  }, [b, measured]);

  const run = () => {
    const rnd = mulberry32((Date.now() ^ (runs * 2654435761)) >>> 0);
    const keys = Object.keys(exact).sort();
    const c: Record<string, number> = {};
    for (let s = 0; s < shots; s++) {
      const r = rnd();
      let acc = 0;
      let pick = keys[keys.length - 1];
      for (const k of keys) {
        acc += exact[k];
        if (r < acc) {
          pick = k;
          break;
        }
      }
      c[pick] = (c[pick] ?? 0) + 1;
    }
    setCounts(c);
    setRuns(runs + 1);
  };

  const rows: Row[] = Object.keys(exact)
    .sort()
    .map((k) => ({ k, exact: exact[k], obs: counts ? (counts[k] ?? 0) / shots : undefined }));

  let note = "";
  if (counts) {
    let worst = rows[0];
    for (const r of rows) if (Math.abs((r.obs ?? 0) - r.exact) > Math.abs((worst.obs ?? 0) - worst.exact)) worst = r;
    const gap = Math.abs((worst.obs ?? 0) - worst.exact) * 100;
    const sigma = Math.sqrt((worst.exact * (1 - worst.exact)) / shots) * 100;
    note =
      sigma === 0
        ? "This outcome has exact probability 1 (or 0), so every shot agrees with the calculation."
        : `The largest gap from the exact value is ${gap.toFixed(1)} percentage points. With ${shots} shots, the typical random wobble for that outcome is about ±${sigma.toFixed(1)} points, so this is ordinary shot noise.`;
  }

  const width = X0 + b.cols.length * COL_W + 16;
  const height = b.n * ROW_H + 8;
  const wireEnd = width - 8;

  return (
    <figure className="my-8 rounded-xl border border-line bg-surface p-4 sm:p-5 not-prose">
      <p className="font-mono text-xs uppercase tracking-widest text-quantum mb-1">Run this circuit</p>
      <h3 className="!mt-0 text-lg font-semibold text-ink">{b.title}</h3>

      <div className="mt-3 overflow-x-auto rounded-lg border border-line bg-paper">
        <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} role="img" aria-label={describe(b)} className="block">
          {Array.from({ length: b.n }, (_, q) => (
            <g key={q}>
              <text x={10} y={wireY(q) + 4} fontSize={12} fontFamily="monospace" className="fill-ink-muted">
                q{q}
              </text>
              <line x1={X0- 6} x2={wireEnd} y1={wireY(q)} y2={wireY(q)} className="stroke-line" strokeWidth={1.5} />
              {b.init && b.init[q] ? (
                <text x={X0 - 6} y={wireY(q) - 6} fontSize={10} fontFamily="monospace" className="fill-ink-muted">
                  |1&#10217;
                </text>
              ) : null}
            </g>
          ))}
          {b.cols.map((col, c) => (
            <g key={c}>
              {col.map((op, j) => (
                <Gate key={j} op={op} c={c} />
              ))}
            </g>
          ))}
        </svg>
      </div>
      <p className="mt-2 text-xs text-ink-muted">
        Bit order: q0 is the rightmost digit of each result, as in Qiskit. All qubits start in |0&#10217; unless marked. This is an ideal simulator with no hardware noise.
      </p>

      <div className="mt-3 rounded-lg bg-quantum-50 px-4 py-3 text-sm text-ink">
        <span className="font-semibold">Predict first: </span>
        {b.predict}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={run}
          className="min-h-[44px] rounded-lg bg-quantum px-5 py-2 text-sm font-semibold text-white hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-quantum"
        >
          {counts ? "Run again" : "Run circuit"}
        </button>
        <label className="flex items-center gap-2 text-sm text-ink-muted">
          Shots
          <select
            value={shots}
            onChange={(e) => {
              setShots(Number(e.target.value));
              setCounts(null);
            }}
            className="min-h-[44px] rounded-lg border border-line bg-paper px-3 text-ink"
          >
            {shotChoices.map((s) => (
              <option key={s} value={s}>
                {s.toLocaleString()}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div aria-live="polite" className="mt-4">
        {counts ? (
          <div>
            <div className="space-y-2">
              {rows.map((r) => (
                <div key={r.k} className="flex items-center gap-3">
                  <span className="w-16 shrink-0 font-mono text-sm text-ink">{r.k}</span>
                  <div className="relative h-6 flex-1 rounded bg-quantum-50">
                    <div className="h-6 rounded bg-quantum" style={{ width: `${Math.max(0, Math.min(100, (r.obs ?? 0) * 100))}%` }} />
                    <div className="absolute top-0 h-6 w-0.5 bg-collapse" style={{ left: `${Math.min(100, r.exact * 100)}%` }} title="exact probability" />
                  </div>
                  <span className="w-28 shrink-0 text-right font-mono text-xs text-ink-muted sm:text-sm">
                    {((r.obs ?? 0) * 100).toFixed(1)}%
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-2 text-xs text-ink-muted">
              Blue bar: measured fraction from {shots.toLocaleString()} shots. Red tick: exact probability (
              {rows.map((r) => `${r.k}: ${(r.exact * 100).toFixed(1)}%`).join(", ")}).
            </p>
            <div className="mt-3 rounded-lg border border-line p-4 text-sm leading-relaxed text-ink">
              <p className="font-semibold mb-1">What happened</p>
              <p>{b.explain}</p>
              <p className="mt-2 text-ink-muted">{note}</p>
            </div>
          </div>
        ) : (
          <p className="text-sm text-ink-muted">Press Run to simulate. Results appear here with a short explanation.</p>
        )}
      </div>
    </figure>
  );
}
