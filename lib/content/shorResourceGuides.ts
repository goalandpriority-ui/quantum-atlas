import type { Reference } from "@/lib/content/gatesGuide";

export const SHOR_REVIEWED = "14 December 2026";

export type ShSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  code?: { title: string; code: string; note?: string }[];
  table?: "period" | "bases" | "scaling" | "sweep";
};

export type ShGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: ShSection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: Reference[] = [
  { label: "P. W. Shor, “Polynomial-time algorithms for prime factorization and discrete logarithms on a quantum computer”, arXiv:quant-ph/9508027 (submitted 31 August 1995), published by SIAM, DOI 10.1137/S0097539795293172", url: "https://arxiv.org/abs/quant-ph/9508027", note: "Used for the factoring procedure: q a power of 2 with n² ≤ q < 2n², the continued fraction expansion of c/q that finds d/r, the statement that at most one fraction with denominator below n lies within 1/2q, the bound that a random x gives a factor with probability at least 1 − 1/2^(k−1) for k distinct odd prime factors, the running time of the number field sieve, and the note that a preliminary version appeared at the 1994 Symposium on Foundations of Computer Science." },
  { label: "S. Beauregard, “Circuit for Shor's algorithm using 2n+3 qubits”, arXiv:quant-ph/0205095 (submitted 15 May 2002)", url: "https://arxiv.org/abs/quant-ph/0205095v2", note: "Used for the circuit with 2n + 3 qubits and O(n³ lg n) gates, the statement that one controlling qubit is enough because the inverse Fourier transform can be applied semiclassically, and its accounting of the ancillary qubits." },
  { label: "R. B. Griffiths and C.-S. Niu, “Semiclassical Fourier transform for quantum computation”, arXiv:quant-ph/9511007 (submitted 7 November 1995), Physical Review Letters 76, 3228", url: "https://arxiv.org/abs/quant-ph/9511007", note: "Used for the result that the Fourier transform before the final measurement can be done by measuring one qubit at a time and using each result to set how the next qubit is measured, which replaces the two-qubit gates with one-qubit gates controlled by classical signals." },
  { label: "C. Gidney and M. Ekerå, “How to factor 2048 bit RSA integers in 8 hours using 20 million noisy qubits”, arXiv:1905.09749 (submitted 23 May 2019), Quantum 5, 433 (2021)", url: "https://arxiv.org/abs/1905.09749", note: "Used for the abstract circuit counts 3n + 0.002 n lg n logical qubits and 0.3 n³ + 0.0005 n³ lg n Toffolis, the assumptions of a 10⁻³ physical gate error rate, a 1 microsecond surface code cycle, a 10 microsecond reaction time and a nearest-neighbour grid, the patch size 2(d + 1)² and threshold of about 1 percent, the code distance of 27 for 2,048 bits, the table entry of about 20 million qubits and 5.1 hours per run with a 31 percent chance of a retry, windowed arithmetic with small table lookups, and the claim of a hundredfold lower space-time volume than earlier estimates." },
  { label: "C. Gidney, “How to factor 2048 bit RSA integers with less than a million noisy qubits”, arXiv:2505.15917 (submitted 21 May 2025)", url: "https://arxiv.org/abs/2505.15917", note: "Used for the result of fewer than a million noisy qubits and less than a week, the three techniques that give it (approximate residue arithmetic, yoked surface codes for idle logical qubits and magic state cultivation), the Toffoli count more than 100 times lower than a 2024 design, and the fact that it keeps the 2019 hardware assumptions." },
  { label: "A. G. Fowler, M. Mariantoni, J. M. Martinis and A. N. Cleland, “Surface codes: Towards practical large-scale quantum computation”, arXiv:1208.0928, Physical Review A (2012)", url: "https://arxiv.org/pdf/1208.0928", note: "Used for the fitted formula P_L ≈ 0.03 (p/p_th)^((d+1)/2) with p_th = 0.57 percent, the (2d − 1)² qubits of a patch, and the estimate for a 2,000-bit number of about 4,000 logical qubits, about a billion physical qubits including state production, and about a day of running time." },
  { label: "C. Jones, “Novel constructions for the fault-tolerant Toffoli gate”, arXiv:1212.5069", url: "https://ar5iv.arxiv.org/html/1212.5069", note: "Used for the Toffoli gate built from four T gates plus Clifford operations, against seven T gates in the textbook circuit." },
  { label: "R. Acharya and co-workers, “Quantum error correction below the surface code threshold”, arXiv:2408.13687 (submitted 24 August 2024)", url: "https://arxiv.org/abs/2408.13687", note: "Used for the 101-qubit distance-7 surface code memory with 0.143 percent error per cycle, the suppression factor of 2.14 for each increase of the distance by two, and the cycle time of 1.1 microseconds." },
  { label: "L. M. K. Vandersypen, M. Steffen, G. Breyta, C. S. Yannoni, M. H. Sherwood and I. L. Chuang, “Experimental realization of Shor's quantum factoring algorithm using nuclear magnetic resonance”, arXiv:quant-ph/0112176 (submitted 30 December 2001)", url: "https://arxiv.org/abs/quant-ph/0112176", note: "Used for the factoring of 15 into 3 and 5 with seven nuclear spins in one molecule, controlled by room-temperature liquid-state nuclear magnetic resonance." },
  { label: "E. Martín-López and co-workers, “Experimental realisation of Shor's quantum factoring algorithm using qubit recycling”, arXiv:1111.4147, Nature Photonics 6, 773–776 (2012)", url: "https://www.arxiv.org/abs/1111.4147", note: "Used for the photonic factoring of 21, described by the authors as a two-photon compiled algorithm, with one control qubit used repeatedly." },
  { label: "J. A. Smolin, G. Smith and A. Vargo, “Pretending to factor large numbers on a quantum computer”, arXiv:1301.7007 (submitted 29 January 2013)", url: "https://arxiv.org/abs/1301.7007", note: "Used for the point that a compiled version of Shor's algorithm can factor any product of two distinct odd primes with two coherent qubits, so the difficulty of a demonstration depends on the length of the period found and not on the size of the number." },
];

const DEMO = `import math
from math import gcd
from fractions import Fraction
import numpy as np

def order(a, n):
    x, r = a % n, 1
    while x != 1:
        x = x * a % n; r += 1
    return r

# 1. the classical half: which bases give a factor, with the true period
def try_base(n, a):
    r = order(a, n)
    if r % 2: return False
    h = pow(a, r // 2, n)
    if h == n - 1: return False
    return 1 < gcd(h - 1, n) < n or 1 < gcd(h + 1, n) < n
for n in (15, 21, 35, 77, 143):
    cop = [a for a in range(2, n) if gcd(a, n) == 1]
    good = sum(try_base(n, a) for a in cop)
    print("N=%3d: %3d coprime bases, %3d give a factor (%.1f%%)" % (n, len(cop), good, 100 * good / len(cop)))

# 2. the quantum half, simulated exactly: distribution of the register after the Fourier transform
def distribution(n, a, m):
    Q = 1 << m
    f = np.array([pow(a, x, n) for x in range(Q)])
    P = np.zeros(Q)
    for b in set(f.tolist()):                      # one term per possible value of the second register
        ind = (f == b).astype(float)
        P += np.abs(np.fft.fft(ind)) ** 2 / Q ** 2
    return P

def recover(y, Q, n, a):                           # continued fractions, smallest denominator q with a^q = 1
    if y == 0: return 0
    num, den, h0, h1, k0, k1 = y, Q, 0, 1, 1, 0
    while den:
        t = num // den
        h0, h1 = h1, t * h1 + h0; k0, k1 = k1, t * k1 + k0
        num, den = den, num - t * den
        if k1 > n: break
        if pow(a, k1, n) == 1: return k1
    return 0

for n, a, m in ((15, 7, 8), (21, 2, 10), (35, 2, 12), (21, 2, 6)):
    Q = 1 << m; P = distribution(n, a, m); r = order(a, n)
    byq = {}
    for y in range(Q):
        q = recover(y, Q, n, a); byq[q] = byq.get(q, 0) + P[y]
    print("N=%d a=%d m=%2d r=%2d: total prob %.6f, one run gives r %.4f, no result %.4f" % (n, a, m, r, P.sum(), byq.get(r, 0), byq.get(0, 0)))

# 3. a toy resource model: surface code distance chosen so that the whole run fails with probability <= 10%
def estimate(n, p, cycle_us=1.0, per_bit=3, coef=0.3, budget=0.1, overhead=0.25):
    L = math.ceil(per_bit * n); T = coef * n ** 3; d = 3
    while L * T * d * 0.1 * (p / 0.01) ** ((d + 1) / 2) > budget: d += 2
    phys = math.ceil(L * 2 * (d + 1) ** 2 * (1 + overhead))
    return L, T, d, phys, T * d * cycle_us / 1e6
for n in (1024, 2048, 4096):
    L, T, d, phys, s = estimate(n, 1e-3)
    print("n=%4d p=1e-3: %5d logical, 2^%.1f Toffoli, d=%d, %.1f million physical, %.1f hours" % (n, L, math.log2(T), d, phys / 1e6, s / 3600))
for p in (3e-3, 1e-3, 3e-4, 1e-4):
    L, T, d, phys, s = estimate(2048, p)
    print("n=2048 p=%.0e: d=%2d, %5.1f million physical, %5.1f hours" % (p, d, phys / 1e6, s / 3600))`;

const CHECK1 = `# Check 1: order finding built gate by gate in Qiskit, compared with the closed formula.
import math
import numpy as np
from qiskit import QuantumCircuit
from qiskit.circuit.library import QFTGate, UnitaryGate
from qiskit.quantum_info import Statevector

def order(a, n):
    x, r = a % n, 1
    while x != 1:
        x, r = x * a % n, r + 1
    return r

def mult_gate(c, n, w):
    # permutation |y> -> |c*y mod n> for y < n, identity for y >= n
    dim = 2 ** w
    U = np.zeros((dim, dim))
    for y in range(dim):
        U[(c * y) % n if y < n else y, y] = 1
    return UnitaryGate(U, label=f"x{c}")

def circuit_dist(n, a, m):
    w = math.ceil(math.log2(n))
    qc = QuantumCircuit(m + w)
    qc.x(m)                                  # work register starts at 1
    qc.h(range(m))
    for k in range(m):                       # controlled multiplication by a^(2^k) mod n
        qc.append(mult_gate(pow(a, 2 ** k, n), n, w).control(1), [k] + list(range(m, m + w)))
    qc.append(QFTGate(m).inverse(), range(m))
    probs = Statevector(qc).probabilities(list(range(m)))   # little-endian: index = measured y
    return probs, qc

def formula_dist(n, a, m):
    Q, r = 2 ** m, order(a, n)
    P = np.zeros(Q)
    for y in range(Q):
        s = math.sin(math.pi * r * y / Q)
        tot = 0.0
        for x0 in range(r):
            J = (Q - 1 - x0) // r + 1
            tot += J * J if abs(s) < 1e-12 else (math.sin(math.pi * J * r * y / Q) / s) ** 2
        P[y] = tot / Q ** 2
    return P

for n, a, m in ((15, 7, 4), (15, 2, 6), (21, 2, 6), (21, 2, 7), (35, 2, 7)):
    pc, qc = circuit_dist(n, a, m)
    pf = formula_dist(n, a, m)
    top = np.argsort(-pc)[:4]
    print(f"N={n} a={a} m={m} r={order(a, n)} qubits={qc.num_qubits}: max gap {np.abs(pc - pf).max():.1e}, "
          f"sum {pc.sum():.6f}, top y " + ", ".join(f"{y}:{pc[y]:.4f}" for y in sorted(top)))`;

