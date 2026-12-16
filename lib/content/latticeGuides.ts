import type { Reference } from "@/lib/content/gatesGuide";

export const LATTICE_REVIEWED = "15 December 2026";

export type LatSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  code?: { title: string; code: string; note?: string }[];
  table?: "twod" | "lll" | "cvp" | "cost";
};

export type LatGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: LatSection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: Reference[] = [
  { label: "A. K. Lenstra, H. W. Lenstra Jr. and L. Lovász, “Factoring polynomials with rational coefficients”, Mathematische Annalen 261, 515–534 (1982)", url: "https://doi.org/10.1007/BF01457454", note: "Read as the copy on H. W. Lenstra's publication page at Leiden; the publisher's page was opened for the volume, pages and DOI. Used for the two conditions of a reduced basis (Gram–Schmidt coefficients at most 1/2 in size, and the condition with the constant 3/4, which the paper says may be replaced by another fixed constant), the bounds |b1|² ≤ 2^(n−1)|x|² for every nonzero lattice vector x and |b1| ≤ 2^((n−1)/4) d(L)^(1/n), the count of O(n⁴ log B) arithmetic operations for integer bases with |bi|² ≤ B, and the purpose of the paper, factoring polynomials with rational coefficients in polynomial time." },
  { label: "P. Q. Nguyen, “Hermite's constant and lattice algorithms” (survey chapter, INRIA and École normale supérieure)", url: "https://www.di.ens.fr/~pnguyen/Nguyen_HermiteConstant.pdf", note: "Read the first 100,000 characters of the PDF, up to section 1.9.4; the copy does not show the book it appeared in. Used for the credit of two-dimensional reduction to Lagrange and the remark that it is often attributed incorrectly to Gauss, the statement that Lagrange's algorithm solves rank-two reduction with quadratic bit complexity, the general LLL bound with a = 1/(δ − 1/4), the statement that exact SVP is NP-hard under randomised reductions (Ajtai, 1998) with the deterministic case open, the cost 2^O(d²) of basic enumeration from an LLL-reduced basis and n^(n/(2e)+o(n)) for Kannan's method, and the 2001 sieve of Ajtai, Kumar and Sivakumar with worst-case cost 2^O(n)." },
  { label: "N. Gama and P. Q. Nguyen, “Predicting lattice reduction”, EUROCRYPT 2008", url: "https://iacr.org/archive/eurocrypt2008/49650031/49650031.pdf", note: "Read (IACR archive copy). Used for the measured root Hermite factors on random lattices, about 1.0219 for LLL, 1.0128 for BKZ-20 and 1.0109 for BKZ-28; the proved worst-case value (4/3)^((n−1)/4), a root of about 1.0754, reached by special bases; the conclusion that a Hermite factor near 1.01^n is reachable in high dimension and 1.005^n in dimension 500 looks out of reach; and the 2008 estimates that enumeration solves SVP within an hour up to dimension 60 and would need at least 35,000 years in dimension 100." },
  { label: "C. P. Schnorr and M. Euchner, “Lattice basis reduction: improved practical algorithms and solving subset sum problems”, Fundamentals of Computation Theory, LNCS 529 (1991)", url: "https://link.springer.com/doi/10.1007/3-540-54458-5_51", note: "Abstract read on the publisher's page. Used for the practical algorithm for blockwise Korkine–Zolotarev (BKZ) reduction, the variant of LLL with deep insertions, and the report that the strongest variant solved almost all subset sum problems with up to 58 random weights. The longer journal version in Mathematical Programming (1994) was not opened." },
  { label: "O. Regev, lecture notes “CVP algorithm”, Lattices in Computer Science, Tel Aviv University, Fall 2004, lecture 3", url: "https://cs.nyu.edu/~regev/teaching/lattices_fall_2004/ln/cvp.pdf", note: "Read. Used for the nearest plane algorithm, its credit to L. Babai in 1986, and its guarantee of a factor 2^(n/2) after LLL in the simplified version the notes present. The notes do not cover the rounding method." },
  { label: "L. Babai, “On Lovász' lattice reduction and the nearest lattice point problem”, Combinatorica 6 (1986)", url: "https://doi.org/10.1007/BF02579403", note: "Not opened. Listed because the lecture notes above credit the nearest plane method to it. Nothing on this page is taken from the paper itself." },
  { label: "M. Ajtai, “The shortest vector problem in L2 is NP-hard for randomized reductions”, ECCC report TR97-047 (October 1997)", url: "https://eccc.weizmann.ac.il/report/1997/047", note: "Abstract read. Used for the result that finding a shortest vector in the Euclidean norm is NP-hard for randomised reductions, and that this stays true for finding a vector within a factor 1 + 2^(−n^c) of the shortest." },
  { label: "D. Micciancio, “The shortest vector problem is NP-hard to approximate to within some constant”, SIAM Journal on Computing 30(6), 2008–2035 (2001)", url: "https://cseweb.ucsd.edu/~daniele/papers/SVP.html", note: "Abstract read on the author's page. Used for hardness under randomised reductions of approximating SVP within any constant factor below 2^(1/p), which is below √2 in the Euclidean norm, and for the note that a preliminary version appeared at FOCS 1998." },
  { label: "M. Ajtai, “Generating hard instances of lattice problems”", url: "https://researcher.draco.res.ibm.com/publications/generating-hard-instances-of-lattice-problems", note: "Abstract read on the IBM Research page, which shows neither the venue nor the year; bibliographies list it as STOC 1996. Used for the random class of lattices generated together with a short vector, and the result that finding short vectors in these random lattices efficiently would give efficient probabilistic algorithms for three worst-case problems, including approximating the shortest vector length." },
  { label: "O. Regev, “On lattices, learning with errors, random linear codes, and cryptography”, arXiv:2401.03703 (posted January 2024)", url: "https://arxiv.org/abs/2401.03703", note: "Abstract read; the same title and result are on the QIP 2005 talk page (web.mit.edu/qip2005). Used for the quantum reduction from worst-case GapSVP and SIVP to the learning problem, the open question of whether it can be made classical, and the public-key size of about Õ(n²) against Õ(n⁴) for earlier lattice schemes." },
  { label: "T. Laarhoven, M. Mosca and J. van de Pol, “Solving the shortest vector problem in lattices faster using quantum search”, arXiv:1301.6176 (2013)", url: "https://arxiv.org/abs/1301.6176", note: "Abstract read. Used for the quantum versions of known sieve algorithms: provable time 2^(1.799n+o(n)) against 2^(2n+o(n)) classically for one method, and heuristic time 2^(0.312n+o(n)) against 2^(0.384n+o(n)). Later results were not checked." },
  { label: "NIST, FIPS 203, Module-Lattice-Based Key-Encapsulation Mechanism Standard (13 August 2024)", url: "https://nvlpubs.nist.gov/nistpubs/fips/nist.fips.203.pdf", note: "Read the first 100,000 characters. Used for the three parameter sets ML-KEM-512, ML-KEM-768 and ML-KEM-1024 in security categories 1, 3 and 5, the statement that ML-KEM's security is related to the Module Learning with Errors problem, and the statement that it is believed secure even against adversaries with a quantum computer. The cost estimates behind the categories were not opened." },
]

const DEMO = `import math
import numpy as np

rng = np.random.default_rng(4)

def qary(n, q):
    B = np.zeros((n, n))
    B[0, 0] = q
    for i in range(1, n):
        B[i, 0] = rng.integers(0, q); B[i, i] = 1
    return B

def gso(B):
    n = len(B); Bs = np.zeros_like(B); mu = np.eye(n)
    for i in range(n):
        Bs[i] = B[i]
        for j in range(i):
            mu[i, j] = B[i] @ Bs[j] / (Bs[j] @ Bs[j]); Bs[i] -= mu[i, j] * Bs[j]
    return Bs, mu

def lll(B, delta=0.99):
    B = B.copy(); n = len(B); k = 1
    while k < n:
        Bs, mu = gso(B)
        for j in range(k - 1, -1, -1):
            c = round(mu[k, j])
            if c: B[k] -= c * B[j]; Bs, mu = gso(B)
        if Bs[k] @ Bs[k] >= (delta - mu[k, k - 1] ** 2) * (Bs[k - 1] @ Bs[k - 1]): k += 1
        else: B[[k, k - 1]] = B[[k - 1, k]]; k = max(k - 1, 1)
    return B

def shortest(B):                        # exact, by enumeration over the Gram-Schmidt coefficients
    n = len(B); Bs, mu = gso(B); n2 = (Bs * Bs).sum(1)
    best = [min(float(r @ r) for r in B)]; x = [0] * n
    def rec(k, rem):
        c = -sum(x[j] * mu[j, k] for j in range(k + 1, n)); w = math.sqrt(max(rem, 0) / n2[k])
        for xv in range(math.ceil(c - w - 1e-9), math.floor(c + w + 1e-9) + 1):
            x[k] = xv; r2 = rem - (xv - c) ** 2 * n2[k]
            if r2 < -1e-9: continue
            if k == 0:
                if any(x):
                    v = np.array(x) @ B; best[0] = min(best[0], float(v @ v))
            else: rec(k - 1, r2)
        x[k] = 0
    rec(n - 1, best[0] - 1e-9)
    return math.sqrt(best[0])

def gh(n, d):                           # Gaussian heuristic with the exact unit-ball volume
    V = math.pi ** (n / 2) / math.gamma(n / 2 + 1)
    return (d / V) ** (1 / n)

print("n   |b1| after LLL   exact shortest   Gaussian heuristic   (mean of 30 lattices, q = 1000003)")
for n in (8, 12):
    L, S = [], []
    for _ in range(30):
        R = lll(qary(n, 1000003)); L.append(math.sqrt(R[0] @ R[0])); S.append(shortest(R))
    print("%-3d %-16.2f %-15.2f %.2f" % (n, np.mean(L), np.mean(S), gh(n, 1000003)))

# closest vector: Babai rounding with a reduced and with a scrambled basis of the same lattice
n, q, s = 6, 257, 0.4
B = lll(qary(n, q)); Bad = B.copy()
for _ in range(40):
    i, j = rng.choice(n, 2, replace=False); Bad[i] += rng.choice([-1, 1]) * Bad[j]
def rate(M, sig, trials=2000):
    ok = 0
    for _ in range(trials):
        x = rng.integers(-3, 4, n); p = x @ M; t = p + sig * rng.standard_normal(n)
        ok += bool(np.allclose(np.round(np.linalg.solve(M.T, t)) @ M, p))
    return ok / trials
print("Babai rounding at sigma = %.1f: reduced basis %.1f%%, scrambled basis %.1f%%" % (s, 100 * rate(B, s), 100 * rate(Bad, s)))
Bs, _ = gso(B); Bb, _ = gso(Bad)
print("half the shortest Gram-Schmidt length: reduced %.2f, scrambled %.3f" % (np.sqrt((Bs * Bs).sum(1)).min() / 2, np.sqrt((Bb * Bb).sum(1)).min() / 2))`;

const OUT = `n   |b1| after LLL   exact shortest   Gaussian heuristic   (mean of 30 lattices, q = 1000003)
8   4.71             4.70            4.72
12  3.26             3.22            3.09
Babai rounding at sigma = 0.4: reduced basis 96.4%, scrambled basis 1.4%
half the shortest Gram-Schmidt length: reduced 1.00, scrambled 0.051`;

