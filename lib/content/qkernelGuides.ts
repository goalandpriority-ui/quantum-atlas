export const QK_REVIEWED = "December 2026";

export type QSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  code?: string;
  table?: "gram" | "acc" | "shot" | "conc";
};

export type QKGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: QSection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: { label: string; note: string; href?: string }[] = [
  { label: "V. Havlíček et al., “Supervised learning with quantum-enhanced feature spaces,” Nature (2019)", note: "Introduced the ZZ-type feature map and a small hardware demonstration of kernel classification. Cited from memory." },
  { label: "M. Schuld and N. Killoran, “Quantum machine learning in feature Hilbert spaces,” Physical Review Letters (2019)", note: "Frames quantum models as kernel methods. Cited from memory." },
  { label: "H.-Y. Huang et al., “Power of data in quantum machine learning,” Nature Communications (2021)", note: "Argues that the data, not only the feature map, decides whether a quantum kernel can beat classical ones. Cited from memory." },
  { label: "S. Thanasilp, S. Wang, M. Cerezo and Z. Holmes, “Exponential concentration in quantum kernel methods” (2022)", note: "Shows how kernel values can concentrate as the number of qubits grows. Cited from memory." },
  { label: "Y. Liu, S. Arunachalam and K. Temme, “A rigorous and robust quantum speed-up in supervised machine learning,” Nature Physics (2021)", note: "A constructed problem, based on a number-theoretic task, where a quantum kernel provably beats classical methods under standard assumptions. Cited from memory." },
  { label: "B. Schölkopf and A. Smola, Learning with Kernels (2002)", note: "Classical kernel methods. Cited from memory." },
];

const DEMO = `import numpy as np

def zz_state(x, reps=2):
    n = len(x)
    size = 2 ** n
    h = np.array([[1, 1], [1, -1]]) / np.sqrt(2)
    hn = np.array([[1.0]])
    for _ in range(n):
        hn = np.kron(hn, h)
    phase = np.zeros(size)
    for z in range(size):
        s = [-1 if (z >> (n - 1 - q)) & 1 else 1 for q in range(n)]
        phase[z] = sum(x[i] * s[i] for i in range(n)) + sum(
            (np.pi - x[i]) * (np.pi - x[j]) * s[i] * s[j] for i in range(n) for j in range(i + 1, n))
    psi = np.zeros(size, dtype=complex)
    psi[0] = 1
    for _ in range(reps):
        psi = np.exp(1j * phase) * (hn @ psi)
    return psi

def kernel(x, y, reps=2):
    return abs(np.vdot(zz_state(x, reps), zz_state(y, reps))) ** 2

points = [[0.3, 1.1], [2.0, 4.5], [5.5, 0.7], [3.1, 3.1]]
gram = np.array([[kernel(a, b) for b in points] for a in points])
print(np.round(gram, 4))
print("smallest eigenvalue", f"{np.linalg.eigvalsh(gram).min():.2e}")

# concentration: kernel values for random input pairs
rng = np.random.default_rng(0)
for n in (2, 4, 6, 8):
    vals = [kernel(rng.uniform(0, 2 * np.pi, n), rng.uniform(0, 2 * np.pi, n)) for _ in range(200)]
    print(f"{n} qubits: mean {np.mean(vals):.2e}  variance {np.var(vals, ddof=1):.2e}  2^-n {2.0 ** -n:.2e}")

# kernel ridge classification: ZZ kernel versus RBF on two rings
def rings(m):
    labels = np.where(np.arange(m) % 2 == 0, 1, -1)
    radius = np.where(labels == 1, 0.8, 2.0)
    angle = rng.uniform(0, 2 * np.pi, m)
    pts = np.pi + radius[:, None] * np.c_[np.cos(angle), np.sin(angle)] + 0.12 * rng.normal(size=(m, 2))
    return np.clip(pts, 0, 2 * np.pi), labels

x, y = rings(60)
xtr, ytr, xte, yte = x[:36], y[:36], x[36:], y[36:]

def ridge_accuracy(k_tr, k_te, lam=0.01):
    alpha = np.linalg.solve(k_tr + lam * np.eye(len(ytr)), ytr)
    return np.mean(np.sign(k_te @ alpha) == yte)

zz_tr = np.array([[kernel(a, b) for b in xtr] for a in xtr])
zz_te = np.array([[kernel(a, b) for b in xtr] for a in xte])
def rbf(a, b, g):
    return np.exp(-g * ((a[:, None, :] - b[None, :, :]) ** 2).sum(-1))
print("ZZ kernel accuracy", round(ridge_accuracy(zz_tr, zz_te), 3))
print("RBF kernel accuracy", round(ridge_accuracy(rbf(xtr, xtr, 0.3), rbf(xte, xtr, 0.3)), 3))
`;

