import type { Reference } from "@/lib/content/gatesGuide";

export const SURFACE_REVIEWED = "20 December 2026";

export type SSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  code?: { title: string; code: string; note?: string }[];
  table?: "layout" | "d3" | "leading" | "threshold" | "scaling" | "resource";
};

export type SurfaceGuide = {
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
  { label: "A. Yu. Kitaev, “Fault-tolerant quantum computation by anyons,” Annals of Physics (2003), arXiv:quant-ph/9707021", url: "https://arxiv.org/abs/quant-ph/9707021", note: "Read the abstract and this site’s research page. A two-dimensional system with anyonic excitations as a quantum computer that is fault-tolerant by its physical nature; the research page describes the toric code." },
  { label: "E. Dennis, A. Kitaev, A. Landahl and J. Preskill, “Topological quantum memory,” Journal of Mathematical Physics (2002), arXiv:quant-ph/0110143", url: "https://arxiv.org/abs/quant-ph/0110143", note: "Read the abstract. An order-disorder transition at a nonzero critical error rate, modelled by a three-dimensional lattice gauge theory with quenched disorder." },
  { label: "C. Wang, J. Harrington and J. Preskill, “Confinement-Higgs transition in a disordered gauge theory and the accuracy threshold for quantum memory,” Annals of Physics (2003), arXiv:quant-ph/0207088", url: "https://arxiv.org/abs/quant-ph/0207088", note: "Read the abstract. Zero-temperature critical concentrations of 10.31 percent for the two-dimensional random-bond Ising model and 2.93 percent for the three-dimensional gauge model; 10.93 percent on the Nishimori line from earlier work." },
  { label: "D. S. Wang, A. G. Fowler and L. C. L. Hollenberg, “Surface code quantum computing with error rates over 1%,” Physical Review A 83, 020302 (2011), arXiv:1009.3686", url: "https://arxiv.org/abs/1009.3686", note: "Read the abstract. Thresholds of 1.1 to 1.4 percent for various physically reasonable models." },
  { label: "A. G. Fowler, M. Mariantoni, J. M. Martinis and A. N. Cleland, “Surface codes: Towards practical large-scale quantum computation,” Physical Review A 86, 032324 (2012), arXiv:1208.0928", url: "https://arxiv.org/abs/1208.0928", note: "Read the paper. A threshold of 0.57 percent per step, a fitted logical error of about 0.03 (p/p_th)^((d+1)/2), and about a billion physical qubits for a day to factor a 2,000-bit number." },
  { label: "D. Horsman, A. G. Fowler, S. Devitt and R. Van Meter, “Surface code quantum computing by lattice surgery,” New Journal of Physics 14, 123011 (2012), arXiv:1111.4022", url: "https://arxiv.org/abs/1111.4022", note: "Read the abstract and this site’s research page. Splitting and merging planar code patches for universal computation without braiding." },
  { label: "O. Higgott and C. Gidney, “Sparse Blossom: correcting a million errors per core second with minimum-weight matching,” Quantum (2025), arXiv:2303.15933", url: "https://arxiv.org/abs/2303.15933", note: "Read the abstract. A blossom variant for decoding, released in PyMatching version 2, under a microsecond per round at distance 17 and 0.1 percent circuit noise." },
  { label: "J. Bausch et al., “Learning to decode the surface code with a recurrent, transformer-based neural network,” Nature (2024), arXiv:2310.05900", url: "https://arxiv.org/abs/2310.05900", note: "Read the abstract and this site’s research page. Outperforms algorithmic decoders on real distance-3 and distance-5 Sycamore data and in simulation up to distance 11." },
  { label: "Google Quantum AI and collaborators, “Quantum error correction below the surface code threshold,” Nature (2025), arXiv:2408.13687", url: "https://arxiv.org/abs/2408.13687", note: "Read the abstract and this site’s research page. A 101-qubit distance-7 memory with 0.143 ± 0.003 percent error per cycle and Λ = 2.14 ± 0.02." },
  { label: "C. Gidney and M. Ekerå, “How to factor 2048 bit RSA integers in 8 hours using 20 million noisy qubits,” Quantum 5, 433 (2021), arXiv:1905.09749", url: "https://arxiv.org/abs/1905.09749", note: "Read the abstract. 20 million noisy qubits and 8 hours at a gate error of 10⁻³." },
  { label: "C. Gidney, “How to factor 2048 bit RSA integers with less than a million noisy qubits” (2025), arXiv:2505.15917", url: "https://arxiv.org/abs/2505.15917", note: "Read the abstract. Fewer than a million noisy qubits and less than a week at a gate error of 0.1 percent and a 1 µs cycle." },
];

const DEMO = `import itertools

d = 3
n = d * d

# faces (i, j) between data qubits; Z check when i + j is even, X check when odd
checks = []
for i in range(d + 1):
    for j in range(d + 1):
        kind = "Z" if (i + j) % 2 == 0 else "X"
        interior = 1 <= i <= d - 1 and 1 <= j <= d - 1
        top_bottom = i in (0, d) and 1 <= j <= d - 1 and kind == "X"
        left_right = j in (0, d) and 1 <= i <= d - 1 and kind == "Z"
        if interior or top_bottom or left_right:
            qs = [r * d + c for r, c in [(i-1, j-1), (i-1, j), (i, j-1), (i, j)] if 0 <= r < d and 0 <= c < d]
            checks.append((kind, qs))
z_checks = [qs for k, qs in checks if k == "Z"]
x_checks = [qs for k, qs in checks if k == "X"]
print("data qubits", n, "X checks", len(x_checks), "Z checks", len(z_checks), "total qubits", n + len(checks))

# every X check and Z check overlap on an even number of qubits
assert all(len(set(a) & set(b)) % 2 == 0 for a in x_checks for b in z_checks)
logical_z = [c for c in range(d)]            # row 0

def syndrome(err):                            # err: tuple of 0/1, X errors seen by Z checks
    return tuple(sum(err[q] for q in qs) % 2 for qs in z_checks)

def weight(err): return sum(err)

# group the 2^9 bit-flip patterns by syndrome and by logical class (does it flip the logical Z?)
table = {}
for bits in itertools.product((0, 1), repeat=n):
    s = syndrome(bits)
    cls = sum(bits[q] for q in logical_z) % 2
    table.setdefault(s, {0: [], 1: []})[cls].append(bits)

def p_pattern(bits, p):
    w = weight(bits)
    return p ** w * (1 - p) ** (n - w)

def failure_ml(p):
    # optimal (maximum-likelihood) decoder: for each syndrome, bet on the more likely logical class
    tot = 0.0
    for s, by in table.items():
        a = sum(p_pattern(b, p) for b in by[0]); b_ = sum(p_pattern(b, p) for b in by[1])
        tot += min(a, b_)
    return tot

def failure_lookup(p):
    # minimum-weight lookup decoder, ties broken by the first pattern in enumeration order
    tot = 0.0
    for s, by in table.items():
        allp = [(weight(b), idx, cls) for cls in (0, 1) for idx, b in enumerate(by[cls])]
        best = min(allp, key=lambda t: (t[0], t[2], t[1]))
        chosen_cls = best[2]
        tot += sum(p_pattern(b, p) for b in by[1 - chosen_cls])
    return tot

# every single-qubit error is corrected by minimum-weight decoding:
# its syndrome has no pattern of weight 1 or less in the other logical class
for q in range(n):
    e = [0] * n; e[q] = 1
    s = syndrome(e)
    cls = sum(e[r] for r in logical_z) % 2
    assert all(weight(b) > 1 for b in table[s][1 - cls])
print("all 9 single-qubit errors corrected")

for p in (0.02, 0.05, 0.10):
    print(f"p = {p:.2f}  maximum-likelihood failure {failure_ml(p):.5f}  lookup decoder failure {failure_lookup(p):.5f}  no coding {p:.5f}")
`;

const DEMO_OUT = `data qubits 9 X checks 4 Z checks 4 total qubits 17
all 9 single-qubit errors corrected
p = 0.02  maximum-likelihood failure 0.00666  lookup decoder failure 0.00666  no coding 0.02000
p = 0.05  maximum-likelihood failure 0.03686  lookup decoder failure 0.03686  no coding 0.05000
p = 0.10  maximum-likelihood failure 0.11969  lookup decoder failure 0.11969  no coding 0.10000`;

