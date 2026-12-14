import type { Reference } from "@/lib/content/gatesGuide";

export const SHOR_REVIEWED = "14 December 2026";

export type SSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  table?: "bases15" | "powers" | "peaks15" | "cf21" | "success" | "shots" | "counting" | "scale";
  code?: { title: string; code: string; note?: string }[];
};

export type ShorGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: SSection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: Reference[] = [
  { label: "P. W. Shor, “Polynomial-time algorithms for prime factorization and discrete logarithms on a quantum computer” (arXiv quant-ph/9508027)", url: "https://arxiv.org/pdf/quant-ph/9508027", note: "The original paper. Used for the choice N² ≤ Q < 2N², the continued-fraction step, the success bound 1 − 1/2^(k−1), the reduction of factoring to order finding credited to Miller, and the discrete-logarithm algorithm." },
  { label: "C. Gidney and M. Ekerå, “How to factor 2048 bit RSA integers in 8 hours using 20 million noisy qubits” (arXiv 1905.09749)", url: "https://arxiv.org/abs/1905.09749", note: "The 2019 estimate: 3n + 0.002 n lg n logical qubits, a gate error rate of 10⁻³ and a 1 microsecond surface code cycle." },
  { label: "C. Gidney, “How to factor 2048 bit RSA integers with less than a million noisy qubits” (arXiv 2505.15917)", url: "https://arxiv.org/abs/2505.15917", note: "The 2025 estimate: less than a million noisy qubits and less than a week, with the same error rate and cycle time." },
  { label: "A. G. Fowler, M. Mariantoni, J. M. Martinis and A. N. Cleland, “Surface codes: Towards practical large-scale quantum computation” (arXiv 1208.0928)", url: "https://arxiv.org/pdf/1208.0928", note: "The 2012 estimate of about a billion physical qubits for about a day to factor a 2,000-bit number." },
  { label: "L. M. K. Vandersypen et al., “Experimental realization of Shor’s quantum factoring algorithm using nuclear magnetic resonance” (arXiv quant-ph/0112176)", url: "https://arxiv.org/abs/quant-ph/0112176", note: "Factoring 15 with seven nuclear spins in a molecule, 2001." },
  { label: "J. A. Smolin, G. Smith and A. Vargo, “Pretending to factor large numbers on a quantum computer” (arXiv 1301.7007)", url: "https://arxiv.org/abs/1301.7007", note: "Why compiled demonstrations that use the answer say little, and why the period length is the right measure of difficulty." },
  { label: "L. Chen et al., NIST, “Report on Post-Quantum Cryptography”, NISTIR 8105 (April 2016)", url: "https://nvlpubs.nist.gov/nistpubs/ir/2016/NIST.IR.8105.pdf", note: "Which common algorithms a large quantum computer would break, and the case for preparing early." },
];

const CHECK1 = `from math import gcd

# Every base a for the lab's sample N: lucky gcd, odd period,
# a^(r/2) = -1, or works. Also checks that r divides phi(N).
def order(a, n):
    x, r = a % n, 1
    while x != 1:
        x, r = x * a % n, r + 1
    return r

def odd_prime_factors(n):
    out, p = set(), 3
    while p * p <= n:
        while n % p == 0:
            out.add(p)
            n //= p
        p += 2
    if n > 1:
        out.add(n)
    return out

for n in [15, 21, 33, 35, 77, 91, 143]:
    phi = sum(1 for a in range(1, n) if gcd(a, n) == 1)
    lucky = odd = trap = good = 0
    for a in range(2, n):
        if gcd(a, n) > 1:
            lucky += 1
            continue
        r = order(a, n)
        assert phi % r == 0
        if r % 2:
            odd += 1
        elif pow(a, r // 2, n) == n - 1:
            trap += 1
        else:
            good += 1
            h = pow(a, r // 2, n)
            assert gcd(h - 1, n) * gcd(h + 1, n) == n
    k = len(odd_prime_factors(n))
    share = good / (phi - 1)
    print(f"N={n}: lucky {lucky}, odd {odd}, trap {trap}, works {good}, share {100 * share:.1f}%, bound {100 * (1 - 1 / 2 ** (k - 1)):.0f}%")`;

const CHECK2 = `import numpy as np

# N = 15, a = 7, t = 8 counting qubits. Build the counting-register state
# for each work-register outcome, apply a discrete Fourier transform, and
# add up the probabilities. Compare with the closed formula.
N, a, t = 15, 7, 8
Q = 2 ** t
vals = [pow(a, x, N) for x in range(Q)]
P = np.zeros(Q)
for v in set(vals):
    psi = np.array([1.0 if vals[x] == v else 0.0 for x in range(Q)])
    psi /= np.sqrt(Q)
    amp = np.fft.fft(psi) / np.sqrt(Q)
    P += np.abs(amp) ** 2
r = 4
formula = np.zeros(Q)
for y in range(Q):
    th = 2 * np.pi * ((y * r) % Q) / Q
    M = Q // r
    s = np.sin(th / 2)
    f = M * M if abs(s) < 1e-12 else (np.sin(M * th / 2) / s) ** 2
    formula[y] = r * f / Q ** 2
print("nonzero outcomes", [(y, round(float(P[y]), 4)) for y in range(Q) if P[y] > 1e-9])
print("largest gap to formula", f"{np.abs(P - formula).max():.1e}", " total", round(P.sum(), 6))`;