const CHECK_2D = `# Independent check of two-dimensional (Lagrange) reduction in exact integers.
import itertools, math
def lagrange(u, v):
    steps = 0
    dot = lambda a, b: a[0]*b[0] + a[1]*b[1]
    while True:
        if dot(u, u) > dot(v, v): u, v = v, u; steps += 1
        # nearest integer to <u,v>/<u,u>, with halves rounded up as Math.round does
        m = math.floor(dot(u, v) / dot(u, u) + 0.5)
        if m == 0: return u, v, steps
        v = (v[0] - m*u[0], v[1] - m*u[1]); steps += 1
def brute_shortest(u, v, R=60):
    best = None
    for a in range(-R, R+1):
        for b in range(-R, R+1):
            if a == 0 and b == 0: continue
            w = (a*u[0] + b*v[0], a*u[1] + b*v[1]); l = w[0]**2 + w[1]**2
            if best is None or l < best: best = l
    return best
TWO = [((3, 1), (-1, 3)), ((1, 0), (100, 1)), ((7, 3), (19, 8)), ((34, 21), (55, 34)), ((10, 1), (99, 11)), ((120, 55), (233, 107)), ((11, 7), (8, 6)), ((5, 3), (8, 5))]
print("basis | det | ops (swaps + subtractions) | reduced | |b1|^2 | brute-force shortest^2 | |cos angle|")
for u, v in TWO:
    r1, r2, s = lagrange(u, v)
    det = abs(u[0]*v[1] - u[1]*v[0]); bs = brute_shortest(r1, r2, 30)
    c = abs(r1[0]*r2[0] + r1[1]*r2[1]) / math.hypot(*r1) / math.hypot(*r2)
    print(u, v, "|", det, "|", s, "|", r1, r2, "|", r1[0]**2 + r1[1]**2, "|", bs, "|", round(c, 3))
# Exhaustive: all bases with entries in 0..N and |det| = 1; which needs the most operations?
for N in (10, 20, 40):
    worst = (0, None)
    for a, b, c, d in itertools.product(range(N+1), repeat=4):
        if abs(a*d - b*c) != 1: continue
        s = lagrange((a, b), (c, d))[2]
        if s > worst[0]: worst = (s, ((a, b), (c, d)))
    print("entries 0..%d, det +-1: most operations %d, first found at %s" % (N, *worst))
# Fibonacci family F(k+1),F(k) ; F(k+2),F(k+1)
F = [1, 1]
while len(F) < 40: F.append(F[-1] + F[-2])
print("Fibonacci bases (F(k+1),F(k)),(F(k+2),F(k+1)): k, largest entry, operations")
for k in (4, 6, 8, 10, 15, 20, 30, 37):
    u, v = (F[k+1], F[k]), (F[k+2], F[k+1]); print(" ", k, F[k+2], lagrange(u, v)[2])`;

const CHECK_2D_OUT = `basis | det | ops (swaps + subtractions) | reduced | |b1|^2 | brute-force shortest^2 | |cos angle|
(3, 1) (-1, 3) | 10 | 0 | (3, 1) (-1, 3) | 10 | 10 | 0.0
(1, 0) (100, 1) | 1 | 1 | (1, 0) (0, 1) | 1 | 1 | 0.0
(7, 3) (19, 8) | 1 | 5 | (1, 0) (0, -1) | 1 | 1 | 0.0
(34, 21) (55, 34) | 1 | 9 | (1, 0) (0, 1) | 1 | 1 | 0.0
(10, 1) (99, 11) | 11 | 3 | (-1, 1) (6, 5) | 2 | 2 | 0.091
(120, 55) (233, 107) | 25 | 5 | (1, 4) (-6, 1) | 17 | 17 | 0.08
(11, 7) (8, 6) | 10 | 4 | (3, 1) (-1, 3) | 10 | 10 | 0.0
(5, 3) (8, 5) | 1 | 5 | (-1, 0) (0, -1) | 1 | 1 | 0.0
entries 0..10, det +-1: most operations 8, first found at ((7, 10), (5, 7))
entries 0..20, det +-1: most operations 8, first found at ((7, 10), (5, 7))
entries 0..40, det +-1: most operations 10, first found at ((17, 24), (12, 17))
Fibonacci bases (F(k+1),F(k)),(F(k+2),F(k+1)): k, largest entry, operations
  4 13 7
  6 34 9
  8 89 11
  10 233 13
  15 2584 17
  20 28657 23
  30 3524578 33
  37 102334155 39`;

const CHECK_LLL = `# Exact check of the lab's LLL output and shortest vectors, with Python fractions and an independent enumeration.
import json, sys, math
from fractions import Fraction as Fr
D = json.load(open(sys.argv[1]))
def gso(B):
    n = len(B); Bs = []; mu = [[Fr(0)]*n for _ in range(n)]; n2 = []
    for i in range(n):
        v = [Fr(x) for x in B[i]]
        for j in range(i):
            mu[i][j] = sum(Fr(a)*b for a, b in zip(B[i], Bs[j])) / n2[j]
            v = [a - mu[i][j]*b for a, b in zip(v, Bs[j])]
        Bs.append(v); n2.append(sum(a*a for a in v))
    return Bs, mu, n2
def det(M):
    M = [[Fr(x) for x in r] for r in M]; n = len(M); d = Fr(1)
    for c in range(n):
        p = next((r for r in range(c, n) if M[r][c] != 0), None)
        if p is None: return Fr(0)
        if p != c: M[c], M[p] = M[p], M[c]; d = -d
        d *= M[c][c]
        for r in range(c+1, n):
            f = M[r][c] / M[c][c]; M[r] = [a - f*b for a, b in zip(M[r], M[c])]
    return d
def solve_left(R, B):
    # U with U B = R, i.e. B^T U^T = R^T; solve column by column with fractions
    n = len(B); A = [[Fr(B[j][i]) for j in range(n)] for i in range(n)]  # A = B^T
    U = []
    for row in R:
        M = [A[i][:] + [Fr(row[i])] for i in range(n)]
        for c in range(n):
            p = next(r for r in range(c, n) if M[r][c] != 0); M[c], M[p] = M[p], M[c]
            for r in range(n):
                if r != c and M[r][c] != 0:
                    f = M[r][c] / M[c][c]; M[r] = [a - f*b for a, b in zip(M[r], M[c])]
        U.append([M[i][n] / M[i][i] for i in range(n)])
    return U
def shortest2(B):  # independent float enumeration; returns integer squared length
    n = len(B); Bs, mu, n2 = gso(B); mu = [[float(x) for x in r] for r in mu]; n2 = [float(x) for x in n2]
    best = [min(sum(x*x for x in r) for r in B)]; x = [0]*n
    def rec(k, rem):
        c = -sum(x[j]*mu[j][k] for j in range(k+1, n)); w = math.sqrt(max(rem, 0)/n2[k])
        for xv in range(math.ceil(c - w - 1e-9), math.floor(c + w + 1e-9) + 1):
            x[k] = xv; r2 = rem - (xv - c)**2 * n2[k]
            if r2 < -1e-9: continue
            if k == 0:
                if any(x):
                    v = [sum(x[i]*B[i][j] for i in range(n)) for j in range(len(B[0]))]; best[0] = min(best[0], sum(t*t for t in v))
            else: rec(k-1, r2)
        x[k] = 0
    rec(n-1, best[0] + 0.5)
    return best[0]
ok = 0; equal = 0; tot = 0; maxmu = Fr(0); minlov = None
for e in D["out"]:
    B, R = e["B"], e["R"]; n = e["n"]; tot += 1
    U = solve_left(R, B)
    integral = all(u.denominator == 1 for r in U for u in r); dU = det(U)
    Bs, mu, n2 = gso(R)
    size = all(abs(mu[i][j]) <= Fr(1, 2) for i in range(n) for j in range(i))
    lov = all(n2[k] >= (Fr(99, 100) - mu[k][k-1]**2) * n2[k-1] for k in range(1, n))
    for i in range(n):
        for j in range(i): maxmu = max(maxmu, abs(mu[i][j]))
    s2 = shortest2(R); match = s2 == e["len2"]
    b1 = sum(x*x for x in R[0]); equal += b1 == s2
    if integral and abs(dU) == 1 and size and lov and match: ok += 1
    else: print("FAIL", n, e["s"], integral, dU, size, lov, s2, e["len2"])
print(f"{ok} of {tot} lattices (dimensions 3 to 12, 5 seeds each) pass: same lattice (integer change of basis, det +-1), size-reduced, Lovasz delta=0.99, lab enumeration = independent enumeration")
print(f"largest |mu| = {float(maxmu):.4f}; LLL first vector already shortest in {equal} of {tot}")
for n in range(3, 13):
    es = [e for e in D["out"] if e["n"] == n]
    print(f" n={n}: LLL first vector shortest in {sum(sum(x*x for x in e['R'][0]) == e['len2'] for e in es)} of {len(es)}")
a = 1 / (0.99 - 0.25)
print(f"LLL guarantee constant a = 1/(delta - 1/4) = {a:.4f}; a^(1/4) = {a**0.25:.4f} per dimension; delta=3/4 gives 2^(1/4) = {2**0.25:.4f}; (4/3)^(1/4) = {(4/3)**0.25:.4f}")
for n in (20, 100, 500):
    print(f" n={n}: bound factor on |b1|/det^(1/n): delta=3/4 {2**((n-1)/4):.4g}, delta=0.99 {a**((n-1)/4):.4g}; observed-style 1.0219^n = {1.0219**n:.4g}, 1.01^n = {1.01**n:.4g}, 1.005^n = {1.005**n:.4g}")
print("Higher dimensions, 8 lattices each (the lab's table rows):")
for n in (14, 16, 18, 20):
    es = [e for e in D["big"] if e["n"] == n]
    r = [math.sqrt(sum(x*x for x in e["R"][0]) / e["len2"]) for e in es]
    ind = [shortest2(e["R"]) == e["len2"] for e in es]
    print(f" n={n}: LLL shortest in {sum(x < 1 + 1e-12 for x in r)} of 8, mean ratio LLL/shortest {sum(r)/8:.4f}, max {max(r):.4f}; independent enumeration agrees on {sum(ind)} of 8")`;

const CHECK_LLL_OUT = `50 of 50 lattices (dimensions 3 to 12, 5 seeds each) pass: same lattice (integer change of basis, det +-1), size-reduced, Lovasz delta=0.99, lab enumeration = independent enumeration
largest |mu| = 0.5000; LLL first vector already shortest in 48 of 50
 n=3: LLL first vector shortest in 5 of 5
 n=4: LLL first vector shortest in 5 of 5
 n=5: LLL first vector shortest in 5 of 5
 n=6: LLL first vector shortest in 5 of 5
 n=7: LLL first vector shortest in 5 of 5
 n=8: LLL first vector shortest in 4 of 5
 n=9: LLL first vector shortest in 4 of 5
 n=10: LLL first vector shortest in 5 of 5
 n=11: LLL first vector shortest in 5 of 5
 n=12: LLL first vector shortest in 5 of 5
LLL guarantee constant a = 1/(delta - 1/4) = 1.3514; a^(1/4) = 1.0782 per dimension; delta=3/4 gives 2^(1/4) = 1.1892; (4/3)^(1/4) = 1.0746
 n=20: bound factor on |b1|/det^(1/n): delta=3/4 26.91, delta=0.99 4.18; observed-style 1.0219^n = 1.542, 1.01^n = 1.22, 1.005^n = 1.105
 n=100: bound factor on |b1|/det^(1/n): delta=3/4 2.822e+07, delta=0.99 1724; observed-style 1.0219^n = 8.726, 1.01^n = 2.705, 1.005^n = 1.647
 n=500: bound factor on |b1|/det^(1/n): delta=3/4 3.577e+37, delta=0.99 2.058e+16; observed-style 1.0219^n = 5.061e+04, 1.01^n = 144.8, 1.005^n = 12.11
Higher dimensions, 8 lattices each (the lab's table rows):
 n=14: LLL shortest in 7 of 8, mean ratio LLL/shortest 1.0061, max 1.0488; independent enumeration agrees on 8 of 8
 n=16: LLL shortest in 7 of 8, mean ratio LLL/shortest 1.0100, max 1.0801; independent enumeration agrees on 8 of 8
 n=18: LLL shortest in 6 of 8, mean ratio LLL/shortest 1.0186, max 1.0801; independent enumeration agrees on 8 of 8
 n=20: LLL shortest in 4 of 8, mean ratio LLL/shortest 1.0645, max 1.1832; independent enumeration agrees on 8 of 8`;

