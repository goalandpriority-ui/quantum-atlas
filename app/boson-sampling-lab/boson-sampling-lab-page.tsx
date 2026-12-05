import Link from "next/link";
import BosonLab from "@/components/BosonLab";
import { HomTable, AverageTable, CostTable, LossTable } from "@/components/BosonTables";
import { guides, references, BOSON_REVIEWED } from "@/lib/content/bosonGuides";
import { haarUnitary, distribution, unitarityError, hom11, binom } from "@/lib/quantum/boson";
import { SITE_URL, SITE_NAME } from "@/lib/siteInfo";

export const metadata = {
  title: "Boson Sampling Lab: photon interference, permanents, output distributions and loss | QuantumAtlas",
  description:
    "Explore boson sampling with exact calculations: Hong-Ou-Mandel interference, output distributions of random linear-optical networks computed with permanents, bosons against distinguishable particles, the exponential cost of the permanent, and photon loss. Honest about what small simulations cannot show. 8 in-depth guides.",
  alternates: { canonical: "/boson-sampling-lab" },
};

const faq = [
  { q: "What is boson sampling?", a: "A task in which n identical photons enter a network of beam splitters and phase shifters and you sample the pattern of photons at the output. The probability of each pattern is the squared magnitude of a permanent of a submatrix of the network's unitary." },
  { q: "Why is it hard for classical computers?", a: "The permanent has no known efficient algorithm. The original paper argues that exact classical sampling would have unlikely consequences in complexity theory. The arguments about approximate sampling and about noisy experiments are weaker, and the matter is contested." },
  { q: "What is the Hong-Ou-Mandel effect?", a: "Two identical photons entering a 50:50 beam splitter on different inputs always leave in the same output. The probability of one in each output falls from one half for distinguishable photons to zero for identical ones." },
  { q: "What does the lab compute exactly?", a: "Every output probability of a random network for two to four photons in up to ten modes, with permanents, for identical bosons and for distinguishable particles. The totals are checked to equal one." },
  { q: "How was the engine checked?", a: "The probabilities for the four-mode Fourier network match an independent NumPy script exactly. Ryser's formula matches the brute-force permanent to rounding for sizes up to 7. The collision-free averages match a closed form within sampling scatter." },
  { q: "Does the lab show a quantum advantage?", a: "No. Everything here is small enough to enumerate on a laptop. It shows the mathematics, not a speed claim." },
  { q: "How does the permanent cost grow?", a: "About n times 2 to the n operations with Ryser's formula. The table converts that into time on a made-up machine: about half a minute at 30 photons, half a day at 40 and a couple of years at 50." },
  { q: "Is that the cost of simulating an experiment?", a: "No. A simulation draws samples and does not enumerate patterns, and there are classical algorithms that sample at a cost of order n 2^n per sample, as I recall. The table shows why enumeration fails, not what the best simulation costs." },
  { q: "What does photon loss do?", a: "If each photon survives with probability η, all n arrive with probability η^n, so the rate of complete events falls exponentially in n. Partial events and the effect of loss on hardness are more subtle, and the lab does not model them." },
  { q: "What is Gaussian boson sampling?", a: "A variant that uses squeezed light instead of single photons and replaces the permanent by a hafnian. The large published experiments use it. The lab does not implement it." },
  { q: "Has anyone matched the experiments classically?", a: "The site's research pages list the photonic advantage experiments and a later classical algorithm. I did not verify the details in this session, so read the pages and papers for what each reports." },
  { q: "Can I enter my own network?", a: "Not in this version. The lab draws random networks and fixed examples. The last guide shows how to build any network in Python." },
];

const terms: [string, string][] = [
  ["Mode", "One channel that light can occupy, such as a waveguide. A photon in a mode is a photon in that channel."],
  ["Unitary network", "A set of beam splitters and phase shifters, described by an m by m unitary matrix that maps input modes to output modes."],
  ["Beam splitter", "An element that sends light into two outputs with amplitudes set by its reflectivity."],
  ["Permanent", "Like a determinant, but every term is added with a plus sign. It gives the amplitude for identical bosons and has no known efficient algorithm."],
  ["Output pattern", "A list of how many photons are in each output mode, such as one in mode 2 and one in mode 5."],
  ["Collision", "Two or more photons landing in the same output mode."],
  ["Bunching", "The tendency of identical bosons to land together, compared with distinguishable particles."],
  ["Distinguishable", "Photons that differ in some property, such as arrival time or colour, so that their amplitudes do not interfere."],
  ["Haar-random", "Drawn uniformly from the set of unitary matrices. Used to avoid special structure."],
  ["Ryser's formula", "An inclusion-exclusion formula that computes a permanent in about n times 2 to the n steps."],
  ["Total variation distance", "Half the sum of absolute differences between two probability tables. The largest difference in probability that any event shows."],
  ["Loss", "The probability that a photon does not reach a detector. It cuts the rate of complete events as a power of the photon number."],
];

