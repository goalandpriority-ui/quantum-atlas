export const TOMO_REVIEWED = "December 2026";

export type TomoSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  code?: string;
  table?: "one" | "two" | "physical" | "process";
};

export type TomoGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: TomoSection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: { label: string; note: string; href?: string }[] = [
  { label: "D. F. V. James, P. G. Kwiat, W. J. Munro and A. G. White, “Measurement of qubits,” Physical Review A (2001)", note: "A widely cited treatment of state tomography for one and two qubits, with linear reconstruction and maximum likelihood. Cited from memory." },
  { label: "Z. Hradil, “Quantum-state estimation,” Physical Review A (1997)", note: "An early proposal of maximum-likelihood estimation of quantum states. Cited from memory." },
  { label: "J. A. Smolin, J. M. Gambetta and G. Smith, “Efficient method for computing the maximum-likelihood quantum state from measurements with additive Gaussian noise,” Physical Review Letters (2012)", note: "The source, as I recall, of the eigenvalue projection used in this lab to turn an unphysical estimate into the closest physical one. Cited from memory." },
  { label: "I. L. Chuang and M. A. Nielsen, “Prescription for experimental determination of the dynamics of a quantum black box,” Journal of Modern Optics (1997)", note: "The standard method of quantum process tomography. Cited from memory." },
  { label: "R. Blume-Kohout, “Optimal, reliable estimation of quantum states,” New Journal of Physics (2010)", note: "A discussion of the problems of estimating states near the boundary, including estimates with negative eigenvalues. Cited from memory." },
  { label: "D. Gross et al., “Quantum state tomography via compressed sensing,” Physical Review Letters (2010)", note: "A method that needs fewer measurements when the state is nearly pure. Cited from memory." },
  { label: "H.-Y. Huang, R. Kueng and J. Preskill, “Predicting many properties of a quantum system from very few measurements,” Nature Physics (2020)", note: "The method known as classical shadows, which skips the full reconstruction. Cited from memory." },
];

const DEMO = `import numpy as np

rng = np.random.default_rng(7)
I2 = np.eye(2); X = np.array([[0, 1], [1, 0]], complex)
Y = np.array([[0, -1j], [1j, 0]]); Z = np.diag([1.0, -1.0]).astype(complex)
P = [I2, X, Y, Z]

bell = np.zeros(4, complex); bell[0] = bell[3] = 2 ** -0.5
rho_true = 0.8 * np.outer(bell, bell.conj()) + 0.2 * np.eye(4) / 4

def tomograph(rho, N):
    E = np.zeros((4, 4)); E[0, 0] = 1.0
    marg_a = {a: [] for a in (1, 2, 3)}; marg_b = {b: [] for b in (1, 2, 3)}
    for a in (1, 2, 3):
        wa, va = np.linalg.eigh(P[a])
        for b in (1, 2, 3):
            wb, vb = np.linalg.eigh(P[b])
            U = np.kron(va, vb)                       # product eigenbasis of the setting
            pr = np.clip(np.real(np.diag(U.conj().T @ rho @ U)), 0, None); pr /= pr.sum()
            freq = rng.multinomial(N, pr) / N         # N shots of this setting
            E[a, b] = freq @ np.kron(wa, wb)
            marg_a[a].append(freq @ np.kron(wa, np.ones(2)))
            marg_b[b].append(freq @ np.kron(np.ones(2), wb))
    for a in (1, 2, 3): E[a, 0] = np.mean(marg_a[a])
    for b in (1, 2, 3): E[0, b] = np.mean(marg_b[b])
    return sum(E[a, b] * np.kron(P[a], P[b]) for a in range(4) for b in range(4)) / 4

def project_physical(rho):
    w, V = np.linalg.eigh(rho)
    u = np.sort(w)[::-1]; css = np.cumsum(u) - 1       # projection of the eigenvalues onto the simplex
    k = np.nonzero(u - css / np.arange(1, 5) > 0)[0][-1]
    lam = np.maximum(w - css[k] / (k + 1), 0)
    return (V * lam) @ V.conj().T

def trace_distance(a, b):
    return 0.5 * np.abs(np.linalg.eigvalsh(a - b)).sum()

for N in (100, 1000):
    un = td_raw = td_proj = 0
    reps = 200
    for _ in range(reps):
        est = tomograph(rho_true, N)
        un += np.linalg.eigvalsh(est).min() < 0
        td_raw += trace_distance(est, rho_true)
        td_proj += trace_distance(project_physical(est), rho_true)
    print("N = %5d  unphysical %3.0f%%  trace distance raw %.4f  projected %.4f"
          % (N, 100 * un / reps, td_raw / reps, td_proj / reps))

# process tomography of a depolarizing channel with readout error
x, flip = 0.02, 0.02
axes = [np.array(v, float) for v in ([1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1])]
M_true = (1 - x) * np.eye(3)
def measure_bloch(v, N):
    return 2 * rng.binomial(N, (1 + (1 - 2 * flip) * v) / 2) / N - 1
outs = [measure_bloch(M_true @ s, 10 ** 6) for s in axes]
M_est = np.column_stack([(outs[2 * k] - outs[2 * k + 1]) / 2 for k in range(3)])
print("true infidelity %.4f, from process tomography with %.0f%% readout error %.4f"
      % ((3 - np.trace(M_true)) / 6, 100 * flip, (3 - np.trace(M_est)) / 6))
`;

const OUT = `N =   100  unphysical  84%  trace distance raw 0.1282  projected 0.1136
N =  1000  unphysical   0%  trace distance raw 0.0420  projected 0.0420
true infidelity 0.0100, from process tomography with 2% readout error 0.0295`;

