import Link from "next/link";
import PulseCalibrationLab from "@/components/PulseCalibrationLab";
import { RabiTable, RamseyTable, AmplifyTable, PulseTable } from "@/components/PulseCalibrationTables";
import { guides, references, PULSE_REVIEWED } from "@/lib/content/pulseGuides";
import { pulse, idealX, avgInfidelity, rabiP1, ramseyBest, amplifySigma, amplifyBestN, peakRate } from "@/lib/quantum/pulsecal";
import { SITE_URL, SITE_NAME } from "@/lib/siteInfo";

export const metadata = {
  title: "Pulse Calibration Lab: Rabi, Ramsey, error amplification and pulse shape | QuantumAtlas",
  description:
    "Explore how a qubit gate is calibrated: Rabi oscillations and the pi pulse, Ramsey experiments for the qubit frequency and their best delay, error amplification by repeating a pulse, and how pulse shape changes sensitivity to detuning. Honest about the two-level model. 8 in-depth guides.",
  alternates: { canonical: "/pulse-calibration-lab" },
};

const faq = [
  { q: "What is pulse calibration?", a: "The process of finding the frequency, amplitude, phase and shape of a control pulse so that it produces the rotation that is wanted, and of keeping it right as the system drifts." },
  { q: "What is a Rabi experiment?", a: "Driving a qubit with pulses of increasing length or amplitude and measuring the population of the upper state. The population oscillates, and the first maximum marks the pi pulse." },
  { q: "What is a Ramsey experiment?", a: "Two pi/2 pulses separated by a free-evolution delay. The population oscillates with the delay at the detuning between the qubit and the drive, and the fringes fade with the dephasing time T2*." },
  { q: "What delay is best for a Ramsey measurement?", a: "T2* divided by the square root of two. A longer delay is more sensitive to the detuning and has less contrast, and this is the best compromise. The best standard error is about 0.371 / (T2* sqrt(shots)). This is this page's derivation." },
  { q: "Why repeat a pulse many times?", a: "To amplify a small rotation error. After N pulses an error in the angle is N times larger, so the readout can see it. The cost is that each pulse loses some signal, so there is a best N." },
  { q: "How much does an amplitude error cost?", a: "For a pi pulse, an average gate infidelity of pi squared times the error squared divided by six, for every pulse shape. A 1 percent error costs 1.6 x 10^-4." },
  { q: "How does pulse shape matter?", a: "It does not change the cost of an amplitude error, but it changes the cost of a detuning. In the lab a Gaussian envelope has about 3.3 times lower error than a square pulse of the same length at small detuning, at the price of a 2.4 times higher peak drive." },
  { q: "Why calibrate the frequency before the amplitude?", a: "Because a detuning lowers and shifts the Rabi maximum, so an amplitude read from the curve is biased." },
  { q: "How often must a qubit be recalibrated?", a: "It depends on how fast the parameters drift and how sensitive the gate is. The lab turns a drift rate into a time with the arithmetic in the drift guide, and it gives no device number." },
  { q: "Does the lab simulate a real device?", a: "No. It simulates an ideal two-level qubit with perfect pulses. It has no decay, no leakage to other levels, no pulse distortion and no crosstalk." },
  { q: "How accurate is the engine?", a: "The pulse rotations match a step-by-step SciPy matrix exponential to about 1e-6 for shaped pulses and 1e-12 for the square pulse. The precision formulas match random sampling within the sampling error." },
  { q: "How does this relate to randomized benchmarking?", a: "Calibration tunes a gate. Randomized benchmarking measures the average error of a gate set over random sequences. They are used together, and benchmarking is the next lab of this series." },
];

const terms: [string, string][] = [
  ["Rabi rate", "The frequency at which a resonant drive rotates the qubit. A pi rotation takes half a period."],
  ["pi pulse", "A pulse that rotates the qubit by half a turn, taking one pole of the Bloch sphere to the other."],
  ["Detuning", "The difference between the drive frequency and the qubit frequency."],
  ["Rotating frame", "A description that turns with the drive, in which a resonant drive looks like a constant field."],
  ["Ramsey experiment", "Two pi/2 pulses with a wait between them, used to measure the frequency and T2*."],
  ["T2*", "The decay time of the Ramsey fringes when the noise is slow."],
  ["Contrast", "The height of a fringe or of a signal compared with its ideal value."],
  ["Error amplification", "Repeating an operation so that a small error adds up to something visible."],
  ["Coherent error", "A systematic rotation that is the same every time and adds up from one gate to the next."],
  ["Pulse envelope", "The shape of the amplitude of the pulse in time, such as square or Gaussian."],
  ["Process fidelity", "A measure of how close a gate is to the ideal one. For one qubit the average infidelity is two thirds of the process infidelity."],
  ["Drift", "A slow change of a parameter, such as the qubit frequency, after calibration."],
];