const CHECK3 = `import numpy as np
from fractions import Fraction

# N = 21, a = 2, t = 9. Exact distribution by Fourier transform, then
# the nearest fraction with denominator below N, on the strongest outcomes.
N, a, t = 21, 2, 9
Q = 2 ** t
vals = [pow(a, x, N) for x in range(Q)]
P = np.zeros(Q)
for v in set(vals):
    psi = np.array([1.0 if vals[x] == v else 0.0 for x in range(Q)]) / np.sqrt(Q)
    P += np.abs(np.fft.fft(psi) / np.sqrt(Q)) ** 2
top = sorted(range(Q), key=lambda y: -P[y])[:8]
for y in sorted(top):
    if y == 0:
        print(f"y=0 P={P[0]:.4f} carries no information")
        continue
    f = Fraction(y, Q).limit_denominator(N - 1)
    d = f.denominator
    r = next((d * m for m in range(1, 9) if pow(a, d * m, N) == 1), None)
    near = min(abs(y / Q - k / 6) for k in range(6))
    print(f"y={y} P={P[y]:.4f} y/Q={y / Q:.4f} fraction {f} -> r {r}  within 1/(2Q) of a multiple of 1/6: {near <= 1 / (2 * Q)}")`;

const CHECK4 = `import numpy as np
from math import gcd

# Exact single-run success for several (a, N), with the lab's
# post-processing: every convergent with denominator up to N,
# largest first, testing d, 2d, ..., 8d.
def order(a, n):
    x, r = a % n, 1
    while x != 1:
        x, r = x * a % n, r + 1
    return r

def dist(a, n, t):
    Q, r = 2 ** t, order(a, n)
    vals = np.array([pow(a, x, n) for x in range(Q)])
    P = np.zeros(Q)
    for v in range(r):
        target = pow(a, v, n)
        psi = (vals == target).astype(float) / np.sqrt(Q)
        P += np.abs(np.fft.fft(psi) / np.sqrt(Q)) ** 2
    return P, r

def convergents(y, Q, maxden):
    out, a_, b_ = [], y, Q
    h1, h0, k1, k0 = 1, 0, 0, 1
    while b_:
        q = a_ // b_
        h, k = q * h1 + h0, q * k1 + k0
        if k > maxden:
            break
        out.append(k)
        h0, h1, k0, k1 = h1, h, k1, k
        a_, b_ = b_, a_ - q * b_
    return out

def stats(a, n, t):
    P, r = dist(a, n, t)
    Q = 2 ** t
    pr = pf = 0.0
    for y in range(Q):
        if P[y] < 1e-12 or y == 0:
            continue
        found = 0
        for d in reversed(convergents(y, Q, n)):
            for m in range(1, 9):
                if d * m > n:
                    break
                if pow(a, d * m, n) == 1:
                    found = d * m
                    break
            if found:
                break
        if found == r:
            pr += P[y]
            if r % 2 == 0 and pow(a, r // 2, n) != n - 1:
                pf += P[y]
    return r, pr, pf

def tq(n):
    t = 1
    while 2 ** t < n * n:
        t += 1
    return min(t, 15)

for a, n in [(7, 15), (2, 21), (5, 21), (2, 35), (2, 143), (3, 143)]:
    r, pr, pf = stats(a, n, tq(n))
    print(f"N={n} a={a} r={r} t={tq(n)} period {100 * pr:.1f}% factors {100 * pf:.1f}%")
print("N=21 a=2:", ", ".join(f"t={t} {100 * stats(2, 21, t)[1]:.1f}%" for t in range(5, 12)))`;

const CHECK5 = `import numpy as np
from qiskit import QuantumCircuit
from qiskit.circuit.library import UnitaryGate, QFTGate
from qiskit.quantum_info import Statevector

# Shor's period finding for N = 15, a = 7 as a Qiskit circuit:
# 8 counting qubits, a 4-qubit work register, controlled
# multiplication by 7^(2^j) mod 15 as permutation gates.
N, a, t, w = 15, 7, 8, 4

def mult_gate(m):
    U = np.zeros((2 ** w, 2 ** w))
    for x in range(2 ** w):
        U[(m * x) % N if x < N else x, x] = 1
    return UnitaryGate(U, label=f"x{m}")

qc = QuantumCircuit(t + w)
qc.h(range(t))
qc.x(t)  # work register starts at 1
for j in range(t):
    qc.append(mult_gate(pow(a, 2 ** j, N)).control(1), [j] + list(range(t, t + w)))
qc.append(QFTGate(t).inverse(), range(t))
probs = Statevector(qc).probabilities_dict(qargs=list(range(t)))
for key, p in sorted(probs.items(), key=lambda kv: int(kv[0], 2)):
    if p > 1e-9:
        print(f"y={int(key, 2)} probability {p:.4f}")`;

const CHECK6 = `from math import gcd, log2

# Toy RSA, then the arithmetic behind the resource numbers quoted here.
p, q, e = 61, 53, 17
n, phi = p * q, (p - 1) * (q - 1)
d = pow(e, -1, phi)
m = 65
c = pow(m, e, n)
print("N", n, "phi", phi, "d", d, "cipher", c, "decrypted", pow(c, d, n))
f = next(k for k in range(2, n) if n % k == 0)
d2 = pow(e, -1, (f - 1) * (n // f - 1))
print("factor found", f, n // f, "recovered d", d2, "same", d2 == d)

nbits = 2048
print("Gidney-Ekera logical qubits 3n + 0.002 n lg n:", round(3 * nbits + 0.002 * nbits * log2(nbits)))
print("20 million / 1 million =", 20e6 / 1e6)
for runs, prob in [(10, 0.5), (10, 0.75)]:
    print(f"{runs} runs at success {prob}: all fail with chance {(1 - prob) ** runs:.2e}")`;

