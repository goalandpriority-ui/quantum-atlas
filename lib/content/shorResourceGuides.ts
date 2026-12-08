export const SHOR_REVIEWED = "December 2026";

export type ShSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  code?: string;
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

export const references: { label: string; note: string; href?: string }[] = [
  { label: "P. W. Shor, “Polynomial-time algorithms for prime factorization and discrete logarithms on a quantum computer,” SIAM Journal on Computing (1997; first presented 1994)", note: "The original algorithm and its analysis. Cited from memory.", href: "/research/shor-prime-factorization-1997" },
  { label: "S. Beauregard, “Circuit for Shor's algorithm using 2n+3 qubits,” Quantum Information and Computation (2003)", note: "As I recall, a circuit that uses a single control qubit and about twice the key length in work qubits. Cited from memory." },
  { label: "C. Gidney and M. Ekerå, “How to factor 2048 bit RSA integers in 8 hours using 20 million noisy qubits,” Quantum (2021; preprint 2019)", note: "The headline figures are in the title. Other details, including operation counts, are cited from memory.", href: "/research/gidney-ekera-rsa-20-million-qubits-2019" },
  { label: "C. Gidney, “How to factor 2048 bit RSA integers with less than a million noisy qubits” (2025)", note: "As I recall, under a million physical qubits and under a week of running time, using several new techniques. Cited from memory.", href: "/research/gidney-rsa-million-qubits-2025" },
  { label: "A. G. Fowler, M. Mariantoni, J. M. Martinis and A. N. Cleland, “Surface codes: Towards practical large-scale quantum computation,” Physical Review A (2012)", note: "The source I recall for the error-suppression formula and overhead figures used in surface-code estimates. Cited from memory." },
  { label: "R. B. Griffiths and C.-S. Niu, “Semiclassical Fourier transform for quantum computation,” Physical Review Letters (1996)", note: "As I recall, shows that the Fourier transform can be replaced by single-qubit measurements with classical feedback. Cited from memory." },
  { label: "M. A. Nielsen and I. L. Chuang, Quantum Computation and Quantum Information (Cambridge University Press, 2000)", note: "The standard textbook treatment of order finding and continued fractions." },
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

const OUT = `N= 15:   7 coprime bases,   6 give a factor (85.7%)
N= 21:  11 coprime bases,   6 give a factor (54.5%)
N= 35:  23 coprime bases,  18 give a factor (78.3%)
N= 77:  59 coprime bases,  30 give a factor (50.8%)
N=143: 119 coprime bases,  90 give a factor (75.6%)
N=15 a=7 m= 8 r= 4: total prob 1.000000, one run gives r 0.5000, no result 0.5000
N=21 a=2 m=10 r= 6: total prob 1.000000, one run gives r 0.3307, no result 0.6691
N=35 a=2 m=12 r=12: total prob 1.000000, one run gives r 0.3307, no result 0.6693
N=21 a=2 m= 6 r= 6: total prob 1.000000, one run gives r 0.2858, no result 0.7109
n=1024 p=1e-3:  3072 logical, 2^28.3 Toffoli, d=27, 6.0 million physical, 2.4 hours
n=2048 p=1e-3:  6144 logical, 2^31.3 Toffoli, d=29, 13.8 million physical, 20.8 hours
n=4096 p=1e-3: 12288 logical, 2^34.3 Toffoli, d=31, 31.5 million physical, 177.5 hours
n=2048 p=3e-03: d=57,  51.7 million physical,  40.8 hours
n=2048 p=1e-03: d=29,  13.8 million physical,  20.8 hours
n=2048 p=3e-04: d=19,   6.1 million physical,  13.6 hours
n=2048 p=1e-04: d=15,   3.9 million physical,  10.7 hours`;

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
          "For N = 15 the period is found by stepping through four values. For a 2,048-bit N, the period can be as large as a number with about 2,048 bits, and stepping through it is out of the question. Nobody knows a fast classical method for finding the order of a number modulo a large composite, and the best known classical factoring algorithms, the number field sieve among them, take time that grows faster than any polynomial in the number of digits, though more slowly than a full exponential. I cite that from memory. It is the reason RSA keys of 2,048 bits are in use.",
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
          "Before 1994 there was no strong reason to expect that a quantum computer could do anything useful beyond simulating physics. Shor showed that a problem of real economic importance, the one underlying much of public-key cryptography, had a quantum algorithm with polynomial cost. I recall that the result was presented in 1994 and published in 1997, and I cite that from memory. It changed the standing of the field, and it is the reason the migration to post-quantum cryptography is being planned today, years before a machine of the required size exists. The lab's other tabs show how large that machine would be.",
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
          "For an odd N with at least two different prime factors, the standard analysis shows that a random base coprime to N gives an even period with a^(r/2) not equal to −1 with probability at least one half. I recall this as a standard theorem from the original paper and from textbooks and cite it from memory. The lab counts the real fractions for small N: 85.7 percent of coprime bases for N = 15, 54.5 percent for N = 21, 78.3 percent for N = 35, 50.8 percent for N = 77 and 75.6 percent for N = 143. All are at least a half, as the theorem says, and the smallest values are close to one half. The next guide looks at what this means for the number of runs.",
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
      { label: "Guide: Choosing the base and how often it fails", href: "/shor-resource-lab/choosing-the-base-and-how-often-it-fails" },
    ],
    faq: [
      { q: "Why does gcd(a^(r/2) − 1, N) give a factor?", a: "Because N divides (x − 1)(x + 1) and divides neither factor, so primes of N are split between them." },
      { q: "When does the method fail?", a: "When r is odd, or when a^(r/2) is congruent to −1 modulo N." },
      { q: "Does it matter which gcd I take?", a: "Either may give a factor. If one is trivial the other usually is not." },
      { q: "What if N is a prime power?", a: "A classical root test finds the prime directly, so the quantum step is not used." },
      { q: "How likely is a random base to work?", a: "At least one half for an odd N with two distinct prime factors, as I recall from the standard analysis. The lab measures 50.8 to 85.7 percent for the sizes it lists." },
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
          "I checked the formula against an independent calculation. In Python, I built the state for each value of b, took a fast Fourier transform with NumPy and summed the squares. The probabilities agreed with the lab's engine to the digits shown in the table below, and the total probability was 1.000000 in every case.",
        ],
        table: "period",
      },
      {
        h: "Continued fractions",
        p: [
          "Given y and Q, we want to find j/r with r at most N, given that y/Q is close to it. A continued-fraction expansion of y/Q gives a sequence of best rational approximations, called convergents. If |y/Q − j/r| is less than 1/(2Q) and Q is at least N squared, then j/r is one of the convergents. The reason is the classical theorem that any fraction closer than 1/(2 q^2) to a number is a convergent of it, together with the fact that two different fractions with denominators at most N differ by at least 1/N^2. This is the standard argument, and I give it from memory of the textbook treatment. The condition Q at least N squared is the reason the register has about 2n qubits.",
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
      { label: "Guide: Choosing the base and how often it fails", href: "/shor-resource-lab/choosing-the-base-and-how-often-it-fails" },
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
          "The success fraction for a base depends on the structure of the group of numbers modulo N. For N = p q with p and q odd primes, the order of a modulo N is the least common multiple of its orders modulo p and modulo q. The method works when the orders modulo p and q have different powers of two in them, so that a^(r/2) is congruent to 1 on one side and −1 on the other. When the two prime factors have orders with the same power of two, a^(r/2) is −1 modulo both, and the method fails. N = 21 = 3 × 7 and N = 77 = 7 × 11 have p − 1 and q − 1 with similar two-adic structure, which gives roughly half the bases failing, while N = 15 = 3 × 5 and N = 143 = 11 × 13 do better. This explanation is my own reading of the counts, and I have not tested it beyond these five cases.",
        ],
      },
      {
        h: "Adding the quantum step",
        p: [
          "A good base still needs a successful quantum run. For a base with period r the chance of one run recovering r is about the fraction of j coprime to r, adjusted for blur. The table in the third guide gave 50 percent for r = 4 and about 33 percent for r = 6. The two layers multiply. For N = 21, with a random base from 2 to 20, I computed the overall chance that a single run produces r from a good base. Eight of the 19 bases share a factor with 21 and succeed at once without any quantum run, which I counted as success. Five more are coprime but bad, and six are good. Averaged over all 19 bases, with a register of 10 qubits, the chance that one attempt yields a factor is 54.3 percent. The expected number of attempts is about 1/0.543 = 1.8. This is my own calculation, and it uses the single-run rule without combining runs.",
          "Repeating the run helps in a simple way. If one run succeeds with probability s, the chance of at least one success in k independent runs is 1 − (1 − s)^k. With s = 33.1 percent, as for r = 6, three runs give 1 − 0.669^3 = 70.1 percent. Practical implementations also try small multiples of a convergent denominator, which I recall as a standard refinement and cite from memory, and the lab does not model it. The point is that the number of attempts needed is small, a handful for any N, not thousands.",
        ],
      },
      {
        h: "Worked example: how many attempts for N = 21",
        p: [
          "Using 54.3 percent per attempt, the chance of failing k times in a row is 0.457^k. After 3 attempts the chance of still having no factor is 0.457^3 = 9.5 percent, and after 5 attempts it is 2.0 percent. For a real 2,048-bit N the fraction of bases that work is at least a half, as I recall from the standard analysis, and the per-run success of the quantum step is a constant fraction after post-processing, so the expected number of attempts is again a small number. Each attempt at 2,048 bits costs a run of tens of hours in the lab's model, so the number matters for the total time, and one reason published designs try to get the success probability of one run as high as possible.",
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
      { label: "Guide: From a period to a factor", href: "/shor-resource-lab/from-a-period-to-a-factor-the-classical-half" },
    ],
    faq: [
      { q: "How many bases fail for N = 15?", a: "One of seven coprime bases, 14. The other six give a factor." },
      { q: "What are the two kinds of failure?", a: "An unlucky base, with odd period or half power equal to −1, and an unlucky measurement that does not reveal the period." },
      { q: "How many attempts are needed?", a: "A few. For N = 21 the lab's single-run calculation gives about 1.8 on average." },
      { q: "Can I pick a good base on purpose?", a: "Not without knowing the factors. N − 1 is known to be bad. Others are chosen at random." },
      { q: "Does the one-half bound hold for 2,048-bit numbers?", a: "As I recall, yes for odd N with two distinct prime factors, from the standard analysis. I cite it from memory." },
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
          "The work of Shor's algorithm for an n-bit modulus falls into three parts: the register that holds the exponent, the register that holds the number being multiplied, and the working space of the arithmetic. The exponent register looks like it needs 2n qubits, but it can be cut to a single qubit that is measured and reused, using a trick in which the Fourier transform is replaced by single-qubit measurements with classical feedback. I recall this as the semiclassical Fourier transform of Griffiths and Niu, and as the basis of Beauregard's circuit with 2n + 3 qubits, and cite both from memory. The lab's default model uses 3n logical qubits, a rounder and more generous figure that stands for the arithmetic registers plus the extra space published designs use for speed.",
        ],
      },
      {
        h: "Why the gate count grows as n cubed",
        p: [
          "The exponentiation a^x modulo N, with x of about 2n bits, is done by repeated squaring. For each bit of x there is one multiplication by a constant, controlled on that bit, and the constants are the precomputed numbers a^(2^i) modulo N. That is about 2n controlled modular multiplications. Each multiplication by a constant is a sequence of about n modular additions, and each modular addition on n bits costs about a constant number of n-bit adders. An n-bit ripple adder uses about n Toffoli gates. Multiplying out gives about 2n × n × n = 2 n^3 times a constant, with the constant depending on how cleverly the additions are arranged. A schoolbook count is not the end: windowed arithmetic and similar techniques reduce the constant considerably, as I recall from the Gidney and Ekerå paper, whose leading Toffoli count I remember as about 0.3 n^3 plus smaller terms, and cite from memory. The lab's default coefficient of 0.3 comes from that memory and is a slider-free constant in the code.",
          "A Toffoli gate is a controlled-controlled-NOT. It is the unit used because on a surface-code machine the costly part of a gate is the T gate or the magic state it consumes, and a Toffoli needs a fixed small number of those. As I recall, a standard decomposition uses four T gates, and some designs use a different magic-state recipe. The lab counts Toffolis and does not convert.",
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
          "Reading the lab's coefficients as measured. They are placeholders from memory of a published design.",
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
      { q: "How many logical qubits does RSA-2048 need?", a: "The lab's model uses 3n = 6,144. Beauregard's circuit, as I recall, uses 2n + 3, and published estimates differ again. Cited from memory." },
      { q: "Why is the cost proportional to n cubed?", a: "About 2n controlled multiplications, each about n additions, each about n gates." },
      { q: "What is a Toffoli gate?", a: "A gate that flips a target bit when two control bits are both 1. It is the unit of cost in the lab." },
      { q: "Does a bigger key help against a quantum attacker?", a: "It raises the attack cost polynomially, so the attack stays possible in principle. Switching to post-quantum schemes is the real response." },
      { q: "Where does the 0.3 come from?", a: "From my memory of the leading term in the Gidney and Ekerå Toffoli count. Check the paper for the exact expression." },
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
          "Physical qubits make errors at rates around one in a thousand per operation on good devices today, as I recall from published hardware papers, and an algorithm of billions of gates cannot survive that. Error correction spreads the information of one logical qubit over many physical qubits and repeatedly measures parity checks that reveal errors without revealing the data. The surface code, which arranges qubits on a two-dimensional grid with checks between neighbours, is the leading candidate. A code of distance d corrects any pattern of fewer than d/2 errors. The larger the distance, the lower the logical error rate, provided the physical error rate is below a threshold.",
          "The lab uses a common simplified formula, which I recall from the literature on surface-code estimates and cite from memory: the logical error probability per qubit per code cycle is about A (p / p_th)^((d + 1) / 2), with A = 0.1, a threshold p_th of 1 percent, and p the physical error rate. A distance-d surface code patch uses about 2 (d + 1)^2 physical qubits in this model. These are rough numbers, and real devices differ.",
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
          "L = 6,144 and T = 2.577 × 10^9, so L × T = 1.583 × 10^13. At d = 27 the logical rate is 0.1 × (0.1)^14 = 1 × 10^-15, and the expected number of errors is 1.583 × 10^13 × 27 × 10^-15 = 0.43, which is above the budget. At d = 29 the rate is 0.1 × (0.1)^15 = 10^-16, and the expected number of errors is 1.583 × 10^13 × 29 × 10^-16 = 0.046, below the budget. So d = 29, and the lab's table shows a failure probability of 4.6 percent. The patch has 2 × 30^2 = 1,800 physical qubits, and 6,144 patches make 11.06 million. Adding 25 percent for magic-state production gives 13.8 million. The run time is T × d cycles of one microsecond: 2.577 × 10^9 × 29 × 10^-6 s = 74,732 seconds, which is 20.8 hours. I computed all of these by hand and with the lab's code, and a separate Python script gave the same figures.",
        ],
      },
      {
        h: "What changes with the error rate",
        p: [
          "The sweep table shows the physical error rate matters a great deal. At 1e-3 the model needs d = 29. At about 3e-4 it needs 19, and at 1e-4 only 15. The physical qubit count falls from 13.8 million to 6.1 million and then to 3.9 million, and the run time from 20.8 to 13.6 and to 10.7 hours. Near the threshold the opposite happens: at a rate of 1 in 316 the model needs a distance of 59 and 55.3 million physical qubits, and a rate of 1 percent or more has no solution at any distance. This is the reason hardware groups work so hard on the error rate: the cost of the machine is steeply nonlinear in it.",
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
          "The magic-state factories are represented by a flat 25 percent, which is my placeholder. Real designs size them from the Toffoli rate.",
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
      { q: "Is the formula exact?", a: "No. It is a common approximation, recalled from the literature, and real rates depend on the decoder and the noise." },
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
          "Two published estimates frame most public discussion, and both are on this site's research pages. The first is by Craig Gidney and Martin Ekerå, from 2019 and published in the journal Quantum in 2021. Its title states the result: factoring a 2,048-bit RSA integer in 8 hours using 20 million noisy qubits. The assumptions, as I recall them, are a physical error rate of 1 in a thousand, a surface-code cycle of one microsecond and a square grid of qubits with nearest-neighbour connections. The second is by Gidney, from 2025. As I recall, it brings the figure under one million noisy qubits, with a running time under a week, by combining several new techniques. I cite both from memory. The details beyond the headline numbers should be read in the papers.",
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
          "Cheaper arithmetic. Windowed arithmetic, which replaces many small additions with lookups, cuts the Toffoli count by a constant factor, as I recall from the 2019 paper.",
          "Better storage. As I recall, the 2025 work uses a denser way of storing idle logical qubits, and approximate arithmetic that tolerates small errors, to reduce the qubit count. I cannot give the details from memory.",
          "Cheaper magic states. Newer ways of producing the special states that Toffoli gates need reduce the space the factories use, according to my memory of the literature.",
        ],
      },
      {
        h: "Worked example: reading the gap",
        p: [
          "Take the lab's 13.8 million physical qubits at p = 1e-3 and 2,048 bits, and the 2025 figure of under a million. The ratio is more than 13. If I try to account for it from the lab's table, the logical qubits cost 11.06 million of the 13.8 million through the patch size 2 (d + 1)^2 = 1,800 each. To get under one million, a design must either cut the patch size by an order of magnitude through a different way of storing idle qubits, or cut the logical qubit count, or both. That is the kind of saving the 2025 paper describes, as I recall. The lab cannot say whether a particular technique works. It can show how much of the cost each part of the machine carries, and that is the use I would make of it.",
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
          "As of my knowledge, the largest numbers factored by running Shor's algorithm on real quantum hardware are tiny, in the range of two-digit numbers like 15 and 21, and several demonstrations used shortcuts that reduce the circuit using knowledge of the answer. I cite that from memory and do not rely on it. The gap between those demonstrations and a 2,048-bit factoring run is many orders of magnitude in qubits and gates, and the estimates are a measure of that gap.",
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
      { q: "How many qubits to break RSA-2048?", a: "As I recall, the 2019 estimate gave about 20 million noisy qubits and 8 hours, and the 2025 estimate under a million and under a week. The lab's own model gives 13.8 million and 20.8 hours." },
      { q: "Why does the lab differ from the papers?", a: "It is a simple model with sequential operations, flat factory overhead and no special storage techniques." },
      { q: "Is the lab's model wrong?", a: "It is deliberately rough. It is meant to show how cost scales, not to predict a particular design." },
      { q: "Have real machines factored large numbers?", a: "No. As far as I know the demonstrations are of tiny numbers, some with shortcuts. Cited from memory." },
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
          "The lab's period distribution is computed from a closed formula, a ratio of sines summed over the possible values of the second register. A mistake in that formula would give plausible-looking peaks. So I checked it against code that does not use the formula: for each possible value b of the second register, build the indicator of the exponents x with a^x equal to b, take its fast Fourier transform, square, and add. The two methods agree on the probability that one run recovers the period, to six decimals, for five combinations of N, base and register size. The same script counts working bases by trying them all, and evaluates the resource model with its own arithmetic. The script below is that check with the five-case comparison trimmed to four.",
          "The script cannot test the resource model against nature. It can only check that the arithmetic of the model is done as described, which it does. The model's assumptions are the assumptions of the previous guides.",
        ],
      },
      {
        h: "The script",
        code: DEMO,
      },
      {
        h: "Output from one run",
        p: [
          "This is the output when the script was run for this guide. It is deterministic, since nothing is random, so a rerun with the same libraries gives the same numbers. It takes a few seconds.",
        ],
        code: OUT,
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
          "Replace the list of cases in the second block with (91, 3, 14), which I did not run, and compare the recovered probability with the fraction of j coprime to the period, which the script prints as r. Register bits of 14 give Q = 16,384, above N squared = 8,281.",
          "Add a loop over m from 4 to 12 for N = 21 and a = 2, and plot the recovery probability against m to see how it settles near one third.",
          "Change the cost model's per_bit to 2 and see how much the physical qubit count moves. I did not run this variant. The logical qubit count falls by a third, and the distance can fall by one step, so I expect the physical count to fall by somewhat more than a third.",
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
      { label: "Guide: Error correction turns logical qubits into physical ones", href: "/shor-resource-lab/error-correction-turns-logical-into-physical" },
    ],
    faq: [
      { q: "Do I need a quantum library?", a: "No. The script uses NumPy and the standard library only." },
      { q: "How long does it take?", a: "A few seconds." },
      { q: "Will I get the same numbers?", a: "Yes, nothing in it is random." },
      { q: "Why use a Fourier transform in the check?", a: "It computes the measurement distribution without using the lab's closed formula, so it is an independent test." },
      { q: "Can I scale it to 2,048 bits?", a: "Not the period finding, which needs 2^m entries. The resource model is arithmetic and scales to any size." },
    ],
    related: ["the-quantum-step-and-continued-fractions", "choosing-the-base-and-how-often-it-fails", "error-correction-turns-logical-into-physical"],
  },
];

export function getGuide(slug: string): ShGuide | undefined {
  return guides.find((g) => g.slug === slug);
}
