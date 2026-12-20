import type { Reference } from "@/lib/content/gatesGuide";

export const QRNG_REVIEWED = "19 December 2026";

export type RSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  code?: { title: string; code: string; note?: string }[];
  table?: "entropy" | "tests" | "pass" | "cert";
};

export type QrngGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: RSection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: Reference[] = [
  { label: "A. Rukhin, J. Soto, J. Nechvatal and others, “A Statistical Test Suite for Random and Pseudorandom Number Generators for Cryptographic Applications,” NIST Special Publication 800-22 Revision 1a (April 2010)", url: "https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication800-22r1a.pdf", note: "Read sections 2.1 to 2.3 and the input-size advice. Source of the frequency, block frequency and runs tests, of their six worked examples, which the lab reproduces to six digits, of the rule that a p-value below 0.01 means non-random, and of the block-size advice M ≥ 20, M > n/100 and fewer than 100 blocks." },
  { label: "M. Sönmez Turan, E. Barker, J. Kelsey, K. McKay, M. Baish and M. Boyle, “Recommendation for the Entropy Sources Used for Random Bit Generation,” NIST Special Publication 800-90B (January 2018)", url: "https://csrc.nist.gov/pubs/sp/800/90/b/final", note: "Read the publication record only. Sets design principles and requirements for the entropy sources of random bit generators and the tests that validate them, with health testing and min-entropy among its subjects." },
  { label: "H. Zhou and J. Bruck, “Efficient Generation of Random Bits from Finite State Markov Chains,” arXiv:1012.5339", url: "https://arxiv.org/abs/1012.5339", note: "Read the description of von Neumann’s scheme: HT gives 0, TH gives 1, HH and TT give nothing, with efficiency pq, a quarter at p = ½. Cites von Neumann, “Various techniques used in connection with random digits,” NBS Applied Mathematics Series 12, 36–38 (1951), and Peres’s 1992 iterated procedure." },
  { label: "X. Ma, F. Xu, H. Xu, X. Tan, B. Qi and H.-K. Lo, “Postprocessing for quantum random number generators: entropy evaluation and randomness extraction,” Physical Review A 87, 062327 (2013), arXiv:1207.1473", url: "https://arxiv.org/abs/1207.1473", note: "Read the definitions and the extraction section. Defines min-entropy, states the leftover hash lemma for Toeplitz hashing with distance ε = 2^((m − k)/2), gives the output length m = k − 2 log ε and a seed of n + m − 1 bits. The journal reference is the one given in the review by Ma and colleagues below." },
  { label: "D. Frauchiger, R. Renner and M. Troyer, “True randomness from realistic quantum devices,” arXiv:1311.4547", url: "https://arxiv.org/abs/1311.4547", note: "Read the main text. Defines two-universal hashing, treats noise as side information with a conditional min-entropy, including quantum side information, and reuses one hash function, chosen once, for all blocks." },
  { label: "X. Ma, X. Yuan, Z. Cao, B. Qi and Z. Zhang, “Quantum random number generation,” arXiv:1510.08957", url: "https://arxiv.org/abs/1510.08957", note: "Read the main text of the review. Describes generators based on photon paths, photon arrival times, vacuum noise and laser phase noise, and states that testing a generator from its outputs can never stop a malicious one from producing a predetermined string that passes." },
  { label: "S. Pironio, A. Acín, S. Massar and others, “Random numbers certified by Bell’s theorem,” Nature 464, 1021–1024 (2010), arXiv:0911.3427", url: "https://arxiv.org/abs/0911.3427", note: "Read the paper. Equation 6 is the bound 1 − log₂(1 + √(2 − I²/4)) on the min-entropy per run for a CHSH value I. Describes randomness expansion from a small private seed. The experiment, with two ytterbium ions about a metre apart, certified 42 new random bits at 99% confidence from 3,016 events at I ≈ 2.414." },
  { label: "P. Bierhorst, E. Knill, S. Glancy, Y. Zhang, A. Mink and others, “Experimentally generated randomness certified by the impossibility of superluminal signals,” Nature (2018), arXiv:1803.06219", url: "https://arxiv.org/abs/1803.06219", note: "Read the abstract. A loophole-free photonic Bell test produced 1,024 random bits uniform to within 10⁻¹²." },
];

const DEMO = `import numpy as np
from math import sqrt, log2
from scipy.special import erfc, gammaincc

def monobit(bits):
    n = len(bits)
    s = abs(np.sum(2 * bits - 1)) / sqrt(n)
    return erfc(s / sqrt(2))

def runs(bits):
    n = len(bits); pi = bits.mean()
    v = 1 + int(np.sum(bits[1:] != bits[:-1]))
    return erfc(abs(v - 2 * n * pi * (1 - pi)) / (2 * sqrt(2 * n) * pi * (1 - pi)))

def block_freq(bits, M):
    N = len(bits) // M
    pis = bits[:N * M].reshape(N, M).mean(axis=1)
    chi = 4 * M * np.sum((pis - 0.5) ** 2)
    return gammaincc(N / 2, chi / 2)

ex1 = np.array(list("1100100100001111110110101010001000100001011010001100001000110100110001001100011001100010100010111000"), dtype=int)
print("monobit example", round(monobit(ex1), 6))
print("runs example", round(runs(np.array(list("1001101011"), dtype=int)), 6))
print("block example", round(block_freq(np.array(list("0110011010"), dtype=int), 3), 6))

def von_neumann(bits):
    a, b = bits[0:len(bits) - 1:2], bits[1::2]
    return a[a != b]

rng = np.random.default_rng(1)
for p in (0.5, 0.7, 0.9):
    x = (rng.random(400000) < p).astype(int)
    y = von_neumann(x)
    print("p", p, "yield", round(len(y) / len(x), 4), "exact p(1-p)", round(p * (1 - p), 4), "output mean", round(y.mean(), 3))

def certified(S):
    return 0.0 if S <= 2 else 1 - log2(1 + sqrt(max(0.0, 2 - S * S / 4)))
for S in (2.0, 2.2, 2.5, 2.7, 2 * sqrt(2)):
    print("S", round(S, 3), "certified min-entropy per run", round(certified(S), 4))
`;

const DEMO_OUT = `monobit example 0.109599
runs example 0.147232
block example 0.801252
p 0.5 yield 0.2507 exact p(1-p) 0.25 output mean 0.501
p 0.7 yield 0.2106 exact p(1-p) 0.21 output mean 0.496
p 0.9 yield 0.0896 exact p(1-p) 0.09 output mean 0.496
S 2.0 certified min-entropy per run 0.0
S 2.2 certified min-entropy per run 0.0825
S 2.5 certified min-entropy per run 0.2676
S 2.7 certified min-entropy per run 0.4928
S 2.828 certified min-entropy per run 1.0`;

const CHECK_LAB = `import ts from "typescript";
import fs from "fs";
fs.mkdirSync("_chk", { recursive: true });
for (const m of ["qrng", "sim"]) {
  let src = ts.transpileModule(fs.readFileSync(\`lib/quantum/\${m}.ts\`, "utf8"), { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 } }).outputText;
  src = src.replace(/from "\\.\\/(\\w+)"/g, 'from "./$1.mjs"');
  fs.writeFileSync(\`_chk/\${m}.mjs\`, src);
}
const Q = await import(process.cwd() + "/_chk/qrng.mjs");
fs.rmSync("_chk", { recursive: true });
const lab = {};
const f = (x, d = 4) => x.toFixed(d);
console.log("== Entropy table");
lab.entropy = [0.5, 0.55, 0.6, 0.7, 0.8, 0.9, 0.99].map((p) => [p, Q.h2(p), Q.hmin(p), Q.vnYield(p), Q.leftoverLength(1000, Q.hmin(p), 64), 128 * Q.hmin(p)]);
for (const r of lab.entropy) console.log(r[0], f(r[1]), f(r[2]), f(r[3]), r[4], f(r[5], 1), "loss", f(128 - r[5], 1));
console.log("2^(128-65.9)", (2 ** (128 - 128 * Q.hmin(0.7))).toExponential(2), "exponent", f(128 - 128 * Q.hmin(0.7), 2));
let ok = true; for (let i = 1; i < 100; i++) { const p = i / 100; if (Q.vnYield(p) > Q.h2(p)) ok = false; } console.log("vnYield<=h2 on grid:", ok);
console.log("p=.51 loss", f(128 * (1 - Q.hmin(0.51)), 3), "hmin", f(Q.hmin(0.51), 4));
console.log("== NIST examples");
const ex100 = "1100100100001111110110101010001000100001011010001100001000110100110001001100011001100010100010111000";
const B = Q.bitsFromString;
lab.nist = {
  mono10: Q.monobit(B("1011010101")).p, mono100: Q.monobit(B(ex100)).p,
  block10: Q.blockFreq(B("0110011010"), 3).p, block100: Q.blockFreq(B(ex100), 10),
  runs10: Q.runsTest(B("1001101011")), runs100: Q.runsTest(B(ex100)),
};
console.log("mono 10", f(lab.nist.mono10, 6), "(0.527089) mono100", f(lab.nist.mono100, 6), "(0.109599) sobs", f(Q.monobit(B(ex100)).stat, 4));
console.log("block10", f(lab.nist.block10, 6), "(0.801252) block100 chi", f(lab.nist.block100.stat, 4), "p", f(lab.nist.block100.p, 6), "(7.2, 0.706438)");
console.log("runs10", lab.nist.runs10.stat, f(lab.nist.runs10.p, 6), "(0.147232) runs100", lab.nist.runs100.stat, f(lab.nist.runs100.p, 6), "(52, 0.500798)");
console.log("special fns:", [0.1, 0.5, 1, 2, 3].map((x) => Q.erfc(x).toPrecision(12)).join(" "), "|", [[0.5, 0.3], [1.5, 2], [5, 3.6], [50, 45], [3, 10]].map(([a, x]) => Q.igamc(a, x).toPrecision(12)).join(" "));
console.log("== von Neumann 400k");
lab.vn = [];
for (const seed of [1, 2, 3, 7, 11]) {
  const row = [seed];
  for (const p of [0.5, 0.7, 0.9, 0.99]) { const y = Q.vonNeumann(Q.genBits(400000, p, seed)); let s = 0; for (const b of y) s += b; row.push([p, y.length / 400000, s / y.length, Q.monobit(y).p]); }
  lab.vn.push(row);
  console.log("seed", seed, row.slice(1).map((r) => \`p\${r[0]} y\${f(r[1])} m\${f(r[2])} mp\${f(r[3], 3)}\`).join(" | "));
}
lab.sticky = [];
for (const seed of [1, 2, 3]) {
  const row = [seed];
  for (const r of [0.5, 0.6, 0.7, 0.8]) { const y = Q.vonNeumann(Q.genSticky(400000, r, seed)); let s = 0; for (const b of y) s += b; row.push([r, s / y.length, Q.runsTest(y.slice(0, 20000)).p, y.length]); }
  lab.sticky.push(row);
  console.log("sticky seed", seed, row.slice(1).map((r) => \`r\${r[0]} m\${f(r[1])} runs\${r[2] < 1e-4 ? "<1e-4" : f(r[2], 3)}\`).join(" | "));
}
console.log("== Hashing n=2000 p=.7");
for (const eps of [32, 64]) {
  const raw = Q.genSource("biased", 2000, 0.7, 3), m = Q.leftoverLength(2000, Q.hmin(0.7), eps), th = Q.toeplitz(raw, m, 1003);
  let s = 0; for (const b of th) s += b; let r1 = 0; for (const b of raw) r1 += b;
  console.log("eps", eps, "m", m, "raw ones", r1 / 2000, "raw mono p", Q.monobit(raw).p.toExponential(2), "hashed ones", f(s / m), "mono p", f(Q.monobit(th).p, 3), "tests", Q.runAllTests(th).map((t) => f(t.p, 3)).join(","));
  lab["hash" + eps] = { m, ones: s / m, p: Q.monobit(th).p, rawp: Q.monobit(raw).p };
}
// linearity
let lin = true; for (let t = 0; t < 20; t++) { const a = Q.genBits(300, 0.5, 50 + t), b = Q.genBits(300, 0.5, 90 + t), x = a.map((v, i) => v ^ b[i]); const ha = Q.toeplitz(a, 40, 7 + t), hb = Q.toeplitz(b, 40, 7 + t), hx = Q.toeplitz(x, 40, 7 + t); for (let i = 0; i < 40; i++) if ((ha[i] ^ hb[i]) !== hx[i]) lin = false; } console.log("linearity", lin);
// exact small case: n=6 p=.8 m=2, all 2^7 seeds
{
  const n = 6, m = 2, p = 0.8, prob = [0, 0, 0, 0];
  for (let s = 0; s < 1 << (n + m - 1); s++) for (let x = 0; x < 1 << n; x++) {
    let w = 1; for (let j = 0; j < n; j++) w *= (x >> j) & 1 ? p : 1 - p;
    let out = 0; for (let i = 0; i < m; i++) { let acc = 0; for (let j = 0; j < n; j++) acc ^= ((s >> (i - j + n - 1)) & 1) & ((x >> j) & 1); out |= acc << i; }
    prob[out] += w / (1 << (n + m - 1));
  }
  const d = 0.5 * prob.reduce((a, q) => a + Math.abs(q - 0.25), 0);
  console.log("exact n6 p.8 m2:", prob.map((q) => q.toFixed(5)).join(" "), "TV", d.toExponential(3), "raw likeliest", f(0.8 ** 6), "raw Hmin", f(6 * Q.hmin(0.8), 3));
  lab.exact = { prob, d };
}
console.log("== Tests table (10k, seed 5)");
const CASES = [["ideal", 0], ["biased", 0.505], ["biased", 0.52], ["sticky", 0.52], ["sticky", 0.55], ["lcg", 0]];
lab.tests = CASES.map(([k, p]) => [k, p, Q.runAllTests(Q.genSource(k, 10000, p, 5)).map((t) => t.p)]);
for (const r of lab.tests) console.log(r[0], r[1], r[2].map((x) => (x < 1e-4 ? "<1e-4" : f(x))).join(" "));
console.log("== Pass table (500 reps seed 1)");
const PC = [["ideal", 0], ["biased", 0.51], ["biased", 0.52], ["sticky", 0.52], ["sticky", 0.55], ["lcg", 0]];
lab.pass = PC.map(([k, p]) => [k, p, Q.passRate(k, 10000, p, 500, 1).rates]);
for (const r of lab.pass) console.log(r[0], r[1], r[2].map((x) => f(100 * x, 1)).join(" "));
const fair1000 = Q.passRate("ideal", 10000, 0, 1000, 77).rates; console.log("fair 1000 samples seed 77:", fair1000.map((x) => f(100 * x, 1)).join(" "));
lab.fair1000 = fair1000;
console.log("0.02*sqrt(n):", f(0.02 * Math.sqrt(10000), 2), f(0.02 * Math.sqrt(100000), 2));
console.log("== Cert");
lab.cert = [0.75, 0.8, 0.85, 0.9, 0.95, 1].map((v) => { const S = Q.wernerS(v), h = Q.certifiedMinEntropy(S); return [v, S, h, Math.ceil(1000 / h)]; });
for (const r of lab.cert) console.log(r[0], f(r[1], 3), f(r[2]), r[3]);
console.log("S demo:", [2, 2.2, 2.5, 2.7, 2 * Math.SQRT2].map((S) => f(Q.certifiedMinEntropy(S))).join(" "), "zero v", f(1 / Math.SQRT2), "I=2.414:", f(Q.certifiedMinEntropy(2.414)));
console.log("blockSize:", [100, 1000, 2000, 10000, 100000].map((n) => [n, Q.blockSize(n), Math.floor(n / Q.blockSize(n))].join("/")).join(" "));
const lcg = Q.genLcgLow(10000, 5); console.log("LCG ex: mono", Q.monobit(lcg).p, "runs", Q.runsTest(lcg).p, "pairs alternate", lcg.slice(0, 12).join(""));
fs.writeFileSync("lab.json", JSON.stringify(lab));`;

