export const CHANNELS_REVIEWED = "December 2026";

export type CSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  code?: string;
  table?: "summary" | "choi" | "repeat" | "compose";
};

export type ChannelsGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: CSection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: { label: string; note: string; href?: string }[] = [
  { label: "M. Nielsen and I. Chuang, Quantum Computation and Quantum Information, chapter 8", note: "Quantum operations, Kraus representation and the standard noise channels. Cited from memory." },
  { label: "J. Preskill, Lecture Notes on Quantum Information and Computation, chapter 3", note: "Free lecture notes covering the operator-sum representation and the Choi isomorphism. Cited from memory." },
  { label: "M.-D. Choi, “Completely positive linear maps on complex matrices” (1975)", note: "Origin of the Choi matrix test. Cited from memory." },
  { label: "K. Kraus, States, Effects and Operations (1983)", note: "Origin of the operator-sum form. Cited from memory." },
  { label: "M. Horodecki, P. Horodecki and R. Horodecki, “General teleportation channel, singlet fraction and quasi-distillation” (1999)", note: "Relates entanglement fidelity to average fidelity. Cited from memory." },
];

const DEMO = `import numpy as np

X = np.array([[0, 1], [1, 0]], dtype=complex)
Y = np.array([[0, -1j], [1j, 0]])
Z = np.array([[1, 0], [0, -1]], dtype=complex)
I = np.eye(2, dtype=complex)

def amplitude_damping(g):
    return [np.diag([1, np.sqrt(1 - g)]).astype(complex), np.array([[0, np.sqrt(g)], [0, 0]], dtype=complex)]

def depolarizing(p):
    return [np.sqrt(1 - 3 * p / 4) * I] + [np.sqrt(p / 4) * P for P in (X, Y, Z)]

def apply(kraus, rho):
    return sum(k @ rho @ k.conj().T for k in kraus)

def bloch(rho):
    return np.real([np.trace(rho @ X), np.trace(rho @ Y), np.trace(rho @ Z)])

def rho_from_bloch(v):
    return (I + v[0] * X + v[1] * Y + v[2] * Z) / 2

def bloch_map(kraus):
    t = bloch(apply(kraus, rho_from_bloch([0, 0, 0])))
    M = np.zeros((3, 3))
    for k, d in enumerate(np.eye(3)):
        M[:, k] = bloch(apply(kraus, rho_from_bloch(d))) - t
    return M, t

def choi(kraus):
    J = np.zeros((4, 4), dtype=complex)
    for i in range(2):
        for j in range(2):
            e = np.zeros((2, 2), dtype=complex)
            e[i, j] = 1
            J[2 * i:2 * i + 2, 2 * j:2 * j + 2] = apply(kraus, e)
    return J

for name, ks in (("amplitude damping 0.4", amplitude_damping(0.4)), ("depolarizing 0.3", depolarizing(0.3))):
    M, t = bloch_map(ks)
    trace_preserving = np.allclose(sum(k.conj().T @ k for k in ks), I)
    print(name, "| trace preserving", trace_preserving,
          "| Choi eigenvalues", np.round(np.linalg.eigvalsh(choi(ks))[::-1], 4),
          "| semi-axes", np.round(np.linalg.svd(M, compute_uv=False), 4),
          "| shift", np.round(t, 4),
          "| average fidelity", round(0.5 + np.trace(M) / 6, 4))

# the transpose is positive but not completely positive
J = np.zeros((4, 4), dtype=complex)
for i in range(2):
    for j in range(2):
        e = np.zeros((2, 2), dtype=complex)
        e[i, j] = 1
        J[2 * i:2 * i + 2, 2 * j:2 * j + 2] = e.T
print("transpose Choi eigenvalues", np.linalg.eigvalsh(J))

# repeated amplitude damping on |+>
rho = rho_from_bloch([1, 0, 0])
ks = amplitude_damping(0.1)
for n in range(1, 21):
    rho = apply(ks, rho)
    if n in (1, 5, 20):
        print("after", n, "applications: Bloch vector", np.round(bloch(rho), 4), "| formula x", round(0.9 ** (n / 2), 4), "z", round(1 - 0.9 ** n, 4))
`;

