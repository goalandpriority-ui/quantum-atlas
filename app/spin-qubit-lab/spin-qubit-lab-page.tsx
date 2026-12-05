import Link from "next/link";
import SpinQubitLab from "@/components/SpinQubitLab";
import { SwapTable, CzTable, NoiseTable, CoherenceTable } from "@/components/SpinQubitTables";
import { guides, references, SPIN_REVIEWED } from "@/lib/content/spinGuides";
import { czCalib, czInfidelity, noisyInfidelity, swapProb, sqrtSwapInfidelity, t2StarFromSigma, echoDrift } from "@/lib/quantum/spin";
import { SITE_URL, SITE_NAME } from "@/lib/siteInfo";

export const metadata = {
  title: "Spin Qubit Lab: exchange, the square root of swap, controlled-Z with a field gradient, nuclear noise and echo | QuantumAtlas",
  description:
    "Explore electron-spin qubits in quantum dots: the exchange coupling and the swap oscillation, the square-root-of-swap gate, a controlled-Z gate calibrated with a magnetic field difference, how nuclear-spin noise sets T2* and gate error, and what a spin echo recovers. Honest about the idealised two-spin model. 8 in-depth guides.",
  alternates: { canonical: "/spin-qubit-lab" },
};

const faq = [
  { q: "What is a spin qubit?", a: "A qubit stored in the spin of a single electron, usually held in a quantum dot on a semiconductor chip. The two states are spin up and spin down, and they are separated in energy by a magnetic field." },
  { q: "How do two spin qubits interact?", a: "Through the exchange coupling. Lowering the barrier between two neighbouring dots lets the electron wave functions overlap, and this couples the spins with a strength J that is switched by a gate voltage." },
  { q: "What is the square root of swap?", a: "A two-qubit gate that, applied twice, swaps the states of two spins. It entangles the spins, and together with single-spin rotations it makes a universal gate set. In the lab it is a pulse with J t = 1/4 and no field difference." },
  { q: "Why does a field difference between the dots matter?", a: "It makes the two opposite-spin states different in energy, so exchange cannot swap them fully. This spoils the swap but allows a controlled-Z gate, and it also gives each qubit its own frequency so that it can be addressed." },
  { q: "How is the controlled-Z gate calibrated in the lab?", a: "With J t = 1/2 for a conditional phase of one half turn, and a field difference of J√(4n² − 1), so that the swap oscillation completes n whole turns and leaves nothing behind. This is this page's derivation, checked against a SciPy matrix exponential." },
  { q: "What limits the gate fidelity in the lab?", a: "Quasi-static noise. The nuclear field spread σ and the relative spread in J change the pulse. For the controlled-Z gate the infidelity is close to 17 (σ t)² for the smallest calibrated field difference, an observation from the engine." },
  { q: "What is T2*?", a: "The time over which an unknown but constant frequency error makes a free-precession signal decay. For static Gaussian noise with spread σ it is 1/(√2 π σ), so σ = 0.1 MHz gives 2.25 µs." },
  { q: "What does a spin echo do?", a: "It flips the spin halfway through the wait, so that a constant error cancels. In the lab's model of a constant spread plus a drift, only the drift is left, and the echo lasts several times longer than T2*." },
  { q: "Why silicon?", a: "The common isotope silicon-28 has no nuclear spin, so purified silicon has little nuclear noise, and silicon chips are made in large numbers with existing factories. The site's research page on the 2022 Delft work describes a purified-silicon device." },
  { q: "Does the lab simulate a spin-qubit processor?", a: "No. It simulates two ideal spins with exchange, a field difference and simple static noise. It does not model readout, single-spin control, crosstalk, charge noise spectra or many qubits." },
  { q: "How accurate is the engine?", a: "The evolution matches a SciPy matrix exponential of the full four-by-four Hamiltonian to about 2 × 10⁻¹⁵. The noise averages match random sampling within the sampling error. The model itself is an idealisation." },
  { q: "Can I compare the lab's errors with measured fidelities?", a: "Only for orientation. Measured fidelities include readout, other noise sources and other errors. The site's research page quotes about 99.65 percent for the two-qubit gate in the 2022 Delft paper, and that is a different measure from the lab's process infidelity." },
];

