import type { Reference } from "@/lib/content/gatesGuide";

export const CHANNELS_REVIEWED = "17 December 2026";

export type CSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  code?: { title: string; code: string; note?: string }[];
  table?: "summary" | "choi" | "repeat" | "compose";
};

export type ChannelsGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: CSection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: Reference[] = [
  { label: "Wikipedia, “Choi's theorem on completely positive maps”", url: "https://en.wikipedia.org/wiki/Choi%27s_theorem_on_completely_positive_maps", note: "Read the article. It states the theorem (a map is completely positive exactly when its Choi matrix is positive semidefinite), cites M.-D. Choi, “Completely positive linear maps on complex matrices,” Linear Algebra and its Applications 10, 285–290 (1975), and says that two sets of Kraus operators for the same map are related by a unitary matrix. I did not open Choi's paper itself." },
  { label: "D. Salgado, J. L. Sánchez-Gómez and M. Ferrero, “A simple proof of the Jamiołkowski criterion for complete positivity of linear maps,” arXiv:math-ph/0406010", url: "https://arxiv.org/abs/math-ph/0406010", note: "Read the paper's statement of the theorem. Theorem III.1: a linear map is completely positive if and only if the matrix built from its action on the matrix units is positive semidefinite, which is the test the lab uses." },
  { label: "P. Horodecki, M. Horodecki and R. Horodecki, “General teleportation channel, singlet fraction and quasi-distillation,” arXiv:quant-ph/9807091 (1998)", url: "https://arxiv.org/abs/quant-ph/9807091", note: "Read the abstract. It relates the best teleportation fidelity f to the best singlet fraction F in dimension d by f = (F d + 1)/(d + 1), using the correspondence between channels and bipartite states. This is the relation between average and entanglement fidelity used on this page." },
  { label: "M. A. Nielsen, “A simple formula for the average gate fidelity of a quantum dynamical operation,” Physics Letters A (2002), DOI 10.1016/S0375-9601(02)01272-0, arXiv:quant-ph/0205035", url: "https://arxiv.org/abs/quant-ph/0205035", note: "Read the abstract. A formula for the average fidelity between a unitary gate and a general operation on a qudit, generalising a qubit formula, and a simpler proof of the Horodecki relation between average gate fidelity and entanglement fidelity." },
  { label: "Qiskit 2.6 documentation, qiskit.quantum_info: average_gate_fidelity and process_fidelity", url: "https://quantum.cloud.ibm.com/docs/en/api/qiskit/quantum_info", note: "Read the entries. Average gate fidelity is given as (d F_pro + 1)/(d + 1), with the process fidelity defined through the normalised Choi matrices. The independent check on this page uses these functions." },
  { label: "E. Magesan, J. M. Gambetta and J. Emerson, “Robust randomized benchmarking of quantum processes,” Physical Review Letters 106, 180504 (2011), DOI 10.1103/PhysRevLett.106.180504, arXiv:1009.3639", url: "https://arxiv.org/abs/1009.3639", note: "Read the abstract. Randomized benchmarking gives an efficient and reliable estimate of an average error rate for a set of gates, from models of how the observed fidelity decays, even when errors depend on time and on the gate." },
  { label: "P. Krantz, M. Kjaergaard, F. Yan, T. P. Orlando, S. Gustavsson and W. D. Oliver, “A quantum engineer's guide to superconducting qubits,” Applied Physics Reviews (2019), DOI 10.1063/1.5089550, arXiv:1904.06560", url: "https://arxiv.org/abs/1904.06560", note: "Read section III.B. Equation 42 gives Γ2 = 1/T2 = Γ1/2 + Γφ in the Bloch–Redfield model, and section III.B.3 says T2 can never be larger than 2 T1, reached when there is no pure dephasing." },
];

const DEMO = `import numpy as np

X = np.array([[0, 1], [1, 0]], dtype=complex)
Y = np.array([[0, -1j], [1j, 0]])
Z = np.array([[1, 0], [0, -1]], dtype=complex)
I = np.eye(2, dtype=complex)

def amplitude_damping(g):
    return [np.diag([1, np.sqrt(1 - g)]).astype(complex), np.array([[0, np.sqrt(g)], [0, 0]], dtype=complex)]

def depolarizing(p):
    return [np.sqrt(1 - 3 * p / 4) * I] + [np.sqrt(p / 4) * P for P in (X, Y, Z)]

def apply(kraus, rho):
    return sum(k @ rho @ k.conj().T for k in kraus)

def bloch(rho):
    return np.real([np.trace(rho @ X), np.trace(rho @ Y), np.trace(rho @ Z)])

def rho_from_bloch(v):
    return (I + v[0] * X + v[1] * Y + v[2] * Z) / 2

def bloch_map(kraus):
    t = bloch(apply(kraus, rho_from_bloch([0, 0, 0])))
    M = np.zeros((3, 3))
    for k, d in enumerate(np.eye(3)):
        M[:, k] = bloch(apply(kraus, rho_from_bloch(d))) - t
    return M, t

def choi(kraus):
    J = np.zeros((4, 4), dtype=complex)
    for i in range(2):
        for j in range(2):
            e = np.zeros((2, 2), dtype=complex)
            e[i, j] = 1
            J[2 * i:2 * i + 2, 2 * j:2 * j + 2] = apply(kraus, e)
    return J

for name, ks in (("amplitude damping 0.4", amplitude_damping(0.4)), ("depolarizing 0.3", depolarizing(0.3))):
    M, t = bloch_map(ks)
    trace_preserving = np.allclose(sum(k.conj().T @ k for k in ks), I)
    print(name, "| trace preserving", trace_preserving,
          "| Choi eigenvalues", np.round(np.linalg.eigvalsh(choi(ks))[::-1], 4),
          "| semi-axes", np.round(np.linalg.svd(M, compute_uv=False), 4),
          "| shift", np.round(t, 4),
          "| average fidelity", round(0.5 + np.trace(M) / 6, 4))

# the transpose is positive but not completely positive
J = np.zeros((4, 4), dtype=complex)
for i in range(2):
    for j in range(2):
        e = np.zeros((2, 2), dtype=complex)
        e[i, j] = 1
        J[2 * i:2 * i + 2, 2 * j:2 * j + 2] = e.T
print("transpose Choi eigenvalues", np.linalg.eigvalsh(J))

# repeated amplitude damping on |+>
rho = rho_from_bloch([1, 0, 0])
ks = amplitude_damping(0.1)
for n in range(1, 21):
    rho = apply(ks, rho)
    if n in (1, 5, 20):
        print("after", n, "applications: Bloch vector", np.round(bloch(rho), 4), "| formula x", round(0.9 ** (n / 2), 4), "z", round(1 - 0.9 ** n, 4))
`;