const CHECK_LAB_OUT = `== Entropy table
0.5 1.0000 1.0000 0.2500 872 128.0 loss 0.0
0.55 0.9928 0.8625 0.2475 734 110.4 loss 17.6
0.6 0.9710 0.7370 0.2400 608 94.3 loss 33.7
0.7 0.8813 0.5146 0.2100 386 65.9 loss 62.1
0.8 0.7219 0.3219 0.1600 193 41.2 loss 86.8
0.9 0.4690 0.1520 0.0900 24 19.5 loss 108.5
0.99 0.0808 0.0145 0.0099 0 1.9 loss 126.1
2^(128-65.9) 5.06e+18 exponent 62.13
vnYield<=h2 on grid: true
p=.51 loss 3.657 hmin 0.9714
== NIST examples
mono 10 0.527089 (0.527089) mono100 0.109599 (0.109599) sobs 1.6000
block10 0.801252 (0.801252) block100 chi 7.2000 p 0.706438 (7.2, 0.706438)
runs10 7 0.147232 (0.147232) runs100 52 0.500798 (52, 0.500798)
special fns: 0.887537083982 0.479500122187 0.157299207050 0.00467773498105 0.0000220904969986 | 0.438578026081 0.261464129949 0.706438449641 0.753197965600 0.00276939571551
== von Neumann 400k
seed 1 p0.5 y0.2506 m0.4985 mp0.332 | p0.7 y0.2099 m0.4990 mp0.550 | p0.9 y0.0901 m0.5003 mp0.920 | p0.99 y0.0101 m0.4953 mp0.549
seed 2 p0.5 y0.2497 m0.5006 mp0.697 | p0.7 y0.2091 m0.4993 mp0.668 | p0.9 y0.0897 m0.5005 mp0.849 | p0.99 y0.0097 m0.5178 mp0.026
seed 3 p0.5 y0.2509 m0.4976 mp0.129 | p0.7 y0.2098 m0.4983 mp0.325 | p0.9 y0.0900 m0.4970 mp0.257 | p0.99 y0.0100 m0.4868 mp0.094
seed 7 p0.5 y0.2497 m0.5011 mp0.469 | p0.7 y0.2101 m0.5025 mp0.153 | p0.9 y0.0897 m0.5018 mp0.486 | p0.99 y0.0102 m0.5090 mp0.253
seed 11 p0.5 y0.2507 m0.5015 mp0.345 | p0.7 y0.2114 m0.5023 mp0.189 | p0.9 y0.0906 m0.5013 mp0.618 | p0.99 y0.0100 m0.4954 mp0.559
sticky seed 1 r0.5 m0.4996 runs0.108 | r0.6 m0.5013 runs<1e-4 | r0.7 m0.5009 runs<1e-4 | r0.8 m0.4987 runs<1e-4
sticky seed 2 r0.5 m0.5013 runs0.593 | r0.6 m0.5000 runs<1e-4 | r0.7 m0.5012 runs<1e-4 | r0.8 m0.5003 runs<1e-4
sticky seed 3 r0.5 m0.4991 runs0.208 | r0.6 m0.4977 runs<1e-4 | r0.7 m0.4977 runs<1e-4 | r0.8 m0.5016 runs<1e-4
== Hashing n=2000 p=.7
eps 32 m 965 raw ones 0.693 raw mono p 9.02e-67 hashed ones 0.4984 mono p 0.923 tests 0.923,0.629,0.481
eps 64 m 901 raw ones 0.693 raw mono p 9.02e-67 hashed ones 0.4939 mono p 0.714 tests 0.714,0.487,0.447
linearity true
exact n6 p.8 m2: 0.25005 0.24998 0.24998 0.24998 TV 4.800e-5 raw likeliest 0.2621 raw Hmin 1.932
== Tests table (10k, seed 5)
ideal 0 0.8259 0.1186 0.4688
biased 0.505 0.3271 0.1165 0.5047
biased 0.52 <1e-4 <1e-4 0.1081
sticky 0.52 0.0357 <1e-4 0.3674
sticky 0.55 0.3898 <1e-4 0.2135
lcg 0 1.0000 <1e-4 1.0000
== Pass table (500 reps seed 1)
ideal 0 99.0 99.4 98.6
biased 0.51 73.0 97.2 98.4
biased 0.52 7.6 50.4 88.2
sticky 0.52 98.8 8.0 96.6
sticky 0.55 98.0 0.0 76.4
lcg 0 100.0 0.0 100.0
fair 1000 samples seed 77: 99.2 99.3 99.2
0.02*sqrt(n): 2.00 6.32
== Cert
0.75 2.121 0.0474 21116
0.8 2.263 0.1136 8802
0.85 2.404 0.1968 5082
0.9 2.546 0.3072 3256
0.95 2.687 0.4723 2118
1 2.828 1.0000 1000
S demo: 0.0000 0.0825 0.2676 0.4928 1.0000 zero v 0.7071 I=2.414: 0.2034
blockSize: 100/20/5 1000/20/50 2000/21/95 10000/101/99 100000/1001/99
LCG ex: mono 1 runs 0 pairs alternate 010101010101`;