const CHECK_LAB = `// Runs the surface code lab's own engine outside the browser and prints every number the guides quote.
import ts from "typescript";
import fs from "fs";
fs.mkdirSync("_chk", { recursive: true });
for (const f of ["surface", "sim"]) {
  let src = ts.transpileModule(fs.readFileSync(\`lib/quantum/\${f}.ts\`, "utf8"), { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 } }).outputText;
  src = src.replace(/from "(\\.\\/|@\\/lib\\/quantum\\/)([a-zA-Z]+)"/g, 'from "./$2.mjs"');
  fs.writeFileSync(\`_chk/\${f}.mjs\`, src);
}
const Q = await import(process.cwd() + "/_chk/surface.mjs");
fs.rmSync("_chk", { recursive: true });
const lab = {}, pc = (x, k = 2) => (100 * x).toFixed(k) + "%";

console.log("== Layout");
lab.layouts = {};
for (const d of [3, 5, 7, 9, 11]) { const L = Q.layout(d); lab.layouts[d] = { checks: L.checks.map((c) => [c.kind, c.qubits]), logicalX: L.logicalX, logicalZ: L.logicalZ };
  console.log("d", d, "data", L.n, "X checks", L.xIdx.length, "Z checks", L.zIdx.length, "total", Q.physicalQubits(d)); }

console.log("== Distance 3, all 512 bit-flip patterns");
const c3 = Q.weightCounts(3, 9); lab.d3 = c3;
console.log("patterns by weight", c3.total.join(" "), "| failing", c3.failing.join(" "));
lab.d3exact = [0.02, 0.05, 0.1, 0.2, 0.5].map((p) => [p, Q.exactFailure(c3, 9, p)]);
for (const [p, f] of lab.d3exact) console.log("p", p, "exact failure", f.toFixed(5));
console.log("break-even with a bare qubit:", Q.pseudoThreshold((p) => Q.exactFailure(c3, 9, p)).toFixed(4), "| leading 18 p^2 (1-p)^7 at 0.02:", Q.leadingEstimate(2, 18, 9, 0.02).toFixed(5));
for (const p of [0.02, 0.1, 0.2]) { const r = Q.monteCarlo(3, p, 40000, 77, "bitflip"); console.log(\`Monte Carlo 40,000 shots at p = \${p}: \${r.rate.toFixed(5)} +- \${r.se.toFixed(5)} (exact \${Q.exactFailure(c3, 9, p).toFixed(5)})\`); }

console.log("== Smallest failing weight, enumerated");
for (const [d, w] of [[5, 3], [7, 4]]) { const c = Q.weightCounts(d, w); console.log("d", d, "weights 0..", w, "failing", c.failing.join(" "), "of", c.total.join(" "), "| stored", JSON.stringify(Q.LEADING_COUNTS[d])); }

console.log("== Threshold table, 4,000 shots, seeds 1000 + d");
lab.thresh = [];
for (const p of [0.04, 0.06, 0.08, 0.09, 0.1, 0.11, 0.12]) { const rs = [3, 5, 7, 9].map((d) => Q.monteCarlo(d, p, 4000, 1000 + d, "bitflip")); lab.thresh.push([p, rs.map((r) => r.rate)]);
  console.log("p", p.toFixed(2), rs.map((r) => pc(r.rate, 1)).join(" "), "fallbacks", rs.reduce((a, r) => a + r.fallbacks, 0)); }
console.log("== Finer scans, 20,000 shots, seeds 3000 + d (bit flip) and 4000 + d (depolarizing)");
lab.fine = [];
for (const [model, ps, base] of [["bitflip", [0.09, 0.095], 3000], ["depol", [0.13, 0.15], 4000]]) for (const p of ps) {
  const r3 = Q.monteCarlo(3, p, 20000, base + 3, model), r9 = Q.monteCarlo(9, p, 20000, base + 9, model); lab.fine.push([model, p, r3.rate, r9.rate]);
  console.log(model, "p", p, "d3", pc(r3.rate), "d9", pc(r9.rate), "fallbacks", r3.fallbacks + r9.fallbacks); }
console.log("== Scaling table, 20,000 shots, seeds 2000 + d");
lab.scale = [];
for (const p of [0.03, 0.05]) { const rs = [3, 5, 7, 9].map((d) => Q.monteCarlo(d, p, 20000, 2000 + d, "bitflip")); lab.scale.push([p, rs.map((r) => [r.rate, r.fails])]);
  console.log("p", p, rs.map((r) => \`\${pc(r.rate, 3)} (\${r.fails})\`).join(" "), "Lambda", rs.slice(0, 3).map((r, i) => (r.rate / rs[i + 1].rate).toFixed(2)).join(" ")); }
console.log("simple law Lambda = 0.092/p:", (0.092 / 0.03).toFixed(1), (0.092 / 0.05).toFixed(1));
console.log("== Leading order against a long run at p = 0.03 (200,000 shots, seeds 5000 + d)");
for (const d of [3, 5, 7]) { const c = Q.LEADING_COUNTS[d], r = Q.monteCarlo(d, 0.03, 200000, 5000 + d, "bitflip");
  console.log("d", d, "leading", pc(Q.leadingEstimate(c.w, c.failing, d * d, 0.03)), "sampled", pc(r.rate), "+-", pc(r.se, 3)); }
console.log("== Rule of thumb 0.1 (p/0.01)^((d+1)/2)");
for (const p of [0.001, 0.003]) console.log("p", p, [1e-6, 1e-9, 1e-12].map((t) => { const d = Q.distanceFor(t, p); return \`target \${t}: d \${d}, qubits \${Q.physicalQubits(d)}\`; }).join("; "));
{ const d = Q.distanceFor(1e-9, 0.008, 0.01, 0.1, 999); console.log("p 0.008, target 1e-9: d", d, "qubits", Q.physicalQubits(d), "| p 0.01:", Q.distanceFor(1e-9, 0.01)); }

console.log("== Minimum-weight corrections, every syndrome at distance 3 and 5");
lab.syndromes = {};
for (const d of [3, 5]) for (const t of ["X", "Z"]) {
  const L = Q.layout(d), ids = t === "X" ? L.zIdx : L.xIdx, m = ids.length;
  const key = (e) => Q.syndromeOf(L, t, e).map((c) => ids.indexOf(c)).reduce((a, i) => a | (1 << i), 0);
  const seen = new Map([[0, new Uint8Array(L.n)]]); let frontier = [new Uint8Array(L.n)];
  while (frontier.length) { const nx = []; for (const e of frontier) for (let q = 0; q < L.n; q++) { const f = e.slice(); f[q] ^= 1; const k = key(f); if (!seen.has(k)) { seen.set(k, f); nx.push(f); } } frontier = nx; }
  let worse = 0; const rows = [];
  for (const [k, e] of seen) { const r = Q.decodeSide(L, t, e); const w = Q.weightOf(r.correction); if (w !== Q.weightOf(e)) worse++; rows.push([k, w, Q.syndromeOf(L, t, r.correction).length === Q.syndromeOf(L, t, e).length]); }
  lab.syndromes[\`\${d}\${t}\`] = rows;
  console.log(\`d \${d}, \${t} errors: \${seen.size} syndromes (of 2^\${m}), corrections heavier than the search's minimum: \${worse}\`); }
fs.writeFileSync("lab.json", JSON.stringify(lab));
console.log("wrote lab.json");`;

const CHECK_LAB_OUT = `== Layout
d 3 data 9 X checks 4 Z checks 4 total 17
d 5 data 25 X checks 12 Z checks 12 total 49
d 7 data 49 X checks 24 Z checks 24 total 97
d 9 data 81 X checks 40 Z checks 40 total 161
d 11 data 121 X checks 60 Z checks 60 total 241
== Distance 3, all 512 bit-flip patterns
patterns by weight 1 9 36 84 126 126 84 36 9 1 | failing 0 0 18 56 57 69 28 18 9 1
p 0.02 exact failure 0.00666
p 0.05 exact failure 0.03686
p 0.1 exact failure 0.11969
p 0.2 exact failure 0.30845
p 0.5 exact failure 0.50000
break-even with a bare qubit: 0.0753 | leading 18 p^2 (1-p)^7 at 0.02: 0.00625
Monte Carlo 40,000 shots at p = 0.02: 0.00628 +- 0.00039 (exact 0.00666)
Monte Carlo 40,000 shots at p = 0.1: 0.11937 +- 0.00162 (exact 0.11969)
Monte Carlo 40,000 shots at p = 0.2: 0.30560 +- 0.00230 (exact 0.30845)
== Smallest failing weight, enumerated
d 5 weights 0.. 3 failing 0 0 0 292 of 1 25 300 2300 | stored {"w":3,"failing":292,"total":2300}
d 7 weights 0.. 4 failing 0 0 0 0 4606 of 1 49 1176 18424 211876 | stored {"w":4,"failing":4606,"total":211876}
== Threshold table, 4,000 shots, seeds 1000 + d
p 0.04 1.8% 1.2% 0.8% 0.5% fallbacks 0
p 0.06 4.9% 3.7% 3.3% 2.4% fallbacks 0
p 0.08 8.2% 7.7% 7.7% 6.2% fallbacks 0
p 0.09 10.4% 10.1% 10.5% 9.2% fallbacks 0
p 0.10 12.3% 12.9% 13.5% 12.4% fallbacks 0
p 0.11 13.7% 15.4% 16.1% 16.4% fallbacks 0
p 0.12 15.8% 18.1% 19.3% 20.3% fallbacks 0
== Finer scans, 20,000 shots, seeds 3000 + d (bit flip) and 4000 + d (depolarizing)
bitflip p 0.09 d3 9.96% d9 9.55% fallbacks 0
bitflip p 0.095 d3 10.83% d9 11.27% fallbacks 0
depol p 0.13 d3 17.51% d9 16.04% fallbacks 0
depol p 0.15 d3 21.62% d9 23.53% fallbacks 0
== Scaling table, 20,000 shots, seeds 2000 + d
p 0.03 1.380% (276) 0.590% (118) 0.230% (46) 0.085% (17) Lambda 2.34 2.57 2.71
p 0.05 3.700% (740) 2.290% (458) 1.580% (316) 1.070% (214) Lambda 1.62 1.45 1.48
simple law Lambda = 0.092/p: 3.1 1.8
== Leading order against a long run at p = 0.03 (200,000 shots, seeds 5000 + d)
d 3 leading 1.31% sampled 1.44% +- 0.027%
d 5 leading 0.40% sampled 0.66% +- 0.018%
d 7 leading 0.09% sampled 0.27% +- 0.012%
== Rule of thumb 0.1 (p/0.01)^((d+1)/2)
p 0.001 target 0.000001: d 11, qubits 241; target 1e-9: d 17, qubits 577; target 1e-12: d 23, qubits 1057
p 0.003 target 0.000001: d 19, qubits 721; target 1e-9: d 31, qubits 1921; target 1e-12: d 43, qubits 3697
p 0.008, target 1e-9: d 165 qubits 54449 | p 0.01: null
== Minimum-weight corrections, every syndrome at distance 3 and 5
d 3, X errors: 16 syndromes (of 2^4), corrections heavier than the search's minimum: 0
d 3, Z errors: 16 syndromes (of 2^4), corrections heavier than the search's minimum: 0
d 5, X errors: 4096 syndromes (of 2^12), corrections heavier than the search's minimum: 0
d 5, Z errors: 4096 syndromes (of 2^12), corrections heavier than the search's minimum: 0
wrote lab.json`;

