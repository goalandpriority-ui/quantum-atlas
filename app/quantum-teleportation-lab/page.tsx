import Link from "next/link";
import TeleportLab from "@/components/TeleportLab";
import { BellTable, OutcomesTable, SuperdenseTable, FidelityTable } from "@/components/TeleportTables";
import { guides, references, TELEPORT_REVIEWED } from "@/lib/content/teleportGuides";
import { teleportAvgFormula, superdenseSuccess, message, teleport } from "@/lib/quantum/teleport";
import { SITE_URL, SITE_NAME } from "@/lib/siteInfo";

export const metadata = {
  title: "Quantum Teleportation Simulator with Superdense Coding | QuantumAtlas",
  description:
    "An interactive quantum teleportation and superdense coding lab. Teleport a qubit step by step with exact amplitudes, see why no signal travels faster than light, test noisy entanglement, and send two bits in one qubit. With 8 in-depth guides.",
  alternates: { canonical: "/quantum-teleportation-lab" },
};

const faq = [
  { q: "What is quantum teleportation?", a: "A protocol that moves an unknown qubit state from Alice to Bob using a shared entangled pair and two classical bits. Alice’s original qubit is destroyed in the process." },
  { q: "Is quantum teleportation faster than light?", a: "No. Before Bob receives Alice’s two classical bits, his qubit is a random mixture that carries no information about the message." },
  { q: "Does teleportation copy the qubit?", a: "No. The no-cloning theorem forbids that. Alice’s measurement destroys her copy as Bob’s becomes valid." },
  { q: "Why are two classical bits needed?", a: "Alice has four possible measurement results, and Bob needs to know which of four corrections to apply." },
  { q: "What is superdense coding?", a: "A protocol that sends two classical bits by transmitting one qubit, when the sender and receiver already share an entangled pair." },
  { q: "Is the lab’s simulation exact?", a: "Yes. It is a full three-qubit state-vector simulation. Checks include 100 percent fidelity after correction for 50 test messages and agreement with the closed-form fidelity (1 + v)/2 for noisy pairs." },
  { q: "What does the visibility v mean?", a: "The share of the shared pair that is a perfect Bell pair, the rest being random noise. At v = 1 the pair is perfect." },
  { q: "What is the 2/3 benchmark?", a: "The best average fidelity for sending an unknown qubit by measuring it and transmitting classical data. Teleportation beats it when the pair’s visibility is above 1/3." },
  { q: "Can teleportation transport objects or people?", a: "No. Only the quantum state of a qubit is transferred, to a qubit that already exists at the destination." },
  { q: "Where is teleportation used?", a: "In proposals for quantum networks, repeaters and some fault-tolerant gate designs. Experimental status changes, so check current sources." },
];