const CHECK_LAB = `import ts from "typescript";
import fs from "fs";
fs.mkdirSync("_chk", { recursive: true });
for (const f of ["channels", "linalg", "density"]) {
  let src = ts.transpileModule(fs.readFileSync(\`lib/quantum/\${f}.ts\`, "utf8"), { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 } }).outputText;
  src = src.replace(/from "\\.\\/(\\w+)"/g, 'from "./$1.mjs"');
  fs.writeFileSync(\`_chk/\${f}.mjs\`, src);
}
const C = await import(process.cwd() + "/_chk/channels.mjs");
const D = await import(process.cwd() + "/_chk/density.mjs");
fs.rmSync("_chk", { recursive: true });
const CASES = [["bitflip", 0.2], ["phaseflip", 0.2], ["bitphaseflip", 0.2], ["depolarizing", 0.3], ["ampdamp", 0.4], ["phasedamp", 0.36], ["thermal", 0.5]];
const lab = { summary: [], choi: [], repeat: [], compose: [], extra: {} };
let maxFd = 0;
for (const [id, p] of [...CASES, ["transpose", 0]]) {
  const m = C.makeMap(id, p), { M, t } = C.blochMap(m), ev = C.choiEigenvalues(m), ax = C.semiAxes(M);
  const row = { id, p, nK: m.kraus ? m.kraus.length : null, M, t, unital: C.isUnital(m), tp: C.isTracePreserving(m), cp: C.isCP(m), ev, ax, fB: C.avgFidelityBloch(M), fK: m.kraus ? C.avgFidelityKraus(m.kraus) : null };
  if (row.fK !== null) maxFd = Math.max(maxFd, Math.abs(row.fB - row.fK));
  lab.summary.push(row);
  console.log(\`\${id} \${p} K=\${row.nK} diagM=\${[M[0][0], M[1][1], M[2][2]].map((x) => x.toFixed(4))} t=\${t.map((x) => x.toFixed(2))} unital=\${row.unital} tp=\${row.tp} cp=\${row.cp} ev=\${ev.map((x) => x.toFixed(4))} ax=\${ax.map((x) => x.toFixed(4))} fB=\${row.fB.toFixed(4)} fK=\${row.fK}\`);
  if (m.kraus) { const fp = C.fixedPoint(M, t); console.log(\`   fixed point \${fp ? fp.map((x) => x.toFixed(4)) : "none"}\`); }
}
console.log("max |fB - fK|", maxFd);
const am = C.makeMap("ampdamp", 0.1);
for (const n of [0, 1, 2, 5, 10, 20, 50]) { const r = C.iterate(am, D.blochToRho(1, 0, 0), n), b = D.rhoToBloch(r); lab.repeat.push({ n, b, purity: D.purity(r) }); console.log(\`n=\${n} x=\${b[0].toFixed(4)} cf \${Math.pow(0.9, n / 2).toFixed(4)} z=\${b[2].toFixed(4)} cf \${(1 - Math.pow(0.9, n)).toFixed(4)} purity \${D.purity(r).toFixed(4)}\`); }
const comps = [["bitflip", 0.1, "bitflip", 0.25, 0.1 * 0.75 + 0.25 * 0.9], ["ampdamp", 0.3, "ampdamp", 0.4, 1 - 0.7 * 0.6], ["phasedamp", 0.2, "phasedamp", 0.5, 1 - 0.8 * 0.5], ["depolarizing", 0.2, "depolarizing", 0.3, 1 - 0.8 * 0.7]];
for (const [a, pa, b, pb, ps] of comps) {
  const c = C.compose(C.makeMap(a, pa), C.makeMap(b, pb)), x = C.blochMap(c), y = C.blochMap(C.makeMap(a, ps)); let d = 0;
  for (let i = 0; i < 3; i++) { d = Math.max(d, Math.abs(x.t[i] - y.t[i])); for (let j = 0; j < 3; j++) d = Math.max(d, Math.abs(x.M[i][j] - y.M[i][j])); }
  lab.compose.push({ a, pa, b, pb, ps, nK: c.kraus.length, d }); console.log(\`compose \${a} \${pa} \${pb} single \${ps} K=\${c.kraus.length} d=\${d.toExponential(1)}\`);
}
const v = D.blochToRho(0.3, -0.4, 0.5);
const bfAB = D.rhoToBloch(C.compose(C.makeMap("bitflip", 0.3), C.makeMap("ampdamp", 0.5)).act(v));
const bfBA = D.rhoToBloch(C.compose(C.makeMap("ampdamp", 0.5), C.makeMap("bitflip", 0.3)).act(v));
console.log("bit flip first", bfAB.map((x) => x.toFixed(4)), "amp first", bfBA.map((x) => x.toFixed(4)));
const apA = D.rhoToBloch(C.compose(C.makeMap("ampdamp", 0.5), C.makeMap("phasedamp", 0.3)).act(v)), apB = D.rhoToBloch(C.compose(C.makeMap("phasedamp", 0.3), C.makeMap("ampdamp", 0.5)).act(v));
console.log("amp/phase commute diff", Math.max(...apA.map((x, i) => Math.abs(x - apB[i]))));
const dc = C.compose(C.makeMap("depolarizing", 0.2), C.makeMap("depolarizing", 0.3)); console.log("dep∘dep K", dc.kraus.length, "choi rank", C.choiEigenvalues(dc).filter((x) => x > 1e-9).length);
const da = C.compose(C.makeMap("depolarizing", 0.2), C.makeMap("ampdamp", 0.4)); console.log("dep∘amp K", da.kraus.length, "tp", C.isTracePreserving(da), "cp", C.isCP(da));
// thermal from several starts
const th = C.makeMap("thermal", 0.5);
for (const s of [[0, 0, 1], [0, 0, -1], [1, 0, 0], [0, 0, 0]]) { const b = D.rhoToBloch(C.iterate(th, D.blochToRho(...s), 60)); console.log("thermal from", s, "->", b.map((x) => x.toFixed(6))); }
lab.extra = { bfAB, bfBA };
fs.writeFileSync("lab.json", JSON.stringify(lab));`;

const CHECK_LAB_OUT = `bitflip 0.2 K=2 diagM=1.0000,0.6000,0.6000 t=0.00,0.00,0.00 unital=true tp=true cp=true ev=1.6000,0.4000,0.0000,0.0000 ax=1.0000,0.6000,0.6000 fB=0.8667 fK=0.8666666666666666
   fixed point none
phaseflip 0.2 K=2 diagM=0.6000,0.6000,1.0000 t=0.00,0.00,0.00 unital=true tp=true cp=true ev=1.6000,0.4000,0.0000,0.0000 ax=1.0000,0.6000,0.6000 fB=0.8667 fK=0.8666666666666666
   fixed point none
bitphaseflip 0.2 K=2 diagM=0.6000,1.0000,0.6000 t=0.00,0.00,0.00 unital=true tp=true cp=true ev=1.6000,0.4000,0.0000,0.0000 ax=1.0000,0.6000,0.6000 fB=0.8667 fK=0.8666666666666666
   fixed point none
depolarizing 0.3 K=4 diagM=0.7000,0.7000,0.7000 t=0.00,0.00,0.00 unital=true tp=true cp=true ev=1.5500,0.1500,0.1500,0.1500 ax=0.7000,0.7000,0.7000 fB=0.8500 fK=0.85
   fixed point 0.0000,0.0000,0.0000
ampdamp 0.4 K=2 diagM=0.7746,0.7746,0.6000 t=0.00,0.00,0.40 unital=false tp=true cp=true ev=1.6000,0.4000,0.0000,0.0000 ax=0.7746,0.7746,0.6000 fB=0.8582 fK=0.8581988897471611
   fixed point 0.0000,0.0000,1.0000
phasedamp 0.36 K=2 diagM=0.8000,0.8000,1.0000 t=0.00,0.00,0.00 unital=true tp=true cp=true ev=1.8000,0.2000,0.0000,0.0000 ax=1.0000,0.8000,0.8000 fB=0.9333 fK=0.9333333333333332
   fixed point none
thermal 0.5 K=4 diagM=0.7071,0.7071,0.5000 t=0.00,0.00,0.30 unital=false tp=true cp=true ev=1.4728,0.4000,0.1000,0.0272 ax=0.7071,0.7071,0.5000 fB=0.8190 fK=0.8190355937288493
   fixed point 0.0000,0.0000,0.6000
transpose 0 K=null diagM=1.0000,-1.0000,1.0000 t=0.00,0.00,0.00 unital=true tp=true cp=false ev=1.0000,1.0000,1.0000,-1.0000 ax=1.0000,1.0000,1.0000 fB=0.6667 fK=null
max |fB - fK| 1.1102230246251565e-16
n=0 x=1.0000 cf 1.0000 z=0.0000 cf 0.0000 purity 1.0000
n=1 x=0.9487 cf 0.9487 z=0.1000 cf 0.1000 purity 0.9550
n=2 x=0.9000 cf 0.9000 z=0.1900 cf 0.1900 purity 0.9230
n=5 x=0.7684 cf 0.7684 z=0.4095 cf 0.4095 purity 0.8791
n=10 x=0.5905 cf 0.5905 z=0.6513 cf 0.6513 purity 0.8864
n=20 x=0.3487 cf 0.3487 z=0.8784 cf 0.8784 purity 0.9466
n=50 x=0.0718 cf 0.0718 z=0.9948 cf 0.9948 purity 0.9974
compose bitflip 0.1 0.25 single 0.30000000000000004 K=4 d=4.4e-16
compose ampdamp 0.3 0.4 single 0.5800000000000001 K=4 d=2.2e-16
compose phasedamp 0.2 0.5 single 0.6 K=4 d=0.0e+0
compose depolarizing 0.2 0.3 single 0.44000000000000006 K=16 d=2.2e-16
bit flip first [ '0.2121', '-0.1131', '0.6000' ] amp first [ '0.2121', '-0.1131', '0.3000' ]
amp/phase commute diff 0
dep∘dep K 16 choi rank 4
dep∘amp K 8 tp true cp true
thermal from [ 0, 0, 1 ] -> [ '0.000000', '0.000000', '0.600000' ]
thermal from [ 0, 0, -1 ] -> [ '0.000000', '0.000000', '0.600000' ]
thermal from [ 1, 0, 0 ] -> [ '0.000000', '0.000000', '0.600000' ]
thermal from [ 0, 0, 0 ] -> [ '0.000000', '0.000000', '0.600000' ]`;

