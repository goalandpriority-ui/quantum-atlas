export const GROVER_REVIEWED = "December 2026";

export type GrSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  code?: string;
  table?: "search" | "cipher" | "parallel" | "keys";
};

export type GrGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: GrSection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: { label: string; note: string; href?: string }[] = [
  { label: "L. K. Grover, “A fast quantum mechanical algorithm for database search,” STOC (1996)", note: "The original search algorithm. Cited from memory." },
  { label: "C. H. Bennett, E. Bernstein, G. Brassard and U. Vazirani, “Strengths and weaknesses of quantum computing,” SIAM Journal on Computing (1997)", note: "As I recall, shows that a quadratic speedup is the best possible for unstructured search in the oracle model. Cited from memory." },
  { label: "M. Boyer, G. Brassard, P. Høyer and A. Tapp, “Tight bounds on quantum searching,” Fortschritte der Physik (1998)", note: "Analyses the success probability and gives methods for an unknown number of solutions. Cited from memory." },
  { label: "C. Zalka, “Grover's quantum searching algorithm is optimal,” Physical Review A (1999)", note: "As I recall, also treats how the algorithm splits across parallel machines. Cited from memory." },
  { label: "M. Grassl, B. Langenberg, M. Roetteler and R. Steinwandt, “Applying Grover's algorithm to AES: quantum resource estimates,” PQCrypto (2016)", note: "A circuit-level estimate of attacking AES with Grover. I do not quote its figures from memory. Cited from memory." },
  { label: "NIST, “Submission requirements and evaluation criteria for the post-quantum cryptography standardization process” (2016)", note: "As I recall, defines security categories by comparison with AES key search and suggests depth limits for quantum attacks. Cited from memory." },
  { label: "M. A. Nielsen and I. L. Chuang, Quantum Computation and Quantum Information (Cambridge University Press, 2000)", note: "The standard textbook treatment of Grover's algorithm and its geometry." },
];

const DEMO = `import math
import numpy as np

# 1. Grover search on N = 2^n items, simulated with a state vector
def grover(n, marked, k):
    N = 1 << n; a = np.full(N, 1 / math.sqrt(N)); m = np.zeros(N, bool); m[marked] = True
    for _ in range(k):
        a[m] *= -1                        # oracle: flip the sign of the marked items
        a = 2 * a.mean() - a              # diffusion: reflect about the average
    return float((a[m] ** 2).sum())
for n, M in ((8, 1), (10, 1), (12, 4)):
    N = 1 << n; marked = [N * i // M for i in range(M)]
    theta = math.asin(math.sqrt(M / N)); kb = round(math.pi / (4 * theta) - 0.5)
    print("n=%2d M=%d best k=%2d  simulated %.5f  formula %.5f  at 2k %.4f" % (n, M, kb, grover(n, marked, kb), math.sin((2 * kb + 1) * theta) ** 2, grover(n, marked, 2 * kb)))

# 2. a small cipher (8-bit block, K-bit key) and the keys that fit known pairs
S = [0xc, 0x5, 0x6, 0xb, 0x9, 0x0, 0xa, 0xd, 0x3, 0xe, 0xf, 0x8, 0x4, 0x7, 0x1, 0x2]; P = [0, 2, 4, 6, 1, 3, 5, 7]
def rot(k, r, K): r %= K; return ((k << r) | (k >> (K - r))) & ((1 << K) - 1)
def enc(pt, key, K):
    x = pt & 255
    for r in range(4):
        x ^= rot(key, 3 * r, K) & 255; x = (S[x >> 4] << 4) | S[x & 15]
        y = 0
        for i in range(8):
            if (x >> i) & 1: y |= 1 << P[i]
        x = y
    return x ^ (rot(key, 12, K) & 255)
rng = np.random.default_rng(5); K = 12
for m in (1, 2, 3):
    tot = 0
    for _ in range(40):
        sec = int(rng.integers(0, 1 << K)); ps = rng.choice(256, m, replace=False); cs = [enc(int(p), sec, K) for p in ps]
        tot += sum(all(enc(int(p), k, K) == c for p, c in zip(ps, cs)) for k in range(1 << K))
    print("12-bit key, %d known pair(s): %.2f keys fit on average (predicted %.2f)" % (m, tot / 40, 1 + (2 ** K - 1) / 256 ** m))

# 3. one machine against 2^s machines, for a 128-bit key (base-2 logarithms of oracle calls)
for s in (0, 32, 64):
    cl = (128 - s) - 1; gr = math.log2(math.pi / 4) + (128 - s) / 2
    print("2^%-2d machines: classical %5.1f per machine, %5.1f total | Grover %5.1f per machine, %5.1f total" % (s, cl, cl + s, gr, gr + s))`;

const OUT = `n= 8 M=1 best k=12  simulated 0.99995  formula 0.99995  at 2k 0.0059
n=10 M=1 best k=25  simulated 0.99946  formula 0.99946  at 2k 0.0002
n=12 M=4 best k=25  simulated 0.99946  formula 0.99946  at 2k 0.0002
12-bit key, 1 known pair(s): 18.57 keys fit on average (predicted 17.00)
12-bit key, 2 known pair(s): 1.10 keys fit on average (predicted 1.06)
12-bit key, 3 known pair(s): 1.00 keys fit on average (predicted 1.00)
2^0  machines: classical 127.0 per machine, 127.0 total | Grover  63.7 per machine,  63.7 total
2^32 machines: classical  95.0 per machine, 127.0 total | Grover  47.7 per machine,  79.7 total
2^64 machines: classical  63.0 per machine, 127.0 total | Grover  31.7 per machine,  95.7 total`;

