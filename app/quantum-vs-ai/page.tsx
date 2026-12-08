import Link from "next/link";
import QuantumOrAIPicker from "@/components/QuantumOrAIPicker";

export const metadata = {
  title: "Quantum Computing vs AI: The Complete Honest Comparison | QuantumAtlas",
  description:
    "A deep comparison of quantum computing and artificial intelligence: how each works, what each is good at, quantum machine learning explained, data loading limits, how AI helps quantum hardware, myths, careers and FAQs.",
};

export const revalidate = 86400;

const REVIEW = "November 2026";

const toc = [
  ["why-tricky", "Why the comparison is tricky"],
  ["how-ai-works", "How modern AI works"],
  ["how-quantum-works", "How quantum computing works"],
  ["table", "Side-by-side comparison"],
  ["capabilities", "Capability comparison"],
  ["data", "The data problem"],
  ["qml", "Quantum machine learning"],
  ["ai-for-quantum", "AI helping quantum"],
  ["accuracy-speed", "Accuracy and speed"],
  ["myths", "Myths"],
  ["careers", "Careers and skills"],
  ["future", "The future of both"],
  ["faq", "FAQ"],
  ["sources", "Sources"],
] as const;

const capabilityRows = [
  { task: "Recognising images, speech or text patterns", ai: "Excellent. This is the core strength of deep learning.", quantum: "No known advantage on real-world data.", edge: "ai" },
  { task: "Generating text, images, audio or code", ai: "Excellent. Large language and diffusion models are classical deep learning.", quantum: "No current application.", edge: "ai" },
  { task: "Factoring very large numbers", ai: "No efficient method; AI does not change the classical difficulty.", quantum: "Shor’s algorithm gives a superpolynomial speedup, at a scale no current hardware can reach.", edge: "quantum" },
  { task: "Simulating molecules and materials", ai: "Useful for approximations and speeding up parts of the calculation.", quantum: "Natural long-term fit; early results are small.", edge: "mixed" },
  { task: "Searching unsorted data", ai: "Uses indexes and embeddings once data has structure.", quantum: "Grover’s algorithm gives a proven quadratic speedup in query count.", edge: "quantum" },
  { task: "Training on massive real-world datasets", ai: "What modern AI is built for, on specialised hardware.", quantum: "No proven advantage; data loading is a barrier.", edge: "ai" },
  { task: "Running in production today", ai: "Deployed at very large scale in everyday products.", quantum: "Small cloud-accessible devices, mainly for research and learning.", edge: "ai" },
  { task: "Optimisation (routing, scheduling, portfolios)", ai: "Mature classical solvers and ML-guided heuristics.", quantum: "Research area (QAOA, annealing) with no established advantage.", edge: "mixed" },
  { task: "Controlling and correcting quantum hardware", ai: "Increasingly used for calibration and error decoding.", quantum: "The thing being controlled.", edge: "ai" },
];

const compareRows = [
  { a: "What it is", ai: "A family of statistical methods that learn patterns from data", q: "A different computational model that uses quantum states" },
  { a: "Runs on", ai: "Classical hardware, mainly GPUs and similar accelerators", q: "Qubits in specialised, cooled or laser-controlled devices" },
  { a: "Core operation", ai: "Huge numbers of matrix multiplications", q: "Unitary gates that create interference between amplitudes" },
  { a: "Needs data?", ai: "Yes, usually a lot", q: "No; the input is a problem description" },
  { a: "Output", ai: "Approximate answers with learned confidence", q: "Probabilistic measurement results from a designed circuit" },
  { a: "Where it is wrong", ai: "Gaps in training data, bias, hallucination", q: "Hardware noise and decoherence" },
  { a: "Maturity", ai: "Mainstream and widely deployed", q: "Early stage; error-corrected machines are emerging in labs" },
  { a: "Proven speedups", ai: "Not framed this way; progress comes from scale and methods", q: "Specific, mathematically proven for narrow tasks" },
  { a: "Access", ai: "Open-source libraries and cloud APIs", q: "Cloud access to small devices and simulators" },
  { a: "Main bottleneck", ai: "Data, compute and energy", q: "Qubit quality, error correction and scale" },
];

