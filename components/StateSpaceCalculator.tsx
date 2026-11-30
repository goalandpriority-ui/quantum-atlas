"use client";

import { useState } from "react";

function fmtBytes(b: number) {
  const u = ["bytes", "KB", "MB", "GB", "TB", "PB", "EB", "ZB"];
  let i = 0;
  let v = b;
  while (v >= 1000 && i < u.length - 1) {
    v /= 1000;
    i++;
  }
  return `${v >= 100 ? v.toFixed(0) : v.toFixed(1)} ${u[i]}`;
}

function fmtBig(n: number) {
  if (n < 1e6) return n.toLocaleString("en");
  const e = Math.floor(Math.log10(n));
  return `${(n / Math.pow(10, e)).toFixed(2)} × 10^${e}`;
}

export default function StateSpaceCalculator() {
  const [n, setN] = useState(30);
  const [items, setItems] = useState(1000000);

  const amps = Math.pow(2, n);
  const bytes = amps * 16; // one complex number in double precision
  const classicalAvg = items / 2;
  const grover = Math.PI / 4 * Math.sqrt(items);

  return (
    <div className="rounded-xl border border-line bg-surface p-5 my-8 max-w-3xl not-prose">
      <p className="font-mono text-[11px] uppercase tracking-widest text-quantum mb-1">Interactive</p>
      <h3 className="font-serif text-xl font-semibold text-ink mb-4">Two numbers that explain the whole debate</h3>

      <div className="mb-6">
        <label htmlFor="qubits" className="block text-sm font-medium text-ink mb-1">
          1. How much memory does a classical computer need to simulate <strong>{n}</strong> qubits exactly?
        </label>
        <input id="qubits" type="range" min={1} max={70} value={n} onChange={(e) => setN(Number(e.target.value))} className="w-full accent-quantum" />
        <div className="grid sm:grid-cols-3 gap-3 mt-3 text-sm">
          <div className="rounded-lg bg-paper p-3"><p className="text-ink-soft text-xs">Amplitudes to track</p><p className="font-semibold text-ink">{fmtBig(amps)}</p></div>
          <div className="rounded-lg bg-paper p-3"><p className="text-ink-soft text-xs">Memory (16 bytes each)</p><p className="font-semibold text-ink">{fmtBytes(bytes)}</p></div>
          <div className="rounded-lg bg-paper p-3"><p className="text-ink-soft text-xs">Classical bits to store {n} bits</p><p className="font-semibold text-ink">{n}</p></div>
        </div>
        <p className="text-xs text-ink-soft mt-2">
          Every added qubit doubles the memory. This is why exact simulation stops being practical somewhere around 45 to 50 qubits on even the largest machines. Clever methods can simulate some circuits with much less, which is why this is a bound for the general case only.
        </p>
      </div>

      <div>
        <label htmlFor="items" className="block text-sm font-medium text-ink mb-1">
          2. Searching an unsorted list of <strong>{items.toLocaleString("en")}</strong> items
        </label>
        <input id="items" type="range" min={2} max={9} step={1} value={Math.log10(items)} onChange={(e) => setItems(Math.pow(10, Number(e.target.value)))} className="w-full accent-quantum" />
        <div className="grid sm:grid-cols-3 gap-3 mt-3 text-sm">
          <div className="rounded-lg bg-paper p-3"><p className="text-ink-soft text-xs">Classical, average checks</p><p className="font-semibold text-ink">{fmtBig(Math.round(classicalAvg))}</p></div>
          <div className="rounded-lg bg-paper p-3"><p className="text-ink-soft text-xs">Grover, oracle calls (about 0.785 √N)</p><p className="font-semibold text-ink">{fmtBig(Math.round(grover))}</p></div>
          <div className="rounded-lg bg-paper p-3"><p className="text-ink-soft text-xs">Ratio</p><p className="font-semibold text-ink">{(classicalAvg / grover).toFixed(0)}× fewer</p></div>
        </div>
        <p className="text-xs text-ink-soft mt-2">
          This counts oracle calls only. A real quantum computer runs each call far more slowly than a classical computer checks an item, so the speedup in wall-clock time appears only at large sizes, and only after error correction.
        </p>
      </div>
    </div>
  );
}
