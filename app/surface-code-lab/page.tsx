import Link from "next/link";
import SurfaceLab from "@/components/SurfaceLab";
import { LayoutTable, D3Table, LeadingTable, ThresholdTable, ScalingTable, ResourceTable, d3Counts, d3Pseudo } from "@/components/SurfaceTables";
import { guides, references, SURFACE_REVIEWED } from "@/lib/content/surfaceGuides";
import { layout, decodeSide, exactFailure, physicalQubits, distanceFor, ruleOfThumb } from "@/lib/quantum/surface";
import { SITE_URL, SITE_NAME } from "@/lib/siteInfo";

export const metadata = {
  title: "Surface Code Lab: decoder, threshold and overhead simulator | QuantumAtlas",
  description:
    "Click errors onto a rotated surface code and watch the checks light and a minimum-weight matching decoder respond. Measure the threshold, the suppression factor and the qubit overhead. 8 in-depth guides.",
  alternates: { canonical: "/surface-code-lab" },
};

const faq = [
  { q: "What is the surface code?", a: "A quantum error-correcting code that stores one logical qubit in a grid of physical qubits. Parity checks between neighbouring qubits reveal errors without reading the stored state, and every check is local." },
  { q: "How many qubits does a distance-d code use?", a: "In the rotated layout used here, d² data qubits plus d² − 1 measurement qubits, so 2d² − 1 in all. That is 17 for distance 3, 49 for distance 5 and 97 for distance 7." },
  { q: "How many errors can it correct?", a: "Any pattern of up to (d − 1)/2 errors. Distance 3 corrects one, distance 5 corrects two and distance 7 corrects three. The lab confirms this by decoding every such pattern." },
  { q: "What is a syndrome?", a: "The list of checks that read odd. An error chain lights only the checks at its two ends, so the decoder sees endpoints and has to guess how to join them." },
  { q: "How does the decoder work?", a: "It pairs the lit checks, or sends them to the nearest edge, so that the total number of flips is the smallest possible. This lab solves that exactly by dynamic programming. Real decoders use the blossom algorithm to scale." },
  { q: "What is the threshold?", a: "The physical error rate below which bigger codes give lower logical error. In this lab, with bit flips and perfect measurements, distance 3 and distance 9 cross at about 9 percent. With realistic circuit noise the literature gives about 1 percent." },
  { q: "What is Λ?", a: "The factor by which the logical error rate falls each time the distance grows by two. In the lab it is about 2.5 at p = 0.03 and about 1.5 at p = 0.05 for bit flips." },
  { q: "Is the lab’s simulation exact?", a: "The decoder is exact and fully verified at small sizes. The logical failure rates are Monte Carlo estimates with fixed seeds, except at distance 3 where all 512 patterns are decoded and the failure chance is exact." },
  { q: "Does it model real hardware noise?", a: "No. It uses code-capacity noise: errors only on data qubits and perfect check measurements. Real devices also have noisy gates and measurements, which lower the threshold." },
  { q: "How many physical qubits does one good logical qubit need?", a: "A rule of thumb gives about 577 at 0.1 percent physical error and a 10⁻⁹ target, and about 1,921 at 0.3 percent. Routing, magic-state factories and decoders add more. The rule of thumb is not simulated here." },
];

