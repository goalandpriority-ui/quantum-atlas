import Link from "next/link";
import ConverterLab from "@/components/ConverterLab";
import { CheatTable, OrderTable, ExamplesTable, AnglesTable, BellQiskit, BellCirq, BellPennylane, BellQasm3 } from "@/components/ConverterTables";
import { guides, references, CONVERTER_REVIEWED } from "@/lib/content/converterGuides";
import { examples } from "@/lib/content/circuitLibrary";
import { exportCircuit, bitOrder } from "@/lib/quantum/convert";
import { SITE_URL, SITE_NAME } from "@/lib/siteInfo";
import { LabGuideContents, InlineLabGuides } from "@/components/labs/InlineLabGuides";
import { ReferenceList } from "@/components/guide/GuideBlocks";

export const metadata = {
  title: "Quantum Circuit Converter: Qiskit, Cirq, PennyLane and OpenQASM",
  description:
    "Convert a quantum circuit between Qiskit, Cirq, PennyLane, OpenQASM 2.0 and OpenQASM 3.0. Start from 13 examples or your Circuit Builder circuit, paste QASM or Qiskit code to read it back, and see the gate and bit-order cheat sheets. A twelve-part guide on the page, with every export run in Qiskit, Cirq and PennyLane, and six opened sources.",
  alternates: { canonical: "/quantum-circuit-converter" },
};

const faq = [
  { q: "What does the converter do?", a: "It writes the same circuit as code for Qiskit, Cirq, PennyLane, OpenQASM 2.0 and OpenQASM 3.0, and reads OpenQASM 2.0 or simple Qiskit code back into a circuit with exact outcome chances." },
  { q: "Does it run Qiskit, Cirq or PennyLane in the browser?", a: "No. It generates text. You run the code in your own installation of the library." },
  { q: "Has the generated code been tested?", a: "Yes. For this version, all five exports of 33 circuits, the 13 examples and 20 random circuits that use every gate, were run in Qiskit 2.6, Cirq 1.8, PennyLane 0.45 and Qiskit’s OpenQASM 2.0 and 3.0 readers. Every one gives the converter’s outcome chances and final state. The run found one bug, a missing swap definition in OpenQASM 2.0, which is now fixed. The guide on the page shows the scripts and their output." },
  { q: "Why do my Qiskit results look reversed?", a: "Qiskit writes qubit 0 on the right of a bit string, while this site, Cirq and PennyLane write it on the left. Reverse the string." },
  { q: "Which gates are supported?", a: "H, X, Y, Z, S, S†, T, T†, RX, RY, RZ, CNOT, CZ, controlled phase, SWAP and Toffoli, plus measurement." },
  { q: "How many qubits can I convert?", a: "Up to 5 qubits and 16 columns, the same limits as the Circuit Builder." },
  { q: "Can I import a circuit I built in the Circuit Builder?", a: "Yes. Paste its share link or code in the Convert tab, or use the example list." },
  { q: "Why does Cirq use CZ to a power for controlled phase?", a: "Cirq expresses a controlled phase of angle θ as a CZ gate raised to the power θ/π." },
  { q: "Are measurements kept where I placed them?", a: "They are moved to the end of the circuit, as in the Circuit Builder’s own simulator." },
  { q: "Is this a transpiler?", a: "No. It maps gate for gate and does not optimise or fit a circuit to a device." },
];

