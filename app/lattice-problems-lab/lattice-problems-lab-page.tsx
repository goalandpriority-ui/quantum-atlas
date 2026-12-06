import Link from "next/link";
import LatticeLab from "@/components/LatticeLab";
import { TwoTable, LllTable, CvpTable, CostTable } from "@/components/LatticeTables";
import { guides, references, LATTICE_REVIEWED } from "@/lib/content/latticeGuides";
import { gauss2d, gaussianHeuristic, norm, qaryLattice, lll, enumerateSvp } from "@/lib/quantum/lattice";
import { SITE_URL, SITE_NAME } from "@/lib/siteInfo";

export const metadata = {
  title: "Lattice Problems Lab: bases, LLL reduction, shortest and closest vectors | QuantumAtlas",
  description:
    "Draw a lattice and change its basis, reduce it with Gauss and LLL, find the exact shortest vector by enumeration, compare it with the Gaussian heuristic, decode noisy targets with a good and a bad basis, and watch the cost of exact search grow. Honest about what small dimensions can and cannot show. 8 in-depth guides.",
  alternates: { canonical: "/lattice-problems-lab" },
};

const faq = [
  { q: "What is a lattice?", a: "All the points reached by whole-number combinations of a set of basis vectors. In two dimensions, a regular grid of dots." },
  { q: "Why does the choice of basis matter?", a: "The same lattice has many bases. A short, nearly perpendicular basis makes decoding easy, and a long, nearly parallel one of the same lattice makes it fail." },
  { q: "What is the orthogonality defect?", a: "The product of the basis vector lengths divided by the determinant. It is 1 for a perpendicular basis and large for a skewed one." },
  { q: "What does Gauss reduction do?", a: "It turns any two-dimensional basis into a reduced one by swapping and subtracting whole multiples. Its first vector is a shortest vector." },
  { q: "What is LLL?", a: "A polynomial-time algorithm that improves a lattice basis in any dimension. It finds a short vector, with no guarantee of the shortest." },
  { q: "How close does LLL get in the lab?", a: "Up to dimension 12 it equals the exact shortest vector on the lattices tested, and at dimension 20 it is about 4 percent longer on average." },
  { q: "What is the Gaussian heuristic?", a: "An estimate of the shortest length of a random lattice from counting points in a ball. In the lab it was within about 6 percent of the exact value in dimensions 8 to 20." },
  { q: "What is the closest vector problem?", a: "Finding the lattice point nearest to a target. It is the decoding step in lattice encryption." },
  { q: "Why does a bad basis fail to decode?", a: "A small error has large coefficients in a long, nearly parallel basis, so rounding goes wrong. In the lab, noise of 0.4 is decoded 96.5 percent of the time with a good basis and 0.1 percent with a scrambled one." },
  { q: "Does the lab show that lattice cryptography is secure?", a: "No. The dimensions are 20 and below, and real schemes use hundreds. The lab shows the geometry and the early growth of the cost." },
  { q: "Why not extrapolate the cost of exact search?", a: "Real attacks use stronger reduction and different algorithms, so the growth at cryptographic sizes is not the lab's." },
  { q: "Are quantum computers known to solve these problems?", a: "I know of no efficient quantum algorithm for them, and only modest speedups of the search methods, cited from memory. That is not a proof of hardness." },
];

const terms: [string, string][] = [
  ["Lattice", "All the points reached by whole-number combinations of basis vectors."],
  ["Basis", "A set of vectors that generates the lattice. A lattice has many."],
  ["Determinant", "The volume of one cell of the lattice, the same for every basis."],
  ["Reduced basis", "A basis with short, nearly perpendicular vectors."],
  ["Orthogonality defect", "The product of the basis lengths divided by the determinant."],
  ["Gram–Schmidt vectors", "What remains of each basis vector after removing its components along the earlier ones."],
  ["LLL", "A polynomial-time algorithm that makes a basis shorter and more orthogonal."],
  ["Shortest vector problem", "Finding the shortest nonzero vector of a lattice."],
  ["Gaussian heuristic", "An estimate of the shortest length of a random lattice of given determinant."],
  ["Closest vector problem", "Finding the lattice point nearest to a target."],
  ["Babai's methods", "Rounding and nearest-plane decoding, which solve the closest vector problem approximately given a good basis."],
  ["Enumeration", "Exact search of all lattice points inside a ball, pruned by the Gram–Schmidt structure."],
];

