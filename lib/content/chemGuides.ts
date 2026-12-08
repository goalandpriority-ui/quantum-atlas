export const CHEM_REVIEWED = "December 2026";

export type ChSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  code?: string;
  table?: "curve" | "qubits" | "vqe" | "size";
};

export type ChGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: ChSection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: { label: string; note: string; href?: string }[] = [
  { label: "A. Szabo and N. S. Ostlund, Modern Quantum Chemistry (Dover, 1996)", note: "The standard textbook treatment of the hydrogen molecule in a minimal basis, Hartree-Fock theory and configuration interaction. I recall its tabulated values for H2 at 1.4 bohr, which the lab reproduces. Cited from memory." },
  { label: "W. J. Hehre, R. F. Stewart and J. A. Pople, “Self-consistent molecular-orbital methods. I. Use of Gaussian expansions of Slater-type atomic orbitals,” Journal of Chemical Physics (1969)", note: "As I recall, the source of the STO-nG basis sets. The lab uses the three-Gaussian exponents and coefficients for hydrogen as tabulated in basis-set libraries, and checks them against the textbook energy. Cited from memory." },
  { label: "A. Peruzzo and coauthors, “A variational eigenvalue solver on a photonic quantum processor,” Nature Communications (2014)", note: "As I recall, the first demonstration of the variational quantum eigensolver, on a small molecule. Cited from memory." },
  { label: "P. J. J. O'Malley and coauthors, “Scalable quantum simulation of molecular energies,” Physical Review X (2016)", note: "As I recall, a hardware experiment on the hydrogen molecule with a superconducting device. Cited from memory." },
  { label: "J. R. McClean, J. Romero, R. Babbush and A. Aspuru-Guzik, “The theory of variational hybrid quantum-classical algorithms,” New Journal of Physics (2016)", note: "As I recall, an analysis of the method, including the measurement cost. Cited from memory." },
  { label: "P. Jordan and E. Wigner, “Über das Paulische Äquivalenzverbot,” Zeitschrift für Physik (1928)", note: "The original mapping from fermions to spins. Cited from memory." },
  { label: "M. Reiher and coauthors, “Elucidating reaction mechanisms on quantum computers,” PNAS (2017)", note: "As I recall, an influential estimate of the quantum resources for a nitrogenase active site. I do not quote its figures. Cited from memory." },
];

const DEMO = `import math, itertools
import numpy as np
from scipy.special import erf

# 1. H2 in a minimal basis: three Gaussians per atom, integrals from closed forms
AL = np.array([3.42525091, 0.62391373, 0.1688554]); CF = np.array([0.15432897, 0.53532814, 0.44463454]); NM = (2 * AL / np.pi) ** 0.75
def F0(t): return 1.0 if t < 1e-12 else 0.5 * math.sqrt(math.pi / t) * erf(math.sqrt(t))
def prims(z): return [(AL[i], CF[i] * NM[i], z) for i in range(3)]
def integrals(R):
    fn = [prims(0.0), prims(R)]; S = np.zeros((2, 2)); h = np.zeros((2, 2)); g = np.zeros((2, 2, 2, 2))
    for i in range(2):
        for j in range(2):
            for a, ca, za in fn[i]:
                for b, cb, zb in fn[j]:
                    p = a + b; zp = (a * za + b * zb) / p; K = math.exp(-a * b / p * (za - zb) ** 2); s = (math.pi / p) ** 1.5 * K
                    S[i, j] += ca * cb * s; r = a * b / p
                    h[i, j] += ca * cb * r * (3 - 2 * r * (za - zb) ** 2) * s
                    for zc in (0.0, R): h[i, j] += ca * cb * (-2 * math.pi / p * K * F0(p * (zp - zc) ** 2))
    for i, j, k, l in itertools.product(range(2), repeat=4):
        for a, ca, za in fn[i]:
            for b, cb, zb in fn[j]:
                p = a + b; zp = (a * za + b * zb) / p
                for c, cc, zc in fn[k]:
                    for d, cd, zd in fn[l]:
                        q = c + d; zq = (c * zc + d * zd) / q
                        g[i, j, k, l] += ca * cb * cc * cd * 2 * math.pi ** 2.5 / (p * q * math.sqrt(p + q)) * math.exp(-a * b / p * (za - zb) ** 2 - c * d / q * (zc - zd) ** 2) * F0(p * q / (p + q) * (zp - zq) ** 2)
    s = S[0, 1]; C = np.array([[1, 1], [1, -1]]) / np.sqrt(2 * np.array([[1 + s, 1 - s], [1 + s, 1 - s]]))
    return C.T @ h @ C, np.einsum('ia,jb,kc,ld,ijkl->abcd', C, C, C, C, g), 1 / R, s

# 2. Hartree-Fock and the exact 2 x 2 problem
def energies(R):
    hm, e, en, s = integrals(R)
    H = np.array([[2 * hm[0, 0] + e[0, 0, 0, 0] + en, e[0, 1, 0, 1]], [e[0, 1, 0, 1], 2 * hm[1, 1] + e[1, 1, 1, 1] + en]])
    w, v = np.linalg.eigh(H)
    return H[0, 0], w[0], v[:, 0], H
for R in (0.5, 1.0, 1.4, 2.0, 3.0, 6.0):
    hf, fci, v, H = energies(R)
    print("R=%.1f  HF %.5f  exact %.5f  correlation %.5f  weight of u,u %.2f%%" % (R, hf, fci, fci - hf, 100 * v[1] ** 2))

# 3. the qubit Hamiltonian on four qubits (Jordan-Wigner), its ground energy and number of Pauli terms
I = np.eye(2); X = np.array([[0, 1], [1, 0]]); Y = np.array([[0, -1j], [1j, 0]]); Z = np.diag([1, -1]); lo = np.array([[0, 1], [0, 0]])
def kr(*m):
    out = np.array([[1.0]])
    for x in m: out = np.kron(out, x)
    return out
a = [kr(*[Z if q < j else lo if q == j else I for q in range(4)]) for j in range(4)]; ad = [x.T for x in a]
def qubit_hamiltonian(R):
    hm, e, en, s = integrals(R); sp = [0, 0, 1, 1]; sz = [0, 1, 0, 1]; H = en * np.eye(16)
    for p in range(4):
        for q in range(4):
            if sz[p] == sz[q]: H = H + hm[sp[p], sp[q]] * ad[p] @ a[q]
    for p, q, r, t in itertools.product(range(4), repeat=4):
        if sz[p] == sz[r] and sz[q] == sz[t]: H = H + 0.5 * e[sp[p], sp[r], sp[q], sp[t]] * ad[p] @ ad[q] @ a[t] @ a[r]
    return H
H = qubit_hamiltonian(1.4)
terms = {}
for ls in itertools.product("IXYZ", repeat=4):
    P = kr(*[{"I": I, "X": X, "Y": Y, "Z": Z}[l] for l in ls]); c = (np.trace(P @ H) / 16).real
    if abs(c) > 1e-10: terms["".join(ls)] = c
print("qubit Hamiltonian at R=1.4: %d Pauli terms, lowest eigenvalue %.6f" % (len(terms), np.linalg.eigvalsh(H)[0]))

# 4. one-angle circuit: cos(t)|1100> - sin(t)|0011>, energy by exact expectation and by sampling every term
psi = lambda t: np.eye(16)[12] * math.cos(t) - np.eye(16)[3] * math.sin(t)
def term_exp(lab, t):
    P = kr(*[{"I": I, "X": X, "Y": Y, "Z": Z}[l] for l in lab]); return (psi(t) @ P @ psi(t)).real
E = lambda t: sum(c * term_exp(l, t) for l, c in terms.items())
grid = np.linspace(-0.4, 0.4, 801); best = grid[int(np.argmin([E(t) for t in grid]))]
print("best angle %.3f rad, energy %.6f, Hartree-Fock (angle 0) %.6f" % (best, E(best), E(0.0)))
rng = np.random.default_rng(3)
for shots in (1000, 100000):
    est = []
    for _ in range(300):
        tot = 0.0
        for l, c in terms.items():
            if l == "IIII": tot += c; continue
            plus = rng.binomial(shots, (1 + term_exp(l, best)) / 2); tot += c * (2 * plus / shots - 1)
        est.append(tot)
    print("%6d shots per term: mean %.5f, scatter %.2f millihartree over 300 repeats" % (shots, np.mean(est), 1000 * np.std(est, ddof=1)))`;