const CHECK_CVP = `# Independent NumPy check of Babai rounding and nearest plane on the lab's own two bases (n = 6, q = 257).
import json, sys, numpy as np
D = json.load(open(sys.argv[1])); G = np.array(D["good"], float); Bd = np.array(D["bad"], float)
print("same lattice:", np.allclose(np.round(np.linalg.solve(G.T, Bd.T)), np.linalg.solve(G.T, Bd.T)), " |det| good %.1f bad %.1f" % (abs(np.linalg.det(G)), abs(np.linalg.det(Bd))))
def gso(B):
    Bs = np.zeros_like(B)
    for i in range(len(B)):
        Bs[i] = B[i] - sum((B[i] @ Bs[j]) / (Bs[j] @ Bs[j]) * Bs[j] for j in range(i))
    return Bs
def rnd(B, t): return np.round(np.linalg.solve(B.T, t)) @ B
def plane(B, t):
    Bs = gso(B); r = t.copy(); v = np.zeros_like(t)
    for i in range(len(B) - 1, -1, -1):
        c = np.round((r @ Bs[i]) / (Bs[i] @ Bs[i])); r = r - c * B[i]; v = v + c * B[i]
    return v
for nm, B in (("good", G), ("bad", Bd)):
    print(nm, "half shortest Gram-Schmidt length %.3f" % (np.sqrt((gso(B) ** 2).sum(1)).min() / 2))
rng = np.random.default_rng(11); T = 20000
print("sigma | good rounding | good plane | bad rounding | bad plane   (%d targets, lattice points with coefficients -3..3 in the good basis)" % T)
for s in (0.2, 0.4, 0.6, 0.8, 1.0):
    hits = np.zeros(4)
    for _ in range(T):
        p = rng.integers(-3, 4, 6) @ G; t = p + s * rng.standard_normal(6)
        for k, f in enumerate((lambda: rnd(G, t), lambda: plane(G, t), lambda: rnd(Bd, t), lambda: plane(Bd, t))):
            hits[k] += np.allclose(f(), p)
    print(s, "|", " | ".join("%.1f" % (100 * h / T) for h in hits))
# the two-dimensional worked example
for nm, B in (("good", np.array([[3., 1], [-1, 3]])), ("bad", np.array([[11., 7], [8, 6]]))):
    c = np.linalg.solve(B.T, np.array([2.3, 3.7])); print("2D", nm, "coefficients", np.round(c, 2), "-> point", np.round(c) @ B)`;

const CHECK_CVP_OUT = `same lattice: True  |det| good 257.0 bad 257.0
good half shortest Gram-Schmidt length 1.118
bad half shortest Gram-Schmidt length 0.051
sigma | good rounding | good plane | bad rounding | bad plane   (20000 targets, lattice points with coefficients -3..3 in the good basis)
0.2 | 100.0 | 100.0 | 0.9 | 6.3
0.4 | 95.6 | 98.5 | 0.2 | 0.9
0.6 | 68.9 | 78.9 | 0.0 | 0.3
0.8 | 39.7 | 46.7 | 0.0 | 0.1
1.0 | 20.5 | 23.8 | 0.0 | 0.0
2D good coefficients [1.06 0.88] -> point [2. 4.]
2D bad coefficients [-1.58  2.46] -> point [-6. -2.]`;