const CHECK_PY = `# Independent check of the surface code lab with NumPy and PyMatching.
import json, sys, itertools, math
import numpy as np
import pymatching

lab = json.load(open(sys.argv[1] if len(sys.argv) > 1 else "lab.json"))
def ok(name, cond):
    print(f"{name}: {'OK' if cond else 'FAIL'}"); assert cond, name

def code(d):
    L = lab["layouts"][str(d)]; n = d * d
    HZ = np.array([[1 if q in qs else 0 for q in range(n)] for k, qs in L["checks"] if k == "Z"], dtype=np.uint8)  # detect X errors
    HX = np.array([[1 if q in qs else 0 for q in range(n)] for k, qs in L["checks"] if k == "X"], dtype=np.uint8)  # detect Z errors
    lz = np.zeros(n, np.uint8); lz[L["logicalZ"]] = 1
    lx = np.zeros(n, np.uint8); lx[L["logicalX"]] = 1
    return n, HZ, HX, lz, lx

print("== Layout")
for d in (3, 5, 7, 9, 11):
    n, HZ, HX, lz, lx = code(d)
    good = HZ.shape[0] == HX.shape[0] == (n - 1) // 2 and not ((HZ @ HX.T) % 2).any()
    good &= not ((HX @ lz) % 2).any() and not ((HZ @ lx) % 2).any() and (lz @ lx) % 2 == 1
    ok(f"d = {d}: {n} data qubits, {HZ.shape[0]} + {HX.shape[0]} checks that commute, logical operators that commute with the checks and anticommute with each other", good)
for d, wmax in ((3, 2), (5, 4)):
    n, HZ, _, lz, _ = code(d)
    bad = any(not ((HZ[:, list(c)].sum(1)) % 2).any() and lz[list(c)].sum() % 2 for w in range(1, wmax + 1) for c in itertools.combinations(range(n), w))
    ok(f"d = {d}: no undetected logical X error of weight {wmax} or less", not bad)
n, HZ, _, lz, _ = code(3)
ok("d = 3: an undetected logical error of weight 3 exists", any(not (HZ[:, list(c)].sum(1) % 2).any() and lz[list(c)].sum() % 2 for c in itertools.combinations(range(9), 3)))

print("== Distance 3: the optimal (maximum-likelihood) failure chance, by summing all 512 patterns")
def ml_failure(p):
    classes = {}
    for bits in range(512):
        e = np.array([(bits >> q) & 1 for q in range(9)], np.uint8)
        s = tuple(HZ @ e % 2); c = int(lz @ e % 2); w = int(e.sum())
        classes.setdefault(s, [0.0, 0.0])[c] += p ** w * (1 - p) ** (9 - w)
    return sum(min(v) for v in classes.values())
for p, f in lab["d3exact"]:
    ok(f"p = {p}: optimal failure {ml_failure(p):.5f}, lab's matching decoder {f:.5f}", abs(ml_failure(p) - f) < 1e-12)
fails = [0] * 10; tot = [0] * 10
m3 = pymatching.Matching(HZ)
for bits in range(512):
    e = np.array([(bits >> q) & 1 for q in range(9)], np.uint8); w = int(e.sum()); tot[w] += 1
    fails[w] += int(lz @ ((m3.decode(HZ @ e % 2) + e) % 2) % 2)
print("PyMatching on all 512 patterns, failing by weight:", fails, "| lab:", lab["d3"]["failing"])
ok("same total and the same 18 failing pairs of weight 2", tot == lab["d3"]["total"] and fails[2] == lab["d3"]["failing"][2] == 18)

print("== Minimum-weight corrections for every syndrome")
for key, rows in lab["syndromes"].items():
    d, t = int(key[0]), key[1]
    n, HZ, HX, lz, lx = code(d); H = HZ if t == "X" else HX; m = pymatching.Matching(H)
    worst = 0
    for k, w, cleared in rows:
        s = np.array([(k >> i) & 1 for i in range(H.shape[0])], np.uint8)
        c = m.decode(s); assert ((H @ c) % 2 == s).all()
        worst = max(worst, abs(int(c.sum()) - w)); assert cleared
    ok(f"d = {d}, {t} errors: {len(rows)} syndromes, the lab's correction has the same weight as PyMatching's minimum-weight matching", worst == 0)

print("== Monte Carlo with PyMatching, 100,000 shots per cell")
rng = np.random.default_rng(12)
def rate(d, p, shots, model="bitflip"):
    n, HZ, HX, lz, lx = code(d)
    mz, mx = pymatching.Matching(HZ), pymatching.Matching(HX)
    if model == "bitflip":
        ex = (rng.random((shots, n)) < p).astype(np.uint8); ez = np.zeros_like(ex)
    else:
        hit = rng.random((shots, n)) < p; k = rng.integers(0, 3, (shots, n))
        ex = (hit & (k <= 1)).astype(np.uint8); ez = (hit & (k >= 1)).astype(np.uint8)
    fx = (lz @ ((mz.decode_batch((ex @ HZ.T) % 2) + ex) % 2).T) % 2
    fz = (lx @ ((mx.decode_batch((ez @ HX.T) % 2) + ez) % 2).T) % 2
    return float(np.mean(fx | fz))
worst_z = 0.0
for p, rates in lab["thresh"]:
    out = []
    for d, r_lab in zip((3, 5, 7, 9), rates):
        r = rate(d, p, 100000); se = math.sqrt(r * (1 - r) / 100000 + r_lab * (1 - r_lab) / 4000)
        z = abs(r - r_lab) / se; worst_z = max(worst_z, z); out.append(f"d{d} {100 * r:.2f}% (lab {100 * r_lab:.1f}%)")
    print(f"p = {p}: " + ", ".join(out))
for model, p, r3, r9 in lab["fine"]:
    a, b = rate(3, p, 100000, model), rate(9, p, 100000, model)
    for r, rl in ((a, r3), (b, r9)):
        worst_z = max(worst_z, abs(r - rl) / math.sqrt(r * (1 - r) / 100000 + rl * (1 - rl) / 20000))
    print(f"{model} p = {p}: d3 {100 * a:.2f}% (lab {100 * r3:.2f}%), d9 {100 * b:.2f}% (lab {100 * r9:.2f}%)")
for p, cells in lab["scale"]:
    rs = [rate(d, p, 400000) for d in (3, 5, 7, 9)]
    for r, (rl, f) in zip(rs, cells):
        worst_z = max(worst_z, abs(r - rl) / math.sqrt(r * (1 - r) / 400000 + rl * (1 - rl) / 20000))
    print(f"p = {p}, 400,000 shots: " + ", ".join(f"{100 * r:.3f}%" for r in rs) + " | Lambda " + " ".join(f"{rs[i] / rs[i + 1]:.2f}" for i in range(3)))
ok(f"every lab rate within 4 combined standard errors of PyMatching (largest {worst_z:.2f})", worst_z < 4)
print("== The page's rule of thumb next to the fit of Fowler and colleagues, 0.03 (p/0.0057)^((d+1)/2)")
for p in (0.001, 0.003):
    for t in (1e-6, 1e-9, 1e-12):
        row = []
        for A, pth in ((0.1, 0.01), (0.03, 0.0057)):
            d = 3
            while A * (p / pth) ** ((d + 1) / 2) > t: d += 2
            row.append(f"d {d}, {2 * d * d - 1} qubits")
        print(f"p = {p}, target {t:g}: rule of thumb {row[0]}; Fowler fit {row[1]}")
print("ALL CHECKS PASSED")`;

const CHECK_PY_OUT = `== Layout
d = 3: 9 data qubits, 4 + 4 checks that commute, logical operators that commute with the checks and anticommute with each other: OK
d = 5: 25 data qubits, 12 + 12 checks that commute, logical operators that commute with the checks and anticommute with each other: OK
d = 7: 49 data qubits, 24 + 24 checks that commute, logical operators that commute with the checks and anticommute with each other: OK
d = 9: 81 data qubits, 40 + 40 checks that commute, logical operators that commute with the checks and anticommute with each other: OK
d = 11: 121 data qubits, 60 + 60 checks that commute, logical operators that commute with the checks and anticommute with each other: OK
d = 3: no undetected logical X error of weight 2 or less: OK
d = 5: no undetected logical X error of weight 4 or less: OK
d = 3: an undetected logical error of weight 3 exists: OK
== Distance 3: the optimal (maximum-likelihood) failure chance, by summing all 512 patterns
p = 0.02: optimal failure 0.00666, lab's matching decoder 0.00666: OK
p = 0.05: optimal failure 0.03686, lab's matching decoder 0.03686: OK
p = 0.1: optimal failure 0.11969, lab's matching decoder 0.11969: OK
p = 0.2: optimal failure 0.30845, lab's matching decoder 0.30845: OK
p = 0.5: optimal failure 0.50000, lab's matching decoder 0.50000: OK
PyMatching on all 512 patterns, failing by weight: [0, 0, 18, 56, 57, 69, 28, 18, 9, 1] | lab: [0, 0, 18, 56, 57, 69, 28, 18, 9, 1]
same total and the same 18 failing pairs of weight 2: OK
== Minimum-weight corrections for every syndrome
d = 3, X errors: 16 syndromes, the lab's correction has the same weight as PyMatching's minimum-weight matching: OK
d = 3, Z errors: 16 syndromes, the lab's correction has the same weight as PyMatching's minimum-weight matching: OK
d = 5, X errors: 4096 syndromes, the lab's correction has the same weight as PyMatching's minimum-weight matching: OK
d = 5, Z errors: 4096 syndromes, the lab's correction has the same weight as PyMatching's minimum-weight matching: OK
== Monte Carlo with PyMatching, 100,000 shots per cell
p = 0.04: d3 2.39% (lab 1.8%), d5 1.39% (lab 1.2%), d7 0.76% (lab 0.8%), d9 0.40% (lab 0.5%)
p = 0.06: d3 5.04% (lab 4.9%), d5 3.88% (lab 3.7%), d7 2.98% (lab 3.3%), d9 2.20% (lab 2.4%)
p = 0.08: d3 8.30% (lab 8.2%), d5 7.80% (lab 7.7%), d7 6.92% (lab 7.7%), d9 6.38% (lab 6.2%)
p = 0.09: d3 10.03% (lab 10.4%), d5 10.05% (lab 10.1%), d7 9.62% (lab 10.5%), d9 9.37% (lab 9.2%)
p = 0.1: d3 12.20% (lab 12.3%), d5 12.58% (lab 12.9%), d7 12.71% (lab 13.5%), d9 12.91% (lab 12.4%)
p = 0.11: d3 13.83% (lab 13.7%), d5 14.97% (lab 15.4%), d7 15.95% (lab 16.1%), d9 16.57% (lab 16.4%)
p = 0.12: d3 16.08% (lab 15.8%), d5 17.90% (lab 18.1%), d7 19.23% (lab 19.3%), d9 20.58% (lab 20.3%)
bitflip p = 0.09: d3 10.15% (lab 9.96%), d9 9.36% (lab 9.55%)
bitflip p = 0.095: d3 10.95% (lab 10.83%), d9 11.04% (lab 11.27%)
depol p = 0.13: d3 17.22% (lab 17.51%), d9 15.62% (lab 16.04%)
depol p = 0.15: d3 21.42% (lab 21.62%), d9 23.51% (lab 23.53%)
p = 0.03, 400,000 shots: 1.456%, 0.617%, 0.267%, 0.115% | Lambda 2.36 2.31 2.32
p = 0.05, 400,000 shots: 3.676%, 2.448%, 1.623%, 1.090% | Lambda 1.50 1.51 1.49
every lab rate within 4 combined standard errors of PyMatching (largest 2.45): OK
== The page's rule of thumb next to the fit of Fowler and colleagues, 0.03 (p/0.0057)^((d+1)/2)
p = 0.001, target 1e-06: rule of thumb d 11, 241 qubits; Fowler fit d 11, 241 qubits
p = 0.001, target 1e-09: rule of thumb d 17, 577 qubits; Fowler fit d 19, 721 qubits
p = 0.001, target 1e-12: rule of thumb d 23, 1057 qubits; Fowler fit d 27, 1457 qubits
p = 0.003, target 1e-06: rule of thumb d 19, 721 qubits; Fowler fit d 33, 2177 qubits
p = 0.003, target 1e-09: rule of thumb d 31, 1921 qubits; Fowler fit d 53, 5617 qubits
p = 0.003, target 1e-12: rule of thumb d 43, 3697 qubits; Fowler fit d 75, 11249 qubits
ALL CHECKS PASSED`;