const myths: [string, string][] = [
  ["Boson sampling is a general quantum computer.", "It is a restricted device with a fixed task and no known practical use. It cannot run general algorithms."],
  ["The hard part is building the network.", "The network is passive and conceptually simple. The hard parts are single-photon sources, low loss and indistinguishable photons at scale."],
  ["Photons bunch in every pattern.", "Some patterns are enhanced and others are forbidden. In the lab's Fourier network example one pattern has probability zero for bosons and 12.5 percent for distinguishable particles."],
  ["The permanent is hard to define.", "It is as easy to write as the determinant. Computing it is the hard part."],
  ["A classical rebuttal shows the quantum experiment was trivial.", "A rebuttal addresses a particular noisy experiment and a particular classical algorithm. It does not settle whether the ideal task is hard."],
  ["Loss only slows the experiment down.", "Loss also changes which events are seen and the output distribution of partial events, and heavy loss can bring classical algorithms back into range."],
  ["If bosons collide more than particles, collisions are the hard part.", "In the regime with many modes collisions are rare, and the permanent for collision-free patterns remains hard."],
];

const checks = [
  "How many photons were detected in the largest events, and how often did such events occur?",
  "What were the transmission and the two-photon interference visibility, and how were they measured?",
  "What statistics were used to validate the output, and against which alternative models?",
  "What classical algorithm was used for the cost estimate, on what hardware, and when?",
  "Have classical responses been published since, and what did they reproduce?",
  "Does the task have any use, or is it a demonstration of sampling only?",
];