const qmlRows = [
  { name: "Quantum kernels", idea: "Map data into a quantum feature space and use it in a classical classifier such as a support vector machine.", status: "Demonstrated on small, specially built datasets. Advantage on real-world data not shown." },
  { name: "Variational quantum classifiers", idea: "A parameterised circuit is trained like a small neural network.", status: "Trainability problems (barren plateaus) and noise limit scale; classical models usually match them." },
  { name: "Quantum linear algebra (HHL and relatives)", idea: "Solve linear systems or find principal components with fewer steps.", status: "Strong assumptions about data loading and readout; some speedups were matched by classical algorithms." },
  { name: "Quantum sampling and generative models", idea: "Use quantum devices to sample from hard distributions.", status: "Research stage; no practical advantage established." },
  { name: "Quantum-inspired classical algorithms", idea: "Classical algorithms using ideas from quantum methods.", status: "Real and sometimes competitive, and a main reason claimed speedups get narrowed." },
];

const myths = [
  ["Quantum computers will make AI superintelligent.", "Nothing in the theory links qubits to general intelligence. AI progress today depends on data, algorithms and classical compute. Quantum hardware is not a missing ingredient."],
  ["Quantum AI already exists and is better than normal AI.", "“Quantum AI” is often a marketing label. Existing quantum machine learning demonstrations are small research experiments, not products that outperform deployed AI systems."],
  ["AI will crack quantum-safe encryption.", "AI is a pattern learner, not a mathematical shortcut. Post-quantum schemes are designed so that no known classical or quantum algorithm, learned or otherwise, solves them efficiently."],
  ["Quantum computers could train ChatGPT-style models faster.", "Training moves huge volumes of data through matrix operations. Getting that data into a quantum computer is a bottleneck, and no known quantum algorithm accelerates this workload in practice."],
  ["A quantum computer is a kind of AI.", "It is a computing device with no ability to learn by itself. It runs whatever algorithm it is given."],
  ["AI and quantum are racing to replace each other.", "They address different problems. Most expected overlap is cooperative, such as AI helping control quantum devices."],
  ["Quantum computing will cut AI’s energy use.", "There is no demonstrated route to this. Quantum computers have their own large energy needs for cooling and control, and no workload has been shown to run more efficiently."],
  ["You must pick one field.", "They share maths and tools. Linear algebra, probability, Python and optimisation are useful in both."],
];

const faq = [
  { q: "Will quantum computing replace AI?", a: "No. They do different jobs. AI excels at learning patterns from data. Quantum computers are expected to excel at a narrow set of problems such as quantum simulation and factoring. Neither replaces the other." },
  { q: "Is quantum machine learning real?", a: "It is a real research field with real experiments, but it has not yet delivered a practical advantage over classical machine learning on real-world problems. Some theoretical separations exist for specially constructed tasks." },
  { q: "Can AI help build quantum computers?", a: "Yes. Machine learning is used for qubit calibration, pulse design, circuit compilation and decoding errors in error-correcting codes. Google DeepMind and Google Quantum AI published a neural-network decoder called AlphaQubit in 2024." },
  { q: "Can quantum computers speed up large language models?", a: "No known quantum algorithm does this in practice. Training and running these models involves moving very large datasets and weights, which is a poor fit for current quantum devices." },
  { q: "Which is more accurate, AI or quantum computing?", a: "The question does not have a single answer. AI accuracy depends on the model and task. Quantum computers are judged by gate fidelity, coherence time and circuit depth. Any single accuracy percentage quoted for either is likely misleading." },
  { q: "Which should I learn first?", a: "If you want a job soon, machine learning has far more openings. If you are curious about physics and mathematics and willing to wait for the field to mature, quantum computing is a rewarding path. Many skills overlap, so you can start with either." },
  { q: "Do I need AI skills to work in quantum computing?", a: "Not always, but they help. Machine learning shows up in hardware calibration, error decoding, compilation and data analysis, so people with both skill sets are valued." },
  { q: "What is a barren plateau?", a: "It is a training problem in variational quantum circuits where gradients become exponentially small as circuits grow, making them very hard to train. See our dictionary entry for details." },
  { q: "Is quantum AI a good investment theme?", a: "This site cannot give financial advice. Be careful with claims that attach the label quantum AI to a product, since the term has no fixed technical meaning." },
];