const myths: [string, string][] = [
  ["A lattice is its basis.", "The lattice is the grid. The basis is one description of it, and descriptions differ enormously in usefulness."],
  ["A short basis and a long basis give different cryptographic problems.", "They are the same lattice. What differs is the power of whoever holds the description."],
  ["LLL solves the shortest vector problem.", "It finds a short vector, and the gap to the shortest grows with the dimension. In the lab the gap is negligible only because the dimensions are tiny."],
  ["If it is easy in 20 dimensions it is easy in 500.", "The cost grows quickly with dimension, and the lab's counts rise by about a factor of 1.5 per added dimension at the top of its range."],
  ["The Gaussian heuristic is a theorem.", "It is a rule of thumb for random lattices, and it fits the lab's lattices to about 6 percent."],
  ["Lattice cryptography is proved secure.", "It rests on hardness assumptions that have resisted study, with worst-case to average-case links, not a proof of security."],
  ["The lab's lattices look like those in real schemes.", "Real schemes use structured lattices of polynomials in far higher dimension."],
];

const checks = [
  "In what dimension and with what determinant does the claim hold?",
  "Which algorithm was used, and how good a basis did it reach?",
  "Is the quantity an exact shortest vector, an approximation, or an estimate from a heuristic?",
  "How does the cost depend on the dimension, and is it measured or extrapolated?",
  "Is the lattice random, or does it have planted or algebraic structure?",
  "Are the quoted figures from a published estimator or from a small experiment?",
];

