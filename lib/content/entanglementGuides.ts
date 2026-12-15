import type { Reference } from "@/lib/content/gatesGuide";

export const ENTMEAS_REVIEWED = "15 December 2026";

export type ESection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  code?: { title: string; code: string; note?: string }[];
  table?: "family" | "pure" | "ppt" | "noise";
};

export type EntGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: ESection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: Reference[] = [
  { label: "W. K. Wootters, “Entanglement of Formation of an Arbitrary State of Two Qubits”, arXiv:quant-ph/9709029 (1997)", url: "https://ar5iv.labs.arxiv.org/html/quant-ph/9709029", note: "Used for the spin-flipped state ρ̃ = (σy ⊗ σy) ρ* (σy ⊗ σy), the concurrence C = max(0, λ1 − λ2 − λ3 − λ4) with the λi the square roots of the eigenvalues of ρρ̃ in decreasing order, equivalently the eigenvalues of √(√ρ ρ̃ √ρ), the definition of the entanglement of formation as a minimum over decompositions, the formula E = ℰ(C) through the binary entropy of (1 + √(1 − C²))/2, and the pure-state concurrence |⟨ψ|ψ̃⟩|. The paper proves the formula for every two-qubit state." },
  { label: "S. Hill and W. K. Wootters, “Entanglement of a Pair of Quantum Bits”, arXiv:quant-ph/9703041 (1997)", url: "https://ar5iv.labs.arxiv.org/html/quant-ph/9703041", note: "Used for the earlier form of the result: an exact formula for the entanglement of formation of two-qubit states with at most two nonzero eigenvalues, with evidence that it holds for all states." },
  { label: "A. Peres, “Separability Criterion for Density Matrices”, arXiv:quant-ph/9604005 (1996)", url: "https://ar5iv.labs.arxiv.org/html/quant-ph/9604005", note: "Used for the necessary condition for separability that the partially transposed matrix has no negative eigenvalue, and for its worked example: a singlet mixed with white noise, with singlet weight x, has lowest partial-transpose eigenvalue (1 − 3x)/4 and is inseparable for x above 1/3, while Bell's inequality holds for x below 1/√2." },
  { label: "M. Horodecki, P. Horodecki and R. Horodecki, “Separability of mixed states: necessary and sufficient conditions”, arXiv:quant-ph/9605038 (1996)", url: "https://ar5iv.labs.arxiv.org/html/quant-ph/9605038", note: "Used for the result that for a pair of qubits, and for a qubit with a three-level system, a state is separable if and only if its partial transpose is positive, that this is not sufficient in general, and that positive but not completely positive maps are what detect inseparability." },
  { label: "R. Horodecki, M. Horodecki and P. Horodecki, “Teleportation, Bell's inequalities and inseparability”, arXiv:quant-ph/9606027 (submitted 25 June 1996)", url: "https://arxiv.org/pdf/quant-ph/9606027", note: "Used for the correlation matrix t_nm = Tr(ρ σn ⊗ σm), the quantity M(ρ) as the sum of the two largest eigenvalues of TᵀT, the largest CHSH value Bmax = 2√M(ρ), so that a violation requires M(ρ) above 1, and the statement that some inseparable states do not violate the CHSH inequality. The criterion itself is credited there to the same authors in Physics Letters A 200, 340 (1995)." },
  { label: "G. Vidal and R. F. Werner, “A computable measure of entanglement”, arXiv:quant-ph/0102117 (2001)", url: "https://ar5iv.labs.arxiv.org/html/quant-ph/0102117", note: "Used for the negativity N = (‖ρ^TA‖₁ − 1)/2, equal to the absolute sum of the negative eigenvalues of the partial transpose, the log-negativity log₂‖ρ^TA‖₁, the proof that the negativity is an entanglement monotone that does not increase under local operations and classical communication, and the point that it can be computed with standard linear algebra." },
  { label: "R. F. Werner, “Quantum states with Einstein-Podolsky-Rosen correlations admitting a hidden-variable model”, Physical Review A 40, 4277 (1989)", url: "https://doi.org/10.1103/PhysRevA.40.4277", note: "Used for the definition of classically correlated states as those approximable by mixtures of product states, the result that these admit a hidden-variable model and satisfy all generalized Bell inequalities, and the explicit example showing that the converse is false." },
  { label: "C. H. Bennett, H. J. Bernstein, S. Popescu and B. Schumacher, “Concentrating Partial Entanglement by Local Operations”, arXiv:quant-ph/9511030 (1995)", url: "https://ar5iv.labs.arxiv.org/html/quant-ph/9511030", note: "Used for the entanglement of a pure state as the von Neumann entropy of either reduced state, equal to the Shannon entropy of the squared Schmidt coefficients, and for concentration: many partly entangled pairs can be turned into fewer maximally entangled ones by local operations, with a yield of about n times that entropy for n pairs, and any pure state can be made from singlets with classical communication." },
  { label: "M. Horodecki, P. Horodecki and R. Horodecki, “Mixed-state entanglement and distillation: is there a ‘bound’ entanglement in nature?”, arXiv:quant-ph/9801069 (1998)", url: "https://ar5iv.labs.arxiv.org/html/quant-ph/9801069", note: "Used for the result that a distillable state must violate the partial transpose criterion, that inseparable states with a positive partial transpose exist for two three-level systems and cannot be distilled, and that every inseparable two-qubit state can be distilled." },
  { label: "T. Yu and J. H. Eberly, “Finite-Time Disentanglement via Spontaneous Emission”, arXiv:quant-ph/0404161 (2004)", url: "https://ar5iv.labs.arxiv.org/html/quant-ph/0404161", note: "Used for the result that two entangled qubits, each decaying by spontaneous emission into its own vacuum, can become completely disentangled in a finite time, while the decoherence of each qubit alone takes an infinite time." },
  { label: "T. Yu and J. H. Eberly, “Sudden Death of Entanglement”, arXiv:0910.1396 (submitted 8 October 2009), Science, DOI 10.1126/science.1167343", url: "https://arxiv.org/abs/0910.1396", note: "Used for the name of the effect: early-stage disentanglement or, more often, entanglement sudden death." },
  { label: "R. Horodecki, P. Horodecki, M. Horodecki and K. Horodecki, “Quantum entanglement”, arXiv:quant-ph/0702225 (submitted 26 February 2007), Reviews of Modern Physics 81, 865", url: "https://arxiv.org/abs/quant-ph/0702225", note: "A review of entanglement theory, listed for further reading. Only its abstract was read for this page, so no specific statement here rests on it." },
];

const CHECK1 = `# c1: independent check of the lab's numbers with Qiskit quantum_info and NumPy.
import numpy as np, qiskit
from qiskit.quantum_info import DensityMatrix, Statevector, concurrence, entanglement_of_formation, negativity, partial_trace, entropy
s=1/np.sqrt(2)
bell=[np.array(v,dtype=complex) for v in ([s,0,0,s],[s,0,0,-s],[0,s,s,0],[0,s,-s,0])]
P=lambda v: np.outer(v,v.conj())
I4=np.eye(4)/4
def schmidt(t): return P(np.array([np.cos(t),0,0,np.sin(t)],dtype=complex))
def fam(f,x):
    if f=="werner": return x*P(bell[0])+(1-x)*I4
    if f=="mixed00": return x*P(bell[0])+(1-x)*P(np.array([1,0,0,0],dtype=complex))
    return x*schmidt(np.pi/6)+(1-x)*I4
X=np.array([[0,1],[1,0]]);Y=np.array([[0,-1j],[1j,0]]);Z=np.diag([1,-1])
def chsh(r):
    T=np.array([[np.trace(r@np.kron(a,b)).real for b in (X,Y,Z)] for a in (X,Y,Z)])
    u=np.sort(np.linalg.eigvalsh(T.T@T))[::-1]; return 2*np.sqrt(u[0]+u[1])
def pt(r): return r.reshape(2,2,2,2).transpose(0,3,2,1).reshape(4,4)
f=lambda x: "0" if abs(x)<5e-10 else f"{x:.4f}"
print("Qiskit",qiskit.__version__)
print("Family: state, C, EoF, N (Qiskit negativity), CHSH")
for fm,x in [("werner",1),("werner",0.8),("werner",0.5),("werner",1/3),("mixed00",0.5),("mixed00",0.9),("noisySchmidt",0.7),("noisySchmidt",0.4)]:
    r=DensityMatrix(fam(fm,x)); print(fm,f"{x:.4f}",f(concurrence(r)),f(entanglement_of_formation(r)),f(negativity(r,[1])),f(chsh(r.data)))
print("Pure: deg, entropy of reduced state, C, N, CHSH")
for d in [10,20,30,45,60]:
    t=np.radians(d); sv=Statevector(np.array([np.cos(t),0,0,np.sin(t)])); r=DensityMatrix(sv)
    print(d,f(entropy(partial_trace(r,[0]),base=2)),f(concurrence(sv)),f(negativity(r,[1])),f(chsh(r.data)))
print("Bell diagonal: weights, PT eigenvalues ascending, C, N, CHSH")
for w in [[1,0,0,0],[.7,.1,.1,.1],[.5,.5,0,0],[.4,.2,.2,.2]]:
    r=sum(wi*P(b) for wi,b in zip(w,bell)); e=np.sort(np.linalg.eigvalsh(pt(r)))
    print("/".join(map(str,w)),",".join(f(x) for x in e),f(concurrence(DensityMatrix(r))),f(negativity(DensityMatrix(r),[1])),f(chsh(r)))
print("Werner closed forms (3p-1)/2, (3p-1)/4, 2*sqrt(2)*p at p=0.8:",(3*.8-1)/2,(3*.8-1)/4,2*np.sqrt(2)*.8)
print("Bell+|00> closed form 2*sqrt(1+p^2) at p=0.5, 0.9:",f(2*np.sqrt(1.25)),f(2*np.sqrt(1.81)))`;