export default function Page() {
  const U = haarUnitary(6, 1), d = distribution(U, 3);
  const ex = [
    { q: "For two identical photons on a 50:50 beam splitter, what is the probability of one photon in each output?", a: `${(100 * hom11(0.5, 1)).toFixed(0)} percent. The two paths interfere destructively.` },
    { q: "For the same splitter with photon overlap 0.5, what is it?", a: `${(100 * hom11(0.5, 0.5)).toFixed(0)} percent, from (1 − x)/2.` },
    { q: "How many output patterns are there for 3 photons in 9 modes, and how many are collision-free?", a: `${binom(11, 3)} patterns and ${binom(9, 3)} collision-free ones, so about ${((100 * binom(9, 3)) / binom(11, 3)).toFixed(1)} percent on average for bosons.` },
    { q: "The Fourier network on four modes with photons in modes 0 and 1: what is the bosonic probability of one photon in mode 0 and one in mode 2?", a: "Zero, against 12.5 percent for distinguishable photons." },
    { q: "What is the ratio of the bosonic to the distinguishable probability for all n photons in one output mode?", a: "Exactly n factorial, for any network. All rows of the submatrix are equal, so the permanent is n! times a product." },
    { q: `A random six-mode network is drawn with a fixed seed here. How many patterns do three photons have, and does the total probability equal one?`, a: `${d.pat.length} patterns. The total is ${d.boson.reduce((a, b) => a + b, 0).toFixed(6)}, and the unitarity error of the matrix is about ${unitarityError(U).toExponential(0)}.` },
    { q: "If each photon survives with probability 0.9, how likely is it that all 20 arrive?", a: "0.9 to the 20th power, about 12 percent." },
    { q: "Roughly how many times longer does a permanent of 22 photons take than one of 20?", a: "About four to five times, since each added photon roughly doubles the work." },
  ];
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebApplication", name: "Boson Sampling Lab", url: `${SITE_URL}/boson-sampling-lab`, applicationCategory: "EducationalApplication", operatingSystem: "Any (web browser)", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, publisher: { "@type": "Organization", name: SITE_NAME } },
      { "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav className="text-xs text-ink-soft mb-4"><Link href="/tools" className="hover:underline">Tools</Link> / Boson Sampling Lab</nav>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-3">Boson Sampling Lab</h1>
      <p className="text-ink-muted max-w-3xl mb-3 leading-relaxed">
        Boson sampling asks a simple question about light. Send n identical photons into a network of beam splitters, one photon in each of the first n inputs, and look at which outputs they come out of. Each run gives a random pattern, and the probabilities of the patterns are given by permanents of submatrices of the network. The permanent is a close cousin of the determinant, and unlike the determinant it is not known to be efficiently computable. That is the whole reason this experiment has attracted attention.
      </p>
      <p className="text-ink-muted max-w-3xl mb-3 leading-relaxed">
        The lab starts with the smallest example, two photons on one beam splitter, where interference makes the photons leave together. It then computes every output probability for three or four photons in a random network, compares identical bosons with distinguishable particles, measures how the cost of the permanent grows, and shows what photon loss does to the rate of complete events. The numbers are exact, and the guides show how to reproduce them.
      </p>
      <p className="text-ink-muted max-w-3xl mb-3 leading-relaxed">
        What the lab cannot do is as important. Everything it computes is small enough to enumerate on a laptop, so it cannot show an advantage over classical computers, and it says nothing about the large photonic experiments beyond explaining the mathematics behind them. Whether those experiments are beyond classical reach is a matter of the best known classical algorithms, which keep changing, and the guides explain how to read such claims.
      </p>
      <p className="text-xs text-ink-soft mb-8">Reviewed {BOSON_REVIEWED}. New to this? Open the first tab and move the overlap slider from 1 to 0, then try the second tab with three photons in six modes and press New random network a few times.</p>

      <BosonLab />

      <section className="mt-12 grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">A five-minute path</h2>
          <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>Two photons tab: with r = 0.5 and x = 1 the chance of one photon in each output is zero. Drag x down and watch it rise to 50 percent.</li>
            <li>Change the reflectivity and see that the dip no longer reaches zero for an unbalanced splitter.</li>
            <li>Many photons tab: three photons, six modes. Read the collision-free percentages for bosons and for distinguishable particles and note which is higher.</li>
            <li>Press New random network several times. The numbers move, but the bosonic collision-free share stays near the closed form.</li>
            <li>Permanent cost tab: run the timing and look at how the time grows with n. Check the brute-force comparison line.</li>
            <li>Photon loss tab: set η = 0.9 and drag n from 5 to 50 and watch the probability that all photons arrive fall.</li>
            <li>Read the guide on Hong-Ou-Mandel interference, then the one on verification.</li>
          </ol>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">What the lab does and does not do</h2>
          <ul className="list-disc pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>Output probabilities are computed exactly with permanents for ideal single photons in a lossless network, and sum to one in every case shown.</li>
            <li>The four-mode Fourier network results match an independent NumPy script exactly. Ryser&apos;s formula matches a brute-force sum for n up to 7. The collision-free averages over random networks match the closed form C(m,n) / C(m+n−1,n) within the scatter of 60 draws.</li>
            <li>Random networks are drawn by orthonormalising complex Gaussian columns, and their unitarity error is about 10⁻¹⁶.</li>
            <li>The comparison with distinguishable particles uses the standard permanent of squared magnitudes. Partial distinguishability is modelled only for two photons.</li>
            <li>Loss is treated as independent survival of each photon, and only complete events are counted. Partial events, dark counts and threshold detectors are not modelled.</li>
            <li>Timings in the Permanent cost tab are measured in your browser and will differ between machines. The table of larger sizes is arithmetic on a made-up machine.</li>
            <li>No Gaussian boson sampling and no hafnians. No claim is made about any published experiment.</li>
            <li>At most four photons in ten modes in the interactive tab.</li>
          </ul>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Key ideas in plain words</h2>
        <dl className="grid md:grid-cols-2 gap-x-8 gap-y-3 text-sm">
          {terms.map(([t, dd]) => <div key={t}><dt className="font-semibold text-ink">{t}</dt><dd className="text-ink-muted leading-relaxed">{dd}</dd></div>)}
        </dl>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Common misconceptions</h2>
        <div className="space-y-3">
          {myths.map(([m, c]) => <div key={m} className="rounded-xl border border-line bg-surface p-4"><p className="text-sm font-semibold text-ink">{m}</p><p className="text-sm text-ink-muted mt-1 leading-relaxed">{c}</p></div>)}
        </div>
      </section>

      <section className="mt-10 rounded-2xl border border-line bg-surface p-6">
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Six questions to ask of any boson sampling claim</h2>
        <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">{checks.map((c) => <li key={c}>{c}</li>)}</ol>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-2">Reference tables</h2>
        <p className="text-sm text-ink-muted max-w-3xl mb-3">Computed by the same code as the lab. The table of averages takes a second to build.</p>
        <div className="space-y-6"><HomTable /><AverageTable /><CostTable /><LossTable /></div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-4">Eight guides</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {guides.map((g) => (
            <Link key={g.slug} href={`/boson-sampling-lab/${g.slug}`} className="rounded-xl border border-line bg-surface p-4 hover:border-quantum">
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
              <p className="text-sm text-ink-muted mt-2">{e.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mt-10 rounded-2xl border border-line bg-surface p-6">
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Related on QuantumAtlas</h2>
        <ul className="grid sm:grid-cols-2 gap-2 text-sm">
          <li><Link href="/algorithms/boson-sampling" className="text-quantum hover:underline">Algorithms: boson sampling</Link></li>
          <li><Link href="/algorithms/quantum-supremacy-sampling" className="text-quantum hover:underline">Algorithms: quantum supremacy sampling</Link></li>
          <li><Link href="/research/aaronson-arkhipov-boson-sampling-2011" className="text-quantum hover:underline">Research: Aaronson and Arkhipov, 2011</Link></li>
          <li><Link href="/research/zhong-jiuzhang-photonic-advantage-2020" className="text-quantum hover:underline">Research: Jiuzhang photonic advantage</Link></li>
          <li><Link href="/research/madsen-borealis-photonic-advantage-2022" className="text-quantum hover:underline">Research: Borealis photonic advantage</Link></li>
          <li><Link href="/research/oh-classical-algorithm-gaussian-boson-sampling-2024" className="text-quantum hover:underline">Research: classical algorithm for Gaussian boson sampling</Link></li>
          <li><Link href="/myths/quantum-supremacy-means-better-than-classical" className="text-quantum hover:underline">Myth: supremacy means better than classical</Link></li>
          <li><Link href="/dictionary/quantum-advantage" className="text-quantum hover:underline">Dictionary: quantum advantage</Link></li>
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
