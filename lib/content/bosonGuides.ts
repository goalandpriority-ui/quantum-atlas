import type { Reference } from "@/lib/content/gatesGuide";

export const BOSON_REVIEWED = "14 December 2026";

export type BSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  code?: { title: string; code: string; note?: string }[];
  table?: "hom" | "avg" | "cost" | "loss";
};

export type BosonGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: BSection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: Reference[] = [
  { label: "S. Aaronson and A. Arkhipov, “The computational complexity of linear optics”, arXiv:1011.3245", url: "https://ar5iv.arxiv.org/html/1011.3245", note: "Used for the definition of boson sampling, the result that exact polynomial-time classical sampling would give P^#P = BPP^NP and collapse the polynomial hierarchy to its third level, the Permanent-of-Gaussians and Permanent Anti-Concentration conjectures needed for approximate sampling, the statement that Valiant proved in 1979 that the permanent is #P-complete, the birthday-paradox regime with many more modes than photons squared, the Gaussian behaviour of small submatrices, and the remark that photons arriving at different times become distinguishable." },
  { label: "C. K. Hong, Z. Y. Ou and L. Mandel, Physical Review Letters 59, 2044 (published 2 November 1987)", url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.59.2044", note: "Used for the date and for the abstract’s description of a fourth-order interference of two photons from parametric down-conversion, used to measure time intervals between them with a width of about 100 femtoseconds." },
  { label: "P. Clifford and R. Clifford, “The classical complexity of boson sampling”, arXiv:1706.01260", url: "https://ar5iv.arxiv.org/html/1706.01260", note: "Used for the exact classical sampler that takes O(n 2ⁿ + mn²) time and O(m) extra space per sample, about the cost of two n by n permanents, the earlier best of about C(m+n−1, n) · n 2ⁿ, Ryser’s O(n² 2ⁿ) formula and its improvement to O(n 2ⁿ) by Nijenhuis and Wilf, Glynn’s formula, and the Markov chain method of Neville and co-workers with about 200 permanents per sample." },
  { label: "A. Arkhipov and G. Kuperberg, “The bosonic birthday paradox”, arXiv:1106.0849", url: "https://ar5iv.arxiv.org/html/1106.0849", note: "Used for the result that about √m bosons fit in m modes before a collision is expected, a factor √2 fewer than distinguishable objects, and that the Haar-averaged output state is uniform over the unlabelled patterns." },
  { label: "S. Aaronson and D. J. Brod, “BosonSampling with lost photons”, arXiv:1510.05245", url: "https://ar5iv.labs.arxiv.org/html/1510.05245", note: "Used for the result that sampling stays hard when a constant number k of the photons are lost, and for the case where k grows with n being the main open problem." },
  { label: "M. Oszmaniec and D. J. Brod, arXiv:1801.06166, New Journal of Physics 20, 092002 (2018)", url: "https://arxiv.org/abs/1801.06166", note: "Used for the result that linear optics with lost photons can be simulated efficiently on a classical computer when the number of photons that remain grows more slowly than √n." },
  { label: "J. J. Renema and co-workers, arXiv:1707.02793", url: "https://ar5iv.arxiv.org/html/1707.02793", note: "Used for the classical algorithm for partially distinguishable photons, which writes the output as interference of fewer photons with a pairwise overlap x, its cost of about n^(2k) · 2^k · k at truncation order k, the overlaps of 0.947, 0.908 and 0.870 for 50 photons at 10, 1 and 0.1 percent error, and the fact that loss is not included." },
  { label: "M. Jerrum, A. Sinclair and E. Vigoda, report on approximating the permanent, University of Edinburgh School of Informatics", url: "https://www.inf.ed.ac.uk/publications/report/0460.html", note: "Used for the polynomial-time randomised algorithm that approximates the permanent of a matrix with non-negative entries to any chosen relative error." },
  { label: "C. S. Hamilton and co-workers, “Gaussian boson sampling”, arXiv:1612.01199, Physical Review Letters 119, 170501", url: "https://arxiv.org/abs/1612.01199v2", note: "Used for the definition of Gaussian boson sampling with squeezed states, the link between its probabilities and the hafnian, its #P-hardness, and the dates: submitted 4 December 2016, revised 20 April 2017." },
  { label: "A. Björklund, B. Gupt and N. Quesada, arXiv:1805.12498", url: "https://ar5iv.arxiv.org/html/1805.12498", note: "Used for the O(n³ 2^(n/2)) hafnian algorithm for an n by n matrix, its benchmarks on the Titan supercomputer up to 56 by 56, and the estimate of about a month and a half on Titan’s 288,000 CPUs for a 100 by 100 hafnian." },
  { label: "H.-S. Zhong and co-workers, arXiv:2012.01625 (3 December 2020)", url: "https://arxiv.org/abs/2012.01625v1", note: "Used for the Jiuzhang experiment: 50 single-mode squeezed states, a 100-mode interferometer, 100 detectors, up to 76 output photon clicks, a state space of about 10³⁰, sampling about 10¹⁴ times faster than its estimate for supercomputer simulation, and validation against thermal, distinguishable and uniform hypotheses." },
  { label: "L. S. Madsen and co-workers, Nature 606, 75–81 (2022)", url: "https://www.nature.com/articles/s41586-022-04725-x", note: "Used for the Borealis experiment: a processor programmable on all its gates, 216 squeezed modes entangled by time multiplexing, photon-number-resolving detection, a mean of 125 and up to 219 detected photons, 36 microseconds per sample against an estimate of thousands of years classically, and validation against spoofers." },
  { label: "C. Oh, M. Liu, Y. Alexeev, B. Fefferman and L. Jiang, arXiv:2306.03709", url: "https://ar5iv.labs.arxiv.org/html/2306.03709", note: "Used for the tensor-network algorithm that exploits high photon loss, its simulations of Borealis and Jiuzhang 1.0, 2.0 and 3.0, the statement that it outperforms the experiments on various benchmarks, and the timings of about 10 minutes to build the description and 62 minutes for 10 million samples in its largest case." },
  { label: "J. M. Arrazola and T. R. Bromley, arXiv:1803.10730", url: "https://ar5iv.arxiv.org/html/1803.10730", note: "Used for the proposal to find dense subgraphs with Gaussian boson sampling, the hafnian of an adjacency matrix counting perfect matchings, the description as a quantum enhancement of stochastic algorithms, and the numerical tests on graphs of 30 vertices." },
];

const DEMO = `import itertools, math
import numpy as np

def permanent(A):
    n = len(A)
    return sum(np.prod([A[i, p[i]] for i in range(n)]) for p in itertools.permutations(range(n)))

def patterns(m, n):
    if m == 1:
        yield (n,)
        return
    for a in range(n, -1, -1):
        for rest in patterns(m - 1, n - a):
            yield (a,) + rest

def distribution(U, n):
    m = len(U)
    out = []
    for s in patterns(m, n):
        rows = [k for k, c in enumerate(s) for _ in range(c)]
        A = U[np.ix_(rows, range(n))]
        f = np.prod([math.factorial(c) for c in s])
        out.append((s, abs(permanent(A)) ** 2 / f, permanent(abs(A) ** 2).real / f))
    return out

m = 4
F = np.array([[np.exp(2j * np.pi * a * b / m) for b in range(m)] for a in range(m)]) / np.sqrt(m)

for n in (2, 3):
    d = distribution(F, n)
    print("photons", n, "total", round(sum(x[1] for x in d), 10), round(sum(x[2] for x in d), 10))
    for s, pb, pd in d[:4]:
        print("  ", s, "boson", round(pb, 6), "distinguishable", round(pd, 6))

bs = np.array([[1, 1], [1, -1]]) / np.sqrt(2)
print("beam splitter", [(s, round(float(pb), 3)) for s, pb, pd in distribution(bs, 2)])`;

const CHECK1 = `import itertools, math
import numpy as np

def perm(A):
    n = len(A)
    return sum(np.prod([A[i, p[i]] for i in range(n)]) for p in itertools.permutations(range(n)))

def prob(U, s, n, boson=True):
    rows = [k for k, c in enumerate(s) for _ in range(c)]
    A = U[np.ix_(rows, range(n))]
    f = np.prod([math.factorial(c) for c in s])
    return (abs(perm(A)) ** 2 if boson else perm(abs(A) ** 2).real) / f

# 1. Beam splitter with reflectivity r: one photon in each output
for r in (0.5, 0.3):
    a, b = math.sqrt(r), math.sqrt(1 - r)
    U = np.array([[a, b], [b, -a]])
    print("r", r, "identical", round(prob(U, (1, 1), 2), 6), "formula x=1", round(r*r + (1-r)**2 - 2*r*(1-r), 6),
          "distinguishable", round(prob(U, (1, 1), 2, False), 6), "formula x=0", round(r*r + (1-r)**2, 6))

# 2. Four-mode Fourier network
m = 4
F = np.array([[np.exp(2j*np.pi*a*b/m) for b in range(m)] for a in range(m)]) / 2
for s, n in [((2,0,0,0),2), ((1,0,1,0),2), ((3,0,0,0),3), ((2,1,0,0),3)]:
    print(s, "boson", round(prob(F, s, n), 6), "distinguishable", round(prob(F, s, n, False), 6))

# 3. All photons in one output mode: ratio n! for random networks
rng = np.random.default_rng(7)
def haar(m, rng):
    Z = (rng.normal(size=(m, m)) + 1j*rng.normal(size=(m, m))) / np.sqrt(2)
    Q, R = np.linalg.qr(Z); d = np.diag(R); return Q * (d/abs(d))
for n in (2, 3, 4, 5):
    U = haar(7, rng)
    s = (0,)*2 + (n,) + (0,)*4
    print("n", n, "ratio boson/distinguishable", round(prob(U, s, n)/prob(U, s, n, False), 9), "n!", math.factorial(n))`;

const CHECK2 = `import itertools, math, time
import numpy as np

def brute(A):
    n = len(A)
    return sum(np.prod([A[i, p[i]] for i in range(n)]) for p in itertools.permutations(range(n)))

def ryser_gray(A):
    n = len(A); s = np.zeros(n, complex); total = 0; prev = 0
    for k in range(1, 1 << n):
        g = k ^ (k >> 1); diff = g ^ prev; prev = g; j = diff.bit_length() - 1
        s += A[:, j] if g & diff else -A[:, j]
        total += (-1) ** bin(g).count("1") * np.prod(s)
    return (-1) ** n * total

def glynn(A):
    n = len(A); total = 0
    for signs in itertools.product((1, -1), repeat=n - 1):
        d = np.array((1,) + signs)
        total += np.prod(d) * np.prod(d @ A)
    return total / 2 ** (n - 1)

rng = np.random.default_rng(1)
worst = 0
for n in range(1, 8):
    A = rng.normal(size=(n, n)) + 1j*rng.normal(size=(n, n))
    b = brute(A); worst = max(worst, abs(ryser_gray(A) - b)/abs(b), abs(glynn(A) - b)/abs(b))
print("largest relative gap, Ryser and Glynn against brute force, n = 1 to 7:", f"{worst:.1e}")

# Fermions: determinant. Probabilities of collision-free patterns sum to one.
def haar(m):
    Z = (rng.normal(size=(m, m)) + 1j*rng.normal(size=(m, m))) / np.sqrt(2)
    Q, R = np.linalg.qr(Z); d = np.diag(R); return Q * (d/abs(d))
U = haar(6); n = 3
tot = sum(abs(np.linalg.det(U[np.ix_(rows, range(n))]))**2 for rows in itertools.combinations(range(6), n))
print("fermions, 3 in 6 modes, sum of |det|^2 over collision-free patterns:", round(tot, 12))

# Cost table on a machine doing 1e9 operations per second
for n in (30, 40, 50, 60):
    t = n * 2**n / 1e9
    print(n, f"ops {n*2**n:.2e}", f"seconds {t:.3g}", f"hours {t/3600:.3g}", f"years {t/3600/24/365:.3g}")
print("patterns for m = n^2:", {n: f"{math.comb(n*n+n-1, n):.2e}" for n in (10, 40)})

# Timing doubling in NumPy, Ryser with Gray code
for n in (14, 16):
    A = rng.normal(size=(n, n)) + 0j
    t0 = time.perf_counter(); ryser_gray(A); print("n", n, "seconds", round(time.perf_counter() - t0, 2))`;

const CHECK3 = `import itertools, math
import numpy as np

rng = np.random.default_rng(2026)
def haar(m):
    Z = (rng.normal(size=(m, m)) + 1j*rng.normal(size=(m, m))) / np.sqrt(2)
    Q, R = np.linalg.qr(Z); d = np.diag(R); return Q * (d/abs(d))

def perm(A):
    n = len(A)
    return sum(np.prod([A[i, p[i]] for i in range(n)]) for p in itertools.permutations(range(n)))

def patterns(m, n):
    if m == 1: yield (n,); return
    for a in range(n, -1, -1):
        for rest in patterns(m - 1, n - a): yield (a,) + rest

def tables(U, n):
    pb, pd, cf = [], [], []
    for s in patterns(len(U), n):
        rows = [k for k, c in enumerate(s) for _ in range(c)]
        A = U[np.ix_(rows, range(n))]; f = np.prod([math.factorial(c) for c in s])
        pb.append(abs(perm(A))**2/f); pd.append(perm(abs(A)**2).real/f); cf.append(max(s) <= 1)
    return np.array(pb), np.array(pd), np.array(cf)

draws = 2000
for n, m in [(2, 4), (3, 6), (3, 9), (4, 8)]:
    sb = sd = tv = kl = 0; spread = None
    for _ in range(draws):
        pb, pd, cf = tables(haar(m), n)
        sb += pb[cf].sum(); sd += pd[cf].sum(); tv += 0.5*abs(pb-pd).sum()
        kl += sum(x*math.log(x/y) for x, y in zip(pb, pd) if x > 1e-15)
        spread = pb if spread is None else spread + pb
    avgpat = spread / draws
    print(f"n={n} m={m} patterns={len(pb)} bosons cf {sb/draws:.4f} closed {math.comb(m,n)/math.comb(m+n-1,n):.4f}"
          f" distinguishable cf {sd/draws:.4f} TV {tv/draws:.3f} KL {kl/draws:.3f}"
          f" | average per-pattern probability ranges {avgpat.min():.5f} to {avgpat.max():.5f}, 1/patterns {1/len(pb):.5f}")
print("C(48,3)/C(50,3) =", round(math.comb(48,3)/math.comb(50,3), 4))
for n, m in [(4, 9), (5, 9)]:
    print(n, m, math.comb(m+n-1, n), math.comb(m, n), round(math.comb(m, n)/math.comb(m+n-1, n), 4))`;

const CHECK4 = `import itertools, math
from collections import Counter
import numpy as np

rng = np.random.default_rng(5)
def haar(m):
    Z = (rng.normal(size=(m, m)) + 1j*rng.normal(size=(m, m))) / np.sqrt(2)
    Q, R = np.linalg.qr(Z); d = np.diag(R); return Q * (d/abs(d))
def perm(A):
    n = len(A)
    return sum(np.prod([A[i, p[i]] for i in range(n)]) for p in itertools.permutations(range(n)))

# Distinguishable photons: route each photon on its own (photon j goes to mode i with probability |U_ij|^2).
# Enumerate all m^n routings exactly and compare with Perm(|U_S|^2)/prod(s!).
m, n = 5, 3
U = haar(m); P = abs(U)**2
routed = Counter()
for dest in itertools.product(range(m), repeat=n):
    pr = np.prod([P[dest[j], j] for j in range(n)])
    s = tuple(Counter(dest).get(k, 0) for k in range(m)); routed[s] += pr
gap = 0
for s, pr in routed.items():
    rows = [k for k, c in enumerate(s) for _ in range(c)]
    formula = perm(P[np.ix_(rows, range(n))]).real / np.prod([math.factorial(c) for c in s])
    gap = max(gap, abs(pr - formula))
print("patterns", len(routed), "largest gap between photon-by-photon routing and the permanent formula:", f"{gap:.1e}")

# Loss: all n photons survive with probability eta^n. Check by simulation for one case.
for eta in (0.9, 0.5):
    print(eta, {k: f"{eta**k:.3g}" for k in (10, 20, 50)})
trials = 200000
surv = (rng.random((trials, 10)) < 0.9).all(axis=1).mean()
print("simulated share of 10-photon events with eta 0.9:", round(surv, 4), "formula", round(0.9**10, 4))`;

const CHECK5 = `import itertools, math
import numpy as np

rng = np.random.default_rng(11)
def haar(m):
    Z = (rng.normal(size=(m, m)) + 1j*rng.normal(size=(m, m))) / np.sqrt(2)
    Q, R = np.linalg.qr(Z); d = np.diag(R); return Q * (d/abs(d))
def perm(A):
    n = len(A)
    return sum(np.prod([A[i, p[i]] for i in range(n)]) for p in itertools.permutations(range(n)))
def patterns(m, n):
    if m == 1: yield (n,); return
    for a in range(n, -1, -1):
        for rest in patterns(m - 1, n - a): yield (a,) + rest

# Likelihood-ratio test: bosons against distinguishable photons, 3 photons in 9 modes.
# For each of 20 random networks, draw N samples from the boson table and decide "boson"
# when the summed log-likelihood ratio is positive. Report how often the test is right.
m, n, nets, reps = 9, 3, 20, 400
for N in (5, 10, 20, 40):
    right = 0
    for k in range(nets):
        r2 = np.random.default_rng(100 + k)
        Z = (r2.normal(size=(m, m)) + 1j*r2.normal(size=(m, m))) / np.sqrt(2)
        Q, R = np.linalg.qr(Z); d = np.diag(R); U = Q * (d/abs(d))
        pb, pd = [], []
        for s in patterns(m, n):
            rows = [i for i, c in enumerate(s) for _ in range(c)]
            A = U[np.ix_(rows, range(n))]; f = np.prod([math.factorial(c) for c in s])
            pb.append(abs(perm(A))**2/f); pd.append(perm(abs(A)**2).real/f)
        pb, pd = np.array(pb), np.array(pd); pb /= pb.sum()
        llr = np.log(np.maximum(pb, 1e-300)) - np.log(pd)
        draws = r2.choice(len(pb), size=(reps, N), p=pb)
        right += (llr[draws].sum(axis=1) > 0).sum()
    print("samples", N, "share of correct decisions", round(right/(nets*reps), 3))

# Hafnian: sum over perfect matchings. For a 0/1 adjacency matrix it counts perfect matchings.
def hafnian(A):
    n = len(A)
    if n == 0: return 1
    total = 0
    for j in range(1, n):
        rest = [k for k in range(1, n) if k != j]
        total += A[0, j] * hafnian(A[np.ix_(rest, rest)])
    return total
K4 = np.ones((4, 4)) - np.eye(4)
C6 = np.zeros((6, 6))
for i in range(6): C6[i, (i+1) % 6] = C6[(i+1) % 6, i] = 1
K6 = np.ones((6, 6)) - np.eye(6)
print("hafnian K4", hafnian(K4), "C6", hafnian(C6), "K6", hafnian(K6), "(perfect matchings: 3, 2, 15)")`;

export const guides: BosonGuide[] = [
  {
    slug: "what-boson-sampling-is",
    title: "What boson sampling is",
    summary: "A sampling task in which identical photons pass through a network of beam splitters, and the probabilities of the output patterns are given by permanents.",
    minutes: 8,
    sections: [
      {
        h: "The setup in plain words",
        p: [
          "Boson sampling is a deliberately narrow idea. Take m optical channels, called modes, and a network of beam splitters and phase shifters that mixes them. Send one photon into each of the first n modes and leave the rest empty. After the network, count the photons that arrive in each output mode. The result is a pattern, such as one photon in mode 2, one in mode 5 and one in mode 7. Run the experiment again and you generally get a different pattern. The task is to produce patterns with the same probabilities as the real device.",
          "That is all. There is no algorithm that solves a useful problem, no data input and no answer to verify. The reason anyone cares is that the output probabilities have a special mathematical form that is believed to be hard for a classical computer to reproduce, while the experiment is much simpler to build than a universal quantum computer. It needs single photons, a passive network and detectors, and no gates that depend on the measurement results.",
        ],
      },
      {
        h: "Where the permanent comes from",
        p: [
          "A network of beam splitters and phase shifters acts on the modes as an m by m unitary matrix U. A single photon entering mode j leaves in mode i with probability equal to the squared magnitude of the entry of U in row i and column j. For several identical photons the amplitudes of all the different ways they can travel add before squaring. The sum over ways, taken over all assignments of photons to output modes, is a permanent of a submatrix of U: an n by n matrix whose rows are the occupied output modes and whose columns are the input modes that held photons.",
        ],
        formula: [
          "P(output pattern s) = |Perm(U_s)|² / (s₁! s₂! ... s_m!)",
          "Perm(A) = Σ over permutations σ of  A[1,σ(1)] · A[2,σ(2)] · ... · A[n,σ(n)]",
        ],
        callout: "The permanent is the determinant with every minus sign replaced by plus. That small change moves it from easy to believed-hard.",
      },
      {
        h: "What the lab computes",
        p: [
          "The lab builds a random unitary of your chosen size, enumerates every output pattern and computes the exact probability of each by the permanent formula. It does the same for distinguishable particles, which would be photons that carry different labels such as different colours or arrival times, for which the amplitudes do not add and the probability becomes the permanent of the squared magnitudes. Comparing the two shows what the interference does. The total probability of all patterns is one in both cases, and the lab prints it as a check.",
          "For two photons on a beam splitter the effect is as simple as it gets, and the first tab shows it. For more photons the number of patterns grows quickly. With n photons in m modes there are C(m + n − 1, n) patterns, which is 165 for three photons in nine modes and 1,365 for four photons in twelve modes, as the table of averages on the page shows.",
        ],
      },
      {
        h: "Why it is believed to be hard",
        p: [
          "The argument in the original paper by Aaronson and Arkhipov is a complexity-theoretic one. The paper recalls that Valiant proved in 1979 that the permanent is #P-complete, which means that computing it exactly is as hard as a whole class of counting problems. Aaronson and Arkhipov show that if a classical computer could sample exactly from the boson sampling distribution in polynomial time, then P^#P would equal BPP^NP, and the polynomial hierarchy, a standard tower of complexity classes, would collapse to its third level. Most theorists consider that unlikely. For approximate sampling, which is all an experiment could hope to match, the paper needs two further conjectures, which it calls the Permanent-of-Gaussians conjecture and the Permanent Anti-Concentration conjecture. Those conjectures are the less settled part.",
          "I want to stress what this does and does not say. It is an argument about the exact problem and about asymptotic scaling for the ideal model. It does not say that a given experiment with a few dozen photons, with loss and imperfect photons, cannot be simulated on a classical computer today. That depends on the details of the experiment and on how clever the classical algorithms are, and it has been contested, as the guide on verification explains.",
        ],
      },
      {
        h: "Boson sampling versus other quantum models",
        list: [
          "It is not universal. Linear optics with single photons and counting at the end cannot, by itself, run arbitrary quantum circuits.",
          "It has no known practical application. The task is a demonstration of hardness, not a solution to a user's problem.",
          "It is special among sampling proposals because the ideal version needs no entangling gates and no adaptive measurement.",
          "The Gaussian variant, in which squeezed light replaces single photons, is what the large published experiments use. It is covered in a later guide.",
        ],
      },
      {
        h: "What the lab does not do",
        p: [
          "It does not model any detector, source or fabrication defect, apart from the simple loss estimate on the last tab. It uses ideal single photons, perfect indistinguishability, a lossless network and detectors that resolve the number of photons. It handles three or four photons in at most ten modes in the interactive tab, because it enumerates every pattern. Those sizes are far from anything that would challenge a classical computer, and they are chosen so you can see the mathematics.",
        ],
        callout: "Small sizes show the mechanism. They say nothing about whether a real experiment is beyond classical simulation.",
      },
    ],
    tryIt: [
      { label: "Lab: the Many photons tab", href: "/boson-sampling-lab" },
      { label: "Algorithm page: boson sampling", href: "/algorithms/boson-sampling" },
      { label: "Research: Aaronson and Arkhipov, 2011", href: "/research/aaronson-arkhipov-boson-sampling-2011" },
    ],
    faq: [
      { q: "Is boson sampling a quantum computer?", a: "It is a restricted quantum device. It is not universal and does not run general algorithms, but it produces a distribution that is believed hard to sample classically in the ideal case." },
      { q: "What is a mode?", a: "One channel that light can occupy, such as a waveguide or a spatial path. A photon in a mode is a photon in that channel." },
      { q: "Why single photons?", a: "The ideal task uses exactly one photon per occupied input so that the amplitudes form a permanent of a submatrix with no repeated columns." },
      { q: "What does a measurement give?", a: "A list of how many photons arrived in each output mode, one random pattern per run." },
      { q: "Does anyone use it for something?", a: "It is mainly used as a demonstration of beyond-classical sampling. For the Gaussian variant there are proposals such as the dense-subgraph method of Arrazola and Bromley in the references, which its authors describe as an enhancement of classical stochastic algorithms and not as a proven speedup." },
    ],
    related: ["hong-ou-mandel-and-bunching", "permanents-and-the-cost-of-exact-calculation", "gaussian-boson-sampling-and-the-experiments"],
  },
  {
    slug: "hong-ou-mandel-and-bunching",
    title: "Hong–Ou–Mandel interference and bunching",
    summary: "The two-photon effect behind boson sampling, worked through on a beam splitter and then on a four-mode network, with the numbers.",
    minutes: 9,
    sections: [
      {
        h: "Two photons on a beam splitter",
        p: [
          "Put one photon into each input of a 50:50 beam splitter. A classical intuition says each photon is transmitted or reflected with probability one half, independently, so both photons leave in different outputs half the time and in the same output the other half. Quantum mechanics says something else for identical photons. The amplitude for both to be transmitted and the amplitude for both to be reflected have opposite signs, and when the photons cannot be told apart the two amplitudes cancel. The photons never leave in different outputs. They always leave together, in the same output, which one it is being random.",
          "This is the Hong–Ou–Mandel effect, reported by Hong, Ou and Mandel in Physical Review Letters on 2 November 1987. Their abstract describes a fourth-order interference of two photons produced by parametric down-conversion, used to measure the time between the photons with a width of about 100 femtoseconds. It is used in the laboratory as a test of how identical two photons are: the closer to zero the coincidence rate falls, the more indistinguishable the photons. In the lab's first tab, the overlap slider x does that job, with x = 1 for identical photons and x = 0 for photons that can be told apart by some property such as arrival time or colour.",
        ],
        formula: [
          "P(one in each output) = r² + (1 − r)² − 2 x r (1 − r)",
          "50:50 splitter, r = 1/2:  P = (1 − x) / 2",
          "Both in output 1 = both in output 2 = (1 − P) / 2",
        ],
      },
      {
        h: "Check the formula with the permanent",
        p: [
          "For the beam splitter with reflectivity r the unitary has entries √r and √(1 − r) with a minus sign on one entry. The two-by-two permanent for the pattern with one photon in each output is the product of the diagonal entries plus the product of the off-diagonal ones, which is −r + (1 − r) = 1 − 2r. The probability is the square, (1 − 2r)², which is zero at r = 1/2 and equals the first line of the formula at x = 1. The lab's table compares the closed formula with the engine's permanent at x = 1 and both give zero for the 50:50 splitter. For x = 0 the formula gives r² + (1 − r)², the classical result. The in-between values come from the model that mixes the interfering and non-interfering contributions, which is the standard two-photon treatment. The Python checks on this page confirm the two end points, x = 1 and x = 0, against the permanent for r = 0.5 and r = 0.3.",
        ],
        table: "hom",
      },
      {
        h: "Bunching in a four-mode network",
        p: [
          "To see the effect with more outputs, take the discrete Fourier transform network on four modes, a unitary with every entry of magnitude one half and phases that are multiples of 90 degrees. Send photons into modes 0 and 1. I computed the full output distribution with the engine and with an independent NumPy script, and they agree exactly. For identical photons the pattern with one photon in mode 0 and one in mode 2 has probability 0. For distinguishable photons the same pattern has probability 0.125. The patterns with both photons in mode 0, or both in mode 1, have probability 0.125 for bosons against 0.0625 for distinguishable photons: double.",
          "So interference does two things at once. It forbids some outcomes completely, a suppression, and it enhances others, a bunching. Neither effect is visible in the single-photon statistics of any individual mode. Both come from the cross terms between the paths.",
        ],
      },
      {
        h: "Three photons: stronger bunching",
        p: [
          "With three photons in the same four-mode network the effect grows. The pattern with all three photons in mode 0 has probability 0.09375 for bosons and 0.015625 for distinguishable particles, a factor of six. The pattern with two photons in mode 0 and one in mode 1 has probability 0.03125 for bosons and 0.046875 for distinguishable, so it is suppressed. Overall the bosonic distribution is more concentrated on collision patterns than the distinguishable one. The factor of six equals 3! and is not an accident. For a pattern that puts all n photons in one output mode, every row of the submatrix is the same, so the permanent is n! times the product of that row's entries. Squaring and dividing by n! gives n! times the product of the squared magnitudes for bosons, and the distinguishable probability is just that product. So the ratio is exactly n! for any network, which is this page's own short derivation and agrees with the factor of 2 for two photons and 6 for three.",
        ],
        callout: "These numbers are exact outputs of the lab's engine on the four-mode Fourier network, and match an independent NumPy computation.",
      },
      {
        h: "Why this is the root of the hardness",
        p: [
          "For two photons the interference is a sum of two terms and is easy to compute. For n photons it is a sum of n! terms, one for each way of pairing photons with output modes, and the terms interfere with signs and phases. The pattern that makes a good classical algorithm impossible to find so far, if the hardness belief is correct, is that the sum has so many terms with no structure that cancellations cannot be predicted cheaply. For distinguishable photons the amplitudes do not interfere, the probability is a sum of non-negative terms and a classical computer can sample it by following the particles one at a time: send each photon to an output mode with the probabilities of its own column, independently of the others. The Python check on this page enumerates every such routing for three photons in five modes and finds that it reproduces the permanent of squared magnitudes to within 10⁻¹⁷.",
          "This is why indistinguishability matters so much to the experiments. The less identical the photons, the closer the distribution gets to the easy distinguishable one. The overlap x in the first tab is the simplest version of that dial.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Reading the dip as a loss of photons. The photons are not lost. They bunch into the same output, so the total remains one.",
          "Thinking that distinguishability means different positions. It means any property that, in principle, tells the photons apart: arrival time, frequency, polarisation or spatial shape.",
          "Treating the partial-overlap formula as exact for many photons. It is a two-photon result.",
          "Assuming bosons always bunch. Individual patterns can be suppressed, as the lab shows with the zero-probability pattern.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: the Two photons tab", href: "/boson-sampling-lab" },
      { label: "Lab: the Many photons tab", href: "/boson-sampling-lab" },
      { label: "Guide: Permanents and the cost of exact calculation", href: "#permanents-and-the-cost-of-exact-calculation" },
    ],
    faq: [
      { q: "Why does the dip reach zero only for a 50:50 splitter?", a: "Because the cancellation needs the two terms to have equal size. With a different reflectivity they are unequal and a coincidence remains." },
      { q: "Is this a particle effect or a wave effect?", a: "It needs photons that are identical, and it is a two-photon interference. A classical wave with the same intensity does not show the complete dip." },
      { q: "Why do the photons stay together?", a: "The interference redirects the probability into outcomes where both are in the same output. The total probability stays one." },
      { q: "What is x in the lab?", a: "The overlap of the two photons' other properties, such as arrival time. One means identical, zero means perfectly distinguishable." },
      { q: "Is the three-photon factor of six general?", a: "Yes, for the pattern with all photons in one output mode: the bosonic probability is exactly n! times the distinguishable one for any network, from the structure of the permanent when all rows are equal." },
    ],
    related: ["what-boson-sampling-is", "output-distribution-of-a-random-network", "photon-loss-and-imperfect-sources"],
  },
  {
    slug: "permanents-and-the-cost-of-exact-calculation",
    title: "Permanents and the cost of exact calculation",
    summary: "Why the permanent is hard, how Ryser's formula computes it in about n times 2 to the n steps, and what the growth looks like in numbers.",
    minutes: 9,
    sections: [
      {
        h: "Determinant and permanent",
        p: [
          "The determinant and the permanent of an n by n matrix are sums over the same n! permutations. In the determinant each term carries a sign, plus or minus according to the parity of the permutation. In the permanent every term is added with a plus. The determinant can be computed in a number of steps that grows like n cubed, because row operations preserve it up to simple factors. The permanent does not survive row operations, and so far no method of that kind exists. Aaronson and Arkhipov’s paper recalls that Valiant proved in 1979 that the permanent is #P-complete: computing it exactly is as hard as any counting problem in the class called #P, which is believed to be beyond what polynomial-time computers can do.",
          "There is a physical echo of this. Identical fermions, such as electrons, have amplitudes that combine into a determinant, which elimination computes in about n³ steps. The Python check on this page confirms that for three fermions in six modes the squared determinants of the collision-free patterns add up to exactly one, as they must, since two fermions cannot share a mode. Identical bosons give a permanent, for which no such shortcut is known. The mathematics of exchange symmetry is the whole difference.",
        ],
      },
      {
        h: "Ryser's formula",
        p: [
          "Ryser’s formula, which the Clifford and Clifford paper in the references cites as the standard exact method, uses inclusion and exclusion over subsets of columns. For each non-empty subset S of the columns, sum each row over the columns in S, multiply those n row sums together, and add the product with a sign that depends on the size of S. There are 2ⁿ − 1 subsets and each needs a product of n numbers, so the naive count is of order n² 2ⁿ. Visiting the subsets in Gray-code order, so that each differs from the previous one by a single column, lets each row sum be updated with one addition, and the count falls to about n 2ⁿ, the improvement that the same paper credits to Nijenhuis and Wilf. Glynn’s formula, a sum over 2ⁿ⁻¹ vectors of plus and minus signs, has the same growth. The lab’s code uses Ryser with Gray-code order, and the Python check on this page compares both formulae with the brute-force sum for random complex matrices up to 7 by 7, with a largest relative gap of 4.2 × 10⁻¹⁵.",
        ],
        formula: [
          "Perm(A) = (−1)ⁿ Σ over non-empty column subsets S of (−1)^|S| · Π over rows i of ( Σ over j in S of A[i,j] )",
          "operations ≈ n · 2ⁿ with Gray-code updates",
        ],
      },
      {
        h: "The numbers",
        table: "cost",
        p: [
          "The table converts the count into time on an invented machine that does a billion such operations per second. At 30 photons one permanent takes about half a minute. At 40 it takes about 12 hours. At 50 it takes about two years. At 60 it takes thousands of years. These figures are this page's own arithmetic. The point is the shape: each added photon doubles the cost, so ten more photons multiply it by about a thousand.",
          "In the browser the lab measures the same doubling. In the Python check on this page, a plain NumPy version of the same formula took 0.03 seconds at n = 14 and 0.13 seconds at n = 16, a ratio of about four for two extra photons. Your times will differ. Run the timing in the Permanent cost tab and look at the ratio column. Two extra photons should multiply the time by roughly four to five, with noise in the fast early rows.",
        ],
      },
      {
        h: "Exact calculation is not the same as sampling",
        p: [
          "It would be wrong to read the table as the cost of simulating an experiment. A simulation needs to produce samples, not to list every probability. Clifford and Clifford give an exact classical sampler that takes O(n 2ⁿ + mn²) time and O(m) extra space per sample, about the cost of two n by n permanents. The best exact method before it, they write, cost about C(m + n − 1, n) · n 2ⁿ, the number of patterns times one permanent. They also mention a Markov chain method by Neville and co-workers that needs about 200 permanents per sample for up to 30 photons, without guarantees. That is the same exponential growth, but the method scales to larger photon counts than full enumeration, and it makes the boundary of what a laptop or a supercomputer can simulate a question about the photon number n, which is in the tens, and not about the number of patterns.",
          "The number of patterns is much worse. With m = n² modes the table shows 10¹³ patterns for ten photons and 10⁸⁰ for forty, so no method can enumerate the distribution. Sampling avoids that by choosing one photon's destination at a time, with probabilities that each need permanents of growing size.",
        ],
        callout: "Exact enumeration fails early. Sampling is far cheaper, but the best known general methods still grow exponentially in the photon number.",
      },
      {
        h: "Approximation and structure",
        p: [
          "There are classes of matrices for which the permanent is easier. Matrices with small entries, low rank or sparse structure admit faster methods. Jerrum, Sinclair and Vigoda gave a randomised algorithm that approximates the permanent of any matrix with non-negative entries to any chosen relative error in polynomial time. The distinguishable-particle probabilities are permanents of that kind, and in any case they can be sampled by routing photons one at a time. The Aaronson–Arkhipov conjectures are about random complex Gaussian matrices, for which approximation is conjectured to be hard too. The lab does not test that.",
        ],
      },
      {
        h: "Using the lab to check your understanding",
        list: [
          "Pick three photons and check that the sum of all pattern probabilities is one.",
          "Look at the total variation distance between the bosonic and distinguishable distributions. It is the amount of probability that differs.",
          "Time n = 16 and n = 18 and check that the ratio is near four.",
          "Compare the brute-force and Ryser results in the check line. They agree to rounding for n up to 7.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Saying that the permanent is hard to write down. It is simple to define and hard to compute.",
          "Using the pattern count as the cost of sampling.",
          "Assuming the n 2ⁿ count is the best possible. It is the best general exact count named in the Clifford and Clifford paper, and no lower bound of that size has been proved.",
          "Forgetting that every probability also depends on a factor of the factorials of the occupation numbers when photons share a mode.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: the Permanent cost tab", href: "/boson-sampling-lab" },
      { label: "Guide: Verifying the output and spoofing", href: "#verifying-the-output-and-spoofing" },
      { label: "Research: Aaronson and Arkhipov", href: "/research/aaronson-arkhipov-boson-sampling-2011" },
    ],
    faq: [
      { q: "Why is the determinant easy but the permanent hard?", a: "Row operations leave the determinant simple to track, which gives a cubic algorithm. The permanent is not preserved by those operations, and no replacement is known." },
      { q: "Is the permanent known to need exponential time?", a: "No. It is believed to, in the sense that it is hard for a class of counting problems, but no unconditional exponential lower bound is known." },
      { q: "What is Gray-code order?", a: "A way of listing subsets so that each differs from the previous one by one element, which makes the updates cheap." },
      { q: "Does the lab compute the permanent of complex numbers?", a: "Yes. It handles complex entries by tracking real and imaginary parts." },
      { q: "Can GPUs or supercomputers break the exponential?", a: "They can shift the practical limit by a few photons, since each extra photon doubles the work, but they do not change the growth." },
    ],
    related: ["what-boson-sampling-is", "verifying-the-output-and-spoofing", "reproduce-the-boson-sampling-lab-in-python"],
  },
  {
    slug: "output-distribution-of-a-random-network",
    title: "The output distribution of a random network",
    summary: "What the probabilities look like for a random network, the clean closed form for collision-free outcomes, and how far bosons are from distinguishable particles.",
    minutes: 9,
    sections: [
      {
        h: "Random networks",
        p: [
          "Experiments and theory both use random unitary networks, drawn from the Haar measure, which is the uniform distribution on unitary matrices. The lab draws such a matrix by taking random complex Gaussian columns and orthonormalising them with the Gram–Schmidt procedure, and it checks that the result is unitary to about 10⁻¹⁶. Using a random network matters for two reasons. It avoids special structure that might make the permanents easy, and it makes averages computable, so general statements can be tested.",
        ],
      },
      {
        h: "A closed form that the lab checks",
        p: [
          "A pattern is collision-free when no output mode holds more than one photon. For n photons in m modes there are C(m, n) such patterns out of C(m + n − 1, n) patterns in all. Arkhipov and Kuperberg show that the Haar-averaged output state is uniform over the unlabelled patterns, so on average every pattern is equally likely, and the average probability of a collision-free outcome is simply the ratio of those counts. The Python check on this page averages 2,000 random networks and finds every pattern’s average probability close to one over the number of patterns, for example between 0.00563 and 0.00651 against 1/165 = 0.00606 for three photons in nine modes. The lab's average table tests this: it averages the exact probabilities over 60 random networks per row and prints the closed form beside it.",
        ],
        formula: ["average P(collision-free), bosons = C(m, n) / C(m + n − 1, n)"],
        table: "avg",
      },
      {
        h: "Reading the table",
        p: [
          "The numerical averages sit within about two points of the closed form in every row, for example 51.7 percent against 50.9 for three photons in nine modes, and 20.9 against 21.2 for four photons in eight modes. The remaining differences are the scatter you would expect from 60 draws. The distinguishable column is consistently higher. For three photons in nine modes it is 72 percent against 52. That is the bunching: bosons collide more often than distinguishable particles in a random network.",
          "The last two columns measure how different the two distributions are. The total variation distance is the largest possible difference in probability that any event can show. It is between 0.2 and 0.42 in these rows, so the boson and distinguishable distributions are substantially different and not nearly the same. The Kullback–Leibler divergence in nats is about 0.17 to 0.6. A rough use of it, in the guide on verification, is that the number of samples needed to tell the two distributions apart falls as the divergence grows.",
        ],
      },
      {
        h: "The regime with few collisions",
        p: [
          "When there are many more modes than photons, collisions become rare and experiments are easier to interpret, because each detector click is a single photon. Arkhipov and Kuperberg studied this as the bosonic birthday paradox. They find that about √m bosons can go into m modes before a collision is expected, a factor of √2 fewer than for distinguishable objects. Aaronson and Arkhipov work in the regime where m is much larger than n², where they show that the birthday paradox works the same way for bosons as for classical particles, and their result that small submatrices of a random unitary look like Gaussian matrices needs m to be larger still, of order n⁶. The table shows the trend. For three photons the collision-free probability rises from 36 percent at six modes to 61 percent at twelve. Quadrupling the mode count to 48 would, by the closed form, give a ratio of C(48,3) / C(50,3) = 17,296 / 19,600, or about 88 percent. That figure is this page's own arithmetic from the formula and is not simulated.",
        ],
        callout: "Bosons collide more than distinguishable particles in a random network, and the excess fades as the number of modes grows relative to the photons.",
      },
      {
        h: "A worked example",
        p: [
          "Take three photons in nine modes. The number of patterns is C(11, 3) = 165, of which C(9, 3) = 84 are collision-free. If every pattern is equally likely on average, a typical pattern has probability 1/165, about 0.6 percent, and the collision-free ones together have 84/165, about 50.9 percent, which is the closed form. The lab's average over 60 random networks gives 51.7 percent. Now look at one network: in a single random network the probabilities of individual patterns scatter widely around 0.6 percent, with some patterns far above it and some near zero. That scatter is what the Many photons tab draws, and it is the reason the average, though neat, tells you little about any one pattern.",
          "The same arithmetic shows why more photons need many more modes. Four photons in nine modes give C(12, 4) = 495 patterns of which C(9, 4) = 126 are collision-free, or about 25 percent. Adding a fifth photon at nine modes gives C(13, 5) = 1,287 patterns and C(9, 5) = 126 collision-free ones, about 9.8 percent. Keeping collisions rare as photons are added means adding modes faster than photons. These are this page's own counts.",
        ],
      },
      {
        h: "What the big patterns look like",
        p: [
          "The Many photons tab draws the sixteen likeliest patterns for bosons next to the distinguishable probabilities for the same patterns. For small networks the most likely outcomes are often collision patterns, and individual probabilities fluctuate strongly from pattern to pattern, since each is the squared magnitude of a permanent of random complex numbers. The spread between patterns is wide, and a sample from a distribution this spiky is far from uniform. A classical imitation that outputs a uniform distribution over patterns, or one that follows distinguishable statistics, fails the simplest tests.",
        ],
      },
      {
        h: "Common mistakes and limits",
        list: [
          "Treating the average as the probability of a particular pattern. Individual probabilities vary widely around the average.",
          "Applying the collision-free closed form to a fixed, non-random network. It is an average over random networks.",
          "Assuming rare collisions mean the problem is easy. The permanent is still hard for collision-free patterns.",
          "Using sixty draws and reading a one-point difference as meaningful. The scatter is of that size.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: the Many photons tab, press New random network", href: "/boson-sampling-lab" },
      { label: "Guide: Hong–Ou–Mandel interference and bunching", href: "#hong-ou-mandel-and-bunching" },
      { label: "Guide: Verifying the output and spoofing", href: "#verifying-the-output-and-spoofing" },
    ],
    faq: [
      { q: "What is a Haar-random unitary?", a: "A unitary matrix drawn uniformly, in the sense that the distribution does not change if you multiply by any fixed unitary." },
      { q: "Why do bosons collide more than distinguishable particles?", a: "Interference raises the probability of outputs in which photons share a mode and lowers others. The net effect on collisions is an increase on average." },
      { q: "Is every pattern equally likely?", a: "On average over random networks the lab's results are consistent with that for bosons. For one network the probabilities differ strongly." },
      { q: "What is total variation distance?", a: "Half the sum of the absolute differences between the two probability tables. It is the largest difference in probability for any event." },
      { q: "Why not just use more modes?", a: "More modes help collisions but make the network larger and harder to build with low loss." },
    ],
    related: ["hong-ou-mandel-and-bunching", "verifying-the-output-and-spoofing", "photon-loss-and-imperfect-sources"],
  },
  {
    slug: "photon-loss-and-imperfect-sources",
    title: "Photon loss and imperfect sources",
    summary: "How loss, distinguishable photons and noisy detectors change the experiment, with the exponential fall in complete events, and what is known about hardness with loss.",
    minutes: 9,
    sections: [
      {
        h: "What a real experiment looks like",
        p: [
          "The ideal task needs n photons that are exactly identical, delivered on demand, a network with no loss, and detectors that count photons perfectly. None of these exists. Real single-photon sources are often probabilistic: a nonlinear crystal or waveguide produces photons in pairs at random times, and you wait for the right number to appear. Real networks absorb or scatter some light. Real detectors miss some photons, and sometimes click when nothing arrived. Each imperfection moves the output distribution away from the ideal one.",
          "Understanding which imperfections matter and how much is the central difficulty of boson sampling as an experimental programme. A device that is too imperfect produces output that a classical computer can mimic cheaply, and a device that is good enough has to be demonstrated, not assumed.",
        ],
      },
      {
        h: "Loss and the n-fold event rate",
        p: [
          "Suppose each photon independently survives the whole path with probability η. The chance that all n arrive at detectors is ηⁿ. The table shows what that means. At η = 0.9 per photon, which sounds high, ten photons all arrive 35 percent of the time, twenty arrive 12 percent of the time and fifty arrive 0.5 percent of the time. At η = 0.5 the rates collapse: ten photons arrive about once in a thousand attempts and twenty about once in a million. The lab's Photon loss tab plots the same thing on a logarithmic axis for any η.",
        ],
        table: "loss",
      },
      {
        h: "Why loss is more than a rate problem",
        p: [
          "If you simply wait for the events in which all n photons arrive, loss costs only time, and the distribution of those events is the same as in the ideal case, provided the loss does not depend on which mode the photon takes. That is the optimistic reading. In practice the loss differs between modes, and the source often fires with more photons than you wanted, so a detection of n photons can come from n + k photons in which k were lost. Those events have a different distribution. Experiments therefore typically look at events with fewer photons detected than were sent in, and the question is how hard the resulting distribution is to sample.",
          "Two lines of work on this are in the references. Aaronson and Brod show that sampling stays hard if a constant number k of the n photons are lost, and they call the case in which k grows with n the main open problem. Oszmaniec and Brod show the other side: if the number of photons that remain grows more slowly than √n, the output can be simulated efficiently on a classical computer. Real experiments sit between those two results, which is why the question is argued experiment by experiment. The qualitative message is that high loss makes classical simulation easier, and that there is a transmission below which an experiment loses its claim to hardness.",
        ],
        callout: "The lab's loss tab counts complete events only. It does not model what the partial events look like, and that is where much of the real difficulty lies.",
      },
      {
        h: "Distinguishability",
        p: [
          "If the photons differ slightly in arrival time, frequency or shape, the interference weakens. Aaronson and Arkhipov note that photons arriving at different times become distinguishable. In the two-photon case the first tab shows the effect: coincidences return as x falls from one. For many photons, Renema and co-workers describe partly distinguishable photons by writing the output as a sum of interference terms among fewer photons, with an overlap x between every pair. Cutting that sum at order k costs about n^(2k) · 2^k · k operations, so the less identical the photons, the fewer terms are needed and the cheaper the simulation. For 50 photons they estimate that the overlap must exceed 0.947 before their method fails to reach a 10 percent error cheaply, 0.908 for 1 percent and 0.870 for 0.1 percent, and they present these as lower bounds. Their analysis leaves out loss. The lab does not implement that model, and its overlap slider applies to two photons only.",
          "The practical meaning for a reader is to check the reported photon indistinguishability. Values quoted as visibility of the two-photon dip are the natural measure. A claim of beyond-classical sampling that does not give it, or gives it for a pair of sources only, is missing something.",
        ],
      },
      {
        h: "Detectors, dark counts and the like",
        list: [
          "Detectors that cannot resolve photon number report a click, not a count, so collisions are partly hidden. Many experiments therefore use threshold detectors, which changes the quantity being sampled.",
          "Dark counts, clicks with no photon, add a classical noise floor that grows with the number of detectors.",
          "Dispersion and phase drift in the network change the unitary away from the one you meant to implement. Calibration measures the actual unitary, and the quality of the calibration enters the comparison with the ideal.",
          "Mode mismatch between sources means the photons do not all enter the network in the same mode shape, which acts like distinguishability.",
        ],
      },
      {
        h: "A reading list of questions",
        list: [
          "What transmission per photon, from source to detector, was reported, and how was it measured?",
          "What was the two-photon interference visibility, and was it measured for every source pair?",
          "Were photon-number-resolving detectors used, or threshold detectors?",
          "How many photons were detected per event, and how many were generated?",
          "What did the authors compare the output with, and how was that comparison chosen?",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Treating a high per-component transmission as a high total transmission. It multiplies across components and photons.",
          "Reading the lab's loss table as saying experiments with loss are useless. It shows the rate only.",
          "Assuming the hardness argument survives any amount of loss.",
          "Ignoring that the number of generated photons and the number detected are different quantities.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: the Photon loss tab", href: "/boson-sampling-lab" },
      { label: "Lab: the Two photons tab, change the overlap", href: "/boson-sampling-lab" },
      { label: "Guide: Verifying the output and spoofing", href: "#verifying-the-output-and-spoofing" },
    ],
    faq: [
      { q: "Why does the n-fold rate fall exponentially?", a: "Each of n photons must survive independently, so the probabilities multiply to a power." },
      { q: "Can you just post-select on full events?", a: "You can, at the cost of throughput, but experiments often cannot afford it at large n and often work with partial events." },
      { q: "Does loss make the experiment trivially classical?", a: "Not by itself. Small loss may leave hardness arguments intact and large loss gives classical algorithms an advantage. The threshold is a research question." },
      { q: "What is a threshold detector?", a: "One that reports only whether any photon arrived, not how many." },
      { q: "Is the overlap slider valid for many photons?", a: "No. It is a two-photon formula only." },
    ],
    related: ["hong-ou-mandel-and-bunching", "verifying-the-output-and-spoofing", "gaussian-boson-sampling-and-the-experiments"],
  },
  {
    slug: "verifying-the-output-and-spoofing",
    title: "Verifying the output and spoofing it",
    summary: "How one checks a boson sampler that cannot be simulated exactly, why simple alternative models are useful tests, and the history of classical responses to experimental claims.",
    minutes: 10,
    sections: [
      {
        h: "The verification problem",
        p: [
          "A sampler that is hard to simulate is also hard to check. For a computation with a unique answer, such as factoring, you can verify the answer cheaply. A sampling experiment produces random output, and the claim is about the probabilities behind it, which you cannot compute for a large instance. So verification becomes statistical: you test the output against hypotheses that you can compute, and you look for ways in which a cheaper process might produce data that pass the same tests.",
          "This is a subtle area, and I want to describe it at the level that I can stand behind. The lab shows one concrete test, whose ingredients are all exact: how far apart the true bosonic distribution is from a natural cheap alternative, the distinguishable-particle distribution, and how many samples that distance allows you to separate.",
        ],
      },
      {
        h: "A concrete test: bosons against distinguishable particles",
        p: [
          "Suppose a device is either an ideal boson sampler or a device whose photons are fully distinguishable. Given samples, the optimal test compares the likelihood of the data under the two distributions. The average log-likelihood ratio per sample is the Kullback–Leibler divergence between them. A common rough rule, which the check below tests for one case, is that the number of samples needed to separate the two hypotheses with high confidence is a small multiple of one over that divergence.",
          "The table below lists the divergence for networks of different sizes. For three photons in nine modes it is about 0.36 nats, and for four photons in eight modes about 0.6. The Python check on this page runs the test itself for three photons in nine modes: on 20 random networks, with 400 repeats each and samples drawn from the bosonic distribution, it decides for bosons when the summed log-likelihood ratio is positive. With 5 samples it was right 85.9 percent of the time, with 10 samples 93.4 percent, with 20 samples 97.9 percent and with 40 samples 99.8 percent. So a few tens of samples are enough in this ideal comparison, as the rough rule says. The true number depends on the confidence you ask for and on the network.",
        ],
        table: "avg",
        callout: "The test needs the exact probabilities. For small sizes the lab can compute them. For large sizes the same test needs permanents that are as hard as the problem itself, which is why verification at scale uses other statistics.",
      },
      {
        h: "What is done at large scale",
        p: [
          "The large experiments use tests that avoid computing the full distribution. The Jiuzhang paper reports validating its output against three alternative hypotheses: thermal states, distinguishable photons and a uniform distribution. The Borealis paper reports validating its samples and testing them against classical spoofers. Tests of this kind compare low-order statistics, such as the distribution of the total number of detected photons and correlations between pairs of detectors, with the ideal model and with the alternatives, and compute likelihoods for events with few detected photons where the probabilities can still be computed. These checks establish that the output carries signatures of interference. They do not by themselves prove that no classical algorithm could do as well.",
        ],
        list: [
          "Low-order statistics check that the device does what the ideal model says at the level of pairs and triples of detectors.",
          "Likelihood tests on small-photon events check the bosonic nature where exact probabilities exist.",
          "Comparison with alternative physical models rules out some cheap explanations.",
          "None of these excludes a cleverly designed classical sampler that matches the same statistics.",
        ],
      },
      {
        h: "Spoofing and the back-and-forth",
        p: [
          "A spoofing algorithm is a classical procedure that produces output passing the experiment's own tests, and sometimes better than the experiment does. The clearest case in the references is the paper by Oh, Liu, Alexeev, Fefferman and Jiang, posted to arXiv in June 2023. It builds a tensor-network description of the experiment’s output that exploits the high photon loss, and it reports simulating the Borealis experiment and Jiuzhang 1.0, 2.0 and 3.0, with samples that outperform the experiments on various benchmarks. For its largest case it reports about 10 minutes to build the description and 62 minutes to draw 10 million samples.",
          "The pattern deserves to be understood and not just reported. A claim of advantage is a claim about the best classical algorithm, and the best classical algorithm is not known in advance. Each experiment sets a target, classical researchers try to meet it, and the result depends on how much effort each side has put in and on how much the experiment's imperfections help the classical side. Neither a claim nor a rebuttal is the last word.",
        ],
      },
      {
        h: "What this means for how to read a claim",
        list: [
          "Look for the verification: which statistics were compared with which alternatives.",
          "Look for the classical baseline: which algorithm, which hardware, how much time, and when the comparison was made.",
          "Distinguish a task that is hard in the ideal model from a specific device whose imperfections may place it in the easy regime.",
          "Check the date. Classical algorithms improve, and a claim from one year may not stand against methods from the next.",
          "Check whether the task has any use. A sampling task proves a capability, and does not by itself solve something that a customer needs.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Reading agreement with low-order statistics as proof of hardness.",
          "Reading a classical rebuttal as proof that the ideal task is easy. A rebuttal addresses a particular noisy experiment.",
          "Using the small-network divergence as if it applied to a large experiment.",
          "Taking a likelihood ratio on small events as a verification of the whole sample.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: the Many photons tab, the divergence line", href: "/boson-sampling-lab" },
      { label: "Hype cycle: random circuit sampling advantage", href: "/hype-cycle#random-circuit-sampling-advantage" },
      { label: "Research: classical algorithm for Gaussian boson sampling, 2024", href: "/research/oh-classical-algorithm-gaussian-boson-sampling-2024" },
    ],
    faq: [
      { q: "Why not verify by computing the permanents?", a: "That costs as much as classical simulation, so it works only at sizes where no advantage is claimed." },
      { q: "What is a likelihood ratio test?", a: "A comparison of how probable the observed data are under two models. It is the best test for separating two known distributions." },
      { q: "Does passing the tests prove quantum behaviour?", a: "It shows that the output has some signatures of interference. Whether it is beyond classical reach depends on the best classical method." },
      { q: "What did classical responses do?", a: "The 2023 tensor-network algorithm of Oh and co-workers used the high loss of the experiments to build a compact description of their output, and reports samples that do better than the experiments on several benchmarks." },
      { q: "Can a claim be right and still be later matched classically?", a: "Yes. Advantage is relative to the best known classical algorithm at a given time." },
    ],
    related: ["output-distribution-of-a-random-network", "photon-loss-and-imperfect-sources", "gaussian-boson-sampling-and-the-experiments"],
  },
  {
    slug: "gaussian-boson-sampling-and-the-experiments",
    title: "Gaussian boson sampling and the experiments",
    summary: "How the squeezed-light version replaces single photons, why the hafnian replaces the permanent, and how to read the published photonic advantage claims.",
    minutes: 9,
    sections: [
      {
        h: "Why a variant was needed",
        p: [
          "Single-photon sources that deliver n photons at once, on demand and indistinguishably, were not available at the scale of the proposal. Sources of squeezed light were. A squeezed state is a quantum state of light in which the noise in one quantity is below the vacuum level at the expense of the other. Squeezed light is made by nonlinear crystals and waveguides pumped by lasers, it can be produced in many modes at once, and its photon number is random. Gaussian boson sampling, introduced by Hamilton and co-workers in a paper submitted to arXiv on 4 December 2016 and published in Physical Review Letters, sends such states through the same kind of network and counts the photons at the output.",
          "The two large experiments in the references are of this kind. The Jiuzhang paper of December 2020 sent 50 single-mode squeezed states into a 100-mode interferometer with 100 detectors, and reports up to 76 output photon clicks, an output state space of about 10³⁰, and sampling about 10¹⁴ times faster than its estimate for a supercomputer. The Borealis paper, published in Nature in 2022, used 216 squeezed modes entangled by time multiplexing and photon-number-resolving detectors, with a mean of 125 detected photons and up to 219, at 36 microseconds per sample against an estimate of thousands of years for the classical method it compared with.",
        ],
      },
      {
        h: "The hafnian",
        p: [
          "For Fock-state boson sampling the probabilities are squared permanents. For Gaussian boson sampling, Hamilton and co-workers link the probabilities to the hafnian, a quantity that sums over perfect matchings of the photons into pairs instead of over permutations. This reflects that squeezed light creates photons in pairs. For a 0 and 1 adjacency matrix the hafnian counts the perfect matchings of the graph, and the Python check on this page confirms that on small graphs. The hafnian is hard to compute in general: Björklund, Gupt and Quesada give an algorithm taking O(n³ 2^(n/2)) steps for an n by n matrix, benchmark it on the Titan supercomputer up to 56 by 56, and estimate that a 100 by 100 hafnian would take Titan’s 288,000 CPUs about a month and a half.",
          "The Gaussian version has two practical advantages. The source is something that can be built, and the number of detected photons is random, so large detected-photon events occur more often than with a post-selected scheme. It has a cost too: because the number of photons per event is random, the hardness argument has to be made again for it. Hamilton and co-workers make it through the hafnian, which they state is #P-hard to compute.",
        ],
        callout: "The lab implements Fock-state boson sampling with permanents. It does not implement Gaussian boson sampling or hafnians.",
      },
      {
        h: "What the experiments claim, and what to check",
        p: [
          "Each experiment reports a large number of detected photons, the time its optical setup took to produce samples, and an estimate of the time a classical supercomputer would need to produce comparable samples with the best known classical method at the time. The comparison is the crucial item. It is an estimate for a particular classical algorithm and a particular machine, and it can change when a better algorithm is found. The site's page on the 2024 classical algorithm for Gaussian boson sampling is the place to read how this has developed.",
          "A responsible reading therefore has four parts: what the device did, what test of correct operation was passed, what classical comparison was made and when, and what responses have been published since. The lab can help with the first and third of those only by illustrating the mathematics. It cannot adjudicate a claim.",
        ],
        list: [
          "Photon number: how many photons were detected in the largest events, and how often.",
          "Loss and indistinguishability: what the transmission and the interference visibility were.",
          "Validation: which statistics were compared with which alternative models.",
          "Classical cost estimate: which algorithm was assumed, and what has been published since.",
        ],
      },
      {
        h: "Programmability",
        p: [
          "The Borealis paper describes its processor as programmable on all of its gates, so its interferometer can be changed. Programmability matters because a fixed network can sometimes be attacked by a classical method tailored to it, and because a programmable one can be used for a family of tasks.",
        ],
      },
      {
        h: "Uses",
        p: [
          "There have been proposals to use Gaussian boson sampling for practical tasks. Arrazola and Bromley propose using it to find dense subgraphs: the hafnian of a graph’s adjacency matrix counts its perfect matchings, so denser subgraphs are sampled more often. They describe this as a quantum enhancement of stochastic algorithms, not a proven speedup, and test it numerically on graphs with 30 vertices. None of the references on this page shows a sampler beating the best classical method on a task that anyone needs. If you read a claim of practical use, apply the same questions as for any other quantum claim: what was the baseline, how was it tuned, and does the advantage survive?",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Saying that photonic experiments have solved a useful problem.",
          "Treating the supercomputer-time estimate as fixed. It is an estimate against a specific algorithm.",
          "Confusing Fock-state boson sampling with Gaussian boson sampling. The inputs and the formulae differ.",
          "Thinking that squeezed light is a different physical principle. It is the same kind of linear-optical network with a different source.",
        ],
      },
    ],
    tryIt: [
      { label: "Research: Jiuzhang photonic advantage, 2020", href: "/research/zhong-jiuzhang-photonic-advantage-2020" },
      { label: "Research: Borealis photonic advantage, 2022", href: "/research/madsen-borealis-photonic-advantage-2022" },
      { label: "Algorithm page: boson sampling", href: "/algorithms/boson-sampling" },
    ],
    faq: [
      { q: "What is squeezed light?", a: "Light whose noise in one quadrature is reduced below the vacuum level, with more noise in the other. Pairs of photons are produced in the process." },
      { q: "What is a hafnian?", a: "A sum over all ways of pairing up a set of indices, which plays the role in Gaussian boson sampling that the permanent plays for single photons." },
      { q: "Is Gaussian boson sampling easier to build?", a: "Its source is, which is why the large experiments use it." },
      { q: "Does the lab simulate it?", a: "No. The lab uses single photons and permanents." },
      { q: "Where are the experiments' numbers?", a: "In the guide above and in the papers in the references, which give the sizes, rates and classical estimates as reported." },
    ],
    related: ["verifying-the-output-and-spoofing", "photon-loss-and-imperfect-sources", "what-boson-sampling-is"],
  },
  {
    slug: "reproduce-the-boson-sampling-lab-in-python",
    title: "Reproduce the lab in Python",
    summary: "A short NumPy script that builds the output distribution from permanents, checks the totals, and reproduces the lab's four-mode Fourier network numbers.",
    minutes: 8,
    sections: [
      {
        h: "What the script does",
        p: [
          "The script defines the permanent by brute-force sum over all permutations, enumerates every way of placing n photons into m modes, and computes for each pattern the bosonic probability, the squared magnitude of the permanent divided by the factorials of the occupation numbers, and the distinguishable probability, the permanent of the squared magnitudes divided by the same factors. It runs on the four-mode Fourier network for two and three photons and on the 50:50 beam splitter.",
          "The brute-force permanent is slow beyond about eight photons, which is fine here. For larger sizes, use Ryser's formula with Gray-code updates, as described in the guide on permanents.",
        ],
        code: [{ title: "The lab's numbers from permanents", code: DEMO, note: "Output when run for this page on 14 December 2026:\nphotons 2 total 1.0 1.0\n   (2, 0, 0, 0) boson 0.125 distinguishable 0.0625\n   (1, 1, 0, 0) boson 0.125 distinguishable 0.125\n   (1, 0, 1, 0) boson 0.0 distinguishable 0.125\n   (1, 0, 0, 1) boson 0.125 distinguishable 0.125\nphotons 3 total 1.0 1.0\n   (3, 0, 0, 0) boson 0.09375 distinguishable 0.015625\n   (2, 1, 0, 0) boson 0.03125 distinguishable 0.046875\n   (2, 0, 1, 0) boson 0.03125 distinguishable 0.046875\n   (2, 0, 0, 1) boson 0.03125 distinguishable 0.046875\nbeam splitter [((2, 0), 0.5), ((1, 1), 0.0), ((0, 2), 0.5)]" }],
      },
      {
        h: "What the output shows",
        p: [
          "For two photons the total probability is 1.0 for both distributions. The pattern with both photons in mode 0 has bosonic probability 0.125 and distinguishable probability 0.0625. The pattern with photons in modes 0 and 2 has bosonic probability 0 and distinguishable probability 0.125. For three photons the pattern with all three photons in mode 0 has bosonic probability 0.09375 and distinguishable probability 0.015625, and the pattern with two in mode 0 and one in mode 1 has 0.03125 and 0.046875. The beam splitter gives probability 0.5 to each of the two bunched outcomes and 0 to the outcome with one photon in each output.",
          "These are the numbers quoted in the guide on Hong–Ou–Mandel interference, and the lab's engine gives the same values for the Fourier network. The two implementations are independent: the engine uses the Gray-code formula in TypeScript and the script uses a brute-force sum in NumPy.",
        ],
      },
      {
        h: "Extending it",
        list: [
          "Replace the Fourier matrix with a random unitary from numpy's QR decomposition of a complex Gaussian matrix, with a phase correction on the diagonal of R, and check that the average collision-free probability matches C(m, n) over C(m + n − 1, n).",
          "Implement Ryser's formula and compare it with the brute-force sum for random matrices up to n = 7.",
          "Compute the total variation distance and the KL divergence between the two tables, and compare with the lab's averages.",
          "Add a simple loss model: drop each photon with probability 1 − η and see how the n-fold event rate falls.",
          "Write a sampler that draws one output pattern from the table and look at the histogram of many samples.",
        ],
      },
      {
        h: "Drawing a random network",
        p: [
          "The lab's random unitary is built by orthonormalising random complex Gaussian columns. In NumPy the usual shortcut is a QR decomposition with a phase correction on the diagonal of R, which makes the result Haar-distributed. The script below draws one with seed 1 and checks it: the unitarity error is 4.0 × 10⁻¹⁶, and the probabilities of all patterns for three photons in five modes add up to one. The random draws differ from the lab's, so only statistical quantities such as the average collision-free probability can be compared, not individual patterns.",
        ],
        code: [{ title: "A Haar-random network and a check", code: `import numpy as np
def haar(m, seed):
    rng = np.random.default_rng(seed)
    Z = (rng.normal(size=(m, m)) + 1j * rng.normal(size=(m, m))) / np.sqrt(2)
    Q, R = np.linalg.qr(Z)
    d = np.diag(R)
    return Q * (d / abs(d))

import itertools, math
def perm(A):
    n = len(A)
    return sum(np.prod([A[i, p[i]] for i in range(n)]) for p in itertools.permutations(range(n)))
def patterns(m, n):
    if m == 1:
        yield (n,)
        return
    for a in range(n, -1, -1):
        for rest in patterns(m - 1, n - a):
            yield (a,) + rest
U = haar(5, 1)
print("unitarity error", f"{abs(U @ U.conj().T - np.eye(5)).max():.1e}")
total = 0
for s in patterns(5, 3):
    rows = [k for k, c in enumerate(s) for _ in range(c)]
    total += abs(perm(U[np.ix_(rows, range(3))])) ** 2 / np.prod([math.factorial(c) for c in s])
print("total probability, 3 photons in 5 modes", round(total, 12))`, note: "Output when run for this page on 14 December 2026:\nunitarity error 4.0e-16\ntotal probability, 3 photons in 5 modes 1.0" }],
      },
      {
        h: "Pitfalls",
        p: [
          "Three mistakes are common. First, forgetting to divide by the factorials of the occupation numbers: without them the probabilities of patterns with collisions are too large and the total exceeds one. Second, selecting the wrong rows and columns: the rows are the output modes listed once for each photon they hold, and the columns are the input modes that held photons. Third, taking the square of the permanent's real part and ignoring the imaginary part: the magnitude must include both.",
        ],
        callout: "A good check at any size is that the probabilities sum to one. The lab prints this total and the script does too.",
      },
      {
        h: "Where to go next",
        p: [
          "The permanent also appears in other areas of computer science, from counting perfect matchings in bipartite graphs to the analysis of random matrices. Looking at those connections is a good way to see why the problem is so central to complexity theory. For the physics of squeezed light and hafnians, read the Hamilton and the Björklund, Gupt and Quesada papers in the references.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: compare with the Many photons tab", href: "/boson-sampling-lab" },
      { label: "Guide: Hong–Ou–Mandel interference and bunching", href: "#hong-ou-mandel-and-bunching" },
      { label: "Guide: Permanents and the cost of exact calculation", href: "#permanents-and-the-cost-of-exact-calculation" },
    ],
    faq: [
      { q: "Why is the brute-force permanent used here?", a: "It is the simplest correct definition, which is useful for checking faster methods." },
      { q: "Can I run it for ten photons?", a: "Brute force over ten factorial permutations is slow in Python. Use Ryser's formula." },
      { q: "Why do the probabilities need the factorial division?", a: "Photons in the same mode are identical, so the permanent counts each distinct arrangement several times." },
      { q: "Do I need a quantum library?", a: "No. NumPy is enough." },
      { q: "How do I draw a sample?", a: "Compute the table, then pick a pattern with numpy's random choice using the probabilities." },
    ],
    related: ["permanents-and-the-cost-of-exact-calculation", "hong-ou-mandel-and-bunching", "output-distribution-of-a-random-network"],
  },
  {
    slug: "check-boson-sampling-in-python",
    title: "Check the lab in Python",
    summary: "Five short NumPy scripts that recompute the lab’s numbers independently: the beam splitter and Fourier network, Ryser and Glynn against brute force, averages over random networks, photon-by-photon routing, a likelihood-ratio test and the hafnian.",
    minutes: 10,
    sections: [
      {
        h: "What these checks are for",
        p: [
          "Every number in the guides above comes from the lab’s TypeScript engine. The five scripts below recompute them independently in Python with NumPy, with no code shared with the lab, and print what they find. Each runs on its own with NumPy installed. The output under each script is what it printed when it was run for this page on 14 December 2026, with Python 3.13 and NumPy 2.5.",
          "Where a script and the lab draw random networks, the draws differ, so the comparison is between averages and not between individual numbers. Where the quantity is exact, such as the Fourier network or the beam splitter, the two must agree to rounding, and they do.",
        ],
      },
      {
        h: "Check 1: the beam splitter, the Fourier network and the n! rule",
        p: [
          "The first script computes the beam splitter with reflectivity 0.5 and 0.3 from the permanent and compares it with the two-photon formula at overlap 1 and 0. It then lists four patterns of the four-mode Fourier network and checks the n! ratio for all photons in one output on random seven-mode networks, for two to five photons.",
          "The output matches the guide on Hong–Ou–Mandel interference: zero coincidences for identical photons on the 50:50 splitter, 0.16 at r = 0.3, the Fourier values 0.125, 0, 0.09375 and 0.03125 for bosons, and ratios of exactly 2, 6, 24 and 120.",
        ],
        code: [{ title: "Check 1: beam splitter, Fourier network, n! rule", code: CHECK1, note: "Output when run for this page on 14 December 2026:\nr 0.5 identical 0.0 formula x=1 0.0 distinguishable 0.5 formula x=0 0.5\nr 0.3 identical 0.16 formula x=1 0.16 distinguishable 0.58 formula x=0 0.58\n(2, 0, 0, 0) boson 0.125 distinguishable 0.0625\n(1, 0, 1, 0) boson 0.0 distinguishable 0.125\n(3, 0, 0, 0) boson 0.09375 distinguishable 0.015625\n(2, 1, 0, 0) boson 0.03125 distinguishable 0.046875\nn 2 ratio boson/distinguishable 2.0 n! 2\nn 3 ratio boson/distinguishable 6.0 n! 6\nn 4 ratio boson/distinguishable 24.0 n! 24\nn 5 ratio boson/distinguishable 120.0 n! 120" }],
      },
      {
        h: "Check 2: Ryser, Glynn, fermions and the cost table",
        p: [
          "The second script compares Ryser’s formula in Gray-code order and Glynn’s formula with the brute-force sum for random complex matrices from 1 by 1 to 7 by 7, adds up the squared determinants for three fermions in six modes, rebuilds the cost table and times the NumPy version at two sizes.",
          "The largest relative gap is 4.2 × 10⁻¹⁵, the fermion total is one, and the cost table gives 32 seconds at 30 photons, 12.2 hours at 40, 1.79 years at 50 and about 2,190 years at 60, on a machine that does 10⁹ operations a second. Those are the figures that the guide on permanents rounds.",
        ],
        code: [{ title: "Check 2: Ryser and Glynn against brute force, fermions, cost", code: CHECK2, note: "Output when run for this page on 14 December 2026:\nlargest relative gap, Ryser and Glynn against brute force, n = 1 to 7: 4.2e-15\nfermions, 3 in 6 modes, sum of |det|^2 over collision-free patterns: 1.0\n30 ops 3.22e+10 seconds 32.2 hours 0.00895 years 1.02e-06\n40 ops 4.40e+13 seconds 4.4e+04 hours 12.2 years 0.00139\n50 ops 5.63e+16 seconds 5.63e+07 hours 1.56e+04 years 1.79\n60 ops 6.92e+19 seconds 6.92e+10 hours 1.92e+07 years 2.19e+03\npatterns for m = n^2: {10: '4.26e+13', 40: '2.91e+80'}\nn 14 seconds 0.03\nn 16 seconds 0.13" }],
      },
      {
        h: "Check 3: averages over random networks",
        p: [
          "The third script averages 2,000 random networks for four sizes, against the lab’s 60, and prints the collision-free share for bosons, the closed form, the share for distinguishable particles, the total variation distance, the Kullback–Leibler divergence, and the range of every pattern’s average probability.",
          "The bosonic shares agree with the closed form to within 0.003 in every row, for example 0.5090 against 0.5091 for three photons in nine modes. The distinguishable share, the distance and the divergence agree with the lab’s table within the scatter of 60 draws. Each pattern’s average probability sits close to one over the number of patterns, which is what the uniform average of Arkhipov and Kuperberg predicts.",
        ],
        code: [{ title: "Check 3: Haar averages", code: CHECK3, note: "Output when run for this page on 14 December 2026:\nn=2 m=4 patterns=10 bosons cf 0.5969 closed 0.6000 distinguishable cf 0.7984 TV 0.259 KL 0.215 | average per-pattern probability ranges 0.09725 to 0.10341, 1/patterns 0.10000\nn=3 m=6 patterns=56 bosons cf 0.3546 closed 0.3571 distinguishable cf 0.6057 TV 0.359 KL 0.423 | average per-pattern probability ranges 0.01694 to 0.01906, 1/patterns 0.01786\nn=3 m=9 patterns=165 bosons cf 0.5090 closed 0.5091 distinguishable cf 0.7183 TV 0.334 KL 0.366 | average per-pattern probability ranges 0.00563 to 0.00651, 1/patterns 0.00606\nn=4 m=8 patterns=330 bosons cf 0.2124 closed 0.2121 distinguishable cf 0.4540 TV 0.416 KL 0.599 | average per-pattern probability ranges 0.00282 to 0.00323, 1/patterns 0.00303\nC(48,3)/C(50,3) = 0.8824\n4 9 495 126 0.2545\n5 9 1287 126 0.0979" }],
      },
      {
        h: "Check 4: distinguishable photons one at a time, and loss",
        p: [
          "The fourth script lists every way of routing three distinguishable photons through a five-mode network one at a time, adds up the probability of each output pattern, and compares the result with the permanent of squared magnitudes. It then prints the loss figures and simulates ten photons with survival 0.9.",
          "The largest gap between routing and formula is 1.4 × 10⁻¹⁷, so the distinguishable distribution really is the one you get by sending photons independently. The loss figures are those of the guide on photon loss, and 200,000 simulated attempts give 0.3484 against 0.3487 from the formula.",
        ],
        code: [{ title: "Check 4: photon-by-photon routing and loss", code: CHECK4, note: "Output when run for this page on 14 December 2026:\npatterns 35 largest gap between photon-by-photon routing and the permanent formula: 1.4e-17\n0.9 {10: '0.349', 20: '0.122', 50: '0.00515'}\n0.5 {10: '0.000977', 20: '9.54e-07', 50: '8.88e-16'}\nsimulated share of 10-photon events with eta 0.9: 0.3484 formula 0.3487" }],
      },
      {
        h: "Check 5: a likelihood-ratio test and the hafnian",
        p: [
          "The fifth script runs the likelihood-ratio test between bosons and distinguishable photons for three photons in nine modes, on 20 random networks with 400 repeats each, and reports how often it decides correctly for 5, 10, 20 and 40 samples. It then computes the hafnian of three small graphs by summing over pairings.",
          "The test is right 85.9, 93.4, 97.9 and 99.8 percent of the time, so a few tens of samples are enough at this size. The hafnians are 3, 2 and 15, the numbers of perfect matchings of the complete graph on four vertices, the six-cycle and the complete graph on six vertices.",
        ],
        code: [{ title: "Check 5: likelihood-ratio test and hafnian", code: CHECK5, note: "Output when run for this page on 14 December 2026:\nsamples 5 share of correct decisions 0.859\nsamples 10 share of correct decisions 0.934\nsamples 20 share of correct decisions 0.979\nsamples 40 share of correct decisions 0.998\nhafnian K4 3.0 C6 2.0 K6 15.0 (perfect matchings: 3, 2, 15)" }],
      },
      {
        h: "What the checks do not show",
        list: [
          "They work at sizes that a laptop handles. They say nothing about whether a large experiment is beyond classical reach.",
          "They check the mathematics of the ideal model. They do not model sources, detectors or the experiments in the references.",
          "The likelihood test assumes that the exact probabilities are known, which fails at the sizes where advantage is claimed.",
          "The hafnian check is for adjacency matrices only. It does not compute Gaussian boson sampling probabilities.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: the Many photons tab", href: "/boson-sampling-lab" },
      { label: "Guide: Reproduce the lab in Python", href: "#reproduce-the-boson-sampling-lab-in-python" },
      { label: "Guide: What the papers report", href: "#what-the-papers-report-on-boson-sampling" },
    ],
    faq: [
      { q: "What do I need to run the scripts?", a: "Python 3 and NumPy. The checks on this page were run with Python 3.13 and NumPy 2.5." },
      { q: "Why are the averages slightly different from the lab’s table?", a: "The lab averages 60 random networks per row and the Python check averages 2,000, with different random draws. The averages agree within the scatter you would expect from 60 draws." },
      { q: "Why does check 2 use a brute-force sum?", a: "It is the definition of the permanent, so it is the natural reference for the faster formulae. It is only practical up to about 8 by 8." },
      { q: "Does check 5 prove that an experiment is quantum?", a: "No. It shows how quickly an ideal test separates two known distributions at a size where the probabilities can be computed." },
      { q: "Can I change the sizes?", a: "Yes. Change m, n and the number of draws at the top of each block. The brute-force permanent becomes slow beyond about eight photons." },
    ],
    related: ["reproduce-the-boson-sampling-lab-in-python", "permanents-and-the-cost-of-exact-calculation", "output-distribution-of-a-random-network"],
  },
  {
    slug: "what-the-papers-report-on-boson-sampling",
    title: "What the papers report",
    summary: "What each paper in the references says, in a few lines, and what it means for reading the lab and any boson sampling claim.",
    minutes: 10,
    sections: [
      {
        h: "The hardness argument",
        p: [
          "Aaronson and Arkhipov define boson sampling and show that if a classical computer could sample exactly from its distribution in polynomial time, then P^#P = BPP^NP and the polynomial hierarchy would collapse to its third level. For the approximate version they rely on two conjectures, the Permanent-of-Gaussians conjecture and the Permanent Anti-Concentration conjecture. The paper recalls Valiant’s 1979 proof that the permanent is #P-complete, and it notes that photons arriving at different times become distinguishable, which is why indistinguishability matters to experiments.",
          "For a reader the important point is the shape of the claim. It is about the ideal model and about scaling, and its approximate part is conditional. It does not say how many photons a given experiment needs.",
        ],
      },
      {
        h: "Exact classical sampling and the permanent",
        p: [
          "Clifford and Clifford give an exact classical sampler that takes O(n 2ⁿ + mn²) time and O(m) extra space per sample, about the cost of two n by n permanents. The previous best they cite cost about C(m + n − 1, n) · n 2ⁿ. They describe Ryser’s formula as O(n² 2ⁿ), improved to O(n 2ⁿ) by Nijenhuis and Wilf, and use Glynn’s formula. They also mention the Markov chain method of Neville and co-workers, with about 200 permanents per sample for up to 30 photons and no guarantees.",
          "Jerrum, Sinclair and Vigoda show that the permanent of a matrix with non-negative entries can be approximated to any relative error in polynomial time by a randomised algorithm. That is why permanents of squared magnitudes, the distinguishable case, are not the hard part.",
        ],
      },
      {
        h: "Collisions and the bosonic birthday paradox",
        p: [
          "Arkhipov and Kuperberg find that about √m bosons fit into m modes before a collision is expected, a factor of √2 fewer than for distinguishable objects, and that averaged over random networks the output state is uniform over the unlabelled patterns. The lab’s closed form C(m, n) / C(m + n − 1, n) follows from that uniformity, and the Python checks confirm it numerically. Aaronson and Arkhipov work with many more modes than photons squared, where collisions are rare.",
        ],
      },
      {
        h: "Loss and distinguishability",
        p: [
          "Aaronson and Brod show that boson sampling stays hard when a constant number of photons are lost, and call the case of a growing number of lost photons the main open problem. Oszmaniec and Brod show that simulation becomes efficient if the number of photons that remain grows more slowly than √n.",
          "Renema and co-workers give a classical algorithm for photons with pairwise overlap x, which keeps only interference among small groups of photons, at a cost of about n^(2k) · 2^k · k for order k. For 50 photons they estimate overlaps of 0.947, 0.908 and 0.870 as lower bounds for errors of 10, 1 and 0.1 percent. Their analysis does not include loss.",
        ],
      },
      {
        h: "Gaussian boson sampling and the hafnian",
        p: [
          "Hamilton and co-workers introduced Gaussian boson sampling, with squeezed states as the source, linked its probabilities to the hafnian and argued that it is #P-hard. Their paper was submitted to arXiv on 4 December 2016 and published in Physical Review Letters.",
          "Björklund, Gupt and Quesada give a hafnian algorithm taking O(n³ 2^(n/2)) steps for an n by n matrix. They benchmarked it on the Titan supercomputer up to 56 by 56 and estimated that a 100 by 100 hafnian would take about a month and a half on Titan’s 288,000 CPUs.",
        ],
      },
      {
        h: "The large experiments",
        p: [
          "The Jiuzhang paper, posted on 3 December 2020, used 50 single-mode squeezed states, a 100-mode interferometer and 100 detectors, reports up to 76 output photon clicks and a state space of about 10³⁰, and estimates its sampling as about 10¹⁴ times faster than a supercomputer. It validated its output against thermal, distinguishable and uniform hypotheses.",
          "The Borealis paper, in Nature volume 606 in 2022, reports a processor programmable on all its gates, with 216 squeezed modes entangled by time multiplexing and photon-number-resolving detection, a mean of 125 detected photons and up to 219, and 36 microseconds per sample against an estimate of thousands of years classically. It validated its samples and tested them against spoofers.",
        ],
      },
      {
        h: "The classical response",
        p: [
          "Oh, Liu, Alexeev, Fefferman and Jiang give a tensor-network algorithm that exploits the high photon loss of the experiments. They report simulating Borealis and Jiuzhang 1.0, 2.0 and 3.0, outperforming the experiments on various benchmarks, with about 10 minutes to build the description and 62 minutes for 10 million samples in their largest case.",
          "Read together with the experiments, this shows why a claim of advantage is a claim against the best classical method known at the time, and why loss is so important to it.",
        ],
      },
      {
        h: "Uses",
        p: [
          "Arrazola and Bromley propose using Gaussian boson sampling to find dense subgraphs, since the hafnian of an adjacency matrix counts perfect matchings. They call it a quantum enhancement of stochastic algorithms, not a proven speedup, and test it numerically on 30-vertex graphs. No paper in the references shows a practical task on which a sampler beats the best classical method.",
        ],
      },
      {
        h: "How to use this list",
        list: [
          "Each reference at the end of the page has a note that says which facts were taken from it, so you can check any number against its source.",
          "Arxiv versions can differ from published versions. The notes say which version was read.",
          "Numbers about speedups are estimates against particular classical methods. Check the date of each against the classical response.",
        ],
      },
    ],
    tryIt: [
      { label: "Guide: Verifying the output and spoofing", href: "#verifying-the-output-and-spoofing" },
      { label: "Guide: Gaussian boson sampling and the experiments", href: "#gaussian-boson-sampling-and-the-experiments" },
      { label: "Research: classical algorithm for Gaussian boson sampling", href: "/research/oh-classical-algorithm-gaussian-boson-sampling-2024" },
    ],
    faq: [
      { q: "Is the hardness of boson sampling proved?", a: "No. Aaronson and Arkhipov prove that exact polynomial-time classical sampling would collapse the polynomial hierarchy to its third level, and the approximate case rests on two conjectures." },
      { q: "How many photons survive before simulation becomes easy?", a: "Oszmaniec and Brod show that it becomes efficient if the number of surviving photons grows more slowly than √n. Aaronson and Brod show hardness survives a constant number of lost photons. The cases in between are open." },
      { q: "What did Jiuzhang and Borealis report?", a: "Jiuzhang reports up to 76 photon clicks from 50 squeezed states in 100 modes. Borealis reports up to 219 photons in 216 modes with a programmable processor." },
      { q: "Have they been matched classically?", a: "Oh and co-workers report a tensor-network algorithm that exploits loss and outperforms the experiments on various benchmarks." },
      { q: "Where are the links?", a: "In the references at the end of this page. Each note says what was taken from that source." },
    ],
    related: ["verifying-the-output-and-spoofing", "gaussian-boson-sampling-and-the-experiments", "photon-loss-and-imperfect-sources"],
  },
];
