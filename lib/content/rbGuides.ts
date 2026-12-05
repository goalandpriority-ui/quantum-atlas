export const RB_REVIEWED = "December 2026";

export type RbSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  code?: string;
  table?: "decay" | "noise" | "precision" | "interleaved";
};

export type RbGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: RbSection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: { label: string; note: string; href?: string }[] = [
  { label: "E. Knill et al., “Randomized benchmarking of quantum gates,” Physical Review A (2008)", note: "An early experimental use of the method, on trapped ions. Cited from memory." },
  { label: "E. Magesan, J. M. Gambetta and J. Emerson, “Scalable and robust randomized benchmarking of quantum processes,” Physical Review Letters (2011)", note: "The standard analysis of the Clifford protocol: the exponential decay and the relation between the decay constant and the average error. Cited from memory." },
  { label: "E. Magesan et al., “Efficient measurement of quantum gate error by interleaved randomized benchmarking,” Physical Review Letters (2012)", note: "The interleaved method of this lab, with bounds on the estimate. Cited from memory." },
  { label: "J. Emerson, R. Alicki and K. Życzkowski, “Scalable noise estimation with random unitary operators,” Journal of Optics B (2005)", note: "An earlier proposal of estimating noise with random unitaries. Cited from memory." },
  { label: "T. J. Proctor et al., “What randomized benchmarking actually measures,” Physical Review Letters (2017)", note: "A discussion of what the number from a benchmarking experiment means when the noise depends on the gate. Cited from memory." },
  { label: "J. J. Wallman, “Randomized benchmarking with gate-dependent noise,” Quantum (2018)", note: "An analysis of the decay when the noise differs between gates. Cited from memory." },
];

const DEMO = `import numpy as np
from scipy.optimize import curve_fit

sx = np.array([[0, 1], [1, 0]], dtype=complex)
sz = np.array([[1, 0], [0, -1]], dtype=complex)
H = (sx + sz) / np.sqrt(2)
S = np.diag([1, 1j])

def key(U):
    flat = U.flatten()
    k = np.argmax(abs(flat) > 1e-9)
    return tuple(np.round(flat / (flat[k] / abs(flat[k])), 6))

# 1. The 24 single-qubit Cliffords, generated from H and S, up to a global phase
group = {key(np.eye(2)): np.eye(2, dtype=complex)}
frontier = [np.eye(2, dtype=complex)]
while frontier:
    new = []
    for U in frontier:
        for g in (H, S):
            V = g @ U
            if key(V) not in group:
                group[key(V)] = V
                new.append(V)
    frontier = new
cliffords = list(group.values())
print("number of Cliffords", len(cliffords))

def depolarize(rho, p):
    return p * rho + (1 - p) * np.trace(rho) * np.eye(2) / 2

def survival(m, p, rng):
    rho = np.array([[1, 0], [0, 0]], dtype=complex)
    total = np.eye(2, dtype=complex)
    for _ in range(m):
        U = cliffords[rng.integers(24)]
        rho = depolarize(U @ rho @ U.conj().T, p)
        total = U @ total
    Ui = total.conj().T
    rho = depolarize(Ui @ rho @ Ui.conj().T, p)
    return rho[0, 0].real

# 2. Decay for depolarizing noise, compared with (1 + p^(m+1)) / 2
rng = np.random.default_rng(3)
r = 0.01
p = 1 - 2 * r
for m in (1, 10, 50):
    print("m =", m, "simulated", round(survival(m, p, rng), 6), "formula", round(0.5 * (1 + p ** (m + 1)), 6))

# 3. Simulated experiment with finite shots and SPAM, then a fit
lengths = [1, 2, 4, 8, 16, 32, 64, 100, 150]
K, shots = 30, 100
data = []
for m in lengths:
    counts = 0
    for _ in range(K):
        P = 0.03 + 0.94 * survival(m, p, rng)  # symmetric measurement error of 3 percent
        counts += rng.binomial(shots, P)
    data.append(counts / (K * shots))
model = lambda m, A, B, q: A * q ** m + B
(A, B, q), cov = curve_fit(model, lengths, data, p0=[0.4, 0.5, 0.95], bounds=([0, 0, 0.5], [1, 1, 1]))
print("fit: A", round(A, 3), "B", round(B, 3), " r =", round((1 - q) / 2, 5), "+-", round(np.sqrt(cov[2, 2]) / 2, 5), "(input r = 0.01)")

# 4. Standard error of r at the best length, against random shots
S_total = 10000
q = 0.98
m = 0.8 / abs(np.log(q))
x = q ** m
Pm = 0.5 * (1 + x)
est = np.clip(2 * rng.binomial(S_total, Pm, 100000) / S_total - 1, 1e-9, 1) ** (1 / m)
print("best length", round(m, 1), "standard error of r from random shots", round(((1 - est) / 2).std(), 6))
`;

const OUT = `number of Cliffords 24
m = 1 simulated 0.9802 formula 0.9802
m = 10 simulated 0.900366 formula 0.900366
m = 50 simulated 0.678443 formula 0.678443
fit: A 0.453 B 0.504  r = 0.01014 +- 0.0003 (input r = 0.01)
best length 39.6 standard error of r from random shots 0.000247`;

