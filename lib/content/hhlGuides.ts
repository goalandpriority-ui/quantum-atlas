export const HHL_REVIEWED = "December 2026";

export type HSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  code?: string;
  table?: "clock" | "kappa" | "four" | "scaling";
};

export type HHLGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: HSection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: { label: string; note: string; href?: string }[] = [
  { label: "A. W. Harrow, A. Hassidim and S. Lloyd, “Quantum algorithm for linear systems of equations,” Physical Review Letters (2009)", note: "The original algorithm. Cited from memory; see the research page on this site." },
  { label: "S. Aaronson, “Read the fine print,” Nature Physics (2015)", note: "A short commentary on the input and output caveats of quantum machine learning algorithms such as HHL. Cited from memory." },
  { label: "A. Childs, R. Kothari and R. Somma, “Quantum algorithm for systems of linear equations with exponentially improved dependence on precision” (2017)", note: "An improvement in the dependence on the error. Cited from memory." },
  { label: "E. Tang, “A quantum-inspired classical algorithm for recommendation systems” (2019)", note: "A classical algorithm that removed an exponential speedup claim for one related problem, showing why input assumptions matter. Cited from memory." },
  { label: "J. R. Shewchuk, “An introduction to the conjugate gradient method without the agonizing pain” (1994)", note: "The classical comparison method used in the cost sketch. Cited from memory." },
  { label: "M. Nielsen and I. Chuang, Quantum Computation and Quantum Information, chapter 5", note: "Phase estimation, whose exact output probabilities the lab uses. Cited from memory." },
];

const DEMO = `import numpy as np

def clock_probs(phi, m):
    # exact quantum phase estimation: probability of each clock outcome k
    n = 2 ** m
    return np.array([abs(sum(np.exp(2j * np.pi * j * (phi - k / n)) for j in range(n))) ** 2 / n ** 2
                     for k in range(n)])

def hhl(lam, U, b, m):
    lam = np.asarray(lam, float)
    n = 2 ** m
    scale = lam.max() * n / (n - 1)       # largest eigenvalue sits on the top grid point
    c = lam.min()                          # rotation constant C
    beta = U.T @ b                         # weights of b on the eigenvectors
    g = []
    for l in lam:
        p = clock_probs(l / scale, m)
        g.append(sum(p[k] * min(1.0, c / (k * scale / n)) for k in range(1, n)))
    out = U @ (beta * np.array(g))         # unnormalised output state (clock 0, ancilla 1)
    return out @ out, out / np.linalg.norm(out)

t = np.radians(30)
U = np.array([[np.cos(t), -np.sin(t)], [np.sin(t), np.cos(t)]])
p = np.radians(20)
b = np.array([np.cos(p), np.sin(p)])
lam = [1.0, 0.25]
A = U @ np.diag(lam) @ U.T

x = np.linalg.solve(A, b)                  # classical answer
x_hat = x / np.linalg.norm(x)
print("classical solution", np.round(x, 4), "normalised", np.round(x_hat, 4))

for m in (2, 4, 6, 8):
    success, state = hhl(lam, U, b, m)
    fidelity = (state @ x_hat) ** 2
    print(f"clock qubits {m}: success {success:.5f}  fidelity {fidelity:.6f}")

for kappa in (2, 5, 10, 20):
    success, state = hhl([1.0, 1.0 / kappa], U, b, 6)
    print(f"kappa {kappa}: success {success:.4f}  amplification rounds {np.pi / 4 / np.sqrt(success):.1f}")
`;

