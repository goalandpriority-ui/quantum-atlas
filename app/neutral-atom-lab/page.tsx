import Link from "next/link";
import NeutralAtomLab from "@/components/NeutralAtomLab";
import { BlockadeTable, GateTable, TradeoffTable, ArrayTable } from "@/components/NeutralAtomTables";
import { guides, references, NEUTRAL_REVIEWED } from "@/lib/content/neutralAtomGuides";
import { blockadeEvolve, czGate, blockadeRadius, pairShiftMHz, neighboursWithin, loadTail } from "@/lib/quantum/rydberg";
import { SITE_URL, SITE_NAME } from "@/lib/siteInfo";

export const metadata = {
  title: "Neutral-Atom Qubit Lab: Rydberg blockade, the controlled-phase gate, decay trade-offs and tweezer arrays | QuantumAtlas",
  description:
    "Explore neutral-atom quantum computing: two atoms driven under Rydberg blockade, the three-pulse controlled-phase gate with decay and imperfect blockade, the trade-off that sets the best Rabi frequency, and the arithmetic of loading and rearranging tweezer arrays. Honest about what a two-atom model cannot show. 8 in-depth guides.",
  alternates: { canonical: "/neutral-atom-lab" },
};

const faq = [
  { q: "What is a neutral-atom qubit?", a: "An uncharged atom held by a focused laser beam, an optical tweezer, with two long-lived ground-state levels as the qubit. Many tweezers make an array that can be rearranged." },
  { q: "What is a Rydberg state?", a: "A state in which the outer electron sits in a very high orbit. The atom is huge and two such atoms interact strongly at micrometre distances." },
  { q: "What is the Rydberg blockade?", a: "When one atom is in a Rydberg state, the interaction shifts the Rydberg level of a nearby atom out of resonance with the laser, so both cannot be excited together. The pair then oscillates at the square root of 2 times the single-atom rate." },
  { q: "How does the blockade gate work?", a: "A pi pulse on the control, a 2 pi pulse on the target and a second pi pulse on the control. Every input except |00⟩ gets a minus sign, which is a controlled-Z gate up to single-qubit phases. The entangling content comes from the blocked target pulse in the |11⟩ case." },
  { q: "What limits the gate in the lab?", a: "Decay of the Rydberg state, which favours fast gates, and imperfect blockade, which favours slow ones. The lab's decay error follows 7π/(4Ωτ), and its blockade error is about 0.37 times (Ω/V)² for this pulse sequence." },
  { q: "Is there an optimal Rabi frequency?", a: "Yes, for a given interaction and lifetime. In the lab it rises roughly as V to the power 2/3 and the minimum error falls as the same power. For V/2π = 50 MHz and a 100 µs lifetime the best is near 3 MHz." },
  { q: "Why are atom arrays oversized?", a: "Loading is random, with about half of the tweezers filled in the usual scheme, as I recall. With p = 0.5, about 2.2 times as many tweezers as needed atoms give a 95 percent chance of enough atoms, from the lab's binomial calculation." },
  { q: "Does the lab simulate a quantum computer?", a: "No. It treats two atoms exactly and does arithmetic for arrays. It does not model laser noise, atomic motion, readout, addressing crosstalk or many-atom dynamics." },
  { q: "How accurate is the engine?", a: "The gate fidelities and per-input phases match an independent nine-level SciPy calculation to nine digits, the blockade populations match a four-level SciPy calculation, and the loading probabilities match SciPy's binomial function. The model itself is a simplification." },
  { q: "Are the lifetimes and interaction strengths real?", a: "They are sliders and examples. The C6 value is an illustration, not the coefficient of a particular state. For real values use the hardware pages and the manufacturers' documents." },
  { q: "What is the difference between analog and digital operation?", a: "In analog mode the whole array evolves under a Rydberg-Ising Hamiltonian as a simulator. In digital mode discrete gates are applied. The guides explain why claims about the two should not be compared directly." },
  { q: "How does this differ from trapped ions?", a: "Neutral atoms are held by light, interact only when excited to Rydberg states, and sit in reconfigurable arrays that can be large. Ions interact through shared motion and have fast, well-controlled gates in short chains. The comparison page on this site gives the trade-offs." },
];

