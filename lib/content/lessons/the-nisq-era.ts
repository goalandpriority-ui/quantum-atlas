import type { Lesson } from "../lessonTypes";
import { p, h3, ul, ol, math, example, callout, table, check } from "../lessonBuild";

export const nisqEraLesson: Lesson = {
  slug: "the-nisq-era",
  level: 1,
  levelTitle: "Foundations",
  title: "The NISQ Era",
  seoTitle: "The NISQ Era: What Noisy Intermediate-Scale Quantum Means, Why Noise Caps Circuit Size near 1/p Gates, Variational Algorithms (VQE, QAOA), Error Mitigation by Zero-Noise Extrapolation, Barren Plateaus, and the Move Toward Error Correction",
  description:
    "What John Preskill meant by NISQ in 2018 and what it implies in numbers: why a circuit's success probability falls as (1 − p)^G (about 37% for 1,000 gates at p = 10⁻³), the hybrid quantum-classical loop of VQE and QAOA (QAOA's proven 0.6924 cut ratio at p = 1 on 3-regular graphs), zero-noise extrapolation worked through with Richardson's method (0.819 → 0.994 from three noise levels), why barren plateaus make training wide random circuits exponentially hard, and how Google's 2024 below-threshold result (Λ = 2.14, 0.143% per cycle at distance 7) marks a step beyond NISQ. Sourced to Preskill's paper, the original algorithm and error-mitigation papers and Google Quantum AI.",
  intro: [
    "On 5 December 2017 the physicist John Preskill gave a keynote address at the Quantum Computing for Business conference that named the period quantum computing was entering. He wrote it up as a paper, 'Quantum Computing in the NISQ era and beyond', accepted by the journal Quantum in July 2018. The acronym stuck: NISQ, for Noisy Intermediate-Scale Quantum.",
    "The name is a summary of two limits. 'Intermediate-scale' says the machines have more qubits than a classical computer can easily simulate, but far fewer than error correction needs. 'Noisy' says their gates are imperfect and unprotected, so only fairly small circuits run reliably. Much of the research of the following years, variational algorithms, error mitigation and the hunt for early advantage, was shaped by those two limits.",
    "This lesson explains what the term means, works through the arithmetic of noise, describes the algorithms and techniques designed for NISQ machines, and looks at their known difficulties. Statements are taken from the papers' own words; arithmetic tables are QuantumAtlas calculations.",
  ],
  youWillLearn: [
    "What Preskill meant by 'noisy' and 'intermediate-scale', in his own figures.",
    "Why a gate error rate p limits circuits to roughly 1/p gates.",
    "How hybrid variational algorithms such as VQE and QAOA work, and what has been proven about them.",
    "How zero-noise extrapolation estimates noiseless results from deliberately noisier runs.",
    "What barren plateaus are and why they matter for training circuits.",
    "How below-threshold error correction marks the path beyond NISQ.",
  ],
  prerequisites: [
    { slug: "circuit-model-overview", title: "The Circuit Model: An Overview" },
    { slug: "kinds-of-quantum-speedup", title: "Kinds of Quantum Speed-up" },
  ],
  next: [
    { slug: "quantum-advantage-vs-supremacy", title: "Quantum Advantage vs Quantum Supremacy" },
    { slug: "what-quantum-computers-are-bad-at", title: "What Quantum Computers Are Bad At" },
  ],
  checkedOn: "December 10, 2026",
  refsNote:
    "The explanations, examples and arithmetic on this page were written and computed for this site (QuantumAtlas calculation in Python). Quoted figures come from the papers named, as their authors reported them. Each reference below was opened on 10 December 2026; the note on each says what was checked there.",
  sections: [
    {
      id: "term",
      heading: "What the term means",
      blocks: [
        p("Preskill's abstract states the idea compactly: quantum computers with 50 to 100 qubits may be able to perform tasks beyond today's classical digital computers, but noise in quantum gates will limit the size of circuits that can be executed reliably. NISQ devices, it continues, will be useful tools for exploring many-body quantum physics and may have other useful applications, but 'the 100-qubit quantum computer will not change the world right away'."),
        table(
          ["Word", "Preskill's meaning"],
          [
            ["Noisy", "Imperfect control over the qubits; noise places serious limitations on what devices can achieve in the near term"],
            ["Intermediate-scale", "From 50 to a few hundred qubits"],
            ["Why 50 matters", "About where brute-force simulation on the most powerful supercomputers runs out"],
            ["What is missing", "Quantum error correction: NISQ means noisy gates unprotected by it"],
          ],
          "From section 4 of Preskill's paper.",
        ),
        p("He was explicit that NISQ was not expected to change the world by itself, but should be regarded as a step toward more powerful quantum technologies. He thought quantum computers would have transformative effects eventually, 'but these may still be decades away'."),
        callout("A description of an era, not a device class", "NISQ is not a property printed on a machine's specification sheet. It describes a stage in which devices are too big to simulate easily, too noisy to run long algorithms, and not yet protected by error correction. As error-corrected machines appear, the term describes less and less of the field."),
      ],
    },
    {
      id: "quality",
      heading: "Qubit quality, not just qubit count",
      blocks: [
        p("Preskill stressed that the number of qubits is not the only thing that matters. He listed several other measures of quality, with the values typical of the best hardware in 2018:"),
        table(
          ["Measure", "Preskill's 2018 description"],
          [
            ["Two-qubit gate error", "Above 0.1% for the best trapped-ion and superconducting hardware, and often much worse"],
            ["Gate speed", "Superconducting circuits about a thousand times faster than ion traps"],
            ["Measurement error", "About 1% for superconducting qubits; much better for trapped ions"],
            ["Connectivity", "Which pairs of qubits can have an accurate two-qubit gate"],
            ["Fabrication yield", "How many of the qubits in a large device actually work well enough"],
          ],
          "From section 4.2 of Preskill's paper. These are 2018 values.",
        ),
        p("The list is still the right way to compare machines. A device with more qubits but higher error rates may run smaller useful circuits than a device with fewer, better qubits. Later lessons on hardware use these same measures."),
      ],
    },
    {
      id: "io",
      heading: "The input and output bottleneck",
      blocks: [
        p("One theme in Preskill's survey applies well beyond NISQ machines. Many proposals for quantum machine learning rely on QRAM, quantum random access memory, which would represent a vector of N numbers in only log₂ N qubits. That compression sounds powerful, but the paper names the catches. Loading a large classical data set into QRAM has a cost that 'can nullify the potential advantages'. And the output of a quantum network is a quantum state: measuring log₂ N qubits yields at most log₂ N bits of classical information in one shot."),
        table(
          ["Vector length N", "Qubits to hold it, log₂ N", "Classical bits from one measurement, at most"],
          [
            ["1,024", "10", "10"],
            ["1,048,576", "20", "20"],
            ["about 10⁹", "30", "30"],
          ],
          "The storage looks tiny, but so does what one measurement can reveal. QuantumAtlas calculation.",
        ),
        p("The same bottleneck appears in the HHL algorithm for linear systems, which Preskill describes as taking a sparse, well-conditioned N × N matrix and a vector |b⟩ in QRAM and outputting the state |A⁻¹b⟩ in time O(log N). Both input and output are quantum states, so loading classical data could cancel the speed-up, though it can be avoided when |b⟩ is computed on the quantum computer. He expected HHL to have high-impact applications eventually but judged it unlikely to be feasible without error correction."),
        h3("A speed-up removed while the paper was in review"),
        p("Preskill also discussed the quantum recommendation-system algorithm of Kerenidis and Prakash, which samples from a low-rank approximation of a preference matrix in time poly(k)·polylog(mn), against poly(mn) for the best classical algorithm then known. His paper gives a sense of scale for the problem: perhaps m ≈ 10⁸ users, n ≈ 10⁶ products and rank k ≈ 100. Then a note added after submission reports that Tang had exhibited a quantum-inspired classical algorithm with the same poly(k)·polylog(mn) form, so the quantum algorithm 'does not in fact achieve an exponential speedup' over the best classical algorithm for the same task. The Kinds of Quantum Speed-up lesson discusses dequantisation further."),
      ],
    },
    {
      id: "noise",
      heading: "The arithmetic of noise",
      blocks: [
        p("Preskill gives the key estimate in two forms. Naively, he writes, with two-qubit error rates around 0.1%, one should not expect to run a circuit containing many more than about 1,000 two-qubit gates, because the noise would overwhelm the signal. And more generally: if a single fault anywhere in a circuit of G gates can spoil the result, the circuit cannot be run reliably when the error rate per gate is much larger than 1/G."),
        p("A simple model shows where this comes from. If each gate fails independently with probability p, the chance that none of G gates fails is (1 − p)^G, which is close to e^(−pG)."),
        math([
          "P(no error) = (1 − p)^G ≈ e^(−pG)",
          "pG = 1   →   P ≈ e^(−1) ≈ 0.37",
        ]),
        table(
          ["Error per gate p", "G = 100", "G = 1,000", "G = 10,000"],
          [
            ["10⁻²", "0.366", "about 4 × 10⁻⁵", "≈ 0"],
            ["10⁻³", "0.905", "0.368", "about 5 × 10⁻⁵"],
            ["10⁻⁴", "0.990", "0.905", "0.368"],
          ],
          "Probability that no gate fails, (1 − p)^G. QuantumAtlas calculation; a simplified independent-error model.",
        ),
        p("The pattern is clear: the useful circuit size is a small multiple of 1/p. Lowering the error rate tenfold lets circuits grow tenfold. That is why gate fidelity, not only qubit count, sets the computational reach of a NISQ device."),
        p("Preskill also cautioned that this estimate may be too pessimistic for some problems. In some quantum simulation algorithms only a few circuit locations can cause serious failure, because the circuit is shallow or because early errors decay away. He also warned of a trade-off: making a circuit more noise-resilient may also make it easier to simulate classically."),
      ],
    },
    {
      id: "uses",
      heading: "What Preskill thought NISQ machines might be good for",
      blocks: [
        p("Section 6 of the paper surveys candidate applications one by one, and its tone is careful throughout. Its starting point is a definition: a quantum speed-up means the quantum computer solves the problem faster than competing classical computers using the best available hardware and the best algorithm for the same task. It adds that classical computers are a moving target, with exascale systems (above 10¹⁸ floating-point operations per second) expected within a few years of 2018, and that both classical hardware and algorithms keep improving."),
        table(
          ["Area", "Preskill's assessment in 2018"],
          [
            ["Optimisation", "Quantum computers are not expected to solve worst-case NP-hard problems efficiently; better or faster approximate solutions are conceivable but not guaranteed, and whether that advantage exists is an open question"],
            ["Quantum annealing", "D-Wave's 2000-qubit annealer existed, but there was no convincing theoretical argument or persuasive experimental evidence that annealers speed up time to solution against the best classical methods"],
            ["Quantum deep learning", "Unknown whether quantum networks have advantages; proposals using QRAM face severe input/output bottlenecks; perhaps best suited to tasks where the data are themselves quantum"],
            ["Quantum recommendation systems", "An exponential speed-up over the best known classical algorithm, but probably too costly to validate in the NISQ era (later dequantised; see below)"],
            ["HHL linear systems", "Expected to have high-impact applications eventually, but not likely feasible in the NISQ era"],
            ["Simulating molecules and materials", "Great long-term promise, but accurate simulation of large molecules may be too expensive without error correction"],
            ["Simulating quantum dynamics", "Classical computers are especially bad at it; physicists hope to learn interesting things with NISQ devices in the relatively near term"],
          ],
          "Paraphrased from section 6 of Preskill's paper.",
        ),
        p("He also expected near-term experiments to explore what can be done with about 100 qubits and circuit depth less than 100, 'maybe much less'. And he pointed out a problem that is easy to forget: because NISQ devices are imperfect, it may be hard to verify that a quantum computer is giving the right answer, particularly for the physics simulations that interest researchers most."),
        h3("Analog and digital simulation"),
        p("The paper distinguishes analog quantum simulators, systems whose own dynamics resemble a model being studied, from digital simulators, gate-based universal quantum computers programmed to simulate any system. Analog simulators were already studying dynamics in regimes that may be beyond classical simulation, but imperfect control means they only roughly approximate the model, so they suit properties that are robust to small errors. Preskill expected digital simulators to win eventually, once protected by error correction, but warned that because of its overhead the 'reign of the analog quantum simulator may persist for many years'."),
      ],
    },
    {
      id: "hybrid",
      heading: "Hybrid quantum-classical algorithms",
      blocks: [
        p("If only short circuits are reliable, a natural strategy is to keep the quantum part short and let a classical computer do the rest. Preskill describes this as a kind of hybrid quantum-classical algorithm: a quantum processor prepares a state that depends on some parameters and measures it, and a classical optimiser adjusts the parameters to improve a cost function."),
        ol(
          "Choose a parameterised circuit (an ansatz) and initial parameters θ.",
          "Run it on the quantum processor many times and estimate a cost, such as an energy, from the measurements.",
          "A classical optimiser proposes new parameters.",
          "Repeat until the cost stops improving.",
        ),
        h3("VQE: variational eigensolver"),
        p("The variational quantum eigensolver was introduced by Peruzzo and colleagues in 2013. Their abstract explains the motivation: quantum phase estimation can find eigenvalues efficiently but needs fully coherent evolution, whereas their approach 'greatly reduces the requirements for coherent evolution' by combining short quantum circuits built from an ansatz with classical optimisation. They demonstrated it on a small photonic processor, calculating the ground-state energy of the molecular ion HeH⁺ to within chemical accuracy."),
        h3("QAOA: approximate optimisation"),
        p("The Quantum Approximate Optimization Algorithm of Farhi, Goldstone and Gutmann, posted in 2014, produces approximate solutions to combinatorial optimisation problems. It has an integer parameter p (a depth, not an error rate); the approximation improves as p grows, and the circuit depth grows linearly with p times, at worst, the number of constraints. For MaxCut on 3-regular graphs with p = 1, the abstract states that the algorithm always finds a cut at least 0.6924 times the size of the optimal cut."),
        p("That guarantee is real but modest. Preskill puts the open question plainly: will NISQ technology running QAOA or VQE outperform classical algorithms that find approximate solutions to the same problems? 'Nobody knows', he writes."),
        table(
          ["Algorithm", "Year posted", "Task", "What the original paper showed"],
          [
            ["VQE", "2013", "Ground-state energies", "HeH⁺ energy to chemical accuracy on a photonic processor"],
            ["QAOA", "2014", "Approximate combinatorial optimisation", "Cut ratio ≥ 0.6924 for MaxCut on 3-regular graphs at p = 1"],
          ],
          "From the abstracts of Peruzzo et al. and Farhi et al.",
        ),
      ],
    },
    {
      id: "toy-vqe",
      heading: "A variational algorithm in miniature",
      blocks: [
        p("The variational loop is easier to understand on a problem small enough to check by hand. Take a one-qubit 'Hamiltonian' H = 0.5 Z + 0.3 X, a made-up example, and the ansatz RY(θ)|0⟩. The state RY(θ)|0⟩ has ⟨Z⟩ = cos θ and ⟨X⟩ = sin θ, so the energy is a simple function of the one parameter:"),
        math([
          "E(θ) = 0.5 cos θ + 0.3 sin θ",
          "Minimum: E = −√(0.5² + 0.3²) = −√0.34 ≈ −0.5831  at θ ≈ 3.682 rad",
          "Exact lowest eigenvalue of [[0.5, 0.3], [0.3, −0.5]]: −0.5831",
        ]),
        p("A grid search over θ and NumPy's eigenvalue routine agree to the shown digits (QuantumAtlas calculation). On hardware, though, E(θ) is never computed exactly. ⟨Z⟩ and ⟨X⟩ are estimated from measurement shots, each with statistical error. At the optimum, with N shots for each of the two terms, the standard error of the energy estimate is:"),
        table(
          ["Shots per term N", "Standard error of E"],
          [
            ["100", "about 0.036"],
            ["1,000", "about 0.012"],
            ["10,000", "about 0.0036"],
          ],
          "From the binomial variance of each Pauli measurement at the optimal θ. QuantumAtlas calculation.",
        ),
        p("Every tenfold reduction in error costs a hundredfold more shots. Real molecular Hamiltonians have many Pauli terms, each estimated this way, and the optimiser evaluates E at many parameter settings. The total number of circuit runs in a variational calculation can therefore be very large even when each circuit is short, which is one of the practical costs of the NISQ approach."),
        h3("QAOA on a four-node ring"),
        p("QAOA can be checked the same way on a tiny graph. Take four nodes in a ring, edges 0–1, 1–2, 2–3, 3–0. The best cut separates alternating nodes and cuts all 4 edges. A depth-1 QAOA circuit starts from the uniform superposition, applies a phase e^(−iγC) proportional to the cut value C of each bit string, then a mixing rotation of angle β on every qubit. Searching over γ and β on a 181 × 181 grid, a state-vector simulation finds the best expected cut is 3.0 edges, at γ = π/4 (QuantumAtlas simulation)."),
        p("So depth-1 QAOA reaches a ratio of 0.75 on this ring: a typical sample cuts 3 of the 4 edges, and repeated sampling will soon produce the perfect cut. That ratio is above Farhi et al.'s 0.6924 guarantee, which is for 3-regular graphs (the ring is 2-regular). It does not show an advantage; a classical computer finds the best cut of four nodes instantly. It shows what the algorithm does."),
      ],
    },
    {
      id: "mitigation",
      heading: "Error mitigation",
      blocks: [
        p("Error correction removes errors at a large cost in extra qubits. Error mitigation is a lighter idea: accept that the hardware is noisy, and correct the final estimates instead. Temme, Bravyi and Gambetta presented two such schemes in 2016, designed for short-depth circuits and needing no additional qubits. Their abstract notes the limitation too: the size of circuits they can help is limited by the rate at which errors are introduced."),
        h3("Zero-noise extrapolation"),
        p("The first scheme, extrapolation to the zero-noise limit, runs the same circuit at several deliberately increased noise levels, measures the expectation value at each, and extrapolates back to zero noise using Richardson's 'deferred approach to the limit'. In 2018, Kandala and colleagues at IBM demonstrated this on a superconducting processor, applying it to single- and two-qubit experiments and then to variational problems in chemistry and magnetism, with no hardware changes."),
        p("Here is how the arithmetic works on an invented example. Suppose the true expectation value is 1 and noise multiplies it by e^(−0.2λ), where λ = 1 is the hardware's natural noise level and λ = 2, 3 are stretched versions."),
        table(
          ["Noise scale λ", "Measured value e^(−0.2λ)"],
          [
            ["1", "0.8187"],
            ["2", "0.6703"],
            ["3", "0.5488"],
          ],
          "Illustrative noise model. QuantumAtlas calculation.",
        ),
        math([
          "Raw value at λ = 1:                         0.8187",
          "Linear extrapolation from λ = 1, 2:  2E₁ − E₂          = 0.9671",
          "Quadratic (Richardson) from λ = 1, 2, 3:  3E₁ − 3E₂ + E₃  = 0.9940",
        ]),
        p("The raw error of 18% shrinks to about 3% with two points and about 0.6% with three (QuantumAtlas calculation). The price is more circuit runs, and statistical noise is amplified by the extrapolation coefficients (3, −3, 1 here), so each point needs more shots. On real hardware the noise does not follow a neat formula, and mitigation works best on circuits short enough that the signal has not decayed to almost nothing."),
        h3("Probabilistic error cancellation"),
        p("The second scheme in Temme et al.'s paper cancels errors by sampling randomised circuits according to a quasi-probability distribution, which can include negative weights. It too trades extra sampling for accuracy. Both methods are treated in more depth in the error-mitigation lessons later in the course."),
      ],
    },
    {
      id: "barren",
      heading: "Barren plateaus",
      blocks: [
        p("Variational algorithms depend on a classical optimiser finding a direction in which the cost improves. McClean and colleagues showed in 2018 that this can fail badly. Their abstract states that for a wide class of reasonable parameterised circuits, the probability that the gradient along any reasonable direction is non-zero to some fixed precision is exponentially small in the number of qubits. They link this to the 2-design character of random circuits, which are often proposed as starting guesses because they are simple and hardware-efficient."),
        p("In practice, an exponentially small gradient must be estimated from measurements, and shot noise shrinks only like one over the square root of the number of shots. If gradients typically have size around 2^(−n/2), resolving them needs on the order of 2ⁿ shots:"),
        table(
          ["Qubits n", "Typical gradient size 2^(−n/2)", "Shots needed ~2ⁿ"],
          [
            ["10", "about 0.03", "about 1,000"],
            ["20", "about 0.001", "about 1 million"],
            ["50", "about 3 × 10⁻⁸", "about 10¹⁵"],
          ],
          "Illustrative scaling only; constants and exact exponents depend on the circuit. QuantumAtlas calculation.",
        ),
        p("The cost landscape looks flat, a 'barren plateau', and the optimiser cannot find its way. The paper's conclusion is that random initial circuits are unsuitable on more than a few qubits and that solutions must be studied. Problem-inspired circuits, careful initialisation and local cost functions are among the approaches since explored."),
      ],
    },
    {
      id: "annealing",
      heading: "Quantum annealers in the NISQ picture",
      blocks: [
        p("When Preskill named 50 to 100 qubits as the coming milestone, a much larger device already existed: the D-Wave 2000Q, a 2000-qubit quantum annealer. He explains why that did not contradict his framing. An annealer is not a circuit-based quantum computer; it solves optimisation problems by a different method, and it often solves them successfully. The question is whether it does so faster than the best classical hardware running the best algorithm."),
        p("On that question his 2018 assessment was negative: there was neither a convincing theoretical argument nor persuasive experimental evidence of a speed-up in time to solution. He explains the nuance. An annealer is a noisy version of adiabatic quantum computing, and for noiseless qubits adiabatic computing is known to be as powerful as the circuit model, but only in a form with a high overhead in extra qubits, quite unlike how annealers are used. For noisy qubits there was no argument that annealers keep working as problems grow."),
        table(
          ["Question", "Circuit-model NISQ device", "Quantum annealer (Preskill, 2018)"],
          [
            ["Programmable with gates?", "Yes", "No; evolves a problem Hamiltonian"],
            ["Universal in principle?", "Yes (with error correction for long circuits)", "Only in noiseless adiabatic form with high overhead"],
            ["Scalability argument with noise?", "Yes, via error correction", "None known"],
            ["Demonstrated speed-up in time to solution?", "Not at the time", "No convincing evidence"],
          ],
          "Summary of section 6.3 of Preskill's paper.",
        ),
        p("Device counts of thousands of annealer qubits and hundreds of gate-model qubits therefore measure different things, and should not be compared as if they were the same kind of qubit. The Qubit Types at a Glance lesson returns to this."),
      ],
    },
    {
      id: "preskill-summary",
      heading: "Preskill's own conclusions",
      blocks: [
        p("The paper closes with a list of main points. In paraphrase:"),
        ul(
          "NISQ devices will let us experiment, but whether they speed up the time to solution for problems of broad interest is not yet known.",
          "Hybrid quantum-classical algorithms are a specific idea worth trying, and the availability of hardware will accelerate the discovery of heuristics, perhaps ones that work before anyone can explain why.",
          "Without full error correction, near-term algorithms should be designed with noise resilience in mind.",
          "Simulating the dynamics of highly entangled many-particle systems is a particularly promising arena for advantage.",
          "Lower gate error rates are worth pursuing both to run larger circuits now and to reduce the overhead of error correction later.",
          "The truly transformative technologies will probably be fault tolerant, and the field must not lose sight of the goal of hastening that era.",
        ),
        p("He described his stance as cautionary, aimed at 'well-grounded expectations', while stressing that he eagerly anticipated the discoveries ahead. That balance, specific about limits and open about possibilities, is a useful model for reading any claim about near-term quantum computing."),
      ],
    },
    {
      id: "beyond",
      heading: "Beyond NISQ: error correction below threshold",
      blocks: [
        p("Preskill expected the long-term route to be quantum error correction, which spreads one logical qubit across many physical qubits. He also described its scale: running algorithms with thousands of protected qubits would need physical qubits 'in the millions, or more', a leap he called crossing the 'quantum chasm' from hundreds to millions of physical qubits."),
        p("Error correction only helps if the physical error rate is below a threshold. Google Quantum AI's 2024 paper reports surface-code memories operating below threshold on its 105-qubit processor. Increasing the code distance by two suppressed the logical error rate by a factor of Λ = 2.14 ± 0.02, reaching 0.143% error per cycle for a 101-qubit distance-7 code, and this logical memory outlived its best physical qubit by a factor of 2.4 ± 0.3. The cycle time was 1.1 µs, and real-time decoding at distance 5 had an average latency of 63 µs."),
        table(
          ["Code distance", "Logical error per cycle if Λ = 2.14 holds", "Note"],
          [
            ["7", "0.143%", "Reported"],
            ["9", "about 0.067%", "Projection"],
            ["11", "about 0.031%", "Projection"],
            ["15", "about 0.0068%", "Projection"],
          ],
          "Rows after the first assume the reported Λ continues, which the paper does not claim; QuantumAtlas calculation.",
        ),
        p("A single memory experiment is not a fault-tolerant computer, and the paper itself notes that logical performance in its repetition-code tests was limited by rare correlated error events about once an hour. But below-threshold operation is the property that NISQ devices lacked, and it is why many in the field describe the present as a transition out of the NISQ era rather than the middle of it."),
      ],
    },
    {
      id: "timeline",
      heading: "The NISQ period in dates",
      blocks: [
        p("Placing the papers in this lesson on one timeline shows how the ideas built on each other. Dates are the arXiv submission dates shown on each paper's page, except where noted."),
        table(
          ["Date", "Event", "Source"],
          [
            ["April 2013", "Variational quantum eigensolver demonstrated on a photonic chip", "Peruzzo et al."],
            ["November 2014", "QAOA proposed, with the 0.6924 guarantee at p = 1", "Farhi, Goldstone, Gutmann"],
            ["December 2016", "Zero-noise extrapolation and quasi-probability error mitigation proposed", "Temme, Bravyi, Gambetta"],
            ["5 December 2017", "Preskill's keynote names the NISQ era (paper accepted July 2018)", "Preskill"],
            ["March 2018", "Barren plateaus identified in random parameterised circuits", "McClean et al."],
            ["May 2018", "Zero-noise extrapolation demonstrated on superconducting hardware", "Kandala et al."],
            ["July 2018", "Quantum-inspired classical recommendation algorithm", "Tang"],
            ["January 2021", "Review: NISQ computers have hundreds of noisy qubits; fault tolerance needs millions", "Bharti et al."],
            ["August 2024", "Surface-code memory below threshold, Λ = 2.14", "Google Quantum AI"],
          ],
          "From the references below.",
        ),
        p("The pattern is a cycle: an algorithm is proposed for noisy hardware, its practical limits are found (noise, shots, flat landscapes, classical competition), techniques are invented to stretch it, and meanwhile hardware improves toward the error-corrected regime that Preskill called the essential longer-term goal."),
      ],
    },
    {
      id: "scorecard",
      heading: "A scorecard for NISQ claims",
      blocks: [
        p("When a result is described as a NISQ application, these questions sort it quickly."),
        ol(
          "How many two-qubit gates does the circuit use, and what is the device's two-qubit error rate? Is the product well below a few?",
          "Is the output an expectation value (mitigation can help) or a single bit string that must be exactly right?",
          "Was error mitigation used, and how many extra shots did it cost?",
          "Is there a classical method for the same problem, and was it compared fairly?",
          "Does the circuit have structure that makes it easy to simulate classically?",
          "For a variational algorithm, how was the circuit initialised, and does it suffer from flat gradients?",
        ),
        p("Applied to the toy numbers in this lesson: a 1,000-gate circuit at p = 10⁻³ succeeds about 37% of the time without errors, an expectation value from it can be pushed towards the ideal with extrapolation at the cost of several times more shots, and a 50-qubit random variational circuit would be untrainable from scratch."),
      ],
    },
    {
      id: "worked",
      heading: "Worked problems",
      blocks: [
        example(
          "Problem 1: Circuit budget",
          "A device has two-qubit error rate 0.5%. About how many two-qubit gates can a circuit use before its error-free probability falls to about e^(−1)?",
          "pG = 1 gives G = 1/0.005 = 200.",
          "At G = 400 the probability is about e^(−2) ≈ 0.14. QuantumAtlas calculation.",
        ),
        example(
          "Problem 2: Improving fidelity",
          "Two-qubit error falls from 0.3% to 0.1%. How does the gate budget at pG = 1 change?",
          "From about 333 to 1,000 gates, three times larger.",
          "The budget scales as 1/p.",
        ),
        example(
          "Problem 3: Linear extrapolation",
          "An expectation value is measured as 0.70 at noise scale 1 and 0.55 at scale 2. Estimate the zero-noise value with a straight line.",
          "E₀ ≈ 2 × 0.70 − 0.55 = 0.85.",
          "If the true decay is curved, a third point and quadratic extrapolation would improve the estimate.",
        ),
        example(
          "Problem 4: Shot cost of extrapolation",
          "With Richardson coefficients (3, −3, 1) and each point measured with standard error σ, what is the standard error of the extrapolated value?",
          "√(3² + 3² + 1²) σ = √19 σ ≈ 4.4σ.",
          "To match the raw standard error, each point needs about 19 times as many shots. QuantumAtlas calculation.",
        ),
        example(
          "Problem 5: QAOA guarantee",
          "A 3-regular graph has a maximum cut of 120 edges. What does QAOA at p = 1 guarantee?",
          "At least 0.6924 × 120 ≈ 83 edges.",
          "Classical approximation algorithms also come with guarantees, so this alone does not show an advantage.",
        ),
        example(
          "Problem 6: Projecting error suppression",
          "If each increase of distance by 2 divides the logical error by 2.14, starting from 0.143% at distance 7, what distance reaches below 10⁻⁶ per cycle?",
          "Need 2.14^k > 0.00143 / 10⁻⁶ = 1,430, so k > log(1,430)/log(2.14) ≈ 9.6, k = 10: distance 7 + 20 = 27.",
          "A projection that assumes Λ stays constant; the paper itself found correlated events limiting performance. QuantumAtlas calculation.",
        ),
        example(
          "Problem 7: Shots for a molecule",
          "A Hamiltonian has 100 Pauli terms, each estimated with 10,000 shots, and an optimiser evaluates the energy 500 times. How many circuit runs is that?",
          "100 × 10,000 × 500 = 5 × 10⁸ runs.",
          "At an illustrative 1 ms per run that is about 5.8 days, before error mitigation multiplies it further. Grouping commuting terms reduces the count. QuantumAtlas calculation.",
        ),
        example(
          "Problem 8: QRAM output",
          "A vector of 2²⁰ numbers is held in 20 qubits. How many classical bits can one measurement reveal, and how many measurements would be needed to estimate all 2²⁰ amplitudes even roughly?",
          "At most 20 bits per measurement. Estimating about a million probabilities needs at least millions of measurements, typically far more.",
          "The compact storage does not give compact read-out.",
        ),
        example(
          "Problem 9: Depth budget",
          "A circuit has 100 qubits and depth 20, with every layer half-filled by two-qubit gates. How many two-qubit gates, and what is the error-free probability at p = 0.2%?",
          "Each layer holds 25 two-qubit gates (50 qubits paired), so 20 × 25 = 500 gates. (1 − 0.002)⁵⁰⁰ ≈ 0.37.",
          "Depth 20 on 100 qubits already reaches the pG ≈ 1 limit. QuantumAtlas calculation.",
        ),
        example(
          "Problem 10: Two devices compared",
          "Device A has 150 qubits with two-qubit error 1%; device B has 60 qubits with error 0.1%. Which can run a 500-gate circuit on 50 qubits with better than even odds of no error?",
          "A: (0.99)⁵⁰⁰ ≈ 0.0066. B: (0.999)⁵⁰⁰ ≈ 0.61.",
          "Only B. More qubits did not help A, because its error rate caps circuits at about 100 gates. This is Preskill's point about qubit quality. QuantumAtlas calculation.",
        ),
        example(
          "Problem 11: Where mitigation stops helping",
          "With an exponential decay E(λ) = e^(−kλ) and true value 1, the raw signal at λ = 1 is e^(−k). If a circuit has k = 5, what is the raw value, and why is extrapolation hard?",
          "e^(−5) ≈ 0.0067. The signal is under 1% of its ideal size, so shot noise dominates, and the stretched points at λ = 2, 3 are smaller still (0.000045 and 0.0000003).",
          "Temme et al. note that the circuits mitigation can help are limited by the error rate. QuantumAtlas calculation.",
        ),
      ],
    },
    {
      id: "mistakes",
      heading: "Common mistakes",
      blocks: [
        table(
          ["Mistake", "Correction"],
          [
            ["Judging a device by qubit count alone", "Gate error, measurement error, speed and connectivity matter as much."],
            ["Thinking NISQ algorithms have proven speed-ups", "VQE and QAOA advantages over classical methods were open questions in Preskill's paper."],
            ["Treating error mitigation as error correction", "Mitigation corrects estimates statistically, at a sampling cost; it does not protect qubits."],
            ["Assuming more shots always rescue a variational algorithm", "With barren plateaus the shots needed grow exponentially."],
            ["Reading Λ as a guarantee of future scaling", "It is a measured factor for one experiment."],
            ["Comparing annealer qubit counts with gate-model counts", "They are different kinds of device; Preskill treats annealers separately."],
            ["Assuming QRAM gives cheap data access", "Loading data and reading outputs can erase the speed-up."],
          ],
        ),
      ],
    },
    {
      id: "practice",
      heading: "Practice questions",
      blocks: [
        check(
          ["What does NISQ stand for?", "Noisy Intermediate-Scale Quantum."],
          ["What qubit range did Preskill mean by intermediate scale?", "From 50 to a few hundred qubits."],
          ["Why is 50 qubits a milestone in his paper?", "It is beyond brute-force simulation on the most powerful supercomputers."],
          ["What two-qubit error rate did he describe for the best 2018 hardware?", "Above 0.1%, often much worse."],
          ["What circuit size did he estimate as a naive ceiling?", "About 1,000 two-qubit gates."],
          ["What is (1 − p)^G for p = 10⁻³ and G = 1,000?", "About 0.37."],
          ["What did Peruzzo et al. demonstrate with VQE?", "HeH⁺ ground-state energy to chemical accuracy on a photonic processor."],
          ["What does QAOA guarantee for MaxCut on 3-regular graphs at p = 1?", "A cut at least 0.6924 times the optimum."],
          ["What is zero-noise extrapolation?", "Running at amplified noise levels and extrapolating the expectation value back to zero noise."],
          ["What do barren plateaus make exponentially small?", "The probability that gradients are non-zero to a fixed precision."],
          ["What depth did Preskill expect near-term experiments to explore?", "Circuit depth less than 100, maybe much less, on about 100 qubits."],
          ["Why can QRAM-based machine learning disappoint?", "Loading classical data and reading quantum outputs (at most log N bits per shot) can cancel the advantage."],
          ["What happened to the quantum recommendation-system speed-up?", "Tang's quantum-inspired classical algorithm matched its form, removing the exponential gap."],
          ["What minimum energy does the toy VQE H = 0.5Z + 0.3X reach?", "−√0.34 ≈ −0.5831."],
          ["What expected cut does depth-1 QAOA reach on a 4-node ring?", "3 of 4 edges."],
          ["What Λ did Google report in 2024?", "2.14 ± 0.02."],
          ["How many physical qubits did Preskill expect thousands of protected qubits to need?", "Millions or more."],
        ),
      ],
    },
  ],
  refs: [
    { title: "Quantum Computing in the NISQ era and beyond", url: "https://arxiv.org/abs/1801.00862", publisher: "J. Preskill, Quantum (accepted 30 July 2018), arXiv:1801.00862", note: "Opened 10 December 2026 (PDF). Checked the keynote date (5 December 2017) and acceptance date; the abstract; the term NISQ and its qubit range; 50 qubits and brute-force simulation; two-qubit error above 0.1%; about 1,000 gates; superconducting about 1,000 times faster than ions; 1% measurement error; error rate vs 1/G; hybrid algorithms; 'Nobody knows'; millions of physical qubits." },
    { title: "A variational eigenvalue solver on a quantum processor", url: "https://arxiv.org/abs/1304.3061", publisher: "A. Peruzzo et al., arXiv:1304.3061", note: "Opened 10 December 2026. Abstract: reduces coherent-evolution requirements versus phase estimation; ansatz plus classical optimisation; HeH⁺ to chemical accuracy on a photonic processor." },
    { title: "A Quantum Approximate Optimization Algorithm", url: "https://arxiv.org/abs/1411.4028", publisher: "E. Farhi, J. Goldstone, S. Gutmann, arXiv:1411.4028", note: "Opened 10 December 2026. Abstract: integer parameter p; depth linear in p times constraints; 0.6924 cut ratio at p = 1 on 3-regular graphs." },
    { title: "Error mitigation for short-depth quantum circuits", url: "https://arxiv.org/abs/1612.02058", publisher: "K. Temme, S. Bravyi, J. M. Gambetta, arXiv:1612.02058", note: "Opened 10 December 2026. Abstract: two schemes without extra qubits; zero-noise extrapolation via Richardson's deferred approach; quasi-probability resampling; limited by error rate." },
    { title: "Extending the computational reach of a noisy superconducting quantum processor", url: "https://arxiv.org/abs/1805.04492", publisher: "A. Kandala et al., arXiv:1805.04492", note: "Opened 10 December 2026. Abstract: extrapolation-based error mitigation demonstrated on a superconducting processor without hardware changes, including variational chemistry and magnetism problems." },
    { title: "Barren plateaus in quantum neural network training landscapes", url: "https://arxiv.org/abs/1803.11173", publisher: "J. R. McClean, S. Boixo, V. N. Smelyanskiy, R. Babbush, H. Neven, arXiv:1803.11173", note: "Opened 10 December 2026. Abstract: probability of a non-zero gradient to fixed precision exponentially small in qubit number; related to 2-designs." },
    { title: "Noisy intermediate-scale quantum (NISQ) algorithms", url: "https://arxiv.org/abs/2101.08448", publisher: "K. Bharti et al., arXiv:2101.08448", note: "Opened 10 December 2026. Abstract: NISQ computers have hundreds of non-error-corrected qubits; a universal fault-tolerant computer needs millions; review of NISQ algorithms, limitations and tools." },
    { title: "Quantum error correction below the surface code threshold", url: "https://arxiv.org/abs/2408.13687", publisher: "Google Quantum AI and collaborators, arXiv:2408.13687", note: "Opened 10 December 2026. Abstract: Λ = 2.14 ± 0.02; 101-qubit distance-7 code with 0.143% error per cycle; 2.4 ± 0.3 beyond break-even; 63 µs decoder latency; 1.1 µs cycle; correlated events about once an hour. Authors' reported values." },
  ],
};
