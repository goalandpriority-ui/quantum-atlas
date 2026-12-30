import type { DeepProfile } from "../deepTypes";

export const debnathProgrammableAtomicQubits2016Deep: DeepProfile = {
  checkedOn: "December 30, 2026",
  sections: [
    {
      heading: "What “programmable” meant in 2016, claim by claim",
      body: [
        "The paper’s title makes one claim, and the text supports it with three separate kinds of evidence. Keeping them apart makes it easier to see which numbers can be quoted and which cannot.",
        "The first is an engineering claim: five ions in one trap can be driven so that any of the 10 pairs can be entangled by the same kind of gate, with similar quality. Tables 1 and 2 of the paper carry this claim. They list a fidelity for the CNOT gate on each pair and for the controlled-phase gate on each pair at two angles, and the spread is narrow enough (CNOT 95.6% to 98.5%) that a compiler does not need to prefer one pair over another.",
        "The second is a software claim: a user can write a circuit in standard gates and a compiler, not a physicist, turns it into pulses. The paper shows the stack in its first figure and gives the rules the compiler uses, including the sign of each pair’s coupling, which it absorbs so that a CNOT on pair 1–5 behaves like a CNOT on pair 2–3.",
        "The third is a demonstration claim: three different programs ran on the same hardware with the success rates reported in the abstract. These are the numbers most often quoted, and they are also the ones most dependent on choices made in the analysis, as later sections of this page show.",
      ],
      bullets: [
        "Claimed and measured: per-pair CNOT and CP fidelities; algorithm success rates after detection correction; a mean native-gate fidelity of 98%.",
        "Claimed as a projection: native fidelities above 99.9% with better control of the laser beams, and one module of dozens of qubits.",
        "Not claimed: any speed-up over classical computers, fault tolerance, or mid-circuit measurement of single qubits.",
      ],
    },
    {
      heading: "From a textbook CNOT to one laser-driven XX gate",
      body: [
        "The native two-qubit gate is XX(χ) = exp(−iχ σx⊗σx), applied to whichever two ions the focused beams address. At χ = π/4 it is maximally entangling: it takes |00⟩ to (|00⟩ − i|11⟩)/√2. A CNOT needs exactly one such gate plus single-qubit rotations. One valid choice, checked for this page by multiplying the 4 × 4 matrices in NumPy, is to apply R_y(π/2) to the control, then XX(π/4), then R_x(−π/2) to both qubits, then R_y(−π/2) to the control. The product equals a CNOT up to a global phase. The paper’s Figure 2 uses the same structure with signs that depend on the pair; the specific angles above are this page’s choice.",
        "The controlled-phase gate CP(θ), which adds a phase θ to |11⟩ only, needs a smaller Ising angle. Writing CP(θ) as an exponential gives exp(iθ(I − Z₁ − Z₂ + Z₁Z₂)/4), so the two-qubit part is a ZZ rotation by θ/4, and the rest is a pair of single-qubit Z rotations by θ/2 each. A ZZ rotation is an XX rotation viewed in a rotated frame, so CP(θ) costs one XX gate at angle |θ|/4. This matches the formula in the paper’s Figure 2. The check was done for this page for θ = π/2, π/4, π/8 and π/16.",
        "That matters for the Fourier transform. A five-qubit QFT needs a CP gate between every pair of qubits, which is 5 × 4 / 2 = 10 gates, with angles that halve as the qubits get further apart in the circuit. Ions have no notion of “far apart” for gates, because every pair is directly coupled, so no SWAP gates are needed. On a line of qubits with only nearest-neighbour coupling, each SWAP costs three CNOTs (a standard identity, also checked for this page).",
      ],
      table: {
        caption: "Controlled-phase angles in a five-qubit QFT and the Ising angle each needs (angles computed for this page from CP(θ) = one XX at |θ|/4; the paper’s CP fidelities were measured only at θ = ±π/2)",
        headers: ["Qubit separation in the circuit", "Number of CP gates", "CP angle θ", "XX angle |θ|/4"],
        rows: [
          ["1", "4", "π/2", "π/8 ≈ 0.393"],
          ["2", "3", "π/4", "π/16 ≈ 0.196"],
          ["3", "2", "π/8", "π/32 ≈ 0.098"],
          ["4", "1", "π/16", "π/64 ≈ 0.049"],
          ["Total", "10", "", ""],
        ],
      },
      after: [
        "The paper gives the total for its QFT as 80 native gates. Since each CP uses one XX gate, 10 of the 80 are two-qubit gates and the other 70 are single-qubit rotations, including the two rotations of each compiled Hadamard. The mix matters for the error budget in the next section, because the XX gates are by far the noisier of the two.",
      ],
    },
    {
      heading: "Worked example: an error budget for the three programs",
      body: [
        "A useful way to read the algorithm success rates is to ask what they imply about errors per gate. The model below is chosen for this page and is not from the paper: assume each gate either works perfectly or fails and spoils the run, independently. Then a circuit succeeds with probability equal to the product of its gate fidelities. This is pessimistic in one way (some errors leave the measured answer unchanged) and optimistic in another (it ignores crosstalk and readout).",
        "Step 1, the Fourier transform. If every one of the 80 native gates had fidelity 0.98, the product would be 0.98⁸⁰ = 0.199. The measured phase-estimation fidelity was 0.619 and the period-finding overlap 0.84, both far above 0.2. So the 98% average cannot apply evenly to all gates. Try instead 0.98 for the 10 XX gates and 0.998 for the 70 rotations: 0.98¹⁰ × 0.998⁷⁰ = 0.817 × 0.869 = 0.710. With 0.995 for each rotation the product drops to 0.575. The measured 0.619 sits between these, which is consistent with single-qubit errors of a few tenths of a percent and two-qubit errors near 2%. These per-gate values are illustrations that fit the data, not measured values.",
        "Step 2, Bernstein–Vazirani. The oracle for hidden string c needs one CNOT onto the ancilla for each 1 in c. Among the 16 four-bit strings, 1 has no 1s, 4 have one, 6 have two, 4 have three and 1 has four, so the average is exactly 2 CNOTs per oracle. Using the mean CNOT fidelity from the paper’s Table 1, 97.0%, and averaging 0.970^w over the 16 strings gives 0.941. The measured 90.3% is lower, which the simple model would explain by the Hadamard layers and readout residue that it leaves out.",
        "Step 3, Deutsch–Jozsa. The constant oracles need no CNOT at all and scored 96.7%; the balanced oracles need one or more CNOTs and scored 93.2%. The difference of 3.5 points is close to one CNOT’s worth of error at 97%, a reading made for this page; the paper does not list the number of CNOTs in each of its 7 balanced oracles.",
      ],
      table: {
        caption: "Bernstein–Vazirani oracle cost by Hamming weight of the hidden string, with an illustrative success of 0.970^w (counts and products computed for this page; 0.970 is the mean CNOT fidelity from the paper’s Table 1)",
        headers: ["Number of 1s in c", "Strings with that weight", "CNOTs in oracle", "Illustrative success 0.970^w"],
        rows: [
          ["0", "1", "0", "1.000"],
          ["1", "4", "1", "0.970"],
          ["2", "6", "2", "0.941"],
          ["3", "4", "3", "0.913"],
          ["4", "1", "4", "0.885"],
          ["Average over 16", "16", "2.0", "0.941"],
        ],
      },
    },
    {
      heading: "Classical query counts next to the measured success rates",
      body: [
        "Both oracle algorithms are about counting queries, so it helps to compute what a classical strategy achieves with the same budget. These numbers were computed for this page.",
        "For Deutsch–Jozsa on three input bits there are 2 constant functions and C(8, 4) = 70 balanced ones. A deterministic classical algorithm needs 2² + 1 = 5 queries in the worst case: after 4 equal answers the function could still be either kind. A randomised classical algorithm can do better on average. Query k different inputs at random and answer “constant” if all outputs agree. It is always right on constant functions. On a balanced function it is wrong only when all k answers happen to agree, which has probability 2 × C(4, k) / C(8, k).",
        "With one query the classical guess is useless. With two queries the error on balanced functions is 12/28 ≈ 0.43, with three it is 8/56 ≈ 0.14, and with four it is 2/70 ≈ 0.029. So a classical algorithm using four queries is right on balanced functions 97.1% of the time, slightly better than the 93.2% the five-ion machine reached with one query. At this size the quantum version saves queries, not accuracy, and the gap is three queries.",
        "For Bernstein–Vazirani the classical cost is exact: each query of the oracle f(x) = c · x mod 2 returns one bit of information, so four queries are needed to find a four-bit c, using the inputs 1000, 0100, 0010 and 0001. The quantum circuit uses one query and found c in 90.3% of single shots. Repeating the quantum run three times and taking a majority vote would push the success above 97%, if runs are independent; that is an illustration, not something the paper tested.",
      ],
      table: {
        caption: "Randomised classical Deutsch–Jozsa on 3 input bits: probability of wrongly calling a balanced function constant after k distinct queries (computed for this page), next to the paper’s one-query result",
        headers: ["Queries k", "P(all k answers agree | balanced)", "Classical success on balanced", "Five-ion quantum result (1 query)"],
        rows: [
          ["1", "1.000", "0.0%", "93.2(3)%"],
          ["2", "0.429", "57.1%", "93.2(3)%"],
          ["3", "0.143", "85.7%", "93.2(3)%"],
          ["4", "0.029", "97.1%", "93.2(3)%"],
          ["5", "0", "100%", "93.2(3)%"],
        ],
      },
      after: [
        "The majority-vote figure comes from three independent runs each right with probability 0.903: the chance that at least two are right is 3 × 0.903² × 0.097 + 0.903³ ≈ 0.974, which is about 97%.",
      ],
    },
    {
      heading: "Phase estimation on a five-bit grid: what a perfect machine would show",
      body: [
        "The phase-estimation test is the hardest result to interpret, so it is worth working out what an error-free machine would have produced. The input put a phase 2^(j−1)φ on qubit j, which is the state that controlled powers of a unitary would leave behind, and the inverse Fourier transform then reads φ out as a five-bit number. The calculations here were done for this page.",
        "If φ is an exact multiple of 2π/32, say φ = 2π × 5/32, the ideal output is the single state |5⟩ with probability 1. If φ sits exactly halfway between two grid points, say 2π × 5.5/32, the ideal output splits: the two nearest states, |5⟩ and |6⟩, each get probability (1/32²)/sin²(π/64) = 0.4056, together 0.811, and the rest is spread over the other 30 outcomes. The paper stepped φ by 2π/64, so half of its test phases were of this second kind. Averaged over all 64 phases, the largest ideal output probability is 0.703, not 1.",
        "This is why the paper quotes its 61.9% figure for the exactly representable phases, and why a reader should not compare 61.9% with the 0.405 expected at half-grid phases. To see what 61.9% means in noise terms, use an illustrative model: the machine produces the ideal output with probability 1 − e and a uniformly random five-bit string otherwise. Then the success at grid phases is (1 − e) + e/32, and matching 0.619 needs e = 0.393. Under the same model the top output at half-grid phases would get only about 0.26.",
        "For period finding the paper reports a squared statistical overlap (SSO). Written out for this page, the standard definition for an ideal distribution p and a measured one q over the 32 outcomes is (Σ √(pᵢ qᵢ))², which is 1 for identical distributions and 0 for distributions with no common outcomes. The paper cites Chiaverini and colleagues (2005) for the measure without restating the formula. As an illustration, if the ideal output has 4 equal peaks and the machine puts 84% of its weight on them in the right ratio and spreads the remaining 16% evenly over all 32 outcomes, the SSO is 0.860. If instead 10% of the weight leaks into one wrong outcome, the SSO is 0.900. So an 84% average SSO corresponds to roughly one run in six landing somewhere wrong, depending on how the errors are spread.",
      ],
    },
    {
      heading: "Detection correction, and what the raw numbers would look like",
      body: [
        "Every algorithm result in the paper is reported after a correction for detection errors. The methods describe measuring the detector’s response to each of the 32 prepared basis states and then decomposing the measured output populations with that response, which removes both ordinary readout error and crosstalk between photomultiplier channels.",
        "The single-ion figures show where the problem comes from. A dark ion (|0⟩) was read correctly 99.74(3)% of the time and a bright ion (|1⟩) 99.09(5)% of the time. If the five channels were independent, the average over the 32 basis states would be the product of five single-ion fidelities, which this page computes as 0.971. The paper measured 95.3(2)% for five qubits together. The difference of about 1.8 points is the cost of light from one ion leaking into a neighbour’s detector channel.",
        "The listing below shows the principle of the correction on the simpler independent-channel model. It builds the 32 × 32 response matrix from the two single-ion fidelities, applies it to an ideal output, and then undoes it. With perfect knowledge of the matrix the correction restores probability 1. With a little sampling noise, some corrected entries become slightly negative, which is a known side effect of inverting a response matrix and one reason analysts often prefer constrained fits.",
      ],
      code: {
        caption: "Readout correction on an independent-channel model (illustration; the paper’s own response matrix also included channel crosstalk). Run on 30 December 2026 with Python 3.13 and NumPy 2.5.3; output: raw P(correct) = 0.9742, mean diagonal of M = 0.9711, corrected P(correct) = 1.0000, corrected, noisy data: min entry = -0.0055.",
        lines: [
          "import numpy as np",
          "from functools import reduce",
          "f0, f1 = 0.9974, 0.9909            # single-ion detection fidelities (Debnath et al.)",
          "M1 = np.array([[f0, 1 - f1],        # column = true state, row = reported state",
          "               [1 - f0, f1]])",
          "M = reduce(np.kron, [M1] * 5)       # 32 x 32, no crosstalk between channels",
          "true = np.zeros(32); true[0b01010] = 1.0   # an ideal single-string output",
          "raw = M @ true",
          "print(\"raw P(correct) = %.4f\" % raw[0b01010])",
          "print(\"mean diagonal of M = %.4f\" % np.mean(np.diag(M)))",
          "fixed = np.linalg.solve(M, raw)",
          "print(\"corrected P(correct) = %.4f\" % fixed[0b01010])",
          "noisy = raw + np.random.default_rng(1).normal(0, 0.002, 32)  # small sampling noise",
          "print(\"corrected, noisy data: min entry = %.4f\" % np.linalg.solve(M, noisy).min())",
        ],
      },
      after: [
        "The correction is openly described and widely used, so it is not a flaw. It does mean the headline success rates describe the quantum operations rather than the whole machine including its detector. A reader estimating raw rates from this page’s independent-channel model would subtract about 3 points from each result, and more with the measured 95.3% detection fidelity; that is an estimate made here, not a figure in the paper.",
      ],
    },
    {
      heading: "The 2016 numbers among earlier and later trapped-ion results",
      body: [
        "The table below places the paper between the earlier single-algorithm ion experiments it cites and the machines that followed. Every value is the authors’ own reported figure from the source named in the row, and the sources are in the reference list. Company-built systems are reported as their authors’ claims.",
      ],
      table: {
        caption: "Selected trapped-ion algorithm and benchmark results (authors’ reported values; sources in the reference list)",
        headers: ["Year", "Group and source", "Qubits", "What was reported"],
        rows: [
          ["2003", "Gulde et al., Innsbruck (Nature 421, 48)", "1 ion (electronic and motional states)", "Deutsch–Jozsa on a single ⁴⁰Ca⁺ ion"],
          ["2005", "Chiaverini et al., NIST (Science 308, 997)", "Small ion register", "Semiclassical QFT with measurement and feed-forward"],
          ["2015 (posted)", "Monz et al., Innsbruck (Science)", "7 qubits plus 4 cache qubits", "Factoring 15 with Kitaev-style Shor; success above 90%"],
          ["2016", "Debnath et al., Maryland (this paper)", "5 ¹⁷¹Yb⁺ ions", "98% native gates; DJ 95%, BV 90.3%, coherent QFT 62% and 84%"],
          ["2017", "Figgatt et al., Maryland (Nature Communications)", "5-ion system", "Complete 3-qubit Grover search; Toffoli-3 89.6%, Toffoli-4 70.5%"],
          ["2019", "Wright et al. (Nature Communications)", "11 of 13 ¹⁷¹Yb⁺ ions", "Gates 99.5% and 97.5%; SPAM error 0.7%; BV 78%, hidden shift 35%"],
          ["2020 (posted)", "Egan et al. (arXiv 2009.11482)", "13 qubits", "Fault-tolerant Bacon–Shor logical qubit; logical SPAM error 0.6%"],
          ["2023", "Moses et al., Quantinuum (Physical Review X)", "32 qubits", "Two-qubit infidelity 1.84(5)×10⁻³; quantum volume 2¹⁶"],
        ],
      },
      after: [
        "Two comparisons stand out. Wright and colleagues ran Bernstein–Vazirani again in 2019 on a register more than twice as large and reported 78% average success, against 90.3% on four input bits in 2016, which shows how fast success falls with circuit width even when gates improve. And the two-qubit error reported by Moses and colleagues in 2023, 0.184%, is about eleven times smaller than the paper’s bound of 2% on native gate error.",
        "Linke and colleagues used the 2016 machine in 2017 for a head-to-head test with a publicly accessible five-qubit superconducting device. Their abstract reports that algorithms needing more connectivity did better on the fully connected ions, that neither machine was large enough to beat a classical computer, and that connectivity and gate expressivity are central to scaling.",
      ],
    },
    {
      heading: "Gate time and calibration as the chain grows",
      body: [
        "The authors were explicit that their module would not stretch indefinitely. Two scaling remarks in the paper set the limits. The XX gate gets slower roughly as n^1.7, because a longer chain needs weaker axial confinement to stay linear, which crowds the motional modes together. And the number of pair calibrations, and of pulse shapes to compute, grows with the number of pairs, n(n − 1)/2.",
        "The table extrapolates both from the paper’s five-ion values. It is an illustration made for this page using the paper’s stated exponent, not a measurement, and real systems have changed the scaling with other techniques. Still, it shows why a single long chain was never the whole plan. At 32 ions the illustrative gate time is about 5.5 ms, and a circuit of a few hundred two-qubit gates would take longer than a second, beyond the 0.5 s coherence the paper reports.",
      ],
      table: {
        caption: "Illustrative extrapolation of XX gate time as 235 µs × (n/5)^1.7 and of pair count n(n − 1)/2 (computed for this page from the paper’s five-ion values and stated exponent)",
        headers: ["Ions n", "Pairs to calibrate", "Illustrative XX gate time", "Gates per 0.5 s coherence"],
        rows: [
          ["5", "10", "235 µs (measured)", "about 2,100"],
          ["11", "55", "about 0.90 ms", "about 560"],
          ["13", "78", "about 1.19 ms", "about 420"],
          ["20", "190", "about 2.48 ms", "about 200"],
          ["32", "496", "about 5.5 ms", "about 90"],
        ],
      },
      after: [
        "The paper names three ways out: linking several modules by shuttling ions between zones of a segmented trap, linking them with photons, and building traps with integrated optics. The first is the path taken by the race-track processor of Moses and colleagues. At the paper’s own numbers, a full QFT of 10 XX gates and 70 rotations, at 235 µs and about 24 µs each, takes about 4 ms if run one gate at a time, which is less than 1% of the coherence time; the gate errors, not decoherence, set the limit in 2016.",
      ],
    },
    {
      heading: "Common misreadings, and what was left open",
      body: [
        "Several shorthand descriptions of this paper are slightly wrong, and they are worth correcting because they spread through press coverage and slide decks.",
      ],
      bullets: [
        "“The first programmable quantum computer.” The paper claims a programmable five-qubit module and contrasts it with hardware tailored to one algorithm. NMR and superconducting devices had run more than one algorithm before, and the authors cite them; the new element was reconfigurable all-to-all gates behind a compiler.",
        "“98% success.” 98% is the mean native gate fidelity. The algorithm success rates were 96.7% and 93.2% for Deutsch–Jozsa, 90.3% for Bernstein–Vazirani, 84% and 61.9% for the Fourier-transform tests.",
        "“95.3% for Deutsch–Jozsa.” 95.3% is the five-qubit detection fidelity. The abstract rounds the combined Deutsch–Jozsa average to 95%.",
        "“Raw single-shot results.” The populations were corrected for detection and crosstalk errors using the measured detector response.",
        "“A quantum advantage on five qubits.” The paper claims none. Every circuit is classically trivial, and at three input bits a four-query classical method matches the measured Deutsch–Jozsa success.",
      ],
      after: [
        "The open questions the paper itself raises are the ones the field then worked on: reaching native gate fidelities above 99.9%, which the authors projected from better beam control; measuring one ion mid-circuit without disturbing its neighbours, which error correction needs; and connecting modules so that the n^1.7 slowdown and n² calibration load do not cap the machine at a few dozen ions. Later work reported progress on all three, as the table above shows, but each of those results comes from different hardware and should be cited separately rather than credited to this paper.",
      ],
    },
  ],
  refs: [
    { title: "Demonstration of a small programmable quantum computer with atomic qubits (Debnath et al.)", url: "https://arxiv.org/abs/1603.04512", publisher: "arXiv:1603.04512; Nature 536, 63 (2016)", note: "Opened 30 December 2026. Abstract page: checked the title, the six authors in order, submission on 15 March 2016, v3 dated 3 August 2016, the DOI 10.1038/nature18648, and the abstract’s figures of 98% mean native gate fidelity, 95% and 90% for Deutsch–Jozsa and Bernstein–Vazirani, and 62% and 84% for phase estimation and period finding." },
    { title: "Demonstration of a small programmable quantum computer with atomic qubits, full text", url: "https://arxiv.org/pdf/1603.04512", publisher: "arXiv:1603.04512 (2016)", note: "Opened 30 December 2026. Read the full text: the affiliation, the ¹⁷¹Yb⁺ hyperfine qubit at 12.642821 GHz, coherence above 0.5 s, trap and beam parameters, the 235 µs nine-segment XX gates, the compiler rules and H = R_x(−π)R_y(π/2), Tables 1 and 2 of CNOT and CP fidelities, the Deutsch–Jozsa (0.967 and 0.932), Bernstein–Vazirani (0.903) and QFT results (80 native gates, 84% SSO, 0.619), the detection figures and correction method, the error sources and the n^1.7 and n² scaling remarks." },
    { title: "Demonstration of a small programmable quantum computer with atomic qubits (journal page)", url: "https://www.nature.com/articles/nature18648", publisher: "Nature", note: "Opened 30 December 2026. Checked the journal, volume 536, pages 63–66, year 2016, the DOI and the first authors; the article itself is subscription content." },
    { title: "Experimental Comparison of Two Quantum Computing Architectures (Linke et al.)", url: "https://arxiv.org/abs/1702.01852", publisher: "arXiv:1702.01852; PNAS, DOI 10.1073/pnas.1618020114", note: "Opened 30 December 2026. Abstract page: checked the eight authors including Debnath, Figgatt, Landsman, Wright and Monroe, submission on 7 February 2017, and the findings that circuits needing more connectivity did better on the fully connected trapped-ion system and that neither machine could outperform classical computers." },
    { title: "Complete 3-Qubit Grover Search on a Programmable Quantum Computer (Figgatt et al.)", url: "https://arxiv.org/abs/1703.10535", publisher: "arXiv:1703.10535; Nature Communications, DOI 10.1038/s41467-017-01904-7", note: "Opened 30 December 2026. Abstract page: checked the authors, submission on 30 March 2017, the 8 single-result and 28 two-result oracles, the two marking methods, and Toffoli-3 and Toffoli-4 process fidelities of 89.6% and 70.5%." },
    { title: "Benchmarking an 11-qubit quantum computer (Wright et al.)", url: "https://arxiv.org/abs/1903.08181", publisher: "arXiv:1903.08181; Nature Communications, DOI 10.1038/s41467-019-13534-2", note: "Opened 30 December 2026. Abstract page: checked the author list including Debnath and Monroe, submission on 19 March 2019, 11 qubits in a chain of 13 ¹⁷¹Yb⁺ ions, gate fidelities of 99.5% and 97.5%, SPAM error 0.7%, and Bernstein–Vazirani and hidden-shift success of 78% and 35%." },
    { title: "Implementation of the Deutsch–Jozsa algorithm on an ion-trap quantum computer (Gulde et al.)", url: "https://ideas.repec.org/a/nat/nature/v421y2003i6918d10.1038_nature01336.html", publisher: "IDEAS/RePEc record of Nature 421, 48–50 (2003)", note: "Opened 30 December 2026. Checked the nine authors from Innsbruck and MIT, the citation Nature 421, 48–50, January 2003, the DOI 10.1038/nature01336, and the abstract’s use of the electronic and motional states of a single calcium ion." },
    { title: "Implementation of the semiclassical quantum Fourier transform in a scalable system (Chiaverini et al.)", url: "https://vivo.colorado.edu/display/pubid_107406", publisher: "University of Colorado Boulder VIVO record of Science 308, 997–1000 (2005)", note: "Opened 30 December 2026. Checked the title, the first ten listed authors with Wineland as the Boulder author, the citation Science 308, 997–1000, publication on 13 May 2005 and the DOI 10.1126/science.1110335; the record has no abstract." },
    { title: "Realization of a scalable Shor algorithm (Monz et al.)", url: "https://arxiv.org/abs/1507.08852", publisher: "arXiv:1507.08852; Science, DOI 10.1126/science.aad9480", note: "Opened 30 December 2026. Abstract page: checked the authors, submission on 31 July 2015, factoring 15 with 7 qubits and 4 cache qubits, the Kitaev-style approach and success probabilities above 90%." },
    { title: "Fault-Tolerant Operation of a Quantum Error-Correction Code (Egan et al.)", url: "https://arxiv.org/abs/2009.11482", publisher: "arXiv:2009.11482 (2020)", note: "Opened 30 December 2026. Abstract page: checked the authors with Monroe last, submission on 24 September 2020, 13 trapped-ion qubits in a Bacon–Shor logical qubit, logical SPAM error 0.6% and Clifford gate error 0.3% after correction." },
    { title: "A Race Track Trapped-Ion Quantum Processor (Moses et al.)", url: "https://arxiv.org/abs/2305.03828", publisher: "arXiv:2305.03828; Physical Review X, DOI 10.1103/PhysRevX.13.041052", note: "Opened 30 December 2026. Abstract page: checked submission on 5 May 2023, the QCCD race-track design with 32 qubits, SPAM error 1.6(1)×10⁻³, single-qubit and two-qubit infidelities of 2.5(3)×10⁻⁵ and 1.84(5)×10⁻³, and quantum volume 2¹⁶." },
    { title: "Trapped-Ion Quantum Computing: Progress and Challenges (Bruzewicz et al.)", url: "https://arxiv.org/abs/1904.04178", publisher: "arXiv:1904.04178; DOI 10.1063/1.5088164", note: "Opened 30 December 2026. Abstract page: checked the four authors, submission on 8 April 2019, and the review’s statement that the basic requirements for universal quantum computing have been shown with ions and small algorithms run on few-qubit systems." },
  ],
};