export default function Page() {
  const L5 = layout(5);
  const e1 = new Uint8Array(25); e1[12] = 1;
  const r1 = decodeSide(L5, "X", e1);
  const e2 = new Uint8Array(25); e2[0] = 1; e2[5] = 1; e2[10] = 1;
  const r2 = decodeSide(L5, "X", e2);
  const lab = (k: number) => `(${L5.checks[k].i},${L5.checks[k].j})`;
  const c3 = d3Counts();
  const dd = distanceFor(1e-9, 0.001)!;
  const exercises = [
    { q: "Distance 5. One X error on the centre data qubit. Which checks light, and what does the decoder flip?", a: `Z checks ${r1.defects.map(lab).join(" and ")} light. The decoder flips ${r1.correction.reduce((n, v) => n + v, 0)} qubit, the centre one, and the result is ${r1.fail ? "a logical error" : "corrected"}.` },
    { q: "Distance 5. X errors on the top three qubits of the left column. Corrected?", a: `${r2.fail ? "No." : "Yes."} The decoder finishes the column with ${r2.correction.reduce((n, v) => n + v, 0)} flips, which is fewer than the ${e2.reduce((n, v) => n + v, 0)} errors, and the full column is a logical X.` },
    { q: "How many physical qubits does a distance-7 code use?", a: `${physicalQubits(7)}: 49 data and 48 measurement qubits.` },
    { q: "Distance 3, bit flips, p = 0.05. Exact logical failure chance, against one bare qubit?", a: `${exactFailure(c3, 9, 0.05).toFixed(5)} against 0.05000, so the code helps.` },
    { q: "At what p does distance 3 stop beating a bare qubit?", a: `About ${d3Pseudo().toFixed(4)} for this decoder. Above it the code makes things worse.` },
    { q: "Rule of thumb: 0.1% physical error and a 10⁻⁹ target. Distance and qubits per logical qubit?", a: `Distance ${dd}, ${physicalQubits(dd).toLocaleString()} qubits, predicted rate ${ruleOfThumb(0.001, dd).toExponential(1)}.` },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: "Surface Code Lab",
        url: `${SITE_URL}/surface-code-lab`,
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
      <nav className="text-xs text-ink-soft mb-4"><Link href="/tools" className="hover:underline">Tools</Link> / Surface Code Lab</nav>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-3">Surface Code Lab</h1>
      <p className="text-ink-muted max-w-3xl mb-2 leading-relaxed">
        Put errors on a surface code and watch what happens. Click data qubits to flip them, see which parity checks light up, and see the decoder pair the lit checks and flip qubits back. Then step back: measure the threshold where bigger codes stop helping, the factor by which errors shrink as the code grows, and what a reliable logical qubit costs in physical qubits.
      </p>
      <p className="text-xs text-ink-soft mb-8">Reviewed {SURFACE_REVIEWED}. New to this? On the first tab, press Majority of a logical chain and read the verdict, then press Minority.</p>

      <SurfaceLab />

      <section className="mt-12 grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">A five-minute path</h2>
          <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>Code and decoder tab: the code starts with one X error on the centre qubit. Two Z checks light, and the decoder flips that one qubit back.</li>
            <li>Click a second qubit next to the first. Now the lit checks are the two ends of a short chain.</li>
            <li>Press Majority of a logical chain. The decoder finishes the chain the short way and the verdict is a logical error. Press Minority and it is corrected.</li>
            <li>Press Random errors a few times at p = 0.08. Most rounds are corrected, some are not.</li>
            <li>Threshold tab: look for where the distance 3, 5 and 7 curves cross. Run again with a new seed to see how much the crossing moves.</li>
            <li>Below threshold tab: leave p at 0.03 and read Λ. Raise p to 0.05 and watch Λ shrink.</li>
            <li>Resources tab: set the physical error to 0.001 and the target to 10⁻⁹, then compare with 0.003.</li>
          </ol>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">What the lab does and does not do</h2>
          <ul className="list-disc pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>It models errors on data qubits only, with perfect check measurements (code-capacity noise). Real devices have noisy gates and measurements, and a much lower threshold.</li>
            <li>The decoder is exact minimum-weight matching, solved by dynamic programming. It is verified to give the true minimum number of flips for every syndrome at distances 3 and 5.</li>
            <li>Logical failure rates are Monte Carlo with fixed or user-chosen seeds, except at distance 3 where all 512 bit-flip patterns are decoded.</li>
            <li>X and Z errors are decoded separately, which loses some accuracy under depolarizing noise.</li>
            <li>Qubit overhead in the Resources tab is a rule of thumb from the literature, not a simulation.</li>
          </ul>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-2">Reference tables</h2>
        <p className="text-sm text-ink-muted max-w-3xl mb-3">Computed by the same code as the lab.</p>
        <div className="space-y-6">
          <LayoutTable />
          <D3Table />
          <LeadingTable />
          <ThresholdTable />
          <ScalingTable />
          <ResourceTable />
        </div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-4">Eight guides</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {guides.map((g) => (
            <Link key={g.slug} href={`/surface-code-lab/${g.slug}`} className="rounded-xl border border-line bg-surface p-4 hover:border-quantum">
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
          <li><Link href="/dictionary/surface-code" className="text-quantum hover:underline">Dictionary: Surface code</Link></li>
          <li><Link href="/dictionary/code-distance" className="text-quantum hover:underline">Dictionary: Code distance</Link></li>
          <li><Link href="/dictionary/threshold-theorem" className="text-quantum hover:underline">Dictionary: Threshold theorem</Link></li>
          <li><Link href="/dictionary/logical-error-rate" className="text-quantum hover:underline">Dictionary: Logical error rate</Link></li>
          <li><Link href="/learn/quantum-error-correction" className="text-quantum hover:underline">Lesson: Quantum error correction</Link></li>
          <li><Link href="/learn/path-to-fault-tolerance" className="text-quantum hover:underline">Lesson: The path to fault tolerance</Link></li>
          <li><Link href="/research/fowler-surface-codes-2012" className="text-quantum hover:underline">Research: Fowler et al., surface codes</Link></li>
          <li><Link href="/research/google-below-threshold-2024" className="text-quantum hover:underline">Research: Google, below the surface code threshold</Link></li>
          <li><Link href="/calculators/surface-code-overhead-calculator" className="text-quantum hover:underline">Calculator: Surface code overhead</Link></li>
          <li><Link href="/quantum-error-correction-lab" className="text-quantum hover:underline">Quantum Error Correction Lab</Link></li>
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