const terms: [string, string][] = [
  ["Optical tweezer", "A tightly focused laser beam that traps a single atom at its brightest point."],
  ["Rydberg state", "A state with the outer electron in a very high orbit, which makes the atom large and strongly interacting."],
  ["Rabi frequency Ω", "The rate at which the laser drives the transition between the ground and Rydberg states."],
  ["Interaction V", "The energy shift of the doubly excited state caused by two Rydberg atoms near each other."],
  ["C6 coefficient", "The strength of the van der Waals interaction, V = C6 / R^6. It depends strongly on the Rydberg state."],
  ["Blockade radius", "The distance within which the interaction exceeds the Rabi frequency, so that two atoms cannot both be excited."],
  ["Shared excitation W", "The entangled state in which one of two atoms is excited but it is not known which."],
  ["Controlled-phase gate", "A two-qubit gate that changes the sign of one input state. It is equal to CZ up to single-qubit phases."],
  ["Decay", "Loss of the Rydberg state to other states. It takes the atom out of the qubit space."],
  ["Rearrangement", "Moving atoms between tweezers after imaging to form a defect-free pattern."],
  ["Atom loss", "Disappearance of an atom from its tweezer, which can be seen by imaging."],
  ["Doppler shift", "The change in laser frequency seen by a moving atom."],
];

const myths: [string, string][] = [
  ["Neutral atoms do not interact.", "Ground-state atoms a few micrometres apart barely interact. Rydberg atoms interact strongly, and that is how gates work."],
  ["The Rydberg lifetime is the only limit on the gate.", "In the lab, imperfect blockade is equally important at fast gates, and the larger real errors come from effects the lab leaves out, such as laser noise and motion."],
  ["A bigger array is a bigger computer.", "The number of traps is not the number of working qubits, and loss, loading and error rates matter for what can be computed."],
  ["Blockade means no double excitation at all.", "It means a small probability, falling roughly as 0.5 to 0.6 times (Ω/V)² in the lab."],
  ["Faster is always better for a Rydberg gate.", "Faster gates have less decay and more blockade error, so there is an optimum."],
  ["Analog Rydberg simulators are quantum computers.", "They run one Hamiltonian, and verifying a result means checking against theory or classical methods, which is a different kind of claim from a gate-based computation."],
  ["Atom loss is just another error.", "It can be detected by imaging, which makes it an erasure and changes how it is handled."],
];

const checks = [
  "Is the claimed number the count of tweezers, loaded atoms, or atoms used in the result?",
  "Is the experiment analog or digital, and what was verified?",
  "For gates, what are the Rabi frequency, the interaction, and the gate time?",
  "How was the error measured, and does it include atom loss and readout?",
  "Is the quoted value the best pair or the average across pairs?",
  "How were Doppler shifts and laser phase noise handled, and what temperature were the atoms?",
];

