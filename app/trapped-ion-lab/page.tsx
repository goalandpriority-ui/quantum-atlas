import Link from "next/link";
import TrappedIonLab from "@/components/TrappedIonLab";
import { ModesTable, GateTable, RobustTable, SpeedTable } from "@/components/TrappedIonTables";
import { guides, references, ION_REVIEWED } from "@/lib/content/trappedIonGuides";
import { modes, finalFidelity, rabiOverNu } from "@/lib/quantum/ion";
import { SITE_URL, SITE_NAME } from "@/lib/siteInfo";
import { LabGuideContents, InlineLabGuides } from "@/components/labs/InlineLabGuides";
import { ReferenceList } from "@/components/guide/GuideBlocks";

export const metadata = {
  title: "Trapped-Ion Qubit Lab: ion-chain normal modes, the Mølmer-Sørensen gate, thermal motion and chain length",
  description:
    "Explore trapped-ion quantum computing: the equilibrium positions and normal modes of an ion chain, the Mølmer-Sørensen entangling gate with its phase-space loops, how laser detuning and thermal motion cause errors, and how chain length limits gate speed. Honest about what a first-order model cannot show. A ten-part guide on the page, checked against NumPy, SciPy and Qiskit, with eleven opened sources.",
  alternates: { canonical: "/trapped-ion-lab" },
};

const faq = [
  { q: "What is a trapped-ion qubit?", a: "A single charged atom held in vacuum by electric fields, with two of its internal energy levels used as the qubit states. Lasers or microwaves control it and a laser-and-camera setup reads it out." },
  { q: "How are two ions entangled?", a: "Through a vibrational mode that they share. A pair of laser tones pushes the motion differently for different spin patterns, the motion goes around a closed loop in phase space, and the spins keep a phase that depends on the area of the loop." },
  { q: "What is the Mølmer-Sørensen gate?", a: "The entangling gate analysed in this lab. In the first-order Lamb-Dicke model it works with the ions in a thermal state of motion, because the loop returns the motion to its start whatever the phonon number." },
  { q: "Is the gate really independent of temperature?", a: "Only for a single mode and at lowest order in the Lamb-Dicke parameter. The lab shows both limits: spectator modes make the error grow roughly as 2n̄ + 1, and the real gate has higher-order terms the lab does not model." },
  { q: "What are normal modes?", a: "Collective vibration patterns of the whole chain. The lowest has all ions moving together, at the trap frequency, and the second is a breathing motion at the square root of 3 times the trap frequency, for any number of ions." },
  { q: "Why does a longer chain make gates harder?", a: "Each ion takes a smaller share of the centre-of-mass mode, so the laser power needed for the same gate time grows about as the square root of the number of ions. In the lab's scheme the spectator error of the central pair does not grow with the chain, so the limit is laser power." },
  { q: "What is all-to-all connectivity?", a: "The ability to entangle any two ions in a chain directly, because they share the same modes. It avoids swap gates, though the cost per pair varies, as the lab shows." },
  { q: "Does the lab simulate a quantum computer?", a: "No. It models the modes of an ion chain and one two-ion gate. It does not model cooling, readout, single-qubit gates, radial motion, heating or laser noise." },
  { q: "How accurate is the engine?", a: "The positions, mode frequencies and mode shapes match SciPy's root finder and NumPy's eigenvalue routine for every chain from 2 to 10 ions. Every gate error on the page matches a Fock-space solution of the Schrödinger equation in SciPy, for vacuum and thermal motion, to better than 10⁻¹¹. The check found and fixed a bug in the mode shapes for three or more ions. The physical model itself is a first-order simplification." },
  { q: "What is the Lamb-Dicke parameter?", a: "The ratio of the ion's ground-state motional width to the wavelength of the light, which measures how strongly light changes motion. The lab uses 0.1 as a default. Häffner, Roos and Blatt mention values of about 0.1 and, in some experiments, 0.3." },
  { q: "Are the gate times in the lab real?", a: "They are in trap periods. With a 1 MHz trap one period is a microsecond, which is only an example. The lab does not describe a specific machine, and for real device numbers you should use the hardware pages and the manufacturers' documents." },
  { q: "How does this differ from superconducting qubits?", a: "Ions are identical natural atoms with long-lived states and slow gates, and they interact through shared motion. Superconducting qubits are fabricated circuits with fast gates that interact through wired couplings. The comparison page on this site covers the trade-offs." },
];

