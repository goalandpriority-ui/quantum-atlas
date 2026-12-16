import type { Reference } from "@/lib/content/gatesGuide";

export const PQ_REVIEWED = "15 December 2026";

export type PqSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  code?: { title: string; code: string; note?: string }[];
  table?: "lwe" | "attack" | "hash" | "sizes";
};

export type PqGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: PqSection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: Reference[] = [
  { label: "P. W. Shor, “Polynomial-time algorithms for prime factorization and discrete logarithms on a quantum computer,” arXiv:quant-ph/9508027 (1995), journal version DOI 10.1137/S0097539795293172", url: "https://arxiv.org/abs/quant-ph/9508027", note: "Read the abstract. Efficient randomized algorithms for factoring and discrete logarithms on a hypothetical quantum computer, in a number of steps polynomial in the input size; both problems underpin proposed cryptosystems." },
  { label: "O. Regev, “On lattices, learning with errors, random linear codes, and cryptography,” arXiv:2401.03703", url: "https://arxiv.org/abs/2401.03703", note: "Read the abstract. Introduces the learning problem, gives a quantum reduction from worst-case lattice problems to it, and builds a classical public-key cryptosystem on it, which the lab's first tab copies at toy size." },
  { label: "NIST, FIPS 203, Module-Lattice-Based Key-Encapsulation Mechanism Standard (13 August 2024)", url: "https://nvlpubs.nist.gov/nistpubs/fips/nist.fips.203.pdf", note: "Read the parameter and size tables and the sections on failure. ML-KEM is derived from CRYSTALS-Kyber, q = 3,329, and the decapsulation failure rates are estimated at 2^−138.8, 2^−164.8 and 2^−174.8. The lab's ML-KEM sizes match Table 3." },
  { label: "NIST, FIPS 204, Module-Lattice-Based Digital Signature Standard (13 August 2024)", url: "https://nvlpubs.nist.gov/nistpubs/fips/nist.fips.204.pdf", note: "Read the overview and size table. ML-DSA is derived from CRYSTALS-Dilithium; the lab's public key and signature sizes match the table." },
  { label: "NIST, FIPS 205, Stateless Hash-Based Digital Signature Standard (13 August 2024)", url: "https://nvlpubs.nist.gov/nistpubs/fips/nist.fips.205.pdf", note: "Read the WOTS+ section and Table 2. SLH-DSA is based on SPHINCS+, uses w = 16 with len = 2n + 3 chains, and its signature-size formula gives the lab's 7,856 and 17,088 bytes." },
  { label: "L. Lamport, “Constructing digital signatures from a one way function,” report CSL-98 (October 1979)", url: "https://www.microsoft.com/en-us/research/publication/constructing-digital-signatures-one-way-function/", note: "Read the publication page and Lamport's note on the report, which he describes as an improvement on a 1978 scheme of Rabin. I did not open the report itself." },
  { label: "R. C. Merkle, “A certified digital signature,” Advances in Cryptology, CRYPTO '89, LNCS 435 (1990), DOI 10.1007/0-387-34805-0_21", url: "https://link.springer.com/chapter/10.1007/0-387-34805-0_21", note: "Read the abstract. A practical signature system built on a conventional encryption function, as secure as that function." },
  { label: "W. Castryck and T. Decru, “An efficient key recovery attack on SIDH,” EUROCRYPT 2023; Cryptology ePrint Archive 2022/975", url: "https://eprint.iacr.org/2022/975", note: "Read the abstract. A classical attack that breaks SIKEp434 in about ten minutes on a single core, after SIKE had advanced to the fourth round of NIST's process." },
  { label: "W. Beullens, “Breaking Rainbow takes a weekend on a laptop,” Cryptology ePrint Archive 2022/214", url: "https://eprint.iacr.org/2022/214", note: "Read the abstract. Key recovery for Rainbow's lowest-level second-round parameters in about 53 hours on a laptop, while Rainbow was a signature finalist." },
  { label: "NIST, “NIST selects HQC as fifth algorithm for post-quantum encryption” (11 March 2025)", url: "https://www.nist.gov/news-events/news/2025/03/nist-selects-hqc-fifth-algorithm-post-quantum-encryption", note: "Read the announcement. HQC, built on error-correcting codes, is a backup for ML-KEM, with a final standard planned for 2027; a Falcon-based FIPS 206 was described as coming shortly." },
  { label: "D. McGrew, M. Curcio and S. Fluhrer, RFC 8554, Leighton-Micali Hash-Based Signatures (April 2019)", url: "https://datatracker.ietf.org/doc/html/rfc8554", note: "Read the parameter tables and the sections on state. With SHA-256 the chain counts for 2, 4 and 8-bit chains are 133, 67 and 34, as in the lab; a key state used twice leaves no security guarantee." },
  { label: "NIST, Stateful Hash-Based Signatures project page, on SP 800-208 (30 October 2020)", url: "https://csrc.nist.gov/projects/stateful-hash-based-signatures", note: "Read the page. SP 800-208 approves XMSS and LMS, requires keys to be generated and used in hardware modules that do not export them, and NIST is revising the export rule." },
  { label: "L. K. Grover, “A fast quantum mechanical algorithm for database search,” arXiv:quant-ph/9605043 (1996)", url: "https://arxiv.org/abs/quant-ph/9605043", note: "Read the abstract. Search among N items in O(√N) steps, against about N/2 classically, which bounds the quantum help against a hash function." },
  { label: "M. Mosca, “Cybersecurity in an era with quantum computers: will we be ready?” Cryptology ePrint Archive 2015/1075", url: "https://eprint.iacr.org/2015/1075", note: "Read the note. States the x + y > z inequality for shelf life, migration time and collapse time, and gives the author's estimate of a 1 in 7 chance of breaking RSA-2048 by 2026 and 1 in 2 by 2031." },
  { label: "B. Westerbaan, “The state of the post-quantum Internet,” Cloudflare blog (5 March 2024)", url: "https://blog.cloudflare.com/pq-2024", note: "Read the sections on key agreement and signatures. Key share sizes, breakage from software that assumes a one-packet first message, ML-KEM-768 faster than X25519 in its benchmark, and signatures harder to migrate." },
];

const DEMO = `import hashlib
from math import ceil, floor, log2, erfc, sqrt
import numpy as np

# 1. hash-based signature sizes (32-byte hash)
def wots(w, nb=32):
    len1 = ceil(8 * nb / log2(w))
    len2 = floor(log2(len1 * (w - 1)) / log2(w)) + 1
    return len1, len2, (len1 + len2) * nb
for w in (4, 16, 256):
    print("WOTS w=%d: len1 %d len2 %d, signature %d bytes" % ((w,) + wots(w)))
print("Lamport signature %d bytes, public key %d bytes" % (256 * 32, 512 * 32))
print("SHA-256('abc') starts", hashlib.sha256(b"abc").hexdigest()[:8])
k = 8
print("Lamport key reused %d times: forgeable with chance %.4f" % (k, (1 - 2.0 ** -k) ** 256))

# 2. toy LWE bit encryption: failure rate against sigma
def lwe_fail(n, m, q, sigma, trials, seed):
    rng = np.random.default_rng(seed); fail = 0
    for t in range(trials):
        if t % 20 == 0:                                   # a fresh key every 20 bits
            s = rng.integers(0, q, n); A = rng.integers(0, q, (m, n))
            b = (A @ s + np.rint(sigma * rng.standard_normal(m)).astype(int)) % q
        bit = int(rng.integers(0, 2)); sub = rng.random(m) < 0.5
        u = A[sub].sum(0) % q; v = (b[sub].sum() + bit * (q // 2)) % q
        d = (v - u @ s) % q
        if d > q / 2: d -= q
        fail += (1 if abs(d) > q / 4 else 0) != bit
    return fail / trials
n, m, q = 16, 40, 257
for sg in (4, 6, 8):
    sd = sqrt(m / 2 * (sg * sg + 1 / 12))
    print("sigma %d: simulated failure %.4f, formula %.4f" % (sg, lwe_fail(n, m, q, sg, 30000, 5), erfc(q / 4 / sd / sqrt(2))))

# 3. exact Gaussian elimination on n noisy equations mod q
def solve(A, b, q):
    n = A.shape[0]; M = np.concatenate([A, b[:, None]], 1) % q
    for c in range(n):
        p = next((r for r in range(c, n) if M[r, c] % q), None)
        if p is None: return None
        M[[c, p]] = M[[p, c]]; M[c] = (M[c] * pow(int(M[c, c]), -1, q)) % q
        for r in range(n):
            if r != c: M[r] = (M[r] - M[r, c] * M[c]) % q
    return M[:, n]
rng = np.random.default_rng(1)
for n_, sg in ((8, 0.0), (8, 0.5), (8, 1.0)):
    ok = used = 0
    for _ in range(4000):
        s = rng.integers(0, 257, n_); A = rng.integers(0, 257, (n_, n_))
        b = (A @ s + np.rint(sg * rng.standard_normal(n_)).astype(int)) % 257
        x = solve(A, b, 257)
        if x is None: continue
        used += 1; ok += bool((x == s).all())
    print("n=8 sigma %.1f: secret recovered in %.1f%% of %d" % (sg, 100 * ok / used, used))`;

const OUT = `WOTS w=4: len1 128 len2 5, signature 4256 bytes
WOTS w=16: len1 64 len2 3, signature 2144 bytes
WOTS w=256: len1 32 len2 2, signature 1088 bytes
Lamport signature 8192 bytes, public key 16384 bytes
SHA-256('abc') starts ba7816bf
Lamport key reused 8 times: forgeable with chance 0.3672
sigma 4: simulated failure 0.0005, formula 0.0003
sigma 6: simulated failure 0.0172, formula 0.0168
sigma 8: simulated failure 0.0690, formula 0.0727
n=8 sigma 0.0: secret recovered in 100.0% of 3985
n=8 sigma 0.5: secret recovered in 4.9% of 3981
n=8 sigma 1.0: secret recovered in 0.0% of 3984`;

const CHECK_LAB = `import ts from "typescript";
import fs from "fs";
const src = ts.transpileModule(fs.readFileSync("lib/quantum/pq.ts", "utf8"), { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 } }).outputText;
fs.mkdirSync("_chk", { recursive: true });
fs.writeFileSync("_chk/pq.mjs", src);
const P = await import(process.cwd() + "/_chk/pq.mjs");
fs.rmSync("_chk", { recursive: true });
const lab = {};
// 1. SHA-256 on test inputs and on 200 pseudo-random byte strings of length 0..299
const tests = ["", "abc", "a".repeat(1000), "abcdbcdecdefdefgefghfghighijhijkijkljklmklmnlmnomnopnopq"];
lab.sha = tests.map((t) => P.toHex(P.sha256(P.strBytes(t))));
tests.forEach((t, i) => console.log(\`1. sha256(\${t.length} chars) \${lab.sha[i]}\`));
const r = P.mulberry32(42); lab.shaRand = [];
for (let i = 0; i < 200; i++) { const len = Math.floor(r() * 300); const b = []; for (let j = 0; j < len; j++) b.push(Math.floor(r() * 256)); lab.shaRand.push({ b, h: P.toHex(P.sha256(b)) }); }
// 2. sizes
lab.wots = {};
for (const nb of [16, 32]) for (const w of [4, 16, 256]) { const x = P.wotsParams(w, nb); lab.wots[\`\${w},\${nb}\`] = x; console.log(\`2. WOTS w=\${w} n=\${nb}: len1 \${x.len1} len2 \${x.len2} len \${x.len} sig \${x.sigBytes} sign-hashes \${x.hashesSign}\`); }
console.log(\`2. Lamport sig \${P.lamportSigBytes(32)} pk \${P.lamportPkBytes(32)}\`);
lab.merkle = {};
for (const h of [4, 10, 16, 20]) { lab.merkle[h] = P.merkleSigBytes(16, h, 32); console.log(\`2. Merkle h=\${h} sig \${lab.merkle[h]}\`); }
// 3. Lamport reuse
lab.forge = {};
for (const k of [1, 2, 4, 8, 16]) { lab.forge[k] = P.lamportForgeChance(k, 256); console.log(\`3. Lamport reuse k=\${k}: \${lab.forge[k].toExponential(4)}\`); }
lab.forgeSim = {};
for (const k of [2, 4, 8]) { const f = P.lamportForgeChance(k, 16), s = P.lamportForgeSim(k, 16, 200000, 7); lab.forgeSim[k] = [f, s]; console.log(\`3. 16-bit digest k=\${k}: formula \${f.toFixed(4)} sim \${s.toFixed(4)}\`); }
// 4. LWE formula and simulation (the reference table: 20,000 bits, seed 3)
lab.lwe = {};
for (const sigma of [2, 4, 6, 8, 10, 12, 20]) {
  const p = { n: 16, m: 40, q: 257, sigma }; const f = P.lweFailureFormula(p); const s = P.lweFailureRate(p, 20000, 3);
  lab.lwe[sigma] = { sd: f.sd, formula: f.rate, sim: s.rate, simsd: s.sd };
  console.log(\`4. sigma=\${sigma}: noise sd formula \${f.sd.toFixed(2)} measured \${s.sd.toFixed(2)}, failure formula \${(100 * f.rate).toFixed(3)}% sim \${(100 * s.rate).toFixed(3)}%\`);
}
for (const qq of [257, 521, 1031]) { const p = { n: 16, m: 40, q: qq, sigma: 6 }; console.log(\`4. q=\${qq} sigma 6: formula \${(100 * P.lweFailureFormula(p).rate).toFixed(3)}% sim \${(100 * P.lweFailureRate(p, 20000, 3).rate).toFixed(3)}%\`); }
// spread between seeds at sigma 8, 60,000 bits
const sp = []; for (let sd = 1; sd <= 12; sd++) sp.push(P.lweFailureRate({ n: 16, m: 40, q: 257, sigma: 8 }, 60000, sd).rate);
const mean = sp.reduce((a, x) => a + x, 0) / sp.length, std = Math.sqrt(sp.reduce((a, x) => a + (x - mean) ** 2, 0) / (sp.length - 1));
lab.spread = { mean, std }; console.log(\`4. sigma 8, 12 seeds x 60,000 bits: mean \${mean.toFixed(4)} sd \${std.toFixed(4)}\`);
// qfun accuracy
lab.qfun = [0.5, 1, 2, 3, 4, 5].map((x) => [x, P.qfun(x)]);
// 5. elimination table, as in the reference table (1,500 trials, seed 9)
lab.attack = {};
for (const n of [4, 8, 12]) { lab.attack[n] = [0, 0.25, 0.5, 1].map((s) => P.recoveryRate(n, 257, s, 1500, 9)); console.log(\`5. n=\${n}: \${lab.attack[n].map((x) => (100 * x).toFixed(2) + "%").join("  ")}\`); }
lab.attackLong = P.recoveryRate(8, 257, 1, 40000, 11); console.log(\`5. n=8 sigma 1, 40,000 trials: \${(100 * lab.attackLong).toFixed(3)}%\`);
// 6. sizes table
lab.sizes = P.SIZES; for (const s of P.SIZES) console.log(\`6. \${s.name}: pk \${s.pk} ct/sig \${s.ct}\`);
fs.writeFileSync("lab.json", JSON.stringify(lab));`;