export const guides: LatGuide[] = [
  {
    slug: "what-lattices-are-and-why-bases-matter",
    title: "What a lattice is and why the choice of basis matters",
    summary: "A lattice as a regular grid generated by a basis, why one lattice has many bases, and how a short basis and a long basis of the same grid give very different power to whoever holds them.",
    minutes: 6,
    sections: [
      {
        h: "A grid generated by a few vectors",
        p: [
          "Take two arrows in the plane, b1 and b2, that do not point along the same line. Walk from the origin along b1 a whole number of times and along b2 a whole number of times, in either direction, and mark where you land. The marks form a regular grid of points: a lattice. The two arrows are a basis of it. In n dimensions, a basis is n vectors and the lattice is every combination of them with whole-number coefficients. Cryptographers use dimensions in the hundreds, where nobody can see the grid, but the plane shows the ideas exactly.",
          "The lab's first tab draws the points. The solid arrows are the basis you choose with the sliders. The default is b1 = (3, 1) and b2 = (−1, 3). These two have lengths 3.16 and 3.16 and are perpendicular, and the area of one cell, which is the determinant, is 3 × 3 − 1 × (−1) = 10. So the grid has one point for every ten units of area.",
        ],
      },
      {
        h: "One lattice, many bases",
        p: [
          "The same grid can be generated by many different pairs of arrows. If you add a whole number of copies of b1 to b2, you get a new b2 that reaches the same set of points, and the new pair generates exactly the same lattice. Press the second preset button in the lab, which sets b1 = (11, 7) and b2 = (8, 6). The picture of dots does not change at all, because this is the same lattice of determinant 10, but the arrows are now long and almost parallel. Their lengths are 13.0 and 10.0, and the angle between them is small.",
          "The determinant is the same for every basis, since it is the area of a cell of the grid, and the grid has not changed. What changes is how well the arrows describe it. A useful number is the orthogonality defect: the product of the lengths of the basis vectors divided by the determinant. For perpendicular vectors it is exactly 1, and the larger it is, the more skewed the basis. For the good basis it is 1.0. For (11, 7) and (8, 6) it is 13.04 × 10 / 10 = 13.0.",
        ],
        table: "twod",
      },
      {
        h: "Why this matters for cryptography",
        p: [
          "Two facts together make lattices useful for cryptography. First, a good basis makes some problems easy, such as finding the lattice point closest to a given target, as the closest-vector guide shows. Second, finding a good basis from a bad one is hard when the dimension is large. So a scheme can publish a bad basis as the public key and keep a good one secret. Anyone can use the public basis to produce lattice points and add noise to them. Only the holder of the good basis can remove the noise. This picture is the intuition behind many lattice schemes, and I give it as a teaching picture, not as a description of how the standardised schemes are built.",
          "In two dimensions the whole story collapses, because reducing a bad basis takes a few steps of Lagrange's two-dimensional algorithm. That is the subject of the next guide. The dimension is what makes the problem hard, and none of the pictures in this lab show a hard instance.",
        ],
      },
      {
        h: "Worked example: three bases of one lattice",
        p: [
          "Start with the good basis (3, 1), (−1, 3). Add 3 copies of b1 to b2 to get b2 = (8, 6). The pair (3, 1), (8, 6) has determinant 3 × 6 − 1 × 8 = 10, as before, so it is a basis of the same lattice. Now add b2 to b1 to get b1 = (11, 7). The pair (11, 7), (8, 6) has determinant 11 × 6 − 7 × 8 = 10 again. Three bases, one grid. The steps used are always of the form add a whole-number multiple of one vector to another, which preserves the determinant and the set of points. A step like multiplying a vector by 2 would not, since it would skip points.",
          "To see that the points are the same, take the lattice point (2, 4) = 1 × (3, 1) + 1 × (−1, 3). In the third basis it is a combination with whole coefficients: (2, 4) = a (11, 7) + b (8, 6) gives 11a + 8b = 2 and 7a + 6b = 4, so a = −2 and b = 3. Both coefficients are whole numbers, as they must be. I did this arithmetic by hand and the lab agrees by drawing the same dots.",
        ],
        callout: "A lattice is the grid, not the arrows. The arrows are a description, and a short, nearly perpendicular description is far more useful than a long, nearly parallel one.",
      },
      {
        h: "Dimension and what you cannot see",
        p: [
          "In the plane you can look at a lattice and see at once which vectors are short. In ten dimensions you cannot, and the algorithms have to find out by calculation. The number of lattice points inside a ball grows like the volume of the ball, and the volume of a ball of radius 1 rises until five dimensions and then falls toward zero: the lab's formula gives 3.14 in two dimensions, 5.26 in five, 4.06 in eight and 0.026 in twenty. Nothing in the plane prepares you for that. This is one reason that intuition from the picture fails. The lab's other tabs move to dimensions 4 to 20 and give up the picture in exchange for numbers.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Thinking that a lattice with a long basis is a different lattice. Only the description is different.",
          "Treating the determinant as a property of the basis. It belongs to the lattice.",
          "Multiplying a basis vector by a whole number other than plus or minus 1. That changes the lattice.",
          "Drawing conclusions about hardness from two dimensions. They are easy.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Two dimensions tab, switch between the good and bad basis", href: "/lattice-problems-lab" },
      { label: "Dictionary: lattice-based cryptography", href: "/dictionary/lattice-based-cryptography" },
      { label: "Lab: Post-Quantum Crypto Lab, noisy equations built on lattices", href: "/post-quantum-crypto-lab" },
    ],
    faq: [
      { q: "What is a lattice?", a: "All the points reached by whole-number combinations of a set of basis vectors. In two dimensions, a regular grid of dots." },
      { q: "What is the determinant of a lattice?", a: "The volume of one cell of the grid. In the lab it is the absolute value of the two-by-two determinant of the basis, and it is the same for every basis." },
      { q: "What is a good basis?", a: "One with short, nearly perpendicular vectors, which has an orthogonality defect near 1." },
      { q: "Can any basis be turned into any other?", a: "Any two bases of the same lattice are related by a whole-number matrix with determinant plus or minus 1, so yes, by adding multiples of vectors to others and swapping." },
      { q: "Why does cryptography care?", a: "Because with a good basis certain problems are easy and without one they are believed to be hard in high dimensions." },
    ],
    related: ["gauss-reduction-and-the-orthogonality-defect", "closest-vector-and-babai-decoding", "from-lattices-to-learning-with-errors"],
  },
  {
    slug: "gauss-reduction-and-the-orthogonality-defect",
    title: "Gauss reduction and the orthogonality defect: fixing a bad basis in two dimensions",
    summary: "How Lagrange–Gauss reduction works step by step, why it always finishes with a shortest vector, how many steps it needs, and why this ancient algorithm does not scale to the dimensions of cryptography.",
    minutes: 7,
    sections: [
      {
        h: "The algorithm",
        p: [
          "Given two vectors u and v generating a lattice in the plane, Lagrange's algorithm repeats two moves. Nguyen's survey credits it to Lagrange and notes that it is often attributed, incorrectly, to Gauss, which is why many texts call it Gauss reduction. If u is longer than v, swap them, so that u is the shorter. Then subtract from v the whole-number multiple of u that brings v closest to being perpendicular to u. That multiple is the nearest whole number to the dot product of u and v divided by the dot product of u with itself. If that number is zero, stop. Each subtraction adds a multiple of one vector to another, so the lattice does not change.",
          "When it stops, u is a shortest nonzero vector of the lattice and v is the shortest vector that, with u, still generates it. This is an exact result in two dimensions: the first vector found is the best possible, and Nguyen's survey states that Lagrange's algorithm solves the rank-two reduction problem. I checked the lab's version with an independent Python implementation in exact integers on the eight bases used in these guides. For each one, a brute-force search over all coefficient pairs from −30 to 30 found no vector shorter than the first reduced vector.",
        ],
      },
      {
        h: "Counting steps",
        p: [
          "The table gives six bases and their reductions. The first, (3, 1) and (−1, 3), needs no steps, since it is already reduced. The basis (1, 0), (100, 1) is as skewed as it looks, with an orthogonality defect of 100, and one subtraction of 100 copies of b1 from b2 gives (0, 1), the reduced form. The Fibonacci basis (34, 21), (55, 34) has determinant 1 and a defect of 2,584. It needs 9 steps to reduce to (1, 0), (0, 1), the whole-number grid. Fibonacci numbers are a natural guess for the slowest input, but my search says otherwise. Among all bases with entries from 0 to 40 and determinant plus or minus 1, the most operations needed was 10, first reached by (17, 24), (12, 17). A Fibonacci basis with entries of a similar size, (34, 21), (55, 34), needs 9.",
          "What matters more is how the count grows. Each subtraction works like a step of the Euclidean algorithm, and the count grows with the logarithm of the entries, not with the entries themselves. On the family of Fibonacci bases the lab needs 13 operations for entries near 233, 23 near 28,657 and 39 near 100 million. Nguyen's survey gives the cost of Lagrange's algorithm as quadratic in the bit length of the input. So in two dimensions even enormous numbers are reduced in a few dozen operations, and a bad basis in two dimensions gives no security.",
        ],
        table: "twod",
      },
      {
        h: "Reading the defect",
        list: [
          "A reduced basis has a defect close to 1. For the first row it is exactly 1.0.",
          "The defect of the input basis tells you how much work reduction does. The Fibonacci basis has a defect over 2,500 and needs only 9 steps.",
          "The determinant is unchanged by every step. For (10, 1), (99, 11) it is 110 − 99 = 11 before and after, and the reduced basis (−1, 1), (6, 5) has determinant −5 − 6 = −11, whose absolute value is 11.",
          "The shortest vector can be much shorter than either input vector. For (10, 1), (99, 11), the input lengths are 10.0 and 99.6 and the shortest vector has length 1.41.",
        ],
      },
      {
        h: "Worked example: reducing (11, 7) and (8, 6)",
        p: [
          "Take the bad basis from the first guide. The longer vector is u = (11, 7), with squared length 170, and v = (8, 6) has squared length 100, so the first step swaps them: u = (8, 6), v = (11, 7). The dot product is 88 + 42 = 130, and 130 divided by 100 is 1.3, which rounds to 1, so subtract u from v to get (3, 1). Now v = (3, 1) is shorter than u = (8, 6), so swap: u = (3, 1), v = (8, 6). The dot product is 24 + 6 = 30, divided by 10 gives 3, and subtracting 3 copies of u from v gives (−1, 3). The dot product of (3, 1) and (−1, 3) is zero, so the algorithm stops, with u = (3, 1) and v = (−1, 3). This is the good basis we started from, in four operations. The lab shows the same list under the picture.",
          "The defect went from 13.0 to 1.0, and the longest vector from 13.0 to 3.16. The dots did not move.",
        ],
        callout: "Gauss reduction always works in two dimensions, quickly. The hard question is what happens in a hundred or five hundred dimensions, where the same idea only partly works.",
      },
      {
        h: "Why it does not carry over directly",
        p: [
          "In n dimensions one can try the same moves: subtract multiples of earlier vectors from later ones, and swap when the order is wrong. That is the idea behind LLL, which the next guide covers. But the moves no longer give a shortest vector. They give a basis that is reduced in a weaker sense, and the gap between what it finds and the true shortest vector grows with the dimension. In the lab's tables the gap is invisible up to dimension 20. For cryptographic dimensions it is the whole question.",
          "There is one more reason that two dimensions mislead. In two dimensions a basis has one angle, and after reduction it lies between 60 and 120 degrees, because the stopping rule leaves the cosine at most one half in size. On the eight bases checked, the largest cosine after reduction was 0.09. In a hundred dimensions a basis has thousands of pairwise angles and no simple way to fix all of them at once. Fixing one pair can spoil another.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Believing that the swap step is optional. Without it the algorithm can stop with a long first vector.",
          "Rounding the multiple wrongly. It is the nearest whole number to the dot product over the squared length, and floor or ceiling gives a different, slower path.",
          "Expecting reduction to preserve the lengths of the vectors. It preserves the lattice and the determinant.",
          "Treating the number of steps as a measure of how hard the lattice is. A large defect can be fixed in a few steps in two dimensions.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Two dimensions tab, set b1 = (11, 7) and b2 = (8, 6) and read the step list", href: "/lattice-problems-lab" },
      { label: "Lab: try the Fibonacci-like basis (5, 3) and (8, 5) and count steps", href: "/lattice-problems-lab" },
      { label: "Guide: What a lattice is", href: "/lattice-problems-lab#what-lattices-are-and-why-bases-matter" },
    ],
    faq: [
      { q: "Does Gauss reduction find the shortest vector?", a: "In two dimensions, yes. The first vector of the reduced basis is a shortest nonzero lattice vector." },
      { q: "How many steps does it take?", a: "A number that grows with the logarithm of the entries. Fibonacci bases with entries near 100 million need 39 operations in the lab, and the table's Fibonacci basis needs 9." },
      { q: "Is the reduced basis unique?", a: "Up to signs and, when two vectors tie in length, the order. The lab's result is one of the equivalent forms." },
      { q: "Why is it called Lagrange or Gauss reduction?", a: "Nguyen's survey credits the algorithm to Lagrange and says the attribution to Gauss, though common, is incorrect." },
      { q: "What replaces it in higher dimensions?", a: "LLL and its stronger relatives, which are approximate. The next guides cover them." },
    ],
    related: ["what-lattices-are-and-why-bases-matter", "lll-in-practice-what-reduction-achieves", "closest-vector-and-babai-decoding"],
  },
  {
    slug: "lll-in-practice-what-reduction-achieves",
    title: "LLL in practice: what reduction achieves in small dimensions and what it does not promise",
    summary: "What the Lenstra–Lenstra–Lovász algorithm does, how far it gets on random q-ary lattices up to dimension 20, how it compares with the exact shortest vector, and why small dimensions say little about large ones.",
    minutes: 8,
    sections: [
      {
        h: "What LLL does",
        p: [
          "LLL takes any basis of a lattice and returns a better one, in time polynomial in the dimension and the size of the numbers. It keeps the lattice the same, using only the two moves of the two-dimensional algorithm: add a whole-number multiple of one basis vector to another, and swap neighbours. Two conditions describe a reduced basis. The first is size reduction: each vector has been shortened as far as possible against the earlier ones, so that its coefficients in the Gram–Schmidt expansion are at most one half in size. The second, the Lovász condition, says that each Gram–Schmidt length cannot be much smaller than the one before it, with a parameter delta that the lab sets to 0.99. The original 1982 paper uses 3/4 and says the constant may be replaced by another fixed value.",
          "The Gram–Schmidt vectors are what is left of each basis vector after removing its components along the earlier ones. Their lengths multiply to the determinant, which never changes. LLL pushes the long ones to the front and the short ones to the back until the profile slopes gently. The lab's chart shows this on a log scale: the input is a cliff, with one vector of length 1,000,003 followed by short ones, and the output is a gentle slope.",
        ],
      },
      {
        h: "The lattices in the lab",
        p: [
          "The lab uses q-ary lattices, a family that comes up in learning with errors. The first basis vector is (q, 0, ..., 0). The others are (a, 0, ..., 1, ..., 0) with a random a between 0 and q. The determinant is q, and the lattice contains the vectors (x1, ..., xn) whose later entries are free and whose first entry is a combination of them modulo q. With q = 1,000,003, that is a prime near a million. I picked these sizes so that the shortest vector is much shorter than q but not trivial, and I checked the LLL output with exact fractions in Python: all 50 lattices tested, five in each dimension from 3 to 12, gave a basis of the same lattice, with an integer change of basis of determinant plus or minus 1, size-reduced and satisfying the Lovász condition.",
        ],
        table: "lll",
      },
      {
        h: "What the numbers show",
        p: [
          "In dimension 4, LLL takes the first vector from 1,000,003 to 22.0 in 20 swaps, and the exact shortest vector, found by enumeration, is also 22.0. In dimension 12 it reaches 3.0, again equal to the shortest. In dimension 20, LLL gives 2.59 on average and the exact shortest is 2.45. LLL found the shortest vector in 4 of the 8 lattices, and its first vector was on average 6 percent longer than the shortest, 18 percent in the worst case. The Gaussian heuristic, a rule of thumb that estimates the shortest length of a random lattice of that determinant, gives 2.40, close to the exact value, and LLL is a little above both.",
          "The ratio between the LLL length and the shortest length is the approximation factor that LLL achieves in practice. The worst-case guarantee allows a factor that grows exponentially in the dimension. The 1982 paper proves, for its constant 3/4, that the first vector is at most 2^((n−1)/2) times the shortest and at most 2^((n−1)/4) times the determinant^(1/n). Nguyen's survey gives the general form with a = 1/(delta − 1/4), which for the lab's delta = 0.99 is a factor of 1.078 per dimension in the second bound, and Gama and Nguyen give (4/3)^((n−1)/4), a root of about 1.0754, as the proved worst case as delta approaches 1. In practice LLL does far better: Gama and Nguyen measured a root Hermite factor of about 1.0219 on random lattices in high dimension. The lab's own values are 0.91 to 1.01, but the root Hermite factor is only meaningful in high dimension, and below 1 it simply reflects that small lattices have shortest vectors shorter than the determinant^(1/n).",
        ],
      },
      {
        h: "Why small dimensions are misleading",
        p: [
          "At dimension 20 LLL finds nearly the shortest vector. It would be a serious mistake to conclude that LLL breaks lattice problems. The ratio of 1.06 is a measurement at n = 20, and the gap grows with the dimension. Gama and Nguyen's measured factor of 1.0219 per dimension, compounded over 500 dimensions, is about 50,000 times the determinant^(1/n), so LLL's output in such a lattice is far longer than what an attack needs. Cryptographic security rests on the belief that the best algorithms, which are stronger relatives of LLL such as BKZ, cannot close that gap for the chosen parameters without enormous time. Schnorr and Euchner gave a practical algorithm for this blockwise reduction in 1991, and Gama and Nguyen measured root Hermite factors of about 1.0128 for BKZ with block size 20 and 1.0109 with block size 28. They concluded that about 1.01 per dimension is reachable in high dimension and that 1.005 in dimension 500 looks out of reach. The lab does not implement BKZ.",
          "There is a second warning. The lab's lattices have a very special first vector, which gives LLL an easy start. Random lattices without that structure can behave differently, and lattices built for a particular scheme have their own structure that an attacker can use. I did not test these, and I make no claim about them.",
        ],
      },
      {
        h: "Worked example: dimension 10",
        p: [
          "Take the lab's lattice of dimension 10 with q = 1,000,003. The input basis has first vector of length 1,000,003. Over the table's eight lattices, LLL makes 131 swaps on average and returns a first vector of average length 3.85. The Gaussian heuristic predicts 3.63, and the exact shortest vector, from enumeration with 22 nodes on average, is also 3.85. So in this dimension LLL gave the exact answer every time, and the true shortest vector is about 6 percent above the heuristic. A reader looking only at this row would think reduction is easy. A reader who also looks at the rows to dimension 20 sees the approximation factor start to move off 1.",
        ],
        callout: "LLL is fast and good enough to be a building block of nearly every lattice attack. Its strength at small dimension is not evidence about large dimension, where the question is how far stronger algorithms can go.",
      },
      {
        h: "Common mistakes",
        list: [
          "Reading the lab's table as a security statement. It is a demonstration at dimensions far below those of any real scheme.",
          "Comparing the LLL length with the determinant when the dimension is small. The root Hermite factor needs large n to be meaningful.",
          "Using floating-point LLL on large numbers without care. The lab's code uses doubles and is safe only for the sizes it shows.",
          "Forgetting that the output is a basis, not just one short vector. All the vectors are reduced.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Reduction tab, raise the dimension from 4 to 20 and watch the ratio", href: "/lattice-problems-lab" },
      { label: "Lab: Reduction tab, press New random lattice and compare the exact shortest length", href: "/lattice-problems-lab" },
      { label: "Guide: The shortest vector and the Gaussian heuristic", href: "/lattice-problems-lab#the-shortest-vector-and-the-gaussian-heuristic" },
    ],
    faq: [
      { q: "Is LLL an exact algorithm?", a: "No. It returns a reduced basis whose first vector is only guaranteed to be within a factor that grows with the dimension of the shortest." },
      { q: "How fast is it?", a: "Polynomial in the dimension and number size. The 1982 paper counts O(n⁴ log B) arithmetic operations for integer bases whose squared lengths are at most B." },
      { q: "What is the delta parameter?", a: "The strictness of the Lovász condition. Values nearer 1 give better bases and take longer. The lab uses 0.99." },
      { q: "What is BKZ?", a: "A stronger reduction method that applies exact search inside blocks of the basis. It gives better bases at higher cost and is not in the lab." },
      { q: "Does LLL break lattice cryptography?", a: "Not at cryptographic dimensions. It breaks toy instances, and it is used inside the real attacks as a first step." },
    ],
    related: ["gauss-reduction-and-the-orthogonality-defect", "the-shortest-vector-and-the-gaussian-heuristic", "exact-search-and-its-exponential-cost"],
  },
  {
    slug: "the-shortest-vector-and-the-gaussian-heuristic",
    title: "The shortest vector and the Gaussian heuristic",
    summary: "What the shortest vector problem asks, how the lab finds the exact answer by enumeration, what the Gaussian heuristic predicts, how far the measured lengths are from it, and what is known about hardness.",
    minutes: 7,
    sections: [
      {
        h: "The problem",
        p: [
          "The shortest vector problem, SVP, asks for the shortest nonzero vector in a lattice. In two dimensions Gauss reduction answers it exactly. In higher dimensions no polynomial-time algorithm is known that finds the exact shortest vector, and finding one is believed to take time exponential in the dimension. Ajtai showed in a 1997 report that finding a shortest vector is NP-hard for randomised reductions, and Micciancio showed in 2001 that approximating it within any constant factor below √2 is also hard under randomised reductions. Nguyen's survey notes that NP-hardness under deterministic reductions is still open. NP-hardness is a statement about the worst case, and cryptography needs hardness of random instances, which comes from different arguments, so this fact is background and not a security proof.",
          "A softer version is approximate SVP: find a nonzero vector at most a factor gamma longer than the shortest. LLL achieves a factor that grows exponentially in the dimension. Regev's reduction behind learning with errors starts from approximate worst-case problems called GapSVP and SIVP, which are believed hard in high dimension.",
        ],
      },
      {
        h: "How the lab finds the exact answer",
        p: [
          "The lab uses enumeration. After LLL has prepared the basis, it considers all coefficient vectors x such that the lattice vector x1 b1 + ... + xn bn has length at most a radius R, which starts at the length of the shortest basis vector. Because the Gram–Schmidt vectors are orthogonal, the squared length of the vector splits into a sum of non-negative terms, one for each coordinate of the expansion, and the coefficients can be chosen from the last to the first, with each choice limited to the few whole numbers that keep the running sum below R squared. Whenever a shorter vector is found, the radius shrinks. The number of choices tried is the node count in the lab.",
          "I tested this against an independent Python enumeration, written separately and comparing exact integer squared lengths. On 50 lattices of dimensions 3 to 12 and on the 32 lattices of dimensions 14 to 20 behind the table, the two agreed in every case. Gama and Nguyen describe this kind of exhaustive search as practical for SVP up to about dimension 60, as of 2008.",
        ],
        table: "lll",
      },
      {
        h: "The Gaussian heuristic",
        p: [
          "How long should the shortest vector of a random lattice be? A heuristic argument counts lattice points in a ball. A ball of radius r in n dimensions has volume V(n) r^n, where V(n) is the volume of the unit ball. A lattice of determinant d has about one point per volume d, so the ball contains about V(n) r^n / d points. Setting this to one gives r = (d / V(n))^(1/n). For large n this is close to the square root of n / (2 pi e) times d^(1/n), but the lab does not use that approximation, as the next paragraph says.",
          "It is a heuristic, not a theorem: it assumes the lattice looks like a random set of points at the scale of the shortest vector. The lab uses the exact volume of the unit ball, computed with the gamma function, and not the large-n approximation. I checked the implementation against Python's gamma function: the unit-ball volumes are 4.9348 in dimension 4, 4.0587 in 8, 1.3353 in 12, 0.2353 in 16 and 0.0258 in 20 in both. The table gives heuristic and exact values of 4.7 and 5.0 in dimension 8, 3.1 and 3.0 in dimension 12, and 2.4 and 2.4 in dimension 20. So on these lattices the rule of thumb is close, within about 6 percent. It is a statement about random lattices of this family at the sizes shown, and I did not test it elsewhere.",
        ],
      },
      {
        h: "Worked example: dimension 8",
        p: [
          "The lab's table for dimension 8 with q = 1,000,003 has determinant 1,000,003. The volume of the unit ball in eight dimensions is pi to the fourth power divided by 24, which is 4.059. The determinant over that is 246,384, and its eighth root is 4.72. That is the heuristic. Over the table's eight lattices, LLL returns a first vector of average length 5.03, and enumeration, visiting about 20 nodes, finds an average shortest length of 5.00. So the shortest vector is 5.00 against a heuristic of 4.72, a ratio of 1.06. Over 300 lattices the lab's engine gives 4.76 against the same 4.72, so most of that 6 percent is the luck of eight draws.",
          "The point of the example is how to use the heuristic: as an estimate of what you should expect, with a margin. If someone claims to have found a vector much shorter than the heuristic, it is surprising, and there is probably something special about the lattice.",
        ],
        callout: "The Gaussian heuristic is the baseline for how short a vector in a random lattice should be. Lattice schemes are designed so that the secret structure is far shorter than this baseline, which is exactly why a good basis for it is a useful key.",
      },
      {
        h: "What this means for LWE-style problems",
        p: [
          "In schemes built on learning with errors, the lattice has a hidden short vector, which is related to the secret and the noise, and is much shorter than the heuristic for a random lattice. An attacker wants to find it. The attack is easier the more the hidden vector sticks out below the heuristic, so the parameters of a scheme are chosen to keep the gap at a level where the best reduction algorithms need more time than is feasible. FIPS 203 places its three ML-KEM parameter sets in security categories 1, 3 and 5. I did not open the cost estimates behind those categories, and the lab implements no estimator.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Treating the Gaussian heuristic as an exact value. It is an estimate, and low dimensions deviate.",
          "Reading NP-hardness of worst-case SVP as hardness of every instance.",
          "Comparing LLL's output to the heuristic when the exact shortest vector is available. The exact value is what matters.",
          "Using the heuristic for lattices that are far from random, such as ones with a very short planted vector.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Reduction tab, compare the exact shortest length with the Gaussian heuristic", href: "/lattice-problems-lab" },
      { label: "Dictionary: lattice-based cryptography", href: "/dictionary/lattice-based-cryptography" },
      { label: "Guide: Exact search and its exponential cost", href: "/lattice-problems-lab#exact-search-and-its-exponential-cost" },
    ],
    faq: [
      { q: "What is the shortest vector problem?", a: "Finding the shortest nonzero vector of a lattice. It is easy in two dimensions and believed hard in high dimensions." },
      { q: "What does enumeration do?", a: "It tries every lattice point inside a ball in an order that lets it discard most of them early, and it shrinks the ball when it finds a shorter vector." },
      { q: "What is the Gaussian heuristic?", a: "An estimate of the shortest length of a random lattice, from counting points in a ball. The lab prints (d / V(n))^(1/n), where V(n) is the volume of the unit ball and d the determinant." },
      { q: "Is SVP NP-hard?", a: "Under randomised reductions, in the worst case, by Ajtai's 1997 result. That does not make average instances hard." },
      { q: "How accurate is the heuristic in the lab?", a: "Within about 6 percent for the dimensions 8 to 20 tested, on one family of lattices. I did not test other families." },
    ],
    related: ["lll-in-practice-what-reduction-achieves", "exact-search-and-its-exponential-cost", "from-lattices-to-learning-with-errors"],
  },
  {
    slug: "closest-vector-and-babai-decoding",
    title: "Closest vector and Babai decoding: why a good basis is a private key",
    summary: "How rounding and nearest-plane decoding find the lattice point nearest to a noisy target, why they work with a short basis and fail with a long one of the same lattice, and the numbers from the lab.",
    minutes: 8,
    sections: [
      {
        h: "The closest vector problem",
        p: [
          "Given a lattice and a target point that is not on it, the closest vector problem, CVP, asks for the lattice point nearest to the target. It is the decoding problem of lattice cryptography. A ciphertext is a lattice point plus a small error, and decryption removes the error, which means finding the nearest lattice point. If the error is small compared with the spacing of the lattice, the nearest point is the one that was used, and recovering it recovers the message.",
          "Two methods solve this approximately in polynomial time given a basis. Both are usually credited to László Babai's 1986 paper, which I did not open. Regev's lecture notes, which I read, describe the nearest-plane method, credit it to Babai in 1986, and prove that after LLL it is within a factor 2^(n/2) of the closest point in their simplified version. Babai rounding writes the target as a combination of the basis vectors with real coefficients, rounds each coefficient to the nearest whole number, and returns the corresponding lattice point. The nearest-plane method works from the last basis vector to the first, at each step choosing the multiple of the current basis vector that brings the remaining difference closest to the right layer of the lattice.",
        ],
      },
      {
        h: "Why the basis decides",
        p: [
          "Rounding gives the right answer when the error, written in the basis, has every coefficient smaller than one half in size. For a short and nearly perpendicular basis, the coefficients of a small error are small. For a long, nearly parallel basis, the same small error has large coefficients, because a tiny shift in the direction between two almost parallel arrows needs a large multiple of each. Nearest plane works by a similar argument in the orthogonal Gram–Schmidt directions: it is certain to give the right point when the error along each Gram–Schmidt direction is below half the length of that direction. So the quantity that matters is the shortest Gram–Schmidt length of the basis.",
          "The lab computes it. For the good basis, an LLL reduction of a random q-ary lattice with n = 6 and q = 257, half of the shortest Gram–Schmidt length is 1.12. For the bad basis, the same lattice scrambled with 40 random row additions, it is 0.051. So the good basis tolerates errors of size about 1.1 along every direction, and the bad one tolerates about 0.05, a factor of 22 smaller.",
        ],
        table: "cvp",
      },
      {
        h: "Reading the table",
        p: [
          "Each cell is the share of 1,000 random targets decoded exactly. A target is a lattice point with coefficients in −3 to 3 plus Gaussian noise of the given standard deviation in each coordinate. With the good basis, noise of 0.2 gives 100 percent for both methods. At 0.4, rounding gives 96.5 percent and nearest plane 98.7. At 0.6 they give 69.8 and 80.8, at 0.8 they give 40.1 and 47.4, and at 1.0 they give 19.2 and 22.2.",
          "With the bad basis the picture is different: at noise 0.2, rounding gets 0.5 percent and nearest plane 6.3 percent. At 0.4 they get 0.1 and 0.7, and at 1.0, none and 0.1 percent. The lattice and the targets are the same as in the good-basis columns. Only the description changed. I checked the decoding against a NumPy implementation written separately, run on the lab's own two bases with 20,000 targets per cell. It gave 95.6 and 98.5 percent for the good basis at noise 0.4 and 0.2 and 0.9 percent for the bad one. The largest gap from the lab was 1.9 points, at noise 0.6, which is about the sampling error of 1,000 targets.",
        ],
      },
      {
        h: "Nearest plane against rounding",
        list: [
          "Nearest plane does at least as well as rounding in every cell of the table, by 2 to 11 percentage points with the good basis.",
          "Both fail gradually as the noise grows, not at a sharp threshold, because Gaussian noise sometimes exceeds the half-length in some direction even when its typical size is below it.",
          "Neither is optimal. The exact closest vector problem is harder, and the lab does not solve it.",
          "The safe radius is a guarantee for worst-case error directions. Typical Gaussian errors are in every direction at once, and the observed success at sigma = 0.6 on the good basis, with a safe radius of 1.12, is 80.8 percent for nearest plane. Many coordinates need to behave.",
        ],
      },
      {
        h: "Worked example: a dimension-2 picture of the same effect",
        p: [
          "Take the lattice of determinant 10 from the first guide and the target (2.3, 3.7), which is the lattice point (2, 4) plus an error of (0.3, −0.3), a length of 0.42. With the good basis (3, 1), (−1, 3), solving a (3, 1) + b (−1, 3) = (2.3, 3.7) gives a = 1.06 and b = 0.88. These round to 1 and 1, and the lattice point is 1 × (3, 1) + 1 × (−1, 3) = (2, 4), which is correct. With the bad basis (11, 7), (8, 6) of the same lattice, solving a (11, 7) + b (8, 6) = (2.3, 3.7) gives a = −1.58 and b = 2.46. These round to −2 and 2, and the lattice point is −2 × (11, 7) + 2 × (8, 6) = (−6, −2), which is wrong, even though the error was small and the lattice is the same.",
          "I computed these by NumPy after finding that my first hand example, with an error of (0.9, 0.9), did not show the effect: both bases decoded it correctly. That is a useful reminder that a bad basis fails for some errors and not others, and the table's percentages count how many.",
        ],
        callout: "A short basis is a decoding key. The lattice is public in any description, and the ability to remove noise belongs to whoever holds a good description of it.",
      },
      {
        h: "Common mistakes",
        list: [
          "Concluding that the public key leaks the secret because the lattice is the same. It is the basis that is hidden, and finding a good basis is the hard problem.",
          "Taking the safe radius as a sharp threshold. It is a guarantee for the worst case.",
          "Using rounding on a basis that has not been reduced.",
          "Forgetting that the decoding success also depends on the noise distribution, which the lab models as Gaussian.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Closest vector tab, move the noise slider from 0.2 to 1.0", href: "/lattice-problems-lab" },
      { label: "Lab: Closest vector tab, raise the dimension from 2 to 8 and watch the bad basis collapse", href: "/lattice-problems-lab" },
      { label: "Guide: What a lattice is and why bases matter", href: "/lattice-problems-lab#what-lattices-are-and-why-bases-matter" },
    ],
    faq: [
      { q: "What is the closest vector problem?", a: "Given a lattice and a target, find the lattice point nearest to the target. It is the decoding problem behind lattice encryption." },
      { q: "How does Babai rounding work?", a: "It expresses the target in the basis, rounds every coefficient to the nearest whole number, and returns that lattice point." },
      { q: "Why does a bad basis fail?", a: "The same small error has large coefficients in a long, nearly parallel basis, so rounding goes wrong." },
      { q: "Is this how a real scheme decrypts?", a: "It is the intuition. The standards use structured lattices and extra steps, which the lab does not model." },
      { q: "Can a bad basis be repaired?", a: "By lattice reduction, which is fast in low dimension. In high dimension it is the hard problem the schemes rely on." },
    ],
    related: ["what-lattices-are-and-why-bases-matter", "lll-in-practice-what-reduction-achieves", "from-lattices-to-learning-with-errors"],
  },
  {
    slug: "exact-search-and-its-exponential-cost",
    title: "Exact search and its exponential cost: what the node counts do and do not show",
    summary: "How the work of exact shortest-vector enumeration grows with the dimension in the lab, what a straight line on a log scale means, why no extrapolation to cryptographic sizes is made, and how stronger reduction changes the picture.",
    minutes: 7,
    sections: [
      {
        h: "Counting the work",
        p: [
          "Enumeration visits a tree of partial solutions. The top of the tree fixes the last coefficient, the next level fixes the second to last, and so on to the first. A branch is cut as soon as its partial length exceeds the current radius. The number of nodes visited is a machine-independent measure of the work, and it is what the lab reports. I verified that the node counts are consistent between the lab's engine and an independent Python implementation, by checking that both give the same shortest length on all 82 test lattices, though the exact node counts depend on the order of the search and are not claimed to match.",
          "The table shows the average over eight random lattices at each dimension from 4 to 20, with q = 1,000,003. The node count is 7 in dimension 4, 20 in dimension 8, 35 in dimension 12, 214 in dimension 16 and 876 in dimension 20. That is a growth of a factor of 125 over 16 dimensions.",
        ],
        table: "cost",
      },
      {
        h: "What the growth looks like",
        p: [
          "Between dimensions 12 and 20, the count goes from 35 to 876, a factor of 25 over 8 dimensions, or about 2.2 per added two dimensions on average, which is 1.5 per added dimension. The last column of the table shows the step-to-step factors, which are 1.6, 3.4, 1.8, 1.9 and 2.2 across those rows. They are noisy because each row is an average over eight lattices, and a single lattice with an unlucky basis can be much more expensive than another.",
          "A straight line on a log scale, which is what the lab's bar chart approaches, means that the work grows by a roughly constant factor per added dimension, that is, exponentially. The lab shows that this is the trend over 16 dimensions. It does not show that the trend continues. I want to be careful here, because it would be easy to draw a line through these points and extend it to dimension 500, and I did not, for three reasons.",
          "First, practical enumeration uses stronger reduction first, and pruning, which cuts the search tree at a risk of missing the answer, and both change the growth rate. Second, the known bounds are not a single exponential: Nguyen's survey gives 2^O(n²) operations for basic enumeration from an LLL-reduced basis and n^(n/(2e)+o(n)) for Kannan's method, and Gama and Nguyen estimated in 2008 that enumeration solves SVP within an hour up to dimension 60 and would need at least 35,000 years in dimension 100. Third, there are sieving algorithms, starting with Ajtai, Kumar and Sivakumar in 2001, with worst-case cost 2^O(n) and exponential memory. The lab implements none of these.",
        ],
      },
      {
        h: "Why stronger reduction helps",
        p: [
          "Enumeration is cheaper the better the basis it starts from, because a reduced basis has a gentle Gram–Schmidt profile, which makes the tree narrow near the top. LLL gives one level of this. BKZ gives more, by running exact search inside every window of a chosen block size and repeating. The larger the block, the better the basis and the more expensive the preparation. Attackers pick the block size to balance the two costs, and designers pick the dimension and the noise so that the cheapest balance is beyond reach.",
          "In the lab I can show the first half of this trade only. The LLL preparation cost is the swap count, which is 403 for dimension 20, and the search cost is the node count, 876. For a real attack, with block sizes in the tens or hundreds, the preparation is itself an exponential computation, and I cannot reproduce that here.",
        ],
      },
      {
        h: "Worked example: doubling the dimension",
        p: [
          "How much more expensive is dimension 20 than dimension 10 in the table? The node count is 876 against 22, a factor of 40. For the swaps, 403 against 131, a factor of 3. So the search grows much faster than the preparation. Now suppose, purely as an illustration, that nodes grow by a constant factor per dimension of 40^(1/10) = 1.45. Then 100 more dimensions would multiply the work by 1.45 to the 100, which is about 10^16. That number is what a naive extrapolation gives, and it is not a prediction. It shows how quickly a modest factor compounds, and it shows why I do not rely on it: the true cost at that size depends on the algorithms, and real attack estimates use dedicated models.",
        ],
        callout: "The lab shows that exact search gets expensive quickly even at toy sizes. It cannot say how expensive attacks on real parameters are, which is the work of lattice estimators and of cryptanalysts.",
      },
      {
        h: "Reading a single row with care",
        p: [
          "Each row of the table averages eight lattices, and the spread between lattices is large. In dimension 14, the average of 119 nodes hides the fact that some lattices need a handful of nodes and others several hundred, so the jump from 35 nodes at dimension 12 to 119 at dimension 14 is partly the luck of eight draws. Averaging over more lattices would smooth the column. I ran the shortest-length statistics over 300 lattices at dimensions 8 and 12 to check the engine, and I did not repeat the node counts at that scale, so the table's column should be read as a trend with noise.",
          "The lab lets you press the new-lattice button in the reduction tab and watch the node count change from one lattice to the next. That is a quick way to feel the spread, and it is a reminder that the cost of attacking a scheme is a distribution, not a number.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Extrapolating the node counts to cryptographic dimensions.",
          "Comparing node counts between lattice families. They depend on the structure.",
          "Treating the node count as running time. Each node costs a number of operations that grows with the dimension.",
          "Ignoring the preparation cost when comparing methods.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Cost of exact search tab, compare q = 65,537 with q = 1,000,003", href: "/lattice-problems-lab" },
      { label: "Lab: Reduction tab, read the swaps against the nodes", href: "/lattice-problems-lab" },
      { label: "Guide: The shortest vector and the Gaussian heuristic", href: "/lattice-problems-lab#the-shortest-vector-and-the-gaussian-heuristic" },
    ],
    faq: [
      { q: "What is a node in the lab?", a: "One choice of a coefficient in the enumeration, that is, one partial lattice vector that stayed inside the search radius." },
      { q: "Does the count show exponential growth?", a: "Over dimensions 4 to 20 it grows by about a factor of 1.5 per dimension on average, which looks exponential. The lab does not claim the trend continues." },
      { q: "Why not extrapolate?", a: "Real attacks use stronger reduction and different algorithms, so the growth rate at cryptographic sizes is not the lab's." },
      { q: "What is sieving?", a: "A family of algorithms for the shortest vector problem, started by Ajtai, Kumar and Sivakumar in 2001, with cost 2^O(n) and exponential memory. The lab does not implement it." },
      { q: "Do quantum computers change this?", a: "Laarhoven, Mosca and van de Pol used quantum search to speed up sieving, for example from 2^(0.384n) to 2^(0.312n) heuristically. That is still exponential. It says nothing about algorithms nobody has found." },
    ],
    related: ["lll-in-practice-what-reduction-achieves", "the-shortest-vector-and-the-gaussian-heuristic", "from-lattices-to-learning-with-errors"],
  },
  {
    slug: "from-lattices-to-learning-with-errors",
    title: "From lattices to learning with errors, and what the lab cannot say about security",
    summary: "How noisy linear equations become a closest-vector problem in a lattice, why the attacks on them are lattice reduction, which parts of real schemes the lab leaves out, and what is believed and what is proved.",
    minutes: 7,
    sections: [
      {
        h: "Noisy equations are a lattice problem",
        p: [
          "The Post-Quantum Crypto Lab builds a toy encryption from noisy equations b = A s + e modulo q. The link to this lab is that the public numbers define a lattice, and the secret is a closest-vector problem in it. Take the set of all vectors of the form A x modulo q, for whole-number vectors x. Together with the multiples of q in every coordinate, they form a lattice in m dimensions, where m is the number of equations. The vector b is not on this lattice, since the errors push it off, but it is close to the point A s. Finding the nearest lattice point to b recovers A s, and from that, s. So breaking the toy scheme means solving a closest-vector problem in a lattice of dimension m, with the target b and the error as the distance.",
          "The lattice has a very short planted structure: its determinant is large, about q to the power m − n, so the nearest-point distance is small compared with the spacing, and the error e is much shorter than the Gaussian heuristic of this lattice. That gap is what makes the problem solvable at all, in principle, and the cryptographer's job is to choose n, q and the noise so that a lattice algorithm cannot exploit it at reasonable cost.",
        ],
      },
      {
        h: "What a lattice attack looks like",
        p: [
          "Two routes follow directly from the geometry in this lab, and I describe them as that, not as a survey of published attacks, which I did not check. One is to treat the problem directly as closest vector and run reduction plus Babai's method, which is certain to work only if the noise is smaller than half the shortest Gram–Schmidt length of the reduced basis. The lab's Closest vector tab shows this condition in small dimension. The other is to look for an unusually short vector in a lattice that contains the error, which turns the problem into a shortest-vector problem and calls for stronger reduction.",
          "In every case the cost depends on how good a basis the attacker can obtain, which depends on the dimension, on the block size of the reduction, and on the ratio between the noise and the modulus. FIPS 203 puts ML-KEM-512, ML-KEM-768 and ML-KEM-1024 in security categories 1, 3 and 5. I did not open the cost models behind those categories, I did not use any estimating tool, and this page quotes no security level of its own.",
        ],
      },
      {
        h: "What is proved, and what is not",
        list: [
          "Ajtai's paper “Generating hard instances of lattice problems”, listed as STOC 1996, shows that finding short vectors in a certain class of random lattices would give efficient algorithms for worst-case problems, including approximating the shortest vector length. The security argument for the real standards does not follow directly from it.",
          "Regev's paper, presented at QIP 2005 and posted to arXiv in 2024, reduces the worst-case problems GapSVP and SIVP to learning with errors by a quantum reduction, and leaves open whether it can be made classical. It is a reduction, not an attack: it says that if LWE is easy then so are those lattice problems, for a quantum computer.",
          "FIPS 203 states that ML-KEM is believed secure even against adversaries with a quantum computer. Belief is the right word: there is no proof that no efficient algorithm exists.",
          "FIPS 203 relates ML-KEM's security to the Module Learning with Errors problem, a structured form with polynomials in place of numbers. I did not check what worst-case arguments exist for that form, and I make no claim about them.",
        ],
      },
      {
        h: "What the lab leaves out",
        list: [
          "Dimension. The lab goes to 20. Real schemes work with many hundreds.",
          "Strong reduction. BKZ and sieving are the real attack tools and are not implemented.",
          "Structure. The standards use modules of polynomials, which the lab does not model.",
          "The scheme. The lab has lattices and decoding, and not the full encryption or signature built on them.",
          "Quantum attacks. The quantum sieving speedups of Laarhoven, Mosca and van de Pol leave the cost exponential, and they are not in the lab.",
        ],
      },
      {
        h: "Worked example: what the three tabs say together",
        p: [
          "In the lab, a random lattice of dimension 12 with q = 1,000,003 has a shortest vector of length about 3.0, found by enumeration in 35 nodes after LLL. A decoder with a good basis tolerates noise of about 1 per coordinate in the closest-vector tab, in a smaller lattice. A bad basis of the same lattice tolerates a twentieth of that. And the cost of exact search grows by about 1.5 per dimension. Put together, the picture in small dimension is that everything is easy once you have a good basis, and that the work of getting it grows quickly with the dimension.",
          "What the lab cannot do is say how quickly it grows at the sizes that matter, or whether the growth is really as bad for the best algorithms as for the ones shown. A reader who wants the real answer should look for the published analysis of the parameters in the NIST documents and the cryptanalytic literature. The sources list at the end of this page says what I opened and what I used from each.",
        ],
        callout: "The lab shows the geometry that lattice cryptography relies on: a good basis decodes, a bad one does not, and reduction gets expensive. It does not and cannot show that any particular scheme is secure.",
      },
      {
        h: "Common mistakes",
        list: [
          "Treating a result about two or twenty dimensions as evidence about five hundred.",
          "Saying that lattice cryptography is proved secure. It rests on assumptions that have resisted study.",
          "Confusing a reduction from lattice problems to LWE with an attack on LWE.",
          "Forgetting that the real schemes use structured lattices, which have additional assumptions.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Post-Quantum Crypto Lab, the noisy equations behind this", href: "/post-quantum-crypto-lab" },
      { label: "Lab: Closest vector tab, find the noise a good basis tolerates", href: "/lattice-problems-lab" },
      { label: "Dictionary: lattice-based cryptography", href: "/dictionary/lattice-based-cryptography" },
    ],
    faq: [
      { q: "How is LWE a lattice problem?", a: "The vectors A x modulo q form a lattice, and the noisy right-hand side is a point near it. Recovering the secret is finding the nearest lattice point." },
      { q: "Is lattice cryptography proved secure?", a: "No. It rests on assumptions about the hardness of lattice problems, with worst-case to average-case links from Ajtai and a quantum worst-case reduction from Regev." },
      { q: "Can quantum computers solve lattice problems?", a: "No efficient quantum algorithm is known, and FIPS 203 calls ML-KEM believed secure against quantum adversaries. Quantum search speeds up sieving but leaves it exponential. That is not a proof of hardness." },
      { q: "What do real attacks use?", a: "BKZ reduction, sieving and enumeration, with careful cost models. The lab implements LLL and plain enumeration only." },
      { q: "Why does structure matter?", a: "Real schemes use polynomials for speed and size, and the extra structure could in principle help an attacker, so its security needs separate study." },
    ],
    related: ["lll-in-practice-what-reduction-achieves", "closest-vector-and-babai-decoding", "reproduce-the-lattice-lab-in-python"],
  },
  {
    slug: "reproduce-the-lattice-lab-in-python",
    title: "Reproduce the lattice lab in Python with NumPy",
    summary: "A script that builds the same kind of q-ary lattices, reduces them with LLL, finds the exact shortest vector by enumeration, compares with the Gaussian heuristic and runs Babai rounding on a good and a scrambled basis, with its real output.",
    minutes: 7,
    sections: [
      {
        h: "Why a second implementation",
        p: [
          "The lab's reduction, enumeration and decoding are written in TypeScript with ordinary floating-point numbers. LLL in floating point can go wrong when numbers get large, and a bug in enumeration could silently miss the shortest vector. So I checked the engine in two ways. The first was an exact check: for 50 lattices of dimensions 3 to 12, I took the lab's LLL output and checked in Python with exact fractions that it is a basis of the same lattice, by solving for the change of basis and finding whole numbers with determinant plus or minus one, that it is size-reduced, that it satisfies the Lovász condition with delta = 0.99, and that the shortest vector length from the lab's enumeration equals the one from an independent enumeration. All 50 passed. The next section of this page has that check. The second check is the script below, which uses NumPy floats and an independent implementation of every step.",
          "The script cannot match the lab number for number, because the random lattices differ. What can be compared is averages over many lattices, and the average for a single dimension has a sampling error that I give below.",
        ],
      },
      {
        h: "The script",
        code: [{ title: "lattice_lab.py (NumPy only)", code: DEMO, note: "Run for this review on 15 December 2026." }],
      },
      {
        h: "Output from one run",
        p: [
          "This is the output when the script was run for this guide, with the fixed seed in the first line. I reran it on 15 December 2026 and got the same numbers digit for digit. It took about four seconds.",
        ],
        code: [{ title: "Output", code: OUT }],
      },
      {
        h: "How to read it",
        list: [
          "For dimension 8, the mean length after LLL was 4.71, the mean exact shortest length 4.70, and the Gaussian heuristic 4.72. Over 300 lattices the lab's engine gives 4.76 and 4.76. The two agree, and so does the heuristic, within the standard error of about 0.12 for a mean of 30 lattices.",
          "For dimension 12, the script gives 3.26 and 3.22 against a heuristic of 3.09, and the engine over 300 lattices gives 3.11 and 3.09. The difference of 0.13 in the exact shortest length is about two standard errors of the script's mean, which is 0.06 for 30 lattices. A longer Python run of 150 lattices with seed 5 gave a mean shortest length of 3.11 with a standard error of 0.028, against 3.09 from the engine, so the gap was chance.",
          "The lab's table shows 5.0 and 3.0 for the same dimensions. That table averages only eight lattices, with a standard error of about 0.24 and 0.11, so it is also consistent with the larger runs.",
          "Babai rounding at noise 0.4 decoded 96.4 percent of targets with the reduced basis and 1.4 percent with the scrambled one. The lab's table gives 96.5 and 0.1 for rounding on a lattice with q = 257 and n = 6, with a different random scrambling. The half-shortest Gram–Schmidt lengths are 1.00 and 0.051 in the script and 1.12 and 0.051 in the lab.",
        ],
      },
      {
        h: "The one number that differs",
        p: [
          "The scrambled-basis rate is 1.4 percent in the script and 0.1 percent in the lab at noise 0.4. This is not an inconsistency, since a scrambled basis is a random choice, and its quality depends on the particular row additions. The lab scrambles with 40 additions using one seed. The script uses 40 additions with another. Both bases have a shortest Gram–Schmidt half-length of about 0.05, and a bad basis with a slightly different skew gives a different, small success rate. The honest summary is that a bad basis decodes between zero and a few percent of the targets at this noise, and that the reduced basis decodes 96 to 99 percent.",
          "I mention it because averaging over random choices hides variation, and a table with one scrambled basis shows only one draw. The lab lets you press the new-lattice button to see others.",
        ],
      },
      {
        h: "What each part does",
        p: [
          "The function gso computes the Gram–Schmidt vectors and the coefficients that LLL and enumeration need. The function lll follows the textbook algorithm: size-reduce vector k against the earlier ones, test the Lovász condition, and either move on or swap and step back. The function shortest enumerates coefficient vectors from the last to the first inside a ball whose radius starts at the shortest basis vector and shrinks, with the bound at each level taken from the Gram–Schmidt lengths. The function gh evaluates the Gaussian heuristic with the unit-ball volume from the gamma function.",
          "The last block builds the good basis by LLL and the bad one by 40 random row additions, and measures how often rounding the coefficients of the noisy target recovers the lattice point exactly.",
        ],
      },
      {
        h: "Worked example: how many lattices are enough",
        p: [
          "The shortest length in dimension 12 has a standard deviation of about 0.32 from lattice to lattice. A mean over 30 lattices has a standard error of 0.32 divided by the square root of 30, which is 0.058. A mean over 300 has 0.018. To tell the lab's value of 3.09 apart from the Gaussian heuristic of 3.09 would be pointless, and to tell it apart from a value 0.1 away needs a standard error well below 0.05, so at least 50 lattices. This is a general rule for every comparison in these guides: decide the difference that matters, then pick the number of repetitions that makes the standard error a few times smaller.",
        ],
      },
      {
        h: "Limits and common mistakes",
        list: [
          "Comparing a single lattice with the lab. Only averages over many lattices are comparable.",
          "Running the floating-point LLL on bases with enormous numbers. It is safe at the sizes here.",
          "Reading agreement as a statement about security. It shows that the lab's code does what it says. The lattices are far smaller than real ones.",
          "Forgetting the sampling error of a mean over 30 lattices, which is the main source of the differences above.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: compare with the Reduction tab at dimensions 8 and 12", href: "/lattice-problems-lab" },
      { label: "Lab: compare with the Closest vector tab at noise 0.4", href: "/lattice-problems-lab" },
      { label: "Guide: LLL in practice", href: "/lattice-problems-lab#lll-in-practice-what-reduction-achieves" },
    ],
    faq: [
      { q: "Do I need a lattice library?", a: "No. The script uses NumPy and the standard library only." },
      { q: "How long does it take?", a: "About four seconds on the machine used for this review." },
      { q: "Will I get the same numbers?", a: "Only with the same library versions and seed. Different seeds give different lattices, and the means differ by their sampling error." },
      { q: "Why does the exact check use fractions?", a: "Floating point can hide errors in the reduction conditions. Exact fractions give a firm yes or no." },
      { q: "Can I use this to attack a real scheme?", a: "No. The dimensions are tiny and the algorithms are the simplest ones." },
    ],
    related: ["lll-in-practice-what-reduction-achieves", "closest-vector-and-babai-decoding", "from-lattices-to-learning-with-errors"],
  },
  {
    slug: "check-the-lattice-lab",
    title: "Check the lattice lab: three Python scripts and their real output",
    summary: "Three independent checks of the lab's engine, written separately in Python: exact two-dimensional reduction against brute force, an exact-fraction audit of LLL and enumeration on 50 lattices, and Babai decoding on the lab's own bases with 20,000 targets per cell. Code and output as run on 15 December 2026.",
    minutes: 9,
    sections: [
      {
        h: "What is being checked, and how",
        p: [
          "The lab computes everything in TypeScript with ordinary floating-point numbers. Floating point is fine for the sizes shown, but it can hide mistakes, and a bug in enumeration would silently report a vector that is not the shortest. So this guide checks the engine from outside. Each script below was written separately from the lab's code. Where a script needs the lab's own lattices, I exported them from the lab's functions with a short Node script that transpiles lib/quantum/lattice.ts and writes the bases to a JSON file, and the Python reads that file. Nothing in the Python calls the lab's code.",
          "There are three checks. The first covers two dimensions, where everything can be done in exact integers and compared with a brute-force search. The second audits LLL and enumeration on 50 lattices with exact fractions. The third reruns the closest-vector table on the lab's own good and bad bases with twenty times as many targets. Every number quoted in the other guides that comes from the engine is either printed by these scripts or by the Node script that prints the tables, and the output below is what came out when I ran them.",
        ],
      },
      {
        h: "Check 1: two-dimensional reduction in exact integers",
        p: [
          "The script reduces each of the eight bases used in these guides with its own Lagrange reduction in Python integers, counts the operations the way the lab does (each swap and each subtraction is one operation), and then searches every coefficient pair from −30 to 30 for a shorter vector. It also searches all bases with entries from 0 to N and determinant plus or minus 1 for the one that needs the most operations, and it runs the Fibonacci family up to entries near 100 million.",
        ],
        code: [
          { title: "check_2d.py", code: CHECK_2D, note: "Python 3 standard library only." },
          { title: "Output", code: CHECK_2D_OUT },
        ],
      },
      {
        h: "What check 1 shows",
        list: [
          "The operation counts and the reduced bases match the lab's table for all six table rows and for the two extra bases, (11, 7), (8, 6) and (5, 3), (8, 5).",
          "In every case the first reduced vector is as short as anything the brute-force search finds, so the lab's shortest-vector column is right.",
          "The cosine of the angle between the reduced vectors is at most 0.091, well inside the one half that the stopping rule guarantees.",
          "Fibonacci bases are not the slowest. With entries up to 40, the slowest basis needs 10 operations, against 9 for the Fibonacci basis (34, 21), (55, 34). I had expected Fibonacci to be the worst case, and the search corrected that.",
          "The count grows with the logarithm of the entries: 39 operations for entries near 100 million.",
        ],
      },
      {
        h: "Check 2: LLL and enumeration with exact fractions",
        p: [
          "For each of 50 lattices, five in every dimension from 3 to 12 with q = 1,000,003, the script takes the lab's input basis and its LLL output and checks four things with Python's Fraction type, so there is no rounding at all. It solves for the matrix U that turns the input into the output and checks that every entry is a whole number and that the determinant of U is plus or minus 1, which is exactly the condition for the two bases to generate the same lattice. It recomputes the Gram–Schmidt coefficients and checks that all are at most one half in size. It checks the Lovász condition with delta = 0.99. And it runs its own enumeration and compares the shortest squared length, a whole number, with the lab's.",
          "It then does the same enumeration comparison for the 32 lattices of dimensions 14 to 20 behind the reduction table, and prints the ratio between LLL's first vector and the shortest, along with the size of the worst-case LLL bounds for comparison.",
        ],
        code: [
          { title: "check_lll.py", code: CHECK_LLL, note: "Reads a JSON file that a Node script wrote from the lab's own qaryLattice, lll and enumerateSvp functions." },
          { title: "Output", code: CHECK_LLL_OUT },
        ],
      },
      {
        h: "What check 2 shows",
        list: [
          "All 50 LLL outputs are bases of the same lattice, size-reduced and satisfying the Lovász condition, with exact arithmetic. The largest Gram–Schmidt coefficient is exactly 0.5, which is allowed.",
          "The lab's enumeration and the independent one agree on the shortest length for all 82 lattices.",
          "LLL's first vector was already the shortest in 48 of the 50 small lattices. The two misses were in dimensions 8 and 9, so it is not true that LLL is exact below dimension 12, a claim an earlier draft of these guides made.",
          "At dimension 20, LLL found the shortest vector in 4 of 8 lattices, and was on average 6.5 percent longer, 18 percent in the worst case.",
          "The proved bound for the lab's delta = 0.99 allows a factor of 4.18 over determinant^(1/n) at dimension 20, and Gama and Nguyen's measured 1.0219^n gives 1.54. The lab is far inside both, because its dimensions are small.",
        ],
      },
      {
        h: "Check 3: Babai decoding on the lab's own bases",
        p: [
          "The closest-vector table in the lab uses 1,000 targets per cell. This script takes the lab's own good basis (the LLL reduction of the lattice with n = 6, q = 257 and seed 3) and its bad basis (the same lattice after 40 random row additions), checks that they generate the same lattice, and runs its own rounding and nearest-plane decoders on 20,000 targets per cell with its own random noise. It also reproduces the two-dimensional worked example from the closest-vector guide.",
        ],
        code: [
          { title: "check_cvp.py", code: CHECK_CVP, note: "Reads the two bases from a JSON file written by the lab's own functions." },
          { title: "Output", code: CHECK_CVP_OUT },
        ],
      },
      {
        h: "What check 3 shows",
        list: [
          "The two bases have the same determinant, 257, and the change of basis is whole-numbered, so they are one lattice.",
          "Half the shortest Gram–Schmidt length is 1.118 for the good basis and 0.051 for the bad one, matching the lab.",
          "The success rates agree with the lab's table within sampling error. The largest gap is 1.9 points, nearest plane at noise 0.6, 80.8 in the lab against 78.9 here. With 1,000 targets the lab's cells have a standard error of about 1.3 points there.",
          "In two dimensions, the target (2.3, 3.7) decodes to (2, 4) with the good basis and to (−6, −2) with the bad one, as the worked example says.",
        ],
      },
      {
        h: "Worked example: reading one failed check",
        p: [
          "Suppose the exact check had printed FAIL for one lattice with the third field False. That field is size reduction, so some Gram–Schmidt coefficient would be larger than one half. In floating point, a value of 0.5000000001 can appear where the exact value is 0.5, and a check in floats would then flag a correct basis. That is why the audit uses fractions. The opposite error is worse: a float check that passes a basis whose exact coefficient is 0.51. The exact audit cannot be fooled either way, and it printed 50 passes and no failures.",
          "The same logic applies to enumeration. The script compares integer squared lengths, so equal means equal. If the two enumerations had differed by one unit, one of them would have missed a vector, and there would be no rounding to blame.",
        ],
        callout: "These checks show that the engine computes what it says. They say nothing about how hard lattice problems are at cryptographic sizes, which no experiment at dimension 20 can show.",
      },
      {
        h: "Limits of the checks",
        list: [
          "They test the lattices the lab uses, q-ary lattices with one large modulus. Other families were not tested.",
          "The node counts of the two enumerations are not compared, because they depend on the search order. Only the answers are.",
          "The decoding check uses one good and one bad basis. Another scrambling gives a different, small success rate for the bad basis.",
          "Nothing here checks the lab's drawing code, only its numbers.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Reduction tab, compare dimensions 8 and 20 with check 2", href: "/lattice-problems-lab" },
      { label: "Lab: Closest vector tab, compare noise 0.6 with check 3", href: "/lattice-problems-lab" },
      { label: "Guide: Reproduce the lattice lab in Python", href: "/lattice-problems-lab#reproduce-the-lattice-lab-in-python" },
    ],
    faq: [
      { q: "Why use fractions for the LLL check?", a: "Because the conditions involve comparisons like at most one half, and floating point can tip a correct value over or a wrong one under. Fractions give a firm answer." },
      { q: "Did every check pass?", a: "Yes: 50 of 50 exact LLL audits, 82 of 82 enumeration comparisons, and decoding rates within sampling error of the lab." },
      { q: "What did the checks change?", a: "They showed that Fibonacci bases are not the slowest for two-dimensional reduction, and that LLL missed the shortest vector in dimensions 8 and 9 on two lattices, and both points were corrected in the guides." },
      { q: "Do I need special libraries?", a: "Checks 1 and 2 need only the Python standard library. Check 3 needs NumPy." },
      { q: "Can these scripts show a scheme is secure?", a: "No. They only check that the lab's code does what it says at small sizes." },
    ],
    related: ["reproduce-the-lattice-lab-in-python", "lll-in-practice-what-reduction-achieves", "closest-vector-and-babai-decoding"],
  },
  {
    slug: "what-the-papers-say-about-lattice-problems",
    title: "What the papers say about lattice problems, and what each one is used for here",
    summary: "The twelve sources behind these guides, read for this review: what each one establishes about reduction, shortest and closest vectors, hardness and the standards, and which of them were opened in full and which only as an abstract.",
    minutes: 9,
    sections: [
      {
        h: "How to read this guide",
        p: [
          "Lattice cryptography sits on a few results that are quoted far more often than they are read. In this guide I go through the sources I opened for this review and say what each one actually states, in my own words. Some I read in full or in large part, some only as an abstract on the publisher's or the author's page, and one, Babai's 1986 paper, I did not open at all. The sources list at the end of the page says which is which. Where a statement depends on an abstract only, I keep it to what the abstract says.",
        ],
      },
      {
        h: "Reduction: from Lagrange to LLL to BKZ",
        p: [
          "In two dimensions the problem is solved. Nguyen's survey credits two-dimensional reduction to Lagrange, says the usual attribution to Gauss is incorrect, and states that Lagrange's algorithm solves the rank-two reduction problem with cost quadratic in the bit length of the input. The lab's two-dimensional tab is that algorithm.",
          "In any dimension, the 1982 paper of A. K. Lenstra, H. W. Lenstra and L. Lovász introduced what is now called LLL, as one step of a polynomial-time algorithm for factoring polynomials with rational coefficients. The paper defines a reduced basis by two conditions, size reduction and a condition with the constant 3/4, and proves that the first vector of a reduced basis is at most 2^((n−1)/2) times as long as any nonzero lattice vector and at most 2^((n−1)/4) times the determinant^(1/n). It counts O(n⁴ log B) arithmetic operations for integer bases whose squared lengths are at most B.",
          "The guarantee is weak and the practice is much better. Gama and Nguyen ran extensive experiments in 2008 and measured the root Hermite factor, the per-dimension growth of the first vector over the determinant^(1/n), at about 1.0219 for LLL on random lattices. The proved worst case as the parameter approaches 1 is about 1.0754. Stronger reduction does better: Schnorr and Euchner gave a practical blockwise Korkine–Zolotarev (BKZ) algorithm and an LLL variant with deep insertions in 1991, and Gama and Nguyen measured about 1.0128 for BKZ with block size 20 and 1.0109 with block size 28. Their conclusion was that a root Hermite factor near 1.01 is reachable in high dimension and that 1.005 in dimension 500 looks out of reach.",
        ],
      },
      {
        h: "Exact search: enumeration and sieving",
        p: [
          "To find the exact shortest vector, the lab uses enumeration. Nguyen's survey gives its cost as 2^O(n²) operations from an LLL-reduced basis, and n^(n/(2e)+o(n)) for Kannan's method with stronger preparation. Gama and Nguyen's 2008 estimates were that enumeration solves SVP within an hour up to dimension 60 and would need at least 35,000 years in dimension 100. Those are 2008 figures for 2008 hardware and software, and I did not look for newer records.",
          "Sieving is the other family. The survey dates it to the 2001 algorithm of Ajtai, Kumar and Sivakumar, with worst-case cost 2^O(n), and also mentions faster heuristic variants. Laarhoven, Mosca and van de Pol applied quantum search to sieves in 2013 and reported, for example, a heuristic quantum time of 2^(0.312n) against a classical 2^(0.384n) for one method. The speedup changes the constant in the exponent, not the fact that the cost is exponential.",
        ],
      },
      {
        h: "Closest vectors: Babai's methods",
        p: [
          "Regev's lecture notes describe the nearest-plane algorithm, credit it to Babai in 1986, and prove that after LLL it finds a lattice point within a factor 2^(n/2) of the closest in their simplified version. The rounding method in the lab is usually credited to the same paper. I did not open Babai's paper, so for rounding I rely only on what the lab and the checks show: it works with a good basis and fails with a bad one of the same lattice.",
        ],
      },
      {
        h: "Hardness: what is proved",
        list: [
          "Ajtai's 1997 report shows that finding a shortest vector in the Euclidean norm is NP-hard for randomised reductions, and that finding one within a factor 1 + 2^(−n^c) is too.",
          "Micciancio's 2001 paper shows that approximating the shortest vector within any constant factor below √2 is hard under randomised reductions.",
          "Nguyen's survey adds that NP-hardness under deterministic reductions is still open.",
          "These are worst-case statements. They say that some lattices are hard, not that the lattices a scheme uses are.",
        ],
      },
      {
        h: "From worst case to cryptography",
        p: [
          "Two results connect worst-case hardness to random instances. Ajtai's paper “Generating hard instances of lattice problems”, listed as STOC 1996, builds a random class of lattices that can be generated together with a short vector, and shows that finding short vectors in them efficiently would give efficient probabilistic algorithms for worst-case problems, including approximating the shortest vector length. Regev's paper, presented at QIP 2005 and on arXiv since 2024, reduces the worst-case problems GapSVP and SIVP to learning with errors by a quantum reduction, and builds a public-key scheme on it with a public key of about Õ(n²) bits against Õ(n⁴) for earlier lattice schemes. Whether the reduction can be made classical was left open in the abstract.",
          "The standard is a step further. FIPS 203, published on 13 August 2024, specifies ML-KEM with parameter sets ML-KEM-512, ML-KEM-768 and ML-KEM-1024 in security categories 1, 3 and 5, relates its security to the Module Learning with Errors problem, and states that it is believed secure even against adversaries with a quantum computer. I did not open the cost models behind the categories, and I did not check which worst-case arguments carry over to the module form.",
        ],
        callout: "The chain is: worst-case hardness results, reductions to random instances, a structured problem in the standard, and cost estimates for the best attacks. The lab touches only the geometry at the bottom of the chain.",
      },
      {
        h: "Worked example: checking one popular sentence",
        p: [
          "A sentence that appears in many explainers is “LLL finds vectors within a factor of about 1.02 to the n of the shortest.” Against the sources, it needs two corrections. Gama and Nguyen's 1.0219 is a root Hermite factor, a comparison with the determinant^(1/n), not with the shortest vector. And it is a measurement on random lattices, while the guarantee proved in the 1982 paper is 2^((n−1)/2) against the shortest. A careful version is: “on random lattices in high dimension, LLL's first vector was measured at about 1.0219^n times the determinant^(1/n) (Gama and Nguyen, 2008), and the proved worst case is much larger.”",
          "The lab cannot test the 1.0219 figure. At dimension 20 its root Hermite factors range from 0.91 to 1.01, because in such small lattices the shortest vector is itself shorter than the determinant^(1/n), and the measured value is meaningful only in high dimension.",
        ],
      },
      {
        h: "What I did not find or did not open",
        list: [
          "Babai's 1986 paper, cited through Regev's lecture notes only.",
          "The journal versions of Schnorr and Euchner (Mathematical Programming, 1994) and of Regev's paper.",
          "Any lattice estimator or the cost models behind the FIPS 203 security categories.",
          "Results on the hardness of the module and ring forms of learning with errors.",
          "Records for enumeration and sieving after 2013.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Reduction tab, compare LLL with the exact shortest vector", href: "/lattice-problems-lab" },
      { label: "Lab: Post-Quantum Crypto Lab, learning with errors in miniature", href: "/post-quantum-crypto-lab" },
      { label: "Dictionary: post-quantum cryptography", href: "/dictionary/post-quantum-cryptography" },
    ],
    faq: [
      { q: "Who invented two-dimensional lattice reduction?", a: "Nguyen's survey credits Lagrange and calls the common attribution to Gauss incorrect." },
      { q: "What does the LLL paper prove about the first vector?", a: "That it is at most 2^((n−1)/2) times as long as any nonzero lattice vector, with the paper's constant 3/4." },
      { q: "How good is LLL in practice?", a: "Gama and Nguyen measured a root Hermite factor of about 1.0219 on random lattices in high dimension, much better than the proved bound." },
      { q: "Is the shortest vector problem NP-hard?", a: "Under randomised reductions, by Ajtai's 1997 result, and approximating it within constants below √2 too, by Micciancio's 2001 result." },
      { q: "What problem is ML-KEM based on?", a: "FIPS 203 relates its security to the Module Learning with Errors problem." },
    ],
    related: ["lll-in-practice-what-reduction-achieves", "the-shortest-vector-and-the-gaussian-heuristic", "from-lattices-to-learning-with-errors"],
  },
];
