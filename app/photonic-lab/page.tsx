import Link from "next/link";
import PhotonicLab from "@/components/PhotonicLab";
import { MziTable, NsTable, CzTable, LossTable } from "@/components/PhotonicTables";
import { guides, references, PHOTONIC_REVIEWED } from "@/lib/content/photonicGuides";
import { nsGate, czPost, mziVisibility, allPhotonsSurvive } from "@/lib/quantum/photonic";
import { SITE_URL, SITE_NAME } from "@/lib/siteInfo";

export const metadata = {
  title: "Photonic Qubit Lab: interferometers, the nonlinear-sign gate, photon interference and loss | QuantumAtlas",
  description:
    "Explore photonic quantum computing: dual-rail qubits and Mach-Zehnder interferometers, the heralded nonlinear-sign gate of the KLM scheme, a post-selected controlled-Z gate that works one time in nine, how photon distinguishability and loss spoil gates, and the arithmetic of resources. Honest about what ideal-component models cannot show. 8 in-depth guides.",
  alternates: { canonical: "/photonic-lab" },
};

const faq = [
  { q: "What is a photonic qubit?", a: "A qubit stored in a single photon, for example in which of two paths it takes (dual-rail), in its polarisation or in its arrival time. Light holds its quantum state well and travels fast, but photons barely interact with each other." },
  { q: "Why is it hard to make photons interact?", a: "Light beams pass through each other in vacuum and in most linear materials. Two-photon gates must therefore use interference, extra photons and detection to produce an effective interaction." },
  { q: "What is the Hong–Ou–Mandel effect?", a: "Two identical photons entering opposite inputs of a 50:50 beam splitter leave together by one output, because the amplitudes for leaving by different outputs cancel. It is the basic two-photon interference effect and also a way to measure how identical photons are." },
  { q: "How does the post-selected controlled-Z gate work?", a: "Two paths are overlapped on a beam splitter of transmissivity 1/3, the other two paths are dimmed to match, and only events with one photon at each qubit are kept. All four outcomes then have amplitude of size 1/3 and |11⟩ has a minus sign. The gate works with probability 1/9." },
  { q: "What is the nonlinear-sign gate?", a: "A heralded operation on a light mode that flips the sign of its two-photon part. It succeeds with probability 1/4 for any input in the ideal case, and it is the main building block of the Knill-Laflamme-Milburn scheme." },
  { q: "Why does a higher success probability mean a worse gate here?", a: "Because less interference means more events pass the coincidence test. In the lab, success rises from 1/9 to 2/9 as photons become fully distinguishable, while the fidelity falls from 1 to 0.25." },
  { q: "How sensitive is the gate to imperfect photons?", a: "In the lab's formula the infidelity is about 1.5 times the loss of overlap for small loss. An overlap of 0.99 gives a fidelity of 0.985." },
  { q: "Why is loss so damaging?", a: "The probability that all photons survive is (1 − loss) to the power photons times components. In the lab, 10 photons through 50 components at 1 percent loss per component survive with probability 0.0066." },
  { q: "Does the lab simulate a photonic quantum computer?", a: "No. It simulates ideal-component building blocks for a few photons. It does not model sources, detectors, drifting phases, fusion, or error correction." },
  { q: "How accurate is the engine?", a: "The amplitudes from permanents match a separate calculation that applies creation operators one at a time. The partial-distinguishability formula matches a calculation with explicit internal modes. The model itself assumes ideal components." },
  { q: "Is a boson sampler a photonic quantum computer?", a: "No. Boson sampling and Gaussian boson sampling are sampling tasks on a linear-optical network. The Boson Sampling Lab on this site covers them." },
  { q: "What do real photonic efforts use?", a: "As I recall, fusion-based and measurement-based approaches that join small entangled states by measurements. The fusion guide describes the idea, and the research and hardware pages on this site list specific work." },
];

