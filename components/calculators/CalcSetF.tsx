"use client";

import { useMemo, useState } from "react";
import { BarList, CalcCard, Callout, NumberField, Panel, PresetRow, SelectField, SliderField, Stat, fmt, fmtPercent } from "./ui";

const int = (v: number): string => Math.round(v).toLocaleString("en-US");

/* ------------------------------------------------------------------ */
/* 1. Trotter error explorer                                           */
/* H = 0.7 XX + 0.5 ZI + 0.3 IZ on two qubits. Constants below are     */
/* large-r limits of error*r (first order) and error*r^2 (second       */
/* order), measured in my own NumPy experiment at r = 64 and 128.      */
/* ------------------------------------------------------------------ */

const TROTTER_T: Record<string, { label: string; c1: number; c2: number }> = {
  "0.5": { label: "t = 0.5", c1: 0.1335, c2: 0.01952 },
  "1": { label: "t = 1", c1: 0.4603, c2: 0.1369 },
  "2": { label: "t = 2", c1: 0.8954, c2: 0.6338 },
  "4": { label: "t = 4", c1: 1.8888, c2: 3.7819 },
};

const TROTTER_TABLE: { r: number; e1: number; e2: number }[] = [
  { r: 1, e1: 0.4936, e2: 0.1475 },
  { r: 2, e1: 0.2344, e2: 0.0349 },
  { r: 4, e1: 0.1156, e2: 0.0086 },
  { r: 8, e1: 0.0576, e2: 0.00214 },
  { r: 16, e1: 0.0288, e2: 0.000535 },
  { r: 32, e1: 0.0144, e2: 0.000134 },
  { r: 64, e1: 0.00719, e2: 0.0000334 },
];

const sci = (v: number): string => (v === 0 ? "0" : v >= 0.01 ? v.toFixed(4) : v.toExponential(2));