const CHECK_LAB_OUT = `1. sha256(0 chars) e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855
1. sha256(3 chars) ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad
1. sha256(1000 chars) 41edece42d63e8d9bf515a9ba6932e1c20cbc9f5a5d134645adb5db1b9737ea3
1. sha256(56 chars) 248d6a61d20638b8e5c026930c3e6039a33ce45964ff2167f6ecedd419db06c1
2. WOTS w=4 n=16: len1 64 len2 4 len 68 sig 1088 sign-hashes 102
2. WOTS w=16 n=16: len1 32 len2 3 len 35 sig 560 sign-hashes 263
2. WOTS w=256 n=16: len1 16 len2 2 len 18 sig 288 sign-hashes 2295
2. WOTS w=4 n=32: len1 128 len2 5 len 133 sig 4256 sign-hashes 200
2. WOTS w=16 n=32: len1 64 len2 3 len 67 sig 2144 sign-hashes 503
2. WOTS w=256 n=32: len1 32 len2 2 len 34 sig 1088 sign-hashes 4335
2. Lamport sig 8192 pk 16384
2. Merkle h=4 sig 2272
2. Merkle h=10 sig 2464
2. Merkle h=16 sig 2656
2. Merkle h=20 sig 2784
3. Lamport reuse k=1: 8.6362e-78
3. Lamport reuse k=2: 1.0368e-32
3. Lamport reuse k=4: 6.6780e-8
3. Lamport reuse k=8: 3.6716e-1
3. Lamport reuse k=16: 9.9610e-1
3. 16-bit digest k=2: formula 0.0100 sim 0.0100
3. 16-bit digest k=4: formula 0.3561 sim 0.3555
3. 16-bit digest k=8: formula 0.9393 sim 0.9389
4. sigma=2: noise sd formula 9.04 measured 9.11, failure formula 0.000% sim 0.000%
4. sigma=4: noise sd formula 17.94 measured 18.11, failure formula 0.034% sim 0.035%
4. sigma=6: noise sd formula 26.86 measured 27.12, failure formula 1.677% sim 1.690%
4. sigma=8: noise sd formula 35.80 measured 36.12, failure formula 7.271% sim 7.580%
4. sigma=10: noise sd formula 44.74 measured 44.76, failure formula 15.098% sim 15.615%
4. sigma=12: noise sd formula 53.68 measured 52.67, failure formula 23.135% sim 23.520%
4. sigma=20: noise sd formula 89.45 measured 70.01, failure formula 47.260% sim 44.505%
4. q=257 sigma 6: formula 1.677% sim 1.690%
4. q=521 sigma 6: formula 0.000% sim 0.000%
4. q=1031 sigma 6: formula 0.000% sim 0.000%
4. sigma 8, 12 seeds x 60,000 bits: mean 0.0738 sd 0.0021
5. n=4: 100.00%  83.50%  21.91%  1.87%
5. n=8: 100.00%  69.01%  5.97%  0.07%
5. n=12: 100.00%  58.05%  1.34%  0.00%
5. n=8 sigma 1, 40,000 trials: 0.048%
6. X25519 (key exchange): pk 32 ct/sig 32
6. RSA-2048 (signature): pk 256 ct/sig 256
6. ECDSA P-256 (signature): pk 64 ct/sig 64
6. ML-KEM-512: pk 800 ct/sig 768
6. ML-KEM-768: pk 1184 ct/sig 1088
6. ML-KEM-1024: pk 1568 ct/sig 1568
6. ML-DSA-44: pk 1312 ct/sig 2420
6. ML-DSA-65: pk 1952 ct/sig 3309
6. ML-DSA-87: pk 2592 ct/sig 4627
6. SLH-DSA-128s: pk 32 ct/sig 7856
6. SLH-DSA-128f: pk 32 ct/sig 17088`;

const CHECK_PY = `# Independent check of the post-quantum lab's engine. Reads lab.json written by check_lab.mjs.
import hashlib, json, math, sys
import numpy as np
from math import erf, erfc, sqrt, comb
lab = json.load(open(sys.argv[1] if len(sys.argv) > 1 else "lab.json"))
worst = {}
def note(k, v): worst[k] = max(worst.get(k, 0), v)

# 1. SHA-256 against hashlib
tests = [b"", b"abc", b"a" * 1000, b"abcdbcdecdefdefgefghfghighijhijkijkljklmklmnlmnomnopnopq"]
bad = sum(hashlib.sha256(t).hexdigest() != h for t, h in zip(tests, lab["sha"]))
bad += sum(hashlib.sha256(bytes(x["b"])).hexdigest() != x["h"] for x in lab["shaRand"])
lens = [len(x["b"]) for x in lab["shaRand"]]
print(f"1. SHA-256: {len(tests) + len(lab['shaRand'])} inputs (random lengths {min(lens)} to {max(lens)} bytes), mismatches {bad}")

# 2. Winternitz chain counts, by integer arithmetic (digits of the largest checksum in base w)
def digits(x, w):
    d = 0
    while x: x //= w; d += 1
    return d
for key, x in lab["wots"].items():
    w, nb = map(int, key.split(","))
    lg = w.bit_length() - 1
    len1 = -(-8 * nb // lg); len2 = digits(len1 * (w - 1), w)
    assert (len1, len2, (len1 + len2) * nb) == (x["len1"], x["len2"], x["sigBytes"]), key
print("2. WOTS chain counts and sizes match integer arithmetic for w = 4, 16, 256 and n = 16, 32")
# RFC 8554 LM-OTS p values for n = 32 and w of 2, 4, 8 bits: 133, 67, 34 chains
print("   n = 32 chain counts", [lab["wots"][f"{w},32"]["len"] for w in (4, 16, 256)], "against RFC 8554's p = 133, 67, 34")
print("   n = 16, w = 16 chain count", lab["wots"]["16,16"]["len"], "against FIPS 205's len = 2n + 3 = 35")
for h, b in lab["merkle"].items(): assert b == 67 * 32 + int(h) * 32
print("   Merkle sizes", lab["merkle"], "= 67 x 32 + 32h")

# 3. sizes in the table against the formulas and tables of the standards
S = {s["name"]: (s["pk"], s["ct"]) for s in lab["sizes"]}
kem = {"ML-KEM-512": (2, 10, 4), "ML-KEM-768": (3, 10, 4), "ML-KEM-1024": (4, 11, 5)}   # FIPS 203 Table 2: k, du, dv
for nm, (k, du, dv) in kem.items(): assert S[nm] == (384 * k + 32, 32 * (du * k + dv)), nm
dsa = {"ML-DSA-44": (1312, 2420), "ML-DSA-65": (1952, 3309), "ML-DSA-87": (2592, 4627)}     # FIPS 204 size table
for nm, v in dsa.items(): assert S[nm] == v, nm
slh = {"SLH-DSA-128s": (16, 63, 7, 12, 14), "SLH-DSA-128f": (16, 66, 22, 6, 33)}          # FIPS 205 Table 2: n, h, d, a, k
for nm, (n, h, d, a, k) in slh.items():
    ln = 2 * n + 3
    assert S[nm] == (2 * n, (1 + k * (1 + a) + h + d * ln) * n), nm
print("3. ML-KEM sizes match FIPS 203's formulas 384k + 32 and 32(du k + dv); ML-DSA match FIPS 204's table;")
print("   SLH-DSA match FIPS 205's formula (1 + k(1 + a) + h + d len) n:", {nm: S[nm] for nm in list(kem) + list(dsa) + list(slh)})

# 4. Lamport reuse: exact chance, and a NumPy simulation at 16-bit digests
for k, v in lab["forge"].items():
    exact = math.exp(256 * math.log1p(-2.0 ** -int(k)))
    note("forge rel", abs(v - exact) / exact)
rng = np.random.default_rng(3)
for k, (f, s) in lab["forgeSim"].items():
    k = int(k); T = 200000
    seen0 = np.zeros((T, 16), bool); seen1 = np.zeros((T, 16), bool)
    for _ in range(k):
        b = rng.random((T, 16)) < 0.5; seen0 |= ~b; seen1 |= b
    nb = rng.random((T, 16)) < 0.5
    ok = np.where(nb, seen1, seen0).all(1).mean()
    se = sqrt(f * (1 - f) / T)
    print(f"4. 16-bit digest, k = {k}: formula {(1 - 2.0 ** -k) ** 16:.4f}, lab sim {s:.4f}, NumPy sim {ok:.4f} (standard error {se:.4f})")
print(f"   256-bit reuse chances agree with an exact log1p evaluation to relative {worst['forge rel']:.1e}")

# 5. exact failure rate of the toy encryption, by convolving the noise distribution
def phi(x): return 0.5 * (1 + erf(x / sqrt(2)))
def exact_fail(sigma, m=40, q=257):
    if sigma == 0: return 0.0
    K = int(12 * sigma) + 2; ks = np.arange(-K, K + 1)
    pe = np.array([phi((x + 0.5) / sigma) - phi((x - 0.5) / sigma) for x in ks])
    pe /= pe.sum()
    px = 0.5 * pe; px[K] += 0.5                       # each equation is used with chance 1/2
    dist = np.array([1.0])
    for _ in range(m): dist = np.convolve(dist, px)
    off = -K * m
    res = np.zeros(q)
    for i, p in enumerate(dist): res[(i + off) % q] += p   # the noise as seen modulo q
    cen = lambda r: r - q if r > q / 2 else r
    f0 = sum(res[r] for r in range(q) if abs(cen(r)) > q / 4)                    # bit 0 read as 1
    f1 = sum(res[r] for r in range(q) if abs(cen((r + q // 2) % q)) <= q / 4)    # bit 1 read as 0
    var = m / 2 * sum(pe * ks * ks)
    return (f0 + f1) / 2, sqrt(var)
print("5. toy encryption, n = 16, m = 40, q = 257:")
lab["exact"] = {}
for sg, v in lab["lwe"].items():
    ef, esd = exact_fail(float(sg)); lab["exact"][sg] = ef
    se = sqrt(max(ef * (1 - ef), 1e-12) / 20000) * sqrt(20)   # 20 bits share each key: an upper bound on the spread
    print(f"   sigma {sg:>2}: exact {100 * ef:7.3f}%  formula {100 * v['formula']:7.3f}%  lab sim {100 * v['sim']:7.3f}%  (spread at most ~{100 * se:.2f} points)   noise sd exact {esd:.2f}, lab formula {v['sd']:.2f}")
print(f"   sigma 8, 12 seeds of 60,000 bits: mean {100 * lab['spread']['mean']:.2f}% with sd {100 * lab['spread']['std']:.2f} points, exact {100 * lab['exact']['8']:.2f}%")
for x, v in lab["qfun"]: note("qfun", abs(v - 0.5 * erfc(x / sqrt(2))))
print(f"   the lab's normal-tail approximation differs from math.erfc by at most {worst['qfun']:.1e}")

# 6. elimination: success only if every rounded error is zero
p0 = lambda s: 1.0 if s == 0 else erf(0.5 / (s * sqrt(2)))
print("6. elimination success, exact (P(error = 0))^n against the lab's 1,500-trial table:")
for n, row in lab["attack"].items():
    ex = [p0(s) ** int(n) for s in (0, 0.25, 0.5, 1)]
    z = max(abs(a - b) / max(sqrt(b * (1 - b) / 1500), 1e-9) if 0 < b < 1 else 0 for a, b in zip(row, ex))
    print(f"   n = {n:>2}: exact " + "  ".join(f"{100 * e:6.2f}%" for e in ex) + "   lab " + "  ".join(f"{100 * a:6.2f}%" for a in row) + f"   largest gap {z:.1f} standard errors")
print(f"   n = 8, sigma 1: exact {100 * p0(1) ** 8:.3f}%, lab's 40,000-trial run {100 * lab['attackLong']:.3f}%")`;

