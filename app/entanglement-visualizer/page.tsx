import Link from "next/link";
import EntangleLab from "@/components/EntangleLab";
import { StatesTable, WernerTable, StrategiesTable, AnglesTable, MarginalsTable, ThreeTable } from "@/components/EntangleTables";
import { guides, references, ENTANGLE_REVIEWED } from "@/lib/content/entangleGuides";
import { baseState, depolarise, concurrence, maxChsh, corr, TRIS, reducedPair } from "@/lib/quantum/entangle";
import { SITE_URL, SITE_NAME } from "@/lib/siteInfo";
import { LabGuideContents, InlineLabGuides } from "@/components/labs/InlineLabGuides";
import { ReferenceList } from "@/components/guide/GuideBlocks";

export const metadata = {
  title: "Entanglement Lab: Bell Tests, CHSH Game, GHZ vs W and Noise",
  description:
    "Explore quantum entanglement with an exact simulator: measure Bell pairs at any angle, run a CHSH Bell test, play the CHSH game, add noise, and compare GHZ and W states. A ten-part guide on the page, checked against Qiskit, with twelve opened sources.",
  alternates: { canonical: "/entanglement-visualizer" },
};

const faq = [
  { q: "What is quantum entanglement?", a: "A state of two or more qubits that cannot be written as a separate state for each qubit. In a Bell pair the whole is perfectly known while each qubit alone looks completely random." },
  { q: "Can entanglement send messages faster than light?", a: "No. Each person’s own results are random and do not depend on the other’s choices. The correlation appears only when the two lists are compared by ordinary means." },
  { q: "Is entanglement just a correlation, like a pair of gloves?", a: "A gloves-type correlation matches in one measurement basis. Entangled qubits match in every basis at once, which no pre-packed values can do. A Bell test makes that difference measurable." },
  { q: "What does the CHSH number mean?", a: "S combines four correlations. Any model with fixed local values gives |S| ≤ 2. Quantum mechanics allows up to 2√2, and experiments have measured values above 2." },
  { q: "Why does a noisy Bell pair sometimes fail the CHSH test?", a: "A CHSH test is sufficient but not necessary. A Bell pair mixed with random noise is entangled while v > 1/3 but exceeds 2 only for v > 1/√2." },
  { q: "What is the difference between GHZ and W states?", a: "GHZ loses all pairwise entanglement if one qubit is lost, but a plus/minus measurement of one qubit leaves a Bell pair. W keeps pairwise entanglement after losing a qubit." },
  { q: "Is the lab a real quantum computer?", a: "It is an exact calculation using density matrices, and every number on the page agrees with Qiskit’s own functions. The sampling uses a seeded pseudo-random generator, and the noise models are simple teaching models." },
  { q: "How do the numbers get calculated?", a: "Correlations come from the expectation of measurement operators. Concurrence uses Wootters’ formula. The largest CHSH value uses the Horodecki criterion." },
  { q: "Does the lab use real experimental data?", a: "No. It shows what quantum theory predicts for the states you choose. Real experiments add noise, loss and statistical error." },
  { q: "Where can I build an entangled pair gate by gate?", a: "In the Circuit Builder, open the Bell state and GHZ examples." },
];

const pc = (x: number) => (x * 100).toFixed(1);