export default function Page() {
  const a = blockadeEvolve(10, Array.from({ length: 1201 }, (_, i) => i * 0.01));
  const maxrr = Math.max(...a.rr);
  const g = czGate({ omegaMHz: 2, vMHz: 50, tauUs: 100 });
  const gd = czGate({ omegaMHz: 2, vMHz: 50, tauUs: 100, detMHz: 0.1 });
  const R = blockadeRadius(500, 2);
  let m = 100; while (loadTail(m, 0.5, 100) < 0.95) m++;
  const ex = [
    { q: "Two blockaded atoms are driven on resonance. At what time is the shared state fullest, in units of 1/Ω?", a: `At π/(√2 Ω) = ${(Math.PI / Math.SQRT2).toFixed(2)} for large V. The lab shows ${(Math.PI / Math.SQRT2).toFixed(2)} for V/Ω of 10 and 30.` },
    { q: "For V/Ω = 10, what is the highest probability of both atoms being excited?", a: `${maxrr.toFixed(4)}, close to 0.5(Ω/V)² = 0.005 within a factor near 1.1.` },
    { q: "How long does the three-pulse gate take at Ω/2π = 2 MHz?", a: `4π/Ω = ${g.gateTimeUs.toFixed(2)} µs. This is this page's arithmetic.` },
    { q: "Predict the decay error for Ω/2π = 2 MHz and τ = 100 µs, then compare with the simulation.", a: `The formula 7π/(4Ωτ) gives ${(7 * Math.PI / (4 * 2 * Math.PI * 2 * 100)).toExponential(2)}. The lab's total error with V/2π = 50 MHz is ${(1 - g.fidelity).toExponential(2)}, of which a part comes from imperfect blockade.` },
    { q: "How much worse is the gate with a 0.1 MHz detuning error?", a: `The error goes from ${(1 - g.fidelity).toExponential(2)} to ${(1 - gd.fidelity).toExponential(2)}, about ${((1 - gd.fidelity) / (1 - g.fidelity)).toFixed(0)} times larger.` },
    { q: "With an example C6/h of 500 GHz·µm⁶ and Ω/2π = 2 MHz, what is the blockade radius, and how many neighbours on a 5 µm lattice does it contain?", a: `${R.toFixed(2)} µm, which contains ${neighboursWithin(5, R)} neighbours (the four nearest and the four diagonal). The interaction at 5 µm is ${pairShiftMHz(500, 5).toFixed(0)} MHz.` },
    { q: "How many tweezers are needed to be 95 percent sure of loading at least 100 atoms at p = 0.5?", a: `${m}, about ${(m / 100).toFixed(1)} times the number of atoms.` },
    { q: "If each atom survives one image with probability 0.995, what is the chance that all 100 survive?", a: `0.995 to the power 100 = ${Math.pow(0.995, 100).toFixed(3)}. This is this page's arithmetic.` },
  ];
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebApplication", name: "Neutral-Atom Qubit Lab", url: `${SITE_URL}/neutral-atom-lab`, applicationCategory: "EducationalApplication", operatingSystem: "Any (web browser)", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, publisher: { "@type": "Organization", name: SITE_NAME } },
      { "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav className="text-xs text-ink-soft mb-4"><Link href="/tools" className="hover:underline">Tools</Link> / Neutral-Atom Qubit Lab</nav>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-3">Neutral-Atom Qubit Lab</h1>
      <p className="text-ink-muted max-w-3xl mb-3 leading-relaxed">
        A neutral-atom quantum computer holds individual atoms in an array of focused laser beams, called optical tweezers. The qubit is a pair of long-lived ground-state levels. The atoms barely interact while they sit there, which keeps the qubits quiet, and a laser can lift an atom into a Rydberg state, a hugely swollen state in which it interacts strongly with its neighbours. That switchable interaction is how two atoms are entangled.
      </p>
      <p className="text-ink-muted max-w-3xl mb-3 leading-relaxed">
        This lab lets you handle the central mechanism. You can watch two atoms under the Rydberg blockade oscillate at the square root of 2 times the single-atom rate, run the three-pulse controlled-phase gate and see what decay, imperfect blockade, amplitude and detuning errors do to it, find the Rabi frequency that balances the two main errors, and do the arithmetic of blockade radius, tweezer loading and atom loss that decides how large an array must be.
      </p>
      <p className="text-ink-muted max-w-3xl mb-3 leading-relaxed">
        What it cannot show is a machine. It treats two atoms in a simple model, with no laser noise, no atomic motion beyond a static detuning, no addressing crosstalk and no many-atom dynamics. Interaction strengths and lifetimes are sliders with example values, and the lab quotes no device numbers. For those, use the hardware pages and the manufacturers&apos; own documents.
      </p>
      <p className="text-xs text-ink-soft mb-8">Reviewed {NEUTRAL_REVIEWED}. New to this? Open the first tab and compare V/Ω = 0 with 10, then go to the gate tab and raise the Rabi frequency while watching the two error terms.</p>

      <NeutralAtomLab />

      <section className="mt-12 grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">A five-minute path</h2>
          <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>Blockade tab: set V/Ω to 0 and watch both atoms get excited. Raise it to 10 and see the shared state fill at 2.22/Ω while the doubly excited state stays near zero.</li>
            <li>Gate tab: keep the defaults and read the error and its two parts, decay and imperfect blockade. Raise the Rabi frequency to 10 MHz and watch which part grows.</li>
            <li>Add a detuning error of 0.1 MHz and see how much worse a slow gate becomes. Then try a fast one.</li>
            <li>Speed tab: move V and read the best Rabi frequency and the minimum error.</li>
            <li>Arrays tab: set 100 atoms needed and read how many tweezers give a 95 percent chance. Lower the survival probability to see loss compound.</li>
            <li>Read the guide on error sources to see everything the lab leaves out.</li>
          </ol>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">What the lab does and does not do</h2>
          <ul className="list-disc pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>The gate model has two atoms with states 0, 1 and a Rydberg state, a shifted doubly excited state, decay as loss, a Rabi amplitude error and a static detuning error. It matches an independent nine-level SciPy calculation to nine digits.</li>
            <li>The blockade tab uses the three-state symmetric subspace and matches a four-level SciPy calculation.</li>
            <li>Decay is modelled as loss out of the model space. Decay into other Rydberg states, blackbody effects and intermediate-state scattering are not modelled.</li>
            <li>Atomic motion, laser phase noise, addressing crosstalk and the geometry dependence of the interaction are not modelled.</li>
            <li>C6 and the lifetime are example values, and no real state is described.</li>
            <li>The arrays tab assumes independent traps with one loading probability and independent atom survival.</li>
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
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Six questions to ask of any neutral-atom performance claim</h2>
        <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">{checks.map((q) => <li key={q}>{q}</li>)}</ol>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-2">Reference tables</h2>
        <p className="text-sm text-ink-muted max-w-3xl mb-3">Computed by the same code as the lab, so they agree with it. Interaction strengths, lifetimes and loading probabilities are example values.</p>
        <div className="space-y-6"><BlockadeTable /><GateTable /><TradeoffTable /><ArrayTable /></div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-4">Eight guides</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {guides.map((g2) => (
            <Link key={g2.slug} href={`/neutral-atom-lab/${g2.slug}`} className="rounded-xl border border-line bg-surface p-4 hover:border-quantum">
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
          <li><Link href="/dictionary/neutral-atom-qubit" className="text-quantum hover:underline">Dictionary: neutral-atom qubit</Link></li>
          <li><Link href="/dictionary/rydberg-state" className="text-quantum hover:underline">Dictionary: Rydberg state</Link></li>
          <li><Link href="/dictionary/optical-tweezers" className="text-quantum hover:underline">Dictionary: optical tweezers</Link></li>
          <li><Link href="/calculators/rydberg-blockade-radius-calculator" className="text-quantum hover:underline">Calculator: Rydberg blockade radius</Link></li>
          <li><Link href="/research/jaksch-fast-gates-neutral-atoms-2000" className="text-quantum hover:underline">Research: Jaksch et al., 2000</Link></li>
          <li><Link href="/research/endres-atom-by-atom-assembly-2016" className="text-quantum hover:underline">Research: Endres et al., 2016</Link></li>
          <li><Link href="/research/ebadi-256-atom-quantum-simulator-2021" className="text-quantum hover:underline">Research: Ebadi et al., 2021</Link></li>
          <li><Link href="/research/bluvstein-logical-quantum-processor-2023" className="text-quantum hover:underline">Research: Bluvstein et al., 2023</Link></li>
          <li><Link href="/hardware/quera-aquila" className="text-quantum hover:underline">Hardware: QuEra Aquila</Link></li>
          <li><Link href="/hardware/pasqal-fresnel" className="text-quantum hover:underline">Hardware: Pasqal Fresnel</Link></li>
          <li><Link href="/future/neutral-atom-quantum-computing-future" className="text-quantum hover:underline">Future: neutral-atom quantum computing</Link></li>
          <li><Link href="/trapped-ion-lab" className="text-quantum hover:underline">Trapped-Ion Qubit Lab</Link></li>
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
