import type { DeepProfile } from "../deepTypes";

export const harrowMontanaroQuantumComputationalSupremacy2017Deep: DeepProfile = {
  checkedOn: "December 30, 2026",
  sections: [
    {
      heading: "Table 1 of the review, row by row",
      body: [
        "The review’s comparison table is short enough to restate in full. The entries below are the authors’ own ratings as they appear in the arXiv full text; the wording of the assumptions is shortened. “Difficulty” is a 2017 judgement of how hard the quantum side is to build, and “no*” means that some properties of the output (for example statistics of a few qubits, or the value of an objective function) can be checked, but not the whole output.",
      ],
      table: {
        caption: "Approaches to quantum supremacy as rated in Table 1 of Harrow and Montanaro (Nature 2017; arXiv full text)",
        headers: ["Approach", "Difficulty for quantum hardware", "Assumption that rules out classical simulation", "Easy to verify?", "Useful?"],
        rows: [
          ["Factoring", "hard", "RSA is secure", "yes", "yes"],
          ["Boson sampling", "easy", "polynomial hierarchy is infinite", "no", "no"],
          ["Low-depth circuits", "moderate", "cell does not render legibly in the arXiv text", "no*", "no"],
          ["IQP circuits", "moderate", "approximate counting is hard", "sometimes", "no"],
          ["QAOA", "moderate", "exact counting is harder than approximate counting", "no*", "maybe"],
          ["Random circuits", "moderate", "QUATH (Aaronson and Chen)", "no", "no"],
          ["Adiabatic optimisation", "easy", "unknown", "no*", "maybe"],
          ["Analog simulation", "easy", "idiosyncratic", "no", "often"],
        ],
      },
      after: [
        "Three patterns stand out. First, no row is easy to build, easy to verify and useful at once; factoring is the only checkable and useful row, and it is the only one rated hard. Second, the rows that are cheap to build and possibly useful, adiabatic optimisation and analog simulation, are the ones with the weakest or no hardness argument. Third, the “sometimes” for IQP comes from one special construction: the review notes that IQP outputs cannot be checked in general, but a protocol that hides a string inside an error-correcting code can be verified efficiently.",
      ],
    },
    {
      heading: "From postselection to a collapsed hierarchy",
      body: [
        "The oldest and best-established hardness argument in the review concerns exact sampling, and it runs through an unusual thought experiment: postselection, the ability to throw away every run in which some chosen outcome did not occur, even if that outcome has exponentially small probability. Nobody can do this in practice. It is a proof device that converts a statement about sampling into a statement about complexity classes.",
        "The steps, as the review lays them out across its main text and sidebars, are these.",
      ],
      bullets: [
        "Step 1. Give a quantum device postselection. The resulting class, PostBQP, equals PP, a class of counting problems believed to be very hard. For IQP circuits, Bremner, Jozsa and Shepherd showed in 2010 that postselected IQP already reaches PP.",
        "Step 2. Give a classical randomised computer postselection. The resulting class, PostBPP, corresponds to approximate counting and lies between the first and third levels of the polynomial hierarchy.",
        "Step 3. Suppose a classical algorithm could sample exactly (or within a small multiplicative error) from the quantum device’s output. Then any postselected quantum computation could be copied by a postselected classical one, so PostBPP would equal PostBQP.",
        "Step 4. That would put PP inside the third level of the hierarchy. The review notes that P with a PP oracle contains the entire hierarchy, so the hierarchy would collapse to its third level.",
        "Step 5. Complexity theorists believe the hierarchy is infinite, a belief stronger than P ≠ NP. So, under that belief, exact classical sampling is impossible in polynomial time.",
      ],
      after: [
        "The weakness is in step 3. Real experiments do not produce the exact distribution, and a classical rival only needs to imitate the noisy one. The precise theorems behind each approach differ in how much error they tolerate, and the table gathers what the original papers, opened for this page, claim.",
      ],
      table: {
        caption: "How much simulation error each hardness result tolerates, from the abstracts of the cited papers",
        headers: ["Result", "Model", "Classical sampler ruled out", "Assumption used"],
        rows: [
          ["Bremner, Jozsa, Shepherd (2010)", "IQP", "multiplicative error up to 41% in each probability", "hierarchy does not collapse to its third level"],
          ["Aaronson, Arkhipov (2010)", "boson sampling", "exact sampler", "hierarchy does not collapse (P^#P ≠ BPP^NP)"],
          ["Aaronson, Arkhipov (2010)", "boson sampling", "approximate (noisy) sampler", "plus two conjectures on permanents of Gaussian matrices"],
          ["Bremner, Montanaro, Shepherd (2015)", "IQP", "constant additive error", "either of two average-case conjectures (Ising partition functions, zeros of low-degree polynomials)"],
          ["Bremner, Montanaro, Shepherd (2016)", "IQP with end-of-circuit noise", "none: noisy output is classically easy", "anticoncentrated circuits; classical codes restore hardness"],
        ],
      },
    },
    {
      heading: "Worked example: what an additive error of 0.001 lets a sampler get away with",
      body: [
        "The review’s central technical message is the gap between multiplicative and additive error. It illustrates the two with a bound of 0.9 to 1.1 on each ratio of probabilities, and with a total deviation Σ|p − q| of at most 0.001. This example, made for this page, shows in numbers why the second is so much weaker as a promise and why anticoncentration repairs part of the gap.",
        "Step 1, a stand-in for a device. Take 20 qubits, so N = 2²⁰ = 1,048,576 possible output strings. For a random circuit the probabilities are close to a Porter–Thomas (exponential) shape, so draw N weights from an exponential distribution with seed 2017 and normalise them. As a sanity check, N·Σp² came out at 1.9986, against the value of about 2 that this shape predicts.",
        "Step 2, a cheating sampler. Sort the strings by probability and delete the least likely ones until the deleted mass reaches 0.0005, then renormalise what is left. Deleting mass m and rescaling the rest changes the total by m on the deleted strings and by m on the kept ones, so the ℓ1 distance is 2m = 0.001, exactly the review’s additive bound. The script found that this deletes 33,016 strings, 3.15% of all of them. For an exponential shape the mass of strings with N·p below t is 1 − e^(−t)(1 + t); setting that equal to 0.0005 gives t ≈ 0.032 and an outcome share of 1 − e^(−0.032) ≈ 3.15%, matching the simulation.",
        "Step 3, what it means. The cheating sampler never outputs more than 33,000 strings that the real device does output, so its multiplicative error on those strings is infinite. Yet no feasible experiment can catch it from samples alone: the strings it drops carry 0.05% of the probability, and the kept strings are off by at most a factor 1.0005. A hardness theorem about multiplicative error says nothing about such a sampler.",
        "Step 4, how anticoncentration helps. An additive error of ε = 0.001 spread over N strings averages ε/N per string. By Markov’s inequality, at most a fraction δ of strings can carry an error above ε/(δN). With δ = 0.01, at least 99% of strings have error at most 0.1/N. Anticoncentration says many strings are not tiny: here 60.7% of strings have p ≥ 0.5/N (the exponential shape predicts e^(−1/2) ≈ 0.6065). On the strings that are both, the relative error is at most 0.1/0.5 = 0.2. So an additive-error sampler is a good relative-error estimator for a typical string, and that is what the average-case conjectures need: they assert that estimating a typical probability to that kind of relative accuracy is #P-hard.",
      ],
      code: {
        caption: "Run on 30 December 2026 with Python 3.13 and NumPy 2.5.3: a sampler within ℓ1 distance 0.001 that never outputs 3.15% of strings",
        lines: [
          "import numpy as np",
          "rng = np.random.default_rng(2017)",
          "N = 2 ** 20                          # outcomes of a 20-qubit device",
          "p = rng.exponential(size=N)          # Porter-Thomas-like weights",
          "p /= p.sum()                         # ideal output distribution",
          "order = np.argsort(p)                # cheating sampler: drop rarest strings",
          "k = np.searchsorted(np.cumsum(p[order]), 0.0005)",
          "q = p.copy()",
          "q[order[:k]] = 0.0",
          "q /= q.sum()",
          "print(\"l1 distance sum|p - q| =\", round(np.abs(p - q).sum(), 6))",
          "print(\"strings never produced =\", k, f\"({k / N:.2%} of all)\")",
          "print(\"worst ratio q/p on kept strings =\", round((q[q > 0] / p[q > 0]).max(), 6))",
          "print(\"share of strings with N*p >= 1/2 =\", round(np.mean(N * p >= 0.5), 4))",
          "# output:",
          "# l1 distance sum|p - q| = 0.001",
          "# strings never produced = 33016 (3.15% of all)",
          "# worst ratio q/p on kept strings = 1.0005",
          "# share of strings with N*p >= 1/2 = 0.607",
        ],
      },
      after: [
        "The general lesson matches the review: additive-error hardness is the only kind an experiment can hope to establish, and it is exactly the kind that needs the extra, unproven average-case assumptions.",
      ],
    },
    {
      heading: "Putting a number on “cannot be simulated”",
      body: [
        "The third ingredient of a proposal is a stated classical budget. The review makes the point with an illustration rather than a result: a concrete claim would sound like “a quantum circuit with 500 gates on 100 qubits cannot be perfectly simulated by a classical computer with 10⁹ bits of memory in fewer than 10¹² operations”. It is worth tracing what such a budget allows, because it shows how sharply the answer depends on the simulation method. The counts below are computed for this page with idealised operation counts; they are illustrations, not the review’s.",
        "Method 1, store the whole state. 10⁹ bits is 1.25 × 10⁸ bytes. At 16 bytes per complex amplitude that holds 7.8 million amplitudes, enough for 2²² (about 4.2 million) but not 2²³. So a state-vector simulator within this memory stops at 22 qubits, while 100 qubits would need 2¹⁰⁰ ≈ 1.27 × 10³⁰ amplitudes.",
        "Method 2, sum over paths. A Feynman-style path sum uses almost no memory: each gate that branches (a Hadamard, say) doubles the number of paths, and each path costs about one multiplication per gate. With 500 gates, a budget of 10¹² operations allows 2 × 10⁹ paths, which is 2^30.9. So one amplitude is affordable only if the circuit has at most about 30 branching gates; with 31 it already costs 1.07 × 10¹² operations, and with 40 it costs 5.5 × 10¹⁴.",
      ],
      table: {
        caption: "Cost of computing one amplitude of a 500-gate, 100-qubit circuit by path summation (computed for this page; 500 operations per path assumed)",
        headers: ["Branching gates h", "Paths 2ʰ", "Operations", "Within 10¹² budget?"],
        rows: [
          ["20", "1.05 × 10⁶", "5.2 × 10⁸", "yes"],
          ["30", "1.07 × 10⁹", "5.4 × 10¹¹", "yes"],
          ["31", "2.15 × 10⁹", "1.07 × 10¹²", "no"],
          ["40", "1.10 × 10¹²", "5.5 × 10¹⁴", "no"],
        ],
      },
      after: [
        "The two methods give very different thresholds for the same circuit, and real simulators combine them, cut circuits into pieces or contract tensor networks. That is why the review insists that the classical budget be part of the claim: a statement such as “no classical computer can simulate this” has no fixed meaning until the time, the memory and the allowed error are named.",
      ],
    },
    {
      heading: "Fine-grained and maximal assumptions, in numbers",
      body: [
        "Polynomial-hierarchy arguments only say that the classical cost grows faster than any polynomial. They cannot say whether 50 qubits or 5,000 are needed. The review therefore discusses fine-grained assumptions, which fix the exponent. Its example is the Exponential Time Hypothesis in a strong form: that random 3-SAT instances with a planted solution need time 2^(cn) with c = 0.386, matching the best known algorithm. The review also mentions random 3-SAT at the critical clause-to-variable ratio α_c ≈ 4.2667 as a candidate hard distribution, while calling that a far flimsier conjecture than a worst-case one.",
        "A quick calculation shows the scale this implies. A machine doing 10¹⁷ operations per second, the figure the review uses, performs 8.64 × 10²¹ operations in a day, which is 2^72.9. Setting 2^(0.386n) equal to that gives n ≈ 189 variables; at α_c that is about 806 clauses. At n = 200 the same formula gives 20 days and at n = 250 about 35,000 years. These are computed for this page. The review’s own figure, cited to work then in progress, is that about 1,700 qubits would be needed for a quantum computation that the same machine could not simulate in under a day; the gap between 189 variables and 1,700 qubits comes from the overhead of running the reduction on a quantum computer, which this page did not re-derive.",
        "At the far end are “maximal” assumptions, which say that the known classical algorithms are close to optimal. For random circuits the review cites Aaronson and Chen’s algorithm, which runs in time O((2d)ⁿ) for n qubits and depth d using nearly linear memory, and the alternative of O(d·2ⁿ) time with 2ⁿ memory. Their QUATH conjecture concerns depth d growing at least linearly with n. The table evaluates these formulas at the sizes that mattered in 2016–2019.",
      ],
      table: {
        caption: "Classical costs at the sizes discussed around the review (computed for this page; 8 or 16 bytes per amplitude, 1 PB = 10¹⁵ bytes)",
        headers: ["Qubits n", "2ⁿ amplitudes", "Memory at 8 bytes", "Memory at 16 bytes", "Context"],
        rows: [
          ["42", "4.40 × 10¹²", "0.04 PB", "0.07 PB", "largest circuits simulated by Boixo and co-authors (2016)"],
          ["49", "5.63 × 10¹⁴", "4.5 PB", "9.0 PB", "Google’s proposal as the review describes it, depth about 25"],
          ["53", "9.01 × 10¹⁵", "72 PB", "144 PB", "qubits Google reported using in 2019"],
        ],
      },
      after: [
        "For n = 49 and d = 25, the memory-light bound (2d)ⁿ = 50⁴⁹ is about 1.8 × 10⁸³, hopeless, while d·2ⁿ is about 1.4 × 10¹⁶ operations, feasible for a large machine if the 4.5 to 9 petabytes of memory are available. This is the arithmetic behind the review’s remark that Google’s proposal was motivated by the absence of any known simulation needing less than a petabyte of storage. It also shows why that remark was fragile: memory, not time, was the binding limit, and methods that trade memory for time change the picture.",
      ],
    },
    {
      heading: "When noise turns a hard distribution easy",
      body: [
        "Full fault tolerance was out of reach in 2017. The review notes that a fault-tolerant logical qubit may need 10³ to 10⁴ physical qubits; as an illustration computed for this page, applying that range to the ≈ 4,000 qubits quoted for factoring would give 4 million to 40 million physical qubits. Supremacy proposals were designed to avoid that cost, so they must run on noisy hardware, and noise is not neutral for hardness arguments.",
        "Bremner, Montanaro and Shepherd’s 2016 paper, posted on arXiv and published in Quantum in 2017, made this concrete for IQP. It proposed sparse IQP circuits that run on a square lattice of n qubits in depth O(√n log n) and argued that they are hard to simulate. It then showed that if a small constant amount of noise acts on each qubit at the end of an anticoncentrated IQP circuit, a classical polynomial-time algorithm can sample the noisy output to constant total-variation distance. An informal way to picture it, this page’s gloss rather than the paper’s wording: noise damps the high-order correlations that carry the hardness, leaving a distribution dominated by low-order terms that are cheap to compute.",
        "The same paper showed a way back: encoding the circuit with a classical error-correcting code keeps it hard to simulate even under that noise. The review draws the general conclusion that supremacy experiments may need some form of error correction, though less than full fault tolerance. It adds the counterpoint from Fujii and Tamate that simulating the noisy distribution to small relative error can remain hard, a reminder that whether noise destroys hardness depends on which error measure one asks about.",
        "Boson sampling has its own version of the problem. The review lists realistic levels of photon loss as a challenge, and Neville and co-authors argued in 2017 that loss made a near-term photonic demonstration unlikely without a step change in technology.",
      ],
    },
    {
      heading: "The verification gap and the Volkswagen problem",
      body: [
        "Verification is the optional fifth ingredient, and the review says plainly that each proposal meets the first four but not this one. The reason is structural. Sampling tasks have no short certificate: a list of output strings proves nothing by itself, and checking whether the strings came from the right distribution usually needs the very probabilities that are hard to compute. Problems that are easy to check, like factoring, are rare: the review notes that almost no problems are known that a quantum computer can solve, a classical computer can check, and no classical algorithm is known to solve, and none at sizes a machine with about 100 logical qubits could reach.",
        "The partial approaches the review lists are these.",
      ],
      bullets: [
        "Test the components, or run the device on classically simulable variants such as Clifford circuits, or replace the random optical network in boson sampling with a quantum Fourier transform so the output has checkable structure.",
        "Run statistical tests on the samples. Many such tests need individual output probabilities, so they only work at sizes that can still be simulated.",
        "Use a task with a hidden structure, such as the IQP protocol in which a string is hidden in a code and the verifier knows it.",
        "Rule out specific alternative explanations, for example the distribution a decohered device would produce. Boson sampling experiments had been validated in this sense.",
        "Certify the device directly, through local-Hamiltonian methods or blind quantum computation, at a higher cost.",
      ],
      after: [
        "The review’s name for the main risk is the Volkswagen problem: diagnostic runs may differ systematically from the runs of interest, so a device that passes every test on small or structured circuits may still behave differently on the large random ones. Later experiments handled this the way the review anticipated, by extrapolation: Boixo and co-authors proposed measuring cross entropy where simulation is possible and extrapolating it to sizes where it is not, and Google’s 2019 blog post describes checking simplified circuits from 12 to 53 qubits against classical simulation and a theoretical model. That is a practical compromise, not the efficient verification the review lists as an open problem.",
      ],
    },
    {
      heading: "The 2017 numbers next to what followed",
      body: [
        "The review’s numbers were a snapshot of a field moving fast. The table places them beside figures from sources opened for this page. The experimental figures are the authors’ or company’s reported values; Google’s classical estimate is the company’s claim.",
      ],
      table: {
        caption: "Figures in the review beside later or contemporary sources",
        headers: ["Topic", "As stated in the review (2017)", "Later or contemporary source", "Source"],
        rows: [
          ["Boson sampling experiments", "up to 6 photons in 6 modes, or 5 photons in 9 modes", "largest experiments so far used 5 photons; a classical algorithm handled 30 photons on standard hardware", "Neville et al., arXiv May 2017"],
          ["Scattershot boson sampling", "6 sources and 13 modes", "loss would require a step change in technology for supremacy", "Neville et al., 2017"],
          ["Random-circuit proposal", "about 49 qubits, depth about 25", "supercomputer simulations up to 42 qubits; about 50 qubits suggested", "Boixo et al., arXiv 2016"],
          ["Random-circuit experiment", "proposal only", "53 qubits used, 200 seconds, against an estimated 10,000 years classically (company claim)", "Google Research blog, October 2019"],
          ["Assumption for random circuits", "QUATH", "statistical test that classical algorithms cannot pass under a natural hardness assumption", "Aaronson and Chen, arXiv 2016"],
          ["Overall status", "supremacy could be shown convincingly within years", "random sampling still treated as the leading route; review of complexity, verification, experiments and classical simulation", "Hangleiter and Eisert, Rev. Mod. Phys. 95, 035001 (2023)"],
        ],
      },
      after: [
        "Two things follow. The boson sampling row shows how quickly the classical side moved: the same year the review appeared, a classical algorithm reached six times the photon number of any experiment. The random-circuit rows show the review’s outlook proving right on timing, with a 53-qubit experiment two years later, while the classical-cost part of that claim is the one the review’s third ingredient marks as open to revision. The site’s summaries of the Sycamore experiment and of Pan, Chen and Zhang’s 2022 paper cover what happened to it.",
      ],
    },
    {
      heading: "What the review is taken to say, and what it says",
      body: [
        "Because it is short, widely cited and published in Nature, the review is often summarised loosely. A few corrections are worth keeping in mind.",
      ],
      bullets: [
        "It does not prove that any device is classically hard. Every hardness statement in it is conditional on a conjecture, and the conjectures needed for realistic, additive-error claims were all open.",
        "It does not say supremacy is useful. Most rows of Table 1 are marked not useful, and the outlook calls supremacy “not a long-term goal but rather a necessary step”.",
        "It does not treat all assumptions as equal. The authors order them from the polynomial hierarchy, which is widely believed, through fine-grained and average-case assumptions, to maximal ones such as QUATH, and say that confidence drops at each step.",
        "It does not claim verification is solved. It lists efficient verification as the main missing ingredient and an open problem.",
        "It is not a rebuttal of supremacy claims. Its framing is the analogue of a Bell test: the goal is to rule out the Extended Church–Turing thesis, the idea that classical computers can simulate any physical process with polynomial overhead.",
      ],
      after: [
        "The open problems the outlook names remain a fair list: an efficiently verifiable supremacy scheme, simpler and stronger hardness assumptions, a proof that simulation to small total-variation distance would collapse the hierarchy, and the status of models such as finite-temperature stoquastic adiabatic evolution, the regime of D-Wave’s annealers, and analog simulation of lattice models.",
      ],
    },
  ],
  refs: [
    { title: "Quantum Computational Supremacy (arXiv:1809.07442)", url: "https://arxiv.org/abs/1809.07442", publisher: "arXiv", note: "Opened 30 December 2026. Confirmed the title, the authors Aram W. Harrow and Ashley Montanaro, the single version posted on 21 September 2018, the abstract’s framing of supremacy, and the Nature DOI 10.1038/nature23458." },
    { title: "Quantum Computational Supremacy, full text (PDF)", url: "https://arxiv.org/pdf/1809.07442v1", publisher: "arXiv", note: "Opened 30 December 2026. Full text read: affiliations, section headings, the five ingredients, every cell of Table 1 and its footnote, the 4,000-qubit and 10⁹-gate factoring figures, 10³–10⁴ overhead, 49 qubits at depth about 25, the petabyte remark, boson sampling records, the 500-gate illustration, ETH with c = 0.386, α_c ≈ 4.2667, about 1,700 qubits, the error definitions, the noise and verification sections, the Volkswagen problem and the outlook; 59 references." },
    { title: "Quantum computational supremacy (RePEc record)", url: "https://ideas.repec.org/a/nat/nature/v549y2017i7671d10.1038_nature23458.html", publisher: "IDEAS / RePEc", note: "Opened 30 December 2026. Checked the journal citation: Nature volume 549, issue 7671, pages 203–209, September 2017, DOI 10.1038/nature23458, and the authors’ affiliations at MIT and the University of Bristol." },
    { title: "The Computational Complexity of Linear Optics (arXiv:1011.3245)", url: "https://arxiv.org/abs/1011.3245", publisher: "arXiv", note: "Opened 30 December 2026. Checked the authors Aaronson and Arkhipov, the November 2010 date, that exact classical sampling would give P^#P = BPP^NP and collapse the hierarchy to its third level, and the two conjectures on permanents of Gaussian matrices." },
    { title: "Classical simulation of commuting quantum computations implies collapse of the polynomial hierarchy (arXiv:1005.1407)", url: "https://arxiv.org/abs/1005.1407", publisher: "arXiv", note: "Opened 30 December 2026. Checked the authors Bremner, Jozsa and Shepherd, the May 2010 date, that postselected IQP equals PP, the 41% multiplicative-error bound, and the DOI 10.1098/rspa.2010.0301." },
    { title: "Average-case complexity versus approximate simulation of commuting quantum computations (arXiv:1504.07999)", url: "https://arxiv.org/abs/1504.07999", publisher: "arXiv", note: "Opened 30 December 2026. Checked the authors Bremner, Montanaro and Shepherd, the 2015 dates, hardness up to constant additive error under either of two average-case conjectures (Ising partition functions and zeros of low-degree polynomials), and the DOI 10.1103/PhysRevLett.117.080501." },
    { title: "Achieving quantum supremacy with sparse and noisy commuting quantum computations (arXiv:1610.01808)", url: "https://arxiv.org/abs/1610.01808", publisher: "arXiv", note: "Opened 30 December 2026. Checked the authors, the October 2016 and April 2017 dates, the O(√n log n) depth of sparse IQP circuits on a square lattice, the polynomial-time sampling of noisy anticoncentrated IQP circuits, the classical error-correction remedy, and the DOI 10.22331/q-2017-04-25-8." },
    { title: "Characterizing Quantum Supremacy in Near-Term Devices (arXiv:1608.00263)", url: "https://arxiv.org/abs/1608.00263", publisher: "arXiv", note: "Opened 30 December 2026. Checked the nine authors led by Boixo, the July 2016 and April 2017 dates, simulations up to 42 qubits, the suggestion of about fifty superconducting qubits, cross entropy as a fidelity benchmark with extrapolation, and the DOI 10.1038/s41567-018-0124-x." },
    { title: "Complexity-Theoretic Foundations of Quantum Supremacy Experiments (arXiv:1612.05903)", url: "https://arxiv.org/abs/1612.05903", publisher: "arXiv", note: "Opened 30 December 2026. Checked the authors Aaronson and Chen, the December 2016 dates, the statistical-test framing under a natural hardness assumption, the polynomial-space m^O(n)-time simulation algorithm, and the non-relativization result." },
    { title: "No imminent quantum supremacy by boson sampling (arXiv:1705.00686)", url: "https://arxiv.org/abs/1705.00686", publisher: "arXiv", note: "Opened 30 December 2026. Checked the seven authors including Montanaro, the 1 May 2017 date, that the largest experiments had used 5 photons, the Metropolised independence sampling algorithm solving 30 photons on standard hardware, the conclusion on loss, and the DOI 10.1038/nphys4270." },
    { title: "Quantum Supremacy Using a Programmable Superconducting Processor (blog post)", url: "https://research.google/blog/quantum-supremacy-using-a-programmable-superconducting-processor/", publisher: "Google Research", note: "Opened 30 December 2026. Checked the date of 23 October 2019, the authors Martinis and Boixo, the 54-qubit Sycamore processor with 53 qubits used, the 200-second run, the 10,000-year classical estimate and the 12-to-53-qubit checks. Treated as the company’s claims." },
    { title: "Computational advantage of quantum random sampling (arXiv:2206.04079)", url: "https://arxiv.org/abs/2206.04079", publisher: "arXiv", note: "Opened 30 December 2026. Checked the authors Hangleiter and Eisert, the June 2022 and March 2023 dates, the journal reference Rev. Mod. Phys. 95, 035001 (2023), and the scope: complexity, verification, superconducting and photonic experiments, and classical simulation." },
  ],
};