export const guides: HHLGuide[] = [
  {
    slug: "what-hhl-solves-and-what-it-returns",
    title: "What HHL solves, and what it returns",
    summary: "HHL takes a matrix A and a vector b and prepares a quantum state proportional to the solution of A x = b. This guide separates that carefully from solving the system, lists every assumption, and works a 2 by 2 example.",
    minutes: 10,
    sections: [
      {
        h: "The problem",
        p: [
          "A system of linear equations asks for the vector x that satisfies A x = b, where A is a known N by N matrix and b a known vector of length N. Classical methods find all N entries of x. The HHL algorithm, named for Harrow, Hassidim and Lloyd, does something narrower. Given a Hermitian matrix A and a quantum state |b⟩ whose amplitudes are the entries of b, it prepares a quantum state |x⟩ whose amplitudes are proportional to the entries of the solution.",
          "The difference between those two sentences is the single most important thing to understand about the algorithm. A quantum state of n qubits holds 2^n amplitudes, but you cannot read the amplitudes out directly. Measuring the state gives one basis outcome at random, with probability equal to the squared amplitude. HHL therefore hands you something you can sample from or compute averages with, not a list of numbers.",
        ],
        formula: ["A x = b    →    |x⟩ = A⁻¹|b⟩ / ‖A⁻¹|b⟩‖"],
      },
      {
        h: "What you can do with |x⟩",
        list: [
          "Estimate an expectation value ⟨x|M|x⟩ for an operator M you can measure. Examples are the weight of x on a chosen subset of entries, or an overlap with another state.",
          "Compare two solutions, for instance to ask whether x for one right-hand side is close to x for another.",
          "Sample entries of x with probability proportional to their squared size.",
        ],
        p: [
          "What you cannot do cheaply is read every entry. Estimating each of N amplitudes to useful accuracy needs many repeated runs, at least of the order of N in total, and that cancels any speedup from the circuit being short. This is the output caveat, and the third guide of this lab returns to it.",
        ],
      },
      {
        h: "The assumptions, listed plainly",
        list: [
          "A is Hermitian. A non-Hermitian matrix can be embedded in a larger Hermitian one at the cost of a bigger system.",
          "A is sparse, or otherwise has a structure that lets you simulate evolution under A efficiently. The algorithm runs the evolution e^(iAt) as a subroutine.",
          "The state |b⟩ can be prepared efficiently. Loading an arbitrary list of N numbers into amplitudes is itself a hard problem in general.",
          "The condition number κ, the ratio of the largest to the smallest eigenvalue magnitude, is not large. The running time grows with κ.",
          "You only need a property of the solution, not the whole solution, and a limited accuracy.",
        ],
        p: ["The original claim, as I recall it, was a running time polynomial in log N, κ, the sparsity and the inverse error, where the best classical algorithms for the general problem take time growing at least linearly in N. That is the source of the 'exponential speedup' language, and every one of the assumptions above is a place where a real problem may fail to qualify."],
      },
      {
        h: "A 2 by 2 example",
        p: [
          "Take a matrix with eigenvalues 1 and 0.25, eigenvectors rotated by 30 degrees from the coordinate axes, and a vector b pointing 20 degrees from the first axis. A classical solve gives x = (1.2002, −0.1091), which normalised is (0.9959, −0.0906). A NumPy script reproduces these numbers, and the last guide prints them.",
          "HHL with six clock qubits, simulated exactly in the lab, outputs a state with overlap squared 0.999871 with that normalised vector, and the probability of the successful measurement outcome is 0.08935. The state is almost right, and the small error comes from the finite clock register, which the clock-precision guide explains. The success probability tells you that about one run in eleven is useful, and the condition-number guide explains what controls it.",
        ],
        table: "clock",
      },
      {
        h: "Common mistakes",
        list: [
          "Saying that HHL solves a linear system in logarithmic time. It prepares a state in a time that depends on log N for the circuit, subject to the assumptions above, and the state is not the answer vector.",
          "Forgetting normalisation. The state |x⟩ has unit length, so the size of x is lost unless you compute it separately. In the lab the exact norm of the solution is available from the classical side, but a quantum run does not give it directly.",
          "Treating the success probability as a detail. It is part of the cost, and in the worst cases it is small.",
        ],
        callout: "HHL prepares |x⟩ ∝ A⁻¹|b⟩, a state, under assumptions about A, b and κ. It does not hand you the list of entries of x.",
      },
    ],
    tryIt: [
      { label: "Lab, Solve a system tab: 2 by 2, six clock qubits, read the fidelity and success", href: "/hhl-linear-systems-lab" },
      { label: "Algorithms: HHL algorithm", href: "/algorithms/hhl-algorithm" },
      { label: "Learn: HHL algorithm explained", href: "/learn/hhl-algorithm-explained" },
    ],
    faq: [
      { q: "Is HHL used to solve real linear systems today?", a: "I am not aware of a practical use where it beats classical methods. Experiments so far, as I recall, have been on very small systems that show the steps work." },
      { q: "Why does A have to be Hermitian?", a: "Because the algorithm uses phase estimation on the unitary e^(iAt), whose eigenphases are real numbers only when A is Hermitian." },
      { q: "Does HHL need a quantum computer with error correction?", a: "The circuit for large systems is deep, so it is generally thought to need one. I do not give a qubit count here because it depends on the problem." },
      { q: "What is the success probability?", a: "The chance that a final measurement of the ancilla gives 1 and the clock register has returned to zero. Only those runs contain the solution state." },
      { q: "Is the lab a circuit simulation?", a: "No. It simulates the algorithm exactly in the eigenbasis of A, which gives the same output state as the ideal circuit with the stated clock register and rotation." },
    ],
    related: ["the-hhl-algorithm-step-by-step", "clock-precision-and-phase-estimation", "loading-b-and-reading-the-answer"],
  },
  {
    slug: "the-hhl-algorithm-step-by-step",
    title: "The HHL algorithm, step by step",
    summary: "Five steps: load b, estimate eigenvalues, rotate an ancilla by the inverse eigenvalue, undo the estimate and measure. This guide derives the output state from the eigen-decomposition and shows the 4 by 4 case the lab simulates.",
    minutes: 11,
    sections: [
      {
        h: "The idea in one line",
        p: [
          "If A has eigenvectors u_j with eigenvalues λ_j, then any vector b can be written b = Σ β_j u_j. Applying A⁻¹ multiplies each piece by 1/λ_j, so x = Σ (β_j/λ_j) u_j. HHL does this multiplication on a quantum state. The difficulty is that the quantum computer does not know the eigenvectors in advance. Phase estimation reads out each eigenvalue into a register without needing the eigenvectors explicitly, and that is the trick.",
        ],
        formula: ["b = Σ_j β_j u_j    →    x = Σ_j (β_j / λ_j) u_j"],
      },
      {
        h: "Step 1: load the vector",
        p: [
          "Prepare the state |b⟩ = Σ β_j |u_j⟩ on the data register. This is assumed to be possible efficiently. In the lab it is given as a vector in the computational basis, and its weights on the eigenvectors are computed by a classical change of basis.",
        ],
      },
      {
        h: "Step 2: phase estimation",
        p: [
          "Run quantum phase estimation with the unitary e^(iAt) on a clock register of m qubits starting in |0⟩. For an eigenvector with eigenvalue λ, the clock ends up holding an estimate of λ scaled to a number between 0 and 2^m. The lab scales so the largest eigenvalue sits on the top grid point, and it uses the exact output amplitudes of phase estimation, which spread over neighbouring grid values when λ does not fall on a grid point. The state is now Σ β_j |u_j⟩ Σ_k α(k|j) |k⟩.",
        ],
      },
      {
        h: "Step 3: controlled rotation",
        p: [
          "Add an ancilla qubit and, for each clock value k, rotate it so its |1⟩ amplitude is c_k = C/λ̃_k, where λ̃_k is the eigenvalue that k stands for and C is a constant small enough that c_k never exceeds 1. The lab sets C to the smallest eigenvalue and caps c_k at 1 for clock outcomes smaller than expected, which only arise from the smearing in Step 2. The factor 1/λ̃ is the inverse that we wanted.",
        ],
      },
      {
        h: "Step 4: uncompute the clock",
        p: [
          "Run phase estimation backwards. For each eigenvector, the clock register returns to |0⟩ with an amplitude that depends on the smearing. Precisely, the amplitude that clock and ancilla end in |0⟩ and |1⟩ is g_j = Σ_k |α(k|j)|² c_k, the average of the rotation amplitude over the clock outcomes weighted by their probabilities. If the clock were exact, g_j would equal C/λ_j. The lab prints g_j for each eigenvalue.",
        ],
        formula: ["g_j = Σ_k |α(k|j)|² · C/λ̃_k  ≈  C/λ_j"],
      },
      {
        h: "Step 5: measure the ancilla",
        p: [
          "If the ancilla reads 1 and the clock reads 0, the data register holds the unnormalised state Σ β_j g_j |u_j⟩, which is proportional to the solution. The probability of this outcome is Σ |β_j g_j|². The lab reports it as the success probability, and reports the squared overlap of the normalised output with the exact solution as the fidelity. Runs where the ancilla reads 0 are discarded.",
        ],
      },
      {
        h: "The 4 by 4 case",
        p: [
          "For two data qubits the lab uses eigenvectors given by the two-qubit Hadamard matrix, entries ±1/2, and eigenvalues 1, 0.7, 0.4 and 0.2 with b proportional to (1, 2, 0, −1). The weights of b on the eigenvectors are 0.167, 0.000, 0.667 and 0.167. The eigenvector with eigenvalue 0.7 carries no weight, so it does not matter whether that eigenvalue falls on the clock grid.",
          "With four or eight clock qubits the other three eigenvalues land exactly on grid points, so the output is exact up to rounding and the fidelity prints as 1.000000, with success probability 0.3400. That matches the ideal value Σ β² (C/λ)² = 0.34 worked out by hand with C = 0.2. With six clock qubits the grid does not fit exactly and the fidelity is 0.999379. This is a useful reminder that the error is about where eigenvalues sit relative to the grid.",
        ],
        table: "four",
      },
      {
        h: "What the lab leaves out",
        list: [
          "Gate-level circuits. The lab does not decompose e^(iAt) or the rotation into gates, so it says nothing about circuit depth.",
          "Errors in Hamiltonian simulation, which add to the clock error.",
          "The cost of loading |b⟩.",
        ],
        callout: "Load b, estimate eigenvalues, rotate by 1/λ, uncompute the estimate, measure the ancilla. The output is Σ β_j g_j u_j with g_j ≈ C/λ_j.",
      },
    ],
    tryIt: [
      { label: "Lab, Solve a system tab: 4 by 4, eigenvalues 1, 0.7, 0.4, 0.2, then change clock qubits from 4 to 6", href: "/hhl-linear-systems-lab" },
      { label: "QFT and Phase Estimation Lab", href: "/qft-phase-estimation-lab" },
    ],
    faq: [
      { q: "Why is there an ancilla qubit?", a: "The rotation by 1/λ is not unitary on the data register, so it is realised as a unitary on data plus an ancilla, and then selected by measuring the ancilla." },
      { q: "Why uncompute the clock?", a: "So the data register is left in the solution state without being entangled with the eigenvalue estimates." },
      { q: "What if an eigenvalue is zero?", a: "Then A is not invertible and 1/λ is infinite. Very small eigenvalues are the reason for the condition number dependence." },
      { q: "Can the eigenvalues be negative?", a: "The lab uses positive eigenvalues. A signed range needs an adjusted clock mapping, which I do not simulate." },
    ],
    related: ["what-hhl-solves-and-what-it-returns", "clock-precision-and-phase-estimation", "condition-number-and-success-probability"],
  },
  {
    slug: "clock-precision-and-phase-estimation",
    title: "Clock precision and phase estimation",
    summary: "The clock register places each eigenvalue on a grid of 2^m points. Eigenvalues between grid points are smeared, which adds error. This guide shows how the error falls with m and when it vanishes exactly.",
    minutes: 10,
    sections: [
      {
        h: "A grid of eigenvalues",
        p: [
          "A clock register of m qubits has 2^m basis states. After phase estimation each one stands for an eigenvalue of the form k times a fixed step, with k from 0 to 2^m − 1. If an eigenvalue sits exactly on a grid point the clock reads that point with certainty. If it lies between two grid points the clock is in a superposition, with probabilities that fall off with distance from the true value. The exact probabilities are |sin(N πd)/(N sin(πd))|², where N = 2^m and d is the distance in grid units.",
        ],
      },
      {
        h: "What the error looks like",
        p: [
          "The table gives the 2 by 2 example with eigenvalues 1 and 0.25. With 2 clock qubits the fidelity is 0.964424, an infidelity of 3.56 × 10⁻². With 4 qubits it is 1.61 × 10⁻³, with 6 qubits 1.29 × 10⁻⁴ and with 8 qubits 1.09 × 10⁻⁵. Between 4 and 8 qubits the infidelity falls by about a factor of 12 for every 2 extra qubits, which is roughly a factor of 3.5 per qubit. That is this page's arithmetic from the table, for this one example.",
          "The success probability also changes a little, from 0.073 to 0.0904, because the average rotation amplitude approaches its ideal value as the smearing shrinks.",
        ],
        table: "clock",
      },
      {
        h: "When the error vanishes",
        p: [
          "The 4 by 4 example in the previous guide had eigenvalues 1, 0.7, 0.4, 0.2 with the clock scaled so that 1 sits on the top grid point. With 4 qubits the other eigenvalues fall on grid points 6 and 3, and the answer is exact. With 6 qubits they do not, and the fidelity drops to 0.999379. So more clock qubits are not always better in a specific example. On average they are, and the worst case improves steadily.",
          "In practice one does not know the eigenvalues in advance, which is why the error is analysed as a worst case over all positions between grid points. The standard result, as I recall it, is that to get error ε in the eigenvalue estimate you need a number of clock qubits growing like log(1/ε).",
        ],
      },
      {
        h: "The cost of more clock qubits",
        list: [
          "Each extra clock qubit doubles the longest evolution time e^(iAt) that phase estimation needs. If simulating the evolution costs time proportional to t, the total cost doubles too.",
          "The clock qubits themselves add width, which is small compared with the doubling in depth.",
          "A finer grid means the estimate λ̃ is closer to λ, so the factor 1/λ̃ is better. This is where the 1/ε dependence in the quoted scaling comes from, as I recall it.",
        ],
        p: ["So the trade-off is between precision and circuit depth, which the lab shows as precision gained against a doubling cost per qubit. The lab shows only the precision side, because its simulation does not count gates."],
      },
      {
        h: "Common mistakes",
        list: [
          "Reading the table as a law. The curve depends on where the eigenvalues fall. Change the matrix and the numbers move, and the curve is not monotone for every system.",
          "Confusing the clock grid with the eigenvalue range. The scaling is chosen so the largest eigenvalue fits. Eigenvalues much smaller than the largest get few grid points, which is why a big condition number needs more clock qubits.",
        ],
        callout: "Clock error comes from eigenvalues falling between grid points. It shrinks as clock qubits are added, in the example by about 3.5 times per qubit, and vanishes when every weighted eigenvalue lies on the grid.",
      },
    ],
    tryIt: [
      { label: "Lab, Clock precision tab: drag the smaller eigenvalue and watch the curve move", href: "/hhl-linear-systems-lab" },
      { label: "QFT and Phase Estimation Lab", href: "/qft-phase-estimation-lab" },
    ],
    faq: [
      { q: "Why does the curve not fall smoothly?", a: "Because it depends on the exact position of each eigenvalue between grid points, which changes with every slider move." },
      { q: "Is the exact phase estimation formula used?", a: "Yes. The lab sums the full amplitudes rather than rounding the eigenvalue to the nearest grid point." },
      { q: "Can I choose the scaling differently?", a: "Yes. A different scaling moves the eigenvalues relative to the grid and changes the result. The lab fixes one standard choice." },
      { q: "Does the clock error add to the Hamiltonian simulation error?", a: "In a real circuit, yes. The lab only models the clock part." },
    ],
    related: ["the-hhl-algorithm-step-by-step", "condition-number-and-success-probability", "hhl-versus-classical-solvers"],
  },
  {
    slug: "condition-number-and-success-probability",
    title: "Condition number and success probability",
    summary: "The condition number κ controls how small the rotation constant must be and therefore how often the measurement succeeds. This guide computes success probabilities and amplification rounds for κ from 2 to 20.",
    minutes: 10,
    sections: [
      {
        h: "Why small eigenvalues hurt",
        p: [
          "The rotation sets the ancilla's |1⟩ amplitude to C/λ̃. For this to be a valid amplitude it must not exceed 1 for any eigenvalue that can appear, so C cannot exceed the smallest eigenvalue. A smaller C means a smaller amplitude for every eigenvalue, and so a smaller success probability. If the eigenvalues are 1 and 1/κ, then C is at most 1/κ and the amplitude for the largest eigenvalue is only 1/κ.",
          "The condition number is also the thing that makes a linear system numerically sensitive in classical computing: small errors in b can become large errors in x when κ is large. So it enters twice, once as a classical conditioning effect and once as a cost.",
        ],
      },
      {
        h: "The numbers",
        p: [
          "In the lab with eigenvalues 1 and 1/κ, eigenvectors at 30 degrees and b at 20 degrees, six clock qubits give success probabilities 0.2716 for κ = 2, 0.0665 for κ = 5, 0.0374 for κ = 10 and 0.0313 for κ = 20. The numbers match an independent NumPy implementation.",
          "These do not fall as fast as 1/κ². In this example b lies mostly along the eigenvector with eigenvalue 1, which carries about 97 percent of its weight, and only about 3 percent along the small-eigenvalue direction. The rotation amplitude C/λ is close to 1 along the small-eigenvalue direction by construction, so that small piece contributes a floor of about 0.03 to the success probability, while the large-eigenvalue piece contributes about 0.97/κ². A different b would show a different dependence, and a b with more weight on the small eigenvalue would give a higher success probability. The lab's ideal curve, Σ β² (C/λ)², shows the limit of an infinitely precise clock.",
        ],
        table: "kappa",
      },
      {
        h: "Amplitude amplification",
        p: [
          "A low success probability can be raised by amplitude amplification, a Grover-like procedure that needs about (π/4)/√P repeats of the whole circuit. The table prints this count: 1.5 rounds for κ = 2 and 4.4 rounds for κ = 20 in this example. Amplification costs depth, since each round runs the whole circuit and its inverse.",
          "The literature statement, as I recall it, is that the original algorithm's cost grows like κ² without amplification and like κ with it. The lab's single example does not test that scaling, since it depends on the worst-case b. I mention it so you know what to look for in the papers.",
        ],
      },
      {
        h: "Fidelity can go up and down",
        p: [
          "The fidelity column is 0.99997 at κ = 2, 0.99956 at κ = 5, 0.99965 at κ = 10 and 0.99997 at κ = 20, not monotone. The clock is fixed at six qubits, and the scaling changes with the eigenvalues, so the position of the small eigenvalue on the grid shifts each time. Fidelity here reflects the grid fit more than κ.",
        ],
      },
      {
        h: "Dealing with large κ",
        list: [
          "Preconditioning: multiply the system by a matrix that makes it better conditioned. As I recall, this has been studied for HHL and requires a preconditioner that can itself be applied efficiently.",
          "Regularisation: drop the contribution of eigenvalues below a threshold, which gives an approximate solution. This changes the answer.",
          "Accept the cost and keep κ small by choosing the problem. Many practical matrices have large condition numbers, so this is a real restriction.",
        ],
        callout: "The success probability falls as the smallest eigenvalue shrinks. Amplitude amplification recovers some of it at a cost of about (π/4)/√P rounds.",
      },
    ],
    tryIt: [
      { label: "Lab, Condition number tab: compare the solid and dashed curves", href: "/hhl-linear-systems-lab" },
      { label: "Oracle Algorithms Lab: what a query advantage does not mean", href: "/oracle-algorithms-lab/what-a-query-advantage-does-not-mean" },
    ],
    faq: [
      { q: "What is κ for a typical matrix?", a: "It depends entirely on the problem. Matrices from discretised differential equations can have a condition number that grows as the grid is refined." },
      { q: "Why not choose C larger?", a: "Then the rotation amplitude would exceed 1 for small eigenvalues, which is not allowed." },
      { q: "Does κ affect the classical solvers too?", a: "Yes. The conjugate gradient bound grows like the square root of κ, as I recall it." },
      { q: "Is amplitude amplification free?", a: "No. It multiplies the circuit depth by the number of rounds." },
    ],
    related: ["clock-precision-and-phase-estimation", "hhl-versus-classical-solvers", "loading-b-and-reading-the-answer"],
  },
  {
    slug: "loading-b-and-reading-the-answer",
    title: "Loading b and reading the answer",
    summary: "The circuit may be short, but getting data in and results out can cost more. This guide explains the input and output caveats, what quantity you can estimate cheaply, and why they matter for the claimed speedup.",
    minutes: 10,
    sections: [
      {
        h: "Getting b into amplitudes",
        p: [
          "HHL needs the state |b⟩ with amplitudes proportional to the entries of b. If b is a list of N numbers stored classically, preparing that state in general takes time proportional to N, since each number has to be written somewhere. That would remove the advantage before the algorithm starts.",
          "The speedup claim therefore needs one of two things. Either b comes from a process that can be prepared efficiently, such as a simple formula or the output of an earlier quantum computation, or there is a hardware device that can load classical data in logarithmic time, often called quantum random access memory. As I recall, no large-scale quantum memory of that kind exists today, and whether it can be built at scale is debated. I do not take a side here.",
        ],
      },
      {
        h: "Getting information out",
        p: [
          "The output is a quantum state. To learn one amplitude to precision δ you need on the order of 1/δ² repeated preparations, because the amplitude is estimated from outcome frequencies. This is the statistical error of counting, the same reasoning as in the Bell Inequality Lab's statistics guide. To learn all N amplitudes you need at least N repeats, even with perfect precision demands dropped to a minimum, so the full vector costs at least linear time in N.",
        ],
      },
      {
        h: "What can be done cheaply",
        list: [
          "Estimate a single number such as ⟨x|M|x⟩, where M is an operator whose expectation value is cheap to measure. The cost is the preparation cost times 1/δ² for precision δ.",
          "Decide between two hypotheses about x, for example whether x is closer to one reference state or another.",
          "Use |x⟩ as input to another quantum algorithm without ever reading it, which avoids readout altogether.",
        ],
        p: ["Each of these changes the task, from 'find x' to 'compute a property of x'. Whether a property of that kind is useful for the application is a question for the application, and it is easy to oversell."],
      },
      {
        h: "A worked comparison",
        p: [
          "For the 4 by 4 example the exact solution is (0.0700, 0.7702, 0.0700, −0.6301). A measurement of the data register in the computational basis returns |01⟩ with probability 0.5932 (0.7702 squared) and |11⟩ with probability 0.3970, and the first and third outcomes about 0.0049 each. To distinguish 0.0700 from 0.0 in an amplitude by counting you need many hundreds of runs. For a vector with a million entries of similar size, the same estimates would need an overwhelming number of runs. These probabilities are squares of the printed entries, this page's arithmetic.",
        ],
        table: "four",
      },
      {
        h: "Dequantization",
        p: [
          "In 2018 Tang, as I recall, showed that for a related recommendation-systems problem, a classical algorithm could match the quantum one up to a polynomial factor if the classical algorithm is given a similar kind of sampling access to the data. The lesson that people drew was that the quantum advantage claimed for such problems depended on a comparison in which the classical side was not given the same access. The same questions are asked of HHL-style speedups. I describe the result from memory and recommend reading the paper and its follow-ups for the precise statements.",
        ],
        callout: "The circuit being short does not make the task short. Loading b and extracting x are separate costs, and only a property of x, not the full vector, can be had cheaply.",
      },
    ],
    tryIt: [
      { label: "Lab, Cost sketch tab: note what the HHL expression leaves out", href: "/hhl-linear-systems-lab" },
      { label: "Bell Inequality Lab: statistics of a Bell test", href: "/bell-inequality-lab/statistics-of-a-bell-test" },
    ],
    faq: [
      { q: "Can a quantum computer store 2^n numbers in n qubits?", a: "It holds 2^n amplitudes, but reading them back out gives limited information. The storage is not equivalent to a classical memory of that size." },
      { q: "What is QRAM?", a: "A proposed memory that can load classical data into a superposition in logarithmic time. Whether it can be built at scale is an open question." },
      { q: "Is estimating ⟨x|M|x⟩ useful?", a: "It can be, when M is a quantity the application cares about. That has to be argued for each application." },
      { q: "Does readout cost make HHL useless?", a: "No. It restricts the tasks where an advantage is possible to those that need a property of x and have efficient input." },
    ],
    related: ["what-hhl-solves-and-what-it-returns", "hhl-versus-classical-solvers", "hhl-in-practice-and-in-the-hype"],
  },
  {
    slug: "hhl-versus-classical-solvers",
    title: "HHL versus classical solvers",
    summary: "A fair comparison needs to say which classical algorithm, which matrix class and what output. This guide tabulates the scaling expressions, with constants dropped, and explains what they do and do not show.",
    minutes: 10,
    sections: [
      {
        h: "The classical side",
        list: [
          "Dense Gaussian elimination takes about (2/3) N³ arithmetic operations for N equations. It finds every entry.",
          "For sparse systems with s non-zeros per row, the conjugate gradient method, as I recall, needs a number of iterations bounded by roughly ½ √κ ln(2/ε), each costing about s N operations, for a symmetric positive definite matrix.",
          "Structured matrices, such as those from regular grids, often admit faster special solvers. The comparison below is for general sparse matrices.",
        ],
      },
      {
        h: "The quantum expression",
        p: [
          "The original algorithm's running time, as I recall it, scales like s² κ² log N / ε, up to factors I leave out. It counts only the circuit that prepares the solution state. The table evaluates this expression and the classical ones for a few sizes. They are not runtimes. They have different constants, and the quantum expression leaves out loading and readout.",
        ],
        table: "scaling",
      },
      {
        h: "What the table suggests",
        list: [
          "At log₂ N = 20 with κ = 100, the quantum expression is about 2.0 × 10¹⁰ against about 4.0 × 10⁸ for conjugate gradient. The classical side is smaller, because the κ² and 1/ε factors are heavy.",
          "At log₂ N = 30 with the same κ, the two are 3.0 × 10¹⁰ and 4.1 × 10¹¹, so the quantum expression is smaller.",
          "At κ = 10,000 for log₂ N = 30 the order reverses, with 3.0 × 10¹⁴ for the quantum expression against 4.1 × 10¹² for conjugate gradient.",
          "The last row, with s = 100 and ε = 10⁻⁶ at log₂ N = 40, has the two expressions within a factor of two of each other.",
        ],
        p: ["These are this page's own evaluations of the expressions. They show that the advantage, if any, needs very large N and small κ, and that the dependence on κ and ε is a strong effect, not a footnote."],
      },
      {
        h: "What the comparison ignores",
        list: [
          "Constants. A real quantum circuit has overhead from error correction and Hamiltonian simulation that these expressions omit.",
          "Task mismatch. The classical algorithms return x, and HHL returns a state. A classical algorithm for the same property of x may be much cheaper than finding all of x.",
          "Improved quantum algorithms. As I recall, later work improved the dependence on ε to polylogarithmic, which changes the table. The lab uses the original form.",
          "Hardware. No fault-tolerant machine runs these today.",
        ],
        callout: "The advantage of HHL, where there is one, depends on huge N, small κ, sparsity, easy input and a property-type output. The numbers in the table are scaling expressions, not timings.",
      },
    ],
    tryIt: [
      { label: "Lab, Cost sketch tab: raise κ to 10,000 and watch the ordering change", href: "/hhl-linear-systems-lab" },
      { label: "Hype cycle: quantum advantage claims", href: "/future/quantum-advantage-2030-future" },
    ],
    faq: [
      { q: "Is the conjugate gradient bound exact?", a: "No. It is an upper bound, and in practice convergence can be faster." },
      { q: "Why log N in the quantum expression?", a: "Because the data register has log N qubits, and simulating evolution under a sparse matrix costs polynomially in the number of qubits." },
      { q: "Which problems might qualify?", a: "Those with sparse, well-conditioned matrices, efficient state preparation and a property-type answer. Finding real examples that also defeat the best classical methods is an active question, as I recall." },
      { q: "Does the table prove anything about quantum computers?", a: "No. It compares formulas. Use it to see which parameters matter." },
    ],
    related: ["condition-number-and-success-probability", "loading-b-and-reading-the-answer", "hhl-in-practice-and-in-the-hype"],
  },
  {
    slug: "hhl-in-practice-and-in-the-hype",
    title: "HHL in practice and in the hype",
    summary: "What has actually been demonstrated, which application claims need which assumptions, and how to read a headline that mentions HHL. Statements about experiments are from memory and flagged.",
    minutes: 9,
    sections: [
      {
        h: "What has been demonstrated",
        p: [
          "As I recall, around 2013 several groups reported small demonstrations of the HHL idea on 2 by 2 systems, using photons and, later, other platforms. They showed that the building blocks work: phase estimation of a small matrix, a controlled rotation, and a postselected output state close to the right answer. These are proofs of concept and do not test the scaling claim, since the problems are tiny and the matrices were chosen so the circuit simplifies. I do not quote figures from those papers here and recommend checking the originals.",
          "The lab's 2 by 2 case corresponds in spirit to those experiments. With six clock qubits it is a larger register than those used, and it is ideal, with no noise.",
        ],
      },
      {
        h: "Application claims, and what each needs",
        list: [
          "Differential equations. Discretising a differential equation gives a large sparse system, which matches the sparsity requirement. The condition number of such systems tends to grow with resolution, and the output is a state, so the question is whether a useful property can be extracted. I describe this as I recall from the literature, and I am not citing a specific result.",
          "Regression and machine learning. Solving normal equations is a linear system, and claims here depend on how the data is loaded. The dequantization results discussed in the input and output guide bear directly on these.",
          "Finance and optimisation. Claims often rest on a linear solve as a subroutine, and the same assumptions apply.",
        ],
        p: ["In each case, ask four questions: how is the data loaded, how large is κ, how sparse is the matrix and what is read out. An article that does not answer them is not making a checkable claim."],
      },
      {
        h: "Reading a headline",
        list: [
          "'Solves linear equations exponentially faster' is the usual shorthand and it drops every caveat. The honest version is a state-preparation speedup under conditions.",
          "'Demonstrated on a quantum computer' usually means a 2 by 2 or small system. Check the size and whether the circuit was tailored to it.",
          "'Quantum advantage for X' should name the best classical method it was compared with.",
        ],
      },
      {
        h: "A self-check using the lab",
        list: [
          "Open the cost sketch and enter the parameters of a claimed application. If κ is in the thousands and ε is tight, see whether the quantum expression still beats conjugate gradient.",
          "Open the condition-number tab and note how the number of amplification rounds grows.",
          "Remember that the whole table leaves out loading and readout.",
        ],
        callout: "HHL is a real algorithm with real caveats. Demonstrations have been tiny, and an application claim should be checked against input, output, κ and sparsity.",
      },
    ],
    tryIt: [
      { label: "Lab, Cost sketch tab", href: "/hhl-linear-systems-lab" },
      { label: "Research: Harrow, Hassidim and Lloyd, 2009", href: "/research/harrow-hassidim-lloyd-linear-systems-2009" },
      { label: "Quantum advantage in 2030?", href: "/future/quantum-advantage-2030-future" },
    ],
    faq: [
      { q: "Did anyone solve a real problem with HHL?", a: "I am not aware of one. Experiments have been small demonstrations." },
      { q: "Is HHL important even if it has no practical use yet?", a: "It introduced a template, phase estimation plus controlled rotation, that is used in other algorithms. I state this from memory." },
      { q: "Will fault-tolerant machines change this?", a: "They would remove the noise obstacle. The input, output and condition number issues would remain." },
      { q: "Where can I read the details?", a: "Start with the original paper and the Aaronson commentary listed in the sources." },
    ],
    related: ["hhl-versus-classical-solvers", "loading-b-and-reading-the-answer", "run-hhl-in-code"],
  },
  {
    slug: "run-hhl-in-code",
    title: "Run HHL in code",
    summary: "A NumPy program computes the exact phase-estimation amplitudes, builds the HHL output state for a 2 by 2 system and compares it with a classical solve. It prints the fidelity and success probability and matches the lab.",
    minutes: 9,
    sections: [
      {
        h: "The program",
        p: [
          "The script defines the clock-outcome probabilities by summing the exact phase-estimation amplitudes, then builds the HHL output for a matrix with eigenvalues 1 and 0.25. It sets the scale so that the largest eigenvalue sits on the top grid point and uses the smallest eigenvalue as the rotation constant. It then compares the normalised output with the classical solution, and sweeps the number of clock qubits and the condition number. It needs NumPy.",
        ],
        code: DEMO,
        callout: "This script was run before publishing. Output: classical solution (1.2002, −0.1091), normalised (0.9959, −0.0906); clock qubits 2, 4, 6, 8 give success 0.07300, 0.08598, 0.08935, 0.09035 and fidelity 0.964424, 0.998393, 0.999871, 0.999989; κ = 2, 5, 10, 20 give success 0.2716, 0.0665, 0.0374, 0.0313 and amplification rounds 1.5, 3.0, 4.1, 4.4. These agree with the lab.",
      },
      {
        h: "Reading the output",
        list: [
          "The classical solution has a first entry much larger than the second, and the normalised vector is close to (1, −0.09). The HHL output state converges to it as the clock gets finer.",
          "Success probability rises with the clock precision, since the smearing reduces. It stays near 0.09 for this system because C is tied to the smallest eigenvalue.",
          "The rounds column is (π/4)/√P. For κ = 20 it is 4.4, so a handful of amplification rounds would make the output nearly certain.",
        ],
      },
      {
        h: "Things to try",
        list: [
          "Change the eigenvector angle and the b angle and see how the success probability changes. If b lines up with the eigenvector of the smaller eigenvalue, the success probability rises.",
          "Replace the scale by a different value and see how the grid fit changes the fidelity.",
          "Build the 4 by 4 case with the Hadamard eigenvectors and check that the fidelity is exactly 1 with 4 clock qubits.",
          "Add a classical check that the success probability equals Σ β² g² computed by hand.",
        ],
        p: ["The script does not build circuits. To go further, write the phase estimation and controlled rotation with a circuit library and compare, which tests the simulation against the algebra. I have not done that comparison for this lab."],
        callout: "A short NumPy program reproduces the lab's HHL output, fidelity, success probability and amplification rounds, and compares them with a classical solve.",
      },
    ],
    tryIt: [
      { label: "Lab: compare with the Solve a system tab", href: "/hhl-linear-systems-lab" },
      { label: "Guide: The HHL algorithm, step by step", href: "/hhl-linear-systems-lab/the-hhl-algorithm-step-by-step" },
    ],
    faq: [
      { q: "Why compute the clock probabilities by a sum?", a: "It is the exact definition of the phase estimation output, and it avoids relying on an approximation." },
      { q: "Does the script simulate noise?", a: "No. Everything is ideal." },
      { q: "Could I use SciPy?", a: "You could use it for the classical solve, but NumPy suffices." },
      { q: "How do I know the simulation is right?", a: "The lab's TypeScript and this NumPy script were written independently and give the same numbers." },
    ],
    related: ["the-hhl-algorithm-step-by-step", "clock-precision-and-phase-estimation", "condition-number-and-success-probability"],
  },
];