export default function Page() {
  const m = message((70 * Math.PI) / 180, (40 * Math.PI) / 180);
  const run = teleport(m);
  const noCorr = run.outcomes.reduce((a, o) => a + o.prob * o.fidBefore, 0);
  const exercises = [
    { q: "Alice measures 10. Which correction does Bob apply?", a: "Z. The first bit controls Z and the second controls X, so 10 needs only Z." },
    { q: "Alice measures 01, but Bob forgets to correct. What overlap does he have with the message, for the 70°, 40° message of the lab?", a: `${(run.outcomes[1].fidBefore * 100).toFixed(1)}%. Averaged over the four equally likely results it is ${(noCorr * 100).toFixed(1)}%.` },
    { q: "The shared pair has visibility 0.6. What is the average teleportation fidelity, and does it beat the classical 2/3?", a: `${(teleportAvgFormula(0.6) * 100).toFixed(1)}%. Yes, because it exceeds 66.7%.` },
    { q: "At what visibility does teleportation just match the classical benchmark?", a: "v = 1/3, where (1 + v)/2 = 2/3. This is also where the pair stops being entangled." },
    { q: "With visibility 0.6, how often does Bob decode both superdense bits correctly?", a: `${(superdenseSuccess(0.6) * 100).toFixed(1)}%.` },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: "Quantum Teleportation Lab",
        url: `${SITE_URL}/quantum-teleportation-lab`,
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
      <nav className="text-xs text-ink-soft mb-4"><Link href="/tools" className="hover:underline">Tools</Link> / Quantum Teleportation Lab</nav>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-3">Quantum Teleportation and Superdense Coding Lab</h1>
      <p className="text-ink-muted max-w-3xl mb-2 leading-relaxed">
        Teleport a qubit from Alice to Bob and watch the amplitudes at every stage. Pick any message state, choose Alice’s measurement result, and see Bob’s correction. Then check why nothing travels faster than light, how a noisy entangled pair degrades the result, and how one qubit can carry two bits.
      </p>
      <p className="text-xs text-ink-soft mb-8">Reviewed {TELEPORT_REVIEWED}. New to this? Start on the Teleport tab, step 4, and try all four results.</p>

      <TeleportLab />

      <section className="mt-12 grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">A five-minute path</h2>
          <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>Teleport tab: step through 1 to 3 and read how the eight amplitudes change.</li>
            <li>Step 4: pick Alice’s result 00, 01, 10 and 11. Note Bob’s Bloch vector before the correction, which is different each time.</li>
            <li>Step 5: Bob’s vector now matches the message in every case.</li>
            <li>Why no faster-than-light tab: check that the averaged vector is the centre of the sphere for any message.</li>
            <li>Noisy entanglement tab: slide v down to 1/3 and watch teleportation lose its edge over classical.</li>
            <li>Superdense coding tab: send each of the four two-bit messages.</li>
          </ol>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">What the lab does and does not do</h2>
          <ul className="list-disc pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>It simulates three qubits exactly, with ideal gates and measurements.</li>
            <li>The classical channel is assumed perfect and instant.</li>
            <li>Noise appears only as a mixed shared pair. It does not simulate gate or measurement errors.</li>
            <li>It does not simulate distillation or repeaters.</li>
          </ul>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-2">Reference tables</h2>
        <p className="text-sm text-ink-muted max-w-3xl mb-2">Computed by the same code as the lab.</p>
        <div className="grid lg:grid-cols-2 gap-6"><OutcomesTable /><SuperdenseTable /></div>
        <div className="grid lg:grid-cols-2 gap-6"><BellTable /><FidelityTable /></div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-4">Eight guides</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {guides.map((g) => (
            <Link key={g.slug} href={`/quantum-teleportation-lab/${g.slug}`} className="rounded-xl border border-line bg-surface p-4 hover:border-quantum">
              <p className="text-sm font-semibold text-ink">{g.title}</p>
              <p className="text-xs text-ink-soft mt-1">{g.minutes} min read</p>
              <p className="text-xs text-ink-muted mt-2">{g.summary}</p>
            </Link>
          ))}
        </div>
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
          <li><Link href="/learn/quantum-teleportation-lesson" className="text-quantum hover:underline">Lesson: quantum teleportation</Link></li>
          <li><Link href="/algorithms/quantum-teleportation-protocol" className="text-quantum hover:underline">Algorithm page: teleportation protocol</Link></li>
          <li><Link href="/calculators/teleportation-fidelity-calculator" className="text-quantum hover:underline">Teleportation fidelity calculator</Link></li>
          <li><Link href="/myths/quantum-teleportation-moves-matter" className="text-quantum hover:underline">Myth: teleportation moves matter</Link></li>
          <li><Link href="/entanglement-visualizer" className="text-quantum hover:underline">Entanglement Lab</Link></li>
          <li><Link href="/learn/quantum-networking-fundamentals" className="text-quantum hover:underline">Lesson: quantum networking</Link></li>
          <li><Link href="/research/bennett-quantum-teleportation-1993" className="text-quantum hover:underline">Research: Bennett et al. 1993</Link></li>
          <li><Link href="/circuit-builder" className="text-quantum hover:underline">Circuit Builder</Link></li>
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
        <ul className="space-y-2 text-sm text-ink-muted">
          {references.map((r) => <li key={r.label}>{r.href ? <Link href={r.href} className="text-quantum hover:underline">{r.label}</Link> : r.label}. {r.note}</li>)}
        </ul>
        <p className="text-xs text-ink-soft mt-2">References were written from memory of the original works. Check the originals for exact citations.</p>
      </section>
    </div>
  );
          }