export const guides: ShorGuide[] = [
  {
    slug: "what-shors-algorithm-does",
    title: "What Shor’s algorithm does, in plain steps",
    summary: "Most of Shor’s algorithm is ordinary arithmetic. One step needs a quantum computer. Here is the split.",
    minutes: 8,
    sections: [
      {
        h: "The goal",
        p: [
          "Given a large number N that is the product of two primes, find those primes. The security of RSA rests on this being hard for ordinary computers. NIST’s 2016 report on post-quantum cryptography dates Shor’s result to 1994, and his full paper is on arXiv as quant-ph/9508027. Its abstract says the algorithms take a number of steps polynomial in the input size on a hypothetical quantum computer, so the cost grows polynomially with the number of digits of N.",
          "The trick is that it does not attack factoring head on. It turns factoring into a different problem, finding the period of a repeating sequence, and the quantum computer solves that problem. Shor’s paper credits this reduction of factoring to order finding to Miller (1976).",
        ],
      },
      {
        h: "The five steps",
        list: [
          "Pick a number a between 2 and N−1 at random.",
          "Compute gcd(a, N). If it is more than 1, you already have a factor and you are done. This is rare for large N.",
          "Find the period r of the sequence a^x mod N, meaning the smallest r > 0 with a^r ≡ 1 (mod N). This is the quantum step.",
          "If r is even and a^(r/2) is not ≡ −1 (mod N), compute gcd(a^(r/2) − 1, N) and gcd(a^(r/2) + 1, N). These are factors of N.",
          "If r is odd or a^(r/2) ≡ −1, pick another a and try again.",
        ],
        callout: "Only step 3 is quantum. Steps 1, 2, 4 and 5 run on an ordinary computer, and the Factor tab of the lab shows each of them.",
      },
      {
        h: "Why the period gives factors",
        p: ["If a^r ≡ 1 (mod N) and r = 2k is even, then (a^k − 1)(a^k + 1) is a multiple of N. N does not divide either bracket on its own (that is what the two failure cases rule out), so the prime factors of N are split between the two brackets, and gcd pulls them apart."],
        formula: ["a^r ≡ 1 (mod N)", "(a^(r/2) − 1)(a^(r/2) + 1) ≡ 0 (mod N)"],
      },
      {
        h: "Where the speed-up lives",
        p: [
          "Finding r by brute force means computing a^1, a^2, … until you reach 1. For a 2048-bit N that is astronomically many steps. A quantum computer prepares a superposition over many exponents x at once, and the quantum Fourier transform turns the hidden repetition into sharp measurement peaks. The next guides show how.",
        ],
      },
    ],
    tryIt: [{ label: "Factor tab: follow the steps for N = 15", href: "/shors-algorithm-lab" }, { label: "Algorithm page: Shor’s algorithm", href: "/algorithms/shors-algorithm" }],
    faq: [
      { q: "Does Shor’s algorithm try every factor at once?", a: "No. It finds the period of a^x mod N, and the factors come from that period by ordinary arithmetic. Interference, not parallel trial, produces the answer." },
      { q: "Is the algorithm certain to work?", a: "No. Each run succeeds with a fixed chance, and a failed run is repeated. The Success guide shows the numbers for small N." },
      { q: "Why must N be odd and not a prime power?", a: "Even numbers are trivial to factor by hand, and prime powers can be handled by a classical root-finding step before Shor starts. The lab only offers N that are odd and not prime powers." },
    ],
    related: ["order-finding-and-periods", "shor-worked-example-n-15"],
  },
  {
    slug: "order-finding-and-periods",
    title: "Order finding: periods of a^x mod N",
    summary: "The sequence a^x mod N always repeats. Its period is the number Shor’s algorithm needs.",
    minutes: 7,
    sections: [
      {
        h: "The sequence repeats",
        p: [
          "Take a coprime to N and compute a^0, a^1, a^2 … mod N. There are only finitely many residues, so the sequence must revisit one, and from then on it cycles. When a is coprime to N it cycles back to 1, so the whole sequence is periodic from the start. The smallest r with a^r ≡ 1 is called the order of a modulo N.",
        ],
        table: "powers",
      },
      {
        h: "Different a, different order",
        p: ["In the table, 2 has order 4 and 7 has order 4, while 14 (which is −1 mod 15) has order 2. For N = 15 no a has order above 4, so the sequences are short. For a 2048-bit N the order can be astronomically large, which is why the classical method of walking the sequence fails."],
      },
      {
        h: "What the lab does for every a",
        p: ["Here is the whole set for N = 15. Six values of a share a factor with 15 and are lucky. Of the seven coprime values, one (14) has a^(r/2) ≡ −1, and six give the factors 3 and 5."],
        table: "bases15",
      },
      {
        h: "The hard part is size, not idea",
        p: ["For tiny N a loop finds r instantly, and the lab does that to draw the answer line. The point of the quantum step is that its cost grows only polynomially with the number of bits of N, while the loop’s cost grows exponentially with them."],
      },
    ],
    tryIt: [{ label: "Factor tab: see the powers of a", href: "/shors-algorithm-lab" }, { label: "Which a works? tab", href: "/shors-algorithm-lab" }],
    faq: [
      { q: "What does coprime mean here?", a: "That gcd(a, N) = 1. Only then does a^x mod N return to 1." },
      { q: "Is the order the same as the period?", a: "Yes, for coprime a. The period of the sequence a^x mod N is the order of a modulo N." },
      { q: "Can the order be larger than N?", a: "No. It divides the number of integers below N that are coprime to N, so it is always smaller than N. The first Python check on this page confirms this for every base of every N in the success table." },
    ],
    related: ["what-shors-algorithm-does", "why-the-fourier-transform-finds-the-period"],
  },
  {
    slug: "why-the-fourier-transform-finds-the-period",
    title: "Why the quantum Fourier transform reveals the period",
    summary: "How a superposition and a Fourier transform turn a hidden period r into peaks at multiples of Q/r.",
    minutes: 10,
    sections: [
      {
        h: "The circuit in words",
        list: [
          "A counting register of t qubits is put into an equal superposition of all x from 0 to Q−1, where Q = 2^t.",
          "A work register is set to a^x mod N, computed for all x in superposition (modular exponentiation).",
          "The work register is measured. The counting register now holds only those x that give the measured value. Those x are spaced r apart: x₀, x₀ + r, x₀ + 2r, …",
          "The quantum Fourier transform is applied to the counting register, and it is measured. The outcome y is almost always close to a multiple of Q/r.",
        ],
      },
      {
        h: "Interference does the work",
        p: [
          "A regular comb of amplitudes spaced r apart has a Fourier transform that is also a comb, spaced Q/r apart. Amplitudes at the comb positions add up, and amplitudes elsewhere cancel. The starting offset x₀ changes only a phase, so it does not move the peaks. That is why the unknown x₀ left over from measuring the work register does not matter.",
        ],
        formula: ["P(y) = (1/Q²) · Σ over x₀ of | Σ_k e^(2πi · y · r · k / Q) |²"],
      },
      {
        h: "The actual distribution for N = 15",
        p: ["Here r = 4 and Q = 256 divides evenly, so all the weight lands exactly on 0, 64, 128 and 192, a quarter each. The lab computes this distribution exactly from the formula above. The second Python check on this page computes it a second way, by a direct Fourier transform, and the two agree to about 10⁻³⁰. The fifth check builds the full circuit in Qiskit and gets the same four outcomes at 25 percent each."],
        table: "peaks15",
      },
      {
        h: "When Q/r is not a whole number",
        p: ["For N = 21 and a = 2 the period is 6 and Q = 512, so the peaks are at 512k/6, which are not integers. The weight then spreads over the two nearest integers, and the peaks are slightly lower and wider. Shor’s paper takes Q to be the power of 2 with N² ≤ Q < 2N², which for N = 21 is 512, so that the nearest integer to k·Q/r is close enough for the continued-fraction step to recover r."],
      },
    ],
    tryIt: [{ label: "Period finding tab: see the histogram", href: "/shors-algorithm-lab" }, { label: "Algorithm page: quantum Fourier transform", href: "/algorithms/quantum-fourier-transform" }],
    faq: [
      { q: "Why is the work register measured?", a: "Measuring it collapses the counting register onto one regular comb. The measured value itself is discarded; it only serves to make the comb." },
      { q: "Does the algorithm need the work register measured at all?", a: "Not strictly. Measuring it first or leaving it for later gives the same distribution for y. The lab uses the first picture because it is easier to follow." },
      { q: "Why a Fourier transform and not another transform?", a: "Because the Fourier transform turns a periodic comb into another comb, which is the property needed. It also has an efficient quantum circuit." },
    ],
    related: ["continued-fractions-recover-the-period", "order-finding-and-periods"],
  },
  {
    slug: "continued-fractions-recover-the-period",
    title: "Continued fractions: from a measurement to the period",
    summary: "The measurement gives y, near a multiple of Q/r. Continued fractions turn y/Q into r.",
    minutes: 8,
    sections: [
      {
        h: "What the measurement gives",
        p: ["After the Fourier transform you read an integer y. It is close to k·Q/r for some unknown k between 0 and r−1. So y/Q is close to the fraction k/r. You know y and Q. You want r, the denominator."],
      },
      {
        h: "Best rational approximations",
        p: [
          "The continued-fraction expansion of y/Q yields a list of fractions called convergents, each a better approximation than the last. Shor’s paper works with outcomes that satisfy |y/Q − k/r| ≤ 1/(2Q). It then rounds y/Q to the nearest fraction with a denominator smaller than N, and says this fraction can be found in polynomial time by a continued fraction expansion of y/Q. The third Python check on this page does this for the strongest outcomes of N = 21.",
          "The code lists the convergents with denominators up to N. For each denominator d it tests whether a^d ≡ 1 (mod N). The first d that passes, or a small multiple of it, is the period.",
        ],
      },
      {
        h: "N = 21, a = 2",
        p: ["The five strong outcomes, with their convergents. Note y = 171: it gives k/r = 1/3 in lowest terms, so the denominator is 3 and not 6. Testing 2^3 = 8 fails, but twice 3 gives 2^6 = 64 ≡ 1 (mod 21), so r = 6 is recovered by trying multiples of d."],
        table: "cf21",
      },
      {
        h: "Failure cases",
        list: [
          "y = 0 carries no information: its fraction is 0/1.",
          "If k and r share a factor, the denominator of the reduced fraction is smaller than r. Testing small multiples repairs most such cases.",
          "If y lands far from any multiple of Q/r, no convergent works and the shot is repeated.",
        ],
      },
    ],
    tryIt: [{ label: "Period finding tab: measure and read the convergents", href: "/shors-algorithm-lab" }],
    faq: [
      { q: "What is a convergent?", a: "One of the fractions you get by cutting a continued-fraction expansion short. Each one is the best approximation of its size to the target number." },
      { q: "Why try multiples of the denominator?", a: "Because k/r may reduce to a smaller denominator when k and r share a factor. The lab tries d, 2d, up to 8d." },
      { q: "Could a larger N break this step?", a: "The method scales. The convergents are computed classically with a few arithmetic steps, so this stage is cheap even for 2048-bit numbers." },
    ],
    related: ["why-the-fourier-transform-finds-the-period", "when-shors-algorithm-fails"],
  },
  {
    slug: "when-shors-algorithm-fails",
    title: "When Shor’s algorithm fails, and how often",
    summary: "Odd periods, −1 traps and unlucky measurements. Exact counts for small N, and why repeating works.",
    minutes: 7,
    sections: [
      {
        h: "Two classical failures",
        list: [
          "The order r is odd. Then r/2 is not an integer and the algebra stops.",
          "a^(r/2) ≡ −1 (mod N). Then a^(r/2) + 1 is a multiple of N, and gcd(a^(r/2) − 1, N) is 1, so both gcds are trivial (N and 1).",
        ],
        p: ["Shor’s paper names the same two failure cases and shows that the procedure yields a factor with probability at least 1 − 1/2^(k−1), where k is the number of distinct odd prime factors of N. For a product of two odd primes, k = 2 and the bound is one half. The table counts every case for several N, the first Python check repeats the count, and every share is at or above 50 percent, with N = 77 closest at 50.8 percent."],
        table: "success",
      },
      {
        h: "One quantum failure",
        p: ["Separately, a single quantum run can return a y whose convergents do not reveal r. The table shows the exact chance that the period is recovered, and that factors follow, for several choices of a. Where the period is recovered but factors are not, the cause is one of the two classical failures, not the quantum step."],
        table: "shots",
      },
      {
        h: "More counting qubits help a little",
        p: ["Extra counting qubits sharpen the peaks, but with this post-processing the single-shot chance barely moves, as the exact numbers show."],
        table: "counting",
      },
      {
        h: "Repetition fixes everything",
        p: ["Each run is independent. If one run succeeds with probability p, the chance that all of n runs fail is (1 − p)^n. With p around one half, ten runs fail together about once in a thousand. The cost is a small constant factor, not an exponential."],
      },
    ],
    tryIt: [{ label: "Which a works? tab", href: "/shors-algorithm-lab" }, { label: "Period finding tab: run 100 shots", href: "/shors-algorithm-lab" }],
    faq: [
      { q: "Does failure mean the machine is faulty?", a: "No. These are failures of the mathematics for a particular a or a particular measurement, not hardware errors. Hardware noise is a separate problem." },
      { q: "Why is a = N−1 always bad?", a: "Because N−1 ≡ −1 (mod N), so its order is 2 and a^(r/2) = −1. It always hits the trap." },
      { q: "Is the classical part ever the bottleneck?", a: "No. gcd, modular powers and continued fractions run in polynomial time on an ordinary computer." },
    ],
    related: ["continued-fractions-recover-the-period", "shor-worked-example-n-15"],
  },
  {
    slug: "shor-worked-example-n-15",
    title: "Shor’s algorithm worked by hand: factoring 15",
    summary: "A complete run for N = 15, a = 7: powers, period, quantum outcome, gcd and the factors 3 and 5.",
    minutes: 9,
    sections: [
      {
        h: "Choose a",
        p: ["N = 15. Take a = 7. gcd(7, 15) = 1, so there is no lucky shortcut."],
      },
      {
        h: "The sequence",
        p: ["7^0 = 1, 7^1 = 7, 7^2 = 49 ≡ 4, 7^3 = 28 ≡ 13, 7^4 = 91 ≡ 1. The period is r = 4. A computer can see it at once here; a quantum computer is only needed for huge N."],
        table: "powers",
      },
      {
        h: "The quantum step",
        p: ["With 8 counting qubits Q = 256. Since 4 divides 256, the Fourier transform gives only the outcomes 0, 64, 128 and 192, each with probability 25 percent."],
        table: "peaks15",
      },
      {
        h: "Reading the outcome",
        list: [
          "y = 0: no information. Measure again. (25 percent of shots.)",
          "y = 64: 64/256 = 1/4, denominator 4, and 7^4 ≡ 1, so r = 4.",
          "y = 192: 192/256 = 3/4, denominator 4, so r = 4.",
          "y = 128: 128/256 = 1/2, denominator 2. 7^2 = 4, not 1, but twice 2 is 4 and 7^4 ≡ 1, so r = 4.",
        ],
        callout: "So one shot succeeds with probability 75 percent. Repeating is cheap.",
      },
      {
        h: "From r to the factors",
        p: ["r = 4 is even. 7^(4/2) = 7² = 49 ≡ 4 (mod 15), which is not −1 (that would be 14). So gcd(4 − 1, 15) = gcd(3, 15) = 3 and gcd(4 + 1, 15) = gcd(5, 15) = 5. Therefore 15 = 3 × 5."],
        formula: ["gcd(7² − 1, 15) = gcd(48, 15) = 3", "gcd(7² + 1, 15) = gcd(50, 15) = 5"],
      },
      {
        h: "A note on real experiments",
        p: ["Vandersypen and co-authors reported factoring 15 in 2001 with nuclear magnetic resonance, using seven spin-1/2 nuclei in a molecule as qubits. Be careful with such demonstrations. Smolin, Smith and Vargo showed that a compiled version of Shor’s algorithm, which uses knowledge of the answer, can factor products of two unequal odd primes with only two coherent qubits. They argue that the right measure of difficulty is the length of the period found, not the size of the number factored."],
      },
    ],
    tryIt: [{ label: "Factor tab: set N = 15 and a = 7", href: "/shors-algorithm-lab" }],
    faq: [
      { q: "Why is 15 used so often?", a: "It is the smallest number that is odd, not prime and not a prime power, so it is the smallest meaningful case for Shor’s algorithm." },
      { q: "Is 15 hard for a classical computer?", a: "No. A child can factor it. The demonstration shows only that the quantum steps can be carried out, not any advantage." },
      { q: "What if I choose a = 14 for N = 15?", a: "Then a ≡ −1 mod 15, the period is 2 and a^(r/2) = 14 ≡ −1, so the run fails. The Which a works? tab shows this." },
    ],
    related: ["what-shors-algorithm-does", "when-shors-algorithm-fails"],
  },
  {
    slug: "shor-and-rsa",
    title: "Shor’s algorithm and RSA: why factoring matters",
    summary: "How a public RSA key hides two primes, and how learning them gives away the private key.",
    minutes: 8,
    sections: [
      {
        h: "RSA in four lines",
        list: [
          "Choose two large secret primes p and q. Publish N = p·q and a number e.",
          "Compute φ = (p − 1)(q − 1) and the private number d with e·d ≡ 1 (mod φ).",
          "Encrypt a message m as c = m^e mod N.",
          "Decrypt with m = c^d mod N.",
        ],
      },
      {
        h: "The weak link",
        p: ["Anyone who can factor N gets p and q, then φ, then d. The Toy RSA tab does exactly this for small primes. The security of real RSA is the belief that factoring a 2048-bit N is infeasible for classical computers. Shor’s algorithm would remove that belief once a machine large enough exists."],
      },
      {
        h: "Which systems are affected",
        p: ["Shor’s paper also gave a method for discrete logarithms. NIST’s 2016 report lists RSA, elliptic-curve ECDSA and ECDH, and finite-field DSA as no longer secure against a large-scale quantum computer. For AES it says larger key sizes are needed, and for SHA-2 and SHA-3 larger outputs, because Grover’s search algorithm gives only a quadratic speed-up on unstructured search. It adds that doubling the key size should be enough."],
      },
      {
        h: "What the response is",
        p: ["The response is not bigger RSA keys but new mathematics, known as post-quantum cryptography. NIST’s report describes its goal as cryptographic systems that are secure against both quantum and classical computers and can work with existing protocols and networks. It also notes that deploying today’s public-key infrastructure took almost 20 years. The site’s myths page explains why larger RSA keys do not solve the problem."],
      },
    ],
    tryIt: [{ label: "Toy RSA tab", href: "/shors-algorithm-lab" }, { label: "Myth: bigger RSA keys make it quantum-safe", href: "/myths/bigger-rsa-keys-make-it-quantum-safe" }, { label: "RSA break resource estimator", href: "/calculators/rsa-break-resource-estimator" }],
    faq: [
      { q: "Does Shor’s algorithm break encryption today?", a: "No. No quantum computer currently built can run it at the sizes used in real keys. The estimates in the last guide show how far away that is." },
      { q: "Is post-quantum cryptography the same as quantum cryptography?", a: "No. Post-quantum cryptography runs on ordinary computers with maths believed to resist quantum attacks. Quantum cryptography uses quantum physics itself." },
      { q: "Why do people worry before the machine exists?", a: "NIST’s 2016 report notes that today’s public-key infrastructure took almost 20 years to deploy, and says preparation has to begin now. Data encrypted today could also be recorded and decrypted later, once a large machine exists." },
    ],
    related: ["how-big-a-machine-does-shor-need", "what-shors-algorithm-does"],
  },
  {
    slug: "how-big-a-machine-does-shor-need",
    title: "How big a machine does Shor’s algorithm need?",
    summary: "From the lab’s 8-bit numbers to RSA-2048: the published estimates, and why they are so large.",
    minutes: 9,
    sections: [
      {
        h: "Logical qubits versus physical qubits",
        p: [
          "The simplest circuit for an n-bit number needs about 2n counting qubits plus n work qubits, before any optimisation, as the lab’s register table shows for small N. Fowler and co-authors count about 2N = 4,000 computational logical qubits for a 2,000-bit number. Gidney and Ekerå’s construction uses 3n + 0.002 n lg n logical qubits, which is about 6,189 for n = 2048 by the sixth Python check. A logical qubit is an error-protected qubit built from many physical qubits, and the overhead from error correction is what turns thousands into millions.",
        ],
        table: "scale",
      },
      {
        h: "The published estimates",
        p: [
          "Fowler and co-authors wrote in 2012 that factoring a 2,000-bit number would need about a billion physical qubits operating for about one day, at an error rate about one tenth of the threshold. Gidney and Ekerå estimated 20 million noisy qubits and 8 hours for RSA-2048, assuming a physical gate error rate of 10⁻³ and a surface code cycle time of 1 microsecond, and their abstract says their spacetime volume is a hundredfold less than comparable earlier estimates. Gidney’s 2025 paper, with a 0.1 percent gate error rate and the same cycle time, gives less than a million noisy qubits and less than a week.",
          "All of these are estimates for a hypothetical machine, not measurements. They depend on the assumed error rate, the error-correcting code and the clock speed.",
        ],
      },
      {
        h: "Where hardware stands",
        p: ["This page does not track current hardware. The Companies page of this site lists announced systems. Treat any single headline about a record number of qubits with care: what matters for Shor’s algorithm is the number of error-corrected logical qubits and how long they stay reliable."],
      },
      {
        h: "What the lab can and cannot say",
        list: [
          "It can show exactly what the algorithm does for N up to 143.",
          "It cannot tell you when a cryptographically relevant machine will exist.",
          "It does not simulate noise or error correction.",
        ],
        callout: "For planning, use the site’s RSA resource estimator and migration-risk calculator, which let you set your own assumptions.",
      },
    ],
    tryIt: [{ label: "Real scale tab", href: "/shors-algorithm-lab" }, { label: "RSA break resource estimator", href: "/calculators/rsa-break-resource-estimator" }, { label: "Research: Gidney 2025", href: "/research/gidney-rsa-million-qubits-2025" }],
    faq: [
      { q: "Why did the estimates fall so much?", a: "The papers changed the circuits and the error-correction layout, not the algorithm. Gidney’s 2025 abstract says the qubit saving comes with a longer run time, mainly because the new construction uses more Toffoli gates and fewer magic state factories." },
      { q: "Will the numbers fall further?", a: "Possibly. Resource estimates have kept dropping, but nobody can promise future improvements." },
      { q: "Is RSA-2048 the only target?", a: "No. NIST’s 2016 report lists elliptic-curve ECDSA and ECDH and finite-field DSA as no longer secure against a large-scale quantum computer, alongside RSA. This page gives no qubit figures for them." },
    ],
    related: ["shor-and-rsa", "what-shors-algorithm-does"],
  },
  {
    slug: "check-shor-in-python",
    title: "Check the Shor numbers in Python",
    summary: "Six short Python programs, run with NumPy, Qiskit 2.6.3 and Qiskit Aer 0.18.4, recompute every table on this page by a second route, including the full N = 15 circuit as a Qiskit simulation.",
    minutes: 12,
    sections: [
      {
        h: "Why check",
        p: [
          "The lab computes its tables with TypeScript that runs in your browser. These Python programs compute the same quantities independently, so a slip in either would show up as a disagreement. They were run on 14 December 2026 in Python 3.13 with NumPy, Qiskit 2.6.3 and Qiskit Aer 0.18.4, and the output under each program is what it printed.",
        ],
      },
      {
        h: "The classical part",
        p: [
          "Check 1 goes through every base a from 2 to N − 1 for the seven numbers in the success table. It sorts each base into lucky gcd, odd period, the −1 trap or works, checks that each order divides the number of coprime bases, and checks that the two gcds multiply back to N whenever a base works. Its counts match the table row for row, and it prints the bound from Shor’s paper beside each share.",
        ],
        code: [{ title: "Check 1: every base a for the success table", code: CHECK1, note: "Output:\nN=15: lucky 6, odd 0, trap 1, works 6, share 85.7%, bound 50%\nN=21: lucky 8, odd 2, trap 3, works 6, share 54.5%, bound 50%\nN=33: lucky 12, odd 4, trap 5, works 10, share 52.6%, bound 50%\nN=35: lucky 10, odd 2, trap 3, works 18, share 78.3%, bound 50%\nN=77: lucky 16, odd 14, trap 15, works 30, share 50.8%, bound 50%\nN=91: lucky 18, odd 8, trap 9, works 54, share 76.1%, bound 50%\nN=143: lucky 22, odd 14, trap 15, works 90, share 75.6%, bound 50%" }],
      },
      {
        h: "The quantum step",
        p: [
          "Check 2 builds the counting-register state for each work-register outcome for N = 15 and a = 7, applies a fast Fourier transform, and adds the probabilities. Only 0, 64, 128 and 192 appear, each at exactly one quarter, and the closed formula the lab uses agrees to about 10⁻³⁰.",
          "Check 3 does the same for N = 21 and a = 2 with Q = 512, then takes the nearest fraction with a denominator below N for each strong outcome and tests multiples of its denominator, as the lab does. Every outcome except y = 0 leads to r = 6. Two weak outcomes, 170 and 426, sit just outside Shor’s 1/(2Q) window but still give the right fraction here.",
          "Check 4 recomputes the exact single-run success for the six cases in the shots table and the seven counting-qubit choices in the counting table. All thirteen numbers match the lab.",
        ],
        code: [{ title: "Check 2: the N = 15 distribution by a direct Fourier transform", code: CHECK2, note: "Output:\nnonzero outcomes [(0, 0.25), (64, 0.25), (128, 0.25), (192, 0.25)]\nlargest gap to formula 1.4e-30  total 1.0" }, { title: "Check 3: N = 21, outcomes and the nearest fractions", code: CHECK3, note: "Output:\ny=0 P=0.1667 carries no information\ny=85 P=0.1140 y/Q=0.1660 fraction 1/6 -> r 6  within 1/(2Q) of a multiple of 1/6: True\ny=170 P=0.0285 y/Q=0.3320 fraction 1/3 -> r 6  within 1/(2Q) of a multiple of 1/6: False\ny=171 P=0.1140 y/Q=0.3340 fraction 1/3 -> r 6  within 1/(2Q) of a multiple of 1/6: True\ny=256 P=0.1667 y/Q=0.5000 fraction 1/2 -> r 6  within 1/(2Q) of a multiple of 1/6: True\ny=341 P=0.1140 y/Q=0.6660 fraction 2/3 -> r 6  within 1/(2Q) of a multiple of 1/6: True\ny=426 P=0.0285 y/Q=0.8320 fraction 5/6 -> r 6  within 1/(2Q) of a multiple of 1/6: False\ny=427 P=0.1140 y/Q=0.8340 fraction 5/6 -> r 6  within 1/(2Q) of a multiple of 1/6: True" }, { title: "Check 4: single-run success and the effect of more counting qubits", code: CHECK4, note: "Output:\nN=15 a=7 r=4 t=8 period 75.0% factors 75.0%\nN=21 a=2 r=6 t=9 period 83.1% factors 83.1%\nN=21 a=5 r=6 t=9 period 83.1% factors 0.0%\nN=35 a=2 r=12 t=11 period 91.3% factors 91.3%\nN=143 a=2 r=60 t=15 period 79.5% factors 79.5%\nN=143 a=3 r=15 t=15 period 93.3% factors 0.0%\nN=21 a=2: t=5 80.1%, t=6 80.9%, t=7 82.2%, t=8 82.8%, t=9 83.1%, t=10 83.2%, t=11 83.3%" }],
      },
      {
        h: "A real circuit",
        p: [
          "Check 5 writes the textbook circuit in Qiskit: Hadamards on 8 counting qubits, a work register set to 1, controlled multiplication by 7^(2^j) mod 15 for each counting qubit as a permutation gate, and an inverse quantum Fourier transform. The statevector gives the four outcomes 0, 64, 128 and 192 at 25 percent each, the same as the lab and check 2. The multiplication gates are built as whole permutation matrices, which works only because N is tiny, so this check confirms the logic and says nothing about the cost of a large circuit.",
          "Check 6 runs a toy RSA with p = 61, q = 53 and e = 17, recovers the private exponent by factoring N = 3233, and does the arithmetic behind the resource guide: 6,189 logical qubits from Gidney and Ekerå’s formula at n = 2048, and the chance that ten runs all fail.",
        ],
        code: [{ title: "Check 5: the full N = 15 circuit in Qiskit", code: CHECK5, note: "Output:\ny=0 probability 0.2500\ny=64 probability 0.2500\ny=128 probability 0.2500\ny=192 probability 0.2500" }, { title: "Check 6: toy RSA and the resource arithmetic", code: CHECK6, note: "Output:\nN 3233 phi 3120 d 2753 cipher 2790 decrypted 65\nfactor found 53 61 recovered d 2753 same True\nGidney-Ekera logical qubits 3n + 0.002 n lg n: 6189\n20 million / 1 million = 20.0\n10 runs at success 0.5: all fail with chance 9.77e-04\n10 runs at success 0.75: all fail with chance 9.54e-07" }],
        callout: "Six independent checks agree with the lab: the success counts, the N = 15 distribution, the N = 21 fractions, all thirteen single-run chances, a Qiskit run of the full N = 15 circuit and the toy RSA.",
      },
    ],
    tryIt: [
      { label: "Which a works? tab: compare with check 1", href: "/shors-algorithm-lab" },
      { label: "Period finding tab: compare with checks 2 and 3", href: "/shors-algorithm-lab" },
    ],
    faq: [
      { q: "Do I need a quantum computer to run these?", a: "No. They run on an ordinary computer with NumPy, Qiskit and Qiskit Aer installed." },
      { q: "Why does check 5 build whole permutation matrices?", a: "It is the simplest correct way for N = 15. A real implementation for large N builds modular multiplication from many small gates, which is where the resource estimates come from." },
      { q: "Why does y = 0 count as a failure?", a: "Its fraction is 0/1, which says nothing about r. The lab and the checks both treat it as a run to repeat." },
    ],
    related: ["shor-worked-example-n-15", "when-shors-algorithm-fails", "what-the-papers-report-on-shor"],
  },
  {
    slug: "what-the-papers-report-on-shor",
    title: "What the papers report on Shor’s algorithm",
    summary: "What seven opened sources say: Shor’s own paper, three resource estimates from 2012 to 2025, the first NMR demonstration, a warning about compiled demonstrations, and NIST’s 2016 report on what a large quantum computer would break.",
    minutes: 10,
    sections: [
      {
        h: "Shor’s paper",
        list: [
          "The abstract gives efficient randomized algorithms for factoring and discrete logarithms on a hypothetical quantum computer, taking a number of steps polynomial in the input size.",
          "The factoring algorithm takes asymptotically O((log n)² log log n log log log n) steps on a quantum computer, by the paper’s count, and modular exponentiation of l-bit numbers takes O(l² log l log log l) time.",
          "Factoring is reduced to finding the order of an element, a reduction the paper credits to Miller.",
          "Q is the power of 2 with n² ≤ Q < 2n², and the period comes from rounding y/Q to the nearest fraction with a denominator smaller than n, found by continued fractions.",
          "The method fails for a given base only if r is odd or x^(r/2) ≡ −1 (mod n), and it yields a factor with probability at least 1 − 1/2^(k−1), where k is the number of distinct odd prime factors of n.",
        ],
      },
      {
        h: "Three resource estimates",
        p: [
          "Fowler, Mariantoni, Martinis and Cleland wrote in 2012 that factoring a 2,000-bit number with surface codes would need about a billion physical qubits operating for about one day. They count about 4,000 computational logical qubits, about 14,500 physical qubits per logical qubit, and about 26.7 hours for the modular exponentiation, assuming an error rate about one tenth of the threshold and a physical measurement time of 100 ns.",
          "Gidney and Ekerå’s paper is titled “How to factor 2048 bit RSA integers in 8 hours using 20 million noisy qubits”. Its abstract gives 3n + 0.002 n lg n logical qubits, assumes a physical gate error rate of 10⁻³ and a surface code cycle time of 1 microsecond, and says the spacetime volume is a hundredfold less than comparable earlier estimates.",
          "Gidney’s 2025 paper says 2048-bit RSA could be factored in less than a week by a quantum computer with less than a million noisy qubits, assuming a uniform gate error rate of 0.1 percent and a 1 microsecond cycle. The abstract cites the 2019 figure of 20 million qubits and eight hours, and attributes the longer run time mainly to more Toffoli gates and fewer magic state factories.",
        ],
        table: "scale",
      },
      {
        h: "Demonstrations",
        p: [
          "Vandersypen, Steffen, Breyta, Yannoni, Sherwood and Chuang reported an implementation of the simplest instance of Shor’s algorithm in 2001, factoring 15 into 3 and 5 with seven spin-1/2 nuclei in a molecule as qubits, using nuclear magnetic resonance.",
          "Smolin, Smith and Vargo showed in 2013 that a compiled version of the algorithm, which builds knowledge of the answer into the circuit, can factor any product of two unequal primes greater than two in constant time with only two coherent qubits. Their conclusion is that the right measure of difficulty when implementing Shor’s algorithm is the length of the period found, not the size of the number factored. That is a useful test for any headline about a record factorisation.",
        ],
      },
      {
        h: "What NIST says it would break",
        p: [
          "NIST’s 2016 report on post-quantum cryptography lists RSA, ECDSA and ECDH, and DSA as no longer secure against a large-scale quantum computer. It lists AES as needing larger keys, and SHA-2 and SHA-3 as needing larger outputs. It says Grover’s search algorithm gives a quadratic speed-up on unstructured search, that it is not known whether Grover’s algorithm will ever be practically relevant, and that doubling the key size will be sufficient to preserve security.",
          "The same report says that deploying today’s public-key infrastructure took almost 20 years, that preparation must begin now, and that agencies should be ready to move away from the affected algorithms as early as 10 years from the report’s date.",
        ],
        callout: "Shor’s paper gives the method and a success bound of at least one half for two-prime N. Estimates for RSA-2048 fell from about a billion qubits in 2012 to under a million in 2025, under stated assumptions. NIST lists RSA and elliptic-curve systems as broken by a large quantum computer.",
      },
    ],
    tryIt: [
      { label: "Real scale tab", href: "/shors-algorithm-lab" },
      { label: "RSA break resource estimator", href: "/calculators/rsa-break-resource-estimator" },
    ],
    faq: [
      { q: "Is the 2012 estimate for the same number as the later ones?", a: "Not exactly. Fowler and co-authors discuss a 2,000-bit number, while the 2019 and 2025 papers are for 2048-bit RSA. The comparison is still close enough to show the trend." },
      { q: "Do these estimates assume perfect hardware?", a: "No. Each assumes a stated physical error rate and cycle time with surface-code error correction. Different assumptions give different numbers." },
      { q: "Was 15 factored without knowing the answer?", a: "This page does not judge each experiment. Smolin, Smith and Vargo’s paper explains why demonstrations that build in the answer show little, and is the right lens for reading them." },
    ],
    related: ["how-big-a-machine-does-shor-need", "shor-and-rsa", "check-shor-in-python"],
  },
];

export function getGuide(slug: string) {
  return guides.find((g) => g.slug === slug);
}