const sources = [
  { t: "Biamonte et al. (2017). Quantum machine learning. Nature 549, 195–202.", u: "https://arxiv.org/abs/1611.09347" },
  { t: "Harrow, Hassidim, Lloyd (2009). Quantum algorithm for linear systems of equations. Physical Review Letters 103.", u: "https://arxiv.org/abs/0811.3171" },
  { t: "Aaronson, S. (2015). Read the fine print. Nature Physics 11, 291–293.", u: "" },
  { t: "Havlíček et al. (2019). Supervised learning with quantum-enhanced feature spaces. Nature 567, 209–212.", u: "https://arxiv.org/abs/1804.11326" },
  { t: "McClean et al. (2018). Barren plateaus in quantum neural network training landscapes. Nature Communications 9.", u: "https://arxiv.org/abs/1803.11173" },
  { t: "Tang, E. (2019). A quantum-inspired classical algorithm for recommendation systems. STOC 2019.", u: "https://arxiv.org/abs/1807.04271" },
  { t: "Huang et al. (2021). Power of data in quantum machine learning. Nature Communications 12.", u: "https://arxiv.org/abs/2011.01938" },
  { t: "Liu, Arunachalam, Temme (2021). A rigorous and robust quantum speed-up in supervised machine learning. Nature Physics 17.", u: "https://arxiv.org/abs/2010.02174" },
  { t: "Carleo, G. and Troyer, M. (2017). Solving the quantum many-body problem with artificial neural networks. Science 355.", u: "https://arxiv.org/abs/1606.02318" },
  { t: "Bausch et al. (2024). Learning high-accuracy error decoding for quantum processors (AlphaQubit). Nature.", u: "" },
  { t: "Preskill, J. (2018). Quantum computing in the NISQ era and beyond. Quantum 2, 79.", u: "https://arxiv.org/abs/1801.00862" },
];