export const guides: RbGuide[] = [
  {
    slug: "what-randomized-benchmarking-is",
    title: "What randomized benchmarking is: one number for the average gate error",
    summary: "The protocol step by step, why random sequences with a recovery gate give an error rate that does not depend on state preparation and measurement, and what a first result looks like.",
    minutes: 6,
    sections: [
      {
        h: "The question it answers",
        p: [
          "How good are the gates of a quantum computer? Direct answers are expensive. Full process tomography needs many measurements and cannot separate the errors of the gate from the errors of the state preparation and the measurement that are used to look at it. Randomized benchmarking gives up detail in exchange for two advantages: it needs a number of experiments that is modest, and it is insensitive to errors in state preparation and measurement. It returns one number, the average error per gate in a particular set of gates.",
        ],
      },
      {
        h: "The protocol",
        p: [
          "The lab simulates one qubit and uses the 24 gates of the single-qubit Clifford group. An experiment of length m goes like this.",
        ],
        list: [
          "Prepare the qubit in |0⟩.",
          "Draw m Clifford gates at random and apply them one after the other.",
          "Compute, on a classical computer, which single Clifford would undo the whole sequence, and apply it as one more gate. In the absence of errors the qubit is then back in |0⟩.",
          "Measure the qubit and record whether it is in |0⟩.",
          "Repeat with many different random sequences of the same length, and with many shots of each, and average the result. Then repeat for a range of lengths m.",
        ],
      },
      {
        h: "What the data look like",
        p: [
          "With perfect gates the probability of |0⟩ is 1 at every length. With errors it falls as the sequence gets longer, because the errors of the gates accumulate, and it settles at one half, the value of a random guess. The decay is an exponential, A p^m + B, and the decay constant p is the quantity of interest. For depolarizing noise of error r per gate, the lab's simulation gives 0.9980 at m = 1, 0.9891 at m = 10 and 0.9085 at m = 100 for r = 0.001. For r = 0.01 it gives 0.9802, 0.9004 and 0.5650. For r = 0.05 it is 0.5000 already at m = 100.",
          "The relation between the decay constant and the error is r = (1 − p)/2 for one qubit. In general it is r = (d − 1)(1 − p)/d for d dimensions, as I recall from the literature. The next guide derives the one-qubit case from the channel.",
        ],
        table: "decay",
        formula: ["P(m) = A p^m + B", "r = (1 − p)/2 for one qubit"],
      },
      {
        h: "Why it does not depend on state preparation and measurement",
        p: [
          "An error in state preparation or in measurement happens once per experiment, whatever the length of the sequence. It changes the starting value and the end value of the decay, which means that it changes A and B. It does not change how fast the decay goes with m. The decay constant p is set only by the gates, which are applied m + 1 times, so it carries information about the gates alone.",
          "This is checked in the lab. A preparation error of 10 percent and a measurement error of 10 percent lower A by a factor of 0.64, from (1 − 0.2)², and leave the fitted r where it was. This is this page's arithmetic from the formulas, and the simulation shows it, within the statistical scatter of the data.",
        ],
      },
      {
        h: "Why random Cliffords",
        p: [
          "Two reasons make the Clifford group a good choice. A random Clifford followed by the noise of a gate, averaged over the group, turns any noise into a simple depolarizing form, as the next guide shows. And the recovery gate is easy to find, because the product of Cliffords is another Clifford, which can be computed efficiently on a classical computer for many qubits. This is why the method scales to larger systems, which tomography does not.",
        ],
      },
      {
        h: "Limits and common mistakes",
        list: [
          "Treating the result as the error of a gate in a given circuit. It is an average over a gate set, as the last guide explains.",
          "Forgetting that the error rate is per Clifford, and that a Clifford is built from several physical gates. As I recall, the average number of elementary gates in a one-qubit Clifford depends on the gate set, and a figure close to 1.9 is commonly quoted. Check the paper for the decomposition used.",
          "Reading a result with too few sequences as exact. The next guides show that coherent errors need many sequences.",
          "Assuming the lab says anything about two-qubit gates. It does not. The protocol extends to them, with larger groups, and the lab simulates one qubit.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Decay and fit tab, change the error and the preparation error", href: "/randomized-benchmarking-lab" },
      { label: "Dictionary: randomized benchmarking", href: "/dictionary/randomized-benchmarking" },
      { label: "Guide: Cliffords, twirling and the error rate", href: "/randomized-benchmarking-lab/cliffords-twirling-and-the-error-rate" },
    ],
    faq: [
      { q: "Why is the last gate needed?", a: "It returns the ideal qubit to |0⟩, so that the measurement outcome has a known right answer, and the survival probability can be read as a probability of success." },
      { q: "Why is the long-sequence limit one half?", a: "Because after many noisy gates the state has no memory of the start, and measuring a random state in the z basis gives |0⟩ half the time. This is the case for noise that does not favour one state." },
      { q: "Does the method need a perfect measurement?", a: "No. A measurement error changes A and B and leaves the decay constant unchanged, which is the advantage of the method." },
      { q: "How many sequences are needed?", a: "It depends on the noise. The lab shows that depolarizing noise needs very few, and coherent errors need hundreds to thousands." },
      { q: "Is the error r the same as the infidelity of a physical gate?", a: "It is the average infidelity per Clifford, which may contain several physical gates. Dividing by the number of gates per Clifford gives an approximate per-gate value." },
    ],
    related: ["cliffords-twirling-and-the-error-rate", "fitting-the-decay-and-spam", "what-rb-does-not-tell-you"],
  },
  {
    slug: "cliffords-twirling-and-the-error-rate",
    title: "Cliffords, twirling and the error rate: why r = (3 − Tr M)/6",
    summary: "How the 24 single-qubit Cliffords act on the Bloch sphere, how averaging over them turns any noise into depolarizing noise, and how the error rate follows from the noise channel.",
    minutes: 7,
    sections: [
      {
        h: "The 24 rotations of a cube",
        p: [
          "A single-qubit gate is a rotation of the Bloch sphere. The Clifford group contains the 24 rotations that map the six points ±x, ±y, ±z onto each other, which are the rotations that turn a cube or an octahedron into itself. In the lab each Clifford is a three-by-three matrix with entries 0 and ±1, one nonzero entry in each row and column, and determinant +1. There are exactly 24 such matrices, and the lab builds them that way. A separate NumPy calculation that generates the group from the Hadamard and phase gates finds 24 gates, and each of the lab's matrices matches one of them.",
          "In a randomized benchmarking sequence, each gate is followed by noise. The lab describes the noise as an affine map on the Bloch vector, v → M v + t, where M is a three-by-three matrix and t is a shift. Depolarizing noise has M = p times the identity and t = 0. A rotation error has M a rotation and t = 0. Relaxation toward |0⟩ has a diagonal M and a nonzero t.",
        ],
      },
      {
        h: "Twirling: averaging over the group",
        p: [
          "The sequence applies the noise after every random Clifford. Seen from the point of view of one noise event, the rest of the sequence acts like a random Clifford R before it and its inverse after it, so what matters is the average of R⁻¹ M R over the group. The 24 rotations act on three-dimensional space with no direction left alone, so this average must be a multiple of the identity, and the multiple is the trace divided by 3. The shift averages to zero for the same reason. The noise is therefore equivalent, on average, to depolarizing noise with p = Tr M / 3.",
          "This is the central fact. Whatever the noise, the average over random Cliffords has the decay of depolarizing noise with that p. The lab's simulation of coherent and relaxation noise bears this out: the fitted decay agrees with p = Tr M/3 when enough sequences are used. This argument is a sketch for noise that is the same after every gate, and the theory in the literature, which I recall as the paper of Magesan and colleagues, handles it with more care.",
        ],
        formula: ["p = Tr M / 3", "r = (1 − p)/2 = (3 − Tr M)/6"],
      },
      {
        h: "From the channel to the error",
        p: [
          "For a qubit the average gate infidelity of a channel is two thirds of its process infidelity, and the process fidelity of a channel with matrix M is (1 + Tr M)/4. This gives r = (3 − Tr M)/6. For depolarizing noise it is (3 − 3p)/6 = (1 − p)/2, which is the relation that the first guide stated for the decay constant. The relation holds for any noise, and what the twirl adds is that the decay of the random sequences is governed by this same number.",
        ],
      },
      {
        h: "Worked example: a coherent rotation",
        p: [
          "A small unwanted rotation by an angle θ about the x axis has M with diagonal entries 1, cos θ, cos θ, so Tr M = 1 + 2 cos θ and r = (1 − cos θ)/3, close to θ²/6 for small θ. For θ = 0.05 rad the lab gives 4.17 × 10⁻⁴, for 0.1 rad 1.665 × 10⁻³ and for 0.2 rad 6.64 × 10⁻³. This is the same result as the π²ε²/6 of the Pulse Calibration Lab, with θ = πε.",
          "The twirl makes this error look like depolarizing noise with p = (1 + 2 cos θ)/3, so the survival probability of a rotation error averaged over many sequences falls as (1 + p^(m+1))/2. A single sequence does not do that, and the next guides show how widely single sequences differ.",
        ],
      },
      {
        h: "Worked example: relaxation and dephasing",
        p: [
          "For a gate of duration t, relaxation with a time T1 and dephasing with a time T2 give M with entries e^(−t/T2), e^(−t/T2) and e^(−t/T1), and the shift moves the qubit toward |0⟩. The trace gives r = (3 − 2e^(−t/T2) − e^(−t/T1))/6, which for small t is t/(3T2) + t/(6T1). With the pure-dephasing time Tφ, defined by 1/T2 = 1/(2T1) + 1/Tφ, this is t/(3T1) + t/(3Tφ). This is this page's derivation, and a separate NumPy calculation with the Kraus operators of the same channel gives the same survival probabilities as the lab to 10⁻¹⁴.",
          "For a 50 ns gate with T1 = 50 µs and T2 = 40 µs, the formula gives 5.83 × 10⁻⁴. With T1 = T2 = 100 µs it gives 2.50 × 10⁻⁴. The values are for illustration and are not device numbers. The point is that a gate error set by decay is simply the gate time divided by a few times the coherence time, which is the number to compare with the benchmarking result.",
        ],
      },
      {
        h: "Limits and common mistakes",
        list: [
          "Assuming the twirl works for any noise. The simple form needs the same noise after every gate. Noise that depends on which gate is applied needs a more careful treatment, as I recall from the work of Wallman and of Proctor and colleagues.",
          "Reading r as the error of every Clifford. It is an average, and individual Cliffords can be better or worse.",
          "Confusing the process infidelity with the average one. They differ by the factor 2/3 for one qubit.",
          "Applying the T1 and T2 formula to a pulse in which the qubit is not idle. During a pulse the qubit also dephases in a way that depends on the drive.",
          "Forgetting that relaxation toward |0⟩ can shift the offset B from one half. In the lab's examples the shift is small, and with 40,000 sequences the fitted B stays within 0.001 of one half.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Types of noise tab, switch between the three kinds", href: "/randomized-benchmarking-lab" },
      { label: "Lab: Pulse Calibration Lab, amplitude error", href: "/pulse-calibration-lab" },
      { label: "Dictionary: gate fidelity", href: "/dictionary/gate-fidelity" },
    ],
    faq: [
      { q: "Why 24 and not more?", a: "Because 24 is the number of rotations that map the six axis points to each other. The Clifford group on one qubit has 24 elements up to a global phase." },
      { q: "Why do Cliffords twirl noise but other gates may not?", a: "The Cliffords act on the three Bloch directions without leaving any direction alone, so the average of any matrix conjugated by them is a multiple of the identity. A smaller group, such as rotations about z only, would leave directions unaffected." },
      { q: "What is the process fidelity of a depolarizing channel?", a: "(1 + 3p)/4. For p = 0.98 that is 0.985, and the average fidelity is (2 × 0.985 + 1)/3 = 0.99, which is an error of 0.01." },
      { q: "Is B always one half?", a: "For noise that is unital, which means it leaves the maximally mixed state alone, yes. Relaxation toward |0⟩ is not unital, so B can move, though in the lab's examples it stays within 0.001 of one half when many sequences are used." },
      { q: "Does the relation hold for two qubits?", a: "With d = 4 the relation is r = 3(1 − p)/4, as I recall. The lab does not simulate two qubits." },
    ],
    related: ["what-randomized-benchmarking-is", "coherent-and-incoherent-noise-in-rb", "interleaved-randomized-benchmarking"],
  },
  {
    slug: "fitting-the-decay-and-spam",
    title: "Fitting the decay and the role of state preparation and measurement",
    summary: "How the three parameters A, B and p are fitted, why the error rate is independent of the preparation and measurement errors, and how the number of sequences and shots affects the fit.",
    minutes: 6,
    sections: [
      {
        h: "The model",
        p: [
          "The survival probability after m random Cliffords and the recovery is modelled as P(m) = A p^m + B. Three numbers are fitted. The decay constant p carries the gate error. The offset B is the value that the decay approaches, one half for noise that has no preference between the states. The prefactor A is the height of the decay above that value, and it contains everything that happens once per sequence: the preparation, the measurement, and, in the lab's convention, the effect of the last gate.",
          "For depolarizing noise with symmetric state-preparation error a and measurement error b, the lab's exact average is A = (1 − 2a)(1 − 2b) p / 2 and B = 1/2. The factor p comes from the m + 1 gates in a sequence of m random gates and one recovery gate, written as p times p^m. With no preparation or measurement error, A = p/2, which is 0.490 for r = 0.01. With a = b = 0.1, A falls to 0.314, and p is unchanged.",
        ],
        formula: ["P(m) = A p^m + B", "A = (1 − 2a)(1 − 2b) p / 2, B = 1/2 for depolarizing noise with symmetric a and b"],
      },
      {
        h: "How the fit is done in the lab",
        p: [
          "For a fixed p, A and B enter linearly, so they can be found by ordinary least squares. The lab therefore scans p, solves for A and B at each value, and keeps the p with the smallest squared error. It then narrows the scan around the best p and repeats. This is a standard way of fitting a model that is linear in some parameters, and the fit does not need a starting guess. A separate fit with SciPy's curve fitting, in the script of the last guide and from a starting guess of 0.95 for p, recovers the input error within its stated uncertainty.",
          "The fit uses equal weights. A fit that weights each point by its variance is more precise when the points have very different uncertainties, as they do when the number of shots varies with m. The lab does not do this, and the published practice, as I understand it, varies.",
        ],
      },
      {
        h: "Worked example: input r = 0.01",
        p: [
          "Take r = 0.01 so p = 0.98. The lab generates 14 lengths, 30 sequences per length, 100 shots each, with a 3 percent measurement error. A random run of the Python script of the last guide gives A = 0.453, B = 0.504, and r = 0.01014 with a standard error of 0.0003, where the input was 0.01. The expected A, with a 3 percent measurement error, is 0.94 × 0.98/2 = 0.461. The fit is 1.4 percent above the input, which is within half of its standard error.",
          "The table above gives the exact average values for three error rates. At r = 0.01 the survival is 0.9802 for one gate, 0.9004 for ten, 0.6784 for fifty and 0.5650 for a hundred. The data points of a real experiment scatter around these because of the finite number of shots, and in the case of a coherent error also because of the finite number of sequences.",
        ],
        table: "decay",
      },
      {
        h: "Where a fit goes wrong",
        list: [
          "All points near the plateau. If the longest length is much longer than 1/r, the points at long length carry no information and only fix B. The lab chooses its longest length from the expected error.",
          "All points near the top. If the longest length is much shorter than 1/r, the curve looks like a straight line, and A, B and p are strongly correlated. The error bars on r become large.",
          "Too few sequences, with coherent errors. The mean at each length is then noisy, and the fit can fail outright. In the noise table, the fit with 50 sequences for a rotation of 0.05 rad finds no decay at all.",
          "Wrong starting guess in a nonlinear fit. A fit from a starting guess far from the answer can get stuck. The lab's scan avoids this.",
          "A model that is wrong, for example when the noise depends on the gate or leaks out of the qubit space. A single exponential then does not fit well, and the number that comes out has a different meaning.",
        ],
      },
      {
        h: "What the fit cannot tell you",
        p: [
          "The fit gives p, and so r. It does not tell you what kind of error produced it, or which gate was the worst. A depolarizing error of 10⁻³ and a coherent rotation of about 0.077 rad give the same p in the long run, and the next guide shows how they differ at the level of single sequences. A device with a good benchmarking number can still have coherent errors that add up in a long circuit, as the Pulse Calibration Lab showed for an amplitude error.",
        ],
        callout: "The fitted r is insensitive to state preparation and measurement errors, and sensitive to everything that happens in the gates. That is both the strength of the method and its limit: it cannot separate errors in the gates from each other.",
      },
    ],
    tryIt: [
      { label: "Lab: Decay and fit tab, set the preparation error to 10 percent", href: "/randomized-benchmarking-lab" },
      { label: "Lab: Decay and fit tab, use only 3 sequences", href: "/randomized-benchmarking-lab" },
      { label: "Guide: Coherent and incoherent noise in benchmarking", href: "/randomized-benchmarking-lab/coherent-and-incoherent-noise-in-rb" },
    ],
    faq: [
      { q: "Why is A close to 0.5 and not 1?", a: "Because the survival probability falls from nearly 1 to 0.5, so the height of the decay is about one half. With preparation and measurement errors it is lower." },
      { q: "Can A be used to measure the state preparation and measurement error?", a: "Only as a combination. A depends on the product (1 − 2a)(1 − 2b), so the two cannot be separated, and it is also affected by the last gate." },
      { q: "How many different lengths should be used?", a: "The lab uses 14, spread geometrically up to about 1.25 over r. Published experiments use a range of choices, and the lab does not claim a rule." },
      { q: "Why do sequence and shot noise matter differently?", a: "Shots add noise in the counting of each sequence. The number of sequences matters for averaging out the differences between sequences, which are large for coherent errors." },
      { q: "Is the fit result biased?", a: "A fit of an exponential to noisy data is slightly biased for small samples. The lab's tests with many sequences show no bias to the precision shown." },
    ],
    related: ["what-randomized-benchmarking-is", "sequence-lengths-shots-and-precision", "coherent-and-incoherent-noise-in-rb"],
  },
  {
    slug: "coherent-and-incoherent-noise-in-rb",
    title: "Coherent and incoherent noise in benchmarking: the same average, a different spread",
    summary: "Why a coherent rotation and a depolarizing error with the same average infidelity give the same decay on average, how differently single sequences behave, and how many sequences are needed.",
    minutes: 7,
    sections: [
      {
        h: "Two errors with the same r",
        p: [
          "A rotation by 0.0775 rad about the x axis and depolarizing noise with p = 0.998 both have an average infidelity of 1.0 × 10⁻³. The twirl of the previous guide turns the rotation into depolarizing noise with the same p, so the average over all random sequences decays in the same way for both. The lab confirms this: the fitted r of both approaches 10⁻³ as the number of sequences grows.",
          "The difference lies in single sequences. In the lab's depolarizing simulation without shot noise, every sequence of the same length gives the same survival probability, which is the exact average. For a coherent rotation of 0.1 rad the survival of single sequences differs a lot from one to the next: at m = 20 the standard deviation over sequences is 0.033, and at m = 100 it is 0.126, against a mean of 0.856. The errors of a coherent rotation add up as rotations, in the way that depends on the particular sequence, and some sequences cancel them while others add them up.",
        ],
      },
      {
        h: "How many sequences are enough",
        p: [
          "The spread over sequences sets how many are needed to see the average. For a coherent error the standard error of the mean at one length is the standard deviation divided by the square root of the number of sequences, and with a standard deviation of 0.126 and 100 sequences it is 0.013. The decay between lengths is in the range of a few hundredths, so the fit is noisy. The table shows the result of fitting simulated data with 50 and with 1,000 sequences per length.",
          "For the coherent rotation of 0.1 rad, the channel value is 1.665 × 10⁻³. With 50 sequences the fit gives 3.9 × 10⁻⁴, which is 77 percent too low, and with 1,000 sequences it gives 1.669 × 10⁻³, which is within 0.3 percent. For 0.05 rad, the channel value is 4.17 × 10⁻⁴. With 50 sequences the fit finds no decay at all, and with 1,000 it gives 4.38 × 10⁻⁴, which is 5 percent high. For 0.2 rad the values are 6.64 × 10⁻³, 7.69 × 10⁻³ and 6.72 × 10⁻³. Depolarizing noise of 10⁻³ gives 9.999 × 10⁻⁴ with both. These are the lab's values, which are deterministic for the seed used.",
        ],
        table: "noise",
      },
      {
        h: "Worked example: relaxation",
        p: [
          "Relaxation and dephasing are incoherent, and they behave more like the depolarizing case. For a 50 ns gate with T1 = 50 µs and T2 = 40 µs the channel value is 5.83 × 10⁻⁴. The fit gives 5.97 × 10⁻⁴ with 50 sequences and 5.63 × 10⁻⁴ with 1,000, which are 2 percent high and 3.5 percent low. The second is a sampling fluctuation, because the lab's earlier tests with 40,000 sequences give 5.81 × 10⁻⁴. The spread between sequences is smaller than for a rotation of the same size, and the fit is accordingly better behaved with few sequences.",
          "The difference between the two kinds of noise is therefore not in the average, which is the same, but in how many experiments are needed and how the error grows in a long circuit, as the next section says.",
        ],
      },
      {
        h: "Why it matters beyond benchmarking",
        p: [
          "A coherent error accumulates in a long circuit as a rotation, so that N repetitions of a gate with a rotation θ give an angle Nθ and an infidelity growing as N². The Pulse Calibration Lab shows this: 4 times larger at N = 2, 16 times at N = 4 and 99 times at N = 10 for an amplitude error. An incoherent error of the same average size grows in proportion to N. After many gates, a device with only coherent errors can be much worse than the benchmarking number suggests, and the number itself, being an average over random sequences, does not warn about it. This is one of the points made in the literature on what the benchmarking number means, as I recall from the work of Proctor and colleagues.",
          "The reverse can also happen. A coherent error in the gates can be partly cancelled by the random sequences, and a computation with a structured sequence can see a larger or a smaller error than the average.",
        ],
      },
      {
        h: "Limits and common mistakes",
        list: [
          "Using a small number of sequences for a device with coherent errors. The fit may fail or may give a value that is far off, as the noise table shows.",
          "Believing a low benchmarking number means that coherent errors are small. It means that the average over random sequences is small.",
          "Looking only at the mean. The spread of the sequences is a useful check, and a large spread is a sign of coherent error.",
          "Comparing the numbers of two devices that used different numbers of sequences and lengths.",
          "Assuming the lab's numbers apply to a real gate set. The lab applies the same noise after every Clifford, which a real device does not do.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Types of noise tab, coherent rotation with 20 and with 2,000 sequences", href: "/randomized-benchmarking-lab" },
      { label: "Lab: Pulse Calibration Lab, repetition of a gate with an amplitude error", href: "/pulse-calibration-lab" },
      { label: "Dictionary: decoherence", href: "/dictionary/decoherence" },
    ],
    faq: [
      { q: "Why do coherent errors need more sequences?", a: "Because single sequences differ widely, the mean of a few is noisy. Depolarizing noise gives the same value for every sequence apart from shot noise." },
      { q: "Does randomized benchmarking detect coherent errors?", a: "It counts them in the average, and it does not distinguish them from incoherent ones, apart from the spread between sequences." },
      { q: "Which is worse in a long circuit?", a: "For the same average error, a coherent one, since its infidelity grows as the square of the length rather than in proportion to it. The lab shows this for an amplitude error." },
      { q: "Why does the 50-sequence fit for 0.05 rad fail?", a: "The decay over the lengths used is small, a few hundredths, and the sequence-to-sequence noise is as large, so the fit sees no decay." },
      { q: "Are the lab's fits repeatable?", a: "Yes. The random numbers use fixed seeds, so a table shows the same values each time. A different seed gives a different sampling error." },
    ],
    related: ["cliffords-twirling-and-the-error-rate", "sequence-lengths-shots-and-precision", "what-rb-does-not-tell-you"],
  },
  {
    slug: "sequence-lengths-shots-and-precision",
    title: "Sequence lengths, shots and precision: how to design an experiment",
    summary: "Which sequence length carries the most information, how the precision of r depends on the number of shots, and why the answer is almost independent of r.",
    minutes: 7,
    sections: [
      {
        h: "The shot-noise limit at one length",
        p: [
          "Suppose a benchmarking experiment measures the survival probability at a single length m with S shots in total, and suppose A and B are known. The survival is P = (1 + p^m)/2, and the number of successes in S shots has a variance of S P (1 − P). The standard error of P is then √(P(1 − P)/S), and the slope of P with respect to p is m p^(m−1)/2. Dividing the first by the second gives the standard error of p, and the error rate is r = (1 − p)/2, so the error of r is half of that of p.",
          "Written with x = p^m, the standard error of r is σr = p |ln p| √(1 − x²) / (2 |ln x| x √S). A random-sampling calculation with 100,000 simulated experiments agrees with this: for r = 0.01, S = 10,000 and the best length, it gives 2.47 × 10⁻⁴ and the formula gives 2.46 × 10⁻⁴. This is this page's derivation, and the lab prints it.",
        ],
        formula: ["σr = p |ln p| √(1 − x²) / (2 |ln x| x √S), x = p^m"],
      },
      {
        h: "The best length",
        p: [
          "The length enters only through x. The standard error is smallest where √(1 − x²)/(x |ln x|) is smallest, which a numerical search puts at x = 0.45. At that length the signal above one half has fallen to 45 percent of its starting value, which is a survival probability of 0.73. The best length is then m = ln 0.45/ln p, which is close to 0.4/r for small r.",
          "For r = 0.001 this is 398, for r = 0.01 it is 39 and for r = 0.05 it is 8. These are the values in the lab's table. The practical point is that sequences should reach lengths of the order of 1/r, so a device with an error of 10⁻³ needs sequences of hundreds of gates, and a device with 10⁻⁴ needs thousands.",
        ],
      },
      {
        h: "The precision is nearly independent of r",
        p: [
          "At the best length the factor in front of 1/√S is almost the same for all r. The relative standard error σr/r comes out as 2.5/√S for small r. The table gives 7.9 percent for 1,000 shots, 2.5 percent for 10,000, 0.79 percent for 100,000 and 0.25 percent for 1,000,000, at r = 0.001, and values within about 5 percent of those for r from 0.0005 to 0.05. This is a result of the model, and the lab observes it from the formula.",
          "In words: with 10,000 shots at the best length, the error rate is known to 2.5 percent, whether the gates are good or bad. This is a lower bound on the uncertainty of a real experiment, because it assumes that A and B are known and that the only noise is the counting of shots.",
        ],
        table: "precision",
      },
      {
        h: "What is left out",
        p: [
          "A real experiment fits A, B and p together, using many lengths, so the uncertainty of p is larger than the formula says. The lab does not quantify by how much. The covariance of the fit does, and in the script of the last guide the fitted error of r at 0.01 comes out as 3 × 10⁻⁴ for 30 sequences of 100 shots at 9 lengths, which is 3 percent, and the shot-noise limit for the same number of shots, 27,000, is 1.5 percent at the best length. The two are of the same order, and the fitted value is about twice the limit, which I would expect from fitting three parameters instead of one and from using lengths that are not all at the best one.",
          "Sequence-to-sequence scatter is the other missing piece. For coherent errors it can dominate, as the previous guide showed. The literature has bounds on the number of sequences needed to reach a given precision, and I recall that they are written in terms of the variance of the sequence fidelity, but I do not quote them here.",
        ],
      },
      {
        h: "Worked example: planning an experiment",
        p: [
          "Suppose gates are expected to have r = 0.005 and the goal is a result to 3 percent. The relative error at the best length is 2.5/√S, so S = (2.5/0.03)² = 6,900 shots at that length. The best length is 0.4/0.005 = 80 Cliffords. In practice one would spread the shots over several lengths around that value and use more than the minimum, because of the missing factors. A reasonable plan, in the spirit of the lab's default, is 14 lengths up to about 250, with 30 sequences of 100 shots each at every length, which is 42,000 shots. These are this page's arithmetic, not a recipe.",
        ],
      },
      {
        h: "Limits and common mistakes",
        list: [
          "Using lengths that are all much shorter than 1/r. The decay is then barely visible and r is poorly determined.",
          "Using lengths that are all much longer than 1/r. The signal is at its floor and tells nothing about r.",
          "Quoting the shot-noise limit as the uncertainty of an experiment. It is a lower bound.",
          "Taking many shots of a few sequences. For errors with a large sequence-to-sequence spread, it is the number of sequences that matters.",
          "Applying the formula when p is close to 1 and the best length exceeds the coherence-limited sequence length. The sequences then cannot reach the best length.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: How precise tab, move r and the number of shots", href: "/randomized-benchmarking-lab" },
      { label: "Lab: Decay and fit tab, vary the number of sequences", href: "/randomized-benchmarking-lab" },
      { label: "Guide: Interleaved randomized benchmarking", href: "/randomized-benchmarking-lab/interleaved-randomized-benchmarking" },
    ],
    faq: [
      { q: "Is more shots always better?", a: "Only up to the point where other noise dominates. For coherent errors, the number of different sequences matters more than the shots per sequence." },
      { q: "Why does the best length not depend on the shots?", a: "Because shots scale the whole error bar by 1/√S, and the shape of the error against length stays the same." },
      { q: "How flat is the minimum?", a: "In the lab's formula the error is within 50 percent of its minimum for lengths from about 0.2 to about 2.5 times the best one, and it is about 3 times the minimum at 4 times the best length. This is evaluated from the formula for r = 0.001, and it is not a general statement." },
      { q: "What if r is not known in advance?", a: "Start with a few lengths spread over several orders of magnitude, estimate r, then add lengths near 0.4/r. The lab's default does this by spacing lengths geometrically." },
      { q: "Does the formula hold for two qubits?", a: "The same argument applies with a different relation between r and p and a different noise model. The lab does not simulate it." },
    ],
    related: ["fitting-the-decay-and-spam", "coherent-and-incoherent-noise-in-rb", "what-rb-does-not-tell-you"],
  },
  {
    slug: "interleaved-randomized-benchmarking",
    title: "Interleaved randomized benchmarking: the error of one gate",
    summary: "How inserting one gate between the random Cliffords isolates its error, the formula for the estimate, and where the estimate is exact, approximate or only bounded.",
    minutes: 7,
    sections: [
      {
        h: "The idea",
        p: [
          "Standard benchmarking averages over all 24 Cliffords, so it cannot say which gate is the worst. Interleaved benchmarking measures one gate. A particular Clifford G, here an X rotation of half a turn, is inserted after every random Clifford. A sequence of length m has the form C₁, G, C₂, G, ..., C_m, G, followed by the recovery. It contains m copies of G and m random Cliffords, and it is compared with a reference experiment that has the same random Cliffords and no inserted gate.",
          "If the noise after G is different from the noise after a typical Clifford, the interleaved sequences decay differently from the reference ones. Fitting both gives a reference decay constant p_ref and an interleaved decay constant p_int, and the ratio of the two carries the error of G.",
        ],
      },
      {
        h: "The estimate",
        p: [
          "For depolarizing noise, each pair of a random Clifford and an interleaved G multiplies the Bloch vector by p_ref p_G, where p_G belongs to the inserted gate. Then p_int = p_ref p_G, so p_G = p_int/p_ref, and the error of G is r_G = (1 − p_int/p_ref)/2. This is this page's derivation for depolarizing noise. In the lab this estimate is exact for depolarizing noise on the gate: the true errors of 0.001, 0.005 and 0.02 are recovered as 9.998 × 10⁻⁴, 5.000 × 10⁻³ and 2.000 × 10⁻², both with 50 and with 1,000 sequences.",
          "The same formula is used when the noise is not depolarizing, and then it is an estimate. The published analysis, as I recall, gives bounds on how far it can be from the true error, in terms of the reference error and the decay constants, and I do not reproduce them here. The lab shows how the estimate behaves in one example, a coherent rotation on the X gate.",
        ],
        formula: ["p_int = p_ref × p_G (depolarizing noise)", "r_G = (1 − p_int / p_ref) / 2"],
        table: "interleaved",
      },
      {
        h: "Worked example: a coherent error on the gate",
        p: [
          "Let the reference noise be depolarizing with r = 0.002 and let the X gate have a rotation error about the x axis. For a rotation of 0.1 rad the true average infidelity is 1.665 × 10⁻³. The estimate from 50 sequences is 4.2 × 10⁻⁴, from 1,000 sequences it is 1.636 × 10⁻³, which is 1.7 percent low. For 0.05 rad the true value is 4.17 × 10⁻⁴, the estimate from 50 sequences is −4.9 × 10⁻⁵, which is negative and therefore meaningless, and from 1,000 it is 3.86 × 10⁻⁴, 7 percent low. For 0.2 rad the true value is 6.64 × 10⁻³ and the estimates are 4.99 × 10⁻³ and 6.50 × 10⁻³.",
          "Two lessons come from this. The estimate converges to the true value when there are many sequences, in this example. And a coherent error on the interleaved gate needs many sequences, as in the standard method, because the sequences scatter widely. The negative estimate for 50 sequences is what an estimate with too much noise looks like, and it shows that a result of this type should come with an uncertainty.",
        ],
      },
      {
        h: "What the lab's example does not show",
        p: [
          "The reference noise here is depolarizing and the same for every Clifford, which is the friendliest case for the theory. In a real device the noise differs between gates, so the reference sequences do not decay with one clean exponential, and the estimate of a single gate is less simple. The literature discusses this, in work by Wallman and others, as I recall, and the conclusion I remember is that a careful analysis needs more care than the formula gives. I do not rely on that memory for any number.",
          "A second limit is that the inserted gate must be a Clifford. The method does not cover non-Clifford gates directly, and for those other methods exist, which I do not describe here.",
        ],
      },
      {
        h: "Limits and common mistakes",
        list: [
          "Quoting the interleaved estimate without an uncertainty. It has both the statistical error of two fits and, in general, a systematic bound.",
          "Using the same random sequences for the reference and the interleaved experiments without noting it. The lab uses different seeds, so that the two fits are independent.",
          "Assuming a small estimate means a good gate. For coherent errors it is an average over random contexts and does not describe the gate in a particular circuit.",
          "Interleaving a gate that is not in the Clifford group.",
          "Reading the lab's convergence for one gate as a guarantee for all gates.",
        ],
        callout: "Interleaved benchmarking gives the error of a gate in the context of random Cliffords. It is a good way to compare calibrations of the same gate, and it is less suitable as a prediction of how that gate behaves inside one particular algorithm.",
      },
    ],
    tryIt: [
      { label: "Lab: Interleaved tab, depolarizing gate error", href: "/randomized-benchmarking-lab" },
      { label: "Lab: Interleaved tab, coherent gate error with 50 and with 2,000 sequences", href: "/randomized-benchmarking-lab" },
      { label: "Dictionary: gate fidelity", href: "/dictionary/gate-fidelity" },
    ],
    faq: [
      { q: "Why is the interleaved estimate exact for depolarizing noise?", a: "Because every pair of gates multiplies the Bloch vector by the product of the two depolarizing factors, so the decay constant of the interleaved sequences is exactly the product." },
      { q: "Can the estimate be negative?", a: "Yes, with finite data, as the lab shows for 0.05 rad and 50 sequences. A negative value means the statistical error is larger than the error to be measured." },
      { q: "Do I need a perfect reference?", a: "No. The reference gives p_ref for the average Clifford noise, and the estimate is the extra error of the inserted gate relative to it." },
      { q: "What gate is used in the lab?", a: "A half-turn rotation about x, the X gate, which is one of the 24 Cliffords." },
      { q: "Is the error of the gate per use?", a: "Yes. It is the average error each time the gate is applied inside the sequences, as an estimate." },
    ],
    related: ["cliffords-twirling-and-the-error-rate", "coherent-and-incoherent-noise-in-rb", "what-rb-does-not-tell-you"],
  },
  {
    slug: "what-rb-does-not-tell-you",
    title: "What randomized benchmarking does not tell you",
    summary: "The limits of a single benchmarking number: gate-dependent noise, coherent errors in structured circuits, leakage, crosstalk, scaling to many qubits, and how to read a quoted fidelity.",
    minutes: 7,
    sections: [
      {
        h: "An average over a particular ensemble",
        p: [
          "Randomized benchmarking is an average over random sequences of Cliffords, and its result describes that average. A quantum algorithm is not a random sequence of Cliffords. It has a structure, and errors that are harmless on average can matter for a structured circuit. The lab's own examples show how far apart the two can be. A coherent rotation of 0.1 rad and a depolarizing error of 1.665 × 10⁻³ give the same benchmarking number, and the Pulse Calibration Lab shows that repeating the coherent one makes its infidelity grow as the square of the number of repetitions, so that ten repetitions of a 1 percent amplitude error cost 99 times the error of one.",
          "The number is a good summary for comparing devices or calibrations under the same protocol, and for tracking a device over time. It is a weaker predictor of the result of a specific computation.",
        ],
      },
      {
        h: "Errors the simple protocol misses or blurs",
        list: [
          "Coherent errors. They are counted in the average and are not identified. The spread between sequences hints at them, and the lab's rotation example shows a standard deviation of 0.126 at m = 100, against none for depolarizing noise.",
          "Gate-dependent noise. If the noise is different for different gates, the decay need not be a single exponential, and the fitted number has a more complicated meaning. I recall that this is the subject of the papers of Proctor and colleagues and of Wallman, and I do not state their conclusions in detail. The lab uses one noise for all gates and so cannot show the effect.",
          "Leakage out of the qubit space. A transmon has higher levels, and a gate can leave population there. A simple fit of a single exponential does not separate leakage from other errors. The lab has no third level, and the Transmon Qubit Lab covers leakage on its own.",
          "Crosstalk. Gates on one qubit can disturb its neighbours. Benchmarking one qubit at a time does not see it, and benchmarking all qubits at once, which is done in practice, is a different experiment from the lab's.",
          "Non-Markovian noise. If the noise has memory, for example from a slow drifting parameter, the sequences are not independent, and the analysis changes.",
        ],
      },
      {
        h: "Scaling to many qubits",
        p: [
          "The reason for choosing the Cliffords is that the recovery gate can be computed efficiently on a classical computer for many qubits, which tomography cannot do. For two qubits the Clifford group is larger, and I recall its size as 11,520 up to a phase, so the sequences are still easy to compute. The number of physical gates per Clifford grows, and the error per Clifford of two qubits is dominated by the two-qubit gates it contains. The lab has one qubit only.",
          "For many qubits, the full group becomes impractical to sample as a single block, and variants are used that benchmark subsets or use other gate sets. I know of these in outline only, and I do not describe them.",
        ],
      },
      {
        h: "Worked example: reading a quoted fidelity",
        p: [
          "Suppose a paper reports a single-qubit gate fidelity of 99.9 percent from randomized benchmarking. Several questions have to be answered before the number can be used. Is it an average fidelity per Clifford, or per physical gate? If per Clifford, how many gates does a Clifford contain, as I recall about 1.9 on average in a common decomposition? Is it the average gate fidelity, an infidelity of 10⁻³ per Clifford, or a process fidelity, which would be 1.5 times larger in infidelity? Was it measured on one qubit at a time or on all at once? How many sequences and lengths were used, and was there a check for coherent errors?",
          "A decay-limited estimate gives a further check. A gate of 50 ns on a qubit with T1 = 50 µs and T2 = 40 µs has an average infidelity of 5.83 × 10⁻⁴ from relaxation and dephasing alone, as the lab shows. A benchmarked error close to that figure is consistent with a coherence-limited gate. A benchmarked error far above it points to control errors. This is this page's arithmetic with illustrative numbers.",
        ],
      },
      {
        h: "What to use alongside it",
        list: [
          "Calibration experiments of the Pulse Calibration Lab, which find coherent errors by amplifying them.",
          "Interleaved benchmarking, to find the error of a particular gate.",
          "Methods that reconstruct the gates in more detail. I recall that gate set tomography is one, and that the Delft paper listed on this site's research page used it, as that page says.",
          "Application-level tests, which measure what the device does on a specific task. The dictionary entry on cross-entropy benchmarking describes one.",
        ],
        callout: "A benchmarking number answers the question 'how noisy are these gates on average, in random contexts', and it answers it well. It does not answer 'will my circuit work', and treating it as if it did is the most common mistake in reading it.",
      },
    ],
    tryIt: [
      { label: "Lab: Types of noise tab, compare the spread for the coherent and the depolarizing case", href: "/randomized-benchmarking-lab" },
      { label: "Dictionary: cross-entropy benchmarking", href: "/dictionary/cross-entropy-benchmarking" },
      { label: "Future: benchmarking and verification", href: "/future/benchmarking-verification-future" },
    ],
    faq: [
      { q: "Is randomized benchmarking the best way to measure gate quality?", a: "It is the most widely used for its simplicity and its insensitivity to state preparation and measurement. It is not the most detailed, and it is used with other methods." },
      { q: "Why is the benchmarked error sometimes higher than the coherence limit?", a: "Because control errors, such as miscalibrated amplitude and frequency, add to the decay error. The Pulse Calibration Lab shows what they cost." },
      { q: "Can a gate have a good benchmarking number and a bad circuit result?", a: "Yes, if the errors are coherent and the circuit adds them up, or if there is crosstalk or leakage that the benchmarking did not probe." },
      { q: "What is a coherence-limited gate?", a: "A gate whose error is set by relaxation and dephasing during the gate time alone. In the lab it is t/(3T1) + t/(3Tφ)." },
      { q: "Does the lab say anything about two-qubit gates?", a: "No. It has one qubit. The protocol extends to more qubits and the lab does not simulate that." },
    ],
    related: ["coherent-and-incoherent-noise-in-rb", "interleaved-randomized-benchmarking", "what-randomized-benchmarking-is"],
  },
  {
    slug: "reproduce-the-rb-lab-in-python",
    title: "Reproduce the benchmarking lab in Python with NumPy and SciPy",
    summary: "A short script that builds the 24 Cliffords from the Hadamard and phase gates, simulates randomized benchmarking with density matrices, fits the decay, and checks the precision formula, with its output.",
    minutes: 7,
    sections: [
      {
        h: "Why check the lab against a different method",
        p: [
          "The lab represents each Clifford as a three-by-three rotation matrix of the Bloch vector, and each noise as an affine map on it. That is compact and fast, and it is also a different language from the usual one of unitary matrices and density matrices. If the two give the same survival probabilities, the representation is right. The script below builds the Cliffords from the Hadamard and phase gates, applies noise to two-by-two density matrices, and compares the results.",
          "It needs NumPy and SciPy. The first block generates the group, and the check that the group has 24 elements is a test of the lab's list of rotation matrices. The later blocks reproduce the decay, fit it and check the formula for the precision.",
        ],
      },
      {
        h: "The script",
        code: DEMO,
      },
      {
        h: "Output from one run",
        p: [
          "This is the output when the script was run for this guide. The random part uses a fixed seed, so a rerun gives the same numbers on the same library versions.",
        ],
        code: OUT,
      },
      {
        h: "What each part does",
        p: [
          "The function key removes the global phase of a gate so that two gates that differ only by a phase are recognised as the same. The loop applies the Hadamard and phase gates to every gate found so far until no new gate appears, which gives 24 gates. The function depolarize applies the channel ρ → pρ + (1 − p)I/2. The function survival draws m random gates, applies each followed by the noise, then applies the inverse of the product, followed by the noise, and returns the probability of |0⟩.",
          "In the third block, the script simulates 30 sequences of 100 shots at each of 9 lengths, with a measurement error of 3 percent, and fits A p^m + B with SciPy's curve_fit. The result is converted to r = (1 − p)/2. The fitted standard error comes from the covariance matrix of the fit, divided by two for the step from p to r.",
          "In the last block the script draws 100,000 simulated experiments of 10,000 shots at the best length and takes the spread of the resulting estimates of r. That spread is compared with the formula of the Sequence Lengths guide.",
        ],
      },
      {
        h: "How to read it",
        list: [
          "The first line confirms that the group has 24 elements, up to a global phase.",
          "The next three lines show that the density-matrix simulation reproduces the formula (1 + p^(m+1))/2 for depolarizing noise to six digits. The lab's own function gives the same numbers, and in a separate check with unitary gates and Kraus operators for rotation and relaxation noise, it agrees with a density-matrix calculation to 10⁻¹⁴.",
          "The fit line gives r = 0.01014 ± 0.0003, where the input was 0.01. The data had 3 percent measurement error and finite shots, and the fit absorbed that in A and B.",
          "The last line gives a standard error of 2.47 × 10⁻⁴ against 2.46 × 10⁻⁴ from the formula for r = 0.01 and 10,000 shots, at the best length of 39.6.",
        ],
      },
      {
        h: "Things to try",
        list: [
          "Add a small rotation about x after every gate and see how many sequences are needed for the fit to settle.",
          "Replace depolarize with a channel that has amplitude damping and dephasing, using Kraus operators, and compare with the formula r = t/(3T1) + t/(3Tφ).",
          "Insert a fixed Clifford between the random ones and reproduce the interleaved estimate.",
          "Print the standard deviation of single-sequence survival for the depolarizing and the rotation noise and compare with the values of the guide on coherent noise.",
        ],
      },
      {
        h: "Limits and common mistakes",
        list: [
          "Using a different convention for the recovery gate. It must undo the whole sequence, in the right order.",
          "Applying the noise to the state before the gate instead of after. For gate-independent noise the effect is small, and for other noise it can matter.",
          "Fitting with a starting guess far from the answer. The bounds in the script keep the fit sensible.",
          "Using too few sequences for coherent noise and trusting the result.",
          "Treating the check as validation of the physics. It confirms that the lab simulates its model correctly, and it does not show that the model describes a device.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: compare with the Decay and fit tab", href: "/randomized-benchmarking-lab" },
      { label: "Lab: compare with the How precise tab", href: "/randomized-benchmarking-lab" },
      { label: "Guide: Sequence lengths, shots and precision", href: "/randomized-benchmarking-lab/sequence-lengths-shots-and-precision" },
    ],
    faq: [
      { q: "Do I need SciPy?", a: "For the fit, yes, through curve_fit. The simulation itself needs only NumPy." },
      { q: "How long does the script take?", a: "A few seconds on an ordinary computer." },
      { q: "Why does the group-building loop work?", a: "The Hadamard and phase gates generate the Clifford group, so applying them repeatedly to the identity reaches all 24 elements up to a phase." },
      { q: "Is the random result the same on every machine?", a: "It uses a fixed seed, so it is the same for the same NumPy version. A different version of the random generator can give slightly different draws." },
      { q: "Can I use this for a real device?", a: "Not directly. The script simulates one ideal qubit with the same noise after every gate." },
    ],
    related: ["sequence-lengths-shots-and-precision", "fitting-the-decay-and-spam", "cliffords-twirling-and-the-error-rate"],
  },
];

export function getGuide(slug: string): RbGuide | undefined {
  return guides.find((g) => g.slug === slug);
}
