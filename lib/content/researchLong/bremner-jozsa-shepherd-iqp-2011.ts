import type { ResearchLong } from "../researchTypes";

export const bremnerJozsaShepherdIqp2011Long: ResearchLong = {
  background: [
    "By 2010 there were two kinds of evidence that quantum computers are more powerful than classical ones. Shor’s algorithm gave a fast quantum method for a problem, factoring, that nobody knows how to solve fast classically, but nobody has proved that factoring is classically hard either. The other kind came from oracle separations, which compare machines that can only query a black box. Neither said much about a small, imperfect device that cannot run Shor’s algorithm at all.",
    "A third line of attack looked at restricted models of quantum computation: circuits too weak to be universal that might still be hard to imitate. Dan Shepherd and Michael Bremner had introduced one such model in 2008, which the 2010 paper cites as “Temporally unstructured quantum computation”; it became known as IQP, for instantaneous quantum polynomial time. Every line of an IQP circuit starts and ends with a Hadamard gate, and every gate in between is diagonal in the computational basis. Diagonal gates commute with each other, so the order in which they are applied does not matter, and in principle they could all be applied at once. Shepherd and Bremner had argued that such circuits seemed hard to simulate but had no formal evidence.",
    "The tool that made formal evidence possible was postselection. Scott Aaronson had shown in 2004 that if a quantum computer may discard every run in which a chosen measurement does not give a chosen outcome, however rare that outcome, it can decide exactly the problems in PP. PP is a classical class: problems where the right answer is the one given by a majority of the random choices of a polynomial-time machine, even if the majority is razor thin. PP is believed to be far larger than anything efficient, and by Toda’s theorem a polynomial-time machine with a PP oracle can solve every problem in the polynomial hierarchy.",
    "The polynomial hierarchy is a tower of classes built on top of NP. Its first level contains NP and coNP; each higher level allows a machine to ask questions of an oracle for the level below. Complexity theorists widely believe the tower has infinitely many distinct levels. A proof that it collapses to some finite level would be almost as surprising as P = NP, and that belief is what Bremner, Jozsa and Shepherd lean on.",
  ],
  whatTheyDid: [
    "Bremner, then at Leibniz Universität Hannover, Richard Jozsa of DAMTP in Cambridge, and Shepherd of CESG in Cheltenham posted the paper on arXiv on 9 May 2010. Their first step was to define post-IQP: the decision problems that a uniform family of IQP circuits solves with bounded error when the answer bit is read only on runs where a postselection register reads 00…0, which must happen with nonzero probability.",
    "Their main technical step shows that this restricted model with postselection is as strong as a full quantum computer with postselection. They start from a universal gate set, H, Z, CZ and P = e^(iπZ/8). Apart from H, every gate is diagonal with entries that are integer powers of e^(iπ/8). Adding Hadamards at the ends, any circuit can be written so that every line begins and ends with H. The trouble is the Hadamards left in the middle. Each of these is replaced by a gadget: a new line that starts with its own Hadamard, a CZ gate between the old line and the new one, and a final Hadamard on the old line followed by postselection on outcome 0. Conditioned on that outcome, the new line carries H applied to whatever the old line held. After the replacement every gate between the outer Hadamard layers is diagonal, so the circuit is IQP.",
    "With post-IQP = PostBQP and Aaronson’s PostBQP = PP, they get post-IQP = PP. They then ask what would follow if a classical randomized algorithm could sample IQP output distributions. They allow the sampler multiplicative error: each probability it produces must lie between 1/c and c times the true probability. If such a sampler existed, a classical machine with postselection could run the same postselected circuits, so post-BPP, the classical counterpart of PostBQP, would equal PP.",
    "The last step is complexity bookkeeping. Citing Han, Hemaspaandra and Thierauf, post-BPP sits inside Δ₃, the third level of the hierarchy. Toda’s theorem puts the whole hierarchy inside P with a PP oracle. If PP equalled post-BPP, the whole hierarchy would fit inside P with a Δ₃ oracle, which is Δ₃ itself. The authors also prove a positive result, that reading out only O(log n) lines makes sampling easy, and note that the argument transfers to any circuit family that reaches PP under postselection.",
  ],
  results: [
    "Theorem 1 states post-IQP = post-BQP = PP. It shows that commuting circuits, which cannot even perform a Hadamard in the middle of a computation, lose nothing once postselection is allowed. The cost is hidden in the postselection: each gadget succeeds with probability exactly one half, which the paper does not need to state and which this page checks numerically, so a circuit with k middle Hadamards keeps only a 2⁻ᵏ fraction of runs.",
    "Theorem 2 states that a classical weak simulation of IQP circuits within multiplicative error 1 ≤ c < √2 would imply post-BPP = PP. The proof shows that the conditional probabilities used by the postselected decision procedure are distorted by at most a factor c², and that this still leaves the right answer more likely than not whenever c² < 1 + 2δ, where 1/2 + δ is the quantum success probability. Because δ can be pushed towards 1/2, any c below √2 ≈ 1.414 works. The abstract rounds this to an error of up to 41% in each probability.",
    "Corollary 1 then reads: under the same assumption the polynomial hierarchy collapses to its third level, PH = Δ₃. Theorem 3 gives a limit in the other direction: if the output is the measurement of only O(log n) lines, the distribution can be sampled exactly by a classical randomized process in polynomial time, and BPP with access to such circuits is no more than BPP.",
    "A final remark points out that nothing in the proof of Theorem 2 used commutation beyond Theorem 1. Any circuit class that reaches PP under postselection inherits the same conclusion. The authors cite constructions by Terhal and DiVincenzo and by Fenner, Green, Homer and Zhang showing this for depth-4 circuits, three layers of gates followed by measurement, so the collapse argument also applies to constant-depth quantum circuits.",
  ],
  limitations: [
    "The error model is the main limitation. Multiplicative error has to hold for every output string, including strings whose probability is around 2⁻ⁿ. No physical device meets that standard, and no realistic classical simulator would be asked to. The paper says plainly why its proof needs it: the postselected ratios have denominators that are only required to be positive, so an additive or total-variation error, however small, could swamp them.",
    "The paper also points out, citing Van den Nest, that estimating an IQP output probability to within an additive inverse-polynomial error can be done classically. So the hardness lives in fine-grained features of the distribution, not in any single probability estimated to a few decimal places.",
    "The result is conditional and worst case. It assumes the polynomial hierarchy is infinite, and it needs only that some IQP circuits are hard, not that typical or randomly chosen ones are. It gives no estimate of how many qubits or gates would be needed before classical sampling becomes impractical, and it says nothing about noise.",
    "Nor does it suggest any use for the samples. The task is to imitate a probability distribution, not to answer a question anyone needs answered, and the paper offers no way for a classical observer to check that a device has done this. Shepherd and Bremner’s earlier 2008 paper had proposed a hidden-code test, but that test is not part of this paper’s results.",
  ],
  legacy: [
    "Aaronson and Arkhipov posted their boson sampling paper six months later, on 14 November 2010. They write that their second proof of hardness for exact boson sampling was inspired by independent work of Bremner, Jozsa and Shepherd, and they use PostBQP = PP in the same way for linear optics. Their main contribution, an argument for approximate sampling in total variation distance, needed two new conjectures about permanents. The postselection-plus-collapse template became standard for random circuit sampling and other proposals.",
    "The additive-error gap was narrowed for IQP itself by Bremner, Montanaro and Shepherd (arXiv 2015; Physical Review Letters 117, 080501, 2016). They show that a classical sampler within 1/192 in ℓ1 distance would collapse the hierarchy if either of two average-case conjectures holds, and they prove the anticoncentration property that boson sampling still has to assume. Fujii and Morimae (posted 2013) related IQP probabilities to Ising partition functions with imaginary couplings, identifying classically easy subfamilies and hardness results for approximating such partition functions.",
    "Takahashi, Tani, Yamazaki and Tanaka (2014) revisited Theorem 3. They confirm that constant-local IQP circuits with O(log n) outputs are classically samplable, and show that slightly more general commuting circuits with O(log n) outputs are not, even with exponentially small additive error, unless the hierarchy collapses. Bremner, Montanaro and Shepherd (Quantum, 2017) found the limit in the other direction: a small constant amount of noise on each qubit at the end of an anticoncentrated IQP circuit allows polynomial-time classical sampling, while classical error-correcting codes restore hardness.",
    "On hardware, Bluvstein and co-authors (arXiv, December 2023) mapped circuits with up to 48 logical qubits, 228 logical two-qubit gates and 48 logical CCZ gates to IQP form on a neutral-atom processor and reported a cross-entropy score of about 0.1. Harrow and Montanaro’s supremacy review credits the 2010 paper with the multiplicative-error hardness argument for IQP, and Hangleiter and Eisert’s 2023 review in Reviews of Modern Physics surveys the whole field of quantum random sampling that grew from such arguments. The IQP sampling algorithm page on this site covers the later results in detail.",
  ],
  keyNumbers: [
    { label: "Posted on arXiv", value: "9 May 2010 (1005.1407, a single version)" },
    { label: "Published", value: "Proceedings of the Royal Society A 467 (2126), 459–472, issue of 8 February 2011" },
    { label: "Main theorem", value: "post-IQP = post-BQP = PP (Theorem 1)" },
    { label: "Error tolerance", value: "Multiplicative factor c < √2 ≈ 1.414 on every probability: up to 41.4% above or 29.3% below (the second figure is 1 − 1/√2, computed for this page)" },
    { label: "Collapse", value: "PH = Δ₃, the third level of the polynomial hierarchy (Corollary 1)" },
    { label: "Gate set in the proof", value: "H, Z, CZ and P = e^(iπZ/8); diagonal entries are integer powers of e^(iπ/8)" },
    { label: "Cost of one Hadamard gadget", value: "1 extra qubit, 1 CZ, 1 postselected bit; success probability 1/2 (checked for this page)" },
    { label: "Easy case", value: "O(log n) measured output lines: exact classical sampling in polynomial time (Theorem 3)" },
    { label: "References in the arXiv text", value: "20" },
  ],
  howToRead: [
    "The paper is short, about 14 journal pages. Read section 2 for the definitions in order: IQP circuits (Definition 2), postselection, post-IQP (Definition 3), and the five notions of classical simulation in section 2.5, which separate strong simulation (computing probabilities), weak simulation (sampling), multiplicative error, total variation error and additive estimates. Then read section 3.1, where Theorem 1 and the Hadamard gadget take about a page, and the short proof of Theorem 2 with its c² inequality.",
    "Notation to know: Δₖ and NΔ₂ for levels of the polynomial hierarchy rather than Σₖ, post-BQP and post-BPP for the postselected quantum and classical classes (Aaronson wrote PostBQP), and P_w and R_w for the true and simulated output distributions on input w. The gadget is described in a couple of sentences, so draw it yourself on two wires and check it against the worked example on this page.",
    "Section 3.2 holds Theorem 3, the remark on Van den Nest’s additive estimates and the pointer to Shepherd’s further simulation results. The closing remark in section 4, on depth-4 circuits, is easy to skip and worth reading, because it explains why the method spread so quickly to other models.",
  ],
  faq: [
    {
      q: "What does IQP stand for?",
      a: "Instantaneous quantum polynomial time. The circuits consist of Hadamards on every line, a block of gates that are all diagonal in the computational basis, and Hadamards again, so every gate commutes with every other and they could in principle be applied at the same instant.",
    },
    {
      q: "What exactly did Bremner, Jozsa and Shepherd prove?",
      a: "That IQP circuits with postselection decide exactly the class PP, and that a classical algorithm sampling IQP output distributions within a multiplicative error factor below √2 would make post-BPP equal PP, collapsing the polynomial hierarchy to its third level. The second statement is conditional: it is hardness evidence, not an unconditional proof.",
    },
    {
      q: "Where does the 41% figure come from?",
      a: "From the threshold c < √2. A sampler whose every probability is within a factor c of the truth distorts the postselected conditional probabilities by at most c², and the proof needs c² < 2. A factor of √2 ≈ 1.414 means a probability may be up to 41.4% too high, or up to 29.3% too low.",
    },
    {
      q: "Why is postselection allowed if it is not physical?",
      a: "Postselection is only used inside the proof. No one is asked to build a postselecting machine; the argument shows that an efficient classical sampler would let a classical postselecting machine do something believed impossible. The device in question just samples.",
    },
    {
      q: "Does the result apply to noisy quantum computers?",
      a: "Not directly. The theorem concerns ideal IQP distributions and multiplicative error. Later work by Bremner, Montanaro and Shepherd (2017) showed that a constant amount of noise on each qubit at the end of the circuit makes IQP sampling classically easy for well-spread distributions, unless classical error correction is added.",
    },
    {
      q: "How is this different from Aaronson and Arkhipov’s boson sampling paper?",
      a: "Both use PostBQP = PP to rule out exact or multiplicatively close classical sampling. Bremner, Jozsa and Shepherd posted first, in May 2010, for commuting qubit circuits; Aaronson and Arkhipov, in November 2010, used photons in linear optics and went further on approximate sampling in total variation distance, at the price of two conjectures about permanents.",
    },
    {
      q: "Can IQP circuits with few outputs be simulated?",
      a: "Yes, if only O(log n) lines are measured: Theorem 3 gives an exact polynomial-time classical sampler. The trick is that the unmeasured lines can be treated as measured before their final Hadamard, which gives uniformly random bits, leaving a small state to simulate directly.",
    },
  ],
  relatedAlgorithms: ["iqp-sampling", "boson-sampling", "quantum-supremacy-sampling", "dqc1-trace-estimation"],
  relatedHardware: [],
  relatedTerms: ["postbqp", "sampling-complexity", "bqp", "quantum-supremacy", "cross-entropy-benchmarking"],
  relatedIndustries: [],
  lessonLinks: [
    { slug: "quantum-complexity-theory", title: "Quantum Complexity Theory" },
    { slug: "quantum-advantage-vs-supremacy", title: "Quantum Advantage vs Quantum Supremacy" },
    { slug: "judging-quantum-advantage-claims", title: "Judging Quantum Advantage Claims" },
    { slug: "interference-in-circuits", title: "Interference in Quantum Circuits" },
  ],
  relatedPapers: [
    "aaronson-arkhipov-boson-sampling-2011",
    "harrow-montanaro-quantum-computational-supremacy-2017",
    "aaronson-chen-foundations-of-supremacy-2017",
    "bravyi-gosset-koenig-shallow-circuits-2018",
    "boixo-characterizing-supremacy-2018",
  ],
};