const terms: [string, string][] = [
  ["Dual-rail qubit", "A single photon in one of two paths. Path 0 is the state |0⟩ and path 1 is the state |1⟩."],
  ["Beam splitter", "An optical element that sends a photon into a superposition of two paths, with an amplitude set by its reflectivity."],
  ["Phase shifter", "An element that delays one path relative to the other, which sets a phase."],
  ["Mach–Zehnder interferometer", "Two beam splitters with a phase shifter between them. It acts as a tunable single-qubit gate."],
  ["Fringe visibility", "How completely an interferometer's output can be switched on and off."],
  ["Two-photon interference", "The effect that identical photons meeting on a beam splitter bunch or anti-bunch because of interfering amplitudes."],
  ["Photon overlap", "A number between 0 and 1 for how identical two photons are. One means they cannot be told apart."],
  ["Post-selection", "Keeping only the events with a chosen detection pattern, which means the gate is verified only after the photons are consumed."],
  ["Heralding", "A detection that announces that an operation worked, without destroying the output."],
  ["Nonlinear-sign gate", "A heralded gate that flips the sign of the two-photon component of a mode."],
  ["Fusion", "A measurement that joins two small entangled photon states into a larger one when it succeeds."],
  ["Erasure", "An error whose location is known, such as a missing photon."],
];

const myths: [string, string][] = [
  ["Photons are perfect qubits because they do not decohere.", "Photons hold their state, but they are lost, and loss is the dominant error in photonic computing."],
  ["Photonic computers just need better beam splitters.", "Two-photon gates need identical photons, heralded operations and many extra photons, and their cost is mostly in sources, detectors and loss."],
  ["A higher success rate means a better gate.", "In the lab's controlled-Z gate, a higher success rate means less interference and a worse gate."],
  ["Boson samplers are photonic quantum computers.", "They run one sampling task. They are not universal."],
  ["Linear optics cannot be universal.", "With extra photons, detection and feedback it can, as the KLM scheme showed, at a large overhead."],
  ["Loss only reduces the rate.", "In a scheme that must keep every photon, loss ends the computation. Only in heralded schemes does it reduce the rate."],
  ["Identical photons are easy to get.", "Photons from different sources differ in timing, frequency and shape, and making them overlap is a major effort."],
];

const checks = [
  "How many photons were generated, how many were detected, and what is the total transmission?",
  "Is the quoted rate per attempt, or after multiplexing?",
  "What is the measured overlap or indistinguishability of the photons, and how was it measured?",
  "Was the result post-selected, and on what?",
  "Is the device a gate-based, fusion-based or sampling machine?",
  "How was the output verified, and against what classical baseline?",
];