export const guides: ChannelsGuide[] = [
  {
    slug: "what-is-a-quantum-channel",
    title: "What is a quantum channel?",
    summary: "A quantum channel is the most general physical process that takes a quantum state to a quantum state. It is linear, preserves trace and stays valid when applied to half of an entangled pair.",
    minutes: 8,
    sections: [
      {
        h: "Beyond unitary gates",
        p: [
          "Ideal gates are unitary: ρ → UρU†. They are reversible and keep pure states pure. Real processes are more general. A qubit sitting in a lab loses energy to its surroundings, dephases, gets measured without anyone recording the result, or travels through a lossy fibre. None of these is a unitary on the qubit alone. All of them are quantum channels, which are the maps that can occur when the system interacts with an environment that is then ignored.",
          "A channel takes a density matrix to a density matrix. The Density Matrix Lab explains the objects it acts on.",
        ],
      },
      {
        h: "Three requirements",
        list: [
          "Linear: the output for a mixture is the mixture of the outputs. This follows from the meaning of a mixture.",
          "Trace preserving: the output has trace 1, so probabilities still add to 1. Maps that lose probability, such as a measurement postselected on one result, are trace non-increasing and are called operations, not channels.",
          "Completely positive: not only does it map valid states to valid states, but it does so when applied to one half of any larger system, including an entangled one. This is stronger than positivity, and the third guide shows a map that has the first and fails this.",
        ],
        p: [
          "A map with the three properties is called CPTP, short for completely positive and trace preserving. The lab’s tests check the last two numerically for every channel, using the Kraus sum and the Choi matrix.",
        ],
      },
      {
        h: "Seven examples",
        p: [
          "The lab includes bit flip, phase flip, bit-phase flip, depolarizing, amplitude damping, phase damping and a thermal version of amplitude damping. The table gives each at one parameter value: the number of Kraus operators, the diagonal of the Bloch matrix M, the shift t, whether the channel is unital and its average fidelity with doing nothing.",
        ],
        table: "summary",
      },
      {
        h: "What a channel cannot do",
        list: [
          "It cannot increase the entanglement between the system and a distant partner by acting on the system alone. This is the local operations part of entanglement theory, and I state it without proof.",
          "It cannot be undone in general. A unitary can be reversed, but a channel that loses information, such as depolarizing, cannot.",
          "It does not by itself say where the noise comes from. Different environments can give the same channel.",
        ],
        callout: "A channel is a linear, trace-preserving, completely positive map on density matrices. It describes every physical process on a qubit that interacts with an environment.",
      },
    ],
    tryIt: [
      { label: "Lab, Bloch ball tab: choose a channel and read the table of properties", href: "/quantum-channels-lab" },
      { label: "Density Matrix Lab", href: "/density-matrix-lab" },
      { label: "Quantum Noise Lab: noise channels and Kraus operators", href: "/quantum-noise-lab/noise-channels-and-kraus-operators" },
    ],
    faq: [
      { q: "Is a measurement a channel?", a: "A measurement whose result is ignored is a channel. It turns a state into the diagonal mixture of the outcomes." },
      { q: "Why must it be completely positive?", a: "Because the system may be entangled with something else, and the map must still give a valid state for the whole." },
      { q: "Are all channels noise?", a: "No. Unitary gates are channels too, the reversible ones." },
    ],
    related: ["kraus-operators-and-the-operator-sum", "the-choi-matrix-and-complete-positivity", "the-bloch-ball-picture-of-a-channel"],
  },
  {
    slug: "kraus-operators-and-the-operator-sum",
    title: "Kraus operators and the operator sum",
    summary: "Every channel can be written as ρ → Σ K ρ K†. This guide gives the operators for the standard channels, the trace-preservation check, and why they are not unique.",
    minutes: 9,
    sections: [
      {
        h: "The form",
        p: [
          "A channel can be written ρ → Σ_i K_i ρ K_i†, where the K_i are matrices, the Kraus operators. Trace preservation requires Σ_i K_i† K_i = I. A unitary is the case of one operator. A mixture of unitaries, such as a bit flip, has operators that are unitaries scaled by the square roots of the chances.",
          "The lab lists the operators of each channel and computes Σ K†K from them, which for every channel in the lab comes out as the identity to rounding error.",
        ],
        formula: ["ρ → Σ_i K_i ρ K_i†,        Σ_i K_i† K_i = I"],
      },
      {
        h: "The standard operators",
        list: [
          "Bit flip: K0 = √(1 − p) I and K1 = √p X. Phase flip and bit-phase flip use Z and Y in place of X.",
          "Depolarizing, in the form ρ → (1 − p)ρ + p I/2: K0 = √(1 − 3p/4) I and three more operators √(p/4) X, √(p/4) Y and √(p/4) Z. At p = 1 the output is I/2 whatever the input.",
          "Amplitude damping with decay chance γ: K0 = diag(1, √(1 − γ)) and K1 with a single entry √γ taking |1⟩ to |0⟩. K0 says that if no decay happened, the amplitude of |1⟩ is slightly reduced, which is how not detecting a decay changes the state.",
          "Phase damping with λ: K0 = diag(1, √(1 − λ)) and K1 = diag(0, √λ).",
          "Thermal amplitude damping with excited population N: four operators, two for decay toward |0⟩ and two for excitation toward |1⟩, weighted by 1 − N and N. Its steady state has population N in |1⟩.",
        ],
        table: "summary",
      },
      {
        h: "Not unique",
        p: [
          "Different sets of Kraus operators can describe the same channel. Mixing the operators with a unitary matrix, K'_j = Σ_i U_ji K_i, gives another valid set that produces the same map. For example, phase damping can be written with the pair diag(1, √(1 − λ)) and diag(0, √λ), or with a mixture of the identity and Z, which is the same channel. As I recall, this is the full freedom: any two sets with the same channel are related this way. I state it from memory and did not test it in the lab.",
          "The smallest number of operators needed equals the rank of the Choi matrix, as the next guide shows. For the depolarizing channel at p = 0.3 that is 4, and for amplitude damping 2.",
        ],
      },
      {
        h: "Where operators come from",
        p: [
          "A Kraus form arises from a physical picture: the system interacts unitarily with an environment that starts in a known state, and then the environment is traced out. The operators are the matrix elements of the interaction in the environment’s basis. For amplitude damping, the environment is a mode that either absorbs a quantum of energy or does not. A decay corresponds to K1 and no decay to K0.",
        ],
        callout: "A channel is ρ → Σ K ρ K† with Σ K†K = I. The operators are not unique, and the minimum number equals the rank of the Choi matrix.",
      },
    ],
    tryIt: [
      { label: "Lab, Kraus and Choi tab: read the operators and the sum", href: "/quantum-channels-lab" },
      { label: "Quantum Noise Lab: Kraus operators", href: "/quantum-noise-lab/noise-channels-and-kraus-operators" },
    ],
    faq: [
      { q: "Why square roots of the chances?", a: "Because the operator appears twice in K ρ K†, once on each side, so its weight is squared." },
      { q: "Does a unital channel need only unitary Kraus operators?", a: "Not in general. Many unital channels are mixtures of unitaries, which is the case for all the Pauli channels here, but I do not claim it for every unital channel." },
      { q: "How many operators do I need for n qubits?", a: "At most 4ⁿ." },
    ],
    related: ["what-is-a-quantum-channel", "the-choi-matrix-and-complete-positivity", "amplitude-and-phase-damping"],
  },
  {
    slug: "the-choi-matrix-and-complete-positivity",
    title: "The Choi matrix and complete positivity",
    summary: "Apply the channel to half of an entangled pair and read off the result: the Choi matrix. It must have no negative eigenvalue, and the transpose map fails this test.",
    minutes: 9,
    sections: [
      {
        h: "Construction",
        p: [
          "The Choi matrix of a map E on a qubit is J = Σ_ij |i⟩⟨j| ⊗ E(|i⟩⟨j|), a 4 by 4 matrix. It is what comes out when E acts on the second half of the unnormalised entangled state |00⟩ + |11⟩. The lab computes it this way, by applying the map to the four matrix units and placing the outputs in blocks.",
          "The Choi–Jamiołkowski correspondence says that E is completely positive exactly when J has no negative eigenvalue. This is the statement I use and it is the standard one, cited from memory. The trace of J equals 2 for a trace-preserving qubit map, which the lab confirms for every channel.",
        ],
        formula: ["J = Σ_ij |i⟩⟨j| ⊗ E(|i⟩⟨j|),        E is completely positive ⇔ all eigenvalues of J are ≥ 0"],
      },
      {
        h: "The eigenvalues of the standard channels",
        p: [
          "The table gives the Choi eigenvalues of the lab’s channels. For the bit flip with p = 0.2 they are 1.6 and 0.4, and two zeros, so two Kraus operators suffice. The depolarizing channel with p = 0.3 has eigenvalues 1.55, 0.15, 0.15 and 0.15, so it needs four. They match a NumPy computation to the digits shown. The eigenvalue 1.6 is 2(1 − p) and 0.4 is 2p for the bit flip, as one would expect from the weights of the identity and X operators.",
        ],
        table: "choi",
      },
      {
        h: "A map that fails",
        p: [
          "The transpose, ρ → ρᵀ, sends every state to a valid state, because the transpose keeps the eigenvalues. It is positive and trace preserving. Its Choi matrix is the swap operator, with eigenvalues 1, 1, 1 and −1. The negative eigenvalue says that applying the transpose to half of an entangled pair would produce a non-state. This is the idea behind the partial transpose test for entanglement, covered in the Entanglement Measures Lab: the partial transpose of an entangled state can have a negative eigenvalue.",
          "So a physical map needs more than positivity. 'Completely' means the property survives in the presence of any extra system.",
        ],
      },
      {
        h: "Uses",
        list: [
          "Testing whether a map reconstructed from experimental data is physical. Noise in the data can produce a Choi matrix with small negative eigenvalues, which then has to be corrected.",
          "Counting Kraus operators: the number of non-zero eigenvalues.",
          "Comparing channels: the Choi matrix, normalised, is a state, so fidelity and trace distance of the Density Matrix Lab apply to it.",
        ],
        callout: "A trace-preserving map is a channel exactly when its Choi matrix has no negative eigenvalue. The transpose has eigenvalue −1 and is not a channel.",
      },
    ],
    tryIt: [
      { label: "Lab, Kraus and Choi tab: pick Transpose and read the eigenvalues", href: "/quantum-channels-lab" },
    ],
    faq: [
      { q: "Is the Choi matrix a state?", a: "Divided by 2 for a qubit it has trace 1, so it is a state of two qubits when the channel is trace preserving." },
      { q: "What does the swap have to do with the transpose?", a: "Applying the transpose to the matrix units places each at its mirror position, which builds the swap operator." },
      { q: "Does the test need Kraus operators?", a: "No. It works for any linear map given by its action on matrices." },
    ],
    related: ["kraus-operators-and-the-operator-sum", "what-is-a-quantum-channel", "channels-and-gate-errors"],
  },
  {
    slug: "the-bloch-ball-picture-of-a-channel",
    title: "The Bloch ball picture of a channel",
    summary: "A qubit channel acts on the Bloch vector as r → M r + t. It deforms the sphere into an ellipsoid. This guide reads the semi-axes and shifts for the standard channels and checks the average-fidelity formula two ways.",
    minutes: 9,
    sections: [
      {
        h: "An affine map",
        p: [
          "Every qubit state has a Bloch vector, and a linear map on states acts on it as r → M r + t, where M is a 3 by 3 matrix and t a shift. The lab finds M and t numerically by applying the channel to I/2, which gives t, and to the three Pauli directions, which give the columns of M. The image of the Bloch sphere is an ellipsoid centred at t, with semi-axes equal to the singular values of M.",
        ],
      },
      {
        h: "Reading the standard channels",
        list: [
          "Bit flip with p: the x axis is untouched and y and z shrink by 1 − 2p. At p = 0.2 the semi-axes are 1, 0.6, 0.6.",
          "Depolarizing with p: all three axes shrink by 1 − p, so the ball shrinks uniformly. At p = 0.3 they are 0.7, 0.7, 0.7.",
          "Phase damping with λ: x and y shrink by √(1 − λ), z is untouched. At λ = 0.36 the semi-axes are 1, 0.8, 0.8, so the ball is squeezed toward the z axis.",
          "Amplitude damping with γ: x and y shrink by √(1 − γ), z shrinks by 1 − γ, and the centre moves up by γ. At γ = 0.4 the semi-axes are 0.7746, 0.7746, 0.6 and the shift is 0.4 along z. The ball is squashed and pushed toward |0⟩.",
        ],
        table: "choi",
      },
      {
        h: "Unital or not",
        p: [
          "A channel is unital if it leaves the maximally mixed state alone, which in this picture means t = 0. The flip channels, depolarizing and phase damping are unital. Amplitude damping and its thermal version are not: their shift t is nonzero, because the environment has a preferred state, here the ground state, that it pulls toward.",
        ],
      },
      {
        h: "Average fidelity two ways",
        p: [
          "The average of the fidelity between an input pure state and its output, over all pure inputs, is 1/2 + Tr(M)/6 for a qubit, since the average of (1 + r·Mr)/2 over the sphere uses the average of r_i r_j equal to δ_ij/3. From the operators it is (Σ|Tr K|² + 2)/6. The lab computes both for seven channels and they agree to eight decimals. For the bit flip at p = 0.2 both give 0.8667, for depolarizing at 0.3 both give 0.85 and for amplitude damping at 0.4 both give 0.8582. The first formula is my derivation, and the second is the standard one as I recall it. Their agreement is a check on both.",
        ],
        formula: ["average fidelity = 1/2 + Tr(M)/6 = ( Σ_i |Tr K_i|² + 2 ) / 6"],
        table: "summary",
      },
      {
        h: "Limits of the picture",
        list: [
          "Not every affine map of the ball is a channel. The ellipsoid must satisfy complete positivity conditions, which the Choi test checks.",
          "The picture is for one qubit. For more qubits the map acts on a larger set of correlation parameters.",
          "The lab shows the image of a great circle in one plane. The full ellipsoid is the image of the whole sphere.",
        ],
        callout: "A qubit channel is r → M r + t. The sphere becomes an ellipsoid with semi-axes equal to the singular values of M. Unital channels have t = 0.",
      },
    ],
    tryIt: [
      { label: "Lab, Bloch ball tab: step through the planes for amplitude damping", href: "/quantum-channels-lab" },
      { label: "Bloch sphere: limits, mixed and entangled states", href: "/bloch-sphere/bloch-sphere-limits-mixed-and-entangled" },
    ],
    faq: [
      { q: "Why is the image of the sphere an ellipsoid?", a: "An affine map of a sphere is an ellipsoid, and the axes are the singular values of the linear part." },
      { q: "Can t be nonzero for a unital channel?", a: "No. Unital means I/2 maps to itself, which is t = 0." },
      { q: "What does a semi-axis of 1 mean?", a: "That direction passes through untouched, as the x axis does for the bit flip." },
    ],
    related: ["amplitude-and-phase-damping", "channels-and-gate-errors", "composing-channels-and-repeated-use"],
  },
  {
    slug: "amplitude-and-phase-damping",
    title: "Amplitude and phase damping",
    summary: "Two channels that model energy loss and dephasing. This guide gives their Bloch action, repeats them with checks against closed forms, and relates them to T1 and T2 under assumptions stated here.",
    minutes: 9,
    sections: [
      {
        h: "Amplitude damping",
        p: [
          "Amplitude damping with decay chance γ models a qubit that loses its excitation to the environment. The Bloch components x and y shrink by √(1 − γ), z moves toward +1 by the rule z → (1 − γ) z + γ. The lab checks that the matrix entries equal √0.6 = 0.7746 and 0.6 for γ = 0.4.",
          "Applied repeatedly, with γ = 0.1 to |+⟩, the exact solution is x = 0.9^(n/2) and z = 1 − 0.9^n after n steps. The table compares the channel applied n times with these closed forms for n up to 50, and they agree to four decimals in every row. A separate NumPy run, in the last guide, gives the same numbers at n = 1, 5 and 20.",
        ],
        table: "repeat",
      },
      {
        h: "Purity along the way",
        p: [
          "The purity column is not monotonic. The state starts pure on the equator and mixes as its coherence decays while the population is still near half, down to 0.879 at n = 5, and then rises again to 0.997 at n = 50 as the state approaches |0⟩, which is pure. Decay to the ground state ends in a pure state, which is a feature of non-unital channels that a depolarizing channel does not share.",
        ],
      },
      {
        h: "Phase damping",
        p: [
          "Phase damping with λ shrinks x and y by √(1 − λ) and leaves z alone. Populations stay, and only coherences go. At λ = 0.36 the factor is 0.8. A state on the equator gains entropy but its Z measurement statistics do not change.",
        ],
      },
      {
        h: "Relation to T1 and T2",
        p: [
          "If the decay is exponential in time t, as in the usual model, then 1 − γ = e^(−t/T1), so z relaxes with time constant T1. The transverse components shrink by √(1 − γ) from amplitude damping and by √(1 − λ) from phase damping, so their factor is √((1 − γ)(1 − λ)), and calling this e^(−t/T2) gives 1/T2 = 1/(2 T1) + 1/T_φ with the dephasing time T_φ defined through 1 − λ = e^(−2t/T_φ). This is the standard relation as I recall it, and the algebra above is my own. It implies T2 ≤ 2 T1. The existing Quantum Noise Lab and the later decoherence lab in this series cover the experiments.",
          "The thermal version in the lab has excited population N = 0.2. Its steady state has z = 1 − 2N = 0.6, and the lab’s iteration from several starting points converges to z = 0.6 for γ = 0.5.",
        ],
      },
      {
        h: "Assumptions",
        list: [
          "The model is Markovian: each step is independent of the history, which real environments often violate.",
          "The thermal channel uses a fixed N. A real qubit’s N depends on temperature and frequency, which I do not model.",
          "These are single-qubit channels. Correlated noise across qubits needs larger models.",
        ],
        callout: "Amplitude damping: z → (1 − γ) z + γ and x, y × √(1 − γ). Phase damping: x, y × √(1 − λ). With exponential decay, 1/T2 = 1/(2 T1) + 1/T_φ.",
      },
    ],
    tryIt: [
      { label: "Lab, Repeated use tab: amplitude damping from |+⟩, γ = 0.1", href: "/quantum-channels-lab" },
      { label: "Quantum Noise Lab: T1 energy relaxation", href: "/quantum-noise-lab/t1-energy-relaxation" },
      { label: "Quantum Noise Lab: T2 and dephasing", href: "/quantum-noise-lab/t2-and-dephasing" },
    ],
    faq: [
      { q: "Why does z move toward +1?", a: "In this convention |0⟩ is the ground state at the north pole. Other texts flip the sign." },
      { q: "Does phase damping lose energy?", a: "No. Populations are untouched. It only removes the phase information." },
      { q: "Is T2 always at most 2 T1?", a: "Under this model, yes, because 1/T_φ cannot be negative." },
    ],
    related: ["the-bloch-ball-picture-of-a-channel", "composing-channels-and-repeated-use", "kraus-operators-and-the-operator-sum"],
  },
  {
    slug: "composing-channels-and-repeated-use",
    title: "Composing channels and repeated use",
    summary: "Doing one channel after another is a channel, with the product of the Kraus operators. This guide gives composition rules for four families, an example where order matters, and where repeated use leads.",
    minutes: 8,
    sections: [
      {
        h: "Products of operators",
        p: [
          "If channel A has operators A_i and channel B has operators B_j, then A followed by B has the operators B_j A_i. The number multiplies. The lab’s composed depolarizing 0.2 then 0.3 has 16 operators, which is 4 × 4, even though it equals a single depolarizing channel that needs 4. Products are a valid set, but not a minimal one, and the Choi rank gives the minimum.",
          "The composition is again trace preserving and completely positive. The lab checks both for a composed depolarizing and amplitude-damping channel with 8 operators.",
        ],
      },
      {
        h: "Rules inside a family",
        list: [
          "Two bit flips with p1 and p2 compose to a bit flip with p = p1(1 − p2) + p2(1 − p1), since two flips cancel. For 0.1 and 0.25 that is 0.3.",
          "Two amplitude dampings compose to γ = 1 − (1 − γ1)(1 − γ2), the survival chances multiply. For 0.3 and 0.4 that is 0.58.",
          "Two phase dampings compose to λ = 1 − (1 − λ1)(1 − λ2). For 0.2 and 0.5 that is 0.6.",
          "Two depolarizing channels compose to p = 1 − (1 − p1)(1 − p2). For 0.2 and 0.3 that is 0.44.",
        ],
        p: [
          "The table checks each rule by comparing the Bloch map of the composition with that of the single channel. The largest difference in any entry is at the level of 10⁻¹⁶.",
        ],
        table: "compose",
      },
      {
        h: "Order matters",
        p: [
          "Channels do not commute in general. Take a bit flip with p = 0.3 and amplitude damping with γ = 0.5, and the input with Bloch vector (0.3, −0.4, 0.5). Bit flip first gives a final Bloch vector of (0.2121, −0.1131, 0.6), and amplitude damping first gives (0.2121, −0.1131, 0.3). Only z differs: z after the flip is 0.2, then damping moves it to 0.6, whereas damping first gives 0.75, which the flip then shrinks to 0.3. Amplitude damping and phase damping do commute, as the lab confirms with a difference of exactly 0 on the test state.",
          "For a noisy circuit this means the order of noise and gates cannot be rearranged freely when the noise is not of the kind that commutes with the gate.",
        ],
      },
      {
        h: "Repeated use",
        list: [
          "Unital contractions shrink the Bloch vector to the centre, as depolarizing does. After n steps with p = 0.3 the length is 0.7ⁿ times the start.",
          "Amplitude damping goes to the north pole, and thermal damping to the point z = 1 − 2N.",
          "The fixed point solves r = M r + t, which the lab computes and compares with iteration for every channel with a unique one.",
        ],
        callout: "Composition multiplies Kraus operators. Within a family it adds up simply, such as γ = 1 − (1 − γ1)(1 − γ2). Order matters in general.",
      },
    ],
    tryIt: [
      { label: "Lab, Composition tab: bit flip then amplitude damping, then swap the order", href: "/quantum-channels-lab" },
      { label: "Lab, Repeated use tab: thermal damping from several start states", href: "/quantum-channels-lab" },
    ],
    faq: [
      { q: "Why do the Kraus operators multiply?", a: "Each branch of the first channel feeds each branch of the second, so every pair of operators appears." },
      { q: "Do two noise sources add?", a: "Not as probabilities in general. For small noise the errors roughly add, but exactly they compose by the rules above." },
      { q: "Can composition ever restore a state?", a: "Not by composing noisy channels. Recovery needs error correction, which adds a different kind of step." },
    ],
    related: ["the-bloch-ball-picture-of-a-channel", "amplitude-and-phase-damping", "channels-and-gate-errors"],
  },
  {
    slug: "channels-and-gate-errors",
    title: "Channels and gate errors",
    summary: "A noisy gate is a channel. This guide connects average fidelity, entanglement fidelity and error rates, and says what the numbers do and do not predict about circuits.",
    minutes: 8,
    sections: [
      {
        h: "Error as a channel",
        p: [
          "If a gate should apply U but applies a noisy version, the error can be written as a channel, the noisy map composed with the inverse of U. Its distance from the identity channel measures the error. The simplest measure is the average fidelity with the identity, 1/2 + Tr(M)/6 for a qubit, which the previous guide verified two ways. The error rate is one minus that.",
          "For depolarizing noise with parameter p the average fidelity is 1 − p/2, so 0.85 at p = 0.3, and the error is p/2. For a bit flip it is 1 − 2p/3, so 0.8667 at p = 0.2, an error of 0.1333. For phase damping with λ = 0.36 the average fidelity is 0.9333, an error of 0.0667.",
        ],
        table: "summary",
      },
      {
        h: "Entanglement fidelity",
        p: [
          "The entanglement fidelity, the fidelity of the Choi state with the maximally entangled state, is Σ|Tr K_i|²/4 for a qubit. The two fidelities are related by F_avg = (2 F_e + 1)/3 for a qubit. This follows from the two formulas, since (Σ|Tr K|² + 2)/6 equals (2 · Σ|Tr K|²/4 + 1)/3. As I recall, the general relation for dimension d is F_avg = (d F_e + 1)/(d + 1).",
          "Reports of gate fidelity should say which one is meant. The error of the entanglement fidelity is larger by a factor of 3/2 for a qubit than the error of the average fidelity.",
        ],
      },
      {
        h: "What the number does not tell you",
        list: [
          "It averages over all inputs. A channel can be much worse on some states than on average.",
          "It does not say whether the error is a coherent rotation or random noise. Coherent errors can add up faster over a circuit, since they are amplitudes rather than probabilities. I state this from the standard literature and do not simulate it here.",
          "It does not include correlations between qubits or time-dependent noise.",
          "Worst-case error measures exist, such as the diamond norm, which I do not compute here.",
        ],
      },
      {
        h: "A back-of-envelope use",
        p: [
          "For a circuit with G gates, each with an error ε, the chance that no error occurred is roughly (1 − ε)^G when errors are independent and random. With ε = 0.001 and G = 1,000 that is about 0.37, this page’s arithmetic. It is a rough guide, since it ignores that some errors do not affect the final answer and that others compound.",
        ],
        callout: "A noisy gate is a channel. Average fidelity is 1/2 + Tr(M)/6, and F_avg = (2 F_e + 1)/3 for a qubit. A single number hides coherent errors and worst-case behaviour.",
      },
    ],
    tryIt: [
      { label: "Lab, Bloch ball tab: read the average fidelity of each channel", href: "/quantum-channels-lab" },
      { label: "Dictionary: Gate fidelity", href: "/dictionary/gate-fidelity" },
      { label: "Quantum Noise Lab: gate errors and the depolarizing model", href: "/quantum-noise-lab/gate-errors-and-the-depolarizing-model" },
    ],
    faq: [
      { q: "Why is average fidelity above the entanglement fidelity?", a: "Because F_avg = (2 F_e + 1)/3 adds a positive offset. They agree at 1." },
      { q: "Is 99.9% a good gate?", a: "It is an error of 1 in 1,000. Whether it is good enough depends on the circuit length and the error correction used." },
      { q: "Does randomized benchmarking give this?", a: "As I recall, it estimates an average error rate by fitting a decay, which is related to the average fidelity. See the dictionary entry." },
    ],
    related: ["the-bloch-ball-picture-of-a-channel", "composing-channels-and-repeated-use", "run-a-channel-calculation-in-code"],
  },
  {
    slug: "run-a-channel-calculation-in-code",
    title: "Run a channel calculation in code",
    summary: "A NumPy program builds Kraus operators, applies them, computes the Bloch map, the Choi matrix, the average fidelity and the repeated amplitude damping of |+⟩. The numbers match the lab.",
    minutes: 8,
    sections: [
      {
        h: "The program",
        p: [
          "The program defines amplitude damping and depolarizing as lists of Kraus operators, applies a channel as Σ K ρ K†, finds the Bloch map by applying the channel to the maximally mixed state and the three Pauli directions, builds the Choi matrix from the matrix units, and iterates amplitude damping on |+⟩. It needs NumPy.",
        ],
        code: DEMO,
        callout: "This script was run before publishing. Output: amplitude damping 0.4 has Choi eigenvalues 1.6, 0.4, 0, 0, semi-axes 0.7746, 0.7746, 0.6, shift (0, 0, 0.4) and average fidelity 0.8582; depolarizing 0.3 has eigenvalues 1.55, 0.15, 0.15, 0.15, semi-axes 0.7, 0.7, 0.7 and average fidelity 0.85; the transpose has Choi eigenvalues −1, 1, 1, 1; and repeated amplitude damping gives Bloch vectors (0.9487, 0, 0.1), (0.7684, 0, 0.4095) and (0.3487, 0, 0.8784) after 1, 5 and 20 applications, equal to the closed forms. All agree with the lab.",
      },
      {
        h: "Reading the output",
        list: [
          "The Choi eigenvalues sum to 2 and the number of non-zero ones is the minimal Kraus count.",
          "The semi-axes are the singular values of M, and the average fidelity is 1/2 + Tr(M)/6.",
          "The transpose has a negative Choi eigenvalue, which is why it is not a channel.",
          "The closed forms 0.9^(n/2) and 1 − 0.9^n reproduce the iteration.",
        ],
      },
      {
        h: "Things to try",
        list: [
          "Add phase damping and thermal damping, and compare with the lab’s table.",
          "Compose two channels by multiplying Kraus operators and check that the result is trace preserving.",
          "Find the fixed point of thermal damping by solving r = M r + t, and compare with the iteration.",
          "Replace the trace-preserving test by checking Σ K†K against the identity with a deliberately wrong operator, and see which test fails.",
        ],
        p: [
          "The Choi construction in the script uses block placement, with the output of E(|i⟩⟨j|) in block (i, j). If you change the order of the tensor factors, the eigenvalues stay the same but the matrix looks different.",
        ],
        callout: "A short NumPy program reproduces the lab’s Bloch maps, Choi eigenvalues, average fidelities and repeated damping.",
      },
    ],
    tryIt: [
      { label: "Lab: compare with the Kraus and Choi tab", href: "/quantum-channels-lab" },
      { label: "Guide: The Choi matrix and complete positivity", href: "/quantum-channels-lab/the-choi-matrix-and-complete-positivity" },
    ],
    faq: [
      { q: "Why build the Bloch map from I/2?", a: "A map r → M r + t sends the centre to t, so the output for I/2 is the shift. The three Pauli directions then give the columns of M after subtracting it." },
      { q: "Does the code work for more qubits?", a: "The Kraus form does, with larger matrices. The Bloch map and the average fidelity formula here are for one qubit." },
      { q: "Is this simulating hardware?", a: "No. It applies exact maps to density matrices." },
    ],
    related: ["the-choi-matrix-and-complete-positivity", "channels-and-gate-errors", "kraus-operators-and-the-operator-sum"],
  },
];
