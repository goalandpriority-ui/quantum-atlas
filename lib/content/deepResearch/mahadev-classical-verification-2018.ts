import type { DeepProfile } from "../deepTypes";

export const mahadevClassicalVerification2018Deep: DeepProfile = {
  checkedOn: "December 30, 2026",
  sections: [
    {
      heading: "What BQP = QPIP₀ promises, and the one assumption it costs",
      body: [
        "The paper’s headline is an equality of complexity classes, and it is worth unpacking each side. BQP is the set of decision problems a quantum computer solves in polynomial time with bounded error. QPIP_τ, defined in Section 3.4, is the set of problems that have an interactive proof between a quantum polynomial-time prover and a classical polynomial-time verifier who also holds a τ-qubit quantum register, talking over a classical channel. Completeness c is the chance that an honest prover convinces the verifier on a yes instance, soundness s bounds the chance of convincing it on a no instance, and the definition asks that c − s be at least a constant. QPIP₀ removes the quantum register entirely.",
        "QPIP₀ ⊆ BQP is easy, since a quantum computer can simulate both parties. Theorem 1.1 supplies the other direction under the hypothesis that an extended trapdoor claw-free family exists, and Theorem 1.2 derives that hypothesis from learning with errors.",
        "An extended trapdoor claw-free family, as the paper defines it, is a noisy trapdoor claw-free family with two additions. The first is injective invariance: there is a companion family of trapdoor injective functions whose keys no efficient quantum algorithm can tell apart from claw-free keys, and both families use the same sampling and checking procedures. The second is a hardcore bit condition: for some string d, the bit d·(J(x₀) ⊕ J(x₁)), which is the same for every claw under a given key, cannot be predicted noticeably better than a coin flip. The Brakerski et al. test uses a different property, the adaptive hardcore bit.",
        "The lattice side is summarised in Section 3.2. LWE samples carry discrete Gaussian noise of width σ = αq with σ ≥ 2√n, and solving LWE at that noise level is at least as hard as approximating the lattice problem SIVP to within a factor γ of order n/α up to logarithmic factors. The paper assumes that this is hard for quantum polynomial-time algorithms when γ is super-polynomial in n, and its trapdoor generation needs m = Ω(n log q) samples. Those are asymptotic relations; the paper does not fix concrete values of n, m or q.",
      ],
    },
    {
      heading: "Committing a qubit with claw-free and injective keys, and the decoding rule",
      body: [
        "Take one qubit |ψ⟩ = α₀|0⟩ + α₁|1⟩ that the prover wants to have measured. With a claw-free key the prover forms Σ_b α_b|b⟩ ⊗ (a uniform superposition over inputs x) ⊗ |f_b(x)⟩, then measures the last register and sends the outcome y. Every y has one preimage x₀ under f₀ and one x₁ under f₁, so the first two registers collapse to α₀|0⟩|x₀⟩ + α₁|1⟩|x₁⟩. The amplitudes survive intact; each branch is now tagged with a different preimage. The real LWE functions are noisy, which the paper handles with densities, but the tagging works the same way.",
        "With an injective key the two functions have disjoint images. Measuring y then tells which branch occurred, with probability |α_b|², and the prover is left holding |b⟩|x_b⟩. The verifier inverts y with its trapdoor and reads b. In other words, the commitment string itself is the standard-basis measurement.",
        "Now the Hadamard round with a claw-free key. Suppose preimages are w bits long. Applying a Hadamard gate to all 1 + w qubits and measuring gives a bit b′ and a string d, with amplitude 2^(−(w+1)/2)·[α₀(−1)^(d·x₀) + α₁(−1)^(b′ + d·x₁)]. Pull out the common sign (−1)^(d·x₀) and write c = d·(x₀ ⊕ x₁). The bracket becomes α₀ + (−1)^(b′ + c)α₁. That is exactly the amplitude for outcome b′ when the state α₀|0⟩ + (−1)^c α₁|1⟩ is measured in the Hadamard basis. That state is Z^c|ψ⟩, and a Z gate before a Hadamard measurement simply flips the outcome. So b′ equals the true Hadamard outcome of |ψ⟩ XOR c, and every d appears with probability 2^(−w).",
        "This is the paper’s decoding rule m = b′ ⊕ d·(J(x₀) ⊕ J(x₁)). The verifier can apply it because its trapdoor gives both preimages of y. The prover knows d, which it just measured, but not x₀ ⊕ x₁, so it cannot tell which value of b′ corresponds to which Hadamard outcome. From the prover’s side the reported bit is a coin flip; from the verifier’s side, after decoding, it is a faithful measurement. The worked example below puts numbers on this.",
      ],
    },
    {
      heading: "Worked example: measuring 0.8|0⟩ + 0.6|1⟩ through a toy commitment",
      body: [
        "The example uses a toy function pair chosen for this page, not the paper’s LWE functions, and it has no security at all: preimages are 3-bit strings, f₀(x) = x and f₁(x) = x ⊕ s with the hidden shift s = 110. Each output y has the claw x₀ = y and x₁ = y ⊕ s. The point is to see the commitment and the decoding at work on a qubit whose answers are easy to predict. A test of quantumness, by contrast, only ever commits the equal superposition; here the committed qubit is unbalanced.",
        "Step 1, the target. The prover’s qubit is |ψ⟩ = 0.8|0⟩ + 0.6|1⟩. A standard-basis measurement gives 0 with probability 0.8² = 0.64. A Hadamard-basis measurement gives + with probability (0.8 + 0.6)²/2 = 1.96/2 = 0.98 and − with probability (0.8 − 0.6)²/2 = 0.02. These are the numbers the verifier should end up seeing.",
        "Step 2, the commitment. The prover prepares 0.8|0⟩ + 0.6|1⟩ times the uniform superposition over the 8 inputs, computes f_b(x), and measures the output. Each of the 8 values of y appears with probability 1/8. Suppose it reads y = 011. Then x₀ = 011 and x₁ = 011 ⊕ 110 = 101, and the prover holds 0.8|0⟩|011⟩ + 0.6|1⟩|101⟩. It sends y = 011.",
        "Step 3, the Hadamard round. The prover applies Hadamard gates to all four qubits and measures. By the formula of the previous section each outcome (b′, d) has probability (1/16)·(1 ± 2·0.8·0.6) = (1/16)·(1 ± 0.96), that is 0.1225 or 0.0025. The + sign applies exactly when b′ = d·(x₀ ⊕ x₁) = d·110, which is d₁ ⊕ d₂. The table lists all eight strings d.",
      ],
      table: {
        caption: "Toy Hadamard round for y = 011 (x₀ ⊕ x₁ = 110), committed qubit 0.8|0⟩ + 0.6|1⟩. Computed for this page on 30 December 2026; an illustration with a non-cryptographic function pair.",
        headers: ["d", "d·(x₀ ⊕ x₁)", "P(d)", "P(b′ = 0 | d)", "P(b′ = 1 | d)", "P(decoded m = 0 | d)"],
        rows: [
          ["000", "0", "0.125", "0.98", "0.02", "0.98"],
          ["001", "0", "0.125", "0.98", "0.02", "0.98"],
          ["010", "1", "0.125", "0.02", "0.98", "0.98"],
          ["011", "1", "0.125", "0.02", "0.98", "0.98"],
          ["100", "1", "0.125", "0.02", "0.98", "0.98"],
          ["101", "1", "0.125", "0.02", "0.98", "0.98"],
          ["110", "0", "0.125", "0.98", "0.02", "0.98"],
          ["111", "0", "0.125", "0.98", "0.02", "0.98"],
        ],
      },
      after: [
        "Output of the listing: raw P(b=0) = 0.5 | decoded P(m=0) = 0.98; target |<+|psi>|^2 = 0.98; distinct outcome probabilities: [0.0025, 0.1225]. In the printout b stands for the reported bit b′.",
        "Step 4, what each side sees. Averaged over d, the raw bit b′ is 0 exactly half the time: four rows favour 0 and four favour 1. Anyone who does not know x₀ ⊕ x₁ sees a fair coin. The verifier, who knows x₀ ⊕ x₁ = 110 from the trapdoor, flips b′ whenever d₁ ⊕ d₂ = 1 and obtains m = 0, the + outcome, with probability 0.98 in every row, matching Step 1. The check script repeats this for all eight values of y and gets 0.98 each time, and confirms the general formula P(m = 0) = (1 + 2α₀α₁)/2 for seven different real angles.",
        "Step 5, the other two cases. If the verifier had sent an injective key instead, for instance g_b(x) = (b, x), the string y would carry b in its first bit, and the verifier would read 0 with probability 0.64, the standard-basis statistics, without the prover ever learning which basis was used. In a test round the prover would return (0, 011) with probability 0.64 or (1, 101) with probability 0.36, and the verifier checks the preimage.",
        "Step 6, a lazy prover. Suppose the prover measured its qubit in the standard basis before the Hadamard round, as a classical device effectively does. Repeating Step 3 from the collapsed state gives decoded P(m = 0) = 0.5, far from 0.98. The verifier does not know which state an honest prover should commit, so it is the energy test below that turns wrong statistics into rejection.",
      ],
      code: {
        caption: "The toy Hadamard round in 14 lines. Run on 30 December 2026 with Python 3.13 and NumPy 2.5.3; the output is quoted below.",
        lines: [
          "import numpy as np",
          "a, b, s = 0.8, 0.6, 0b110                    # qubit 0.8|0> + 0.6|1>, hidden shift s",
          "dot = lambda u, v: bin(u & v).count('1') % 2",
          "y = 0b011; x0, x1 = y, y ^ s                 # claw for y: f0(x0) = f1(x1) = y",
          "psi = np.zeros(16)                           # register order: b, then 3 bits of x",
          "psi[(0 << 3) | x0], psi[(1 << 3) | x1] = a, b",
          "H = np.array([[1, 1], [1, -1]]) / 2 ** 0.5",
          "H4 = np.kron(np.kron(H, H), np.kron(H, H))",
          "p = (H4 @ psi) ** 2                          # Hadamard round: measure all 4 qubits",
          "raw0 = sum(p[k] for k in range(16) if k >> 3 == 0)",
          "m0 = sum(p[k] for k in range(16) if (k >> 3) ^ dot(k & 7, x0 ^ x1) == 0)",
          "print('raw P(b=0) =', round(raw0, 4), '| decoded P(m=0) =', round(m0, 4))",
          "print('target |<+|psi>|^2 =', round((a + b) ** 2 / 2, 4))",
          "print('distinct outcome probabilities:', sorted({round(float(v), 4) for v in p}))",
        ],
      },
    },
    {
      heading: "Why a cheating prover cannot tailor its answers to the questions",
      body: [
        "The paper first shows that any prover can be described by a unitary U₀ applied before it reports the commitments and a unitary U applied before the Hadamard round, after which it behaves honestly; deviations in test rounds fold into U₀. So the question is what U can do.",
        "Some attacks are harmless. If U commutes with standard-basis measurement of the committed qubits, the paper calls it X-trivial; such an attack can only rearrange things in a way that is equivalent to measuring some fixed state. Definition 5.6 calls a perfectly accepted prover with such an attack trivial, and Claim 5.7 shows that for every trivial prover there is an efficiently preparable n-qubit state ρ whose measurement statistics, for every basis choice h, are computationally indistinguishable from the prover’s decoded answers. Protocol 5.8 builds ρ from the prover’s own operations.",
        "The work is in showing that a general attack is no better than an X-trivial one. The tool is a Pauli twirl: conjugating the attack by a random Z on each committed qubit turns it into an X-trivial map. The twirl is undetectable because a Z on α₀|0⟩|x₀⟩ + α₁|1⟩|x₁⟩ changes only a sign, and spotting it would need information about x₀ ⊕ x₁. The paper splits the resulting density matrix into diagonal terms, which reduce to Claim 2.1 (no efficient prover can output d together with d·(x₀ ⊕ x₁) for nonzero d), and cross terms, which reduce to Claim 2.2 (the hardcore bit condition in the extended family). The Z after the attack is absorbed by the verifier’s decoding.",
        "Test rounds force a real commitment, since they demand a valid preimage of y and are announced only after y is sent. Injective invariance hides which qubits are read in which basis. The single state ρ in the soundness statement has to explain the answers for every h at once.",
      ],
    },
    {
      heading: "From trusted measurements to a verdict: the Morimae–Fitzsimons energy test",
      body: [
        "Trusted single-qubit measurements are not yet a verdict. The paper borrows the last step from Morimae and Fitzsimons (2016). The computation is encoded in a 2-local Hamiltonian H = Σ_S d_S·S, each term S a product of two Pauli operators, each X or Z, with a real weight d_S. Its lowest energy is at most a when the answer is yes and at least b when it is no. To test a state ρ, the verifier picks one term S with probability |d_S| / Σ|d_S|, measures the two qubits involved in the X or Z basis as S requires, multiplies the two ±1 outcomes, and accepts if the product equals −sign(d_S).",
        "Morimae and Fitzsimons show that the acceptance probability is p_acc = 1/2 − Tr(Hρ) / (2Σ|d_S|). Low energy means high acceptance. An honest prover sends the ground state; a prover trying to defend a false answer must send some state, and on a no instance every state has energy at least b. In Mahadev’s protocol the prover keeps the state and the measurement protocol performs the X and Z measurements on the verifier’s behalf.",
        "A two-qubit illustration, chosen for this page, shows the formula at work. Take H = Z₁Z₂ + X₁X₂ + 0.5·X₁Z₂, so Σ|d_S| = 2.5 and the verifier picks Z₁Z₂ or X₁X₂ with probability 0.4 each and X₁Z₂ with probability 0.2. NumPy gives eigenvalues −√4.25 ≈ −2.0616, −0.5, 0.5 and +2.0616. The table lists the acceptance probability for several states, computed both from the formula and by summing over the three terms directly; the two agree in every row.",
      ],
      table: {
        caption: "Energy test on H = Z₁Z₂ + X₁X₂ + 0.5·X₁Z₂ (Σ|d_S| = 2.5). Computed for this page on 30 December 2026; an illustration, not a Hamiltonian from the paper.",
        headers: ["State sent", "Energy Tr(Hρ)", "Acceptance probability"],
        rows: [
          ["Ground state", "−2.0616", "0.9123"],
          ["Singlet (|01⟩ − |10⟩)/√2", "−2.0000", "0.9000"],
          ["Best product state", "−1.2808", "0.7562"],
          ["|01⟩", "−1.0000", "0.7000"],
          ["Maximally mixed", "0.0000", "0.5000"],
          ["|00⟩ or |++⟩", "+1.0000", "0.3000"],
          ["Highest-energy state", "+2.0616", "0.0877"],
        ],
      },
      after: [
        "Even the ground state is accepted only 91 percent of the time, so one sample decides nothing. The best unentangled state reaches only 0.7562 (energy −1.2808, found by a grid search and confirmed by a 2 × 2 eigenvalue bound), so on this Hamiltonian a prover that cannot hold entanglement falls measurably short.",
      ],
    },
    {
      heading: "How many runs: energy gaps, a soundness error of 3/4 and the sample count",
      body: [
        "The history Hamiltonians that encode a BQP computation have a yes threshold a and a no threshold b separated only by an inverse polynomial, as Section 2.5 of the paper and the Morimae–Fitzsimons paper both state. Through the acceptance formula, an energy gap b − a becomes an acceptance gap g = (b − a) / (2Σ|d_S|). If a Hamiltonian has 100 terms of weight 1 and b − a = 1, for instance, then g = 1/200 = 0.005. These numbers are illustrations chosen for this page.",
        "How many samples separate two acceptance rates that differ by g? Put the threshold halfway between them. Hoeffding’s inequality bounds the chance that an average of N independent samples lands on the wrong side by exp(−2N(g/2)²), so N = 2·ln(1/δ) / g² samples push the error below δ. The table evaluates this.",
      ],
      table: {
        caption: "Samples N = 2·ln(1/δ)/g² needed to separate acceptance rates differing by g with error at most δ (Hoeffding bound, threshold at the midpoint). Computed for this page on 30 December 2026.",
        headers: ["Acceptance gap g", "N for δ = 10⁻³", "N for δ = 10⁻⁶"],
        rows: [
          ["0.1", "1,382", "2,764"],
          ["0.05", "5,527", "11,053"],
          ["0.01", "138,156", "276,311"],
          ["0.005", "552,621", "1,105,241"],
          ["0.001", "13,815,511", "27,631,022"],
        ],
      },
      after: [
        "The 1/g² scaling is the practical message: halving the gap quadruples the work, and every sample is a run of the measurement protocol, with its keys, coherent function evaluations and commitments. This page’s illustration also ignores the test rounds, which consume runs without contributing energy samples.",
        "A separate count concerns cheating. Chia, Chung and Yamakawa describe the complete protocol as having soundness error 3/4: a prover defending a false answer is caught with probability at least 1/4 in each run. Repeating sequentially k times gives (3/4)ᵏ. Reaching 2⁻²⁰ takes 49 runs, 2⁻⁴⁰ takes 97 runs since 40 / log₂(4/3) ≈ 96.4, and 2⁻¹²⁸ takes 309 runs. With the soundness error of 1/2 plus a negligible term that Alagic, Childs, Grilo and Hung obtained, the same targets need about 20, 40 and 128 runs. Sequential repetition multiplies the number of messages, which is what the parallel and non-interactive versions in the next section avoid.",
      ],
    },
    {
      heading: "Parallel, non-interactive and succinct versions after 2018",
      body: [
        "Most follow-up work keeps Mahadev’s measurement protocol and reshapes how it is run. The table lists the follow-ups opened for this page, with the costs their authors state.",
      ],
      table: {
        caption: "Selected follow-ups to Mahadev’s protocol, as described on the pages opened for this summary on 30 December 2026.",
        headers: ["Year", "Authors", "What changed", "Stated cost or assumption"],
        rows: [
          ["2019 (TCC 2020)", "Alagic, Childs, Grilo, Hung", "First message moved to an instance-independent offline setup; parallel repetition theorem; Fiat–Shamir removes interaction; zero-knowledge version", "Quantum random oracle model and LWE; zero knowledge also needs circuit-private FHE"],
          ["2019", "Chia, Chung, Yamakawa", "Parallel repetition with Ω(log² n) copies gives negligible soundness in constant rounds; two-round version by Fiat–Shamir", "LWE, plus the quantum random oracle model for two rounds"],
          ["2019", "Chia, Chung, Yamakawa", "Verifier time cut from poly(T) to poly(n, log T)", "Common reference string and random oracle, post-quantum iO and FHE"],
          ["2022", "Bartusek, Kalai, Lombardi, Ma, Malavolta, Vaikuntanathan, Vidick, Yang", "Succinct argument in the plain model; modular proof of Mahadev’s protocol needing one fewer hardcore bit property", "poly(log T, λ) communication; post-quantum iO and LWE"],
        ],
      },
      after: [
        "The pattern is efficiency bought with assumptions: the quantum random oracle model and indistinguishability obfuscation are stronger or less tested than LWE alone. And however succinct the verifier becomes, the prover still pays for committing every qubit.",
      ],
    },
    {
      heading: "The Innsbruck trapped-ion run, in the authors’ numbers",
      body: [
        "The only hardware run of the verification protocol opened for this page is by Roman Stricker, Jose Carrasco and nine co-authors from the University of Innsbruck, the Institute for Quantum Optics and Quantum Information and Alpine Quantum Technologies, published in Quantum Science and Technology in 2024. They implemented a simplified version of Mahadev’s protocol on a linear chain of eight ⁴⁰Ca⁺ ions. Two qubits held the clock state of the computation’s history and six were auxiliary qubits used for the commitments.",
        "The functions were fixed rather than cryptographic: maps from 2-bit strings to 2-bit strings, the identity standing in for the injective function and a fixed two-to-one map for the claw-free one. The computation checked was a single-qubit gate U(α) = cos α·Z + sin α·X, posed as a promise problem with yes meaning the probability p₀ of outcome 0 exceeds 3/5 and no meaning it is below 1/10. The table collects their reported values.",
      ],
      table: {
        caption: "Reported values from Stricker et al., Quantum Science and Technology 9, 02LT01 (2024), arXiv 2203.07395, as read on 30 December 2026.",
        headers: ["Quantity", "Reported value"],
        rows: [
          ["Qubits", "8 trapped ⁴⁰Ca⁺ ions: 2 clock qubits, 6 auxiliary"],
          ["Functions", "Fixed maps on 2-bit strings; no cryptographic security"],
          ["Hamiltonian", "H = H_out + 6H_in + 3H_prop; yes if lowest energy < 0.4, no if > 0.5"],
          ["Repetitions", "2000 per data point"],
          ["Gates per circuit", "19 single-qubit gates and 5 Mølmer–Sørensen gates"],
          ["Gate fidelities", "Single-qubit 0.998(1); Mølmer–Sørensen 0.976 to 0.984"],
          ["Auxiliary-state fidelity", "Measured 0.852(8) against 0.869(23) predicted from the error budget"],
          ["Verified yes range", "α ≤ 0.12·π/2"],
          ["Noise model", "Depolarising strength 0.05; ideal-outcome probability about 0.66 for 8 qubits"],
          ["Second decision problem", "Only α = π/2 verified at baseline noise; about 30 percent less noise (0.035) needed"],
        ],
      },
      after: [
        "The authors are explicit about the gap to a real test: secure functions need post-quantum trapdoor properties and a very large range, hence many auxiliary qubits, which they describe as experimentally not feasible on current devices. They also stress that the protocol verifies a particular instance rather than the device as a whole, and that the thresholds to be distinguished differ only by an inverse polynomial, which is the sample-count problem of the previous section in experimental form.",
      ],
    },
    {
      heading: "What the paper is often taken to say, and what remains open",
      body: [
        "Short accounts of the paper tend to compress three separate qualifications into one sentence. These are the corrections worth keeping.",
      ],
      bullets: [
        "It does not verify quantum computers in general. It verifies BQP computations, one run at a time, through a specific reduction to single-qubit X and Z measurements of a history state.",
        "It is not unconditional. Soundness needs LWE to be hard for the prover; the information-theoretic single-prover version of Gottesman’s question is still open, and Morimae and Fitzsimons showed that a constant-round one would put BQP in the polynomial hierarchy.",
        "It is not the end of the interaction question. The original protocol has four messages; non-interactive versions exist only with a setup phase in the quantum random oracle model or under stronger assumptions.",
      ],
      after: [
        "The open questions follow from those limits. Can classical verification be made non-interactive and succinct under LWE alone, without random oracles or obfuscation? How small can the prover’s overhead be, given that every qubit of the history state currently needs its own coherent lattice-function evaluation? Can the inverse-polynomial energy gap be widened, so that fewer runs are needed? And will the first classically convincing verification run come only after fault-tolerant hardware exists, or can shallower commitments bring it earlier? Of any experiment citing this paper, ask whether its functions were cryptographic; so far the answer is no.",
      ],
    },
  ],
  refs: [
    {
      title: "Classical Verification of Quantum Computations",
      url: "https://arxiv.org/abs/1804.01082",
      publisher: "U. Mahadev, arXiv:1804.01082 (v1 3 April 2018; v3 8 December 2023)",
      note: "Opened 30 December 2026. Abstract page: title, sole author, original submission 3 April 2018 and version 3 of 8 December 2023, and the abstract’s measurement protocol and LWE assumption. Also opened the full text at arxiv.org/pdf/1804.01082; the copy fetched covered Sections 1 to 5 and the start of Section 6. Read the UC Berkeley affiliation, the Gottesman 2004 attribution, Theorems 1.1 and 1.2, the robust √p_h statement, Section 2 (commitments, decoding rule, X-trivial attacks, Z twirl, Claims 2.1 and 2.2, the Section 2.5 reduction), Section 3.2 (σ = αq ≥ 2√n, SIVP factor, m = Ω(n log q)), the QPIP definition, Definition 4.3, Protocol 5.1, Definition 5.6, Claim 5.7 and Protocol 5.8.",
    },
    {
      title: "Classical Verification of Quantum Computations (FOCS 2018 record)",
      url: "https://researchr.org/publication/Mahadev18",
      publisher: "researchr bibliography",
      note: "Opened 30 December 2026. Checked the venue (59th IEEE Annual Symposium on Foundations of Computer Science), Paris, 7–9 October 2018, pages 259–267, IEEE Computer Society. Also opened the Berkeley EECS page for technical report UCB/EECS-2018-88, Classical Verification and Blind Delegation of Quantum Computations, dated 12 June 2018 with Umesh Vazirani as advisor.",
    },
    {
      title: "Caltech library publication feed for Urmila Mahadev",
      url: "https://feeds.library.caltech.edu/people/Mahadev-Urmila/combined.html",
      publisher: "Caltech Library",
      note: "Opened 30 December 2026. Checked the FOCS 2018 entry for this paper with pages 259–267 and DOI 10.1109/focs.2018.00033, and the companion entries for the Brakerski et al. paper (pages 320–331) and the homomorphic encryption paper. The feed lists no journal version of the verification paper.",
    },
    {
      title: "FOCS 2018 prizes",
      url: "https://www.irif.fr/~focs2018/prizes",
      publisher: "FOCS 2018 conference website (IRIF, Paris)",
      note: "Opened 30 December 2026. Checked that Mahadev’s paper is one of three Best Paper award winners and shares the Machtey Award for best student paper with Shuichi Hirahara.",
    },
    {
      title: "A Cryptographic Test of Quantumness and Certifiable Randomness from a Single Quantum Device",
      url: "https://arxiv.org/abs/1804.00640",
      publisher: "Z. Brakerski, P. Christiano, U. Mahadev, U. Vazirani and T. Vidick, arXiv:1804.00640",
      note: "Opened 30 December 2026. Checked the five authors, the 2 April 2018 submission and version 4 of 4 May 2021, and the abstract: one polynomial-time quantum device, a classical verifier, a test of quantumness and certified randomness, built on trapdoor claw-free functions with an adaptive hardcore bit from LWE.",
    },
    {
      title: "Post hoc verification with a single prover",
      url: "https://www.arxiv.org/pdf/1603.06046",
      publisher: "T. Morimae and J. F. Fitzsimons, arXiv:1603.06046 (19 March 2016)",
      note: "Opened 30 December 2026. Full text read, together with the ar5iv rendering of the same paper. Checked the affiliations (Gunma University; SUTD and Centre for Quantum Technologies), the one-way qubit channel, the 2-local XZ Hamiltonian H = Σ d_S S, term sampling with probability |d_S|/Σ|d_S|, the acceptance rule and p_acc = 1/2 − Tr(Hρ)/(2Σ|d_S|), the thresholds a and b with an inverse-polynomial gap, and the statement that a constant-round classical-verifier version would put BQP in the third level of the polynomial hierarchy.",
    },
    {
      title: "Verification of quantum computation: An overview of existing approaches",
      url: "https://arxiv.org/pdf/1709.06984",
      publisher: "A. Gheorghiu, T. Kapourniotis and E. Kashefi, arXiv:1709.06984",
      note: "Opened 30 December 2026. Full text opened. Checked the three families of protocols (prepare-and-send, receive-and-measure, entanglement-based with several provers), Gottesman’s 2004 formulation, Aaronson’s 2007 promotion and 25-dollar prize, and the statement that the single-prover classical question remained open while two-prover and small-quantum-verifier answers existed.",
    },
    {
      title: "Verifying quantum computations at scale: A cryptographic leash on quantum devices",
      url: "https://authors.library.caltech.edu/records/d9d3d-9dx91",
      publisher: "T. Vidick, Bulletin of the American Mathematical Society 57(1), 39–76 (2020); CaltechAUTHORS record",
      note: "Opened 30 December 2026. Checked the journal, volume 57 issue 1, pages 39–76, publication January 2020 (electronic 9 October 2019), DOI 10.1090/bull/1678, and the abstract’s description of a self-contained introduction to Mahadev’s protocol.",
    },
    {
      title: "Classical Verification of Quantum Computations with Efficient Verifier",
      url: "https://arxiv.org/pdf/1912.00990v1",
      publisher: "N.-H. Chia, K.-M. Chung and T. Yamakawa, arXiv:1912.00990 (3 December 2019)",
      note: "Opened 30 December 2026. Full text read; also opened the IACR TCC 2020 archive copy the same day. Checked the description of Mahadev’s protocol as four rounds with negligible completeness error and soundness error 3/4, the parallel repetition result with Ω(log² n) copies, the two-round Fiat–Shamir version, the poly(n, log T) verifier under post-quantum iO and FHE, and the mention of the independent Alagic et al. results including soundness 1/2 plus negligible.",
    },
    {
      title: "Non-interactive classical verification of quantum computation",
      url: "https://arxiv.org/abs/1911.08101",
      publisher: "G. Alagic, A. M. Childs, A. B. Grilo and S.-H. Hung, arXiv:1911.08101; TCC 2020, DOI 10.1007/978-3-030-64381-2_6",
      note: "Opened 30 December 2026. Checked the authors, first submission 19 November 2019 and version 2 of 9 March 2020, the DOI, and the abstract: offline instance-independent setup turning the four-message protocol into three messages, a parallel repetition theorem, Fiat–Shamir for a non-interactive protocol, zero knowledge using classical NIZK and FHE, and security in the quantum random oracle model under LWE.",
    },
    {
      title: "Succinct Classical Verification of Quantum Computation",
      url: "https://arxiv.org/pdf/2206.14929",
      publisher: "J. Bartusek, Y. T. Kalai, A. Lombardi, F. Ma, G. Malavolta, V. Vaikuntanathan, T. Vidick and L. Yang, arXiv:2206.14929; CRYPTO 2022, LNCS 13508, pages 195–211",
      note: "Opened 30 December 2026. Full text opened. Checked the introduction’s description of Mahadev’s protocol (poly(T) prover, verifier and communication), Theorem 1.1’s poly(log T, λ) communication and verifier time, the post-quantum iO and LWE assumptions, and the modular proof removing one hardcore bit requirement. The CRYPTO 2022 volume, pages and DOI 10.1007/978-3-031-15979-4_7 were checked on the CaltechAUTHORS record opened the same day.",
    },
    {
      title: "Towards experimental classical verification of quantum computation",
      url: "https://arxiv.org/pdf/2203.07395",
      publisher: "R. Stricker, J. Carrasco, M. Ringbauer et al., arXiv:2203.07395; Quantum Science and Technology 9(2), 02LT01 (2024)",
      note: "Opened 30 December 2026. Full text read. Checked the 11 authors and Innsbruck, IQOQI and Alpine Quantum Technologies affiliations, the eight-ion ⁴⁰Ca⁺ processor with 2 clock and 6 auxiliary qubits, the fixed 2-bit functions, U(α), the 3/5 and 1/10 promise, H = H_out + 6H_in + 3H_prop with thresholds 0.4 and 0.5, 2000 repetitions, gate counts and fidelities, the 0.852(8) and 0.869(23) fidelities, the α ≤ 0.12π/2 range, the 0.05 and 0.035 noise levels, and the feasibility statement. Journal, volume, issue and article number checked on the TUM research portal record opened the same day.",
    },
  ],
};
