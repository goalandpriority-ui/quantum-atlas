import Link from "next/link";
import MetrologyLab from "@/components/MetrologyLab";
import { FisherTable, NoiseTable, RunsTable, SqueezeTable } from "@/components/MetrologyTables";
import { guides, references, METRO_REVIEWED } from "@/lib/content/metrologyGuides";
import { SITE_URL, SITE_NAME } from "@/lib/siteInfo";
import { LabGuideContents, InlineLabGuides } from "@/components/labs/InlineLabGuides";
import { ReferenceList } from "@/components/guide/GuideBlocks";

export const metadata = {
  title: "Quantum Metrology Lab: Fisher information, GHZ states, dephasing and spin squeezing",
  description:
    "Compare separate qubits with GHZ states, see how dephasing limits the Heisenberg scaling, estimate a phase from repeated runs and squeeze a spin ensemble. Exact small simulations with reference tables. A ten-part guide on the page, checked against Qiskit and SciPy, with eight opened sources.",
  alternates: { canonical: "/quantum-metrology-lab" },
};

// FAQ entries are taken from the guides, so the lab page and the guides say the same thing.
const faq = guides.flatMap((g) => g.faq.slice(0, 1));

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebApplication", name: "Quantum Metrology Lab", url: `${SITE_URL}/quantum-metrology-lab`, applicationCategory: "EducationalApplication", operatingSystem: "Any (web browser)", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, publisher: { "@type": "Organization", name: SITE_NAME } },
      { "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav className="text-xs text-ink-soft mb-4"><Link href="/tools" className="hover:underline">Tools</Link> / Quantum Metrology Lab</nav>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-3">Quantum Metrology Lab</h1>
      <p className="text-ink-muted max-w-3xl mb-2">
        Measure a small phase with separate qubits or with an entangled GHZ state, and see when entanglement helps. The lab computes Fisher information and the Cramér–Rao bound, adds dephasing to show where the GHZ advantage disappears, estimates a phase from repeated runs, and squeezes a spin ensemble.
      </p>
      <p className="text-xs text-ink-soft mb-8">Reviewed {METRO_REVIEWED}. New to this? Start on the Probes tab, slide the number of qubits, then open the Dephasing tab and raise the noise.</p>

      <MetrologyLab />

      <section id="guide" className="mt-12">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-2">The guide: from the standard quantum limit to squeezed spins</h2>
        <p className="text-sm text-ink-muted max-w-3xl mb-4 leading-relaxed">Ten parts, in order. The first three explain the two limits, the Fisher information and how a GHZ state is read out. The fourth adds dephasing and finds where entanglement stops paying, and the fifth turns single runs into an estimate. The sixth squeezes a spin ensemble, the seventh separates sensors in use from the promise, and the eighth runs a short program. The ninth checks every number against Qiskit, NumPy and SciPy, and the tenth says what each source reports. The four tables are computed in your browser by the same code as the lab.</p>
        <LabGuideContents guides={guides} />
        <InlineLabGuides guides={guides} labPath="/quantum-metrology-lab" tables={{ fisher: <FisherTable />, noise: <NoiseTable />, runs: <RunsTable />, squeeze: <SqueezeTable /> }} />
      </section>

      <section className="mt-10 rounded-2xl border border-line bg-surface p-6">
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Related on QuantumAtlas</h2>
        <ul className="grid sm:grid-cols-2 gap-2 text-sm">
          <li><Link href="/dictionary/quantum-sensing" className="text-quantum hover:underline">Dictionary: quantum sensing</Link></li>
          <li><Link href="/dictionary/ghz-state" className="text-quantum hover:underline">Dictionary: GHZ state</Link></li>
          <li><Link href="/calculators/quantum-sensing-precision-calculator" className="text-quantum hover:underline">Quantum sensing precision calculator</Link></li>
          <li><Link href="/future/quantum-sensing-future" className="text-quantum hover:underline">Future: quantum sensing</Link></li>
          <li><Link href="/quantum-noise-lab" className="text-quantum hover:underline">Noise and Decoherence Lab</Link></li>
          <li><Link href="/decoherence-t1-t2-lab" className="text-quantum hover:underline">Decoherence T1/T2 Lab</Link></li>
          <li><Link href="/entanglement-visualizer" className="text-quantum hover:underline">Entanglement Lab</Link></li>
          <li><Link href="/neutral-atom-lab" className="text-quantum hover:underline">Neutral-Atom Qubit Lab</Link></li>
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
