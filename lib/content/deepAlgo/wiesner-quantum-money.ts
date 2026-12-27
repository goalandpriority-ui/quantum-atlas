import type { DeepProfile } from "../deepTypes";

export const wiesnerQuantumMoney: DeepProfile = {
  checkedOn: "December 27, 2026",
  sections: [
    {
      heading: "What “Conjugate Coding” proposed: twenty spins, two secret strings and a (3/4)²⁰ estimate",
      body: [
        "Wiesner’s paper opens with channels, not money. Its first example carries two messages in bursts of polarised light, one coded in vertical/horizontal and one in right/left circular polarisation; the receiver can recover either, but measuring one destroys the other.",
        "The second example is headed “Money that it is physically impossible to counterfeit”. A note contains twenty isolated two-state systems S₁ to S₂₀, for example spin-½ nuclei, and a printed serial number. The mint draws two random twenty-digit binary sequences, M and N. M chooses for each system one of two conjugate bases, the basis a, b or the basis (a + b)/√2, (a − b)/√2, and N chooses which state of that basis is prepared. The sequences are kept on record at the mint, perhaps also at branch banks, filed under the serial number. When the note comes back, the mint checks whether each system is still in its initial state or has flipped to the orthogonal one.",
        "The paper’s security argument considers a counterfeiter who measures every system and prepares a new note from the results. Half the time the counterfeiter measures in the wrong basis; the mint then sees the wrong value half the time, so each digit fails with probability 1/4 and a forged note passes with probability (3/4)²⁰, which the paper puts below 0.00317. Our calculation gives (3/4)²⁰ = 0.0031712. Wiesner also argues more generally that if one copy could be made, copies of copies would follow, and an unlimited supply of identically prepared systems would reveal N, which is impossible.",
        "The argument covers one natural strategy rather than every possible one, which is why the field needed the 2012 proof described next. The paper also notes that devices of the time kept phase coherence for only about a second; storage is still the obstacle.",
      ],
      after: [
        "In modern notation the mint’s strings are b and s, the systems are qubits, and the four states are |0⟩, |1⟩, |+⟩ = (|0⟩ + |1⟩)/√2 and |−⟩ = (|0⟩ − |1⟩)/√2. Nagaj and coauthors date the idea to circa 1970 and the publication, in ACM SIGACT News volume 15, issue 1, to 1983.",
      ],
    },
    {
      heading: "The exact offline ceiling: a semidefinite program whose answer is 3/4",
      body: [
        "Molina, Vidick and Watrous define a simple counterfeiting attack as any physical operation (a quantum channel Φ) that takes one note and outputs two registers, each meant to pass as a note with the same serial number. The quantity to bound is the probability that both pass, averaged over the bank’s secret choice. For one qubit this is p(Φ) = (1/4) Σ_ψ ⟨ψψ|Φ(|ψ⟩⟨ψ|)|ψψ⟩, the sum running over the four states.",
        "Writing Φ through its Choi matrix J turns p into a linear function, p = Tr(QJ), with Q = (1/4) Σ_ψ |ψ⟩⟨ψ|ᵀ ⊗ |ψ⟩⟨ψ| ⊗ |ψ⟩⟨ψ|, an 8 × 8 matrix. The only constraints are that J is positive semidefinite and that tracing out the two outputs leaves the identity on the input, which is what makes Φ a trace-preserving channel. Maximising a linear function under those constraints is a semidefinite program. Its dual asks for the smallest Tr Y with Y ⊗ I ≥ Q, and Y = λ_max(Q) I is always feasible, so p ≤ 2λ_max(Q).",
        "Our NumPy check found the eigenvalues of Q to be 0.375 (twice), 0.125 (twice) and smaller values, so λ_max = 3/8 and p ≤ 3/4. The paper matches this with an explicit channel of two Kraus operators that reaches 3/4, so 3/4 is exact. As an independent check, we parametrised channels as isometries from one qubit to three (two outputs and one environment qubit) and maximised p numerically from 20 random starting points; the best value found was 0.75000000.",
        "For n qubits the paper uses a parallel-repetition argument: the n-qubit program has optimal value (3/4)ⁿ, with the product of single-qubit channels as primal solution and the tensor product of single-qubit dual solutions as the matching dual. Entangling the qubits gives the counterfeiter no advantage. Our check confirms the dual side for n = 2: the largest eigenvalue of Q ⊗ Q is 0.140625 = (3/8)², giving the bound 4 × 0.140625 = 0.5625 = (3/4)².",
      ],
      table: {
        caption: "Strategies for turning one note into two, with the probability that both pass. QuantumAtlas calculation with NumPy on 27 December 2026; the optimal value is the Molina–Vidick–Watrous theorem.",
        headers: ["Counterfeiting strategy", "Per qubit", "n = 4", "n = 20"],
        rows: [
          ["Keep the original, add a random one of the four states", "0.5000", "0.0625", "9.5 × 10⁻⁷"],
          ["Keep the original, add a fixed Breidbart state", "0.5000", "0.0625", "9.5 × 10⁻⁷"],
          ["Measure in Z or X at random, prepare two copies", "0.6250", "0.1526", "8.3 × 10⁻⁵"],
          ["Measure in the Breidbart basis (π/8 from Z), prepare two copies", "0.6250", "0.1526", "8.3 × 10⁻⁵"],
          ["Optimal cloning channel (Molina, Vidick, Watrous)", "0.7500", "0.3164", "3.2 × 10⁻³"],
        ],
      },
      after: [
        "Two things stand out. Measuring in the Breidbart basis, halfway between Z and X, does no better than guessing a basis: each copy on its own passes with probability cos⁴(π/8) + sin⁴(π/8) = 0.75, but both copies must pass, and cos⁶(π/8) + sin⁶(π/8) is exactly 0.625. And the 20-qubit optimal value equals Wiesner’s own figure for one forged note, 0.00317, but for a different question: Wiesner’s forger makes one note that passes with probability 3/4 per qubit, while the theorem’s forger must make two.",
      ],
    },
    {
      heading: "Worked example, part 1: one four-qubit note forged offline",
      body: [
        "The example note has basis string b = 0110 and value string s = 0101, so its qubits are |0⟩, |−⟩, |+⟩ and |1⟩, and the bank checks them in Z, X, X and Z. The note size is an illustration chosen so that every number can be traced by hand; a real note needs dozens of qubits.",
        "A forger measures each qubit in a basis chosen by a coin toss and prepares two copies of what was seen. For qubit 1, |0⟩: guessing Z gives outcome 0 with certainty and two copies of |0⟩, which both pass. Guessing X gives + or − with probability 1/2 each; each copy then passes the bank’s Z test with probability 1/2, so both pass with probability 1/4. The average is (1 + 1/4)/2 = 0.625. Qubits 2 and 3 mirror this with X as the right guess, so every qubit gives 0.625 whatever its state.",
        "The four qubits are handled independently, so the note’s value is 0.625⁴ = 0.1526. A seeded Monte Carlo run over 100,000 notes with random b and s, sampling every measurement and every bank test, gave 15,269 successes, 0.15269. The optimal cloner applied to each qubit gives 0.75⁴ = 0.3164: roughly one forgery attempt in three would produce two notes that both pass. Four qubits are far too few; each extra qubit cuts the forger’s chance by a quarter.",
      ],
      table: {
        caption: "Qubits per note needed to push the best simple counterfeit below 10⁻⁶ under three verification rules. Per-qubit values from Molina, Vidick and Watrous; qubit counts are QuantumAtlas calculations, n ≥ ln(10⁻⁶)/ln(rate).",
        headers: ["Verification rule", "Optimal per-qubit counterfeit rate", "Qubits for ≤ 10⁻⁶", "Rate at Wiesner’s n = 20"],
        rows: [
          ["Wiesner, four states, bank measures", "3/4 = 0.7500", "49 (48.02 rounded up)", "3.2 × 10⁻³"],
          ["Six-state or SIC ensemble, bank measures", "2/3 = 0.6667", "35 (34.07 rounded up)", "3.0 × 10⁻⁴"],
          ["Classical verification, holder answers random challenges", "3/4 + √2/8 = 0.9268", "182 (181.68 rounded up)", "0.22"],
        ],
      },
      after: [
        "The six-state row uses the ensemble of Pastawski and coauthors, which Molina, Vidick and Watrous show is the best possible for single qubits: the universal Bužek–Hillery cloner already reaches 2/3 on every state, so no qubit ensemble can do better. In d dimensions Werner’s cloner gives any scheme at least 2/(d + 1), and design-type ensembles attain it.",
      ],
    },
    {
      heading: "Worked example, part 2: the bomb-tester attack traced through one qubit",
      body: [
        "Now the attacker holds the genuine note and wants to learn it through the bank’s verification service. The bank follows the strict rule Nagaj, Sattath, Brodutch and Unruh assume: a failed note is destroyed and its bearer caught; a passing note is returned unchanged.",
        "For one qubit the attacker keeps a private probe qubit, starting in |0⟩, and picks N, the number of bank visits per stage, with δ = π/(2N). Each round has three steps: rotate the probe by δ, so |0⟩ becomes cos δ|0⟩ + sin δ|1⟩; apply a CNOT with the probe as control and the note qubit as target; hand the note to the bank and get it back if it passes. After N rounds the attacker measures the probe.",
        "Take N = 10, so δ = 9°. If the note qubit is |0⟩, the CNOT produces cos 9°|0⟩|0⟩ + sin 9°|1⟩|1⟩. The bank measures in Z and passes the note with probability cos² 9° = 0.97553; when it passes, the probe is left in exactly |0⟩ again. So the probe never moves, and the danger is only the 2.4% chance per visit of being caught. If the qubit is |+⟩, the CNOT does nothing, because X|+⟩ = |+⟩; the probe turns by 9° each visit and after ten visits sits at 90°, in |1⟩. If the qubit is |−⟩, X|−⟩ = −|−⟩, so the CNOT flips the sign of the probe’s |1⟩ part: the probe swings to −9° and the next rotation brings it back to 0°, so after an even number of visits it is in |0⟩. The bank never catches the attacker on |+⟩ or |−⟩.",
        "A probe reading 1 therefore means |+⟩. A reading of 0 leaves |0⟩, |1⟩ or |−⟩, and a second stage with the CNOT replaced by a controlled −X separates them: −X leaves |−⟩ unchanged, so the probe turns to |1⟩, while on |0⟩ or |1⟩ it flips the note as before. A second 0 means the qubit is in the Z basis, and the attacker measures it in Z, which does not disturb it. The code below runs both stages for each state.",
      ],
      table: {
        caption: "Step-by-step trace of stage 1 with N = 10 (δ = 9°). QuantumAtlas calculation on 27 December 2026: probability the probe reads 1 after k visits, and the probability that a |0⟩ or |1⟩ qubit has passed all k checks.",
        headers: ["Visits k", "Qubit |+⟩: P(probe = 1)", "Qubit |−⟩: P(probe = 1)", "Qubit |0⟩ or |1⟩: P(all k passed)"],
        rows: [
          ["1", "0.0245", "0.0245", "0.9755"],
          ["2", "0.0955", "0.0000", "0.9517"],
          ["3", "0.2061", "0.0245", "0.9284"],
          ["5", "0.5000", "0.0245", "0.8835"],
          ["7", "0.7939", "0.0245", "0.8408"],
          ["10", "1.0000", "0.0000", "0.7805"],
        ],
      },
      code: {
        caption: "Exact simulation of one bomb-tester stage for each note state. Run on 27 December 2026 with Python 3.13, NumPy 2.5.3.",
        lines: [
          "import numpy as np",
          "r = 1/np.sqrt(2)",
          "note = {\"0\": [1, 0], \"1\": [0, 1], \"+\": [r, r], \"-\": [r, -r]}",
          "X = np.array([[0, 1], [1, 0]])",
          "def stage(v, N, U):                     # one pass of N bank visits",
          "    v = np.array(v); d = np.pi/(2*N)",
          "    R = np.kron([[np.cos(d), -np.sin(d)], [np.sin(d), np.cos(d)]], np.eye(2))",
          "    C = np.kron(np.diag([1, 0]), np.eye(2)) + np.kron(np.diag([0, 1]), U)",
          "    bank = np.kron(np.eye(2), np.outer(v, v))   # bank keeps only the valid branch",
          "    st = np.kron([1, 0], v)",
          "    for _ in range(N):",
          "        st = bank @ C @ R @ st",
          "    passed = st @ st",
          "    probe1 = st @ np.kron(np.diag([0, 1]), np.eye(2)) @ st / passed",
          "    return passed, probe1",
          "for k, v in note.items():",
          "    p1, a = stage(v, 10, X); p2, b = stage(v, 10, -X)",
          "    print(k, \"%.4f %.4f | %.4f %.4f\" % (p1, a, p2, b))",
          "# output (stage-1 pass, probe=1 | stage-2 pass, probe=1):",
          "# 0 0.7805 0.0000 | 0.7805 0.0000",
          "# 1 0.7805 0.0000 | 0.7805 0.0000",
          "# + 1.0000 1.0000 | 1.0000 0.0000",
          "# - 1.0000 0.0000 | 1.0000 1.0000",
        ],
      },
      after: [
        "The probe readings are deterministic in the ideal model: every qubit that survives is identified correctly. The whole cost is the chance of being caught on Z-basis qubits, cos²ᴺ(δ) per stage, two stages, so 0.7805² = 0.6093 at N = 10. For the example note 0110/0101 the attacker survives with probability 0.6093 × 1 × 1 × 0.6093 = 0.3712 using 70 visits (four first-stage runs, three second-stage runs, since qubit 3 was identified as |+⟩ after stage 1).",
      ],
    },
    {
      heading: "How the attack scales: success against bank visits",
      body: [
        "Nagaj and coauthors bound one stage’s survival by (1 − sin²δ)ᴺ ≥ 1 − π²/(4N) and the whole attack, two stages for each of n qubits, by (1 − π²/(4N))²ⁿ ≥ 1 − π²n/(2N). To reach a failure probability f one qubit at a time, they take N = π²n/(2f), so the attack uses 2N visits per qubit and about π²n²/f in all. Their parallel version nudges all n qubits at once, each with its own probe; every visit then fails with probability O(nδ²), and 2N = π²n/f visits suffice in total, a saving of a factor n.",
        "The exact numbers for a random note are better than the bound, because X-basis qubits are never caught. A random qubit survives with probability 1/2 + cos⁴ᴺ(δ)/2, and the note with that value raised to the power n. We computed both stages exactly for every state and also simulated the full parallel attack on the 8-qubit system (four probes plus the note 0110/0101) for N = 10 and N = 50: the stage-1 pass probabilities were 0.609252 and 0.906003, equal to the products of the single-qubit values, confirming that parallel probing costs nothing extra in survival while using a quarter of the visits for n = 4.",
      ],
      table: {
        caption: "Bomb-tester attack on a random four-qubit note: exact success against visits per stage N. QuantumAtlas calculation on 27 December 2026; the bound is from Nagaj, Sattath, Brodutch and Unruh.",
        headers: ["N (visits per stage)", "Per-qubit success", "Four-qubit success", "Paper’s bound (1 − π²/4N)⁸", "Visits, one qubit at a time (max)", "Visits, parallel"],
        rows: [
          ["10", "0.8046", "0.4192", "0.1036", "80", "20"],
          ["20", "0.8906", "0.6290", "0.3488", "160", "40"],
          ["50", "0.9530", "0.8248", "0.6671", "400", "100"],
          ["100", "0.9759", "0.9071", "0.8188", "800", "200"],
          ["200", "0.9878", "0.9521", "0.9055", "1,600", "400"],
          ["1,000", "0.9975", "0.9902", "0.9804", "8,000", "2,000"],
        ],
      },
      after: [
        "With 800 visits an attacker learns a random four-qubit note 91% of the time; with 8,000, 99%. The smallest even N giving 90% success is 94, and for 99% it is 982, about half of what the paper’s rule N = π²n/(2f) gives (197 and 1,974), again because half the qubits are free. The number of visits grows with n and with 1/f, never exponentially, so unlike the offline forger this attacker is not stopped by adding qubits.",
        "For notes with infinitely many possible states, where the bomb tester fails, the paper adds a protective-measurement attack: a weak coupling repeated N times that estimates expectation values with accuracy and failure probability both O(1/N).",
      ],
    },
    {
      heading: "Repairs: fresh notes, adaptive-secure private keys and noise policies",
      body: [
        "The direct fix is procedural. Nagaj and coauthors recommend issuing a new money state after each validation and state that their attack does not work when a fresh note with a new serial number is returned after each valid test. With this rule the attacker’s probe never meets the same note twice, so no rotation can accumulate.",
        "A stronger fix changes the scheme. Aaronson and Christiano wrote in 2012 that their hidden-subspace techniques patch a security hole in Wiesner’s original scheme, giving the first private-key quantum money that allows unlimited verifications and stays unconditionally secure even against a counterfeiter who interacts adaptively with the bank. Their verification uses two tests, one in the standard basis and one in the Hadamard basis, on a note that is a superposition over a secret subspace rather than a product of single qubits.",
        "Noise is the practical complication. A real bank cannot demand that every qubit be correct, so it needs an acceptance rule. Nagaj and coauthors state that their attack applies without modification to a policy that ignores under 5% errors, reissues notes with 5–10% and reports notes above 10%. Offline, Bartkiewicz and colleagues showed in 2017 that a fixed threshold at the universal cloner’s fidelity of 5/6 is not enough when the bank’s states are not uniformly distributed.",
      ],
      bullets: [
        "Never return a note that failed: the post-measurement state leaks the bases (Aaronson 2009, Lutomirski 2010, as summarised by Nagaj et al.).",
        "Never return a note that passed unchanged: retire it and mint a fresh one (Nagaj et al.).",
        "Count and rate-limit verifications per serial number: even with no note at all, the Bell-pair attack Molina, Vidick and Watrous describe passes with probability 2⁻ⁿ per try, 1/16 for a four-qubit note, and leaves the attacker holding a valid note when it succeeds.",
        "If verification is by classical challenge and answer, size the note for the (3/4 + √2/8)ⁿ bound, not (3/4)ⁿ (Molina et al.).",
      ],
    },
    {
      heading: "Notes anyone can check: public-key proposals and their record of breaks",
      body: [
        "Public-key quantum money keeps Wiesner’s goal but removes the bank from verification: anyone with a quantum computer can check a note, and only the mint can make one. Security then rests on a computational assumption. A related target is quantum lightning, which Zhandry formalised from the collision-free quantum money of Lutomirski and coauthors: no one, not even the mint, can produce two notes with the same serial number.",
        "Farhi, Gosset, Hassidim, Lutomirski and Shor’s 2010 knot scheme makes a note a weighted superposition of planar grid diagrams of oriented links that share one Alexander polynomial, which serves as the serial number. Verification checks the polynomial and runs a Markov chain of grid moves, which implement Reidemeister moves. The authors give no proof; security rests on the difficulty of transforming between equivalent but different-looking knots. Aaronson and Christiano’s 2012 scheme hides a subspace as the zero set of random multivariate polynomials; with the polynomials replaced by classical oracles they prove unconditional security.",
        "The table follows Liu, Montgomery and Zhandry’s 2022 account, which also gives the sentence quoted on the core page: they did not know any publicly verifiable scheme provably secure from standard assumptions. Status entries are those authors’ descriptions as of their paper, not a ranking.",
      ],
      table: {
        caption: "Selected public-key quantum money and lightning proposals and their status as described in the opened sources (Liu, Montgomery and Zhandry 2022 unless another source is named).",
        headers: ["Proposal", "Year", "Basis of security", "Status reported"],
        rows: [
          ["Aaronson, quantum-oracle money", "2009", "Secure relative to a quantum oracle", "Candidate instantiation broken"],
          ["Farhi, Gosset, Hassidim, Lutomirski, Shor, knots", "2010", "Conjectured hardness of knot equivalence", "Not broken; no correctness proof or security reduction"],
          ["Aaronson and Christiano, hidden subspaces", "2012", "Classical-oracle proof; polynomial instantiation", "Polynomial instantiation broken; secure with quantum-secure obfuscation (Zhandry), whose candidates lack standard-assumption support"],
          ["Zhandry, quantum lightning", "2017", "Multi-collision resistance of degree-2 hash functions", "Candidate broken by Roberts (2021)"],
          ["Khesin, Lu and Shor, lattices", "2022", "Claimed worst-case lattice hardness", "Proof flaw and attack found by Liu et al.; paper retracted"],
          ["Liu, Montgomery and Zhandry, invariant money", "2022", "New knowledge-of-exponent-style assumptions; group actions, isogenies, knots", "New proposal in that paper"],
        ],
      },
      after: [
        "Conde Pena, Durán Díaz, Faugère, Hernández Encinas and Perret also attacked the noisy version of the Aaronson–Christiano scheme in IET Information Security, volume 13: a classical randomised polynomial-time attack over prime fields other than F₂, and one over F₂ that succeeds in a range of noise, which their abstract says disproves the conjecture Aaronson and Christiano made for that case. Oracle-model proofs have held while concrete instantiations have been fragile.",
      ],
    },
    {
      heading: "What laboratories have shown, and what none has",
      body: [
        "Every experiment found for this page is photonic and generates and checks the states on the fly; none stores a note in a quantum memory. Three results stand out: one forgery experiment and two verification experiments.",
        "Bartkiewicz, Černoch, Chimczak, Lemr, Miranowicz and Nori (npj Quantum Information, March 2017) used photon pairs from parametric down-conversion and a linear-optics cloner built around a polarisation-dependent beam splitter, tuned to act as a universal, phase-covariant or mirror phase-covariant cloner. Against their first note the optimal cloner reached an average fidelity of 81.9 ± 2.0% while copying only 14.0 ± 2.9% of the sequence, and the copies failed. Against a non-uniform note a hybrid attack copied about 54.9% of the sequence with an average fidelity of 0.842 ± 0.002, above the 83.3% threshold, and passed.",
        "Bozzio, Orieux, Trigo Vidarte and coauthors (npj Quantum Information 4, article 5, 2018) implemented a quantum credit card with BB84 states and one round of classical communication, following Pastawski and coauthors. They used weak coherent pulses from a 1564 nm laser, 20 μs long at 20 kHz, with polarisation encoding and detectors of efficiency 0.25. Guan, Arrazola, Amiri and coauthors (Physical Review A 97, 032338, 27 March 2018) implemented the hidden-matching scheme of Amiri and Arrazola with phase-encoded weak pulses.",
      ],
      table: {
        caption: "Quantum money experiments described in the opened sources; all numbers are the authors’ reported values.",
        headers: ["Group, year", "Scheme tested", "Platform", "Reported result", "Not shown"],
        rows: [
          ["Bartkiewicz et al., 2017", "Forging Wiesner-type notes with optimal cloners", "Down-conversion photon pairs, linear-optics cloner", "First note: copies fail; non-uniform second note: hybrid attack passes at 0.842 average fidelity", "No storage; attack needs synchronised photons"],
          ["Bozzio et al., 2018", "Credit card with classical verification (BB84 states)", "Weak coherent pulses, 1564 nm, polarisation", "Fraction correct c from 0.953 to 0.966 for mean photon numbers 0.025 to 1, above the 7/8 single-photon threshold; purity 93%", "No quantum memory; no phase randomisation"],
          ["Guan et al., 2018", "Hidden-matching quantum retrieval game money", "Weak coherent pulses, 1550.12 nm, phase encoding", "Notes pass with up to 3.6 × 10⁶ states per verification in under 350 ms; 10⁻⁷ forging target from the security analysis", "No quantum memory; overall efficiency 3.36%"],
        ],
      },
      after: [
        "Bozzio and coauthors estimate that about 10⁴ to 10⁵ qubit pairs are needed to make cheating probability arbitrarily small in the single-photon case and a minimum of order 10⁵ pairs with weak coherent states, and give an optimal operating range of mean photon number 0.10 to 0.40. Their statement that the system is compatible with single-emitter or atomic-ensemble memories is a claim about future integration, not a demonstration.",
      ],
    },
    {
      heading: "Same four states, different jobs: BB84, signatures and coin flipping",
      body: [
        "Wiesner money and BB84 use identical state sets, and Bozzio and coauthors simply call them BB84 states. The difference is who knows what. In BB84 the two parties announce their bases after the run, keep matching rounds and turn disturbance statistics into a key. In Wiesner money the verifier knows the bases throughout and announces nothing, and the object being protected is the quantum state itself. The BB84 page on this site works through a finite-size key; this page does not repeat it.",
        "Quantum digital signatures, covered on their own page, distribute non-orthogonal states so that recipients can check that a classical message came from one signer; forging there means producing a valid classical signature, not copying a state. Quantum coin flipping, another page in this batch, uses conjugate states between two distrustful parties with no bank at all.",
      ],
    },
    {
      heading: "Reading claims about quantum banknotes and quantum cash",
      body: [
        "Most claims can be checked against the facts above.",
      ],
      bullets: [
        "“Unforgeable” needs a threat model. Wiesner money is provably secure against a forger who works offline with one note, with success at most (3/4)ⁿ; it is not secure against a forger who can make repeated verifications of a note the bank returns.",
        "“Quantum money demonstrated” so far means states prepared and verified in real time. Ask whether a note was stored, for how long, and at what fidelity; no source opened for this page reports a stored note.",
        "“Quantum cryptocurrency” usually refers to public-key money or quantum lightning, which rests on computational assumptions; several concrete instantiations have been broken, and Liu, Montgomery and Zhandry knew of none provably secure from standard assumptions in 2022.",
        "Check the per-qubit rate. A scheme with classical verification or noisy acceptance needs far more qubits than (3/4)ⁿ suggests: 182 qubits for 10⁻⁶ at rate 0.9268, against 49 at rate 3/4.",
        "Weak laser pulses are not single qubits. Multi-photon pulses leak information, which is why Bozzio and coauthors cap the mean photon number and why their thresholds rise with it.",
      ],
    },
  ],
  refs: [
    {
      title: "Conjugate Coding",
      url: "https://mitqcrypto.github.io/wiesner.pdf",
      publisher: "S. Wiesner, Columbia University; published in ACM SIGACT News 15(1), 1983 (copy hosted by an MIT quantum cryptography course)",
      note: "Opened 27 December 2026. Read the scan: the two-message polarisation channel, the money example with twenty two-state systems S₁ to S₂₀, the random sequences M and N kept at the mint with a serial number, the (3/4)²⁰ < 0.00317 estimate, and the remark that devices kept phase coherence for about a second.",
    },
    {
      title: "Optimal counterfeiting attacks and generalizations for Wiesner’s quantum money",
      url: "https://arxiv.org/pdf/1202.4010",
      publisher: "A. Molina, T. Vidick and J. Watrous, arXiv:1202.4010 (2012)",
      note: "Opened 27 December 2026. Full text: Theorem 1, optimal simple counterfeit exactly (3/4)ⁿ; dual solution Y = (3/8)I; parallel repetition for n qubits; Theorem 2, (3/4 + √2/8)ⁿ for classical verification; six-state and SIC value 2/3, 2/(d + 1) in d dimensions; the Bell-pair 2⁻ⁿ attack; footnotes on Wiesner’s argument and Lutomirski’s attack; citation of Wiesner as SIGACT News 15(1):78–88, 1983.",
    },
    {
      title: "An adaptive attack on Wiesner’s quantum money",
      url: "https://arxiv.org/pdf/1404.1507",
      publisher: "D. Nagaj, O. Sattath, A. Brodutch and D. Unruh, arXiv:1404.1507; Quantum Information and Computation (2016)",
      note: "Opened 27 December 2026. Full text: the strict-testing setting, the bomb-tester circuit with δ = π/(2N), behaviour on |0⟩, |1⟩, |+⟩, |−⟩, the controlled −X second stage, the bounds (1 − π²/4N)²ⁿ and N = π²n/(2f), the parallel version, the protective-measurement attack, the recommendation to issue fresh notes, the noise policy, and the dating of Wiesner’s idea to circa 1970. The authors’ RWTH page, also opened today, lists the journal as QIC, 2016.",
    },
    {
      title: "Quantum Money from Hidden Subspaces",
      url: "https://arxiv.org/abs/1203.4740",
      publisher: "S. Aaronson and P. Christiano, arXiv:1203.4740 (2012)",
      note: "Opened 27 December 2026. Abstract page only: idea about forty years old, public-key scheme from hidden subspaces encoded by random multivariate polynomials, unconditional security in the classical-oracle version, the private-key patch allowing unlimited verifications against adaptive counterfeiters, and two-test verification in the standard and Hadamard bases.",
    },
    {
      title: "Quantum money from knots",
      url: "https://www.arxiv.org/pdf/1004.5127",
      publisher: "E. Farhi, D. Gosset, A. Hassidim, A. Lutomirski and P. Shor, arXiv:1004.5127 (2010)",
      note: "Opened 27 December 2026. Full text: the note as a superposition of grid diagrams sharing an Alexander polynomial, verification by a Markov chain of grid moves, the absence of a security proof, and the remark that Aaronson’s earlier concrete scheme was broken.",
    },
    {
      title: "Quantum Lightning Never Strikes the Same State Twice",
      url: "https://eprint.iacr.org/2017/1080",
      publisher: "M. Zhandry, IACR Cryptology ePrint Archive 2017/1080",
      note: "Opened 27 December 2026. Abstract page: definition of quantum lightning from collision-free money, the degree-2 hash multi-collision assumption, the result that Aaronson–Christiano instantiated with quantum-secure obfuscation is secure, and the proposed blockchain-free currency application.",
    },
    {
      title: "Another Round of Breaking and Making Quantum Money: How to Not Build It from Lattices, and More",
      url: "https://arxiv.org/pdf/2211.11994",
      publisher: "J. Liu, H. Montgomery and M. Zhandry, arXiv:2211.11994 (2022)",
      note: "Opened 27 December 2026. Full text, introduction and related work: the statement that no publicly verifiable scheme was known to be provably secure from standard assumptions, the breaks of the Aaronson and Aaronson–Christiano instantiations and of Zhandry’s candidate by Roberts, the attack on Khesin–Lu–Shor and its retraction, and the invariant-money framework. Also opened today: the CSIC ITEFI publication page for Conde Pena et al.’s attack on noisy Aaronson–Christiano money in IET Information Security.",
    },
    {
      title: "Experimental investigation of practical unforgeable quantum money",
      url: "https://www.nature.com/articles/s41534-018-0058-2",
      publisher: "M. Bozzio, A. Orieux, L. Trigo Vidarte et al., npj Quantum Information 4, 5 (2018)",
      note: "Opened 27 December 2026. Checked the credit-card protocol with BB84 states, the 1564 nm weak-pulse source at 20 kHz, detector efficiency 0.25, measured correctness 0.953 to 0.966, the 7/8 threshold, purity 93%, the 10⁴ to 10⁵ pair estimate and the absence of a quantum memory.",
    },
    {
      title: "Experimental preparation and verification of quantum money",
      url: "https://arxiv.org/pdf/1709.05882",
      publisher: "J.-Y. Guan, J. M. Arrazola, R. Amiri et al., arXiv:1709.05882; Physical Review A 97, 032338 (2018)",
      note: "Opened 27 December 2026. Full text: hidden-matching scheme of Amiri and Arrazola, 1550.12 nm pulses at mean photon number 0.25, 10 MHz, 70% detectors, overall efficiency 3.36%, up to 3.6 × 10⁶ states verified in under 350 ms, 10⁻⁷ forging target. The Heriot-Watt research portal, also opened today, gives the journal details and the 27 March 2018 date.",
    },
    {
      title: "Experimental quantum forgery of quantum optical money",
      url: "https://arxiv.org/pdf/1604.04453",
      publisher: "K. Bartkiewicz, A. Černoch, G. Chimczak, K. Lemr, A. Miranowicz and F. Nori, arXiv:1604.04453; npj Quantum Information (2017)",
      note: "Opened 27 December 2026. Full text: down-conversion source and linear-optics cloner, the 5/6 threshold, fidelities 81.9 ± 2.0% with 14.0% copied for a uniform note and 0.842 ± 0.002 with 54.9% copied for the hybrid attack, and the recommendation of distribution-dependent thresholds. The DOAJ record, also opened today, lists it in npj Quantum Information, March 2017.",
    },
  ],
};