export default function Page() {
  const bell = baseState("phi+");
  const e1 = corr(bell, 0, Math.PI / 4);
  const e2 = corr(baseState("psi-"), 0.4, 0.4);
  const w = depolarise(bell, 0.5);
  const part = baseState("partial", Math.PI / 12);
  const W = TRIS[1].amps;
  const exercises = [
    { q: "A Bell pair Φ+: Alice measures at 0° and Bob at 45°. What is the correlation E?", a: `E = cos 45° = ${e1.toFixed(3)}. They agree about ${pc((1 + e1) / 2)}% of the time.` },
    { q: "The singlet state, both measuring at the same angle: what is E?", a: `E = ${e2.toFixed(3)}. They always get opposite results, whatever angle they share.` },
    { q: "A Bell pair mixed with noise at visibility v = 0.5: is it entangled, and can CHSH show it?", a: `Concurrence ${concurrence(w).toFixed(3)}, so it is entangled. The largest CHSH is ${maxChsh(w).toFixed(3)}, below 2, so no CHSH test can show it.` },
    { q: "The partly entangled state cos 15°|00⟩ + sin 15°|11⟩: concurrence and largest CHSH?", a: `Concurrence ${concurrence(part).toFixed(3)} (sin 30°). Largest CHSH ${maxChsh(part).toFixed(3)}, above 2, so it can still violate the bound.` },
    { q: "Lose one qubit of a W state. How entangled are the other two?", a: `Concurrence ${concurrence(reducedPair(W, 2)).toFixed(3)} (2/3). For GHZ the answer is 0.` },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: "Entanglement Lab",
        url: `${SITE_URL}/entanglement-visualizer`,
        applicationCategory: "EducationalApplication",
        operatingSystem: "Any (web browser)",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        publisher: { "@type": "Organization", name: SITE_NAME },
      },
      { "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav className="text-xs text-ink-soft mb-4"><Link href="/tools" className="hover:underline">Tools</Link> / Entanglement Lab</nav>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-3">Entanglement Lab</h1>
      <p className="text-ink-muted max-w-3xl mb-2 leading-relaxed">
        Pick a state, choose how Alice and Bob measure, and see what quantum theory predicts. Measure Bell pairs at any angle, run a CHSH Bell test, play the CHSH game against the classical limit, add noise to watch entanglement fade, and compare three-qubit GHZ and W states. Everything is calculated exactly in your browser.
      </p>
      <p className="text-xs text-ink-soft mb-8">Reviewed {ENTANGLE_REVIEWED}. Start with the Measure tab, then try the Bell test.</p>

      <EntangleLab />

      <section className="mt-12 grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">A five-minute path</h2>
          <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>Measure tab, state Φ+, both angles 0°. They always agree. Alice alone sees a fair coin.</li>
            <li>Switch to “Classical mix”. Same result at 0°. Now set both angles to 90°: the Bell pair still agrees, the mix does not.</li>
            <li>Bell test tab: choose Φ+ and the textbook settings. S = 2.83, above the classical limit of 2.</li>
            <li>CHSH game tab: play the quantum strategy and watch the win rate land above 75 percent.</li>
            <li>Add depolarising noise and find the visibility where the violation disappears, then where the entanglement does.</li>
            <li>Three qubits tab: compare what survives when you lose or measure a qubit of GHZ and W.</li>
          </ol>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">What the lab does and does not do</h2>
          <ul className="list-disc pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>It computes what quantum theory predicts for ideal measurements in the X–Z plane, using the full density matrix.</li>
            <li>The noise models are simple. Depolarising noise mixes in randomness; dephasing removes phase on one qubit. Real devices combine many effects.</li>
            <li>Random sampling uses a seeded pseudo-random generator, so the same seed repeats the same run.</li>
            <li>It does not model loopholes, detector efficiency or timing, which real Bell tests have to handle carefully.</li>
          </ul>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-2">The states at a glance</h2>
        <p className="text-sm text-ink-muted max-w-3xl mb-2">Computed by the same engine as the lab.</p>
        <div className="grid lg:grid-cols-2 gap-6">
          <StatesTable />
          <WernerTable />
        </div>
      </section>

      <section id="guide" className="mt-12">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-2">The guide: from a definition to Bell tests and three-qubit states</h2>
        <p className="text-sm text-ink-muted max-w-3xl mb-4 leading-relaxed">Ten parts, in order. The first defines entanglement, the second separates it from ordinary correlation, and the third and fourth cover Bell’s theorem, the CHSH test and the CHSH game. The fifth explains why no message travels faster than light, the sixth covers GHZ, W and monogamy, the seventh how entanglement is measured and lost to noise, and the eighth how it is made and used. The ninth checks every number against Qiskit, and the tenth says what each source reports. The tables are computed in your browser by the same code as the lab.</p>
        <LabGuideContents guides={guides} />
        <InlineLabGuides guides={guides} labPath="/entanglement-visualizer" tables={{ states: <StatesTable />, werner: <WernerTable />, strategies: <StrategiesTable />, angles: <AnglesTable />, marginals: <MarginalsTable />, three: <ThreeTable /> }} />
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Predict, then check</h2>
        <div className="space-y-2">
          {exercises.map((x) => (
            <details key={x.q} className="rounded-xl border border-line bg-surface p-4">
              <summary className="cursor-pointer text-sm text-ink">{x.q}</summary>
              <p className="text-sm text-ink-muted mt-2 font-mono">{x.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mt-10 grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">Common misunderstandings</h2>
          <ul className="list-disc pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>“Entangled particles talk to each other.” Nothing is sent, and neither side can use the link to signal.</li>
            <li>“It is just like a pair of gloves.” Gloves match in one basis only. Bell tests use several.</li>
            <li>“Entanglement needs distance.” It does not; it is a property of the joint state.</li>
            <li>“More entanglement is always better.” It depends on the task.</li>
            <li>“If a Bell test fails, the state is not entangled.” Some entangled states never violate CHSH.</li>
          </ul>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">Related on QuantumAtlas</h2>
          <ul className="space-y-2 text-sm">
            <li><Link href="/learn/entanglement" className="text-quantum hover:underline">Lesson: entanglement</Link></li>
            <li><Link href="/learn/entanglement-visual" className="text-quantum hover:underline">Entanglement, visually</Link></li>
            <li><Link href="/dictionary/bell-state" className="text-quantum hover:underline">Dictionary: Bell state</Link></li>
            <li><Link href="/people/john-bell" className="text-quantum hover:underline">John Bell</Link></li>
            <li><Link href="/circuit-builder/examples#bell-state" className="text-quantum hover:underline">Build a Bell state gate by gate</Link></li>
            <li><Link href="/circuit-builder/examples#ghz-state" className="text-quantum hover:underline">Build a GHZ state</Link></li>
            <li><Link href="/learn/quantum-teleportation-lesson" className="text-quantum hover:underline">Teleportation lesson</Link></li>
            <li><Link href="/calculators/chsh-bell-test-calculator" className="text-quantum hover:underline">CHSH calculator</Link></li>
          </ul>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-4">Frequently asked questions</h2>
        <div className="space-y-4">
          {faq.map((f) => (
            <div key={f.q}>
              <h3 className="text-sm font-semibold text-ink mb-1">{f.q}</h3>
              <p className="text-sm text-ink-muted leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Sources and further reading</h2>
        <ReferenceList refs={references} />
      </section>
    </div>
  );
                  }