const CHECK2 = `# Check 2: Shor's bound on the chance that a random base works, 1 - 1/2^(k-1).
from math import gcd

def order(a, n):
    x, r = a % n, 1
    while x != 1:
        x, r = x * a % n, r + 1
    return r

def odd_prime_factors(n):
    f, p = set(), 3
    while n % 2 == 0:
        n //= 2
    while p * p <= n:
        while n % p == 0:
            f.add(p); n //= p
        p += 2
    if n > 1:
        f.add(n)
    return f

def works(n, a):
    r = order(a, n)
    return r % 2 == 0 and pow(a, r // 2, n) != n - 1

worst = {}
for n in range(15, 3001, 2):
    k = len(odd_prime_factors(n))
    if k < 2:
        continue
    cop = [a for a in range(1, n) if gcd(a, n) == 1]
    frac = sum(works(n, a) for a in cop) / len(cop)
    bound = 1 - 1 / 2 ** (k - 1)
    if k not in worst or frac < worst[k][1]:
        worst[k] = (n, frac, bound)
    assert frac >= bound - 1e-12, (n, frac, bound)
for k in sorted(worst):
    n, frac, bound = worst[k]
    print(f"k={k} distinct odd primes: bound {bound:.4f}, lowest fraction {frac:.4f} at N={n}")

for n in (15, 21, 35, 77, 143, 105, 1155):
    cop = [a for a in range(1, n) if gcd(a, n) == 1]
    good = sum(works(n, a) for a in cop)
    k = len(odd_prime_factors(n))
    print(f"N={n:5d} k={k}: {good}/{len(cop)} coprime bases work = {good/len(cop):.4f} (bound {1-1/2**(k-1):.4f})")

for s in (0.5, 0.331, 0.543):
    print(f"success {s}: fail 3 times {(1-s)**3:.4f}, fail 5 times {(1-s)**5:.4f}, runs for 99% {next(k for k in range(1,100) if 1-(1-s)**k >= 0.99)}")`;

const CHECK3 = `# Check 3: the semiclassical Fourier transform of Griffiths and Niu gives the same
# measurement statistics as the full inverse Fourier transform, for the order-finding state.
import itertools
import math
import numpy as np

def order_finding_state(n, a, m):
    # amplitudes psi[x, b] = 1/sqrt(Q) for b = a^x mod n, over the control register x
    Q = 2 ** m
    vals = sorted({pow(a, x, n) for x in range(Q)})
    idx = {v: i for i, v in enumerate(vals)}
    psi = np.zeros((Q, len(vals)), complex)
    for x in range(Q):
        psi[x, idx[pow(a, x, n)]] = 1 / math.sqrt(Q)
    return psi

def full_iqft_probs(psi):
    Q = psi.shape[0]
    F = np.exp(-2j * np.pi * np.outer(np.arange(Q), np.arange(Q)) / Q) / math.sqrt(Q)
    return (np.abs(F @ psi) ** 2).sum(axis=1)

def semiclassical_probs(psi, m):
    # Measure the control bits one at a time, most significant output bit last.
    # Output bit y_j (j = 0 is least significant) is read from control qubit x_{m-1-j}
    # after a phase correction that depends only on bits already measured, then a Hadamard.
    Q = psi.shape[0]
    probs = np.zeros(Q)
    for y in range(Q):
        state = psi.copy()
        amp_ok = True
        for j in range(m):                       # j-th output bit
            q = m - 1 - j                        # control qubit whose bit is read now
            earlier = sum(((y >> i) & 1) << i for i in range(j))   # bits y_0..y_{j-1}
            phase = np.exp(-2j * np.pi * earlier / 2 ** (j + 1))     # classically controlled rotation
            bit = (np.arange(Q) >> q) & 1
            state = state * np.where(bit == 1, phase, 1)[:, None]
            yj = (y >> j) & 1                    # Hadamard on qubit q, then project on |yj>
            new = np.zeros_like(state)
            for x in range(Q):
                xb = (x >> q) & 1
                x0 = x & ~(1 << q)
                new[x0] += state[x] / math.sqrt(2) * ((-1) ** (xb * yj))
            state = new                          # qubit q now fixed; stored in the x0 slot
        probs[y] = (np.abs(state) ** 2).sum()
    return probs

for n, a, m in ((15, 7, 4), (21, 2, 6), (35, 2, 7)):
    psi = order_finding_state(n, a, m)
    pf, ps = full_iqft_probs(psi), semiclassical_probs(psi, m)
    print(f"N={n} a={a} m={m}: max gap {np.abs(pf - ps).max():.1e}, sums {pf.sum():.6f} {ps.sum():.6f}, "
          f"two-qubit gates in the transform: {m*(m-1)//2} for the full one, 0 for the semiclassical one")`;

const CHECK4 = `# Check 4: the lab's cost model, the Gidney-Ekera formulas, Fowler et al.'s constants,
# and the error suppression measured by Google in 2024.
import math

def lab(n, p, per_bit=3.0, coef=0.3, A=0.1, pth=0.01, patch=lambda d: 2 * (d + 1) ** 2,
        budget=0.1, overhead=0.25, cycle_us=1.0, extra_logical=0.0, extra_toff=0.0):
    L = math.ceil(per_bit * n + extra_logical)
    T = coef * n ** 3 + extra_toff
    d = 3
    while L * T * d * A * (p / pth) ** ((d + 1) / 2) > budget:
        d += 2
    return L, T, d, L * patch(d) * (1 + overhead), T * d * cycle_us / 1e6 / 3600

n = 2048
L, T, d, phys, hours = lab(n, 1e-3)
print(f"Lab default, n=2048, p=1e-3: {L} logical, {T:.4e} Toffoli, d={d}, {phys/1e6:.2f} million physical, {hours:.1f} hours")

lg = math.log2(n)
L_ge = 3 * n + 0.002 * n * lg
T_ge = 0.3 * n ** 3 + 0.0005 * n ** 3 * lg
print(f"Gidney-Ekera abstract formulas at n=2048: 3n + 0.002 n lg n = {L_ge:.0f} logical, "
      f"0.3 n^3 + 0.0005 n^3 lg n = {T_ge:.4e} Toffoli ({100*(T_ge/(0.3*n**3)-1):.1f}% above 0.3 n^3)")
L2, T2, d2, phys2, h2 = lab(n, 1e-3, extra_logical=0.002 * n * lg, extra_toff=0.0005 * n ** 3 * lg)
print(f"Lab model with those counts: d={d2}, {phys2/1e6:.2f} million physical, {h2:.1f} hours")

L3, T3, d3, phys3, h3 = lab(n, 1e-3, A=0.03, pth=0.0057, patch=lambda d: (2 * d - 1) ** 2)
print(f"Lab model with Fowler et al. constants (A=0.03, p_th=0.57%, (2d-1)^2 per patch): d={d3}, "
      f"{phys3/1e6:.2f} million physical, {h3:.1f} hours")

print(f"Lab model: each step of 2 in d divides the logical error by p_th/p = {0.01/1e-3:.0f} at p=1e-3, "
      f"{0.0057/1e-3:.2f} with Fowler's threshold")

# Google 2024: distance 7 at 0.143% per cycle, Lambda = 2.14 per step of two.
target = 0.1 / (L * T * 29)          # per-qubit-cycle rate the lab's run needs at d=29
steps = math.log(1.43e-3 / target) / math.log(2.14)
print(f"Rate per qubit-cycle the lab's run needs: {target:.2e}")
print(f"Starting from 1.43e-3 at d=7 and dividing by 2.14 per step: {steps:.1f} steps, d about {7 + 2*math.ceil(steps)}")

for nn in (1024, 2048, 4096):
    Ln, Tn, dn, pn, hn = lab(nn, 1e-3)
    print(f"n={nn}: logical x Toffoli = {Ln*Tn:.3e}, ratio to n=1024: {Ln*Tn/(3072*0.3*1024**3):.0f}")`;

const CHECK5 = `# Check 5: the two variants suggested in the guide on reproducing the lab, run.
import math
import numpy as np

def order(a, n):
    x, r = a % n, 1
    while x != 1:
        x, r = x * a % n, r + 1
    return r

def distribution(n, a, m):
    Q = 1 << m
    f = np.array([pow(a, x, n) for x in range(Q)])
    P = np.zeros(Q)
    for b in set(f.tolist()):
        P += np.abs(np.fft.fft((f == b).astype(float))) ** 2 / Q ** 2
    return P

def recover(y, Q, n, a):
    if y == 0:
        return 0
    num, den, h0, h1, k0, k1 = y, Q, 0, 1, 1, 0
    while den:
        t = num // den
        h0, h1 = h1, t * h1 + h0
        k0, k1 = k1, t * k1 + k0
        num, den = den, num - t * den
        if k1 > n:
            break
        if pow(a, k1, n) == 1:
            return k1
    return 0

n, a, m = 91, 3, 14
Q, r = 1 << m, order(a, n)
P = distribution(n, a, m)
got = sum(P[y] for y in range(Q) if recover(y, Q, n, a) == r)
phi = sum(1 for j in range(r) if math.gcd(j, r) == 1) / r
print(f"N={n} a={a} m={m} r={r}: one run gives r {got:.4f}, fraction of j coprime to r {phi:.4f}")

for m in range(4, 13):
    P = distribution(21, 2, m)
    Q = 1 << m
    print(f"N=21 a=2 m={m:2d}: one run gives r {sum(P[y] for y in range(Q) if recover(y, Q, 21, 2) == 6):.4f}")

def estimate(n, p, per_bit=3):
    L, T, d = math.ceil(per_bit * n), 0.3 * n ** 3, 3
    while L * T * d * 0.1 * (p / 0.01) ** ((d + 1) / 2) > 0.1:
        d += 2
    return L, d, math.ceil(L * 2 * (d + 1) ** 2 * 1.25)
for pb in (3, 2):
    L, d, phys = estimate(2048, 1e-3, pb)
    print(f"per_bit={pb}: {L} logical, d={d}, {phys/1e6:.2f} million physical")`;