export const guides: TomoGuide[] = [
  {
    slug: "what-quantum-state-tomography-is",
    title: "What quantum state tomography is: rebuilding a state from counts",
    summary: "Why a quantum state cannot be read off in one shot, how measuring many copies in several bases gives the Bloch vector, and what a first single-qubit reconstruction looks like.",
    minutes: 6,
    sections: [
      {
        h: "The problem",
        p: [
          "A qubit in a state ρ cannot be looked at directly. A measurement returns one bit, and the state is changed by it. If you have only one copy of the state you learn very little. If you can prepare the same state again and again, you can learn all of it. Quantum state tomography is the procedure of preparing many copies, measuring them in several different ways, and rebuilding the density matrix from the counts.",
          "The name borrows from medical tomography, where many views of an object from different angles are combined into one picture. Here the views are measurements in different bases.",
        ],
      },
      {
        h: "One qubit: three numbers",
        p: [
          "A single-qubit density matrix has three free real numbers. They are the expectation values of the three Pauli operators, which together make the Bloch vector (x, y, z), and the matrix is one half of the identity plus half of x times X, y times Y and z times Z. To estimate x, measure the qubit in the X basis many times. Each measurement gives plus one or minus one. The average of N results is an estimate of x. The same is done for y and z, so there are three settings, each with N shots.",
          "The lab's first tab does this. It prepares a state you choose, measures N copies in each of the three bases, and plots the estimated Bloch vector against the true one. Because the counts are random, the estimate is a little different each time, and 40 repeated experiments are drawn as dots so that the scatter can be seen.",
        ],
        formula: ["ρ = (1/2) (I + x X + y Y + z Z).", "Each component is estimated as 2k/N − 1, where k of N shots gave the outcome plus one."],
      },
      {
        h: "How noisy is the estimate",
        p: [
          "Each outcome of a measurement in basis i is plus one with probability (1 + r_i)/2, so the average of N shots has a spread of the square root of (1 − r_i²)/N. In the lab I checked this by simulation, with 4,000 experiments of 100 shots for a state with components 0.6, 0 and 0.5. The measured spreads were 0.079, 0.099 and 0.088, against 0.080, 0.100 and 0.087 from the formula. A component close to ±1 is therefore measured more precisely than one near zero, which is a property of counting statistics.",
          "To halve the spread you need four times as many shots. This one-over-square-root behaviour is the basic cost law of tomography, and the guide on statistical error comes back to it.",
        ],
        table: "one",
      },
      {
        h: "A state outside the ball",
        p: [
          "The true Bloch vector has a length of at most one. The estimate is a random vector around it, and nothing forces it to stay inside the ball. For a state on the surface, a little more than half of the lab's estimates lie outside, 59 percent at 30 shots per basis, 55 percent at 100 and 53 percent at 1,000. For a state of length 0.9 the share is 30, 11 and 0 percent, and for a length of 0.5 it is almost never. An estimate outside the ball has a negative eigenvalue, which no state has, and the guide on unphysical estimates deals with it.",
        ],
      },
      {
        h: "Worked example",
        p: [
          "Suppose the true state is on the z axis with length 0.8, so the vector is (0, 0, 0.8). Measuring with N = 100 shots in each basis, you expect x and y near zero with a spread of 0.1 each, since for a zero component the formula gives 1/√100. The z component has a spread of √(1 − 0.64)/10 = 0.06. A typical result might be (0.07, −0.12, 0.82). The estimated length is √(0.0049 + 0.0144 + 0.6724) = 0.83, close to the truth, and the state is physical. With a length of 1 in place of 0.8, the z estimate would be exactly 1 and the x and y noise would push the length above 1.",
          "This is my own arithmetic from the formula above, and the lab shows the same kind of numbers for any choice of state.",
        ],
        callout: "Tomography needs many identical copies of the state. It describes the state the source produces on average and not what any single copy did.",
      },
      {
        h: "Why Pauli bases",
        p: [
          "Any three measurement bases whose Bloch directions are independent would do, and the X, Y and Z bases are used because they are the ones that hardware implements most easily: a rotation of the qubit before a measurement in Z. They are also orthogonal, which makes the reconstruction a plain sum with no matrix to invert. Using other bases, or measuring more than three, is possible and can lower the error for a fixed number of shots. I do not simulate that.",
          "A related point is that each basis has to be measured on its own set of copies. The same copy cannot be measured in X and then in Z, because the first measurement changes it. So a total of 3N copies are used for N shots per basis, and this is what the lab's tables count as shots.",
        ],
      },
      {
        h: "What is assumed",
        list: [
          "The source produces the same state every time. If it drifts, the result is an average over the drift.",
          "The measurements are perfect and in the bases you think they are. The process tomography guide shows what happens when they are not.",
          "The measurements are independent, so that the counts follow a binomial law.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: One qubit tab, set the length to 1 and watch the dots", href: "/tomography-lab" },
      { label: "Dictionary: quantum state tomography", href: "/dictionary/quantum-state-tomography" },
      { label: "Lab: Density Matrix Lab, what the matrix means", href: "/density-matrix-lab" },
    ],
    faq: [
      { q: "Can tomography work with a single copy?", a: "No. A single copy gives one outcome. The method needs many copies of the same state, and the precision depends on how many." },
      { q: "Why three bases for one qubit?", a: "Because the state has three independent real parameters, and each Pauli measurement gives one of them." },
      { q: "Does the estimate converge to the true state?", a: "Yes. The spread falls as one over the square root of the number of shots, in this lab's measurements." },
      { q: "Is tomography the same as measuring the state?", a: "It is the way to infer it. Each shot is an ordinary measurement, and the state follows from the statistics." },
      { q: "Why would the estimate be outside the Bloch ball?", a: "Because counting noise moves the estimate in random directions, and for a state near the surface about half of the moves go outward." },
    ],
    related: ["measurement-settings-and-linear-inversion", "statistical-error-and-shot-noise", "unphysical-estimates-and-projection"],
  },
  {
    slug: "measurement-settings-and-linear-inversion",
    title: "Measurement settings and linear inversion for two qubits",
    summary: "How nine settings give the fifteen Pauli expectation values of two qubits, how the counts are combined, and how the density matrix is built by linear inversion.",
    minutes: 7,
    sections: [
      {
        h: "From one qubit to two",
        p: [
          "A density matrix of two qubits is a four-by-four Hermitian matrix with unit trace, which has 15 free real numbers. They can be taken to be the expectation values of the 15 products of Pauli operators other than the identity: X⊗I, Y⊗I, Z⊗I, I⊗X and so on up to Z⊗Z. Together with the identity, whose expectation value is one, these 16 operators form a basis, and the state is a sum of them.",
        ],
        formula: ["ρ = (1/4) Σ over a, b of E_ab (σ_a ⊗ σ_b), with σ_0 = I, σ_1 = X, σ_2 = Y, σ_3 = Z.", "E_ab = Tr(ρ σ_a ⊗ σ_b), and E_00 = 1."],
      },
      {
        h: "Nine settings, not fifteen",
        p: [
          "Measuring a product like X⊗Z does not need a separate experiment for each of the 15 values. Measure qubit 1 in the X basis and qubit 2 in the Z basis, and each shot gives two bits. The product of the two bits, plus or minus one, averages to the expectation of X⊗Z. The individual bits average to the single-qubit values X⊗I and I⊗Z. So each of the nine settings, with qubit 1 in X, Y or Z and qubit 2 in X, Y or Z, gives one two-qubit value and contributes to two single-qubit values.",
          "A single-qubit value such as Z⊗I appears in three settings, those with qubit 1 in Z. The lab averages the three estimates. This is a choice, and a better combination weights them by their uncertainty. For the lab's purposes the simple average is enough, and it is what the independent check in the Python guide does as well.",
        ],
      },
      {
        h: "From counts to the matrix",
        p: [
          "In a setting, the four outcomes are the pairs of bits, and N shots give four counts. If the counts are c_{++}, c_{+−}, c_{−+} and c_{−−}, the two-qubit expectation is (c_{++} + c_{−−} − c_{+−} − c_{−+})/N. The single-qubit values come from the sums of counts in which one bit is fixed. Putting the 15 estimates and the 1 into the formula above gives an estimated density matrix, and this procedure is called linear inversion because it inverts the linear relation between the state and the expectation values.",
          "Linear inversion is simple and fast, and it has two properties that matter. If the estimates were exact it would return the true state. And the estimate is unbiased: on average over many experiments it equals the true matrix. I checked the first one in the lab's engine. With 10^8 shots per setting, the largest entry error was 7 × 10^−5, which is the size that counting statistics predict.",
        ],
        table: "two",
      },
      {
        h: "The cost with the number of qubits",
        p: [
          "For n qubits there are 3^n settings and 4^n − 1 independent parameters. The table lists the exact counts. For 5 qubits that is 243 settings and 1,023 parameters, and for 10 qubits 59,049 and 1,048,575. At 1,000 shots per setting, ten qubits need about 59 million shots. The number of settings is not the only cost, since the precision per parameter also depends on the shots, and the guide on statistical error says what I measured.",
          "This is why full tomography is used for one, two or a handful of qubits, and not for a machine of dozens. It is a property of the object being measured: a general state of n qubits has exponentially many parameters.",
        ],
      },
      {
        h: "Which values are measured more precisely",
        p: [
          "Each two-qubit value E_ab, with a and b both non-identity, comes from one setting only, and its standard deviation is the square root of (1 − E²)/N. Each single-qubit value comes from three settings with separate shots, and the lab averages the three. The average of three independent estimates with the same spread has a spread smaller by the square root of three, so the single-qubit values are measured about 1.7 times more precisely than the two-qubit ones, for the same N. This is my own derivation from the counting formula, and it assumes an equal weighting of the three.",
          "The consequence is that the error of the reconstructed matrix comes mostly from the nine two-qubit correlations. If you wanted to spend shots unevenly, you would give them to those. The lab does not do that.",
        ],
      },
      {
        h: "Worked example",
        p: [
          "Take the Bell state with the lab's Pauli values: X⊗X = 1, Z⊗Z = 1, Y⊗Y = −1, and every other value 0. Linear inversion gives ρ = (1/4)(I + X⊗X − Y⊗Y + Z⊗Z). The matrix has the entry 1/2 in each of its four corners and zeros elsewhere, which is the projector on the Bell state. In an experiment with 100 shots per setting each value is off by about 0.1, and the lab's result is a matrix whose smallest eigenvalue is about −0.07 on average, which is not a state. The next guides explain why and what to do.",
        ],
        callout: "Linear inversion is exact in the limit of infinite statistics and unbiased at any finite number, and it does not guarantee a physical state.",
      },
      {
        h: "Common mistakes",
        list: [
          "Forgetting that a setting with the same Pauli on a qubit gives a single-qubit value also, and measuring more than needed.",
          "Mixing up the order of the qubits in the tensor product, which swaps X⊗Z and Z⊗X.",
          "Using a different normalisation: the factor 1/4 is for two qubits and 1/2^n in general.",
          "Treating the combined single-qubit values as independent of the two-qubit ones. They come from the same shots.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Two qubits tab, the Bell state at 1,000 shots", href: "/tomography-lab" },
      { label: "Lab: Entanglement Measures Lab, what a Bell state is", href: "/entanglement-measures-lab" },
      { label: "Dictionary: density matrix", href: "/dictionary/density-matrix" },
    ],
    faq: [
      { q: "Why is the identity term always 1?", a: "Because the trace of a density matrix is one, so the expectation of the identity is one." },
      { q: "Why nine settings for two qubits?", a: "Each qubit has three Pauli bases, and 3 times 3 is 9. Each setting yields one two-qubit value and two single-qubit ones." },
      { q: "Is linear inversion the best method?", a: "It is the simplest. The guide on maximum likelihood describes alternatives, which the lab does not simulate." },
      { q: "Does the lab's estimate depend on the order of the settings?", a: "No. The shots are independent." },
      { q: "How many shots in total does the lab use?", a: "Nine times N for N shots per setting. The Two qubits tab prints this." },
    ],
    related: ["what-quantum-state-tomography-is", "statistical-error-and-shot-noise", "unphysical-estimates-and-projection"],
  },
  {
    slug: "statistical-error-and-shot-noise",
    title: "Statistical error and shot noise: how the error falls with the number of shots",
    summary: "The one-over-square-root law for tomography, what the lab measured for one and two qubits, why mixed states need no more shots than pure ones, and how to budget the shots.",
    minutes: 7,
    sections: [
      {
        h: "The law",
        p: [
          "Every Pauli expectation value in tomography is an average of N random outcomes, so its error falls as one over the square root of N. The error in the reconstructed state is built from those errors, and it falls at the same rate. Ten times more shots buy about three times less error. The cost of precision is therefore steep: to go from a trace distance of 0.04 to 0.004 you need a hundred times as many shots.",
          "The lab's two-qubit tab shows this on a log-log plot, with a line of slope minus one half drawn through the first point for comparison. The measured points follow it closely.",
        ],
      },
      {
        h: "What the lab measured",
        p: [
          "For the Bell state with linear inversion, the mean trace distance between the estimate and the true state was 0.115 at 100 shots per setting, 0.038 at 1,000 and 0.012 at 10,000 (100 experiments per entry, from the physical-state table). Multiplying each by the square root of N gives 1.15, 1.20 and 1.20. With 200 experiments I measured 1.195 and 1.197 for the last two. So for this state the raw trace distance is close to 1.2 divided by the square root of the shots per setting, which is my own empirical finding for two qubits and one state, and I have not tested other sizes.",
          "The same law holds for single-qubit components, where the formula gives the spread directly, and for the process tomography of the next guides. In the lab's depolarizing example, the spread of the estimated infidelity was 0.0042 at 100 shots and 0.0004 at 10,000 shots, a factor of ten for a hundred times the shots.",
        ],
        table: "physical",
      },
      {
        h: "Pure and mixed states",
        p: [
          "The error depends on the state a little, and not as much as one might think. The table gives raw trace distances at 1,000 shots of 0.038 for the Bell state, 0.043 for the product state, 0.045 for the classical mixture and 0.046 for the maximally mixed state. A mixed state is slightly harder, because each Pauli outcome is closer to a fair coin and has the largest variance, and a pure state has some values at plus or minus one, which carry no noise. The difference is about 20 percent here.",
          "What differs strongly is whether the estimate is physical, which is the topic of the next guide.",
        ],
      },
      {
        h: "Budgeting shots",
        p: [
          "Suppose you want a trace distance of 0.01 for a two-qubit state like the lab's Bell state. Using 1.2 divided by the square root of N, the required N is (1.2/0.01)² = 14,400 shots per setting, and with nine settings that is about 130,000 shots. At a repetition rate of 1 kHz, this takes a bit over two minutes, and at 1 Hz more than a day. These are my own numbers from the lab's scaling, applied to a hypothetical rate. They are not a statement about any machine.",
          "For more qubits, the number of settings grows as 3^n and the number of parameters as 4^n. The shots per setting needed for a given error also grow, since the error of the whole matrix adds up the errors of many entries. I recall that the number of copies needed for a given accuracy grows exponentially with the number of qubits in the worst case, and I cite that from memory. I have simulated only one and two qubits, so I do not give a formula for n.",
        ],
      },
      {
        h: "A gate infidelity from tomography counts",
        p: [
          "The same law decides how well a gate error can be measured by process tomography. In the lab's depolarizing example, with a true infidelity of 0.0100, the infidelity found with 100 shots per basis scattered with a standard deviation of 0.0042 over 200 experiments, and with 10,000 shots the scatter was 0.0004. To measure a one percent infidelity to a precision of 0.001, the first figure scales to (0.0042/0.001)² × 100, about 1,800 shots per basis. This is my own scaling from the lab's two points, and it ignores any error in the preparation and the measurement, which the process guide shows can be much larger than the counting error.",
        ],
      },
      {
        h: "Worked example",
        p: [
          "You run tomography on a two-qubit state and find a trace distance estimate of 0.04 from 1,000 shots per setting. You want to be sure of 0.01. The error scales as one over the square root of N, so a factor of four in error needs a factor of sixteen in shots, which is 16,000 shots per setting, or 144,000 in all. If the state is far from the boundary, so that the estimate is physical, the same factor holds after projection. If the state is on the boundary, projection lowers the error by about 30 percent in the lab, and since shots go as the square of the error, about 8,000 shots per setting might suffice (0.7 squared is 0.49 of 16,000). That last figure is an extrapolation.",
        ],
        callout: "Precision costs shots as the inverse square of the error. A statement of tomography results is incomplete without the number of shots behind it.",
      },
      {
        h: "Where the shots go",
        p: [
          "In the lab the shots per setting are the same for all nine settings. A different split could lower the error for a given total, for example by giving more shots to the settings that matter most for a quantity of interest. If you only want the fidelity with the Bell state, the formula is (1 + ⟨X⊗X⟩ − ⟨Y⊗Y⟩ + ⟨Z⊗Z⟩)/4, so only the three settings XX, YY and ZZ are needed, a third of the shots for the same N. This is a consequence of the formula for the overlap, which I have not simulated in the lab, so treat it as a derivation and not a measurement.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Quoting an error without the number of shots and the number of repeated experiments.",
          "Forgetting that the settings share the shots: nine settings of N shots are 9N in all.",
          "Using the single-experiment error as the expected error. It varies from experiment to experiment, and the lab's means use 30 to 200 repeats.",
          "Extrapolating the 1.2 divided by the square root of N figure to other states or sizes.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Two qubits tab, read the slope of the plot", href: "/tomography-lab" },
      { label: "Guide: Randomized benchmarking, precision against shots", href: "/randomized-benchmarking-lab/sequence-lengths-shots-and-precision" },
      { label: "Lab: Pass or fail in the Quantum Volume Lab, another statistical test", href: "/quantum-volume-lab" },
    ],
    faq: [
      { q: "How many shots do I need?", a: "It depends on the accuracy wanted. For a two-qubit state like the lab's, the trace distance is about 1.2 divided by the square root of the shots per setting, so 14,400 per setting for 0.01." },
      { q: "Do more settings reduce the error?", a: "Not by themselves. The nine settings are all needed, and the error then falls with the shots per setting." },
      { q: "Is the error the same for every state?", a: "It differs a little. The lab finds about 20 percent more for a maximally mixed state than for a Bell state at 1,000 shots." },
      { q: "Does the one over square root law ever fail?", a: "At very small numbers of shots the estimates pile up at the boundary of the allowed set, and the law can break. In the lab's Bell example it still held from 30 to 10,000 shots, where the distance times the square root of N went from 1.15 to 1.20." },
      { q: "Is there a faster method?", a: "For some tasks, yes. The guide on limits mentions methods that estimate chosen properties with fewer measurements, cited from memory." },
    ],
    related: ["measurement-settings-and-linear-inversion", "unphysical-estimates-and-projection", "what-tomography-does-not-tell-you"],
  },
  {
    slug: "unphysical-estimates-and-projection",
    title: "Unphysical estimates and projection onto physical states",
    summary: "Why linear inversion often returns a matrix with negative eigenvalues, which states are affected, what projecting onto the nearest physical state does, and the pitfall for fidelity estimates.",
    minutes: 7,
    sections: [
      {
        h: "What goes wrong",
        p: [
          "A density matrix has three properties: it is Hermitian, its trace is one, and none of its eigenvalues is negative. Linear inversion guarantees the first two. The third fails whenever the counting noise pushes a small eigenvalue below zero. The estimate is then not a state, and quantities calculated from it, such as the entropy or the fidelity, may be meaningless or even outside their allowed range.",
        ],
      },
      {
        h: "Which states are affected",
        p: [
          "The risk depends on the true state. A state with every eigenvalue well above zero, like the maximally mixed one, would need a large error to produce a negative value. A state with eigenvalues at or near zero, like a pure state or a low-rank one, has them right at the edge, and noise of either sign sends about half of them below it. Because a two-qubit state has four eigenvalues and a pure one has three of them at zero, the chance that at least one goes negative is very high.",
          "The lab's table shows this. In 100 experiments per entry, the Bell state, the product state and the classical mixture of two basis states gave a negative eigenvalue in every experiment at 100, 1,000 and 10,000 shots per setting. The Bell state with 20 percent white noise, whose smallest eigenvalue is 0.05, was unphysical in 87 percent at 100 shots, and in none at 1,000 and 10,000. The maximally mixed state was never unphysical in this table. For these five states the pattern is the one that the argument predicts.",
          "The size of the problem shrinks with the shots. For the Bell state the mean smallest eigenvalue was −0.12 at 30 shots, −0.068 at 100, −0.020 at 1,000 and −0.0062 at 10,000, so it falls as one over the square root of N, but it never reaches zero, since the noise has both signs.",
        ],
        table: "physical",
      },
      {
        h: "The closest physical state",
        p: [
          "A simple fix is to replace the estimate by the physical state nearest to it. In the Frobenius norm this has a neat form. Diagonalise the estimate. Set the most negative eigenvalue to zero and subtract its deficit equally from all the other eigenvalues, then check whether the next one is negative, and repeat. The eigenvectors stay the same. This is equivalent to projecting the vector of eigenvalues onto the set of non-negative vectors that add to one. I recall it as a method from a paper by Smolin, Gambetta and Smith, cited from memory, and the lab and the Python guide implement it in two different ways that agree.",
          "I tested the lab's version against an independent implementation, which projects the eigenvalues onto the probability simplex with a sorting algorithm. For the Bell, noisy Bell and classical states at 100 and 1,000 shots, with 1,500 experiments each, the unphysical shares and trace distances agreed to within 0.002.",
        ],
      },
      {
        h: "What projection buys, and what it does not",
        p: [
          "For states on the boundary, projection reduces the distance to the true state. For the Bell state the raw trace distance of 0.038 at 1,000 shots became 0.026, a ratio of 0.70 that held at 10,000 shots (0.012 and 0.0084). For the classical mixture the gain was smaller, 0.045 to 0.041. For states away from the boundary there is no change, because the estimate is already physical. The maximally mixed state and the noisy Bell state at 1,000 shots show this.",
          "There is a trap for fidelity. The overlap of the raw estimate with a pure target is a linear function of the estimate, so its average is exactly the true fidelity. For the Bell state it averaged 1.0000 in the lab, even though single experiments gave values above one. After projection the estimate is a state and the overlap is at most one, but its average is now below the truth: 0.9899 at 1,000 shots and 0.9968 at 10,000 in the lab, where the true value is 1. This is an observation from 200 experiments, and it means that projection brings a downward bias to a fidelity estimate even while it improves the state.",
        ],
      },
      {
        h: "Worked example",
        p: [
          "Take an estimate with eigenvalues 1.0067, 0.0524, −0.0039 and −0.0551 (a real experiment from the lab with 100 shots per setting). The sum is 1. Set the most negative one to zero: the deficit is −0.0551. Spread it over the remaining three, 0.0551/3 = 0.0184 each, which would turn −0.0039 into −0.0223, still negative. So set it to zero as well, and the deficit is now −0.0590, which is spread over the two others. They become 1.0067 − 0.0295 = 0.9772 and 0.0524 − 0.0295 = 0.0229. The lab's result for this experiment was 0.9771 and 0.0229, with the other two zero. The small difference is rounding.",
          "The estimate came from a Bell state. The projected state is physical and close to pure, with eigenvalues 0.977 and 0.023, which is near the truth here. The algorithm gives low-rank results for any data near the boundary, so a reader should not take low rank as a measured fact.",
        ],
        callout: "Projection gives a valid state. It does not give a more truthful one in every sense, and for a pure target it lowers the fidelity estimate on average.",
      },
      {
        h: "Common mistakes",
        list: [
          "Reporting a fidelity above one, or an entropy of a matrix with negative eigenvalues.",
          "Projecting and then quoting the fidelity as an unbiased estimate.",
          "Assuming that more shots always remove the problem for pure states. The share stays at 100 percent in the lab's range.",
          "Forgetting that projection is one choice. Maximum likelihood and Bayesian methods are others, and give different answers near the boundary.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Unphysical estimates tab, compare the five states", href: "/tomography-lab" },
      { label: "Lab: Density Matrix Lab, eigenvalues of a density matrix", href: "/density-matrix-lab" },
      { label: "Guide: Maximum likelihood and other estimators", href: "/tomography-lab/maximum-likelihood-and-other-estimators" },
    ],
    faq: [
      { q: "Why can't I just ignore the negative eigenvalue?", a: "Because quantities such as fidelity, entropy and entanglement measures are defined for states, and for an unphysical matrix they can return nonsense or values outside their range." },
      { q: "Does projection need the eigenvectors?", a: "Yes. The eigenvectors are kept, and only the eigenvalues change." },
      { q: "Is the projected state the maximum-likelihood state?", a: "No. As I recall, the Smolin, Gambetta and Smith paper relates the projection to maximum likelihood for Gaussian noise, and for counts the maximum-likelihood state can differ. I cite that from memory, and the lab does not simulate maximum likelihood." },
      { q: "Why does the maximally mixed state never fail?", a: "Its smallest eigenvalue is 0.25, many standard errors above zero for the shots in the lab." },
      { q: "Does projection fix coherent errors?", a: "No. It addresses only the sign of the eigenvalues." },
    ],
    related: ["statistical-error-and-shot-noise", "maximum-likelihood-and-other-estimators", "what-tomography-does-not-tell-you"],
  },
  {
    slug: "maximum-likelihood-and-other-estimators",
    title: "Maximum likelihood and other estimators: other ways from counts to a state",
    summary: "What a likelihood is, why maximum likelihood always returns a physical state, where it and other estimators differ from linear inversion, and what the lab does and does not simulate.",
    minutes: 7,
    sections: [
      {
        h: "Estimators are choices",
        p: [
          "An estimator is a rule that turns counts into a state. Linear inversion is one rule. It is simple, and it can return something that is not a state. Other rules differ in what they guarantee, and none of them is the single correct one. The lab simulates two, linear inversion and linear inversion followed by projection to the nearest physical state, because those can be verified against independent code in a few lines. The estimators below are described from my memory of the literature, and I have not simulated them for this page.",
        ],
      },
      {
        h: "Maximum likelihood",
        p: [
          "Suppose a setting has outcomes i with probabilities p_i(ρ) = Tr(ρ E_i), where E_i is the projector for outcome i. If the counts are n_i, the likelihood of a candidate state ρ is the product of p_i(ρ) raised to the power n_i. The maximum-likelihood estimate is the physical state that makes the observed counts most probable. The search is over density matrices only, that is Hermitian, positive and with unit trace, so the result is a state by construction. I recall that the idea goes back to Hradil in 1997, and that James and colleagues gave a widely used iterative procedure for qubits in 2001. Both are cited from memory.",
          "Maximum likelihood has the advantage that it respects the physics. It has some less comfortable properties. When the data fit a pure state well, the estimate sits on the boundary of the set of states, and it can assign probability zero to outcomes that did not appear in a finite sample. A zero probability for an outcome that could happen is a strong claim from a few shots. I recall that Blume-Kohout has discussed this and proposed variants that avoid it, which I cite from memory.",
        ],
        formula: ["Likelihood L(ρ) = product over outcomes i of [Tr(ρ E_i)] to the power n_i.", "Estimate: the density matrix ρ that maximises L, among all with ρ ≥ 0 and Tr ρ = 1."],
      },
      {
        h: "Bayesian estimation",
        p: [
          "A Bayesian approach starts from a prior distribution over states, multiplies by the likelihood, and reports a summary of the resulting distribution, for example its mean. The mean of a distribution on the set of states is itself a state, since the set is convex, so the result is always physical. It is also never exactly on the boundary unless the prior is. The price is that the answer depends on the prior, which has to be chosen, and the computation is heavier. The lab does not do this.",
        ],
      },
      {
        h: "Compressed sensing and other shortcuts",
        p: [
          "When you know that the state is nearly pure, it has fewer parameters than a general state, and fewer measurement settings can be enough. I recall that a paper by Gross and colleagues showed this for states of low rank, using random Pauli measurements, and I cite that from memory. The saving is large for many qubits and is not visible for one or two. Another family, which I recall under the name classical shadows, gives up the full reconstruction and estimates many chosen properties from random measurements. The guide on limits says more.",
        ],
      },
      {
        h: "What the lab's projection corresponds to",
        p: [
          "The lab's projection is the closest physical state in the Frobenius norm, which minimises the sum of squared differences of the matrix entries. It is not the maximum-likelihood state for counts, because it ignores the probabilities attached to each outcome and treats all entries alike. I recall that the Smolin, Gambetta and Smith paper relates it to maximum likelihood when the noise on the measured values is Gaussian with equal variance, which is a good approximation for many shots. I cite this from memory.",
          "In the lab the projection brought the trace distance of a Bell state estimate down to 0.70 of the raw value at 1,000 and 10,000 shots, and for the classical mixture to 0.91 (0.0405 against 0.0447). Neither is a statement about maximum likelihood, which may do better or worse. If you need the best estimate for a real experiment, use a library that implements the estimator you choose, and state which one.",
        ],
      },
      {
        h: "Worked example: one qubit",
        p: [
          "Suppose 100 shots per basis give the estimated Bloch vector (0.12, 0.10, 0.99). Its length is the square root of 0.0144 + 0.0100 + 0.9801, which is 1.0022, slightly outside the ball. The eigenvalues of the estimate are (1 ± 1.0022)/2, which is 1.0011 and −0.0011. Projection sets the negative one to zero and takes its deficit from the other, giving 1 and 0, a pure state along the estimated direction, with vector (0.12, 0.10, 0.99)/1.0022 = (0.1197, 0.0998, 0.9878). This is my own arithmetic for a made-up estimate.",
          "A maximum-likelihood estimate would also be on the surface here, but I have not computed it for these counts and do not claim it is the same point. The two can differ because the likelihood weighs the three bases by their counts.",
        ],
      },
      {
        h: "How to report a result",
        p: [
          "A tomography result should say which estimator produced it, how many shots each setting had, and how many repeated experiments the quoted error comes from. A bare fidelity of 0.97 does not say whether it is a linear estimate, which is unbiased and sometimes above one, or a physical estimate, which is below the truth on average near the boundary, as the lab's Bell example shows. With the numbers of the lab, 1.0000 and 0.9899 at 1,000 shots, the difference between the two readings is a full percent for a state whose true fidelity is 1.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Saying 'tomography' without saying which estimator was used.",
          "Assuming that a physical estimate is a correct estimate. Maximum likelihood can be confidently wrong near the boundary.",
          "Comparing results from different estimators at the same shot count.",
          "Assuming the lab's projection is maximum likelihood.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Unphysical estimates tab, raw against projected", href: "/tomography-lab" },
      { label: "Guide: Unphysical estimates and projection", href: "/tomography-lab/unphysical-estimates-and-projection" },
      { label: "Dictionary: quantum state tomography", href: "/dictionary/quantum-state-tomography" },
    ],
    faq: [
      { q: "Does maximum likelihood always give a state?", a: "Yes, because it searches only among density matrices." },
      { q: "Is maximum likelihood unbiased?", a: "Not in general. Constraining the estimate to the set of states introduces a bias near the boundary, as the lab's projection also shows for fidelity." },
      { q: "Which estimator should I use?", a: "It depends on the aim and on the data. I recommend stating the estimator and the number of shots, and comparing two methods if the conclusion matters." },
      { q: "Does the lab compute error bars?", a: "It shows the scatter over repeated experiments. Error bars from a single experiment need methods such as the bootstrap, which the lab does not run." },
      { q: "Can I use fewer settings if I know the state is pure?", a: "In principle yes, for many qubits, using methods like compressed sensing. For one or two qubits the saving is small." },
    ],
    related: ["unphysical-estimates-and-projection", "what-tomography-does-not-tell-you", "statistical-error-and-shot-noise"],
  },
  {
    slug: "process-tomography-and-readout-error",
    title: "Process tomography and how readout error becomes gate error",
    summary: "How a single-qubit channel is reconstructed from six input states, how the average gate infidelity follows from the matrix, and why preparation and measurement errors show up as gate errors.",
    minutes: 7,
    sections: [
      {
        h: "From states to processes",
        p: [
          "A gate or a noise process takes any input state to an output state. For one qubit and the maps of this lab, the action on the Bloch vector is affine: the output is a three-by-three matrix M times the input, plus a shift vector t. Nine numbers in M and three in t describe it completely, in the lab's model. Process tomography finds them by sending in known states, doing state tomography on the outputs, and solving for M and t.",
          "The lab uses six inputs, along plus and minus x, y and z. For an input along the plus z axis the output vector is M's third column plus t, and for the minus z axis it is minus that column plus t. Half the difference gives the column and the average gives t. Doing this for the three axes gives all of M and three estimates of t, which are averaged. I recall that this is the standard approach in outline, going back to Chuang and Nielsen and to others in 1997, and I cite that from memory.",
        ],
        formula: ["Output Bloch vector = M × input vector + t.", "Column k of M = (output for plus k − output for minus k)/2.", "t = average of all six outputs."],
      },
      {
        h: "The average gate infidelity",
        p: [
          "For a pure input state s the fidelity of the output with the input is (1 + s·(M s + t))/2. Averaging over all directions s gives 1/2 + (Tr M)/6, because the average of s·t is zero. The average gate infidelity is therefore (3 − Tr M)/6. This is the same formula as in the Randomized Benchmarking Lab, and it can be applied to the matrix found by tomography.",
          "The table gives three channels. A depolarizing channel of strength 0.02 has M equal to 0.98 times the identity, so the infidelity is (3 − 2.94)/6 = 0.0100. A rotation about x by 0.1 rad has the trace 1 + 2 cos(0.1) and an infidelity of 0.001665. Amplitude damping with strength 0.05 has an infidelity of 0.01677.",
        ],
        table: "process",
      },
      {
        h: "Errors that are not the gate's",
        p: [
          "The reconstruction assumes the input states are exactly along the axes and the measurements are exact. If a measurement reports the wrong bit with probability e, every measured Bloch component is shrunk by the factor 1 − 2e. The output vectors are scaled, so M and t are scaled by the same factor. If preparation flips the input with probability a, the input vector is shrunk by 1 − 2a, and M is scaled by it, and t is not. So the reconstructed trace is (1 − 2a)(1 − 2e) times the true one.",
          "For a channel with M equal to (1 − x) times the identity, the infidelity found is (1 − (1 − 2a)(1 − 2e)(1 − x))/2. With a = 0 and e = 0.02 and x = 0.02, this gives 0.0296, and the lab's tomography with a million shots per basis gave 0.0297 in the table and 0.02964 in a separate run. With a and e both 0.02 it gives 0.0484, and the lab gave 0.04846. This formula is my own derivation, and the simulations agree with it.",
        ],
      },
      {
        h: "Readout error looks like gate error",
        p: [
          "The consequence is stark. For a perfect gate, with M the identity, the infidelity found is (1 − (1 − 2a)(1 − 2e))/2, which is close to a + e. A measurement error of 2 percent adds about 2 percent of infidelity to every gate, whatever the gate. In the table, the rotation of 0.1 rad has a true infidelity of 0.0017, and with a 1 percent measurement error the tomography reports 0.0117 and with 5 percent 0.0516. The gate was not worsened. The measurement was.",
          "Randomized benchmarking avoids this by the structure of its experiment, as the Randomized Benchmarking Lab shows: the preparation and measurement errors change the height and the floor of the decay curve and not its rate. This is why benchmarking is used for gates whose error is below the measurement error, and tomography is used where the detail of the map matters. It is also why tomography of a good gate needs a good measurement.",
        ],
      },
      {
        h: "Worked example",
        p: [
          "A gate with a true infidelity of 0.002 is measured by process tomography on a device with a readout error of 1.5 percent and a preparation error of 0.5 percent. The reconstructed trace of M is shrunk by (1 − 0.03)(1 − 0.01) = 0.9603. For a gate with M near the identity, TrM is about 3 − 6 × 0.002 = 2.988, so the reconstructed trace is about 2.869 and the reported infidelity is (3 − 2.869)/6 = 0.0218. That is about ten times the true value, and 0.0198 of it comes from the preparation and the measurement. These numbers are my own arithmetic for an imagined device.",
          "A reader of a tomography result for a gate should ask how the preparation and measurement errors were treated. If they were not, the number is an upper bound on the gate error and not an estimate of it.",
        ],
        callout: "Process tomography measures the combination of the gate, the preparation and the measurement. Only if the last two are perfect, or corrected, is it the gate alone.",
      },
      {
        h: "Common mistakes",
        list: [
          "Reading the reconstructed infidelity as the gate error when the measurement error is not small compared with it.",
          "Assuming that the shift t is unaffected: measurement error scales it, and preparation error does not.",
          "Forgetting that the reconstruction need not be a physical channel. The lab does not constrain it.",
          "Using too few shots. In the lab's depolarizing example, 100 shots per basis scatter the infidelity by 0.0042, which is 42 percent of the true value.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Process tab, raise the measurement error and read the plot", href: "/tomography-lab" },
      { label: "Lab: Randomized Benchmarking, insensitive to this error", href: "/randomized-benchmarking-lab/what-randomized-benchmarking-is" },
      { label: "Lab: Quantum Channels Lab, how a channel acts on states", href: "/quantum-channels-lab" },
    ],
    faq: [
      { q: "Why six input states?", a: "Three axes with two directions each. The difference of the plus and minus outputs gives each column of M, and their average gives the shift." },
      { q: "Does the lab model two-qubit processes?", a: "No. The lab does one-qubit processes only, and the number of parameters of a two-qubit process is 240." },
      { q: "How can I separate the gate error from readout error?", a: "By calibrating the readout and correcting for it, or by using a method that is insensitive to it, such as randomized benchmarking. The lab shows the problem and does not simulate a correction." },
      { q: "Is the reconstructed process always physical?", a: "Not necessarily. The lab's reconstruction is a direct inversion and can fail to be a valid channel with few shots." },
      { q: "Why is preparation error handled differently from measurement error?", a: "Preparation scales the input, which scales M only. Measurement scales the output, which scales both M and t." },
    ],
    related: ["what-tomography-does-not-tell-you", "statistical-error-and-shot-noise", "reproduce-the-tomography-lab-in-python"],
  },
  {
    slug: "what-tomography-does-not-tell-you",
    title: "What tomography does not tell you",
    summary: "The limits of tomography: the exponential cost, the dependence on perfect measurements, the assumption of identical copies, and what other methods can do where tomography cannot.",
    minutes: 7,
    sections: [
      {
        h: "It does not scale",
        p: [
          "A general state of n qubits has 4^n − 1 independent parameters, and full tomography needs 3^n measurement settings. The cost table lists them: 1,023 parameters and 243 settings for five qubits, and about a million parameters and 59,049 settings for ten. The lab's measured error law, about 1.2 divided by the square root of the shots per setting for a two-qubit state, was not tested for larger sizes, and I recall that the number of copies needed for a given accuracy also grows quickly with n, which I cite from memory. Whatever the exact figure, the method is practical for a few qubits. The classical memory to store the matrix is itself 4^n numbers.",
          "So tomography is a tool for small systems: single qubits, a pair of qubits in an entangling experiment, or a few qubits in a research demonstration. It is not a way to certify a processor with dozens of qubits.",
        ],
      },
      {
        h: "It trusts the measurements",
        p: [
          "Tomography assumes that the measurements are perfect and in the bases that were intended. The process guide shows what happens otherwise: a measurement error of 2 percent adds about 0.02 to the reconstructed infidelity of any gate, by the formula (1 − (1 − 2a)(1 − 2e)(1 − x))/2. For state tomography, a readout error shrinks every Pauli value by 1 − 2e, and the reconstructed state looks more mixed than it is. For a qubit with e = 2 percent, a pure state would be reported with a Bloch length of about 0.96.",
          "Randomized benchmarking is built to avoid this, as the Randomized Benchmarking Lab shows, and it is why the two methods are used together. A method that estimates the measurement and the gates together, without assuming either is perfect, is called gate set tomography, and I recall that it exists and is used on small devices. I do not describe it in detail and I have not simulated it.",
        ],
      },
      {
        h: "It assumes identical copies",
        p: [
          "The statistics assume that every shot comes from the same state and the same measurement. If the source drifts, for example if a frequency wanders over minutes, the shots in the different bases are from different states, and the combination is not any state in particular. The three bases of a single qubit are often measured one after another, so a drift between them looks like a rotation or a loss of purity. The lab does not simulate drift.",
        ],
      },
      {
        h: "It does not choose the question",
        p: [
          "Reconstructing the whole matrix answers every question about the state, at the price of the cost above. If you want only one quantity, such as the fidelity with a target state, most of the matrix is not needed. The two-qubit Bell fidelity, for instance, needs only three of the nine settings, from the formula (1 + ⟨X⊗X⟩ − ⟨Y⊗Y⟩ + ⟨Z⊗Z⟩)/4. I recall that more general methods estimate many chosen properties from random measurements without reconstructing the state, under the name classical shadows, and I cite Huang, Kueng and Preskill from memory. I do not simulate it.",
        ],
      },
      {
        h: "It does not say what caused the error",
        p: [
          "A reconstructed state that differs from the target tells you that something is wrong, and not what. A mixed state might come from decoherence, from errors in the preparation, from a drift, or from a measurement error. The tomography of a process gives more, since it separates a rotation from a shrinking, as the lab's three channels show: the rotation has a large off-diagonal part in M and the damping has a shift t. It does not separate the gate from the preparation and measurement.",
        ],
      },
      {
        h: "Worked example: comparing tomography and benchmarking",
        p: [
          "Take a gate with a true infidelity of 0.002 and a device with a readout error of 1.5 percent and a preparation error of 0.5 percent. Process tomography reports about 0.0218, ten times too high. Randomized benchmarking of the same gate, in the lab's model, reports the gate's own error as long as the preparation and measurement errors are the same for every sequence, since they only change the prefactor of the decay curve. The cost is that benchmarking gives one number for the average of a set of gates and none of the detail of the map. This is a comparison of the two methods in the lab's model, from my own arithmetic, and it is not a general statement about all experiments.",
        ],
        callout: "Tomography gives the most detail and the highest cost, and depends the most on the measurement being right. Use it where the detail matters and the system is small.",
      },
      {
        h: "Practical advice",
        p: [
          "If you run tomography yourself, three habits help. Interleave the settings and repeat the whole set several times, instead of taking all the shots of one basis in a row, so that a slow drift is spread over all the bases. Calibrate the measurement with known states before the run, and report the result with and without a correction for it. And report the number of shots for each setting, since without it the reader cannot judge the error. These are my own recommendations, from the way the lab's numbers depend on shots and measurement error, and they are not a protocol from the literature.",
        ],
      },
      {
        h: "Questions to ask of a tomography result",
        list: [
          "How many qubits and how many shots per setting?",
          "Which estimator was used, and was the result projected or constrained?",
          "How were the measurement and preparation errors treated?",
          "Is the quoted fidelity biased by the estimator?",
          "Was the source stable over the measurement time?",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Process tab, compare the true and reported infidelity", href: "/tomography-lab" },
      { label: "Lab: Randomized Benchmarking, the method that ignores SPAM", href: "/randomized-benchmarking-lab" },
      { label: "Future: benchmarking and verification", href: "/future/benchmarking-verification-future" },
    ],
    faq: [
      { q: "Can tomography be used on a large processor?", a: "Not in full. The cost grows exponentially in the number of qubits, so it is applied to a few qubits at a time, or replaced by methods that estimate chosen quantities." },
      { q: "Why can the reconstructed state look more mixed than the real one?", a: "Because readout error shrinks every measured Pauli value, and the estimate then has a shorter Bloch vector than the truth." },
      { q: "Is tomography better than randomized benchmarking?", a: "They answer different questions. Tomography gives detail and trusts the measurements, and benchmarking gives one number and does not." },
      { q: "What is gate set tomography?", a: "As I recall, a method that reconstructs the gates together with the preparation and the measurement, without assuming any of them. I do not simulate it here." },
      { q: "Can I use tomography to check an entangled state?", a: "Yes for two or three qubits. For more qubits, methods that measure a witness or a fidelity directly are cheaper." },
    ],
    related: ["process-tomography-and-readout-error", "maximum-likelihood-and-other-estimators", "what-quantum-state-tomography-is"],
  },
  {
    slug: "reproduce-the-tomography-lab-in-python",
    title: "Reproduce the tomography lab in Python with NumPy",
    summary: "A short script that simulates two-qubit tomography with nine settings, rebuilds the state by linear inversion, projects it onto physical states and shows readout error appearing as gate error, with its output.",
    minutes: 7,
    sections: [
      {
        h: "Why a second implementation",
        p: [
          "The lab samples the nine settings from the Pauli expectation values, using binomial draws, and finds the closest physical state with a rank-based algorithm. The script below does the sampling a different way, by rotating into the eigenbasis of each setting and drawing a multinomial sample of the four outcomes, and it projects the eigenvalues onto the probability simplex with a sorting method. If the two agree on the statistics, the lab's engine simulates its description. They did: with 1,500 experiments per entry for the Bell state, the noisy Bell state and the classical mixture at 100 and 1,000 shots, the unphysical shares and trace distances agreed to within 0.002.",
          "It needs NumPy only. The first part makes the true state, the second does the tomography, the third projects, and the last is a short process tomography with readout error.",
        ],
      },
      {
        h: "The script",
        code: DEMO,
      },
      {
        h: "Output from one run",
        p: [
          "This is the output when the script was run for this guide, with the fixed seed in the first line. A rerun with the same library versions gives the same numbers.",
        ],
        code: OUT,
      },
      {
        h: "How to read it",
        list: [
          "The true state is the Bell state with 20 percent white noise, whose smallest eigenvalue is 0.05. At 100 shots per setting 84 percent of the 200 experiments were unphysical, against 87 percent in the lab's table with 100 experiments, a difference within the sampling error of about 4 points. At 1,000 shots none was.",
          "The trace distance fell from 0.128 to 0.042, a factor of 3.05 for ten times the shots, near the square root of ten. This is the one-over-square-root law of the statistical error guide.",
          "Projection lowered the distance at 100 shots, from 0.1282 to 0.1136, and made no difference at 1,000, because the estimates were already physical. The lab's table has 0.1295 and 0.1141 at 100 shots.",
          "The last line shows readout error becoming gate error. A depolarizing channel of true infidelity 0.0100 is reported as 0.0295 when each measurement flips the bit with probability 2 percent, with a million shots per basis. The formula of the process guide gives 0.0296.",
        ],
      },
      {
        h: "What each part does",
        p: [
          "The function tomograph builds the product eigenbasis for each of the nine settings, computes the outcome probabilities of the true state in it, draws N shots, and converts the frequencies into the two-qubit value and the two single-qubit values. The single-qubit values are averaged over the three settings that contain them. The density matrix is the sum of the 16 Pauli products weighted by the values, divided by 4.",
          "The function project_physical diagonalises the estimate, projects the eigenvalues onto the set of non-negative vectors that add to one, and rebuilds the matrix with the same eigenvectors. The final block sends the six axis states through a depolarizing map, applies a readout flip by shrinking each measured component by 1 − 2 × flip, samples with a binomial law, and solves for the matrix M from half the differences of the plus and minus outputs.",
        ],
      },
      {
        h: "How the two implementations compared",
        p: [
          "The comparison used 1,500 experiments per entry, with the lab's engine on one side and a script of the same structure as this one on the other. The numbers below are unphysical share, raw trace distance and projected trace distance, with the lab first.",
        ],
        list: [
          "Bell state, 100 shots: 100 percent, 0.1196 and 0.0816 for the lab; 100 percent, 0.1197 and 0.0820 for the script.",
          "Bell state, 1,000 shots: 100 percent, 0.0375 and 0.0262; 100 percent, 0.0378 and 0.0265.",
          "Bell state with noise, 100 shots: 84.4 percent, 0.1299 and 0.1156; 84.5 percent, 0.1289 and 0.1143.",
          "Bell state with noise, 1,000 shots: 0.2 percent, 0.0408 and 0.0408; 0.1 percent, 0.0410 and 0.0410.",
          "Classical mixture, 100 shots: 100 percent, 0.1359 and 0.1165; 100 percent, 0.1353 and 0.1163.",
          "Classical mixture, 1,000 shots: 100 percent, 0.0430 and 0.0381; 100 percent, 0.0430 and 0.0383.",
        ],
      },
      {
        h: "Why agreement of averages is a limited check",
        p: [
          "Two programs can agree on averages and still differ on single experiments, for instance if they use different conventions for the qubit order. The check is therefore good at finding errors in the statistics, such as a wrong variance or a wrong projection, and poor at finding a swap of two labels. The statistical error is about 0.001 for a trace distance average over 1,500 experiments, from the scatter of a single experiment of about 0.04, which is why differences below 0.002 are accepted as agreement. For a stricter test, feed both programs the same list of expectation values and compare the matrices. I did that for the linear inversion with a very large number of shots, where the lab's matrix matched the true state to 7 × 10^−5 in each entry, and I did not do it with random values.",
        ],
      },
      {
        h: "Things to try",
        list: [
          "Change the true state to the Bell state without noise and see that every experiment is unphysical.",
          "Add a preparation error by shrinking the input vectors, and compare with the formula for a and e.",
          "Use the different weights for the single-qubit averages and see whether the trace distance changes.",
          "Replace the projection with a plain clipping of negative eigenvalues followed by a renormalisation, and compare the distance. I have not tried this.",
        ],
      },
      {
        h: "Limits and common mistakes",
        list: [
          "Comparing a single run with the lab. Only averages over many experiments are comparable.",
          "Forgetting the ordering of the qubits in the Kronecker product.",
          "Taking the trace distance of an unphysical estimate as a distance between states. It is a distance between Hermitian matrices.",
          "Treating the check as validation of the physics. It confirms that the lab simulates its model correctly, and it does not show that the model describes a device.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: compare with the Unphysical estimates tab", href: "/tomography-lab" },
      { label: "Lab: compare with the Process tab", href: "/tomography-lab" },
      { label: "Guide: Unphysical estimates and projection", href: "/tomography-lab/unphysical-estimates-and-projection" },
    ],
    faq: [
      { q: "Do I need SciPy?", a: "No. The script uses NumPy only." },
      { q: "How long does it take?", a: "Under a second on an ordinary computer." },
      { q: "Why rotate into the eigenbasis of each setting?", a: "Because a measurement of a Pauli product has the product eigenvectors as outcomes, and the probabilities are the diagonal of the state in that basis." },
      { q: "Will I get the same numbers as the lab?", a: "Only on average. The random draws are different, and the averages agree within their sampling errors." },
      { q: "Can I do three qubits?", a: "Yes, with 27 settings and a 8 by 8 matrix, by extending the loops. I have not run it." },
    ],
    related: ["unphysical-estimates-and-projection", "process-tomography-and-readout-error", "statistical-error-and-shot-noise"],
  },
];

export function getGuide(slug: string): TomoGuide | undefined {
  return guides.find((g) => g.slug === slug);
}