const CHECK2 = `# c2: 20,000 random two-qubit mixed states (rank 1 to 4, Ginibre construction, seed 7).
import numpy as np
from qiskit.quantum_info import DensityMatrix, concurrence, negativity
rng=np.random.default_rng(7)
def pt(r): return r.reshape(2,2,2,2).transpose(0,3,2,1).reshape(4,4)
n=20000; agree=0; maxneg=0; ent=0; Nmax_given_C=[]; viol=0; bound=0; lognok=0
X=np.array([[0,1],[1,0]]);Y=np.array([[0,-1j],[1j,0]]);Z=np.diag([1,-1])
def chsh(r):
    T=np.array([[np.trace(r@np.kron(a,b)).real for b in (X,Y,Z)] for a in (X,Y,Z)])
    u=np.sort(np.linalg.eigvalsh(T.T@T))[::-1]; return 2*np.sqrt(u[0]+u[1])
ratio=[]; entnotviol=0; maxchsh=0
for i in range(n):
    k=rng.integers(1,5); G=rng.normal(size=(4,k))+1j*rng.normal(size=(4,k)); r=G@G.conj().T; r/=np.trace(r).real
    e=np.linalg.eigvalsh(pt(r)); negs=(e<-1e-12).sum(); maxneg=max(maxneg,negs)
    C=concurrence(DensityMatrix(r)); N=-e[e<0].sum()
    if (negs>0)==(C>1e-9): agree+=1
    if C>1e-9:
        ent+=1; ratio.append(2*N/C)
        b=chsh(r)
        if b<=2: entnotviol+=1
    b=chsh(r); maxchsh=max(maxchsh,b)
    if b>2+1e-12 and C<=1e-9: viol+=1
    qn=negativity(DensityMatrix(r),[1])
    if abs(qn-N)>1e-9: lognok+=1
print("states",n,"entangled (C>0)",ent)
print("PT has a negative eigenvalue exactly when C>0:",agree,"of",n)
print("largest number of negative PT eigenvalues seen:",maxneg)
print("ratio 2N/C over entangled states: min %.4f max %.4f"%(min(ratio),max(ratio)))
print("states with CHSH>2 but C=0:",viol)
print("entangled states with largest CHSH <= 2:",entnotviol,"of",ent)
print("largest CHSH value over all states: %.4f (2*sqrt(2)=%.4f)"%(maxchsh,2*np.sqrt(2)))
print("Qiskit negativity differs from sum of negative PT eigenvalues:",lognok)`;

const CHECK3 = `# c3: Horodecki formula 2*sqrt(u1+u2) against direct numerical maximisation of the CHSH value
# over four measurement directions (scipy, 12 random starts each), seed 11.
import numpy as np
from scipy.optimize import minimize
rng=np.random.default_rng(11)
X=np.array([[0,1],[1,0]]);Y=np.array([[0,-1j],[1j,0]]);Z=np.diag([1,-1]);S=(X,Y,Z)
def T(r): return np.array([[np.trace(r@np.kron(a,b)).real for b in S] for a in S])
def formula(r):
    u=np.sort(np.linalg.eigvalsh(T(r).T@T(r)))[::-1]; return 2*np.sqrt(u[0]+u[1])
def d(t,p): return np.array([np.sin(t)*np.cos(p),np.sin(t)*np.sin(p),np.cos(t)])
def brute(r):
    M=T(r); best=0
    def neg(x):
        a,a2,b,b2=d(x[0],x[1]),d(x[2],x[3]),d(x[4],x[5]),d(x[6],x[7])
        return -abs(a@M@b+a@M@b2+a2@M@b-a2@M@b2)
    for _ in range(12):
        res=minimize(neg,rng.uniform(0,2*np.pi,8),method="BFGS"); best=max(best,-res.fun)
    return best
s=1/np.sqrt(2); P=lambda v:np.outer(v,np.conj(v))
b0=np.array([s,0,0,s]); I4=np.eye(4)/4
named={"Bell state":P(b0),"Bell with white noise p=0.8":.8*P(b0)+.2*I4,"Bell mixed with |00>, p=0.5":.5*P(b0)+.5*P(np.array([1,0,0,0])),
 "cos30|00>+sin30|11>":P(np.array([np.cos(np.pi/6),0,0,np.sin(np.pi/6)]))}
for k,r in named.items(): print("%-30s formula %.4f  search %.4f"%(k,formula(r),brute(r)))
worst=0
for i in range(200):
    k=rng.integers(1,5); G=rng.normal(size=(4,k))+1j*rng.normal(size=(4,k)); r=G@G.conj().T; r/=np.trace(r).real
    worst=max(worst,abs(formula(r)-brute(r)))
print("200 random states: largest gap between formula and search = %.2e"%worst)`;

const CHECK4 = `# c4: local noise on two qubits with Qiskit Kraus channels, against closed forms; zero points by root finding.
import numpy as np
from qiskit.quantum_info import DensityMatrix, Kraus, concurrence
from scipy.optimize import brentq
s=1/np.sqrt(2)
def ad(g): return Kraus([np.array([[1,0],[0,np.sqrt(1-g)]]),np.array([[0,np.sqrt(g)],[0,0]])])
def pd(l): return Kraus([np.array([[1,0],[0,np.sqrt(1-l)]]),np.array([[0,0],[0,np.sqrt(l)]])])
def dp(p): I=np.eye(2);X=np.array([[0,1],[1,0]]);Y=np.array([[0,-1j],[1j,0]]);Z=np.diag([1,-1]); return Kraus([np.sqrt(1-3*p/4)*I,np.sqrt(p/4)*X,np.sqrt(p/4)*Y,np.sqrt(p/4)*Z])
def C(state,ch,both):
    r=DensityMatrix(state).evolve(ch,[1])
    if both: r=r.evolve(ch,[0])
    return concurrence(r)
bell=np.array([s,0,0,s])
forms={"ampdamp":(ad,lambda g:np.sqrt(1-g),lambda g:(1-g)**2),"phasedamp":(pd,lambda l:np.sqrt(1-l),lambda l:1-l),
       "depolarizing":(dp,lambda p:max(0,1-1.5*p),lambda p:max(0,(3*(1-p)**2-1)/2))}
print("channel p | Qiskit one side, closed form | Qiskit both sides, closed form")
for name,(ch,f1,f2) in forms.items():
    for p in [0.2,0.3,0.5,0.8]:
        print("%-12s %.1f | %.4f %.4f | %.4f %.4f"%(name,p,C(bell,ch(p),0),f1(p),C(bell,ch(p),1),f2(p)))
z1=brentq(lambda p:C(bell,dp(p),0)-1e-7,0.5,0.9); z2=brentq(lambda p:C(bell,dp(p),1)-1e-7,0.2,0.7)
print("depolarizing zero, one side: %.4f (2/3 = %.4f)"%(z1,2/3))
print("depolarizing zero, both sides: %.4f (1-1/sqrt(3) = %.4f)"%(z2,1-1/np.sqrt(3)))
print("Amplitude damping on both qubits, state cos t|00> + sin t|11>:")
for deg in [30,45,60,75]:
    t=np.radians(deg); v=np.array([np.cos(t),0,0,np.sin(t)])
    c99=C(v,ad(0.99),1)
    if c99>0: out="concurrence stays above zero for every gamma below 1 (C at gamma 0.99: %.2e)"%c99
    else: g=brentq(lambda g:C(v,ad(g),1)-1e-9,1e-6,0.99); out="concurrence reaches zero at gamma = %.4f (cot theta = %.4f)"%(g,1/np.tan(t))
    print("  theta %d: %s"%(deg,out))`;

