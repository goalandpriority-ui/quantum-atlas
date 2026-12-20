import Link from "next/link";
import BlochLab from "@/components/BlochLab";
import { NamedTable, GatesTable, RyTable, BasisTable, OrderTable, PuzzlesTable } from "@/components/BlochTables";
import { guides, references, BLOCH_REVIEWED } from "@/lib/content/blochGuides";
import { applyGate, probPlus, shortest, CHALLENGES } from "@/lib/quantum/bloch";
import { SITE_URL, SITE_NAME } from "@/lib/siteInfo";
import { LabGuideContents, InlineLabGuides } from "@/components/labs/InlineLabGuides";
import { ReferenceList } from "@/components/guide/GuideBlocks";

export const metadata = {
  title: "Bloch Sphere Simulator: Visualise Qubit States, Gates and Measurement",
  description:
    "An interactive Bloch sphere. Apply gates and watch them rotate the qubit, set any state by angle, measure in the X, Y and Z bases, solve gate puzzles, and test whether gate order matters. A ten-part guide on the page, checked against Qiskit, with seven opened sources.",
  alternates: { canonical: "/bloch-sphere" },
};

const faq = [
  { q: "What is the Bloch sphere?", a: "A way to draw every pure state of one qubit as a point on the surface of a sphere. The north pole is |0⟩, the south pole is |1⟩, and the equator holds the equal superpositions." },
  { q: "How do gates act on the Bloch sphere?", a: "Every single-qubit gate is a rotation about some axis. X, Y and Z are half-turns about their axes, S and T are quarter and eighth turns about z, and H is a half-turn about the axis between x and z." },
  { q: "What does the height of the point mean?", a: "It sets the odds of reading 0 or 1: P(0) = (1 + z)/2. Longitude, the angle around the equator, is the relative phase, and it does not change those odds." },
  { q: "Why are there θ/2 in the formulas?", a: "Opposite poles are 180 degrees apart on the sphere, but |0⟩ and |1⟩ are only 90 degrees apart as state vectors. Sphere angles are double state-vector angles." },
  { q: "Can I show two qubits on a Bloch sphere?", a: "Not fully. Two spheres can only show product states. Entangled qubits need more numbers than two spheres hold." },
  { q: "What do points inside the sphere mean?", a: "Mixed states: a qubit with noise, or one that is entangled with something else. This lab shows pure states only." },
  { q: "Is the simulation exact?", a: "Yes. Each gate is applied as an exact rotation, and every gate image, measurement odd and puzzle solution on the page agrees with Qiskit’s matrix calculation to about 10⁻¹⁵. The random sampling in the Measure tab uses a seeded generator." },
  { q: "Why does the measured count differ from the exact odds?", a: "Because each measurement is random. With N copies the counts wobble by about √(p(1−p)/N), as real hardware does." },
  { q: "What are the challenges?", a: "Puzzles where you reach a target state with the fewest gates. The par values come from an exhaustive search." },
  { q: "Where can I build whole circuits?", a: "In the Circuit Builder, whose Qubits tab shows a Bloch vector for each qubit." },
];