export default function Page() {
  const g = gauss2d([11, 7], [8, 6]);
  const B8 = qaryLattice(8, 1000003, 1), R8 = lll(B8).B, S8 = enumerateSvp(R8);
  const ex = [
    { q: "What is the determinant of the lattice with basis (3, 1) and (−1, 3)?", a: `${3 * 3 - 1 * -1}, the area of one cell.` },
    { q: "The basis (11, 7), (8, 6) has the same determinant. What is its orthogonality defect?", a: `${((norm([11, 7]) * norm([8, 6])) / 10).toFixed(1)}, from 13.04 × 10 / 10.` },
    { q: "How many operations does Gauss reduction use on (11, 7), (8, 6)?", a: `${g.steps.length - 1}, ending at (${g.b1.join(", ")}), (${g.b2.join(", ")}).` },
    { q: "What is the Gaussian heuristic for a lattice of determinant 1,000,003 in 8 dimensions?", a: `${gaussianHeuristic(8, 1000003).toFixed(2)}, the eighth root of the determinant over the volume of the unit ball.` },
    { q: "For the lab's first random 8-dimensional lattice, how long is the first vector after LLL, and the exact shortest?", a: `${norm(R8[0]).toFixed(2)} and ${S8.len.toFixed(2)}, with ${S8.nodes} enumeration nodes.` },
    { q: "In the lab's table, how many percent of noisy targets of sigma 0.4 does rounding decode with a good and with a scrambled basis in dimension 6?", a: "96.5 percent and 0.1 percent." },
    { q: "How many enumeration nodes does the average dimension-20 lattice need, against the average dimension-10 one?", a: "876 against 22, a factor of about 40." },
    { q: "Does LLL always return the shortest vector?", a: "No. It did on the lattices tested up to dimension 12, and was about 4 percent longer at dimension 20." },
  ];
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebApplication", name: "Lattice Problems Lab", url: `${SITE_URL}/lattice-problems-lab`, applicationCategory: "EducationalApplication", operatingSystem: "Any (web browser)", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, publisher: { "@type": "Organization", name: SITE_NAME } },
      { "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav className="text-xs text-ink-soft mb-4"><Link href="/tools" className="hover:underline">Tools</Link> / Lattice Problems Lab</nav>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-3">Lattice Problems Lab</h1>
      <p className="text-ink-muted max-w-3xl mb-3 leading-relaxed">
        Take a few arrows, and mark every point you can reach by walking along them a whole number of times. You get a regular grid, a lattice. The same grid can be described by many different sets of arrows, and some descriptions are short and tidy while others are long and nearly parallel. Most of the post-quantum cryptography now being standardised rests on one fact about this: with a good description a lattice problem is easy, and finding a good description from a bad one is believed to be hard when the dimension is large.
      </p>
      <p className="text-ink-muted max-w-3xl mb-3 leading-relaxed">
        This lab lets you handle the objects. Draw a lattice in two dimensions and change its basis while the dots stay put. Run Gauss reduction and LLL, and compare what they find with the exact shortest vector from enumeration and with the Gaussian heuristic. Decode noisy targets with a good and a scrambled basis of the same lattice, and see the difference. Watch the cost of exact search grow as the dimension rises to 20. The reduction and enumeration were checked in exact fractions against an independent Python implementation.
      </p>
      <p className="text-ink-muted max-w-3xl mb-3 leading-relaxed">
        What it cannot show is hardness. Real lattice problems have hundreds of dimensions, where the best algorithms are far stronger than plain LLL and enumeration, and the lab implements neither BKZ nor sieving. A lattice of dimension 20 is easy, and nothing here says how hard dimension 500 is. For that, use the published cryptanalysis.
      </p>
      <p className="text-xs text-ink-soft mb-8">Reviewed {LATTICE_REVIEWED}. New to this? Open the first tab, press the bad-basis button and see that the dots do not move while the arrows do. Then go to the third tab and compare the good and bad rows at noise 0.4.</p>

      <LatticeLab />

      <section className="mt-12 grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">A five-minute path</h2>
          <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>Two dimensions tab: press Good basis, then Same lattice, bad basis. The dots stay, the arrows lengthen, and the defect jumps from 1.0 to 13.0.</li>
            <li>Read the step list under the picture. The reduction returns to the good basis in a handful of steps.</li>
            <li>Reduction tab: at dimension 12 the input first vector has length 1,000,003 and LLL brings it to about 3. Compare it with the exact shortest vector.</li>
            <li>Raise the dimension to 20 and see the ratio between LLL and the exact length start to move off 1.</li>
            <li>Closest vector tab: set the noise to 0.4 and compare the good and bad rows. Then raise the dimension.</li>
            <li>Cost tab: read the node counts down the table and notice how each step multiplies the work.</li>
          </ol>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">What the lab does and does not do</h2>
          <ul className="list-disc pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>LLL output on 42 lattices of dimensions 3 to 12 was checked with exact fractions: same lattice, size-reduced, Lovász condition satisfied, and the shortest vector equal to an independent enumeration.</li>
            <li>The Gaussian heuristic uses the exact unit-ball volume and matches Python&apos;s gamma function. It fits the lab&apos;s lattices to about 6 percent. That is an observation on one family of lattices.</li>
            <li>Decoding rates were reproduced by an independent NumPy script, within sampling error and with different random bases.</li>
            <li>The Babai methods follow the descriptions I recall from the 1986 paper, cited from memory.</li>
            <li>No BKZ, no sieving, no pruning, no structured lattices, no quantum algorithms, and dimensions only up to 20.</li>
            <li>No claim is made about the security of any named scheme.</li>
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
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Six questions to ask of any lattice claim</h2>
        <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">{checks.map((q) => <li key={q}>{q}</li>)}</ol>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-2">Reference tables</h2>
        <p className="text-sm text-ink-muted max-w-3xl mb-3">Computed by the same code as the lab, so they agree with it. The random tables average over a handful of lattices and carry sampling error.</p>
        <div className="space-y-6"><TwoTable /><LllTable /><CvpTable /><CostTable /></div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-4">Eight guides</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {guides.map((g2) => (
            <Link key={g2.slug} href={`/lattice-problems-lab/${g2.slug}`} className="rounded-xl border border-line bg-surface p-4 hover:border-quantum">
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
          <li><Link href="/dictionary/lattice-based-cryptography" className="text-quantum hover:underline">Dictionary: lattice-based cryptography</Link></li>
          <li><Link href="/dictionary/post-quantum-cryptography" className="text-quantum hover:underline">Dictionary: post-quantum cryptography</Link></li>
          <li><Link href="/post-quantum-crypto-lab" className="text-quantum hover:underline">Post-Quantum Crypto Lab</Link></li>
          <li><Link href="/myths/post-quantum-and-quantum-cryptography-same" className="text-quantum hover:underline">Myth: post-quantum and quantum cryptography are the same</Link></li>
          <li><Link href="/myths/bigger-rsa-keys-make-it-quantum-safe" className="text-quantum hover:underline">Myth: bigger RSA keys make it quantum-safe</Link></li>
          <li><Link href="/shors-algorithm-lab" className="text-quantum hover:underline">Shor&apos;s Algorithm Lab</Link></li>
          <li><Link href="/dictionary/shors-algorithm" className="text-quantum hover:underline">Dictionary: Shor&apos;s algorithm</Link></li>
          <li><Link href="/calculators/rsa-break-resource-estimator" className="text-quantum hover:underline">Calculator: RSA break resource estimator</Link></li>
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