const CHECK_PY = `import json, sys
import numpy as np
from scipy.linalg import expm, polar
from qiskit.quantum_info import Kraus, Choi, PTM, SuperOp, average_gate_fidelity, process_fidelity, Operator
import qiskit
print("numpy", np.__version__, "qiskit", qiskit.__version__)
lab = json.load(open(sys.argv[1]))
I = np.eye(2, dtype=complex); X = np.array([[0, 1], [1, 0]], complex); Y = np.array([[0, -1j], [1j, 0]]); Z = np.diag([1, -1]).astype(complex)
s = np.sqrt
def kraus(id, p):
    if id == "bitflip": return [s(1-p)*I, s(p)*X]
    if id == "phaseflip": return [s(1-p)*I, s(p)*Z]
    if id == "bitphaseflip": return [s(1-p)*I, s(p)*Y]
    if id == "depolarizing": return [s(1-3*p/4)*I] + [s(p/4)*P for P in (X, Y, Z)]
    if id == "ampdamp": return [np.diag([1, s(1-p)]).astype(complex), np.array([[0, s(p)], [0, 0]], complex)]
    if id == "phasedamp": return [np.diag([1, s(1-p)]).astype(complex), np.diag([0, s(p)]).astype(complex)]
    if id == "thermal":
        N = 0.2
        return [s(1-N)*np.diag([1, s(1-p)]).astype(complex), s(1-N)*np.array([[0, s(p)], [0, 0]], complex), s(N)*np.diag([s(1-p), 1]).astype(complex), s(N)*np.array([[0, 0], [s(p), 0]], complex)]
worst = {}
def upd(k, v): worst[k] = max(worst.get(k, 0), float(v))
for row in lab["summary"]:
    id, p = row["id"], row["p"]
    if id == "transpose":
        # transpose as a SuperOp: vec column-stacking, transpose is the swap of indices
        J = np.zeros((4, 4))
        for i in range(2):
            for j in range(2):
                e = np.zeros((2, 2)); e[i, j] = 1
                J[2*i:2*i+2, 2*j:2*j+2] = e.T
        ev = np.sort(np.linalg.eigvalsh(J))[::-1]
        upd("transpose ev", np.max(np.abs(ev - np.sort(row["ev"])[::-1])))
        print("transpose: Choi eig", ev, "swap?", np.allclose(J, np.array([[1,0,0,0],[0,0,1,0],[0,1,0,0],[0,0,0,1]])))
        continue
    ks = kraus(id, p); ch = Kraus(ks)
    R = PTM(ch).data.real  # rows/cols in order I, X, Y, Z
    M, t = R[1:, 1:], R[1:, 0]
    upd("M", np.max(np.abs(M - np.array(row["M"])))); upd("t", np.max(np.abs(t - np.array(row["t"]))))
    cev = np.sort(np.linalg.eigvalsh(Choi(ch).data))[::-1]
    upd("choi ev", np.max(np.abs(cev - np.sort(row["ev"])[::-1])))
    ax = np.linalg.svd(M, compute_uv=False)
    upd("semi-axes", np.max(np.abs(ax - np.array(row["ax"]))))
    fa = average_gate_fidelity(ch); fe = process_fidelity(ch)
    upd("avg fid vs Bloch", abs(fa - row["fB"])); upd("avg fid vs Kraus", abs(fa - row["fK"]))
    upd("Favg=(2Fe+1)/3", abs(fa - (2*fe+1)/3))
    upd("Fe=sum|TrK|^2/4", abs(fe - sum(abs(np.trace(k))**2 for k in ks)/4))
    upd("tp", np.max(np.abs(sum(k.conj().T@k for k in ks) - I)))
    unital = np.allclose(sum(k@k.conj().T for k in ks), I)
    assert unital == row["unital"], id
    assert ch.is_cptp(), id
    # Monte Carlo average fidelity over Haar pure states
    rng = np.random.default_rng(1)
    v = rng.normal(size=(2000000, 2)) + 1j*rng.normal(size=(2000000, 2)); v /= np.linalg.norm(v, axis=1)[:, None]
    F = sum(np.abs(np.einsum("ni,ij,nj->n", v.conj(), k, v))**2 for k in ks)
    print(f"{id} {p}: Choi rank {np.sum(cev > 1e-9)}, Choi eig {np.round(cev, 4)}, semi-axes {np.round(ax, 4)}, t {np.round(t, 4)}, Favg {fa:.6f}, Fe {fe:.6f}, Monte Carlo Favg {F.mean():.5f} ± {F.std()/s(len(F)):.5f}")
# repeat table
ks = kraus("ampdamp", 0.1); rho = (I + X)/2
for r in lab["repeat"]:
    n = r["n"]; rr = rho.copy()
    for _ in range(n): rr = sum(k@rr@k.conj().T for k in ks)
    b = np.real([np.trace(rr@P) for P in (X, Y, Z)])
    upd("repeat bloch", np.max(np.abs(b - np.array(r["b"])))); upd("repeat purity", abs(np.trace(rr@rr).real - r["purity"]))
u = np.linspace(0, 1, 100001); P = (2 - u + u**2)/2
print("purity min over u in [0,1]:", P.min(), "at u =", u[P.argmin()], "n =", np.log(u[P.argmin()])/np.log(0.9))
for n in range(3, 9):
    uu = 0.9**n; print("  n", n, "purity", round((2-uu+uu**2)/2, 4))
# compose table via SuperOp
for c in lab["compose"]:
    A, B, S = Kraus(kraus(c["a"], c["pa"])), Kraus(kraus(c["b"], c["pb"])), Kraus(kraus(c["a"], c["ps"]))
    d = np.max(np.abs(SuperOp(A.compose(B)).data - SuperOp(S).data))
    upd("compose superop", d); print("compose", c["a"], c["pa"], c["pb"], "->", round(c["ps"], 4), "superop diff", d, "engine", c["d"])
# order example
def act(ks, r): return sum(k@r@k.conj().T for k in ks)
def bl(r): return np.real([np.trace(r@P) for P in (X, Y, Z)])
r0 = (I + 0.3*X - 0.4*Y + 0.5*Z)/2
ab = bl(act(kraus("ampdamp", .5), act(kraus("bitflip", .3), r0))); ba = bl(act(kraus("bitflip", .3), act(kraus("ampdamp", .5), r0)))
print("order: flip first", np.round(ab, 4), "amp first", np.round(ba, 4))
upd("order", max(np.max(np.abs(ab - lab["extra"]["bfAB"])), np.max(np.abs(ba - lab["extra"]["bfBA"]))))
# Kraus freedom: phase damping as a mixture of I and Z
lam = 0.36; a = (1 - s(1 - lam))/2
K = kraus("phasedamp", lam); Kp = [s(1-a)*I, s(a)*Z]
print("phase damping vs I/Z mixture, superop diff", np.max(np.abs(SuperOp(Kraus(K)).data - SuperOp(Kraus(Kp)).data)), "alpha", a)
# find U with K'_j = sum_i U_ji K_i by least squares, check unitarity
A = np.array([k.flatten() for k in K]).T  # 4x2
Ub = np.array([np.linalg.lstsq(A, kp.flatten(), rcond=None)[0] for kp in Kp])  # rows j
print("U =", np.round(Ub, 4), "U U^dag - I:", np.max(np.abs(Ub@Ub.conj().T - np.eye(2))), "residual", max(np.max(np.abs((A@Ub[j]) - Kp[j].flatten())) for j in range(2)))
# coherent vs incoherent error growth: over-rotation exp(-i eps X/2) vs depolarizing with the same average fidelity
eps = 0.02
Ue = expm(-1j*eps*X/2); fa1 = average_gate_fidelity(Operator(Ue))
p = 2*(1 - fa1)  # depolarizing has Favg = 1 - p/2
for G in (1, 10, 50, 100):
    fc = average_gate_fidelity(Operator(np.linalg.matrix_power(Ue, G)))
    fd = 1 - (1 - (1-p)**G)/2
    print(f"G={G}: coherent error {1-fc:.6f}, depolarizing error {1-fd:.6f}, ratio {(1-fc)/(1-fd):.2f}")
print("single-gate avg infidelity", 1 - fa1, "p", p)
print("0.999^1000 =", 0.999**1000)
print("WORST:", {k: f"{v:.1e}" for k, v in worst.items()})`;

const CHECK_PY_OUT = `numpy 2.5.3 qiskit 2.6.3
bitflip 0.2: Choi rank 2, Choi eig [ 1.6  0.4  0.  -0. ], semi-axes [1.  0.6 0.6], t [0. 0. 0.], Favg 0.866667, Fe 0.800000, Monte Carlo Favg 0.86665 ± 0.00004
phaseflip 0.2: Choi rank 2, Choi eig [1.6 0.4 0.  0. ], semi-axes [1.  0.6 0.6], t [0. 0. 0.], Favg 0.866667, Fe 0.800000, Monte Carlo Favg 0.86676 ± 0.00004
bitphaseflip 0.2: Choi rank 2, Choi eig [ 1.6  0.4  0.  -0. ], semi-axes [1.  0.6 0.6], t [0. 0. 0.], Favg 0.866667, Fe 0.800000, Monte Carlo Favg 0.86659 ± 0.00004
depolarizing 0.3: Choi rank 4, Choi eig [1.55 0.15 0.15 0.15], semi-axes [0.7 0.7 0.7], t [0. 0. 0.], Favg 0.850000, Fe 0.775000, Monte Carlo Favg 0.85000 ± 0.00000
ampdamp 0.4: Choi rank 2, Choi eig [1.6 0.4 0.  0. ], semi-axes [0.7746 0.7746 0.6   ], t [0.  0.  0.4], Favg 0.858199, Fe 0.787298, Monte Carlo Favg 0.85816 ± 0.00008
phasedamp 0.36: Choi rank 2, Choi eig [1.8 0.2 0.  0. ], semi-axes [1.  0.8 0.8], t [0. 0. 0.], Favg 0.933333, Fe 0.900000, Monte Carlo Favg 0.93338 ± 0.00002
thermal 0.5: Choi rank 4, Choi eig [1.4728 0.4    0.1    0.0272], semi-axes [0.7071 0.7071 0.5   ], t [0.  0.  0.3], Favg 0.819036, Fe 0.728553, Monte Carlo Favg 0.81899 ± 0.00007
transpose: Choi eig [ 1.  1.  1. -1.] swap? True
purity min over u in [0,1]: 0.875 at u = 0.5 n = 6.578813478960585
  n 3 purity 0.9012
  n 4 purity 0.8872
  n 5 purity 0.8791
  n 6 purity 0.8755
  n 7 purity 0.8752
  n 8 purity 0.8774
compose bitflip 0.1 0.25 -> 0.3 superop diff 1.6653345369377348e-16 engine 4.440892098500626e-16
compose ampdamp 0.3 0.4 -> 0.58 superop diff 1.6653345369377348e-16 engine 2.220446049250313e-16
compose phasedamp 0.2 0.5 -> 0.6 superop diff 0.0 engine 0
compose depolarizing 0.2 0.3 -> 0.44 superop diff 2.220446049250313e-16 engine 2.220446049250313e-16
order: flip first [ 0.2121 -0.1131  0.6   ] amp first [ 0.2121 -0.1131  0.3   ]
phase damping vs I/Z mixture, superop diff 1.1102230246251565e-16 alpha 0.09999999999999998
U = [[ 0.9487+0.j  0.3162+0.j]
 [ 0.3162+0.j -0.9487+0.j]] U U^dag - I: 8.881784197001252e-16 residual 5.551115123125783e-16
G=1: coherent error 0.000067, depolarizing error 0.000067, ratio 1.00
G=10: coherent error 0.006644, depolarizing error 0.000666, ratio 9.97
G=50: coherent error 0.153233, depolarizing error 0.003322, ratio 46.12
G=100: coherent error 0.472049, depolarizing error 0.006623, ratio 71.28
single-gate avg infidelity 6.666444447400721e-05 p 0.00013332888894801442
0.999^1000 = 0.36769542477096373
WORST: {'M': '5.6e-17', 't': '5.6e-17', 'choi ev': '4.4e-16', 'semi-axes': '5.6e-17', 'avg fid vs Bloch': '1.1e-16', 'avg fid vs Kraus': '1.1e-16', 'Favg=(2Fe+1)/3': '0.0e+00', 'Fe=sum|TrK|^2/4': '1.1e-16', 'tp': '1.1e-16', 'transpose ev': '2.2e-16', 'repeat bloch': '0.0e+00', 'repeat purity': '0.0e+00', 'compose superop': '2.2e-16', 'order': '0.0e+00'}`;