export default function Page() {
  const bell = examples.find((e) => e.slug === "bell-state") ?? examples[0];
  const qasm = exportCircuit(bell.circuit, "qasm3").split("\n").length;
  const exercises = [
    { q: "A circuit puts an X on qubit 0 of three qubits and measures all. What does Qiskit print, and what does this site print?", a: `Qiskit: ${bitOrder("100").qiskit}. This site: 100.` },
    { q: "Which of the five targets write the controlled-phase gate as “cp”?", a: "Qiskit and OpenQASM 3.0. OpenQASM 2.0 calls it cu1, PennyLane ControlledPhaseShift, and Cirq uses CZ to a power." },
    { q: "How does Cirq write a controlled phase of π/2?", a: "cirq.CZ(q[0], q[1]) ** (1/2), since the exponent is the angle divided by π." },
    { q: `How many lines does the OpenQASM 3.0 file for the “${bell.title}” example have?`, a: `${qasm} lines, including the header, the register declarations and the measurements.` },
    { q: "Why is a circuit with no measurement exported with measurements?", a: "So that the code produces output when it runs. The converter measures every qubit at the end." },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: "Quantum Circuit Converter",
        url: `${SITE_URL}/quantum-circuit-converter`,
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
      <nav className="text-xs text-ink-soft mb-4"><Link href="/tools" className="hover:underline">Tools</Link> / Quantum Circuit Converter</nav>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-3">Quantum Circuit Converter</h1>
      <p className="text-ink-muted max-w-3xl mb-2 leading-relaxed">
        Turn one circuit into code for Qiskit, Cirq, PennyLane and OpenQASM. Start from an example or from your Circuit Builder circuit, see the exact outcome chances, copy the code, or paste QASM or Qiskit code to read it back. Includes a gate cheat sheet and a bit-order guide.
      </p>
      <p className="text-xs text-ink-soft mb-8">Reviewed {CONVERTER_REVIEWED}. New to this? Pick the Bell state example and flip between the five tabs.</p>

      <ConverterLab />

      <section className="mt-12 grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">A five-minute path</h2>
          <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>Convert tab: choose the Bell state example. Read the Qiskit code, then switch to Cirq and PennyLane.</li>
            <li>Choose an example with a rotation gate. See how each tool writes the angle.</li>
            <li>Bit order tab: type 100 and see why Qiskit shows 001.</li>
            <li>Paste code tab: edit the sample OpenQASM and watch the circuit and probabilities change.</li>
            <li>Click “Open in Circuit Builder” to continue editing the pasted circuit.</li>
            <li>Run the generated code in your own installation and compare to the exact chances.</li>
          </ol>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">What the converter does and does not do</h2>
          <ul className="list-disc pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>It maps each gate one for one and writes text. It does not run any framework.</li>
            <li>The importer reads OpenQASM 2.0 and simple Qiskit code, up to 5 qubits and 16 columns.</li>
            <li>Measurements move to the end. Mid-circuit measurement and classical control are not supported.</li>
            <li>It does not compile for hardware or add noise.</li>
          </ul>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-2">Reference tables</h2>
        <p className="text-sm text-ink-muted max-w-3xl mb-2">Produced by the same functions as the converter.</p>
        <CheatTable />
        <OrderTable />
      </section>

      <section id="guide" className="mt-12">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-2">The guide: converting circuits between frameworks, and checking the result</h2>
        <p className="text-sm text-ink-muted max-w-3xl mb-4 leading-relaxed">Twelve parts, in order. The first explains why conversion is needed, the second the bit-order difference that mirrors results, the third how gates and angles are named, and the fourth the two OpenQASM versions. The fifth converts a Bell circuit line by line, the sixth covers measurement and simulation, the seventh how to check a conversion, and the eighth the step to real hardware. The ninth shows what each library prints, the tenth works through the quantum Fourier transform, the eleventh runs every conversion in the real libraries, and the twelfth says what each source reports. The tables and code are produced in your browser by the same functions as the converter.</p>
        <LabGuideContents guides={guides} />
        <InlineLabGuides guides={guides} labPath="/quantum-circuit-converter" tables={{ cheat: <CheatTable />, order: <OrderTable />, examples: <ExamplesTable />, angles: <AnglesTable />, bellqiskit: <BellQiskit />, bellcirq: <BellCirq />, bellpennylane: <BellPennylane />, bellqasm3: <BellQasm3 /> }} />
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
          <li><Link href="/circuit-builder" className="text-quantum hover:underline">Circuit Builder</Link></li>
          <li><Link href="/circuit-builder/gates" className="text-quantum hover:underline">Gate reference</Link></li>
          <li><Link href="/circuit-builder/examples" className="text-quantum hover:underline">Example circuits</Link></li>
          <li><Link href="/frameworks" className="text-quantum hover:underline">Quantum frameworks compared</Link></li>
          <li><Link href="/learn/reading-a-quantum-circuit-diagram" className="text-quantum hover:underline">Lesson: reading a circuit diagram</Link></li>
          <li><Link href="/quantum-teleportation-lab" className="text-quantum hover:underline">Teleportation Lab</Link></li>
          <li><Link href="/grovers-builder" className="text-quantum hover:underline">Grover’s Algorithm Lab</Link></li>
          <li><Link href="/companies" className="text-quantum hover:underline">Quantum companies</Link></li>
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
            