export const guides: GrGuide[] = [
  {
    slug: "what-grover-search-does-and-its-limits",
    title: "What Grover search does, and what it cannot do",
    summary: "The problem Grover's algorithm solves, the square-root speedup it gives, why that is not the exponential speedup of Shor's algorithm, and what an exact simulation shows at small sizes.",
    minutes: 6,
    sections: [
      {
        h: "The search problem",
        p: [
          "You have N possibilities and a test that says whether a given one is the answer. You cannot see inside the test. All you can do is feed it a candidate and read yes or no. A classical computer has to try candidates one after another, and to find a single marked item among N it needs about N/2 tries on average and N in the worst case. Lov Grover showed in 1996, as I recall, that a quantum computer can find the marked item with about the square root of N uses of the test. For a million items that is about 800 uses instead of half a million.",
          "The test has to be run on a superposition of all candidates at once, which means it has to be written as a quantum circuit, an oracle. Each use of the oracle is followed by a fixed step that does not depend on the answer, called the diffusion step. The pair is one Grover iteration. The algorithm repeats it about (pi/4) times the square root of N/M times, where M is the number of marked items, and then measures.",
        ],
      },
      {
        h: "What the simulation shows",
        p: [
          "The lab simulates this exactly, by keeping all N amplitudes of the state in memory. For N = 256, one marked item, 12 iterations give a success probability of 99.995 percent, and 12 is the integer nearest to (pi/4) times 16 = 12.57, less a half. For N = 4,096 the best number is 50 and the success is 99.995 percent. For N = 16, 3 iterations give 96.1 percent, and no number of iterations does better than that for one marked item among 16. The table gives the full list, with M = 1 and M = 4, and compares the simulation with the closed formula. They agree to 10⁻¹³ over every case I tried, which is rounding error, and an independent NumPy simulation agrees as well.",
        ],
        table: "search",
      },
      {
        h: "What the speedup is, and is not",
        list: [
          "It is quadratic: the number of oracle uses goes from N to the square root of N. A search of 2^128 possibilities needs about 2^64 iterations.",
          "It is not exponential. Shor's algorithm turns factoring from sub-exponential time to polynomial time, which is a different kind of gain. Grover gives nothing like that for unstructured search.",
          "It is optimal in the oracle model. As I recall, Bennett, Bernstein, Brassard and Vazirani showed in 1997 that no quantum algorithm can find a marked item with fewer than order square root of N uses of the oracle, and Zalka later made the bound tight. I cite both from memory. The theorem does not rule out faster attacks that exploit the structure of a particular cipher, which is a separate question.",
          "It needs the whole search to run coherently. Every iteration must keep the state quantum, which for a long search means error correction.",
        ],
      },
      {
        h: "Worked example: eight items",
        p: [
          "Take N = 8, with item 5 marked. The state starts with equal amplitudes of 1/√8 = 0.354 on each item, so the probability of item 5 is 1/8 = 0.125. The oracle flips the sign of item 5, giving it amplitude −0.354. The average amplitude is (7 × 0.354 − 0.354)/8 = 0.265. The diffusion step replaces each amplitude a by 2 × 0.265 − a. Each unmarked item gets 0.177 and item 5 gets 0.530 + 0.354 = 0.884. The probability of item 5 is 0.884 squared, which is 0.781, after one iteration. A second iteration takes it to 0.945. A third overshoots and gives 0.330, and a fourth gives 0.012. I computed these by hand and checked them against the closed formula sin squared of (2k + 1) theta with sin theta = 1/√8, and the lab shows the same curve.",
        ],
        callout: "Grover's algorithm needs the square root of the number of possibilities, and not less. It is a real speedup against brute force and a modest one compared with the gains of algorithms that exploit structure.",
      },
      {
        h: "A larger example: 1,024 items",
        p: [
          "Take N = 1,024 items with one marked. Then sin theta = 1/32 and theta = 0.03126 radians. The best number of iterations is 25, and the success probability is sin squared of (2 × 25 + 1) × 0.03126 = 0.9995. At half that number, 12 iterations, the angle is 25 × 0.03126 = 0.78 radians and the probability is 0.496, about a half. At 50 iterations the probability is 0.0002, because the state has rotated past the marked direction and nearly back to the start. A classical search of the same list needs 512 checks on average and 1,024 in the worst case. Grover needs 25 oracle calls, a ratio of about 20 against the average. I computed these numbers from the formula and the lab's simulation reproduces them.",
          "The example shows the three facts a reader should keep. The success probability is high at the right count, middling at half the count, and very low at twice the count. A quantum search is not a process that gets steadily better, and the person running it must know when to stop.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Calling it an exponential speedup. It is quadratic.",
          "Forgetting that each iteration contains a full evaluation of the test as a quantum circuit.",
          "Believing it finds the marked item for certain. The probability is high at the best iteration count and never exactly one except in special cases.",
          "Applying it to a problem with structure and assuming a square-root speedup is the best possible. The oracle-model bound does not cover cleverer methods.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Grover search tab, set n to 8 and sweep the iterations", href: "/grover-attack-lab" },
      { label: "Dictionary: Grover's algorithm", href: "/dictionary/grovers-algorithm" },
      { label: "Grover's Builder", href: "/grovers-builder" },
    ],
    faq: [
      { q: "What does Grover's algorithm do?", a: "It finds a marked item among N with about the square root of N uses of a test, against about N for a classical search." },
      { q: "Is it exponentially faster than classical search?", a: "No. The speedup is quadratic." },
      { q: "Can any quantum algorithm do better on unstructured search?", a: "Not in the oracle model, as I recall from the results of Bennett and others. That does not cover algorithms that exploit structure." },
      { q: "Does it always succeed?", a: "With high probability at the best iteration count. In the lab it is 99.995 percent for N = 256 and 96.1 percent for N = 16." },
      { q: "What is an oracle?", a: "A circuit that marks the answers by flipping the sign of their amplitudes, built from the test." },
    ],
    related: ["the-geometry-of-amplitude-amplification", "overshooting-and-an-unknown-number-of-solutions", "aes-key-sizes-and-what-grover-really-costs"],
  },
  {
    slug: "the-geometry-of-amplitude-amplification",
    title: "The geometry of amplitude amplification: a rotation by a fixed angle",
    summary: "Why Grover's iteration is a rotation in a two-dimensional plane, how the angle theta sets the speed, the formula for the success probability, and what the rotation picture says about when to stop.",
    minutes: 7,
    sections: [
      {
        h: "Two directions are enough",
        p: [
          "Grover's algorithm works in a space of N dimensions, but the state never leaves a flat plane inside it. Define two special states. The first, |good>, is the equal superposition of the M marked items. The second, |bad>, is the equal superposition of the N − M unmarked items. Every state the algorithm visits is a combination of these two with real coefficients, so it can be drawn as a point on a circle in a plane with |bad> along one axis and |good> along the other.",
          "The starting state is the equal superposition of everything. Its overlap with |good> is the square root of M/N, so it sits at an angle theta from the |bad> axis, where sin theta = the square root of M/N. For one marked item among 256, theta = asin(1/16) = 0.0626 radians, about 3.6 degrees. The state starts very close to |bad>, and the goal is to rotate it up to |good> at 90 degrees.",
        ],
      },
      {
        h: "One iteration is a rotation by 2 theta",
        p: [
          "The oracle flips the sign of the |good> component. In the plane that is a reflection about the |bad> axis. The diffusion step reflects about the starting state, which in the plane is a reflection about the line at angle theta. The product of two reflections is a rotation, by twice the angle between their axes, here 2 theta. So each iteration turns the state by 2 theta toward |good>, and after k iterations the state is at angle (2k + 1) theta from |bad>.",
          "The probability of finding a marked item is the squared overlap with |good>, which is sin squared of (2k + 1) theta. This is the formula the lab compares with the exact simulation, and the two curves lie on top of each other. The maximum is at the k for which (2k + 1) theta is closest to pi/2, that is, k = pi/(4 theta) − 1/2, rounded. For small theta, theta is about the square root of M/N, which gives the familiar (pi/4) times the square root of N/M.",
        ],
        table: "search",
      },
      {
        h: "Reading the table",
        list: [
          "For n = 8 and M = 1, theta = 0.0626, so each iteration turns the state by 0.125 radians. After 12 iterations the angle is (2 × 12 + 1) × 0.0626 = 1.564 radians, which is 0.007 short of pi/2 = 1.571. The success is sin squared of 1.564, which is 99.995 percent.",
          "With four marked items (M = 4) in the same space, theta doubles, the rotation per step doubles, and half as many iterations are needed: 6, with success 99.7 percent.",
          "The half-k column shows the state partway up the circle. At 6 iterations for n = 8 and M = 1, the probability is 52.8 percent, not 50 percent, because probability is the square of the height and not linear in the angle.",
          "The double-k column shows overshoot. At 24 iterations the state has rotated past the marked direction to (2 × 24 + 1) × 0.0626 = 3.06 radians, close to pi, which is almost back to |bad>, and the success is 0.6 percent.",
        ],
      },
      {
        h: "Worked example: n = 4, one marked item",
        p: [
          "Here N = 16, sin theta = 1/4, so theta = 0.2527 radians, 14.5 degrees. The best k is the integer nearest to pi/(4 × 0.2527) − 0.5 = 3.107 − 0.5 = 2.61, which rounds to 3. After 3 iterations, the angle is 7 × 0.2527 = 1.769 radians, which is 0.198 radians past pi/2 = 1.571. The probability is sin squared of 1.769 = 0.9613, the 96.13 percent in the table. With 2 iterations the angle is 5 × 0.2527 = 1.264 and the probability is sin squared of 1.264 = 0.9084. So with one marked item in 16, 3 iterations is the best choice and it cannot reach 100 percent, because the steps of 0.505 radians do not land exactly on pi/2.",
          "With four marked items in 16, sin theta = 1/2, so theta = pi/6, and one iteration turns the state to (2 + 1) × pi/6 = pi/2 exactly. The success is 100 percent after one iteration, a special case that the table shows. The exact simulation confirms that value, which is a good check that the code and the formula agree.",
        ],
        callout: "Grover's algorithm is a rotation in a plane. The success probability is sin squared of an angle, so it rises, peaks and falls, and the right number of iterations is a matter of stopping at the top.",
      },
      {
        h: "What the picture explains",
        p: [
          "It explains why the algorithm needs the square root of N: the angle per step is about 2 over the square root of N, and the state has to travel about pi/2. It explains why a classical trick of repeating until success does not apply, since a run that goes too far is not progress but a retreat. And it explains why the number of marked items matters: the more there are, the faster the rotation, so an attacker who does not know the count has to choose the number of iterations with care, the subject of the next guide.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Taking the iteration count as a free parameter. Too many iterations is as bad as too few.",
          "Treating the probability as linear in the number of iterations. It follows a squared sine.",
          "Forgetting that the best k is an integer, so the peak is rarely exactly 100 percent.",
          "Thinking the state moves in the full N-dimensional space. It stays in a plane.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Grover search tab, set n to 4 and M to 1 and sweep k", href: "/grover-attack-lab" },
      { label: "Lab: set n to 4 and M to 4 and see the single-step peak", href: "/grover-attack-lab" },
      { label: "Grover's Builder", href: "/grovers-builder" },
    ],
    faq: [
      { q: "What is theta?", a: "The angle between the starting state and the unmarked direction, with sin theta equal to the square root of the fraction of marked items." },
      { q: "Why two reflections?", a: "The oracle reflects about the unmarked direction and the diffusion step about the starting state. Two reflections make a rotation by twice the angle between their axes." },
      { q: "What is the success probability after k iterations?", a: "sin squared of (2k + 1) theta." },
      { q: "Why can it not reach 100 percent for N = 16?", a: "The rotation steps of 2 theta do not land exactly on 90 degrees for one marked item in 16. The best is 96.13 percent at k = 3." },
      { q: "What happens if I run too long?", a: "The state rotates past the marked direction and the probability falls, reaching near zero at about twice the best k." },
    ],
    related: ["what-grover-search-does-and-its-limits", "overshooting-and-an-unknown-number-of-solutions", "reproduce-the-grover-attack-lab-in-python"],
  },
  {
    slug: "overshooting-and-an-unknown-number-of-solutions",
    title: "Overshooting, and searching when the number of solutions is unknown",
    summary: "What happens when Grover's algorithm runs too long or too short, why an attacker who does not know how many keys fit has to choose the iteration count with care, and how a randomised schedule avoids the problem.",
    minutes: 7,
    sections: [
      {
        h: "The danger of running too long",
        p: [
          "Classical search has a comfortable property: more tries never hurt. Grover search does not. The success probability is sin squared of (2k + 1) theta, and it falls after its peak. In the table, for n = 8 and one marked item, 12 iterations give 99.995 percent. Half as many, 6, give 52.8 percent. Twice as many, 24, give 0.6 percent. The same circuit, run for the wrong length, returns almost never the answer.",
          "This has a practical meaning. An attacker who runs Grover and measures at the wrong time gets a random key and has to test it classically, and the test says no. The attacker cannot tell from the measurement alone whether it was the right time, only from checking the result. A run that overshoots is not partial progress. It is an almost certain failure, which wastes the whole run.",
        ],
        table: "search",
      },
      {
        h: "Why the number of solutions matters",
        p: [
          "The best iteration count depends on M, the number of marked items, through theta. With one marked item among 4,096, the best k is 50. With 16 marked, it is 12. With 100 marked, it is 5, and then the success is 97.6 percent, not 99.995, since the angle steps do not land exactly on the top. If the attacker assumes M = 1 and runs 50 iterations when M is really 16, the angle reaches (2 × 50 + 1) × 0.0625 = 6.32 radians, a little over 2 pi, which puts the state almost back where it started. The success probability is 0.1 percent. I computed these from the formula and the lab reproduces them.",
          "In key search M is not known in advance. It is the number of keys that fit the known plaintext-ciphertext pairs, which for a 12-bit key and one pair is about 17, and for two pairs is about 1. The next two guides look at that count. For now, the point is that the right number of iterations depends on a number the attacker may have to estimate.",
        ],
      },
      {
        h: "Three ways around it",
        list: [
          "Make M known. If the attacker supplies enough plaintext-ciphertext pairs that exactly one key fits, M = 1 with high probability, as the cipher guide shows. That is a design of the attack and not a property of Grover.",
          "Estimate M by quantum counting. A related algorithm, which combines Grover iteration with phase estimation, can estimate M. I recall it as the counting algorithm of Brassard, Høyer and Tapp, and I cite that from memory. It costs extra queries and the lab does not simulate it.",
          "Use a randomised schedule. As I recall, Boyer, Brassard, Høyer and Tapp gave a method that tries Grover with a random iteration count chosen from a growing range, checks the result classically after each try, and finds a marked item in an expected number of oracle uses of order the square root of N/M without knowing M. I did not implement it and I cite it from memory.",
        ],
      },
      {
        h: "Worked example: 4,096 items, guessing M wrongly",
        p: [
          "Suppose there are really M = 16 marked items among N = 4,096, so sin theta = sqrt(16/4096) = 1/16 and theta = 0.0625. The best iteration count is 12, with success 99.99 percent. An attacker who assumes M = 1 would run 50 iterations. The angle is then 6.32 radians, and the probability is sin squared of 6.32, which is 0.0011. The run almost surely returns a wrong key. In the opposite direction, an attacker who assumes M = 16 when there is really one marked item runs 12 iterations. Then theta = asin(1/64) = 0.0156, the angle is 25 × 0.0156 = 0.39 radians, and the probability is sin squared of 0.39, which is 0.145. So the wrong assumption costs a lot in both directions, but overestimating M leaves a modest chance of success and the run can be repeated or continued, while underestimating M overshoots and returns almost nothing.",
          "I computed these numbers directly from the formula. The lab lets you set n = 12 and M = 16 and sweep k to see the peak at 12 and the return to near zero at about 50.",
        ],
        callout: "Grover search is a rotation, so it must be stopped at the right moment. An attacker needs to know, or learn, how many solutions there are.",
      },
      {
        h: "Reading the lab's curve",
        p: [
          "In the lab's search tab, choose n = 12 and M = 1 and move the iteration slider from 0 upward. The probability rises slowly at first, since the marked item starts with probability 1/4,096 = 0.02 percent, and then climbs steeply through the middle, reaching 51 percent near 25 iterations, which is half of 50. It peaks at 99.99 percent at 50. Beyond that it falls, and at 75 iterations it is back to about 50 percent. At 100 iterations it is 7 in ten million. These come from the formula, and the lab shows the same curve from its simulation.",
          "The curve is a sine squared, so it is periodic. The probability comes back to a high value near 150 iterations, but nobody runs the algorithm that long, since the cost has tripled.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Treating more iterations as at least as good as fewer.",
          "Assuming M = 1 without checking. If several keys fit, the best count is lower.",
          "Forgetting to test the result classically. A measurement returns a candidate, and a check says whether it is a solution.",
          "Using quantum counting without including its cost.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Grover search tab, set n to 12 and M to 16 and find the peak", href: "/grover-attack-lab" },
      { label: "Lab: push k past the peak and watch the probability collapse", href: "/grover-attack-lab" },
      { label: "Guide: The geometry of amplitude amplification", href: "/grover-attack-lab/the-geometry-of-amplitude-amplification" },
    ],
    faq: [
      { q: "What happens if I run Grover for too long?", a: "The state rotates past the marked items and the success probability falls. At twice the best count it is near zero in the lab." },
      { q: "How do I choose the iteration count without knowing M?", a: "Estimate M by quantum counting, or use a randomised schedule that tries growing counts and checks each result classically." },
      { q: "Is it safer to overestimate or underestimate M?", a: "In the example above overestimating M gave a modest chance of success, while underestimating gave almost none. This is one example, not a general proof." },
      { q: "Can a measurement tell me whether I stopped at the right time?", a: "No. The result is a candidate, and only a classical test of it tells you." },
      { q: "Does this matter for AES?", a: "Only if the number of fitting keys is not known. With enough known pairs it is one, with high probability." },
    ],
    related: ["the-geometry-of-amplitude-amplification", "a-toy-cipher-and-key-search", "how-many-known-pairs-pin-down-a-key"],
  },
  {
    slug: "a-toy-cipher-and-key-search",
    title: "A toy cipher and key search: turning Grover into an attack on a key",
    summary: "How a key search becomes a marked-item search, how the oracle is built from known plaintext-ciphertext pairs, what the lab's small cipher looks like, and what the state-vector simulation shows at 12 bits.",
    minutes: 7,
    sections: [
      {
        h: "From a cipher to a search problem",
        p: [
          "A block cipher takes a plaintext block and a key and returns a ciphertext block. Suppose an attacker has seen one or more pairs of a known plaintext and its ciphertext, made with the same unknown key. The attacker wants the key. The search space is every possible key, 2^k of them for a k-bit key. The test for a candidate key is: encrypt the known plaintext with it, and see whether the result equals the known ciphertext. That is a yes-or-no test of exactly the kind Grover's algorithm needs.",
          "To use Grover, the test must be built as a quantum circuit that works on a superposition of keys. The circuit runs the cipher on every key at once, compares each result with the known ciphertext, and flips the sign of the amplitude of the keys that match. Building that circuit for a real cipher like AES is a large engineering job, and the cost of one iteration is the cost of running the whole cipher in a reversible, error-corrected form, twice, since the circuit must be undone after the comparison. The lab does not build that circuit. It marks the right keys directly, which is what the oracle would do, and uses the state-vector simulation to show what the algorithm does with it.",
        ],
      },
      {
        h: "The lab's cipher",
        p: [
          "The cipher in the lab is a small substitution-permutation network invented for the lab. It has an 8-bit block and a key of 8 to 14 bits. It runs four rounds. In each round, the block is combined with 8 bits taken from a rotation of the key, the two 4-bit halves go through a fixed 4-bit substitution table, and the bits are permuted. A last key addition finishes. The substitution table is the one I recall from the PRESENT cipher. The cipher has no security at all: with 12 key bits one can try every key in microseconds. Its use is to give a real, deterministic function that is not a random lookup, so that the number of keys consistent with the known pairs is a measured fact.",
          "I checked the implementation by writing it again in Python, independently, and comparing outputs for four fixed inputs. They agreed: 106, 160, 123 and 249.",
        ],
      },
      {
        h: "What the table shows",
        p: [
          "For a 12-bit key there are 4,096 keys. With one known pair, an average of 17.4 keys fit over 30 secrets in the lab table, against a prediction of 17.0, which I explain in the next guide. Grover with M = 17 needs 12 iterations and finds a fitting key with probability 99.8 percent. With two known pairs, about 1.10 keys fit, and Grover needs 50 iterations, the number for a single key among 4,096, with success near 100 percent.",
          "Classical brute force would try about 2,048 keys on average to find the single fitting one when M = 1, and about 4,096 divided by 18 = 228 when M = 17. The quantum search needs 50 and 12 iterations. The ratio is about 40 and 19, which is roughly the square root of the ratio of the two search sizes, as the theory says. Each iteration, though, costs a full cipher evaluation run in superposition, and the lab's iteration count is a count of those evaluations, not of time.",
        ],
        table: "cipher",
      },
      {
        h: "Worked example: one run of the lab",
        p: [
          "In the lab's toy key search tab, choose a 12-bit key and one known pair, and press the run button. The lab finds by brute force which keys fit the pair, say 18 of them, one of which is the secret. It computes the best number of Grover iterations for M = 18, which is 11, and the probability of measuring a fitting key, 99.8 percent. When you press the run button, it samples: with that probability it returns one of the 18 fitting keys at random, and otherwise a non-fitting key. If it returns a fitting key, there is only a 1 in 18 chance, about 5.6 percent, that it is the real one, since all 18 reproduce the known pair. This is a lesson about attacks, not about Grover: one known pair does not identify a 12-bit key, because the pair has only 8 bits of ciphertext to match against 12 bits of key.",
        ],
        callout: "Grover's algorithm finds a key that fits the evidence. Whether that key is the right one depends on how much evidence the attacker has, which is the next guide's topic.",
      },
      {
        h: "What this toy cannot tell you",
        list: [
          "How big the quantum circuit for a real cipher is. The lab marks keys directly, with no circuit.",
          "How long one iteration takes or how much error correction it needs.",
          "Whether a clever attack on a real cipher's structure beats both brute force and Grover.",
          "How the attack scales. The sizes here are 8 to 14 key bits and a full simulation needs memory of 2^k numbers, so it stops near 30 bits on any machine.",
        ],
      },
      {
        h: "Why 8-bit blocks and small keys",
        p: [
          "A real attack uses a block of 128 bits and a key of 128 or more. The lab's block is 8 bits so that a key of 8 to 14 bits is longer than the block, which is the situation of a real 256-bit key with a 128-bit block: one pair does not pin the key down. That gives the lab something to show. If the block were as long as the key, a single pair would almost always identify it, and the number of fitting keys would be 1 for every secret.",
          "The cost is that the lab's results about how many keys fit come from a block size that is unrealistically small, while the formula is the same. A reader should treat the table as a test of the formula, and the formula as the tool for real sizes.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Believing that a short key search in a simulation says anything about the cost of attacking AES.",
          "Taking the first key Grover returns as the secret key, without checking against more pairs.",
          "Forgetting that every Grover iteration contains the whole cipher twice.",
          "Treating the toy cipher as a model of the structure of a real one.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Toy key search tab, one pair, then two pairs, then three", href: "/grover-attack-lab" },
      { label: "Lab: press Run Grover several times at one pair and count how often the key is the secret", href: "/grover-attack-lab" },
      { label: "Dictionary: Grover's algorithm", href: "/dictionary/grovers-algorithm" },
    ],
    faq: [
      { q: "How does Grover attack a cipher?", a: "It treats each key as an item and marks the keys that map the known plaintext to the known ciphertext. It then finds a marked key in about the square root of the number of keys." },
      { q: "Is the lab's cipher secure?", a: "No. It is a toy with a key of at most 14 bits, invented to give a real function whose key counts can be measured." },
      { q: "Why does the lab need no circuit?", a: "Because it simulates the state directly and marks the fitting keys, which is what the oracle circuit would do. The circuit cost for a real cipher is not modelled." },
      { q: "How many iterations does a 12-bit key need?", a: "Between 12 and 50, depending on how many keys fit, which in turn depends on the number of known pairs." },
      { q: "Does Grover always return the secret key?", a: "No. It returns a key that fits the known pairs. If several fit, it may be a wrong one." },
    ],
    related: ["how-many-known-pairs-pin-down-a-key", "overshooting-and-an-unknown-number-of-solutions", "aes-key-sizes-and-what-grover-really-costs"],
  },
  {
    slug: "how-many-known-pairs-pin-down-a-key",
    title: "How many known pairs pin down a key, and what that does to the search",
    summary: "Why a few known plaintext-ciphertext pairs are enough to make a key unique, the formula for how many wrong keys survive, how it compares with measured counts, and why real ciphers need only one or two pairs.",
    minutes: 7,
    sections: [
      {
        h: "Wrong keys that fit the evidence",
        p: [
          "A key is consistent with a known pair if encrypting the plaintext with it gives the ciphertext. The real key is always consistent. A wrong key is consistent only by accident. If the cipher behaves like a random function, then for a block of b bits a wrong key matches one pair with probability 2⁻ᵇ, and it matches m independent pairs with probability 2^(−b m). With 2^k − 1 wrong keys, the expected number of wrong keys that survive m pairs is (2^k − 1) / 2^(b m). Adding the real key, the expected number of consistent keys is 1 + (2^k − 1)/2^(b m). This is my own short derivation and relies on the random-function assumption, and the table tests it.",
          "The idea has a long history. Claude Shannon defined the unicity distance, the amount of ciphertext after which only one key is consistent, as I recall from his 1949 paper on secrecy systems, and the formula above is the same idea for a block cipher. I cite that from memory.",
        ],
      },
      {
        h: "The numbers for the lab's cipher",
        p: [
          "The lab's cipher has an 8-bit block, so a wrong key fits one pair with probability 1/256. With a 12-bit key there are 4,095 wrong keys, and one pair leaves about 4,095/256 = 16 of them. Adding the real key gives 17, which the formula gives as 17.0. I measured it by brute force over the secrets: 17.4 over 30 secrets in the lab's table, 18.6 over 40 in an independent Python run with a different seed, and 17.33 with a standard error of 0.18 over 600 in a longer Python run. The spread of the counts between secrets is about 4.3, so the mean of 30 is uncertain by about 0.8, and the lab's value of 17.4 is well within that of 17.0.",
          "With two pairs the formula gives 1 + 4,095/65,536 = 1.06, and the measured values are 1.10 for the lab and 1.10 for Python. With three pairs it is 1.00 in both. So one pair leaves about 17 candidate keys, two pairs leave one with probability about 94 percent, and three pairs leave one almost surely.",
        ],
        table: "cipher",
      },
      {
        h: "What this does to the Grover count",
        p: [
          "The number of fitting keys sets M in Grover's search. With one pair, M is about 17 and the best number of iterations is 12. With two or more pairs, M is 1 and the best number is 50. So more known pairs mean a unique key, more iterations, and a more expensive attack. The attacker does not have to choose between them: a Grover run with M = 17 finds one of the 17 fitting keys in 12 iterations, and a second pair then eliminates the wrong ones classically, because each wrong key fails the second pair with probability 255/256. The attacker can test the 17 candidates classically in about 17 trials, which is negligible. So the cheap strategy is to use one pair for the Grover search and further pairs for checking.",
          "It is a useful lesson. The quantum search is the expensive part, and it is cheaper with fewer pairs, since the target set is larger. A single pair that leaves 17 candidates takes 12 iterations, and a unique key needs 50. The ratio is the square root of 17 = 4.1, and the lab's numbers 50/12 = 4.2 agree. The classical clean-up costs 17 cheap trials.",
        ],
      },
      {
        h: "Real ciphers",
        p: [
          "AES has a 128-bit block. With a 128-bit key, one known pair leaves 1 + (2^128 − 1)/2^128, which is about 2 consistent keys, the real one and on average one wrong one. With two pairs, the expected number of wrong keys is 2^−128, effectively none. With a 256-bit key and a 128-bit block, one pair leaves about 2^128 wrong keys, and two pairs about 1 wrong key on average, and three pairs make it unique. These are from the same formula, and I label them as my own calculation under the random-function assumption, which real ciphers are designed to approximate. The practical consequence is that a real attacker needs only a few pairs, and that the number of pairs is never the obstacle: the key search is.",
          "A reader might wonder why the attacker would not use a single pair and accept two candidates. In practice a modest number of extra pairs is nearly free, and a Grover search with M = 1 and a single marked item is what the usual resource estimates assume, with M = 2 changing the count by a factor of 1.4, not significant on a scale of 2^64.",
        ],
      },
      {
        h: "Worked example: a 14-bit key with 8-bit blocks",
        p: [
          "The lab allows keys up to 14 bits. With one pair, the formula gives 1 + 16,383/256 = 65. So about 65 keys fit, and Grover with M = 65 needs about (pi/4) × sqrt(16,384/65) = 12.5 iterations. With two pairs, 1 + 16,383/65,536 = 1.25. So about one time in four a wrong key survives alongside the right one, and then M = 2 and the search takes about 70 iterations, against 100 for M = 1. With three pairs, it is 1.00. I did not run the 14-bit case through the lab's table, so these are predictions from the formula, and the lab's toy search tab can check them for any secret.",
        ],
        callout: "A few pairs make the key unique, so the count of wrong keys is rarely a bottleneck. The cost of the attack is in the search, not in gathering evidence.",
      },
      {
        h: "Common mistakes",
        list: [
          "Assuming a single pair identifies the key. It does only if the block is at least as long as the key.",
          "Using the formula for ciphers that are far from random functions.",
          "Forgetting that the formula counts expected values, and individual keys vary around them.",
          "Choosing the Grover iteration count for M = 1 when several keys fit.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Toy key search tab, set the key to 12 bits and compare 1, 2 and 3 pairs", href: "/grover-attack-lab" },
      { label: "Lab: raise the key to 14 bits and check the prediction of 65 fitting keys", href: "/grover-attack-lab" },
      { label: "Guide: A toy cipher and key search", href: "/grover-attack-lab/a-toy-cipher-and-key-search" },
    ],
    faq: [
      { q: "How many known pairs identify a key?", a: "Roughly the key length divided by the block length, rounded up. Two for a 12-bit key with an 8-bit block in the lab, and two for AES-128." },
      { q: "What is the unicity distance?", a: "As I recall, Shannon's measure of how much ciphertext makes the key unique. The lab's formula is the analogous count for known pairs." },
      { q: "Why does the count change the Grover iterations?", a: "The iteration count depends on the number of marked items, which here is the number of fitting keys." },
      { q: "Is the formula exact?", a: "No. It assumes the cipher acts like a random function. The lab's measurement agrees within the sampling error." },
      { q: "Why does the lab's table show 17.4 and not 17.0?", a: "The mean of 30 secrets has a standard error of about 0.8, since the counts vary by about 4.3 between secrets." },
    ],
    related: ["a-toy-cipher-and-key-search", "overshooting-and-an-unknown-number-of-solutions", "reproduce-the-grover-attack-lab-in-python"],
  },
  {
    slug: "parallel-grover-and-the-limits-of-the-speedup",
    title: "Parallel Grover and the limits of the speedup",
    summary: "Why splitting a Grover search among many machines helps far less than splitting a classical search, how the total number of oracle calls rises, and how a depth limit on a single quantum computation turns this into a real constraint.",
    minutes: 7,
    sections: [
      {
        h: "Parallelism for classical search",
        p: [
          "Classical brute force parallelises perfectly. If a key search takes T trials on one machine, then 2^s machines, each taking a different slice of the key space, finish in T / 2^s trials each. The total work is unchanged. A hundred machines are a hundred times faster, a million machines a million times, and there is no limit but the cost of the machines.",
          "For the 128-bit search in the lab's table, the classical average is 2^127 trials. Split among 2^64 machines, each does 2^63 trials, and the total stays at 2^127. A speedup from the number of machines is the classical comparison against which any quantum claim has to be measured.",
        ],
      },
      {
        h: "Parallelism for Grover",
        p: [
          "Grover's algorithm can also be split. Give each of 2^s machines a slice of 2^(k − s) keys and run Grover on the slice. Each machine needs about (pi/4) times 2^((k − s)/2) iterations. Going from one machine to 2^s machines divides the per-machine depth by 2^(s/2), not by 2^s. And since there are now 2^s machines running, the total number of oracle calls, which is a measure of the work, is (pi/4) × 2^((k + s)/2), larger than the serial count by the factor 2^(s/2).",
          "The table shows the 128-bit case. One machine needs about 2^63.7 iterations. With 2^16 machines, each needs 2^55.7, a saving of 8 bits of depth, but the total rises to 2^71.7. With 2^64 machines each needs 2^31.7 and the total is 2^95.7. Classical brute force with the same machines needs 2^63 per machine and 2^127 total. So Grover is far ahead of classical on the total, and parallelism helps it less than it helps classical search. With one machine the per-machine count is 2^127 classically against 2^63.7 for Grover, a ratio of 2^63.3. With 2^64 machines it is 2^63 against 2^31.7, a ratio of 2^31.3. The advantage of the quantum machines shrinks as machines are added. I label this as my own arithmetic from the formulas in the table, and I recall the same result in the literature on parallel Grover, which I cite as Zalka, from memory.",
        ],
        table: "parallel",
      },
      {
        h: "Why this matters: depth limits",
        p: [
          "A single quantum computation has a practical limit on how long it can run, set by the lifetime of error-corrected qubits, the rate of the machine and the patience of the attacker. NIST, as I recall, used this idea in its post-quantum evaluation, with a depth limit it called MAXDEPTH and values between 2^40 and 2^96 gate operations, and I cite those from memory. If the limit applies, a single Grover run cannot go beyond it, and an attacker with a bigger target has to split the search among parallel machines, paying the extra total work shown in the table.",
          "The lab's parallel tab lets you set the oracle depth, the depth limit, and the key size, and reports how many machines are needed. The oracle depth is an assumption, not a measurement. With a key of 128 bits, an assumed oracle depth of 2^20 and a depth limit of 2^96, one machine is enough, since the serial depth is 2^63.7 × 2^20 = 2^83.7 which is below 2^96. If the limit is 2^64, the search has to be split into at least 2^40 machines, as the worked example below shows, and the total number of oracle calls becomes about 2^83.7.",
        ],
      },
      {
        h: "Worked example: 128-bit key, depth limit 2^64",
        p: [
          "Take oracle depth 2^20, limit 2^64, key 128 bits. Each machine can afford 2^(64 − 20) = 2^44 oracle calls. A machine searching a slice of 2^(128 − s) keys needs (pi/4) × 2^((128 − s)/2) calls, so we need (128 − s)/2 ≤ 44 + 0.35, which gives s ≥ 39.3, so s = 40. That is 2^40 machines, about a trillion. Each runs about 2^43.7 iterations. The total number of oracle calls is 2^40 × 2^44 × 0.785 = 2^83.7. Compare the classical search of 2^127 trials: the quantum search is far cheaper in calls, but each call is a full cipher circuit and a trillion quantum computers is a very large number. I computed s with the lab's function, which gives 40 for these inputs. The number 2^20 for the oracle depth is an assumption, and the true depth of an AES circuit, with error correction, is what the published resource estimates address.",
          "The lesson is not that the attack is impossible. It is that the square-root speedup is weaker once machines are counted, and that a statement like AES-128 has 64 bits of quantum security hides several assumptions.",
        ],
        callout: "Classical parallelism divides the time by the number of machines. Grover parallelism divides each machine's depth by the square root of that number, and raises the total work. Machines cannot be added to Grover as cheaply as to brute force.",
      },
      {
        h: "A different way to see it",
        p: [
          "Suppose a search over N keys takes (pi/4) sqrt(N) oracle calls. Split the keys into S slices of N/S keys each. One slice needs (pi/4) sqrt(N/S), and S machines together need S times that, which is (pi/4) sqrt(N S). The total grows with the square root of S. The reason is that Grover's advantage comes from searching a large space coherently, and splitting the space removes part of the coherence. In the extreme, with S = N machines each machine searches one key and the total is N, the same as classical brute force. So the total cost runs from (pi/4) sqrt(N) at S = 1 to N at S = N, and the speedup disappears as machines are added.",
          "This is my own algebra, and the result that parallelism cannot help Grover better than this is, as I recall, the point of Zalka's analysis, cited from memory.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Applying the classical rule that more machines divide the time proportionally.",
          "Quoting 2^64 as the cost of attacking AES-128 without saying what an iteration costs.",
          "Ignoring the depth limit, which may force the parallel version.",
          "Treating the oracle depth in the lab as a measured value. It is a slider.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Parallel machines tab, set the key to 128 and move the machine slider", href: "/grover-attack-lab" },
      { label: "Lab: set the oracle depth to 20 and the depth limit to 64 and read the machines needed", href: "/grover-attack-lab" },
      { label: "Guide: AES key sizes and what Grover really costs", href: "/grover-attack-lab/aes-key-sizes-and-what-grover-really-costs" },
    ],
    faq: [
      { q: "Does parallelism speed up Grover?", a: "Yes, but by the square root of the number of machines for the depth, while the total number of oracle calls rises by the same factor." },
      { q: "Why is classical parallelism better?", a: "A classical search splits into independent slices with no loss of efficiency. A Grover search on a slice loses the square-root advantage of the whole space." },
      { q: "What is MAXDEPTH?", a: "As I recall, a limit on the number of sequential gates in one quantum computation, used by NIST in its security categories, with values between 2^40 and 2^96. Cited from memory." },
      { q: "How many machines does AES-128 need under a depth limit?", a: "It depends on the oracle depth and the limit, both assumptions in the lab. For depth 2^20 and a limit of 2^64 the lab gives 2^40." },
      { q: "Is it realistic to have a trillion quantum computers?", a: "The lab does not claim so. The number shows how the assumptions drive the cost." },
    ],
    related: ["aes-key-sizes-and-what-grover-really-costs", "what-grover-search-does-and-its-limits", "reproduce-the-grover-attack-lab-in-python"],
  },
  {
    slug: "aes-key-sizes-and-what-grover-really-costs",
    title: "AES key sizes and what Grover really costs",
    summary: "The arithmetic behind the advice to double symmetric key lengths, why 2^64 iterations of Grover is not the same as 2^64 operations, how published categories are defined, and what a reader should and should not conclude.",
    minutes: 7,
    sections: [
      {
        h: "The arithmetic",
        p: [
          "A k-bit key has 2^k possibilities. Classical brute force needs about 2^(k−1) trials on average. Serial Grover needs about (pi/4) × 2^(k/2) iterations. The key-size table gives the numbers: for AES-128, 2^127 classical trials against 2^63.65 iterations, for AES-192, 2^191 against 2^95.65, and for AES-256, 2^255 against 2^127.65. The rule that follows is simple: Grover halves the number of bits of key search work, so a key of 256 bits has about 128 bits of Grover work, the same as the classical work for a 128-bit key.",
          "That is the origin of the usual advice, which I recall as common in the literature, to use 256-bit keys for symmetric encryption where long-term quantum safety matters. The advice is conservative, not a claim that AES-128 is broken, and the rest of this guide explains why the true cost of the attack on AES-128 is higher than 2^64.",
        ],
        table: "keys",
      },
      {
        h: "An iteration is not an operation",
        p: [
          "Each Grover iteration runs the full cipher in superposition, compares the result with the target, and then runs the cipher backward to restore the work space. For AES that is a circuit of many thousands of gates acting on a few thousand qubits, as I recall from the first resource estimates by Grassl and coauthors in 2016, whose figures I do not quote from memory. On a fault-tolerant machine each of those gates costs many physical operations. So an iteration is far more expensive than one classical AES encryption, which takes a few hundred processor cycles.",
          "The lab's key-size tab lets you add an assumed oracle depth, which is the number of sequential gate layers in one iteration, as a power of two. Adding an assumed 2^20 to the 2^63.65 iterations for AES-128 gives 2^83.65 as the serial depth in gate layers. That number is an illustration, and my own sum of two terms, and the real oracle depth of an AES circuit is a result of the published work, not of the lab.",
        ],
      },
      {
        h: "How standards bodies think about it",
        p: [
          "In its call for post-quantum algorithms, NIST, as I recall, defined security categories by comparison with attacks on AES and SHA. The lowest category was set to be at least as hard to break as an exhaustive key search of AES-128, and the higher ones AES-192 and AES-256, with figures in classical gate counts around 2^143, 2^207 and 2^272 that I cite from memory. It also, as I recall, suggested limits on the depth of any quantum attack in the range 2^40 to 2^96 gates, so that the cost of AES-128 under Grover is measured with a depth limit and not by iterations alone. I cannot give the exact wording, and a reader who needs it should read the document.",
          "The point of the framing is that a cost is a number of gates, not of iterations, and that it depends on a depth limit through the parallel Grover tradeoff of the previous guide. With a depth limit of 2^96 and an oracle depth of 2^20, AES-128 fits in one machine in the lab's arithmetic, since 2^83.65 is below 2^96. With a limit of 2^64 it needs about 2^40 machines.",
        ],
      },
      {
        h: "Hash functions",
        p: [
          "Finding an input that hashes to a given SHA-256 output, a preimage, is also a search over 2^256 possibilities and Grover turns it into about 2^128 iterations. The lab's table lists it with the AES-256 key search, with the same arithmetic. Finding a collision, two inputs with the same hash, is easier: classically about 2^128 operations for a 256-bit hash, by the birthday argument. I recall that a quantum collision algorithm of Brassard, Høyer and Tapp reaches about 2^(n/3) operations for an n-bit hash, with a large memory cost, and that its advantage in practice is disputed. I cite that from memory and the lab does not simulate it.",
        ],
      },
      {
        h: "Worked example: how much key is enough",
        p: [
          "Take a long-lived secret that must stay secret for 30 years, protected by AES. Suppose the attacker records the ciphertext now and attacks in 2056 with a hypothetical large fault-tolerant quantum computer. Using the lab's formulas with a 128-bit key, the serial iteration count is 2^63.65. If the attacker has a depth limit of 2^96 and an oracle depth of 2^20, one machine suffices and the cost is the 2^83.65 layers. With a 256-bit key, the iteration count is 2^127.65, and with an oracle depth of 2^20 the serial depth is 2^147.65, far beyond 2^96. To fit under 2^96, each machine can run at most about 2^76 oracle calls, so the slice must have at most about 2^151 keys, and the attacker needs s = 104, which is 2^104 machines. The total number of oracle calls is then about 2^179.7. These are my own sums from the lab's formulas, with the oracle depth of 2^20 an assumption.",
          "The exact exponents are not important. A 256-bit key is out of reach by any assumption in the lab, and the 128-bit key's safety depends on assumptions about oracle depth, the depth limit and the machine count that are not known. That is the conservative reasoning behind the advice, not a prediction that AES-128 will fall.",
        ],
        callout: "Grover halves the key bits of work for symmetric keys. Counting the cost of an iteration and the limit on depth makes the real cost higher than the headline number, and the doubling rule stays as a safe choice.",
      },
      {
        h: "Common mistakes",
        list: [
          "Saying that quantum computers break AES. A quadratic speedup does not.",
          "Quoting 2^64 as the cost of attacking AES-128 as though iterations were gates.",
          "Treating the oracle depth slider as a measurement.",
          "Confusing preimage search, which Grover helps, with collision search, which has a different cost.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Key sizes tab, set the oracle depth to 20 and read the AES-128 depth", href: "/grover-attack-lab" },
      { label: "Lab: Parallel machines tab, set the key to 256 and the depth limit to 96", href: "/grover-attack-lab" },
      { label: "Myth: bigger RSA keys make it quantum-safe", href: "/myths/bigger-rsa-keys-make-it-quantum-safe" },
    ],
    faq: [
      { q: "Does Grover break AES?", a: "No. It halves the bits of key search work, so AES-128 has about 64 bits of Grover iterations. An iteration costs far more than a classical trial." },
      { q: "Should I use AES-256?", a: "The usual advice is to use it where long-term protection matters. That is a conservative margin, not a statement that AES-128 is broken." },
      { q: "How does this differ from Shor's algorithm?", a: "Shor's algorithm breaks public-key schemes completely with an exponential speedup. Grover gives a quadratic speedup against symmetric ones." },
      { q: "What about hash functions?", a: "Preimage search gets the same square-root speedup. Collision search has a different cost, and I cite a 2^(n/3) algorithm from memory with a large memory cost." },
      { q: "Is the lab's oracle depth realistic?", a: "It is a slider. Published resource estimates give the true figures and I do not quote them from memory." },
    ],
    related: ["parallel-grover-and-the-limits-of-the-speedup", "a-toy-cipher-and-key-search", "what-grover-search-does-and-its-limits"],
  },
  {
    slug: "reproduce-the-grover-attack-lab-in-python",
    title: "Reproduce the Grover attack lab in Python with NumPy",
    summary: "A script that simulates Grover search with a state vector, counts the keys of a small cipher that fit known pairs, and tabulates serial and parallel costs for a 128-bit key, with its real output.",
    minutes: 7,
    sections: [
      {
        h: "Why a second implementation",
        p: [
          "The lab's search simulation, toy cipher and cost formulas are written in TypeScript. I checked them against independent code in three ways. First, the simulated success probability after k iterations equals sin squared of (2k + 1) theta to within 9e-14 over the sizes in the table. Second, a separate NumPy state-vector run gives the same probabilities. Third, the cipher gives the same outputs in Python on four fixed inputs: 106, 160, 123 and 249. The script below repeats the main steps with NumPy and the standard library only.",
          "The script cannot match every lab number, because the secrets are random. What can be compared is the averages, and I give their sampling error below.",
        ],
      },
      {
        h: "The script",
        code: DEMO,
      },
      {
        h: "Output from one run",
        p: [
          "This is the output when the script was run for this guide, with the fixed seed in the script. A rerun with the same library versions gives the same numbers. It takes a few seconds.",
        ],
        code: OUT,
      },
      {
        h: "How to read it",
        list: [
          "Search: the simulated and formula probabilities agree to five decimals, 0.99995 for n = 8 and 0.99946 for n = 10 and for n = 12 with four marked items. Running twice as many iterations as the best count drops the probability to 0.0059, 0.0002 and 0.0002, which is the overshoot of the third guide.",
          "Cipher: with one known pair, the 40 secrets give 18.57 fitting keys on average against a prediction of 17.00. The counts vary by about 4.3 between secrets, so the standard error of a mean of 40 is about 0.7, and 18.57 is within about 2.2 standard errors of 17. A longer run of 600 secrets gave 17.33 with a standard error of 0.18, which is consistent with 17.00. With two pairs the script gives 1.10 against 1.06, and with three pairs 1.00.",
          "Parallel: for a 128-bit key, classical brute force has a total of 127 bits whatever the machine count, while Grover has 63.7 for one machine, 79.7 for 2^32 and 95.7 for 2^64, with the per-machine counts falling to 47.7 and 31.7.",
        ],
      },
      {
        h: "Changing the script to explore",
        list: [
          "Change the list of (n, M) pairs in the first loop to see where the best count lies and how it moves when M grows.",
          "Change K to 8, 10 or 14 and the number of pairs to see the fitting-key counts follow the formula 1 + (2^K − 1) / 256^m.",
          "Replace the marked indices with a random subset to confirm that the result depends on how many items are marked and not on which ones.",
          "Change the machine exponents in the last loop to 8, 16 or 48 and compare with the lab's parallel table.",
        ],
      },
      {
        h: "What the first block does",
        p: [
          "The state is a list of N equal amplitudes, each 1 over the square root of N. One iteration flips the sign of the marked entries, which is the oracle, and then replaces every entry a by twice the mean minus a, which is the diffusion step. After k iterations the success probability is the sum of the squares of the marked entries. This is the whole algorithm, and a dozen lines of NumPy are enough to reproduce the lab's curve. The code that matters for scale is the loop: it does k passes over an array of N numbers, so the work is about k × N operations, and for n = 12 that is about 200,000.",
          "The second block defines the cipher: a 4-bit substitution table, a bit permutation, and a key schedule that rotates the key. It then counts, for each key, whether it reproduces the known pairs. That count uses 2^K encryptions per secret, and 40 secrets at K = 12 need about 160,000 per pair count, which is fast. The third block is arithmetic on exponents with no simulation.",
        ],
      },
      {
        h: "What the script does not show",
        p: [
          "It does not build an oracle circuit, and it marks the fitting keys directly. It does not give the cost of an iteration on a real cipher. A state-vector simulation stores 2^n amplitudes, so on an ordinary machine it stops near 25 to 30 qubits, while the cost formulas have no such limit because they are arithmetic.",
        ],
      },
      {
        h: "Worked example: choosing the number of secrets",
        p: [
          "The count of fitting keys has a standard deviation of about 4.3 between secrets for one pair. To tell 17.0 from a value 1 higher with a standard error of 0.3 you need about (4.3 / 0.3)^2 = 205 secrets. The 40 secrets in the script cannot do it and the 600 in the longer run can. The rule is the same as in the other labs: decide the difference that matters and pick the number of repetitions that makes the standard error well below it.",
        ],
      },
      {
        h: "Limits and common mistakes",
        list: [
          "Comparing a single secret with the lab. Only averages over many secrets are comparable.",
          "Reading agreement as a statement about the security of AES. It shows that the lab's code does what it says.",
          "Forgetting that the toy cipher is not a random function, so small departures from the formula are expected.",
          "Treating the machine counts in the parallel lines as a forecast. They are arithmetic on an assumed model.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Search tab at n = 8 and n = 12 to compare with the first lines", href: "/grover-attack-lab" },
      { label: "Lab: Toy key search tab, one pair, to compare with the fitting-key count", href: "/grover-attack-lab" },
      { label: "Guide: How many known pairs pin down a key", href: "/grover-attack-lab/how-many-known-pairs-pin-down-a-key" },
    ],
    faq: [
      { q: "Do I need a quantum library?", a: "No. The script uses NumPy and the standard library only." },
      { q: "How long does it take?", a: "A few seconds." },
      { q: "Will I get the same numbers?", a: "With the same seed and library versions, yes. Other seeds give different counts that differ by their sampling error." },
      { q: "Why does the 40-secret mean differ from 17.00?", a: "The standard error of that mean is about 0.7, and the difference is about 2.2 standard errors. The 600-secret run gave 17.33." },
      { q: "Can I scale it to AES?", a: "No. The state vector would need 2^128 amplitudes. Only the cost formulas scale." },
    ],
    related: ["what-grover-search-does-and-its-limits", "how-many-known-pairs-pin-down-a-key", "parallel-grover-and-the-limits-of-the-speedup"],
  },
];

export function getGuide(slug: string): GrGuide | undefined {
  return guides.find((g) => g.slug === slug);
}