export default function Page() {
  const n = nsGate([1, 1, 1]);
  const n1 = nsGate([1, 1, 1], 0.1);
  const c = czPost(1 / 3, Math.sqrt(1 / 3), 1);
  const c9 = czPost(1 / 3, Math.sqrt(1 / 3), 0.9);
  const ex = [
    { q: "What are the coincidence amplitudes of the controlled-Z gate for identical photons?", a: `${c.amps.map((x) => x.toFixed(3)).join(", ")} for 00, 01, 10 and 11. Each has magnitude 1/3 and the last has the opposite sign.` },
    { q: "What is the success probability of that gate on the |+⟩|+⟩ input?", a: `${c.success.toFixed(4)}, which is 1/9, since the four amplitudes each contribute 1/36.` },
    { q: "What happens to the gate if the photons have an overlap of 0.9?", a: `The fidelity falls to ${c9.fidelity.toFixed(3)} and the success probability rises to ${c9.success.toFixed(3)}, which matches F = (1 + v)/(2(2 − v)) and P = (2 − v)/9.` },
    { q: "What are the three amplitude factors of the ideal nonlinear-sign gate?", a: `${n.factors.map((x) => x.toFixed(2)).join(", ")} for 0, 1 and 2 photons, so the success probability is ${n.success.toFixed(2)} for every input.` },
    { q: "With an error angle of 0.1 radians, how far does the nonlinear-sign gate move from ideal?", a: `The infidelity is ${(1 - n1.fidelity).toExponential(1)} and the success probability ${n1.success.toFixed(3)} for an equal-weight input.` },
    { q: "What visibility do splitters of 0.45 and 0.55 reflectivity give?", a: `${mziVisibility(0.45, 0.55).toFixed(3)}, so about 2 percent of the contrast is lost.` },
    { q: "What is the chance that 10 photons all survive 50 components at 0.1 percent loss each?", a: `0.999 to the power 500 = ${allPhotonsSurvive(10, 50, 0.001).toFixed(3)}. This is this page's arithmetic.` },
    { q: "If each of 10 gates works with probability 1/9 and none can be repeated, what is the chance that all work?", a: `(1/9) to the power 10 = ${Math.pow(1 / 9, 10).toExponential(1)}. This is why post-selected gates do not scale.` },
  ];
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebApplication", name: "Photonic Qubit Lab", url: `${SITE_URL}/photonic-lab`, applicationCategory: "EducationalApplication", operatingSystem: "Any (web browser)", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, publisher: { "@type": "Organization", name: SITE_NAME } },
      { "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav className="text-xs text-ink-soft mb-4"><Link href="/tools" className="hover:underline">Tools</Link> / Photonic Qubit Lab</nav>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-3">Photonic Qubit Lab</h1>
      <p className="text-ink-muted max-w-3xl mb-3 leading-relaxed">
        A photonic quantum computer stores qubits in single photons, for example in which of two paths a photon takes. Light is the ideal carrier of quantum information: a photon in a waveguide holds its state until it is lost, and it moves at the speed of light. It is also the hardest carrier to compute with, because photons pass through each other without interacting. Single-qubit operations are easy, since beam splitters and phase shifters do them. Two-qubit gates must be made from interference, extra photons and detectors.
      </p>
      <p className="text-ink-muted max-w-3xl mb-3 leading-relaxed">
        This lab lets you handle the main pieces. You can tune a Mach–Zehnder interferometer and see how an imperfect beam splitter costs contrast, run the nonlinear-sign gate of the Knill–Laflamme–Milburn scheme and see what component errors do to it, build a post-selected controlled-Z gate that works one time in nine and watch it fall apart as the photons become distinguishable, and do the arithmetic of loss and repeated attempts that decides how large a photonic circuit can be.
      </p>
      <p className="text-ink-muted max-w-3xl mb-3 leading-relaxed">
        What it cannot show is a machine. It assumes ideal sources and detectors, and it handles a few photons. Fusion-based architectures, error correction and the sampling experiments are described in the guides but not simulated. The lab quotes no device numbers, and for those you should use the hardware pages and the manufacturers&apos; own documents.
      </p>
      <p className="text-xs text-ink-soft mb-8">Reviewed {PHOTONIC_REVIEWED}. New to this? Open the first tab and move a splitter away from 50:50, then go to the two-photon gate tab and lower the photon overlap while watching the fidelity and the success probability.</p>

      <PhotonicLab />

      <section className="mt-12 grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">A five-minute path</h2>
          <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>Interferometer tab: with both splitters at 0.5 the photon can be switched fully from one output to the other. Move one to 0.4 and read the lost contrast.</li>
            <li>Nonlinear-sign tab: read the three factors, 0.5, 0.5 and −0.5, and the success probability of 0.25. Raise the error angle and watch the factors drift apart.</li>
            <li>Two-photon gate tab: with the defaults the four amplitudes are ±1/3 and the success probability is 1/9. Lower the overlap to 0.9 and see the fidelity fall to 0.86 while the success rate goes up.</li>
            <li>Change the splitter transmissivity from 1/3 to 0.4 and compare how much that costs with a 10 percent loss of overlap.</li>
            <li>Loss tab: set 10 photons, 50 components and 1 percent loss, and read the survival probability. Then read the expected tries for a gate with a success probability of 1/9.</li>
            <li>Read the guide on distinguishability for the derivation of the formula behind the two-photon tab.</li>
          </ol>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">What the lab does and does not do</h2>
          <ul className="list-disc pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>Amplitudes for photons in a linear network are computed with permanents. They match a separate calculation that applies creation operators one at a time.</li>
            <li>The nonlinear-sign matrix is orthogonal to machine precision and gives factors 0.5, 0.5, −0.5 and a success probability of 1/4.</li>
            <li>The post-selected controlled-Z gate gives 1/9 for identical photons. The formula for partial distinguishability, F = (1 + v)/(2(2 − v)), is this page's own derivation, checked against a calculation with explicit internal modes.</li>
            <li>Sources and detectors are ideal, with no dark counts and no multi-photon emission.</li>
            <li>The component-error angle for the nonlinear-sign gate is a simple stand-in and is not a model of a device.</li>
            <li>The loss tab assumes equal independent loss at each component.</li>
            <li>The 1/16 for a controlled-Z from two NS gates, the one-half fusion success and the KLM overheads are cited from memory and are not simulated.</li>
            <li>No claim is made about the performance of any named device.</li>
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
          {myths.map(([mm, c2]) => <div key={mm} className="rounded-xl border border-line bg-surface p-4"><p className="text-sm font-semibold text-ink">{mm}</p><p className="text-sm text-ink-muted mt-1 leading-relaxed">{c2}</p></div>)}
        </div>
      </section>

      <section className="mt-10 rounded-2xl border border-line bg-surface p-6">
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Six questions to ask of any photonic quantum computing claim</h2>
        <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">{checks.map((q) => <li key={q}>{q}</li>)}</ol>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-2">Reference tables</h2>
        <p className="text-sm text-ink-muted max-w-3xl mb-3">Computed by the same code as the lab, so they agree with it. All components are ideal except for the errors named in each caption.</p>
        <div className="space-y-6"><MziTable /><NsTable /><CzTable /><LossTable /></div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-4">Eight guides</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {guides.map((g2) => (
            <Link key={g2.slug} href={`/photonic-lab/${g2.slug}`} className="rounded-xl border border-line bg-surface p-4 hover:border-quantum">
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
          <li><Link href="/dictionary/photonic-qubit" className="text-quantum hover:underline">Dictionary: photonic qubit</Link></li>
          <li><Link href="/research/knill-laflamme-milburn-linear-optics-2001" className="text-quantum hover:underline">Research: Knill, Laflamme, Milburn, 2001</Link></li>
          <li><Link href="/research/bartolucci-fusion-based-quantum-computation-2023" className="text-quantum hover:underline">Research: fusion-based computation</Link></li>
          <li><Link href="/research/zhong-jiuzhang-photonic-advantage-2020" className="text-quantum hover:underline">Research: Zhong et al., 2020</Link></li>
          <li><Link href="/research/madsen-borealis-photonic-advantage-2022" className="text-quantum hover:underline">Research: Madsen et al., 2022</Link></li>
          <li><Link href="/hardware/xanadu-borealis" className="text-quantum hover:underline">Hardware: Xanadu Borealis</Link></li>
          <li><Link href="/hardware/ntt-photonic" className="text-quantum hover:underline">Hardware: NTT photonic</Link></li>
          <li><Link href="/future/photonic-quantum-computing-future" className="text-quantum hover:underline">Future: photonic quantum computing</Link></li>
          <li><Link href="/learn/superconducting-vs-trapped-ion-vs-photonic-vs-neutral-atom" className="text-quantum hover:underline">Superconducting vs trapped-ion vs photonic vs neutral-atom</Link></li>
          <li><Link href="/boson-sampling-lab" className="text-quantum hover:underline">Boson Sampling Lab</Link></li>
          <li><Link href="/neutral-atom-lab" className="text-quantum hover:underline">Neutral-Atom Qubit Lab</Link></li>
          <li><Link href="/trapped-ion-lab" className="text-quantum hover:underline">Trapped-Ion Qubit Lab</Link></li>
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
