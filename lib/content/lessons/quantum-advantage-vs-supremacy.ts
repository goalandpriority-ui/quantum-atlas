import type { Lesson } from "../lessonTypes";
import { p, h3, ul, ol, math, example, callout, table, check } from "../lessonBuild";

export const advantageVsSupremacyLesson: Lesson = {
  slug: "quantum-advantage-vs-supremacy",
  level: 1,
  levelTitle: "Foundations",
  title: "Quantum Advantage vs Quantum Supremacy",
  seoTitle: "Quantum Advantage vs Quantum Supremacy: Where the Terms Come From, Random Circuit Sampling and Cross-Entropy Benchmarking, Google's 2019 Claim and the Classical Replies, Gaussian Boson Sampling, and How to Read a Beyond-Classical Claim",
  description:
    "What 'quantum supremacy' and 'quantum advantage' mean, and how the claims behind them have held up, with the numbers from the papers: Preskill's 2012 definition; Google's 2019 Sycamore experiment (a million samples in 200 s at fidelity about 0.2%, against an estimated 10,000 years on a million CPU cores); IBM's estimate of about 2.5 days on Summit; a 2021 tensor-network sampling in 15 hours on 512 GPUs; the 2023 67-qubit, 32-cycle experiment and its own estimate that the 2019 task now takes about 6 seconds on Frontier; Jiuzhang's Gaussian boson sampling (76 clicks, 2.5 billion years claimed); and a classical simulation of IBM's 127-qubit kicked-Ising experiment. Includes a worked cross-entropy benchmark simulation.",
  intro: [
    "Few phrases in quantum computing have travelled as far as 'quantum supremacy'. It appears in headlines, press releases and investor slides, usually with a dramatic comparison: seconds for the quantum computer, thousands of years for a supercomputer. 'Quantum advantage' is used just as often, sometimes as a synonym, sometimes for something more practical.",
    "This lesson traces where the terms come from and what was meant by them, then looks closely at the best-known experiments and at what happened to their claims afterwards. The pattern is instructive: each claim compared a quantum device with the best classical method its authors knew, and classical researchers then went looking for better methods.",
    "All figures are quoted from the papers named, as their authors reported them, and claims made by the experimenters are labelled as their claims. The cross-entropy example is a QuantumAtlas simulation.",
  ],
  youWillLearn: [
    "Where the term 'quantum supremacy' came from and what it was meant to capture.",
    "How 'quantum advantage' is used, and the difference between a beyond-classical demonstration and a useful one.",
    "What random circuit sampling is and how cross-entropy benchmarking estimates fidelity.",
    "What Google claimed in 2019 and how classical simulations narrowed the gap.",
    "What Gaussian boson sampling experiments claimed.",
    "A checklist for reading any 'beyond classical' claim.",
  ],
  prerequisites: [
    { slug: "kinds-of-quantum-speedup", title: "Kinds of Quantum Speed-up" },
    { slug: "the-nisq-era", title: "The NISQ Era" },
  ],
  next: [
    { slug: "what-quantum-computers-are-bad-at", title: "What Quantum Computers Are Bad At" },
    { slug: "qubit-types-at-a-glance", title: "Qubit Types at a Glance" },
  ],
  checkedOn: "December 10, 2026",
  refsNote:
    "The explanations, examples and arithmetic on this page were written and computed for this site (QuantumAtlas calculation and simulation with Qiskit 2.6.3 and NumPy). Experimental figures and classical-cost estimates are the authors' own reported values and are labelled as claims or estimates. Each reference below was opened on 10 December 2026; the note on each says what was checked there.",
  sections: [
    {
      id: "origin",
      heading: "Where the term came from",
      blocks: [
        p("John Preskill used the phrase 'quantum supremacy' in a 2012 paper titled 'Quantum computing and the entanglement frontier'. Its abstract describes the hope of reaching the day when well-controlled quantum systems 'can perform tasks surpassing what can be done in the classical world'. One way to achieve such quantum supremacy, it says, would be a quantum algorithm with a super-polynomial speed-up, but there may be ways that come sooner, such as simulating exotic states of strongly correlated matter."),
        p("Six years later, in his NISQ paper, Preskill explained what he had intended. He had suggested the term to characterise computational tasks performable by quantum devices 'where one could argue persuasively that no existing (or easily foreseeable) classical device could perform the same task, disregarding whether the task is useful in any other respect'. He added that from a commercial perspective, usefulness obviously matters, and that supremacy is notable less for its own sake than as 'a sign of progress toward more valuable applications'."),
        p("Harrow and Montanaro's 2018 review gives a similar definition: quantum supremacy is when a universal quantum computer performs a computational task beyond the capability of any classical computer. They note it would be easier to achieve experimentally than full-scale quantum computing but raises new theoretical challenges, chief among them how to compare the power of the two kinds of computer reliably."),
        table(
          ["Term", "Typical meaning", "Usefulness required?"],
          [
            ["Quantum supremacy", "A task a quantum device performs that no feasible classical computer can, per Preskill and Harrow–Montanaro", "No"],
            ["Quantum computational advantage", "Used by many experiments in the same sense, for example the 2020 Jiuzhang paper's title", "No"],
            ["Practical or useful advantage", "Beating the best classical methods on a problem someone needs solved", "Yes"],
          ],
          "Usage as found in the papers cited in this lesson.",
        ),
        callout("Two different milestones", "A beyond-classical demonstration shows a device can do something classical computers cannot practically do. A useful advantage shows it can do something valuable better. The first has been claimed several times; the second is the goal the field is still working towards."),
      ],
    },
    {
      id: "rcs",
      heading: "Random circuit sampling",
      blocks: [
        p("The task chosen for the best-known supremacy experiments is random circuit sampling (RCS). Build a circuit from layers of randomly chosen gates on n qubits, run it, and measure all qubits to get an n-bit string. Repeat many times. The output distribution of a deep random circuit is highly uneven: some bit strings are several times more likely than average, others much less. A perfect quantum computer samples from exactly this distribution."),
        p("For a classical computer, producing samples from the same distribution appears to need calculating output probabilities, and the best known methods for that grow exponentially in cost with the number of qubits (for deep enough circuits). That is the source of the claimed gap."),
        h3("Cross-entropy benchmarking"),
        p("There is a catch: real devices are noisy, so they sample from a mixture of the ideal distribution and something closer to uniform noise. Cross-entropy benchmarking (XEB) estimates how much of the ideal signal is present. In its linear form, for samples x₁, …, x_N:"),
        math([
          "F_XEB = 2ⁿ · (average of P_ideal(xᵢ) over the samples) − 1",
          "Perfect samples from a deep random circuit:  F_XEB ≈ 1",
          "Uniformly random bit strings:                  F_XEB ≈ 0",
          "Mixture with fraction F of ideal samples:      F_XEB ≈ F",
        ]),
        p("We checked this with a simulation: a 12-qubit brickwork circuit of 20 layers of random two-qubit unitaries, sampled 100,000 times with a fraction F of ideal samples and the rest uniform (QuantumAtlas simulation)."),
        table(
          ["Fraction of ideal samples F", "Measured F_XEB"],
          [
            ["1", "1.024"],
            ["0.5", "0.508"],
            ["0.1", "0.103"],
            ["0.01", "0.013"],
          ],
          "12 qubits, 20 layers, 100,000 samples, seed 1. QuantumAtlas simulation.",
        ),
        p("The estimate tracks F well. Note the catch built into the method: computing P_ideal(x) needs a classical simulation of the circuit, so XEB can only be computed directly for circuits small or structured enough to simulate. For the largest circuits, experimenters estimate the fidelity from smaller or simplified versions, an extrapolation that Google's 2019 supplement describes in detail."),
      ],
    },
    {
      id: "sycamore",
      heading: "Google's 2019 claim",
      blocks: [
        p("In October 2019 Google researchers and collaborators published 'Quantum supremacy using a programmable superconducting processor' in Nature, with a long supplementary information document posted on arXiv. They ran random circuits on 53 qubits of their Sycamore processor."),
        table(
          ["Quantity", "Reported value"],
          [
            ["Qubits used", "53"],
            ["Circuit depth", "20 cycles"],
            ["Mean fidelity of ten 53-qubit, 20-cycle circuits", "(2.24 ± 0.10 syst. ± 0.18 stat.) × 10⁻³ by linear XEB"],
            ["Time to acquire 1 million samples", "200 s"],
            ["Estimated classical time (qsimh, one million CPU cores, 0.2% fidelity)", "About 10,000 years"],
            ["Power of the quantum apparatus", "About 26 kW, so about 1 kWh for the 200 s"],
          ],
          "From the Sycamore supplementary information (arXiv:1910.11333v2): fidelity from section VIII, runtime estimate from Table XI, energy from section X. Authors' reported values and estimates.",
        ),
        p("The supplement frames the key comparison as a hypothesis test: noisy sampling at fidelity 10⁻³ would take, by their estimate, 5,000 years on a classical computer with the CPU power of a million cores, while the quantum computer takes less than an hour; if the experiment's fidelity exceeds 10⁻³, a classical computer cannot perform the same task. Their estimate scales linearly with the target fidelity, so lower fidelity makes the classical task easier."),
        p("The headline ratio, 200 seconds against 10,000 years, is about 1.6 × 10⁹ (QuantumAtlas calculation). That ratio is only as good as the classical estimate behind it, and that estimate was challenged almost immediately."),
      ],
    },
    {
      id: "why-hard",
      heading: "Why random circuits are hard to simulate",
      blocks: [
        p("Two families of classical algorithms appear throughout these papers. The Sycamore supplement describes them as a Schrödinger algorithm, which stores the whole wave function and updates it gate by gate, and a Schrödinger–Feynman hybrid, which splits the qubits into two halves and sums over the paths connecting them. The first is limited by memory, the second by time."),
        p("The supplement gives the memory arithmetic. Even with an unrealistically compact 2-byte encoding of each complex amplitude, a full wave function on n qubits needs 2ⁿ × 2 = 2ⁿ⁺¹ bytes, and single or double precision multiply that by 4 or 8."),
        table(
          ["Encoding per amplitude", "Memory for 53 qubits"],
          [
            ["2 bytes (the supplement's lower bound)", "about 18 PB"],
            ["8 bytes (single precision)", "about 72 PB"],
            ["16 bytes (double precision)", "about 144 PB"],
          ],
          "2⁵³ amplitudes. QuantumAtlas calculation from the supplement's formula.",
        ),
        p("The hybrid method needs only about 2^(n/2) amplitudes per half, around 190 MB for 53 qubits at 2 bytes each, but the number of paths grows exponentially with the number of two-qubit gates that cross the cut between the halves. That is why Table XI's run times climb from 2 hours at 12 cycles to 10,000 years at 20 cycles: each extra cycle adds crossing gates and multiplies the paths."),
        p("IBM's reply attacked the memory wall directly. Summit's secondary storage, its disks, could hold the full state if the computation were arranged to read and write slices of it efficiently, with 45 qubits held 'locally' in each slice. Tensor-network methods take a third route, contracting the circuit as a network in an order chosen to keep intermediate objects small, and they benefit most when only a limited fidelity is needed."),
      ],
    },
    {
      id: "porter",
      heading: "Why XEB works: uneven output distributions",
      blocks: [
        p("The output probabilities of a deep random circuit on n qubits are not all equal to 2⁻ⁿ. They spread out with an approximately exponential distribution, often called the Porter–Thomas distribution: many bit strings have probability below average and a few have several times the average. For such a distribution, an ideal sampler lands on the likelier strings more often, so the average of 2ⁿP(x) over its samples is about 2, and F_XEB = 2 − 1 = 1."),
        p("A quick numerical check on 2²⁰ exponentially distributed probabilities (QuantumAtlas calculation):"),
        table(
          ["Quantity", "Value"],
          [
            ["2ⁿ Σ P(x)² − 1 (the ideal F_XEB)", "0.997"],
            ["Fraction of bit strings with above-average probability", "0.368"],
            ["Total probability carried by those strings", "0.736"],
          ],
          "Exponentially distributed probabilities, 2²⁰ strings, seed 3. QuantumAtlas calculation.",
        ),
        p("About 37% of strings (a fraction e⁻¹) are above average, yet they carry about 74% of the probability (2e⁻¹). A sampler that ignored the circuit and picked strings uniformly would hit above-average strings only 37% of the time; the ideal sampler hits them 74% of the time. XEB measures that skew. This is also why a classical 'spoofer' only needs to find strings that are somewhat more likely than average, rather than to sample perfectly, to reach a low but non-zero XEB."),
      ],
    },
    {
      id: "hardness",
      heading: "A moving frontier in numbers",
      blocks: [
        p("Google's 2023 paper tabulates the estimated cost of simulating several RCS experiments, including two by a team in China on the Zuchongzhi processors that the table labels ZCZ-56 and ZCZ-60 (cited there as Wu et al., Physical Review Letters 2021, 'Strong quantum computational advantage using a superconducting quantum processor', and Zhu et al., Science Bulletin, '60-qubit 24-cycle random circuit sampling')."),
        table(
          ["Experiment (label in Table I)", "FLOPs for one amplitude", "XEB fidelity", "Estimated time for 1M noisy samples on Frontier"],
          [
            ["SYC-53 (Google, 2019)", "6 × 10¹⁷", "2 × 10⁻³", "6 s"],
            ["ZCZ-56", "6 × 10¹⁹", "6 × 10⁻⁴", "20 minutes"],
            ["ZCZ-60", "1 × 10²¹", "3 × 10⁻⁴", "40 days"],
            ["SYC-70 (Google, 70 qubits, 24 cycles)", "5 × 10²³", "2 × 10⁻³", "50 years"],
          ],
          "From Table I of Morvan et al. (arXiv:2304.11119), assuming 20% FLOP efficiency. Authors' estimates; the 67-qubit row depends on memory assumptions and is discussed above.",
        ),
        p("Read across, the table shows the contest clearly. Each new experiment raised the classical cost by orders of magnitude, while improved classical methods lowered the cost of older experiments. A demonstration's status therefore has a date attached: beyond classical reach as of the best methods known at that time."),
      ],
    },
    {
      id: "replies",
      heading: "The classical replies",
      blocks: [
        h3("IBM: days, not millennia (estimated)"),
        p("In the same week, on 21 October 2019, IBM researchers posted 'Leveraging Secondary Storage to Simulate Deep 54-qubit Sycamore Circuits'. Using the disk storage of the Summit supercomputer as well as its memory, they estimated that the 53- and 54-qubit circuits with 20 cycles could be simulated with high fidelity, outputting all amplitudes, in approximately two and a half days. The paper is explicit that they did not carry out these computations; it describes the strategy and how the time was estimated."),
        p("Two and a half days is about 1,080 times longer than 200 seconds, so on IBM's estimate the quantum device was still faster, but by three orders of magnitude rather than nine (QuantumAtlas calculation). The argument was not that the quantum device failed, but that 'ten thousand years' overstated the gap."),
        h3("Tensor networks: sampling done"),
        p("In November 2021 Pan, Chen and Zhang reported actually performing the sampling task classically. By contracting a tensor network once, they generated one million uncorrelated bit strings for the 53-qubit, 20-cycle circuit with fidelity F ≈ 0.0037, at a cost of about 15 hours on a cluster of 512 GPUs. They estimated that on an exaflop supercomputer the computation could in principle take a few dozen seconds, faster than Google's hardware."),
        p("Their fidelity, 0.0037, is higher than the experiment's 0.0022. A classical sampler matching the experiment's fidelity has an easier task than one producing ideal samples, which is part of why noisy experiments are vulnerable to this kind of reply."),
        h3("Google's own update"),
        p("Google's 2023 paper 'Phase transition in random circuit sampling' updated the picture with a larger experiment and a fresh look at the classical cost. It cites the 15-hour, 512-GPU sampling as one of the 'remarkable improvements in classical algorithms' that 'significantly raised the beyond-classical threshold'. Its Table I estimates that sampling a million noisy bit strings from the 2019 circuits (SYC-53) would take about 6 seconds on the Frontier supercomputer with current methods."),
        table(
          ["Classical estimate or result for the 2019 task", "Source", "Status"],
          [
            ["About 10,000 years on a million CPU cores", "Google, 2019", "Estimate"],
            ["About 2.5 days on Summit", "IBM, 2019", "Estimate, not run"],
            ["About 15 hours on 512 GPUs, F ≈ 0.0037", "Pan, Chen and Zhang, 2021", "Performed"],
            ["About 6 seconds on Frontier", "Google, 2023", "Estimate"],
          ],
          "From the papers cited. Each is its authors' figure.",
        ),
        p("This is exactly the moving target Preskill warned about: classical algorithms improve too, and a beyond-classical claim is a claim about the best classical method known at the time."),
      ],
    },
    {
      id: "rcs2023",
      heading: "Raising the bar: 67 qubits and 32 cycles",
      blocks: [
        p("The 2023 paper reported a new RCS experiment with 67 qubits and 32 cycles. Its authors estimated the fidelity at 32 cycles as 0.1% using a discrete error model, and collected over 70 million sample bit strings for a single circuit at this depth. They also report an experiment with 70 qubits and 24 cycles."),
        p("For the classical cost they used tensor-network methods on Frontier, the leading supercomputer at the time, with a theoretical peak of 1.7 × 10¹⁸ single-precision operations per second. They found the fastest parallel methods broke down for the deeper circuits because of memory limits. Assuming the whole machine's RAM could be used, and ignoring bandwidth limits, which they call an unrealistic assumption, they estimate around 6 × 10⁴ years; in the untested case of using all secondary storage as working memory, about 12 years."),
        p("The paper also adds theory to the experimental claim: it identifies a phase transition controlled by the error per cycle, and argues that below a critical noise level the output stays in a 'computationally complex phase' that noise does not trivialise. That speaks directly to the weakness exposed in 2019, that noisy samples might be easier to fake than ideal ones."),
        p("As always, these are the authors' estimates, made with the best methods they knew. The history in the previous section suggests reading them as the current state of a contest, not as a permanent verdict."),
      ],
    },
    {
      id: "boson",
      heading: "Gaussian boson sampling",
      blocks: [
        p("A second family of beyond-classical experiments uses photons instead of qubits. In boson sampling, photons pass through a large network of beam splitters and the pattern of detector clicks is recorded. Computing the probabilities of those patterns is believed to be classically hard."),
        p("In December 2020 a team in China reported 'Quantum computational advantage using photons' with a device later known as Jiuzhang. Their abstract describes 50 input single-mode squeezed states fed into a 100-mode interferometer and measured with 100 single-photon detectors. They observed up to 76 output photon clicks, giving an output state space of dimension 10³⁰, and claim a sampling rate about 10¹⁴ times faster than state-of-the-art simulation on supercomputers."),
        p("The paper's main text makes the comparison concrete. In 200 seconds the device recorded 3,097,810 coincidence events at the most likely click number, 43. The authors estimate that generating the same number of samples would take the Sunway TaihuLight supercomputer 8 × 10¹⁶ seconds, about 2.5 billion years, or Fugaku 2 × 10¹⁶ seconds, about 0.6 billion years. They validated the samples against alternative hypotheses: thermal states, distinguishable photons and a uniform distribution."),
        table(
          ["Experiment", "Platform", "Quantum time", "Claimed classical time", "Ratio"],
          [
            ["Sycamore, 2019", "53 superconducting qubits", "200 s", "About 10,000 years", "About 1.6 × 10⁹"],
            ["Jiuzhang, 2020", "100-mode photonic interferometer", "200 s", "About 2.5 billion years (TaihuLight)", "About 4 × 10¹⁴"],
          ],
          "Authors' claims; ratios are a QuantumAtlas calculation. The Sycamore estimate has since been revised sharply downward, as above.",
        ),
        p("Boson-sampling devices are not universal quantum computers; they are built for one sampling task. Like RCS, the task is chosen because it is believed hard classically and is checkable in part, not because its output is useful in itself."),
      ],
    },
    {
      id: "utility",
      heading: "From sampling to simulation, and another classical reply",
      blocks: [
        p("Researchers have also tried to show beyond-classical performance on tasks closer to physics problems. In 2023 IBM researchers published, in Nature, a simulation of a kicked Ising model on a 127-qubit processor, using error-mitigation techniques to improve the accuracy of expectation values. (The Nature paper itself could not be opened for this lesson; it is described here through the paper that replied to it.)"),
        p("On 26 June 2023, Tindall and colleagues posted 'Efficient tensor network simulation of IBM's Eagle kicked Ising experiment'. Their abstract reports a classical simulation, using a tensor network that follows the processor's heavy-hexagon lattice and is approximately contracted with belief propagation, that is 'significantly more accurate and precise than the results obtained from the quantum processor and many other classical methods'. They explain its success by the tree-like correlations of the state, and show it can even simulate the system in the limit of infinitely many qubits."),
        p("The lesson is the same as for RCS, sharpened. A problem chosen because it is natural for the hardware may have structure that a well-chosen classical method can exploit. Preskill's 2018 warning applies: making a circuit more noise-resilient may also make it easier to simulate classically."),
      ],
    },
    {
      id: "energy",
      heading: "Energy as a second axis",
      blocks: [
        p("Speed is not the only possible comparison. Preskill's NISQ paper notes that quantum technology might be preferred even if classical supercomputers run faster, for example if it has lower cost and power consumption. The Sycamore supplement made an energy argument of exactly this kind."),
        p("It reports that the Summit supercomputer has 14 MW of power capacity, and estimates the quantum apparatus's total consumption at about 26 kW, unchanged between idle and running and independent of circuit depth. The 200 seconds needed for a million samples therefore used about 5 × 10⁶ J, roughly 1 kWh, which the authors state is roughly seven orders of magnitude less energy than their qFlex simulation on Summit. They add that the processor's duty cycle was as low as 2%, limited by control communications, so efficiency could improve."),
        math([
          "26 kW × 200 s = 5.2 × 10⁶ J ≈ 1.4 kWh",
          "Summit at 14 MW for 1 hour = 14 MWh = 14,000 kWh",
        ]),
        p("These numbers are the authors' own measurements and estimates, compared against their own classical runs. An energy comparison is subject to the same caveat as a time comparison: it depends on which classical method is used."),
      ],
    },
    {
      id: "verify",
      heading: "The verification problem",
      blocks: [
        p("A beyond-classical experiment has an awkward logical shape. If no classical computer can reproduce the output, how does anyone check that the output is right? Preskill raised this in 2018: because NISQ devices are imperfect, it may be hard to validate that a quantum computer is giving the right answer, and researchers should keep seeking better verification methods."),
        p("The RCS experiments answer with indirect evidence. The Sycamore supplement explains that XEB entails classical simulation and so cannot be computed directly for the hardest circuits; instead the fidelity is approximated from similar circuits that are easier to simulate, such as 'patch' circuits in which slices of two-qubit gates are removed so the device splits into independent pieces, and from a model built from the measured errors of individual gates. Morvan et al. use the same idea, multiplying patch fidelities, and add a check by Loschmidt echo: run the circuit and then its inverse, and see how often the qubits return to their starting state."),
        table(
          ["Method", "What it checks", "Limitation"],
          [
            ["Full XEB", "Fidelity of the actual samples", "Needs classical simulation of the full circuit"],
            ["Patch or elided circuits", "Fidelity of simplified circuits that can be simulated", "Assumes the full circuit behaves like the simplified ones"],
            ["Digital error model", "Predicted fidelity from per-gate errors", "Assumes errors combine as modelled"],
            ["Loschmidt echo", "Return to the initial state after circuit and inverse", "Tests the forward and reverse circuit together"],
          ],
          "Methods described in the Sycamore supplement and Morvan et al.",
        ),
        p("None of these is a proof, and the authors present them as consistent pieces of evidence. For tasks with checkable answers, such as factoring, verification would be easy: multiply the factors. That is one more reason a useful advantage on a checkable problem would be a cleaner milestone than any sampling experiment."),
      ],
    },
    {
      id: "useful",
      heading: "What a useful advantage would need",
      blocks: [
        p("Putting this lesson together with the Kinds of Quantum Speed-up lesson suggests what a convincing useful advantage would have to show."),
        ul(
          "A task someone actually needs, not one chosen only for being hard to simulate.",
          "A comparison with the best classical method, given the same inputs and accuracy target, and ideally run rather than estimated.",
          "A margin large enough to survive the next few years of classical algorithm improvements.",
          "Verifiable output, or strong independent checks.",
          "Costs counted honestly: time, energy, and the classical computing used for control and decoding.",
        ),
        p("Preskill's 2012 abstract already pointed at the likeliest candidates: algorithms with super-polynomial speed-ups and the simulation of strongly correlated quantum matter. His 2018 paper singled out quantum dynamics as a task at which classical computers are especially bad. Babbush et al. likewise named quantum simulation and factoring as giving exponential speed-ups over known classical alternatives. Those are the areas to watch, with the checklist above in hand."),
      ],
    },
    {
      id: "timeline",
      heading: "The claims in order",
      blocks: [
        table(
          ["Date", "Event", "Kind"],
          [
            ["March 2012", "Preskill's 'entanglement frontier' paper uses 'quantum supremacy'", "Term"],
            ["September 2018", "Harrow and Montanaro review proposals for quantum supremacy", "Review"],
            ["21 October 2019", "IBM estimates 2.5 days on Summit for the Sycamore circuits", "Classical estimate"],
            ["October 2019", "Google's Sycamore paper in Nature: 53 qubits, 200 s, 10,000-year estimate", "Quantum claim"],
            ["December 2020", "Jiuzhang Gaussian boson sampling: 76 clicks, 2.5-billion-year estimate", "Quantum claim"],
            ["November 2021", "Pan, Chen and Zhang sample the Sycamore task in 15 hours on 512 GPUs", "Classical result"],
            ["April 2023", "Google's 67-qubit, 32-cycle RCS and updated cost estimates", "Quantum claim"],
            ["June 2023", "Tindall et al. simulate IBM's 127-qubit kicked-Ising experiment classically", "Classical result"],
          ],
          "arXiv submission dates from each paper's page, plus the Nature issue date stated in the Sycamore supplement.",
        ),
        p("The alternation between quantum claims and classical replies is the healthy normal process of science, not a scandal on either side. The claims were stated with their assumptions; the replies tested those assumptions. Reading both is the only way to know where the frontier currently is."),
      ],
    },
    {
      id: "checklist",
      heading: "How to read a beyond-classical claim",
      blocks: [
        ol(
          "What is the task? Is it useful in itself, or chosen because it is hard to simulate?",
          "What fidelity did the device reach, and how was it estimated for circuits too large to check?",
          "Which classical method is the comparison based on? Was it actually run, or estimated?",
          "Does the classical estimate assume ideal output, or the device's noisy fidelity?",
          "What memory, bandwidth and hardware assumptions does the estimate make?",
          "Has a classical group published a faster method since?",
          "Is the comparison time, energy or cost? Who measured each side?",
        ),
        p("Applied to Sycamore 2019: the task was not useful in itself; fidelity was estimated by extrapolation; the 10,000-year figure was an estimate for one method; later work matched the task classically in 15 hours on 512 GPUs and estimated 6 seconds on Frontier. Applied to the 2023 RCS experiment, the classical estimates rest on stated memory assumptions and remain open to new methods."),
      ],
    },
    {
      id: "worked",
      heading: "Worked problems",
      blocks: [
        example(
          "Problem 1: Ratios",
          "Compute the ratio of claimed classical time to quantum time for Sycamore (10,000 years vs 200 s) and for IBM's estimate (2.5 days vs 200 s).",
          "10,000 × 365.25 × 86,400 s / 200 s ≈ 1.6 × 10⁹. 2.5 × 86,400 / 200 = 1,080.",
          "Six orders of magnitude separate the two estimates of the same classical task. QuantumAtlas calculation.",
        ),
        example(
          "Problem 2: XEB arithmetic",
          "A device on n = 10 qubits produces samples whose ideal probabilities average 1.5 × 2⁻¹⁰. What is F_XEB?",
          "2¹⁰ × 1.5 × 2⁻¹⁰ − 1 = 0.5.",
          "About half the samples behave like ideal samples, on the mixture model.",
        ),
        example(
          "Problem 3: Linear scaling with fidelity",
          "Google's supplement says the classical cost scales linearly with fidelity: 5,000 years at F = 10⁻³ on a million cores. What would the same method need at F = 2.24 × 10⁻³?",
          "5,000 × 2.24 ≈ 11,200 years.",
          "Close to the 10,000-year figure in their Table XI at 0.2%. QuantumAtlas calculation.",
        ),
        example(
          "Problem 4: Jiuzhang's ratio",
          "8 × 10¹⁶ s classical against 200 s quantum.",
          "8 × 10¹⁶ / 200 = 4 × 10¹⁴, the same order as the abstract's 10¹⁴.",
          "8 × 10¹⁶ s / (3.156 × 10⁷ s per year) ≈ 2.5 × 10⁹ years.",
        ),
        example(
          "Problem 5: How many samples for XEB?",
          "If F ≈ 0.002 and each sample's 2ⁿP(x) value has a standard deviation of about 1, how many samples are needed to measure F to within ±0.0002 (one standard error)?",
          "Standard error ≈ 1/√N, so N ≈ (1/0.0002)² = 25 million.",
          "Low-fidelity experiments need millions of samples to be statistically convincing, which is why the 2023 experiment collected over 70 million. QuantumAtlas calculation.",
        ),
        example(
          "Problem 6: State space of the photonic experiment",
          "The Jiuzhang abstract gives an output state space of dimension 10³⁰. How many qubits would be needed for a state space at least this large?",
          "2ⁿ ≥ 10³⁰ needs n ≥ 30 / log₁₀ 2 ≈ 99.7, so 100 qubits.",
          "Dimension alone does not determine classical difficulty; structure matters, as the tensor-network replies show.",
        ),
        example(
          "Problem 7: Energy",
          "Using the Sycamore supplement's 26 kW, how much energy would 70 million samples take at the same rate of 1 million per 200 s?",
          "70 × 200 s = 14,000 s; 26 kW × 14,000 s = 3.64 × 10⁸ J ≈ 101 kWh.",
          "Illustrative: the 2023 experiment used a different setup. QuantumAtlas calculation.",
        ),
        example(
          "Problem 8: Memory wall",
          "Using the supplement's 2-byte lower bound, how many qubits can a full wave function have in 1 PB?",
          "2ⁿ⁺¹ ≤ 10¹⁵ gives n + 1 ≤ 49.8, so n = 48.",
          "At 16 bytes per amplitude, n ≤ 45. Each extra qubit doubles the memory. QuantumAtlas calculation.",
        ),
        example(
          "Problem 9: Spoofing with heavy outputs",
          "For a Porter–Thomas distribution, a classical spoofer somehow outputs only above-average strings, chosen uniformly among them. Roughly what XEB does it get?",
          "Among above-average strings, 2ⁿP is on average 0.736 / 0.368 = 2.0 relative to the uniform level, so F_XEB ≈ 2.0 − 1 = 1.0.",
          "In practice no efficient method identifies all heavy strings for a hard circuit; partial knowledge gives partial XEB, which is why matching a 0.2% fidelity is far easier than matching 100%. QuantumAtlas calculation.",
        ),
        example(
          "Problem 10: Fidelity and sample count",
          "The 2023 experiment estimated F ≈ 0.001 and collected about 70 million samples. With a per-sample spread of about 1 in 2ⁿP(x), what standard error does that give for F_XEB, and how many standard errors above zero is F?",
          "Standard error ≈ 1/√(7 × 10⁷) ≈ 1.2 × 10⁻⁴. F / SE ≈ 0.001 / 0.00012 ≈ 8.4.",
          "A signal of about eight standard errors, if it could be computed directly; for these circuits it is estimated instead from patches and models. QuantumAtlas calculation.",
        ),
        example(
          "Problem 11: Cost growth per cycle",
          "Google's Table XI gives 2 hours at 12 cycles and 2 weeks at 14 cycles for 53 qubits. By what factor did the cost grow per extra cycle, on average?",
          "2 weeks = 336 hours; 336 / 2 = 168 over 2 cycles, so about √168 ≈ 13 per cycle.",
          "From 18 to 20 cycles (175 years to 10,000 years) the factor is about 57 over 2 cycles, about 7.6 per cycle. QuantumAtlas calculation from the table.",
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
            ["Treating supremacy as usefulness", "Preskill's definition explicitly disregards usefulness."],
            ["Quoting 10,000 years as settled", "Later classical work performed the task in 15 hours and estimates seconds on newer machines."],
            ["Assuming estimates were run", "IBM's 2.5-day figure, and several others, are estimates."],
            ["Ignoring fidelity", "A noisy device samples a mixture; matching its low fidelity is easier than ideal sampling."],
            ["Equating photonic modes with qubits", "Boson-sampling devices are special-purpose, not universal computers."],
            ["Reading a claim without checking later replies", "Search for classical simulations published afterwards."],
            ["Comparing time ratios from different years as if fixed", "Each ratio depends on the classical method known at the time it was computed."],
            ["Assuming the hardest circuits were verified directly", "Their fidelity is extrapolated from simpler circuits and error models."],
          ],
        ),
      ],
    },
    {
      id: "practice",
      heading: "Practice questions",
      blocks: [
        check(
          ["Who used the term 'quantum supremacy' in 2012?", "John Preskill."],
          ["Does supremacy, as Preskill defined it, require a useful task?", "No; it disregards usefulness."],
          ["What task did Google's 2019 experiment perform?", "Random circuit sampling on 53 qubits, 20 cycles."],
          ["What fidelity did it report?", "About 2.24 × 10⁻³ by linear XEB."],
          ["What is F_XEB for uniformly random bit strings?", "About 0."],
          ["What classical time did Google estimate?", "About 10,000 years on a million CPU cores."],
          ["What did IBM estimate?", "About 2.5 days on Summit, not carried out."],
          ["What did Pan, Chen and Zhang achieve?", "A million samples at F ≈ 0.0037 in about 15 hours on 512 GPUs."],
          ["What does Google's 2023 paper estimate for the 2019 task on Frontier?", "About 6 seconds."],
          ["What sizes did the 2023 RCS experiment use?", "67 qubits and 32 cycles (and 70 qubits at 24 cycles)."],
          ["How many photon clicks did Jiuzhang observe at most?", "76."],
          ["What classical time did Jiuzhang's authors claim?", "About 2.5 billion years on TaihuLight."],
          ["What memory does a 53-qubit state vector need at 2 bytes per amplitude?", "About 18 PB."],
          ["What fraction of probability do above-average strings carry under Porter–Thomas?", "About 74% (2/e)."],
          ["How is fidelity estimated for circuits too hard to simulate?", "From patch or elided circuits, an error model and Loschmidt echoes."],
          ["Why would factoring be easier to verify than sampling?", "The answer can be checked by multiplying the factors."],
          ["Which two classical algorithm families does the Sycamore supplement compare?", "A Schrödinger algorithm storing the full wave function and a Schrödinger–Feynman hybrid summing over paths."],
          ["How did IBM's 2019 proposal get around the memory limit?", "By using Summit's secondary storage (disk) and processing the state in slices."],
          ["What energy did the Sycamore authors estimate for a million samples?", "About 5 × 10⁶ J, roughly 1 kWh, at about 26 kW."],
          ["What should a useful advantage add beyond a beyond-classical demonstration?", "A task someone needs, a fair comparison with the best classical method, a durable margin and verifiable output."],
          ["What did Tindall et al. show about IBM's 127-qubit experiment?", "A tensor-network simulation more accurate than the quantum results."],
          ["Why is matching a noisy experiment easier classically?", "The classical sampler only has to reach the experiment's low fidelity."],
        ),
      ],
    },
  ],
  refs: [
    { title: "Quantum computing and the entanglement frontier", url: "https://arxiv.org/abs/1203.5813", publisher: "J. Preskill, arXiv:1203.5813", note: "Opened 10 December 2026. Abstract: 'quantum supremacy' as surpassing what can be done classically, via super-polynomial speed-ups or simulating exotic quantum states. Submitted March 2012." },
    { title: "Quantum Computing in the NISQ era and beyond", url: "https://arxiv.org/abs/1801.00862", publisher: "J. Preskill, arXiv:1801.00862", note: "Opened 10 December 2026 (PDF). Checked section 6: his definition of supremacy disregarding usefulness; supremacy as a sign of progress; lower cost and power as possible reasons to prefer quantum; classical computing as a moving target." },
    { title: "Quantum Computational Supremacy", url: "https://arxiv.org/abs/1809.07442", publisher: "A. W. Harrow, A. Montanaro, arXiv:1809.07442", note: "Opened 10 December 2026. Abstract: definition of quantum supremacy; easier than full-scale quantum computing; the challenge of reliable comparison." },
    { title: "Supplementary information for 'Quantum supremacy using a programmable superconducting processor'", url: "https://arxiv.org/abs/1910.11333", publisher: "F. Arute et al. (Google AI Quantum and collaborators), arXiv:1910.11333", note: "Opened 10 December 2026 (PDF, v2). Checked: final fidelity (2.24 ± 0.10 ± 0.18) × 10⁻³; 5,000 years at F = 10⁻³ on a million cores, linear in F; Table XI 10,000 years at 0.2%; 200 s for a million samples; 26 kW, about 1 kWh; Summit 14 MW; seven orders of magnitude less energy; duty cycle 2%. Authors' reported values." },
    { title: "Leveraging Secondary Storage to Simulate Deep 54-qubit Sycamore Circuits", url: "https://arxiv.org/abs/1910.09534", publisher: "E. Pednault et al. (IBM), arXiv:1910.09534", note: "Opened 10 December 2026 (PDF). Checked: approximately two and a half days on Summit for 20 cycles; computations not carried out." },
    { title: "Solving the sampling problem of the Sycamore quantum circuits", url: "https://arxiv.org/abs/2111.03011", publisher: "F. Pan, K. Chen, P. Zhang, arXiv:2111.03011", note: "Opened 10 December 2026. Abstract: one million samples for 53 qubits and 20 cycles with F ≈ 0.0037 in about 15 hours on 512 GPUs; a few dozen seconds estimated on an exaflop machine." },
    { title: "Phase transition in Random Circuit Sampling", url: "https://arxiv.org/abs/2304.11119", publisher: "A. Morvan et al. (Google Quantum AI and collaborators), arXiv:2304.11119", note: "Opened 10 December 2026 (PDF). Checked: 67 qubits, 32 cycles, 0.1% fidelity, over 70 million samples; 70 qubits at 24 cycles; Table I SYC-53 about 6 s on Frontier; 6 × 10⁴ years (all RAM) and 12 years (all secondary storage) estimates; Frontier 1.7 × 10¹⁸ FLOPS; phase transitions." },
    { title: "Quantum computational advantage using photons", url: "https://arxiv.org/abs/2012.01625", publisher: "H.-S. Zhong et al., arXiv:2012.01625", note: "Opened 10 December 2026 (PDF). Checked: 50 squeezed states, 100 modes, 100 detectors; up to 76 clicks; dimension 10³⁰; 10¹⁴ faster; 3,097,810 events in 200 s at 43 clicks; 8 × 10¹⁶ s (2.5 billion years) on TaihuLight, 2 × 10¹⁶ s on Fugaku; validation hypotheses. Authors' claims." },
    { title: "Efficient tensor network simulation of IBM's Eagle kicked Ising experiment", url: "https://arxiv.org/abs/2306.14887", publisher: "J. Tindall, M. Fishman, M. Stoudenmire, D. Sels, arXiv:2306.14887", note: "Opened 10 December 2026. Abstract: belief-propagation tensor network on the heavy-hexagon lattice more accurate than the 127-qubit quantum results; tree-like correlations; thermodynamic limit." },
  ],
};