const CHECK_PY = `# Independent check of the quantum random number lab: NumPy, SciPy and Qiskit.
import json, math, sys
import numpy as np
from scipy.special import erfc, gammaincc
from scipy.linalg import toeplitz as sp_toeplitz
from scipy.stats import binom
lab = json.load(open(sys.argv[1]))
M32 = np.uint64(0xFFFFFFFF)

def mul32(a, b):
    return (a * b) & M32  # a, b < 2^32 so the product fits in uint64? no: use object-safe split below
def imul(a, b):
    a = a.astype(np.uint64); b = b.astype(np.uint64)
    lo = (a & np.uint64(0xFFFF)) * b
    hi = ((a >> np.uint64(16)) * b) & M32
    return (lo + (hi << np.uint64(16))) & M32

def mulberry_stream(seeds, n):
    """Vectorised port of mulberry32 from lib/quantum/sim.ts; one generator per seed, n draws each."""
    a = np.array(seeds, dtype=np.uint64) & M32
    out = np.empty((len(a), n))
    for i in range(n):
        a = (a + np.uint64(0x6D2B79F5)) & M32
        t = a
        t = imul(t ^ (t >> np.uint64(15)), t | np.uint64(1))
        t = t ^ ((t + imul(t ^ (t >> np.uint64(7)), t | np.uint64(61))) & M32)
        out[:, i] = (t ^ (t >> np.uint64(14))).astype(np.float64) / 4294967296.0
    return out

def gen(kind, n, param, seeds):
    if kind == "lcg":
        res = []
        for s in seeds:
            x = s & 0xFFFFFFFF; b = np.empty(n, dtype=np.int64)
            for i in range(n):
                x = (1664525 * x + 1013904223) & 0xFFFFFFFF; b[i] = x & 1
            res.append(b)
        return np.array(res)
    u = mulberry_stream(seeds, n)
    if kind in ("ideal", "biased"):
        return (u < (0.5 if kind == "ideal" else param)).astype(np.int64)
    out = np.empty_like(u, dtype=np.int64); out[:, 0] = u[:, 0] < 0.5
    for i in range(1, n):
        out[:, i] = np.where(u[:, i] < param, out[:, i - 1], 1 - out[:, i - 1])
    return out

def monobit(b):
    n = len(b); return erfc(abs(np.sum(2 * b - 1)) / math.sqrt(n) / math.sqrt(2))
def runs(b):
    n = len(b); pi = b.mean()
    if abs(pi - 0.5) >= 2 / math.sqrt(n): return 0.0
    v = 1 + int(np.sum(b[1:] != b[:-1]))
    return erfc(abs(v - 2 * n * pi * (1 - pi)) / (2 * math.sqrt(2 * n) * pi * (1 - pi)))
def block(b, M):
    N = len(b) // M; pis = b[:N * M].reshape(N, M).mean(axis=1)
    return gammaincc(N / 2, 4 * M * np.sum((pis - 0.5) ** 2) / 2)
def bsize(n): return max(20, n // 100 + 1)
def tests(b): return [monobit(b), runs(b), block(b, bsize(len(b)))]

worst = 0.0
def cmp(name, a, b, tol):
    global worst
    d = abs(a - b); worst = max(worst, d) if tol < 1e-6 else worst
    print(f"{name}: {a:.10g} vs {b:.10g} diff {d:.2e} {'OK' if d <= tol else 'FAIL'}")
    assert d <= tol, name

print("== NIST SP 800-22 worked examples, NumPy and SciPy")
ex100 = np.array(list("1100100100001111110110101010001000100001011010001100001000110100110001001100011001100010100010111000"), dtype=int)
arr = lambda s: np.array(list(s), dtype=int)
for name, val, ref in [("monobit 10", monobit(arr("1011010101")), 0.527089), ("monobit 100", monobit(ex100), 0.109599),
                       ("block 10 M=3", block(arr("0110011010"), 3), 0.801252), ("block 100 M=10", block(ex100, 10), 0.706438),
                       ("runs 10", runs(arr("1001101011")), 0.147232), ("runs 100", runs(ex100), 0.500798)]:
    cmp(name + " vs NIST", round(val, 6), ref, 0)
n = lab["nist"]
cmp("lab monobit 100", n["mono100"], monobit(ex100), 1e-12); cmp("lab block 10", n["block10"], block(arr("0110011010"), 3), 1e-12)
cmp("lab runs 100", n["runs100"]["p"], runs(ex100), 1e-12); cmp("lab block 100", n["block100"]["p"], block(ex100, 10), 1e-12)

print("== Special functions: lab output vs SciPy")
lab_erfc = [0.887537083982, 0.479500122187, 0.157299207050, 0.00467773498105, 0.0000220904969986]
for x, v in zip([0.1, 0.5, 1, 2, 3], lab_erfc): cmp(f"erfc({x})", v, erfc(x), 1e-11 * max(1, v) + 1e-15)
lab_q = [0.438578026081, 0.261464129949, 0.706438449641, 0.753197965600, 0.00276939571551]
for (a, x), v in zip([[0.5, 0.3], [1.5, 2], [5, 3.6], [50, 45], [3, 10]], lab_q): cmp(f"Q({a},{x})", v, gammaincc(a, x), 1e-11)

print("== Entropy table")
for p, h, hm, y, m, g in lab["entropy"]:
    hh = -p * math.log2(p) - (1 - p) * math.log2(1 - p) if 0 < p < 1 else 0
    hmm = -math.log2(max(p, 1 - p))
    cmp(f"h({p})", h, hh, 1e-12); cmp(f"Hmin({p})", hm, hmm, 1e-12)
    assert m == max(0, math.floor(1000 * hmm - 128)) and abs(y - p * (1 - p)) < 1e-15
print("hashed lengths and yields OK")

print("== Port of mulberry32: lab samples reproduced")
for k, p, ps in lab["tests"]:
    b = gen(k, 10000, p, [5])[0]
    for i, (lv, pv) in enumerate(zip(ps, tests(b))): cmp(f"tests {k} {p} #{i}", lv, pv, 1e-9)
for row in lab["vn"]:
    if row[0] != 3: continue
    for p, yld, mean, mp in row[1:]:
        x = gen("biased", 400000, p, [3])[0]; a, c = x[0:len(x) - 1:2], x[1::2]; y = a[a != c]
        cmp(f"VN seed 3 p {p} yield", yld, len(y) / len(x), 1e-12); cmp(f"VN seed 3 p {p} mean", mean, y.mean(), 1e-12)
for row in lab["sticky"]:
    if row[0] != 3: continue
    for r, mean, rp, L in row[1:]:
        x = gen("sticky", 400000, r, [3])[0]; a, c = x[0:len(x) - 1:2], x[1::2]; y = a[a != c]
        cmp(f"sticky r {r} mean", mean, y.mean(), 1e-12); cmp(f"sticky r {r} runs p", rp, runs(y[:20000]), 1e-9)

print("== Toeplitz hashing as a NumPy GF(2) matrix")
for eps in (32, 64):
    raw = gen("biased", 2000, 0.7, [3])[0]
    hm = -math.log2(0.7); m = math.floor(2000 * hm - 2 * eps)
    s = (mulberry_stream([1003], 2000 + m - 1)[0] < 0.5).astype(np.int64)
    # T[i, j] = s[i - j + n - 1]; scipy toeplitz(c, r) has T[i,j] = c[i-j] for i>=j and r[j-i] otherwise
    nn = 2000; c = s[nn - 1:nn - 1 + m]; r = s[nn - 1::-1]
    T = sp_toeplitz(c, r)
    out = (T @ raw) % 2
    L = lab[f"hash{eps}"]
    assert m == L["m"]; cmp(f"eps {eps} ones", L["ones"], out.mean(), 1e-12); cmp(f"eps {eps} monobit", L["p"], monobit(out), 1e-9); cmp(f"eps {eps} raw monobit (rel)", L["rawp"] / monobit(raw), 1.0, 1e-6)
# exact enumeration n=6, m=2, p=0.8 with matrices
prob = np.zeros(4)
X = np.array([[(x >> j) & 1 for j in range(6)] for x in range(64)])
W = np.prod(np.where(X == 1, 0.8, 0.2), axis=1)
for sd in range(128):
    s = np.array([(sd >> k) & 1 for k in range(7)])
    T = np.array([[s[i - j + 5] for j in range(6)] for i in range(2)])
    o = (X @ T.T) % 2; idx = o[:, 0] + 2 * o[:, 1]
    np.add.at(prob, idx, W / 128)
for i in range(4): cmp(f"exact output {i}", lab["exact"]["prob"][i], prob[i], 1e-12)
print("TV distance", 0.5 * np.abs(prob - 0.25).sum())

print("== Pass rates, vectorised over 500 seeds")
for k, p, rates in lab["pass"]:
    seeds = [1 + r * 104729 for r in range(500)]
    B = gen(k, 10000, p, seeds)
    res = np.array([[t >= 0.01 for t in tests(b)] for b in B]).mean(axis=0)
    for i in range(3): cmp(f"pass {k} {p} #{i}", rates[i], res[i], 1e-12)
cut = 2.5758293035489  # erfc(s/sqrt2) = 0.01
for p, lr in [(0.51, lab["pass"][1][2][0]), (0.52, lab["pass"][2][2][0])]:
    k_lo = math.ceil((10000 - cut * 100) / 2); k_hi = math.floor((10000 + cut * 100) / 2)
    exact = binom.cdf(k_hi, 10000, p) - binom.cdf(k_lo - 1, 10000, p)
    se = math.sqrt(exact * (1 - exact) / 500)
    print(f"monobit pass chance at p={p}: exact binomial {exact:.4f}, lab sample {lr:.3f}, z {(lr - exact) / se:.2f}")
    assert abs(lr - exact) < 3.5 * se

print("== CHSH bound and Werner states in Qiskit")
from qiskit.quantum_info import DensityMatrix, SparsePauliOp, Statevector
from qiskit import QuantumCircuit
bell = Statevector.from_label("00").evolve(QuantumCircuit(2).compose(QuantumCircuit.from_qasm_str('OPENQASM 2.0;include "qelib1.inc";qreg q[2];h q[0];cx q[0],q[1];')))
rho_b = DensityMatrix(bell)
a0, a1 = SparsePauliOp("Z"), SparsePauliOp("X")
b0 = (SparsePauliOp("Z") + SparsePauliOp("X")) * (1 / math.sqrt(2)); b1 = (SparsePauliOp("Z") - SparsePauliOp("X")) * (1 / math.sqrt(2))
chsh = (a0 ^ b0) + (a0 ^ b1) + (a1 ^ b0) - (a1 ^ b1)  # tensor order: qubit 1 ^ qubit 0, symmetric here
for v, S, h, runs_needed in lab["cert"]:
    rho = DensityMatrix(v * rho_b.data + (1 - v) * np.eye(4) / 4)
    Sq = float(np.real(rho.expectation_value(chsh)))
    Sq = min(Sq, 2 * math.sqrt(2))  # the lab clamps S at 2√2 the same way, since rounding can put it just above
    bound = lambda x: 1 - math.log2(1 + math.sqrt(max(0, 2 - x * x / 4))) if x > 2 else 0.0
    cmp(f"Werner v={v} S", S, Sq, 1e-12); cmp(f"Werner v={v} bound from the formula", h, bound(S), 1e-12)
    # the bound has an infinite slope at S = 2√2, so a 1e-15 change in S moves it by about 4e-8 there
    cmp(f"Werner v={v} bound from Qiskit's S", h, bound(Sq), 1e-7); assert runs_needed == math.ceil(1000 / bound(S))
print("Pironio's reported I = 2.414 gives", round(1 - math.log2(1 + math.sqrt(2 - 2.414 ** 2 / 4)), 4), "bits per run asymptotically; 3,016 events x that =", round(3016 * (1 - math.log2(1 + math.sqrt(2 - 2.414 ** 2 / 4)))))
qc = QuantumCircuit(1); qc.ry(2 * math.asin(math.sqrt(0.7)), 0)
p1 = Statevector(qc).probabilities()[1]
cmp("Qiskit Ry beam splitter P(1)", p1, 0.7, 1e-12); print("its min-entropy", -math.log2(max(p1, 1 - p1)))
print("max abs difference on exact comparisons:", f"{worst:.2e}")
print("ALL CHECKS PASSED")`;