export const guides: ShGuide[] = [
  {
    slug: "what-shors-algorithm-needs-from-a-quantum-computer",
    title: "What Shor's algorithm needs from a quantum computer",
    summary: "How factoring becomes order finding, which part of the algorithm is quantum and which is ordinary arithmetic, and why only a small step of the whole procedure needs a quantum machine.",
    minutes: 7,
    sections: [
      {
        h: "Factoring is not the quantum part",
        p: [
          "Shor's algorithm is often described as a quantum factoring machine. That is a shortcut. The algorithm is a chain of steps, and only one of them uses a quantum computer. The chain starts from an odd number N that is the product of two primes, say N = 15. It picks a base a at random, with 1 < a < N. If a shares a factor with N, the greatest common divisor of a and N is already a factor and the work is done. Otherwise it asks for the order of a modulo N, the smallest positive r with a^r congruent to 1 modulo N. That order-finding step is the quantum one. Once r is known, a few lines of classical arithmetic turn it into a factor, most of the time.",
          "For N = 15 and a = 7 the powers of 7 modulo 15 are 1, 7, 4, 13, 1, 7, 4, 13 and so on. The sequence repeats with period 4, so r = 4. Then 7^2 = 49, which is 4 modulo 15, and the greatest common divisors of 4 − 1 = 3 and of 4 + 1 = 5 with 15 are 3 and 5. The factors of 15 appear. Nothing quantum was needed once r was in hand.",
        ],
      },
      {
        h: "Why finding the period is hard on a classical computer",
        p: [
          "For N = 15 the period is found by stepping through four values. For a 2,048-bit N, the period can be as large as a number with about 2,048 bits, and stepping through it is out of the question. Nobody knows a fast classical method for finding the order of a number modulo a large composite, and the best known classical factoring algorithms, the number field sieve among them, take time that grows faster than any polynomial in the number of digits, though more slowly than a full exponential. Shor's paper names the number field sieve as the best factoring algorithm asymptotically, with a running time of exp(c (log n)^(1/3) (log log n)^(2/3)) for some constant c. That growth is the reason RSA keys of 2,048 bits are in use.",
          "A quantum computer can find r in a time that grows as a modest power of the number of digits. It does so by putting a register in a superposition of all exponents x at once, computing a^x modulo N into a second register, and using a Fourier transform to read off the periodicity. The next guides give the details. The point here is the division of labour: classical computers do the setup and the finishing, and a quantum computer does the period finding.",
        ],
      },
      {
        h: "What the quantum computer must do",
        list: [
          "Hold a register of about twice as many qubits as there are bits in N, in a superposition of all possible exponents.",
          "Compute a^x modulo N for all those exponents at once, reversibly, in a second register of about n qubits. This is the expensive step.",
          "Apply a quantum Fourier transform to the first register and measure it.",
          "Do all of this without errors, or with errors suppressed by quantum error correction to a level where the total failure probability is acceptable.",
        ],
      },
      {
        h: "Where the resources go",
        p: [
          "The Fourier transform is cheap. The modular exponentiation is not: it requires about 2n controlled multiplications modulo N, each built from additions of n-bit numbers, which gives a gate count that grows as the cube of n. That is why the resource estimates for breaking RSA are dominated by arithmetic and not by the quantum Fourier transform. The qubit count is about n times a small constant, since the arithmetic needs the number itself and a few working registers, and the surface-code overhead multiplies it by hundreds or thousands. The lab's resource tabs model exactly this in a simple way.",
        ],
      },
      {
        h: "Worked example: N = 21",
        p: [
          "Take N = 21 and a = 2. The powers of 2 modulo 21 are 1, 2, 4, 8, 16, 11, 1, so the period is r = 6. It is even. Then 2^3 = 8, and 8 is neither 1 nor 20 modulo 21. The greatest common divisor of 8 − 1 = 7 and 21 is 7, and of 8 + 1 = 9 and 21 is 3. So 21 = 7 × 3. The lab's period tab reproduces the sequence and the factors. It also shows what the quantum measurement looks like for this case: with a register of 10 qubits the probability is concentrated near six equally spaced peaks, which the third guide explains.",
          "Now take a = 4. The powers are 1, 4, 16, 1, so r = 3, which is odd. The method fails, because 3 cannot be halved. The remedy is to pick another base. The fourth guide shows how often a random base fails.",
        ],
        callout: "Shor's algorithm is a classical algorithm that calls a quantum subroutine for the order of a number. The subroutine does the work that classical computers cannot do quickly, and everything else is ordinary arithmetic.",
      },
      {
        h: "Why the algorithm was a surprise",
        p: [
          "Shor's paper starts from the widely held belief that a classical computer can simulate any physical device with at most a polynomial slowdown, and shows that factoring and discrete logarithms, problems thought hard for classical computers and the basis of several cryptosystems, have polynomial-time quantum algorithms. Its arXiv version notes that a preliminary version appeared at the Symposium on Foundations of Computer Science in November 1994, and the full paper was posted in August 1995. It changed the standing of the field, and it is the reason the migration to post-quantum cryptography is being planned today, years before a machine of the required size exists. The lab's other tabs show how large that machine would be.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Thinking the quantum computer tries every possible factor at once. It finds a period, not a factor.",
          "Forgetting that the base can fail, so the procedure is repeated.",
          "Assuming the Fourier transform is the costly step. The modular exponentiation is.",
          "Treating the algorithm as a threat to symmetric ciphers. It applies to factoring and discrete logarithms.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Period finding tab, N = 21, and read the sequence a^x mod N", href: "/shor-resource-lab" },
      { label: "Lab: Choosing a base tab, N = 21, and look at the outcome of each base", href: "/shor-resource-lab" },
      { label: "Dictionary: Shor's algorithm", href: "/dictionary/shors-algorithm" },
    ],
    faq: [
      { q: "Does Shor's algorithm try all factors at once?", a: "No. It finds the period of a^x modulo N, from which a factor follows by a gcd." },
      { q: "Which part is quantum?", a: "The period finding: a superposition over exponents, modular exponentiation, and a quantum Fourier transform." },
      { q: "What happens if the base is unlucky?", a: "The period may be odd or give a trivial gcd. The algorithm then picks a new base and repeats." },
      { q: "Why is the quantum step cheap in theory and expensive in practice?", a: "The number of gates grows as a power of n, but the power is 3, the constants are large, and every gate needs error correction." },
      { q: "Does it work on any number?", a: "On odd composites that are not prime powers. Even numbers and prime powers are handled classically first." },
    ],
    related: ["from-a-period-to-a-factor-the-classical-half", "the-quantum-step-and-continued-fractions", "choosing-the-base-and-how-often-it-fails"],
  },
  {
    slug: "from-a-period-to-a-factor-the-classical-half",
    title: "From a period to a factor: the classical half",
    summary: "The algebra that turns the order of a base into a factor, why it works, when it fails, and the preliminary checks that keep even numbers and prime powers away from the quantum computer.",
    minutes: 7,
    sections: [
      {
        h: "The key identity",
        p: [
          "Suppose a^r is congruent to 1 modulo N and r is even. Write x for a^(r/2). Then x squared is congruent to 1 modulo N, which says that N divides x^2 − 1, and x^2 − 1 factors as (x − 1)(x + 1). So N divides the product (x − 1)(x + 1). If N were a prime, it would have to divide one of the two factors. For a composite N it does not. If N divides neither x − 1 nor x + 1, then some prime factors of N sit in one factor and the rest in the other. The greatest common divisor of x − 1 with N then collects the primes that divide x − 1, and it lies strictly between 1 and N. That is a nontrivial factor.",
          "The two cases that spoil this are x congruent to 1 and x congruent to −1 modulo N. The first cannot happen, because r is the smallest exponent with a^r congruent to 1, and r/2 is smaller. The second can. If x is congruent to −1, then x + 1 is divisible by N, and x − 1 shares no useful factor with N, so both gcds are trivial. The method fails for that base.",
        ],
      },
      {
        h: "Worked examples",
        p: [
          "N = 35, a = 2. The order is 12. Half of it is 6, and 2^6 = 64, which is 29 modulo 35. Then gcd(28, 35) = 7 and gcd(30, 35) = 5. So 35 = 7 × 5. Here the second gcd also gives a factor, which is typical.",
          "N = 15, a = 14. The order is 2, since 14^2 = 196 is 1 modulo 15. Half of it is 1, and 14^1 = 14, which is −1 modulo 15. Both gcds, gcd(13, 15) and gcd(15, 15), are trivial: 1 and 15. This base fails even though its period is even.",
          "N = 21, a = 4. The order is 3, which is odd, so r/2 is not a whole number and the method cannot start.",
          "N = 21, a = 20. The order is 2, and 20 is −1 modulo 21, the same failure as for N = 15 and a = 14. A base equal to N − 1 always fails this way. The lab's base table shows every case for any N in its list.",
        ],
      },
      {
        h: "How often does it work",
        p: [
          "Shor's paper proves the bound: applied to a random x modulo N, the procedure yields a factor with probability at least 1 − 1/2^(k−1), where k is the number of distinct odd prime factors of N. For two prime factors that is one half. The lab counts the real fractions for small N, with bases from 2 to N − 1: 85.7 percent of coprime bases for N = 15, 54.5 percent for N = 21, 78.3 percent for N = 35, 50.8 percent for N = 77 and 75.6 percent for N = 143. The second Python check counts every odd N up to 3,000 with at least two odd prime factors, including the base 1, and finds no exception: the lowest fraction is exactly one half for two prime factors, at N = 21, and exactly three quarters for three, at N = 231. The next guide looks at what this means for the number of runs.",
        ],
        table: "bases",
      },
      {
        h: "Cases the algorithm skips",
        list: [
          "Even N. The factor 2 is visible at once.",
          "N a power of a prime, such as 27 or 125. A classical root test finds the prime. The order-finding method does not work on them in the same way, since there is no pair of coprime factors to separate.",
          "N prime. A primality test, classical and fast, tells you there is nothing to factor.",
          "A base that shares a factor with N. The gcd gives the factor immediately, and the lab counts these separately.",
        ],
      },
      {
        h: "Why the quantum step must return the exact period",
        p: [
          "The identity needs the true order r. If the quantum step returns a divisor of r, say r/2, the half-power a^(r/4) is not the right number, and the gcds usually fail. If it returns a multiple of r, say 2r, the identity still works, since a^(2r/2) = a^r = 1 gives x = 1 and both gcds are trivial in the bad way. So the classical half checks that a^q is congruent to 1 for the candidate q before using it. The lab's recovery rule does the same: it accepts a convergent denominator q only if a^q is congruent to 1.",
        ],
      },
      {
        h: "A check you can do by hand",
        p: [
          "Take N = 33 = 3 × 11 and a = 5. The powers of 5 modulo 33 are 5, 25, 26, 31, 23, 16, 14, 4, 20, 1, so r = 10. Half of it is 5, and 5^5 = 3,125, which is 23 modulo 33. Neither 23 − 1 = 22 nor 23 + 1 = 24 is a multiple of 33. The gcd of 22 and 33 is 11, and the gcd of 24 and 33 is 3. So 33 = 11 × 3. I worked this out by hand and the lab's engine gives the same result for this base. Try it for other bases: a = 10 has period 2 and 10 is not −1 modulo 33, so it also works, and a = 32 has period 2 and fails because 32 is −1.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Assuming an even period is enough. The case a^(r/2) = −1 also fails.",
          "Using a divisor of the period. The identity needs the true order.",
          "Forgetting the cheap checks for even numbers, primes and prime powers.",
          "Treating a failed base as a failure of the quantum computer. The quantum step may have worked, and the base was simply unlucky.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Choosing a base tab, N = 15, find the one coprime base that fails", href: "/shor-resource-lab" },
      { label: "Lab: Choosing a base tab, N = 77, count the fraction that work", href: "/shor-resource-lab" },
      { label: "Guide: Choosing the base and how often it fails", href: "#choosing-the-base-and-how-often-it-fails" },
    ],
    faq: [
      { q: "Why does gcd(a^(r/2) − 1, N) give a factor?", a: "Because N divides (x − 1)(x + 1) and divides neither factor, so primes of N are split between them." },
      { q: "When does the method fail?", a: "When r is odd, or when a^(r/2) is congruent to −1 modulo N." },
      { q: "Does it matter which gcd I take?", a: "Either may give a factor. If one is trivial the other usually is not." },
      { q: "What if N is a prime power?", a: "A classical root test finds the prime directly, so the quantum step is not used." },
      { q: "How likely is a random base to work?", a: "At least one half for an odd N with two distinct prime factors, by the bound in Shor's paper, and more with more prime factors. The lab measures 50.8 to 85.7 percent for the sizes it lists." },
    ],
    related: ["what-shors-algorithm-needs-from-a-quantum-computer", "choosing-the-base-and-how-often-it-fails", "the-quantum-step-and-continued-fractions"],
  },
  {
    slug: "the-quantum-step-and-continued-fractions",
    title: "The quantum step and continued fractions",
    summary: "What the period-finding circuit does, the exact distribution of its output, why the peaks fall near multiples of Q over r, how continued fractions turn a measurement into the period, and how often one run succeeds.",
    minutes: 8,
    sections: [
      {
        h: "The circuit in four steps",
        p: [
          "The circuit uses two registers. The first has m qubits and holds an exponent x from 0 to Q − 1, with Q = 2^m. The second holds a number modulo N. The steps are these. First, put the first register in an equal superposition of all x. Second, compute a^x modulo N into the second register, so the two are entangled: each x is paired with its power. Third, measure the second register, or equivalently ignore it. Suppose the result is b. The first register is then left in an equal superposition of the x values for which a^x is congruent to b, and those x values are spaced exactly r apart, starting at some x0 below r. Fourth, apply the quantum Fourier transform to the first register and measure it, getting a number y.",
          "The Fourier transform turns a regular comb of spacing r into a comb of spacing Q/r. So y lands near a multiple of Q/r, which is j Q / r for some whole number j from 0 to r − 1. The measured fraction y/Q is therefore close to j/r. If j and r are coprime, the fraction j/r in lowest terms has denominator r, and the denominator is what we want.",
        ],
      },
      {
        h: "The exact distribution",
        p: [
          "The lab does not sample from the circuit. It computes the exact probability of every y, summing over all the values b the second register could hold. For a given b with offset x0 the first register holds J = floor((Q − 1 − x0) / r) + 1 terms, and the probability of y from that branch is the square of a geometric sum, which equals sin squared of (pi J r y / Q) divided by sin squared of (pi r y / Q), all divided by Q squared. Adding the r branches gives P(y). When r divides Q, as for N = 15, a = 7 and Q = 256, the sum collapses: the probability is exactly 1/4 at each of y = 0, 64, 128 and 192, and zero elsewhere. When r does not divide Q the peaks have a width of about one unit, and each multiple of Q/r is smeared over a few neighbours.",
          "The formula was checked against an independent calculation. A Python script built the state for each value of b, took a fast Fourier transform with NumPy and summed the squares, and the first Python check builds the whole circuit gate by gate in Qiskit. The probabilities agreed with the lab's engine to the digits shown in the table below, and the total probability was 1.000000 in every case.",
        ],
        table: "period",
      },
      {
        h: "Continued fractions",
        p: [
          "Given y and Q, we want to find j/r with r at most N, given that y/Q is close to it. A continued-fraction expansion of y/Q gives a sequence of best rational approximations, called convergents. Shor's paper chooses Q as the power of 2 with N² ≤ Q < 2N², notes that each useful outcome y has |y/Q − j/r| ≤ 1/(2Q), and points out that because Q > N² there is at most one fraction with denominator below N that close. It then finds that fraction with a continued fraction expansion, which finds all the best approximations. The condition Q at least N squared is the reason the register has about 2n qubits.",
          "The lab applies a simple rule: go through the convergents of y/Q in order, and take the first denominator q for which a^q is congruent to 1 modulo N. That q is the period r if j and r are coprime, and it fails to appear otherwise.",
        ],
      },
      {
        h: "Worked example: N = 15",
        p: [
          "With a = 7, r = 4 and Q = 256, the four possible measurements are 0, 64, 128 and 192, each with probability 1/4. The fractions y/Q are 0, 1/4, 1/2 and 3/4. For y = 64 the denominator is 4, and 7^4 is 1 modulo 15, so r = 4 is recovered. For y = 192, 3/4 also gives 4. For y = 128, 1/2 has denominator 2, and 7^2 = 4 is not 1, so the rule finds nothing. For y = 0, there is no information at all. One run therefore recovers r with probability 1/2, as the table says. The other half of the runs return nothing usable, and the algorithm simply runs again.",
        ],
      },
      {
        h: "Worked example: N = 21",
        p: [
          "With a = 2 the period is 6, and a register of 10 qubits has Q = 1,024, which is above N squared = 441. The peaks sit near 1,024 j / 6, which are 0, 170.7, 341.3, 512, 682.7 and 853.3. The measurement y = 171 gives 171/1,024, whose convergents are 0/1, 1/5, 1/6, 85/509 and 171/1,024. The denominators 5 and 6 come first. The power 2^5 = 32 is 11 modulo 21, not 1, but 2^6 = 64 is 1, so q = 6 is accepted. The measurement y = 341 gives 1/3 and nothing is found, since 2^3 = 8 is not 1. The proportion of useful runs is the proportion of peaks with j coprime to 6, which are j = 1 and 5, two of six, or 33.1 percent after accounting for the blur and the small leakage into multiples of 6 that the rule also accepts. It is the same 33.1 percent that the table gives for N = 35 and a = 2, where r = 12 and the useful peaks are those with j coprime to 12, four of twelve.",
        ],
      },
      {
        h: "Smaller registers",
        p: [
          "If the register is too small, Q below N squared, the peaks are wider and neighbouring fractions overlap. The table shows N = 21 with m = 6 (Q = 64): one run recovers r in 28.6 percent of cases, against 33.1 percent with m = 10. For N = 15 and m = 4 the numbers are identical to m = 8, because r = 4 divides 16 and the peaks are sharp. In general a smaller register costs a few percentage points of success on these examples, not a collapse, but the guarantee of the theorem is lost.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Believing the measurement gives r directly. It gives y, from which r is inferred through continued fractions.",
          "Expecting one run to succeed. The chance is about phi(r)/r, the fraction of j coprime to r, less the blur.",
          "Dropping the check that a^q is congruent to 1 modulo N.",
          "Using a register shorter than twice the number of bits of N and expecting the proof to hold.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Period finding tab, N = 15, a = 7, m = 8, and read the four peaks", href: "/shor-resource-lab" },
      { label: "Lab: N = 21, move m from 4 to 12 and watch the success probability", href: "/shor-resource-lab" },
      { label: "Guide: Choosing the base and how often it fails", href: "#choosing-the-base-and-how-often-it-fails" },
    ],
    faq: [
      { q: "What does the quantum Fourier transform do here?", a: "It converts the regular spacing r of the exponents into peaks at multiples of Q/r in the measured value." },
      { q: "Why do I need Q at least N squared?", a: "So that the true fraction j/r is the only fraction with denominator up to N within 1/(2Q) of y/Q, and so is a convergent." },
      { q: "Why does one run succeed only about a third of the time for r = 6?", a: "Only peaks with j coprime to 6 give denominator 6. Those are j = 1 and 5, one third of the six peaks." },
      { q: "Why does the rule insist that a^q is congruent to 1?", a: "A convergent denominator that is only a divisor of the period gives a wrong half-power, so it must be rejected and the run repeated." },
      { q: "Is the lab's distribution a simulation of a real device?", a: "It is the exact ideal distribution, without errors. A real machine adds noise." },
    ],
    related: ["from-a-period-to-a-factor-the-classical-half", "choosing-the-base-and-how-often-it-fails", "reproduce-the-shor-resource-lab-in-python"],
  },
  {
    slug: "choosing-the-base-and-how-often-it-fails",
    title: "Choosing the base and how often it fails",
    summary: "How many bases work for small N, why the odd-period and minus-one cases occur, what the success probability per run is once the quantum step is included, and why the number of repeats stays small.",
    minutes: 7,
    sections: [
      {
        h: "Two layers of failure",
        p: [
          "A run of Shor's algorithm can fail for two reasons that are easy to confuse. The first is that the base is unlucky: its true period is odd, or its half power is congruent to −1, and no run of the quantum computer can turn that into a factor. The second is that the quantum measurement is unlucky: the base is fine, but the measured y gives a fraction whose denominator is a proper divisor of the period, or gives nothing at all. The first is a property of the pair (a, N). The second is a property of the quantum measurement, and the third guide computed it.",
          "The base table shows the first layer exactly. For N = 15, six of the seven coprime bases are good. The one bad base is 14, which is −1 modulo 15. For N = 21, six of eleven coprime bases are good. For N = 35 it is 18 of 23, for N = 77 it is 30 of 59, and for N = 143 it is 90 of 119. These counts are obtained by running every base with its true period.",
        ],
        table: "bases",
      },
      {
        h: "Why numbers like 21 and 77 are harder",
        p: [
          "The success fraction for a base depends on the structure of the group of numbers modulo N. For N = p q with p and q odd primes, the order of a modulo N is the least common multiple of its orders modulo p and modulo q. The method works when the orders modulo p and q have different powers of two in them, so that a^(r/2) is congruent to 1 on one side and −1 on the other. When the two prime factors have orders with the same power of two, a^(r/2) is −1 modulo both, and the method fails. N = 21 = 3 × 7 and N = 77 = 7 × 11 have p − 1 and q − 1 with similar two-adic structure, which gives roughly half the bases failing, while N = 15 = 3 × 5 and N = 143 = 11 × 13 do better. Shor's paper proves the lower bound behind this, at least one half for two distinct odd primes, and the Python check guide confirms it for every odd N up to 3,000. The link to the two-adic structure is a reading of these five counts, not a result from a source.",
        ],
      },
      {
        h: "Adding the quantum step",
        p: [
          "A good base still needs a successful quantum run. For a base with period r the chance of one run recovering r is about the fraction of j coprime to r, adjusted for blur. The table in the third guide gave 50 percent for r = 4 and about 33 percent for r = 6. The two layers multiply. For N = 21, with a random base from 2 to 20, the lab's own functions give the overall chance that a single attempt ends in a factor. Eight of the 19 bases share a factor with 21 and succeed at once without any quantum run, and they count as success here. Five more are coprime but bad, and six are good. Averaged over all 19 bases, with a register of 10 qubits, the chance that one attempt yields a factor is 54.3 percent. The expected number of attempts is about 1/0.543 = 1.8. The figure comes from the lab's period distribution and uses the single-run rule without combining runs.",
          "Repeating the run helps in a simple way. If one run succeeds with probability s, the chance of at least one success in k independent runs is 1 − (1 − s)^k. With s = 33.1 percent, as for r = 6, three runs give 1 − 0.669^3 = 70.1 percent. The lab only accepts a convergent's denominator when it is the period itself. Its run statistics show how little a check of small multiples of the denominator would add here: for N = 21 with 10 register bits, outcomes that give a multiple of the period carry about 0.02 percent of the probability. The point is that the number of attempts needed is small, a handful for any N, not thousands.",
        ],
      },
      {
        h: "Worked example: how many attempts for N = 21",
        p: [
          "Using 54.3 percent per attempt, the chance of failing k times in a row is 0.457^k. After 3 attempts the chance of still having no factor is 0.457^3 = 9.5 percent, and after 5 attempts it is 2.0 percent. For a real 2,048-bit N with two prime factors the fraction of bases that work is at least a half, by the bound in Shor's paper, and the per-run success of the quantum step is a constant fraction after post-processing, so the expected number of attempts is again a small number. Each attempt at 2,048 bits costs a run of tens of hours in the lab's model, so the number matters for the total time, and one reason published designs try to get the success probability of one run as high as possible.",
        ],
      },
      {
        h: "A shortcut that does not work",
        p: [
          "One might choose the base cleverly instead of randomly. For a composite N of unknown factorisation, nothing is known about which bases are good without knowing the factors, so a random choice is the best one can do. The one base that is known to be bad is N − 1. Everything else is a guess.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Counting an odd period as a failure of the quantum computer.",
          "Averaging the success of bases that share a factor with N as if they used the quantum step.",
          "Forgetting that failure is not final: the algorithm picks a new base.",
          "Applying the counts for N = 15 or 21 to 2,048-bit numbers. The bound of one half is what carries over.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Choosing a base tab, N = 21, count the failures by type", href: "/shor-resource-lab" },
      { label: "Lab: Period finding tab, N = 21, try a = 2, 4, 5 and 8 and compare the success probability", href: "/shor-resource-lab" },
      { label: "Guide: From a period to a factor", href: "#from-a-period-to-a-factor-the-classical-half" },
    ],
    faq: [
      { q: "How many bases fail for N = 15?", a: "One of seven coprime bases, 14. The other six give a factor." },
      { q: "What are the two kinds of failure?", a: "An unlucky base, with odd period or half power equal to −1, and an unlucky measurement that does not reveal the period." },
      { q: "How many attempts are needed?", a: "A few. For N = 21 the lab's single-run calculation gives about 1.8 on average." },
      { q: "Can I pick a good base on purpose?", a: "Not without knowing the factors. N − 1 is known to be bad. Others are chosen at random." },
      { q: "Does the one-half bound hold for 2,048-bit numbers?", a: "Yes. Shor's bound of 1 − 1/2^(k−1) holds for any odd N with k distinct odd prime factors, so it is at least a half for an RSA modulus with two." },
    ],
    related: ["from-a-period-to-a-factor-the-classical-half", "the-quantum-step-and-continued-fractions", "counting-logical-qubits-and-operations"],
  },
  {
    slug: "counting-logical-qubits-and-operations",
    title: "Counting logical qubits and operations",
    summary: "Where the qubits and gates of Shor's algorithm go, why the gate count grows as the cube of the key length, how the lab's simple model counts them, and what the published designs do differently.",
    minutes: 8,
    sections: [
      {
        h: "Logical, not physical",
        p: [
          "A logical qubit is an ideal qubit that an algorithm is written for. A physical qubit is a real device, with errors. The numbers in this guide are logical. The next guide turns them into physical ones. Keeping the two apart matters, because a statement such as a machine of 6,000 qubits is not the same as an algorithm that needs 6,000 logical qubits. The second needs thousands of physical qubits for every one of the 6,000.",
          "The work of Shor's algorithm for an n-bit modulus falls into three parts: the register that holds the exponent, the register that holds the number being multiplied, and the working space of the arithmetic. The exponent register looks like it needs 2n qubits, but it can be cut to a single qubit that is measured and reused, using a trick in which the Fourier transform is replaced by single-qubit measurements with classical feedback. This is the semiclassical Fourier transform of Griffiths and Niu, from 1995. Beauregard's 2002 circuit uses it: one controlling qubit is enough, and the whole algorithm needs 2n + 3 qubits, of which n form an extra register for building multiplication from additions, one is an ancilla for modular addition and one prevents overflow. The third Python check confirms that measuring one qubit at a time with classical corrections gives exactly the same outcome probabilities as the full inverse transform. The lab's default model uses 3n logical qubits, a rounder and more generous figure that stands for the arithmetic registers plus the extra space published designs use for speed.",
        ],
      },
      {
        h: "Why the gate count grows as n cubed",
        p: [
          "The exponentiation a^x modulo N, with x of about 2n bits, is done by repeated squaring. For each bit of x there is one multiplication by a constant, controlled on that bit, and the constants are the precomputed numbers a^(2^i) modulo N. That is about 2n controlled modular multiplications. Each multiplication by a constant is a sequence of about n modular additions, and each modular addition on n bits costs about a constant number of n-bit adders. An n-bit ripple adder uses about n Toffoli gates. Multiplying out gives about 2n × n × n = 2 n^3 times a constant, with the constant depending on how cleverly the additions are arranged. A schoolbook count is not the end: windowed arithmetic and similar techniques reduce the constant considerably, as in the Gidney and Ekerå paper, whose abstract gives 0.3 n^3 + 0.0005 n^3 lg n Toffolis and 3n + 0.002 n lg n logical qubits. The lab keeps only the leading terms, 0.3 n^3 and 3n. The fourth Python check shows that the dropped terms add 1.8 percent to the Toffoli count and 45 logical qubits at 2,048 bits, and change the lab's answer from 13.8 to 13.9 million physical qubits.",
          "A Toffoli gate is a controlled-controlled-NOT. It is the unit used because on a surface-code machine the costly part of a gate is the T gate or the magic state it consumes, and a Toffoli needs a fixed small number of those. Cody Jones showed that a Toffoli can be built from four T gates plus Clifford operations, against seven in the textbook circuit, and some designs use a different magic-state recipe. The lab counts Toffolis and does not convert.",
        ],
      },
      {
        h: "The lab's numbers",
        p: [
          "For n = 2,048 the model gives 6,144 logical qubits and 0.3 × 2,048^3 = 2.58 billion Toffoli gates, which is 2^31.3. For n = 1,024 it is 3,072 logical qubits and 2^28.3 gates, which is one eighth of the count of 2,048 bits, as the cube law says. For 4,096 bits it is 12,288 qubits and 2^34.3 gates, eight times the 2,048-bit count. Doubling the key length multiplies the logical qubit count by 2 and the gate count by 8, so the product, which sets the failure budget in the next guide, grows by 16.",
        ],
        table: "scaling",
      },
      {
        h: "Worked example: 2,048 against 4,096",
        p: [
          "Suppose a defender moves from a 2,048-bit to a 4,096-bit RSA key to defeat a quantum attacker. Under the lab's model the attacker needs twice the logical qubits and eight times the Toffoli gates. Run time rises by about 8 times from the gate count, plus a small increase from the larger code distance, which the table puts at 31 instead of 29, so about 8.5 times: 20.8 hours become 177.5 hours, or 7.4 days. Physical qubits rise from 13.8 million to 31.5 million, 2.3 times. So doubling the key makes the attack several times harder in time and a little over twice as large in qubits, which is a polynomial cost increase for a polynomial-size defence, and that is the reason bigger RSA keys do not make RSA quantum-safe. The attacker pays about a factor of 8 in gates, and the defender also pays more to use a longer key, so the quantum attack stays feasible in principle.",
        ],
      },
      {
        h: "Space against time",
        p: [
          "Estimates trade qubits against run time. A design that runs more multiplications in parallel finishes sooner and uses more qubits, and one that runs them one after another is slower and smaller. The lab's model sits at the slow end, with every Toffoli one after another, which is why its run times are longer than the best published ones. The product of qubits and time, the space-time volume, is a better figure for comparing designs than either number alone, and it is closer to what the failure budget constrains, since the error count scales with it.",
        ],
      },
      {
        h: "What the model leaves out",
        list: [
          "Parallelism. Real designs run several multiplications at once to cut the time.",
          "The exact arithmetic circuits and their constants, which the published papers optimise heavily.",
          "Routing and layout of logical qubits on a two-dimensional chip.",
          "Classical processing: the decoder that reads the error syndromes must keep up with the machine.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Quoting logical qubit counts as if they were machine sizes.",
          "Forgetting the n cubed in the gate count and thinking the cost is linear in the key length.",
          "Reading the lab's coefficients as measured. They are the leading terms of the Gidney and Ekerå abstract circuit counts, not a measurement of any machine.",
          "Comparing a gate count with a classical operation count. A Toffoli on a fault-tolerant machine is a very slow, expensive operation.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Resources tab, set n to 1024, 2048 and 4096 and compare the Toffoli counts", href: "/shor-resource-lab" },
      { label: "Lab: change the logical qubits per bit from 3 to 2 and see how little the physical count moves", href: "/shor-resource-lab" },
      { label: "Myth: bigger RSA keys make it quantum-safe", href: "/myths/bigger-rsa-keys-make-it-quantum-safe" },
    ],
    faq: [
      { q: "How many logical qubits does RSA-2048 need?", a: "The lab's model uses 3n = 6,144, the leading term of the Gidney and Ekerå count. Beauregard's circuit needs only 2n + 3 = 4,099 qubits, at the cost of a slower, fully sequential computation." },
      { q: "Why is the cost proportional to n cubed?", a: "About 2n controlled multiplications, each about n additions, each about n gates." },
      { q: "What is a Toffoli gate?", a: "A gate that flips a target bit when two control bits are both 1. It is the unit of cost in the lab." },
      { q: "Does a bigger key help against a quantum attacker?", a: "It raises the attack cost polynomially, so the attack stays possible in principle. Switching to post-quantum schemes is the real response." },
      { q: "Where does the 0.3 come from?", a: "From the leading term of the Toffoli count in the abstract of the Gidney and Ekerå paper, 0.3 n^3 + 0.0005 n^3 lg n." },
    ],
    related: ["error-correction-turns-logical-into-physical", "what-the-published-estimates-say-and-where-this-model-differs", "what-shors-algorithm-needs-from-a-quantum-computer"],
  },
  {
    slug: "error-correction-turns-logical-into-physical",
    title: "Error correction turns logical qubits into physical ones",
    summary: "How a surface code suppresses errors, the formula the lab uses for the logical error rate, how the code distance is chosen from a failure budget, and why the physical qubit count is so much larger than the logical one.",
    minutes: 8,
    sections: [
      {
        h: "The idea of a surface code",
        p: [
          "Gidney and Ekerå assume a physical gate error rate of one in a thousand, and the lab uses the same default. An algorithm of billions of gates cannot survive that rate. Error correction spreads the information of one logical qubit over many physical qubits and repeatedly measures parity checks that reveal errors without revealing the data. The surface code, which arranges qubits on a two-dimensional grid with checks between neighbours, is the leading candidate. A code of distance d corrects any pattern of fewer than d/2 errors. The larger the distance, the lower the logical error rate, provided the physical error rate is below a threshold.",
          "The lab uses a simplified formula: the logical error probability per qubit per code cycle is A (p / p_th)^((d + 1) / 2), with A = 0.1, a threshold p_th of 1 percent, and p the physical error rate. A distance-d patch uses 2 (d + 1)^2 physical qubits, the footprint Gidney and Ekerå give, and they also quote a threshold of around 1 percent. Fowler and co-workers fitted the same form with A = 0.03, a threshold of 0.57 percent and a patch of (2d − 1)^2 qubits. The fourth Python check puts their constants into the lab's model: at 2,048 bits and p = 1e-3 the distance rises from 29 to 37 and the machine from 13.8 to 40.9 million physical qubits. So the constants matter a great deal, and the lab's are on the optimistic side.",
        ],
      },
      {
        h: "Choosing the distance",
        p: [
          "The whole computation must succeed. A run uses L logical qubits for T Toffoli gates, and the lab assumes that each Toffoli takes d code cycles, so the computation has L × T × d qubit-cycles, and each qubit-cycle fails with probability p_L. The expected number of logical errors is L T d p_L, and the lab asks for it to be at most a budget of 0.1. It searches the odd distances upward from 3 until the inequality holds. The factor d in the number of cycles is because a logical operation takes d rounds of checks. The 10 percent figure is a choice, and a lower budget raises d a little, since each step of 2 in d divides the failure probability by 10 at p = 1e-3.",
        ],
      },
      {
        h: "Worked example: 2,048 bits at p = 1e-3",
        p: [
          "L = 6,144 and T = 2.577 × 10^9, so L × T = 1.583 × 10^13. At d = 27 the logical rate is 0.1 × (0.1)^14 = 1 × 10^-15, and the expected number of errors is 1.583 × 10^13 × 27 × 10^-15 = 0.43, which is above the budget. At d = 29 the rate is 0.1 × (0.1)^15 = 10^-16, and the expected number of errors is 1.583 × 10^13 × 29 × 10^-16 = 0.046, below the budget. So d = 29, and the lab's table shows a failure probability of 4.6 percent. The patch has 2 × 30^2 = 1,800 physical qubits, and 6,144 patches make 11.06 million. Adding 25 percent for magic-state production gives 13.8 million. The run time is T × d cycles of one microsecond: 2.577 × 10^9 × 29 × 10^-6 s = 74,732 seconds, which is 20.8 hours. The lab's code and the Python scripts on this page give the same figures.",
        ],
      },
      {
        h: "What changes with the error rate",
        p: [
          "The sweep table shows the physical error rate matters a great deal. At 1e-3 the model needs d = 29. At about 3e-4 it needs 19, and at 1e-4 only 15. The physical qubit count falls from 13.8 million to 6.1 million and then to 3.9 million, and the run time from 20.8 to 13.6 and to 10.7 hours. Near the threshold the opposite happens: at a rate of 1 in 316 the model needs a distance of 59 and 55.3 million physical qubits, and a rate of 1 percent or more has no solution at any distance. This is the reason hardware groups work so hard on the error rate: the cost of the machine is steeply nonlinear in it. Google's 2024 surface code experiment gives a real point of comparison. Its distance-7 memory of 101 qubits lost 0.143 percent per cycle, and each increase of the distance by two divided the error by 2.14. In the lab's formula the same step divides it by 10 at p = 1e-3. The fourth Python check extrapolates the measured factor: going from 0.143 percent at distance 7 to the 2 × 10^-16 that the lab's 2,048-bit run needs would take a distance of about 85, which shows how far today's devices are from the model's assumption. It is an extrapolation, not a prediction.",
        ],
        table: "sweep",
      },
      {
        h: "Why the distance steps by two",
        p: [
          "The code distance is taken odd in the lab, as is usual in these estimates, because an even distance corrects no more errors than the odd distance just below it. Moving from d to d + 2 adds one more error that the code can correct and multiplies the logical error rate by p/p_th. At p = 1e-3 that is a factor of 10 per step. So the failure probability falls by a factor of ten each time the distance grows by two, and the patch size grows by 2 (d + 3)^2 / (2 (d + 1)^2), about 14 percent at d = 29 (1,800 qubits become 2,048). The balance between the two explains the shape of the sweep table: a modest improvement in the error rate saves a lot of qubits, since the same failure budget is reached with a few fewer steps.",
        ],
      },
      {
        h: "What the model leaves out",
        list: [
          "The magic-state factories are represented by a flat 25 percent, which is the lab's placeholder. Real designs size them from the Toffoli rate.",
          "Toffoli gates are assumed to run one after another. A real machine may run many in parallel or may be limited by the time to read out and decode.",
          "No routing space between patches, and no idle qubits for lattice surgery.",
          "The formula for the logical rate is an approximation that depends on the decoder and on the noise model. Real noise is not uniform.",
          "A cycle time of one microsecond is an assumption. Superconducting machines are near it, and other technologies are slower.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Treating the physical error rate of a device as the only number that matters. The rate must be below threshold for all qubits and operations at once.",
          "Assuming the logical error rate does not depend on the length of the computation. The budget is per run.",
          "Forgetting that a lower error rate shrinks the machine and the time.",
          "Comparing the lab's numbers with a vendor roadmap that counts a different thing.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Error-rate sweep tab, n = 2048, and compare the four rows", href: "/shor-resource-lab" },
      { label: "Lab: Resources tab, set p to 1e-2.5 and watch the distance grow", href: "/shor-resource-lab" },
      { label: "Learn: quantum error correction", href: "/learn/quantum-error-correction" },
    ],
    faq: [
      { q: "What is the code distance?", a: "A measure of how many errors the code can correct. Larger distance means a lower logical error rate and more physical qubits." },
      { q: "Why are so many physical qubits needed per logical one?", a: "In the lab's model 1,800 for the 2,048-bit case, because the logical error rate must be about 10^-16 per qubit per cycle." },
      { q: "What is the threshold?", a: "The physical error rate below which adding qubits to the code reduces the logical error. The lab uses 1 percent as an assumption." },
      { q: "Is the formula exact?", a: "No. It is an approximation of a form that Fowler and co-workers fitted to simulations, with the lab's own rounder constants, and real rates depend on the decoder and the noise." },
      { q: "Why does a lower error rate cut the run time?", a: "A smaller distance means fewer cycles per Toffoli in the lab's model." },
    ],
    related: ["counting-logical-qubits-and-operations", "what-the-published-estimates-say-and-where-this-model-differs", "reproduce-the-shor-resource-lab-in-python"],
  },
  {
    slug: "what-the-published-estimates-say-and-where-this-model-differs",
    title: "What the published estimates say, and where this model differs",
    summary: "The headline figures from the best-known resource estimates for factoring RSA-2048, how the lab's simple model compares with them, which techniques account for the gaps, and what none of these numbers tell you.",
    minutes: 8,
    sections: [
      {
        h: "Two headline results",
        p: [
          "Two published estimates frame most public discussion. The first is by Craig Gidney and Martin Ekerå, posted in May 2019 and published in the journal Quantum in 2021. Its title states the result: factoring a 2,048-bit RSA integer in 8 hours using 20 million noisy qubits. It assumes a physical gate error rate of 10^-3, a surface code cycle of one microsecond, a reaction time of 10 microseconds and a square grid of qubits with nearest-neighbour connections. Its table for 2,048 bits lists about 20 million qubits and 5.1 hours per run, with a 31 percent chance that a run has to be repeated. The second is by Gidney alone, posted in May 2025. It keeps the same hardware assumptions and brings the figure to fewer than a million noisy qubits, with a running time of less than a week.",
          "The lab's model, with the same physical error rate and cycle time, gives 13.8 million physical qubits and 20.8 hours for 2,048 bits. Set against the 2019 headline, that is about 0.7 times the qubits and 2.6 times the time. Against the 2025 headline it is far larger in qubits, since the lab's model has none of the techniques that reduced them. The lab does not reproduce either paper, and its agreement with the 2019 numbers within a factor of three is partly luck.",
        ],
      },
      {
        h: "Why a simple model lands in the same range",
        p: [
          "The estimate is built from three multiplications: logical qubits times patch size, Toffoli count times code distance, and cycle time. Those three are the same in every serious estimate, and the choices that vary are the arithmetic constants and the way operations overlap in time. The lab's choices, 3n logical qubits, 0.3 n^3 Toffolis, and one operation at a time, sit inside the range spanned by the real designs. A model of this shape is therefore good for scaling questions, such as how the cost moves when the error rate halves or the key doubles, and poor for absolute answers.",
        ],
        table: "scaling",
      },
      {
        h: "Where the real designs gain",
        list: [
          "Parallelism. A real design can run many magic-state factories at once, so Toffolis are not strictly sequential. This is the main reason the 2019 time is shorter than the lab's.",
          "Cheaper arithmetic. The 2019 paper uses windowed arithmetic: small table lookups fuse several multiplications, and groups of controlled additions, into single lookup additions. The 2025 paper uses approximate residue arithmetic, which works with small residues instead of full n-bit registers.",
          "Better storage. The 2025 paper stores idle logical qubits in yoked surface codes, which cost less space than ordinary patches.",
          "Cheaper magic states. The 2025 paper replaces large distillation factories with magic state cultivation, which reduces the space the factories use.",
        ],
      },
      {
        h: "Worked example: reading the gap",
        p: [
          "Take the lab's 13.8 million physical qubits at p = 1e-3 and 2,048 bits, and the 2025 figure of under a million. The ratio is more than 13. If I try to account for it from the lab's table, the logical qubits cost 11.06 million of the 13.8 million through the patch size 2 (d + 1)^2 = 1,800 each. To get under one million, a design must either cut the patch size by an order of magnitude through a different way of storing idle qubits, or cut the logical qubit count, or both. That is the kind of saving the 2025 paper describes, with yoked surface codes for idle qubits and approximate residue arithmetic for fewer logical qubits. The lab cannot say whether a particular technique works. It can show how much of the cost each part of the machine carries, and that is its use.",
        ],
      },
      {
        h: "How to use the lab alongside the papers",
        p: [
          "A sensible use is to read a paper's assumptions off its first page, a physical error rate, a cycle time, a connectivity, and then enter the error rate and cycle time into the lab's Resources tab to see where a simple model lands. If the paper's answer is far from the lab's, the gap is information: it points to something the paper does better, such as parallel factories, or something it assumes that the lab does not. The calculator on this site that estimates the cost of breaking RSA is a separate tool with its own inputs, and the two can be compared in the same way.",
        ],
      },
      {
        h: "What none of these numbers say",
        list: [
          "When such a machine will exist. Nothing in an estimate depends on a date.",
          "Whether the assumed error rates and cycle times can be reached together at that scale on one device.",
          "Whether the classical control system and decoder can keep up. Estimates usually assume that they can.",
          "Whether a better algorithm will appear. Estimates have fallen by large factors between papers, and nothing says they cannot fall again.",
        ],
        p: [
          "The early demonstrations factored tiny numbers. In 2001 Vandersypen and co-workers factored 15 into 3 and 5 with seven nuclear spins in one molecule, using nuclear magnetic resonance. In 2012 a photonic experiment factored 21 with what its authors call a two-photon compiled algorithm, reusing one control qubit. In 2013 Smolin, Smith and Vargo showed that a compiled version of the algorithm can factor any product of two distinct odd primes with just two coherent qubits, so the difficulty of such a demonstration depends on the length of the period found, not on the size of the number. The gap between these demonstrations and a 2,048-bit factoring run is many orders of magnitude in qubits and gates, and the estimates are a measure of that gap.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Quoting 20 million qubits as the current requirement. The 2025 figure is lower, and later work may be lower again.",
          "Using the lab's output as a forecast. It is an illustration of how the pieces scale.",
          "Mixing physical and logical counts when comparing papers.",
          "Taking the absence of a machine today as proof that estimates are wrong. They are conditional statements.",
        ],
      },
    ],
    tryIt: [
      { label: "Research: Gidney and Ekerå, RSA-2048 with 20 million qubits (2019)", href: "/research/gidney-ekera-rsa-20-million-qubits-2019" },
      { label: "Research: Gidney, RSA-2048 with under a million qubits (2025)", href: "/research/gidney-rsa-million-qubits-2025" },
      { label: "Calculator: RSA break resource estimator", href: "/calculators/rsa-break-resource-estimator" },
    ],
    faq: [
      { q: "How many qubits to break RSA-2048?", a: "The 2019 estimate gave about 20 million noisy qubits and 8 hours, and the 2025 estimate fewer than a million and less than a week, both at a physical error rate of 10^-3. The lab's own model gives 13.8 million and 20.8 hours." },
      { q: "Why does the lab differ from the papers?", a: "It is a simple model with sequential operations, flat factory overhead and no special storage techniques." },
      { q: "Is the lab's model wrong?", a: "It is deliberately rough. It is meant to show how cost scales, not to predict a particular design." },
      { q: "Have real machines factored large numbers?", a: "No. The demonstrations in the sources factor 15 and 21, and a 2013 paper showed that compiled versions can make any such demonstration look larger than it is." },
      { q: "Do estimates keep falling?", a: "They have fallen by large factors between papers. That is a reason for caution about any single figure." },
    ],
    related: ["counting-logical-qubits-and-operations", "error-correction-turns-logical-into-physical", "reproduce-the-shor-resource-lab-in-python"],
  },
  {
    slug: "reproduce-the-shor-resource-lab-in-python",
    title: "Reproduce the Shor resource lab in Python with NumPy",
    summary: "A script that counts the working bases for small N, computes the exact period-finding distribution with a Fourier transform, recovers the period with continued fractions, and evaluates the resource model, with its real output.",
    minutes: 7,
    sections: [
      {
        h: "Why a second implementation",
        p: [
          "The lab's period distribution is computed from a closed formula, a ratio of sines summed over the possible values of the second register. A mistake in that formula would give plausible-looking peaks. So the script checks it against code that does not use the formula: for each possible value b of the second register, build the indicator of the exponents x with a^x equal to b, take its fast Fourier transform, square, and add. The two methods agree on the probability that one run recovers the period, to six decimals, for five combinations of N, base and register size. The same script counts working bases by trying them all, and evaluates the resource model with its own arithmetic. The script below is that check with four cases, and the Python checks in the next guide add a gate-by-gate circuit.",
          "The script cannot test the resource model against nature. It can only check that the arithmetic of the model is done as described, which it does. The model's assumptions are the assumptions of the previous guides.",
        ],
      },
      {
        h: "The script",
        code: [{ title: "Bases, period finding and the resource model in NumPy", code: DEMO, note: "Output when run for this page on 14 December 2026:\nN= 15:   7 coprime bases,   6 give a factor (85.7%)\nN= 21:  11 coprime bases,   6 give a factor (54.5%)\nN= 35:  23 coprime bases,  18 give a factor (78.3%)\nN= 77:  59 coprime bases,  30 give a factor (50.8%)\nN=143: 119 coprime bases,  90 give a factor (75.6%)\nN=15 a=7 m= 8 r= 4: total prob 1.000000, one run gives r 0.5000, no result 0.5000\nN=21 a=2 m=10 r= 6: total prob 1.000000, one run gives r 0.3307, no result 0.6691\nN=35 a=2 m=12 r=12: total prob 1.000000, one run gives r 0.3307, no result 0.6693\nN=21 a=2 m= 6 r= 6: total prob 1.000000, one run gives r 0.2858, no result 0.7109\nn=1024 p=1e-3:  3072 logical, 2^28.3 Toffoli, d=27, 6.0 million physical, 2.4 hours\nn=2048 p=1e-3:  6144 logical, 2^31.3 Toffoli, d=29, 13.8 million physical, 20.8 hours\nn=4096 p=1e-3: 12288 logical, 2^34.3 Toffoli, d=31, 31.5 million physical, 177.5 hours\nn=2048 p=3e-03: d=57,  51.7 million physical,  40.8 hours\nn=2048 p=1e-03: d=29,  13.8 million physical,  20.8 hours\nn=2048 p=3e-04: d=19,   6.1 million physical,  13.6 hours\nn=2048 p=1e-04: d=15,   3.9 million physical,  10.7 hours" }],
      },
      {
        h: "How to read it",
        list: [
          "Bases: for N = 15, 6 of 7 coprime bases work, for N = 21 6 of 11, for N = 35 18 of 23, for N = 77 30 of 59 and for N = 143 90 of 119. These match the lab's table.",
          "Period finding: the total probability is 1.000000 in each case. For N = 15 the one-run success is exactly 0.5. For N = 21 with 10 register bits and for N = 35 with 12 it is 0.3307, one third less a small blur. With 6 register bits for N = 21 it falls to 0.2858.",
          "Resources: 2,048 bits at a physical error rate of 1e-3 needs distance 29, 13.8 million physical qubits and 20.8 hours. At 1e-4 it needs distance 15, 3.9 million qubits and 10.7 hours. The script's third error rate is 3e-3, where the distance is 57, and the lab's sweep uses 10^-2.5, about 3.16e-3, where it is 59.",
        ],
      },
      {
        h: "How the three blocks fit together",
        p: [
          "The first block is purely classical. It steps through the powers of each base to find the true period, applies the identity from the second guide, and counts successes. The second block replaces the true period with what the quantum computer would produce. For each base it builds the exact distribution of measured values and then applies the recovery rule to every possible value, adding up the probability of each recovered denominator. The word recover here means smallest convergent denominator whose power of the base is 1, which is the same rule as the lab's. The third block is the resource model, a few lines of arithmetic: logical qubits, Toffoli count, a loop that raises the distance by 2 until the expected number of logical errors is below the budget, then the patch size and the run time.",
          "Because the three blocks share nothing, an error in one cannot hide an error in another. That independence is the reason for writing the check as a separate script and not as a test inside the lab.",
        ],
      },
      {
        h: "What the script does not show",
        p: [
          "It does not simulate the quantum circuit gate by gate. The distribution is the exact output of an ideal circuit, written down, not simulated, and a gate-level simulation of even 30 qubits would be far larger than anything here. It does not model noise, and a real machine's output would be flatter. It does not factor any number that a classical computer could not factor in microseconds, and the point of the numbers is the mechanism, not the task.",
        ],
      },
      {
        h: "Worked example: changing the script",
        list: [
          "Replace the list of cases in the second block with (91, 3, 14). The fifth Python check ran it: the period is 6, one run recovers it with probability 0.3332, and the fraction of j coprime to 6 is one third. Register bits of 14 give Q = 16,384, above N squared = 8,281.",
          "Add a loop over m from 4 to 12 for N = 21 and a = 2. In the fifth Python check the recovery probability is 0 at m = 4, where the register is too small for a period of 6, then 0.2295, 0.2858 and 0.3135, reaching 0.3327 at m = 12, close to one third.",
          "Change the cost model's per_bit to 2. In the fifth Python check the logical qubit count falls by a third, to 4,096, the distance stays at 29, and the physical count falls by exactly a third, from 13.82 to 9.22 million.",
        ],
      },
      {
        h: "Limits and common mistakes",
        list: [
          "Reading agreement with the lab as evidence about real machines. It shows that the lab's code does what it says.",
          "Trying a register of many bits with the FFT approach. The array has 2^m entries and a loop over the values of b, so it is slow beyond about 16 bits.",
          "Changing the cost model's constants and treating the output as a forecast.",
          "Forgetting that the base counts here use the true period, and a real run adds the chance of an unlucky measurement.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Choosing a base tab, to compare with the first block of output", href: "/shor-resource-lab" },
      { label: "Lab: Period finding tab at N = 21, a = 2, m = 10 and m = 6", href: "/shor-resource-lab" },
      { label: "Guide: Error correction turns logical qubits into physical ones", href: "#error-correction-turns-logical-into-physical" },
    ],
    faq: [
      { q: "Do I need a quantum library?", a: "Not for this script, which uses NumPy and the standard library only. The first Python check in the next guide uses Qiskit." },
      { q: "How long does it take?", a: "A few seconds." },
      { q: "Will I get the same numbers?", a: "Yes, nothing in it is random." },
      { q: "Why use a Fourier transform in the check?", a: "It computes the measurement distribution without using the lab's closed formula, so it is an independent test." },
      { q: "Can I scale it to 2,048 bits?", a: "Not the period finding, which needs 2^m entries. The resource model is arithmetic and scales to any size." },
    ],
    related: ["the-quantum-step-and-continued-fractions", "choosing-the-base-and-how-often-it-fails", "error-correction-turns-logical-into-physical"],
  },
  {
    slug: "check-shor-resources-in-python",
    title: "Check the lab in Python",
    summary: "Five scripts that test the lab from other directions: order finding built gate by gate in Qiskit, Shor's bound on good bases checked for every odd N up to 3,000, the semiclassical Fourier transform, the resource model against published constants and a measured error-suppression factor, and the variants suggested in the previous guide.",
    minutes: 12,
    sections: [
      {
        h: "What these checks are for",
        p: [
          "The lab computes its period-finding distribution from a closed formula, counts working bases by trying them, and evaluates a resource model of its own. The NumPy script in the previous guide repeats those calculations with different code. The five scripts below go further, with no code shared with the lab, and each tests a statement from a source as well. The output under each is what it printed when it was run for this page on 14 December 2026.",
          "Where a check tests a statement from a paper, such as Shor's bound or the semiclassical Fourier transform, it tests it on examples. That shows the code and the statement agree on those examples. The proofs are in the papers.",
        ],
      },
      {
        h: "Check 1: order finding, gate by gate",
        p: [
          "The first script builds order finding in Qiskit from gates: Hadamards on the control register, a controlled multiplication by a^(2^k) modulo N for each control qubit, written as a permutation of the work register, and an inverse quantum Fourier transform. It then reads the probabilities of the control register from the state vector.",
          "For N = 15 with bases 7 and 2, N = 21 with 6 and 7 control qubits and N = 35 with 7, the circuit and the lab's closed formula agree to 7 × 10⁻¹⁴ or better on every outcome. For N = 15 the outcomes are exactly 0, Q/4, Q/2 and 3Q/4 with a quarter each, and for N = 21 the six blurred peaks of a period of 6 show up.",
        ],
        code: [{ title: "Check 1: order finding built gate by gate in Qiskit", code: CHECK1, note: "Output when run for this page on 14 December 2026:\nN=15 a=7 m=4 r=4 qubits=8: max gap 9.7e-15, sum 1.000000, top y 0:0.2500, 4:0.2500, 8:0.2500, 12:0.2500\nN=15 a=2 m=6 r=4 qubits=10: max gap 6.8e-15, sum 1.000000, top y 0:0.2500, 16:0.2500, 32:0.2500, 48:0.2500\nN=21 a=2 m=6 r=6 qubits=11: max gap 2.5e-14, sum 1.000000, top y 0:0.1670, 11:0.1142, 32:0.1670, 43:0.1142\nN=21 a=2 m=7 r=6 qubits=12: max gap 2.9e-14, sum 1.000000, top y 0:0.1667, 21:0.1140, 64:0.1667, 85:0.1140\nN=35 a=2 m=7 r=12 qubits=13: max gap 7.0e-14, sum 1.000000, top y 0:0.0835, 32:0.0835, 64:0.0835, 96:0.0835" }],
      },
      {
        h: "Check 2: how often a base works",
        p: [
          "The second script tests the bound in Shor's paper, that a random x gives a factor with probability at least 1 − 1/2^(k−1), where k is the number of distinct odd prime factors of N. It goes through every odd N from 15 to 3,000 with at least two odd prime factors and every base coprime to N, including 1.",
          "No N falls below the bound. With two prime factors the lowest fraction is exactly one half, reached at N = 21 and N = 77. With three it is exactly three quarters, at N = 231, and with four the lowest is 0.9375, above the bound of 0.875. The script also prints how many runs are needed for a 99 percent chance of success: 7 when each run succeeds half the time, and 12 when it succeeds a third of the time.",
        ],
        code: [{ title: "Check 2: Shor's bound on good bases", code: CHECK2, note: "Output when run for this page on 14 December 2026:\nk=2 distinct odd primes: bound 0.5000, lowest fraction 0.5000 at N=21\nk=3 distinct odd primes: bound 0.7500, lowest fraction 0.7500 at N=231\nk=4 distinct odd primes: bound 0.8750, lowest fraction 0.9375 at N=1155\nN=   15 k=2: 6/8 coprime bases work = 0.7500 (bound 0.5000)\nN=   21 k=2: 6/12 coprime bases work = 0.5000 (bound 0.5000)\nN=   35 k=2: 18/24 coprime bases work = 0.7500 (bound 0.5000)\nN=   77 k=2: 30/60 coprime bases work = 0.5000 (bound 0.5000)\nN=  143 k=2: 90/120 coprime bases work = 0.7500 (bound 0.5000)\nN=  105 k=3: 42/48 coprime bases work = 0.8750 (bound 0.7500)\nN= 1155 k=4: 450/480 coprime bases work = 0.9375 (bound 0.8750)\nsuccess 0.5: fail 3 times 0.1250, fail 5 times 0.0312, runs for 99% 7\nsuccess 0.331: fail 3 times 0.2994, fail 5 times 0.1340, runs for 99% 12\nsuccess 0.543: fail 3 times 0.0954, fail 5 times 0.0199, runs for 99% 6" }],
      },
      {
        h: "Check 3: the Fourier transform one qubit at a time",
        p: [
          "The third script compares two ways of doing the final Fourier transform on the order-finding state. One applies the full inverse transform and then measures. The other follows Griffiths and Niu: it measures the control qubits one at a time, and before each measurement applies a phase that depends only on the results already read.",
          "The two give the same probability for every outcome, to 6 × 10⁻¹⁶, for N = 15, 21 and 35. The semiclassical version needs no two-qubit gates in the transform, against m(m − 1)/2 controlled phases in the full one. Since each control qubit is touched only by its own multiplication and then measured, one physical qubit can be reused for all of them, which is the trick in Beauregard's circuit with 2n + 3 qubits.",
        ],
        code: [{ title: "Check 3: the semiclassical Fourier transform", code: CHECK3, note: "Output when run for this page on 14 December 2026:\nN=15 a=7 m=4: max gap 1.7e-16, sums 1.000000 1.000000, two-qubit gates in the transform: 6 for the full one, 0 for the semiclassical one\nN=21 a=2 m=6: max gap 4.2e-16, sums 1.000000 1.000000, two-qubit gates in the transform: 15 for the full one, 0 for the semiclassical one\nN=35 a=2 m=7: max gap 6.2e-16, sums 1.000000 1.000000, two-qubit gates in the transform: 21 for the full one, 0 for the semiclassical one" }],
      },
      {
        h: "Check 4: the resource model against the papers",
        p: [
          "The fourth script reruns the lab's resource model at 2,048 bits and p = 1e-3, then changes one thing at a time: the full Gidney and Ekerå counts with their smaller terms, and Fowler and co-workers' constants for the logical error rate and the patch size. It then uses the error suppression measured in Google's 2024 distance-7 experiment.",
          "The smaller terms in the Gidney and Ekerå counts add 1.8 percent to the Toffoli count and change the answer from 13.82 to 13.93 million physical qubits. Fowler's constants raise the distance from 29 to 37 and the machine to 40.93 million, because their threshold is lower and their patch larger. The measured factor of 2.14 per step, against 10 in the lab's formula, would put the distance near 85 if it held all the way. The product of logical qubits and Toffolis grows 16 times when n doubles, as the guide on counting says.",
        ],
        code: [{ title: "Check 4: the resource model against published constants", code: CHECK4, note: "Output when run for this page on 14 December 2026:\nLab default, n=2048, p=1e-3: 6144 logical, 2.5770e+09 Toffoli, d=29, 13.82 million physical, 20.8 hours\nGidney-Ekera abstract formulas at n=2048: 3n + 0.002 n lg n = 6189 logical, 0.3 n^3 + 0.0005 n^3 lg n = 2.6242e+09 Toffoli (1.8% above 0.3 n^3)\nLab model with those counts: d=29, 13.93 million physical, 21.1 hours\nLab model with Fowler et al. constants (A=0.03, p_th=0.57%, (2d-1)^2 per patch): d=37, 40.93 million physical, 26.5 hours\nLab model: each step of 2 in d divides the logical error by p_th/p = 10 at p=1e-3, 5.70 with Fowler's threshold\nRate per qubit-cycle the lab's run needs: 2.18e-16\nStarting from 1.43e-3 at d=7 and dividing by 2.14 per step: 38.8 steps, d about 85\nn=1024: logical x Toffoli = 9.896e+11, ratio to n=1024: 1\nn=2048: logical x Toffoli = 1.583e+13, ratio to n=1024: 16\nn=4096: logical x Toffoli = 2.533e+14, ratio to n=1024: 256" }],
      },
      {
        h: "Check 5: the suggested variants, run",
        p: [
          "The fifth script runs the three changes that the previous guide suggests trying: the case N = 91 with base 3 and 14 register bits, a sweep of the register size for N = 21, and a cost model with two logical qubits per bit instead of three.",
          "For N = 91 one run recovers the period of 6 with probability 0.3332, next to the one third expected from the fraction of j coprime to 6. For N = 21 the recovery probability rises from 0 with 4 register bits to 0.3327 with 12. With two logical qubits per bit the distance stays at 29, so the physical count falls by exactly a third, to 9.22 million.",
        ],
        code: [{ title: "Check 5: the variants of the reproduction script", code: CHECK5, note: "Output when run for this page on 14 December 2026:\nN=91 a=3 m=14 r=6: one run gives r 0.3332, fraction of j coprime to r 0.3333\nN=21 a=2 m= 4: one run gives r 0.0000\nN=21 a=2 m= 5: one run gives r 0.2295\nN=21 a=2 m= 6: one run gives r 0.2858\nN=21 a=2 m= 7: one run gives r 0.3135\nN=21 a=2 m= 8: one run gives r 0.3229\nN=21 a=2 m= 9: one run gives r 0.3282\nN=21 a=2 m=10: one run gives r 0.3307\nN=21 a=2 m=11: one run gives r 0.3320\nN=21 a=2 m=12: one run gives r 0.3327\nper_bit=3: 6144 logical, d=29, 13.82 million physical\nper_bit=2: 4096 logical, d=29, 9.22 million physical" }],
      },
      {
        h: "What the checks do not show",
        list: [
          "They use numbers small enough to simulate. Nothing here runs Shor's algorithm on a number that a classical computer could not factor at once.",
          "The circuit in check 1 treats each modular multiplication as one gate, so it says nothing about gate counts or depth.",
          "Check 4 compares formulas with different constants. It does not reproduce either Gidney paper, which use many techniques the lab does not model.",
          "None of the checks models noise on the small circuits.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Period finding tab, N = 21, a = 2, m = 6", href: "/shor-resource-lab" },
      { label: "Lab: Resources tab, n = 2048, p = 1e-3", href: "/shor-resource-lab" },
      { label: "Guide: What the papers report", href: "#what-the-papers-report-on-shor-resources" },
    ],
    faq: [
      { q: "What do I need to run the scripts?", a: "Python 3 with NumPy for checks 2 to 5, and Qiskit for check 1. They were run with Python 3.13, NumPy 2.5 and Qiskit 2.6." },
      { q: "Why build the circuit when the formula already works?", a: "The formula is a shortcut written down from the mathematics. The circuit uses only gates, so agreement shows that the shortcut is what the gates produce." },
      { q: "Does check 1 count gates?", a: "No. Each modular multiplication is one large gate. A real machine would break it into many Toffoli and other gates, which is what the resource guides count." },
      { q: "Why does check 2 include the base 1?", a: "Shor's bound is about a random x modulo N, which includes 1. The lab's table starts at 2, so its fractions are slightly higher." },
      { q: "Is the distance of about 85 a prediction?", a: "No. It assumes the measured suppression factor of 2.14 stays the same at every distance, which nobody has shown. It only shows the size of the gap between one device and the model." },
    ],
    related: ["reproduce-the-shor-resource-lab-in-python", "error-correction-turns-logical-into-physical", "the-quantum-step-and-continued-fractions"],
  },
  {
    slug: "what-the-papers-report-on-shor-resources",
    title: "What the papers report",
    summary: "What each source on this page says, in a few lines: Shor's algorithm and its bounds, the semiclassical Fourier transform and the 2n + 3 qubit circuit, the error-correction constants, the 2019 and 2025 estimates for RSA-2048, a measured surface code, and the small factoring demonstrations.",
    minutes: 9,
    sections: [
      {
        h: "The algorithm",
        p: [
          "Shor posted the full paper to arXiv in August 1995, after a preliminary version at a conference in November 1994. It gives polynomial-time quantum algorithms for factoring and discrete logarithms. For factoring it chooses q, the power of 2 with n² ≤ q < 2n², and uses a continued fraction expansion of the measured c/q to find d/r, noting that because q > n² at most one fraction with denominator below n lies within 1/2q. It proves that a random x gives a factor with probability at least 1 − 1/2^(k−1) for k distinct odd prime factors, and names the number field sieve, with running time exp(c (log n)^(1/3) (log log n)^(2/3)), as the best classical method.",
          "The first two Python checks on this page confirm, on small numbers, that the circuit produces the distribution the lab computes and that no odd N up to 3,000 falls below the bound.",
        ],
      },
      {
        h: "Fewer qubits",
        p: [
          "Griffiths and Niu showed in 1995 that the Fourier transform before the final measurement can be done semiclassically: each measured qubit sends a classical signal that sets how the next one is measured, so the two-qubit gates become one-qubit gates under classical control. Beauregard used this in 2002 for a circuit with 2n + 3 qubits, O(n³ lg n) gates and depth O(n³), stating that only one controlling qubit is needed. The third Python check shows the two forms of the transform agree.",
        ],
      },
      {
        h: "Error correction constants",
        p: [
          "Fowler, Mariantoni, Martinis and Cleland fitted the logical error rate of a surface code as about 0.03 (p/p_th)^((d+1)/2), with a threshold of 0.57 percent per step, and counted (2d − 1)² qubits for a patch. Their 2012 estimate for a 2,000-bit number came to about 4,000 logical qubits and about a billion physical qubits once the production of special states was included, for about a day. Jones showed that a Toffoli gate needs only four T gates plus Clifford operations, against seven in the textbook circuit. The lab's model uses rounder constants, A = 0.1 and a 1 percent threshold, and the fourth Python check shows that Fowler's would nearly triple the machine.",
        ],
      },
      {
        h: "The RSA-2048 estimates",
        p: [
          "Gidney and Ekerå, in 2019, combined earlier techniques with windowed arithmetic and gave abstract counts of 3n + 0.002 n lg n logical qubits and 0.3 n³ + 0.0005 n³ lg n Toffolis. With a 10^-3 error rate, a 1 microsecond cycle, a 10 microsecond reaction time and a nearest-neighbour grid, their table for 2,048 bits lists about 20 million qubits, code distance 27 and 5.1 hours per run, and they claim a hundredfold lower space-time volume than earlier comparable estimates.",
          "Gidney, in 2025, kept the same hardware assumptions and brought the count under a million noisy qubits, with less than a week of running time. The paper credits approximate residue arithmetic, yoked surface codes for idle logical qubits and magic state cultivation, and reports a Toffoli count more than 100 times lower than a 2024 design by Chevignard, Fouque and Schrottenloher.",
        ],
      },
      {
        h: "A measured surface code",
        p: [
          "Google's 2024 experiment ran a distance-7 surface code memory on 101 qubits with 0.143 percent error per cycle, below threshold. Each increase of the distance by two divided the logical error by 2.14, and the cycle took 1.1 microseconds. Both numbers are close to the assumptions of the estimates in cycle time, and far from them in error suppression: the lab's formula divides by 10 per step at p = 10^-3.",
        ],
      },
      {
        h: "The factoring demonstrations",
        p: [
          "Vandersypen and co-workers factored 15 in 2001 with seven nuclear spins in one molecule, using room-temperature liquid-state nuclear magnetic resonance. Martín-López and co-workers factored 21 with photons in 2012, reusing one control qubit, and describe their circuit as a two-photon compiled algorithm. Smolin, Smith and Vargo then showed that compiled versions can factor any product of two distinct odd primes with two coherent qubits, because the difficulty of a run depends on the length of the period, not on the size of the number.",
        ],
      },
      {
        h: "How to read a resource estimate",
        list: [
          "Check whether a qubit count is logical or physical.",
          "Check the assumed physical error rate, cycle time and reaction time, and compare them with what a real device has shown.",
          "Check whether the time is per run or expected over repeats.",
          "Check what the estimate leaves out, such as routing, decoding or the factories for special states.",
          "Check the date. The best estimates in these sources fell by about a factor of 20 between 2019 and 2025.",
        ],
        callout: "The 2019 estimate is about 20 million qubits and 8 hours, and the 2025 one fewer than a million qubits and less than a week, both at a physical error rate of 10^-3 with a 1 microsecond cycle. The lab's simple model lands at 13.8 million and 20.8 hours because it shares the 2019 counts and is optimistic about error correction.",
      },
    ],
    tryIt: [
      { label: "Lab: Resources tab, n = 2048", href: "/shor-resource-lab" },
      { label: "Research: Gidney and Ekerå, RSA-2048 with 20 million qubits (2019)", href: "/research/gidney-ekera-rsa-20-million-qubits-2019" },
      { label: "Research: Gidney, RSA-2048 with under a million qubits (2025)", href: "/research/gidney-rsa-million-qubits-2025" },
    ],
    faq: [
      { q: "Why is the 2019 title 8 hours when the table says 5.1 hours per run?", a: "A run has to be repeated about 31 percent of the time, and the paper says it would be repeated roughly 1.4 times on average. Its title figure comes from an estimation script that makes its simplifications in a different way." },
      { q: "Did the 2025 paper assume better hardware?", a: "No. It keeps the 2019 assumptions: a 10^-3 gate error rate, a 1 microsecond cycle, a 10 microsecond reaction time and nearest-neighbour connections." },
      { q: "Why did Fowler and co-workers need about a billion qubits?", a: "Their 2012 estimate for a 2,000-bit number included the large factories for the special states that Toffoli gates need. Later designs made those far cheaper." },
      { q: "Was 15 factored without shortcuts?", a: "The sources on this page do not settle how far the 2001 circuit was simplified. The 2013 paper by Smolin, Smith and Vargo explains why compiled demonstrations of this kind say little about the size of number that a machine could factor." },
      { q: "Will the estimates keep falling?", a: "They fell from about a billion qubits in 2012 to 20 million in 2019 and under a million in 2025 in these sources. Nothing in them says the fall has stopped." },
    ],
    related: ["what-the-published-estimates-say-and-where-this-model-differs", "error-correction-turns-logical-into-physical", "check-shor-resources-in-python"],
  },
];

export function getGuide(slug: string): ShGuide | undefined {
  return guides.find((g) => g.slug === slug);
}