const LABJS = `// Lab values: run the lab's own TypeScript, compiled with
// tsc lib/quantum/entanglement.ts lib/quantum/channels.ts lib/quantum/density.ts lib/quantum/linalg.ts --outDir emc --module commonjs
const E=require('./emc/entanglement.js'),Ch=require('./emc/channels.js');
const f=x=>Math.abs(x)<5e-10?"0":x.toFixed(4);
const cases=[["werner",1],["werner",0.8],["werner",0.5],["werner",1/3],["mixed00",0.5],["mixed00",0.9],["noisySchmidt",0.7],["noisySchmidt",0.4]];
console.log("Family: state, C, EoF, N, CHSH, logN");
for(const [fm,x] of cases){const r=E.familyState(fm,x),C=E.concurrence(r);console.log(fm,x.toFixed(4),f(C),f(E.eof(C)),f(E.negativity(r)),f(E.maxCHSH(r)),f(E.logNegativity(r)));}
console.log("Pure: deg, S, C, N, CHSH");
for(const d of [10,20,30,45,60]){const r=E.schmidtState(d*Math.PI/180);console.log(d,f(E.entanglementEntropy(r)),f(E.concurrence(r)),f(E.negativity(r)),f(E.maxCHSH(r)));}
console.log("Bell diagonal: weights, PT eig asc, C, N, CHSH");
for(const w of [[1,0,0,0],[0.7,0.1,0.1,0.1],[0.5,0.5,0,0],[0.4,0.2,0.2,0.2]]){const r=E.bellDiagonal(w);console.log(w.join("/"),E.ptEigenvalues(r).slice().sort((a,b)=>a-b).map(f).join(","),f(E.concurrence(r)),f(E.negativity(r)),f(E.maxCHSH(r)));}
console.log("Noise on Bell state: channel p, C one side, C both");
for(const [c,p] of [["ampdamp",0.2],["ampdamp",0.5],["depolarizing",0.3],["depolarizing",0.5],["phasedamp",0.5]]){const k=Ch.krausOf(c,p),phi=E.bellState(0);console.log(c,p,f(E.concurrence(E.applyLocal(phi,k,"B"))),f(E.concurrence(E.applyLocal(phi,k,"both"))));}`;

const DEMO = `import numpy as np

X = np.array([[0, 1], [1, 0]], dtype=complex)
Y = np.array([[0, -1j], [1j, 0]])
Z = np.array([[1, 0], [0, -1]], dtype=complex)

def pure(v):
    v = np.array(v, dtype=complex)
    return np.outer(v, v.conj())

bell = pure(np.array([1, 0, 0, 1]) / np.sqrt(2))

def werner(p):
    return p * bell + (1 - p) * np.eye(4) / 4

def concurrence(r):
    yy = np.kron(Y, Y)
    rt = yy @ r.conj() @ yy
    lam = np.sort(np.sqrt(np.abs(np.linalg.eigvals(r @ rt))))[::-1]
    return max(0.0, lam[0] - lam[1] - lam[2] - lam[3])

def partial_transpose(r):
    return r.reshape(2, 2, 2, 2).transpose(0, 3, 2, 1).reshape(4, 4)

def negativity(r):
    w = np.linalg.eigvalsh(partial_transpose(r))
    return float(-w[w < 0].sum()) + 0.0

def max_chsh(r):
    P = [X, Y, Z]
    T = np.array([[np.real(np.trace(r @ np.kron(a, b))) for b in P] for a in P])
    u = np.sort(np.linalg.eigvalsh(T.T @ T))[::-1]
    return 2 * np.sqrt(u[0] + u[1])

for p in (1.0, 0.8, 0.5, 1 / 3):
    r = werner(p)
    print(f"p={p:.4f}  C={concurrence(r):.4f}  N={negativity(r):.4f}  CHSH max={max_chsh(r):.4f}")

t = np.radians(30)
psi = pure([np.cos(t), 0, 0, np.sin(t)])
ra = np.trace(psi.reshape(2, 2, 2, 2), axis1=1, axis2=3)
w = np.linalg.eigvalsh(ra)
print("30 degrees: Schmidt weights", np.round(w, 4), "entropy", round(float(-(w * np.log2(w)).sum()), 4))`;