const terms: [string, string][] = [
  ["Spin qubit", "A qubit stored in the spin of an electron, with spin up and spin down as the two states."],
  ["Quantum dot", "A tiny electrically defined well that holds a single electron."],
  ["Zeeman splitting", "The energy gap between spin up and spin down in a magnetic field. It is about 28 GHz per tesla for g = 2."],
  ["Exchange coupling J", "The interaction between neighbouring spins that arises from overlap of their wave functions. It is switched with a gate voltage."],
  ["Field difference ΔE", "The difference between the Zeeman energies of the two dots. It sets the frequencies apart and also changes the exchange gates."],
  ["Square root of swap", "A two-qubit gate that is half of a swap. Two of them make a swap."],
  ["Conditional phase", "The phase that the two-spin state gains beyond the phases of the single spins. A controlled-Z needs one half turn."],
  ["Overhauser field", "The random magnetic field from nuclear spins near the electron."],
  ["Quasi-static noise", "Noise that is constant during one run and different from run to run."],
  ["T2*", "The decay time of a free-precession signal when the noise is slow. It is 1/(√2 π σ) for a Gaussian frequency spread σ."],
  ["Spin echo", "A sequence with a flip halfway through the wait that cancels a constant frequency error."],
  ["Process infidelity", "One minus the entanglement fidelity of a gate, here taken up to single-spin z rotations for the controlled-Z."],
];

const myths: [string, string][] = [
  ["Spin qubits are immune to noise.", "They are less sensitive to electric noise than charge qubits, and they are sensitive to the magnetic noise of nuclei, which sets T2* and the gate error in the lab."],
  ["Exchange is a magnetic interaction.", "It comes from electrostatics and the Pauli principle. It is controlled with a gate voltage, not with a magnetic field."],
  ["A bigger field difference makes a better gate.", "In the lab's square-pulse model the gate is exact for any calibrated field difference, and the noise error is about 10 percent higher for n = 2 and 3 than for n = 1. The difference is useful for addressing, not for fidelity."],
  ["T2* is how long the qubit lives.", "It is the decay time of an unknown constant phase error. An echo recovers most of the signal for much longer."],
  ["A slower gate is a safer gate.", "In the lab, error grows as the square of the pulse length for a given noise spread, so faster is better, until other limits appear."],
  ["Silicon qubits are just transistors.", "They are made with transistor-like processes, but each dot must hold exactly one electron and be tuned, and uniformity and wiring are open problems."],
  ["The lab's fidelities are device fidelities.", "They are model results for two ideal spins with one kind of noise. Measured numbers come from papers, and they include other errors."],
];

const checks = [
  "Which material, and is the silicon isotopically purified? What is the measured T2* and how was it measured?",
  "Is the quoted gate fidelity an average gate fidelity, a process fidelity or a benchmarking number, and how were preparation and measurement errors separated?",
  "How many qubits were operated together, and is the fidelity quoted for the best pair or for all pairs?",
  "How is each spin addressed, and what is the crosstalk to its neighbours?",
  "How long does the gate take, and what limits it: J, the electronics or the noise?",
  "How is the device read out, and what is the readout fidelity and time?",
];