const OUT = `R=0.5  HF -0.40333  exact -0.41079  correlation -0.00746  weight of u,u 0.22%
R=1.0  HF -1.06600  exact -1.07897  correlation -0.01297  weight of u,u 0.58%
R=1.4  HF -1.11671  exact -1.13728  correlation -0.02056  weight of u,u 1.27%
R=2.0  HF -1.04917  exact -1.08850  correlation -0.03933  weight of u,u 3.70%
R=3.0  HF -0.88527  exact -0.98516  correlation -0.09988  weight of u,u 15.29%
R=6.0  HF -0.64508  exact -0.93340  correlation -0.28833  weight of u,u 47.35%
qubit Hamiltonian at R=1.4: 15 Pauli terms, lowest eigenvalue -1.137276
best angle 0.113 rad, energy -1.137276, Hartree-Fock (angle 0) -1.116714
  1000 shots per term: mean -1.13750, scatter 3.78 millihartree over 300 repeats
100000 shots per term: mean -1.13726, scatter 0.39 millihartree over 300 repeats`;

export const guides: ChGuide[] = [
  {
    slug: "why-chemistry-is-the-natural-quantum-problem",
    title: "Why chemistry is the natural quantum problem",
    summary: "What it means to compute the energy of a molecule, why the exact problem grows combinatorially, what quantum computers are proposed to do about it, and what a two-electron example can and cannot show.",
    minutes: 7,
    sections: [
      {
        h: "What a molecular energy is",
        p: [
          "A molecule is a set of nuclei and electrons. The nuclei are heavy and slow, so chemists usually fix their positions and ask for the energy of the electrons in the field of the nuclei. That number, as a function of the nuclear positions, is called the potential energy surface. It decides which molecules are stable, how strong bonds are, how fast reactions go and what colours and magnetic properties a substance has. Almost every quantity a chemist wants is a difference between two such energies, and the differences that matter are small. Chemists speak of chemical accuracy, which I recall as about one kilocalorie per mole. In the units of this lab that is 1/627.5 hartree, or about 1.6 millihartree.",
          "The electrons obey the Schrödinger equation, and the equation is exactly known. Its solution is not. For one electron it can be solved on paper. For two or more, the electrons repel one another and their motions are correlated, so no simple product form works. The lab's example, the hydrogen molecule with two electrons, is the smallest case in which the correlation can be seen and measured.",
        ],
      },
      {
        h: "Why the exact problem is hard",
        p: [
          "Describe the electrons with orbitals, one-electron wave functions. A molecule with n spatial orbitals has 2n spin orbitals, because each orbital holds one electron of each spin. With N electrons, the number of ways to choose which spin orbitals are occupied is the number of subsets of size N from 2n, which is a binomial coefficient. The exact ground state is a combination of all those configurations. For H2 in the lab's basis, n = 2 and N = 2, giving 6 configurations, of which 4 have balanced spin. For a molecule with 50 orbitals and 50 electrons the count is of order 10^28.",
          "The exact answer to the problem in a given basis is called full configuration interaction. It is the benchmark every approximate method is judged against, and it is out of reach beyond a few dozen orbitals on the largest classical machines, as I recall from the literature. Practical chemistry therefore uses approximations that keep the important configurations and drop the rest. They work well for many molecules and fail for others, particularly those with several electrons that are strongly correlated, such as bond breaking and some transition-metal complexes.",
        ],
        table: "size",
      },
      {
        h: "What a quantum computer is proposed to do",
        p: [
          "A register of 2n qubits has a state space of the same size as the full configuration space, 2^(2n) dimensions, so the wave function fits naturally. The proposal, going back to Feynman's remark that nature is quantum and so should be simulated with quantum machinery, is to prepare a state close to the ground state on the qubits and to measure the energy. Two broad families exist. Phase estimation, as I recall, can in principle give the energy to high precision if a good starting state is available, and needs a deep, error-corrected circuit. Variational methods use a shallow circuit with adjustable parameters and a classical optimiser, and are aimed at devices without error correction. The lab implements a small version of the second and explains the first only in words.",
          "Whether either will beat the best classical methods on problems of real interest is an open question. Published analyses I recall, including a careful one from 2023 that I cite from memory, urge caution about exponential advantage for ground-state energies of ordinary molecules, since good classical heuristics exist and the required starting states are not obviously easy to prepare. The lab does not settle this and I do not claim it can.",
        ],
      },
      {
        h: "Worked example: counting configurations",
        p: [
          "For H2 in the lab's basis there are four spin orbitals, written g up, g down, u up and u down, where g is the bonding orbital and u the antibonding one. Two electrons can occupy them in 4 choose 2 = 6 ways. Of those, the ones with one up and one down electron are g up with g down, u up with u down, g up with u down, and u up with g down: four in all. By symmetry only two of them mix with the ground state: the one with both electrons in g and the one with both in u. So the problem that looks like 6 states collapses to a 2 by 2 matrix, which is why the lab can give the exact answer by hand-sized arithmetic.",
          "For LiH in a minimal basis the numbers I recall are 6 orbitals and 4 electrons, giving 12 qubits and 495 configurations, with 225 of balanced spin. The count grows quickly with each added orbital. The lab's size table gives these numbers and the larger cases.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Treating the exact answer in a small basis as the exact answer to chemistry. The basis limits it.",
          "Assuming each orbital needs a qubit and nothing else. Each spin orbital does, and the circuit to prepare the state is the expensive part.",
          "Comparing energies without the accuracy that chemistry needs. Differences of a millihartree matter.",
          "Reading the size table as a statement that quantum computers solve chemistry. It says only how large the exact problem is.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Why it gets hard tab, read the determinant counts", href: "/quantum-chemistry-lab" },
      { label: "Lab: Bond curve tab, compare Hartree-Fock and the exact energy", href: "/quantum-chemistry-lab" },
      { label: "Learn: quantum error correction", href: "/learn/quantum-error-correction" },
    ],
    faq: [
      { q: "What does computing a molecular energy mean?", a: "Finding the lowest energy of the electrons for fixed nuclei, as a function of the nuclear positions." },
      { q: "Why is the exact problem hard?", a: "The number of electron configurations grows as a binomial coefficient in the number of spin orbitals." },
      { q: "What is chemical accuracy?", a: "About one kilocalorie per mole, or about 1.6 millihartree. Cited from memory." },
      { q: "How many qubits does H2 need?", a: "Four, one per spin orbital in the minimal basis, though symmetry allows two." },
      { q: "Will quantum computers beat classical chemistry?", a: "That is open. The lab does not settle it." },
    ],
    related: ["hydrogen-molecule-from-gaussians-to-integrals", "hartree-fock-and-what-it-misses", "from-orbitals-to-qubits-the-jordan-wigner-mapping"],
  },
  {
    slug: "hydrogen-molecule-from-gaussians-to-integrals",
    title: "The hydrogen molecule: from Gaussians to integrals",
    summary: "How a basis set turns the Schrödinger equation into a few numbers, what the overlap, kinetic, attraction and repulsion integrals are, how the lab computes them, and how its values compare with the textbook.",
    minutes: 8,
    sections: [
      {
        h: "A basis turns a continuous problem into a finite one",
        p: [
          "The wave function of an electron is a function in three-dimensional space. To work with it on a computer we write it as a combination of a few chosen functions, the basis. The more functions, the better the description and the more expensive the calculation. The smallest sensible choice for H2 is one function on each hydrogen atom, resembling the 1s orbital. Real orbitals decay like exp(−r), but integrals with them are awkward, so chemists replace each one with a sum of three Gaussians, functions that decay like exp(−a r squared). Three Gaussians with fixed exponents and weights approximate the Slater function well. This is the STO-3G basis, from work by Hehre, Stewart and Pople that I cite from memory. The lab uses the exponents 3.42525, 0.62391 and 0.16886 and the weights 0.15433, 0.53533 and 0.44463 as I recall them from basis-set libraries.",
          "Because of the way I recall them, I did not trust the numbers. The lab's check is that the energy computed from them at a bond length of 1.4 bohr, about 0.74 angstrom, should equal the textbook Hartree-Fock value of −1.1167 hartree. It does: the lab gives −1.116714. A wrong exponent or weight would not give it.",
        ],
      },
      {
        h: "The integrals",
        p: [
          "Four kinds of integral appear, all over the two basis functions, which I call A and B. The overlap S measures how much A and B share space. At 1.4 bohr it is 0.6593. The kinetic energy T measures how strongly the function curves. The nuclear attraction V is the energy of an electron in the field of both nuclei. The sum h = T + V is the one-electron energy. The two-electron integrals (ab|cd) measure the repulsion between a charge density ab and a charge density cd. In the textbook values I recall, h for A with A is −1.1204, h for A with B is −0.9584, the repulsion of the density of A with itself is 0.7746, of A with B 0.5697 for the density of A on one electron against B on the other, and the exchange-type one with A and B on both sides 0.2970. The lab's values at 1.4 bohr are −1.1204, −0.9584, 0.7746, 0.5697 and 0.2970, in agreement to the digits shown.",
          "For s-type Gaussians every integral has a closed form with one special function, the Boys function F0, which is an error function in disguise. The lab evaluates it from a series for small and moderate arguments and from its large-argument limit for large ones. I checked it against the error function from SciPy at two arguments, 1 and 5, and the results agree to about 15 digits. The two-electron integrals are sums over 3 to the power 4 = 81 products of Gaussian terms for each of the 16 index combinations.",
        ],
      },
      {
        h: "From two functions to two orbitals",
        p: [
          "Two basis functions make two molecular orbitals. By symmetry, they are the sum and the difference of the two atomic functions, each normalised. The sum, g for gerade, is bonding: electron density piles up between the nuclei. The difference, u for ungerade, is antibonding: it has a node between them. Their coefficients are 1/sqrt(2(1 + S)) and 1/sqrt(2(1 − S)), so the overlap enters the normalisation. No iterative calculation is needed to find them, since symmetry fixes the orbitals, which is unusual and special to this molecule.",
          "Transforming the integrals to the molecular orbitals gives the numbers that matter. At 1.4 bohr, the one-electron energies are −1.2528 for g and −0.4756 for u. The repulsion of two electrons both in g is 0.6746, both in u is 0.6975, one in each is 0.6636, and the exchange integral between g and u is 0.1813. The nuclear repulsion is 1/1.4 = 0.7143. Everything else in the lab is built from these six numbers and the repulsion.",
        ],
      },
      {
        h: "Worked example: the energy of the doubly occupied bonding orbital",
        p: [
          "Put both electrons in g. The energy is twice the one-electron energy plus the repulsion between them plus the nuclear repulsion: 2 × (−1.2528) + 0.6746 + 0.7143 = −1.1167 hartree. That is the Hartree-Fock energy, and it reproduces the textbook value to the digits shown. Put both in u instead and the energy is 2 × (−0.4756) + 0.6975 + 0.7143 = +0.4606. The difference between these two configurations, about 1.58 hartree, is the energy to excite both electrons, and the next guides show how the two mix.",
        ],
        table: "curve",
      },
      {
        h: "What a larger basis would change",
        p: [
          "The lab's basis has one function per atom. Adding more functions per atom, such as a second s-type function of different width and p-type functions that can bend toward the other atom, gives the electrons more freedom, and the energy falls. For H2 the equilibrium energy from accurate calculations is about 0.037 hartree below the lab's, as I recall, which is more than twenty times chemical accuracy. So the lab's absolute numbers are not meant to be compared with experiment. What carries over to larger bases is the structure: the same integrals, the same Hartree-Fock reference, the same correlation problem, only with more orbitals and a larger qubit count. A basis with four orbitals per atom would need 16 spin orbitals for H2, and the number of Pauli terms in its qubit Hamiltonian would be much larger than 15.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Quoting an energy without the basis set. The number depends on it.",
          "Forgetting the nuclear repulsion, which is added to the electronic energy.",
          "Using exponents for a different Slater exponent. The table values already include the factor for hydrogen in a molecule.",
          "Assuming a larger basis changes only the decimals. It changes the correlation energy a great deal.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Bond curve tab, R = 1.4, and read the Hartree-Fock energy", href: "/quantum-chemistry-lab" },
      { label: "Lab: slide R to 0.5 and to 6 and watch the nuclear repulsion", href: "/quantum-chemistry-lab" },
      { label: "Guide: Hartree-Fock and what it misses", href: "/quantum-chemistry-lab/hartree-fock-and-what-it-misses" },
    ],
    faq: [
      { q: "What is a basis set?", a: "A finite set of functions in which the electron wave functions are written." },
      { q: "Why Gaussians?", a: "Their integrals have closed forms. Three of them mimic one Slater orbital." },
      { q: "What is STO-3G?", a: "A minimal basis in which each Slater orbital is a sum of three Gaussians." },
      { q: "How was the lab checked?", a: "Against the textbook energy at 1.4 bohr, which I recall as −1.1167 hartree, and against an independent Python implementation." },
      { q: "Why is there no iteration?", a: "In H2 the orbitals are fixed by symmetry." },
    ],
    related: ["hartree-fock-and-what-it-misses", "configuration-interaction-the-exact-answer-in-a-small-basis", "reproduce-the-quantum-chemistry-lab-in-python"],
  },
  {
    slug: "hartree-fock-and-what-it-misses",
    title: "Hartree-Fock and what it misses",
    summary: "The mean-field picture in which every electron moves in the average field of the others, how it works for H2 near its equilibrium bond length, why it fails when the bond is stretched, and how the correlation energy is defined.",
    minutes: 8,
    sections: [
      {
        h: "The mean-field picture",
        p: [
          "Hartree-Fock theory pretends that each electron moves independently in the average electric field of all the others. The many-electron wave function is then a single arrangement of orbitals, one electron per spin orbital, and the best orbitals are the ones that give the lowest energy. This is a good first approximation for many molecules near their equilibrium geometry, since the electrons repel one another in an average way that a mean field captures. Chemists call what it misses the correlation energy: the difference between the exact energy in a given basis and the Hartree-Fock energy.",
          "For H2 in the lab's basis, the Hartree-Fock state puts one electron of each spin in the bonding orbital g. The energy is 2 h_gg + (gg|gg) + 1/R, which at R = 1.4 bohr is −1.1167 hartree. The exact energy in the same basis is −1.1373. The correlation energy is −0.0206 hartree, which is 20.6 millihartree or about 12.9 kilocalories per mole, nearly thirteen times chemical accuracy. So even in the molecule's happiest geometry, Hartree-Fock is not accurate enough to be useful for chemistry's finer questions.",
        ],
      },
      {
        h: "What happens when the bond is stretched",
        p: [
          "The failure is worse as the atoms move apart. In the lab's table, the correlation energy is −0.0075 at R = 0.5, −0.0130 at 1.0, −0.0206 at 1.4, −0.0393 at 2.0, −0.0999 at 3.0, and −0.2883 at 6.0 bohr. At 6 bohr the Hartree-Fock energy is −0.6451 and the exact energy is −0.9334. Two separate hydrogen atoms in this basis have energy −0.46658 each, so the exact answer goes to −0.93316, which the lab confirms at R = 10 (−0.93316). The Hartree-Fock curve instead goes to about −0.5960 at R = 10, which is 0.337 hartree, or 212 kilocalories per mole, too high. That is not a small error.",
          "The reason is simple to see. Hartree-Fock keeps both electrons in the bonding orbital, which is a half-and-half mixture of the two atomic functions. Even at large separation the wave function says there is a 50 percent chance that both electrons are on the same atom, giving H plus and H minus, which costs a lot of energy. The true state has one electron on each atom. No single arrangement of orbitals can describe that, because the right description needs two configurations at once: both electrons in g, and both in u, combined with equal weight and opposite sign so that the ionic parts cancel.",
        ],
        table: "curve",
      },
      {
        h: "The weight of the second configuration",
        p: [
          "The lab reports how much of the exact state is the doubly excited configuration, both electrons in the antibonding orbital. At R = 0.5 it is 0.22 percent. At 1.0 it is 0.58 percent, at 1.4 it is 1.27 percent, at 2.0 it is 3.70 percent, at 3.0 it is 15.3 percent, and at 6.0 it is 47.4 percent. It tends to 50 percent as the atoms separate. A weight near zero means Hartree-Fock is nearly right. A weight near one half means that Hartree-Fock is the wrong picture altogether, and chemists call such cases strongly correlated.",
          "The two kinds of correlation have names. The small correction near equilibrium is dynamic correlation, the electrons avoiding one another. The large effect of stretching is static or strong correlation, where more than one configuration is needed even for a qualitative picture. Strong correlation is the case in which the proposals for quantum computers are most interesting, since many classical methods are built on a single reference configuration and handle it badly. I cite that framing from memory of the literature.",
        ],
      },
      {
        h: "Worked example: how big an error is 20 millihartree",
        p: [
          "At R = 1.4 the correlation energy is −0.02056 hartree. Divide by chemical accuracy of 0.0016 hartree and the ratio is 12.9. A bond dissociation energy computed from Hartree-Fock for this molecule is wrong not by a few percent but by an amount that changes which reactions are favourable. The bond energy in the lab's basis is the energy at long range minus the energy at equilibrium: exact −0.93316 − (−1.13728) = 0.2041 hartree, or about 128 kilocalories per mole. Hartree-Fock gives, using its own energies at R = 1.4 and its separated-atom limit of −0.5960, a value of 0.5207 hartree, more than twice as big. I computed these numbers with the lab and by hand, and a real calculation would use a larger basis, for which the numbers differ.",
        ],
      },
      {
        h: "Why the electrons are not independent",
        p: [
          "Two electrons repel one another with a force that depends on how far apart they are at each instant. A mean field replaces that instantaneous repulsion by an average over where the other electron might be, and so it cannot let one electron dodge the other. In the stretched molecule this matters most, because the correct picture needs one electron on each atom and the mean field cannot enforce that. The same effect is the origin of the dispersion forces that hold noble gas atoms together, which Hartree-Fock misses altogether, as I recall from the literature. Many practical methods start from Hartree-Fock and add corrections, which work when the starting point is reasonable and fail when it is not, and the weight of the second configuration in the lab is a direct measure of which case you are in.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Believing Hartree-Fock is exact for two electrons. It is not: two electrons repel in a correlated way.",
          "Describing the stretched molecule with one configuration and trusting the result.",
          "Mixing up the correlation energy, defined within one basis, with the error against experiment, which also depends on the basis.",
          "Using the energy at one geometry to judge a method. The curve shows the failure.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Bond curve tab, R = 0.5 then 3 then 6, and read the antibonding weight", href: "/quantum-chemistry-lab" },
      { label: "Lab: compare the correlation energy in millihartree with chemical accuracy at R = 1.4", href: "/quantum-chemistry-lab" },
      { label: "Guide: Configuration interaction", href: "/quantum-chemistry-lab/configuration-interaction-the-exact-answer-in-a-small-basis" },
    ],
    faq: [
      { q: "What is Hartree-Fock?", a: "A method in which each electron moves in the average field of the others and the state is a single arrangement of orbitals." },
      { q: "What is the correlation energy?", a: "The exact energy in a basis minus the Hartree-Fock energy." },
      { q: "Why does Hartree-Fock fail for a stretched H2?", a: "It forces both electrons into the bonding orbital, which keeps an ionic part that the true state does not have." },
      { q: "What is strong correlation?", a: "A case in which several configurations are needed even for a qualitative description." },
      { q: "How big is the error at equilibrium?", a: "In the lab, about 20.6 millihartree, around 13 times chemical accuracy." },
    ],
    related: ["hydrogen-molecule-from-gaussians-to-integrals", "configuration-interaction-the-exact-answer-in-a-small-basis", "the-variational-principle-and-a-one-angle-circuit"],
  },
  {
    slug: "configuration-interaction-the-exact-answer-in-a-small-basis",
    title: "Configuration interaction: the exact answer in a small basis",
    summary: "How mixing the ground configuration with the doubly excited one gives the exact energy of H2 in the lab's basis, the 2 by 2 matrix behind it, how the mixing grows with bond length, and why this is the benchmark for larger methods.",
    minutes: 8,
    sections: [
      {
        h: "Mixing configurations",
        p: [
          "Instead of insisting on one arrangement of electrons, configuration interaction writes the state as a sum of all arrangements allowed by the symmetry. In the minimal basis for H2 there are two that matter: both electrons in g, which I call D1, and both in u, which I call D2. The other two balanced-spin arrangements, with one electron in each orbital, have the wrong symmetry to mix with them. The state is c1 D1 + c2 D2, and the energy is the lowest eigenvalue of the matrix of the Hamiltonian between D1 and D2.",
          "The matrix has three numbers. H11 is the energy of D1, which is the Hartree-Fock energy, −1.11671 at R = 1.4. H22 is the energy of D2, +0.46058. The off-diagonal element H12 is the exchange integral between g and u, (gu|gu) = 0.18126. Its meaning is the repulsion energy that moves a pair of electrons from g to u together. It is positive, so the lowest state mixes D1 with a small amount of D2 of opposite sign, which lowers the energy. The lab checks all three against a second implementation.",
        ],
      },
      {
        h: "The solution",
        formula: ["E = (H11 + H22)/2 − sqrt( ((H11 − H22)/2)^2 + H12^2 )"],
        p: [
          "For a 2 by 2 symmetric matrix the lowest eigenvalue is the one above, which is an algebraic fact. At R = 1.4 the mean of H11 and H22 is −0.32807, half the difference is −0.78864, and the square root of 0.78864 squared plus 0.18126 squared is 0.80921. So E = −0.32807 − 0.80921 = −1.13728. The lab prints −1.137276, the same to the digits shown, and it agrees with the textbook value I recall.",
          "The coefficients follow. At R = 1.4 the ground state is 0.9937 of D1 and −0.1127 of D2, so the weight of D2 is 0.0127, or 1.27 percent, which is the number in the lab's table. As R grows, H22 − H11 shrinks relative to H12 and the mixing grows towards the equal weights of the separated atoms, where the weight of D2 reaches 50 percent.",
        ],
      },
      {
        h: "Why it is called exact, and in what sense",
        p: [
          "The answer is exact for the lab's basis. It is the lowest energy that any state built from these two orbitals and two electrons can have, and no better answer exists in that space. It is not exact for the real molecule, because a bigger basis allows a lower energy. For H2 the true energy at the equilibrium distance is lower than the lab's, which I recall as about −1.174 hartree from accurate calculations, and I cite that from memory. So the minimal-basis error is about 0.037 hartree. This is a reminder that a small basis fails in its own way, separate from the failure of Hartree-Fock.",
          "The exactness within a basis makes configuration interaction the benchmark. When a new method is tested, its energy is compared with the full answer in the same basis, and the difference is attributed to the method, not to the basis. In the lab the same principle is used: the quantum circuit of the later guides is judged against this number.",
        ],
        table: "curve",
      },
      {
        h: "Worked example: the same calculation at R = 6",
        p: [
          "At 6 bohr, H11 is the Hartree-Fock energy −0.6451, and the exact energy is −0.9334. The correlation energy is −0.2883, which is 14 times its size at R = 1.4, since 0.2883 / 0.0206 = 14. The weight of D2 is 47.4 percent, nearly equal to the weight of D1. In this regime a calculation that kept only D1 would have the wrong answer by a third of a hartree. The mixing is not a small correction. It is the physics. A method that cannot treat several configurations on equal terms cannot describe the dissociation of this simplest of molecules.",
        ],
      },
      {
        h: "What happens in larger systems",
        p: [
          "In a bigger basis the matrix grows with the number of configurations, and with it the cost of finding its lowest eigenvalue. The matrix is sparse and its lowest eigenvalue can be found without storing it, but the vector itself has as many entries as there are configurations, and that is the combinatorial number of the first guide. This is the bottleneck. On a quantum computer the vector is stored in the amplitudes of the qubits, and the question is whether a short circuit can prepare a good approximation to it. For H2 it can, with one angle.",
        ],
      },
      {
        h: "Reading the matrix",
        p: [
          "The 2 by 2 matrix shows a pattern common in quantum mechanics. Two states, D1 at −1.1167 and D2 at +0.4606, are coupled by an element of 0.1813. The coupling pushes the lower level down and the upper level up, by an amount that is large when the two levels are close and small when they are far apart. At R = 1.4 the levels are 1.58 hartree apart, so the shift of the lower one is only 0.0206. At large R the two diagonal elements approach each other relative to the coupling, and the shift grows. The same two-level picture explains the splitting of energy levels in many other systems, and I mention it so that the lab's numbers do not look like a special feature of chemistry. They are the generic behaviour of a coupled pair.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Calling the configuration-interaction energy the true energy of the molecule. It is exact only in the chosen basis.",
          "Including configurations that cannot mix by symmetry and expecting them to change the answer.",
          "Treating the weight of D2 as a probability that the molecule is ionic. It measures a different thing: the mixing needed to remove the ionic part.",
          "Forgetting the nuclear repulsion in H11 and H22.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Bond curve tab, R = 1.4, read the weight of the antibonding configuration", href: "/quantum-chemistry-lab" },
      { label: "Lab: R = 6, and compare with the 50 percent limit", href: "/quantum-chemistry-lab" },
      { label: "Guide: The variational principle and a one-angle circuit", href: "/quantum-chemistry-lab/the-variational-principle-and-a-one-angle-circuit" },
    ],
    faq: [
      { q: "What is configuration interaction?", a: "Writing the state as a combination of electron arrangements and finding the lowest energy of that combination." },
      { q: "Why only two configurations for H2?", a: "Symmetry. The others do not mix with the ground state." },
      { q: "Is the answer exact?", a: "Exact in the chosen basis, not for the real molecule." },
      { q: "How is it found?", a: "As the lowest eigenvalue of a 2 by 2 matrix, which has a closed form." },
      { q: "What does the weight of the second configuration tell me?", a: "How far the molecule is from the single-configuration picture of Hartree-Fock." },
    ],
    related: ["hartree-fock-and-what-it-misses", "from-orbitals-to-qubits-the-jordan-wigner-mapping", "the-variational-principle-and-a-one-angle-circuit"],
  },
  {
    slug: "from-orbitals-to-qubits-the-jordan-wigner-mapping",
    title: "From orbitals to qubits: the Jordan-Wigner mapping",
    summary: "How four spin orbitals become four qubits, how creation and annihilation operators turn into matrices, how the Hamiltonian becomes a sum of 15 Pauli strings, and what the coefficients mean.",
    minutes: 8,
    sections: [
      {
        h: "One qubit per spin orbital",
        p: [
          "The simplest way to put a molecule on qubits is to give every spin orbital a qubit. The qubit is 0 if the orbital is empty and 1 if it holds an electron. For H2 in the lab's basis the four spin orbitals are g up, g down, u up and u down, so there are four qubits, and the state of the two-electron ground configuration, both electrons in g, is |1100>. The doubly excited configuration, both in u, is |0011>. Both are among the 16 basis states of four qubits, and the Hamiltonian is a 16 by 16 matrix.",
          "Electrons are fermions, which means that exchanging two of them flips the sign of the wave function. Qubits do not do that. The mapping that builds the sign in is the one by Jordan and Wigner, which I cite from memory from their paper of 1928. To annihilate an electron in orbital j, apply a Z gate to all the qubits before j, which counts the sign from the electrons in front, and then lower qubit j from 1 to 0. Creation is the transpose. The lab builds these as 16 by 16 matrices from Kronecker products and checks that they obey the anticommutation rules of fermions.",
        ],
      },
      {
        h: "Writing the Hamiltonian",
        p: [
          "In second quantisation the electronic Hamiltonian is a sum over pairs of orbitals of the one-electron energy times a creation and an annihilation operator, plus half the sum over quadruples of the two-electron integrals times two creations and two annihilations, plus the nuclear repulsion as a constant. The lab builds it from the six molecular integrals: one-electron energies and four repulsions. The spin structure means that only terms in which spins match survive. Substituting the Jordan-Wigner matrices gives the 16 by 16 matrix directly.",
          "The lowest eigenvalue of this matrix over the whole 16-dimensional space is −1.137276 hartree at R = 1.4, equal to the exact answer of the previous guide. The next eigenvalues, −0.5385 twice, belong to states with one electron, the hydrogen molecular ion in two spin states, and the matrix also contains the zero-electron, three-electron and four-electron sectors. The full qubit Hamiltonian describes them all. Particle number is not fixed by the qubits, which is something an algorithm must watch.",
        ],
      },
      {
        h: "Pauli strings",
        p: [
          "Any 16 by 16 matrix is a sum of products of the four single-qubit matrices I, X, Y and Z, one on each qubit. There are 4 to the power 4 = 256 such strings, and the coefficient of each is the trace of the string times the matrix, divided by 16. For the H2 Hamiltonian only 15 of the 256 coefficients are not zero. They are the identity, four terms with a single Z, six with two Z gates, and four with two X and two Y gates. The lab computes the decomposition and, in an independent Python script, found the same 15 strings with coefficients that agree to 8e-16.",
          "At R = 1.4 bohr the coefficients are these, in hartree, with the qubits numbered 0 to 3 in the order g up, g down, u up, u down. The identity has −0.09816. The single-Z terms are +0.17128 on each g qubit and −0.22304 on each u qubit. The Z-Z terms are +0.16865 between the two g qubits, +0.17437 between the two u qubits, +0.12058 between a g and a u qubit of the same spin, and +0.16589 between a g and a u qubit of opposite spin. The four terms with two X and two Y gates have magnitude 0.04531, two positive and two negative. The equal magnitudes reflect symmetry, and the symmetry is what lets published work reduce the problem to two qubits, which I recall as a standard trick and do not use here.",
        ],
        table: "qubits",
      },
      {
        h: "What the terms mean",
        list: [
          "The Z terms are diagonal. They count which orbitals are occupied and give the energy of each configuration, including the repulsion between occupied orbitals.",
          "The X and Y terms are the exchange terms. They move a pair of electrons from g to u together and are what makes the ground state a mixture of D1 and D2.",
          "The identity is the offset. It includes the nuclear repulsion and parts of the electron terms.",
          "The number of terms matters on hardware, since each group of commuting terms needs its own set of measurements.",
        ],
      },
      {
        h: "Worked example: the energy of the Hartree-Fock state",
        p: [
          "For the state |1100>, the Z operators on qubits 0 and 1 have the value −1 (those qubits are 1), and on qubits 2 and 3 they have +1. The X and Y strings change the state and have expected value zero. So the energy is the sum of the identity term, −0.09816, the two g single-Z terms, 2 × 0.17128 × (−1) = −0.34256, the two u single-Z terms, 2 × (−0.22304) × (+1) = −0.44608, the g-g term, +0.16865 × (+1), the u-u term, +0.17437 × (+1), and the four mixed pairs, each with value −1, which give −(2 × 0.12058 + 2 × 0.16589) = −0.57294. The total is −0.09816 − 0.34256 − 0.44608 + 0.16865 + 0.17437 − 0.57294 = −1.11672 hartree. That is the Hartree-Fock energy of the lab, −1.116714, to the rounding of five-digit coefficients, so the Pauli terms and the integrals describe the same state.",
          "The check is worth doing for any mapping. The pairing of strings and qubits depends on the qubit ordering, and a hand sum with a wrong ordering gives a plausible wrong number. Comparing with an independent number such as the Hartree-Fock energy catches it.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Forgetting the Z strings that carry the fermion signs.",
          "Mixing qubit orderings between the Hamiltonian and the state.",
          "Assuming the qubit Hamiltonian fixes the number of electrons. It does not.",
          "Counting terms for a larger molecule from H2. The number grows roughly as the fourth power of the number of orbitals, as I recall.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Qubit Hamiltonian tab, R = 1.4, read the 15 terms", href: "/quantum-chemistry-lab" },
      { label: "Lab: slide R and watch which coefficients change sign", href: "/quantum-chemistry-lab" },
      { label: "Guide: The variational principle and a one-angle circuit", href: "/quantum-chemistry-lab/the-variational-principle-and-a-one-angle-circuit" },
    ],
    faq: [
      { q: "What is the Jordan-Wigner mapping?", a: "A way to represent fermion operators as products of Pauli matrices, with Z strings that carry the exchange signs." },
      { q: "How many qubits does H2 need?", a: "Four in the straightforward mapping, one per spin orbital." },
      { q: "How many Pauli terms does the H2 Hamiltonian have?", a: "15 in the lab's basis at any bond length, with coefficients that depend on R." },
      { q: "Does the qubit Hamiltonian fix the number of electrons?", a: "No. It acts on all particle-number sectors, and the ground state of the whole matrix happens to have two electrons here." },
      { q: "Can the problem be reduced to fewer qubits?", a: "Yes, using symmetries. I recall two qubits being used in published experiments." },
    ],
    related: ["configuration-interaction-the-exact-answer-in-a-small-basis", "the-variational-principle-and-a-one-angle-circuit", "measurement-cost-shots-and-chemical-accuracy"],
  },
  {
    slug: "the-variational-principle-and-a-one-angle-circuit",
    title: "The variational principle and a one-angle circuit",
    summary: "Why any trial state gives an energy at or above the true ground energy, how a parameterised circuit and a classical optimiser exploit it, why one angle is enough for H2, and what the energy landscape looks like.",
    minutes: 8,
    sections: [
      {
        h: "The variational principle",
        p: [
          "Take any state of the electrons, however it was obtained, and compute the average energy of the Hamiltonian in that state. The result can never be lower than the true ground-state energy. The reason is that any state is a mixture of the energy eigenstates, and the average energy of a mixture is a weighted average of the eigenvalues, which cannot fall below the smallest. This is the variational principle. It turns the search for the ground state into a minimisation: adjust the trial state until its average energy is as low as possible, and the result is an upper bound that tightens as the trial state improves.",
          "A variational quantum algorithm uses a quantum computer to prepare the trial state and to estimate its energy, and a classical computer to adjust the parameters. I recall the method as the variational quantum eigensolver, first demonstrated on a small molecule by Peruzzo and coauthors in 2014, and I cite that from memory. The quantum part is a circuit of a few gates with adjustable angles. The measurement part gives the energy as a sum of the averages of Pauli strings, which the previous guide wrote down.",
        ],
      },
      {
        h: "The circuit for H2",
        p: [
          "The ground state of H2 in the lab's basis is a mixture of two configurations, D1 with both electrons in g and D2 with both in u. A trial state with one angle is cos(theta) D1 − sin(theta) D2. At theta = 0 it is the Hartree-Fock state and at larger angles it mixes in D2. The average energy is cos squared times H11 plus sin squared times H22 minus 2 sin cos times H12, which is the algebra of the 2 by 2 problem from the fourth guide. On hardware the state is made by preparing D1 with two X gates and applying a short sequence of gates that rotates the pair of electrons from g to u by the angle. I describe the idea and do not give a gate-level circuit, which I have not built or run.",
          "At R = 1.4 the numbers are H11 = −1.11671, H22 = +0.46058 and H12 = 0.18126. At theta = 0 the energy is H11 = −1.11671. At theta = 0.05 it is −1.13087, at 0.113 it is −1.13728, the minimum, and at 0.2 it is −1.12504. At 0.4 it is −1.00755, well above the Hartree-Fock value. The best angle is 0.113 radians, which has sin squared of 0.0127, the weight of D2 from before. So one number is enough to reach the exact energy.",
        ],
        table: "vqe",
      },
      {
        h: "Why one angle is enough here, and why it is not enough in general",
        p: [
          "H2 in this basis has a two-dimensional active space, so the ground state is one point on a circle, fixed by one angle. In a bigger molecule the space has many more dimensions, and a circuit with a handful of parameters can reach only a small part of it. The ansatz, the form of the circuit, has to be chosen with care. Too simple and it cannot reach the ground state, so the answer is too high. Too complicated and the optimisation becomes hard, since the landscape of the energy against many angles can have flat regions and false minima. I recall that flat regions, called barren plateaus, are an established difficulty for deep random circuits, and I cite that from memory. The lab's one-angle landscape has none of this, and it should not suggest that larger cases are as easy.",
        ],
      },
      {
        h: "Worked example: following the optimiser",
        p: [
          "Start at theta = 0 and take small steps along the slope. The slope of the energy at theta = 0 is −2 H12 = −0.36252 per radian, so the energy falls as theta increases. A step of 0.05 gives −1.13087, an improvement of 14 millihartree. From 0.05 the slope is smaller, and the next steps get shorter until the minimum at 0.113. A classical optimiser needs only a handful of energy evaluations here. With noisy evaluations the picture changes: when the scatter of one estimate is 4 millihartree, as in the next guide, two angles whose true energies differ by less than that cannot be reliably told apart, and a simple optimiser wanders near the minimum instead of settling on it. I describe this from the numbers and have not simulated a particular optimiser.",
        ],
      },
      {
        h: "Hardware-efficient and chemistry-inspired circuits",
        p: [
          "Two broad ways to choose the circuit are described in the literature I recall. A chemistry-inspired circuit builds the trial state from the excitations that chemistry says should matter, such as moving a pair of electrons from g to u, which is what the lab's one angle does. It has few parameters and a clear meaning, and it can need many gates. A hardware-efficient circuit uses the gates that the device does best, in layers with adjustable angles, with no chemical meaning. It is shorter, but it may not conserve the number of electrons and may have a harder landscape. The choice trades the depth of the circuit against the difficulty of the optimisation, and for larger molecules it is an active research question. I cite this from memory of the literature, and the lab implements only the first kind.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Calling the variational energy the ground-state energy. It is an upper bound until the trial state reaches the ground state.",
          "Assuming a few-parameter circuit reaches the ground state of a large molecule.",
          "Reading a smooth one-angle curve as evidence about landscapes in many dimensions.",
          "Ignoring measurement noise when the optimiser compares nearby angles.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Variational circuit tab, R = 1.4, move the angle and watch the energy", href: "/quantum-chemistry-lab" },
      { label: "Lab: set the shots to 100 and press Measure again several times", href: "/quantum-chemistry-lab" },
      { label: "Guide: Measurement cost, shots and chemical accuracy", href: "/quantum-chemistry-lab/measurement-cost-shots-and-chemical-accuracy" },
    ],
    faq: [
      { q: "What is the variational principle?", a: "Any trial state has an average energy at or above the ground-state energy." },
      { q: "What does the circuit do?", a: "It prepares a trial state with adjustable angles, and the angles are tuned to lower the measured energy." },
      { q: "Why does one angle suffice for H2?", a: "Because the active space has two configurations, so the ground state is fixed by one angle." },
      { q: "What is the best angle at R = 1.4?", a: "0.113 radians in the lab's basis." },
      { q: "Does this scale to large molecules?", a: "Not automatically. The choice of circuit and the optimisation both get harder." },
    ],
    related: ["configuration-interaction-the-exact-answer-in-a-small-basis", "measurement-cost-shots-and-chemical-accuracy", "reproduce-the-quantum-chemistry-lab-in-python"],
  },
  {
    slug: "measurement-cost-shots-and-chemical-accuracy",
    title: "Measurement cost, shots and chemical accuracy",
    summary: "Why a quantum computer estimates an energy only to a statistical precision, how the number of shots needed grows as the inverse square of the target error, what the lab's term-by-term estimate costs for H2, and how grouping and other tricks change it.",
    minutes: 8,
    sections: [
      {
        h: "An energy is an average of many measurements",
        p: [
          "A quantum computer does not read out an energy. It prepares the state, measures each qubit, and returns a string of zeros and ones. The value of a Pauli string, which is plus or minus one on each run, is averaged over many runs. The more runs, the closer the average gets to the true expectation. The energy is then a weighted sum of such averages, with the coefficients of the previous guides. Each run is a shot, and the number of shots is the main cost of a variational calculation, since the circuit has to be prepared again for every one.",
          "The error of an average of N independent runs of a variable with variance v is the square root of v divided by N. A single Pauli measurement has outcomes plus and minus one with probabilities (1 + p)/2 and (1 − p)/2, where p is the true expectation, so its variance is 1 − p squared. The lab estimates the energy by measuring each of the 14 non-constant Pauli terms separately, each with the same number of shots, and adding up with the coefficients. The variance of the sum is then the sum of the coefficient squared times 1 − p squared, divided by the number of shots. This is my own simple model.",
        ],
      },
      {
        h: "The numbers for H2",
        p: [
          "At the best angle for each bond length, the expected scatter of an energy estimate is about 3.7 to 4.2 millihartree for 1,000 shots per term. At R = 1.4 it is 3.97 millihartree. With 100,000 shots it is a tenth of that, 0.397. I checked the model in two ways. In the lab's own code, 400 repeated estimates at 1,000 shots had a standard deviation of 3.94 millihartree and a mean of −1.13720 against the exact −1.13728. In an independent Python script with a different random generator, 300 repeats gave 3.78 millihartree at 1,000 shots and 0.39 at 100,000, and means of −1.13750 and −1.13726. All are within the sampling error of the formula.",
          "Chemical accuracy is about 1.6 millihartree. The scatter at 1,000 shots is 2.5 times too large. Because the error falls as one over the square root of the shots, getting from 3.97 to 1.6 needs (3.97/1.6) squared = 6.2 times more shots, about 6,200 per term, and getting to 0.16 millihartree, ten times better, needs a hundred times more, 620,000. A single energy estimate for one angle needing 14 terms times 6,200 shots is about 87,000 runs. An optimiser needs many such estimates.",
        ],
        table: "vqe",
      },
      {
        h: "What reduces the cost",
        list: [
          "Grouping. Pauli strings that commute can be measured at the same time, in the same runs. The 15 terms of H2 fall into a few commuting groups, as I recall, so far fewer than 14 separate measurement settings are needed. The lab does not group, and its cost is therefore an upper bound for this method.",
          "Smarter allocation. Terms with larger coefficients deserve more shots. The best allocation puts shots in proportion to the size of each coefficient times its standard deviation.",
          "Using the symmetry to reduce the number of terms and the number of qubits.",
          "Better estimators. Methods that use classical shadows or similar ideas, which I recall from the literature, trade a different cost for a different kind of precision.",
        ],
      },
      {
        h: "Worked example: how long would it take",
        p: [
          "Suppose one shot, including preparation and readout, takes 100 microseconds, a figure I use only for illustration. An estimate with 6,200 shots on each of 14 terms is 86,800 shots, or 8.7 seconds. An optimiser that needs 100 energy evaluations then takes about 15 minutes for H2 at chemical accuracy. That is for the smallest molecule. For a molecule with many orbitals the number of Pauli terms grows roughly as the fourth power of the number of orbitals, as I recall, and the coefficients and variances change, so the measurement cost can grow steeply. I recall analyses that found the measurement cost to be a serious obstacle for variational chemistry on near-term devices, and I cite that from memory and do not quote figures.",
        ],
      },
      {
        h: "What the model leaves out",
        list: [
          "Hardware noise. Real gates and readout have errors, and the measured averages are biased, not just scattered.",
          "The cost of finding the best angle, which needs many estimates at different angles.",
          "Correlations between measurements when terms are grouped.",
          "Error mitigation methods, which I recall can remove some bias at the price of more shots.",
        ],
      },
      {
        h: "Shots against circuit runs",
        p: [
          "A subtle point is that a measurement is only as good as the state it measures. If the circuit has errors, the state is not the intended one, and the energy is biased no matter how many shots are taken. The shot count can be made as large as one likes, while the bias stays. This is why the early hardware experiments on H2 that I recall used error mitigation and comparisons with exact values, and why the lab separates the two ideas: the scatter is a statistical matter that more shots cure, and the bias is a hardware matter that more shots do not.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Believing more shots remove all error. They remove only the statistical part.",
          "Forgetting that halving the error needs four times the shots.",
          "Comparing the lab's separate-term cost with a grouped one as if they were the same method.",
          "Taking the 87,000 runs for H2 as typical. It is the smallest case.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Variational circuit tab, set the shots to 1000 and read the scatter", href: "/quantum-chemistry-lab" },
      { label: "Lab: raise the shots until the line for 1.6 millihartree shows a number near 1", href: "/quantum-chemistry-lab" },
      { label: "Learn: quantum error correction", href: "/learn/quantum-error-correction" },
    ],
    faq: [
      { q: "What is a shot?", a: "One run of the circuit followed by one measurement of the qubits." },
      { q: "How does the error scale with shots?", a: "As one over the square root of the number of shots." },
      { q: "What is chemical accuracy in these units?", a: "About 1.6 millihartree." },
      { q: "How many shots does H2 need in the lab's model?", a: "About 6,200 per term for 1.6 millihartree at R = 1.4." },
      { q: "Can the cost be reduced?", a: "Yes, by grouping commuting terms, better allocation and symmetry. The lab does not." },
    ],
    related: ["the-variational-principle-and-a-one-angle-circuit", "from-orbitals-to-qubits-the-jordan-wigner-mapping", "reproduce-the-quantum-chemistry-lab-in-python"],
  },
  {
    slug: "reproduce-the-quantum-chemistry-lab-in-python",
    title: "Reproduce the quantum chemistry lab in Python with NumPy",
    summary: "A script that computes the H2 integrals from Gaussians, the Hartree-Fock and exact energies, the 15-term qubit Hamiltonian and the one-angle energy with sampled measurements, with its real output.",
    minutes: 7,
    sections: [
      {
        h: "Why a second implementation",
        p: [
          "The lab computes its integrals, energies and qubit Hamiltonian in TypeScript with closed-form formulas for Gaussian functions. A mistake in a formula, such as a missing factor in one integral, would change the energies a little and would be hard to see by eye. The check is to write the same calculation again, independently, with NumPy and SciPy, and compare. I did that for the six bond lengths in the table. The Hartree-Fock energy, the exact energy, the correlation energy and the six molecular-orbital integrals agree to a largest difference of 3e-14. The 16 by 16 qubit Hamiltonian built in the second implementation has the same lowest eigenvalue, −1.137276, and the same 15 nonzero Pauli strings, with coefficients agreeing to 8e-16.",
          "A second kind of check does not depend on code. The textbook values for H2 at 1.4 bohr, which I recall from Szabo and Ostlund, are an overlap of 0.6593, one-electron integrals of −1.1204 and −0.9584, repulsion integrals of 0.7746, 0.5697 and 0.2970, and a Hartree-Fock energy of −1.1167. The lab reproduces all of them. I cite the textbook values from memory, so that comparison is as good as my memory, and the agreement of eight numbers makes a memory error unlikely.",
        ],
      },
      {
        h: "The script",
        code: DEMO,
      },
      {
        h: "Output from one run",
        p: [
          "This is the output from running the script for this guide. The first part has no random numbers. The last two lines use a fixed seed, so a rerun with the same library versions gives the same numbers. The whole script takes under a minute.",
        ],
        code: OUT,
      },
      {
        h: "How to read it",
        list: [
          "Energies: the six bond lengths give the same Hartree-Fock, exact and correlation energies as the lab's table, and the weight of the doubly excited configuration rises from 0.22 percent to 47.35 percent.",
          "Qubit Hamiltonian: 15 Pauli terms and a lowest eigenvalue of −1.137276, equal to the exact energy.",
          "Circuit: the best angle is 0.113 radians, the energy there is −1.137276, and the Hartree-Fock energy at angle zero is −1.116714.",
          "Sampling: 1,000 shots per term give a scatter of 3.78 millihartree over 300 repeats, against the model's 3.97. 100,000 shots give 0.39, against 0.397. The difference at 1,000 shots is about 1.2 standard errors of a scatter estimated from 300 repeats, which is ordinary.",
        ],
      },
      {
        h: "How the blocks fit together",
        p: [
          "The first block computes the integrals over the six-term sums of Gaussians. The function F0 stands for the Boys function. It is the only special function needed and SciPy supplies it through the error function. The transformation to the molecular orbitals uses the symmetric and antisymmetric combinations with the overlap in their normalisation, and einsum applies it to all four indices of the repulsion integrals at once. The second block builds the 2 by 2 matrix and diagonalises it. The third builds the 16 by 16 Hamiltonian from creation and annihilation matrices and expands it in Pauli strings. The fourth makes the one-angle state from two basis vectors of the 16-dimensional space, finds the best angle by scanning, and samples each Pauli term from a binomial distribution with the correct probability.",
          "The blocks use different routes to the same energy: the 2 by 2 matrix and the 16 by 16 matrix. Their agreement, to six decimals, is itself a check on the Jordan-Wigner construction, since the large matrix knows nothing about the simplification by symmetry that the small one uses. A mistake in a sign of one creation operator would show up as a different lowest eigenvalue.",
        ],
      },
      {
        h: "What the script does not show",
        p: [
          "It does not run a circuit. The state is a vector of 16 numbers, and the circuit is only described in words. It does not model noise in gates or readout. It does not go beyond H2 in a minimal basis, because the integrals are hand-coded for s-type Gaussians on a line, and a larger molecule needs a proper integral library, which I did not use. The agreement shows that the lab's arithmetic is right. It says nothing about how a quantum computer would perform on a bigger molecule.",
        ],
      },
      {
        h: "Worked example: changing the script",
        list: [
          "Change the list of bond lengths to a finer grid and plot the exact energy to find the minimum. I did not run this variant. The lab's slider suggests the minimum is near 1.4 bohr, which is 0.74 angstrom, and the textbook equilibrium value I recall is close to that.",
          "Replace the shot counts by 10,000 and compare the scatter with the model, which predicts about 1.26 millihartree. I did not run that either.",
          "Change the angle to a few values and compare the energy from the sampled estimate with the exact curve. The sampling error should follow the model at each angle.",
        ],
      },
      {
        h: "Limits and common mistakes",
        list: [
          "Reading agreement as evidence about quantum advantage. It checks the arithmetic only.",
          "Comparing a scatter estimated from 300 repeats with the model to three digits. The estimate itself has a few percent of error.",
          "Using the hand-coded integrals for anything but H2 in this basis.",
          "Forgetting that the basis limits the answer: a larger basis gives a lower energy.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Bond curve tab, compare with the first six lines of output", href: "/quantum-chemistry-lab" },
      { label: "Lab: Qubit Hamiltonian tab, check the 15 terms", href: "/quantum-chemistry-lab" },
      { label: "Guide: Measurement cost, shots and chemical accuracy", href: "/quantum-chemistry-lab/measurement-cost-shots-and-chemical-accuracy" },
    ],
    faq: [
      { q: "Do I need a chemistry package?", a: "No. The script uses NumPy and SciPy for the error function only." },
      { q: "How long does it take?", a: "Under a minute." },
      { q: "Will I get the same numbers?", a: "The energies, yes. The sampled lines depend on the seed and library versions." },
      { q: "Why check with the textbook values?", a: "They are independent of both implementations, though I recall them from memory." },
      { q: "Can I use it for other molecules?", a: "No. It is written for H2 in a minimal basis." },
    ],
    related: ["measurement-cost-shots-and-chemical-accuracy", "hydrogen-molecule-from-gaussians-to-integrals", "from-orbitals-to-qubits-the-jordan-wigner-mapping"],
  },
];

export function getGuide(slug: string): ChGuide | undefined {
  return guides.find((g) => g.slug === slug);
}
