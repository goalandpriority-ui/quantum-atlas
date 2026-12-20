import Link from "next/link";
import ChannelsLab from "@/components/ChannelsLab";
import { SummaryTable, ChoiTable, RepeatTable, ComposeTable } from "@/components/ChannelsTables";
import { guides, references, CHANNELS_REVIEWED } from "@/lib/content/channelsGuides";
import { makeMap, blochMap, semiAxes, choiEigenvalues, avgFidelityBloch, compose, iterate } from "@/lib/quantum/channels";
import { blochToRho, rhoToBloch } from "@/lib/quantum/density";
import { SITE_URL, SITE_NAME } from "@/lib/siteInfo";
import { LabGuideContents, InlineLabGuides } from "@/components/labs/InlineLabGuides";
import { ReferenceList } from "@/components/guide/GuideBlocks";

export const metadata = {
  title: "Quantum Channels Lab: Kraus operators, Choi matrix and the Bloch ball",
  description:
    "Explore qubit quantum channels: Kraus operators, the Choi matrix and complete positivity, the image of the Bloch ball, repeated use, composition and average gate fidelity. Seven channels and a map that is not one. A ten-part guide on the page, checked against NumPy and Qiskit, with seven opened sources.",
  alternates: { canonical: "/quantum-channels-lab" },
};

const faq = [
  { q: "What is a quantum channel?", a: "A linear, trace-preserving, completely positive map on density matrices. It describes any physical process on a system that interacts with an environment that is then ignored." },
  { q: "What are Kraus operators?", a: "Matrices K_i with ρ → Σ K_i ρ K_i† and Σ K_i† K_i = I. The set is not unique, and the smallest size equals the rank of the Choi matrix." },
  { q: "What is the Choi matrix?", a: "The 4 by 4 matrix obtained by applying the channel to half of an unnormalised entangled pair. The map is completely positive exactly when it has no negative eigenvalue." },
  { q: "Why is the transpose not a channel?", a: "It keeps states valid but its Choi matrix is the swap operator, with eigenvalues 1, 1, 1 and −1. Applied to half of an entangled pair it would give a non-state." },
  { q: "What does a channel do to the Bloch sphere?", a: "It maps it to an ellipsoid, r → M r + t. The semi-axes are the singular values of M, and unital channels have t = 0." },
  { q: "What is amplitude damping?", a: "Energy loss toward |0⟩. The transverse Bloch components shrink by √(1 − γ), z moves toward 1 by z → (1 − γ)z + γ, and the channel is not unital." },
  { q: "What is the average fidelity of a channel?", a: "1/2 + Tr(M)/6 for a qubit, which equals (Σ|Tr K|² + 2)/6. Depolarizing with p gives 1 − p/2." },
  { q: "Do channels commute?", a: "Not in general. A bit flip and amplitude damping give different results in the two orders, while amplitude damping and phase damping commute." },
  { q: "Is the lab exact?", a: "The maps, Choi eigenvalues and fidelities are exact matrix calculations. An independent script rebuilt every table with NumPy and Qiskit and agreed to rounding error. The T1 and T2 relation is stated under a Markov, exponential-decay model." },
  { q: "How does this differ from the Quantum Noise Lab?", a: "The Noise Lab focuses on noise models and experiments. This lab treats channels as mathematical objects: Kraus form, Choi test, Bloch image and composition." },
];

