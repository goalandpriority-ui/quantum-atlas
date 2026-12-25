import type { DeepProfile } from "../deepTypes";

export const quantumSecretSharing: DeepProfile = {
  checkedOn: "December 25, 2026",
  sections: [
    {
      heading: "What the 1998 and 1999 papers actually proved",
      body: [
        "Two papers posted to arXiv seven months apart define the field, and they solve different problems. Hillery, Bužek and Berthiaume (arXiv June 1998, Physical Review A volume 59) start from a classical goal: a dealer, Alice, wants Bob and Charlie to share a key that neither can read alone. Their tool is the three-particle GHZ state (|000⟩ + |111⟩)/√2, measured in the eigenbases of X and Y. Their abstract adds that an eavesdropper in the quantum version necessarily introduces errors, and that GHZ states can also split the information of one qubit into two parts that are both needed to rebuild it.",
        "Cleve, Gottesman and Lo (arXiv January 1999, Physical Review Letters volume 83) start from a quantum goal: the secret is an arbitrary state, and a ((k, n)) threshold scheme must let any k of n shares reconstruct it perfectly while any k − 1 shares give no information at all. Their Theorem 2 says no such scheme exists when n ≥ 2k; their Theorem 5 says one exists whenever n < 2k, using quantum polynomial codes. The full text describes the first result as a direct consequence of no-cloning.",
        "The second paper also draws the link to error correction. In its words, every quantum secret sharing scheme is in some sense a quantum error-correcting code, though not every code is a sharing scheme. Its Theorem 3 makes one direction exact: a code of length 2k − 1 that corrects k − 1 erasures is a ((k, 2k − 1)) threshold scheme. The five-qubit code corrects two erasures, so it immediately gives ((3, 5)), and discarding shares gives ((3, 4)) and ((3, 3)).",
        "Gottesman’s follow-up, On the theory of quantum secret sharing (posted 14 October 1999), generalises from thresholds to arbitrary access structures. Its Theorem 8 says a scheme exists for an access structure if and only if the structure is monotone and satisfies the no-cloning condition that no two disjoint sets are both authorized. Its Theorem 3 says every mixed-state scheme is a pure-state scheme with one share thrown away.",
      ],
      bullets: [
        "Classical secret via GHZ (Hillery, Bužek and Berthiaume): about half of the rounds are usable; neither non-dealer alone learns the dealer’s bit; eavesdropping causes errors.",
        "Quantum threshold (Cleve, Gottesman and Lo): ((k, n)) exists if and only if n < 2k; pure-state schemes need n = 2k − 1; schemes with k ≤ n < 2k − 1 must be globally mixed.",
        "General access structures (Gottesman): exist exactly when monotone and free of disjoint authorized pairs; every important share is at least as large as the secret.",
        "Classical secrets on quantum shares (Gottesman): shares can be as small as the square root of the secret’s dimension, a factor-of-two saving in qubits over bits.",
      ],
    },
    {
      heading: "The GHZ key protocol, basis combination by basis combination",
      body: [
        "In the three-party protocol each party picks X or Y at random, so there are eight equally likely basis combinations. The table gives the expectation value of the product of the three ±1 results for the state (|000⟩ + |111⟩)/√2, computed in NumPy for this page. A value of +1 or −1 means the product is fixed, and the round can carry a key bit; a value of 0 means the product is a fair coin, and the round is discarded.",
        "The rule behind the table is that the number of Y choices must be even. The same rule holds for any number of parties: for four parties, 8 of the 16 combinations are kept, and for five, 16 of the 32, so the yield stays at one half. The four-party case matches the counting rule in the original paper, where Bob, Charlie and Diana infer Alice’s result from whether the number of minus outcomes among them is even or odd.",
      ],
      table: {
        caption: "Three-party GHZ protocol: product of outcomes for each basis choice (computed for this page in NumPy).",
        headers: ["Alice, Bob, Charlie bases", "⟨product of results⟩", "Round kept?", "Alice’s result from Bob and Charlie"],
        rows: [
          ["X X X", "+1", "Yes", "a = b × c"],
          ["X Y Y", "−1", "Yes", "a = −b × c"],
          ["Y X Y", "−1", "Yes", "a = −b × c"],
          ["Y Y X", "−1", "Yes", "a = −b × c"],
          ["X X Y", "0", "No", "None"],
          ["X Y X", "0", "No", "None"],
          ["Y X X", "0", "No", "None"],
          ["Y Y Y", "0", "No", "None"],
        ],
      },
      after: [
        "Two further numbers from the same calculation show what the players can and cannot learn. In a kept X Y Y round, the joint distribution of Alice’s and Bob’s results is 1/4 for each of the four pairs, so Bob alone has no information about Alice’s bit; only the four triples with product −1 occur, each with probability 1/4, so Bob and Charlie together know it exactly.",
        "Hillery, Bužek and Berthiaume analyse a dishonest Bob who intercepts Charlie’s particle, measures it in a guessed basis and sends on a fresh state. A NumPy simulation of that simple attack gives an error rate of exactly 0.25 in the kept rounds: when Bob’s guess matches Charlie’s later choice the correlations survive, and when it does not, Charlie’s result is random and the product is wrong half the time. This matches the 25% figure in the paper, which also notes that Alice and Charlie would see a 75% failure rate instead of the usual 50% if Bob could learn the other bases before announcing his own, and recommends that he commit to his basis first.",
        "On resources, the paper estimates that an N-bit key needs about 2N GHZ triplets on average, against 4N entangled pairs or particles for the alternative of running QKD and then classical secret sharing. For a 1,000-bit raw key that is about 2,000 triplets against about 4,000 particles, before test rounds and error correction. The comparison counts entangled objects, not cost: a GHZ triplet is far harder to make than a photon pair.",
      ],
    },
    {
      heading: "Tracing the ((2, 3)) qutrit secret through every pair of shares",
      body: [
        "Cleve, Gottesman and Lo give the encoding α|0⟩ + β|1⟩ + γ|2⟩ ↦ α(|000⟩ + |111⟩ + |222⟩) + β(|012⟩ + |120⟩ + |201⟩) + γ(|021⟩ + |102⟩ + |210⟩), with an overall factor of 1/√3 to normalise it. Each qutrit is one share. A compact way to read it is that the basis secret |j⟩ becomes the equal superposition of |a, a + j, a + 2j⟩ over a = 0, 1, 2, all arithmetic modulo 3.",
        "This page uses the secret (|0⟩ + 2|1⟩ + 2i|2⟩)/3, chosen because it has three unequal magnitudes and a complex phase, so a reconstruction that lost a phase or swapped two levels would show up. Its codeword amplitudes are 0.1925 on |000⟩, |111⟩, |222⟩, 0.3849 on |012⟩, |120⟩, |201⟩ and 0.3849i on |021⟩, |102⟩, |210⟩. The squares add to 3 × (0.0370 + 0.1481 + 0.1481) = 1.",
        "The paper gives the decoding for shares 1 and 2: add the first share’s value to the second modulo 3, then add the second to the first. Shares 2 and 3 and shares 1 and 3 are not spelled out there, so this page worked them out and checked them. For shares 2 and 3: subtract share 2 from share 3 (leaving j on share 3), then subtract the new share 3 from share 2 (leaving a). For shares 1 and 3: subtract share 1 from share 3 (leaving 2j), double share 3 modulo 3 (leaving 4j = j), then add share 3 to share 1 (leaving a + j). Every step is a permutation of basis labels, so it is unitary.",
      ],
      table: {
        caption: "Basis labels (share 1, share 2, share 3) before and after the shares-1-and-2 decoding; after decoding, share 1 equals j and shares 2 and 3 always form one of (0, 0), (2, 1), (1, 2). Computed for this page.",
        headers: ["Secret label j", "a = 0", "a = 1", "a = 2"],
        rows: [
          ["0", "(0,0,0) → (0,0,0)", "(1,1,1) → (0,2,1)", "(2,2,2) → (0,1,2)"],
          ["1", "(0,1,2) → (1,1,2)", "(1,2,0) → (1,0,0)", "(2,0,1) → (1,2,1)"],
          ["2", "(0,2,1) → (2,2,1)", "(1,0,2) → (2,1,2)", "(2,1,0) → (2,0,0)"],
        ],
      },
      code: {
        caption: "Encoding, the reduced state of share 1, and decoding from shares 1 and 2. Run on 25 December 2026 with Python 3.13, NumPy 2.5.3. Output, three lines: share 1 alone: [0.3333 0.3333 0.3333] off-diag max 0.0 / Schmidt values: [1. 0. 0.] / recovered: [ 0.3333+0.j      0.6667+0.j     -0.    +0.6667j] fidelity 1.0",
        lines: [
          "import numpy as np, itertools",
          "sec = np.array([1, 2, 2j]) / 3                 # secret qutrit (|0⟩ + 2|1⟩ + 2i|2⟩)/3",
          "enc = np.zeros((3, 3, 3), complex)",
          "for j, a in itertools.product(range(3), repeat=2):",
          "    enc[a, (a + j) % 3, (a + 2 * j) % 3] += sec[j] / np.sqrt(3)",
          "rho1 = np.einsum('abc,dbc->ad', enc, enc.conj())  # share 1 alone",
          "print('share 1 alone:', np.round(np.diag(rho1).real, 4), 'off-diag max', np.abs(rho1 - np.diag(np.diag(rho1))).max().round(12))",
          "out = np.zeros_like(enc)                        # shares 1 and 2 cooperate",
          "for s1, s2, s3 in itertools.product(range(3), repeat=3):",
          "    t2 = (s2 + s1) % 3; t1 = (s1 + t2) % 3       # add share 1 to 2, then 2 to 1",
          "    out[t1, t2, s3] += enc[s1, s2, s3]",
          "u, s, vh = np.linalg.svd(out.reshape(3, 9))",
          "rec = u[:, 0] * s[0] * np.exp(-1j * np.angle(u[0, 0]))",
          "print('Schmidt values:', np.round(s, 6))",
          "print('recovered:', np.round(rec, 4), 'fidelity', round(abs(np.vdot(sec, rec)) ** 2, 6))",
        ],
      },
      after: [
        "The Schmidt values 1, 0, 0 mean that after decoding the secret qutrit is completely untangled from the other two. The same test on the other two pairs, run in the page’s check script, also gives Schmidt values 1, 0, 0 and fidelity 1.0.",
        "The hiding property was checked separately. For each of 200 random secrets, every single-share density matrix differed from I/3 by at most 2.8 × 10⁻¹⁶, so a lone share carries no information. Each share has entropy log₂3 ≈ 1.585 bits. A pair of shares, by contrast, has a reduced state that does depend on the secret: replacing the secret by |0⟩ changes some entries of the two-share density matrix by 0.296.",
        "Throwing away share 3 turns the scheme into the ((2, 2)) scheme that the paper mentions. The two remaining shares are then in a mixed state even for a pure secret; for this secret their purity is exactly 1/3. This is the paper’s point that only n = 2k − 1 allows pure-state schemes.",
      ],
    },
    {
      heading: "Shamir’s line and the qutrit code side by side",
      body: [
        "Shamir’s 1979 note picks a prime p larger than the secret D and the number of players n, chooses the other coefficients of a degree-(k − 1) polynomial uniformly at random modulo p, and gives player i the value q(i). With k − 1 points, every candidate secret is matched by exactly one polynomial, so all are equally likely.",
        "A small instance, computed for this page: p = 7, k = 2, n = 3, secret D = 4 and random slope 3, so q(x) = 4 + 3x mod 7 and the shares are q(1) = 0, q(2) = 3, q(3) = 6. Lagrange interpolation at x = 0 from any of the three pairs returns 4. Holding only the share (1, 0), each of the seven candidate secrets D′ = 0, …, 6 is matched by one slope, namely 0, 6, 5, 4, 3, 2, 1, so the share rules nothing out.",
        "The qutrit scheme is the same geometry turned around. Its shares (a, a + j, a + 2j) are the values at x = 0, 1, 2 of the line f(x) = a + jx over the integers modulo 3, with the secret in the slope rather than the intercept. Two points fix the slope; one point fits every slope. The quantum change is that the intercept a is not drawn at random but held in an equal superposition, which is what lets the scheme carry superpositions of j without damage.",
      ],
      table: {
        caption: "Classical and quantum threshold sharing compared (sources: Shamir 1979; Cleve, Gottesman and Lo 1999; Gottesman 1999).",
        headers: ["Property", "Shamir (k, n)", "Quantum ((k, n))"],
        rows: [
          ["What can be shared", "A number modulo p", "An arbitrary unknown quantum state"],
          ["Allowed (k, n)", "Any k ≤ n", "Only n < 2k"],
          ["Share size", "No larger than the secret", "Each important share at least as large as the secret"],
          ["Randomness", "Random coefficients chosen by the dealer", "Coefficients held in superposition"],
          ["Reconstruction", "Interpolation on numbers", "Joint unitary; measuring shares one by one destroys the secret"],
          ["Adding or refreshing shares", "Possible without touching other shares (Shamir)", "Limited by no-cloning; not discussed in the sources used here"],
        ],
      },
    },
    {
      heading: "Share sizes, mixed states and which access structures exist",
      body: [
        "Cleve, Gottesman and Lo’s polynomial construction picks a prime q with max(m, s) ≤ q ≤ 2 max(m, s), where m is the number of shares and s the dimension of the secret; Bertrand’s postulate guarantees such a prime. Each share is then a q-dimensional system. The table lists the smallest prime that satisfies the lower bound for a qubit secret in the pure-state case n = 2k − 1.",
        "The polynomial construction is general but not always the smallest. For ((3, 5)), it calls for five qudits of dimension 5, about 2.32 qubits’ worth each, while the five-qubit code achieves the same threshold with one qubit per share, which is the minimum allowed by Gottesman’s bound that every important share is at least as large as the secret.",
      ],
      table: {
        caption: "Pure-state ((k, 2k − 1)) schemes for a qubit secret: smallest prime q ≥ max(n, 2) in the polynomial construction (computed for this page).",
        headers: ["k", "n = 2k − 1", "Smallest prime q", "log₂ q (qubit equivalents per share)"],
        rows: [
          ["2", "3", "3", "1.585"],
          ["3", "5", "5", "2.322"],
          ["4", "7", "7", "2.807"],
          ["5", "9", "11", "3.459"],
          ["10", "19", "19", "4.248"],
        ],
      },
      after: [
        "For classical secrets held in quantum shares, Gottesman’s Theorem 10 gives a weaker bound: each important share needs dimension at least the square root of the secret’s dimension, so a 2m-bit secret can need only m qubits per share. His example is a (2, 2) scheme built on superdense coding, where each one-qubit share carries two classical bits’ worth. Theorem 11 gives threshold schemes for a classical secret of size p² with one p-dimensional share each, when n ≤ 2k − 2, p ≥ n and p is prime.",
        "Mixed states enter whenever n < 2k − 1. Gottesman shows that any such scheme is a pure-state scheme with one extra share discarded, so ((2, 2)) is the ((2, 3)) qutrit scheme with share 3 thrown away, and ((3, 4)) is the five-qubit ((3, 5)) scheme with one share thrown away.",
      ],
    },
    {
      heading: "Graph states as a common language",
      body: [
        "Markham and Sanders (arXiv August 2008) show that graph states, the stabilizer states in which each vertex is a qubit prepared in |+⟩ and each edge is a controlled-Z, cover three families at once: classical secrets over private channels, classical secrets over insecure channels with quantum protection, and quantum secrets. The Graph State dictionary entry defines these states; here the interest is in which groups of vertices can read what.",
        "Their rules are combinatorial. A bit encoded on a vertex is readable by a set of players exactly when the set contains that vertex and all its neighbours. Parity information is readable by an even-sized set under a condition on outside neighbours. With these rules they give an (n, n) scheme from the GHZ-type graph, a (3, 4) scheme from the four-qubit ring and a (3, 5) scheme from the five-qubit ring, the last with both classical and quantum secrets. For the quantum (3, 5) case they state that any two players learn nothing and any three reconstruct.",
        "The paper’s headline claim is that this moves classical secret sharing over insecure quantum channels beyond the requirement that every player cooperate, to a simple majority of five. It also proposes embedding such protocols inside a larger graph state used for one-way quantum computing. As in the GHZ protocol, the dealer and players choose bases at random, so about 50% of rounds succeed.",
      ],
    },
    {
      heading: "What experiments have reported, and what they did not show",
      body: [
        "The numbers below are the authors’ reported values from the papers opened for this page. They are snapshots of particular laboratory setups, not records, and they measure different things, so the rate column cannot be compared across rows directly.",
      ],
      table: {
        caption: "Selected quantum secret sharing experiments (authors’ reported values).",
        headers: ["Year posted", "Group", "Resource", "Reported numbers", "Main caveat stated"],
        rows: [
          ["1999", "Tittel, Zbinden, Gisin (Geneva)", "Energy-time photon pairs plus the pump photon (pseudo-GHZ), 1310 nm", "QBER 3.9 ± 0.4%; visibility 92.2 ± 0.8%; about 16 Hz bit rate", "Laboratory only; interferometer phases varied continuously; no fibre distance tested"],
          ["2005", "Chen et al. (USTC, Heidelberg)", "Three-photon GHZ from a four-photon source", "GHZ visibility 83%; 327,579 raw bits at about 0.25 bit/s; raw QBER 12.9%, 0.35% after two parity checks (87,666 bits)", "Low multi-photon coincidence rate"],
          ["2014", "Bell, Markham, Tame et al.", "Five-qubit photonic graph state", "State fidelity 0.70 ± 0.01; about 0.25 four-fold events/s; three-player QBERs 14–18%", "QBER above the roughly 11% secure-key bound; postselected fusion"],
          ["2023", "Shen et al. (Nanjing)", "Phase-encoded weak coherent states, plug-and-play Sagnac loop", "7.51 kbps at 20 dB, 467 bps at 30 dB, 85.3 bps at 35 dB; error rates 0.09–0.30%", "1 m of fibre plus an attenuator; no Trojan-horse countermeasures"],
        ],
      },
      after: [
        "A few checks on these figures. Chen and colleagues’ 327,579 raw bits at a quarter of a bit per second correspond to about 1.31 million seconds, roughly 15.2 days of collection, consistent with their remark that the source stayed stable for a couple of weeks; the final 87,666 bits are 26.8% of the raw key. Bell and colleagues’ 0.25 four-fold events per second is about 900 per hour. Shen and colleagues map 20, 30 and 35 dB to about 100, 150 and 175 km using 0.2 dB per km.",
        "A simple noise model is a useful sanity check. If the shared state is the ideal GHZ state mixed with white noise of visibility V, the error rate in kept rounds is (1 − V)/2. For Tittel and colleagues’ V = 92.2% this gives 3.9%, the same as their measured QBER. For Chen and colleagues’ GHZ visibility of 83% it gives 8.5%, well below their raw 12.9%, so other error sources mattered there; the simple model should not be used to predict their key.",
        "None of these experiments shared a quantum secret over a network with stored shares. Bell and colleagues did reconstruct quantum secrets in the laboratory, with average three-player fidelities of 0.82 ± 0.01 and 0.81 ± 0.01, and showed single players learn almost nothing (mutual information 0.005 to 0.013), but pairs of opposite players reached mutual information 0.62 ± 0.02 in the ramp version, which is why the authors added a classical one-time-pad layer to reach a full (3, 4) threshold.",
      ],
    },
    {
      heading: "Dishonest players, open questions and how to read claims",
      body: [
        "The hardest adversary in secret sharing sits inside the group. An outside eavesdropper on a GHZ link behaves much like one on a QKD link, but a dishonest player holds a legitimate share and controls what he announces and when. The original paper already treats a Bob who intercepts Charlie’s particle, and the 2023 experiment by Shen and colleagues bases its finite-key analysis on treating one player as the eavesdropper, arguing that insider attacks leak more than outside ones. Security proofs that cover every insider strategy, every device imperfection and finite data together remain the main gap between the protocols and deployment.",
        "The second open area is scale. Every experiment opened for this page had three to five qubits or three users. Multiparty entanglement is fragile, and the Quantum Networking Fundamentals lesson explains why distribution over long fibre needs repeaters and memories that do not yet exist at network scale. Theory is moving to noisy channels: Lalou, Natur and Pereg’s preprint (arXiv:2512.22049) defines the capacity of quantum secret sharing over noisy channels, gives a regularised formula and a dephasing example for the ((2, 3)) structure, and derives the secrecy condition from reliable reconstruction.",
      ],
      bullets: [
        "Classical or quantum secret? Most experiments share a classical key; sharing an unknown quantum state is the harder task.",
        "Real fibre or attenuator? A distance quoted from decibels of loss is an equivalence, not a field trial.",
        "Raw or final key? Chen and colleagues’ raw-to-final ratio was 26.8%; a raw rate overstates the usable secret.",
        "Is the error rate below the security threshold? A demonstration above about 11% is a proof of principle, as Bell and colleagues say of theirs.",
        "Who is assumed honest? A proof against outside eavesdroppers says little about a cheating player.",
        "Compared with what? Two QKD links plus Shamir’s scheme already give information-theoretic security for a classical secret.",
      ],
    },
  ],
  refs: [
    { title: "Quantum secret sharing", url: "https://arxiv.org/pdf/quant-ph/9806063", publisher: "M. Hillery, V. Bužek, A. Berthiaume, arXiv:quant-ph/9806063 (Phys. Rev. A 59, DOI 10.1103/PhysRevA.59.1829)", note: "Opened 25 December 2026. Abstract page and full text. Checked the GHZ state and x and y eigenbases, that about half of the triplets are usable, that Bob and Charlie can find Alice’s result only together, the dishonest-Bob attack with 25% errors and the 75% versus 50% figure, the 2N versus 4N resource estimate, the one-qubit splitting with one GHZ triplet, the four-party extension, and the arXiv dates 18 June and 1 December 1998." },
    { title: "How to share a quantum secret", url: "https://arxiv.org/pdf/quant-ph/9901025", publisher: "R. Cleve, D. Gottesman, H.-K. Lo, arXiv:quant-ph/9901025 (Phys. Rev. Lett. 83, DOI 10.1103/PhysRevLett.83.648)", note: "Opened 25 December 2026. Abstract page and full text. Checked the ((k, n)) definition, Theorem 2 (no scheme for n ≥ 2k) and Theorem 5 (existence for n < 2k), the ((2, 3)) qutrit encoding and the shares-1-and-2 decoding, the statement that each share is totally mixed, Theorem 3 on erasure codes, the five-qubit ((3, 5)) example, the prime q with max(m, s) ≤ q ≤ 2 max(m, s), the mixed-state result for k ≤ n < 2k − 1, and the submission date 12 January 1999." },
    { title: "On the theory of quantum secret sharing", url: "https://arxiv.org/pdf/quant-ph/9910067", publisher: "D. Gottesman, arXiv:quant-ph/9910067 (Phys. Rev. A 61, 042311, DOI 10.1103/PhysRevA.61.042311)", note: "Opened 25 December 2026. Abstract page and full text. Checked Theorem 3 (mixed schemes are pure schemes with a share discarded), Theorem 4 (important shares at least as large as the secret), Theorem 8 (existence iff monotone and no-cloning), Theorems 10 and 11 on classical secrets with quantum shares, the superdense-coding (2, 2) example, and the date 14 October 1999." },
    { title: "Graph states for quantum secret sharing", url: "https://arxiv.org/pdf/0808.1532", publisher: "D. Markham, B. C. Sanders, arXiv:0808.1532", note: "Opened 25 December 2026. Abstract page and full text. Checked the three classes CC, CQ and QQ, the (n, n), (3, 4) and (3, 5) graph examples, the rule that a vertex’s bit is readable by a set containing it and all its neighbours, the majority-of-five claim, embedded protocols for one-way computing, the roughly 50% success of rounds, and the arXiv dates from August 2008." },
    { title: "Quantum secret sharing using pseudo-GHZ states", url: "https://arxiv.org/pdf/quant-ph/9912035", publisher: "W. Tittel, H. Zbinden, N. Gisin, arXiv:quant-ph/9912035 (University of Geneva)", note: "Opened 25 December 2026. Abstract page and full text. Checked the energy-time pseudo-GHZ scheme with the pump photon as third particle, 655 nm pump and 1310 nm pairs, mean QBER 3.9 ± 0.4%, mean visibility 92.2 ± 0.8%, about 16 Hz bit rate, the laboratory-only setup and the stated need for phase stabilisation; submitted 8 December 1999." },
    { title: "Experimental quantum secret sharing and third-man quantum cryptography", url: "https://arxiv.org/pdf/quant-ph/0502131", publisher: "Y.-A. Chen et al., arXiv:quant-ph/0502131 (DOI 10.1103/PhysRevLett.95.200502)", note: "Opened 25 December 2026. Abstract page and full text. Checked the three-photon GHZ state from a four-photon source, 83% visibility, about 2 four-fold coincidences per second, 327,579 raw bits at about a quarter bit per second, raw QBER 12.9%, 117,616 and 87,666 bits after parity checks with QBER 2.2% and 0.35%, and the kept basis combinations xxx, xyy, yxy, yyx." },
    { title: "Experimental demonstration of graph-state quantum secret sharing", url: "https://arxiv.org/pdf/1411.5827", publisher: "B. A. Bell et al., arXiv:1411.5827 (Nature Communications 5, 5480, 2014, DOI 10.1038/ncomms6480)", note: "Opened 25 December 2026. Full text, and the DOI page for journal, volume, article number and year. Checked the five-qubit graph state with fidelity 0.70 ± 0.01, about 0.25 four-fold events per second, triplet QBERs of 14–18% against the roughly 11% bound, single-player mutual information 0.005–0.013, pair information 0.29 and 0.62, three-player fidelities 0.82 and 0.81, and the hybrid (3, 4) threshold with a quantum one-time pad." },
    { title: "Experimental quantum secret sharing based on phase encoding of coherent states", url: "https://arxiv.org/pdf/2303.14622", publisher: "A. Shen et al. (Nanjing University), arXiv:2303.14622", note: "Opened 25 December 2026. Full text. Checked three users with phase-encoded weak coherent states, the plug-and-play Sagnac setup at 100 MHz, 1 m fibre plus a variable attenuator, rates of 7.51 kbps, 467 bps and 85.3 bps at 20, 30 and 35 dB, the mapping to about 100, 150 and 175 km, error rates of 0.09–0.30%, finite-key analysis with Bob as the eavesdropper, and the missing Trojan-horse countermeasures." },
    { title: "How to Share a Secret", url: "https://cs.tau.ac.il/~bchor/Shamir.html", publisher: "A. Shamir, Communications of the ACM 22(11), November 1979 (copy hosted at Tel Aviv University)", note: "Opened 25 December 2026. Checked the (k, n) threshold definition, the polynomial construction with D as the constant term and D_i = q(i), arithmetic modulo a prime p larger than D and n, the argument that k − 1 pieces leave all values of D equally likely, that pieces are no larger than the data, and the notes on adding and refreshing pieces." },
    { title: "Quantum Secret Sharing Rates", url: "https://arxiv.org/pdf/2512.22049", publisher: "G. Lalou, H. Natur, U. Pereg, arXiv:2512.22049", note: "Opened 25 December 2026. Full text. Checked the definition of the quantum secret sharing capacity via a regularised coherent-information formula, the feasibility condition 2t > K for threshold schemes, the dephasing example for the ((2, 3)) access structure, secrecy derived from reliable reconstruction via no-cloning, and its summary of the Hillery–Bužek–Berthiaume and Cleve–Gottesman–Lo papers." },
  ],
};