export function TrotterErrorCalculator() {
  const [tKey, setTKey] = useState("1");
  const [rIn, setRIn] = useState(16);
  const [target, setTarget] = useState(0.001);

  const k = TROTTER_T[tKey];
  const r = Math.max(1, Math.round(rIn));
  const e1 = k.c1 / r;
  const e2 = k.c2 / (r * r);
  const needR1 = Math.ceil(k.c1 / target);
  const needR2 = Math.ceil(Math.sqrt(k.c2 / target));
  // Exponentials: 3 per first-order step; 4 per second-order step after merging neighbouring half-steps (lesson assumption).
  const exp1 = 3 * needR1;
  const exp2 = 4 * needR2;
  const saving = exp2 > 0 ? exp1 / exp2 : 0;

  const bars = useMemo(
    () =>
      [1, 2, 4, 8, 16, 32, 64, 128].map((x) => ({
        label: `r = ${x}`,
        value: Math.log10(k.c1 / x) - Math.log10(k.c2 / (x * x)),
      })),
    [k]
  );

  return (
    <CalcCard>
      <PresetRow
        presets={[
          { label: "Target 0.001, t = 1", apply: () => { setTKey("1"); setTarget(0.001); } },
          { label: "Tight target 1e-5", apply: () => setTarget(0.00001) },
          { label: "Long evolution, t = 4", apply: () => setTKey("4") },
        ]}
      />
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <SelectField label="Evolution time" value={tKey} onChange={setTKey} options={Object.entries(TROTTER_T).map(([value, v]) => ({ value, label: v.label }))} help="Total time for H = 0.7 X⊗X + 0.5 Z⊗I + 0.3 I⊗Z." />
          <SliderField label="Number of steps r" value={rIn} onChange={(v) => setRIn(Math.round(v))} min={1} max={1024} log format={(v) => int(v)} help="More steps give smaller error and more gates." />
          <SliderField label="Target error" value={target} onChange={setTarget} min={0.00001} max={0.1} log format={(v) => v.toExponential(1)} help="Operator-norm distance to the exact evolution." />
        </div>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <Stat label="First-order error" value={sci(e1)} sub={`About ${fmt(k.c1, 3)} ÷ r`} />
            <Stat label="Second-order error" value={sci(e2)} sub={`About ${fmt(k.c2, 3)} ÷ r²`} tone="good" />
            <Stat label="Steps for target (first)" value={int(needR1)} sub={`${int(exp1)} exponentials`} />
            <Stat label="Steps for target (second)" value={int(needR2)} sub={`${int(exp2)} exponentials`} tone="good" />
          </div>
          <Panel title="How much cheaper is second order?">
            <p className="text-sm text-ink-muted leading-relaxed">
              For the same target, the second-order formula needs about <span className="font-mono text-ink">{fmt(saving, 3)}</span> times fewer exponentials. The gap grows as the target shrinks, because one error falls like 1/r and the other like 1/r².
            </p>
          </Panel>
          <Panel title="First-order error ÷ second-order error">
            <BarList items={bars} format={(v) => `${fmt(Math.pow(10, v), 3)}×`} />
          </Panel>
        </div>
      </div>
      <div className="mt-6">
        <Panel title="Measured table, t = 1 (my own NumPy experiment)">
          <div className="overflow-x-auto">
            <table className="w-full text-sm font-mono">
              <thead>
                <tr className="text-left text-ink-soft">
                  <th className="py-1 pr-4">r</th>
                  <th className="py-1 pr-4">First order</th>
                  <th className="py-1">Second order</th>
                </tr>
              </thead>
              <tbody>
                {TROTTER_TABLE.map((row) => (
                  <tr key={row.r} className="border-t border-line">
                    <td className="py-1 pr-4">{row.r}</td>
                    <td className="py-1 pr-4">{sci(row.e1)}</td>
                    <td className="py-1">{sci(row.e2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>
      </div>
      <div className="mt-4">
        <Callout tone="info" title="Where the estimate is accurate">
          The slider results use the large-r limits, so they are close for r of about 8 or more and slightly off for r = 1 or 2 (see the measured table). For long evolution times, the second-order constant grows fast: at t = 4 it exceeds the first-order one, and many more steps are needed before the 1/r² behaviour takes over.
        </Callout>
      </div>
    </CalcCard>
  );
}

/* ------------------------------------------------------------------ */
/* 2. Photon energy and bandgap                                        */
/* h, c and e are exact SI-defined values. Material gaps are rounded   */
/* room-temperature textbook values from memory (not opened here).     */
/* ------------------------------------------------------------------ */

const H_PLANCK = 6.62607015e-34;
const C_LIGHT = 299792458;
const E_CHARGE = 1.602176634e-19;
const HC_EV_NM = (H_PLANCK * C_LIGHT) / E_CHARGE * 1e9; // about 1239.84

const MATERIALS: Record<string, { label: string; gap: number }> = {
  ge: { label: "Germanium (about 0.66 eV)", gap: 0.66 },
  si: { label: "Silicon (about 1.12 eV)", gap: 1.12 },
  gaas: { label: "Gallium arsenide (about 1.42 eV)", gap: 1.42 },
  pvk: { label: "Lead-halide perovskite (about 1.55 eV)", gap: 1.55 },
  gan: { label: "Gallium nitride (about 3.4 eV)", gap: 3.4 },
  diamond: { label: "Diamond (about 5.5 eV)", gap: 5.5 },
  custom: { label: "Custom gap (set below)", gap: 2.0 },
};

function region(nm: number): string {
  if (nm < 0.01) return "Gamma ray";
  if (nm < 10) return "X-ray";
  if (nm < 380) return "Ultraviolet";
  if (nm < 450) return "Visible: violet";
  if (nm < 495) return "Visible: blue";
  if (nm < 570) return "Visible: green";
  if (nm < 590) return "Visible: yellow";
  if (nm < 620) return "Visible: orange";
  if (nm <= 750) return "Visible: red";
  if (nm < 1e6) return "Infrared";
  if (nm < 1e9) return "Microwave";
  return "Radio";
}

export function PhotonEnergyCalculator() {
  const [mode, setMode] = useState("wavelength");
  const [val, setVal] = useState(532);
  const [matKey, setMatKey] = useState("si");
  const [customGap, setCustomGap] = useState(2.0);
  const [powerMw, setPowerMw] = useState(1);

  const nm =
    mode === "wavelength" ? val : mode === "energy" ? HC_EV_NM / val : (C_LIGHT / (val * 1e12)) * 1e9;
  const eV = HC_EV_NM / nm;
  const joules = eV * E_CHARGE;
  const freqTHz = C_LIGHT / (nm * 1e-9) / 1e12;
  const photonsPerSec = (powerMw * 1e-3) / joules;
  const gap = matKey === "custom" ? customGap : MATERIALS[matKey].gap;
  const edgeNm = HC_EV_NM / gap;
  const absorbed = eV >= gap;
  const excess = eV - gap;

  const label = mode === "wavelength" ? "Wavelength" : mode === "energy" ? "Photon energy" : "Frequency";
  const unit = mode === "wavelength" ? "nm" : mode === "energy" ? "eV" : "THz";

  return (
    <CalcCard>
      <PresetRow
        presets={[
          { label: "Green laser pointer, 532 nm", apply: () => { setMode("wavelength"); setVal(532); setPowerMw(1); } },
          { label: "Red LED, 630 nm", apply: () => { setMode("wavelength"); setVal(630); } },
          { label: "Silicon edge, 1.12 eV", apply: () => { setMode("energy"); setVal(1.12); setMatKey("si"); } },
          { label: "Telecom fibre, 1550 nm", apply: () => { setMode("wavelength"); setVal(1550); } },
        ]}
      />
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <SelectField label="I know the" value={mode} onChange={(m) => { setMode(m); setVal(m === "wavelength" ? 532 : m === "energy" ? 2.33 : 564); }} options={[{ value: "wavelength", label: "Wavelength (nm)" }, { value: "energy", label: "Photon energy (eV)" }, { value: "frequency", label: "Frequency (THz)" }]} />
          <NumberField label={label} value={val} onChange={setVal} min={mode === "wavelength" ? 0.001 : 0.0001} max={mode === "wavelength" ? 1e9 : 1e6} unit={unit} />
          <SelectField label="Material for bandgap check" value={matKey} onChange={setMatKey} options={Object.entries(MATERIALS).map(([value, m]) => ({ value, label: m.label }))} help="Rounded textbook values near room temperature; they vary with temperature and source." />
          {matKey === "custom" && <NumberField label="Bandgap" value={customGap} onChange={setCustomGap} min={0.01} max={12} unit="eV" />}
          <NumberField label="Light power" value={powerMw} onChange={setPowerMw} min={0.000001} max={1e6} unit="mW" help="Used to count photons per second." />
        </div>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <Stat label="Photon energy" value={`${fmt(eV, 4)} eV`} sub={`${fmt(joules, 4)} J`} />
            <Stat label="Wavelength" value={`${fmt(nm, 4)} nm`} sub={region(nm)} />
            <Stat label="Frequency" value={`${fmt(freqTHz, 4)} THz`} />
            <Stat label="Photons per second" value={fmt(photonsPerSec, 3)} sub={`at ${fmt(powerMw, 3)} mW`} />
          </div>
          <Panel title="Bandgap check">
            <p className="text-sm text-ink-muted leading-relaxed">
              The gap of {fmt(gap, 3)} eV matches a wavelength of <span className="font-mono text-ink">{fmt(edgeNm, 4)} nm</span>. Light with a longer wavelength has less energy than the gap.
            </p>
          </Panel>
          {absorbed ? (
            <Callout tone="good" title="Can lift an electron across the gap">
              This photon carries {fmt(eV, 3)} eV, which is {fmt(excess, 3)} eV above the gap. The excess is lost as heat in a simple picture of a solar cell, which is why a single gap wastes part of the spectrum.
            </Callout>
          ) : (
            <Callout tone="warn" title="Too little energy">
              This photon carries {fmt(eV, 3)} eV, which is {fmt(-excess, 3)} eV below the gap. A single photon cannot lift an electron across, so an ideal crystal of this material is transparent to it.
            </Callout>
          )}
        </div>
      </div>
    </CalcCard>
  );
}
