import Link from "next/link";
import BellLab from "@/components/BellLab";
import { WorldsTable, VisibilityTable, EfficiencyTable } from "@/components/BellTables";
import { guides, references, BELL_REVIEWED } from "@/lib/content/bellGuides";
import { werner, bellState, chsh, IDEAL, gameWin, chshWithEfficiency, etaThreshold, sigmaS } from "@/lib/quantum/bell";
import { SITE_URL, SITE_NAME } from "@/lib/siteInfo";

export const metadata = {
  title: "Bell Inequality Lab: CHSH, Tsirelson bound, detection efficiency and statistics | QuantumAtlas",
  description:
    "Explore the CHSH inequality: the local bound of 2, the quantum value 2√2, the PR box at 4, the CHSH game, detection efficiency and the statistics of a finite Bell test. Exact calculations and simulated experiments. 8 in-depth guides.",
  alternates: { canonical: "/bell-inequality-lab" },
};

const faq = [
  { q: "What is the CHSH inequality?", a: "For any local hidden-variable model, S = E(a0,b0) + E(a0,b1) + E(a1,b0) − E(a1,b1) lies between −2 and 2. Quantum states can reach 2√2." },
  { q: "What is the Tsirelson bound?", a: "The largest CHSH value quantum mechanics allows, 2√2 ≈ 2.8284. As I recall it was proved by Tsirelson. The lab supports it with a numerical search but does not prove it." },
  { q: "What angles reach 2√2?", a: "For the Bell state, Alice at 0 and 90 degrees and Bob at 45 and −45 degrees in the same plane." },
  { q: "What is the CHSH game?", a: "Two players answer bits to win when a XOR b equals x AND y. Local strategies win at most 75 percent. Quantum strategies reach cos²(π/8), about 85.36 percent." },
  { q: "What is a PR box?", a: "A hypothetical no-signalling device with CHSH value 4. It is not known to exist and shows that no-signalling alone does not explain the quantum limit." },
  { q: "How much noise can a Bell state take?", a: "With white noise of weight v the best CHSH value is 2√2 v, so the violation needs v above 1/√2, about 0.7071." },
  { q: "What is the detection loophole?", a: "If too many particles go undetected a local model can mimic the correlations. In the lab’s simple model, with missing clicks recorded as +1, the violation needs efficiency above about 82.84 percent." },
  { q: "How many rounds does a test need?", a: "About 73 per setting pair for a perfect state at five standard errors, 200 at weight 0.9 and thousands near the threshold. These are this page’s own calculations." },
  { q: "Does a violation allow faster-than-light messages?", a: "No. Quantum correlations satisfy no-signalling, so they cannot carry a message." },
  { q: "Is the lab a loophole-free test?", a: "No. It computes exact values and simulates ideal experiments with one simple loss model." },
];

