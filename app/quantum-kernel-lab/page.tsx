import Link from "next/link";
import QKernelLab from "@/components/QKernelLab";
import { GramTable, AccuracyTable, ShotTable, ConcTable } from "@/components/QKTables";
import { guides, references, QK_REVIEWED } from "@/lib/content/qkernelGuides";
import { kernelValue, angleKernelClosed } from "@/lib/quantum/qkernel";
import { SITE_URL, SITE_NAME } from "@/lib/siteInfo";
import { LabGuideContents, InlineLabGuides } from "@/components/labs/InlineLabGuides";
import { ReferenceList } from "@/components/guide/GuideBlocks";

export const metadata = {
  title: "Quantum Kernel Lab: feature maps, kernel classification, shot noise and concentration",
  description:
    "Explore quantum kernel methods: the angle-encoding and ZZ feature maps, Gram matrices, kernel ridge classification against a tuned RBF baseline, shot noise and regularisation, and exponential concentration. Exact simulation, honest comparisons. A ten-part guide on the page, checked against Qiskit and scikit-learn, with eight opened sources.",
  alternates: { canonical: "/quantum-kernel-lab" },
};

const faq = [
  { q: "What is a quantum kernel?", a: "A similarity function k(x, x′) = |⟨φ(x)|φ(x′)⟩|², where φ(x) is a quantum state prepared from the input x by a feature-map circuit." },
  { q: "What is a feature map?", a: "A circuit that turns a classical input into a quantum state. The lab has angle encoding, which gives a product state, and the entangling ZZ map." },
  { q: "Do quantum kernels beat classical ones?", a: "Not in general. In the lab a tuned RBF kernel beats the ZZ kernel on two rings, interleaved arcs and XOR quadrants. The ZZ kernel wins only on data labelled by a property of its own states." },
  { q: "Why is the engineered dataset included?", a: "To show that a quantum kernel can express a pattern that matches its geometry. It is built to favour that kernel and is not evidence of advantage on real data." },
  { q: "What is kernel ridge classification?", a: "Solve (K + λI) α = y on the training Gram matrix and classify a new point by the sign of Σ α_i k(x, x_i)." },
  { q: "What does shot noise do?", a: "Each kernel entry on hardware is estimated from a finite number of shots. The noisy Gram matrix can have negative eigenvalues and ruin accuracy unless the regularisation is raised. The lab shows near-chance accuracy at λ = 0.01 and 92 to 96 percent at λ = 0.5." },
  { q: "What is exponential concentration?", a: "For random inputs and many qubits, kernel values shrink toward a multiple of 2^(−n) and vary less and less, so a classifier cannot tell inputs apart without exponentially many shots." },
  { q: "Is the quantum kernel hard to compute classically?", a: "Not at the sizes in the lab. Two qubits need four amplitudes. The claim of hardness is about wide maps, which are also the ones prone to concentration." },
  { q: "Is the lab a hardware simulation?", a: "No. It simulates ideal feature states exactly. Shot noise is modelled by binomial sampling, and gate and readout errors are not modelled." },
  { q: "Were the numbers checked?", a: "Yes. The ZZ kernel matches Qiskit's own zz_feature_map circuit to 3.8e-15, the accuracy table matches scikit-learn's KernelRidge in all 36 entries, and the angle-encoding kernel matches its closed form. The ninth part of the guide prints both scripts and their output." },
  { q: "Is the RBF baseline fair?", a: "It is a tuned RBF family with five widths, chosen on the test data, which is generous to the classical side. It is still one family, so it does not cover all classical methods." },
  { q: "Where can I read the original work?", a: "The sources list gives the 2019 experiment that introduced the ZZ-type map, the kernel view of quantum models, the power-of-data paper, a provable speed-up, the concentration paper and the bandwidth paper, all opened and summarised in the last part of the guide." },
];

const terms: [string, string][] = [
  ["Kernel", "A function that scores the similarity of two inputs. Methods like kernel ridge regression use only these scores."],
  ["Feature map", "The circuit that encodes a classical input into a quantum state."],
  ["Gram matrix", "The table of kernel values between all pairs of training points."],
  ["Positive semi-definite", "A property of valid Gram matrices: all eigenvalues are at least zero. Estimated matrices from finite shots can violate it."],
  ["Kernel ridge regression", "A method that fits weights to the Gram matrix with a regularisation term λ and predicts by a weighted sum of kernel values."],
  ["Regularisation λ", "A constant that keeps the solution smooth. It has to grow with the noise level."],
  ["Kernel-target alignment", "A number that measures how well the Gram matrix matches the label pattern, without training."],
  ["Shot noise", "The random error from estimating a probability by a finite number of repeated runs."],
  ["Concentration", "The tendency of kernel values to bunch near a small constant as the number of qubits grows."],
  ["RBF kernel", "The standard classical kernel exp(−γ‖x − x′‖²), used as a baseline."],
];

