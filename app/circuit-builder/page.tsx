import Link from "next/link";
import CircuitBuilder from "@/components/CircuitBuilder";
import { examples } from "@/lib/content/circuitLibrary";
import { gates } from "@/lib/content/gates";
import { SITE_URL, SITE_NAME } from "@/lib/siteInfo";

export const metadata = {
  title: "Quantum Circuit Builder: Free Online Simulator with Bloch Spheres, Shots and Qiskit Export | QuantumAtlas",
  description:
    "Build and simulate quantum circuits with up to 5 qubits in your browser. See probabilities, phases, per-qubit Bloch vectors, noisy shot histograms, and export to Qiskit or OpenQASM. Includes 13 worked examples and 11 challenges.",
  alternates: { canonical: "/circuit-builder" },
};

const faq = [
  { q: "Is this a real quantum computer?", a: "No. It is an ideal classical simulator that stores the full state of up to 5 qubits and applies each gate exactly. The optional noise slider adds a simple random-error model for teaching, not a model of any specific device." },
  { q: "Why only 5 qubits?", a: "A simulator stores 2^n amplitudes, so memory doubles with every qubit. Five qubits keeps the page fast on any phone and keeps the circuit readable. The same idea explains why classical simulation of 50 or more qubits becomes very hard." },
  { q: "Why does my Qiskit output look reversed?", a: "This builder writes qubit 0 as the leftmost bit, for example |q0 q1 q2⟩. Qiskit prints qubit 0 as the rightmost bit. The circuit is the same; reverse the bitstring to compare." },
  { q: "Why does my circuit give 100% on one state when I expected a mix?", a: "An ideal simulator shows the exact result. A circuit that creates a single definite outcome, such as Grover on four items, really does give one answer with certainty. Use the noise sliders to see how real hardware would blur it." },
  { q: "Can I share a circuit?", a: "Yes. The Copy share link button stores the circuit inside the URL. Nothing is sent to a server, and anyone opening the link sees the same circuit." },
  { q: "Is my circuit saved anywhere?", a: "No. Circuits live only in the page. Your solved-challenge marks are kept in your browser’s local storage if it allows that, and are never uploaded." },
  { q: "Can I run it on real hardware?", a: "Export the Qiskit or OpenQASM code, then run it on a provider’s free tier. Real devices add noise and require a compile step. See the guide on moving from simulator to real hardware." },
];

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: "Quantum Circuit Builder",
        url: `${SITE_URL}/circuit-builder`,
        applicationCategory: "EducationalApplication",
        operatingSystem: "Any (web browser)",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        publisher: { "@type": "Organization", name: SITE_NAME },
      },
      {
        "@type": "FAQPage",
        mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav className="text-xs text-ink-soft mb-4"><Link href="/tools" className="hover:underline">Tools</Link> / Circuit Builder</nav>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-3">Quantum Circuit Builder</h1>
      <p className="text-ink-muted max-w-3xl mb-8 leading-relaxed">
        Drag gates onto up to five qubits, step through the circuit one column at a time, and watch the state vector, per-qubit Bloch vectors and measurement statistics update live. When you are done, export the circuit to Qiskit or OpenQASM, or send a link to a friend. It runs entirely in your browser.
      </p>

      <CircuitBuilder />

      <section className="mt-12 grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">How to use it</h2>
          <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>Pick a gate from the palette. Rotations and controlled-phase use the angle menu that appears.</li>
            <li>Click a cell to place a one-qubit gate. For CNOT, CZ, CP, SWAP and CCX, click the qubits one after another in the same column: control first, target last.</li>
            <li>Click the |0⟩ or |1⟩ box at the left of a wire to change that qubit’s starting value.</li>
            <li>Use the step slider to see the state part-way through. A dashed line marks where you are.</li>
            <li>Right-click a gate, or use the Erase tool, to remove it. Undo and Redo keep your last 50 changes.</li>
            <li>Open the Shots tab to sample the circuit many times, with optional gate and readout error.</li>
          </ol>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">Reading the results</h2>
          <ul className="list-disc pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li><span className="text-ink">Probabilities</span> are the squared sizes of the amplitudes. They are what a measurement would return on average.</li>
            <li><span className="text-ink">State vector</span> lists each amplitude and its phase. Phase is invisible in probabilities, but it drives interference.</li>
            <li><span className="text-ink">Qubits</span> shows one Bloch vector per qubit. A vector shorter than length 1 means that qubit is entangled with others.</li>
            <li><span className="text-ink">Shots</span> mimics running the circuit many times on a device. With few shots the bars look uneven, as they would on real hardware.</li>
            <li><span className="text-ink">Code</span> gives matching Qiskit and OpenQASM 2.0 source.</li>
          </ul>
        </div>
      </section>

      <section className="mt-8 rounded-2xl border border-quantum bg-quantum-50 p-6">
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Qubit order: read this once</h2>
        <p className="text-sm text-ink-muted leading-relaxed mb-2">
          This page writes basis states as |q0 q1 q2⟩, so q0 is the leftmost bit and the top wire. Qiskit writes the same state as |q2 q1 q0⟩ and prints q0 on the right. If you copy a circuit into Qiskit and the counts look reversed, the circuit is right and only the printing order differs. Reverse each bitstring to compare.
        </p>
      </section>

      <section className="mt-8 grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">What the simulator does and does not do</h2>
          <ul className="list-disc pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>It is exact for ideal gates: it multiplies the full state by each gate’s matrix.</li>
            <li>Noise in the Shots tab is a simple model: after each gate, each touched qubit has a chance of a random X, Y or Z error, and each read bit has a chance of flipping. Real devices have more complicated noise, such as crosstalk, leakage and drift.</li>
            <li>Measurement gates choose which qubits are read at the end. The simulator does not do mid-circuit measurement with classical control, so teleportation is written with the deferred-measurement form.</li>
            <li>It is limited to 5 qubits and 16 steps. It is a teaching tool and not a replacement for Qiskit Aer, Cirq or similar packages.</li>
          </ul>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">Where to go next</h2>
          <ul className="space-y-2 text-sm">
            <li><Link href="/circuit-builder/examples" className="text-quantum hover:underline">13 worked examples</Link> <span className="text-ink-muted">from a single Hadamard to teleportation and the QFT.</span></li>
            <li><Link href="/circuit-builder/gates" className="text-quantum hover:underline">Gate reference</Link> <span className="text-ink-muted">with matrices, identities and code for all {gates.length} gates.</span></li>
            <li><Link href="/learn/your-first-qiskit-circuit" className="text-quantum hover:underline">Your first Qiskit circuit</Link></li>
            <li><Link href="/learn/from-simulator-to-real-hardware" className="text-quantum hover:underline">From simulator to real hardware</Link></li>
            <li><Link href="/dictionary/quantum-circuit" className="text-quantum hover:underline">Dictionary: quantum circuit</Link> · <Link href="/dictionary/bell-state" className="text-quantum hover:underline">Bell state</Link></li>
            <li><Link href="/grovers-builder" className="text-quantum hover:underline">Grover’s algorithm builder</Link></li>
          </ul>
        </div>
      </section>

      <section className="mt-8">
        <h2 className="font-serif text-xl font-semibold text-ink mb-4">Start from an example</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {examples.map((e) => (
            <Link key={e.slug} href={`/circuit-builder/examples/${e.slug}`} className="rounded-xl border border-line bg-surface p-4 hover:border-quantum">
              <p className="text-sm font-semibold text-ink">{e.title}</p>
              <p className="text-xs text-ink-soft mt-1">{e.level} · {e.qubits} qubit{e.qubits === 1 ? "" : "s"}</p>
              <p className="text-xs text-ink-muted mt-2">{e.summary}</p>
            </Link>
          ))}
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
    </div>
  );
}