const CHECK_PY_OUT = `== NIST SP 800-22 worked examples, NumPy and SciPy
monobit 10 vs NIST: 0.527089 vs 0.527089 diff 0.00e+00 OK
monobit 100 vs NIST: 0.109599 vs 0.109599 diff 0.00e+00 OK
block 10 M=3 vs NIST: 0.801252 vs 0.801252 diff 0.00e+00 OK
block 100 M=10 vs NIST: 0.706438 vs 0.706438 diff 0.00e+00 OK
runs 10 vs NIST: 0.147232 vs 0.147232 diff 0.00e+00 OK
runs 100 vs NIST: 0.500798 vs 0.500798 diff 0.00e+00 OK
lab monobit 100: 0.1095985834 vs 0.1095985834 diff 3.78e-14 OK
lab block 10: 0.8012519569 vs 0.8012519569 diff 9.99e-16 OK
lab runs 100: 0.5007979179 vs 0.5007979179 diff 2.14e-14 OK
lab block 100: 0.7064384496 vs 0.7064384496 diff 0.00e+00 OK
== Special functions: lab output vs SciPy
erfc(0.1): 0.887537084 vs 0.887537084 diff 2.85e-13 OK
erfc(0.5): 0.4795001222 vs 0.4795001222 diff 4.65e-14 OK
erfc(1): 0.1572992071 vs 0.1572992071 diff 2.85e-13 OK
erfc(2): 0.004677734981 vs 0.004677734981 diff 2.73e-15 OK
erfc(3): 2.2090497e-05 vs 2.2090497e-05 diff 1.46e-17 OK
Q(0.5,0.3): 0.4385780261 vs 0.4385780261 diff 2.78e-16 OK
Q(1.5,2): 0.2614641299 vs 0.2614641299 diff 1.11e-13 OK
Q(5,3.6): 0.7064384496 vs 0.7064384496 diff 2.81e-13 OK
Q(50,45): 0.7531979656 vs 0.7531979656 diff 1.70e-13 OK
Q(3,10): 0.002769395716 vs 0.002769395716 diff 1.58e-15 OK
== Entropy table
h(0.5): 1 vs 1 diff 0.00e+00 OK
Hmin(0.5): 1 vs 1 diff 0.00e+00 OK
h(0.55): 0.992774454 vs 0.992774454 diff 0.00e+00 OK
Hmin(0.55): 0.8624964763 vs 0.8624964763 diff 0.00e+00 OK
h(0.6): 0.9709505945 vs 0.9709505945 diff 0.00e+00 OK
Hmin(0.6): 0.7369655942 vs 0.7369655942 diff 0.00e+00 OK
h(0.7): 0.8812908992 vs 0.8812908992 diff 0.00e+00 OK
Hmin(0.7): 0.5145731728 vs 0.5145731728 diff 0.00e+00 OK
h(0.8): 0.7219280949 vs 0.7219280949 diff 0.00e+00 OK
Hmin(0.8): 0.3219280949 vs 0.3219280949 diff 0.00e+00 OK
h(0.9): 0.4689955936 vs 0.4689955936 diff 0.00e+00 OK
Hmin(0.9): 0.1520030934 vs 0.1520030934 diff 0.00e+00 OK
h(0.99): 0.0807931359 vs 0.0807931359 diff 0.00e+00 OK
Hmin(0.99): 0.0144995697 vs 0.0144995697 diff 0.00e+00 OK
hashed lengths and yields OK
== Port of mulberry32: lab samples reproduced
tests ideal 0 #0: 0.8258711547 vs 0.8258711547 diff 7.44e-15 OK
tests ideal 0 #1: 0.1186437646 vs 0.1186437646 diff 3.81e-14 OK
tests ideal 0 #2: 0.4687955077 vs 0.4687955077 diff 7.27e-15 OK
tests biased 0.505 #0: 0.3270861187 vs 0.3270861187 diff 2.89e-14 OK
tests biased 0.505 #1: 0.1164721763 vs 0.1164721763 diff 3.79e-14 OK
tests biased 0.505 #2: 0.5047223841 vs 0.5047223841 diff 4.44e-16 OK
tests biased 0.52 #0: 1.560292008e-05 vs 1.560292008e-05 diff 6.51e-19 OK
tests biased 0.52 #1: 0 vs 0 diff 0.00e+00 OK
tests biased 0.52 #2: 0.1080800711 vs 0.1080800711 diff 2.57e-15 OK
tests sticky 0.52 #0: 0.03572884113 vs 0.03572884113 diff 1.60e-15 OK
tests sticky 0.52 #1: 1.887609281e-05 vs 1.887609281e-05 diff 8.20e-19 OK
tests sticky 0.52 #2: 0.3674088696 vs 0.3674088696 diff 5.50e-15 OK
tests sticky 0.55 #0: 0.3897890425 vs 0.3897890425 diff 2.63e-14 OK
tests sticky 0.55 #1: 2.15447241e-25 vs 2.15447241e-25 diff 9.69e-39 OK
tests sticky 0.55 #2: 0.2135140147 vs 0.2135140147 diff 3.50e-15 OK
tests lcg 0 #0: 1 vs 1 diff 0.00e+00 OK
tests lcg 0 #1: 0 vs 0 diff 0.00e+00 OK
tests lcg 0 #2: 1 vs 1 diff 0.00e+00 OK
VN seed 3 p 0.5 yield: 0.2509325 vs 0.2509325 diff 0.00e+00 OK
VN seed 3 p 0.5 mean: 0.4976039373 vs 0.4976039373 diff 0.00e+00 OK
VN seed 3 p 0.7 yield: 0.2097675 vs 0.2097675 diff 0.00e+00 OK
VN seed 3 p 0.7 mean: 0.4983016912 vs 0.4983016912 diff 0.00e+00 OK
VN seed 3 p 0.9 yield: 0.0899725 vs 0.0899725 diff 0.00e+00 OK
VN seed 3 p 0.9 mean: 0.4970129762 vs 0.4970129762 diff 0.00e+00 OK
VN seed 3 p 0.99 yield: 0.010005 vs 0.010005 diff 0.00e+00 OK
VN seed 3 p 0.99 mean: 0.4867566217 vs 0.4867566217 diff 0.00e+00 OK
sticky r 0.5 mean: 0.4990879387 vs 0.4990879387 diff 0.00e+00 OK
sticky r 0.5 runs p: 0.2081314907 vs 0.2081314907 diff 3.42e-14 OK
sticky r 0.6 mean: 0.4976553488 vs 0.4976553488 diff 0.00e+00 OK
sticky r 0.6 runs p: 1.730041206e-56 vs 1.730041206e-56 diff 5.82e-70 OK
sticky r 0.7 mean: 0.497740737 vs 0.497740737 diff 0.00e+00 OK
sticky r 0.7 runs p: 1.047740835e-147 vs 1.047740835e-147 diff 5.99e-161 OK
sticky r 0.8 mean: 0.5015538068 vs 0.5015538068 diff 0.00e+00 OK
sticky r 0.8 runs p: 1.396486113e-255 vs 1.396486113e-255 diff 4.83e-269 OK
== Toeplitz hashing as a NumPy GF(2) matrix
eps 32 ones: 0.4984455959 vs 0.4984455959 diff 0.00e+00 OK
eps 32 monobit: 0.923065168 vs 0.923065168 diff 3.33e-15 OK
eps 32 raw monobit (rel): 1 vs 1 diff 4.96e-14 OK
eps 64 ones: 0.4938956715 vs 0.4938956715 diff 0.00e+00 OK
eps 64 monobit: 0.714019518 vs 0.714019518 diff 1.23e-14 OK
eps 64 raw monobit (rel): 1 vs 1 diff 4.96e-14 OK
exact output 0: 0.250048 vs 0.250048 diff 0.00e+00 OK
exact output 1: 0.249984 vs 0.249984 diff 0.00e+00 OK
exact output 2: 0.249984 vs 0.249984 diff 0.00e+00 OK
exact output 3: 0.249984 vs 0.249984 diff 0.00e+00 OK
TV distance 4.799999999718918e-05
== Pass rates, vectorised over 500 seeds
pass ideal 0 #0: 0.99 vs 0.99 diff 0.00e+00 OK
pass ideal 0 #1: 0.994 vs 0.994 diff 0.00e+00 OK
pass ideal 0 #2: 0.986 vs 0.986 diff 0.00e+00 OK
pass biased 0.51 #0: 0.73 vs 0.73 diff 0.00e+00 OK
pass biased 0.51 #1: 0.972 vs 0.972 diff 0.00e+00 OK
pass biased 0.51 #2: 0.984 vs 0.984 diff 0.00e+00 OK
pass biased 0.52 #0: 0.076 vs 0.076 diff 0.00e+00 OK
pass biased 0.52 #1: 0.504 vs 0.504 diff 0.00e+00 OK
pass biased 0.52 #2: 0.882 vs 0.882 diff 0.00e+00 OK
pass sticky 0.52 #0: 0.988 vs 0.988 diff 0.00e+00 OK
pass sticky 0.52 #1: 0.08 vs 0.08 diff 0.00e+00 OK
pass sticky 0.52 #2: 0.966 vs 0.966 diff 0.00e+00 OK
pass sticky 0.55 #0: 0.98 vs 0.98 diff 0.00e+00 OK
pass sticky 0.55 #1: 0 vs 0 diff 0.00e+00 OK
pass sticky 0.55 #2: 0.764 vs 0.764 diff 0.00e+00 OK
pass lcg 0 #0: 1 vs 1 diff 0.00e+00 OK
pass lcg 0 #1: 0 vs 0 diff 0.00e+00 OK
pass lcg 0 #2: 1 vs 1 diff 0.00e+00 OK
monobit pass chance at p=0.51: exact binomial 0.7157, lab sample 0.730, z 0.71
monobit pass chance at p=0.52: exact binomial 0.0762, lab sample 0.076, z -0.02
== CHSH bound and Werner states in Qiskit
Werner v=0.75 S: 2.121320344 vs 2.121320344 diff 8.88e-16 OK
Werner v=0.75 bound from the formula: 0.04735753858 vs 0.04735753858 diff 0.00e+00 OK
Werner v=0.75 bound from Qiskit's S: 0.04735753858 vs 0.04735753858 diff 3.33e-16 OK
Werner v=0.8 S: 2.2627417 vs 2.2627417 diff 1.33e-15 OK
Werner v=0.8 bound from the formula: 0.1136229963 vs 0.1136229963 diff 0.00e+00 OK
Werner v=0.8 bound from Qiskit's S: 0.1136229963 vs 0.1136229963 diff 6.66e-16 OK
Werner v=0.85 S: 2.404163056 vs 2.404163056 diff 8.88e-16 OK
Werner v=0.85 bound from the formula: 0.1967868356 vs 0.1967868356 diff 0.00e+00 OK
Werner v=0.85 bound from Qiskit's S: 0.1967868356 vs 0.1967868356 diff 5.55e-16 OK
Werner v=0.9 S: 2.545584412 vs 2.545584412 diff 8.88e-16 OK
Werner v=0.9 bound from the formula: 0.3071787926 vs 0.3071787926 diff 0.00e+00 OK
Werner v=0.9 bound from Qiskit's S: 0.3071787926 vs 0.3071787926 diff 7.77e-16 OK
Werner v=0.95 S: 2.687005769 vs 2.687005769 diff 8.88e-16 OK
Werner v=0.95 bound from the formula: 0.4723410496 vs 0.4723410496 diff 0.00e+00 OK
Werner v=0.95 bound from Qiskit's S: 0.4723410496 vs 0.4723410496 diff 1.33e-15 OK
Werner v=1 S: 2.828427125 vs 2.828427125 diff 8.88e-16 OK
Werner v=1 bound from the formula: 1 vs 1 diff 0.00e+00 OK
Werner v=1 bound from Qiskit's S: 1 vs 0.999999957 diff 4.30e-08 OK
Pironio's reported I = 2.414 gives 0.2034 bits per run asymptotically; 3,016 events x that = 613
Qiskit Ry beam splitter P(1): 0.7 vs 0.7 diff 1.11e-16 OK
its min-entropy 0.5145731728297581
max abs difference on exact comparisons: 4.30e-08
ALL CHECKS PASSED`;