export default function Page() {
  const q = bellState(0), w9 = werner(0.9);
  const ex = [
    { q: "CHSH value of the Bell state with angles 0, 90, 45, −45 degrees?", a: `${chsh(q, IDEAL).toFixed(4)} = 2√2.` },
    { q: "Largest value any local model can reach, and the matching game win chance?", a: `2, and ${(100 * gameWin(2)).toFixed(0)} percent.` },
    { q: "Quantum game win chance?", a: `${(100 * gameWin(2 * Math.SQRT2)).toFixed(2)} percent (cos²(π/8)).` },
    { q: "Bell state with white noise of weight 0.9, ideal angles. S?", a: `${chsh(w9, IDEAL).toFixed(4)} (2√2 × 0.9).` },
    { q: "Weight at which that state stops violating?", a: "1/√2 ≈ 0.7071." },
    { q: "Detection efficiency 0.9, missing click recorded as +1. S?", a: `${chshWithEfficiency(0.9).toFixed(4)}. Threshold ${etaThreshold().toFixed(4)}.` },
    { q: "Standard error of S for a perfect state with 500 rounds per setting pair?", a: `${sigmaS(q, IDEAL, 500).toFixed(4)} (√(2/500)).` },
  ];
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebApplication", name: "Bell Inequality Lab", url: `${SITE_URL}/bell-inequality-lab`, applicationCategory: "EducationalApplication", operatingSystem: "Any (web browser)", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, publisher: { "@type": "Organization", name: SITE_NAME } },
      { "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav className="text-xs text-ink-soft mb-4"><Link href="/tools" className="hover:underline">Tools</Link> / Bell Inequality Lab</nav>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-3">Bell Inequality Lab</h1>
      <p className="text-ink-muted max-w-3xl mb-2 leading-relaxed">
        Can pre-agreed instructions explain the correlations between two distant measurements? This lab works through the CHSH inequality: the three ceilings for local models, quantum mechanics and a no-signalling box, the ideal angles, the game version, the effect of noise and missed detections, and what a finite experiment can tell you.
      </p>
      <p className="text-xs text-ink-soft mb-8">Reviewed {BELL_REVIEWED}. New to this? Open the Three worlds tab, then State and settings and press Ideal angles.</p>

      <BellLab />

      <section className="mt-12 grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">A five-minute path</h2>
          <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>Three worlds tab: S = 2, 2.8284 and 4, with game win chances 75, 85.36 and 100 percent.</li>
            <li>State and settings tab: press Ideal angles and read S = 2.8284.</li>
            <li>Lower the weight to 0.7 and see S fall just below 2.</li>
            <li>Move one angle at a time and check that S only goes down.</li>
            <li>Detection efficiency tab: slide η to 0.8284, where S reaches 2.</li>
            <li>A finite experiment tab: 500 rounds, then repeat 200 times and compare the spread with the predicted standard error.</li>
          </ol>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">What the lab does and does not do</h2>
          <ul className="list-disc pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>CHSH values are exact matrix calculations, checked against NumPy. The best value over all settings agrees with a numerical search.</li>
            <li>The local bound is checked by enumerating all 16 deterministic strategies.</li>
            <li>The sampler matches the standard-error formula: 1,500 repeats gave a spread of 0.063 against 0.0632 predicted.</li>
            <li>Detection loss uses one simple rule, so the 82.84 percent threshold applies to that rule only.</li>
            <li>Not a loophole-free test. No source, detector or timing model, and no PR box simulation.</li>
          </ul>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-2">Reference tables</h2>
        <p className="text-sm text-ink-muted max-w-3xl mb-3">Computed by the same code as the lab.</p>
        <div className="space-y-6"><WorldsTable /><VisibilityTable /><EfficiencyTable /></div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-4">Eight guides</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {guides.map((g) => (
            <Link key={g.slug} href={`/bell-inequality-lab/${g.slug}`} className="rounded-xl border border-line bg-surface p-4 hover:border-quantum">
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
          {ex.map((e) => (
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
          <li><Link href="/entanglement-measures-lab" className="text-quantum hover:underline">Entanglement Measures Lab</Link></li>
          <li><Link href="/e91-qkd-lab" className="text-quantum hover:underline">E91 QKD Lab</Link></li>
          <li><Link href="/calculators/chsh-bell-test-calculator" className="text-quantum hover:underline">CHSH and Bell test calculator</Link></li>
          <li><Link href="/entanglement-visualizer/bell-inequality-and-chsh" className="text-quantum hover:underline">Bell inequality and CHSH</Link></li>
          <li><Link href="/entanglement-visualizer/chsh-game" className="text-quantum hover:underline">The CHSH game</Link></li>
          <li><Link href="/research/hensen-loophole-free-bell-test-2015" className="text-quantum hover:underline">Hensen loophole-free Bell test, 2015</Link></li>
          <li><Link href="/research/ekert-quantum-cryptography-bell-1991" className="text-quantum hover:underline">Ekert, 1991</Link></li>
          <li><Link href="/people/john-bell" className="text-quantum hover:underline">John Bell</Link></li>
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-4">Frequently asked questions</h2>
        <div className="space-y-4">{faq.map((f) => <div key={f.q}><h3 className="text-sm font-semibold text-ink mb-1">{f.q}</h3><p className="text-sm text-ink-muted leading-relaxed">{f.a}</p></div>)}</div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Sources and further reading</h2>
        <ul className="space-y-2 text-sm text-ink-muted">{references.map((r) => <li key={r.label}>{r.label}. {r.note}</li>)}</ul>
        <p className="text-xs text-ink-soft mt-2">References were written from memory of the original works. Check the originals for exact citations and for exact theorem statements.</p>
      </section>
    </div>
  );
      }
