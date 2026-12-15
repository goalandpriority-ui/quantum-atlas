import type { Reference } from "@/lib/content/gatesGuide";

export const GROVER_REVIEWED = "15 December 2026";

export type GrSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  code?: { title: string; code: string; note?: string }[];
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

export const references: Reference[] = [
  { label: "L. K. Grover, “A fast quantum mechanical algorithm for database search”, arXiv:quant-ph/9605043, Proceedings of STOC 1996, pages 212–219", url: "https://arxiv.org/pdf/quant-ph/9605043", note: "Used for the result that an item in an unsorted list of N can be found in O(√N) steps, the diffusion matrix D with Dij = 2/N for i ≠ j and Dii = −1 + 2/N, its reading as an inversion about the average, the success probability of at least one half in the paper's own analysis, the remark that the precise number of repetitions matters, with a pointer to Boyer and coauthors, and the claim that the algorithm is within a small constant factor of the fastest possible." },
  { label: "C. H. Bennett, E. Bernstein, G. Brassard and U. Vazirani, “Strengths and weaknesses of quantum computing”, arXiv:quant-ph/9701001, SIAM Journal on Computing", url: "https://arxiv.org/pdf/quant-ph/9701001", note: "Used for Theorem 3.5: relative to a random oracle, with probability 1, NP is not contained in quantum time o(2^(n/2)), and for the remark that, in view of Grover's algorithm, the constant 1/2 in that exponent cannot be improved." },
  { label: "M. Boyer, G. Brassard, P. Høyer and A. Tapp, “Tight bounds on quantum searching”, arXiv:quant-ph/9605034", url: "https://ar5iv.labs.arxiv.org/html/quant-ph/9605034", note: "Used for the success probability sin²((2j + 1)θ) after j iterations with sin²θ = t/N for t solutions, the warning that 804 iterations, right for one solution among 2^20, give a solution with probability less than one in a million when there are 4, the algorithm for an unknown t (start with m = 1, λ = 6/5, pick j uniformly below m, grow m by λ), its expected time O(√(N/t)) for t ≤ 3N/4 with m₀ = 1/sin 2θ, Lemma 2 on the average success probability, and the lower bound that puts Grover's algorithm within about a factor 2 of optimal in table lookups." },
  { label: "C. Zalka, “Grover's quantum searching algorithm is optimal”, arXiv:quant-ph/9711070", url: "https://arxiv.org/pdf/quant-ph/9711070", note: "Used for the result that for any number of oracle lookups Grover's algorithm gives the maximal possible success probability, exactly and not only asymptotically, and for the parallel result: quantum searching cannot be parallelized better than by giving different parts of the search space to different machines, so S oracles gain only a factor √S in time." },
  { label: "G. Brassard, P. Høyer and A. Tapp, “Quantum Counting”, arXiv:quant-ph/9805082", url: "https://arxiv.org/pdf/quant-ph/9805082", note: "Used for approximate counting by combining Grover's iteration with the phase estimation idea of Shor's algorithm: Theorem 5 bounds the error |t − t̃| below (2π/P)√(tN) + (π²/P²)N with probability at least 8/π², and Corollary 4 gives the exact count with an expected Θ(√(tN)) evaluations." },
  { label: "G. Brassard, P. Høyer and A. Tapp, “Quantum Algorithm for the Collision Problem”, arXiv:quant-ph/9705002, LATIN'98, LNCS 1380, pages 163–169", url: "https://www.arxiv.org/abs/quant-ph/9705002", note: "Used for the abstract's result that collisions in an r-to-one function can be found with O((N/r)^(1/3)) expected evaluations, with a space-time tradeoff. Only the abstract page was read, which gives no memory figure." },
  { label: "M. Grassl, B. Langenberg, M. Roetteler and R. Steinwandt, “Applying Grover's algorithm to AES: quantum resource estimates”, arXiv:1512.04965", url: "https://ar5iv.labs.arxiv.org/html/1512.04965", note: "Used for the iteration count ⌊(π/4)√(2^k)⌋, the statement that one plaintext-ciphertext pair is not enough to fix a 192-bit or 256-bit AES key, the estimate that r > ⌈2k/n⌉ pairs suffice, the choice of r = 3, 4 and 5 pairs for AES-128, -192 and -256, and the range of about 3,000 to 7,000 logical qubits. The page that was read stopped before the paper's table of total costs, so no total from this paper is quoted here." },
  { label: "S. Jaques, M. Naehrig, M. Roetteler and F. Virdia, “Implementing Grover oracles for quantum key search on AES and LowMC”, arXiv:1910.01700 (3 October 2019)", url: "https://arxiv.org/pdf/1910.01700", note: "Used for the AES-128 oracle with one pair: 292,313 CNOT, 84,428 one-qubit Clifford and 54,908 T gates, full depth 2,816 and width 1,665 qubits; for r = 2 pairs (AES-128 and AES-192) and r = 3 (AES-256) giving a unique key with overwhelming probability; for Table 13a, the full key search under MAXDEPTH 2^40, 2^64 and 2^96 (AES-128: 1.28·2^69 machines and a gate cost of 1.07·2^117 at 2^40, 1.28·2^21 machines and 1.07·2^93 at 2^64, one machine and 1.34·2^83 at 2^96); and for the remarks that Grover's full algorithm parallelizes so badly that it is better to parallelize inside the oracle, and that the best course under a depth limit is to use the whole depth budget." },
  { label: "NIST, Post-Quantum Cryptography: Security (Evaluation Criteria), from the call for proposals of December 2016", url: "https://csrc.nist.gov/Projects/Post-Quantum-Cryptography/Post-Quantum-Cryptography-Standardization/Evaluation-Criteria/Security-(Evaluation-Criteria)", note: "Used for the five security categories, defined by key search on a block cipher with a 128-, 192- or 256-bit key and collision search on a 256- or 384-bit hash; the MAXDEPTH values 2^40 (about what envisioned quantum architectures could do serially in a year), 2^64 (about what classical architectures do serially in a decade) and 2^96; and the estimates of 2^170/MAXDEPTH quantum gates or 2^143 classical gates for AES-128, 2^233/MAXDEPTH or 2^207 for AES-192, and 2^298/MAXDEPTH or 2^272 for AES-256." },
  { label: "A. Bogdanov, L. R. Knudsen, G. Leander, C. Paar, A. Poschmann, M. J. B. Robshaw, Y. Seurin and C. Vikkelsoe, “PRESENT: An Ultra-Lightweight Block Cipher”, CHES 2007", url: "https://www.iacr.org/archive/ches2007/47270450/47270450.pdf", note: "Used for the 4-bit S-box C, 5, 6, B, 9, 0, A, D, 3, E, F, 8, 4, 7, 1, 2 that the lab's toy cipher borrows, and to contrast the toy with the real cipher: a 64-bit block, 80- or 128-bit keys and 31 rounds." },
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

const CHECK_LAB = "// Run the lab's own TypeScript functions (transpiled) and print the values the guides quote.\nimport ts from \"typescript\";\nimport fs from \"fs\";\nconst src = fs.readFileSync(\"lib/quantum/groverattack.ts\", \"utf8\");\nconst js = ts.transpileModule(src, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 } }).outputText;\nfs.writeFileSync(\"./ga.mjs\", js);\nconst L = await import(\"./ga.mjs\");\nconst pct = (x) => (100 * x).toFixed(4);\nconsole.log(\"Search table (lab functions): n M k formula sim half double\");\nlet maxd = 0;\nfor (const n of [4, 6, 8, 10, 12]) for (const M of [1, 4]) {\n  const N = 1 << n, k = L.groverBestK(N, M), marked = [];\n  for (let i = 0; i < M; i++) marked.push(Math.floor((i * N) / M));\n  const p = L.groverProb(N, M, k), s = L.groverSim(n, marked, k);\n  for (let kk = 0; kk <= 3 * k; kk++) maxd = Math.max(maxd, Math.abs(L.groverProb(N, M, kk) - L.groverSim(n, marked, kk)));\n  console.log(n, M, k, pct(p), pct(s), Math.round(k / 2), pct(L.groverProb(N, M, Math.round(k / 2))), pct(L.groverProb(N, M, 2 * k)));\n}\nconsole.log(\"max |formula - sim| over k = 0..3k*:\", maxd.toExponential(2));\nconsole.log(\"N=8 one marked, k=1..4:\", [1, 2, 3, 4].map((k) => L.groverProb(8, 1, k).toFixed(4)).join(\" \"));\nconsole.log(\"N=1024 M=1: best\", L.groverBestK(1024, 1), \"p\", L.groverProb(1024, 1, 25).toFixed(4), \"k=12\", L.groverProb(1024, 1, 12).toFixed(4), \"k=50\", L.groverProb(1024, 1, 50).toFixed(5));\nconsole.log(\"N=4096: best M=1\", L.groverBestK(4096, 1), \"M=16\", L.groverBestK(4096, 16), \"M=100\", L.groverBestK(4096, 100), \"p\", L.groverProb(4096, 100, L.groverBestK(4096, 100)).toFixed(4));\nconsole.log(\"M=16 run 50:\", L.groverProb(4096, 16, 50).toFixed(5), \" M=1 run 12:\", L.groverProb(4096, 1, 12).toFixed(4));\nconsole.log(\"N=4096 M=1 k=25,75,100,150:\", [25, 75, 100, 150].map((k) => L.groverProb(4096, 1, k).toExponential(3)).join(\" \"));\nconsole.log(\"n=8 M=4: best\", L.groverBestK(256, 4), pct(L.groverProb(256, 4, L.groverBestK(256, 4))));\nconsole.log(\"N=16 M=1 k=2,3:\", L.groverProb(16, 1, 2).toFixed(4), L.groverProb(16, 1, 3).toFixed(4), \" N=16 M=4 k=1:\", L.groverProb(16, 4, 1).toFixed(6));\nconsole.log(\"Cipher test vectors K=12:\", [[0, 0], [1, 1], [0xab, 0x5a5], [255, 4095]].map(([p, k]) => L.toyEncrypt(p, k, 12)).join(\" \"));\nconsole.log(\"Cipher table (30 secrets as in GroverAttackTables):\");\nfor (const m of [1, 2, 3]) {\n  let tot = 0, sq = 0; const T = 30;\n  for (let t = 1; t <= T; t++) { const c = L.survivors(12, L.makePairs(12, (t * 977) % 4096, m, t)).length; tot += c; sq += c * c; }\n  const mean = tot / T, sd = Math.sqrt(sq / T - mean * mean), M = Math.max(1, Math.round(mean)), k = L.groverBestK(4096, M);\n  console.log(\" pairs\", m, \"mean\", mean.toFixed(2), \"sd\", sd.toFixed(2), \"pred\", L.expectedSurvivors(12, m).toFixed(2), \"k\", k, \"p\", pct(L.groverProb(4096, M, k)));\n}\nconsole.log(\"Parallel 128-bit, log2: s classPer classTot grPer grTot saved\");\nfor (const s of [0, 16, 32, 48, 64]) { const c = L.parallelClassical(128, s), g = L.parallelGrover(128, s), g0 = L.parallelGrover(128, 0); console.log(s, L.log2(c.perMachine).toFixed(2), L.log2(c.total).toFixed(2), L.log2(g.perMachine).toFixed(2), L.log2(g.total).toFixed(2), (L.log2(g0.perMachine) - L.log2(g.perMachine)).toFixed(1)); }\nfor (const [b, o, d] of [[128, 20, 64], [128, 20, 96], [128, 12, 64], [128, 12, 40], [128, 12, 96], [256, 20, 96], [256, 12, 96], [192, 12, 96], [256, 12, 64]]) {\n  const s = L.machinesForDepth(b, o, d), g = L.parallelGrover(b, s);\n  console.log(`machinesForDepth(${b}, o=${o}, d=${d}) = 2^${s}; per machine 2^${L.log2(g.perMachine).toFixed(2)}, total calls 2^${L.log2(g.total).toFixed(2)}, total depth-units 2^${(L.log2(g.total) + o).toFixed(2)}`);\n}\nfor (const k of L.KEYS) console.log(k.name, \"classical 2^\" + (k.bits - 1), \"grover 2^\" + L.log2(L.serialIterations(k.bits)).toFixed(2));\nconsole.log(\"14-bit key: expected survivors 1 pair\", L.expectedSurvivors(14, 1).toFixed(2), \"2 pairs\", L.expectedSurvivors(14, 2).toFixed(3), \"k for M=65\", L.groverBestK(16384, 65), \"M=2\", L.groverBestK(16384, 2), \"M=1\", L.groverBestK(16384, 1));";
const CHECK_LAB_OUT = "Search table (lab functions): n M k formula sim half double\n4 1 3 96.1319 96.1319 2 90.8447 2.0381\n4 4 1 100.0000 100.0000 1 100.0000 25.0000\n6 1 6 99.6586 99.6586 3 59.1380 0.0071\n6 4 3 96.1319 96.1319 2 90.8447 2.0381\n8 1 12 99.9947 99.9947 6 52.7618 0.5932\n8 4 6 99.6586 99.6586 3 59.1380 0.0071\n10 1 25 99.9461 99.9461 13 55.8356 0.0230\n10 4 12 99.9947 99.9947 6 52.7618 0.5932\n12 1 50 99.9945 99.9945 25 51.1508 0.0001\n12 4 25 99.9461 99.9461 13 55.8356 0.0230\nmax |formula - sim| over k = 0..3k*: 1.68e-12\nN=8 one marked, k=1..4: 0.7813 0.9453 0.3301 0.0122\nN=1024 M=1: best 25 p 0.9995 k=12 0.4960 k=50 0.00023\nN=4096: best M=1 50 M=16 12 M=100 5 p 0.9762\nM=16 run 50: 0.00112  M=1 run 12: 0.1450\nN=4096 M=1 k=25,75,100,150: 5.115e-1 4.967e-1 7.053e-7 9.999e-1\nn=8 M=4: best 6 99.6586\nN=16 M=1 k=2,3: 0.9084 0.9613  N=16 M=4 k=1: 1.000000\nCipher test vectors K=12: 160 248 235 123\nCipher table (30 secrets as in GroverAttackTables):\n pairs 1 mean 17.40 sd 3.37 pred 17.00 k 12 p 99.8327\n pairs 2 mean 1.10 sd 0.30 pred 1.06 k 50 p 99.9945\n pairs 3 mean 1.00 sd 0.00 pred 1.00 k 50 p 99.9945\nParallel 128-bit, log2: s classPer classTot grPer grTot saved\n0 127.00 127.00 63.65 63.65 0.0\n16 111.00 127.00 55.65 71.65 8.0\n32 95.00 127.00 47.65 79.65 16.0\n48 79.00 127.00 39.65 87.65 24.0\n64 63.00 127.00 31.65 95.65 32.0\nmachinesForDepth(128, o=20, d=64) = 2^40; per machine 2^43.65, total calls 2^83.65, total depth-units 2^103.65\nmachinesForDepth(128, o=20, d=96) = 2^0; per machine 2^63.65, total calls 2^63.65, total depth-units 2^83.65\nmachinesForDepth(128, o=12, d=64) = 2^24; per machine 2^51.65, total calls 2^75.65, total depth-units 2^87.65\nmachinesForDepth(128, o=12, d=40) = 2^72; per machine 2^27.65, total calls 2^99.65, total depth-units 2^111.65\nmachinesForDepth(128, o=12, d=96) = 2^0; per machine 2^63.65, total calls 2^63.65, total depth-units 2^75.65\nmachinesForDepth(256, o=20, d=96) = 2^104; per machine 2^75.65, total calls 2^179.65, total depth-units 2^199.65\nmachinesForDepth(256, o=12, d=96) = 2^88; per machine 2^83.65, total calls 2^171.65, total depth-units 2^183.65\nmachinesForDepth(192, o=12, d=96) = 2^24; per machine 2^83.65, total calls 2^107.65, total depth-units 2^119.65\nmachinesForDepth(256, o=12, d=64) = 2^152; per machine 2^51.65, total calls 2^203.65, total depth-units 2^215.65\nAES-128 key search classical 2^127 grover 2^63.65\nAES-192 key search classical 2^191 grover 2^95.65\nAES-256 key search classical 2^255 grover 2^127.65\nSHA-256 preimage search classical 2^255 grover 2^127.65\n14-bit key: expected survivors 1 pair 65.00 2 pairs 1.250 k for M=65 12 M=2 71 M=1 100";
const CHECK1 = "# c1: build Grover circuits in Qiskit (oracle = phase flip on marked basis states, diffusion from H, X and a\n# multi-controlled Z) and compare the exact statevector success probability with sin^2((2k+1) theta).\nimport math, numpy as np, qiskit\nfrom qiskit import QuantumCircuit\nfrom qiskit.circuit.library import ZGate\nfrom qiskit.quantum_info import Statevector\nprint(\"Qiskit\", qiskit.__version__, \"NumPy\", np.__version__)\ndef phase_flip(qc, n, x):\n    # flip the sign of basis state |x> (qubit 0 is the least significant bit)\n    zeros = [q for q in range(n) if not (x >> q) & 1]\n    for q in zeros: qc.x(q)\n    qc.append(ZGate().control(n - 1), list(range(n)))\n    for q in zeros: qc.x(q)\ndef grover(n, marked, k):\n    qc = QuantumCircuit(n); qc.h(range(n))\n    for _ in range(k):\n        for x in marked: phase_flip(qc, n, x)\n        qc.h(range(n)); phase_flip(qc, n, 0); qc.h(range(n))   # 2|s><s| - I up to a global phase of -1\n    return qc\nworst = 0\nprint(\"n M  k   Qiskit     formula\")\nfor n, M in [(3, 1), (4, 1), (4, 4), (5, 1), (6, 1), (6, 4), (8, 1), (8, 4)]:\n    N = 2 ** n; marked = [N * i // M for i in range(M)]\n    th = math.asin(math.sqrt(M / N)); kb = max(0, round(math.pi / (4 * th) - 0.5))\n    for k in range(0, 2 * kb + 1):\n        p = float(sum(abs(Statevector(grover(n, marked, k)).data[x]) ** 2 for x in marked))\n        f = math.sin((2 * k + 1) * th) ** 2; worst = max(worst, abs(p - f))\n        if k in (kb // 2, kb, 2 * kb) or (n == 3 and k <= 4):\n            print(f\"{n} {M} {k:2d}  {p:.6f}  {f:.6f}\")\nprint(\"largest |Qiskit - formula| over all k from 0 to 2k*:\", f\"{worst:.1e}\")\nqc = grover(8, [5], 12)\nt = qiskit.transpile(qc, basis_gates=[\"cx\", \"u\"], optimization_level=1)\nprint(\"n=8, 12 iterations, one marked item: gates after transpile\", dict(t.count_ops()), \"depth\", t.depth())";
const CHECK1_OUT = "Qiskit 2.6.3 NumPy 2.5.3\nn M  k   Qiskit     formula\n3 1  0  0.125000  0.125000\n3 1  1  0.781250  0.781250\n3 1  2  0.945312  0.945312\n3 1  3  0.330078  0.330078\n3 1  4  0.012207  0.012207\n4 1  1  0.472656  0.472656\n4 1  3  0.961319  0.961319\n4 1  6  0.020381  0.020381\n4 4  0  0.250000  0.250000\n4 4  1  1.000000  1.000000\n4 4  2  0.250000  0.250000\n5 1  2  0.602425  0.602425\n5 1  4  0.999182  0.999182\n5 1  8  0.014453  0.014453\n6 1  3  0.591380  0.591380\n6 1  6  0.996586  0.996586\n6 1 12  0.000071  0.000071\n6 4  1  0.472656  0.472656\n6 4  3  0.961319  0.961319\n6 4  6  0.020381  0.020381\n8 1  6  0.527618  0.527618\n8 1 12  0.999947  0.999947\n8 1 24  0.005932  0.005932\n8 4  3  0.591380  0.591380\n8 4  6  0.996586  0.996586\n8 4 12  0.000071  0.000071\nlargest |Qiskit - formula| over all k from 0 to 2k*: 6.2e-14\nn=8, 12 iterations, one marked item: gates after transpile {'u': 4640, 'cx': 4080} depth 3769";
const CHECK2 = "# c2: the lab cipher written again in Python from its description, compared with the lab on every\n# (plaintext, key) pair, then the number of keys that fit m known pairs over many random secrets.\nimport numpy as np, math\nS = [0xC,0x5,0x6,0xB,0x9,0x0,0xA,0xD,0x3,0xE,0xF,0x8,0x4,0x7,0x1,0x2]   # PRESENT S-box, Bogdanov et al. 2007\nP = [0, 2, 4, 6, 1, 3, 5, 7]\ndef rot(k, r, K): r %= K; return ((k << r) | (k >> (K - r))) & ((1 << K) - 1)\ndef table(K):\n    keys = np.arange(1 << K, dtype=np.int64)[:, None]; x = np.broadcast_to(np.arange(256, dtype=np.int64), (1 << K, 256)).copy()\n    Sv = np.array(S); rk = lambda r: ((keys << (r % K)) | (keys >> (K - r % K))) & ((1 << K) - 1)\n    for r in range(4):\n        x ^= rk(3 * r) & 255; x = (Sv[x >> 4] << 4) | Sv[x & 15]\n        y = np.zeros_like(x)\n        for i in range(8): y |= ((x >> i) & 1) << P[i]\n        x = y\n    return (x ^ (rk(12) & 255)).astype(np.uint8)\nT = {}\nfor K in (8, 10, 12, 14):\n    T[K] = table(K)\n    if K in (8, 12, 14):\n        lab = np.fromfile(f\"lab{K}.bin\", dtype=np.uint8).reshape(1 << K, 256)\n        print(f\"K={K}: {lab.size} outputs compared, mismatches {int((lab != T[K]).sum())}\")\nprint(\"test vectors K=12 (pt,key)->ct:\", [int(T[12][k, p]) for p, k in [(0, 0), (1, 1), (0xab, 0x5a5), (255, 4095)]])\n# is each key's map a permutation of the 256 blocks? (a block cipher must be invertible)\nprint(\"every key gives a permutation:\", all(len(set(T[12][k])) == 256 for k in range(4096)))\nrng = np.random.default_rng(2026)\nprint(\"K pairs secrets  mean fit   sd    s.e.  predicted 1+(2^K-1)/256^m\")\nfor K in (8, 10, 12, 14):\n    for m in (1, 2, 3):\n        R = 600; cnt = []\n        for _ in range(R):\n            s = int(rng.integers(0, 1 << K)); ps = rng.choice(256, m, replace=False)\n            ok = np.ones(1 << K, bool)\n            for p in ps: ok &= T[K][:, p] == T[K][s, p]\n            cnt.append(int(ok.sum()))\n        c = np.array(cnt); pred = 1 + (2 ** K - 1) / 256 ** m\n        print(f\"{K:2d}  {m}    {R}   {c.mean():8.3f} {c.std():6.2f} {c.std()/math.sqrt(R):5.2f}  {pred:8.3f}   P(unique)={np.mean(c==1):.3f}\")\n# exact count over every secret and every single plaintext for K = 12\nfull = [(T[12][:, p] == T[12][s, p]).sum() for s in range(4096) for p in range(0, 256, 17)]\nprint(\"K=12, one pair, all 4096 secrets x 16 plaintexts: mean\", round(float(np.mean(full)), 3), \"sd\", round(float(np.std(full)), 2))";
const CHECK2_OUT = "K=8: 65536 outputs compared, mismatches 0\nK=12: 1048576 outputs compared, mismatches 0\nK=14: 4194304 outputs compared, mismatches 0\ntest vectors K=12 (pt,key)->ct: [160, 248, 235, 123]\nevery key gives a permutation: True\nK pairs secrets  mean fit   sd    s.e.  predicted 1+(2^K-1)/256^m\n 8  1    600      1.985   1.01  0.04     1.996   P(unique)=0.370\n 8  2    600      1.008   0.09  0.00     1.004   P(unique)=0.992\n 8  3    600      1.000   0.00  0.00     1.000   P(unique)=1.000\n10  1    600      5.008   2.00  0.08     4.996   P(unique)=0.020\n10  2    600      1.015   0.12  0.00     1.016   P(unique)=0.985\n10  3    600      1.000   0.00  0.00     1.000   P(unique)=1.000\n12  1    600     17.077   4.22  0.17    16.996   P(unique)=0.000\n12  2    600      1.077   0.28  0.01     1.062   P(unique)=0.927\n12  3    600      1.002   0.04  0.00     1.000   P(unique)=0.998\n14  1    600     65.345   8.56  0.35    64.996   P(unique)=0.000\n14  2    600      1.220   0.47  0.02     1.250   P(unique)=0.802\n14  3    600      1.002   0.04  0.00     1.001   P(unique)=0.998\nK=12, one pair, all 4096 secrets x 16 plaintexts: mean 17.15 sd 4.33";
const CHECK3 = "# c3: Boyer, Brassard, Hoyer and Tapp (1996). (a) running pi/4 sqrt(N) iterations when there are 4 solutions;\n# (b) their algorithm for an unknown number of solutions t (m = 1, lambda = 6/5, j uniform in [0, m)),\n# simulated with the exact probability sin^2((2j+1) theta); count Grover iterations until a solution is found.\nimport math, numpy as np\nrng = np.random.default_rng(7)\nfor n in (10, 16, 20, 30):\n    N = 2 ** n; k = math.floor(math.pi / 4 * math.sqrt(N)); th = math.asin(math.sqrt(4 / N))\n    print(f\"N=2^{n}: {k} iterations, t=4 -> success {math.sin((2*k+1)*th)**2:.2e}\")\ndef bbht(N, t, lam=6/5):\n    th = math.asin(math.sqrt(t / N)); m = 1.0; it = 0; calls = 0\n    while True:\n        j = int(rng.integers(0, int(math.ceil(m))))   # j uniform among integers smaller than m\n        it += j; calls += 1\n        if rng.random() < math.sin((2 * j + 1) * th) ** 2: return it, calls\n        m = min(lam * m, math.sqrt(N))\nprint(\" N      t   mean iterations  (pi/4)sqrt(N/t)  ratio   mean / sqrt(N/t)   mean measurements\")\nfor n, t in [(12, 1), (12, 16), (16, 1), (16, 30), (20, 1), (20, 100)]:\n    N = 2 ** n; rr = [bbht(N, t) for _ in range(4000)]; runs = [a for a, b in rr]; mu = float(np.mean(runs)); mc = float(np.mean([b for a, b in rr])); opt = math.pi / 4 * math.sqrt(N / t)\n    print(f\"2^{n:<3} {t:4d}  {mu:10.1f}        {opt:9.1f}      {mu/opt:5.2f}   {mu/math.sqrt(N/t):8.2f}         {mc:6.1f}\")";
const CHECK3_OUT = "N=2^10: 25 iterations, t=4 -> success 2.30e-03\nN=2^16: 201 iterations, t=4 -> success 4.73e-05\nN=2^20: 804 iterations, t=4 -> success 9.75e-07\nN=2^30: 25735 iterations, t=4 -> success 2.72e-09\n N      t   mean iterations  (pi/4)sqrt(N/t)  ratio   mean / sqrt(N/t)   mean measurements\n2^12     1        83.2             50.3       1.66       1.30           18.7\n2^12    16        15.8             12.6       1.25       0.98           10.6\n2^16     1       359.7            201.1       1.79       1.41           26.5\n2^16    30        56.6             36.7       1.54       1.21           16.7\n2^20     1      1446.4            804.2       1.80       1.41           33.9\n2^20   100       136.1             80.4       1.69       1.33           21.2";
const CHECK4 = "# c4: cost arithmetic. Serial and parallel Grover for k-bit keys, and a comparison of the lab's formula\n# with the published AES-128 figures of Jaques, Naehrig, Roetteler and Virdia (arXiv:1910.01700, Table 13a)\n# and NIST's gate-count estimates (2^170 / MAXDEPTH for AES-128).\nimport math\nL = math.log2\nfor k in (128, 192, 256): print(f\"{k}-bit key: classical mean 2^{k-1}, Grover serial 2^{L(math.pi/4)+k/2:.2f}\")\n# Jaques et al.: AES-128, MAXDEPTH 2^96, r = 2: depth 1.08*2^75 with one machine\nit = math.pi / 4 * 2 ** 64\nprint(f\"Implied depth per Grover iteration (AES-128, r=2): 2^{L(1.08*2**75)-L(it):.2f} = {1.08*2**75/it:,.0f} layers\")\nprint(\"Oracle full depth from their Table 8 (AES-128, r=1): 2816 = 2^%.2f\" % L(2816))\n# with the per-iteration depth d, the number of machines needed for MAXDEPTH D is S = (pi/4)^2 2^k d^2 / D^2\nfor D in (40, 64):\n    for d in (2816, 2 ** 12):\n        S = (math.pi / 4) ** 2 * 2 ** 128 * d ** 2 / 2 ** (2 * D)\n        print(f\"MAXDEPTH 2^{D}, iteration depth {d}: machines 2^{L(S):.2f}; paper gives {'1.28*2^69 = 2^%.2f' % L(1.28*2**69) if D==40 else '1.28*2^21 = 2^%.2f' % L(1.28*2**21)}\")\n# NIST: AES-128 ~ 2^170 / MAXDEPTH quantum gates\nfor D in (40, 64, 96): print(f\"NIST AES-128 at MAXDEPTH 2^{D}: 2^{170-D}; Jaques G-cost: {dict([(40,'1.07*2^117'),(64,'1.07*2^93'),(96,'1.34*2^83')])[D]}\")\n# parallel: total oracle calls with S = 2^s machines\nfor s in (0, 16, 32, 48, 64): print(f\"s={s:2d}: per machine 2^{L(math.pi/4)+(128-s)/2:.2f}, total 2^{L(math.pi/4)+(128+s)/2:.2f}, classical per machine 2^{127-s}\")";
const CHECK4_OUT = "128-bit key: classical mean 2^127, Grover serial 2^63.65\n192-bit key: classical mean 2^191, Grover serial 2^95.65\n256-bit key: classical mean 2^255, Grover serial 2^127.65\nImplied depth per Grover iteration (AES-128, r=2): 2^11.46 = 2,816 layers\nOracle full depth from their Table 8 (AES-128, r=1): 2816 = 2^11.46\nMAXDEPTH 2^40, iteration depth 2816: machines 2^70.22; paper gives 1.28*2^69 = 2^69.36\nMAXDEPTH 2^40, iteration depth 4096: machines 2^71.30; paper gives 1.28*2^69 = 2^69.36\nMAXDEPTH 2^64, iteration depth 2816: machines 2^22.22; paper gives 1.28*2^21 = 2^21.36\nMAXDEPTH 2^64, iteration depth 4096: machines 2^23.30; paper gives 1.28*2^21 = 2^21.36\nNIST AES-128 at MAXDEPTH 2^40: 2^130; Jaques G-cost: 1.07*2^117\nNIST AES-128 at MAXDEPTH 2^64: 2^106; Jaques G-cost: 1.07*2^93\nNIST AES-128 at MAXDEPTH 2^96: 2^74; Jaques G-cost: 1.34*2^83\ns= 0: per machine 2^63.65, total 2^63.65, classical per machine 2^127\ns=16: per machine 2^55.65, total 2^71.65, classical per machine 2^111\ns=32: per machine 2^47.65, total 2^79.65, classical per machine 2^95\ns=48: per machine 2^39.65, total 2^87.65, classical per machine 2^79\ns=64: per machine 2^31.65, total 2^95.65, classical per machine 2^63";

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
          "You have N possibilities and a test that says whether a given one is the answer. You cannot see inside the test. All you can do is feed it a candidate and read yes or no. A classical computer has to try candidates one after another, and to find a single marked item among N it needs about N/2 tries on average and N in the worst case. Lov Grover showed in a paper at the STOC conference in 1996 that a quantum computer can find the marked item in O(√N) steps. For a million items that is about 800 uses instead of half a million.",
          "The test has to be run on a superposition of all candidates at once, which means it has to be written as a quantum circuit, an oracle. Each use of the oracle is followed by a fixed step that does not depend on the answer, called the diffusion step. The pair is one Grover iteration. Grover's paper wrote the diffusion step as a matrix with 2/N off the diagonal and −1 + 2/N on it, and called it an inversion about the average. The algorithm repeats the pair about (pi/4) times the square root of N/M times, where M is the number of marked items, and then measures. Grover's own paper only says O(√N) repetitions and notes that the precise number matters. The exact count and the formula behind it come from the analysis of Boyer, Brassard, Høyer and Tapp, used in the next two guides.",
        ],
      },
      {
        h: "What the simulation shows",
        p: [
          "The lab simulates this exactly, by keeping all N amplitudes of the state in memory. For N = 256, one marked item, 12 iterations give a success probability of 99.995 percent, and 12 is the integer nearest to (pi/4) times 16 = 12.57, less a half. For N = 4,096 the best number is 50 and the success is 99.9945 percent. For N = 16, 3 iterations give 96.1 percent, and no number of iterations does better than that for one marked item among 16. The table gives the full list, with M = 1 and M = 4, and compares the simulation with the closed formula. Over every iteration count from 0 to three times the best, the largest gap between the lab's simulation and the formula is 1.7 × 10⁻¹², which is rounding error. Grover circuits built gate by gate in Qiskit give the same probabilities to 6 × 10⁻¹⁴, as the check guide shows.",
        ],
        table: "search",
      },
      {
        h: "What the speedup is, and is not",
        list: [
          "It is quadratic: the number of oracle uses goes from N to the square root of N. A search of 2^128 possibilities needs about 2^64 iterations.",
          "It is not exponential. Shor's algorithm turns factoring from sub-exponential time to polynomial time, which is a different kind of gain. Grover gives nothing like that for unstructured search.",
          "It is optimal in the oracle model. Bennett, Bernstein, Brassard and Vazirani proved that relative to a random oracle, NP cannot be solved by a quantum computer in time o(2^(n/2)), and noted that Grover's algorithm shows the 1/2 cannot be improved. Zalka later proved that for any number of oracle calls Grover's algorithm gives the largest possible success probability, exactly and not only asymptotically. These are statements about black-box search. They do not rule out faster attacks that exploit the structure of a particular cipher, which is a separate question.",
          "It needs the whole search to run coherently. Every iteration must keep the state quantum, which for a long search means error correction.",
        ],
      },
      {
        h: "Worked example: eight items",
        p: [
          "Take N = 8, with item 5 marked. The state starts with equal amplitudes of 1/√8 = 0.354 on each item, so the probability of item 5 is 1/8 = 0.125. The oracle flips the sign of item 5, giving it amplitude −0.354. The average amplitude is (7 × 0.354 − 0.354)/8 = 0.265. The diffusion step replaces each amplitude a by 2 × 0.265 − a. Each unmarked item gets 0.177 and item 5 gets 0.530 + 0.354 = 0.884. The probability of item 5 is 0.884 squared, which is 0.781, after one iteration. A second iteration takes it to 0.945. A third overshoots and gives 0.330, and a fourth gives 0.012. These come from the closed formula sin squared of (2k + 1) theta with sin theta = 1/√8. A three-qubit Grover circuit in Qiskit gives 0.781250, 0.945312, 0.330078 and 0.012207, the same values, and the lab shows the same curve.",
        ],
        callout: "Grover's algorithm needs the square root of the number of possibilities, and not less. It is a real speedup against brute force and a modest one compared with the gains of algorithms that exploit structure.",
      },
      {
        h: "A larger example: 1,024 items",
        p: [
          "Take N = 1,024 items with one marked. Then sin theta = 1/32 and theta = 0.03126 radians. The best number of iterations is 25, and the success probability is sin squared of (2 × 25 + 1) × 0.03126 = 0.9995. At half that number, 12 iterations, the angle is 25 × 0.03126 = 0.78 radians and the probability is 0.496, about a half. At 50 iterations the probability is 0.0002, because the state has rotated past the marked direction and nearly back to the start. A classical search of the same list needs 512 checks on average and 1,024 in the worst case. Grover needs 25 oracle calls, a ratio of about 20 against the average. The lab's own functions give 0.9995, 0.4960 and 0.00023 for these three counts.",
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
      { q: "Can any quantum algorithm do better on unstructured search?", a: "Not in the oracle model. Bennett, Bernstein, Brassard and Vazirani proved a lower bound of order the square root, and Zalka proved the algorithm exactly optimal for every number of oracle calls. That does not cover algorithms that exploit structure." },
      { q: "Does it always succeed?", a: "With high probability at the best iteration count. In the lab it is 99.9947 percent for N = 256 and 96.13 percent for N = 16. Grover's 1996 paper itself only proves a probability of at least one half." },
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
          "The probability of finding a marked item is the squared overlap with |good>, which is sin squared of (2k + 1) theta. This is the formula Boyer, Brassard, Høyer and Tapp give in their 1996 analysis, with sin squared theta = t/N for t solutions, and the one the lab compares with the exact simulation. The two curves lie on top of each other. The maximum is at the k for which (2k + 1) theta is closest to pi/2, that is, k = pi/(4 theta) − 1/2, rounded. For small theta, theta is about the square root of M/N, which gives the familiar (pi/4) times the square root of N/M.",
        ],
        table: "search",
      },
      {
        h: "Reading the table",
        list: [
          "For n = 8 and M = 1, theta = 0.0626, so each iteration turns the state by 0.125 radians. After 12 iterations the angle is (2 × 12 + 1) × 0.0626 = 1.564 radians, which is 0.007 short of pi/2 = 1.571. The success is sin squared of 1.564, which is 99.995 percent.",
          "With four marked items (M = 4) in the same space, theta roughly doubles, the rotation per step roughly doubles, and half as many iterations are needed: 6, with success 99.66 percent.",
          "The half-k column shows the state partway up the circle. At 6 iterations for n = 8 and M = 1, the probability is 52.8 percent, not 50 percent, because probability is the square of the height and not linear in the angle.",
          "The double-k column shows overshoot. At 24 iterations the state has rotated past the marked direction to (2 × 24 + 1) × 0.0626 = 3.06 radians, close to pi, which is almost back to |bad>, and the success is 0.6 percent.",
        ],
      },
      {
        h: "Worked example: n = 4, one marked item",
        p: [
          "Here N = 16, sin theta = 1/4, so theta = 0.2527 radians, 14.5 degrees. The best k is the integer nearest to pi/(4 × 0.2527) − 0.5 = 3.107 − 0.5 = 2.61, which rounds to 3. After 3 iterations, the angle is 7 × 0.2527 = 1.769 radians, which is 0.198 radians past pi/2 = 1.571. The probability is sin squared of 1.769 = 0.9613, the 96.13 percent in the table. With 2 iterations the angle is 5 × 0.2527 = 1.264 and the probability is sin squared of 1.264 = 0.9084. So with one marked item in 16, 3 iterations is the best choice and it cannot reach 100 percent, because the steps of 0.505 radians do not land exactly on pi/2.",
          "With four marked items in 16, sin theta = 1/2, so theta = pi/6, and one iteration turns the state to (2 + 1) × pi/6 = pi/2 exactly. The success is 100 percent after one iteration, a special case that the table shows. The exact simulation and a four-qubit Qiskit circuit both give 1.000000 for that case, which is a good check that the code and the formula agree.",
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
          "The best iteration count depends on M, the number of marked items, through theta. With one marked item among 4,096, the best k is 50. With 16 marked, it is 12. With 100 marked, it is 5, and then the success is 97.6 percent, not 99.995, since the angle steps do not land exactly on the top. If the attacker assumes M = 1 and runs 50 iterations when M is really 16, the angle reaches (2 × 50 + 1) × 0.0625 = 6.32 radians, a little over 2 pi, which puts the state almost back where it started. The success probability is 0.1 percent. The lab's own functions give 50, 12 and 5 for the three best counts, 97.62 percent for M = 100, and 0.112 percent for the wrong guess.",
          "In key search M is not known in advance. It is the number of keys that fit the known plaintext-ciphertext pairs, which for a 12-bit key and one pair is about 17, and for two pairs is about 1. The next two guides look at that count. For now, the point is that the right number of iterations depends on a number the attacker may have to estimate.",
        ],
      },
      {
        h: "Three ways around it",
        list: [
          "Make M known. If the attacker supplies enough plaintext-ciphertext pairs that exactly one key fits, M = 1 with high probability, as the cipher guide shows. That is a design of the attack and not a property of Grover.",
          "Estimate M by quantum counting. Brassard, Høyer and Tapp combined Grover's iteration with the phase estimation idea of Shor's algorithm to count solutions. With P evaluations their estimate is off by less than (2π/P)√(MN) + (π²/P²)N with probability at least 8/π², about 81 percent, and an exact count takes an expected Θ(√(MN)) evaluations. It costs extra queries and the lab does not simulate it.",
          "Use a randomised schedule. Boyer, Brassard, Høyer and Tapp start with m = 1, pick an iteration count j uniformly among the integers below m, run Grover, check the result classically, and if it fails multiply m by λ = 6/5 and try again. They prove that this finds a solution in expected time O(√(N/M)) for M up to 3N/4, without knowing M. A simulation of the schedule, in the check guide, needs on average 1.25 to 1.8 times the iterations of a search that knows M.",
        ],
      },
      {
        h: "Worked example: 4,096 items, guessing M wrongly",
        p: [
          "Suppose there are really M = 16 marked items among N = 4,096, so sin theta = sqrt(16/4096) = 1/16 and theta = 0.0625. The best iteration count is 12, with success 99.99 percent. An attacker who assumes M = 1 would run 50 iterations. The angle is then 6.32 radians, and the probability is sin squared of 6.32, which is 0.0011. The run almost surely returns a wrong key. In the opposite direction, an attacker who assumes M = 16 when there is really one marked item runs 12 iterations. Then theta = asin(1/64) = 0.0156, the angle is 25 × 0.0156 = 0.39 radians, and the probability is sin squared of 0.39, which is 0.145. So the wrong assumption costs a lot in both directions, but overestimating M leaves a modest chance of success and the run can be repeated or continued, while underestimating M overshoots and returns almost nothing.",
          "The lab's own functions give 0.00112 and 0.1450 for these two cases. The lab lets you set n = 12 and M = 16 and sweep k to see the peak at 12 and the return to near zero at about 50. Boyer and coauthors make the same point with larger numbers: 804 iterations, right for one solution among 2^20, find a solution with probability less than one in a million when there are 4. The check guide reproduces that figure as 9.75 × 10⁻⁷.",
        ],
        callout: "Grover search is a rotation, so it must be stopped at the right moment. An attacker needs to know, or learn, how many solutions there are.",
      },
      {
        h: "Reading the lab's curve",
        p: [
          "In the lab's search tab, choose n = 12 and M = 1 and move the iteration slider from 0 upward. The probability rises slowly at first, since the marked item starts with probability 1/4,096 = 0.02 percent, and then climbs steeply through the middle, reaching 51 percent near 25 iterations, which is half of 50. It peaks at 99.99 percent at 50. Beyond that it falls, and at 75 iterations it is back to about 50 percent. At 100 iterations it is 7 in ten million. These come from the lab's functions: 51.15 percent at 25, 49.67 percent at 75 and 7.05 × 10⁻⁷ at 100.",
          "The curve is a sine squared, so it is periodic. The probability comes back to 99.99 percent at 150 iterations, but nobody runs the algorithm that long, since the cost has tripled.",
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
      { label: "Guide: The geometry of amplitude amplification", href: "/grover-attack-lab#the-geometry-of-amplitude-amplification" },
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
          "The cipher in the lab is a small substitution-permutation network invented for the lab. It has an 8-bit block and a key of 8 to 14 bits. It runs four rounds. In each round, the block is combined with 8 bits taken from a rotation of the key, the two 4-bit halves go through a fixed 4-bit substitution table, and the bits are permuted. A last key addition finishes. The substitution table is the 4-bit S-box of the PRESENT cipher of Bogdanov and coauthors (CHES 2007), C, 5, 6, B, 9, 0, A, D, 3, E, F, 8, 4, 7, 1, 2 in hexadecimal, checked against that paper. Only the table is borrowed. PRESENT itself has a 64-bit block, an 80- or 128-bit key and 31 rounds. The lab's cipher has no security at all: with 12 key bits one can try every key in microseconds. Its use is to give a real, deterministic function that is not a random lookup, so that the number of keys consistent with the known pairs is a measured fact.",
          "The cipher was written again in Python from this description and compared with the lab's TypeScript on every plaintext and every key for 8, 12 and 14 key bits, 5.3 million outputs in all, with no mismatch. For a 12-bit key, plaintext 0 with key 0 gives 160, plaintext 1 with key 1 gives 248, plaintext 0xAB with key 0x5A5 gives 235, and plaintext 255 with key 4095 gives 123. Every key gives a permutation of the 256 blocks, as a block cipher must.",
        ],
      },
      {
        h: "What the table shows",
        p: [
          "For a 12-bit key there are 4,096 keys. With one known pair, an average of 17.4 keys fit over 30 secrets in the lab table, against a prediction of 17.0, explained in the next guide. Grover with M = 17 needs 12 iterations and finds a fitting key with probability 99.8 percent. With two known pairs, about 1.10 keys fit, and Grover needs 50 iterations, the number for a single key among 4,096, with success near 100 percent.",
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
          "A key is consistent with a known pair if encrypting the plaintext with it gives the ciphertext. The real key is always consistent. A wrong key is consistent only by accident. If the cipher behaves like a random function, then for a block of b bits a wrong key matches one pair with probability 2⁻ᵇ, and it matches m independent pairs with probability 2^(−b m). With 2^k − 1 wrong keys, the expected number of wrong keys that survive m pairs is (2^k − 1) / 2^(b m). Adding the real key, the expected number of consistent keys is 1 + (2^k − 1)/2^(b m). The derivation is a short one made for this page. It relies on the random-function assumption, and the table and the Python check test it.",
          "The published Grover estimates for AES rest on the same reasoning. Grassl, Langenberg, Roetteler and Steinwandt note that with a 128-bit block one pair is not enough to fix a 192-bit or 256-bit key, argue that two keys give different results on r pairs with probability about 1 − 2^(−128 r), estimate that r > ⌈2k/n⌉ pairs suffice for a k-bit key and n-bit block, and choose 3, 4 and 5 pairs for AES-128, -192 and -256. Jaques, Naehrig, Roetteler and Virdia computed the probabilities explicitly and found that 2 pairs for AES-128 and AES-192 and 3 for AES-256 already give a unique key with overwhelming probability, so the earlier choices were larger than needed.",
        ],
      },
      {
        h: "The numbers for the lab's cipher",
        p: [
          "The lab's cipher has an 8-bit block, so a wrong key fits one pair with probability 1/256. With a 12-bit key there are 4,095 wrong keys, and one pair leaves about 4,095/256 = 16 of them. Adding the real key gives 17, which the formula gives as 17.0. Brute force over the secrets gives 17.40 over the 30 secrets in the lab's table, 18.57 over 40 in the short Python script, 17.08 with a standard error of 0.17 over 600 random secrets in the Python check, and 17.15 over every one of the 4,096 secrets with 16 different plaintexts each. Over that complete run the counts vary by 4.33 between cases, so a mean of 30 is uncertain by about 0.8, and the lab's 17.40 is well within that of 17.0.",
          "With two pairs the formula gives 1 + 4,095/65,536 = 1.06, and the measured values are 1.10 for the lab's 30 secrets and 1.077 for 600 secrets in Python. With three pairs it is 1.00 and 1.002. So one pair leaves about 17 candidate keys, two pairs leave exactly one in 92.7 percent of the 600 cases, and three pairs in 99.8 percent.",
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
          "AES has a 128-bit block. With a 128-bit key, one known pair leaves 1 + (2^128 − 1)/2^128, which is about 2 consistent keys, the real one and on average one wrong one. With two pairs, the expected number of wrong keys is 2^−128, effectively none. With a 256-bit key and a 128-bit block, one pair leaves about 2^128 wrong keys, and two pairs about 1 wrong key on average, and three pairs make it unique. These come from the same formula under the random-function assumption, which real ciphers are designed to approximate, and they match the published choices: Jaques and coauthors use 2 pairs for AES-128 and 3 for AES-256. The practical consequence is that a real attacker needs only a few pairs, and that the number of pairs is never the obstacle: the key search is.",
          "A reader might wonder why the attacker would not use a single pair and accept two candidates. The answer is in the cost of the oracle. Each extra pair adds another full AES evaluation inside every iteration, so the published estimates trade pairs against circuit size. With M = 2 the iteration count falls by a factor of √2, about 1.4, while the oracle with one pair is about half the size of the oracle with two. Jaques and coauthors use one pair for their depth-limited AES-128 searches and two for the unlimited one, which shows the choice is a tuning detail and not a barrier.",
        ],
      },
      {
        h: "Worked example: a 14-bit key with 8-bit blocks",
        p: [
          "The lab allows keys up to 14 bits. With one pair, the formula gives 1 + 16,383/256 = 65. The Python check measures 65.3 over 600 secrets, with a standard error of 0.35. Grover with M = 65 needs 12 iterations, from (pi/4) × sqrt(16,384/65) = 12.4. With two pairs the formula gives 1 + 16,383/65,536 = 1.25, and the check measures 1.22, with a unique key in 80.2 percent of cases. In the other cases a wrong key survives alongside the right one, M = 2, and the search takes 71 iterations against 100 for M = 1. With three pairs the measured mean is 1.002. The lab's toy search tab shows the count for any single secret.",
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
      { label: "Guide: A toy cipher and key search", href: "/grover-attack-lab#a-toy-cipher-and-key-search" },
    ],
    faq: [
      { q: "How many known pairs identify a key?", a: "A little more than the key length divided by the block length. Three for near-certainty with a 12-bit key and an 8-bit block in the lab. For AES, Jaques and coauthors found 2 pairs enough for AES-128 and AES-192 and 3 for AES-256." },
      { q: "Why did the first AES estimates use more pairs?", a: "Grassl and coauthors used a rule of thumb, r > 2k/n, and chose 3, 4 and 5 pairs. Jaques and coauthors computed the probabilities and found 2, 2 and 3 enough." },
      { q: "Why does the count change the Grover iterations?", a: "The iteration count depends on the number of marked items, which here is the number of fitting keys." },
      { q: "Is the formula exact?", a: "No. It assumes the cipher acts like a random function. The lab's measurement agrees within the sampling error." },
      { q: "Why does the lab's table show 17.4 and not 17.0?", a: "The mean of 30 secrets has a standard error of about 0.8, since the counts vary by about 4.3 between cases. Over all 4,096 secrets the mean is 17.15." },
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
          "The table shows the 128-bit case. One machine needs about 2^63.7 iterations. With 2^16 machines, each needs 2^55.7, a saving of 8 bits of depth, but the total rises to 2^71.7. With 2^64 machines each needs 2^31.7 and the total is 2^95.7. Classical brute force with the same machines needs 2^63 per machine and 2^127 total. So Grover is far ahead of classical on the total, and parallelism helps it less than it helps classical search. With one machine the per-machine count is 2^127 classically against 2^63.7 for Grover, a ratio of 2^63.3. With 2^64 machines it is 2^63 against 2^31.7, a ratio of 2^31.3. The advantage of the quantum machines shrinks as machines are added. This is arithmetic on the formulas in the table, and it matches Zalka's theorem: quantum searching cannot be parallelized better than by giving different parts of the search space to different machines, so S oracles gain only a factor √S in time, which is the same as S independent Grover searches.",
        ],
        table: "parallel",
      },
      {
        h: "Why this matters: depth limits",
        p: [
          "A single quantum computation has a practical limit on how long it can run, set by the lifetime of error-corrected qubits, the rate of the machine and the patience of the attacker. NIST used this idea in the security criteria of its 2016 call for post-quantum algorithms, motivated, in its words, by the difficulty of running extremely long serial computations. It called the limit MAXDEPTH and named three plausible values: 2^40, about the number of gates envisioned quantum architectures could perform serially in a year; 2^64, about what classical architectures do serially in a decade; and 2^96, which it tied to atomic-scale qubits running for a millennium. If the limit applies, a single Grover run cannot go beyond it, and an attacker with a bigger target has to split the search among parallel machines, paying the extra total work shown in the table.",
          "The lab's parallel tab lets you set the oracle depth, the depth limit, and the key size, and reports how many machines are needed. The oracle depth is an input, not a measurement. Jaques, Naehrig, Roetteler and Virdia built an AES-128 oracle with a full depth of 2,816 gate layers, about 2^11.5, so 12 on the lab's slider is close to a published circuit, and 20 is a deliberately pessimistic value. With a key of 128 bits, an oracle depth of 2^20 and a depth limit of 2^96, one machine is enough, since the serial depth is 2^63.7 × 2^20 = 2^83.7, below 2^96. If the limit is 2^64, the search has to be split into at least 2^40 machines, as the worked example below shows, and the total number of oracle calls becomes about 2^83.7.",
        ],
      },
      {
        h: "Worked example: 128-bit key, depth limit 2^64",
        p: [
          "Take oracle depth 2^20, limit 2^64, key 128 bits. Each machine can afford 2^(64 − 20) = 2^44 oracle calls. A machine searching a slice of 2^(128 − s) keys needs (pi/4) × 2^((128 − s)/2) calls, so we need (128 − s)/2 ≤ 44 + 0.35, which gives s ≥ 39.3, so s = 40. That is 2^40 machines, about a trillion. Each runs about 2^43.7 iterations. The total number of oracle calls is 2^40 × 2^44 × 0.785 = 2^83.7. Compare the classical search of 2^127 trials: the quantum search is far cheaper in calls, but each call is a full cipher circuit and a trillion quantum computers is a very large number. The lab's machinesForDepth function gives s = 40 for these inputs. With the published oracle depth of about 2^12 instead, the same function gives 2^24 machines, each running 2^51.65 iterations, and 2^75.65 oracle calls in total. Jaques and coauthors report 1.28 × 2^21 machines for AES-128 under a depth limit of 2^64. With the slider's whole number 12, the lab's answer is about 6 times theirs. With the exact 2,816 layers the same formula gives 2^22.2 machines, within a factor of 2 of the paper. The rest of the gap comes from details of their accounting that the two-line formula leaves out, and it was not traced further.",
          "The lesson is not that the attack is impossible. It is that the square-root speedup is weaker once machines are counted, and that a statement like AES-128 has 64 bits of quantum security hides several assumptions.",
        ],
        callout: "Classical parallelism divides the time by the number of machines. Grover parallelism divides each machine's depth by the square root of that number, and raises the total work. Machines cannot be added to Grover as cheaply as to brute force.",
      },
      {
        h: "A different way to see it",
        p: [
          "Suppose a search over N keys takes (pi/4) sqrt(N) oracle calls. Split the keys into S slices of N/S keys each. One slice needs (pi/4) sqrt(N/S), and S machines together need S times that, which is (pi/4) sqrt(N S). The total grows with the square root of S. The reason is that Grover's advantage comes from searching a large space coherently, and splitting the space removes part of the coherence. In the extreme, with S = N machines each machine searches one key and the total is N, the same as classical brute force. So the total cost runs from (pi/4) sqrt(N) at S = 1 to N at S = N, and the speedup disappears as machines are added.",
          "Zalka proved that no cleverer use of S parallel oracles beats this: the gain in time is a factor √S and no more. Jaques and coauthors draw the practical conclusion that Grover's full algorithm parallelizes so badly that it is generally better to parallelize inside the oracle circuit, and that under fixed limits an attacker should use the whole depth budget and parallelize as little as possible.",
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
      { label: "Guide: AES key sizes and what Grover really costs", href: "/grover-attack-lab#aes-key-sizes-and-what-grover-really-costs" },
    ],
    faq: [
      { q: "Does parallelism speed up Grover?", a: "Yes, but by the square root of the number of machines for the depth, while the total number of oracle calls rises by the same factor." },
      { q: "Why is classical parallelism better?", a: "A classical search splits into independent slices with no loss of efficiency. A Grover search on a slice loses the square-root advantage of the whole space." },
      { q: "What is MAXDEPTH?", a: "A limit on the number of sequential gates in one quantum computation, set out in NIST's 2016 security criteria with plausible values 2^40, 2^64 and 2^96." },
      { q: "How many machines does AES-128 need under a depth limit?", a: "It depends on the oracle depth and the limit. For depth 2^20 and a limit of 2^64 the lab gives 2^40. With the published oracle depth of about 2^12 it gives 2^24, and Jaques and coauthors report 1.28 × 2^21." },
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
          "This arithmetic is why a 256-bit key is the cautious choice where long-term quantum safety matters, and why NIST's top security category is defined by key search on a 256-bit block cipher key. The choice is conservative, not a claim that AES-128 is broken, and the rest of this guide explains why the true cost of the attack on AES-128 is far higher than 2^64 operations.",
        ],
        table: "keys",
      },
      {
        h: "An iteration is not an operation",
        p: [
          "Each Grover iteration runs the full cipher in superposition, compares the result with the target, and then runs the cipher backward to restore the work space. For AES that is a large circuit. Grassl and coauthors, who made the first full estimates, put the attack at roughly 3,000 to 7,000 logical qubits. Jaques, Naehrig, Roetteler and Virdia later built a smaller AES-128 oracle with one known pair: 292,313 CNOT gates, 84,428 one-qubit Clifford gates and 54,908 T gates, a depth of 2,816 layers and 1,665 qubits. On a fault-tolerant machine each logical gate, and above all each T gate, costs many physical operations. Even the eight-qubit toy search in the Qiskit check, with no cipher at all, compiles to 4,080 CNOT gates for 12 iterations. So an iteration is far more expensive than one classical AES encryption.",
          "The lab's key-size tab lets you add an oracle depth, the number of sequential gate layers in one iteration, as a power of two. Adding 2^11.46, the 2,816 layers of the published oracle, to the 2^63.65 iterations for AES-128 gives 2^75.11 layers. Jaques and coauthors report a depth of 1.08 × 2^75 for the whole serial search, which is the same number to two decimal places of the exponent. Adding a pessimistic 2^20 instead gives 2^83.65. The lab adds the two exponents and nothing else, so its answer is only as good as the oracle depth put into it.",
        ],
      },
      {
        h: "How standards bodies think about it",
        p: [
          "In its December 2016 call for post-quantum algorithms, NIST defined five security categories by comparison with attacks on known primitives. Category 1 requires at least the resources of key search on a block cipher with a 128-bit key, such as AES-128, categories 3 and 5 the same for 192-bit and 256-bit keys, and categories 2 and 4 collision search on a 256-bit and a 384-bit hash. NIST estimated the cost of AES-128 key search at 2^170/MAXDEPTH quantum gates or 2^143 classical gates, AES-192 at 2^233/MAXDEPTH or 2^207, and AES-256 at 2^298/MAXDEPTH or 2^272. Dividing by MAXDEPTH is the parallel Grover tradeoff of the previous guide in one line: the tighter the depth limit, the more machines and the more total gates.",
          "The point of the framing is that a cost is a number of gates, not of iterations. Jaques and coauthors compared their circuits with NIST's formula. For AES-128 at MAXDEPTH 2^40, NIST's estimate is 2^130 gates and theirs is 1.07 × 2^117, and they report a consistent reduction of 11 to 13 bits across the categories, with one exception: at MAXDEPTH 2^96, AES-128 needs no parallel machines at all, and their gate cost of 1.34 × 2^83 is above NIST's 2^74. In the lab's arithmetic, a depth limit of 2^96 and an oracle depth of 2^12 also give one machine, and a limit of 2^64 gives 2^24 machines.",
        ],
      },
      {
        h: "Hash functions",
        p: [
          "Finding an input that hashes to a given SHA-256 output, a preimage, is also a search over 2^256 possibilities and Grover turns it into about 2^128 iterations. The lab's table lists it with the AES-256 key search, with the same arithmetic. Finding a collision, two inputs with the same hash, is easier: classically about 2^128 operations for a 256-bit hash, by the birthday argument, and NIST uses collision search on SHA-256 to define its category 2, at an estimated 2^146 classical gates for SHA3-256. Brassard, Høyer and Tapp gave a quantum algorithm that finds collisions in an r-to-one function with O((N/r)^(1/3)) expected evaluations, and their abstract mentions a space-time tradeoff. Read for an n-bit hash that is about 2^(n/3) evaluations, but only the abstract was read for this page, so it makes no claim here about the memory the algorithm needs or its practical cost. The lab does not simulate it.",
        ],
      },
      {
        h: "Worked example: how much key is enough",
        p: [
          "Take a long-lived secret that must stay secret for 30 years, protected by AES. Suppose the attacker records the ciphertext now and attacks in 2056 with a hypothetical large fault-tolerant quantum computer. Using the lab's formulas with a 128-bit key, the serial iteration count is 2^63.65. If the attacker has a depth limit of 2^96 and an oracle depth of 2^20, one machine suffices and the cost is the 2^83.65 layers. With a 256-bit key, the iteration count is 2^127.65, and with an oracle depth of 2^20 the serial depth is 2^147.65, far beyond 2^96. To fit under 2^96, each machine can run at most about 2^76 oracle calls, so the slice must have at most about 2^151 keys, and the attacker needs s = 104, which is 2^104 machines. The total number of oracle calls is then about 2^179.7. These are sums from the lab's formulas with the pessimistic oracle depth of 2^20. With the published depth of about 2^12, the lab gives 2^88 machines and 2^171.65 oracle calls. Jaques and coauthors report 1.12 × 2^85 machines and a gate cost of 1.39 × 2^190 for AES-256 at MAXDEPTH 2^96.",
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
      { q: "What about hash functions?", a: "Preimage search gets the same square-root speedup. Collision search has a different cost. Brassard, Høyer and Tapp found collisions in O((N/r)^(1/3)) evaluations of an r-to-one function, with a space-time tradeoff that this page does not quantify." },
      { q: "Is the lab's oracle depth realistic?", a: "It is a slider. The AES-128 oracle of Jaques and coauthors has a depth of 2,816 layers, about 2^11.5, so 11 or 12 on the slider matches a published circuit. Error correction adds more on top." },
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
          "The lab's search simulation, toy cipher and cost formulas are written in TypeScript. They were checked against independent code in three ways. First, the lab's simulated success probability equals sin squared of (2k + 1) theta to within 1.7 × 10⁻¹² for every k up to three times the best count, over the sizes in the table. Second, Grover circuits built in Qiskit give the same probabilities. Third, the cipher written again in Python gives the same output as the lab on all 5.3 million combinations of plaintext and key tried. The check guide has that code. The script below is the short version, with NumPy and the standard library only.",
          "The script cannot match every lab number, because the secrets are random. What can be compared is the averages, and I give their sampling error below.",
        ],
      },
      {
        h: "The script",
        code: [{ title: "grover_attack_demo.py", code: DEMO }],
      },
      {
        h: "Output from one run",
        p: [
          "This is the output of a run on 15 December 2026 with NumPy 2.5.3 and the fixed seed in the script, and it matched the output recorded when the guide was first written. It takes a few seconds.",
        ],
        code: [{ title: "Output", code: OUT }],
      },
      {
        h: "How to read it",
        list: [
          "Search: the simulated and formula probabilities agree to five decimals, 0.99995 for n = 8 and 0.99946 for n = 10 and for n = 12 with four marked items. Running twice as many iterations as the best count drops the probability to 0.0059, 0.0002 and 0.0002, which is the overshoot of the third guide.",
          "Cipher: with one known pair, the 40 secrets give 18.57 fitting keys on average against a prediction of 17.00. The counts vary by about 4.3 between secrets, so the standard error of a mean of 40 is about 0.7, and 18.57 is within about 2.2 standard errors of 17. The 600-secret run in the check guide gave 17.08 with a standard error of 0.17, which is consistent with 17.00. With two pairs the script gives 1.10 against 1.06, and with three pairs 1.00.",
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
      { label: "Guide: How many known pairs pin down a key", href: "/grover-attack-lab#how-many-known-pairs-pin-down-a-key" },
    ],
    faq: [
      { q: "Do I need a quantum library?", a: "No. The script uses NumPy and the standard library only." },
      { q: "How long does it take?", a: "A few seconds." },
      { q: "Will I get the same numbers?", a: "With the same seed and library versions, yes. Other seeds give different counts that differ by their sampling error." },
      { q: "Why does the 40-secret mean differ from 17.00?", a: "The standard error of that mean is about 0.7, and the difference is about 2.2 standard errors. The 600-secret run gave 17.08." },
      { q: "Can I scale it to AES?", a: "No. The state vector would need 2^128 amplitudes. Only the cost formulas scale." },
    ],
    related: ["what-grover-search-does-and-its-limits", "how-many-known-pairs-pin-down-a-key", "parallel-grover-and-the-limits-of-the-speedup"],
  },

  {
    slug: "check-the-grover-attack-lab-in-python",
    title: "Check the Grover attack lab in Python and Qiskit",
    summary: "Five scripts that test the lab against independent code: the lab's own functions, Grover circuits built gate by gate in Qiskit, the toy cipher written again in Python, the randomised schedule for an unknown number of solutions, and the cost arithmetic against published AES figures. Each comes with its real output.",
    minutes: 12,
    sections: [
      {
        h: "What is being checked, and why",
        p: [
          "A lab that teaches a cost argument has to get its own numbers right, because readers copy them. This guide runs five checks, written for this page on 15 December 2026 with Qiskit 2.6.3, NumPy 2.5.3 and Node 22. Every number in the other guides that says it was measured, simulated or checked comes from one of these outputs.",
          "The checks are of three kinds. The first two compare the lab's search with a different implementation of the same mathematics: the lab's own TypeScript functions, and Grover circuits made of real gates in Qiskit. The third compares the toy cipher with a second implementation written from its description. The last two test claims that come from papers: the randomised schedule of Boyer, Brassard, Høyer and Tapp, and the AES costs of Jaques, Naehrig, Roetteler and Virdia and of NIST.",
        ],
      },
      {
        h: "Check 0: the lab's own functions",
        p: [
          "This script loads the lab's TypeScript file, lib/quantum/groverattack.ts, turns it into JavaScript with the TypeScript compiler, and prints the values that the guides quote. It is not an independent check. It makes sure the guides quote what the lab actually computes, so a reader who moves the sliders sees the same numbers.",
          "Two results changed the text. The gap between the lab's state-vector simulation and the sine-squared formula is 1.7 × 10⁻¹² at worst over every iteration count up to three times the best, not 9 × 10⁻¹⁴ as an earlier version of this page said. And the spread of the one-pair key counts over the lab's 30 secrets is 3.37, smaller than the 4.3 seen over many more secrets, which is chance.",
        ],
        code: [{ title: "lab.mjs (Node)", code: CHECK_LAB }, { title: "Output", code: CHECK_LAB_OUT }],
      },
      {
        h: "Check 1: Grover circuits in Qiskit",
        p: [
          "The lab never builds a circuit. It flips signs in an array of numbers. This check builds the real thing: Hadamard gates on every qubit, an oracle that flips the sign of each marked basis state with X gates and a multi-controlled Z, and the diffusion step built the same way around the all-zero state. The diffusion made this way is the negative of Grover's matrix, which only changes a global phase and not any probability. Qiskit's Statevector then gives the exact final state.",
          "Over eight combinations of size and marked count, and every iteration count from 0 to twice the best, the largest gap between Qiskit and the formula is 6.2 × 10⁻¹⁴. The three-qubit lines reproduce the hand calculation of the first guide: 0.781250, 0.945312, 0.330078 and 0.012207 after one to four iterations. The four-qubit case with four marked items reaches exactly 1 after one iteration.",
          "The last line is a reminder of cost. Twelve iterations on eight qubits, with no cipher in the oracle, compile to 4,080 CNOT gates and 4,640 one-qubit gates, with a depth of 3,769. An oracle that runs AES is far bigger.",
        ],
        code: [{ title: "c1.py", code: CHECK1 }, { title: "Output", code: CHECK1_OUT }],
      },
      {
        h: "Check 2: the toy cipher, written twice",
        p: [
          "The cipher was written again in Python from the description in the toy-cipher guide, using the PRESENT S-box as printed in the CHES 2007 paper. The script compares it with the lab's TypeScript on every plaintext and every key, for 8, 12 and 14 key bits: 65,536, 1,048,576 and 4,194,304 outputs, all equal. It then counts the keys that fit 1, 2 or 3 known pairs over 600 random secrets for each key size, and over every 12-bit secret with 16 plaintexts each.",
          "The counts follow 1 + (2^K − 1)/256^m closely at every size: 1.985 against 1.996 for 8 bits and one pair, 65.3 against 65.0 for 14 bits, 1.220 against 1.250 for 14 bits and two pairs. The largest gap, 1.220 against 1.250, is 1.5 standard errors. The column P(unique) gives the share of cases where only the real key fits, which the formula does not give directly: 92.7 percent for two pairs at 12 bits and 80.2 percent at 14 bits.",
        ],
        code: [{ title: "c2.py", code: CHECK2 }, { title: "Output", code: CHECK2_OUT }],
      },
      {
        h: "Check 3: searching without knowing how many solutions",
        p: [
          "Boyer, Brassard, Høyer and Tapp warn that 804 iterations, the right number for one solution among 2^20, give a solution with probability less than one in a million when there are 4. The first lines reproduce that: 9.75 × 10⁻⁷. The same mistake costs less on small searches, 2.3 × 10⁻³ at 2^10, and more on large ones, 2.7 × 10⁻⁹ at 2^30.",
          "The rest simulates their algorithm for an unknown number of solutions t, using the exact success probability for each run, which is what a real Grover run followed by a classical check would give. It starts with m = 1, draws j uniformly below m, and multiplies m by 6/5 after each failure. The mean number of iterations is 1.25 to 1.80 times (π/4)√(N/t), the count a search that knew t would use, and 0.98 to 1.41 times √(N/t). That is consistent with the paper's O(√(N/t)) and puts a price on not knowing t: less than a factor of 2 in iterations, plus 10 to 34 classical checks.",
        ],
        code: [{ title: "c3.py", code: CHECK3 }, { title: "Output", code: CHECK3_OUT }],
      },
      {
        h: "Check 4: cost arithmetic against the papers",
        p: [
          "The lab's cost tabs add exponents. This script does the same sums in Python and sets them beside published figures. The serial iteration count for AES-128 is 2^63.65, and dividing the depth that Jaques and coauthors report for a one-machine AES-128 search, 1.08 × 2^75, by that count gives 2,816 layers per iteration, the same as the full depth of their AES-128 oracle in their Table 8.",
          "With 2,816 layers per iteration, the number of machines needed to keep each under MAXDEPTH is 2^22.2 at 2^64 and 2^70.2 at 2^40, against the paper's 2^21.4 and 2^69.4. The formula is about a factor 1.8 high in both cases, which suggests a constant in their accounting that the simple formula does not have. The last lines set NIST's 2^170/MAXDEPTH against the paper's gate costs: the paper is 13 bits lower at MAXDEPTH 2^40 and 2^64, and 9 bits higher at 2^96.",
        ],
        code: [{ title: "c4.py", code: CHECK4 }, { title: "Output", code: CHECK4_OUT }],
      },
      {
        h: "What the checks do not cover",
        list: [
          "No oracle for a real cipher was built or run. The toy oracle in Qiskit marks basis states directly.",
          "No noise and no error correction. Every probability here is for a perfect machine.",
          "The paper figures were read from the papers and not recomputed from their circuits.",
          "The counting algorithm of Brassard, Høyer and Tapp is described in the guides but not simulated.",
        ],
      },
      {
        h: "Running them yourself",
        p: [
          "Check 1 needs Qiskit. Checks 2 to 4 need only NumPy. Check 0 and the export step of check 2 need a copy of the QuantumAtlas source and Node, since they run the lab's own TypeScript. Check 2 reads the files lab8.bin, lab12.bin and lab14.bin that a short Node script writes from the lab's toyEncrypt function. Without them, delete the comparison lines and the counting part still runs. Random seeds are fixed, so a rerun with the same versions gives the same output.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Grover search tab, n = 3 and one marked item, k from 1 to 4", href: "/grover-attack-lab" },
      { label: "Lab: Toy key search tab, 14 key bits and two pairs", href: "/grover-attack-lab" },
      { label: "Lab: Parallel machines tab, oracle depth 12 and depth limit 64", href: "/grover-attack-lab" },
    ],
    faq: [
      { q: "Does the Qiskit check prove the lab is right?", a: "It shows the lab's search probabilities equal those of real Grover circuits to 6 × 10⁻¹⁴ for up to eight qubits. It says nothing about real ciphers or noise." },
      { q: "Why is the diffusion step built with a minus sign?", a: "H, X, a multi-controlled Z, X and H give the negative of Grover's diffusion matrix. A global sign changes no probability, so the check ignores it." },
      { q: "How was the cipher checked?", a: "Written again in Python and compared with the lab on all 5.3 million plaintext-key combinations for 8, 12 and 14 key bits. None differed." },
      { q: "Why does the formula give more machines than the paper?", a: "By about a factor 1.8 at both depth limits. The paper's accounting has details the two-line formula leaves out, and the gap was not traced further." },
      { q: "Can I trust the AES figures quoted here?", a: "They are copied from the papers, which were opened for this page. They are not recomputed." },
    ],
    related: ["reproduce-the-grover-attack-lab-in-python", "what-the-papers-report-on-grover-attacks", "parallel-grover-and-the-limits-of-the-speedup"],
  },
  {
    slug: "what-the-papers-report-on-grover-attacks",
    title: "What the papers report on Grover search and key search",
    summary: "The ten sources behind this lab, in the order the ideas appeared: Grover's 1996 algorithm, the lower bounds that prove it optimal, the exact analysis and the unknown-count schedule, quantum counting, parallel search, the first AES circuits, the depth-limited estimates, NIST's categories and the cipher that lent the lab its S-box.",
    minutes: 10,
    sections: [
      {
        h: "How this list was made",
        p: [
          "Each source below was opened and read for this page on 15 December 2026, through arXiv, the IACR archive or the NIST site. Each entry says what the source states and what this lab takes from it. Where only part of a source was read, the entry says so. Nothing here is cited from memory.",
        ],
      },
      {
        h: "1996: Grover's algorithm",
        p: [
          "Grover's paper, in the proceedings of STOC 1996, pages 212 to 219, shows that a quantum computer can find one item in an unsorted list of N in O(√N) steps. It defines the diffusion transform as a matrix with 2/N off the diagonal and −1 + 2/N on it, and calls it an inversion about the average. Its own analysis proves a success probability of at least one half. It says the precise number of repetitions matters and points to the analysis of Boyer and coauthors for that. Its abstract claims the algorithm is within a small constant factor of the fastest possible, citing the lower bound of Bennett and coauthors.",
          "The lab takes from it the two steps of each iteration, which it implements as a sign flip and a reflection about the mean, the same two lines of code in the Python script.",
        ],
      },
      {
        h: "1996 to 1997: no quantum search can do better",
        p: [
          "Bennett, Bernstein, Brassard and Vazirani proved, in their Theorem 3.5, that relative to a random oracle, with probability 1, the class NP is not contained in quantum time o(2^(n/2)). For a search over N = 2^n possibilities that is the square-root barrier. They note that in view of Grover's algorithm the constant 1/2 cannot be improved.",
          "Zalka sharpened this. He proved that for any number of oracle lookups Grover's algorithm gives the largest possible probability of finding the marked element, exactly and not only asymptotically. The same paper is the source for the parallel result used in the lab.",
        ],
      },
      {
        h: "1996: the exact analysis",
        p: [
          "Boyer, Brassard, Høyer and Tapp gave the tight analysis. With t solutions among N and sin²θ = t/N, the probability of success after j iterations is sin²((2j + 1)θ). This is the formula in the lab's search table. They warn about overshooting with a concrete case: 804 iterations, right for one solution in 2^20, succeed with probability less than one in a million if there are 4 solutions. The check guide reproduces 9.75 × 10⁻⁷.",
          "For an unknown number of solutions they give an algorithm: set m = 1 and λ = 6/5, choose j uniformly among the integers below m, run j iterations and check, and on failure grow m by λ. Lemma 2 gives the average success probability when j is uniform below m, and shows it is at least 1/4 once m reaches 1/sin 2θ. Theorem 3 proves an expected time of O(√(N/t)) when t ≤ 3N/4, and the case t > 3N/4 is handled by classical sampling. They also prove a lower bound of about sin(π/8)√N table lookups, which puts Grover's algorithm within roughly a factor of 2 of optimal.",
        ],
      },
      {
        h: "1997 to 1998: counting and collisions",
        p: [
          "Brassard, Høyer and Tapp combined Grover's iteration with the idea behind Shor's algorithm to count solutions. Their Theorem 5 bounds the error of the estimate t̃ by (2π/P)√(tN) + (π²/P²)N with probability at least 8/π², where P is the number of evaluations, for t ≤ N/2. Corollary 4 gives the exact count in an expected Θ(√(tN)) evaluations, correct with probability at least 3/4. This is the way an attacker could learn how many keys fit before choosing the iteration count.",
          "The same authors gave a quantum algorithm that finds collisions in an r-to-one function with O((N/r)^(1/3)) expected evaluations, and a space-time tradeoff, in a paper at LATIN'98. Only the abstract was read, and it gives no memory figure, so this page states no practical cost for quantum collision finding.",
        ],
      },
      {
        h: "1999: parallel search",
        p: [
          "Zalka's paper shows that quantum searching cannot be parallelized better than by giving different parts of the search space to different machines. With S oracles one gains only a factor √S in the number of time steps, the same as S independent Grover searches. That is the result behind the lab's parallel table, where 2^64 machines cut the depth of each by 2^32 and raise the total number of oracle calls by the same factor.",
        ],
      },
      {
        h: "2015: the first AES circuits",
        p: [
          "Grassl, Langenberg, Roetteler and Steinwandt built reversible circuits for AES-128, -192 and -256 and counted their cost. They use ⌊(π/4)√(2^k)⌋ Grover iterations for a k-bit key. Because AES has a 128-bit block, they note that one plaintext-ciphertext pair cannot fix a 192-bit or 256-bit key, estimate that r > ⌈2k/n⌉ pairs suffice, and assume 3, 4 and 5 pairs. They put the number of logical qubits between about 3,000 and 7,000. The page that was read for this lab stopped before their table of total gate counts and depth, so those totals are not quoted here.",
        ],
      },
      {
        h: "2019: Grover under a depth limit",
        p: [
          "Jaques, Naehrig, Roetteler and Virdia built smaller AES oracles and costed the full search under NIST's depth limits. Their AES-128 oracle with one pair uses 292,313 CNOT gates, 84,428 one-qubit Clifford gates and 54,908 T gates, with a depth of 2,816 and 1,665 qubits. They found that 2 pairs give a unique key for AES-128 and AES-192 with overwhelming probability, and 3 for AES-256.",
          "Their Table 13a gives the whole attack. For AES-128 at MAXDEPTH 2^40 it needs 1.28 × 2^69 machines and 1.07 × 2^117 gates, at 2^64 it needs 1.28 × 2^21 machines and 1.07 × 2^93 gates, and at 2^96 one machine, a depth of 1.08 × 2^75, and 1.34 × 2^83 gates. For AES-256 at 2^96 it needs 1.12 × 2^85 machines and 1.39 × 2^190 gates. They conclude that Grover's full algorithm parallelizes so badly that an attacker should parallelize inside the oracle and use the whole depth budget, and that their gate costs are 11 to 13 bits below NIST's estimates, except for AES-128 at MAXDEPTH 2^96, which needs no parallel machines.",
        ],
      },
      {
        h: "2016: NIST's categories",
        p: [
          "NIST's security criteria, from its December 2016 call for proposals, define five categories by key search on 128-, 192- and 256-bit block cipher keys and collision search on 256- and 384-bit hashes. They suggest bounding attacks by MAXDEPTH, because of the difficulty of running extremely long serial computations, with plausible values 2^40, 2^64 and 2^96. They estimate AES-128 key search at 2^170/MAXDEPTH quantum gates or 2^143 classical gates, AES-192 at 2^233/MAXDEPTH or 2^207, and AES-256 at 2^298/MAXDEPTH or 2^272.",
        ],
      },
      {
        h: "2007: the S-box",
        p: [
          "The lab's toy cipher borrows one table from PRESENT, the lightweight block cipher of Bogdanov and seven coauthors at CHES 2007: the 4-bit S-box C, 5, 6, B, 9, 0, A, D, 3, E, F, 8, 4, 7, 1, 2. PRESENT itself has a 64-bit block, 80- or 128-bit keys and 31 rounds. The lab's cipher has an 8-bit block, at most 14 key bits and 4 rounds, and is not secure in any sense.",
        ],
      },
      {
        h: "What the sources agree on",
        list: [
          "Black-box search needs about √N queries, and Grover's algorithm meets that bound exactly.",
          "The number of iterations must match the number of solutions, or a run can fail almost surely.",
          "Parallel machines buy only the square root of their number in time.",
          "The real cost of attacking AES is set by the size of the oracle circuit and the depth limit, not by the iteration count alone.",
          "Against AES-128 with no depth limit, the published gate cost is about 2^83, far above 2^64 and far below the 2^128 of classical search.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Key sizes tab, oracle depth 11 or 12 for the published AES-128 oracle", href: "/grover-attack-lab" },
      { label: "Lab: Parallel machines tab, depth limit 40, 64 and 96", href: "/grover-attack-lab" },
      { label: "Post-Quantum Crypto Lab", href: "/post-quantum-crypto-lab" },
    ],
    faq: [
      { q: "Who proved that Grover search is optimal?", a: "Bennett, Bernstein, Brassard and Vazirani proved the square-root lower bound, and Zalka proved the algorithm exactly optimal for every number of oracle calls." },
      { q: "Where does the formula sin²((2k + 1)θ) come from?", a: "The 1996 analysis of Boyer, Brassard, Høyer and Tapp." },
      { q: "What does the best published estimate say about AES-128?", a: "Jaques and coauthors give about 1.34 × 2^83 gates with one machine and no depth limit beyond 2^96, and more under tighter limits." },
      { q: "Are NIST's gate counts the same as the papers'?", a: "No. Jaques and coauthors found their costs 11 to 13 bits lower than NIST's formula in most cases." },
      { q: "Why is PRESENT mentioned?", a: "The lab's toy cipher borrows its S-box. Nothing else about PRESENT is used." },
    ],
    related: ["aes-key-sizes-and-what-grover-really-costs", "check-the-grover-attack-lab-in-python", "what-grover-search-does-and-its-limits"],
  },
];

export function getGuide(slug: string): GrGuide | undefined {
  return guides.find((g) => g.slug === slug);
}