export const guides: SurfaceGuide[] = [
  {
    slug: "what-is-the-surface-code",
    title: "What is the surface code?",
    summary: "The surface code stores one protected qubit in a grid of physical qubits that only talk to their neighbours. This guide covers the layout, the two kinds of check, and why it is the leading candidate for the first fault-tolerant machines.",
    minutes: 9,
    sections: [
      {
        h: "The problem it solves",
        p: [
          "A physical qubit is fragile. Heat, stray fields and imperfect gates flip its state somewhere between roughly once in a hundred operations and once in a thousand on the best hardware today. A useful algorithm needs trillions of operations, so some form of error correction is not optional. The idea behind every quantum error-correcting code is to spread one logical qubit over many physical qubits and then keep asking questions that reveal errors without revealing the stored state.",
          "The surface code does this on a flat two-dimensional grid. Each physical qubit interacts only with its immediate neighbours, which is the kind of wiring a chip made of superconducting circuits, or an array of atoms, can actually provide. That locality, plus a high tolerance for noise, is why most large-scale roadmaps start from it.",
        ],
      },
      {
        h: "The layout in this lab",
        p: [
          "This lab uses the rotated surface code of distance d. Picture a d by d grid of data qubits. Between each group of four neighbouring data qubits sits a face, and each face is a check: a measurement of whether the four qubits around it have even or odd parity in a particular basis. Faces alternate in a checkerboard between two kinds, X checks and Z checks. Along the edges a few checks touch only two data qubits, and these half-faces appear on the top and bottom for X checks and on the left and right for Z checks.",
          "Counting is exact and the lab’s tests confirm it: d² data qubits, (d² − 1)/2 checks of each kind, and so 2d² − 1 qubits in total once each check has a measurement qubit of its own. For distance 3 that is 9 data qubits and 8 measurement qubits, 17 in all. For distance 5 it is 49, for distance 7 it is 97.",
        ],
        table: "layout",
      },
      {
        h: "What the checks do",
        p: [
          "Every check is a parity measurement, repeated round after round. In a quiet code every check reads even. If a data qubit suffers a bit flip, the Z checks containing it flip from even to odd, and that change is a syndrome. A phase flip does the same to the X checks. The pattern of lit checks tells us where errors might be without ever measuring the data qubits themselves, so the stored quantum information is not disturbed.",
          "The two kinds of check are chosen so that they always overlap on an even number of qubits: zero or two. That is what lets them all be measured together without interfering with each other. The lab’s tests verify this overlap rule for every X and Z pair at distances 3, 5, 7 and 9.",
        ],
      },
      {
        h: "Distance and what it buys",
        p: [
          "The distance d is the number of single-qubit errors needed, in the worst arrangement, to flip the logical qubit without any check noticing. In this layout it is the length of the shortest chain that runs from one edge to the opposite edge. A code of distance d corrects any pattern of up to (d − 1)/2 errors. Distance 3 corrects one error, distance 5 corrects two, distance 7 corrects three.",
          "Growing the grid grows the distance, and the cost is quadratic: about 2d² qubits for a distance of d. We will measure what that quadratic cost buys.",
        ],
        callout: "One logical qubit, many physical qubits, and a set of parity checks that find errors without reading the data. Distance is the number of errors needed to fool the checks.",
      },
      {
        h: "What this lab simulates",
        list: [
          "Errors on the data qubits only, and perfect check measurements. This is code-capacity noise, a clean setting in which the decoder’s behaviour can be studied exactly.",
          "Bit-flip noise, or depolarizing noise, with X and Z errors decoded separately.",
          "Real devices also have noisy measurements, noisy gates and errors that spread. Those are not modelled here, and they lower the threshold. The page says where each number comes from.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab, Code and decoder tab: switch distance between 3, 5 and 7 and count the circles", href: "/surface-code-lab" },
      { label: "Dictionary: Surface code", href: "/dictionary/surface-code" },
      { label: "Lesson: Quantum error correction", href: "/learn/quantum-error-correction" },
    ],
    faq: [
      { q: "Why is it called the surface code?", a: "The original construction put qubits on the edges of a lattice drawn on a surface. The planar version used here is a patch cut from it, with boundaries." },
      { q: "Why the rotated layout?", a: "It reaches the same distance with about half the qubits of the unrotated planar layout, which is why most recent designs use it." },
      { q: "Does it need long-range connections?", a: "No. Every check involves only qubits that are neighbours on the grid, which suits hardware with fixed local couplings." },
    ],
    related: ["checks-syndromes-and-logical-operators", "decoding-by-matching", "qubit-overhead-and-resources"],
  },
  {
    slug: "checks-syndromes-and-logical-operators",
    title: "Checks, syndromes and logical operators",
    summary: "How an error becomes a pair of lit checks, why chains of errors light only their ends, and why an edge-to-edge chain is invisible and flips the stored qubit.",
    minutes: 9,
    sections: [
      {
        h: "One error, two lit checks",
        p: [
          "Take the distance-5 code and flip the middle data qubit with an X error. In the lab’s layout that qubit sits where two Z checks meet, so exactly two checks change from even to odd: the faces labelled (2,2) and (3,3). The decoder’s job is to look at those two lit faces and decide which data qubit was flipped. Here the shortest explanation is a single qubit shared by the two faces, and the correction is just that one qubit, which the lab confirms.",
          "A data qubit in the interior lies in two Z checks. A data qubit on the top or bottom edge lies in only one Z check, because the half-faces on those two edges are X checks. So an X error on such a qubit lights a single check, and the other end of the chain is the edge itself.",
        ],
      },
      {
        h: "Chains light only their ends",
        p: [
          "Now flip two neighbouring qubits that share a check. The shared check sees two flips and stays even. Only the two checks at the ends of the pair light up. In general, a chain of X errors lights exactly the checks at its two ends, and everything in the middle cancels. That is the geometric picture of the surface code: errors are strings, syndromes are string endpoints.",
          "This is also why decoding is a pairing problem. The decoder sees only the endpoints, so it has to guess how to join them. The cheapest guess is the shortest path, and a lit check with no partner nearby is joined to the closest edge instead.",
        ],
      },
      {
        h: "Logical operators are chains from edge to edge",
        p: [
          "Some chains light nothing at all. A chain of X flips that runs all the way across the grid from one edge to the opposite edge has no endpoints in the interior, because both its ends are on the boundary where there is no check to light. Every Z check sees an even number of flips, so no check changes. But the chain is not nothing: it changes the logical state. In this layout the shortest such X chain is the left column of data qubits, and the shortest Z chain is the top row.",
          "The lab’s tests check this: each of these operators overlaps every check of the other kind on an even number of qubits, so it commutes with all checks and is invisible to them, and the two operators overlap each other on exactly one qubit, the top-left corner, so they anticommute as logical X and logical Z must. Both have weight d. That is where the distance comes from: the shortest invisible chain has d qubits.",
        ],
        formula: ["logical X = X on the d qubits of the left column,    logical Z = Z on the d qubits of the top row", "they overlap on one qubit, so  X̄ Z̄ = − Z̄ X̄"],
      },
      {
        h: "Stabilizers and equivalent chains",
        p: [
          "Flipping all four qubits around a face with the matching Pauli is also invisible, because it is the check itself, a stabilizer. Applying a stabilizer changes nothing about the logical state, so two error chains that differ by a stabilizer do the same thing. That is a useful freedom: the decoder does not have to find the exact set of flipped qubits, only a set that differs from them by stabilizers. If the correction and the true error together form a closed loop, or a loop made of stabilizers, the logical qubit is safe. If together they form an edge-to-edge chain, a logical error happened.",
          "The count of independent checks is also exact: the lab confirms that the (d² − 1)/2 X checks are independent of each other, and likewise the Z checks. The d² data qubits minus the d² − 1 independent checks leave exactly one logical qubit.",
        ],
      },
      {
        h: "Why wrong guesses matter",
        p: [
          "Consider a chain of three X errors along the left column of a distance-5 code. Its two endpoints light two checks. Two explanations are consistent with the lit checks: the three flips that actually happened, or the other two qubits in that column. If the decoder picks the second, the correction plus the error covers all five qubits of the column, and that is a logical X. The decoder picked the shorter explanation and it was wrong. This is the central failure mode of the surface code, and it needs more than half the qubits of a logical chain to go wrong, which is why the distance matters.",
        ],
        callout: "Errors are strings, syndromes are their endpoints, and a string from edge to edge is invisible and flips the qubit. Decoding means pairing endpoints without completing such a string.",
      },
    ],
    tryIt: [
      { label: "Lab, Code and decoder tab: place two neighbouring X errors and see which checks light", href: "/surface-code-lab" },
      { label: "Lab: press Majority of a logical chain and read the verdict", href: "/surface-code-lab" },
      { label: "Dictionary: Stabilizer code", href: "/dictionary/stabilizer-code" },
    ],
    faq: [
      { q: "Why do X errors light Z checks?", a: "A Z check measures parity in the Z basis, and X flips change that parity. A Z error leaves it unchanged, so Z errors are seen by X checks." },
      { q: "Can a Y error be handled?", a: "A Y error is an X and a Z together. It lights both kinds of check, and the lab decodes the two parts separately." },
      { q: "Are logical operators ever measured directly?", a: "In a running code, logical information is read by measuring data qubits along the right chain at the end, or by lattice surgery with neighbouring patches. The checks never reveal it." },
    ],
    related: ["what-is-the-surface-code", "decoding-by-matching", "counting-failures-exactly"],
  },
  {
    slug: "decoding-by-matching",
    title: "Decoding by minimum-weight matching",
    summary: "The decoder sees only lit checks and must guess the errors. Pairing the lit checks along the shortest paths gives the fewest flips. This guide explains the method, how this lab solves it exactly, and how it is verified.",
    minutes: 10,
    sections: [
      {
        h: "The decoding problem",
        p: [
          "The input is a list of lit checks. The output is a set of data qubits to flip back. The set must light exactly the same checks as the real error, so that after applying it every check is quiet again. Many sets do that. They differ from each other by stabilizers, which are harmless, or by logical operators, which are not. A good decoder picks a set that is probably in the same logical class as the real error.",
          "When errors are rare and independent, fewer flips are more probable than more flips. A set with w flips has chance proportional to (p/(1 − p))^w, so the most probable correction is usually the one with the least weight. This is minimum-weight decoding.",
        ],
      },
      {
        h: "Matching",
        p: [
          "Draw a graph. The nodes are the lit checks, plus one extra node standing for the outside edge. The distance between two lit checks is the number of flips along the shortest path between them, and the distance from a lit check to the edge node is the number of flips needed to reach the nearest edge. A lit check must be paired with another lit check or with the edge. The cheapest complete pairing, summed over all pairs, is the minimum-weight perfect matching, and flipping the qubits along each pair’s shortest path gives the correction.",
          "Practical decoders use the blossom algorithm for minimum-weight perfect matching, which solves this in polynomial time; the sparse blossom of Higgott and Gidney, in the sources, is the version inside the PyMatching library. This lab uses something simpler that is exact for the small numbers involved: dynamic programming over subsets of the lit checks. It takes the lowest-numbered unmatched check and tries pairing it with the edge or with each other unmatched check, remembering the best cost of every remaining subset. The cost grows exponentially with the number of lit checks, so the lab caps it at 26. Above that cap a greedy fallback is used and the lab counts every use. In all the runs reported on this page, the fallback was used zero times.",
        ],
      },
      {
        h: "How it is verified",
        list: [
          "For every possible syndrome at distance 3 (16 of them) and distance 5 (4,096 of them), for both X and Z errors, the correction has exactly the minimum possible number of flips. The minimum was found independently by breadth-first search over syndrome space, and the checking guide confirms every weight with PyMatching.",
          "After the correction, every check is quiet. Residual syndromes were checked to be empty in all those cases.",
          "Any error of weight up to (d − 1)/2 is corrected, by enumeration: every single error at d = 3, every pair at d = 5, every triple at d = 7.",
        ],
        p: [
          "Ties exist. Two corrections of the same weight can lie in different logical classes. The decoder breaks ties the same way every time, preferring the edge, then the lower-numbered partner. That makes the lab reproducible and the counts exact for this decoder. A different tie-break would change failure counts at weights at or above (d + 1)/2 and nothing below.",
        ],
      },
      {
        h: "Why the first failures are at weight (d + 1)/2",
        p: [
          "A logical operator has d qubits. If the true error covers more than half of one, the complement is shorter, and a minimum-weight decoder will choose the complement. Together the error and the complement make the whole logical operator. So the smallest failing pattern has (d + 1)/2 flips, and patterns that heavy do fail, for some arrangements.",
          "How many of them fail? The table lists it, found by decoding every pattern: out of 36 patterns of two errors at distance 3, 18 fail. Out of 2,300 patterns of three errors at distance 5, 292 fail. Out of 211,876 patterns of four errors at distance 7, 4,606 fail. The share falls from 50 percent to 12.7 percent to 2.2 percent, because there are many more arrangements that do not line up along a logical chain.",
        ],
        table: "leading",
      },
      {
        h: "What matching ignores",
        list: [
          "Correlations between X and Z. A Y error flips both, and decoding the two sides separately throws that link away, which costs some threshold under depolarizing noise.",
          "Degeneracy. Many different error sets lead to the same logical class, and a decoder that added their probabilities might do better than one that picks the lightest. At distance 3 the lab’s decoder happens to match the optimal decoder exactly, as the later guides show.",
          "Real noise. Measurement errors need decoding across rounds of time, and a neural decoder has been reported to beat matching on real hardware data. See the AlphaQubit paper in the reference list.",
        ],
        callout: "Minimum-weight matching pairs the lit checks along shortest paths. It fails only when the shortest explanation is the wrong one, which needs more than half a logical chain of errors.",
      },
    ],
    tryIt: [
      { label: "Lab, Code and decoder tab: Random errors, then read which checks were paired", href: "/surface-code-lab" },
      { label: "Dictionary: Decoder", href: "/dictionary/decoder" },
      { label: "Research: AlphaQubit decoder", href: "/research/bausch-alphaqubit-decoder-2024" },
    ],
    faq: [
      { q: "Is matching the best possible decoder?", a: "No. It is the standard practical choice. At distance 3 it matches the optimal decoder in this lab, and in general optimal decoding is much harder." },
      { q: "Why must decoding be fast?", a: "On real hardware, on superconducting hardware a new round of checks arrives about every microsecond, and the decoder has to keep up or errors pile up while it works." },
      { q: "Does the lab use the blossom algorithm?", a: "No. It uses exact dynamic programming over subsets, which is simple and verifiable at these sizes. Blossom is what scales." },
    ],
    related: ["checks-syndromes-and-logical-operators", "counting-failures-exactly", "the-threshold"],
  },
  {
    slug: "counting-failures-exactly",
    title: "Counting failures exactly at distance 3",
    summary: "At distance 3 there are only 512 bit-flip patterns, so the logical failure chance can be computed exactly, with no sampling. The result shows where a code starts to help and where it does not.",
    minutes: 9,
    sections: [
      {
        h: "All 512 patterns",
        p: [
          "A distance-3 code has 9 data qubits, so a bit-flip error is one of 2⁹ = 512 patterns. The lab decodes every one of them and records, for each number of errors w, how many patterns the decoder corrects and how many it fails on. Then the exact chance of a logical failure for any error rate p follows by adding up, over all weights, the failing patterns times the chance of exactly that pattern: p^w (1 − p)^(9 − w).",
          "The table shows the counts. No pattern of 0 or 1 errors fails, as the distance guarantees. Of the 36 patterns of 2 errors, 18 fail. That is half. At 3 errors, 56 of 84 fail. From 4 errors up the share failing wanders between a third and two thirds, and every pattern of 8 or 9 errors fails. With all 9 qubits flipped, every check stays quiet and the pattern is itself a logical flip.",
        ],
        table: "d3",
      },
      {
        h: "What the exact numbers say",
        p: [
          "At p = 0.02, the exact failure chance is 0.00666, a third of the 0.02 that one bare qubit has. At p = 0.05 it is 0.03686, about three quarters of the bare value 0.05. At p = 0.10 it is 0.11969, which is worse than the bare 0.10. The break-even sits at p = 0.0753 for this decoder: below it the code helps, above it the code hurts.",
          "That break-even is called a pseudo-threshold. It is not the threshold of the code family. It belongs to one size, one decoder and one noise model. A bigger code has a different break-even, and the real threshold is the limit as the code grows.",
        ],
      },
      {
        h: "Small p: a single number sets the rate",
        p: [
          "For small p the sum is dominated by its lowest failing weight. Here that is w = 2 with 18 failing patterns, so the failure chance is about 18 p² (1 − p)⁷. At p = 0.02 this gives 0.00625, close to the exact 0.00666, and the difference comes from the heavier failing patterns. Note what a quadratic law means: halve the physical error rate and the logical error rate falls by four. That is the benefit of distance 3. At distance 5 the lowest failing weight is 3, and a halved p would cut the logical rate by eight.",
          "The leading counts at larger sizes were found the same way, by decoding all patterns of the smallest failing weight: 292 failing of 2,300 at distance 5, and 4,606 of 211,876 at distance 7. These are the coefficients that multiply p³ and p⁴ for those codes.",
        ],
      },
      {
        h: "Checked three ways",
        list: [
          "The exact formula agrees with Monte Carlo sampling of 40,000 shots at p = 0.02, 0.10 and 0.20, within the sampling error.",
          "A separate Python program, written independently of the lab’s decoder, computes the optimal maximum-likelihood failure chance for distance 3: 0.00666, 0.03686 and 0.11969 at p = 0.02, 0.05 and 0.10. These equal the lab’s exact values to five digits. For this small code, then, the matching decoder reaches the best possible performance.",
          "At p = 0.5 the formula returns exactly one half, as it must, since every pattern is then equally likely and exactly half of all patterns fall in the wrong logical class.",
        ],
        callout: "At distance 3, with bit flips, the exact logical failure chance is 18p² to leading order. It beats a bare qubit below p = 0.0753 and loses above it.",
      },
    ],
    tryIt: [
      { label: "Lab, Below threshold tab: set p = 0.03 and compare the leading-order column with the simulation", href: "/surface-code-lab" },
      { label: "Guide: Run a surface code in code", href: "/surface-code-lab#run-a-surface-code-in-code" },
    ],
    faq: [
      { q: "Why do half of the two-error patterns fail?", a: "A typical failing pair is two of the three qubits of a shortest logical chain. The decoder sees that finishing the chain with the third qubit takes one flip, fewer than two, and does so, which completes a logical flip." },
      { q: "Is 18 decoder-independent?", a: "No. The count of failing weight-2 patterns depends on tie-breaking. The optimal decoder’s failure chance does not, and it agrees with this decoder at the tested values." },
      { q: "Can distance 5 be done exactly?", a: "Not by full enumeration here: 2^25 patterns is about 33 million decodes. The lab enumerates up to the smallest failing weight and uses sampling beyond that." },
    ],
    related: ["decoding-by-matching", "the-threshold", "below-threshold-scaling"],
  },
  {
    slug: "the-threshold",
    title: "The threshold: where bigger stops being better",
    summary: "Below a critical physical error rate, adding qubits makes the logical qubit better. Above it, worse. This guide measures where that crossing falls in the lab, and why the number differs from the headline values.",
    minutes: 10,
    sections: [
      {
        h: "The threshold theorem in one line",
        p: [
          "If physical errors are below a certain rate, arbitrarily long computations can be made reliable by using enough qubits, with the cost growing only slowly. That statement, with the threshold-theorem name, is the reason anyone believes large quantum computers are possible at all. For the surface code, the threshold depends on the noise model and on the decoder, and it can be measured by simulation.",
        ],
      },
      {
        h: "Measuring it",
        p: [
          "Simulate many random errors at a physical rate p, decode each, and count how often the logical qubit fails. Do it for several code sizes. Plot logical failure against p. Below the threshold, larger codes lie lower. Above it, larger codes lie higher. At the threshold the curves cross.",
          "The table is this lab’s simulation of bit-flip noise with 4,000 shots per cell, so each entry carries a statistical error of up to half a percentage point. At p = 0.04, the failure rates fall from 1.8 percent at distance 3 to 0.5 percent at distance 9. At p = 0.08, from 8.2 percent to 6.2 percent. At p = 0.09 the four values are within noise of one another, 10.4, 10.1, 10.5 and 9.2 percent. At p = 0.12, the order reverses: 15.8 percent at distance 3 and 20.3 percent at distance 9.",
        ],
        table: "threshold",
      },
      {
        h: "A sharper estimate",
        p: [
          "A finer scan with 20,000 shots per point, recorded in the checking guide, puts the crossing of distance 3 and distance 9 between p = 0.09 and p = 0.095. At 0.09 the rates are 9.96 percent for distance 3 and 9.55 percent for distance 9. At 0.095 they are 10.83 and 11.27 percent. Interpolating gives about 0.092. For depolarizing noise, where X, Y and Z are equally likely, the same scan puts the crossing near 0.14: at 0.13, distance 9 is better, 16.0 against 17.5 percent, and at 0.15 it is worse, 23.5 against 21.6 percent.",
          "These crossings come from codes of distance up to 9 and are a little low. The curves of small codes cross below the true threshold, and Wang, Harrington and Preskill, in the sources, put the critical point of the matching problem for bit flips with perfect checks at 10.31 percent. Independent decoding of depolarizing noise flips each of X and Z with chance 2p/3, so the same point corresponds to about 15.5 percent, which is this page’s arithmetic. The lab has not simulated codes large enough to reach those values.",
        ],
      },
      {
        h: "Code capacity versus the real thing",
        p: [
          "All these numbers assume that checks are measured perfectly and only the data qubits err. That is the most forgiving setting and gives the highest threshold. Real hardware has noisy measurements, noisy two-qubit gates and extra errors from the check circuits themselves. With faulty measurements alone, Wang, Harrington and Preskill find 2.93 percent in the corresponding model. With full circuit noise, Wang, Fowler and Hollenberg calculate 1.1 to 1.4 percent for various models, and Fowler and colleagues give 0.57 percent per step in theirs. The exact value depends on the noise model and the decoder, and the lab does not simulate it.",
          "That one-percent figure is the one that matters for hardware. A device with two-qubit gate errors of 0.1 percent sits a factor of ten below it. A device with 1 percent sits on it and gains nothing from the surface code, however many qubits it uses.",
        ],
        callout: "Under bit-flip noise with perfect measurement, the lab’s distance 3 and 9 curves cross near 9 percent. With realistic circuit noise the threshold is about 1 percent. Hardware has to be well below that to profit.",
      },
    ],
    tryIt: [
      { label: "Lab, Threshold tab: run again with a new seed and watch the crossing move a little", href: "/surface-code-lab" },
      { label: "Lab: switch to depolarizing noise", href: "/surface-code-lab" },
      { label: "Dictionary: Threshold theorem", href: "/dictionary/threshold-theorem" },
    ],
    faq: [
      { q: "Why do small codes cross below the true threshold?", a: "A code of finite size has an edge effect that the infinite limit does not. The crossing of two small sizes shifts as the sizes grow and approaches the threshold." },
      { q: "Is 1% a fixed number?", a: "No. It is an order of magnitude. Different noise models, check circuits and decoders give different values." },
      { q: "Has hardware gone below threshold?", a: "A 2024 experiment on a superconducting chip reported logical error falling as the distance grew from 3 to 5 to 7. See the guide on scaling and the research page." },
    ],
    related: ["counting-failures-exactly", "below-threshold-scaling", "qubit-overhead-and-resources"],
  },
  {
    slug: "below-threshold-scaling",
    title: "Below threshold: how fast errors fall with distance",
    summary: "Far below the threshold each step up in distance divides the logical error by a roughly constant factor, Λ. This guide measures Λ in the lab and compares it with the exact counts and with experiment.",
    minutes: 9,
    sections: [
      {
        h: "The suppression factor",
        p: [
          "Increase the distance by two, and the logical error rate is divided by a factor Λ. Deep below threshold Λ is large. Near threshold it approaches 1, so more qubits give almost nothing. The quantity is the practical report card of an error-correcting code, and it is what experiments quote.",
          "Theory says that the logical rate behaves like A × (p/p_threshold)^((d + 1)/2), so the factor between distances d and d + 2 is about p_threshold/p. At half the threshold, Λ is about 2. At a tenth of the threshold, about 10. With the lab’s crossing near 0.092, that law would predict about 3.1 at p = 0.03 and 1.8 at p = 0.05, a little above the measured 2.3 and 1.5, so it is a guide to the trend and not an exact value.",
        ],
      },
      {
        h: "Measured in this lab",
        p: [
          "At p = 0.03 with bit-flip noise, 20,000 shots each, the logical rates are 1.38 percent at distance 3, 0.59 percent at distance 5, 0.23 percent at distance 7 and 0.085 percent at distance 9. That is Λ of 2.34, 2.57 and 2.71 between successive sizes. The distance-9 cell rests on only 17 failures, so its number is rough. The checking guide repeats this with PyMatching and 400,000 shots per cell and gets 1.456, 0.617, 0.267 and 0.115 percent, which is Λ of 2.36, 2.31 and 2.32. At p = 0.05, closer to the lab’s own crossing near 0.09, the lab’s factors are 1.62, 1.45 and 1.48, and PyMatching’s are 1.50, 1.51 and 1.49.",
          "The pattern is as theory says: Λ is larger further below the crossing, and with enough shots it is roughly constant with distance. The apparent rise in the lab’s smaller run at p = 0.03 is noise. Going from p = 0.05 to 0.03 raises Λ from about 1.5 to about 2.3.",
        ],
        table: "scaling",
      },
      {
        h: "Checking against the exact counts",
        p: [
          "The leading-order estimate uses the enumerated count of failing patterns of the smallest failing weight. At p = 0.03 it gives 1.31 percent for distance 3, 0.40 percent for distance 5 and 0.095 percent for distance 7. A longer run of 200,000 shots, recorded in the checking guide, gives 1.44, 0.66 and 0.27 percent. The estimate falls short, and by more at larger distance. The likely reason is that heavier failing patterns contribute too, and at distance 7 there are very many of them. The leading-order formula is right only when p is small enough, and the lab labels it as an underestimate at this p.",
          "Why not just trust the formula? Because the failure of that approximation is itself the lesson: scaling laws such as Λ are statements about the limit of small p, and measured values at a fixed p drift from them.",
        ],
      },
      {
        h: "Rare events need many shots",
        p: [
          "To see a failure rate of one in a million you would need on the order of ten million shots. That is why the table shows the number of failures with every rate, and flags cells with fewer than ten. A rate computed from three failures could be off by a factor of two in either direction. For very low rates the standard remedies are importance sampling or exact enumeration of low-weight patterns, as the lab does for the leading term.",
        ],
      },
      {
        h: "What experiments have shown",
        p: [
          "A 2024 experiment on a superconducting chip ran surface-code memories of distance 3, 5 and 7. Google Quantum AI and collaborators report that the logical error per cycle fell by Λ = 2.14 ± 0.02 with each step of two in distance, with a 101-qubit distance-7 memory at 0.143 ± 0.003 percent per cycle that outlived its best physical qubit by a factor of 2.4. Two things differ from this lab: the experiment had noisy gates and measurements, and its factor is in logical error per round of repeated checks. The comparison to take away is the shape: a roughly constant factor per step, which is the signature of being below threshold.",
        ],
        callout: "Each step of two in distance divides the error by about Λ. In the lab, Λ is about 2.3 at p = 0.03 and 1.5 at p = 0.05 for bit flips, shrinking toward 1 at the crossing.",
      },
    ],
    tryIt: [
      { label: "Lab, Below threshold tab: slide p from 0.02 to 0.06 and watch Λ change", href: "/surface-code-lab" },
      { label: "Research: Google below-threshold result (2024)", href: "/research/google-below-threshold-2024" },
      { label: "Hardware: Google Willow", href: "/hardware/google-willow" },
    ],
    faq: [
      { q: "Why does Λ matter more than one logical error rate?", a: "A single rate depends on the hardware. Λ says whether making the code bigger helps and by how much, which decides if the approach scales." },
      { q: "Does Λ stay constant forever?", a: "In theory it tends to a constant for large distances far below threshold. In practice, rare correlated errors can set a floor." },
      { q: "Why is the leading-order estimate low?", a: "It counts only the smallest failing weight. At p = 0.03 heavier failing patterns add noticeably, and more so at larger distance." },
    ],
    related: ["the-threshold", "qubit-overhead-and-resources", "run-a-surface-code-in-code"],
  },
  {
    slug: "qubit-overhead-and-resources",
    title: "Qubit overhead: what a logical qubit costs",
    summary: "A rule of thumb turns a physical error rate and a target into a code distance and a qubit count. See the numbers, what they leave out, and why improving the hardware beats adding qubits.",
    minutes: 9,
    sections: [
      {
        h: "From error rate to distance",
        p: [
          "Take the scaling law of the previous guide as a design formula: the logical error per round is about 0.1 × (p/0.01)^((d + 1)/2), with a circuit-level threshold of about 1 percent. The numbers 0.1 and 1 percent are round figures chosen for this page, near the 1.1 to 1.4 percent of Wang, Fowler and Hollenberg, and they are not computed by this lab. Fowler and colleagues fit 0.03 × (p/0.57 percent)^((d + 1)/2) for their model, which is more demanding: at 0.1 percent physical error a 10⁻⁹ target needs distance 19, 721 qubits, instead of 17, and at 0.3 percent it needs distance 53, 5,617 qubits, instead of 31, as the checking guide prints. To reach a target logical error, solve for the smallest odd d that meets it.",
          "The table gives the answers for two hardware qualities and three targets. At a physical error of 0.1 percent, a logical error of 10⁻⁶ needs distance 11, which is 241 physical qubits for one logical qubit. For 10⁻⁹ it needs distance 17, which is 577 qubits. For 10⁻¹² it needs distance 23, 1,057 qubits. At 0.3 percent physical error the same targets need distances 19, 31 and 43, with 721, 1,921 and 3,697 qubits.",
        ],
        table: "resource",
      },
      {
        h: "Hardware quality beats quantity",
        p: [
          "Compare the two rows for 10⁻⁹. Tripling the physical error from 0.1 to 0.3 percent more than triples the qubits per logical qubit, 577 against 1,921, a factor of 3.3. In other words, a threefold improvement in gate quality saves about two thirds of the qubits. The relation is steep because the exponent (d + 1)/2 depends on how far p is below threshold: a smaller ratio p/p_threshold needs a smaller exponent, hence a smaller distance.",
          "As the physical error approaches the threshold the numbers explode. At 0.8 percent physical error the rule of thumb needs a distance of 165 for a 10⁻⁹ target, which is 54,449 qubits for one logical qubit (this page’s arithmetic from the formula), and at 1 percent it has no answer at all. This is why the leading hardware programmes concentrate on pushing gate errors down before scaling up.",
        ],
      },
      {
        h: "What the formula leaves out",
        list: [
          "Routing and space. Logical qubits need room to move and to interact. Operations between logical qubits are done by lattice surgery, which merges and splits patches, and designs usually reserve a good deal of extra area. The overhead from this alone can be a multiple of the qubit count shown.",
          "Non-Clifford gates. The surface code handles some gates cheaply but not the T gate, which needs distilled magic states made in dedicated factories. For many algorithms the factories take more area than the data patches.",
          "Decoding hardware. The decoder has to keep pace with measurements arriving about every microsecond, which is an engineering cost not counted in qubits.",
          "Correlated errors. Cosmic rays and leakage can hit many qubits together, which breaks the independent-error assumption that the scaling law rests on.",
          "Time. A logical operation takes d rounds of checks, so a larger distance is also slower.",
        ],
        p: ["So the table’s qubit counts are a floor for one idle logical qubit, not a prediction for a machine. Published estimates for factoring a 2048-bit RSA number have fallen from about a billion physical qubits for a day in Fowler and colleagues’ 2012 paper, to 20 million for 8 hours in Gidney and Ekerå’s, to fewer than a million for less than a week in Gidney’s 2025 paper, each under its own assumptions. The calculator page on this site lets you try the assumptions yourself."],
      },
      {
        h: "Other codes",
        p: [
          "The surface code is attractive for locality, not for efficiency. Newer families, quantum low-density parity-check codes, promise to store many logical qubits in fewer physical qubits, at the price of longer-range connections that some hardware cannot supply. Which approach wins will depend on the hardware, and this lab does not model them.",
        ],
        callout: "A rule of thumb gives about 577 qubits per logical qubit at 0.1% physical error and a 10⁻⁹ target, and 1,921 at 0.3%. Routing, magic states and decoding are on top.",
      },
    ],
    tryIt: [
      { label: "Lab, Resources tab: change the physical error and read off the distance", href: "/surface-code-lab" },
      { label: "Calculator: Surface code overhead", href: "/calculators/surface-code-overhead-calculator" },
      { label: "Dictionary: Lattice surgery", href: "/dictionary/lattice-surgery" },
    ],
    faq: [
      { q: "Is 1,057 qubits per logical qubit realistic?", a: "It is the idle patch size at that distance. A working machine needs more for routing and magic-state factories." },
      { q: "Why odd distances?", a: "With an even distance, a pattern of d/2 errors can be exactly tied between two explanations, which wastes qubits. Odd distances avoid that." },
      { q: "Do these numbers come from the lab’s simulation?", a: "No. The resource table uses a rule of thumb, labelled as such. The simulated parts are the threshold and scaling tables." },
    ],
    related: ["below-threshold-scaling", "the-threshold", "what-is-the-surface-code"],
  },
  {
    slug: "run-a-surface-code-in-code",
    title: "Run a surface code in code",
    summary: "A short Python program builds the distance-3 surface code, checks it, and computes the exact optimal logical failure chance with no quantum library. The numbers match the lab.",
    minutes: 8,
    sections: [
      {
        h: "The program",
        p: [
          "The program builds the faces of the distance-3 code, checks that X and Z checks overlap evenly, groups all 512 bit-flip patterns by syndrome and by logical class, and then computes two failure chances exactly. One is for the optimal decoder, which for each syndrome bets on the more likely logical class. The other is for a minimum-weight lookup decoder. It needs only the standard library.",
        ],
        code: [{ title: "surface.py", code: DEMO, note: "Needs only the Python standard library. Run as python3 surface.py." }, { title: "Output", code: DEMO_OUT }],
        callout: "This script was run before publishing, and again on 20 December 2026 with the same output: 9 data qubits, 4 X checks, 4 Z checks, 17 qubits in total; all 9 single-qubit errors corrected; at p = 0.02, 0.05 and 0.10 the maximum-likelihood failure chance is 0.00666, 0.03686 and 0.11969, the lookup decoder gives the same three values, and a bare qubit gives 0.02, 0.05 and 0.10.",
      },
      {
        h: "Reading the output",
        list: [
          "The counts, 9 + 4 + 4 = 17, agree with the lab’s layout table for distance 3.",
          "The failure chances equal the lab’s exact values to five digits: 0.00666 at p = 0.02, 0.03686 at 0.05 and 0.11969 at 0.10. The lab’s matching decoder was computed from decoding all 512 patterns with its own code, and the Python was written separately, so the agreement is a real cross-check of the layout and of the failure counting.",
          "At p = 0.10 the failure chance, 0.11969, exceeds the bare 0.10, so the code hurts there. That is the pseudo-threshold effect of the earlier guide, with its break-even near 0.075.",
          "The lookup decoder and the optimal decoder agree at all three values. At distance 3 there is no room for a smarter decoder to gain on these.",
        ],
      },
      {
        h: "Extending it",
        list: [
          "Change d to 5 to see the cost: there are 2²⁵ patterns, about 33 million, and the dictionary of all patterns will not fit comfortably in memory in pure Python. Sample patterns instead, or decode with a matching library.",
          "Add a measurement-error model and a time dimension to move from code-capacity noise toward circuit-level noise. This is a real step up in difficulty, and the lab does not do it.",
          "For production-scale decoding, use an existing matching decoder package instead of writing your own. I have not run any here, so I do not name specific versions.",
        ],
        p: [
          "A common mistake when building the layout by hand is to put the half-faces on the wrong edges. If the X half-faces are put on the left and right instead of the top and bottom, the result is a different code, with different logical operators. The overlap test in the program, even overlap of every X and Z check, catches some wrong layouts but not all, so also count the checks and confirm that single errors are corrected.",
        ],
        callout: "Distance 3 is small enough to compute exactly with the standard library. The same program reproduces the lab’s exact failure chances.",
      },
    ],
    tryIt: [
      { label: "Lab: compare with the distance-3 table on the main page", href: "/surface-code-lab" },
      { label: "Guide: Counting failures exactly at distance 3", href: "/surface-code-lab#counting-failures-exactly" },
    ],
    faq: [
      { q: "Why is the optimal decoder easy here?", a: "There are only 16 syndromes and 512 patterns, so we can sum the probability of every pattern in each logical class. That is hopeless at larger sizes." },
      { q: "Can I use this for distance 5?", a: "Not by brute force in plain Python. Sample patterns, or use a matching decoder package." },
      { q: "Is this a quantum program?", a: "No. It is an exact classical calculation of what the code would do under bit-flip noise, which is what a simulator does." },
    ],
    related: ["counting-failures-exactly", "decoding-by-matching", "the-threshold"],
  },
  {
    slug: "check-the-surface-code-lab",
    title: "Checking every number against NumPy and PyMatching",
    summary: "Two scripts, one that runs the lab’s own decoder and one that checks it against an optimal decoder at distance 3 and PyMatching everywhere else, and the one claim about Λ that changed.",
    minutes: 10,
    sections: [
      {
        h: "Why check, and how",
        p: [
          "Every number on this page comes from the lab’s own engine: a layout of the rotated surface code, a decoder that finds a minimum-weight matching by dynamic programming, an enumeration of error patterns and a Monte Carlo sampler. A decoder that picked slightly heavier corrections, a layout with one check misplaced or a sampler with a biased random stream would still give plausible curves. So the numbers were checked in two independent ways, and both scripts are printed here with their output, unedited.",
          "The first script, check_lab.mjs, compiles the lab’s engine with the TypeScript compiler and runs it outside the browser. It prints the layout counts, all 512 distance-3 patterns with the exact failure chance, the enumeration of the smallest failing weights at distances 5 and 7, the threshold table, finer scans near the crossing for bit-flip and depolarizing noise, the scaling table, a long run at p = 0.03 against the leading-order estimate, the rule-of-thumb resource table, and a search that finds a minimum-weight error for every syndrome at distances 3 and 5. It writes the layouts and results to lab.json.",
          "The second script, check_python.py, uses the lab’s layouts only as the definition of the code and recomputes everything else. It checks that the checks commute and that the logical operators behave, confirms the code distance by brute force, computes the optimal maximum-likelihood failure chance at distance 3 by summing all 512 patterns, decodes every syndrome at distances 3 and 5 with PyMatching, an open-source minimum-weight matching library, and repeats the Monte Carlo with PyMatching and 100,000 to 400,000 shots per cell.",
        ],
      },
      {
        h: "The lab’s engine, run outside the browser",
        p: [
          "The script compiles the engine file and imports it as ordinary JavaScript. It calls the same functions that the tabs and tables call, with the same seeds where the page uses fixed seeds. It runs in under a minute.",
        ],
        code: [
          { title: "check_lab.mjs", code: CHECK_LAB, note: "Run from the root of the site’s code with node check_lab.mjs. It needs the typescript package, which the site already uses." },
          { title: "Output", code: CHECK_LAB_OUT },
        ],
      },
      {
        h: "The independent check",
        p: [
          "The Python script reads lab.json and stops at the first disagreement. It needs NumPy and PyMatching, and runs in about twenty seconds.",
        ],
        code: [
          { title: "check_python.py", code: CHECK_PY, note: "Run as python3 check_python.py lab.json after the first script. Install PyMatching with pip install pymatching." },
          { title: "Output", code: CHECK_PY_OUT },
        ],
      },
      {
        h: "What agreed exactly",
        list: [
          "The layout. For distances 3 to 11 the checks commute, there are (d² − 1)/2 of each kind, and the logical operators commute with the checks and anticommute with each other. No undetected logical error has weight 2 at distance 3 or weight 4 or less at distance 5.",
          "Distance 3. The optimal decoder, which bets on the more likely logical class for each syndrome, fails with chance 0.00666, 0.03686, 0.11969, 0.30845 and 0.5 at p = 0.02, 0.05, 0.10, 0.20 and 0.5, the same as the lab’s matching decoder to every digit. PyMatching, run on all 512 patterns, fails on exactly the same number of patterns of each weight, including the 18 pairs.",
          "Minimum weight. For all 16 syndromes at distance 3 and all 4,096 at distance 5, for both X and Z errors, the lab’s correction has the same number of flips as PyMatching’s minimum-weight matching and as the breadth-first search over syndromes.",
          "Enumeration. Decoding every pattern of the smallest failing weight gives 292 failing of 2,300 at distance 5 and 4,606 of 211,876 at distance 7, the counts the lab stores.",
        ],
      },
      {
        h: "What agreed within sampling error, and what changed",
        p: [
          "PyMatching’s Monte Carlo, with 25 to 100 times more shots, agrees with every rate in the threshold table, the finer scans and the scaling table within 2.5 combined standard errors. The largest gap is the threshold table’s 1.8 percent at p = 0.04 and distance 3, a low draw from 4,000 shots: the exact value from the enumeration is 2.46 percent, and PyMatching’s 100,000 shots give 2.39.",
          "One statement changed. The scaling guide said that, at p = 0.03, Λ rises slightly with distance, from 2.34 to 2.57 to 2.71. With 400,000 shots per cell PyMatching gives 2.36, 2.31 and 2.32, flat within noise, and at p = 0.05 it gives 1.50, 1.51 and 1.49. The rising values came from the lab’s smaller run, in which the distance-9 cell rested on 17 failures. The guide now says that Λ is about 2.3 at p = 0.03 and 1.5 at p = 0.05, roughly constant with distance.",
        ],
        list: [
          "The finer scans near the crossing, whose seeds had not been recorded, were rerun with recorded seeds: 9.96 against 9.55 percent at p = 0.09, and 10.83 against 11.27 percent at 0.095, which puts the crossing near 0.092.",
          "The long run at p = 0.03 now gives the recorded values, 1.44, 0.66 and 0.27 percent, and the leading-order estimates of 1.31, 0.40 and 0.09 percent still fall short in the same way.",
          "Threshold values and resource estimates that were quoted from memory now cite the papers in the sources, and the resource guide adds what the fit of Fowler and colleagues gives next to the page’s rule of thumb.",
        ],
        callout: "The decoder is exactly minimum-weight, matches the optimal decoder at distance 3, and agrees with PyMatching everywhere. One claim, that Λ rises with distance at p = 0.03, was noise and is corrected.",
      },
    ],
    tryIt: [
      { label: "Lab, Exact d = 3 tab: compare with the optimal failure chances above", href: "/surface-code-lab" },
      { label: "Guide: Below threshold, the suppression factor", href: "/surface-code-lab#below-threshold-scaling" },
    ],
    faq: [
      { q: "Why use the lab’s layout in the Python check?", a: "Because the syndromes of two layouts need not line up one to one. The layout itself is checked separately, for commutation, logical operators and distance, and the short program in the previous guide builds the distance-3 code independently." },
      { q: "Is PyMatching an exact decoder?", a: "It finds a minimum-weight perfect matching, the same problem the lab solves by dynamic programming. The two agree on the weight of every correction tested." },
      { q: "Why did Λ look like it was rising?", a: "Because the smaller run’s distance-9 cell rested on 17 failures, so its rate had a large relative error. More shots show a flat Λ." },
    ],
    related: ["counting-failures-exactly", "below-threshold-scaling", "what-the-sources-say-about-the-surface-code"],
  },
  {
    slug: "what-the-sources-say-about-the-surface-code",
    title: "What the sources say about the surface code",
    summary: "The papers behind this page, which were opened and read: what each one reports about thresholds, decoders, experiments and resources, and how the lab’s numbers compare.",
    minutes: 8,
    sections: [
      {
        h: "How the sources were used",
        p: [
          "An earlier version of this page quoted threshold values, an experimental result and resource estimates from memory and said so. For this version each source was opened, and the list at the foot of the page says how much of each was read. A value is attributed to a paper only where it appears there. The lab’s own numbers are checked as the previous part describes.",
        ],
      },
      {
        h: "Origins and thresholds",
        p: [
          "Kitaev described a two-dimensional system with anyonic excitations as a quantum computer that is fault-tolerant by its physical nature, and this site’s research page describes the toric code that came from it. Dennis, Kitaev, Landahl and Preskill showed that an order-disorder phase transition occurs at a nonzero critical error rate, below which encoded information can be protected arbitrarily well, and modelled it with a three-dimensional lattice gauge theory with quenched disorder.",
          "Wang, Harrington and Preskill relate the threshold with perfect measurements to a two-dimensional random-bond Ising model. They report its critical concentration on the zero-temperature axis as 10.31 percent, and they quote 10.93 percent on the Nishimori line from earlier numerical studies. With faulty measurements the related three-dimensional model gives 2.93 percent on its zero-temperature axis. The lab’s small codes cross near 9.2 percent for bit flips, a little below 10.31, as small codes do.",
          "Circuit-level noise lowers the threshold further. Wang, Fowler and Hollenberg calculate values from 1.1 to 1.4 percent for various physically reasonable models. Fowler, Mariantoni, Martinis and Cleland give 0.57 percent per step in their model, with a fitted logical error rate of about 0.03 × (p/p_th)^((d + 1)/2).",
        ],
      },
      {
        h: "Decoders and lattice surgery",
        p: [
          "Higgott and Gidney describe sparse blossom, a variant of the blossom algorithm for minimum-weight perfect matching, released in version 2 of PyMatching. It processes the syndrome data of a distance-17 surface code under 0.1 percent circuit noise in less than a microsecond per round on one core. The checking guide uses PyMatching to test the lab’s decoder.",
          "Bausch and colleagues trained a recurrent, transformer-based neural network that outperforms state-of-the-art algorithmic decoders on real data from distance-3 and distance-5 surface codes on Google’s Sycamore processor, and keeps its advantage in simulations up to distance 11. Horsman, Fowler, Devitt and Van Meter introduced lattice surgery, which splits and merges planar code patches to give universal computation without braiding, with fewer qubits than the defect-based approach.",
        ],
      },
      {
        h: "Experiment and resources",
        p: [
          "In 2024 Google Quantum AI and collaborators ran a 101-qubit distance-7 surface code memory with a logical error of 0.143 ± 0.003 percent per cycle, and found that the error fell by Λ = 2.14 ± 0.02 each time the distance grew by two. The logical memory outlived its best physical qubit by a factor of 2.4 ± 0.3, and a distance-5 code kept its performance with a real-time decoder of 63 µs average latency at a 1.1 µs cycle.",
          "Resource estimates have fallen as methods improved. Fowler and colleagues estimated about a billion physical qubits running for about a day to factor a 2,000-bit number. Gidney and Ekerå estimated 20 million noisy qubits and 8 hours for 2048-bit RSA at a gate error of 10⁻³. Gidney later estimated fewer than a million noisy qubits and less than a week, at a gate error of 0.1 percent and a 1 µs cycle.",
        ],
        list: [
          "The lab reproduces code-capacity noise only: errors on data qubits, perfect checks. It does not simulate measurement errors, circuit noise, lattice surgery or neural decoders.",
          "The lab’s Λ of about 2.3 at p = 0.03 and the experiment’s 2.14 are both below-threshold suppression factors, but under very different noise, so only the shape is comparable.",
        ],
        callout: "Eleven sources, all opened: Kitaev and Dennis for the origins, Wang and colleagues twice for thresholds, Fowler for circuit noise and resources, Higgott and Bausch for decoders, Horsman for lattice surgery, Google for the experiment, and Gidney twice for factoring estimates.",
      },
    ],
    tryIt: [
      { label: "Lab, Threshold tab: compare the crossing with 10.31 percent", href: "/surface-code-lab" },
      { label: "Research: Google below-threshold result (2024)", href: "/research/google-below-threshold-2024" },
    ],
    faq: [
      { q: "Which threshold is the right one?", a: "It depends on the noise model. About 10.3 percent for bit flips with perfect checks, about 2.9 percent with faulty checks in the same picture, and about 0.57 to 1.4 percent for circuit-level noise in the papers cited." },
      { q: "Why did resource estimates fall so much?", a: "Better circuits and error-correction methods. The sources here go from about a billion qubits in 2012 to fewer than a million in 2025 for comparable factoring tasks, under their own assumptions." },
      { q: "Does the lab’s decoder match PyMatching?", a: "Yes, on the weight of every correction at distances 3 and 5 and on every sampled rate within statistical error." },
    ],
    related: ["check-the-surface-code-lab", "the-threshold", "qubit-overhead-and-resources"],
  },
];