export const guides: QrngGuide[] = [
  {
    slug: "what-is-a-quantum-random-number-generator",
    title: "What is a quantum random number generator?",
    summary: "A quantum random number generator turns a measurement whose result is not determined beforehand into bits. This guide explains the source, why it differs from software, and why raw bits still need processing.",
    minutes: 8,
    sections: [
      {
        h: "Two kinds of randomness",
        p: [
          "A software generator, a pseudo-random one, is a deterministic procedure. Give it the same starting value, the seed, and it produces the same sequence every time. Its output can pass every statistical test and still be fully predictable by anyone who knows the seed and the algorithm. The seeded generator in this lab is exactly that: it passes the tests in the third tab because it is a good one, not because it is unpredictable.",
          "A quantum random number generator uses a physical process whose outcome, according to quantum theory, is not fixed before it is measured. The simplest picture is a single photon at a beam splitter. The photon is detected in one of the two outputs, and quantum theory gives only the probabilities. The review by Ma, Yuan, Cao, Qi and Zhang, in the sources, describes other schemes that time the arrival of photons, measure the vacuum noise of a light field, or read the phase noise of a laser.",
        ],
      },
      {
        h: "From a physical signal to bits",
        list: [
          "Source. A photon, a laser or another quantum process gives a signal with some randomness in it.",
          "Detection. A detector turns the signal into numbers. Detectors have noise, dead time and bias.",
          "Digitisation. The numbers become raw bits. If the beam splitter is not exactly balanced, the raw bits are biased, as the first tab shows.",
          "Post-processing. An extractor turns the raw bits into fewer bits that are close to uniform. The next guides cover two of them.",
          "Checks. Statistical tests run on the output to catch gross failures.",
        ],
      },
      {
        h: "What raw bits look like",
        p: [
          "Take an unbalanced splitter with chance p = 0.7 of one output. Each raw bit has Shannon entropy 0.8813 bits but min-entropy only 0.5146 bits. A 128-bit string of such bits is worth about 65.9 bits of guessing resistance for an attacker who knows p, my own arithmetic from the formula in the next guide, rather than 128. The table gives more cases.",
        ],
        table: "entropy",
      },
      {
        h: "What a quantum source does and does not give you",
        list: [
          "It gives randomness that does not come from a seed that someone could have copied. That is a different guarantee from passing a test.",
          "It does not give uniform bits. Imperfect devices bias the output, and classical noise in the detector can add predictable parts.",
          "It does not certify itself. Whether the output is quantum random depends on trusting the device, unless a Bell test is used, as the last-but-one guide describes.",
          "Most applications do not need it. Cryptographic software commonly seeds a generator from operating-system entropy, and the myths page on this site discusses when a quantum source matters.",
        ],
        callout: "A quantum source is random by physics. A pseudo-random one is random by appearance. Neither the tests nor the bits themselves say which one you have.",
      },
    ],
    tryIt: [
      { label: "Lab, Source tab: slide p and read the two entropies", href: "/quantum-random-number-lab" },
      { label: "Dictionary: Quantum random number generator", href: "/dictionary/quantum-random-number-generator" },
      { label: "Circuit Builder: random number generator example", href: "/circuit-builder/examples#random-number-generator" },
    ],
    faq: [
      { q: "Is a Hadamard gate and a measurement a quantum random number generator?", a: "It is the textbook picture of one. A real device has to be built, calibrated and checked, and its raw output is rarely perfectly fair." },
      { q: "Can a quantum computer simulator generate quantum random numbers?", a: "No. A simulator on classical hardware uses a pseudo-random generator to imitate the measurement." },
      { q: "Do I need one for everyday security?", a: "Usually not. See the myths page for the argument." },
    ],
    related: ["entropy-bias-and-min-entropy", "von-neumann-and-randomness-extraction", "what-statistical-tests-cannot-prove"],
  },
  {
    slug: "entropy-bias-and-min-entropy",
    title: "Entropy, bias and min-entropy",
    summary: "Shannon entropy measures average surprise, and min-entropy measures how well the best guess does. For a biased bit the second is smaller, and it is the one that sets security.",
    minutes: 8,
    sections: [
      {
        h: "Two entropies",
        p: [
          "For a bit that is 1 with chance p, the Shannon entropy is h(p) = −p log₂ p − (1 − p) log₂(1 − p). It is the average number of fair bits' worth of surprise. The min-entropy is −log₂ max(p, 1 − p), the surprise of the likeliest value. It is the right measure for an attacker, because an attacker guesses the likeliest value first, and succeeds with chance max(p, 1 − p).",
          "The two agree at p = 1/2, where both are 1. For any other p, the min-entropy is smaller. At p = 0.7 the Shannon entropy is 0.8813 and the min-entropy 0.5146. At p = 0.9 they are 0.4690 and 0.1520.",
        ],
        formula: ["h(p) = −p log₂ p − (1 − p) log₂(1 − p)", "H_min(p) = −log₂ max(p, 1 − p)"],
      },
      {
        h: "n bits",
        p: [
          "For n independent bits with the same bias, the likeliest string is the one that repeats the likelier bit n times, with chance max(p, 1 − p)^n. So the min-entropy is n times the per-bit value. A 128-bit string from a p = 0.7 source has 128 × 0.5146 = 65.9 bits of min-entropy, and an attacker who knows p guesses it with chance 2^−65.9, which is about 2^62, roughly 5×10^18, times better than 2^−128 would suggest. The table shows the guess resistance for several biases.",
        ],
        table: "entropy",
      },
      {
        h: "A small bias is not small",
        p: [
          "At p = 0.55 the bias looks mild, but 128 bits are worth 110.4 bits, a loss of 17.6 bits of guessing resistance. At p = 0.6 the loss is 33.7 bits. For small bias the min-entropy loss per bit grows in proportion to the bias, while the Shannon loss grows with its square, which is another reason the two should not be confused. This is why practical designs measure the bias of the device and extract accordingly, and do not assume it is zero.",
          "The lab’s Source tab draws 2,000 raw bits and shows the sample fraction of ones next to the exact entropies. For small samples the observed fraction wanders, so the bias of a device has to be estimated from long runs and with an uncertainty, and the estimate feeds the extractor.",
        ],
      },
      {
        h: "Extraction cannot beat the entropy",
        list: [
          "No extractor can output more fair bits than the source holds in entropy. The von Neumann scheme, in the next guide, stays below the Shannon entropy: the lab checks that p(1 − p) is below h(p) for every p from 0.01 to 0.99.",
          "Seeded hashing aims at the min-entropy, which is lower, and gives a guarantee that holds against the best guess.",
          "If the bits are correlated, these per-bit formulas do not apply. The entropy of the whole string has to be bounded another way.",
        ],
        callout: "Shannon entropy is the average, min-entropy is the best guess. Security uses the second. 128 bits at p = 0.7 are worth 65.9 bits.",
      },
    ],
    tryIt: [
      { label: "Lab, Source tab: compare the three lines on the chart", href: "/quantum-random-number-lab" },
      { label: "Future: Quantum randomness", href: "/future/quantum-randomness-future" },
    ],
    faq: [
      { q: "Why not just use Shannon entropy?", a: "It overstates what an attacker faces. Two sources with the same Shannon entropy can have very different min-entropy." },
      { q: "Is min-entropy the same as guessing probability?", a: "It is the logarithm of it. Min-entropy of k bits means the best guess succeeds with chance 2^−k." },
      { q: "What if p is not known?", a: "It has to be bounded from measurements or from a device model. A wrong bound gives an unsafe output length." },
    ],
    related: ["what-is-a-quantum-random-number-generator", "von-neumann-and-randomness-extraction", "seeded-hashing-and-the-leftover-hash-lemma"],
  },
  {
    slug: "von-neumann-and-randomness-extraction",
    title: "Von Neumann and randomness extraction",
    summary: "Pair the bits, keep 01 and 10, discard the rest. For independent bits the output is exactly fair whatever p is. This guide computes the yield and shows where the method breaks.",
    minutes: 8,
    sections: [
      {
        h: "The method",
        p: [
          "Read the raw bits two at a time. A pair 01 outputs 0, and a pair 10 outputs 1. A pair 00 or 11 outputs nothing. For independent bits with chance p of a 1, the chance of 01 is (1 − p)p, and the chance of 10 is p(1 − p). They are equal, so given that a pair is kept, the output bit is fair, whatever p is. This is the von Neumann extractor, from a 1951 note by John von Neumann that Zhou and Bruck, in the sources, describe and cite. It needs no knowledge of p.",
          "A pair is kept with chance 2p(1 − p), and uses two input bits. So the output per input bit is p(1 − p), the efficiency pq that Zhou and Bruck give. At p = 0.5 that is 0.25, at p = 0.7 it is 0.21, at p = 0.9 it is 0.09 and at p = 0.99 it is 0.0099.",
        ],
        formula: ["yield per input bit = p (1 − p)"],
      },
      {
        h: "Checked by simulation",
        p: [
          "The lab generated 400,000 independent bits with seed 3 for each of four values of p and ran the extractor. The measured yields are 0.2509, 0.2098, 0.0900 and 0.0100, against 0.2500, 0.2100, 0.0900 and 0.0099 from the formula. The share of ones in the outputs is 0.4976, 0.4983, 0.4970 and 0.4868, and the frequency test passes in every case. The last, at p = 0.99, has only about 4,000 output bits, so its share of ones is noisier. A separate NumPy run in the last guide, with its own random numbers, gives yields 0.2507, 0.2106 and 0.0896 and output means near 0.5.",
          "The yield is wasteful. Even at p = 0.5 it keeps a quarter of the input. It is also always below the Shannon entropy h(p), which is the most any method could extract per bit. The lab checks p(1 − p) ≤ h(p) over a grid of p values. At p = 0.7 the extractor yields 0.21 bits per input bit against an entropy of 0.8813.",
        ],
        table: "entropy",
      },
      {
        h: "Where it breaks",
        p: [
          "The argument that 01 and 10 are equally likely uses independence. If neighbouring bits depend on each other, the pairs are not independent and the output is not guaranteed to be fair or independent.",
          "The lab’s sticky source repeats the previous bit with chance r. Run through the extractor at 400,000 inputs with seed 3, the output has a fair share of ones for every r tried, 0.4991, 0.4977, 0.4977 and 0.5016 for r = 0.5, 0.6, 0.7 and 0.8. But the runs test on the first 20,000 output bits gives p-values 0.208 at r = 0.5 and below 0.0001 for r = 0.6, 0.7 and 0.8. The output is balanced and still not random, because the outputs inherit the correlation. A frequency test alone would call it fine.",
        ],
      },
      {
        h: "When to use it",
        list: [
          "When the bits are independent, the bias is unknown or drifts, and the loss of most of the data is acceptable.",
          "Not when there are correlations from the detector, such as dead time or afterpulses, unless they are removed first.",
          "Seeded hashing, the next guide, keeps more of the data and handles weaker assumptions, at the cost of needing a min-entropy bound and a seed.",
        ],
        callout: "Von Neumann: pairs 01 and 10 become 0 and 1. Exactly fair for independent bits, yield p(1 − p) per input bit, and broken by correlation even when the output looks balanced.",
      },
    ],
    tryIt: [
      { label: "Lab, Extraction tab: switch the source to Sticky and read the runs column", href: "/quantum-random-number-lab" },
    ],
    faq: [
      { q: "Does it need p?", a: "No. Any fixed p gives fair output for independent bits. That is its main appeal." },
      { q: "Why is the output at p = 0.99 noisier?", a: "Only 0.99% of the input survives, so the same input gives far fewer output bits to estimate a fraction from." },
      { q: "Can it be iterated to waste less?", a: "Yes. Zhou and Bruck cite a 1992 procedure by Peres that iterates von Neumann’s method on the information it discards. This page does not implement it." },
    ],
    related: ["entropy-bias-and-min-entropy", "seeded-hashing-and-the-leftover-hash-lemma", "nist-style-statistical-tests"],
  },
  {
    slug: "seeded-hashing-and-the-leftover-hash-lemma",
    title: "Seeded hashing and the leftover hash lemma",
    summary: "Multiplying the raw bits by a random Toeplitz matrix gives near-uniform output of about n·Hmin minus a margin. This guide implements it, checks it exactly on a small case, and states what the lemma assumes.",
    minutes: 9,
    sections: [
      {
        h: "The idea",
        p: [
          "A two-universal hash function family, in the definition Frauchiger, Renner and Troyer give, has the property that any two different inputs collide with chance at most 1/2^m under a randomly chosen member of the family. The leftover hash lemma, as Ma, Xu, Xu, Tan, Qi and Lo state it for Toeplitz hashing, says that if the raw string has min-entropy at least k, hashing it to m bits with a randomly chosen member gives an output, together with the seed, within ε = 2^((m − k)/2) of uniform. Solving for m gives their output length m = k − 2 log₂(1/ε), where ε is the allowed distance from uniform. For n independent bits k = n·H_min, which gives the formula below.",
          "The Toeplitz family is a simple choice. A random seed of n + m − 1 bits, the length Ma and colleagues give, fills an m × n matrix whose entries are constant along each diagonal. Each output bit is the XOR of the input bits selected by one row, an arithmetic over two values with no carries.",
        ],
        formula: ["output length  m = floor( n · H_min − 2 · log₂(1/ε) )"],
      },
      {
        h: "What the lab did",
        p: [
          "Take n = 2,000 raw bits with p = 0.7. The min-entropy per bit is 0.5146, and with ε = 2^−32 the length formula gives m = 965. With the Extraction tab’s seeds, 3 for the raw bits and 1003 for the matrix, the raw input has 69.3% ones and fails the frequency test with a p-value of 9 × 10⁻⁶⁷. The 965 hashed bits have 49.84% ones and a frequency p-value of 0.923, and they pass the runs and block tests too. At the tab’s default margin of 2^−64 the output is 901 bits.",
          "Two further checks support the code. First, the hash is linear: with the same seed, hashing the XOR of two inputs gives the XOR of the two hashes, which the lab confirmed on random inputs. Second, a case small enough to enumerate. With n = 6 raw bits at p = 0.8 and m = 2 output bits, the lab summed over all 2^7 seeds and all 64 inputs, weighted by their exact probabilities. The four output values had probabilities 0.25005, 0.24998, 0.24998 and 0.24998, a distance from uniform of 0.000048. The raw string’s likeliest value has chance 0.2621, so the hash removed the bias. The raw min-entropy there is 1.93 bits, and m = 2 is slightly above it, so this is an illustration of near-uniformity, not of the length formula.",
        ],
        table: "entropy",
      },
      {
        h: "What the lemma needs",
        list: [
          "A lower bound on the min-entropy of the whole raw string. For independent bits it is n times the per-bit value, and the bias must be measured or bounded. A wrong bound gives output that is not as random as claimed.",
          "A seed that is uniformly random and independent of the raw bits. The seed is long, n + m − 1 bits here. Frauchiger, Renner and Troyer choose the hash function once, with randomness independent of the device, and reuse the same function for all blocks. Whether that is safe in another design depends on that design’s own security argument.",
          "Side information. Frauchiger, Renner and Troyer treat noise that someone else might know as side information, and replace the min-entropy by a conditional min-entropy, H_min(X|E), including the case where the side information is quantum. This lab does not model it.",
        ],
        callout: "Seeded hashing keeps about n·Hmin − 2 log₂(1/ε) bits, much more than von Neumann at the same bias, but it needs a min-entropy bound and a random seed.",
      },
    ],
    tryIt: [
      { label: "Lab, Extraction tab: set p = 0.7, n = 2,000, margin 2^−32", href: "/quantum-random-number-lab" },
    ],
    faq: [
      { q: "Why Toeplitz?", a: "It is cheap to describe, needs a short seed for its output size, and belongs to a universal family. Other families exist." },
      { q: "What does ε mean?", a: "The allowed distance of the output from perfectly uniform. Smaller ε costs more output length, 2 log₂(1/ε) bits." },
      { q: "Does hashing add randomness?", a: "No. It concentrates what is there. The output is never longer than the entropy allows." },
    ],
    related: ["von-neumann-and-randomness-extraction", "entropy-bias-and-min-entropy", "what-statistical-tests-cannot-prove"],
  },
  {
    slug: "nist-style-statistical-tests",
    title: "NIST-style statistical tests",
    summary: "Three tests: the share of ones, the number of runs, and the share of ones in blocks. This guide gives their formulas, how the lab checked them against the published examples, and what a pass rate of 99% means.",
    minutes: 9,
    sections: [
      {
        h: "Three tests",
        list: [
          "Frequency (monobit). Count +1 for each 1 and −1 for each 0 and sum, S. The statistic is |S|/√n and the p-value is erfc(|S|/√(2n)).",
          "Runs. A run is an unbroken stretch of equal bits. With π the share of ones and V the number of runs, the p-value is erfc(|V − 2nπ(1 − π)| / (2√(2n) π(1 − π))). The test needs |π − 1/2| below 2/√n, otherwise it is not run and counts as a fail.",
          "Block frequency. Split into blocks of M bits and compute the share of ones in each, π_i. The statistic is χ² = 4M Σ(π_i − 1/2)², and the p-value is the upper regularised incomplete gamma function Q(N/2, χ²/2) for N blocks. The lab picks the smallest M that meets NIST’s advice, M ≥ 20, M > n/100 and fewer than 100 blocks, which is 101 bits for 10,000.",
        ],
        p: ["These follow NIST SP 800-22 Revision 1a, sections 2.1 to 2.3, which also gives the rule that a p-value below 0.01 means the sequence is judged non-random. A p-value is the chance that a perfect source gives a result at least this extreme. The lab counts a p-value below 0.01 as a fail."],
      },
      {
        h: "How the lab was checked",
        p: [
          "SP 800-22 works two examples for each test, and they were checked against the document itself. For the frequency test, the 10-bit string 1011010101 gives a p-value of 0.527089 and a 100-bit string gives 0.109599. For the runs test, the 10-bit string 1001101011 gives 0.147232 and the same 100-bit string gives 0.500798. For block frequency, the string 0110011010 with M = 3 gives 0.801252, and the 100-bit string with M = 10 gives χ² = 7.2 and 0.706438. The lab’s code reproduces all six to six digits, and so does an independent NumPy version. The special functions were also compared with SciPy at five arguments each for the complementary error function and the incomplete gamma function, and agree to at least twelve decimal places.",
          "One detail did not match. The lab used a block size of exactly one hundredth of the length, which for 10,000 bits gives 100 blocks of 100 bits, on the boundary of two of NIST’s three conditions. The code now uses the smallest size that meets all three. That moved the block column of the two tables a little and changed no conclusion. The document prints the runs prerequisite for its 100-bit example as τ = 0.02, where its own formula 2/√n gives 0.2; the example passes either way.",
        ],
      },
      {
        h: "False alarms and power",
        p: [
          "A fair source fails each test one time in a hundred by design. Over 1,000 samples of 10,000 bits from the seeded generator, the pass rates were 99.2%, 99.3% and 99.2% in a recorded run with seed 77, and over the 500 samples of the table below they were 99.0%, 99.4% and 98.6%. So a single fail is weak evidence. A reasonable use is to run many samples and look at the pass rate, or at the whole set of p-values.",
          "The tests differ in what they detect. The table gives one sample of each flaw, and the next table gives pass rates over 500 samples.",
        ],
        table: "tests",
      },
      {
        h: "Pass rates over 500 samples",
        table: "pass",
        p: [
          "A bias of p = 0.51 passes the frequency test 73% of the time at 10,000 bits, so a short test misses it often. At p = 0.52 it passes 7.6%. The sticky source at r = 0.52 passes the frequency test 98.8% of the time and the runs test only 8%. The low bit of the congruential generator passes frequency and block tests every time and fails runs every time. No one test sees all flaws.",
        ],
        callout: "Frequency, runs and block tests check different things. A fair source passes each about 99% of the time. A pass is evidence of no gross flaw, nothing more.",
      },
    ],
    tryIt: [
      { label: "Lab, Tests tab: pick each source and press Repeat on 300 samples", href: "/quantum-random-number-lab" },
    ],
    faq: [
      { q: "Is the suite complete?", a: "No. The full NIST suite has many more tests, and the lab implements three." },
      { q: "Why does the runs test return zero sometimes?", a: "It requires the share of ones to be close to a half first. If that fails, the test reports p = 0 as in the NIST description." },
      { q: "Does a p-value near 1 mean the source is good?", a: "No. The low bit of the congruential generator gives 1.0000 on frequency because it alternates perfectly, which is too regular." },
    ],
    related: ["what-statistical-tests-cannot-prove", "von-neumann-and-randomness-extraction", "run-a-randomness-calculation-in-code"],
  },
  {
    slug: "what-statistical-tests-cannot-prove",
    title: "What statistical tests cannot prove",
    summary: "A seeded software generator passes the tests and is fully predictable. This guide separates statistical quality from unpredictability and says what each evidence can and cannot support.",
    minutes: 8,
    sections: [
      {
        h: "Looks random is not unpredictable",
        p: [
          "The seeded generator in the lab passes all three tests at the rates a fair source should. It is a short deterministic program. Anyone who knows its seed can reproduce every bit. Statistical tests ask whether the bits have the properties of a fair source, and a good pseudo-random generator is designed to have them. A test can reject a source. It cannot confirm that a source is unpredictable. The review by Ma and colleagues, in the sources, puts it plainly: testing a generator from its outputs can never stop a malicious generator from producing a fixed string chosen in advance to pass.",
          "The same holds in reverse for a real quantum source. Its output can fail a test through bias or detector artefacts, and still be quantum in origin. The tests measure the output. They do not measure the origin.",
        ],
        table: "tests",
      },
      {
        h: "What each kind of evidence can support",
        list: [
          "Statistical tests: that nothing gross is wrong with the bits.",
          "A device model and calibration: that the source has at least some min-entropy, which feeds an extractor.",
          "An extractor with a proof: that output of a stated length is close to uniform, given the entropy bound and a good seed.",
          "A Bell test: that outputs are unpredictable under assumptions about the setup, and without trusting the inner workings of the devices. The next guide covers it.",
        ],
      },
      {
        h: "Weak flaws and short samples",
        p: [
          "The pass table shows that small flaws pass often. A bias of p = 0.51 passes the frequency test 73% of the time at 10,000 bits. Yet at that bias 128 bits lose about 3.7 bits of guessing resistance, by the min-entropy formula, and that loss is what an attacker cares about. The test is a poor measure of it.",
          "The pass rates also depend on the sample length. The frequency statistic for bias 0.51 is 0.02 √n, which is 2.0 at 10,000 bits, near the 1% cutoff of 2.58, and 6.3 at 100,000 bits, so a longer sample would catch it. The lab’s tables use 10,000 bits.",
        ],
        table: "pass",
      },
      {
        h: "A sensible stack",
        list: [
          "Characterise the source and bound its min-entropy with a model and measurements.",
          "Extract with a proven method, with a margin for error.",
          "Run continuous health tests on the raw data, to catch the device failing in operation. NIST SP 800-90B, in the sources, covers health testing of entropy sources.",
          "Run statistical tests as a sanity check, and treat a fail as a reason to investigate.",
          "Use certification only where a Bell test or similar is practical and the assumptions are accepted.",
        ],
        callout: "Tests can reject a source. They cannot show that a source is unpredictable. Entropy bounds, extraction proofs and Bell tests answer other questions.",
      },
    ],
    tryIt: [
      { label: "Lab, Tests tab: select the seeded generator, then the low bit of the LCG", href: "/quantum-random-number-lab" },
      { label: "Myth: Quantum random numbers are required for security", href: "/myths/quantum-random-numbers-required-for-security" },
    ],
    faq: [
      { q: "Does a pseudo-random generator ever fail the tests?", a: "Poor ones do, such as the low bit of the congruential generator here. Good ones are built to pass." },
      { q: "So why use a quantum source?", a: "For its origin. If the guarantee you need is that no seed exists that anyone could copy, the source matters, not the test results." },
      { q: "Is 3.7 bits a real loss?", a: "It is 128 × (1 − 0.9714) for p = 0.51, for an attacker who knows p. It is small at that bias and grows with the bias." },
    ],
    related: ["nist-style-statistical-tests", "certified-randomness-from-bell-tests", "seeded-hashing-and-the-leftover-hash-lemma"],
  },
  {
    slug: "certified-randomness-from-bell-tests",
    title: "Certified randomness from Bell tests",
    summary: "A CHSH violation can bound how unpredictable the outputs are without trusting the devices. This guide gives the entropy bound from Pironio et al., tabulates it for noisy sources, lists the conditions and compares it with the first experiment.",
    minutes: 8,
    sections: [
      {
        h: "The idea",
        p: [
          "A Bell test checks that two separated devices produce correlations that no local pre-agreed answers could explain. If they do, the outputs cannot all have been determined in advance, so some of them must carry fresh randomness. This is the observation behind certified randomness, which Pironio and collaborators set out in Nature in 2010.",
          "The bound is equation 6 of that paper, which calls it a tight analytical lower bound on the min-entropy per run: 1 − log₂(1 + √(2 − S²/4)) for a CHSH value S. At S = 2, the classical limit, it gives zero. At S = 2√2 it gives one full bit. In between it rises smoothly. The paper bounds the min-entropy of one side’s output, which is also a lower bound for both outputs together.",
        ],
        formula: ["H_min per run ≥ 1 − log₂( 1 + √(2 − S²/4) )"],
      },
      {
        h: "Noisy sources",
        p: [
          "For the Werner source of the E91 lab, S = 2√2 v for visibility v. The table gives the bound for several v. At v = 0.75 it is 0.0474 bits per run, at v = 0.9 it is 0.3072 and at v = 0.95 it is 0.4723. A bound of 0.3072 bits per run means about 3,256 rounds for each 1,000 bits, before any other losses. For a perfect source it is 1,000 rounds. The bound falls to zero at v = 1/√2 = 0.7071.",
        ],
        table: "cert",
      },
      {
        h: "What this requires",
        list: [
          "A Bell test in which the setting choices are random and the two sides cannot signal each other during a run. Real experiments close this by timing and distance, and the demands are severe, as the practical E91 guide describes.",
          "High detection efficiency. If undetected events are dropped, a local model can mimic the violation, and the entropy bound does not hold.",
          "A short random seed to choose the settings. The scheme expands randomness, it does not create it from nothing. Pironio and colleagues call this randomness expansion, in which a small private random seed is expanded into a longer private string, and say any device-independent scheme needs such a seed.",
          "Finite-size corrections. The bound is asymptotic, and the lab’s run counts ignore them.",
          "Extraction. The certified min-entropy is a bound on the raw outputs, and they still have to be hashed down, as in the earlier guides.",
        ],
      },
      {
        h: "Where it stands",
        p: [
          "Pironio and colleagues ran the first experiment with two ytterbium ions about a metre apart. Over about a month they recorded 3,016 events with a CHSH value near 2.414 and certified 42 new random bits at 99% confidence. The bound above gives 0.2034 bits per event at that value, about 613 bits for 3,016 events, so finite statistics cost more than nine tenths of it, in a rough comparison. Bierhorst and colleagues later used a loophole-free photonic Bell test to produce 1,024 random bits uniform to within 10⁻¹². Both are laboratory set-ups with heavy equipment. The hype-cycle page on this site tracks the state of the field. For most applications simpler sources and extractors are used, and certification matters where a user cannot trust the device manufacturer.",
        ],
        callout: "A CHSH value S certifies about 1 − log₂(1 + √(2 − S²/4)) bits of min-entropy per run, by equation 6 of Pironio et al.: zero at S = 2 and one bit at 2√2. The conditions are demanding.",
      },
    ],
    tryIt: [
      { label: "Lab, Certified randomness tab: slide S and read the bits per run", href: "/quantum-random-number-lab" },
      { label: "E91 and CHSH Key Distribution Lab", href: "/e91-qkd-lab" },
      { label: "Hype cycle: Certified randomness", href: "/hype-cycle#certified-randomness" },
    ],
    faq: [
      { q: "Is certified randomness the same as QKD?", a: "It uses the same Bell test but for a different goal: unpredictable output instead of a shared secret key." },
      { q: "Why does it need a seed?", a: "The settings of the Bell test must be chosen at random. That choice needs randomness, which the output then exceeds in length." },
      { q: "Can I trust the formula?", a: "It is equation 6 of Pironio et al., and the lab reproduces it exactly. It is an asymptotic bound: for finite data the paper’s own analysis certifies far less, as its 42 bits from 3,016 events show." },
    ],
    related: ["what-statistical-tests-cannot-prove", "what-is-a-quantum-random-number-generator", "run-a-randomness-calculation-in-code"],
  },
  {
    slug: "run-a-randomness-calculation-in-code",
    title: "Run a randomness calculation in code",
    summary: "A NumPy and SciPy program computes the three tests on the NIST examples, runs the von Neumann extractor on biased bits and evaluates the CHSH entropy bound. The numbers match the lab.",
    minutes: 8,
    sections: [
      {
        h: "The program",
        p: [
          "The program defines the three tests from their formulas, uses the complementary error function and the regularised incomplete gamma function from SciPy, applies the pairing extractor to biased random bits, and evaluates the entropy bound for several CHSH values. It needs NumPy and SciPy.",
        ],
        code: [{ title: "randomness.py", code: DEMO, note: "Needs NumPy and SciPy. Run as python3 randomness.py. It takes about a second." }, { title: "Output", code: DEMO_OUT }],
        callout: "This script was run again on 19 December 2026 and its output is below. Output: monobit example 0.109599, runs example 0.147232, block example 0.801252; von Neumann yields 0.2507, 0.2106 and 0.0896 at p = 0.5, 0.7 and 0.9 against 0.25, 0.21 and 0.09; output means near 0.5; certified min-entropy 0.0, 0.0825, 0.2676, 0.4928 and 1.0 at S = 2, 2.2, 2.5, 2.7 and 2.828.",
      },
      {
        h: "Reading the output",
        list: [
          "The three example p-values are the ones printed in NIST SP 800-22 Revision 1a, and the lab’s code gives the same to six digits.",
          "The extractor yields differ from p(1 − p) by less than 0.001, which is sampling noise at 400,000 bits, with a different random generator from the lab’s.",
          "The entropy values equal the lab’s Certified randomness tab at the same S.",
        ],
      },
      {
        h: "Things to try",
        list: [
          "Make the input sticky: repeat the previous bit with chance 0.7, apply the extractor and run the runs test on the output. It should fail.",
          "Replace the sign convention in the frequency test by counting ones, and confirm the same p-value.",
          "Compute min-entropy for p = 0.7 and the safe hashed length for 1,000 raw bits with a safety margin of 2^−64. The lab’s table gives 386.",
          "Check that p(1 − p) is below the Shannon entropy over a grid of p.",
        ],
        p: [
          "The program uses a pseudo-random generator to make biased bits. That is fine for testing the arithmetic, and it is not a quantum random source.",
        ],
        callout: "A short NumPy and SciPy program reproduces the lab’s test p-values, extractor yields and entropy bound.",
      },
    ],
    tryIt: [
      { label: "Lab: compare with the Tests and Certified randomness tabs", href: "/quantum-random-number-lab" },
      { label: "Guide: NIST-style statistical tests", href: "/quantum-random-number-lab#nist-style-statistical-tests" },
    ],
    faq: [
      { q: "Why does SciPy’s gammaincc match the block test?", a: "The block frequency p-value is the upper regularised incomplete gamma function, which is what gammaincc computes." },
      { q: "Is this suitable for generating keys?", a: "No. Use the operating system’s cryptographic generator for keys." },
      { q: "Can I run the real NIST suite?", a: "NIST publishes its suite. I did not run it here." },
    ],
    related: ["nist-style-statistical-tests", "certified-randomness-from-bell-tests", "von-neumann-and-randomness-extraction"],
  },
  {
    slug: "check-the-qrng-lab",
    title: "Checking every number against NumPy, SciPy and Qiskit",
    summary: "Two scripts, one that runs the lab’s own engine and one that rebuilds every sample, test and bound independently, what agreed to the last digit, what agreed only within sampling noise, and the code change and five corrections that came out of it.",
    minutes: 11,
    sections: [
      {
        h: "Why check, and how",
        p: [
          "Every number on this page comes from a short TypeScript engine that runs in your browser. It draws biased and sticky bits from its own seeded generator, pairs them for the von Neumann extractor, multiplies them by a Toeplitz matrix over two values, computes three test statistics with its own complementary error function and incomplete gamma function, and evaluates the Bell bound. None of that would crash if it were wrong. A matrix index off by one, a test statistic missing a square root or a gamma function accurate to only three digits would still give smooth, plausible numbers, and every table and sentence built on them would inherit the mistake. So the numbers were checked in two independent ways, and both scripts are printed here with their output, unedited.",
          "The first script, check_lab.mjs, compiles the lab’s own engine with the TypeScript compiler and runs it outside the browser. It prints the entropy table, all six worked examples from NIST SP 800-22, the special functions at ten arguments, the von Neumann yields at 400,000 bits for five seeds, the sticky source through the extractor, the hashing of 2,000 biased bits at two safety margins, a linearity test and an exact small case of the Toeplitz hash, both test tables, the pass rates of a fair source over 1,000 samples, the Bell table and the block-size rule. It writes these numbers to a file called lab.json.",
          "The second script, check_python.py, reads that file and recomputes each number another way. The three tests are written again from the NIST formulas with NumPy arrays and SciPy’s erfc and gammaincc. The seeded generator is ported to vectorised NumPy integer arithmetic, so that the same random bits can be regenerated and tested independently, 500 generators at a time. The Toeplitz hash is rebuilt as an explicit matrix with SciPy’s toeplitz function and multiplied with NumPy. The exact small case is enumerated with matrices instead of bit shifts. The pass rate of a biased source is compared with its exact binomial probability. The CHSH value of each noisy entangled state is computed in Qiskit from a Bell circuit and a density matrix, and the bound is evaluated from it.",
        ],
      },
      {
        h: "The lab’s engine, run outside the browser",
        p: [
          "The script compiles two engine files, the random-number code and the helper file that holds the seeded generator, and imports them as ordinary JavaScript. It calls the same functions that the tabs and tables call, with the same seeds. It runs in about three seconds.",
        ],
        code: [
          { title: "check_lab.mjs", code: CHECK_LAB, note: "Run from the root of the site’s code with node check_lab.mjs. It needs the typescript package, which the site already uses." },
          { title: "Output", code: CHECK_LAB_OUT },
        ],
      },
      {
        h: "The independent check",
        p: [
          "The Python script does not import anything from the lab. It reads the lab’s numbers from lab.json only to compare them, and fails loudly at the first disagreement beyond its tolerance. It needs NumPy, SciPy and Qiskit and runs in under two minutes, most of it spent regenerating the 3,000 samples of 10,000 bits behind the pass-rate table.",
        ],
        code: [
          { title: "check_python.py", code: CHECK_PY, note: "Run as python3 check_python.py lab.json after the first script. The tolerances are written next to each comparison." },
          { title: "Output", code: CHECK_PY_OUT },
        ],
      },
      {
        h: "What agreed exactly",
        list: [
          "The six worked examples in NIST SP 800-22 Revision 1a. Rounded to six digits, as the document prints them, the lab and the NumPy code both give 0.527089 and 0.109599 for the frequency test, 0.801252 and 0.706438 for block frequency, and 0.147232 and 0.500798 for runs. Unrounded, the lab and NumPy agree to about 10⁻¹³.",
          "The special functions. The lab’s complementary error function and upper incomplete gamma function agree with SciPy to at least twelve decimal places at all ten test arguments, from erfc(0.1) to Q(50, 45).",
          "The entropy table. Shannon entropy, min-entropy, von Neumann yield and hashed length agree to the last printed digit for all seven biases.",
          "The generator port. The Python version of the seeded generator reproduces the lab’s bits exactly, so every sample-based number could be recomputed from the same bits: the test table on 10,000 bits, the von Neumann yields and output shares, the sticky source’s runs p-values, and every one of the 18 pass rates over 500 samples.",
          "The Toeplitz hash. Built as an explicit matrix, it gives the same 965 and 901 output bits as the lab’s loop, with the same share of ones and the same test results. Over all 128 seeds and 64 inputs of the small case, the four output probabilities agree to 10⁻¹².",
          "The Bell table. Qiskit’s expectation value of the CHSH operator on a noisy Bell state equals 2√2 v to 10⁻¹⁵ at every visibility, and the bound computed from it matches the lab’s. At v = 1 the two differ by 4 × 10⁻⁸, because the bound’s slope is infinite at S = 2√2 and a rounding error of 10⁻¹⁵ in S is magnified there.",
        ],
      },
      {
        h: "What agreed within noise",
        p: [
          "Two kinds of numbers are random by nature. The von Neumann yields at 400,000 bits vary from seed to seed by a few parts in a thousand, as the five seeds in the first script’s output show, and the page now names seed 3, which is the one whose values it quotes. The NumPy program in the previous part uses a different generator and gives yields of 0.2507, 0.2106 and 0.0896, inside the same spread.",
          "The pass rate of a biased source is a sample of 500. For p = 0.51 the exact binomial chance that 10,000 bits pass the frequency test is 0.7157, and the lab’s sample gives 0.730, about 0.7 standard errors away. For p = 0.52 the exact chance is 0.0762 and the sample gives 0.076. So the table’s rates are what the tests should give, not artefacts of one unlucky run.",
        ],
      },
      {
        h: "What changed as a result",
        list: [
          "The block size. NIST SP 800-22 asks for a block size M of at least 20 bits, larger than one hundredth of the sequence, and fewer than 100 blocks. The lab used exactly one hundredth, 100 blocks of 100 bits for 10,000 bits, which sits on the boundary of two of the three conditions. The code now picks the smallest size that meets all three, 101 bits for 10,000. The block column of both test tables moved a little, the fair source’s block pass rate went from 99.4% to 98.6%, still close to the 99% a fair source should give, and no conclusion changed.",
          "The hashing example. The text said the 2,000 raw bits were 70% ones with a frequency p-value of 4 × 10⁻⁷⁵, and that the 965 hashed bits had 50.26% ones and a p-value of 0.872. With the Extraction tab’s seeds the raw bits are 69.3% ones with a p-value of 9 × 10⁻⁶⁷, and the hashed bits have 49.84% ones and a p-value of 0.923. The text now gives these and names the seeds.",
          "The fair pass rates. The old figures for 1,000 samples could not be reproduced, because their seed was not recorded. The page now gives a recorded run, seed 77, with 99.2%, 99.3% and 99.2%, and the 500-sample figures after the block-size change.",
          "The small exact case. Its distance from uniform is 0.000048, which the text had rounded to 0.00005. It now gives the computed value.",
          "Sources. Every formula that was stated without a source now names the paper it comes from, and the guides quote the numbers those papers report, such as the 42 bits of the first certified-randomness experiment.",
        ],
        callout: "Every table and number on this page was recomputed independently with NumPy, SciPy and Qiskit. The checks found one departure from NIST’s block-size advice, now fixed, and five statements that needed correcting.",
      },
    ],
    tryIt: [
      { label: "Lab, Tests tab: compare one sample with the first rows of the test table", href: "/quantum-random-number-lab" },
      { label: "Guide: NIST-style statistical tests", href: "/quantum-random-number-lab#nist-style-statistical-tests" },
    ],
    faq: [
      { q: "Why port the random generator instead of using NumPy’s?", a: "To test the lab’s exact bits. With a different generator only the averages could be compared. With the same bits every p-value and pass rate can be compared to the last digit." },
      { q: "Why does the Bell bound differ at v = 1?", a: "Near S = 2√2 the square root in the bound changes very fast, so a difference of 10⁻¹⁵ in S, from floating-point rounding in Qiskit’s matrix arithmetic, moves the bound by about 4 × 10⁻⁸." },
      { q: "Did the block-size change matter?", a: "Not for any conclusion. It moved the block column by a few per cent and makes the lab follow the input-size advice in the NIST document." },
    ],
    related: ["nist-style-statistical-tests", "seeded-hashing-and-the-leftover-hash-lemma", "what-the-sources-say-about-quantum-randomness"],
  },
  {
    slug: "what-the-sources-say-about-quantum-randomness",
    title: "What the sources say about quantum randomness",
    summary: "The eight documents behind this page, which were opened and read: what each one reports, which number or formula on the page it supports, and what the lab leaves out.",
    minutes: 9,
    sections: [
      {
        h: "How the sources were used",
        p: [
          "An earlier version of this page cited its sources without opening them, and said so. For this version each source was opened and read, and the list at the foot of the page says how much of each one was read: the whole document, the first parts, or only the abstract or publisher’s record. A number or formula on the page is attributed to a source only if it appears there. Where the page goes further, for example in the tables, which apply the formulas to cases the papers do not treat, the guides say that the numbers are the lab’s own.",
        ],
      },
      {
        h: "Statistical tests",
        p: [
          "NIST Special Publication 800-22, Revision 1a, is the source of the three tests. It defines each statistic, gives its p-value through the complementary error function or the incomplete gamma function, and works a ten-bit and a hundred-bit example for each. All six examples are reproduced by the lab. The document’s rule is that a p-value below 0.01 means the sequence is judged non-random, which is the rule the lab uses. Its advice on input size is a sequence of at least 100 bits for each of the three tests, and for the block test a block size of at least 20 bits, larger than one hundredth of the sequence, with fewer than 100 blocks. The lab now follows that advice.",
          "The runs test has a prerequisite. If the share of ones is too far from a half, measured against τ = 2/√n, the test is not run and its p-value is set to zero. The worked example prints τ = 0.02 for its 100-bit sequence, where the formula gives 0.2, and the example passes either way.",
          "NIST Special Publication 800-90B, from January 2018, sets out the design principles and requirements for the entropy sources inside random bit generators, and the tests used to validate them. Only its publication record was read. It is cited for one point, that a working generator needs health tests on its noise source, which the page lists as part of a sensible design.",
        ],
      },
      {
        h: "Extraction",
        p: [
          "Zhou and Bruck, in a paper on random bits from Markov chains, describe von Neumann’s scheme and cite his 1951 note in the National Bureau of Standards Applied Mathematics Series. A pair HT gives 0, TH gives 1, and HH and TT give nothing. They note that a pair gives a bit with probability 2pq, so the efficiency is pq, a quarter at p = ½ and less elsewhere. That is the yield p(1 − p) in the lab. They also cite Peres’s 1992 procedure that iterates the scheme to waste less. The paper’s subject, sources whose bits depend on the previous one, is the case where the plain scheme is not guaranteed to work, which the lab’s sticky source shows.",
          "Ma, Xu, Xu, Tan, Qi and Lo, in a paper on post-processing for quantum random number generators, define min-entropy as minus the logarithm of the likeliest value’s probability and state the leftover hash lemma for Toeplitz hashing. For a raw string with min-entropy at least k, hashing to m bits gives an output within ε = 2^((m − k)/2) of uniform, so the output length is m = k − 2 log₂(1/ε). They give the seed length of an m by n Toeplitz matrix as n + m − 1 bits. The lab’s output length and seed both follow this paper, with k = n·H_min for independent bits.",
          "Frauchiger, Renner and Troyer, in a paper on randomness from realistic quantum devices, define a two-universal family: two different inputs collide with probability at most 1/2^m under a randomly chosen member. They treat noise that someone else might know as side information and use the conditional min-entropy, including the quantum case, and they choose the hash once and reuse the same function for all blocks. The lab does not model side information, and the page says so.",
        ],
      },
      {
        h: "Physical sources and the limits of testing",
        p: [
          "The review by Ma, Yuan, Cao, Qi and Zhang surveys practical quantum generators. It describes generators that record which path a photon takes, ones that time the arrival of photons, ones that measure the vacuum noise of a light field, and ones based on the phase noise of a laser. It also states the point that one guide on this page is built around: testing a random number generator from its outputs can never stop a malicious generator from producing a fixed string chosen in advance to pass the tests.",
        ],
      },
      {
        h: "Certified randomness",
        p: [
          "Pironio and colleagues, in Nature in 2010, introduced randomness certified by a Bell test. Their equation 6 bounds the min-entropy of an output by 1 − log₂(1 + √(2 − I²/4)) for a CHSH value I, the bound the lab tabulates. They describe the scheme as randomness expansion, in which a small private random seed is expanded into a longer private string, and say any device-independent scheme needs such a seed. Their experiment used two ytterbium ions about a metre apart, recorded 3,016 events over about a month with a CHSH value near 2.414, and certified 42 new random bits at 99% confidence. The lab’s formula at that value gives 0.2034 bits per event, about 613 bits for 3,016 events. The comparison is rough, since the paper’s statistical analysis differs from the asymptotic bound, but it shows how much finite data costs.",
          "Bierhorst and colleagues later reported a loophole-free photonic Bell test that produced 1,024 random bits, uniform to within 10⁻¹², certified by the impossibility of signals faster than light. Only the abstract was read, so the page quotes no rate or seed length for it.",
        ],
      },
      {
        h: "What this page adds",
        list: [
          "Worked numbers. The entropy, extraction, test and Bell tables apply the formulas from the sources to cases the sources do not treat, such as p = 0.7 raw bits or a Werner source of visibility 0.9. These are the lab’s numbers, checked as the previous part describes.",
          "Flawed sources. The sticky source and the low bit of a congruential generator are teaching examples chosen to show what each test catches. They are not taken from the sources.",
          "Omissions. No finite-size analysis, no side information, no entropy estimation for a real device and only three of the NIST tests. Each of these is in at least one source, and each would change real output lengths.",
        ],
        callout: "Eight sources, all opened: NIST for the tests, Zhou and Bruck for von Neumann, Ma and colleagues for hashing, Frauchiger and colleagues for side information, a review for physical sources, and Pironio and Bierhorst for certified randomness.",
      },
    ],
    tryIt: [
      { label: "Lab, Certified randomness tab: set S = 2.414 and read the bits per run", href: "/quantum-random-number-lab" },
      { label: "Guide: Certified randomness from Bell tests", href: "/quantum-random-number-lab#certified-randomness-from-bell-tests" },
    ],
    faq: [
      { q: "Is von Neumann’s 1951 note itself cited?", a: "It is cited through Zhou and Bruck, who describe the scheme and give the reference. The note itself was not opened." },
      { q: "Why does the first experiment certify so few bits?", a: "The bound in the lab is asymptotic. With 3,016 events and a 99% confidence level, statistical fluctuations eat most of it." },
      { q: "Where can I find the full NIST suite?", a: "NIST SP 800-22 describes fifteen tests and NIST distributes software for them. The lab implements three." },
    ],
    related: ["check-the-qrng-lab", "certified-randomness-from-bell-tests", "seeded-hashing-and-the-leftover-hash-lemma"],
  },
];