const CHECK_PY_OUT = `1. SHA-256: 204 inputs (random lengths 1 to 299 bytes), mismatches 0
2. WOTS chain counts and sizes match integer arithmetic for w = 4, 16, 256 and n = 16, 32
   n = 32 chain counts [133, 67, 34] against RFC 8554's p = 133, 67, 34
   n = 16, w = 16 chain count 35 against FIPS 205's len = 2n + 3 = 35
   Merkle sizes {'4': 2272, '10': 2464, '16': 2656, '20': 2784} = 67 x 32 + 32h
3. ML-KEM sizes match FIPS 203's formulas 384k + 32 and 32(du k + dv); ML-DSA match FIPS 204's table;
   SLH-DSA match FIPS 205's formula (1 + k(1 + a) + h + d len) n: {'ML-KEM-512': (800, 768), 'ML-KEM-768': (1184, 1088), 'ML-KEM-1024': (1568, 1568), 'ML-DSA-44': (1312, 2420), 'ML-DSA-65': (1952, 3309), 'ML-DSA-87': (2592, 4627), 'SLH-DSA-128s': (32, 7856), 'SLH-DSA-128f': (32, 17088)}
4. 16-bit digest, k = 2: formula 0.0100, lab sim 0.0100, NumPy sim 0.0101 (standard error 0.0002)
4. 16-bit digest, k = 4: formula 0.3561, lab sim 0.3555, NumPy sim 0.3584 (standard error 0.0011)
4. 16-bit digest, k = 8: formula 0.9393, lab sim 0.9389, NumPy sim 0.9398 (standard error 0.0005)
   256-bit reuse chances agree with an exact log1p evaluation to relative 6.7e-15
5. toy encryption, n = 16, m = 40, q = 257:
   sigma  2: exact   0.000%  formula   0.000%  lab sim   0.000%  (spread at most ~0.00 points)   noise sd exact 9.04, lab formula 9.04
   sigma  4: exact   0.048%  formula   0.034%  lab sim   0.035%  (spread at most ~0.07 points)   noise sd exact 17.94, lab formula 17.94
   sigma  6: exact   1.770%  formula   1.677%  lab sim   1.690%  (spread at most ~0.42 points)   noise sd exact 26.86, lab formula 26.86
   sigma  8: exact   7.298%  formula   7.271%  lab sim   7.580%  (spread at most ~0.82 points)   noise sd exact 35.80, lab formula 35.80
   sigma 10: exact  14.983%  formula  15.098%  lab sim  15.615%  (spread at most ~1.13 points)   noise sd exact 44.74, lab formula 44.74
   sigma 12: exact  22.863%  formula  23.135%  lab sim  23.520%  (spread at most ~1.33 points)   noise sd exact 53.68, lab formula 53.68
   sigma 20: exact  43.743%  formula  47.260%  lab sim  44.505%  (spread at most ~1.57 points)   noise sd exact 89.45, lab formula 89.45
   sigma 8, 12 seeds of 60,000 bits: mean 7.38% with sd 0.21 points, exact 7.30%
   the lab's normal-tail approximation differs from math.erfc by at most 6.9e-08
6. elimination success, exact (P(error = 0))^n against the lab's 1,500-trial table:
   n =  4: exact 100.00%   83.00%   21.72%    2.15%   lab 100.00%   83.50%   21.91%    1.87%   largest gap 0.7 standard errors
   n =  8: exact 100.00%   68.90%    4.72%    0.05%   lab 100.00%   69.01%    5.97%    0.07%   largest gap 2.3 standard errors
   n = 12: exact 100.00%   57.19%    1.02%    0.00%   lab 100.00%   58.05%    1.34%    0.00%   largest gap 1.2 standard errors
   n = 8, sigma 1: exact 0.046%, lab's 40,000-trial run 0.048%`;

