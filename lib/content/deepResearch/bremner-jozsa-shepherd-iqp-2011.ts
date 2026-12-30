import type { DeepProfile } from "../deepTypes";

export const bremnerJozsaShepherdIqp2011Deep: DeepProfile = {
  checkedOn: "December 29, 2026",
  sections: [
    {
      heading: "The four statements of the paper, with their fine print",
      body: [
        "The paper is often reduced to one sentence, “classical simulation of IQP collapses the hierarchy”. The text itself makes four separate claims, and each carries conditions that matter when you quote it. The table lists them as they appear in the arXiv version (arXiv:1005.1407, full text read on 29 December 2026), with what each one assumes.",
        "Two definitions do most of the work. An IQP circuit (Definition 2) has every gate diagonal in the X basis, |0⟩ ± |1⟩, acts on the input |0…0⟩ and ends with a computational-basis measurement of chosen lines. Writing each X-diagonal gate as H D H, with D diagonal, and cancelling neighbouring Hadamard pairs gives the more familiar picture: one Hadamard layer, a block of commuting diagonal gates, a second Hadamard layer. Post-IQP (Definition 3) is the class of languages L for which a uniform IQP family has, for some fixed 0 < ε < 1/2, probability at least 1 − ε of the right answer conditioned on a postselection register P reading 00…0, which must have nonzero probability.",
      ],
      table: {
        caption: "The paper’s formal results, as stated in arXiv:1005.1407 (full text opened 29 December 2026)",
        headers: ["Result", "Statement", "What it needs", "What it does not say"],
        rows: [
          ["Theorem 1", "post-IQP = post-BQP = PP", "Aaronson’s PostBQP = PP; the gate set H, Z, CZ, P = e^(iπZ/8); the Hadamard gadget", "Nothing about running time without postselection"],
          ["Theorem 2", "Weak classical simulation within multiplicative error 1 ≤ c < √2 implies post-BPP = PP", "Every output probability reproduced to within a factor c, by a polynomial-time classical sampler", "Nothing about additive or total-variation error, or about typical circuits"],
          ["Corollary 1", "Under the same assumption, PH = Δ₃", "Toda’s theorem and post-BPP ⊆ Δ₃ (Han, Hemaspaandra, Thierauf)", "That the hierarchy is infinite: that is assumed, not proved"],
          ["Theorem 3", "IQP families with O(log n) output lines can be sampled exactly by a classical randomized process in polynomial time", "Only the output register is small; the other lines may be many", "Anything about commuting circuits that are not of IQP form"],
          ["Closing remark", "Any class that reaches PP under postselection gives the same collapse; depth-4 circuits do", "Constructions by Terhal and DiVincenzo and by Fenner, Green, Homer and Zhang", "A new theorem: it is presented as a consequence of cited work"],
        ],
      },
      after: [
        "The paper notes that post-IQP does not depend on the choice of ε, so the success probability can be taken as close to 1 as needed. That freedom is what turns the c² inequality in the proof of Theorem 2 into the threshold √2, as the fourth section of this profile shows with numbers.",
      ],
    },
    {
      heading: "The Hadamard gadget traced on a one-line circuit",
      body: [
        "To see Theorem 1 at work, take the smallest circuit that is not IQP. It acts on one qubit: H, then P = e^(iπZ/8), then H, then P, then H, then measure. The first and last Hadamards are allowed in IQP form, but the middle one is not, because P and H do not commute. This circuit is chosen for this page as an illustration; the paper gives no worked example.",
        "Run directly, the circuit gives outcome 0 with probability 0.75 and outcome 1 with probability 0.25. The exact value is cos⁴(π/8) + sin⁴(π/8) = 1 − sin²(π/4)/2 = 3/4.",
        "Now apply the gadget to the middle Hadamard. Line a is the original qubit. A new line e starts with its own Hadamard. The gates become: on line a, H, then P, then CZ between a and e, then a final H and a measurement postselected on 0; on line e, H, then the CZ, then the second P, then a final H and the output measurement. Between the outer Hadamards there are only P on a, CZ on a and e, and P on e. All three are diagonal, so the two-qubit circuit is IQP.",
        "The joint distribution of the two measured lines, computed exactly, is 0.375 for (a, e) = (0, 0), 0.125 for (0, 1), 0.125 for (1, 0) and 0.375 for (1, 1). Postselecting on a = 0 keeps half the runs, and within them e = 0 has probability 0.375/0.5 = 0.75 and e = 1 has 0.25, exactly the original circuit’s distribution. The rejected half, a = 1, gives 0.25 and 0.75, the flipped distribution. The reason is that a failed gadget leaves Z·H|ψ⟩ on line e instead of H|ψ⟩; the later P commutes with Z, and the final Hadamard turns that Z into a bit flip. In measurement-based computing this byproduct would be corrected by changing later gates, but an IQP circuit cannot adapt, which is why the proof postselects instead.",
      ],
      code: {
        caption: "The one-line example as a two-line IQP circuit with postselection. Run on 29 December 2026 with Python 3.13 and NumPy 2.5.3; the output follows the listing.",
        lines: [
          "import numpy as np",
          "H = np.array([[1, 1], [1, -1]]) / np.sqrt(2)",
          "P = np.diag(np.exp([1j * np.pi / 8, -1j * np.pi / 8]))  # P = e^(i pi Z/8)",
          "I = np.eye(2)",
          "CZ = np.diag([1, 1, 1, -1])",
          "psi = H @ P @ H @ P @ H @ np.array([1, 0])   # middle H is not IQP",
          "print(\"original p(0), p(1):\", np.round(np.abs(psi) ** 2, 6))",
          "s = np.kron(H, H) @ np.array([1, 0, 0, 0])",
          "s = CZ @ np.kron(P, I) @ s",
          "s = np.kron(H, H) @ np.kron(I, P) @ s",
          "joint = (np.abs(s) ** 2).reshape(2, 2)   # rows: line a, columns: line e",
          "print(\"joint table:\", np.round(joint, 6))",
          "p_post = joint[0].sum()",
          "print(\"p(postselection succeeds):\", round(p_post, 6))",
          "print(\"conditional p(0), p(1) on e:\", np.round(joint[0] / p_post, 6))",
        ],
      },
      after: [
        "Output: original p(0), p(1): [0.75 0.25]; joint table: [[0.375 0.125] [0.125 0.375]]; p(postselection succeeds): 0.5; conditional p(0), p(1) on e: [0.75 0.25].",
      ],
    },
    {
      heading: "Gadgets in bulk: the 2⁻ᵏ price and why the proof can ignore it",
      body: [
        "One gadget keeps half the runs whatever the state of line a. The amplitude of the kept branch is 1/√2 times H|ψ⟩, so its probability is 1/2 for every input; we checked this with a random complex state on line a and found the kept state equal to H|ψ⟩ up to rounding (overlap 1.0). Gadgets on different Hadamards act independently, so k gadgets keep a 2⁻ᵏ fraction of runs.",
        "To check the bookkeeping on less tidy circuits, we generated six random two-qubit circuits from H, P and CZ with between 2 and 4 Hadamards in the middle, converted each to IQP form with one new line per middle Hadamard, and compared the postselected output with the original. The table shows the result. In every case the postselection probability was exactly 2⁻ᵏ and the four output probabilities matched to within about 10⁻¹⁵.",
      ],
      table: {
        caption: "Random two-qubit circuits converted with Hadamard gadgets, computed for this page on 29 December 2026 (NumPy, seeds 0 to 5)",
        headers: ["Seed", "Middle Hadamards k", "Lines in IQP form", "Postselection probability", "Largest output difference"],
        rows: [
          ["0", "3", "5", "0.125 = 2⁻³", "1.2 × 10⁻¹⁵"],
          ["1", "4", "6", "0.0625 = 2⁻⁴", "6.1 × 10⁻¹⁶"],
          ["2", "3", "5", "0.125 = 2⁻³", "1.1 × 10⁻¹⁵"],
          ["3", "4", "6", "0.0625 = 2⁻⁴", "1.4 × 10⁻¹⁵"],
          ["4", "2", "4", "0.25 = 2⁻²", "5.0 × 10⁻¹⁶"],
          ["5", "3", "5", "0.125 = 2⁻³", "8.9 × 10⁻¹⁶"],
        ],
      },
      after: [
        "For a physical machine this price is ruinous. A circuit with 50 middle Hadamards would need on average 2⁵⁰ ≈ 1.1 × 10¹⁵ runs per kept run, 100 would need about 1.3 × 10³⁰ and 1,000 about 1.1 × 10³⁰¹. That is why nobody proposes building a postselecting IQP computer.",
        "The proof does not care, because postselection is never performed physically. It is applied to a hypothetical classical sampler, and in post-BPP the classical machine is allowed to condition on events of any nonzero probability, however tiny. The exponential price shows up instead in the strength of the conclusion: the argument needs the sampler to be accurate even on outcomes that carry exponentially small probability, which is exactly what multiplicative error guarantees and additive error does not.",
      ],
    },
    {
      heading: "Where √2 comes from: the c² inequality with numbers",
      body: [
        "Suppose a language L is in post-IQP, so for each input w there is an IQP circuit with an answer line O and a postselection register P. Write S for the true probability of the right answer conditioned on P = 00…0, and suppose S ≥ 1/2 + δ. A classical sampler R within multiplicative error c reproduces every joint probability of (O, P) to within a factor c. The paper bounds the conditional probability it produces as a ratio: the numerator, a joint probability, can shrink by at most c, and the denominator, the probability of P = 00…0, can grow by at most c. So the classical conditional probability is at least S/c². It stays above one half, and the classical machine with postselection still decides L, whenever c² < 1 + 2δ. Since δ can approach 1/2, every c < √2 works.",
        "The table puts numbers on the trade-off. The middle column is the quantum success probability the paper’s inequality needs for a given c; the last column is discussed below.",
      ],
      table: {
        caption: "Quantum success probability S needed for a given multiplicative error c; computed for this page on 29 December 2026",
        headers: ["Error factor c", "c²", "Paper’s condition: S > c²/2", "Using both bounds: S > c²/(1 + c²)"],
        rows: [
          ["1.05", "1.1025", "0.5513", "0.5244"],
          ["1.1", "1.21", "0.6050", "0.5475"],
          ["1.2", "1.44", "0.7200", "0.5902"],
          ["1.3", "1.69", "0.8450", "0.6283"],
          ["1.4", "1.96", "0.9800", "0.6622"],
          ["1.41", "1.9881", "0.9940", "0.6653"],
          ["√2 ≈ 1.4142", "2", "1 (cannot be met)", "0.6667"],
        ],
      },
      after: [
        "Our worked gadget gives a concrete test. The postselected row holds 0.375 for the right answer and 0.125 for the wrong one, so S = 0.75. A sampler that pushes the right answer down by the full factor c and the wrong answer up by c leaves a conditional probability of 0.3125/0.4625 = 0.676 at c = 1.2, 0.600 at c = √2, exactly 0.5 at c = √3 and 0.429 at c = 2. The paper’s single inequality S/c² gives weaker guarantees for the same cases: 0.521 at c = 1.2 and 0.375 at c = √2.",
        "The gap between the two columns is this page’s own arithmetic, not a claim in the paper. If one also uses the upper bound on the wrong answer’s joint probability, the classical conditional stays above one half whenever S/(1 − S) > c², which for S close to 1 would allow factors above √2. The paper proves and states the √2 version, and that is the figure to quote; we have not checked which later papers, if any, sharpen it in this way. Either way the error is multiplicative, and the ‘41%’ in the abstract is √2 − 1 = 0.414 on the upward side; on the downward side a probability may fall to 1/√2 of its value, 29.3% lower.",
      ],
    },
    {
      heading: "Why a tiny additive error would wreck the argument",
      body: [
        "The paper explains its choice of error model in one sentence: the denominators of the postselected ratios are only required to be positive, so additive or total-variation approximations would allow catastrophic divergences in those ratios. A short calculation shows how little it takes.",
        "Take a postselection event of probability 2⁻²⁰ ≈ 9.5 × 10⁻⁷, inside which the right answer has conditional probability 0.9. A classical sampler is allowed to move some probability mass from the right answer to the wrong answer within this event while matching the rest of the distribution exactly; its total variation distance from the truth is then the amount moved. Moving 2⁻²⁴ ≈ 6.0 × 10⁻⁸ lowers the conditional probability from 0.900 to 0.838. Moving 2⁻²² lowers it to 0.650, moving 2⁻²¹ to 0.400, which already gives the wrong answer, and moving 2⁻²⁰ lowers it to 0. These numbers were computed for this page.",
        "A sampler that is wrong by less than one part in a million overall can therefore reverse every postselected decision, because postselection magnifies errors on rare events by the inverse of their probability. Real samplers, quantum or classical, are judged by total variation distance, since that is what a finite number of samples can detect. Closing this gap took five more years and two conjectures, in Bremner, Montanaro and Shepherd’s 2015 paper, which turns an ℓ1 error of 1/192 into multiplicative estimates for most outputs using Stockmeyer’s approximate counting and Markov’s inequality.",
        "The paper adds a second caution. Citing Van den Nest, it notes that IQP output probabilities can be estimated classically to within an additive error smaller than any chosen inverse polynomial. A single probability of a hard IQP circuit can thus be estimated to a few decimal places on a laptop; what is believed hard is producing samples whose distribution matches all the exponentially small probabilities in the right proportions.",
      ],
    },
    {
      heading: "The chain of inclusions behind PH = Δ₃, link by link",
      body: [
        "The collapse in Corollary 1 is a chain of five links, each proved by someone else or earlier in the paper. Laying them out shows exactly which one the hypothetical classical sampler breaks.",
        "Some notation first. Level 0 of the polynomial hierarchy is P. Level 1 contains NP and coNP, and Δ₂ is P with an NP oracle. Level 2 contains Σ₂, nondeterministic polynomial time with an NP oracle, and Δ₃ is P with a Σ₂ oracle. The paper writes Δₖ and NΔ₂ rather than the Σ notation, but the levels are the same. A hierarchy that collapses to Δ₃ means every higher level, which is believed to be strictly more powerful, would add nothing.",
      ],
      table: {
        caption: "The argument for Corollary 1, as assembled in arXiv:1005.1407 (opened 29 December 2026)",
        headers: ["Link", "Statement", "Source cited in the paper", "Status"],
        rows: [
          ["1", "PH ⊆ P^PP", "Toda’s theorem", "Proved"],
          ["2", "PP = post-BQP", "Aaronson (arXiv, December 2004)", "Proved"],
          ["3", "post-BQP = post-IQP", "Theorem 1, the Hadamard gadget", "Proved"],
          ["4", "post-IQP ⊆ post-BPP", "Theorem 2, from a classical sampler within c < √2", "Hypothetical: this is the assumption under test"],
          ["5", "post-BPP ⊆ Δ₃, hence P^post-BPP ⊆ Δ₃", "Han, Hemaspaandra and Thierauf", "Proved"],
          ["Result", "PH ⊆ P^PP = P^post-BPP ⊆ Δ₃", "Corollary 1", "Believed false, so link 4 is believed false"],
        ],
      },
      after: [
        "The weakest point in the logic is not a link in the table but the belief behind the last row. That the hierarchy is infinite is a conjecture, though a very widely held one, and the paper’s conclusion is exactly as strong as that belief.",
        "Harrow and Montanaro’s supremacy review gives an equivalent reading in terms of counting. Postselected quantum computation corresponds to exact counting and postselected classical computation to approximate counting, so a classical sampler for IQP would make approximate counting as strong as exact counting. In their comparison table IQP is listed with the assumption “approx. counting”, moderate difficulty for quantum hardware, verification possible only sometimes, and no known use.",
      ],
    },
    {
      heading: "Theorem 3 checked on a 10-line circuit",
      body: [
        "Theorem 3 says the hardness disappears if only a few lines are read out. The proof idea is short. Before the final Hadamards the state is an equal-weight superposition of all basis strings with phases e^(if(x)). A line that is never measured can be thought of as measured in the computational basis before its final Hadamard, since what happens to it afterwards cannot affect the others. Measured there, the unread lines give a uniformly random string y₀, because all magnitudes are equal. What remains is a state of only the O(log n) output lines, with phases f(x, y₀) that can be evaluated one by one, so it can be simulated directly on 2^O(log n), that is polynomially many, amplitudes.",
        "We tested this on a circuit built for this page: n = 10 lines, a diagonal block made of single-line phase gates e^(imπZ/8) with m from 0 to 7 and 15 two-line gates e^(imπZ⊗Z/8), drawn with NumPy seed 30122026, and output lines 0 and 1. Every phase is a multiple of π/8, matching the gate angles the paper uses. The exact marginal on the two output lines, computed from all 1,024 amplitudes, is 0.375 for 00, 0.125 for 01, 0.375 for 10 and 0.125 for 11.",
        "The classical method from the proof averages over the 256 values of y₀ on the other eight lines; for each it simulates a four-amplitude state and applies two Hadamards. The average matched the exact marginal to 9 × 10⁻¹⁶. For y₀ = 00000000 alone the small state gives 0.854 for 00 and 0.146 for 10, which is cos²(π/8) and sin²(π/8), and 0 for the other two; other values of y₀ give other distributions, and their average is the true marginal. Drawing 20,000 samples this way gave frequencies 0.374, 0.121, 0.377 and 0.128, an ℓ1 distance of 0.0097 from the exact marginal.",
      ],
      table: {
        caption: "Theorem 3’s sampler on this page’s 10-line example, computed 29 December 2026",
        headers: ["Output on lines 0 and 1", "Exact marginal (all 1,024 amplitudes)", "Average of 256 four-amplitude simulations", "Frequency in 20,000 classical samples"],
        rows: [
          ["00", "0.375", "0.375", "0.3737"],
          ["01", "0.125", "0.125", "0.1215"],
          ["10", "0.375", "0.375", "0.3769"],
          ["11", "0.125", "0.125", "0.1280"],
        ],
      },
      after: [
        "Each classical sample cost one random string and four amplitude evaluations, against 1,024 for the full state; with k output lines the cost per sample is 2ᵏ amplitudes, which stays polynomial when k = O(log n). The paper adds, citing Shepherd’s paper on binary matroids and quantum probability distributions, that when all diagonal entries are integer powers of e^(iπ/8) these few-output distributions are even strongly simulable, meaning their probabilities can be computed. Takahashi, Tani, Yamazaki and Tanaka showed in 2014 that the easy case is specific to IQP form: they give commuting circuits with O(log n) outputs that cannot be sampled classically even to exponentially small additive error unless the hierarchy collapses.",
      ],
    },
    {
      heading: "How the template spread, and what later papers changed",
      body: [
        "The paper’s last paragraph observes that the only property of IQP the collapse argument used was that postselection lifts it to PP. That observation, more than IQP itself, explains the paper’s influence. The table lists follow-ups opened for this page, with the error model each one handles; numbers are the authors’ reported values.",
      ],
      table: {
        caption: "Selected follow-ups to Bremner, Jozsa and Shepherd (sources opened 29 December 2026)",
        headers: ["Year (arXiv)", "Authors", "Model", "Error model", "Main statement"],
        rows: [
          ["2010", "Aaronson, Arkhipov", "Boson sampling, linear optics", "Exact; then total variation under two conjectures", "Exact classical sampling gives P^#P = BPP^NP; second proof inspired by Bremner, Jozsa and Shepherd"],
          ["2013", "Fujii, Morimae", "IQP as Ising partition functions with imaginary couplings", "Multiplicative approximation of partition functions", "Some Ising-solvable IQP subclasses are classically easy; no FPRAS for almost all imaginary couplings, even on planar bounded-degree graphs, unless PH collapses"],
          ["2014", "Takahashi, Tani, Yamazaki, Tanaka", "Commuting circuits with O(log n) outputs, 5-local", "Exponentially small additive error", "Hard unless PH collapses; IQP with O(log n) outputs stays easy"],
          ["2015 (PRL 2016)", "Bremner, Montanaro, Shepherd", "Random IQP: Ising with ω = e^(iπ/8), weights 0 to 7, or random degree-3 polynomials", "ℓ1 error 1/192", "Hard if an average-case conjecture holds (multiplicative error 1/4 + o(1) on a 1/24 fraction); anticoncentration proved"],
          ["2016 (Quantum 2017)", "Bremner, Montanaro, Shepherd", "Sparse and noisy IQP", "Total variation", "Depth O(√n log n) on a square lattice; constant end-of-circuit noise makes sampling classically easy; classical coding restores hardness"],
          ["2023", "Bluvstein and 20 co-authors", "IQP-type circuits on [[8,3,2]]-encoded neutral atoms", "Measured cross-entropy", "Up to 48 logical qubits, 228 logical two-qubit gates, 48 logical CCZ gates, XEB about 0.1; at 12 logical qubits 0.156 rising to 0.616 with error detection"],
        ],
      },
      after: [
        "Two points stand out. First, the multiplicative-error result was never overturned; later work added a second, more realistic notion of hardness on top of it, at the cost of conjectures the 2010 paper did not need. Second, the experiment in the last row does not test the 2010 theorem. Its authors cite the 2016 additive-error paper for hardness, report that they benchmark by computing probabilities classically at about 2 seconds per bitstring, and use error detection that discards runs. The IQP sampling algorithm page on this site works through the 2015 and 2017 results with its own numerical examples.",
      ],
    },
    {
      heading: "Misreadings, and the questions the paper left open",
      body: [
        "Because the result is short and quotable, it is often stretched. The list below separates what the paper shows from what it is sometimes credited with, then names the open questions it raised, several of which are still open.",
      ],
      bullets: [
        "Misreading: “IQP sampling is proved classically hard.” The proof is conditional on the hierarchy being infinite, and it covers multiplicative error only.",
        "Misreading: “commuting gates make the circuit classical.” Commuting removes time order, not interference; the final Hadamard layer still combines 2ⁿ phases in every amplitude.",
        "Misreading: “the paper shows quantum computers beat classical ones in practice.” It gives no qubit count, no run-time estimate and no treatment of noise; the 2017 noise result shows why this matters.",
        "Misreading: “postselection is part of the proposed experiment.” It appears only inside the proof; the device just samples.",
        "Open in 2010, answered later under conjectures: additive-error hardness (Bremner, Montanaro and Shepherd, 2015).",
        "Open in the paper’s own words: whether the majority-vote function can be realised by commuting IQP circuits alone, and how BQP itself relates to the hierarchy.",
        "Still open: an unconditional or average-case proof of hardness for IQP sampling, and a way to verify IQP samples efficiently that has survived classical attack.",
      ],
      after: [
        "For a reader judging a modern advantage claim, the paper suggests three questions: which error model the hardness argument covers, which unproven assumption it rests on, and whether the device’s noise falls within that model. Hangleiter and Eisert’s review in Reviews of Modern Physics (2023) covers the complexity foundations, verification methods, experiments and classical simulation methods that bear on each of them.",
      ],
    },
  ],
  refs: [
    {
      title: "Classical simulation of commuting quantum computations implies collapse of the polynomial hierarchy (abstract page)",
      url: "https://arxiv.org/abs/1005.1407",
      publisher: "arXiv:1005.1407",
      note: "Opened 29 December 2026. Checked the title, the authors Michael J. Bremner, Richard Jozsa and Dan J. Shepherd, the single version submitted 9 May 2010, the DOI 10.1098/rspa.2010.0301, and the abstract’s claims: post-IQP = PP, collapse to the third level for classical sampling with up to 41% multiplicative error, and efficient classical sampling with O(log n) output lines.",
    },
    {
      title: "Classical simulation of commuting quantum computations implies collapse of the polynomial hierarchy (full text)",
      url: "https://arxiv.org/pdf/1005.1407",
      publisher: "arXiv:1005.1407",
      note: "Opened 29 December 2026. Full text: checked the affiliations (Leibniz Universität Hannover; DAMTP Cambridge; CESG Cheltenham), Definitions 2 and 3, the five notions of simulation in section 2.5, Theorem 1 with the gate set H, Z, CZ, P = e^(iπZ/8) and the Hadamard gadget, the multiplicative-error definition, Theorem 2 and its c² < 1 + 2δ step, the remark on denominators and additive error, Corollary 1 with Toda’s theorem and post-BPP ⊆ Δ₃, Theorem 3 and BPP^IQP[log n] = BPP, the remarks citing Van den Nest and Shepherd, the closing paragraph on depth-4 circuits, the 20 references and the funding notes.",
    },
    {
      title: "Classical simulation of commuting quantum computations implies collapse of the polynomial hierarchy (repository record)",
      url: "https://opus.lib.uts.edu.au/handle/10453/29271",
      publisher: "OPUS, University of Technology Sydney",
      note: "Opened 29 December 2026. Checked the journal record: Proceedings of the Royal Society A: Mathematical, Physical and Engineering Sciences, volume 467, issue 2126, pages 459–472, issue date 8 February 2011, closed access, with a 2010 Royal Society copyright line on the abstract.",
    },
    {
      title: "Quantum Computing, Postselection, and Probabilistic Polynomial-Time (S. Aaronson)",
      url: "https://arxiv.org/abs/quant-ph/0412187",
      publisher: "arXiv:quant-ph/0412187",
      note: "Opened 29 December 2026. Checked the single author, submission on 23 December 2004, and the abstract’s claims: quantum computation with postselection equals PP, simple changes to the axioms of quantum mechanics would allow PP-complete problems to be solved efficiently, and a simpler proof that PP is closed under intersection.",
    },
    {
      title: "The Computational Complexity of Linear Optics (S. Aaronson, A. Arkhipov)",
      url: "https://arxiv.org/pdf/1011.3245",
      publisher: "arXiv:1011.3245",
      note: "Opened 29 December 2026. Full text (first 100,000 characters) and abstract page: checked submission on 14 November 2010, the exact-sampling result P^#P = BPP^NP, the two conjectures for approximate sampling, the sentence that their second proof was inspired by independent work of Bremner, Jozsa and Shepherd, the use of PostBQP = PP in section 4.2, and their remark that multiplicative closeness is too strong an assumption.",
    },
    {
      title: "Average-case complexity versus approximate simulation of commuting quantum computations (M. J. Bremner, A. Montanaro, D. J. Shepherd)",
      url: "https://arxiv.org/pdf/1504.07999v2",
      publisher: "arXiv:1504.07999; Physical Review Letters 117, 080501 (2016)",
      note: "Opened 29 December 2026. Full text: checked Theorem 1 (ℓ1 error 1/192), the Ising family with ω = e^(iπ/8) and weights 0 to 7, the degree-3 family, Conjectures 2 and 3 (multiplicative error 1/4 + o(1) on a 1/24 fraction), Lemma 12, the use of Stockmeyer’s counting and Markov’s inequality, and the statement that the 2010 multiplicative-error results have little meaning for additive error. The abstract page, opened the same day, gave 29 April 2015 and the DOI 10.1103/PhysRevLett.117.080501.",
    },
    {
      title: "Achieving quantum supremacy with sparse and noisy commuting quantum computations (M. J. Bremner, A. Montanaro, D. J. Shepherd)",
      url: "https://arxiv.org/abs/1610.01808",
      publisher: "arXiv:1610.01808; Quantum 1, 8 (2017)",
      note: "Opened 29 December 2026. Abstract page: checked submission on 6 October 2016, version 4 of 21 April 2017, the DOI 10.22331/q-2017-04-25-8, sparse IQP circuits of depth O(√n log n) on a square lattice, polynomial-time classical sampling under small constant end-of-circuit noise for anticoncentrated circuits, and hardness restored by classical error correction.",
    },
    {
      title: "Quantum Commuting Circuits and Complexity of Ising Partition Functions (K. Fujii, T. Morimae)",
      url: "https://arxiv.org/abs/1311.2128",
      publisher: "arXiv:1311.2128; DOI 10.1088/1367-2630/aa5fdb",
      note: "Opened 29 December 2026. Abstract page: checked submission on 9 November 2013, version 2 of 30 August 2016, the DOI 10.1088/1367-2630/aa5fdb, the link between IQP and Ising partition functions, classically simulable IQP subclasses from exactly solvable Ising models, and the statement that there is no FPRAS for almost all imaginary-coupling Ising models, even on bounded-degree planar graphs, unless the hierarchy collapses at the third level.",
    },
    {
      title: "Commuting Quantum Circuits with Few Outputs are Unlikely to be Classically Simulatable (Y. Takahashi, S. Tani, T. Yamazaki, K. Tanaka)",
      url: "https://arxiv.org/pdf/1409.6792",
      publisher: "arXiv:1409.6792",
      note: "Opened 29 December 2026. Full text and abstract page: checked the NTT and Tohoku University affiliations, submission on 24 September 2014 and version 2 of 17 December 2014, Theorem 1 (5-local commuting circuits with O(log n) outputs not classically simulable to exponentially small error unless PH collapses to its third level), the statement that constant-local IQP with O(log n) outputs is weakly simulable, and the Clifford result with one non-Clifford layer.",
    },
    {
      title: "Logical quantum processor based on reconfigurable atom arrays (D. Bluvstein et al.)",
      url: "https://arxiv.org/pdf/2312.03982",
      publisher: "arXiv:2312.03982; DOI 10.1038/s41586-023-06927-3",
      note: "Opened 29 December 2026. Full text (first 100,000 characters) and abstract page: checked 21 authors, submission on 7 December 2023, up to 280 physical qubits, sampling circuits with up to 48 logical qubits, 228 logical two-qubit gates and 48 logical CCZ gates, the sentence that the circuits can be mapped to IQP circuits, the citation of Bremner, Montanaro and Shepherd for hardness, XEB of about 0.1 at 48 logical qubits, 0.156(2) to 0.616(7) with error detection at 12, and about 2 seconds per bitstring probability in their simulation.",
    },
    {
      title: "Quantum Computational Supremacy (A. W. Harrow, A. Montanaro)",
      url: "https://arxiv.org/pdf/1809.07442",
      publisher: "arXiv:1809.07442",
      note: "Opened 29 December 2026. Full text: checked the MIT and Bristol affiliations, the description of IQP circuits as gates diagonal in the X basis, the statement that Bremner, Jozsa and Shepherd showed exact classical simulation of IQP would collapse the hierarchy, the sidebar placing PostBPP in the hierarchy and PostBQP at PP, the counting interpretation, the multiplicative versus additive error discussion, and the Table 1 row for IQP (moderate, approx. counting, sometimes, no).",
    },
    {
      title: "Computational advantage of quantum random sampling (D. Hangleiter, J. Eisert)",
      url: "https://arxiv.org/abs/2206.04079",
      publisher: "arXiv:2206.04079; Reviews of Modern Physics 95, 035001 (2023)",
      note: "Opened 29 December 2026. Abstract page: checked the authors, submission on 8 June 2022 and version 4 of 10 March 2023, the journal reference Rev. Mod. Phys. 95, 035001 and DOI 10.1103/RevModPhys.95.035001, and the review’s scope: complexity-theoretic foundations, verification, experiments on superconducting and photonic hardware, classical simulation and open problems.",
    },
  ],
};
