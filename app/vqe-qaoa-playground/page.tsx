import Link from "next/link";
import VariationalLab from "@/components/VariationalLab";
import { QaoaTable, VqeTable, ParamsTable, MemoryTable } from "@/components/VariationalTables";
import { InlineLabGuides, LabGuideContents } from "@/components/labs/InlineLabGuides";
import { ReferenceList } from "@/components/guide/GuideBlocks";
import { guides, references, VARIATIONAL_REVIEWED } from "@/lib/content/variationalGuides";
import { GRAPHS, maxCut, expectedCut, optimiseQaoa, exactGround, numParams } from "@/lib/quantum/variational";
import { SITE_URL, SITE_NAME } from "@/lib/siteInfo";

export const metadata = {
  title: "VQE and QAOA Playground: Train a Quantum Circuit Yourself",
  description:
    "Solve MaxCut with QAOA on seven small graphs and find ground-state energies with VQE on spin chains. Drag the angles, see the cost landscape, run the optimiser, and compare with exact answers. The full guide, Python checks and sources are on this page.",
  alternates: { canonical: "/vqe-qaoa-playground" },
};

const faq = [
  { q: "What does this playground do?", a: "It runs two variational algorithms on small problems: QAOA for the MaxCut problem on seven graphs, and VQE for the ground-state energy of two spin chains. All results are exact statevector simulations." },
  { q: "Is this running on a real quantum computer?", a: "No. It simulates up to six qubits in your browser, with no hardware noise." },
  { q: "What is MaxCut?", a: "Colour the nodes of a graph with two colours so that as many edges as possible join nodes of different colours." },
  { q: "What does the approximation ratio mean?", a: "The expected cut found by QAOA divided by the true maximum cut, which the lab finds by checking every colouring." },
  { q: "Why does the energy never go below the exact value?", a: "Because of the variational principle: no state has lower average energy than the ground state." },
  { q: "Why do different random starts give different answers?", a: "The cost landscape has several valleys and the optimiser stops in the one it starts near." },
  { q: "Why is there no molecule in the lab?", a: "A molecular Hamiltonian needs coefficients from a chemistry package for a specific geometry and basis, so the lab uses two spin chains whose exact energies can be checked directly. The first VQE experiment, by Peruzzo et al. in 2014, used the He–H+ molecule on a two-qubit photonic chip." },
  { q: "Does this show a quantum advantage?", a: "No. Every problem here is trivial for a classical computer, and the lab makes no advantage claim. For MaxCut, the classical Goemans and Williamson algorithm guarantees 0.87856 of the best cut on every graph." },
  { q: "What is the parameter-shift rule?", a: "A way to get the exact gradient of a circuit’s cost from two extra runs per parameter. See the gradients guide." },
  { q: "How should I cite results from this page?", a: "Cite the original papers listed under References, not the lab output. The Python part of the guide shows how to reproduce the lab’s numbers yourself." },
  { q: "Does QAOA match the original paper’s numbers?", a: "For the hexagon, a six-node ring, the lab finds ratios of 0.750 at p = 1 and 0.833 at p = 2, the 3/4 and 5/6 that Farhi et al. report for rings." },
];