export default function Page() {
  const hz = applyGate(applyGate(applyGate([0.3, 0.5, Math.sqrt(1 - 0.34)], "H"), "Z"), "H");
  const x = applyGate([0.3, 0.5, Math.sqrt(1 - 0.34)], "X");
  const ph = applyGate(applyGate([0, 0, 1], "H"), "T");
  const exercises = [
    { q: "Where does H send |0⟩, and what are the odds of reading 0 afterwards?", a: "To |+⟩ on the equator at (1, 0, 0). P(0) = 50%." },
    { q: "Does H then Z then H give the same result as X? Check with a random state.", a: `Yes: H, Z, H gives (${hz.map((v) => v.toFixed(3)).join(", ")}), and X gives (${x.map((v) => v.toFixed(3)).join(", ")}).` },
    { q: "T acts on |+⟩. How far does the vector move, and what are the odds of 0 in the X basis?", a: `It rotates 45° about z to (${ph.map((v) => v.toFixed(3)).join(", ")}). The X-basis odds of + are ${(probPlus(ph, "X") * 100).toFixed(1)}%, because the x component fell to cos 45°.` },
    { q: "How many gates do you need to reach |−i⟩ from |0⟩ with H, S, S†, T, T†, X, Y, Z?", a: `${(shortest([0, 0, 1], CHALLENGES[4].target, 8) ?? []).length} gates, for example H then S†.` },
    { q: "A qubit sits at θ = 60° with any φ. What are the odds of reading 1?", a: `P(1) = sin²(30°) = 25%. The longitude φ does not change the standard-basis odds.` },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: "Bloch Sphere Lab",
        url: `${SITE_URL}/bloch-sphere`,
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
      <nav className="text-xs text-ink-soft mb-4"><Link href="/tools" className="hover:underline">Tools</Link> / Bloch Sphere Lab</nav>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-3">Bloch Sphere Lab</h1>
      <p className="text-ink-muted max-w-3xl mb-2 leading-relaxed">
        See a qubit as a point on a sphere. Apply gates and watch them rotate the state, set any state by its two angles, measure along the X, Y and Z axes, solve gate puzzles with the fewest moves, and test whether the order of two gates matters. Drag to turn the sphere. Everything runs in your browser.
      </p>
      <p className="text-xs text-ink-soft mb-8">Reviewed {BLOCH_REVIEWED}. New to this? Start with the Gates tab and click H, then T.</p>

      <BlochLab />

      <section className="mt-12 grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">A five-minute path</h2>
          <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>Gates tab: click H. The vector swings from the north pole to the equator. Read P(0) and P(1): 50 percent each.</li>
            <li>Click T, then T again, then T again. Each moves the vector 45° around the equator. Four of them make a half-turn, which is a Z gate.</li>
            <li>Click H once more and read the new height. The gate turned a phase difference into a probability difference.</li>
            <li>Measure tab: choose the X basis and see how the odds changed. Measure once and watch the vector jump to an axis.</li>
            <li>Challenges tab: reach |+i⟩ in two gates, then try the longer puzzles.</li>
            <li>Does order matter? tab: compare H then T with T then H.</li>
          </ol>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">What the lab does and does not do</h2>
          <ul className="list-disc pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>It shows one qubit in a pure state, with perfect gates. Every gate is applied as an exact rotation.</li>
            <li>It ignores global phase, which cannot be observed. The amplitude line fixes it so the |0⟩ amplitude is real and not negative.</li>
            <li>It does not show noise. Real qubits drift inside the ball. See the guide on mixed states.</li>
            <li>For circuits with several qubits, use the Circuit Builder.</li>
          </ul>
        </div>
      </section>

      <section id="guide" className="mt-12">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-2">The guide: one qubit, drawn as a point on a sphere</h2>
        <p className="text-sm text-ink-muted max-w-3xl mb-4 leading-relaxed">Ten parts, in order. The first explains why one qubit is one point, the second how to read probability and phase from it, and the third and fourth how gates rotate it. The fifth covers measurement, the sixth why gate order matters, and the seventh what the sphere cannot show. The eighth solves the lab’s puzzles, the ninth checks every number against Qiskit, and the tenth says what each source reports. The tables are computed in your browser by the same code as the lab.</p>
        <LabGuideContents guides={guides} />
        <InlineLabGuides guides={guides} labPath="/bloch-sphere" tables={{ named: <NamedTable />, gates: <GatesTable />, ry: <RyTable />, basis: <BasisTable />, order: <OrderTable />, puzzles: <PuzzlesTable /> }} />
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Predict, then check</h2>
        <div className="space-y-2">
          {exercises.map((e) => (
            <details key={e.q} className="rounded-xl border border-line bg-surface p-4">
              <summary className="cursor-pointer text-sm text-ink">{e.q}</summary>
              <p className="text-sm text-ink-muted mt-2 font-mono">{e.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mt-10 rounded-2xl border border-line bg-surface p-6">
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Related on QuantumAtlas</h2>
        <ul className="grid sm:grid-cols-2 gap-2 text-sm">
          <li><Link href="/learn/what-is-a-qubit" className="text-quantum hover:underline">Lesson: what is a qubit</Link></li>
          <li><Link href="/learn/the-math-of-a-qubit" className="text-quantum hover:underline">Lesson: the maths of a qubit</Link></li>
          <li><Link href="/learn/superposition-visual" className="text-quantum hover:underline">Superposition, visually</Link></li>
          <li><Link href="/circuit-builder" className="text-quantum hover:underline">Circuit Builder</Link></li>
          <li><Link href="/entanglement-visualizer" className="text-quantum hover:underline">Entanglement Lab</Link></li>
          <li><Link href="/circuit-builder/gates" className="text-quantum hover:underline">Gate reference</Link></li>
          <li><Link href="/dictionary/bloch-sphere" className="text-quantum hover:underline">Dictionary: Bloch sphere</Link></li>
          <li><Link href="/grovers-builder" className="text-quantum hover:underline">Grover’s Algorithm Lab</Link></li>
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-4">Frequently asked questions</h2>
        <div className="space-y-4">
          {faq.map((f) => (
            <div key={f.q}><h3 className="text-sm font-semibold text-ink mb-1">{f.q}</h3><p className="text-sm text-ink-muted leading-relaxed">{f.a}</p></div>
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
