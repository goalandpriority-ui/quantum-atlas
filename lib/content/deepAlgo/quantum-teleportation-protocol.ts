import type { DeepProfile } from "../deepTypes";

export const quantumTeleportationProtocol: DeepProfile = {
  checkedOn: "December 23, 2026",
  sections: [
    {
      heading: "What the 1993 paper by Bennett and five co-authors established",
      body: [
        "The paper “Teleporting an unknown quantum state via dual classical and Einstein-Podolsky-Rosen channels” appeared in Physical Review Letters volume 70, in the issue of 29 March 1993, after being received on 2 December 1992. Its six authors, Charles H. Bennett, Gilles Brassard, Claude Crépeau, Richard Jozsa, Asher Peres and William K. Wootters, set out a scheme and a set of claims that later work has kept almost unchanged.",
        "In their version Alice and Bob share the singlet state, and Alice measures her unknown particle together with her half of the pair in the Bell operator basis. The paper stresses that the four outcomes each occur with probability 1/4 regardless of the unknown state, so the outcome is purely classical information that can be copied, stored and sent at will without revealing anything about the state. For the singlet outcome Bob already holds the state; for the other three he applies a 180° rotation about the z, x or y axis. Modern texts usually start from |Φ⁺⟩ instead of the singlet, which only relabels which outcome needs which Pauli gate.",
      ],
      bullets: [
        "Destruction of the original: Alice’s particle is left without a trace of the state, which the paper notes is required by the no-cloning theorem.",
        "Minimum classical capacity: the paper argues that accurate teleportation through a classical channel of any lesser capacity than two bits would let Bob receive superluminal messages.",
        "Higher dimensions: with maximally entangled N-state pairs and a basis of N² joint states, an N-state particle needs a classical channel of 2log₂N bits.",
        "Mixed and entangled inputs: the scheme works for mixed inputs and for particles entangled with other systems, which is the basis of entanglement swapping.",
        "Imperfect pairs: the paper states that less entangled pairs reduce the fidelity of teleportation; the exact relation came six years later from the Horodeckis.",
      ],
      after: [
        "What the paper did not provide is an experiment or a noise analysis. Everything numerical on this page, from the fidelity line to the swapping chain, is either a later paper’s result or a QuantumAtlas calculation, and is labelled as such.",
      ],
    },
    {
      heading: "Teleporting 0.8|0⟩ + 0.6e^(iπ/3)|1⟩ through an amplitude-damped pair, outcome by outcome",
      body: [
        "This worked example was chosen to differ from the site’s other pages: the lesson teleports 0.28|0⟩ + 0.96i|1⟩ through a perfect pair and studies Werner pairs, the dictionary entry uses a Werner pair of fidelity 0.925, and the lab guide uses θ = 70°, φ = 40°. Here the input has both a real and an imaginary part in b and a nonzero z-component, and the noise is not white: it is amplitude damping, the decay of |1⟩ towards |0⟩ that models photon loss in some encodings and energy relaxation in matter qubits.",
        "Input: a = 0.8 and b = 0.6e^(iπ/3) = 0.3 + 0.5196i, so |a|² + |b|² = 0.64 + 0.36 = 1. The Bloch vector is n = (2 Re(a*b), 2 Im(a*b), |a|² − |b|²) = (0.48, 0.8314, 0.28).",
        "Resource: start from |Φ⁺⟩ and send Bob’s qubit through amplitude damping with γ = 0.3, whose Kraus operators are diag(1, √0.7) and √0.3|0⟩⟨1|. In the basis |00⟩, |01⟩, |10⟩, |11⟩ the pair has diagonal (0.5, 0, 0.15, 0.35) and coherence ⟨00|ρ|11⟩ = √0.7/2 = 0.4183. Its overlap with |Φ⁺⟩ is (1 + √0.7)²/4 = 0.8433.",
        "Bell measurement: Alice applies CNOT from her input qubit C to her half A, a Hadamard on C, and reads (m1, m2). Because her own reduced state of the pair is still I/2, each outcome has probability exactly 0.25 for this input and for every other one. The table follows Bob’s qubit through each branch.",
      ],
      table: {
        caption: "QuantumAtlas calculation (NumPy 2.5.3, density matrices, qubit order C, A, B). Bloch vectors are Bob’s before and after his correction; fidelity is ⟨ψ|ρ_Bob|ψ⟩ after correction. The input Bloch vector is (0.48, 0.8314, 0.28).",
        headers: ["Bits (m1, m2)", "Bell state", "Probability", "Correction", "Bob before correction", "Bob after correction", "Fidelity"],
        rows: [
          ["(0, 0)", "Φ⁺", "0.25", "none", "(0.4016, 0.6956, 0.496)", "(0.4016, 0.6956, 0.496)", "0.95497"],
          ["(0, 1)", "Ψ⁺", "0.25", "X", "(0.4016, −0.6956, 0.104)", "(0.4016, 0.6956, −0.104)", "0.87097"],
          ["(1, 0)", "Φ⁻", "0.25", "Z", "(−0.4016, −0.6956, 0.496)", "(0.4016, 0.6956, 0.496)", "0.95497"],
          ["(1, 1)", "Ψ⁻", "0.25", "X then Z", "(−0.4016, 0.6956, 0.104)", "(0.4016, 0.6956, −0.104)", "0.87097"],
          ["Average", "", "1.00", "", "", "(0.4016, 0.6956, 0.196)", "0.91297"],
        ],
      },
      code: {
        caption: "The four branches in NumPy. Run on 23 December 2026 with Python 3.13, NumPy 2.5.3. Output: Phi+ p=0.2500 fidelity=0.95497; Psi+ p=0.2500 fidelity=0.87097; Phi- p=0.2500 fidelity=0.95497; Psi- p=0.2500 fidelity=0.87097.",
        lines: [
          "import numpy as np",
          "X = np.array([[0, 1], [1, 0]]); Z = np.diag([1, -1]); H = np.array([[1, 1], [1, -1]]) / 2**0.5",
          "g = 0.3                                    # amplitude damping on Bob's half",
          "K = [np.diag([1, (1 - g)**0.5]), np.array([[0, g**0.5], [0, 0]])]",
          "phi = np.array([1, 0, 0, 1]) / 2**0.5",
          "pair = sum(np.kron(np.eye(2), k) @ np.outer(phi, phi) @ np.kron(np.eye(2), k).T for k in K)",
          "psi = np.array([0.8, 0.6 * np.exp(1j * np.pi / 3)])",
          "rho = np.kron(np.outer(psi, psi.conj()), pair)          # qubits C, A, B",
          "CX = np.eye(8)[[0, 1, 2, 3, 6, 7, 4, 5]]                # CNOT C -> A",
          "U = np.kron(H, np.eye(4)) @ CX",
          "rho = U @ rho @ U.conj().T",
          "names = {(0, 0): 'Phi+', (0, 1): 'Psi+', (1, 0): 'Phi-', (1, 1): 'Psi-'}",
          "for (m1, m2), name in names.items():",
          "    i = 4 * m1 + 2 * m2",
          "    bob = rho[i:i + 2, i:i + 2]                          # Bob's block for this outcome",
          "    p = np.trace(bob).real",
          "    C = np.linalg.matrix_power(Z, m1) @ np.linalg.matrix_power(X, m2)",
          "    out = C @ (bob / p) @ C.T",
          "    print(name, 'p=%.4f' % p, 'fidelity=%.5f' % (psi.conj() @ out @ psi).real)",
        ],
      },
      after: [
        "Two things stand out. First, the corrections are exactly the ones a perfect pair needs; noise does not change which gate Bob applies. Second, the outcomes are equally likely but not equally good: in the Φ branches the damping pulls Bob’s z-component up from 0.28 to 0.496, while in the Ψ branches the X correction turns the same pull into a push down to −0.104. Bob, who knows the outcome, could in principle tell which branch gave him the better copy, although he cannot tell how good it is without knowing |ψ⟩.",
        "As a sanity check, the same script with γ = 0 returns fidelity 1 in all four branches, and averaging Bob’s state over the outcomes without applying any correction gives diag(0.65, 0.35) for |0⟩, for |1⟩ and for this input alike: the state Bob holds before the bits arrive is independent of what Alice sent.",
      ],
    },
    {
      heading: "Closed-form fidelities for a damped pair, and why the average hides a spread",
      body: [
        "The branch results have a simple form. In the Φ branches Bob receives the input with damping applied: the Bloch vector becomes (√(1 − γ) n_x, √(1 − γ) n_y, γ + (1 − γ) n_z). In the Ψ branches the X before and after the damping reverses the direction of decay, giving z-component (1 − γ) n_z − γ. Because the fidelity of a pure input with a qubit state of Bloch vector r is (1 + n·r)/2, the two branch fidelities are F_Φ = [1 + √(1 − γ)(n_x² + n_y²) + n_z(γ + (1 − γ)n_z)]/2 and F_Ψ = [1 + √(1 − γ)(n_x² + n_y²) + n_z((1 − γ)n_z − γ)]/2. For the worked input these give 0.95497 and 0.87097, matching the simulation.",
        "Averaging the two cancels the ±γn_z terms. The deterministic protocol therefore acts on Bob’s Bloch vector as the diagonal map diag(√(1 − γ), √(1 − γ), 1 − γ) with no shift: for γ = 0.3 that is diag(0.8367, 0.8367, 0.7), a Pauli channel. The input-dependent fidelity is [1 + √(1 − γ)(1 − n_z²) + (1 − γ)n_z²]/2: 1 − γ/2 at the poles and (1 + √(1 − γ))/2 on the equator. Averaged over the sphere it equals (2F + 1)/3 with F = (1 + √(1 − γ))²/4, the Horodecki relation; the six-state average and a 4,000-state random average (0.8960) both confirmed 0.8956 for γ = 0.3.",
      ],
      table: {
        caption: "QuantumAtlas calculation: Bell pair with amplitude damping γ on Bob’s half, standard protocol, perfect gates and bits. Concurrence √(1 − γ) measures the pair’s entanglement; the last column is the worked input 0.8|0⟩ + 0.6e^(iπ/3)|1⟩.",
        headers: ["γ", "Overlap F with Φ⁺", "Concurrence", "Average fidelity (2F + 1)/3", "Poles (|0⟩, |1⟩)", "Equator", "Worked input"],
        rows: [
          ["0", "1.0000", "1.0000", "1.0000", "1.0000", "1.0000", "1.0000"],
          ["0.1", "0.9493", "0.9487", "0.9662", "0.9500", "0.9743", "0.9724"],
          ["0.3", "0.8433", "0.8367", "0.8956", "0.8500", "0.9183", "0.9130"],
          ["0.5", "0.7286", "0.7071", "0.8190", "0.7500", "0.8536", "0.8454"],
          ["0.7", "0.5989", "0.5477", "0.7326", "0.6500", "0.7739", "0.7642"],
          ["0.8284", "0.5000", "0.4142", "0.6667", "0.5858", "0.7071", "0.6976"],
          ["0.9", "0.4331", "0.3162", "0.6221", "0.5500", "0.6581", "0.6496"],
        ],
      },
      after: [
        "The crossing with the classical limit sits at √(1 − γ) = √2 − 1, that is γ = 1 − (√2 − 1)² = 0.8284. Beyond it the average falls below 2/3 although the concurrence is still 0.41 or more and the partial transpose of the γ = 0.9 pair still has a negative eigenvalue (−0.05). Individual inputs also spread around the average: at γ = 0.8284, where the average is exactly 2/3, equator states still arrive with 0.7071 while |0⟩ and |1⟩ get only 0.5858. A single test state can therefore mislead, and a claim of teleportation must rest on an average over inputs that covers the sphere, such as the six states ±X, ±Y, ±Z.",
      ],
    },
    {
      heading: "Entangled but below 2/3: rescuing a heavily damped pair with local noise",
      body: [
        "Horodecki, Horodecki and Horodecki showed that the best teleportation fidelity a shared state can give is f_max = (F_max d + 1)/(d + 1), their equation (30), where F_max is the largest overlap with a maximally entangled state that Alice and Bob can reach by trace-preserving local operations and classical communication. So the overlap of the raw pair is not the end of the story: local processing that throws away no runs may raise it.",
        "Badziąg, Horodecki, Horodecki and Horodecki then showed a surprising instance: for some two-qubit states, letting one qubit suffer amplitude damping, with nobody measuring or acting, increases the fully entangled fraction above 1/2, so the state becomes useful for teleportation. Their paper works with a family of states written in a canonical form; the example below applies the same idea to this page’s pair and is a QuantumAtlas calculation.",
        "Take the pair damped with γ on Bob’s side and add damping of strength g on Alice’s side. Writing s = √(1 − g), the overlap with Φ⁺ becomes [(1 + γ)/2 − s²(2γ − 1)/2 + s√(1 − γ)]/2. For γ above 3/4 the maximum lies inside the allowed range at s = √(1 − γ)/(2γ − 1), that is g = 1 − (1 − γ)/(2γ − 1)², and its value is γ²/(2(2γ − 1)). That exceeds 1/2 whenever γ < 1, because γ² − (2γ − 1) = (1 − γ)². A grid search over g in steps of 0.00001 reproduced the formula for each row below.",
      ],
      table: {
        caption: "QuantumAtlas calculation: Bob-side damping γ, then Alice-side damping g chosen to maximise the overlap with Φ⁺. Optimised only within this one-parameter family; other local operations may do better.",
        headers: ["γ (Bob)", "Overlap before", "Average before", "Best g (Alice)", "Overlap after", "Average after"],
        rows: [
          ["0.75", "0.5625", "0.7083", "0 (no gain)", "0.56250", "0.70833"],
          ["0.80", "0.5236", "0.6824", "0.4444", "0.53333", "0.68889"],
          ["0.8284", "0.5000", "0.6667", "0.6023", "0.52241", "0.68161"],
          ["0.85", "0.4811", "0.6541", "0.6939", "0.51607", "0.67738"],
          ["0.90", "0.4331", "0.6221", "0.8438", "0.50625", "0.67083"],
          ["0.95", "0.3743", "0.5829", "0.9383", "0.50139", "0.66759"],
          ["0.99", "0.3025", "0.5350", "0.9896", "0.50005", "0.66670"],
        ],
      },
      after: [
        "Why does added noise help? The damped pair keeps weight 1/2 on |00⟩ but has lost weight from |11⟩ to |10⟩: a term γ/2 in which Alice’s qubit is still 1 while Bob’s has decayed to 0, which counts nothing towards Φ⁺. Damping Alice’s side moves part of that misplaced |10⟩ weight to |00⟩, where it counts towards the overlap with Φ⁺, at the price of some coherence. The gain is small, 0.04 to 0.05 in average fidelity near the crossing, and for γ close to 1 the rescued average only just clears 2/3. It is a statement about which states are useful, not a practical repair method; real systems would distil or filter instead.",
      ],
    },
    {
      heading: "The 2/3 benchmark, its d-level form and the no-signalling check",
      body: [
        "Every teleportation experiment is judged against the best average fidelity that a strategy without entanglement can reach. The Horodecki paper derives it as 2/(d + 1) for a d-level system by noting that separable states have fully entangled fraction at most 1/d and putting that into f = (Fd + 1)/(d + 1). For a qubit this is 2/3. The Quantum Teleportation lesson derives the 2/3 directly from a measure-and-prepare strategy; the table here extends the numbers to larger systems.",
      ],
      table: {
        caption: "Classical bits per teleported system (2log₂d, from the 1993 paper) and the entanglement-free fidelity bound 2/(d + 1) (Horodecki et al.). Values computed for this page.",
        headers: ["System dimension d", "Classical bits needed", "Classical fidelity bound", "Pair overlap needed to beat it"],
        rows: [
          ["2 (qubit)", "2", "0.6667", "above 1/2"],
          ["3 (qutrit)", "3.17", "0.5000", "above 1/3"],
          ["4 (two qubits)", "4", "0.4000", "above 1/4"],
          ["8 (three qubits)", "6", "0.2222", "above 1/8"],
        ],
      },
      after: [
        "The other benchmark is 1/2: what Bob gets for a qubit if he ignores Alice’s bits or guesses. Three experiments reviewed here tested it by switching off the correction. Riebe and colleagues report 49.6% when the reconstruction step was omitted, Pfaff and colleagues 0.50 ± 0.03 without feed-forward, and Hermans and colleagues 0.501 ± 0.007. These are the measured form of the no-signalling argument: before the classical message, Bob’s state is the same for every input, and in this page’s damped example it is diag(0.65, 0.35) whatever Alice sends.",
        "A reported fidelity is only as convincing as its error bar. Computed here from the published values, the margin above 2/3 is 3.4 standard deviations for Delft 2014 (0.77 ± 0.03), 3.2 for Delft 2022 (0.702 ± 0.011) and 13.3 for Micius (0.80 ± 0.01). For the Innsbruck ion result, with 4 input states and 300 runs each, a binomial estimate gives a standard error near 0.0125 and a margin near 6.7; that estimate is this page’s, not the authors’.",
      ],
    },
    {
      heading: "A chain of entanglement swaps built from damped links",
      body: [
        "Entanglement swapping is teleportation applied to one half of a pair: a middle node makes a Bell measurement on its two qubits, sends two bits, and the outer nodes end up sharing a pair. Repeating it along a line of links extends entanglement, and the end-to-end pair can then teleport a qubit. The networking lesson and the swapping dictionary entry follow Werner links, whose white-noise parameter simply multiplies at each swap. Here every link is instead a Bell pair with amplitude damping on one side, and each swap is a full density-matrix simulation with ideal Bell measurements and Pauli corrections, averaged over the four outcomes.",
        "The comparison column is a Werner chain whose links have the same overlap with Φ⁺ as the damped link, so both chains start from the same number. The code first checked that swapping two Werner pairs with parameters 0.9 and 0.8 gives exactly the Werner pair with 0.72, and that swapping two perfect pairs gives overlap 1.",
      ],
      table: {
        caption: "QuantumAtlas calculation (NumPy 2.5.3). Links: Φ⁺ with amplitude damping γ = 0.1 on one qubit (overlap 0.9493, Werner parameter 0.9325 for the comparison). n links need n − 1 swaps. Teleportation average is (2F + 1)/3 through the end-to-end pair, assuming perfect gates.",
        headers: ["Links n", "Damped chain: overlap F", "Damped chain: teleport average", "Werner chain: overlap F", "Werner chain: teleport average"],
        rows: [
          ["1", "0.9493", "0.9662", "0.9493", "0.9662"],
          ["2", "0.9025", "0.9350", "0.9021", "0.9347"],
          ["4", "0.8190", "0.8793", "0.8170", "0.8780"],
          ["6", "0.7474", "0.8316", "0.7430", "0.8287"],
          ["8", "0.6857", "0.7904", "0.6786", "0.7858"],
          ["12", "0.5863", "0.7242", "0.5740", "0.7160"],
          ["16", "0.5116", "0.6744", "0.4950", "0.6633"],
          ["20", "0.4547", "0.6365", "0.4352", "0.6235"],
        ],
      },
      after: [
        "The damped chain loses overlap a little more slowly than the Werner chain with the same starting point: the overlap first falls to 1/2 or below at 17 links for the damped chain and at 16 for the Werner chain. With γ = 0.05 links (overlap 0.9748) the crossing moves out to 35 and 33 links. Both chains are still entangled at 12 links (the partial transpose has a negative eigenvalue), but by 17 links the standard protocol through them is no better than measuring and sending. This is why repeater designs interleave swapping with entanglement distillation or full error correction instead of relying on raw links.",
        "The model is generous: swaps are perfect and memories do not decay while links wait. Real chains also lose fidelity at every Bell measurement and in storage, and Hermans and colleagues report an estimated 0.61 for their single swapped link, well below the 0.90 that this idealised table gives for two links.",
      ],
    },
    {
      heading: "Hardware record: what each experiment reported and what it did and did not show",
      body: [
        "The table lists experiments whose papers were opened for this page, with the values the authors report. Distances, fidelities and rates are the authors’ numbers; the last column is this page’s reading of the method. The first Innsbruck photon experiment reported polarisation visibilities rather than a fidelity: 0.57 to 0.66 for five test polarisations with three-fold coincidences after background subtraction, and 70% ± 3% from four-fold coincidences without subtraction, which the authors describe as the degree of polarisation of the teleported photon. If the output is modelled as that fraction of the target state plus white noise, a visibility V corresponds to fidelity (1 + V)/2, so 0.70 would correspond to 0.85; that conversion is an inference made here, not a figure from the paper.",
      ],
      table: {
        caption: "Reported values from the papers listed in the references. ‘Deterministic’ means every run counts and Bob’s correction is applied in real time.",
        headers: ["Year", "Group (first author)", "Platform and distance", "Reported fidelity", "Deterministic?", "What it showed"],
        rows: [
          ["1997", "Innsbruck (Bouwmeester)", "Photon polarisation, table-top", "Visibilities 0.57 to 0.66; four-fold 70% ± 3%", "No: only Ψ⁻ identified, 25% of cases", "Quantum state transfer of a single photon, post-selected"],
          ["2004", "Innsbruck (Riebe)", "Three ⁴⁰Ca⁺ ions in one trap", "75% (states: 76, 74, 73, 75%)", "Yes, conditional rotations, under 2 ms", "Deterministic transfer between matter qubits"],
          ["2004", "NIST (Barrett)", "⁹Be⁺ ions, segmented trap", "78% average", "Yes (unconditional)", "Deterministic transfer with individual addressing"],
          ["2014", "Delft (Pfaff)", "NV centres in diamond, 3 m apart", "0.77 ± 0.03", "Yes, every attempt, 300 µs to feed-forward", "Unconditional transfer between distant solid-state nodes"],
          ["2017", "USTC (Ren)", "Photons, Ngari to Micius, 500 to 1,400 km", "0.80 ± 0.01 (911 counts, 32 orbits)", "No: phase correction in post-processing", "Distance: uplink losses of 41 to 52 dB"],
          ["2022", "Delft (Hermans)", "Three NV nodes, swapped link, ¹³C memory", "0.702 ± 0.011 at 1/(117 s); 0.688 ± 0.010 unconditional", "Conditional protocol; an unconditional variant also reported", "Teleportation between non-neighbouring nodes"],
        ],
      },
      after: [
        "Read together, the record says three things. Quantum state transfer above the classical limit is solidly established on photons, ions and spins. Deterministic operation with real-time correction exists in matter systems, but at rates set by entanglement generation: Pfaff and colleagues report one entangled pair per 250 seconds and about 10⁻⁷ success probability per attempt. And no experiment in this table reports the 0.99 or better that a teleportation channel would need to carry error-corrected data without becoming the weakest step. Pfaff and colleagues report about 0.86 after correcting for errors in preparing the source state, which shows how much of the gap lies outside the pair itself.",
        "This list is a snapshot of the papers opened for this page, not a complete survey; other groups have teleported continuous-variable states, superconducting qubits and multi-level systems.",
      ],
    },
    {
      heading: "Gate teleportation: from moving states to applying gates",
      body: [
        "Gottesman and Chuang’s 1999 paper, “Quantum teleportation is a universal computational primitive”, turned the protocol into a way of computing. If the shared resource is (I ⊗ U)|Φ⁺⟩ instead of |Φ⁺⟩, teleporting |ψ⟩ through it delivers U|ψ⟩, except that Bob’s leftover Pauli error R becomes U R U†. The resource state does not depend on |ψ⟩, so it can be prepared offline, checked, and only then consumed.",
        "The method works well exactly when U R U† is easy to remove. For a Clifford gate such as CNOT, conjugating a Pauli gives another Pauli product; the paper’s example is CNOT (X ⊗ I) = (X ⊗ X) CNOT. CNOT itself can be teleported through a four-qubit state built from two Bell pairs. The paper defines a hierarchy: C₁ is the Pauli group, C₂ the Clifford group, and C₃ the gates that map Paulis into C₂ under conjugation, which includes the Toffoli gate, the π/8 gate and the controlled-phase gate. Teleporting a C₃ gate leaves a Clifford correction, which a fault-tolerant code can apply directly.",
      ],
      bullets: [
        "Fault tolerance: the paper gives direct constructions for an infinite class of fault-tolerant gates, with the resource states prepared fault-tolerantly before use. Magic-state injection for the T gate is a direct descendant, and it is the example the dictionary’s gate-teleportation entry works through.",
        "Hardware economy: the paper concludes that a quantum computer could be built from single-qubit operations, Bell measurements and GHZ states, which the authors note suggests a design built largely from linear optics once GHZ states are available.",
        "Measurement-based computing: driving a computation by single-qubit measurements on a large entangled cluster can be read as a long chain of small gate teleportations; the Measurement-Based Quantum Computing lesson works through it.",
        "Modules: two processors that share Bell pairs can apply a CNOT across the gap by gate teleportation, consuming pairs and classical bits instead of a physical link.",
      ],
    },
    {
      heading: "Open problems and how to read a teleportation headline",
      body: [
        "The protocol is complete; the open questions are about resources. How fast can high-fidelity pairs be made and stored over long links? Can a repeater chain with distillation or error correction beat direct transmission at useful rates? How cheaply can logical Bell pairs be shared between error-corrected modules? None of these has a demonstrated answer at scale in the papers reviewed here.",
        "News about teleportation tends to blur state transfer, distance and usefulness. These questions sort most claims.",
      ],
      bullets: [
        "What was teleported: a single qubit state, a gate, or entanglement (swapping)? These are different results.",
        "Is the fidelity an average over inputs that cover the Bloch sphere, and how far is it above 2/3 in standard deviations? One good test state proves little, as the damped-pair table shows.",
        "Was Bob’s correction applied in real time, or in data analysis? Post-processing shows the physics but not a usable channel.",
        "What fraction of runs counted? A partial Bell analyser or heralding that discards most attempts should be stated next to the fidelity.",
        "What was the rate? Events per second or per hour matter as much as distance for any network use.",
        "Does the distance refer to the pair’s separation or to the classical link? The quantum state never crossed the gap; the pair did, earlier.",
        "Any phrase suggesting faster-than-light transfer or object transport is wrong: the result arrives with the classical bits and only a state moves.",
      ],
    },
  ],
  refs: [
    { title: "Teleporting an Unknown Quantum State via Dual Classical and Einstein-Podolsky-Rosen Channels", url: "https://people.disim.univaq.it/~serva/teaching/Bennet.1993.pdf", publisher: "C. H. Bennett, G. Brassard, C. Crépeau, R. Jozsa, A. Peres, W. K. Wootters, Physical Review Letters 70, 1895 (1993); copy on a University of L’Aquila course page", note: "Opened 23 December 2026. Checked the authors, the received date (2 December 1992) and issue date (29 March 1993), the Bell operator basis measurement with outcomes of probability 1/4 independent of the state, the 180° rotations about z, x and y, the no-cloning remark, the superluminal argument for two bits, the 2log₂N bits for N-state particles, and the remarks on mixed inputs and less entangled pairs." },
    { title: "Experimental quantum teleportation (full text)", url: "https://arxiv.org/pdf/1901.11004", publisher: "D. Bouwmeester, J.-W. Pan, K. Mattle, M. Eibl, H. Weinfurter, A. Zeilinger (Innsbruck); arXiv:1901.11004, posted 2019, text dated 11 December 1997", note: "Opened 23 December 2026. Checked the type-II down-conversion source at 788 nm, the analyser that identifies only Ψ⁻ (success in 25% of cases), the Table I visibilities 0.63, 0.64, 0.66, 0.61 and 0.57 for five polarisations, and the four-fold visibility 70% ± 3% described as the degree of polarisation." },
    { title: "General teleportation channel, singlet fraction and quasi-distillation (full text)", url: "https://arxiv.org/pdf/quant-ph/9807091", publisher: "M. Horodecki, P. Horodecki, R. Horodecki, arXiv:quant-ph/9807091 (1998, revised 1999)", note: "Opened 23 December 2026. Checked the abstract and full text: f = (Fd + 1)/(d + 1) in equations (16), (29) and (30), the definition of F_max over trace-preserving local operations, the classical bound 2/(d + 1) from the 1/d bound for separable states, and the statement that bound entangled states do no better than classical." },
    { title: "Local environment can enhance fidelity of quantum teleportation (full text)", url: "https://arxiv.org/pdf/quant-ph/9912098", publisher: "P. Badziąg, M. Horodecki, P. Horodecki, R. Horodecki, arXiv:quant-ph/9912098", note: "Opened 23 December 2026. Checked the main claim that local amplitude damping on one qubit can raise the fully entangled fraction of some states above 1/2, the Kraus operators of the damping map, the relation F = (2f + 1)/3, and that the paper’s example family is given in a canonical form, not the pair used on this page." },
    { title: "Deterministic quantum teleportation with atoms", url: "https://quantumoptics.at/publications/papers/nature04_riebe.pdf", publisher: "M. Riebe et al. (Innsbruck), Nature 429, 734 (2004); copy on the Innsbruck quantum optics group site", note: "Opened 23 December 2026. Checked three ⁴⁰Ca⁺ ions in a linear Paul trap, measured fidelity 75% with per-state values 76, 74, 73 and 75%, four test states with 300 runs each, the 66.7% classical line, 49.6% without the reconstruction step, conditional rotations, and under 2 ms for teleportation." },
    { title: "Deterministic quantum teleportation of atomic qubits", url: "https://ideas.repec.org/a/nat/nature/v429y2004i6993d10.1038_nature02608.html", publisher: "M. D. Barrett et al. (NIST), Nature 429, 737–739 (2004); abstract record on RePEc", note: "Opened 23 December 2026. Abstract only: unconditional teleportation of ⁹Be⁺ ion qubits in a segmented trap with individual addressing, average fidelity 78 per cent, stated to exceed any protocol without entanglement." },
    { title: "Unconditional quantum teleportation between distant solid-state qubits (full text)", url: "https://arxiv.org/pdf/1404.4369", publisher: "W. Pfaff, B. Hensen, H. Bernien et al., R. Hanson (Delft), arXiv:1404.4369", note: "Opened 23 December 2026. Checked NV centres 3 m apart with a nitrogen-14 nuclear spin as source, fidelity 0.77 ± 0.03 (about 0.86 corrected for source preparation), deterministic Bell measurement with real-time feed-forward, Bell-measurement fidelity 0.89 ± 0.02, remote-pair fidelity 0.87, entanglement rate 1/250 per second, 300 µs to feed-forward, and 0.50 ± 0.03 without feed-forward." },
    { title: "Ground-to-satellite quantum teleportation (full text)", url: "https://arxiv.org/pdf/1707.00934", publisher: "J.-G. Ren et al., J.-W. Pan (USTC), arXiv:1707.00934 (2017)", note: "Opened 23 December 2026. Checked the abstract page and full text: Ngari station at 5,100 m, Micius at about 500 km, distances 500 to 1,400 km, uplink loss 41 to 52 dB, six input states in mutually unbiased bases, average fidelity 0.80 ± 0.01, 911 four-photon counts over 32 orbits, and the phase correction applied in post-processing." },
    { title: "Qubit teleportation between non-neighboring nodes in a quantum network (full text)", url: "https://arxiv.org/pdf/2110.11373", publisher: "S. L. N. Hermans, M. Pompili, H. K. C. Beukers, S. Baier, J. Borregaard, R. Hanson, arXiv:2110.11373 (Nature, 2022)", note: "Opened 23 December 2026. Checked the abstract page and full text: three NV nodes with ¹³C memory qubits, swapped Alice–Charlie state estimated at 0.61, teleportation fidelity 0.702 ± 0.011 at 1/(117 s), unconditional 0.688 ± 0.010 at 1/(100 s), and 0.501 ± 0.007 without feed-forward." },
    { title: "Quantum Teleportation is a Universal Computational Primitive (full text)", url: "https://arxiv.org/pdf/quant-ph/9908010", publisher: "D. Gottesman, I. L. Chuang, arXiv:quant-ph/9908010 (Nature 402, 390–393, 1999)", note: "Opened 23 December 2026. Checked the abstract page and full text: teleportation through (I ⊗ U)|Ψ⟩ giving U with a conjugated Pauli correction, the CNOT (X ⊗ I) = (X ⊗ X) CNOT example, the four-qubit CNOT resource from two EPR pairs, the C_k hierarchy with Toffoli and π/8 in C₃, offline preparation, and the single-qubit operations plus Bell measurements plus GHZ states claim." },
  ],
};