export const guides: ChannelsGuide[] = [
  {
    slug: "what-is-a-quantum-channel",
    title: "What is a quantum channel?",
    summary: "A quantum channel is the most general physical process that takes a quantum state to a quantum state. It is linear, preserves trace and stays valid when applied to half of an entangled pair.",
    minutes: 8,
    sections: [
      {
        h: "Beyond unitary gates",
        p: [
          "Ideal gates are unitary: ρ → UρU†. They are reversible and keep pure states pure. Real processes are more general. A qubit sitting in a lab loses energy to its surroundings, dephases, gets measured without anyone recording the result, or travels through a lossy fibre. None of these is a unitary on the qubit alone. All of them are quantum channels, which are the maps that can occur when the system interacts with an environment that is then ignored.",
          "A channel takes a density matrix to a density matrix. The Density Matrix Lab explains the objects it acts on.",
        ],
      },
      {
        h: "Three requirements",
        list: [
          "Linear: the output for a mixture is the mixture of the outputs. This follows from the meaning of a mixture.",
          "Trace preserving: the output has trace 1, so probabilities still add to 1. Maps that lose probability, such as a measurement postselected on one result, are trace non-increasing and are called operations, not channels.",
          "Completely positive: not only does it map valid states to valid states, but it does so when applied to one half of any larger system, including an entangled one. This is stronger than positivity, and the third guide shows a map that has the first and fails this.",
        ],
        p: [
          "A map with the three properties is called CPTP, short for completely positive and trace preserving. The lab’s tests check the last two numerically for every channel, using the Kraus sum and the Choi matrix.",
        ],
      },
      {
        h: "Seven examples",
        p: [
          "The lab includes bit flip, phase flip, bit-phase flip, depolarizing, amplitude damping, phase damping and a thermal version of amplitude damping. The table gives each at one parameter value: the number of Kraus operators, the diagonal of the Bloch matrix M, the shift t, whether the channel is unital and its average fidelity with doing nothing.",
        ],
        table: "summary",
      },
      {
        h: "What a channel cannot do",
        list: [
          "It cannot increase the entanglement between the system and a distant partner by acting on the system alone. This is the local operations part of entanglement theory, and I state it without proof.",
          "It cannot be undone in general. A unitary can be reversed, but a channel that loses information, such as depolarizing, cannot.",
          "It does not by itself say where the noise comes from. Different environments can give the same channel.",
        ],
        callout: "A channel is a linear, trace-preserving, completely positive map on density matrices. It describes every physical process on a qubit that interacts with an environment.",
      },
    ],
    tryIt: [
      { label: "Lab, Bloch ball tab: choose a channel and read the table of properties", href: "/quantum-channels-lab" },
      { label: "Density Matrix Lab", href: "/density-matrix-lab" },
      { label: "Quantum Noise Lab: noise channels and Kraus operators", href: "/quantum-noise-lab#noise-channels-and-kraus-operators" },
    ],
    faq: [
      { q: "Is a measurement a channel?", a: "A measurement whose result is ignored is a channel. It turns a state into the diagonal mixture of the outcomes." },
      { q: "Why must it be completely positive?", a: "Because the system may be entangled with something else, and the map must still give a valid state for the whole." },
      { q: "Are all channels noise?", a: "No. Unitary gates are channels too, the reversible ones." },
    ],
    related: ["kraus-operators-and-the-operator-sum", "the-choi-matrix-and-complete-positivity", "the-bloch-ball-picture-of-a-channel"],
  },
  {
    slug: "kraus-operators-and-the-operator-sum",
    title: "Kraus operators and the operator sum",
    summary: "Every channel can be written as ρ → Σ K ρ K†. This guide gives the operators for the standard channels, the trace-preservation check, and why they are not unique.",
    minutes: 9,
    sections: [
      {
        h: "The form",
        p: [
          "A channel can be written ρ → Σ_i K_i ρ K_i†, where the K_i are matrices, the Kraus operators. Trace preservation requires Σ_i K_i† K_i = I. A unitary is the case of one operator. A mixture of unitaries, such as a bit flip, has operators that are unitaries scaled by the square roots of the chances.",
          "The lab lists the operators of each channel and computes Σ K†K from them, which for every channel in the lab comes out as the identity to rounding error.",
        ],
        formula: ["ρ → Σ_i K_i ρ K_i†,        Σ_i K_i† K_i = I"],
      },
      {
        h: "The standard operators",
        list: [
          "Bit flip: K0 = √(1 − p) I and K1 = √p X. Phase flip and bit-phase flip use Z and Y in place of X.",
          "Depolarizing, in the form ρ → (1 − p)ρ + p I/2: K0 = √(1 − 3p/4) I and three more operators √(p/4) X, √(p/4) Y and √(p/4) Z. At p = 1 the output is I/2 whatever the input.",
          "Amplitude damping with decay chance γ: K0 = diag(1, √(1 − γ)) and K1 with a single entry √γ taking |1⟩ to |0⟩. K0 says that if no decay happened, the amplitude of |1⟩ is slightly reduced, which is how not detecting a decay changes the state.",
          "Phase damping with λ: K0 = diag(1, √(1 − λ)) and K1 = diag(0, √λ).",
          "Thermal amplitude damping with excited population N: four operators, two for decay toward |0⟩ and two for excitation toward |1⟩, weighted by 1 − N and N. Its steady state has population N in |1⟩.",
        ],
        table: "summary",
      },
      {
        h: "Not unique",
        p: [
          "Different sets of Kraus operators can describe the same channel. Mixing the operators with a unitary matrix, K'_j = Σ_i U_ji K_i, gives another valid set that produces the same map. For example, phase damping can be written with the pair diag(1, √(1 − λ)) and diag(0, √λ), or with a mixture of the identity and Z, which is the same channel. This is the whole freedom: the article on Choi's theorem in the sources says that any two sets of Kraus operators for the same map are related by such a unitary matrix of numbers, once the shorter set is padded with zero operators. The check guide tests the phase-damping example. With λ = 0.36, the pair √0.9 I and √0.1 Z gives the same channel to 10⁻¹⁶, and a least-squares fit finds the matrix U with rows (0.9487, 0.3162) and (0.3162, −0.9487), which is unitary to 10⁻¹⁵.",
          "The smallest number of operators needed equals the rank of the Choi matrix, as the next guide shows. For the depolarizing channel at p = 0.3 that is 4, and for amplitude damping 2.",
        ],
      },
      {
        h: "Where operators come from",
        p: [
          "A Kraus form arises from a physical picture: the system interacts unitarily with an environment that starts in a known state, and then the environment is traced out. The operators are the matrix elements of the interaction in the environment’s basis. For amplitude damping, the environment is a mode that either absorbs a quantum of energy or does not. A decay corresponds to K1 and no decay to K0.",
        ],
        callout: "A channel is ρ → Σ K ρ K† with Σ K†K = I. The operators are not unique, and the minimum number equals the rank of the Choi matrix.",
      },
    ],
    tryIt: [
      { label: "Lab, Kraus and Choi tab: read the operators and the sum", href: "/quantum-channels-lab" },
      { label: "Quantum Noise Lab: Kraus operators", href: "/quantum-noise-lab#noise-channels-and-kraus-operators" },
    ],
    faq: [
      { q: "Why square roots of the chances?", a: "Because the operator appears twice in K ρ K†, once on each side, so its weight is squared." },
      { q: "Does a unital channel need only unitary Kraus operators?", a: "Not in general. Many unital channels are mixtures of unitaries, which is the case for all the Pauli channels here, but I do not claim it for every unital channel." },
      { q: "How many operators do I need for n qubits?", a: "At most 4ⁿ." },
    ],
    related: ["what-is-a-quantum-channel", "the-choi-matrix-and-complete-positivity", "amplitude-and-phase-damping"],
  },
  {
    slug: "the-choi-matrix-and-complete-positivity",
    title: "The Choi matrix and complete positivity",
    summary: "Apply the channel to half of an entangled pair and read off the result: the Choi matrix. It must have no negative eigenvalue, and the transpose map fails this test.",
    minutes: 9,
    sections: [
      {
        h: "Construction",
        p: [
          "The Choi matrix of a map E on a qubit is J = Σ_ij |i⟩⟨j| ⊗ E(|i⟩⟨j|), a 4 by 4 matrix. It is what comes out when E acts on the second half of the unnormalised entangled state |00⟩ + |11⟩. The lab computes it this way, by applying the map to the four matrix units and placing the outputs in blocks.",
          "The Choi–Jamiołkowski correspondence says that E is completely positive exactly when J has no negative eigenvalue. This is Choi's theorem, from his 1975 paper in Linear Algebra and its Applications. The article on the theorem and the short proof by Salgado, Sánchez-Gómez and Ferrero, both in the sources, state it in this form. The trace of J equals 2 for a trace-preserving qubit map, which the lab confirms for every channel.",
        ],
        formula: ["J = Σ_ij |i⟩⟨j| ⊗ E(|i⟩⟨j|),        E is completely positive ⇔ all eigenvalues of J are ≥ 0"],
      },
      {
        h: "The eigenvalues of the standard channels",
        p: [
          "The table gives the Choi eigenvalues of the lab’s channels. For the bit flip with p = 0.2 they are 1.6 and 0.4, and two zeros, so two Kraus operators suffice. The depolarizing channel with p = 0.3 has eigenvalues 1.55, 0.15, 0.15 and 0.15, so it needs four. They match a NumPy computation to the digits shown. The eigenvalue 1.6 is 2(1 − p) and 0.4 is 2p for the bit flip, as one would expect from the weights of the identity and X operators.",
        ],
        table: "choi",
      },
      {
        h: "A map that fails",
        p: [
          "The transpose, ρ → ρᵀ, sends every state to a valid state, because the transpose keeps the eigenvalues. It is positive and trace preserving. Its Choi matrix is the swap operator, with eigenvalues 1, 1, 1 and −1. The negative eigenvalue says that applying the transpose to half of an entangled pair would produce a non-state. This is the idea behind the partial transpose test for entanglement, covered in the Entanglement Measures Lab: the partial transpose of an entangled state can have a negative eigenvalue.",
          "So a physical map needs more than positivity. 'Completely' means the property survives in the presence of any extra system.",
        ],
      },
      {
        h: "Uses",
        list: [
          "Testing whether a map reconstructed from experimental data is physical. Noise in the data can produce a Choi matrix with small negative eigenvalues, which then has to be corrected.",
          "Counting Kraus operators: the number of non-zero eigenvalues.",
          "Comparing channels: the Choi matrix, normalised, is a state, so fidelity and trace distance of the Density Matrix Lab apply to it.",
        ],
        callout: "A trace-preserving map is a channel exactly when its Choi matrix has no negative eigenvalue. The transpose has eigenvalue −1 and is not a channel.",
      },
    ],
    tryIt: [
      { label: "Lab, Kraus and Choi tab: pick Transpose and read the eigenvalues", href: "/quantum-channels-lab" },
    ],
    faq: [
      { q: "Is the Choi matrix a state?", a: "Divided by 2 for a qubit it has trace 1, so it is a state of two qubits when the channel is trace preserving." },
      { q: "What does the swap have to do with the transpose?", a: "Applying the transpose to the matrix units places each at its mirror position, which builds the swap operator." },
      { q: "Does the test need Kraus operators?", a: "No. It works for any linear map given by its action on matrices." },
    ],
    related: ["kraus-operators-and-the-operator-sum", "what-is-a-quantum-channel", "channels-and-gate-errors"],
  },
  {
    slug: "the-bloch-ball-picture-of-a-channel",
    title: "The Bloch ball picture of a channel",
    summary: "A qubit channel acts on the Bloch vector as r → M r + t. It deforms the sphere into an ellipsoid. This guide reads the semi-axes and shifts for the standard channels and checks the average-fidelity formula two ways.",
    minutes: 9,
    sections: [
      {
        h: "An affine map",
        p: [
          "Every qubit state has a Bloch vector, and a linear map on states acts on it as r → M r + t, where M is a 3 by 3 matrix and t a shift. The lab finds M and t numerically by applying the channel to I/2, which gives t, and to the three Pauli directions, which give the columns of M. The image of the Bloch sphere is an ellipsoid centred at t, with semi-axes equal to the singular values of M.",
        ],
      },
      {
        h: "Reading the standard channels",
        list: [
          "Bit flip with p: the x axis is untouched and y and z shrink by 1 − 2p. At p = 0.2 the semi-axes are 1, 0.6, 0.6.",
          "Depolarizing with p: all three axes shrink by 1 − p, so the ball shrinks uniformly. At p = 0.3 they are 0.7, 0.7, 0.7.",
          "Phase damping with λ: x and y shrink by √(1 − λ), z is untouched. At λ = 0.36 the semi-axes are 1, 0.8, 0.8, so the ball is squeezed toward the z axis.",
          "Amplitude damping with γ: x and y shrink by √(1 − γ), z shrinks by 1 − γ, and the centre moves up by γ. At γ = 0.4 the semi-axes are 0.7746, 0.7746, 0.6 and the shift is 0.4 along z. The ball is squashed and pushed toward |0⟩.",
        ],
        table: "choi",
      },
      {
        h: "Unital or not",
        p: [
          "A channel is unital if it leaves the maximally mixed state alone, which in this picture means t = 0. The flip channels, depolarizing and phase damping are unital. Amplitude damping and its thermal version are not: their shift t is nonzero, because the environment has a preferred state, here the ground state, that it pulls toward.",
        ],
      },
      {
        h: "Average fidelity two ways",
        p: [
          "The average of the fidelity between an input pure state and its output, over all pure inputs, is 1/2 + Tr(M)/6 for a qubit, since the average of (1 + r·Mr)/2 over the sphere uses the average of r_i r_j equal to δ_ij/3. From the operators it is (Σ|Tr K|² + 2)/6. The lab computes both for seven channels and they agree to rounding error, about 10⁻¹⁶. For the bit flip at p = 0.2 both give 0.8667, for depolarizing at 0.3 both give 0.85 and for amplitude damping at 0.4 both give 0.8582. The first formula is my derivation. The second follows from the Horodecki relation in the sources, with the entanglement fidelity written as Σ|Tr K|²/4, and it is the qubit case of the formula Nielsen gives. Qiskit's average_gate_fidelity returns the same values, and a Monte Carlo average over two million random pure states agrees to within 10⁻⁴. Their agreement is a check on all of them.",
        ],
        formula: ["average fidelity = 1/2 + Tr(M)/6 = ( Σ_i |Tr K_i|² + 2 ) / 6"],
        table: "summary",
      },
      {
        h: "Limits of the picture",
        list: [
          "Not every affine map of the ball is a channel. The ellipsoid must satisfy complete positivity conditions, which the Choi test checks.",
          "The picture is for one qubit. For more qubits the map acts on a larger set of correlation parameters.",
          "The lab shows the image of a great circle in one plane. The full ellipsoid is the image of the whole sphere.",
        ],
        callout: "A qubit channel is r → M r + t. The sphere becomes an ellipsoid with semi-axes equal to the singular values of M. Unital channels have t = 0.",
      },
    ],
    tryIt: [
      { label: "Lab, Bloch ball tab: step through the planes for amplitude damping", href: "/quantum-channels-lab" },
      { label: "Bloch sphere: limits, mixed and entangled states", href: "/bloch-sphere#bloch-sphere-limits-mixed-and-entangled" },
    ],
    faq: [
      { q: "Why is the image of the sphere an ellipsoid?", a: "An affine map of a sphere is an ellipsoid, and the axes are the singular values of the linear part." },
      { q: "Can t be nonzero for a unital channel?", a: "No. Unital means I/2 maps to itself, which is t = 0." },
      { q: "What does a semi-axis of 1 mean?", a: "That direction passes through untouched, as the x axis does for the bit flip." },
    ],
    related: ["amplitude-and-phase-damping", "channels-and-gate-errors", "composing-channels-and-repeated-use"],
  },
  {
    slug: "amplitude-and-phase-damping",
    title: "Amplitude and phase damping",
    summary: "Two channels that model energy loss and dephasing. This guide gives their Bloch action, repeats them with checks against closed forms, and relates them to T1 and T2 under assumptions stated here.",
    minutes: 9,
    sections: [
      {
        h: "Amplitude damping",
        p: [
          "Amplitude damping with decay chance γ models a qubit that loses its excitation to the environment. The Bloch components x and y shrink by √(1 − γ), z moves toward +1 by the rule z → (1 − γ) z + γ. The lab checks that the matrix entries equal √0.6 = 0.7746 and 0.6 for γ = 0.4.",
          "Applied repeatedly, with γ = 0.1 to |+⟩, the exact solution is x = 0.9^(n/2) and z = 1 − 0.9^n after n steps. The table compares the channel applied n times with these closed forms for n up to 50, and they agree to four decimals in every row. A separate NumPy run, in the last guide, gives the same numbers at n = 1, 5 and 20.",
        ],
        table: "repeat",
      },
      {
        h: "Purity along the way",
        p: [
          "The purity column is not monotonic. The state starts pure on the equator and mixes as its coherence decays while the population is still near half, and then recovers as the state approaches |0⟩, which is pure. Writing u = 0.9ⁿ, the purity is (2 − u + u²)/2, which is lowest, exactly 0.875, when u = 1/2, between n = 6 and n = 7. The table's rows show 0.879 at n = 5, which is near that dip but not its bottom, and 0.997 at n = 50. Decay to the ground state ends in a pure state, which is a feature of non-unital channels that a depolarizing channel does not share.",
        ],
      },
      {
        h: "Phase damping",
        p: [
          "Phase damping with λ shrinks x and y by √(1 − λ) and leaves z alone. Populations stay, and only coherences go. At λ = 0.36 the factor is 0.8. A state on the equator gains entropy but its Z measurement statistics do not change.",
        ],
      },
      {
        h: "Relation to T1 and T2",
        p: [
          "If the decay is exponential in time t, as in the usual model, then 1 − γ = e^(−t/T1), so z relaxes with time constant T1. The transverse components shrink by √(1 − γ) from amplitude damping and by √(1 − λ) from phase damping, so their factor is √((1 − γ)(1 − λ)), and calling this e^(−t/T2) gives 1/T2 = 1/(2 T1) + 1/T_φ with the dephasing time T_φ defined through 1 − λ = e^(−2t/T_φ). The algebra above is my own. The same relation, written as Γ2 = Γ1/2 + Γφ for the rates, is equation 42 of the Krantz et al. review in the sources, which also says that T2 can never be larger than 2 T1. The existing Quantum Noise Lab and the later decoherence lab in this series cover the experiments.",
          "The thermal version in the lab has excited population N = 0.2. Its steady state has z = 1 − 2N = 0.6, and the lab’s iteration from several starting points converges to z = 0.6 for γ = 0.5.",
        ],
      },
      {
        h: "Assumptions",
        list: [
          "The model is Markovian: each step is independent of the history, which real environments often violate.",
          "The thermal channel uses a fixed N. A real qubit’s N depends on temperature and frequency, which I do not model.",
          "These are single-qubit channels. Correlated noise across qubits needs larger models.",
        ],
        callout: "Amplitude damping: z → (1 − γ) z + γ and x, y × √(1 − γ). Phase damping: x, y × √(1 − λ). With exponential decay, 1/T2 = 1/(2 T1) + 1/T_φ.",
      },
    ],
    tryIt: [
      { label: "Lab, Repeated use tab: amplitude damping from |+⟩, γ = 0.1", href: "/quantum-channels-lab" },
      { label: "Quantum Noise Lab: T1 energy relaxation", href: "/quantum-noise-lab#t1-energy-relaxation" },
      { label: "Quantum Noise Lab: T2 and dephasing", href: "/quantum-noise-lab#t2-and-dephasing" },
    ],
    faq: [
      { q: "Why does z move toward +1?", a: "In this convention |0⟩ is the ground state at the north pole. Other texts flip the sign." },
      { q: "Does phase damping lose energy?", a: "No. Populations are untouched. It only removes the phase information." },
      { q: "Is T2 always at most 2 T1?", a: "Under this model, yes, because 1/T_φ cannot be negative." },
    ],
    related: ["the-bloch-ball-picture-of-a-channel", "composing-channels-and-repeated-use", "kraus-operators-and-the-operator-sum"],
  },
  {
    slug: "composing-channels-and-repeated-use",
    title: "Composing channels and repeated use",
    summary: "Doing one channel after another is a channel, with the product of the Kraus operators. This guide gives composition rules for four families, an example where order matters, and where repeated use leads.",
    minutes: 8,
    sections: [
      {
        h: "Products of operators",
        p: [
          "If channel A has operators A_i and channel B has operators B_j, then A followed by B has the operators B_j A_i. The number multiplies. The lab’s composed depolarizing 0.2 then 0.3 has 16 operators, which is 4 × 4, even though it equals a single depolarizing channel that needs 4. Products are a valid set, but not a minimal one, and the Choi rank gives the minimum.",
          "The composition is again trace preserving and completely positive. The lab checks both for a composed depolarizing and amplitude-damping channel with 8 operators.",
        ],
      },
      {
        h: "Rules inside a family",
        list: [
          "Two bit flips with p1 and p2 compose to a bit flip with p = p1(1 − p2) + p2(1 − p1), since two flips cancel. For 0.1 and 0.25 that is 0.3.",
          "Two amplitude dampings compose to γ = 1 − (1 − γ1)(1 − γ2), the survival chances multiply. For 0.3 and 0.4 that is 0.58.",
          "Two phase dampings compose to λ = 1 − (1 − λ1)(1 − λ2). For 0.2 and 0.5 that is 0.6.",
          "Two depolarizing channels compose to p = 1 − (1 − p1)(1 − p2). For 0.2 and 0.3 that is 0.44.",
        ],
        p: [
          "The table checks each rule by comparing the Bloch map of the composition with that of the single channel. The largest difference in any entry is at the level of 10⁻¹⁶.",
        ],
        table: "compose",
      },
      {
        h: "Order matters",
        p: [
          "Channels do not commute in general. Take a bit flip with p = 0.3 and amplitude damping with γ = 0.5, and the input with Bloch vector (0.3, −0.4, 0.5). Bit flip first gives a final Bloch vector of (0.2121, −0.1131, 0.6), and amplitude damping first gives (0.2121, −0.1131, 0.3). Only z differs: z after the flip is 0.2, then damping moves it to 0.6, whereas damping first gives 0.75, which the flip then shrinks to 0.3. Amplitude damping and phase damping do commute, as the lab confirms with a difference of exactly 0 on the test state.",
          "For a noisy circuit this means the order of noise and gates cannot be rearranged freely when the noise is not of the kind that commutes with the gate.",
        ],
      },
      {
        h: "Repeated use",
        list: [
          "Unital contractions shrink the Bloch vector to the centre, as depolarizing does. After n steps with p = 0.3 the length is 0.7ⁿ times the start.",
          "Amplitude damping goes to the north pole, and thermal damping to the point z = 1 − 2N.",
          "The fixed point solves r = M r + t, which the lab computes and compares with iteration for every channel with a unique one.",
        ],
        callout: "Composition multiplies Kraus operators. Within a family it adds up simply, such as γ = 1 − (1 − γ1)(1 − γ2). Order matters in general.",
      },
    ],
    tryIt: [
      { label: "Lab, Composition tab: bit flip then amplitude damping, then swap the order", href: "/quantum-channels-lab" },
      { label: "Lab, Repeated use tab: thermal damping from several start states", href: "/quantum-channels-lab" },
    ],
    faq: [
      { q: "Why do the Kraus operators multiply?", a: "Each branch of the first channel feeds each branch of the second, so every pair of operators appears." },
      { q: "Do two noise sources add?", a: "Not as probabilities in general. For small noise the errors roughly add, but exactly they compose by the rules above." },
      { q: "Can composition ever restore a state?", a: "Not by composing noisy channels. Recovery needs error correction, which adds a different kind of step." },
    ],
    related: ["the-bloch-ball-picture-of-a-channel", "amplitude-and-phase-damping", "channels-and-gate-errors"],
  },
  {
    slug: "channels-and-gate-errors",
    title: "Channels and gate errors",
    summary: "A noisy gate is a channel. This guide connects average fidelity, entanglement fidelity and error rates, and says what the numbers do and do not predict about circuits.",
    minutes: 8,
    sections: [
      {
        h: "Error as a channel",
        p: [
          "If a gate should apply U but applies a noisy version, the error can be written as a channel, the noisy map composed with the inverse of U. Its distance from the identity channel measures the error. The simplest measure is the average fidelity with the identity, 1/2 + Tr(M)/6 for a qubit, which the previous guide verified two ways. The error rate is one minus that.",
          "For depolarizing noise with parameter p the average fidelity is 1 − p/2, so 0.85 at p = 0.3, and the error is p/2. For a bit flip it is 1 − 2p/3, so 0.8667 at p = 0.2, an error of 0.1333. For phase damping with λ = 0.36 the average fidelity is 0.9333, an error of 0.0667.",
        ],
        table: "summary",
      },
      {
        h: "Entanglement fidelity",
        p: [
          "The entanglement fidelity, the fidelity of the Choi state with the maximally entangled state, is Σ|Tr K_i|²/4 for a qubit. The two fidelities are related by F_avg = (2 F_e + 1)/3 for a qubit. This follows from the two formulas, since (Σ|Tr K|² + 2)/6 equals (2 · Σ|Tr K|²/4 + 1)/3. The general relation for dimension d is F_avg = (d F_e + 1)/(d + 1). It is the formula in the abstract of the Horodecki paper in the sources, written there for teleportation, and Qiskit's documentation gives the same formula for its average_gate_fidelity function. The Python check confirms the qubit case for all seven channels.",
          "Reports of gate fidelity should say which one is meant. The error of the entanglement fidelity is larger by a factor of 3/2 for a qubit than the error of the average fidelity.",
        ],
      },
      {
        h: "What the number does not tell you",
        list: [
          "It averages over all inputs. A channel can be much worse on some states than on average.",
          "It does not say whether the error is a coherent rotation or random noise. Coherent errors can add up faster over a circuit, since they are amplitudes rather than probabilities. The check guide simulates this: a 0.02 radian over-rotation about X and a depolarizing channel with the same single-gate error, 6.7 × 10⁻⁵, end up with errors of 0.47 and 0.0066 after 100 repetitions.",
          "It does not include correlations between qubits or time-dependent noise.",
          "Worst-case error measures exist, such as the diamond norm, which I do not compute here.",
        ],
      },
      {
        h: "A back-of-envelope use",
        p: [
          "For a circuit with G gates, each with an error ε, the chance that no error occurred is roughly (1 − ε)^G when errors are independent and random. With ε = 0.001 and G = 1,000 that is about 0.37, this page’s arithmetic. It is a rough guide, since it ignores that some errors do not affect the final answer and that others compound.",
        ],
        callout: "A noisy gate is a channel. Average fidelity is 1/2 + Tr(M)/6, and F_avg = (2 F_e + 1)/3 for a qubit. A single number hides coherent errors and worst-case behaviour.",
      },
    ],
    tryIt: [
      { label: "Lab, Bloch ball tab: read the average fidelity of each channel", href: "/quantum-channels-lab" },
      { label: "Dictionary: Gate fidelity", href: "/dictionary/gate-fidelity" },
      { label: "Quantum Noise Lab: gate errors and the depolarizing model", href: "/quantum-noise-lab#gate-errors-and-the-depolarizing-model" },
    ],
    faq: [
      { q: "Why is average fidelity above the entanglement fidelity?", a: "Because F_avg = (2 F_e + 1)/3 adds a positive offset. They agree at 1." },
      { q: "Is 99.9% a good gate?", a: "It is an error of 1 in 1,000. Whether it is good enough depends on the circuit length and the error correction used." },
      { q: "Does randomized benchmarking give this?", a: "It gives an average error rate for a set of gates, from how the observed fidelity decays, which is what the abstract of Magesan, Gambetta and Emerson in the sources says. The Randomized Benchmarking Lab covers it." },
    ],
    related: ["the-bloch-ball-picture-of-a-channel", "composing-channels-and-repeated-use", "run-a-channel-calculation-in-code"],
  },
  {
    slug: "run-a-channel-calculation-in-code",
    title: "Run a channel calculation in code",
    summary: "A NumPy program builds Kraus operators, applies them, computes the Bloch map, the Choi matrix, the average fidelity and the repeated amplitude damping of |+⟩. The numbers match the lab.",
    minutes: 8,
    sections: [
      {
        h: "The program",
        p: [
          "The program defines amplitude damping and depolarizing as lists of Kraus operators, applies a channel as Σ K ρ K†, finds the Bloch map by applying the channel to the maximally mixed state and the three Pauli directions, builds the Choi matrix from the matrix units, and iterates amplitude damping on |+⟩. It needs NumPy.",
        ],
        code: [{ title: "channels_demo.py", code: DEMO, note: "Needs NumPy. Runs in well under a second." }],
        callout: "This script was run before publishing. Output: amplitude damping 0.4 has Choi eigenvalues 1.6, 0.4, 0, 0, semi-axes 0.7746, 0.7746, 0.6, shift (0, 0, 0.4) and average fidelity 0.8582; depolarizing 0.3 has eigenvalues 1.55, 0.15, 0.15, 0.15, semi-axes 0.7, 0.7, 0.7 and average fidelity 0.85; the transpose has Choi eigenvalues −1, 1, 1, 1; and repeated amplitude damping gives Bloch vectors (0.9487, 0, 0.1), (0.7684, 0, 0.4095) and (0.3487, 0, 0.8784) after 1, 5 and 20 applications, equal to the closed forms. All agree with the lab.",
      },
      {
        h: "Reading the output",
        list: [
          "The Choi eigenvalues sum to 2 and the number of non-zero ones is the minimal Kraus count.",
          "The semi-axes are the singular values of M, and the average fidelity is 1/2 + Tr(M)/6.",
          "The transpose has a negative Choi eigenvalue, which is why it is not a channel.",
          "The closed forms 0.9^(n/2) and 1 − 0.9^n reproduce the iteration.",
        ],
      },
      {
        h: "Things to try",
        list: [
          "Add phase damping and thermal damping, and compare with the lab’s table.",
          "Compose two channels by multiplying Kraus operators and check that the result is trace preserving.",
          "Find the fixed point of thermal damping by solving r = M r + t, and compare with the iteration.",
          "Replace the trace-preserving test by checking Σ K†K against the identity with a deliberately wrong operator, and see which test fails.",
        ],
        p: [
          "The Choi construction in the script uses block placement, with the output of E(|i⟩⟨j|) in block (i, j). If you change the order of the tensor factors, the eigenvalues stay the same but the matrix looks different.",
        ],
        callout: "A short NumPy program reproduces the lab’s Bloch maps, Choi eigenvalues, average fidelities and repeated damping.",
      },
    ],
    tryIt: [
      { label: "Lab: compare with the Kraus and Choi tab", href: "/quantum-channels-lab" },
      { label: "Guide: The Choi matrix and complete positivity", href: "/quantum-channels-lab#the-choi-matrix-and-complete-positivity" },
    ],
    faq: [
      { q: "Why build the Bloch map from I/2?", a: "A map r → M r + t sends the centre to t, so the output for I/2 is the shift. The three Pauli directions then give the columns of M after subtracting it." },
      { q: "Does the code work for more qubits?", a: "The Kraus form does, with larger matrices. The Bloch map and the average fidelity formula here are for one qubit." },
      { q: "Is this simulating hardware?", a: "No. It applies exact maps to density matrices." },
    ],
    related: ["the-choi-matrix-and-complete-positivity", "channels-and-gate-errors", "kraus-operators-and-the-operator-sum"],
  },
  {
    slug: "check-the-channels-lab",
    title: "Checking every number against an independent script",
    summary: "Two scripts, one that runs the lab's own engine and one that rebuilds every table with NumPy and Qiskit, what they agreed on, one sentence that was wrong, and two claims that were turned into tests.",
    minutes: 10,
    sections: [
      {
        h: "Why check, and how",
        p: [
          "Every number in this lab comes from a short TypeScript engine running in your browser. A Kraus operator placed in the wrong corner, a Choi block written transposed or a Bloch component read with the wrong sign would not crash anything. It would simply print a wrong table, and the text around it would repeat the error. So on 17 December 2026 I ran two scripts. The first, check_lab.mjs, compiles the lab's own engine with the TypeScript compiler, runs every channel the tables use, prints the results and saves them to a file called lab.json. The second, check_python.py, reads that file and rebuilds each number another way.",
          "The second script shares as little as possible with the first. It writes its own Kraus operators in NumPy. It does not build a Bloch matrix by applying the channel to four states, as the engine does. It asks Qiskit for the Pauli transfer matrix of the channel, whose lower-right three by three block is M and whose first column below the top is the shift t. It takes the Choi matrix from Qiskit's Choi class, which orders the tensor factors differently from the lab, so only the eigenvalues can be compared, and that is all the lab claims. Average fidelity comes from Qiskit's average_gate_fidelity, entanglement fidelity from process_fidelity, and as a third route the script averages the fidelity directly over two million random pure states.",
        ],
        list: [
          "Bloch matrices and shifts: all seven channels agree to 6 × 10⁻¹⁷.",
          "Choi eigenvalues: all eight maps, the transpose included, agree to 4 × 10⁻¹⁶. The transpose's Choi matrix is exactly the swap operator.",
          "Semi-axes: the singular values of M agree to 6 × 10⁻¹⁷.",
          "Average fidelity: the Bloch formula, the Kraus formula and Qiskit agree to 10⁻¹⁶ for all seven channels.",
          "Average and entanglement fidelity: F_avg = (2 F_e + 1)/3 holds exactly, and F_e = Σ|Tr K|²/4 to 10⁻¹⁶.",
          "Repeated damping, composition and the order example: exact agreement, or 2 × 10⁻¹⁶ at worst.",
        ],
      },
      {
        h: "The tables, cell by cell",
        p: [
          "The summary table's diagonals, shifts and fidelities came out the same in both scripts for every channel. The flip channels each have one axis untouched and two shrunk to 0.6, depolarizing at 0.3 shrinks all three to 0.7, amplitude damping at 0.4 gives 0.7746, 0.7746 and 0.6 with a shift of 0.4, phase damping at 0.36 gives 0.8, 0.8 and 1, and thermal damping at γ = 0.5 with N = 0.2 gives 0.7071, 0.7071 and 0.5 with a shift of 0.3. Qiskit also confirmed that every one of the seven is completely positive and trace preserving, and that exactly the five the table marks as unital are unital.",
          "The Choi table's eigenvalues match too, and they say something the guides had not spelled out. Phase damping at λ = 0.36 has eigenvalues 1.8 and 0.2, so like the flips it needs only two Kraus operators. Thermal damping has four non-zero eigenvalues, 1.4728, 0.4, 0.1 and 0.0272, so its four operators cannot be reduced. The composed depolarizing channel, built with 16 operators, has a Choi matrix of rank 4, which is the gap between a valid set and a minimal one that the composition guide describes.",
          "The repeated-damping table was rebuilt by applying the two operators n times to the density matrix of |+⟩ in NumPy. Every Bloch component and every purity matches the engine exactly, and both match the closed forms x = 0.9^(n/2) and z = 1 − 0.9^n. The composition table was rebuilt by comparing superoperators, the 4 by 4 matrices Qiskit uses for a channel, rather than Bloch maps. The largest difference between a composed pair and the single channel from the rule is 2.2 × 10⁻¹⁶, again rounding error.",
        ],
      },
      {
        h: "The sentence that was wrong",
        p: [
          "The guide on amplitude and phase damping said that the purity of |+⟩ under repeated damping goes 'down to 0.879 at n = 5' and then rises. The number 0.879 is correct, it is the table's entry at n = 5, but the sentence read as if that were the lowest point. It is not. The table only samples n = 0, 1, 2, 5, 10, 20 and 50.",
          "The exact answer takes one line. With u = 0.9ⁿ the Bloch vector has x² = u and z = 1 − u, and the purity of a qubit is (1 + x² + y² + z²)/2, so it equals (2 − u + u²)/2. That is smallest when u = 1/2, where it is exactly 0.875, and u = 1/2 falls at n = log(0.5)/log(0.9) ≈ 6.58. At whole steps the purity is 0.8791 at n = 5, 0.8755 at n = 6 and 0.8752 at n = 7, then 0.8774 at n = 8. The Python script prints all of these. The guide now gives the formula and the true minimum, and says that the table's 0.879 is near the dip but not its bottom.",
        ],
        callout: "No table changed. The fix is to one sentence, which now says what the numbers show.",
      },
      {
        h: "Two claims turned into tests",
        p: [
          "Earlier versions of these guides made two statements without showing them. One was that different Kraus sets for the same channel are related by a unitary matrix. The script now tests the example the guide gives. Phase damping with λ = 0.36 can be written with diag(1, 0.8) and diag(0, 0.6), or as a mixture of doing nothing and applying Z, with operators √0.9 I and √0.1 Z, since 1 − 2 × 0.1 = 0.8. The two superoperators differ by 1.1 × 10⁻¹⁶. Solving for the matrix that turns the first pair into the second gives rows (0.9487, 0.3162) and (0.3162, −0.9487), and that matrix times its adjoint differs from the identity by 9 × 10⁻¹⁶. So the example obeys the general theorem, which the article on Choi's theorem in the sources states.",
          "The other was that coherent errors grow faster than random ones over a circuit. The script compares a rotation by 0.02 radians about X with a depolarizing channel chosen to have the same average error for one gate, 6.7 × 10⁻⁵. After 10 repetitions the rotation's error is 0.0066 and the depolarizing channel's is 0.00067, ten times smaller. After 50 they are 0.153 and 0.0033, and after 100 they are 0.472 and 0.0066. The rotation's angles add, so its error grows roughly as the square of the number of gates, while the random error grows roughly in proportion to it. Two gates with the same average fidelity can therefore behave very differently in a long circuit, which is the point the gate-error guide makes.",
        ],
      },
      {
        h: "A note on the Monte Carlo check",
        p: [
          "The Monte Carlo average draws two million random pure states and averages the fidelity between each and its output. It agrees with the exact average fidelity to within 10⁻⁴ for every channel. The phase-flip and phase-damping values sit about two and a half standard errors from the exact ones. That is not a disagreement. All seven channels are averaged over the same random states, and those two channels depend only on the z component of the state, so one small excess of states near the poles shifts both together. The exact routes, the two formulas and Qiskit, agree to 10⁻¹⁶, so the Monte Carlo is a sanity check on the meaning of the formula, not the test that decides it.",
        ],
      },
      {
        h: "Run it yourself",
        p: [
          "Save the first script as check_lab.mjs in the root of a copy of the site's code, where the TypeScript compiler is installed, and run it with Node. It prints the lines shown and writes lab.json. Then run the second script with Python, giving it that file. It needs NumPy, SciPy and Qiskit and takes under a minute, most of it the Monte Carlo average.",
        ],
        code: [
          { title: "check_lab.mjs", code: CHECK_LAB },
          { title: "Output of check_lab.mjs, 17 December 2026", code: CHECK_LAB_OUT },
          { title: "check_python.py", code: CHECK_PY },
          { title: "Output of check_python.py, 17 December 2026", code: CHECK_PY_OUT, note: "The WORST line lists the largest difference found in each comparison. Qiskit's Choi eigenvalues can print as −0. where the exact value is zero; that is rounding." },
        ],
        callout: "Two independent routes agree on every table to rounding error. One sentence about purity was corrected, and two statements that had been given without evidence are now tested.",
      },
    ],
    tryIt: [
      { label: "Lab, Kraus and Choi tab: compare the eigenvalues with the check", href: "/quantum-channels-lab" },
      { label: "Guide: Run a channel calculation in code", href: "/quantum-channels-lab#run-a-channel-calculation-in-code" },
    ],
    faq: [
      { q: "Why use the Pauli transfer matrix instead of rebuilding the Bloch map the same way?", a: "Because a shared method could share a mistake. The Pauli transfer matrix comes from Qiskit's own conversion of the Kraus operators, so agreement means two different calculations found the same map." },
      { q: "Why compare only the Choi eigenvalues?", a: "Qiskit orders the two tensor factors the other way round from the lab, so the matrices look different. The eigenvalues do not depend on that order, and they are what the lab uses." },
      { q: "Was any number in the tables wrong?", a: "No. One sentence implied a minimum that is not one, and it was rewritten." },
      { q: "Do I need Qiskit to check the lab?", a: "For this script, yes. The short NumPy program in the previous guide reproduces the main numbers without it." },
    ],
    related: ["run-a-channel-calculation-in-code", "amplitude-and-phase-damping", "what-the-sources-say-about-channels"],
  },
  {
    slug: "what-the-sources-say-about-channels",
    title: "What the sources say",
    summary: "Seven sources I opened for this lab, what each one says, how it connects to a number on the page, and what I did not open.",
    minutes: 8,
    sections: [
      {
        h: "How this list was made",
        p: [
          "Every source below was opened on 17 December 2026, and each summary stays within what I read there: an abstract, a theorem statement, a documentation entry or a numbered section. Where a source only cites an older work, I say so and do not describe the older work beyond the citation. The links in the sources list at the foot of the page go to the same pages.",
        ],
      },
      {
        h: "Complete positivity and the Choi matrix",
        p: [
          "The article on Choi's theorem states the result the whole lab leans on: for a linear map between matrix algebras, being completely positive is equivalent to its Choi matrix being positive semidefinite. It cites the original, M.-D. Choi, 'Completely positive linear maps on complex matrices', Linear Algebra and its Applications 10, pages 285 to 290, 1975. I did not open that paper. The same article says that Kraus operators need not be unique and that two sets for the same map are related by a unitary matrix of numbers, which is the freedom the Kraus guide describes and the check guide tests on phase damping.",
          "The short paper by Salgado, Sánchez-Gómez and Ferrero gives a direct proof. Its Theorem III.1 builds a matrix from the map's action on the matrix units E_ij, exactly as the lab builds J, and says the map is completely positive if and only if that matrix is positive semidefinite. In the lab this is the Completely positive column of the Choi table, and it is why the transpose, with eigenvalue −1, is marked no.",
        ],
      },
      {
        h: "Average fidelity and entanglement fidelity",
        p: [
          "The Horodecki paper is about teleportation, but its main formula is the one this lab needs. Its abstract relates the best fidelity f of a teleportation scheme to the best singlet fraction F, the overlap with a maximally entangled state, by f = (F d + 1)/(d + 1) in dimension d. The paper reaches this through the correspondence between channels and bipartite states, which is the Choi correspondence again. Read for a channel, f is the average fidelity and F the entanglement fidelity, and with d = 2 the formula is F_avg = (2 F_e + 1)/3, the relation the gate-error guide uses.",
          "Nielsen's paper gives a simple formula for the average fidelity of an operation on a qudit compared with a unitary gate, generalising a qubit formula, and a simpler proof of the Horodecki relation. The formula (Σ|Tr K|² + 2)/6 on this page is the qubit case of that relation combined with F_e = Σ|Tr K|²/4.",
          "Qiskit's documentation for average_gate_fidelity gives the same relation, (d F_pro + 1)/(d + 1), with the process fidelity defined from the normalised Choi matrices. That is the function the independent check calls, and for all seven channels it returns the lab's values to 10⁻¹⁶.",
        ],
      },
      {
        h: "Randomized benchmarking",
        p: [
          "The paper by Magesan, Gambetta and Emerson presents a randomized benchmarking protocol and proves that it gives an efficient and reliable estimate of an average error rate for a set of gates, from models of how the observed fidelity decays, even when the errors depend on time and on which gate is applied. That is why the gate-error guide connects benchmarking to average fidelity, and why a single benchmarking number shares the limits of the average: it says nothing about worst-case inputs or about whether the error is coherent.",
        ],
      },
      {
        h: "T1, T2 and dephasing",
        p: [
          "The review by Krantz and co-authors, in section III.B, gives the transverse relaxation rate as Γ2 = 1/T2 = Γ1/2 + Γφ, its equation 42, in the Bloch–Redfield model, and in section III.B.3 says that T2 can never be larger than 2 T1, the limit reached when there is no pure dephasing. The damping guide derives the same relation from the two Kraus channels by writing 1 − γ = e^(−t/T1) and 1 − λ = e^(−2t/T_φ), so the review and the algebra agree. The review is about superconducting qubits, but the relation itself only uses the decay model.",
        ],
      },
      {
        h: "What I did not open",
        list: [
          "Choi's 1975 paper and Kraus's 1983 book, the original sources for the Choi test and the operator-sum form. They are cited through the article and the paper above.",
          "Textbook chapters on quantum operations and the free lecture notes that earlier versions of this page named. I could not open the lecture notes from their official page this time, so they are no longer listed.",
          "Work on the diamond norm and other worst-case error measures, which the gate-error guide mentions and does not compute.",
          "The full text of the papers. The summaries stay within the abstracts and the sections named.",
        ],
        callout: "The Choi test, the Kraus freedom, the fidelity relation, the benchmarking connection and the T2 bound each come from a source opened for this page, and each is also checked numerically where the lab can check it.",
      },
    ],
    tryIt: [
      { label: "Lab, Kraus and Choi tab: the transpose and its −1", href: "/quantum-channels-lab" },
      { label: "Guide: Channels and gate errors", href: "/quantum-channels-lab#channels-and-gate-errors" },
    ],
    faq: [
      { q: "Which source should I read first?", a: "The article on Choi's theorem for the central result, then Nielsen's short paper for the fidelity formulas." },
      { q: "Is a Wikipedia article a good source here?", a: "For the statement of a well-known theorem and the citation of the original, yes. It is listed with that limit, and the Salgado et al. paper gives the same statement with a proof." },
      { q: "Why did the lecture notes disappear from the list?", a: "Because the rule for this page is to list only what I opened, and I could not reach their official page." },
    ],
    related: ["the-choi-matrix-and-complete-positivity", "channels-and-gate-errors", "check-the-channels-lab"],
  },
];