const myths: [string, string][] = [
  ["Calibration is done once, when the machine is built.", "Parameters drift, so calibration is repeated, and how often depends on the sensitivity of the gate and the drift rate."],
  ["The maximum of a Rabi curve is the best place to measure.", "It is the flattest part of the curve. Error amplification works on the steep part and is far more sensitive."],
  ["More repetitions always give a better calibration.", "Every pulse loses some signal, so beyond the best N the precision gets worse."],
  ["A smooth pulse is better in every way.", "In the lab it tolerates detuning better, and it needs a higher peak drive. Leakage to other levels adds more considerations that this lab does not cover."],
  ["Errors that add up for one gate add up for all.", "Amplitude errors grow as N squared when a gate is repeated, while a detuning error in a train of pi pulses is largely refocused at first, as the lab shows."],
  ["A good Ramsey scan means a good gate.", "A scan measures the frequency to a few kilohertz, which is far more precise than needed. Drift and other errors decide the gate."],
  ["The lab's tolerances apply to a real device.", "They are for an ideal two-level qubit. Real devices have decay, leakage and distortion."],
];

const checks = [
  "Which parameters were calibrated, in what order, and how often are they recalibrated?",
  "What is the precision of each calibration, and is it shot-noise limited?",
  "How fast do the calibrated parameters drift, and what gate error does the drift cost between recalibrations?",
  "Is the quoted fidelity an average gate fidelity or a process fidelity, and does it include decay?",
  "Which pulse shape is used, and how sensitive is it to detuning and to leakage?",
  "Were errors checked with sequences that amplify them, or only with single pulses?",
];