export default function QuantumVsAIPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
      { "@type": "Article", headline: "Quantum Computing vs AI: The Complete Honest Comparison", author: { "@type": "Organization", name: "QuantumAtlas" }, dateModified: "2026-11-30" },
    ],
  };

  return (
    <article className="max-w-content mx-auto px-6 py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <p className="font-mono text-xs uppercase tracking-widest text-quantum mb-2">Comparison guide</p>
      <h1 className="font-serif text-4xl md:text-5xl font-semibold text-ink mb-5 max-w-3xl">Quantum Computing vs AI: The Complete Honest Comparison</h1>
      <p className="text-lg text-ink-muted leading-relaxed max-w-2xl mb-3">
        Quantum computing and artificial intelligence are often named together as the technologies that will define the
        future. They are not rivals, and they are not the same thing. This guide explains how each works, what each does
        well, where they genuinely meet, and why most claims about “quantum AI” deserve a careful second look.
      </p>
      <p className="text-sm text-ink-soft max-w-2xl mb-10">About a 25 minute read. Last reviewed {REVIEW}. Sources are listed at the end.</p>

      <nav aria-label="Contents" className="rounded-xl border border-line bg-paper p-5 max-w-2xl mb-12">
        <p className="font-mono text-[11px] uppercase tracking-widest text-ink-soft mb-3">In this guide</p>
        <ol className="grid sm:grid-cols-2 gap-x-6 gap-y-1.5 text-sm list-decimal list-inside">
          {toc.map(([id, label]) => (<li key={id}><a href={`#${id}`} className="text-quantum hover:underline">{label}</a></li>))}
        </ol>
      </nav>

      <div className="prose-quantum max-w-2xl">
        <blockquote>
          <strong>The short version.</strong> AI is a mature set of statistical methods that learn patterns from data on
          classical computers. Quantum computing is a new computing model with proven advantages for a few narrow tasks.
          Today, AI does far more useful work. The most real connection between them is AI helping to build and run
          quantum computers, not quantum computers speeding up AI.
        </blockquote>

        <h2 id="why-tricky">Why this comparison is tricky</h2>
        <p>
          Asking whether quantum computing or AI is better is like asking whether a microscope or a telescope is better. They
          are different instruments. One is a family of techniques (machine learning) that runs on conventional
          hardware. The other is a family of machines (quantum computers) that runs special algorithms. You can use AI on a
          quantum computer’s data, run a quantum algorithm as part of an AI pipeline, or use AI to tune a quantum chip. Because
          the two sit at different layers, comparing them head to head produces confusion.
        </p>
        <p>
          Marketing makes this worse. Terms like “quantum AI” are used for everything from genuine research to ordinary software with
          a futuristic label. The sections below give you a way to tell them apart.
        </p>

        <h2 id="how-ai-works">How modern AI works</h2>
        <p>
          Most of what people call AI today is <strong>machine learning</strong>, and most of the recent progress is
          <strong> deep learning</strong>. A neural network is a mathematical function with millions or billions of adjustable
          numbers called parameters. During training, the network is shown many examples, its errors are measured, and the
          parameters are nudged to reduce those errors. Repeat that billions of times and the network learns to recognise
          faces, translate languages or predict the next word in a sentence.
        </p>
        <p>
          Underneath, the workload is dominated by <strong>matrix multiplication</strong>: multiplying large grids of numbers
          together. Graphics processors turned out to be excellent at this, which is why GPUs and similar accelerators
          power the field. Large language models extend the idea. They are trained on huge text collections, and their
          abilities come from scale in data, parameters and compute, together with architectural advances like the
          transformer.
        </p>
        <h3>What AI is good at, and where it fails</h3>
        <ul>
          <li><strong>Strong:</strong> perception (vision, speech), language, recommendation, forecasting from historical data, and pattern discovery in large datasets.</li>
          <li><strong>Weak:</strong> tasks needing guaranteed correctness, reasoning far outside the training data, and anything where the right answer is a precise mathematical fact that has no pattern to learn.</li>
          <li><strong>Known issues:</strong> bias from training data, confident mistakes (often called hallucinations), high energy and compute cost, and difficulty explaining why a model gave an answer.</li>
        </ul>
        <p>
          The last point is important for this comparison. AI does not make hard mathematical problems easy. A language
          model cannot factor a 2,048-bit number, because there is no pattern in the data that gives the factors. Statistical
          learning is a powerful tool for a particular type of problem, not a universal solver.
        </p>

        <h2 id="how-quantum-works">How quantum computing works</h2>
        <p>
          A quantum computer stores information in <Link href="/dictionary/qubit">qubits</Link>, which can be in{" "}
          <Link href="/dictionary/superposition">superposition</Link> and can be <Link href="/dictionary/entanglement">entangled</Link>. A program
          is a circuit of reversible gates that arranges <Link href="/dictionary/quantum-interference">interference</Link> so that wrong answers
          cancel and right answers reinforce. It does not try everything at once and pick the best. It exploits structure in
          certain problems. The full story is in our <Link href="/quantum-vs-classical">quantum vs classical comparison</Link>.
        </p>
        <p>
          Three facts matter for the AI comparison. First, quantum speedups are proven only for specific tasks: factoring,
          quantum simulation, and a quadratic speedup for unstructured search. Second, today’s devices are{" "}
          <Link href="/dictionary/nisq">noisy and small</Link>, so large problems are out of reach. Third, a quantum computer has no memory
          of past examples and no ability to learn on its own. It runs the algorithm it is given.
        </p>

        <h2 id="table">Side-by-side comparison</h2>
      </div>

      <div className="overflow-x-auto my-8 max-w-4xl">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-quantum-50">
              <th className="text-left p-3 border border-line font-semibold text-ink w-1/4">Aspect</th>
              <th className="text-left p-3 border border-line font-semibold text-ink w-[37.5%]">AI / machine learning</th>
              <th className="text-left p-3 border border-line font-semibold text-quantum w-[37.5%]">Quantum computing</th>
            </tr>
          </thead>
          <tbody>
            {compareRows.map((r, i) => (
              <tr key={r.a} className={i % 2 === 0 ? "bg-surface" : "bg-paper"}>
                <td className="p-3 border border-line font-semibold text-ink">{r.a}</td>
                <td className="p-3 border border-line text-ink-muted">{r.ai}</td>
                <td className="p-3 border border-line text-ink-muted">{r.q}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="prose-quantum max-w-2xl">
        <h2 id="capabilities">Capability comparison: who does what</h2>
      </div>

      <div className="overflow-x-auto my-8 max-w-4xl">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-quantum-50">
              <th className="text-left p-3 border border-line font-semibold text-ink w-1/4">Task</th>
              <th className="text-left p-3 border border-line font-semibold text-ink w-[30%]">AI / machine learning</th>
              <th className="text-left p-3 border border-line font-semibold text-ink w-[30%]">Quantum computing</th>
              <th className="text-left p-3 border border-line font-semibold text-ink w-[12%]">Edge</th>
            </tr>
          </thead>
          <tbody>
            {capabilityRows.map((row, i) => (
              <tr key={row.task} className={i % 2 === 0 ? "bg-surface" : "bg-paper"}>
                <td className="p-3 border border-line font-medium text-ink">{row.task}</td>
                <td className="p-3 border border-line text-ink-muted">{row.ai}</td>
                <td className="p-3 border border-line text-ink-muted">{row.quantum}</td>
                <td className="p-3 border border-line text-center">
                  {row.edge === "ai" && <span className="inline-block bg-paper text-ink-soft font-mono text-[11px] px-2 py-0.5 rounded-full border border-line">AI</span>}
                  {row.edge === "quantum" && <span className="inline-block bg-quantum-50 text-quantum font-mono text-[11px] px-2 py-0.5 rounded-full font-semibold">Quantum (long term)</span>}
                  {row.edge === "mixed" && <span className="inline-block bg-collapse-50 text-collapse font-mono text-[11px] px-2 py-0.5 rounded-full">Mixed</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <QuantumOrAIPicker />

      <div className="prose-quantum max-w-2xl">
        <h2 id="data">The data problem: why quantum struggles with big data</h2>
        <p>
          Modern AI is data hungry. Training sets can contain billions of examples, and moving that data through memory is a
          major part of the cost. This is where quantum approaches face their hardest obstacle.
        </p>
        <h3>Loading classical data</h3>
        <p>
          A quantum algorithm works on a quantum state. To use a classical dataset, you first have to encode it into
          qubits. Done naively, that costs time proportional to the size of the data, which cancels out any speedup
          that comes later. Proposals for a quantum random access memory (qRAM) could make loading faster, but they are
          hard to build and rely on assumptions that have not been realised in hardware. This issue is a central point of
          Scott Aaronson’s “Read the fine print” article.
        </p>
        <h3>Reading out results</h3>
        <p>
          Measurement returns a limited amount of classical information. An AI model wants thousands or millions of output
          numbers. A quantum computer can usually deliver only a handful of bits per run, and extracting a full vector
          requires repeating the experiment many times. Algorithms that promise an exponential speedup typically
          return only a summary, such as a single number derived from the solution, rather than the whole answer.
        </p>
        <h3>The scale gap</h3>
        <p>
          Frontier AI systems use clusters of many thousands of accelerators and enormous amounts of memory. Quantum
          processors today have from tens to a few thousand physical qubits, and only a handful of
          error-corrected logical qubits. Even if a quantum method were better in principle, the hardware to apply it at AI
          scale does not exist. The <Link href="/hardware">hardware database</Link> lists real devices and their specifications so you can see this gap yourself.
        </p>

        <h2 id="qml">Quantum machine learning: where the two fields actually meet</h2>
        <p>
          <Link href="/dictionary/quantum-machine-learning">Quantum machine learning</Link> (QML) asks whether quantum circuits can
          speed up or improve parts of machine learning. It is a serious research area with real papers and real
          experiments, and it is also one of the most over-hyped. The main approaches are summarised below.
        </p>
      </div>

      <div className="overflow-x-auto my-8 max-w-4xl">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-quantum-50">
              <th className="text-left p-3 border border-line font-semibold text-ink">Approach</th>
              <th className="text-left p-3 border border-line font-semibold text-ink">Idea</th>
              <th className="text-left p-3 border border-line font-semibold text-ink">Status</th>
            </tr>
          </thead>
          <tbody>
            {qmlRows.map((r, i) => (
              <tr key={r.name} className={i % 2 === 0 ? "bg-surface" : "bg-paper"}>
                <td className="p-3 border border-line font-semibold text-ink">{r.name}</td>
                <td className="p-3 border border-line text-ink-muted">{r.idea}</td>
                <td className="p-3 border border-line text-ink-muted">{r.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="prose-quantum max-w-2xl">
        <h3>Quantum kernels</h3>
        <p>
          A kernel method measures how similar two data points are. A quantum kernel computes that similarity using a quantum
          circuit, mapping data into a space that may be hard to reach classically. In 2019, a team from IBM reported using
          such a method on a small superconducting processor. Later theoretical work showed there exist learning
          problems built on cryptographic assumptions where a quantum kernel method has a proven edge over any efficient
          classical learner. These tasks are artificial. For real-world data, researchers such as Huang and
          colleagues showed in 2021 that access to data can let classical models close much of the gap, so the practical
          case remains open.
        </p>
        <h3>Variational circuits and barren plateaus</h3>
        <p>
          A variational quantum circuit has adjustable gate angles that are tuned by a classical optimiser, much as a
          neural network’s weights are tuned. The approach suits noisy hardware because the circuits are short. The
          trouble, identified by McClean and colleagues in 2018, is the{" "}
          <Link href="/dictionary/barren-plateau">barren plateau</Link>: for many circuit designs the gradients shrink exponentially with the
          number of qubits, so training stalls. Later work suggested that circuits designed to avoid barren plateaus can
          sometimes be simulated efficiently on classical computers, which would remove their quantum advantage. This is an
          active research debate.
        </p>
        <h3>Linear algebra and HHL</h3>
        <p>
          Many machine learning methods boil down to linear algebra, which prompted excitement about the{" "}
          <Link href="/algorithms/hhl-algorithm">HHL algorithm</Link>, an exponentially fast method to solve certain systems of linear equations.
          The catches are the ones above: efficient data loading, a well-conditioned matrix, and a need only for a summary of
          the answer. In 2018, Ewin Tang showed that a flagship quantum recommendation algorithm could be matched by a classical
          algorithm inspired by it, leading to a wave of “dequantization” results. These do not show that quantum
          computers are useless, but they show that comparisons must always be made against the best classical
          algorithm, including ones that have not been discovered yet.
        </p>
        <h3>A fair summary of QML</h3>
        <p>
          There is no accepted example today of a quantum machine learning method that beats the best classical method on a
          practical, real-world task. There are theoretical separations on constructed problems, intriguing small experiments,
          and many unanswered questions. The most promising direction may be learning from quantum data, such as the outputs of
          quantum sensors or quantum simulations, where a quantum learner has a natural advantage because the input is already
          quantum. Read our summary of <Link href="/research/havlicek-quantum-enhanced-feature-spaces-2019">the Havlíček et al. quantum kernel paper</Link>, or try one in the <Link href="/quantum-kernel-lab">Quantum Kernel Lab</Link>.
        </p>

        <h2 id="ai-for-quantum">The direction that works today: AI helping quantum</h2>
        <p>
          While quantum helping AI remains speculative, AI helping quantum computing is already producing results. Quantum hardware
          is hard to control and generates complex data, which is the kind of problem machine learning handles well.
        </p>
        <ul>
          <li><strong>Error decoding.</strong> Error-correcting codes produce a stream of syndrome measurements that must be interpreted quickly to work out which errors occurred. Google DeepMind and Google Quantum AI published a neural-network decoder named AlphaQubit in 2024 that matched or beat strong conventional decoders in their tests on real and simulated data. See <Link href="/dictionary/syndrome-measurement">syndrome measurement</Link> and the <Link href="/dictionary/surface-code">surface code</Link>.</li>
          <li><strong>Calibration and control.</strong> Each qubit needs its control pulses tuned, and those settings drift. Machine learning and automated optimisation reduce the manual effort and help keep devices stable.</li>
          <li><strong>Circuit compilation and design.</strong> Reinforcement learning and search methods help find shorter circuits and better layouts for a particular device.</li>
          <li><strong>Simulating quantum systems classically.</strong> Neural-network representations of quantum states, introduced by Carleo and Troyer in 2017, let classical computers approximate certain many-body systems. This is useful research, and also a competitor that quantum simulation must beat.</li>
          <li><strong>Chemistry and materials.</strong> Machine-learned force fields and AI structure-prediction systems (AlphaFold earned a share of the 2024 Nobel Prize in Chemistry) are strong classical baselines. They raise the bar for any quantum chemistry claim.</li>
        </ul>
        <p>
          This last point is worth stressing. AI is not only a partner of quantum computing but also a moving target for it. Each
          advance in AI-driven chemistry or simulation pushes out the problem size at which quantum computers would be needed.
        </p>

        <h2 id="accuracy-speed">Accuracy and speed: why a single number is a red flag</h2>
        <p>
          You may see claims such as “quantum computers are 99% accurate” or “quantum is a million times faster than AI”.
          Treat these as warning signs. Both quantities depend on the task and the test.
        </p>
        <h3>Accuracy</h3>
        <p>
          For AI, accuracy is measured per task and per model on a defined test set. A model that is 99% accurate on one
          benchmark may do far worse on a different one. For quantum computers, the relevant numbers are different:{" "}
          <Link href="/dictionary/gate-fidelity">gate fidelity</Link>, readout error, <Link href="/dictionary/coherence-time">coherence time</Link> and circuit
          depth. These describe how reliably hardware performs operations, not how often an answer is right.
        </p>
        <h3>Speed</h3>
        <p>
          The honest framing is by algorithm. Quantum computers have proven speedups for specific algorithms:
          <Link href="/algorithms/shors-algorithm"> Shor’s</Link> for factoring (superpolynomial) and{" "}
          <Link href="/algorithms/grovers-algorithm">Grover’s</Link> for search (quadratic). For mainstream AI training there is no proven
          speedup. Our <Link href="/algorithms">algorithms database</Link> lists the speedup type for each known algorithm.
        </p>

        <h2 id="myths">Myths about quantum computing and AI</h2>
        {myths.map(([m, c], i) => (
          <div key={i}>
            <h3>{i + 1}. “{m}”</h3>
            <p>{c}</p>
          </div>
        ))}
        <p>See also our <Link href="/myths">myths page</Link> and the guide to <Link href="/news/how-to-read-quantum-news">reading quantum news without falling for hype</Link>.</p>

        <h3>How to spot “quantum AI” hype</h3>
        <ul>
          <li>The claim names no specific algorithm, hardware or benchmark.</li>
          <li>There is no comparison with the best classical or AI baseline on the same task.</li>
          <li>The demonstration uses a tiny dataset, but the headline talks about industry transformation.</li>
          <li>Speed or accuracy is given as one number with no explanation of how it was measured.</li>
          <li>The product works the same way when you remove the word “quantum”.</li>
        </ul>

        <h2 id="careers">Careers and skills</h2>
        <p>
          The job markets are very different in size. Machine learning and data roles are numerous in India, Singapore, the
          United States and elsewhere, across almost every industry. Quantum roles are fewer, concentrated in hardware
          companies, research labs, cloud providers, and a growing set of software and applications start-ups, and they
          often ask for advanced degrees, although software and operations roles exist as well. Check live listings on our{" "}
          <Link href="/jobs">jobs hub</Link> and country pages such as <Link href="/jobs/india">India</Link>,{" "}
          <Link href="/jobs/singapore">Singapore</Link> and <Link href="/jobs/united-states">the United States</Link>.
        </p>
        <h3>Skills that overlap</h3>
        <ul>
          <li><strong>Linear algebra and probability:</strong> the language of both fields.</li>
          <li><strong>Python:</strong> used by PyTorch and TensorFlow as well as Qiskit, Cirq and PennyLane.</li>
          <li><strong>Optimisation:</strong> gradient-based training in AI and parameter tuning in variational quantum circuits.</li>
          <li><strong>Numerical thinking:</strong> noise, approximation and error analysis.</li>
        </ul>
        <h3>A sensible path</h3>
        <p>
          If your goal is employment in the next year or two, building solid machine learning skills gives the widest
          choice, and you can add quantum later. If you are drawn to physics and long-term research, start with the
          quantum fundamentals and keep Python and machine learning in your toolkit, because hardware companies value
          people who can do both. Start with the <Link href="/courses">course catalogue</Link> and the{" "}
          <Link href="/tracks">country tracks</Link>, or begin from <Link href="/learn/what-is-a-qubit">what is a qubit</Link>.
        </p>

        <h2 id="future">The future: cooperation, not competition</h2>
        <p>
          Looking ahead, several patterns are plausible, though none is certain.
        </p>
        <ol>
          <li><strong>AI as the control layer.</strong> Machine learning becomes a standard part of running quantum hardware, from calibration to decoding.</li>
          <li><strong>Quantum as a specialist in simulation.</strong> If error-corrected machines arrive, they may generate training data for AI models in chemistry and materials, where accurate classical data is hard to obtain.</li>
          <li><strong>Hybrid workflows.</strong> Classical AI and quantum subroutines combined, with each doing what it does best. See the hybrid model in <Link href="/quantum-vs-classical#hybrid">quantum vs classical</Link>.</li>
          <li><strong>Learning from quantum data.</strong> Quantum learners processing quantum sensor or simulation output, where an advantage is most credible.</li>
        </ol>
        <p>
          The outcome that matters for most readers is plain: AI will continue to be the technology that affects daily life,
          while quantum computing will matter in specific scientific and security domains. Follow developments on the{" "}
          <Link href="/news">quantum news</Link> page, and see how this fits with <Link href="/quantum-vs-supercomputers">supercomputers</Link> and{" "}
          <Link href="/quantum-vs-blockchain">blockchain</Link>.
        </p>

        <h2 id="faq">Frequently asked questions</h2>
        {faq.map((f) => (
          <div key={f.q}>
            <h3>{f.q}</h3>
            <p>{f.a}</p>
          </div>
        ))}

        <h2 id="sources">Sources and further reading</h2>
        <p>
          Details that change quickly, such as qubit counts, error rates and which results have been matched by classical
          methods, should be checked against the latest publications.
        </p>
        <ul>
          {sources.map((s) => (<li key={s.t}>{s.u ? <a href={s.u} target="_blank" rel="noopener noreferrer">{s.t}</a> : s.t}</li>))}
        </ul>
        <blockquote>
          This guide is educational and was last reviewed in {REVIEW}. It is not investment, career or professional advice. If you
          spot a mistake, tell us through the <Link href="/contact">contact page</Link>.
        </blockquote>
      </div>

      <div className="mt-12 rounded-2xl bg-quantum-50 border border-quantum-100 p-8 max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-widest text-quantum mb-2">Keep exploring</p>
        <h2 className="font-serif text-xl font-semibold text-ink mb-4">Go deeper on either side</h2>
        <div className="flex flex-col gap-2 text-sm">
          <Link href="/algorithms" className="text-quantum hover:underline">→ Algorithms database</Link>
          <Link href="/quantum-vs-classical" className="text-quantum hover:underline">→ Quantum vs classical computing</Link>
          <Link href="/quantum-vs-supercomputers" className="text-quantum hover:underline">→ Quantum vs supercomputers</Link>
          <Link href="/myths" className="text-quantum hover:underline">→ Quantum computing myths, debunked</Link>
          <Link href="/research" className="text-quantum hover:underline">→ Research explained</Link>
        </div>
      </div>
    </article>
  );
}