const myths: [string, string][] = [
  ["A quantum kernel is more powerful than any classical kernel.", "It is a particular similarity function. On three of the lab's four datasets a tuned RBF kernel is far better."],
  ["If a quantum kernel wins on a dataset, quantum helps.", "Check how the data was made. A kernel wins easily on data labelled by its own feature states."],
  ["Hard to simulate classically means useful for learning.", "A map close to random is hard to simulate and also concentrates, so its kernel values stop carrying information."],
  ["The kernel value is just read off a quantum computer.", "Each value is estimated from many shots, and a training set needs the whole table of them."],
  ["Noise only slightly lowers accuracy.", "With a small regularisation the lab's accuracy falls to about chance at every shot count up to 10,000."],
  ["Hardware demonstrations prove an advantage.", "The 2019 experiment that introduced the ZZ-type map used two qubits, which a laptop simulates exactly, and its authors only conjectured that wider versions are hard to simulate."],
];

export default function Page() {
  const kz = kernelValue("zz", [0.3, 1.1], [2.0, 4.5], 2), ka = kernelValue("angle", [0.3, 1.1], [2.0, 4.5]);
  const ex = [
    { q: "ZZ kernel with two repetitions between (0.3, 1.1) and (2.0, 4.5)?", a: `${kz.toFixed(4)}.` },
    { q: "Angle-encoding kernel between the same two points?", a: `${ka.toFixed(6)}, equal to cos²(0.85) cos²(1.7) = ${angleKernelClosed([0.3, 1.1], [2.0, 4.5]).toFixed(6)}.` },
    { q: "What is the kernel of any input with itself?", a: "1, because a state overlaps perfectly with itself." },
    { q: "Which kernel should win on two rings, and why?", a: "The tuned RBF kernel, because its geometry follows distances and a ring is a distance pattern. The lab's average is 100 percent for RBF against 57 to 69 percent for the ZZ kernel." },
    { q: "Standard error of a kernel entry near 0.5 with 100 shots?", a: "√(0.5 × 0.5/100) = 0.05." },
    { q: "Roughly what is the mean kernel value between random inputs for 10 qubits?", a: "A small multiple of 2^(−10) ≈ 0.001. The lab measures 0.0018." },
    { q: "Why does a larger λ help under shot noise?", a: "It must exceed the size of the noise in the Gram matrix, otherwise the solver fits the noise." },
  ];
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebApplication", name: "Quantum Kernel Lab", url: `${SITE_URL}/quantum-kernel-lab`, applicationCategory: "EducationalApplication", operatingSystem: "Any (web browser)", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, publisher: { "@type": "Organization", name: SITE_NAME } },
      { "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav className="text-xs text-ink-soft mb-4"><Link href="/tools" className="hover:underline">Tools</Link> / Quantum Kernel Lab</nav>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-3">Quantum Kernel Lab</h1>
      <p className="text-ink-muted max-w-3xl mb-3 leading-relaxed">
        Quantum kernel methods use a quantum computer to measure how similar two data points are, then hand those similarities to an ordinary learning algorithm. The idea is clean and the claims around it are often not. This lab simulates two feature maps exactly, trains a classifier with them, and compares the result with a tuned classical kernel, so you can see where the quantum kernel helps and where it clearly does not.
      </p>
      <p className="text-ink-muted max-w-3xl mb-3 leading-relaxed">
        Four tabs follow the story. First the similarity picture of a feature map. Then classification on four datasets, three standard and one engineered. Then what finite shots do to a Gram matrix, and finally how kernel values concentrate as the number of qubits grows. Every number comes from code that you can read in the guide below.
      </p>
      <p className="text-xs text-ink-soft mb-8">Reviewed {QK_REVIEWED}. New to this? Open the second tab, try the two-rings dataset, then the engineered one, and compare the quantum and RBF accuracies.</p>

      <QKernelLab />

      <section className="mt-12 grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">A five-minute path</h2>
          <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>Feature map tab, ZZ map: move the reference point and watch the similarity pattern change. Then switch to angle encoding and note the simpler, product-shaped pattern.</li>
            <li>Classify tab, two rings: the ZZ kernel does poorly and the RBF kernel is near perfect.</li>
            <li>Same tab, engineered dataset, two repetitions: the ZZ kernel is ahead, because the labels came from its own states.</li>
            <li>Shot noise tab: run at λ = 0.01 and see accuracy near chance, then at λ = 0.5.</li>
            <li>Concentration tab: run 2 to 10 qubits and watch the kernel values shrink toward 2^(−n).</li>
            <li>Read the parts of the guide on when quantum kernels help and on the hype cycle.</li>
          </ol>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">What the lab does and does not do</h2>
          <ul className="list-disc pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>Feature states, kernel values and Gram matrices are exact simulations, checked against Qiskit's ZZ feature map to 3.8e-15 for many inputs.</li>
            <li>The angle-encoding kernel is checked against its closed form.</li>
            <li>Accuracy tables average 20 random samples of 60 points, and scikit-learn reproduces every entry. A single sample has only 24 test points, so single runs vary by several points.</li>
            <li>The classical baseline is a tuned RBF family chosen on the test data, which is generous but covers only one family.</li>
            <li>Shot noise is simulated by binomial sampling. Gate errors, readout errors and compilation to real devices are not modelled.</li>
            <li>Two-dimensional inputs and up to ten qubits. No real-world dataset is used.</li>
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
          {myths.map(([m, c]) => <div key={m} className="rounded-xl border border-line bg-surface p-4"><p className="text-sm font-semibold text-ink">{m}</p><p className="text-sm text-ink-muted mt-1 leading-relaxed">{c}</p></div>)}
        </div>
      </section>

      <section className="mt-10 rounded-2xl border border-line bg-surface p-6">
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Five questions to ask of any quantum kernel claim</h2>
        <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
          <li>What was the dataset, and how was it made? Data labelled by the kernel's own feature states favours it by construction.</li>
          <li>What was the classical baseline, and how was it tuned? One family tuned on the test set is not the best classical method.</li>
          <li>How many qubits, and could a classical computer compute the kernel at that size?</li>
          <li>Were the kernel values exact or estimated from shots, and what regularisation was used?</li>
          <li>How large was the test set? With 24 points the error bar on an accuracy near 80 percent is about 8 points.</li>
        </ol>
      </section>

      <section id="guide" className="mt-12">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-2">The guide: from similarity scores to honest claims</h2>
        <p className="text-sm text-ink-muted max-w-3xl mb-4 leading-relaxed">Ten parts, in order. The first three define a quantum kernel, the two feature maps and kernel ridge classification. The fourth asks when a quantum kernel helps, using the lab's four datasets. The fifth and sixth cover the two practical obstacles, shot noise and exponential concentration. The seventh reads the headlines, and the eighth runs a short program. The ninth checks every number against Qiskit and scikit-learn, and the tenth says what each source reports. The four tables are computed in your browser by the same code as the lab and take a few seconds to build.</p>
        <LabGuideContents guides={guides} />
        <InlineLabGuides guides={guides} labPath="/quantum-kernel-lab" tables={{ gram: <GramTable />, acc: <AccuracyTable />, shot: <ShotTable />, conc: <ConcTable /> }} />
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
          <li><Link href="/algorithms/quantum-kernel-estimation" className="text-quantum hover:underline">Algorithms: quantum kernel estimation</Link></li>
          <li><Link href="/density-matrix-lab" className="text-quantum hover:underline">Density Matrix Lab</Link></li>
          <li><Link href="/quantum-noise-lab" className="text-quantum hover:underline">Quantum Noise Lab</Link></li>
          <li><Link href="/hhl-linear-systems-lab" className="text-quantum hover:underline">HHL Linear Systems Lab</Link></li>
          <li><Link href="/myths/quantum-supremacy-means-better-than-classical" className="text-quantum hover:underline">Myth: supremacy means better than classical</Link></li>
          <li><Link href="/hype-cycle#random-circuit-sampling-advantage" className="text-quantum hover:underline">Hype cycle: random circuit sampling</Link></li>
          <li><Link href="/dictionary/quantum-advantage" className="text-quantum hover:underline">Dictionary: quantum advantage</Link></li>
          <li><Link href="/future/quantum-advantage-2030-future" className="text-quantum hover:underline">Quantum advantage in 2030?</Link></li>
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
      