const terms: [string, string][] = [
  ["Paul trap", "A trap that holds a charged particle with a combination of static and oscillating radio-frequency electric fields."],
  ["Trap frequency ν", "The frequency of a single ion's oscillation along the trap axis. The lab measures time and frequency in units of it."],
  ["Normal mode", "A collective vibration of the whole chain in which every ion moves at one common frequency."],
  ["Centre-of-mass mode", "The mode in which all ions move together. Its frequency is always the trap frequency."],
  ["Breathing mode", "The mode in which the ions move outward in proportion to their distance from the centre, at the square root of 3 times the trap frequency."],
  ["Lamb-Dicke parameter η", "How strongly light couples an ion's internal state to its motion. Small η means a weak coupling."],
  ["Phonon", "A single quantum of vibration of a mode."],
  ["Mean phonon number n̄", "The average number of quanta in a mode. Zero means the motional ground state."],
  ["Phase space", "The plane of the motion's position and momentum. The gate moves the motion around a loop in it."],
  ["Spectator mode", "A mode the gate does not aim at but which is driven anyway."],
  ["Rabi frequency Ω", "The rate at which the laser drives the qubit. It is limited by the trap frequency in this model."],
  ["Shuttling", "Moving ions between zones of a trap by changing electrode voltages."],
];

const myths: [string, string][] = [
  ["Trapped-ion qubits are perfect because atoms are identical.", "Identical qubits remove fabrication spread, and control errors, heating and laser noise remain."],
  ["The Mølmer-Sørensen gate does not care about temperature.", "That is true for one mode at first order in the Lamb-Dicke parameter. With spectator modes the lab's error grows about as 2n̄ + 1."],
  ["All-to-all connectivity means all pairs are equal.", "Any pair can be coupled with about the same laser power, but in the lab the end pair of a six-ion chain has six times the error of the central pair."],
  ["More ions in one chain is simply more qubits.", "A longer chain gives each ion a smaller share of the shared mode, so the same gate needs more laser power, about √N times as much in the lab, and more modes need cooling."],
  ["A faster gate only needs more laser power.", "Power is limited by the carrier transition, and by spectator modes that get closer as the gate shortens."],
  ["Ion gates are slower, so ions are worse.", "Gate time is one number. Coherence time, error per gate and connectivity matter too, and the comparison depends on the task."],
  ["The lab's error is the error of a real machine.", "It is the error of a first-order model that has no noise in time."],
];

const checks = [
  "Which pair of ions, in what chain length or zone?",
  "What is the gate time, including any transport and recooling?",
  "How was the error measured: randomised benchmarking, or a Bell-state fidelity that includes preparation and readout?",
  "Is the number the best pair or the average over pairs?",
  "What is the motional temperature, and how long since recooling?",
  "Which species and which qubit type, since the error sources differ?",
];