export const guides: EntGuide[] = [
  {
    slug: "what-is-entanglement-and-how-to-measure-it",
    title: "What is entanglement, and how is it measured?",
    summary: "A state of two systems is entangled if it cannot be written as a mixture of product states. This guide defines that, says why one number is not enough, and lists the measures the lab computes.",
    minutes: 8,
    sections: [
      {
        h: "Separable and entangled",
        p: [
          "A pure two-qubit state is a product state if it can be written as a state of the first qubit times a state of the second. Otherwise it is entangled. For a mixed state the definition has to allow for classical mixing: a state is separable if it is a probabilistic mixture of product states, and entangled if it is not. A separable state can have classical correlations, such as two coins that are always found to agree, without any entanglement.",
          "For two qubits there is a clean test, covered in the PPT guide. Horodecki and coauthors proved in 1996 that for two qubits, and for a qubit paired with a three-level system, a state is separable exactly when its partial transpose has no negative eigenvalue. They also showed that this test is not sufficient in larger systems, so there the question needs other tools.",
        ],
      },
      {
        h: "Why more than one measure",
        p: [
          "People want to say how much entanglement a state has. No single number serves every purpose, because entanglement is a resource for several different tasks and the tasks rank states differently. The lab computes four numbers for any two-qubit state, each answering a different question.",
        ],
        list: [
          "Concurrence, from 0 to 1. It is the building block for the two-qubit formulas.",
          "Entanglement of formation, in bits. The least average entanglement of the pure states needed to build the state.",
          "Negativity. How negative the partial transpose is. It is easy to compute for any size of system.",
          "The largest CHSH value. Not an entanglement measure in the strict sense, but it shows whether the correlations can violate a Bell inequality.",
        ],
        table: "family",
      },
      {
        h: "Properties a measure should have",
        list: [
          "It is zero for separable states.",
          "It does not increase under local operations on each side assisted by classical communication, often shortened to LOCC. Vidal and Werner prove this for the negativity and call a quantity with this property an entanglement monotone.",
          "It is the same for states related by local unitaries, which only change the basis on each side.",
        ],
        p: ["The lab checks the first property for its examples, and check 2 in the Python guide checks it on 20,000 random two-qubit states: the concurrence and the negativity were zero together, or above zero together, in every one. Monotonicity is not tested numerically here. For the negativity it is the theorem of Vidal and Werner listed in the sources."],
        callout: "Entanglement is correlation that no mixture of product states can produce. Several measures exist, and they agree on the extremes but can rank mixed states differently.",
      },
    ],
    tryIt: [
      { label: "Lab, Two-qubit states tab: pick a family and move the slider", href: "/entanglement-measures-lab" },
      { label: "Density Matrix Lab", href: "/density-matrix-lab" },
      { label: "Entanglement Visualizer", href: "/entanglement-visualizer" },
    ],
    faq: [
      { q: "Is a correlated state always entangled?", a: "No. Classical correlations can be produced by mixing product states, which gives a separable state." },
      { q: "Does entangled mean it violates a Bell inequality?", a: "No. The table shows entangled states whose largest CHSH value is below 2. Werner gave an entangled state in 1989 that even admits a local hidden-variable model." },
      { q: "Can a measure be negative?", a: "The measures here are zero or positive. Negativity is defined from the negative eigenvalues but is reported as a positive number." },
    ],
    related: ["pure-states-schmidt-decomposition-and-entropy", "negativity-and-the-ppt-criterion", "entanglement-and-bell-inequality-violation"],
  },
  {
    slug: "pure-states-schmidt-decomposition-and-entropy",
    title: "Pure states: Schmidt decomposition and entropy",
    summary: "Every pure two-qubit state can be written with at most two terms. The weights give the entropy of entanglement. The lab checks this for the family cos θ |00⟩ + sin θ |11⟩.",
    minutes: 8,
    sections: [
      {
        h: "The Schmidt form",
        p: [
          "Any pure state of two qubits can be written, after a choice of basis on each side, as cos θ |00⟩ + sin θ |11⟩ with θ between 0 and 45 degrees. This is the Schmidt decomposition. The numbers cos²θ and sin²θ are the Schmidt weights, and they are the eigenvalues of the reduced state of either qubit. One term means a product state. Two terms mean entanglement.",
          "So the lab’s one-parameter family covers every pure two-qubit state up to local basis changes. The Density Matrix Lab explains the reduced state.",
        ],
        formula: ["|ψ⟩ = cos θ |00⟩ + sin θ |11⟩,        weights cos²θ, sin²θ"],
      },
      {
        h: "Entropy of entanglement",
        p: [
          "For a pure state, the entropy of entanglement is the von Neumann entropy of the reduced state, which is the binary entropy of the Schmidt weight: h(cos²θ), where h(x) = −x log₂ x − (1 − x) log₂(1 − x). It is 0 for a product state and 1 bit for the maximally entangled state at 45 degrees. The table gives 0.1952 at 10 degrees, 0.5206 at 20, 0.8113 at 30 and 1 at 45. Check 1 in the Python guide reproduces every value with Qiskit's entropy and partial_trace functions.",
          "This quantity gets its meaning from Bennett, Bernstein, Popescu and Schumacher. They define the entanglement of a pure state as the von Neumann entropy of either reduced state, which equals the Shannon entropy of the squared Schmidt coefficients, and show that many copies can be concentrated by local operations into fewer, maximally entangled pairs, with a yield of about n times this entropy for n copies. They also show that any pure state can be made from singlets with classical communication. The lab computes the entropy and does not simulate the conversion.",
        ],
        table: "pure",
      },
      {
        h: "Other measures for pure states",
        list: [
          "Concurrence is sin 2θ, so 0.3420 at 10 degrees and 0.8660 at 30 degrees.",
          "Negativity is sin θ cos θ, half the concurrence.",
          "Entanglement of formation equals the entropy of entanglement for a pure state, since Wootters defines it as the average entropy of the pure states in the best decomposition, and a pure state has only itself. Check 1 shows the two agree in every pure-state row.",
        ],
        p: ["The measures are all functions of θ and agree on which states are more entangled for pure states. They give different shapes: the entropy rises quickly at small angles, since at 10 degrees it is already 0.195 while the concurrence is 0.342."],
      },
      {
        h: "Limits",
        list: [
          "Two qubits only. The Schmidt form is a statement about two parties. States of three qubits, such as the GHZ and W states in the Entanglement Visualizer, are outside what the lab computes.",
          "Mixed states need the other measures, because the reduced state of a mixed state can be mixed even without entanglement.",
        ],
        callout: "A pure two-qubit state has Schmidt weights cos²θ and sin²θ. Its entropy of entanglement is the binary entropy of that weight, and its concurrence is sin 2θ.",
      },
    ],
    tryIt: [
      { label: "Lab, Pure states and Schmidt tab: sweep the angle and watch the three curves", href: "/entanglement-measures-lab" },
      { label: "Dictionary: Partial trace", href: "/dictionary/partial-trace" },
    ],
    faq: [
      { q: "Why is the maximum 1 bit for two qubits?", a: "The reduced state of a qubit has at most two eigenvalues, so its entropy is at most 1 bit." },
      { q: "Is the Schmidt form unique?", a: "The weights are unique. The bases are fixed up to freedom when weights coincide." },
      { q: "Does a larger angle past 45 degrees add anything?", a: "No. It swaps the roles of the two terms, giving the same weights." },
    ],
    related: ["what-is-entanglement-and-how-to-measure-it", "concurrence-and-entanglement-of-formation", "entanglement-and-bell-inequality-violation"],
  },
  {
    slug: "concurrence-and-entanglement-of-formation",
    title: "Concurrence and entanglement of formation",
    summary: "Wootters gave a closed formula for the entanglement of formation of two qubits through the concurrence. This guide states it, runs it on examples and checks it against NumPy.",
    minutes: 9,
    sections: [
      {
        h: "The formula",
        p: [
          "Take a two-qubit state ρ and form ρ̃ = (Y⊗Y) ρ* (Y⊗Y), the spin flip, where ρ* is the complex conjugate in the standard basis. The product ρ ρ̃ has four non-negative eigenvalues. Let λ1 ≥ λ2 ≥ λ3 ≥ λ4 be the square roots of them. The concurrence is C = max(0, λ1 − λ2 − λ3 − λ4). This is the formula of Wootters' 1997 paper, which proves it for every two-qubit state. Hill and Wootters had proved it earlier for states with at most two nonzero eigenvalues. Wootters notes that the λi are also the eigenvalues of √(√ρ ρ̃ √ρ), and that is the form the lab computes, because √ρ ρ̃ √ρ is Hermitian and its eigenvalues are easier to find accurately.",
          "Wootters defines the entanglement of formation as the minimum, over all ways of writing the state as a mixture of pure states, of the average entropy of entanglement of those pure states. His result is that this minimum equals ℰ(C), where ℰ is the binary entropy h of (1 + √(1 − C²))/2, a function he notes is monotonic and convex, so EoF and C rank states the same way. Check 1 in the Python guide reproduces every value in the table with Qiskit's own concurrence and entanglement_of_formation functions.",
        ],
        formula: ["C = max(0, λ1 − λ2 − λ3 − λ4),        EoF = h( (1 + √(1 − C²)) / 2 )"],
      },
      {
        h: "Examples",
        p: [
          "For the Bell state with white noise of weight p, C = max(0, (3p − 1)/2). At p = 0.8 this is 0.7, with EoF 0.5919, and at p = 0.5 it is 0.25, with EoF 0.1176. At p = 1/3 and below it is 0. The Bell state mixed with |00⟩ has C = p: at p = 0.5, C = 0.5 and EoF 0.3546. These match the closed forms and check 1.",
          "The EoF is not linear in C. It is small for small C, which is why a state with C = 0.25 has only 0.12 bits of formation entanglement.",
        ],
        table: "family",
      },
      {
        h: "What the numbers mean",
        list: [
          "EoF counts the pure-state entanglement needed to make the state, not what can be extracted from it, and for mixed states the two can differ. Extraction is called distillation. Horodecki and coauthors showed in 1998 that every entangled two-qubit state can be distilled, and that in larger systems there are entangled states from which nothing can be distilled. The lab computes neither quantity.",
          "The closed formula is for two qubits, the case Wootters' paper treats. In larger systems the entanglement of formation is defined in the same way, but this formula does not apply, which is one reason the negativity of Vidal and Werner, computable with standard linear algebra in any dimension, is a useful alternative.",
          "The maximum is 1 for a Bell state.",
        ],
        callout: "Concurrence is computed from the spin-flipped state, and EoF is the binary entropy of (1 + √(1 − C²))/2. Both are zero for separable states.",
      },
    ],
    tryIt: [
      { label: "Lab, Two-qubit states tab: Bell state with white noise, find where concurrence reaches zero", href: "/entanglement-measures-lab" },
      { label: "Guide: Run an entanglement calculation in code", href: "#run-an-entanglement-calculation-in-code" },
    ],
    faq: [
      { q: "Why the spin flip?", a: "Wootters builds the concurrence from it. For a pure state the concurrence is the overlap |⟨ψ|ψ̃⟩| between the state and its spin flip. For a product state that overlap is zero, because the spin flip of a single qubit state is orthogonal to it, and for a Bell state it is one." },
      { q: "Is C the same as the largest overlap with a Bell state?", a: "No. That is a different quantity, the fully entangled fraction." },
      { q: "Can the eigenvalues be negative?", a: "ρ ρ̃ has real non-negative eigenvalues in exact arithmetic. The lab clamps tiny negative rounding errors to zero." },
    ],
    related: ["pure-states-schmidt-decomposition-and-entropy", "negativity-and-the-ppt-criterion", "mixed-states-werner-and-bell-diagonal"],
  },
  {
    slug: "negativity-and-the-ppt-criterion",
    title: "Negativity and the PPT criterion",
    summary: "Transpose one qubit and look for a negative eigenvalue. For two qubits that is both necessary and sufficient. The lab does it for Bell-diagonal states where the answer is a one-line rule.",
    minutes: 8,
    sections: [
      {
        h: "The partial transpose",
        p: [
          "The partial transpose swaps the indices of one qubit in the density matrix. For a product state, and so for any mixture of product states, the result is again a valid state. Peres pointed out in 1996 that this gives a necessary condition for separability: if the partial transpose has a negative eigenvalue, the state is entangled. Horodecki and coauthors proved in the same year that for two qubits, and for a qubit with a three-level system, the converse holds, so a two-qubit state is separable exactly when its partial transpose has no negative eigenvalue. Check 2 in the Python guide tests this on 20,000 random two-qubit states: a negative eigenvalue appeared exactly when Qiskit's concurrence was above zero, in all 20,000.",
          "The same idea appears in the Quantum Channels Lab: the transpose is positive but not completely positive, and applying it to half of an entangled pair is what exposes the problem. Horodecki and coauthors put it this way in their 1996 paper: maps of this kind are what detect inseparability.",
        ],
      },
      {
        h: "Negativity",
        p: [
          "The negativity is the sum of the absolute values of the negative eigenvalues of the partial transpose. The log-negativity is log₂(2N + 1). This is the definition of Vidal and Werner, who write it as N = (‖ρ^TA‖₁ − 1)/2, using the trace norm of the partial transpose, and the log-negativity as log₂‖ρ^TA‖₁. For the Bell state N = 0.5 and the log-negativity is 1. Unlike the EoF, negativity needs only an eigenvalue computation and works for any size of system, which is the point of their paper. In the examples here there is never more than one negative eigenvalue, and check 2 found at most one in each of 20,000 random states.",
        ],
        table: "ppt",
      },
      {
        h: "Bell-diagonal states",
        p: [
          "A state that is a mixture of the four Bell states with weights w_k has partial-transpose eigenvalues 1/2 − w_k. A pure Bell state gives −0.5, 0.5, 0.5, 0.5 as in the table. Weights 0.7, 0.1, 0.1, 0.1 give −0.2, 0.4, 0.4, 0.4. So the state is entangled exactly when the largest weight exceeds 1/2, with negativity max w − 1/2 and concurrence 2 max w − 1. For weights 0.7, 0.1, 0.1, 0.1 these are 0.2 and 0.4, which the lab confirms. An equal mix of two Bell states has weight exactly 1/2 and is on the boundary, which is separable.",
        ],
      },
      {
        h: "Beyond two qubits",
        list: [
          "In larger systems a state can be entangled and still have a positive partial transpose. Horodecki and coauthors gave examples in 1998 for two three-level systems, showed that no entanglement can be distilled from them, and asked whether such bound entanglement occurs in nature. The lab does not cover them.",
          "A negative eigenvalue still proves entanglement in any dimension. Only the converse fails.",
        ],
        callout: "Partial transpose has a negative eigenvalue exactly when a two-qubit state is entangled. For a Bell-diagonal state this means one weight above 1/2.",
      },
    ],
    tryIt: [
      { label: "Lab, PPT test tab: raise Φ+ weight past 0.5 and watch the eigenvalue cross zero", href: "/entanglement-measures-lab" },
      { label: "Quantum Channels Lab: the transpose and complete positivity", href: "/quantum-channels-lab/the-choi-matrix-and-complete-positivity" },
    ],
    faq: [
      { q: "Does it matter which qubit is transposed?", a: "No. The two partial transposes are transposes of each other and have the same eigenvalues." },
      { q: "Why is only one eigenvalue negative?", a: "Check 2 found at most one negative eigenvalue in each of 20,000 random two-qubit states, and every example in the lab shows one. That is numerical evidence on this page, not a proof." },
      { q: "Is negativity the same as concurrence?", a: "No. For pure states negativity is C/2, as the pure-state table shows. For mixed states they differ: in check 2 the ratio 2N/C over random entangled states ranged from 0.08 to 1, so 2N never went above C in that sample." },
    ],
    related: ["concurrence-and-entanglement-of-formation", "mixed-states-werner-and-bell-diagonal", "what-is-entanglement-and-how-to-measure-it"],
  },
  {
    slug: "mixed-states-werner-and-bell-diagonal",
    title: "Mixed states: Werner and Bell-diagonal families",
    summary: "Mixing a Bell state with noise shows how entanglement fades. The formulas for concurrence, negativity and the CHSH value are closed, so the lab can be checked by hand.",
    minutes: 8,
    sections: [
      {
        h: "Bell state with white noise",
        p: [
          "Take p times a Bell state plus 1 − p times the maximally mixed state. The concurrence is max(0, (3p − 1)/2), the negativity max(0, (3p − 1)/4) and the largest CHSH value 2√2 p. They match the lab and check 1 at p = 1, 0.8, 0.5 and 1/3. Peres worked out the same family with a singlet in 1996: the smallest eigenvalue of the partial transpose is (1 − 3x)/4, so the state is inseparable for x above 1/3, while Bell's inequality holds for x below 1/√2. The CHSH formula gives the same second threshold: 2√2 p equals 2 at p = 1/√2, about 0.7071.",
          "Between 1/3 and 0.7071 the state is entangled and its largest CHSH value is at most 2, so the CHSH test cannot detect its entanglement. Werner showed in 1989 that the gap is real in a stronger sense: states that are mixtures of product states always admit a hidden-variable model, and he gave an explicit example showing that the converse is false, so some entangled states admit one too. The lab does not construct that model.",
        ],
        formula: ["C = max(0, (3p − 1)/2),        N = max(0, (3p − 1)/4),        CHSH max = 2√2 p"],
        table: "family",
      },
      {
        h: "Bell state mixed with a product state",
        p: [
          "Mixing the Bell state with |00⟩ gives concurrence p and negativity p/2 for every p above 0, and the largest CHSH value 2√(1 + p²). At p = 0.5 that is 2.2361 and at p = 0.9 it is 2.6907, as the lab computes. This family is entangled for any p above 0 and violates CHSH for any p above 0. The difference from the white-noise family is that the noise here has a direction.",
        ],
      },
      {
        h: "A weak entangled state",
        p: [
          "Mixing the 30 degree pure state with white noise at weight 0.4 gives concurrence 0.0464, negativity 0.0232 and a largest CHSH value of 1.0583. The state is entangled by a small margin, and it is far from violating CHSH. The 0.7 weight gives concurrence 0.4562 and CHSH 1.8520, still below 2.",
        ],
      },
      {
        h: "Takeaways",
        list: [
          "Entanglement and Bell violation are different thresholds. The first is lower for these families.",
          "Mixing with different noise changes both thresholds, which the tabs show.",
          "Concurrence and negativity move together in these examples but are not proportional in general.",
        ],
        callout: "For Bell state with white noise, entangled above p = 1/3 and CHSH-violating above p = 1/√2. In between the state is entangled but passes the CHSH test.",
      },
    ],
    tryIt: [
      { label: "Lab, Two-qubit states tab: Bell state with white noise, p near 0.5", href: "/entanglement-measures-lab" },
      { label: "Lab, Two-qubit states tab: Bell state mixed with |00⟩", href: "/entanglement-measures-lab" },
    ],
    faq: [
      { q: "Why does white noise kill entanglement at 1/3?", a: "The smallest eigenvalue of the partial transpose is (1 − 3p)/4, which is negative exactly when p exceeds 1/3. Peres derived this in his 1996 paper, and the lab shows the zero crossing." },
      { q: "Is the family above the Werner state?", a: "It is the two-qubit Werner state, in the common form with a Bell state. Conventions differ between papers." },
      { q: "Does the same hold for other Bell states?", a: "Yes, by symmetry. They differ by local operations." },
    ],
    related: ["negativity-and-the-ppt-criterion", "entanglement-and-bell-inequality-violation", "noise-and-entanglement-loss"],
  },
  {
    slug: "entanglement-and-bell-inequality-violation",
    title: "Entanglement and Bell inequality violation",
    summary: "The Horodecki criterion gives the largest CHSH value of any two-qubit state from its correlation matrix. This guide uses it to compare what entanglement and Bell violation each detect.",
    minutes: 9,
    sections: [
      {
        h: "The formula",
        p: [
          "Write the state’s correlations as T_ij = Tr(ρ σ_i ⊗ σ_j) for i and j among X, Y, Z. Let u1 and u2 be the two largest eigenvalues of TᵀT. The largest value of the CHSH expression over all measurement settings is 2√(u1 + u2). R., P. and M. Horodecki gave this criterion in 1995 and restate it in their 1996 paper on teleportation and Bell inequalities, with M(ρ) = u1 + u2 and Bmax = 2√M(ρ). For the Bell state T = diag(1, −1, 1), so u1 = u2 = 1 and the value is 2√2.",
          "A state can violate CHSH only if 2√(u1 + u2) exceeds 2, which means u1 + u2 above 1. The lab's values match check 1, and check 3 compares the formula with a direct numerical search over the four measurement directions: the two agree on the named states, and for 200 random states the largest gap was 1.8 × 10⁻¹¹.",
        ],
        formula: ["max CHSH = 2 √(u1 + u2),        u1, u2 the two largest eigenvalues of TᵀT"],
      },
      {
        h: "Pure states",
        p: [
          "For cos θ |00⟩ + sin θ |11⟩ the value is 2√(1 + sin² 2θ). It is above 2 for every θ strictly between 0 and 90 degrees. So every entangled pure two-qubit state violates CHSH. At 10 degrees it is 2.1137, at 20 degrees 2.3775 and at 30 degrees 2.6458.",
        ],
        table: "pure",
      },
      {
        h: "Mixed states",
        p: [
          "For mixed states the two notions separate. A Bell-diagonal state with weights 0.7, 0.1, 0.1, 0.1 has concurrence 0.4 and the largest CHSH value 1.6971, so it is entangled and passes the CHSH test. The white-noise Bell state at p = 0.5 has CHSH 1.4142 with concurrence 0.25. The opposite never happens: a CHSH violation shows entanglement, because Werner showed that a mixture of product states admits a hidden-variable model and satisfies every Bell inequality of this kind. In check 2, no state among 20,000 had a CHSH value above 2 with zero concurrence, while 11,654 of the 18,441 entangled ones stayed at or below 2.",
        ],
      },
      {
        h: "What this does and does not say",
        list: [
          "Only the CHSH inequality is tested. Other Bell inequalities, or more settings, can in principle detect more. Werner's 1989 example points the other way: an entangled state with a hidden-variable model. The lab does not test that model.",
          "The calculation assumes perfect detectors and the quantum formulas. The Bell Inequality Lab deals with real experiments.",
          "Violation depends on the state only through T, not on the local bases chosen.",
        ],
        callout: "Largest CHSH value is 2√(u1 + u2). Every entangled pure state violates it, and a violation always implies entanglement, but mixed entangled states can sit below 2.",
      },
    ],
    tryIt: [
      { label: "Lab, Two-qubit states tab: compare the largest CHSH value with the verdict", href: "/entanglement-measures-lab" },
      { label: "CHSH and Bell test calculator", href: "/calculators/chsh-bell-test-calculator" },
      { label: "Entanglement Visualizer: Bell inequality and CHSH", href: "/entanglement-visualizer/bell-inequality-and-chsh" },
    ],
    faq: [
      { q: "Why does a violation imply entanglement?", a: "Werner showed that a mixture of product states has a hidden-variable description and satisfies all generalized Bell inequalities, so its CHSH value cannot exceed 2." },
      { q: "Is 2√2 the maximum for any state?", a: "No state in check 2 went above it: the largest of 20,000 random states reached 2.8274, and the Bell state reaches 2√2 ≈ 2.8284 exactly. This page checks the bound numerically and does not prove it." },
      { q: "Does the formula use the measurement angles?", a: "No. It gives the best value over all angles, so it is an upper bound on any particular test." },
    ],
    related: ["mixed-states-werner-and-bell-diagonal", "pure-states-schmidt-decomposition-and-entropy", "what-is-entanglement-and-how-to-measure-it"],
  },
  {
    slug: "noise-and-entanglement-loss",
    title: "Noise and entanglement loss",
    summary: "Send half of a Bell pair through a noisy channel and the entanglement drops. This guide gives closed forms for three channels, compares one-sided and two-sided noise, and finds where it reaches zero.",
    minutes: 8,
    sections: [
      {
        h: "Setting",
        p: [
          "Start from a Bell state and apply a channel to the second qubit, or to both. The lab applies the Kraus operators of the Quantum Channels Lab and reads the concurrence from the output state.",
        ],
        table: "noise",
      },
      {
        h: "Closed forms",
        list: [
          "Amplitude damping with decay chance γ: one side gives √(1 − γ), both sides give (1 − γ)². At γ = 0.5 these are 0.7071 and 0.25, and at γ = 0.2 they are 0.8944 and 0.64. They match check 4, which applies Qiskit's Kraus channels.",
          "Phase damping with λ: one side gives √(1 − λ), both sides 1 − λ. At λ = 0.5 these are 0.7071 and 0.5.",
          "Depolarizing with p: one side gives 1 − 3p/2, so 0.55 at p = 0.3 and 0.25 at p = 0.5. Both sides leave a white-noise Bell state of weight (1 − p)², so the concurrence is (3(1 − p)² − 1)/2, which is 0.235 at p = 0.3.",
        ],
      },
      {
        h: "When it reaches zero",
        p: [
          "For a Bell state, amplitude and phase damping never reach zero for a parameter below 1: the concurrence only shrinks. The depolarizing channel is different. On one side the concurrence reaches zero at p = 2/3. On both sides it reaches zero when (1 − p)² = 1/3, that is p = 1 − 1/√3, about 0.4226, and check 4 finds the same root numerically. At p = 0.5 the lab shows 0 for both sides. So the entanglement disappears at a finite noise level.",
          "Yu and Eberly studied the same effect in time. In their 2004 paper, two entangled qubits, each losing energy by spontaneous emission, become completely disentangled after a finite time, while each qubit alone decays only in the infinite-time limit. Their 2009 paper in Science calls this early-stage disentanglement or, more often, entanglement sudden death. Check 4 shows a static version of it with the lab's channel: for cos θ |00⟩ + sin θ |11⟩ with amplitude damping on both qubits, the concurrence reaches zero at γ = 0.5774 for θ = 60 degrees and at γ = 0.2679 for 75 degrees, each equal to cot θ, while for 30 and 45 degrees it stays above zero for every γ below 1.",
        ],
      },
      {
        h: "Practical notes",
        list: [
          "Sending one half through a lossy link is the one-side case. A source with noise on both arms is the two-side case, so the second column is the more pessimistic one.",
          "The model is Markovian and static. Time-dependent environments can behave differently.",
          "The lab starts from a perfect Bell state. With amplitude damping the starting state matters, and not only its amount of entanglement: in check 4 the states at 30 and 60 degrees have the same concurrence, 0.8660, yet only the one with more weight on |11⟩ loses all its entanglement at a finite γ.",
        ],
        callout: "Local noise only reduces entanglement. Amplitude and phase damping shrink the concurrence smoothly, and depolarizing noise brings it to zero at a finite level.",
      },
    ],
    tryIt: [
      { label: "Lab, Noise tab: depolarizing, parameter around 0.42 to 0.5", href: "/entanglement-measures-lab" },
      { label: "Quantum Channels Lab", href: "/quantum-channels-lab" },
      { label: "Quantum Noise Lab", href: "/quantum-noise-lab" },
    ],
    faq: [
      { q: "Can local noise create entanglement?", a: "No. A local channel maps each product state in a mixture to another product state, so a separable state stays separable." },
      { q: "Why does amplitude damping on both sides give the square?", a: "The concurrence is not a simple product of per-side factors. After the first channel the state is no longer a Bell state, so the second side acts differently. The values come from the full calculation, and check 4 finds that (1 − γ)² matches them at γ = 0.2, 0.3, 0.5 and 0.8." },
      { q: "Is zero concurrence the same as zero negativity?", a: "For two qubits, yes: both vanish exactly for separable states." },
    ],
    related: ["mixed-states-werner-and-bell-diagonal", "concurrence-and-entanglement-of-formation", "run-an-entanglement-calculation-in-code"],
  },
  {
    slug: "run-an-entanglement-calculation-in-code",
    title: "Run an entanglement calculation in code",
    summary: "A NumPy program builds the Bell state with white noise and computes the concurrence, the negativity and the largest CHSH value. It also gives the Schmidt entropy of a pure state. The numbers match the lab.",
    minutes: 7,
    sections: [
      {
        h: "The program",
        p: [
          "The program builds Werner-type states, computes the concurrence from the spin-flipped state, the negativity from the partial transpose and the largest CHSH value from the correlation matrix. It then finds the entropy of a 30 degree pure state from the reduced state. It needs NumPy.",
        ],
        code: [{ title: "Concurrence, negativity, CHSH and Schmidt entropy in NumPy", code: DEMO, note: "Output when run for this page on 15 December 2026:\np=1.0000  C=1.0000  N=0.5000  CHSH max=2.8284\np=0.8000  C=0.7000  N=0.3500  CHSH max=2.2627\np=0.5000  C=0.2500  N=0.1250  CHSH max=1.4142\np=0.3333  C=0.0000  N=0.0000  CHSH max=0.9428\n30 degrees: Schmidt weights [0.25 0.75] entropy 0.8113" }],
        callout: "The script was run for this page on 15 December 2026, and its output is printed under it. Every number agrees with the lab and with check 1.",
      },
      {
        h: "Reading the output",
        list: [
          "C and N follow the formulas (3p − 1)/2 and (3p − 1)/4 above p = 1/3.",
          "The CHSH column equals 2√2 p, so it crosses 2 at p = 0.7071.",
          "The entropy of 0.8113 agrees with the pure-state row of the lab at 30 degrees.",
        ],
      },
      {
        h: "Things to try",
        list: [
          "Replace the state by the Bell state mixed with |00⟩ and check C = p and CHSH = 2√(1 + p²).",
          "Build a Bell-diagonal state from weights and verify that the partial-transpose eigenvalues are 1/2 minus each weight.",
          "Apply amplitude damping to one qubit using Kraus operators and compare with √(1 − γ).",
          "Replace the partial transpose by the full transpose and see that the eigenvalues no longer give a test.",
        ],
        p: ["The reshape and transpose in partial_transpose swap the two indices of the second qubit. If you change the qubit order, the matrix looks different but the eigenvalues do not."],
        callout: "A short NumPy program reproduces the lab’s concurrence, negativity, largest CHSH value and Schmidt entropy.",
      },
    ],
    tryIt: [
      { label: "Lab: compare with the Two-qubit states tab", href: "/entanglement-measures-lab" },
      { label: "Guide: Negativity and the PPT criterion", href: "#negativity-and-the-ppt-criterion" },
    ],
    faq: [
      { q: "Why use abs in the concurrence?", a: "Rounding can leave tiny negative or complex parts in the eigenvalues. The true values are non-negative." },
      { q: "Does the code scale to more qubits?", a: "The partial transpose and negativity do, with a different reshape. The concurrence formula does not." },
      { q: "Is this simulating an experiment?", a: "No. It computes exact properties of density matrices." },
    ],
    related: ["check-entanglement-in-python", "concurrence-and-entanglement-of-formation", "negativity-and-the-ppt-criterion"],
  },
  {
    slug: "check-entanglement-in-python",
    title: "Check the entanglement lab in Python and Qiskit",
    summary: "Four checks from outside the lab: Qiskit's own entanglement functions on every table row, 20,000 random states for the PPT test, the CHSH formula against a direct search, and Qiskit's noise channels against the closed forms.",
    minutes: 14,
    sections: [
      {
        h: "What these checks are for",
        p: [
          "The tables on this page come from the lab's own TypeScript code. The checks below test them from outside. The first script prints the lab's values by running that code directly, so the comparison is against the published tables and not against a copy. Each script was run for this page on 15 December 2026, and its output is printed under it.",
          "Qiskit's quantum_info module, version 2.6.3, has its own functions for the concurrence, the entanglement of formation, the negativity, the partial trace and the entropy, and its own Kraus channels. The checks use those where they exist, and plain NumPy and SciPy for the rest.",
        ],
        code: [{ title: "The lab's own values, from its TypeScript code", code: LABJS, note: "Output when run for this page on 15 December 2026:\nFamily: state, C, EoF, N, CHSH, logN\nwerner 1.0000 1.0000 1.0000 0.5000 2.8284 1.0000\nwerner 0.8000 0.7000 0.5919 0.3500 2.2627 0.7655\nwerner 0.5000 0.2500 0.1176 0.1250 1.4142 0.3219\nwerner 0.3333 0 0 0 0.9428 0\nmixed00 0.5000 0.5000 0.3546 0.2500 2.2361 0.5850\nmixed00 0.9000 0.9000 0.8582 0.4500 2.6907 0.9260\nnoisySchmidt 0.7000 0.4562 0.3075 0.2281 1.8520 0.5422\nnoisySchmidt 0.4000 0.0464 0.0066 0.0232 1.0583 0.0654\nPure: deg, S, C, N, CHSH\n10 0.1952 0.3420 0.1710 2.1137\n20 0.5206 0.6428 0.3214 2.3775\n30 0.8113 0.8660 0.4330 2.6458\n45 1.0000 1.0000 0.5000 2.8284\n60 0.8113 0.8660 0.4330 2.6458\nBell diagonal: weights, PT eig asc, C, N, CHSH\n1/0/0/0 -0.5000,0.5000,0.5000,0.5000 1.0000 0.5000 2.8284\n0.7/0.1/0.1/0.1 -0.2000,0.4000,0.4000,0.4000 0.4000 0.2000 1.6971\n0.5/0.5/0/0 0,0,0.5000,0.5000 0 0 2.0000\n0.4/0.2/0.2/0.2 0.1000,0.3000,0.3000,0.3000 0 0 0.5657\nNoise on Bell state: channel p, C one side, C both\nampdamp 0.2 0.8944 0.6400\nampdamp 0.5 0.7071 0.2500\ndepolarizing 0.3 0.5500 0.2350\ndepolarizing 0.5 0.2500 0\nphasedamp 0.5 0.7071 0.5000" }],
      },
      {
        h: "Check 1: every table row with Qiskit",
        p: [
          "The first check rebuilds every state in the tables from its definition and computes each measure with Qiskit: concurrence, entanglement_of_formation and negativity on a DensityMatrix, entropy of the partial_trace for the pure states, and the CHSH value from the correlation matrix in NumPy. It also prints the closed forms for the white-noise Bell state and the Bell state mixed with |00⟩.",
          "Every number agrees with the lab to four decimal places: all eight mixed states, the five pure states from 10 to 60 degrees and the four Bell-diagonal states, including the partial-transpose eigenvalues. The closed forms (3p − 1)/2, (3p − 1)/4, 2√2 p and 2√(1 + p²) give the same values. The equal mix of two Bell states has a largest CHSH value of exactly 2, on the edge, and is separable.",
        ],
        code: [{ title: "Check 1: Qiskit's entanglement functions on every table row", code: CHECK1, note: "Output when run for this page on 15 December 2026:\nQiskit 2.6.3\nFamily: state, C, EoF, N (Qiskit negativity), CHSH\nwerner 1.0000 1.0000 1.0000 0.5000 2.8284\nwerner 0.8000 0.7000 0.5919 0.3500 2.2627\nwerner 0.5000 0.2500 0.1176 0.1250 1.4142\nwerner 0.3333 0 0 0 0.9428\nmixed00 0.5000 0.5000 0.3546 0.2500 2.2361\nmixed00 0.9000 0.9000 0.8582 0.4500 2.6907\nnoisySchmidt 0.7000 0.4562 0.3075 0.2281 1.8520\nnoisySchmidt 0.4000 0.0464 0.0066 0.0232 1.0583\nPure: deg, entropy of reduced state, C, N, CHSH\n10 0.1952 0.3420 0.1710 2.1137\n20 0.5206 0.6428 0.3214 2.3775\n30 0.8113 0.8660 0.4330 2.6458\n45 1.0000 1.0000 0.5000 2.8284\n60 0.8113 0.8660 0.4330 2.6458\nBell diagonal: weights, PT eigenvalues ascending, C, N, CHSH\n1/0/0/0 -0.5000,0.5000,0.5000,0.5000 1.0000 0.5000 2.8284\n0.7/0.1/0.1/0.1 -0.2000,0.4000,0.4000,0.4000 0.4000 0.2000 1.6971\n0.5/0.5/0/0 0,0,0.5000,0.5000 0 0 2.0000\n0.4/0.2/0.2/0.2 0.1000,0.3000,0.3000,0.3000 0 0 0.5657\nWerner closed forms (3p-1)/2, (3p-1)/4, 2*sqrt(2)*p at p=0.8: 0.7000000000000002 0.3500000000000001 2.2627416997969525\nBell+|00> closed form 2*sqrt(1+p^2) at p=0.5, 0.9: 2.2361 2.6907" }],
      },
      {
        h: "Check 2: the PPT test on 20,000 random states",
        p: [
          "The second check draws 20,000 random two-qubit states of every rank and compares two separate tests of entanglement: a negative eigenvalue of the partial transpose, and a concurrence above zero from Qiskit. For two qubits the theorem of Horodecki and coauthors says the two must agree.",
          "They agreed for all 20,000 states, 18,441 of them entangled. No state had more than one negative eigenvalue. The ratio 2N/C ranged from 0.08 to 1, so negativity and concurrence rank states differently. No state violated CHSH without being entangled, and 11,654 of the entangled states did not violate it, the gap that Werner's 1989 paper is about. The largest CHSH value in the sample was 2.8274, below 2√2. Qiskit's negativity equals the sum of the negative eigenvalues for every state, which is the definition of Vidal and Werner.",
        ],
        code: [{ title: "Check 2: partial transpose against concurrence on random states", code: CHECK2, note: "Output when run for this page on 15 December 2026:\nstates 20000 entangled (C>0) 18441\nPT has a negative eigenvalue exactly when C>0: 20000 of 20000\nlargest number of negative PT eigenvalues seen: 1\nratio 2N/C over entangled states: min 0.0829 max 1.0000\nstates with CHSH>2 but C=0: 0\nentangled states with largest CHSH <= 2: 11654 of 18441\nlargest CHSH value over all states: 2.8274 (2*sqrt(2)=2.8284)\nQiskit negativity differs from sum of negative PT eigenvalues: 0" }],
      },
      {
        h: "Check 3: the CHSH formula against a direct search",
        p: [
          "The third check tests the formula 2√(u1 + u2) without using it. It writes the CHSH value as a function of four measurement directions on the Bloch sphere and maximises it with SciPy's BFGS method from twelve random starting points, then compares the result with the formula.",
          "The search and the formula agree to four decimal places on the Bell state, the white-noise Bell state at p = 0.8, the Bell state mixed with |00⟩ and the 30 degree pure state. For 200 random states the largest gap was 1.8 × 10⁻¹¹. So the lab's CHSH column is the true maximum over settings for ideal measurements, as the Horodecki criterion states.",
        ],
        code: [{ title: "Check 3: Horodecki formula against a numerical search", code: CHECK3, note: "Output when run for this page on 15 December 2026:\nBell state                     formula 2.8284  search 2.8284\nBell with white noise p=0.8    formula 2.2627  search 2.2627\nBell mixed with |00>, p=0.5    formula 2.2361  search 2.2361\ncos30|00>+sin30|11>            formula 2.6458  search 2.6458\n200 random states: largest gap between formula and search = 1.80e-11" }],
      },
      {
        h: "Check 4: noise channels and where entanglement reaches zero",
        p: [
          "The fourth check applies Qiskit's Kraus channels for amplitude damping, phase damping and depolarizing noise, with the same Kraus operators as the lab, to one or both halves of a Bell state, and compares the concurrence with the closed forms in the noise guide. It then finds the depolarizing zero points with a root finder, and looks for a finite zero point of amplitude damping on both qubits for states cos θ |00⟩ + sin θ |11⟩.",
          "All closed forms match at the four noise levels tried. The depolarizing zero points are 0.6667 on one side and 0.4226 on both, equal to 2/3 and 1 − 1/√3. Under amplitude damping on both qubits, the states at 60 and 75 degrees lose all entanglement at γ = 0.5774 and 0.2679, equal to cot θ, while the states at 30 and 45 degrees keep some for every γ below 1. This is the finite-noise disentanglement that Yu and Eberly found in time, seen here at fixed noise levels; the cot θ pattern is a result of this check, not a quotation from their paper.",
        ],
        code: [{ title: "Check 4: Qiskit noise channels and zero points", code: CHECK4, note: "Output when run for this page on 15 December 2026:\nchannel p | Qiskit one side, closed form | Qiskit both sides, closed form\nampdamp      0.2 | 0.8944 0.8944 | 0.6400 0.6400\nampdamp      0.3 | 0.8367 0.8367 | 0.4900 0.4900\nampdamp      0.5 | 0.7071 0.7071 | 0.2500 0.2500\nampdamp      0.8 | 0.4472 0.4472 | 0.0400 0.0400\nphasedamp    0.2 | 0.8944 0.8944 | 0.8000 0.8000\nphasedamp    0.3 | 0.8367 0.8367 | 0.7000 0.7000\nphasedamp    0.5 | 0.7071 0.7071 | 0.5000 0.5000\nphasedamp    0.8 | 0.4472 0.4472 | 0.2000 0.2000\ndepolarizing 0.2 | 0.7000 0.7000 | 0.4600 0.4600\ndepolarizing 0.3 | 0.5500 0.5500 | 0.2350 0.2350\ndepolarizing 0.5 | 0.2500 0.2500 | 0.0000 0.0000\ndepolarizing 0.8 | 0.0000 0.0000 | 0.0000 0.0000\ndepolarizing zero, one side: 0.6667 (2/3 = 0.6667)\ndepolarizing zero, both sides: 0.4226 (1-1/sqrt(3) = 0.4226)\nAmplitude damping on both qubits, state cos t|00> + sin t|11>:\n  theta 30: concurrence stays above zero for every gamma below 1 (C at gamma 0.99: 3.71e-03)\n  theta 45: concurrence stays above zero for every gamma below 1 (C at gamma 0.99: 1.00e-04)\n  theta 60: concurrence reaches zero at gamma = 0.5774 (cot theta = 0.5774)\n  theta 75: concurrence reaches zero at gamma = 0.2679 (cot theta = 0.2679)" }],
      },
      {
        h: "What the checks do not show",
        list: [
          "They test two qubits only. Nothing here checks multipartite entanglement or larger systems, where the partial transpose test is not exact.",
          "Check 2 samples one distribution of random states with one seed. Agreement on 20,000 states is evidence, and the theorem is what makes it exact.",
          "Check 3 uses a local search. It cannot prove the maximum, but agreement to 10⁻¹¹ with a closed formula over 200 states is strong evidence that both are right.",
          "No check tests monotonicity under local operations, distillation or bound entanglement. Those rest on the papers in the sources.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab, Two-qubit states tab: compare the white-noise Bell state at p = 0.8 with check 1", href: "/entanglement-measures-lab" },
      { label: "Lab, Noise tab: depolarizing on both sides near 0.42", href: "/entanglement-measures-lab" },
      { label: "Guide: What the papers report", href: "#what-the-papers-report-on-entanglement" },
    ],
    faq: [
      { q: "What do I need to run the checks?", a: "Python 3 with NumPy, SciPy and Qiskit for checks 1 to 4, and Node.js with the TypeScript compiler for the lab's own values. They were run with Python 3.13, Qiskit 2.6.3 and Node.js 22." },
      { q: "Is Qiskit independent of the lab?", a: "Yes in code: the lab's TypeScript does its own eigenvalue and matrix square root work, and Qiskit's quantum_info module is a separate implementation. Both rest on the same published formulas, so an error in a formula would show in both, which is why check 3 also tests the CHSH formula against a search that does not use it." },
      { q: "How were the random states made?", a: "As G G† divided by its trace, where G is a 4 by k matrix of complex Gaussian numbers and k is chosen from 1 to 4, so the sample has states of every rank. The seed is fixed, so the run can be repeated." },
      { q: "Why does check 2 count so many entangled states?", a: "Rank-one states in the sample are pure, and a random pure state is almost always entangled. Mixed states of higher rank are more often separable. The count describes this sample, not a natural distribution." },
    ],
    related: ["run-an-entanglement-calculation-in-code", "what-the-papers-report-on-entanglement", "negativity-and-the-ppt-criterion"],
  },
  {
    slug: "what-the-papers-report-on-entanglement",
    title: "What the papers report on entanglement measures",
    summary: "What the cited papers establish about the entropy of entanglement, concurrence, the partial transpose test, negativity, the largest CHSH value, bound entanglement and finite-time loss of entanglement, and how each result connects to the lab.",
    minutes: 12,
    sections: [
      {
        h: "Pure states and the entropy of entanglement",
        p: [
          "Bennett, Bernstein, Popescu and Schumacher, in their 1995 paper on concentrating partial entanglement, define the entanglement of a pure state of two systems as the von Neumann entropy of either reduced state, which is the Shannon entropy of the squared Schmidt coefficients. They justify the definition operationally. Given n copies of a partly entangled pure state, local operations can concentrate them into about n times that entropy maximally entangled pairs, with a correction that grows only like log n, and the reverse conversion is possible with classical communication.",
          "The lab's pure-state table is this entropy for cos θ |00⟩ + sin θ |11⟩. The paper gives the reason to call 0.8113 bits at 30 degrees an amount of entanglement: it is the rate at which such states convert to Bell pairs.",
        ],
      },
      {
        h: "Concurrence and entanglement of formation",
        p: [
          "Hill and Wootters, in 1997, gave an exact formula for the entanglement of formation of two-qubit states with at most two nonzero eigenvalues and evidence that it held for all. Wootters then proved it for every two-qubit state. The entanglement of formation is the minimum, over all ways of writing ρ as a mixture of pure states, of the average pure-state entanglement. The result is that it equals ℰ(C), the binary entropy of (1 + √(1 − C²))/2, with C computed from the spin-flipped state ρ̃ = (σy ⊗ σy) ρ* (σy ⊗ σy).",
          "This turns a minimisation over infinitely many decompositions into an eigenvalue calculation, which is what lets the lab show the entanglement of formation of any two-qubit state instantly. The lab's concurrence uses the eigenvalues of √ρ ρ̃ √ρ, one of the equivalent forms the paper gives.",
        ],
      },
      {
        h: "The partial transpose test",
        p: [
          "Peres' 1996 paper observed that the partial transpose of a separable state is again a valid density matrix, so a negative eigenvalue proves entanglement. His example is the singlet mixed with white noise: with singlet weight x the lowest eigenvalue is (1 − 3x)/4, so the state is inseparable for x above 1/3, a much stronger test than Bell's inequality, which holds up to x = 1/√2. The lab's white-noise Bell state reproduces both numbers.",
          "Horodecki and coauthors proved later in 1996 that for two qubits, and for a qubit with a three-level system, the test is also sufficient, and that it is not sufficient in larger systems. Their proof uses positive maps that are not completely positive, the same property of the transpose that the Quantum Channels Lab shows. This is why the lab can label every two-qubit state entangled or separable from one eigenvalue.",
        ],
      },
      {
        h: "Negativity",
        p: [
          "Vidal and Werner, in 2001, proposed the negativity as an entanglement measure that is easy to compute: N = (‖ρ^TA‖₁ − 1)/2, the absolute sum of the negative eigenvalues of the partial transpose, and the log-negativity log₂‖ρ^TA‖₁. They prove that the negativity is an entanglement monotone, meaning it does not increase under local operations and classical communication, and that the log-negativity bounds the entanglement that can be distilled. It needs only standard linear algebra, in any dimension.",
          "The lab's negativity column uses this definition. Check 2 shows that Qiskit's negativity function gives the same number as the sum of negative eigenvalues for all 20,000 random states, and that negativity and concurrence, although both zero for exactly the same two-qubit states, rank entangled states differently.",
        ],
      },
      {
        h: "Bell inequalities and their limits",
        p: [
          "Werner's 1989 paper separated entanglement from Bell violation. He called a state classically correlated if it can be approximated by mixtures of product states, showed that such states admit a hidden-variable model and so satisfy all generalized Bell inequalities, and gave an explicit example showing that the converse is false: there are states that are not classically correlated yet admit such a model.",
          "R., P. and M. Horodecki gave the largest CHSH value of any two-qubit state in 1995, and in their 1996 paper on teleportation and Bell inequalities they restate it with the correlation matrix t_nm = Tr(ρ σn ⊗ σm): Bmax = 2√M(ρ), with M(ρ) the sum of the two largest eigenvalues of TᵀT. They also note that some inseparable states do not violate the CHSH inequality. The lab's CHSH column is this formula, and check 3 confirms it against a direct search.",
        ],
      },
      {
        h: "Distillation and bound entanglement",
        p: [
          "In 1998 Horodecki and coauthors asked whether entanglement can exist that cannot be distilled. They showed that a state from which entanglement can be distilled must fail the partial transpose test, and gave entangled states of two three-level systems that pass it, so nothing can be distilled from them. They also showed that every entangled two-qubit state can be distilled.",
          "This explains a limit of the lab. For two qubits the partial transpose test and distillability agree, so the lab's verdict is complete. In larger systems the same test misses bound entangled states, which is one reason the lab stays with two qubits.",
        ],
      },
      {
        h: "Noise and finite-time disentanglement",
        p: [
          "Yu and Eberly, in 2004, took two entangled qubits, each decaying by spontaneous emission into its own vacuum, and found that the entanglement can disappear completely in a finite time, while each qubit alone decays only in the infinite-time limit. Their example gives a time of ln((2 + √2)/2) lifetimes for one such state. Their 2009 paper in Science names the effect early-stage disentanglement or, more often, entanglement sudden death.",
          "The lab's noise tab shows the same feature at fixed noise strength. Depolarizing noise brings a Bell state to zero concurrence at a finite parameter, and check 4 shows that amplitude damping on both qubits does the same for some partly entangled states but not for a Bell state.",
        ],
      },
      {
        h: "How to read these results",
        list: [
          "The measures were introduced for different questions: the entropy for conversion of pure states, the entanglement of formation for the cost of making a state, the negativity for easy computation, and the CHSH value for tests against local models. They agree on which states are entangled for two qubits and disagree on how much.",
          "Most results here are exact theorems for two qubits. The partial transpose test and the closed formula for concurrence do not carry over to larger systems.",
          "The lab checks the formulas numerically. It does not test the operational meanings, such as distillation or concentration, which rest on the papers.",
        ],
        callout: "Each measure in the lab comes from a specific paper: the entropy from Bennett and coauthors, concurrence from Wootters, the partial transpose test from Peres and the Horodeckis, negativity from Vidal and Werner, and the CHSH maximum from the Horodeckis.",
      },
    ],
    tryIt: [
      { label: "Lab, PPT test tab: a Bell-diagonal state just above and below weight 0.5", href: "/entanglement-measures-lab" },
      { label: "Guide: Check the lab in Python and Qiskit", href: "#check-entanglement-in-python" },
      { label: "Density Matrix Lab", href: "/density-matrix-lab" },
    ],
    faq: [
      { q: "Which paper should I read first?", a: "For two qubits, Wootters' paper on the entanglement of formation gives the formula the lab uses for concurrence, and Peres' paper introduces the partial transpose test with the white-noise singlet as its example. Both are linked in the sources." },
      { q: "Are these papers free to read?", a: "The arXiv versions linked in the sources are free. Werner's 1989 paper is linked through its DOI on the publisher's site." },
      { q: "Why is the review listed if nothing rests on it?", a: "It is a broad survey that covers every measure on this page and many more. Only its abstract was read for this page, so it is listed as further reading and not used as a source for any statement." },
    ],
    related: ["check-entanglement-in-python", "what-is-entanglement-and-how-to-measure-it", "entanglement-and-bell-inequality-violation"],
  },
];