export default function Page() {
  const c1 = czCalib(1, 5), c2 = czCalib(2, 5), c3 = czCalib(3, 5);
  const ex = [
    { q: "A pair of spins with J = 10 MHz and ΔE = 0 gets a pulse of 25 ns. What is the swap probability?", a: `${swapProb(10, 0, 0.025).toFixed(2)}. The pulse has J t = 1/4, so this is the square root of swap, and in the model its infidelity is ${sqrtSwapInfidelity(10, 0, 0.025).toExponential(0)}, which is zero up to rounding.` },
    { q: "With J = 10 MHz and ΔE = 30 MHz, what is the largest swap probability, and how long is the period?", a: `(J/Ω)² = ${(100 / (100 + 900)).toFixed(2)}, with Ω = ${Math.hypot(10, 30).toFixed(1)} MHz and a period of ${(1000 / Math.hypot(10, 30)).toFixed(1)} ns. The spins hardly swap.` },
    { q: "For a controlled-Z with J = 5 MHz and n = 1, what field difference and pulse length are needed?", a: `ΔE = ${c1.dE.toFixed(2)} MHz and a pulse of ${(1000 * c1.t).toFixed(0)} ns. For n = 2 the field difference is ${c2.dE.toFixed(2)} MHz and for n = 3 it is ${c3.dE.toFixed(2)} MHz, with the same pulse length.` },
    { q: "What does the controlled-Z infidelity become if the field difference is twice the exchange?", a: `${czInfidelity(1, 2, 0.5).toFixed(3)} with a pulse of length 1/(2J). The swap oscillation does not close, so some of the state is left in the wrong spin arrangement.` },
    { q: "What is T2* when the nuclear field spread is 0.1 MHz?", a: `${t2StarFromSigma(0.1).toFixed(2)} µs, from 1/(√2 π σ). This is this page's arithmetic.` },
    { q: "What is the controlled-Z infidelity for J = 5 MHz and σ = 0.1 MHz?", a: `${(1000 * noisyInfidelity("cz", 5, c1.dE, c1.t, 0.1, 0, 15)).toFixed(2)} × 10⁻³. It is about 17 (σ t)², with σ t = 0.01.` },
    { q: "How long does the echo signal take to fall to 1/e when the drift spread is 0.005 MHz per microsecond?", a: `${Math.sqrt((4 * Math.SQRT2) / (2 * Math.PI * 0.005)).toFixed(1)} µs, and the signal at 10 µs is ${echoDrift(10, 0.005).toFixed(3)}. T2* for σ = 0.1 MHz is only ${t2StarFromSigma(0.1).toFixed(2)} µs.` },
    { q: "What does a 1 percent error in J cost the n = 1 controlled-Z gate at J = 5 MHz?", a: `${(1e5 * czInfidelity(5 * 1.01, c1.dE, c1.t)).toFixed(1)} × 10⁻⁵ of infidelity, and a 5 percent error costs ${(1000 * czInfidelity(5 * 1.05, c1.dE, c1.t)).toFixed(1)} × 10⁻³. The cost is quadratic in the error.` },
  ];
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebApplication", name: "Spin Qubit Lab", url: `${SITE_URL}/spin-qubit-lab`, applicationCategory: "EducationalApplication", operatingSystem: "Any (web browser)", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, publisher: { "@type": "Organization", name: SITE_NAME } },
      { "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav className="text-xs text-ink-soft mb-4"><Link href="/tools" className="hover:underline">Tools</Link> / Spin Qubit Lab</nav>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-3">Spin Qubit Lab</h1>
      <p className="text-ink-muted max-w-3xl mb-3 leading-relaxed">
        A spin qubit is an electron held in a tiny electrically defined well, a quantum dot, with its spin up and spin down as the two states. A magnetic field separates the two states in energy, and microwaves rotate the spin. Two neighbouring spins interact through the exchange coupling, which a gate voltage switches on and off. The attraction of this design is its size and its material. A dot is a few tens of nanometres across, and silicon, the most studied host, is the material of the chip industry.
      </p>
      <p className="text-ink-muted max-w-3xl mb-3 leading-relaxed">
        This lab lets you handle the central piece, a pair of spins. You can pulse the exchange and watch two opposite spins swap, see how a field difference between the dots spoils the swap, calibrate a controlled-Z gate with a field difference of J√(4n² − 1), and add the random nuclear field that limits real devices. The last tab shows what a spin echo recovers when the same field does not change during a run. All of it comes from the exact solution of two spins, and the guides derive the formulas.
      </p>
      <p className="text-ink-muted max-w-3xl mb-3 leading-relaxed">
        What it cannot show is a processor. It has two ideal spins and static noise. Single-spin control, readout, crosstalk, the valley structure of silicon, charge-noise spectra and the wiring of a large chip are described in the guides but not simulated. The lab quotes no device numbers, and for those you should use the research and hardware pages and the papers themselves.
      </p>
      <p className="text-xs text-ink-soft mb-8">Reviewed {SPIN_REVIEWED}. New to this? Open the first tab and raise the field difference from zero to 30 MHz while watching the largest swap probability, then go to the noise tab and move the nuclear field spread.</p>

      <SpinQubitLab />

      <section className="mt-12 grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">A five-minute path</h2>
          <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>Exchange tab: with ΔE = 0 and J = 10 MHz the swap probability reaches 1 at 50 ns. Read the 25 ns point, which is the square root of swap.</li>
            <li>Raise ΔE to 30 MHz. The largest swap probability falls to 0.1 and the period shortens to 31.6 ns.</li>
            <li>Controlled-Z tab: with n = 1 and J = 5 MHz the lab calibrates ΔE = 8.66 MHz and a 100 ns pulse. Read the conditional phase of 0.5 turn and the infidelity of zero.</li>
            <li>Set the ΔE error to 5 percent and see the infidelity rise to about 1.6 × 10⁻³. Then look at the curve and find the dips at ΔE/J of 1.73, 3.87 and 5.92.</li>
            <li>Noise tab: with σ = 0.1 MHz, read T2* of 2.25 µs and the controlled-Z infidelity of 1.7 × 10⁻³. Double J and see the error fall by about four.</li>
            <li>Ramsey and echo tab: lower the drift spread and watch the echo outlast the Ramsey signal.</li>
          </ol>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">What the lab does and does not do</h2>
          <ul className="list-disc pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>The two-spin evolution is solved exactly and matches a SciPy matrix exponential of the full four-by-four Hamiltonian to about 2 × 10⁻¹⁵.</li>
            <li>The conditional phase 2π J t and the calibration ΔE = J√(4n² − 1) are this page's own derivation, verified numerically.</li>
            <li>Noise averages use a fixed grid and agree with random sampling within the sampling error. The error laws, such as about 17 (σ t)² and 0.93 σJ², are observations from the engine and are not derived.</li>
            <li>The echo model is a constant spread plus a linear drift. It is a toy model, checked against explicit integration, and not a model of a device spectrum.</li>
            <li>There is no readout, no single-spin gate, no leakage, no relaxation and no crosstalk.</li>
            <li>Values for gallium arsenide, purified silicon and echo times in devices are recalled from memory in the guides and are not used by the lab.</li>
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
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Six questions to ask of any spin-qubit claim</h2>
        <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">{checks.map((q) => <li key={q}>{q}</li>)}</ol>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-2">Reference tables</h2>
        <p className="text-sm text-ink-muted max-w-3xl mb-3">Computed by the same code as the lab, so they agree with it. All spins are ideal, with square pulses, and the only noise is the quasi-static noise named in each caption.</p>
        <div className="space-y-6"><SwapTable /><CzTable /><NoiseTable /><CoherenceTable /></div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-4">Eight guides</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {guides.map((g2) => (
            <Link key={g2.slug} href={`/spin-qubit-lab/${g2.slug}`} className="rounded-xl border border-line bg-surface p-4 hover:border-quantum">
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
          <li><Link href="/dictionary/spin-qubit" className="text-quantum hover:underline">Dictionary: spin qubit</Link></li>
          <li><Link href="/dictionary/coherence-time" className="text-quantum hover:underline">Dictionary: coherence time</Link></li>
          <li><Link href="/dictionary/gate-fidelity" className="text-quantum hover:underline">Dictionary: gate fidelity</Link></li>
          <li><Link href="/research/loss-divincenzo-spin-qubits-quantum-dots-1998" className="text-quantum hover:underline">Research: Loss and DiVincenzo, 1998</Link></li>
          <li><Link href="/research/xue-spin-qubits-surface-code-threshold-2022" className="text-quantum hover:underline">Research: Xue et al., 2022</Link></li>
          <li><Link href="/hardware/diraq-core1" className="text-quantum hover:underline">Hardware: Diraq Core 1</Link></li>
          <li><Link href="/hardware/riken-h60" className="text-quantum hover:underline">Hardware: RIKEN</Link></li>
          <li><Link href="/future/silicon-spin-qubits-future" className="text-quantum hover:underline">Future: silicon spin qubits</Link></li>
          <li><Link href="/learn/superconducting-vs-trapped-ion-vs-photonic-vs-neutral-atom" className="text-quantum hover:underline">Superconducting vs trapped-ion vs photonic vs neutral-atom</Link></li>
          <li><Link href="/decoherence-t1-t2-lab" className="text-quantum hover:underline">Decoherence T1 and T2 Lab</Link></li>
          <li><Link href="/transmon-lab" className="text-quantum hover:underline">Transmon Qubit Lab</Link></li>
          <li><Link href="/neutral-atom-lab" className="text-quantum hover:underline">Neutral-Atom Qubit Lab</Link></li>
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