export const guides: PqGuide[] = [
  {
    slug: "what-post-quantum-cryptography-is",
    title: "What post-quantum cryptography is, and what it is not",
    summary: "Why Shor's algorithm threatens today's public-key cryptography, what kinds of mathematics are proposed instead, and where this lab's toy models stop and real standards begin.",
    minutes: 6,
    sections: [
      {
        h: "The problem it solves",
        p: [
          "Most of the secure connections you use today start with a public-key step. Your browser and a server agree on a secret key using a key exchange, and the server proves who it is with a digital signature. The mathematics behind the common versions is the difficulty of factoring a large number, which RSA relies on, or of finding a discrete logarithm in a group, which Diffie–Hellman and elliptic-curve schemes rely on. Peter Shor's paper, posted in 1995 and listed in the sources, gives quantum algorithms for both in a number of steps polynomial in the size of the input. A large enough fault-tolerant quantum computer running them would break these schemes completely, not just weaken them. The Shor resource estimator of a later lab looks at how large such a machine would need to be.",
          "Post-quantum cryptography, also called quantum-safe or quantum-resistant cryptography, is the work of replacing those schemes with ones that run on ordinary computers and are believed to resist both ordinary and quantum attackers. It is a different thing from quantum cryptography, such as quantum key distribution, which uses quantum hardware. Nothing in post-quantum cryptography needs a quantum computer to use.",
        ],
      },
      {
        h: "What is believed, and what is proved",
        p: [
          "No public-key scheme in use today has a proof that it is secure without assumptions. Each rests on a problem that has been studied for years and has not yielded to attack. RSA rested on factoring, and the belief held for decades until Shor showed that a quantum computer changes the picture. The post-quantum schemes rest on other problems, and the honest statement is that no efficient quantum algorithm for them is known to me, which is not a proof that none exists.",
          "The history has a warning in it. A candidate called SIKE, built on a problem about maps between elliptic curves, reached the fourth round of the NIST selection process. In 2022 Castryck and Decru published a classical attack that, in their report, breaks its lowest-level parameter set in about ten minutes on a single processor core. In the same year Ward Beullens recovered keys of Rainbow, then a signature finalist, in about 53 hours on a laptop. Both papers are in the sources, and the point they make is that the assumptions of a new scheme need years of scrutiny. The lattice and hash-based schemes in the standards have had more study, and they are not immune from the possibility of a later attack.",
        ],
      },
      {
        h: "The families",
        list: [
          "Lattice-based. Security rests on problems about finding short vectors in a lattice, or on learning with errors. It gives fast operations and moderate key sizes. The lab's first two tabs are a toy of this idea.",
          "Hash-based. Security rests only on the hash function. It is the most conservative, and its signatures are large. The lab's third tab builds the sizes.",
          "Code-based. Security rests on decoding a random-looking error-correcting code. Keys are large. In March 2025 NIST picked a code-based key encapsulation called HQC as a backup for ML-KEM, with a final standard planned for 2027, according to its announcement.",
          "Multivariate and isogeny-based. Less used in the standards, and the source of the broken candidates above.",
        ],
      },
      {
        h: "The standards in one paragraph",
        p: [
          "On 13 August 2024 NIST published the first three standards. FIPS 203 defines ML-KEM, a lattice key-encapsulation mechanism derived from CRYSTALS-Kyber. FIPS 204 defines ML-DSA, a lattice signature derived from CRYSTALS-Dilithium. FIPS 205 defines SLH-DSA, a stateless hash-based signature based on SPHINCS+. The lab's size table was checked against all three documents. NIST's announcement of March 2025 said a fourth standard, built around Falcon, would follow as FIPS 206. For anything that depends on the current status of a standard, read the NIST pages.",
        ],
      },
      {
        h: "Worked example: what changes in a connection",
        p: [
          "Take a key exchange. A classical X25519 exchange sends a 32-byte public key each way. An ML-KEM-768 exchange sends a public key of 1,184 bytes one way and a ciphertext of 1,088 bytes the other. That is about 70 times as many bytes, and in a hybrid design that runs both, the client sends 32 + 1,184 = 1,216 bytes. Each of these numbers is in the lab's size table, and the hybrid sum is my own arithmetic from them. Cloudflare's benchmark, in the sources, had ML-KEM-768 running faster than X25519, so the main cost is bytes on the wire and the effect that has on handshakes over slow or lossy links.",
        ],
        callout: "Post-quantum cryptography is ordinary software built on different mathematics. What this lab can show is how the pieces behave at toy scale. It cannot show that any real scheme is secure.",
      },
      {
        h: "What the lab covers and what it does not",
        p: [
          "The lab has four tabs. The first builds a toy lattice encryption and shows how noise lets the owner decrypt while making the secret hard to find. The second runs the simplest attack, exact linear algebra, and shows why it fails once noise is added. The third computes the sizes of hash-based signatures and checks the forgery chance of a reused key. The fourth adds up the bytes of a connection from the published sizes.",
          "It does not implement ML-KEM, ML-DSA or SLH-DSA, it does not attack lattices with lattice reduction, and it does not estimate how many qubits would break RSA. Those belong to the lattice, Shor and migration labs of this series and to the standards themselves. Anything here that sounds like a security claim about a real scheme is a claim from the literature, and the source is named where it is made.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Confusing post-quantum cryptography with quantum key distribution.",
          "Assuming that a scheme is safe because it is new or because it has a quantum-sounding name.",
          "Assuming that all cryptography is broken by quantum computers. Symmetric ciphers and hash functions are affected much less, which the Grover lab covers.",
          "Treating the lab's toy parameters as real ones.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Sizes and cost tab, compare X25519 with ML-KEM-768", href: "/post-quantum-crypto-lab" },
      { label: "Dictionary: post-quantum cryptography", href: "/dictionary/post-quantum-cryptography" },
      { label: "Dictionary: Shor's algorithm", href: "/dictionary/shors-algorithm" },
    ],
    faq: [
      { q: "Does post-quantum cryptography need a quantum computer?", a: "No. It runs on ordinary computers and is designed to resist attacks from both ordinary and quantum computers." },
      { q: "Is it the same as quantum key distribution?", a: "No. Quantum key distribution uses quantum hardware to exchange keys. Post-quantum cryptography is software." },
      { q: "Is any post-quantum scheme proved secure?", a: "No scheme in public-key cryptography is proved secure without assumptions. The schemes rest on problems that have resisted study, and some candidates have been broken." },
      { q: "Which schemes were standardised?", a: "ML-KEM, ML-DSA and SLH-DSA, in FIPS 203, 204 and 205 of 13 August 2024. HQC was chosen in 2025 as a backup. Check NIST for the current list." },
      { q: "Why not replace everything with hash-based signatures?", a: "They are conservative but large and, in the stateful forms, awkward to manage, as the guide on signing state explains." },
    ],
    related: ["learning-with-errors-in-a-toy-scheme", "hash-based-signatures-from-lamport-to-merkle", "sizes-and-the-cost-of-migration"],
  },
  {
    slug: "learning-with-errors-in-a-toy-scheme",
    title: "Learning with errors in a toy scheme: encrypting one bit with noisy equations",
    summary: "How a public key made of noisy linear equations lets the owner decrypt and hides the secret from everyone else, built step by step at a size you can run in the browser.",
    minutes: 7,
    sections: [
      {
        h: "The idea in one paragraph",
        p: [
          "Pick a secret vector s of n numbers modulo a prime q. Publish many equations of the form b = a · s + e (mod q), where a is a random vector and e is a small random error. Someone who sees only the equations faces a hard problem: recover s from the noisy values. This is learning with errors, introduced by Oded Regev, whose paper is in the sources. It shows that solving the problem efficiently would give an efficient quantum algorithm for hard problems about lattices in the worst case. Without the errors the equations are ordinary linear algebra and the secret is easy to find, as the next guide shows. With them, no efficient method is known, classical or quantum, that I am aware of, and that statement is about the state of knowledge, not a proof.",
        ],
      },
      {
        h: "Building the toy",
        p: [
          "The lab follows the shape of Regev's public-key scheme with toy sizes. The secret key is s. The public key is m equations, stored as a matrix A of m rows and n columns with values modulo q, and the vector b = A s + e, where each error is a rounded Gaussian number with standard deviation sigma. With the default settings n = 16, m = 40, q = 257.",
          "To encrypt a bit, choose a random subset of the m equations, each with probability one half, and add them up. This gives a new vector u (the sum of the chosen rows) and a number v (the sum of the chosen b values). If the bit is 1, add the integer part of q/2 to v. The ciphertext is the pair (u, v).",
          "To decrypt, compute v minus the dot product of u and s, modulo q. If the subset was chosen from the public equations, then v = u · s + (sum of the chosen errors) + bit × q/2. So the result is the sum of the chosen errors, which is small, plus either nothing or q/2. If the residue, taken between minus q/2 and q/2, is closer to 0 than to q/2, the bit is 0. Otherwise it is 1.",
        ],
        formula: [
          "b = A s + e   (mod q)",
          "u = sum of chosen rows of A,   v = sum of chosen b + bit x floor(q/2)",
          "v - u . s = (sum of chosen e) + bit x floor(q/2)   (mod q)",
        ],
      },
      {
        h: "Why it works, and why it can fail",
        p: [
          "Decryption works when the sum of the chosen errors is smaller than q/4 in size, since then the residue lands on the correct side of the midpoint. About half of the 40 errors are chosen, so the sum has about 20 terms, and a sum of independent errors has a standard deviation that grows as the square root of the number of terms. With sigma = 6, each rounded error has a standard deviation of about 6, and the sum of 20 has a standard deviation of about 6 × 4.47 = 26.9, which the table shows as 26.9. The threshold is q/4 = 64.25. That is 2.4 standard deviations, and the failure rate in the table is 1.7 percent.",
          "So the same noise that hides the secret also puts decryption at risk. A scheme with a failure rate of 1.7 percent is a toy, since a real scheme needs a rate so small that failures never happen in practice. FIPS 203 gives the estimated failure rates of ML-KEM as 2⁻¹³⁸·⁸, 2⁻¹⁶⁴·⁸ and 2⁻¹⁷⁴·⁸ for its three parameter sets, far below anything a simulation could measure. The exact rate of the toy at sigma = 6, from the check guide, is 1.77 percent.",
        ],
        table: "lwe",
      },
      {
        h: "Worked example: one bit through the scheme",
        p: [
          "Take the lab's eight-bit demo. Each column shows the bit sent and the residue after decryption. For a 0 bit, the residue is the sum of about twenty errors, a number like 12 or −31, with a magnitude well under 64. For a 1 bit, the residue is that noise plus 128, since the integer part of 257/2 is 128, so it lands near 128, or equivalently near −129 after centring. The test is whether the magnitude exceeds q/4 = 64.25. A residue of 100 reads as 1, and a residue of 40 reads as 0. A bit goes wrong only if the noise is large enough to push a residue across 64.25 in magnitude, which with sigma = 6 happens about once in sixty bits.",
          "Because each ciphertext uses a fresh random subset, the noise is different every time, and the failures are spread across messages. In the lab, a key is used for 20 bits before a new one is made, a choice that affects the spread of the measured failure rate, which I come back to in the next guide.",
        ],
      },
      {
        h: "What this toy leaves out",
        list: [
          "It encrypts one bit per ciphertext, which is wasteful. Real schemes encrypt many bits at a time with structure in the equations.",
          "The real standards use a structured version of the problem, called module learning with errors, in which numbers become polynomials. FIPS 203 ties ML-KEM's security to this module problem, which it describes as a generalisation of learning with errors. It makes keys smaller and operations faster. The lab does not model it, and its security is a separate question.",
          "Real schemes protect against attacks that choose ciphertexts, with extra steps. The toy has none.",
          "The parameters here were chosen so that the lab runs in a browser, not to resist an attacker. Nobody should rely on them, and the lab makes no claim about how hard they are to break.",
        ],
        callout: "The toy shows the mechanism, noise that hides the key and still lets the owner decrypt. It says nothing about the security of any real scheme.",
      },
      {
        h: "Common mistakes",
        list: [
          "Believing that the noise is a bug. It is the source of the security.",
          "Choosing noise by looking only at failure rates. A smaller noise makes decryption safer and the secret easier to find.",
          "Treating the toy scheme as usable. It is not secure at these sizes.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Noisy encryption tab, set sigma to 2 and then to 12", href: "/post-quantum-crypto-lab" },
      { label: "Dictionary: lattice-based cryptography", href: "/dictionary/lattice-based-cryptography" },
      { label: "Guide: Why noise defeats Gaussian elimination", href: "/post-quantum-crypto-lab#why-noise-defeats-elimination" },
    ],
    faq: [
      { q: "What is the secret key?", a: "The vector s of n numbers modulo q. Whoever knows it can remove the main term from every ciphertext." },
      { q: "Why add q/2 for a 1 bit?", a: "So that the two bit values give residues as far apart as possible, 0 and q/2, which leaves the most room for noise." },
      { q: "Why a random subset of equations?", a: "So each ciphertext has fresh randomness. Adding all the equations every time would give the same ciphertext for the same bit." },
      { q: "Is this how ML-KEM works?", a: "It uses the same family of ideas, with structured modules, many bits per ciphertext and extra protections. The toy is a teaching sketch." },
      { q: "Can the toy be broken?", a: "Treat it as broken. Its sizes were picked for speed in a browser, and the lab claims no security for it." },
    ],
    related: ["noise-failure-rates-and-parameters", "why-noise-defeats-elimination", "what-post-quantum-cryptography-is"],
  },
  {
    slug: "noise-failure-rates-and-parameters",
    title: "Noise, failure rates and parameters: tuning a toy lattice scheme",
    summary: "How the decryption failure rate follows from the noise, how well a simple Gaussian formula predicts it, where the formula breaks, and why real schemes need far lower rates than any simulation can measure.",
    minutes: 7,
    sections: [
      {
        h: "A formula for the failure rate",
        p: [
          "In the toy scheme the decryption residue is a sum of the errors of the equations chosen. Each equation is chosen with probability one half, and each error is a Gaussian number with standard deviation sigma, rounded to a whole number. Rounding adds a small variance of 1/12. So the variance of one error is sigma squared plus 1/12, and the sum over the m equations, each present with probability one half, has variance m/2 times that. The central limit theorem makes the sum close to Gaussian, so the failure probability is the chance that a Gaussian number with this standard deviation exceeds q/4 in size. That is twice the upper tail of the normal curve at q/4 divided by the standard deviation.",
          "This is my own derivation from the lab's definition. The variance is exact, as the check guide confirms, since the random size of the subset is already counted in the factor one half. Two things are approximate: the shape of the sum is taken as Gaussian, and the wrap-around of very large noise modulo q is ignored. Both show in the data.",
        ],
        formula: [
          "sd = sqrt( (m / 2) x (sigma^2 + 1/12) )",
          "failure = 2 x Q( (q / 4) / sd )",
        ],
      },
      {
        h: "How well it fits",
        p: [
          "For n = 16, m = 40 and q = 257 the table gives the formula and a simulation of 20,000 bits. At sigma = 6 they are 1.68 and 1.69 percent. At sigma = 8 they are 7.27 and 7.58 percent, at 10 they are 15.10 and 15.62, and at 12 they are 23.14 and 23.52. At sigma = 4 the formula gives 0.03 percent and the simulation 0.03 percent. An independent NumPy implementation agrees with the lab's within the spread between runs, about 0.002 at sigma = 8, and the check guide adds the exact rates, 0.048, 1.77, 7.30, 14.98 and 22.86 percent for sigma 4 to 12.",
          "That spread has a reason. In the simulation a key is used for 20 messages, and the errors of the key are shared among them, so the 20,000 bits are not 20,000 independent trials. Twelve runs of 60,000 bits with different seeds at sigma = 8 gave a mean of 0.0738 and a spread of 0.0021, while the formula gives 0.0727, and the NumPy runs gave a mean of 0.0729. The exact value is 0.0730. So the formula, the exact value and both simulations agree at this noise to within about a tenth of a percentage point, and the lab's single numbers should be read with an uncertainty of about half a percentage point at the larger failure rates.",
        ],
        table: "lwe",
      },
      {
        h: "Where the formula breaks",
        p: [
          "For small failure rates the true rate is above the formula: at sigma = 4 a NumPy run gave 0.05 percent and the exact calculation in the check guide gives 0.048, against the formula's 0.034. The cause is the tail. The number of chosen equations varies, so the noise is a mixture of Gaussians of different widths, and a mixture has more weight far out than one Gaussian of the same variance. The check guide computes the exact distribution and confirms it: the variance matches the formula, and the tail does not. For large noise the formula goes above the simulation, since the residue wraps around modulo q and the failure rate cannot pass one half. At sigma = 20 with n = 16, m = 40 and q = 257, the formula gives 47 percent, the simulation 44.5 and the exact value 43.7.",
          "In practice this means the Gaussian formula is useful for choosing parameters in the middle range and is not trustworthy in the far tail, where real schemes operate. The exact distribution of the noise can be computed, because the errors are independent, and the check guide does it for the toy by convolution in a fraction of a second. FIPS 203 calls its own failure rates heuristic estimates, so even the standards' figures rest on modelling assumptions.",
        ],
      },
      {
        h: "Changing the parameters",
        list: [
          "Raising q. The threshold q/4 rises, and the failure rate falls. With n = 32, m = 80 and q = 1,031, sigma = 12 gives 0.07 percent and sigma = 16 gives 1.09 percent by the formula, and 0.08 and 1.13 percent exactly, against 1.77 percent for sigma = 6 at q = 257. These are my own calculations.",
          "Raising m. More equations means more noise in each ciphertext, since more are added, and a higher failure rate.",
          "Lowering sigma. It makes decryption safer and the underlying noisy-equation problem easier. The designers have to balance the two, which is the central tuning problem of the whole field.",
          "Raising n. It makes the secret harder to find and does not change the failure rate directly in the lab, since n does not enter the formula.",
        ],
      },
      {
        h: "Worked example: choosing sigma for a 1 percent failure rate",
        p: [
          "Suppose you want a failure rate near 1 percent with n = 16, m = 40, q = 257. The Gaussian tail gives 1 percent at about 2.58 standard deviations, so the standard deviation of the sum should be about 64.25 / 2.58 = 24.9. Dividing by the square root of m/2, which is 4.47, gives about 5.6 for the per-error value. So sigma near 5.6. At sigma = 6, the table shows 1.68 percent and at sigma = 4 it shows 0.03 percent, so a value between 5 and 6 is right, and the lab lets you check by moving the slider. The exact calculation gives 1.13 percent at sigma = 5.6 and 0.47 at sigma = 5, a little above the formula's 1.04 and 0.41, as the tail effect predicts.",
          "That is as far as the toy takes the idea. A real design needs the failure rate to be astronomically small. ML-KEM gets there with noise that is a far smaller share of its modulus: FIPS 203 sets the noise parameters to 2 or 3 against q = 3,329, while the toy has a standard deviation of 6 against 257.",
        ],
        callout: "A decryption failure rate that looks small in a simulation can still be too large for real use. A rate of one in a million is invisible in 20,000 trials and is far too high for a system that handles billions of messages.",
      },
      {
        h: "Common mistakes",
        list: [
          "Reading a simulated failure rate of zero as proof that failures cannot happen. With 20,000 trials, a rate below about one in ten thousand is invisible.",
          "Using the Gaussian formula in the far tail.",
          "Treating bits encrypted under one key as independent trials.",
          "Choosing a noise value without checking what it does to the attack side.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Noisy encryption tab, find the sigma that gives about 1 percent failures", href: "/post-quantum-crypto-lab" },
      { label: "Lab: change q from 257 to 1,031 and watch the curve move", href: "/post-quantum-crypto-lab" },
      { label: "Guide: Learning with errors in a toy scheme", href: "/post-quantum-crypto-lab#learning-with-errors-in-a-toy-scheme" },
    ],
    faq: [
      { q: "Why does the failure rate depend on q?", a: "Because decryption fails when the noise passes q/4. A larger q gives more room for the same noise." },
      { q: "Why not make q huge?", a: "A larger modulus makes the noisy-equation problem easier relative to the noise, which weakens security, and it makes keys bigger. The real schemes balance this." },
      { q: "How accurate is the formula?", a: "Within about 0.5 percentage points at 8 to 23 percent in the lab's range, and less accurate in the tails." },
      { q: "Do real schemes fail?", a: "In principle. FIPS 203 estimates ML-KEM's decapsulation failure rate at 2^−138.8 to 2^−174.8, about 10^−42 to 10^−53, depending on the parameter set." },
      { q: "Is the sum of errors really Gaussian?", a: "Close to it in the middle. Its variance is exactly the formula's, but its tail is heavier, which puts the exact rate at sigma = 4 about 40 percent above the formula." },
    ],
    related: ["learning-with-errors-in-a-toy-scheme", "why-noise-defeats-elimination", "reproduce-the-post-quantum-lab-in-python"],
  },
  {
    slug: "why-noise-defeats-elimination",
    title: "Why noise defeats Gaussian elimination, and what it does not prove",
    summary: "What happens when the attacker solves the noisy equations exactly, why the answer is almost always wrong, how fast the success rate falls with noise and size, and why this simple failure is not a security argument.",
    minutes: 7,
    sections: [
      {
        h: "The attack that works without noise",
        p: [
          "Take n equations a · s = b modulo a prime q, with a random and with no error. Write them as a matrix equation A s = b. For a random matrix, the chance that A has an inverse modulo q is high, about 1 − 1/q for large n, so the secret is s = A⁻¹ b, and Gaussian elimination computes it with about n³ arithmetic operations. For n = 16 that is a few thousand operations. For n = 1,000 it is about a billion. In both cases it is trivial for a computer, which is why a scheme without noise is not a public-key scheme at all.",
          "The lab runs this attack. It draws a random secret, builds n equations, solves them exactly by elimination, and checks whether the answer equals the secret. With no noise, the table gives 100 percent for n = 4, 8 and 12.",
        ],
      },
      {
        h: "What noise does to the attack",
        p: [
          "Now give each equation a small error: b = A s + e. The attacker does not know e, and solves A x = b as before. The solution is x = A⁻¹ b = s + A⁻¹ e. The attacker's answer is the secret plus a term that depends on the errors, and because A is a random matrix modulo q, the entries of A⁻¹ are spread over the whole range from 0 to q − 1. Even a single error equal to 1 in one equation produces a change in x that is random-looking and large in every coordinate. So the attack returns the right secret only if every error is exactly zero.",
          "This lets me say precisely what the table shows. For sigma = 0.5, an error rounds to zero when the Gaussian value is less than one standard deviation in size, which has probability 0.683. For n = 8 equations, the chance that all of them are zero is 0.683⁸ = 4.7 percent. The lab's table for n = 8 gives 6.0 percent with 1,500 trials and the Python script gives 4.9 percent with 4,000. With 1,500 trials the standard error is about 0.55 points, so the table's cell is 2.3 standard errors high, which is sampling spread and not a fault, as the check guide shows cell by cell. For n = 4 it is 0.683⁴ = 21.7 percent, and the table shows 21.9. For n = 12 it is 0.683¹² = 1.0 percent, and the table shows 1.3.",
        ],
        table: "attack",
      },
      {
        h: "Reading the table",
        list: [
          "Each row is a secret length n, each column a noise level, and each cell the share of random secrets that elimination recovered, from 1,500 trials.",
          "At sigma = 0 every cell is 100 percent. The noise is the only thing separating the two cases.",
          "At sigma = 1, even n = 4 gives 1.9 percent in the table, against an exact 2.2, and n = 8 gives about one in two thousand, exactly 0.046 percent.",
          "The rates fall exponentially with n, as the probability that all n errors vanish, which is the probability of one error vanishing raised to the n-th power.",
        ],
      },
      {
        h: "What this does not show",
        p: [
          "It would be wrong to conclude that noisy equations are secure because one attack fails. Gaussian elimination is the first method anyone would try, and its failure is the starting point of the problem. A cleverer attacker has many more tools. Regev's paper, in the sources, links the problem to finding short vectors in lattices, and turning the noisy equations into such a lattice problem is the natural next attack. With more equations than unknowns there is also redundancy to exploit, as the worked example below explains. None of these is in the lab, and the real parameters, a module of rank 2 to 4 over polynomials of degree 256 in FIPS 203, are far larger than n = 16.",
          "There is also a simple reason that the toy's search-space number should not be read as a security level. The lab prints q^n as the size of the space of secrets. For n = 16 and q = 257 that is about 10^38.6, which sounds secure. But the number measures the cost of guessing the secret blindly, and an attacker has better methods that use the structure of the equations and the smallness of the errors. The number is an upper bound on the effort of one particular poor attack, not a measure of how hard the problem is.",
        ],
      },
      {
        h: "Worked example: n = 8, sigma = 0.5",
        p: [
          "Draw eight random equations modulo 257, so A is an 8 by 8 matrix of numbers between 0 and 256. The secret has eight entries. Each b value is the true dot product plus an error that is zero 68 percent of the time and plus or minus one 31 percent of the time, with larger errors rare. The attacker solves the system. If all eight errors are zero, which has probability 4.7 percent, the answer is exact. If just one error is plus one, the answer is off by the corresponding column of A⁻¹, a vector of eight numbers each spread uniformly over 0 to 256. The attacker then has a vector that looks like a random guess and no sign of which coordinates are wrong.",
          "Could the attacker try to detect the error and fix it? With only n equations, no: any right-hand side gives a solution, so there is nothing to check against. With more equations than unknowns, there is a check, and that is the starting point of the better attacks.",
        ],
        callout: "A failed attack is not a proof of security. It shows where the noise acts and why the problem is not just linear algebra.",
      },
      {
        h: "Common mistakes",
        list: [
          "Taking q^n as the security level of the scheme.",
          "Reading the recovery rate as the chance that a real attacker succeeds. It is the chance for one weak method on a toy size.",
          "Forgetting that the toy's n is far too small for real security.",
          "Treating the 100 percent at sigma = 0 as a flaw in the lab. It is the point of the demonstration.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Why noise matters tab, set n to 8 and compare the sigma rows", href: "/post-quantum-crypto-lab" },
      { label: "Dictionary: lattice-based cryptography", href: "/dictionary/lattice-based-cryptography" },
      { label: "Guide: Noise, failure rates and parameters", href: "/post-quantum-crypto-lab#noise-failure-rates-and-parameters" },
    ],
    faq: [
      { q: "Why does elimination fail with noise?", a: "It returns the secret plus a term that depends on the errors, and because the matrix is random that term is large and random-looking in every coordinate." },
      { q: "Is the failure of elimination a security proof?", a: "No. It is a failure of the simplest attack, and better attacks exist, such as lattice reduction, which the lab does not simulate." },
      { q: "Why does the recovery rate fall with n?", a: "Because all n errors have to be zero, and that probability is that of one error raised to the n-th power." },
      { q: "What is a lattice attack?", a: "A method that turns the noisy equations into a problem of finding a short vector in a lattice. It is the main method that real parameters are chosen to resist, and it is not in the lab." },
      { q: "Does this apply to quantum computers?", a: "The lab says nothing about quantum attacks. Regev's reduction shows that an efficient algorithm for the noisy-equation problem would give an efficient quantum algorithm for hard lattice problems, which is evidence, not proof, that none is easy." },
    ],
    related: ["learning-with-errors-in-a-toy-scheme", "noise-failure-rates-and-parameters", "sizes-and-the-cost-of-migration"],
  },
  {
    slug: "hash-based-signatures-from-lamport-to-merkle",
    title: "Hash-based signatures: from Lamport to Winternitz to Merkle trees",
    summary: "How a signature can be built from nothing but a hash function, how Winternitz chains shrink it, how a Merkle tree turns one-time keys into many signatures, and the size of each, computed and checked.",
    minutes: 8,
    sections: [
      {
        h: "A signature from a hash",
        p: [
          "A hash function takes any input and returns a fixed-size digest, here 32 bytes from SHA-256. It is easy to compute and believed hard to reverse. Hash-based signatures use nothing else, which is why they are regarded as the most conservative of the post-quantum families: their security rests on the hash function alone. Against a generic search problem, Grover's algorithm, in the sources, needs about the square root of N steps where a classical search needs about N/2, a square-root speedup and not an exponential one. The Grover lab covers that.",
          "Leslie Lamport described the first scheme in a report dated October 1979, listed in the sources. The secret key is 256 pairs of random 32-byte values, 512 in all. The public key is the hash of each one, another 512 values. To sign a message, compute its 256-bit digest, and for each bit position reveal one value from the pair: the first if the bit is 0, the second if it is 1. The verifier hashes each revealed value and compares it with the public key. A forger who cannot invert the hash cannot produce the unrevealed values.",
        ],
      },
      {
        h: "The sizes in Lamport's scheme",
        p: [
          "The signature reveals 256 values of 32 bytes, so it is 8,192 bytes, and the public key holds 512 values of 32 bytes, which is 16,384 bytes. These are computed in the lab from the formulas, and they match the figures in the Python script. A signature of eight kilobytes is large when a classical ECDSA signature is 64 bytes. Lamport's scheme is also one-time: the guide on signing state shows what happens when a key is used twice.",
        ],
      },
      {
        h: "Winternitz chains",
        p: [
          "The Winternitz one-time signature, which FIPS 205 uses in a form called WOTS+, trades computation for size. Take a secret value and hash it repeatedly to form a chain. The public key is the end of the chain after w − 1 hashes, where w is a parameter. To sign a piece of the message, which is a number from 0 to w − 1, reveal the chain value after that many hashes. The verifier hashes it the rest of the way and compares with the public key. A message piece of 4 bits (w = 16) needs one chain instead of 4 pairs, so the signature is a quarter the size.",
          "There is a catch. If a forger sees the value after 5 hashes, they can compute the value after 6 by hashing again, so they could forge a signature on a larger number. The scheme prevents this by adding a checksum, a few extra chains that sign the sum of the complements of the message pieces. Any increase in one piece decreases the checksum, which the forger cannot do because that requires going backward along a chain.",
          "The number of chains for a 256-bit digest is len1 = 256 / log₂ w message chains and len2 = floor(log₂(len1 × (w − 1)) / log₂ w) + 1 checksum chains. These are the formulas of FIPS 205, which writes the first as 8n divided by log₂ w for an n-byte hash, and the check guide reproduces the lab's numbers with integer arithmetic. For w = 4, 16 and 256 the lab gives 133, 67 and 34 chains, the same counts that RFC 8554 lists for SHA-256 with 2, 4 and 8-bit chains, and signatures of 4,256, 2,144 and 1,088 bytes. Raising w shrinks the signature and raises the work: about len × (w − 1) / 2 hashes to sign on average, which is 200, 503 and 4,335 hashes for the three values.",
        ],
        table: "hash",
      },
      {
        h: "Merkle trees: many signatures from one public key",
        p: [
          "A one-time key signs one message. To sign many, Ralph Merkle's idea, in his CRYPTO '89 paper listed in the sources, is to generate 2^h one-time keys, hash each public key into a leaf of a binary tree, and hash pairs of leaves upward until one root remains. The root is the public key, 32 bytes. A signature contains the one-time signature, the index of the key used, and the h hashes along the path from that leaf to the root, which the verifier uses to recompute the root.",
          "The cost of the tree is small in bytes: each extra level adds 32 bytes to the signature. With w = 16, the lab gives 2,144 bytes for one key (h = 0), 2,464 for h = 10, which signs 1,024 messages, and 2,784 for h = 20, which signs about a million. The public key stays at 32 bytes whatever the height. These sums are my own arithmetic from the one-time signature size and 32 bytes per level.",
        ],
      },
      {
        h: "Worked example: height 10 with w = 16",
        p: [
          "A signer who wants to sign up to 1,024 messages builds a tree of height 10. Each leaf is the hash of a Winternitz public key of 67 chains. A signature on the 5th message holds the one-time signature from key number 5, which is 67 × 32 = 2,144 bytes, and 10 hashes of 32 bytes each for the path, 320 bytes, for 2,464 bytes. The verifier takes the one-time signature, recomputes the public key by hashing each chain to its end, hashes that to a leaf, and then combines it with the 10 path hashes to reach the root. If the root equals the published public key, the signature is accepted.",
          "The signer's work is the expensive part, since building the tree needs the public key of every leaf, which means hashing every chain of every key to its end. For height 20, that is about a million keys with 67 chains of up to 15 hashes each, around a billion hashes, which is feasible but not instant. Real designs cut this cost with further structure. FIPS 205 uses a tree of trees, with d layers, 7 for the 128s set and 22 for 128f. The lab does not model that.",
        ],
        callout: "Hash-based signatures are the case where security is easiest to state and the cost is in size and in the care needed to use each one-time key only once.",
      },
      {
        h: "Common mistakes",
        list: [
          "Treating the digest size as the security level. A 256-bit hash is assumed to give 128 bits of protection against collisions, and the parameters follow that assumption.",
          "Leaving out the checksum in Winternitz chains, which makes forgery easy.",
          "Using a tree for more messages than it has leaves.",
          "Forgetting that the signer, not the verifier, bears most of the computation.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Hash-based signatures tab, compare w = 4, 16 and 256", href: "/post-quantum-crypto-lab" },
      { label: "Dictionary: Grover's algorithm, the quantum attack on hash functions", href: "/dictionary/grovers-algorithm" },
      { label: "Dictionary: post-quantum cryptography", href: "/dictionary/post-quantum-cryptography" },
    ],
    faq: [
      { q: "Why are hash-based signatures considered conservative?", a: "Their security depends only on the hash function, which is also the least exotic assumption in cryptography." },
      { q: "What does w control?", a: "The trade between signature size and signing work. Larger w gives a shorter signature and more hashing." },
      { q: "Why a checksum?", a: "Without it, a forger could hash a revealed chain value further to forge a signature on a larger number." },
      { q: "How big is a Merkle signature?", a: "In the lab, 2,464 bytes at height 10 and w = 16, with a 32-byte public key." },
      { q: "Is the lab's SHA-256 real?", a: "Yes. It matched Python's hashlib on 204 inputs, including the standard abc example and 200 random strings of up to 299 bytes." },
    ],
    related: ["one-time-keys-and-signing-state", "sizes-and-the-cost-of-migration", "what-post-quantum-cryptography-is"],
  },
  {
    slug: "one-time-keys-and-signing-state",
    title: "One-time keys and signing state: what happens when a key is used twice",
    summary: "Why a Lamport key must sign only once, how fast a reused key leaks, a formula for the forgery chance checked by simulation, and why stateful and stateless hash-based signatures differ in practice.",
    minutes: 7,
    sections: [
      {
        h: "What a signature reveals",
        p: [
          "In Lamport's scheme each bit of the message digest has two secret values behind it, one for 0 and one for 1. A signature reveals exactly one of the two for each position. After one signature, half of the secret values are public, and the forger knows, for each position, one value. A new message is forgeable only if its digest agrees with the signed digest at every position, which for 256 bits has probability 2⁻²⁵⁶. That is why one signature is safe.",
          "Sign a second message with the same key and the picture changes. At any position where the two digests differ, both secret values are now known. At positions where they agree, still only one is known. The forger now has a larger toolkit, and each extra signature enlarges it. The one-time in one-time signature is a rule that the signer must keep, and the mathematics does not enforce it.",
        ],
      },
      {
        h: "A formula for the leak",
        p: [
          "Suppose k messages are signed with the same Lamport key, and treat the digests as random bits. At a given position, the value for bit 0 is unknown to the forger only if all k digests had a 1 there, which has probability 2⁻ᵏ. The same holds for the value for bit 1. So at each position the forger knows the value for a given bit with probability 1 − 2⁻ᵏ. A random new message is forgeable when the forger knows the right value at every one of the d positions, so the chance is (1 − 2⁻ᵏ)^d.",
          "This is my own derivation from the structure of the scheme. For d = 256, it gives 8.6 × 10⁻⁷⁸ for k = 1, which is 2⁻²⁵⁶ as expected. For k = 2 it is 1.0 × 10⁻³², for k = 3 it is 1.4 × 10⁻¹⁵, for k = 4 it is 6.7 × 10⁻⁸, for k = 8 it is 0.367, and for k = 16 it is 0.996. The key is nearly harmless after one or two uses against a forger who gets a random message, and nearly open after eight.",
          "I tested the formula by simulation, using a 16-bit digest so that the events are common enough to count. For k = 2, 4 and 8, with 200,000 trials each, the lab's simulation matched the formula to within 0.0006, and a separate NumPy simulation in the check guide agreed within about two standard errors. For k = 1 the formula is 1.5 × 10⁻⁵ at 16 bits and the simulation saw none in 200,000, which is consistent, since about 3 were expected and the count is too small to distinguish.",
        ],
        table: "hash",
      },
      {
        h: "Why this is not the whole danger",
        p: [
          "The figure above is for a random message. A real forger does not need that. A forger who can choose the message, or who can ask the signer to sign messages of their choice, does better. If the forger collects two signatures, they can pick any message whose bits at each position fall within the positions they know, and with a few signatures they can search through many candidate messages, and the digest function constrains which digests they can reach. I did not model a chosen-message forger, and I do not claim any figure for it. The safe reading is that a reused key is broken in the sense that the security proof no longer applies, and a numerical estimate for a random message is a lower bound on the harm, not a safe level.",
        ],
      },
      {
        h: "Stateful and stateless schemes",
        p: [
          "A Merkle tree has 2^h one-time keys, and the signer must never use one twice. That means keeping a counter and updating it before each signature, in storage that survives crashes and backups. This is a stateful scheme. Two stateful hash-based schemes were specified in RFCs, XMSS in RFC 8391 and LMS in RFC 8554, and NIST approved both in SP 800-208 in 2020. RFC 8554 says that once a key value has signed one message it must not sign another, and that a key state used twice leaves no security guarantee. They are conservative, and they put a heavy burden on the signer: restoring a server from an old backup can make the counter go backward and reuse a key.",
          "A stateless scheme avoids the counter. SPHINCS+, the basis of SLH-DSA in FIPS 205, picks a leaf at random from an enormous tree, so large that the chance of picking the same one twice is negligible. The cost is a bigger signature. The lab's size table lists SLH-DSA-128s at 7,856 bytes and SLH-DSA-128f at 17,088, as in Table 2 of FIPS 205, against 2,464 for the Merkle example above. That is a factor of 3 to 7. The faster variant, the f one, trades size for signing speed.",
        ],
      },
      {
        h: "Worked example: a signer that is restored from backup",
        p: [
          "A server signs software releases with a height-10 Merkle tree, which has 1,024 keys. It has signed 300 releases, so the counter is at 300. A disk fails, and the server is restored from a backup made when the counter was 280. The next 20 signatures reuse the keys 280 to 299. Each of those keys was used twice, with different messages. For a Winternitz key, reuse does not hand a forger a free pass in the way the simple Lamport count suggests, since the chains work differently, but the proof no longer covers it, and the loss is of the same kind: the revealed chain values for two different messages let a forger cover more of the space of messages than one signature does. I did not compute a figure for Winternitz reuse.",
          "The lesson is practical. RFC 8554 asks that the counter be saved before a signature is released, and NIST's SP 800-208 requires the keys to stay in hardware modules that do not export them. A stateful scheme has to be run like a database with transactions, and the failure mode is a quiet one. Nothing visible happens until someone looks for a forgery.",
        ],
        callout: "A one-time key is a rule about operations, not a property of the mathematics. Where the state cannot be guaranteed, a stateless scheme is the safer choice, at the cost of larger signatures.",
      },
      {
        h: "Common mistakes",
        list: [
          "Treating a reused key as slightly weaker. It is outside what the security argument covers.",
          "Taking the random-message forgery chance as the whole risk.",
          "Forgetting backups, clones of virtual machines and failover when planning state.",
          "Using a stateful scheme in a system where the state cannot be made durable.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Hash-based signatures tab, move the reuse slider from 1 to 16", href: "/post-quantum-crypto-lab" },
      { label: "Guide: Hash-based signatures from Lamport to Merkle", href: "/post-quantum-crypto-lab#hash-based-signatures-from-lamport-to-merkle" },
      { label: "Dictionary: post-quantum cryptography", href: "/dictionary/post-quantum-cryptography" },
    ],
    faq: [
      { q: "Why is a Lamport key one-time?", a: "Each signature reveals half of the secret values, and each further signature reveals more, until a forger can sign messages of their own." },
      { q: "How many reuses are tolerable?", a: "None, by the design. The formula is a lower bound on the harm for a random message and does not account for a forger who chooses messages." },
      { q: "What is a stateful scheme?", a: "One where the signer keeps a counter of which one-time keys are used. XMSS and LMS, approved in NIST SP 800-208, are of this kind." },
      { q: "What is the stateless alternative?", a: "SLH-DSA, derived from SPHINCS+, which picks keys at random from a huge tree and has larger signatures." },
      { q: "Does the lab simulate a forger?", a: "Only the random-message case, with 16-bit digests to check the formula. A chosen-message forger is not simulated." },
    ],
    related: ["hash-based-signatures-from-lamport-to-merkle", "sizes-and-the-cost-of-migration", "what-post-quantum-cryptography-is"],
  },
  {
    slug: "sizes-and-the-cost-of-migration",
    title: "Sizes and the cost of migration: what post-quantum schemes cost and what the lab leaves out",
    summary: "How much larger keys and signatures are, how the bytes add up in a connection, why harvest-now-decrypt-later and signatures call for different urgency, and the limits of a toy lab.",
    minutes: 7,
    sections: [
      {
        h: "The size table",
        p: [
          "The table lists public key and ciphertext or signature sizes for the final lattice and hash-based standards, with common classical schemes for comparison. The post-quantum figures were checked against FIPS 203, 204 and 205: by formula and table for ML-KEM, by table for ML-DSA and by formula and table for SLH-DSA. The classical ones are raw lengths of the numbers: 32 bytes for an X25519 key, 256 bytes for a 2,048-bit RSA modulus and signature, and two 32-byte numbers for an ECDSA P-256 key or signature, before any encoding is added.",
          "The pattern is clear. A key exchange grows from 32 bytes each way to a public key of 800 to 1,568 bytes and a ciphertext of 768 to 1,568. A signature grows from 64 bytes to 2,420 to 4,627 for the lattice scheme, and 7,856 to 17,088 for the hash-based one, whose public key is only 32 bytes. Lattice schemes are in the middle of the range. Hash-based schemes have the smallest keys and the largest signatures.",
        ],
        table: "sizes",
      },
      {
        h: "Adding up a connection",
        p: [
          "The lab adds the sizes for one key exchange and one signature. With X25519 and ECDSA the sum is 32 + 32 + 64 + 64 = 192 bytes. With ML-KEM-768 and ML-DSA-65 it is 1,184 + 1,088 + 1,952 + 3,309 = 7,533 bytes, 39 times as many. With ML-KEM-768 and SLH-DSA-128s it is 2,272 + 32 + 7,856 = 10,160, about 53 times. These sums are my own arithmetic from the table.",
          "They understate a real handshake in one way and overstate it in another. They understate it, because a real connection sends a certificate chain with several signatures and several public keys, and each would grow. They overstate it for a connection that resumes an earlier session and needs no new signatures. The factor is a guide to the direction and size of the effect, and not a measurement of any protocol.",
          "Cloudflare's report of March 2024, in the sources, describes one effect: a first message carrying a key share of about 1,200 bytes may no longer fit in one network packet, and some middleboxes and other software assume that it does, which broke a small share of connections in earlier experiments. The lab does not simulate networks.",
        ],
      },
      {
        h: "Who needs to move first",
        p: [
          "The urgency differs between encryption and signatures. An adversary who records encrypted traffic today can store it and decrypt it later if a quantum computer arrives, a threat often called harvest now, decrypt later. For data that must stay secret for many years, that is a reason to move key exchange early. A signature is different: a forged signature is useful only at the moment it is checked, so an adversary with a quantum computer in the future cannot go back and forge a signature that was already accepted. The signatures that need care are the long-lived ones, such as a root certificate or firmware that must be trusted for decades.",
          "Michele Mosca's note of 2015, in the sources, states it as an inequality. If x is how long the data must stay secure, y is how long migration takes, and z is how long until a quantum computer breaks current public-key cryptography, then if x + y is greater than z, in his words, we have a serious problem today. With invented numbers for illustration: data to stay secret for 15 years, a migration of 7 years, and a machine in 20 years gives 22 against 20, which is a problem. Nobody knows z, and the migration timeline lab of a later part of this series takes up how to reason about it.",
        ],
      },
      {
        h: "What the lab leaves out",
        list: [
          "Speed. Cloudflare's benchmark had ML-KEM-768 faster than X25519, with results that vary by hardware. The lab measures no timings.",
          "Security levels. The three ML-KEM sizes correspond to different security categories, and the lab does not model what attacks cost at each.",
          "Real lattice attacks and parameters. The toy has n = 16 and the real schemes have structured modules with much larger dimensions.",
          "Side channels. Implementations can leak through timing or power, which has nothing to do with the mathematics and is a major part of real work.",
          "Hybrid designs, which combine a classical and a post-quantum exchange so that the connection stays safe if either holds.",
          "Protocol and hardware effects, such as constrained devices, smart cards and certificates.",
        ],
      },
      {
        h: "Worked example: a device with 4 KiB of room",
        p: [
          "A small embedded device can hold a public key and one signature in a 4,096-byte buffer. With ECDSA, 64 + 64 = 128 bytes fit with a lot of room. With ML-DSA-65, 1,952 + 3,309 = 5,261 bytes do not. ML-DSA-44 gives 1,312 + 2,420 = 3,732, which fits with 364 bytes to spare. SLH-DSA-128s has 32 + 7,856 = 7,888 bytes, which does not. So on this device, only the smallest lattice parameter set fits, and a design might need a different protocol, such as sending the signature in pieces. The sums are my own, and the example is invented to show how sizes constrain choices.",
        ],
        callout: "Moving to post-quantum cryptography is mostly an engineering project about bytes, state, time and trust in new assumptions. The lab can show the sizes and the mechanisms, and it cannot say how safe any scheme is.",
      },
      {
        h: "Common mistakes",
        list: [
          "Treating all quantum threats as equally urgent. Stored encrypted data and long-lived signatures are the first concerns.",
          "Comparing sizes without the protocol around them.",
          "Assuming that a bigger classical key is safe. Larger RSA keys do not defeat Shor's algorithm, only make it somewhat more work.",
          "Quoting sizes without checking the standard. The tables are short and free to read.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Sizes and cost tab, choose ML-KEM-768 with ML-DSA-65", href: "/post-quantum-crypto-lab" },
      { label: "Myth: bigger RSA keys make it quantum-safe", href: "/myths/bigger-rsa-keys-make-it-quantum-safe" },
      { label: "Myth: post-quantum and quantum cryptography are the same", href: "/myths/post-quantum-and-quantum-cryptography-same" },
    ],
    faq: [
      { q: "Which post-quantum signature is smallest?", a: "Of the three standards listed, ML-DSA-44 at about 2.4 KB. The hash-based SLH-DSA has a 32-byte public key but signatures of 7.9 to 17 KB." },
      { q: "What is harvest now, decrypt later?", a: "Recording encrypted traffic today to decrypt it once a quantum computer exists. It is the reason key exchange is treated as more urgent than signatures." },
      { q: "Do post-quantum schemes run slowly?", a: "Not the lattice key exchange: Cloudflare's 2024 benchmark had ML-KEM-768 faster than X25519. The lab does not measure speed." },
      { q: "Are the sizes exact?", a: "Yes for the post-quantum rows, which were checked against FIPS 203, 204 and 205. The classical rows are raw sizes before encoding." },
      { q: "What is a hybrid scheme?", a: "A design that runs a classical and a post-quantum exchange together, so the connection is safe if either is unbroken. Its sizes add." },
    ],
    related: ["what-post-quantum-cryptography-is", "hash-based-signatures-from-lamport-to-merkle", "reproduce-the-post-quantum-lab-in-python"],
  },
  {
    slug: "reproduce-the-post-quantum-lab-in-python",
    title: "Reproduce the post-quantum lab in Python with NumPy",
    summary: "A script that computes the hash-based signature sizes, simulates the toy lattice encryption against the Gaussian formula, and runs the elimination attack with and without noise, with its real output.",
    minutes: 7,
    sections: [
      {
        h: "Why a second implementation",
        p: [
          "The lab's engine is written in TypeScript and runs in your browser. It has a SHA-256 written by hand and a random number generator of its own, so a mistake in either could produce plausible numbers. The script below is a second implementation of the same ideas in Python with NumPy, using the standard library hash and NumPy's generator. If the two agree, the lab's engine does what its description says.",
          "They did agree. The hash matched hashlib on test inputs including the empty string and a thousand letters a, and the check guide extends that to 204 inputs. The signature sizes matched exactly. The failure rate of the toy encryption matched within the run-to-run spread, and the elimination success rates matched the exact probability that all errors vanish. The script needs NumPy only, and runs in about five seconds.",
        ],
      },
      {
        h: "The script",
        code: [{ title: "pq_demo.py", code: DEMO }],
      },
      {
        h: "Output from one run",
        p: [
          "This is the output when the script was run for this guide, with the fixed seeds in it. A rerun with the same library versions gives the same numbers.",
        ],
        code: [{ title: "Output", code: OUT }],
      },
      {
        h: "How to read it",
        list: [
          "The Winternitz lines give 128 + 5, 64 + 3 and 32 + 2 chains and signatures of 4,256, 2,144 and 1,088 bytes, which are the lab's numbers. The Lamport signature is 256 × 32 = 8,192 bytes and the public key 512 × 32 = 16,384.",
          "A Lamport key reused eight times is forgeable for a random message with chance 0.3672, the lab's 0.367.",
          "The toy encryption fails 0.05 percent of the time at sigma = 4, 1.7 percent at 6 and 6.9 percent at 8, against 0.03, 1.68 and 7.27 percent from the formula. The lab's own simulation gave 7.58 percent at sigma = 8 with 20,000 bits. The differences are within the spread of about 0.2 percentage points between runs, which comes from the 20 messages that share each key.",
          "Elimination recovered the secret every time with no noise, 4.9 percent of the time at sigma = 0.5 and none of the 3,984 trials at sigma = 1. The expected share for sigma = 0.5 is 0.683 to the power 8, which is 4.7 percent.",
        ],
      },
      {
        h: "What each part does",
        p: [
          "The function wots computes the number of chains for a hash of nb bytes. It divides 8 × nb bits by log₂ w and rounds up for the message chains, and takes the checksum chains from the largest checksum the message could produce. The signature is one hash value per chain.",
          "The function lwe_fail makes a key, draws a random subset of the equations for each bit, and decrypts with the residue test. It reuses a key for 20 bits before making a new one, as the lab does. The formula in the loop takes the standard deviation of the sum as the square root of m/2 times sigma squared plus 1/12, and the failure chance as the complementary error function of q/4 over that, divided by the square root of 2.",
          "The function solve is Gaussian elimination modulo a prime. It finds a pivot in each column, scales the row by the modular inverse of the pivot, and clears the column in all other rows. A singular matrix is skipped, which happens in under 1 percent of cases for q = 257.",
        ],
      },
      {
        h: "How the two implementations compared",
        p: [
          "I compared the lab's engine and a separate NumPy script over several seeds. At sigma = 8 the engine's mean over twelve seeds of 60,000 bits was 0.0738 with a spread of 0.0021 between seeds, and the NumPy mean over six seeds was 0.0729 with a spread of 0.0024. The formula gave 0.0727. A first comparison at a single seed showed a gap of about 5 percent, which looked like a bug and turned out to be the spread between seeds, since the 60,000 bits come from only 3,000 keys. I only know that by repeating the runs, and it is a good reason to report spread whenever a simulation shares randomness between its trials.",
        ],
      },
      {
        h: "Worked example: reading the elimination lines",
        p: [
          "Look at the three lines for n = 8. With sigma = 0 the secret is recovered in all 3,985 trials that had an invertible matrix. With sigma = 0.5 the rate is 4.9 percent, and with sigma = 1.0 it is zero in 3,984 trials. The exact answer for sigma = 1.0 is 0.383 to the eighth power, 0.046 percent, so zero in about 4,000 trials is what to expect, since the expected count is under two.",
          "That is a useful habit when reading any simulation: ask what count the rate implies. A rate of zero in four thousand trials rules out rates above about one in thirteen hundred, and says nothing about smaller ones. The lab's table of 1,500 trials per cell can only resolve rates down to about one in five hundred, which is why that table shows a single success in 1,500 trials, 0.07 percent, for the sigma = 1 and n = 8 cell, when the rate is 0.046 percent.",
        ],
      },
      {
        h: "Extending the script",
        list: [
          "Add a loop over q in 257, 521 and 1,031 and compare the failure rate at a fixed sigma. The formula predicts it falls as q grows, and the lab's second selector shows the same.",
          "Compute the exact distribution of the noise sum by convolving the discrete error distribution, which replaces the Gaussian formula. The check guide does this and gives 1.77 percent at sigma = 6.",
          "Replace the bit encryption by an encryption of a small integer, and see how the margin shrinks. This is the step towards the many-bit schemes of the real standards.",
        ],
      },
      {
        h: "Limits and common mistakes",
        list: [
          "Comparing a single run of each program. Only averages over several seeds are comparable here.",
          "Forgetting that rounding differs. NumPy rounds halves to even and the lab rounds halves up, which is invisible at these noise values.",
          "Reading agreement as a security statement. It confirms that the lab simulates its description. It does not show that the description is a secure scheme, and at n = 16 it is not.",
          "Using this toy for anything but learning.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: compare with the Noisy encryption tab at sigma 4, 6 and 8", href: "/post-quantum-crypto-lab" },
      { label: "Lab: compare with the Why noise matters tab at n = 8", href: "/post-quantum-crypto-lab" },
      { label: "Guide: Noise, failure rates and parameters", href: "/post-quantum-crypto-lab#noise-failure-rates-and-parameters" },
    ],
    faq: [
      { q: "Do I need a cryptography library?", a: "No. The script uses hashlib from the standard library and NumPy." },
      { q: "How long does it take?", a: "About five seconds on an ordinary computer." },
      { q: "Will I get the same numbers?", a: "The sizes exactly. The simulated rates only up to the seed spread, which is of the order of 0.2 percentage points at sigma = 8." },
      { q: "Can I use this toy to encrypt data?", a: "No. Its sizes were chosen for speed, not security, and the scheme has no protection against chosen ciphertexts." },
      { q: "Where does the 4.7 percent come from?", a: "It is the probability that all eight rounded errors are zero, 0.683 to the eighth power." },
    ],
    related: ["noise-failure-rates-and-parameters", "why-noise-defeats-elimination", "hash-based-signatures-from-lamport-to-merkle"],
  },
  {
    slug: "check-the-post-quantum-lab",
    title: "Checking the lab: an independent script, the standards and an exact failure rate",
    summary: "How every number in the lab was checked: the SHA-256 against Python's hashlib on 204 inputs, the sizes against the formulas and tables of FIPS 203, 204 and 205, and the toy's failure rate against an exact calculation that the Gaussian formula only approximates.",
    minutes: 9,
    sections: [
      {
        h: "What was checked, and how",
        p: [
          "The lab's engine is one TypeScript file that the browser runs. To check it, a short script loads that same file, runs it on fixed inputs and writes every result to a file called lab.json. A second program, written separately in Python with NumPy, reads lab.json and recomputes each result by another route. Where a quantity has an exact value, the Python side computes it exactly. Where it is a simulation, the Python side compares it with the exact value and says how many standard errors apart they are.",
          "Five things were checked: the hash function, the sizes of the hash-based signatures, the sizes in the table of standards, the forgery chance of a reused Lamport key, and the two simulations of the toy lattice scheme, its decryption failure rate and the elimination attack. The lab-side script ran in about 5.5 seconds and the Python check in about 2 seconds, both with fixed seeds, so a rerun gives the same numbers.",
        ],
      },
      {
        h: "The lab-side script",
        p: [
          "Run it from the root of the site's code with Node and the TypeScript package installed. It transpiles the engine, imports it, prints a line per result and writes lab.json.",
        ],
        code: [
          { title: "check_lab.mjs", code: CHECK_LAB },
          { title: "Output", code: CHECK_LAB_OUT, note: "The sizes printed in section 6 are the lab's table. The Python check below compares each with the standards." },
        ],
      },
      {
        h: "The independent check",
        p: [
          "The Python program uses hashlib for SHA-256, integer arithmetic for the chain counts, the formulas and tables of the three standards for the sizes, and a convolution for the exact failure rate of the toy scheme. It shares no code with the lab.",
        ],
        code: [
          { title: "check_python.py", code: CHECK_PY },
          { title: "Output", code: CHECK_PY_OUT },
        ],
      },
      {
        h: "What agreed",
        list: [
          "SHA-256. The lab's hash matched hashlib on all 204 inputs: the empty string, abc, a thousand letters a, the 56-byte test string that fills a block exactly, and 200 random byte strings of lengths 1 to 299, which cover messages of one to five blocks.",
          "Winternitz chains. For w = 4, 16 and 256 with 32-byte hashes the lab gives 133, 67 and 34 chains. These are the p values in the table of RFC 8554 for chains of 2, 4 and 8 bits with SHA-256. With 16-byte hashes and w = 16 the lab gives 35 chains, which is FIPS 205's len = 2n + 3.",
          "ML-KEM sizes. The lab's 800, 1,184 and 1,568 bytes for the public key and 768, 1,088 and 1,568 for the ciphertext come out exactly from FIPS 203's formulas 384k + 32 and 32(du·k + dv) with the parameters of its Table 2, and they match its Table 3.",
          "ML-DSA sizes. The lab's public keys of 1,312, 1,952 and 2,592 bytes and signatures of 2,420, 3,309 and 4,627 match the size table of FIPS 204.",
          "SLH-DSA sizes. FIPS 205 gives the signature size as (1 + k(1 + a) + h + d·len)·n bytes. With the parameters in its Table 2, that is 7,856 bytes for the 128s set and 17,088 for 128f, which the lab lists, and the public key is 2n = 32 bytes.",
          "Lamport reuse. The lab's chances for a 256-bit digest agree with an exact evaluation to a relative 7 × 10⁻¹⁵. At 16-bit digests, the formula, the lab's simulation and a separate NumPy simulation of 200,000 trials agree within about two standard errors for k = 2, 4 and 8.",
          "Elimination. Gaussian elimination returns the secret only when every rounded error is zero, so the exact success rate is the chance of a zero error raised to the power n. The lab's 1,500-trial table is within 2.3 standard errors of that in every cell, and its 40,000-trial run at n = 8 and sigma = 1 gave 0.048 percent against an exact 0.046.",
        ],
      },
      {
        h: "What the check found: the formula's tail",
        p: [
          "The earlier guides noted that at small noise the simulations came out a little above the Gaussian formula and called the heavier tail a likely cause, without testing it. The check now tests it. The noise in a ciphertext is a sum of 40 independent terms, each zero with chance one half and otherwise a rounded Gaussian number. That distribution can be computed exactly, by convolving the distribution of one term with itself 40 times and then folding the result modulo q. Nothing is simulated.",
          "The exact standard deviation is the same as the formula's to every digit printed, 17.94 at sigma = 4 and 26.86 at sigma = 6. So the variance in the formula is right, and the extra randomness from the size of the subset is already inside it. What differs is the shape. A sum whose number of terms varies is a mixture of Gaussians of different widths, and such a mixture has more weight far out than a single Gaussian with the same variance. At sigma = 4 the exact failure rate is 0.048 percent against the formula's 0.034, which is 40 percent more. At sigma = 6 it is 1.77 against 1.68 percent. In the middle the two cross, and at sigma = 20 the formula's 47.3 percent is too high, because the noise wraps around modulo q, and the exact value is 43.7 percent.",
          "This changes one sentence in the guide on parameters: the cause of the gap is no longer a guess. It does not change any table of the lab, because the tables show the formula and the simulation side by side and both are correctly computed. The lab's simulated 7.58 percent at sigma = 8 is 0.28 points above the exact 7.30, inside the spread that comes from twenty bits sharing each key. Twelve runs of 60,000 bits averaged 7.38 percent with a spread of 0.21 points between runs.",
        ],
      },
      {
        h: "Worked example: the exact rate at sigma = 6",
        p: [
          "Start with one equation. Its error is a Gaussian number with sigma = 6 rounded to a whole number, so the chance of the value x is the Gaussian probability between x − 0.5 and x + 0.5. The equation is used with chance one half, so the term it adds is 0 with chance one half plus that, and x with half the Gaussian probability otherwise. Convolve that list of probabilities with itself 40 times and you have the exact distribution of the noise sum, from about −2,900 to 2,900 in principle, though all but a tiny share lies within ±150.",
          "Fold it modulo 257 and add up the probability of residues more than 64.25 from zero. That is the chance that a 0 bit is read as 1. For a 1 bit, shift by 128 first. The average of the two is 1.770 percent. The Gaussian formula gave 1.677 percent and the lab's simulation 1.690. The simulation's spread at this noise is up to about 0.4 points, so all three are consistent, and the exact value is the one to quote.",
        ],
      },
      {
        h: "Limits of the check",
        list: [
          "It checks that the lab computes what its text says. It does not check that the toy is secure, and it is not.",
          "The sizes of the standards were checked against the documents, but the lab's handshake totals are still sums of two rows, not measurements of any protocol.",
          "The Winternitz figures count chains only. A real LM-OTS signature in RFC 8554 adds a 4-byte type and a 32-byte random value, so the w = 16 figure there is 2,180 bytes against the lab's 2,144.",
          "The chosen-message forger and the cost of lattice attacks are outside both programs.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Noisy encryption tab, sigma 4, then 6", href: "/post-quantum-crypto-lab" },
      { label: "Guide: Noise, failure rates and parameters", href: "/post-quantum-crypto-lab#noise-failure-rates-and-parameters" },
      { label: "Guide: What the papers and standards say", href: "/post-quantum-crypto-lab#what-the-papers-and-standards-say" },
    ],
    faq: [
      { q: "Did the check find any error in the lab?", a: "No computing error. It turned a guess in the text into a finding: the Gaussian formula underestimates the far tail, by 40 percent at sigma = 4, because the real noise is a mixture with heavier tails." },
      { q: "How can a failure rate be computed exactly?", a: "The noise is a sum of independent terms with known distributions, so its distribution is a convolution, which a computer does in milliseconds for 40 terms." },
      { q: "Why does the formula get the variance right and the tail wrong?", a: "Variance only measures the average square. Two distributions with the same variance can differ far out, and a mixture of widths has more weight there." },
      { q: "Were the sizes of ML-KEM, ML-DSA and SLH-DSA checked?", a: "Yes, against FIPS 203, 204 and 205: by formula for ML-KEM and SLH-DSA, and by the size table for ML-DSA." },
      { q: "How long do the checks take?", a: "About 5.5 seconds for the lab side and 2 for the Python side." },
    ],
    related: ["reproduce-the-post-quantum-lab-in-python", "noise-failure-rates-and-parameters", "what-the-papers-and-standards-say"],
  },
  {
    slug: "what-the-papers-and-standards-say",
    title: "What the papers and standards say: Shor, Regev, the NIST standards and the broken candidates",
    summary: "The fifteen sources behind this lab, read and summarised: where the quantum threat comes from, where learning with errors comes from, what FIPS 203, 204 and 205 fix, which candidates were broken and how quickly, and what deployment has shown.",
    minutes: 9,
    sections: [
      {
        h: "The threat and the replacement problem",
        p: [
          "Peter Shor's paper, posted in 1995 and listed in the sources, gives efficient randomized algorithms for factoring integers and finding discrete logarithms on a hypothetical quantum computer, with a number of steps polynomial in the size of the input. Its abstract notes that both problems are thought to be hard on classical computers and are the basis of several proposed cryptosystems. That is the whole reason for this lab.",
          "Oded Regev's paper on lattices and learning with errors, in the version posted to arXiv, introduces the learning problem as an extension of learning parity with noise to larger moduli. Its main result is a reduction from worst-case lattice problems to that learning problem, and the paper stresses that the reduction is quantum: an efficient method for the learning problem would give an efficient quantum algorithm for the lattice problems. It then builds a classical public-key cryptosystem on the problem, which is the scheme the lab's first tab copies in miniature. Whether the reduction can be made classical is left as an open question.",
          "Lov Grover's paper gives the search algorithm that finds a marked item among N in about the square root of N steps, against about N/2 classically. That square-root speedup is the best quantum help a generic attacker gets against a hash function, which is why hash-based signatures are counted as conservative.",
        ],
      },
      {
        h: "What the three standards fix",
        p: [
          "All three were published on 13 August 2024. FIPS 203 defines ML-KEM, derived from the round-three version of CRYSTALS-Kyber, with security tied to module learning with errors, which the standard describes as a generalisation of learning with errors. Every parameter set uses polynomials of degree 256 and the modulus q = 3,329, with k = 2, 3 or 4 for ML-KEM-512, 768 and 1024. Its Table 1 gives the decapsulation failure rates as 2⁻¹³⁸·⁸, 2⁻¹⁶⁴·⁸ and 2⁻¹⁷⁴·⁸, figures it calls heuristic estimates.",
          "FIPS 204 defines ML-DSA, derived from CRYSTALS-Dilithium, with security resting on module learning with errors and a variant of the module short integer solution problem. Its modulus is 8,380,417. FIPS 205 defines SLH-DSA, based on SPHINCS+, and calls it a stateless hash-based signature. It uses Winternitz chains with w = 16 inside a large tree of trees, with parameter sets for 16, 24 and 32-byte hashes, and it points to SP 800-208 for the stateful schemes.",
          "NIST's announcement of March 2025 added HQC, built on error-correcting codes, as a backup for ML-KEM, with a draft standard expected in about a year and a final one planned for 2027. The same page said a fourth standard built around Falcon would be released shortly as FIPS 206. I did not check the status of either after that announcement, so read the NIST pages for anything newer.",
        ],
      },
      {
        h: "The broken candidates",
        p: [
          "Castryck and Decru's paper, presented at EUROCRYPT 2023, gives a classical key recovery attack on SIDH, the isogeny scheme behind SIKE. It notes that SIKE had just advanced to the fourth round of NIST's process, and reports that its Magma implementation breaks SIKEp434, a parameter set aimed at the lowest security category, in about ten minutes on a single core.",
          "Ward Beullens's paper on Rainbow, a multivariate signature that was one of three signature finalists still in the process, gives attacks that beat the earlier ones on every submitted parameter set and recovers the secret key for the lowest-level parameters of the second-round submission in about 53 hours on average on a standard laptop. Both breaks were classical. Neither needed a quantum computer, and both came after years of public review. That is the strongest argument in the sources for caution about any assumption that has not been studied for long.",
        ],
      },
      {
        h: "Hash-based signatures and state",
        p: [
          "Lamport's report CSL-98, dated October 1979, is the one-time signature from a one-way function that the lab's third tab builds. His own note on it calls it an improvement on a 1978 scheme of Michael Rabin, and says he did not publish it at the time. Merkle's paper “A certified digital signature,” in the CRYPTO '89 proceedings, builds a practical signature system on a conventional encryption function, with security equal to that function's.",
          "RFC 8554, published in April 2019, specifies the Leighton–Micali scheme with SHA-256. It is blunt about state. It says the signing algorithm modifies the private key as a side effect, that a private key value once used must not sign another message, that if a key state is used twice no security guarantee remains, and that the counter must be saved before a signature is released. NIST's project page on stateful hash-based signatures says SP 800-208, published on 30 October 2020, approved XMSS and LMS, but requires keys to be generated and used in hardware modules that do not export them, because the security depends on careful handling of state.",
        ],
      },
      {
        h: "Urgency and deployment",
        p: [
          "Michele Mosca's note of 2015 states the inequality directly. With x the time data must stay secure, y the time to deploy quantum-safe tools and z the time until a quantum computer breaks current public-key cryptography, if x + y is greater than z we have a serious problem today. In the same note he gave his own estimate of a 1 in 7 chance of breaking RSA-2048 by 2026 and 1 in 2 by 2031. That is a forecast from one expert and not a measurement.",
          "Bas Westerbaan's Cloudflare post of March 2024 reports what happened when the bigger keys met the internet. It lists ML-KEM-768 key shares of 1,184 bytes from the client and 1,088 from the server, against 32 for X25519. It says some middleboxes and other software assume the first message of a connection fits in one packet, and that breakage in earlier experiments was traced to that. On speed, its benchmark had ML-KEM-768 faster than X25519, with the caveat that results vary by hardware. It also reports that hybrid post-quantum key agreement was then about 1.8 percent of Cloudflare's TLS 1.3 connections, and that signatures are harder to migrate than key exchange.",
        ],
      },
      {
        h: "Worked example: the toy against ML-KEM",
        p: [
          "The lab's toy at sigma = 6 fails on 1.77 percent of bits, exactly. ML-KEM-768 fails with probability 2⁻¹⁶⁴·⁸ per decapsulation by FIPS 203's estimate, which is about 2.5 × 10⁻⁵⁰. To see the gap, imagine every person on Earth opening a million connections a second for the age of the universe. That is under 10³⁴ connections, and the expected number of ML-KEM failures in them is still below 10⁻¹⁵.",
          "The parameters explain much of the difference. The toy's modulus is 257 and its noise has a standard deviation of 6. ML-KEM's modulus is 3,329, and FIPS 203's Table 2 sets its noise parameters, η₁ and η₂, to 2 or 3. The noise is a far smaller share of the modulus. That is the same lever as raising q in the lab, pulled much harder, with the security side made up by the much larger dimension of a module of rank 2 to 4 over polynomials of degree 256.",
        ],
        callout: "The sources agree on the shape of the story: Shor makes the old schemes breakable, learning with errors and hash functions are the main replacements, the standards fix sizes and parameters, and new assumptions have failed classically before they ever met a quantum computer.",
      },
      {
        h: "Common mistakes",
        list: [
          "Citing a candidate's progress through the NIST rounds as evidence of security. SIKE reached round four and Rainbow was a finalist.",
          "Reading Mosca's estimate as a date. It is a probability stated by one person in 2015.",
          "Assuming the stateful hash-based schemes are drop-in replacements. SP 800-208 restricts them to hardware modules.",
          "Quoting a size from a blog post or a half-remembered figure instead of the standard. The tables in FIPS 203, 204 and 205 are short and free to read.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Sizes and cost tab, ML-KEM-768 with ML-DSA-65", href: "/post-quantum-crypto-lab" },
      { label: "Guide: Checking the lab", href: "/post-quantum-crypto-lab#check-the-post-quantum-lab" },
      { label: "Dictionary: lattice-based cryptography", href: "/dictionary/lattice-based-cryptography" },
    ],
    faq: [
      { q: "When were the first post-quantum standards published?", a: "FIPS 203, 204 and 205 were all published on 13 August 2024." },
      { q: "How often does ML-KEM fail to decrypt?", a: "FIPS 203 estimates 2^−138.8, 2^−164.8 and 2^−174.8 for the three parameter sets, about 10^−42 to 10^−53." },
      { q: "How fast was SIKE broken?", a: "Castryck and Decru report about ten minutes on a single core for SIKEp434." },
      { q: "What is HQC?", a: "A code-based key encapsulation that NIST chose in March 2025 as a backup for ML-KEM, with a final standard planned for 2027." },
      { q: "Why does SP 800-208 restrict XMSS and LMS?", a: "Because their security depends on never reusing a one-time key, so it requires keys to stay in hardware modules that do not export them." },
    ],
    related: ["what-post-quantum-cryptography-is", "one-time-keys-and-signing-state", "check-the-post-quantum-lab"],
  },
];