export default function Page() {
  const m2 = modes(2), m3 = modes(3), m10 = modes(10);
  const p20 = { N: 2, i: 0, j: 1, T: 20, eta: 0.1, nbar: 0 };
  const e0 = 1 - finalFidelity(p20), e5 = 1 - finalFidelity({ ...p20, nbar: 5 });
  const com = { ...p20, use: [0] };
  const err1 = 1 - finalFidelity({ ...com, eps: 0.001 }), err2 = 1 - finalFidelity({ ...com, eps: 0.002 });
  const six = (i: number, j: number) => ({ N: 6, i, j, T: 40, eta: 0.1, nbar: 0 });
  const ex = [
    { q: "Where do two ions sit in the trap, in units of l, and what are the two mode frequencies?", a: `At ±${m2.pos[1].toFixed(5)}, with modes at ${m2.freq[0].toFixed(5)} and ${m2.freq[1].toFixed(5)} in units of ν. The second is the square root of 3.` },
    { q: "Predict the highest mode of three ions, then check against the closed form.", a: `The lab gives ${m3.freq[2].toFixed(5)}, and the closed form sqrt(29/5) is ${Math.sqrt(29 / 5).toFixed(5)}.` },
    { q: "How close is the closest pair in a ten-ion chain compared with the outer pair spacing?", a: `The centre pair is ${(m10.pos[5] - m10.pos[4]).toFixed(4)} l apart, while the outermost pair is ${(m10.pos[9] - m10.pos[8]).toFixed(4)} l apart. Spacing shrinks toward the middle.` },
    { q: "With η = 0.1 and a 20-period gate on two ions, what Rabi frequency is needed?", a: `${rabiOverNu(p20).toFixed(3)} ν in the lab with both modes. The single-mode formula 1/(√2 η T) gives ${(1 / (Math.SQRT2 * 0.1 * 20)).toFixed(3)} ν.` },
    { q: "In the single-mode model, what does the error do as n̄ goes from 0 to 5?", a: `Nothing: it is zero to rounding at both. With both modes at T = 20 it goes from ${e0.toExponential(2)} to ${e5.toExponential(2)}.` },
    { q: "How does the error change if the laser frequency error doubles from 0.001 ν to 0.002 ν?", a: `From ${err1.toExponential(2)} to ${err2.toExponential(2)}, a factor of ${(err2 / err1).toFixed(1)}, close to the factor of 4 expected from a quadratic dependence.` },
    { q: "For six ions at T = 40, which pair has the lower error: the central pair or the two outermost ions? Does either need much more laser power?", a: `The central pair has ${(1 - finalFidelity(six(2, 3))).toExponential(1)} and the outermost pair ${(1 - finalFidelity(six(0, 5))).toExponential(1)}. They need almost the same power, ${rabiOverNu(six(2, 3)).toFixed(3)} ν and ${rabiOverNu(six(0, 5)).toFixed(3)} ν, because both share the centre-of-mass mode equally.` },
    { q: "How long is a 20-period gate with a 1 MHz trap, and with a 0.5 MHz trap?", a: "20 µs and 40 µs, since a trap period is the inverse of the trap frequency. This is this page's arithmetic, and the trap frequencies are examples." },
  ];
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebApplication", name: "Trapped-Ion Qubit Lab", url: `${SITE_URL}/trapped-ion-lab`, applicationCategory: "EducationalApplication", operatingSystem: "Any (web browser)", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, publisher: { "@type": "Organization", name: SITE_NAME } },
      { "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav className="text-xs text-ink-soft mb-4"><Link href="/tools" className="hover:underline">Tools</Link> / Trapped-Ion Qubit Lab</nav>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-3">Trapped-Ion Qubit Lab</h1>
      <p className="text-ink-muted max-w-3xl mb-3 leading-relaxed">
        A trapped-ion quantum computer uses individual charged atoms, held in a line by electric fields in vacuum, as its qubits. Every ion of one isotope is the same, so there is no fabrication spread between qubits, and the internal states chosen for the qubit can live for a long time. Two ions are entangled through their shared vibration: a pair of laser tones pushes the motion around a closed loop in phase space, and the loop leaves a phase on the ions&apos; spins that depends on the spin pattern.
      </p>
      <p className="text-ink-muted max-w-3xl mb-3 leading-relaxed">
        This lab lets you handle that mechanism. You can find the equilibrium positions and normal modes of a chain of up to ten ions, watch the Mølmer-Sørensen gate close its loops and build a Bell-type state, test the claim that the gate does not care about the temperature of the motion, and see how laser detuning errors, spectator modes and chain length turn into gate error and limit gate speed.
      </p>
      <p className="text-ink-muted max-w-3xl mb-3 leading-relaxed">
        What it cannot show is a machine. It is a first-order model with no noise in time. Cooling, readout, single-qubit gates, radial motion, heating, laser noise and shuttling are not in it, and the guides say so wherever they matter. The device numbers change quickly and the lab quotes none. For those, use the hardware pages and the manufacturers&apos; own documents.
      </p>
      <p className="text-xs text-ink-soft mb-8">Reviewed {ION_REVIEWED}. New to this? Open the first tab and compare the modes of two and ten ions, then go to the gate tab and watch the loops close at the end of the gate time.</p>

      <TrappedIonLab />

      <section className="mt-12 grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">A five-minute path</h2>
          <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>Ion chain tab: set 2 ions and read the mode frequencies, 1 and 1.73205. Set 10 ions and notice that the lowest two do not change and the centre spacing shrinks.</li>
            <li>Gate tab: two ions, 20 periods, η = 0.1, n̄ = 0, centre-of-mass mode only. The loops close and the error is zero. Tick the box off and read the small error from the second mode.</li>
            <li>Raise n̄ to 5 with both modes and see how the error grows. Tick the centre-of-mass box on again and see that it does not.</li>
            <li>Errors tab: shift the laser frequency and watch the error rise as the square of the shift. Compare n̄ = 0 with a hot mode.</li>
            <li>Speed tab: compare chains of 2 to 10 ions and shorten the gate time. Read the Rabi-frequency column to see where the model stops being valid.</li>
            <li>Read the guide on error sources to see everything the lab leaves out.</li>
          </ol>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">What the lab does and does not do</h2>
          <ul className="list-disc pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>It finds ion positions by Newton's method and modes by diagonalising the force matrix. Positions, frequencies and mode shapes match SciPy and NumPy for every chain from 2 to 10 ions.</li>
            <li>The gate uses the closed-form displacement and phase of the first-order Lamb-Dicke model with the rotating-wave approximation. It matches a Fock-space solution of the Schrödinger equation to better than 10⁻¹¹ for every number on the page, for vacuum and thermal motion.</li>
            <li>The same mean phonon number n̄ is used for every mode, which real experiments need not satisfy.</li>
            <li>Laser power is calibrated so that the pair phase is π/4, and the lab flags a Rabi frequency above half the trap frequency.</li>
            <li>It does not include heating, laser intensity or phase noise, spontaneous scattering, crosstalk, radial modes, higher Lamb-Dicke orders or shaped pulses.</li>
            <li>The statement that a gate takes tens of trap periods is arithmetic from the model. Real gate times are not claimed.</li>
            <li>No claim is made about the performance of any named device.</li>
          </ul>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Key ideas in plain words</h2>
        <dl className="grid md:grid-cols-2 gap-x-8 gap-y-3 text-sm">
          {terms.map(([t, d]) => <div key={t}><dt className="font-semibold text-ink">{t}</dt><dd className="text-ink-muted leading-relaxed">{d}</dd></div>)}
        </dl>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Common misconceptions</h2>
        <div className="space-y-3">
          {myths.map(([mm, c2]) => <div key={mm} className="rounded-xl border border-line bg-surface p-4"><p className="text-sm font-semibold text-ink">{mm}</p><p className="text-sm text-ink-muted mt-1 leading-relaxed">{c2}</p></div>)}
        </div>
      </section>

      <section className="mt-10 rounded-2xl border border-line bg-surface p-6">
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Six questions to ask of any trapped-ion performance claim</h2>
        <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">{checks.map((q) => <li key={q}>{q}</li>)}</ol>
      </section>

      <section id="guide" className="mt-12">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-2">The guide: from one trapped ion to a gate in a chain</h2>
        <p className="text-sm text-ink-muted max-w-3xl mb-4 leading-relaxed">Ten parts, in order. The first explains what a trapped-ion qubit is, the second where ions sit and how a chain vibrates, and the third the Mølmer-Sørensen gate. The fourth covers temperature and loop closure, the fifth spectator modes and gate speed, the sixth connectivity and moving ions, and the seventh the error sources the lab leaves out. The eighth runs a short program, the ninth checks every number against NumPy, SciPy and Qiskit, and the tenth says what each source reports. The tables are computed in your browser by the same code as the lab.</p>
        <LabGuideContents guides={guides} />
        <InlineLabGuides guides={guides} labPath="/trapped-ion-lab" tables={{ modes: <ModesTable />, gate: <GateTable />, robust: <RobustTable />, speed: <SpeedTable /> }} />
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Predict, then check</h2>
        <div className="space-y-2">
          {ex.map((e) => (
            <details key={e.q} className="rounded-xl border border-line bg-surface p-4">
              <summary className="cursor-pointer text-sm text-ink">{e.q}</summary>
              <p className="text-sm text-ink-muted mt-2">{e.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mt-10 rounded-2xl border border-line bg-surface p-6">
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Related on QuantumAtlas</h2>
        <ul className="grid sm:grid-cols-2 gap-2 text-sm">
          <li><Link href="/dictionary/trapped-ion-qubit" className="text-quantum hover:underline">Dictionary: trapped-ion qubit</Link></li>
          <li><Link href="/dictionary/qccd-architecture" className="text-quantum hover:underline">Dictionary: QCCD architecture</Link></li>
          <li><Link href="/dictionary/qubit-connectivity" className="text-quantum hover:underline">Dictionary: qubit connectivity</Link></li>
          <li><Link href="/dictionary/gate-fidelity" className="text-quantum hover:underline">Dictionary: gate fidelity</Link></li>
          <li><Link href="/research/cirac-zoller-trapped-ions-1995" className="text-quantum hover:underline">Research: Cirac and Zoller, 1995</Link></li>
          <li><Link href="/research/molmer-sorensen-hot-ions-1999" className="text-quantum hover:underline">Research: Mølmer and Sørensen, 1999</Link></li>
          <li><Link href="/research/kielpinski-ion-trap-architecture-2002" className="text-quantum hover:underline">Research: Kielpinski et al., 2002</Link></li>
          <li><Link href="/hardware/quantinuum-h2" className="text-quantum hover:underline">Hardware: Quantinuum H2</Link></li>
          <li><Link href="/hardware/ionq-forte" className="text-quantum hover:underline">Hardware: IonQ Forte</Link></li>
          <li><Link href="/future/trapped-ion-quantum-computing-future" className="text-quantum hover:underline">Future: trapped-ion quantum computing</Link></li>
          <li><Link href="/learn/superconducting-vs-trapped-ion-vs-photonic-vs-neutral-atom" className="text-quantum hover:underline">Superconducting vs trapped-ion vs photonic vs neutral-atom</Link></li>
          <li><Link href="/transmon-lab" className="text-quantum hover:underline">Transmon Qubit Lab</Link></li>
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-4">Frequently asked questions</h2>
        <div className="space-y-4">{faq.map((f) => <div key={f.q}><h3 className="text-sm font-semibold text-ink mb-1">{f.q}</h3><p className="text-sm text-ink-muted leading-relaxed">{f.a}</p></div>)}</div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Sources and further reading</h2>
        <ReferenceList refs={references} />
      </section>
    </div>
  );
}