export default function Page() {
  const hex = GRAPHS.find((g) => g.id === "ring6")!;
  const sq = GRAPHS.find((g) => g.id === "square")!;
  const tri = GRAPHS.find((g) => g.id === "triangle")!;
  const hexMax = maxCut(hex).best;
  const hexP = [1, 2, 3].map((p) => optimiseQaoa(hex, p, 3, 6).value);
  const exercises = [
    { q: "Pick any graph and set γ = 0. What is the expected cut?", a: "Half the number of edges, because the state is still the uniform superposition. For the triangle that is " + (expectedCut(tri, [0], [0.5])).toFixed(1) + "." },
    { q: "What is the largest cut of the square (4-cycle)?", a: `${maxCut(sq).best} edges: colour the nodes alternately.` },
    { q: "What is the largest cut of the triangle?", a: `${maxCut(tri).best} of 3 edges, because an odd cycle cannot be coloured with two colours without a clash.` },
    { q: "For the hexagon, what is the best approximation ratio found with p = 1, 2 and 3?", a: hexP.map((v) => (v / hexMax).toFixed(3)).join(", ") + "." },
    { q: "How many parameters does a 4-qubit VQE circuit with 3 layers have?", a: `${numParams(4, 3)}. The exact ground energy of the 4-qubit Heisenberg chain is ${exactGround("heis", 4, 1).toFixed(4)}.` },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: "VQE and QAOA Playground",
        url: `${SITE_URL}/vqe-qaoa-playground`,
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
      <nav className="text-xs text-ink-soft mb-4"><Link href="/tools" className="hover:underline">Tools</Link> / VQE and QAOA Playground</nav>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-3">VQE and QAOA Playground</h1>
      <p className="text-ink-muted max-w-3xl mb-2 leading-relaxed">
        Train a quantum circuit yourself. Tune the angles of QAOA on small MaxCut graphs, watch the cost landscape, then run VQE on spin chains and compare with the exact answer.
      </p>
      <p className="text-xs text-ink-soft mb-8">Reviewed {VARIATIONAL_REVIEWED}. New to this? Choose the hexagon, press Optimise at p = 1, then p = 3.</p>

      <VariationalLab />

      <section className="mt-12 grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">A five-minute path</h2>
          <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>QAOA tab: choose the hexagon and drag γ and β. Watch the circle on the landscape move.</li>
            <li>Press Optimise and note the approximation ratio. Raise p to 2 and 3 and press it again.</li>
            <li>Choose the triangle and see why no layer count can cut all three edges.</li>
            <li>VQE tab: set 2 qubits and 0 layers, then add layers and compare with the dashed exact line.</li>
            <li>Press “New random start” a few times on the 4-qubit Heisenberg chain and see different endpoints.</li>
            <li>Layers vs accuracy tab: run the comparison and read the table.</li>
          </ol>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">What the playground does and does not do</h2>
          <ul className="list-disc pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>It simulates exactly, up to 6 qubits for QAOA and 4 for VQE.</li>
            <li>It has no hardware noise. The sampling box shows shot noise for QAOA only.</li>
            <li>The VQE models are an Ising and a Heisenberg chain, not molecules.</li>
            <li>It does not claim that either algorithm beats classical methods.</li>
          </ul>
        </div>
      </section>

      <section id="guide" className="mt-12 scroll-mt-24">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-2">The guide to variational quantum algorithms</h2>
        <p className="text-sm text-ink-muted max-w-3xl mb-6 leading-relaxed">
          Read in order for a full course, or jump to a part. The tables are computed by the same code as the lab, the Python part repeats the main numbers with independent code, and the papers part gives what the original authors and later experiments report.
        </p>
        <LabGuideContents guides={guides} />
        <InlineLabGuides
          guides={guides}
          labPath="/vqe-qaoa-playground"
          tables={{
            qaoa: <QaoaTable />,
            vqe: <VqeTable />,
            params: <ParamsTable />,
            memory: <MemoryTable />,
          }}
        />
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
          <li><Link href="/algorithms/qaoa" className="text-quantum hover:underline">Algorithm: QAOA</Link></li>
          <li><Link href="/algorithms/vqe" className="text-quantum hover:underline">Algorithm: VQE</Link></li>
          <li><Link href="/dictionary/variational-quantum-algorithm" className="text-quantum hover:underline">Dictionary: variational quantum algorithm</Link></li>
          <li><Link href="/dictionary/ansatz" className="text-quantum hover:underline">Dictionary: ansatz</Link></li>
          <li><Link href="/quantum-noise-lab" className="text-quantum hover:underline">Noise and Decoherence Lab</Link></li>
          <li><Link href="/grovers-builder" className="text-quantum hover:underline">Grover’s Algorithm Lab</Link></li>
          <li><Link href="/learn/quantum-simulation-deep-dive" className="text-quantum hover:underline">Lesson: quantum simulation</Link></li>
          <li><Link href="/learn/quantum-algorithms" className="text-quantum hover:underline">Lesson: quantum algorithms</Link></li>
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

      <ReferenceList refs={references} />
    </div>
  );
      }