export const guides: QKGuide[] = [
  {
    slug: "what-a-quantum-kernel-is",
    title: "What a quantum kernel is",
    summary: "A kernel measures the similarity of two inputs. A quantum kernel computes that similarity as the overlap of two quantum states. This guide builds the idea from scratch, shows a Gram matrix and explains what makes a kernel valid.",
    minutes: 10,
    sections: [
      {
        h: "Kernels in one paragraph",
        p: [
          "Many machine learning methods only need to know how similar two data points are, not the points themselves. A function that returns a similarity score for any two inputs is called a kernel. Support vector machines and kernel ridge regression are built entirely from kernel values. The trick of kernel methods is that a kernel can correspond to a very rich set of features, even infinitely many, without ever writing those features down. The classical radial basis function kernel, exp(−γ‖x − x′‖²), is the standard example.",
          "A quantum kernel does the same with a quantum computer. An input x is turned into a quantum state |φ(x)⟩ by a circuit called a feature map, and the similarity of x and x′ is the squared overlap k(x, x′) = |⟨φ(x)|φ(x′)⟩|². The space of quantum states plays the role of the feature space.",
        ],
        formula: ["k(x, x′) = |⟨φ(x)|φ(x′)⟩|²"],
      },
      {
        h: "How the number is obtained on hardware",
        p: [
          "On a quantum computer, the overlap is estimated by running the feature-map circuit for x, then the inverse of the circuit for x′, and measuring the probability that all qubits return to zero. That probability equals the kernel value. Each estimate needs many shots, because each shot gives one yes or no, and the shot noise guide covers what that does to learning. In the lab the states are simulated exactly on a classical computer, so every value is exact unless you choose the shot-noise tab.",
        ],
      },
      {
        h: "The Gram matrix",
        p: [
          "For a training set of m points, the kernel values between all pairs form an m by m table called the Gram matrix. The table shows one for the ZZ feature map with two repetitions on four inputs. The diagonal is 1, because every state overlaps perfectly with itself. The off-diagonal values lie between 0 and 1, and a larger value means the two inputs are treated as more alike. The inputs (2.0, 4.5) and (3.1, 3.1) have a kernel value of 0.7842, and (0.3, 1.1) and (3.1, 3.1) have 0.1637. These numbers agree with an independent NumPy implementation to the digits shown.",
        ],
        table: "gram",
      },
      {
        h: "What makes a kernel valid",
        list: [
          "Symmetric: k(x, x′) = k(x′, x). An overlap squared is symmetric.",
          "Positive semi-definite: every Gram matrix has non-negative eigenvalues. A quantum kernel is an inner product of density matrices, so it satisfies this automatically. The lab prints the smallest Gram eigenvalue, which comes out at the level of 10⁻¹⁵, rounding error.",
          "Bounded: values lie in [0, 1].",
        ],
        p: ["Validity is what lets the training algorithms work. An estimated Gram matrix, built from finite shots, may break positive semi-definiteness, and that is why the lab shows negative eigenvalues in the shot noise tab."],
      },
      {
        h: "What a quantum kernel is not",
        list: [
          "It is not automatically better than a classical kernel. Whether it helps depends on the data, and the later guides show cases where it does not.",
          "It is not a quantum computer reading your data faster. The input is a classical vector, and loading it is done by the feature-map circuit.",
          "It is not the only quantum approach to machine learning. Variational circuits trained by gradient descent are a different approach, though there are close connections, as I recall from the literature.",
        ],
        callout: "A quantum kernel is the squared overlap of two feature states. It is a valid kernel automatically, and whether it is useful depends on the data.",
      },
    ],
    tryIt: [
      { label: "Lab, Feature map and kernel tab: move the reference point and read the similarity picture", href: "/quantum-kernel-lab" },
      { label: "Algorithms: quantum kernel estimation", href: "/algorithms/quantum-kernel-estimation" },
      { label: "Density Matrix Lab: fidelity", href: "/density-matrix-lab/fidelity-and-trace-distance" },
    ],
    faq: [
      { q: "Is the kernel the same as the fidelity of the states?", a: "For pure states, yes. The squared overlap is the fidelity." },
      { q: "Why do we square the overlap?", a: "Because the overlap is a complex number, and its squared magnitude is the probability that the compute-uncompute circuit returns to zero. It also guarantees a real, non-negative value." },
      { q: "Can I use any quantum state as a feature?", a: "You can, but the feature map has to be a circuit you can run efficiently, and it has to depend on the input." },
      { q: "What is the feature space dimension?", a: "For n qubits the state lives in a space of dimension 2^n, and the kernel is an inner product of the density matrices in a space of dimension 4^n." },
    ],
    related: ["feature-maps-angle-encoding-and-the-zz-map", "training-a-kernel-classifier", "when-quantum-kernels-help-and-when-they-do-not"],
  },
  {
    slug: "feature-maps-angle-encoding-and-the-zz-map",
    title: "Feature maps: angle encoding and the ZZ map",
    summary: "Two feature maps in the lab. Angle encoding gives a product state and a kernel you can write by hand. The ZZ map adds entangling phases and repeats. This guide defines both and shows how to check the simulation.",
    minutes: 10,
    sections: [
      {
        h: "Angle encoding",
        p: [
          "The simplest feature map rotates each qubit by an angle equal to one input feature: qubit i goes from |0⟩ to cos(x_i/2)|0⟩ + sin(x_i/2)|1⟩. The total state is a product of single-qubit states. The overlap of two such states is the product of the single-qubit overlaps, so the kernel is the product of cos²((x_i − x′_i)/2) over the features.",
          "The lab checks this closed form against the state-overlap code and they agree to rounding error. The kernel for (0.3, 1.1) and (2.0, 4.5) is 0.007231, which is cos²(0.85) times cos²(1.7). That value is small because the two points are far apart in both features.",
        ],
        formula: ["k(x, x′) = Π_i cos²( (x_i − x′_i) / 2 )"],
      },
      {
        h: "Why a product kernel is a weak choice",
        p: [
          "Because the kernel factorises, it treats each feature on its own. It cannot represent interactions, such as 'the label depends on whether x₁ and x₂ are both large'. It is also easy to compute on a classical computer, so it offers no route to a quantum advantage. It is useful as a baseline and for checking code.",
        ],
      },
      {
        h: "The ZZ feature map",
        p: [
          "The ZZ map, used by Havlíček and colleagues as I recall, applies a layer of Hadamard gates to every qubit and then a diagonal phase that depends on the input. The phase for a basis state with spins s_i = ±1 is Σ x_i s_i + Σ_{i<j} (π − x_i)(π − x_j) s_i s_j. The first sum encodes each feature separately. The second sum couples pairs of features through a product, which is what makes the map entangling. The layer is repeated a number of times, the repetitions in the lab. The Hadamards between repetitions turn phases into amplitude differences, so the repeated map is richer than a single layer.",
          "The lab simulates this exactly with a state vector. For two qubits it has four amplitudes and for ten qubits 1,024, which is trivial on a classical computer. The cost grows as 2^n, which is why a classical simulation of a wide feature map becomes impossible, and also why a claim of advantage can only apply to wide maps.",
        ],
        formula: ["phase(s) = Σ_i x_i s_i + Σ_{i<j} (π − x_i)(π − x_j) s_i s_j"],
      },
      {
        h: "Checking the simulation",
        list: [
          "The two-qubit Gram matrix of four inputs agrees with an independent NumPy implementation to six decimals. For instance k((0.3, 1.1), (2.0, 4.5)) = 0.357859 in both.",
          "A three-qubit value, k((0.3, 1.1, 2.2), (1.0, 0.4, 5.0)) = 0.037876, also agrees.",
          "The smallest eigenvalue of a 40-point Gram matrix is about −2 × 10⁻¹⁵, so the matrix is positive semi-definite up to rounding.",
        ],
        p: ["Phase conventions differ between papers and libraries, for instance in factors of 2. The lab uses the convention stated above, and results from a different convention would give different numbers for the same inputs."],
      },
      {
        h: "Repetitions",
        p: [
          "More repetitions make the map more expressive but also change the kernel's shape in ways that are hard to predict. In the lab's accuracy table, the interleaved-arcs dataset gets worse with more repetitions, from 90.4 percent at one repetition to 73.3 percent at three, while the engineered dataset gets better, from 75.6 to 94.0 percent. There is no general rule that more is better.",
        ],
        callout: "Angle encoding gives a product kernel with a closed form. The ZZ map adds pairwise phases and repetitions, and its kernel is checked here against NumPy.",
      },
    ],
    tryIt: [
      { label: "Lab, Feature map and kernel tab: switch between angle encoding and the ZZ map", href: "/quantum-kernel-lab" },
      { label: "Lab, Classify tab: change the repetitions on the arcs dataset", href: "/quantum-kernel-lab" },
    ],
    faq: [
      { q: "Why use inputs in the range 0 to 2π?", a: "The features appear as angles, so values outside that range wrap around and map to the same states as their remainders." },
      { q: "Do I need to scale my data?", a: "Yes. A scale that is too large or too small makes the kernel too wiggly or too flat. This is the quantum counterpart of choosing the RBF width." },
      { q: "Is the ZZ map the standard choice?", a: "It is a commonly used one, and a default in several libraries as I recall. There are many other feature maps." },
      { q: "Does the lab use real hardware gates?", a: "No. It simulates the ideal states. Real devices add noise and compile the circuit to native gates." },
    ],
    related: ["what-a-quantum-kernel-is", "training-a-kernel-classifier", "exponential-concentration-and-wide-feature-maps"],
  },
  {
    slug: "training-a-kernel-classifier",
    title: "Training a kernel classifier",
    summary: "Kernel ridge regression turns a Gram matrix into a classifier with one linear solve. This guide explains the method, the role of regularisation and kernel-target alignment, and how the lab compares with an RBF baseline.",
    minutes: 10,
    sections: [
      {
        h: "Kernel ridge classification",
        p: [
          "Given m training points with labels y_i = ±1 and a kernel, the lab solves (K + λI) α = y for the weights α, where K is the Gram matrix and λ is a regularisation constant. A new point x is classified by the sign of Σ_i α_i k(x, x_i). This needs one linear solve of size m and kernel values between the new point and every training point. It is simpler than a support vector machine, and for this purpose it works similarly.",
          "The lab uses 60 points, 36 for training and 24 for testing. One test point is worth about 4 percent, so a single run is noisy, and the guide's tables average over 20 random samples.",
        ],
        formula: ["(K + λ I) α = y,        prediction(x) = sign( Σ_i α_i k(x, x_i) )"],
      },
      {
        h: "The baseline",
        p: [
          "To judge a quantum kernel you need a fair classical competitor. The lab fits an RBF kernel with the same method, tries five widths γ from 0.1 to 10, and reports the best test accuracy. This is generous to the classical side, since the width is chosen with the test data in view, and I note that as a limitation. A more careful comparison would choose γ by cross-validation on the training data.",
        ],
      },
      {
        h: "Regularisation",
        p: [
          "The constant λ trades fit against smoothness. With a very small λ the classifier can fit noise in the training data, and with a large λ it becomes too stiff. For exact kernels in the lab, λ = 0.01 is a reasonable choice. The shot noise guide shows that with noisy kernel estimates a much larger λ, such as 0.5, is needed, and that choosing it wrongly can cost tens of percentage points of accuracy.",
        ],
      },
      {
        h: "Kernel-target alignment",
        p: [
          "A quick diagnostic that does not need training is the alignment between the kernel and the labels: the normalised inner product of the Gram matrix with the matrix y yᵀ. It is 1 if the kernel gives a score of 1 for same-label pairs and 0 for different-label pairs. In the table the engineered dataset has alignment about 0.54 with two repetitions, and the two-rings dataset has about 0.07. The alignment tracks the accuracy ranking of the quantum kernel across datasets, which is the reason people use it as a cheap screening tool. I describe that use as I recall it from the literature.",
        ],
        table: "acc",
      },
      {
        h: "Reading the table",
        list: [
          "On two rings, the quantum kernel reaches 56.7 to 68.5 percent while the RBF kernel reaches 100 percent.",
          "On interleaved arcs, the quantum kernel gets 73.3 to 90.4 percent against 97.3 percent.",
          "On XOR quadrants, the quantum kernel stays at about chance, 51.7 to 52.7 percent, while RBF reaches 90.8 percent.",
          "On the dataset engineered for the ZZ map, the quantum kernel reaches 91.0 percent at two repetitions against 83.3 percent for RBF.",
        ],
        p: ["These are averages over 20 samples of 60 points, for two-dimensional data, computed by the lab's code. They describe this feature map and this baseline, not quantum kernels in general."],
        callout: "Kernel ridge classification needs one linear solve. The quantum kernel helps only where its geometry matches the data, and the tables show both outcomes.",
      },
    ],
    tryIt: [
      { label: "Lab, Classify tab: try each dataset with the ZZ map and read the alignment", href: "/quantum-kernel-lab" },
    ],
    faq: [
      { q: "Why not use a support vector machine?", a: "Kernel ridge is simpler to implement exactly. Results with an SVM would differ in detail but the picture would be similar, I expect, though I did not test that." },
      { q: "Is the 24-point test set enough?", a: "It is small. That is why the guide reports averages over 20 samples." },
      { q: "Should λ be tuned?", a: "Yes, by cross-validation on training data. The lab lets you set it by hand to show its effect." },
      { q: "Why does the quantum kernel fail on XOR?", a: "The ZZ map's geometry does not match a quadrant-parity pattern in this encoding. I did not search for scalings that would fix it." },
    ],
    related: ["what-a-quantum-kernel-is", "when-quantum-kernels-help-and-when-they-do-not", "shot-noise-and-regularisation"],
  },
  {
    slug: "when-quantum-kernels-help-and-when-they-do-not",
    title: "When quantum kernels help, and when they do not",
    summary: "A quantum kernel wins when the data has structure that its geometry captures and classical kernels do not. This guide uses the lab's four datasets to show failures and a constructed success, and says what the literature claims.",
    minutes: 11,
    sections: [
      {
        h: "Four datasets, four outcomes",
        p: [
          "The lab compares the ZZ kernel and a tuned RBF kernel on four two-dimensional datasets. On the standard toy shapes, two rings, interleaved arcs and XOR quadrants, the RBF kernel wins by a wide margin. On a dataset labelled by a property of the ZZ-map state itself, the quantum kernel wins, 91.0 percent against 83.3 percent at two repetitions.",
          "The last result needs careful reading. The labels were generated from the sign of the expectation value of X⊗X in the ZZ-map state, keeping only points with a clear margin. Of course a kernel built from that same state will fit it well. The dataset shows that the kernel can express a pattern; it says nothing about whether real data looks like that.",
        ],
        table: "acc",
      },
      {
        h: "What an honest claim of advantage needs",
        list: [
          "A task, with data, where the quantum kernel generalises well.",
          "A strong classical baseline, tuned fairly, including kernels beyond the RBF family. The lab's baseline is a single family, so it cannot support a claim about 'all classical methods'.",
          "A reason why the classical side cannot compute or approximate the quantum kernel. For two qubits, a laptop computes it exactly, so the lab's own quantum kernel is classically easy.",
        ],
        p: ["As I recall, a 2019 paper by Havlíček and colleagues proposed the ZZ-type map partly because its kernel is believed hard to compute classically for wide circuits, and ran a two-qubit version on hardware. A 2021 paper by Liu, Arunachalam and Temme constructed a learning problem, built on a number-theoretic task, for which a quantum kernel provably separates from classical methods under a standard assumption. I describe both from memory, and the key lesson from the second is that such problems are artificial."],
      },
      {
        h: "The role of the data",
        p: [
          "Huang and colleagues, as I recall, argued in 2021 that the data is as important as the feature map. A classical learner that is given training data can sometimes match a quantum kernel even when the kernel itself is hard to compute, because the training data carries information about the task. The conclusion people drew is that a quantum kernel is most promising when the labels come from a process that is itself quantum or has a hidden structure of the kind the kernel captures. I give this as a summary of my memory of the paper, and recommend reading it for the precise statements.",
        ],
      },
      {
        h: "A checklist before believing a claim",
        list: [
          "Is the dataset real or constructed to suit the kernel?",
          "Is the classical baseline tuned with the same care, and is it more than one family?",
          "Could the quantum kernel be computed classically at the stated size? If yes, the claim is about the feature map's usefulness, not about quantum speed.",
          "Is the test set large enough? With 24 test points, the standard error of an accuracy near 80 percent is about 8 percentage points.",
          "Are shot noise and regularisation included? The next guide shows they matter.",
        ],
        callout: "The lab's ZZ kernel beats RBF only on data built for it. On the standard shapes it loses by roughly 7 to 43 points. A quantum kernel is a tool whose value depends on the data.",
      },
    ],
    tryIt: [
      { label: "Lab, Classify tab: compare the engineered and two-ring datasets", href: "/quantum-kernel-lab" },
      { label: "Algorithms: quantum kernel estimation", href: "/algorithms/quantum-kernel-estimation" },
      { label: "Myth: quantum supremacy means better than classical", href: "/myths/quantum-supremacy-means-better-than-classical" },
    ],
    faq: [
      { q: "Is the engineered dataset cheating?", a: "It is a demonstration that the kernel can express a pattern, labelled as such. It is not evidence for advantage on real data." },
      { q: "Could a better classical kernel win on the engineered data?", a: "Probably, and I did not test it. A kernel tailored to the same pattern would do at least as well. That is the point of the baseline caveat." },
      { q: "Does any real problem favour quantum kernels?", a: "I am not aware of a settled example on real-world data. Constructed problems with provable separations exist." },
      { q: "Why does the arcs result worsen with repetitions?", a: "The kernel becomes more oscillatory and fits the geometry less well. I did not investigate further." },
    ],
    related: ["training-a-kernel-classifier", "shot-noise-and-regularisation", "quantum-kernels-in-the-hype-cycle"],
  },
  {
    slug: "shot-noise-and-regularisation",
    title: "Shot noise and regularisation",
    summary: "On hardware every kernel entry is an estimate. This guide shows how finite shots turn a valid Gram matrix into a noisy one, how accuracy collapses, and how a larger regularisation constant rescues it.",
    minutes: 10,
    sections: [
      {
        h: "Estimating a kernel entry",
        p: [
          "Each entry is the probability that the compute-uncompute circuit returns all zeros, so estimating it from S shots gives a count divided by S. The standard error is √(k(1 − k)/S). For a value near 0.5, that is 0.05 with 100 shots and 0.005 with 10,000 shots. A training set of m points needs m(m − 1)/2 distinct entries, and the test points need m entries each. With 36 training and 24 test points and 1,000 shots per entry, that is 630 + 864 = 1,494 entries and about 1.5 million circuit runs, this page's arithmetic.",
        ],
      },
      {
        h: "What noise does to the matrix",
        p: [
          "A noisy Gram matrix is symmetric and has ones on the diagonal if we set them by hand, but it is no longer positive semi-definite. The lab prints its smallest eigenvalue. Averaged over five noise draws in my check on the engineered dataset it is about −1.2 with 10 shots, −0.35 with 100 shots, −0.10 with 1,000 shots and −0.033 with 10,000 shots. A kernel with negative eigenvalues is not a valid kernel, and a solver that assumes positive semi-definiteness can misbehave.",
        ],
      },
      {
        h: "What noise does to accuracy",
        p: [
          "With the exact kernel, the engineered dataset and the ZZ map reach 88 percent test accuracy at λ = 0.01 and 96 percent at λ = 0.5 for this sample. With shot noise and λ = 0.01, accuracy falls to between 51 and 58 percent at every shot count up to 10,000, which is close to chance. With λ = 0.5 the accuracy recovers: 60 percent at 10 shots, 92 percent at 100 shots and 96 percent at 1,000 and 10,000 shots.",
          "The explanation is that a small λ lets the solver chase the noise in the matrix. Noise of size 0.005 per entry on a 36 by 36 matrix perturbs the matrix by roughly 0.03 in size, which exceeds a λ of 0.01, so the solution is unreliable. A λ larger than the noise level suppresses it. This reasoning is this page's own, and the table supports it for this one dataset.",
        ],
        table: "shot",
      },
      {
        h: "Repairs and good practice",
        list: [
          "Increase λ with the noise level. Choose it by cross-validation using noisy matrices, not exact ones.",
          "Project the estimated Gram matrix onto the nearest positive semi-definite matrix, by setting negative eigenvalues to zero. This is a standard fix as I recall it, and the lab does not apply it.",
          "Use more shots for entries that matter. Small kernel values have small absolute error, since √(k(1 − k)/S) shrinks near zero.",
          "Reduce the number of training points, since the cost grows with the square of the training set.",
        ],
        p: ["Real hardware also has gate and readout errors, which bias the kernel values in a way that more shots cannot remove. The lab models only the shot noise."],
        callout: "Shot noise makes the Gram matrix non-positive and ruins accuracy unless the regularisation is raised. In the lab, λ = 0.5 restored 92 to 96 percent where λ = 0.01 gave about chance.",
      },
    ],
    tryIt: [
      { label: "Lab, Shot noise tab: run with λ = 0.01 and then λ = 0.5", href: "/quantum-kernel-lab" },
    ],
    faq: [
      { q: "Why set the diagonal to 1?", a: "Because the overlap of a state with itself is exactly 1, so no estimate is needed." },
      { q: "Is 10,000 shots a lot?", a: "For a single entry it gives a standard error of 0.005. For a Gram matrix of a few hundred points it means millions of circuit runs, which is a lot on current devices." },
      { q: "Is there a smarter way to estimate the whole matrix?", a: "There are proposals, for instance using randomised measurements, which I do not cover here." },
      { q: "Why average over three draws?", a: "To smooth some randomness while keeping the lab fast. Three is a small number, so treat the table as indicative." },
    ],
    related: ["training-a-kernel-classifier", "exponential-concentration-and-wide-feature-maps", "run-a-quantum-kernel-in-code"],
  },
  {
    slug: "exponential-concentration-and-wide-feature-maps",
    title: "Exponential concentration and wide feature maps",
    summary: "With more qubits, kernel values between random inputs shrink toward 2^(−n) and stop telling inputs apart. This guide shows the effect in the lab, explains why it matters and says what the literature recommends.",
    minutes: 10,
    sections: [
      {
        h: "The measurement",
        p: [
          "The lab draws 300 random pairs of inputs, each feature uniform between 0 and 2π, and computes the ZZ-map kernel for each pair. With two qubits the mean value is 0.312 and the variance 0.053. With four qubits the mean is 0.073 and the variance 0.0043. With six it is 0.018 and 2.6 × 10⁻⁴, with eight 0.0056 and 3.2 × 10⁻⁵, and with ten 0.0018 and 2.9 × 10⁻⁶. An independent NumPy run with a different random generator and 200 pairs gives variances within a factor of about 1.4 of these. The spread is expected, because a variance estimated from a few hundred skewed values is itself noisy, so read the trend and not the third digit.",
        ],
        table: "conc",
      },
      {
        h: "What the numbers say",
        list: [
          "The mean follows a small multiple of 2^(−n). For ten qubits 2^(−10) is 9.8 × 10⁻⁴, and the measured mean is 1.8 × 10⁻³. That is the value expected if the two feature states were random vectors in a space of dimension 2^n, so for random inputs this feature map behaves like a random map.",
          "The variance shrinks faster than the mean. Going from 8 to 10 qubits it falls by a factor of about 11, this page's arithmetic from the table.",
          "So almost all kernel values are close to zero, and the differences between inputs are tiny. The Gram matrix looks like the identity matrix plus small noise, and a classifier built from it can do little better than guess.",
        ],
      },
      {
        h: "Why this matters for hardware",
        p: [
          "To resolve a kernel value of size 10⁻⁶ with shots you need on the order of 10⁶ or more shots per entry, since the signal must exceed the standard error. So wide feature maps with this behaviour cannot be learned from with a practical number of shots. As I recall, Thanasilp and colleagues studied this effect in 2022 and identified several causes, including too much expressivity, entanglement in the feature map and noise, and discussed remedies. I describe their results from memory.",
        ],
      },
      {
        h: "What to do about it",
        list: [
          "Use feature maps whose structure matches the data and are not close to random, so kernel values vary with the inputs.",
          "Scale the inputs by a bandwidth parameter, so that nearby inputs map to nearby states. This is the analogue of choosing γ in the RBF kernel, and as I recall it is one of the recommended remedies. The lab does not include a bandwidth slider.",
          "Keep the circuit shallow and the number of qubits modest, which also limits noise.",
        ],
        p: ["The tension is that a map that is hard to simulate classically is more likely to be close to random, which is exactly when it fails to learn. That tension is an active research question, and I do not claim to resolve it here."],
        callout: "For random inputs the ZZ kernel's mean shrinks like a multiple of 2^(−n) and its variance faster. Wide maps need exponentially many shots to see any signal.",
      },
    ],
    tryIt: [
      { label: "Lab, Concentration tab: run 2 to 10 qubits with 1 and then 4 repetitions", href: "/quantum-kernel-lab" },
      { label: "Quantum Noise Lab", href: "/quantum-noise-lab" },
    ],
    faq: [
      { q: "Is this the same as barren plateaus?", a: "It is related. Both involve quantities concentrating exponentially as the system grows. As I recall, the connection has been discussed in the literature." },
      { q: "Does concentration happen for every feature map?", a: "No. The angle-encoding map's kernel is a product of cos² terms, and for nearby inputs it stays large. The effect depends on the map and the data." },
      { q: "Does it happen for real data, not random inputs?", a: "Data in a small region maps to nearby states for a well-scaled map, so the effect can be much weaker. The lab uses random inputs to show the worst behaviour." },
      { q: "Why does the lab stop at ten qubits?", a: "Because the exact simulation needs 2^n amplitudes. Ten is fast in a browser." },
    ],
    related: ["feature-maps-angle-encoding-and-the-zz-map", "shot-noise-and-regularisation", "quantum-kernels-in-the-hype-cycle"],
  },
  {
    slug: "quantum-kernels-in-the-hype-cycle",
    title: "Quantum kernels in the hype cycle",
    summary: "What the headline 'quantum machine learning beats classical' usually means, what has been shown on hardware, and a short list of questions that separate a real result from a marketing claim.",
    minutes: 9,
    sections: [
      {
        h: "What has been shown",
        p: [
          "As I recall, the 2019 Nature paper by Havlíček and colleagues ran a classification task on a two-qubit superconducting device with a ZZ-type feature map, and reported good accuracy on a constructed dataset. It established that the method can be run. It did not show an advantage, and with two qubits a classical computer simulates the kernel exactly, which the lab does in your browser.",
          "As I recall, a later line of work built problems where a quantum kernel is provably better than any efficient classical learner under a standard assumption. These problems were constructed for the purpose, and they rely on circuits far larger than current devices can run reliably. I cite them as examples of what a rigorous claim looks like.",
        ],
      },
      {
        h: "Reading headlines",
        list: [
          "'Quantum machine learning outperforms classical' should be followed by 'on which dataset, against which baseline, with how many test points'.",
          "'Provable advantage' usually means a theorem about a constructed task under assumptions, not an improvement on practical data.",
          "'Demonstrated on a quantum computer' usually means a small instance. Check the number of qubits and whether the task is classically easy at that size.",
        ],
      },
      {
        h: "The lab as a sceptic's toolkit",
        list: [
          "Classify tab: on the standard shapes a tuned classical kernel wins. If a paper's dataset looks like one of those, ask for the baseline.",
          "Classify tab with the engineered data: a kernel can win on data built to suit it. Ask how the data was made.",
          "Shot noise tab: ask whether the reported accuracy used an exact kernel or estimates from finite shots, and what regularisation was used.",
          "Concentration tab: ask how many qubits, and what the typical kernel values were.",
        ],
      },
      {
        h: "A fair summary",
        p: [
          "Quantum kernels are a clean, well-defined idea, and there are open scientific questions about when they could help. They are not yet shown to help on real-world problems. The best available evidence is theoretical, on artificial problems, and the practical obstacles of shot noise, hardware noise and concentration are serious. A reader who holds all of this at once is better placed than one who has only heard one side.",
        ],
        callout: "Quantum kernels have been run on hardware only at small sizes, and rigorous advantages are known only for constructed problems. Ask for the dataset, the baseline, the test size and the noise treatment.",
      },
    ],
    tryIt: [
      { label: "Lab, Classify tab", href: "/quantum-kernel-lab" },
      { label: "Hype cycle: random circuit sampling advantage", href: "/hype-cycle#random-circuit-sampling-advantage" },
      { label: "Quantum advantage in 2030?", href: "/future/quantum-advantage-2030-future" },
    ],
    faq: [
      { q: "Is quantum machine learning pointless?", a: "No. It is an open research area. The honest position is that practical advantage has not been shown." },
      { q: "Could this change?", a: "It could, with larger error-corrected devices and well-matched problems. I do not make predictions here." },
      { q: "How do kernels compare with variational circuits?", a: "As I recall, they are closely related, since a variational model can be seen as a kernel method in a feature space. I do not treat this here." },
      { q: "Where can I read more?", a: "The sources list includes the original paper and the critical ones on data and concentration." },
    ],
    related: ["when-quantum-kernels-help-and-when-they-do-not", "exponential-concentration-and-wide-feature-maps", "run-a-quantum-kernel-in-code"],
  },
  {
    slug: "run-a-quantum-kernel-in-code",
    title: "Run a quantum kernel in code",
    summary: "A NumPy program builds the ZZ feature map, computes a Gram matrix and its smallest eigenvalue, measures kernel concentration, and compares a ZZ-kernel classifier with an RBF classifier on two rings.",
    minutes: 9,
    sections: [
      {
        h: "The program",
        p: [
          "The script builds the ZZ feature state with the same convention as the lab, computes the Gram matrix of four inputs, checks that its smallest eigenvalue is non-negative, draws random input pairs to measure the kernel's mean and variance for two to eight qubits, and trains a kernel ridge classifier on the two-rings dataset with both the ZZ kernel and an RBF kernel. It needs NumPy.",
        ],
        code: DEMO,
        callout: "This script was run before publishing. The Gram matrix rows are 1.0000 0.3579 0.3272 0.1637 for the first input and so on, matching the lab, and the smallest eigenvalue is 0.16. For 2, 4, 6 and 8 qubits the mean kernel value is 0.32, 0.075, 0.021 and 0.0048 and the variance 0.050, 0.0051, 3.7e-4 and 2.2e-5. On one random two-rings sample the ZZ kernel scored 0.417 and the RBF kernel 1.0. The concentration and classification numbers depend on the random seed.",
      },
      {
        h: "Reading the output",
        list: [
          "The Gram matrix equals the lab's table for the same four inputs, so the two implementations agree.",
          "The smallest eigenvalue is positive, as it must be for a valid kernel.",
          "The kernel mean falls by about a factor of 4 for every 2 qubits, close to 2^(−n) scaling.",
          "The single two-rings sample gives the ZZ kernel an accuracy below one half, which is within the noise of a 24-point test set, and agrees in spirit with the lab's average of about 57 to 69 percent for this dataset.",
        ],
      },
      {
        h: "Things to try",
        list: [
          "Replace the ZZ map by angle encoding and check the closed-form product of cos² terms.",
          "Add a scale factor to the inputs and see how the kernel and the accuracy change.",
          "Average the classification over 20 samples and compare with the lab's table.",
          "Add shot noise to the Gram matrix with a binomial draw and test several values of the regularisation constant.",
          "Run the same code with a quantum software library to check the ZZ map against a circuit implementation. I did not do that comparison.",
        ],
        callout: "A short NumPy program reproduces the lab's Gram matrix, concentration trend and kernel ridge comparison.",
      },
    ],
    tryIt: [
      { label: "Lab: compare with the Feature map and kernel tab", href: "/quantum-kernel-lab" },
      { label: "Guide: Training a kernel classifier", href: "/quantum-kernel-lab/training-a-kernel-classifier" },
    ],
    faq: [
      { q: "Why does the script use complex numbers?", a: "The ZZ state has complex amplitudes because of the phase factors." },
      { q: "Is the code efficient?", a: "It is written for clarity. Building the phase with loops is slow for many qubits." },
      { q: "Does the random seed matter?", a: "Yes for the concentration and classification numbers. The Gram matrix of fixed inputs does not depend on it." },
      { q: "Can I use scikit-learn?", a: "Yes. A precomputed kernel can be passed to its support vector classifier. I did not use it here to keep the script self-contained." },
    ],
    related: ["what-a-quantum-kernel-is", "training-a-kernel-classifier", "shot-noise-and-regularisation"],
  },
];