export default function Page() {
  const best = ramseyBest(5, 1000);
  const sq = (e: number, d: number) => avgInfidelity(idealX(Math.PI), pulse("square", Math.PI, 0.05, e, d, 400));
  const ga = (d: number) => avgInfidelity(idealX(Math.PI), pulse("gaussian", Math.PI, 0.05, 0, d, 400));
  const ex = [
    { q: "With a Rabi rate of 10 MHz and a detuning of 10 MHz, what is the highest population?", a: `${(100 / 200).toFixed(2)}, reached after ${(1000 / (2 * Math.hypot(10, 10))).toFixed(1)} ns. The oscillation is at ${Math.hypot(10, 10).toFixed(2)} MHz.` },
    { q: "If the real drive is 1 percent stronger than assumed, what population does the nominal pi pulse give?", a: `${rabiP1(10.1, 0, 0.05).toFixed(5)}, which differs from 1 by only ${(1 - rabiP1(10.1, 0, 0.05)).toExponential(1)}. This is why a single pulse cannot calibrate the amplitude to this level.` },
    { q: "What is the best Ramsey delay for T2* = 5 microseconds, and the standard error with 1,000 shots?", a: `${best.tau.toFixed(2)} microseconds and ${(1000 * best.sigma).toFixed(2)} kHz.` },
    { q: "How many pulses are best when 0.1 percent of the contrast is lost at each pulse?", a: `${amplifyBestN(0.999).toFixed(0)}. With 1,000 shots the standard error of the amplitude is ${amplifySigma(amplifyBestN(0.999), 0.999, 1000).toExponential(1)}, against ${amplifySigma(2, 0.999, 1000).toExponential(1)} for two pulses.` },
    { q: "What does a 1 percent amplitude error cost a 50 ns pi pulse?", a: `${sq(0.01, 0).toExponential(2)} of average infidelity, which is pi squared times 0.0001 divided by 6 = ${((Math.PI * Math.PI * 1e-4) / 6).toExponential(2)}. It is the same for every pulse shape.` },
    { q: "What does a detuning of 1 MHz cost a 50 ns square pulse, and a Gaussian pulse of the same length?", a: `${sq(0, 1).toExponential(2)} for the square pulse and ${ga(1).toExponential(2)} for the Gaussian, which is ${(sq(0, 1) / ga(1)).toFixed(1)} times lower. The Gaussian needs a peak drive of ${peakRate("gaussian", Math.PI, 0.05).toFixed(1)} MHz, against ${peakRate("square", Math.PI, 0.05).toFixed(1)} MHz.` },
    { q: "What detuning keeps a 50 ns square pi pulse at 10^-4 error?", a: `About ${(Math.sqrt(1e-4 / 2.664) / 0.05).toFixed(2)} MHz, from 2.66 (delta T) squared = 10^-4. This is this page's arithmetic.` },
    { q: "If a frequency drifts at 20 kHz per hour, how long until a square pulse exceeds its 10^-4 detuning budget?", a: `About ${(Math.sqrt(1e-4 / 2.664) / 0.05 / 0.02).toFixed(0)} hours. The rate is a hypothetical value, not a device number.` },
  ];
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebApplication", name: "Pulse Calibration Lab", url: `${SITE_URL}/pulse-calibration-lab`, applicationCategory: "EducationalApplication", operatingSystem: "Any (web browser)", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, publisher: { "@type": "Organization", name: SITE_NAME } },
      { "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav className="text-xs text-ink-soft mb-4"><Link href="/tools" className="hover:underline">Tools</Link> / Pulse Calibration Lab</nav>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-3">Pulse Calibration Lab</h1>
      <p className="text-ink-muted max-w-3xl mb-3 leading-relaxed">
        Every gate on a quantum computer is a physical pulse, and the pulse has to be tuned. A microwave burst, or a laser pulse, rotates the qubit by an angle set by its strength and length, about an axis set by its phase, and only if its frequency matches the qubit. If any of these is off, the gate is wrong, and the error is usually a small coherent rotation that the same wrong gate repeats every time. Calibration is the work of finding the right numbers and keeping them right.
      </p>
      <p className="text-ink-muted max-w-3xl mb-3 leading-relaxed">
        This lab lets you run the experiments that calibration is made of. A Rabi experiment finds the amplitude of a π pulse, and you can see how a detuning or an amplitude error distorts it. A Ramsey experiment measures the qubit frequency, and you can find the delay that gives the best precision. Error amplification repeats a pulse so that a tiny error becomes visible, and shows why there is a best number of repetitions. A fourth tab compares square, Gaussian and sine-squared pulses and shows what each shape costs and saves.
      </p>
      <p className="text-ink-muted max-w-3xl mb-3 leading-relaxed">
        What the lab cannot show is a calibration of a real device. It has an ideal two-level qubit, perfect pulses, and ideal readout. It has no decay, no leakage to other levels, no distortion of the pulse by cables, and no crosstalk. The Transmon Qubit Lab covers leakage and DRAG. The lab quotes no device numbers, and for those you should use the research and hardware pages and the papers themselves.
      </p>
      <p className="text-xs text-ink-soft mb-8">Reviewed {PULSE_REVIEWED}. New to this? Open the first tab and move the detuning from zero to 10 MHz while watching the highest population, then go to the error-amplification tab and see how the best number of pulses depends on the signal lost per pulse.</p>

      <PulseCalibrationLab />

      <section className="mt-12 grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">A five-minute path</h2>
          <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>Rabi tab: with Ω = 10 MHz and no detuning the population reaches 1 at 50 ns, a π pulse. Set the detuning to 10 MHz and read the highest population of 0.5.</li>
            <li>Set the amplitude error to 1 percent and read the population after the nominal π pulse: it differs from 1 by only 2.5 × 10⁻⁴. This is why a single pulse is a poor calibration.</li>
            <li>Ramsey tab: with T2* = 5 µs and 1,000 shots, move the delay and see the standard error fall to 2.35 kHz at 3.5 µs and rise again beyond.</li>
            <li>Error-amplification tab: with 0.1 percent lost per pulse the best N is 999. Change the loss to 1 percent and see the best N fall to 99.</li>
            <li>Pulse tab: compare the three curves at 50 ns. At a detuning of 1 MHz the square pulse costs 6.6 × 10⁻³ and the Gaussian 2.0 × 10⁻³.</li>
            <li>Change the length to 25 ns and see all three curves drop by a factor of four.</li>
          </ol>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">What the lab does and does not do</h2>
          <ul className="list-disc pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>Pulse rotations are computed step by step as unit quaternions and match a SciPy matrix exponential of the same Hamiltonian: to about 10⁻¹² for the square pulse and about 10⁻⁶ for the shaped pulses, which are limited by the step count of the comparison.</li>
            <li>The Rabi formula, the π²ε²/6 cost of an amplitude error and the process-to-average relation are standard results that the engine reproduces.</li>
            <li>The best Ramsey delay T2*/√2 and its standard error 0.371/(T2*√shots), and the best number of pulses −1/ln c, are this page's derivations, checked against random sampling.</li>
            <li>The detuning coefficients, 2.66 for square, 0.99 for sine-squared and 0.80 for Gaussian pulses, are observations from the engine.</li>
            <li>There is no decay, leakage, pulse distortion, crosstalk or readout error.</li>
            <li>The drift arithmetic uses a hypothetical rate and is not a device number.</li>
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
          {myths.map(([mm, c]) => <div key={mm} className="rounded-xl border border-line bg-surface p-4"><p className="text-sm font-semibold text-ink">{mm}</p><p className="text-sm text-ink-muted mt-1 leading-relaxed">{c}</p></div>)}
        </div>
      </section>

      <section className="mt-10 rounded-2xl border border-line bg-surface p-6">
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Six questions to ask of any pulse-calibration claim</h2>
        <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">{checks.map((q) => <li key={q}>{q}</li>)}</ol>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-2">Reference tables</h2>
        <p className="text-sm text-ink-muted max-w-3xl mb-3">Computed by the same code as the lab, so they agree with it. All spins are ideal, with square pulses, and the only noise is the quasi-static noise named in each caption.</p>
        <div className="space-y-6"><RabiTable /><RamseyTable /><AmplifyTable /><PulseTable /></div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-4">Eight guides</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {guides.map((g2) => (
            <Link key={g2.slug} href={`/pulse-calibration-lab/${g2.slug}`} className="rounded-xl border border-line bg-surface p-4 hover:border-quantum">
              <p className="text-sm font-semibold text-ink">{g2.title}</p>
              <p className="text-xs text-ink-soft mt-1">{g2.minutes} min read</p>
              <p className="text-xs text-ink-muted mt-2">{g2.summary}</p>
            </Link>
          ))}
        </div>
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
          <li><Link href="/dictionary/pulse-level-control" className="text-quantum hover:underline">Dictionary: pulse-level control</Link></li>
          <li><Link href="/dictionary/gate-fidelity" className="text-quantum hover:underline">Dictionary: gate fidelity</Link></li>
          <li><Link href="/dictionary/coherence-time" className="text-quantum hover:underline">Dictionary: coherence time</Link></li>
          <li><Link href="/dictionary/t1-t2-times" className="text-quantum hover:underline">Dictionary: T1 and T2 times</Link></li>
          <li><Link href="/dictionary/randomized-benchmarking" className="text-quantum hover:underline">Dictionary: randomized benchmarking</Link></li>
          <li><Link href="/research/koch-transmon-charge-insensitive-qubit-2007" className="text-quantum hover:underline">Research: Koch et al., the transmon</Link></li>
          <li><Link href="/research/divincenzo-physical-implementation-2000" className="text-quantum hover:underline">Research: DiVincenzo, 2000</Link></li>
          <li><Link href="/quantum-noise-lab/measuring-t1-and-t2-experiments" className="text-quantum hover:underline">Measuring T1 and T2 in experiments</Link></li>
          <li><Link href="/decoherence-t1-t2-lab" className="text-quantum hover:underline">Decoherence T1 and T2 Lab</Link></li>
          <li><Link href="/transmon-lab" className="text-quantum hover:underline">Transmon Qubit Lab</Link></li>
          <li><Link href="/spin-qubit-lab" className="text-quantum hover:underline">Spin Qubit Lab</Link></li>
          <li><Link href="/learn/quantum-error-correction" className="text-quantum hover:underline">Learn: quantum error correction</Link></li>
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-4">Frequently asked questions</h2>
        <div className="space-y-4">{faq.map((f) => <div key={f.q}><h3 className="text-sm font-semibold text-ink mb-1">{f.q}</h3><p className="text-sm text-ink-muted leading-relaxed">{f.a}</p></div>)}</div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Sources and further reading</h2>
        <ul className="space-y-2 text-sm text-ink-muted">{references.map((r) => <li key={r.label}>{r.href ? <Link href={r.href} className="text-quantum hover:underline">{r.label}</Link> : r.label}. {r.note}</li>)}</ul>
        <p className="text-xs text-ink-soft mt-2">Items marked as cited from memory were written from memory of the original works. Check the originals for exact citations and for exact statements.</p>
      </section>
    </div>
  );
}