export default function Page() {
  const amp = makeMap("ampdamp", 0.4), dep = makeMap("depolarizing", 0.3), tr = makeMap("transpose", 0);
  const ab = blochMap(amp);
  const bfBA = rhoToBloch(compose(makeMap("ampdamp", 0.5), makeMap("bitflip", 0.3)).act(blochToRho(0.3, -0.4, 0.5)));
  const bfAB = rhoToBloch(compose(makeMap("bitflip", 0.3), makeMap("ampdamp", 0.5)).act(blochToRho(0.3, -0.4, 0.5)));
  const r20 = rhoToBloch(iterate(makeMap("ampdamp", 0.1), blochToRho(1, 0, 0), 20));
  const ex = [
    { q: "Depolarizing with p = 0.3. Semi-axes of the image, and average fidelity?", a: `${semiAxes(blochMap(dep).M).map((x) => x.toFixed(2)).join(", ")}, average fidelity ${avgFidelityBloch(blochMap(dep).M).toFixed(4)} (= 1 − p/2).` },
    { q: "Amplitude damping with γ = 0.4. Semi-axes and shift?", a: `${semiAxes(ab.M).map((x) => x.toFixed(4)).join(", ")}, shift (${ab.t.map((x) => x.toFixed(2)).join(", ")}).` },
    { q: "Choi eigenvalues of amplitude damping with γ = 0.4. How many Kraus operators are needed?", a: `${choiEigenvalues(amp).map((x) => x.toFixed(2)).join(", ")}. Two non-zero, so two operators.` },
    { q: "Choi eigenvalues of the transpose. Is it a channel?", a: `${choiEigenvalues(tr).map((x) => x.toFixed(2)).join(", ")}. It has a negative one, so it is not completely positive.` },
    { q: "Two amplitude dampings, 0.3 then 0.4. Equivalent single γ?", a: "γ = 1 − 0.7 × 0.6 = 0.58." },
    { q: "Bit flip 0.3 and amplitude damping 0.5 on the vector (0.3, −0.4, 0.5). z in the two orders?", a: `Bit flip first: ${bfAB[2].toFixed(2)}. Amplitude damping first: ${bfBA[2].toFixed(2)}.` },
    { q: "Amplitude damping γ = 0.1 applied 20 times to |+⟩. Bloch vector?", a: `(${r20.map((x) => x.toFixed(4)).join(", ")}), equal to x = 0.9^10 and z = 1 − 0.9^20.` },
  ];
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebApplication", name: "Quantum Channels Lab", url: `${SITE_URL}/quantum-channels-lab`, applicationCategory: "EducationalApplication", operatingSystem: "Any (web browser)", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, publisher: { "@type": "Organization", name: SITE_NAME } },
      { "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav className="text-xs text-ink-soft mb-4"><Link href="/tools" className="hover:underline">Tools</Link> / Quantum Channels Lab</nav>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-3">Quantum Channels Lab</h1>
      <p className="text-ink-muted max-w-3xl mb-2 leading-relaxed">
        A quantum channel is any physical process on a quantum state, including noise. This lab treats seven qubit channels as mathematical objects: their Kraus operators, the Choi matrix that tests complete positivity, the ellipsoid they make of the Bloch ball, what happens when they are repeated, and how they compose. It also includes the transpose, a map that looks harmless and is not a channel.
      </p>
      <p className="text-xs text-ink-soft mb-8">Reviewed {CHANNELS_REVIEWED}. New to this? On the first tab choose amplitude damping and step through the three planes, then open the Kraus and Choi tab and pick Transpose.</p>

      <ChannelsLab />

      <section className="mt-12 grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">A five-minute path</h2>
          <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>Bloch ball tab, amplitude damping with γ = 0.4: semi-axes 0.775, 0.775, 0.6 and a shift of 0.4 up the z axis. Not unital.</li>
            <li>Switch to depolarizing. The ball shrinks equally in every direction and the shift is zero.</li>
            <li>Kraus and Choi tab, Transpose: one Choi eigenvalue is −1, so the map is not completely positive.</li>
            <li>Repeated use tab, amplitude damping γ = 0.1 from |+⟩: watch x decay and z rise. Purity dips and then recovers.</li>
            <li>Choose thermal damping and note the fixed point at z = 0.6.</li>
            <li>Composition tab: bit flip then amplitude damping, then swap the order and see z change from 0.6 to 0.3.</li>
          </ol>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">What the lab does and does not do</h2>
          <ul className="list-disc pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>Maps, Bloch matrices, Choi eigenvalues, average fidelities and fixed points are exact calculations. An independent script rebuilt every table with NumPy and Qiskit, as the ninth part of the guide shows.</li>
            <li>Two ways of computing average fidelity, from the Bloch matrix and from the Kraus operators, agree to about 10⁻¹⁶, and Qiskit gives the same values.</li>
            <li>Composition rules within a family are verified at the level of 10⁻¹⁶.</li>
            <li>Single-qubit channels only, Markovian and with fixed parameters. No correlated noise and no time dependence.</li>
            <li>The relation between T1, T2 and the damping parameters is stated under an exponential-decay model, with the algebra shown in the guides.</li>
          </ul>
        </div>
      </section>

      <section id="guide" className="mt-12">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-2">The guide: from Kraus operators to gate errors</h2>
        <p className="text-sm text-ink-muted max-w-3xl mb-4 leading-relaxed">Ten parts, in order. The first says what a channel is and the second writes it with Kraus operators. The third tests complete positivity with the Choi matrix, and the fourth draws a channel as a map of the Bloch ball. The fifth covers amplitude and phase damping, the sixth composition and repeated use, and the seventh what a channel says about gate errors. The eighth reproduces the lab in NumPy, the ninth checks every table against an independent script with Qiskit, and the tenth says what the seven sources report. The tables are computed by the same code as the lab.</p>
        <LabGuideContents guides={guides} />
        <InlineLabGuides guides={guides} labPath="/quantum-channels-lab" tables={{ summary: <SummaryTable />, choi: <ChoiTable />, repeat: <RepeatTable />, compose: <ComposeTable /> }} />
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
          <li><Link href="/density-matrix-lab" className="text-quantum hover:underline">Density Matrix Lab</Link></li>
          <li><Link href="/quantum-noise-lab" className="text-quantum hover:underline">Quantum Noise Lab</Link></li>
          <li><Link href="/quantum-noise-lab#noise-channels-and-kraus-operators" className="text-quantum hover:underline">Noise Lab: Kraus operators</Link></li>
          <li><Link href="/dictionary/decoherence" className="text-quantum hover:underline">Dictionary: Decoherence</Link></li>
          <li><Link href="/dictionary/t1-t2-times" className="text-quantum hover:underline">Dictionary: T1 and T2 times</Link></li>
          <li><Link href="/dictionary/gate-fidelity" className="text-quantum hover:underline">Dictionary: Gate fidelity</Link></li>
          <li><Link href="/learn/density-matrices-mixed-states" className="text-quantum hover:underline">Learn: Density matrices and mixed states</Link></li>
          <li><Link href="/bloch-sphere#bloch-sphere-limits-mixed-and-entangled" className="text-quantum hover:underline">Bloch sphere: mixed and entangled states</Link></li>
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
