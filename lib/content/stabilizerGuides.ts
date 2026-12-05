export const STAB_REVIEWED = "December 2026";

export type StSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  code?: string;
  table?: "statemap" | "count" | "entropy" | "cost";
};

export type StabGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: StSection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: { label: string; note: string; href?: string }[] = [
  { label: "D. Gottesman, “Stabilizer codes and quantum error correction” (PhD thesis, 1997)", note: "Introduced the stabilizer formalism for quantum codes.", href: "/research/gottesman-stabilizer-codes-thesis-1997" },
  { label: "D. Gottesman, “The Heisenberg representation of quantum computers” (1998)", note: "Showed that Clifford circuits on stabilizer states can be tracked efficiently. Cited from memory." },
  { label: "S. Aaronson and D. Gottesman, “Improved simulation of stabilizer circuits” (2004)", note: "The tableau method with destabilizers used in this lab. Cited from memory." },
  { label: "M. Nielsen and I. Chuang, Quantum Computation and Quantum Information, chapter 10", note: "Textbook treatment of stabilizer codes and the Gottesman–Knill theorem." },
  { label: "M. Hein, J. Eisert and H. Briegel, “Multiparty entanglement in graph states” (2004)", note: "Graph and cluster states as stabilizer states. Cited from memory." },
  { label: "A. Fattal, T. Cubitt, Y. Yamamoto, S. Bravyi and I. Chuang, “Entanglement in the stabilizer formalism” (2004)", note: "The rank formula for entanglement entropy. Cited from memory." },
  { label: "S. Bravyi and A. Kitaev, “Universal quantum computation with ideal Clifford gates and noisy ancillas” (2005)", note: "Magic states, the resource that lifts Clifford circuits to universality.", href: "/research/bravyi-kitaev-magic-states-2005" },
];

const DEMO = `# Minimal Aaronson-Gottesman tableau simulator: H, S, CNOT, Z measurement, entropy, and a search that counts stabilizer states.
import random

class Tab:
    def __init__(self, n):
        self.n = n
        self.x = [[0] * n for _ in range(2 * n + 1)]
        self.z = [[0] * n for _ in range(2 * n + 1)]
        self.r = [0] * (2 * n + 1)
        for i in range(n):
            self.x[i][i] = 1            # destabilizer i is X_i
            self.z[n + i][i] = 1        # stabilizer i is Z_i
    def copy(self):
        t = Tab(self.n)
        t.x = [row[:] for row in self.x]; t.z = [row[:] for row in self.z]; t.r = self.r[:]
        return t
    def h(self, a):
        for i in range(2 * self.n):
            self.r[i] ^= self.x[i][a] & self.z[i][a]
            self.x[i][a], self.z[i][a] = self.z[i][a], self.x[i][a]
    def s(self, a):
        for i in range(2 * self.n):
            self.r[i] ^= self.x[i][a] & self.z[i][a]
            self.z[i][a] ^= self.x[i][a]
    def cx(self, a, b):
        for i in range(2 * self.n):
            self.r[i] ^= self.x[i][a] & self.z[i][b] & (self.x[i][b] ^ self.z[i][a] ^ 1)
            self.x[i][b] ^= self.x[i][a]
            self.z[i][a] ^= self.z[i][b]
    def rowsum(self, h, i):             # row h <- row i * row h
        def g(x1, z1, x2, z2):
            if not x1 and not z1: return 0
            if x1 and z1: return z2 - x2
            if x1: return z2 * (2 * x2 - 1)
            return x2 * (1 - 2 * z2)
        e = 2 * self.r[h] + 2 * self.r[i]
        for j in range(self.n):
            e += g(self.x[i][j], self.z[i][j], self.x[h][j], self.z[h][j])
            self.x[h][j] ^= self.x[i][j]; self.z[h][j] ^= self.z[i][j]
        self.r[h] = 0 if e % 4 == 0 else 1
    def measure_z(self, a, rng):
        n = self.n
        p = next((i for i in range(n, 2 * n) if self.x[i][a]), None)
        if p is not None:                                   # outcome is a fair coin
            for i in range(2 * n):
                if i != p and self.x[i][a]: self.rowsum(i, p)
            self.x[p - n], self.z[p - n], self.r[p - n] = self.x[p][:], self.z[p][:], self.r[p]
            self.x[p] = [0] * n; self.z[p] = [0] * n; self.z[p][a] = 1
            self.r[p] = rng.randint(0, 1)
            return self.r[p], True
        sc = 2 * n                                          # outcome is fixed by the state
        self.x[sc] = [0] * n; self.z[sc] = [0] * n; self.r[sc] = 0
        for i in range(n):
            if self.x[i][a]: self.rowsum(sc, i + n)
        return self.r[sc], False
    def row(self, i):
        return ("-" if self.r[i] else "+") + "".join("IXZY"[self.x[i][j] + 2 * self.z[i][j]] for j in range(self.n))
    def stabilizers(self):
        return [self.row(self.n + i) for i in range(self.n)]
    def entropy(self, A):               # rank of the generators restricted to A, minus |A|
        rows = [sum((self.x[self.n + i][q] << (2 * c)) | (self.z[self.n + i][q] << (2 * c + 1)) for c, q in enumerate(A)) for i in range(self.n)]
        rank = 0
        for b in range(2 * len(A)):
            piv = next((k for k in range(rank, len(rows)) if rows[k] >> b & 1), None)
            if piv is None: continue
            rows[rank], rows[piv] = rows[piv], rows[rank]
            for k in range(len(rows)):
                if k != rank and rows[k] >> b & 1: rows[k] ^= rows[rank]
            rank += 1
        return rank - len(A)
    def canonical(self):                # reduced row echelon form of the stabilizer rows
        t = self.copy(); n = t.n; k = n
        for arr in (t.x, t.z):
            for col in range(n):
                piv = next((i for i in range(k, 2 * n) if arr[i][col]), None)
                if piv is None: continue
                for M in (t.x, t.z): M[piv], M[k] = M[k], M[piv]
                t.r[piv], t.r[k] = t.r[k], t.r[piv]
                for m in range(n, 2 * n):
                    if m != k and arr[m][col]: t.rowsum(m, k)
                k += 1
        return tuple(t.stabilizers())

def ghz(n):
    t = Tab(n); t.h(0)
    for i in range(n - 1): t.cx(i, i + 1)
    return t

t = ghz(4)
print("GHZ(4) stabilizers:", " ".join(t.stabilizers()))
print("entropy of qubit 0 | rest:", t.entropy([0]), "   of qubits 0,1 | rest:", t.entropy([0, 1]))
rng = random.Random(3)
print("measure all four:", [t.measure_z(q, rng) for q in range(4)])

def count_states(n):
    gates = [("h", a) for a in range(n)] + [("s", a) for a in range(n)] + [("cx", a, b) for a in range(n) for b in range(n) if a != b]
    start = Tab(n); seen = {start.canonical()}; frontier = [start]
    while frontier:
        nxt = []
        for tb in frontier:
            for g in gates:
                u = tb.copy(); getattr(u, g[0])(*g[1:])
                key = u.canonical()
                if key not in seen: seen.add(key); nxt.append(u)
        frontier = nxt
    return len(seen)

print("stabilizer states found by search:", {n: count_states(n) for n in (1, 2, 3)})
print("formula 2^n * prod(2^k + 1):", {n: 2 ** n * eval("*".join(str(2 ** k + 1) for k in range(1, n + 1))) for n in (1, 2, 3)})
`;

export const guides: StabGuide[] = [
  {
    slug: "what-is-the-stabilizer-formalism",
    title: "What is the stabilizer formalism?",
    summary: "Instead of listing 2^n amplitudes, describe a state by n Pauli operators that leave it unchanged. For a large and important family of states this is exact, tiny, and fast to update.",
    minutes: 9,
    sections: [
      {
        h: "A different way to name a state",
        p: [
          "The usual description of an n-qubit state is a list of 2^n complex amplitudes. For 50 qubits that is more than a quadrillion numbers. The stabilizer formalism describes certain states in a completely different way: by listing operations that leave the state unchanged.",
          "Take two qubits in the Bell state (|00⟩ + |11⟩)/√2. Apply X to both qubits and you get the same state back. Apply Z to both and you get the same state back. We say that X⊗X and Z⊗Z stabilize it. Two short strings, XX and ZZ, are enough to pin down the whole state. Every other fact about it, including its entanglement, can be read from those strings.",
        ],
      },
      {
        h: "The precise definition",
        p: [
          "The Pauli operators on n qubits are the tensor products of I, X, Y and Z, with a sign. They square to the identity and any two either commute or anticommute. A set of n independent Pauli operators that all commute with each other, and whose product group does not contain minus the identity, has exactly one common +1 eigenvector. That vector is a stabilizer state, and the n operators are its generators.",
          "In the lab the generators are written as strings such as +XX and +ZZ for the Bell state, +XXX, +ZZI and +IZZ for the three-qubit GHZ state, and +XZIII, +ZXZII, +IZXZI, +IIZXZ and +IIIZX for a five-qubit linear cluster state. The lab’s Circuit tab builds each of these by adding gates, and the tests confirm that the amplitudes of every state it builds really are +1 eigenvectors of every generator, checked against an independent full state-vector simulation over 300 random circuits and about 1,200 generators.",
        ],
        formula: ["Bell state:  +XX, +ZZ", "GHZ on 3 qubits:  +XXX, +ZZI, +IZZ", "|0⟩ on one qubit:  +Z        |+⟩:  +X        |+i⟩:  +Y"],
      },
      {
        h: "The six single-qubit states",
        p: [
          "On one qubit there are exactly six stabilizer states: the +1 and −1 eigenstates of X, Y and Z. They are the six points where the Bloch sphere meets its axes. The table lists each with its stabilizer, and shows what the four basic gates H, S, X and Z do to it. Every entry is again one of the six. A state outside the set, such as the point halfway between |+⟩ and |+i⟩ on the equator, is not a stabilizer state. That kind of state, reached by a T gate, is what the formalism cannot describe.",
        ],
        table: "statemap",
      },
      {
        h: "Why this is worth knowing",
        list: [
          "It is a compact language. Entangled states that look complicated in amplitudes, such as GHZ states, cluster states and the code states of every stabilizer error-correcting code, have short descriptions.",
          "It is fast to simulate. A tableau of about 4n² bits follows Clifford circuits exactly, so a laptop can follow thousands of qubits where a state vector would need more memory than exists.",
          "It underlies error correction. Stabilizer codes, including the surface code, are defined by commuting Pauli generators, and measuring those generators is how errors are found.",
          "It marks a boundary. Clifford circuits are easy for classical computers, so any quantum advantage must come from gates outside the set.",
        ],
        callout: "A stabilizer state is named by n commuting Pauli strings. Short, exact, and updated cheaply by Clifford gates.",
      },
    ],
    tryIt: [
      { label: "Lab, Circuit and tableau tab: press the GHZ preset and read the three generators", href: "/stabilizer-formalism-lab" },
      { label: "Dictionary: Clifford group", href: "/dictionary/clifford-group" },
      { label: "Dictionary: GHZ state", href: "/dictionary/ghz-state" },
    ],
    faq: [
      { q: "Is a stabilizer state a special kind of state?", a: "Yes. There are finitely many of them for each n, while the set of all states is a continuum. They include Bell, GHZ and cluster states and all the code states of stabilizer codes." },
      { q: "Why n generators?", a: "Each independent generator halves the dimension of the common eigenspace. Starting from 2^n dimensions, n of them leave exactly one." },
      { q: "What is the sign for?", a: "It distinguishes states such as |+⟩ (+X) and |−⟩ (−X), which share the same Pauli string but differ in eigenvalue." },
    ],
    related: ["clifford-gates-and-the-tableau", "measuring-in-the-stabilizer-picture", "stabilizer-codes-and-error-correction"],
  },
  {
    slug: "clifford-gates-and-the-tableau",
    title: "Clifford gates and the tableau",
    summary: "A Clifford gate sends Pauli operators to Pauli operators, so updating a state means rewriting n short strings. The tableau stores them with their partners, and this guide shows the rules and what they cost.",
    minutes: 10,
    sections: [
      {
        h: "Clifford gates",
        p: [
          "A gate U is a Clifford gate if conjugating any Pauli operator by it gives another Pauli operator. The Hadamard H, the phase gate S and the CNOT are Clifford gates, and together they generate all of them. X, Y and Z are Clifford gates too, being products of these.",
          "That property is exactly what the formalism needs. If a state is stabilized by P, then after applying U it is stabilized by U P U†, which is again a Pauli string. So a Clifford gate acts on a stabilizer state by rewriting its generators, one at a time.",
        ],
        formula: ["H:   X → Z,   Z → X,   Y → −Y", "S:   X → Y,   Y → −X,   Z → Z", "CNOT (control 0, target 1):   XI → XX,   IX → IX,   ZI → ZI,   IZ → ZZ"],
      },
      {
        h: "Seeing the rules act",
        p: [
          "The table of single-qubit states applies these rules. Start from |+⟩, which has stabilizer +X. After S it has stabilizer +Y, which is the state |+i⟩. After H it has +Z, which is |0⟩. Start from |+i⟩, stabilizer +Y: after S the stabilizer is −X, which is |−⟩, and after H it is −Y, which is |−i⟩. Each result in the table is read from the lab’s simulator, and each agrees with these rules.",
          "For two qubits, a Bell pair is built by H on qubit 0 and then a CNOT. Start with +ZI and +IZ. H turns the first into +XI. The CNOT turns XI into XX and IZ into ZZ. The result, +XX and +ZZ, is the Bell state, found without writing a single amplitude.",
        ],
        table: "statemap",
      },
      {
        h: "The tableau",
        p: [
          "The lab stores a state as a tableau, the method of Aaronson and Gottesman. It is a table with 2n rows. Each row is a Pauli string, kept as two bit-rows (which positions have X and which have Z) and a sign bit. The last n rows are the stabilizer generators. The first n rows are the destabilizers, one partner for each generator: a Pauli that anticommutes with its own generator and commutes with all the others. Starting from |0…0⟩ the generators are Z₀, …, Zₙ₋₁ and the destabilizers are X₀, …, Xₙ₋₁.",
          "The destabilizers are extra bookkeeping, but they pay for themselves. They make it cheap to decide whether a measurement is certain or random, as the next guide shows, and the whole 2n rows together record what the circuit does to every Pauli, so they describe the Clifford operation itself, not just one state. The lab counts Clifford operations by counting distinct tableaus: 24 for one qubit and 11,520 for two, which agree with the closed form.",
        ],
      },
      {
        h: "What an update costs",
        p: [
          "To apply a gate, each of the 2n rows is updated in a few bit operations that touch only the columns of the qubits involved. A Hadamard swaps the X and Z bits in one column and flips the sign where both were set. An S gate adds the X bit into the Z bit. A CNOT adds one X column into another and one Z column back, with a sign rule. The cost is a few operations per row, so of order n for any gate. The lab counts it as 6n bit operations, which is 600 at n = 100 and 6,000 at n = 1,000.",
          "The rules are simple enough to fit in a short program, and the Python script in the last guide implements all of them in under a hundred lines.",
        ],
        callout: "A Clifford gate rewrites Pauli strings. The tableau holds 2n of them as bits, and each gate touches only a few columns.",
      },
    ],
    tryIt: [
      { label: "Lab, Circuit and tableau tab: add H on qubit 0 then CNOT 0,1 and compare with the rules", href: "/stabilizer-formalism-lab" },
      { label: "Lab: tick Show destabilizers to see the partner rows", href: "/stabilizer-formalism-lab" },
      { label: "Circuit builder: Bell state example", href: "/circuit-builder/examples/bell-state" },
    ],
    faq: [
      { q: "Is T a Clifford gate?", a: "No. T maps X to a combination of X and Y, which is not a single Pauli. That is why T is the gate that lets quantum circuits do more than stabilizer ones." },
      { q: "Why are Y gates and signs needed?", a: "Y = iXZ, so the tableau tracks both X and Z bits and the sign. A position with both bits set is a Y." },
      { q: "Do global phases matter?", a: "No. The stabilizer description fixes the state up to a global phase, and the lab counts Cliffords modulo global phase." },
    ],
    related: ["what-is-the-stabilizer-formalism", "measuring-in-the-stabilizer-picture", "counting-stabilizer-states-and-cliffords"],
  },
  {
    slug: "measuring-in-the-stabilizer-picture",
    title: "Measuring in the stabilizer picture",
    summary: "A Pauli measurement of a stabilizer state is either certain or a fair coin, and the tableau tells which at once. This guide shows the rule, how the state changes, and the checks that confirm it.",
    minutes: 9,
    sections: [
      {
        h: "Two cases",
        p: [
          "Measure qubit a in the Z basis. Look at the stabilizer generators. If every generator commutes with Z on qubit a, then Z on qubit a, or its negative, is already in the stabilizer group, and the outcome is certain. If some generator anticommutes with it, the outcome is 0 or 1 with chance one half each.",
          "In the tableau this is a check of one column: does any stabilizer row have an X bit on qubit a? If none does, the outcome is certain. If at least one does, the outcome is random. No probabilities are computed, because for stabilizer states they can only be 0, 1/2 or 1.",
        ],
      },
      {
        h: "What the state becomes",
        p: [
          "When the outcome is random, the generator that anticommuted is replaced by plus or minus Z on qubit a, according to the result. Any other generators that also anticommuted are multiplied by the first so they commute again. The old generator becomes the destabilizer partner. The new state is again a stabilizer state, and the cost is of order n² bit operations in the worst case, since up to 2n rows may need to be combined, each of length n.",
          "When the outcome is certain, nothing changes in the state. To find the answer, the tableau multiplies together the generators whose destabilizer partners have an X bit on qubit a. The product is plus or minus Z on that qubit, and its sign is the outcome. This is why the destabilizers are kept.",
        ],
      },
      {
        h: "Example: collapsing a GHZ state",
        p: [
          "Take the four-qubit GHZ state with generators +XXXX, +ZZII, +IZZI and +IIZZ. Measure qubit 0 in the Z basis. One generator, +XXXX, has an X on qubit 0, so the outcome is a fair coin. After it the generators become ±ZIII, +ZZII, +IZZI and +IIZZ, which together force every qubit to the measured value. Measure qubit 1: no generator has an X on it, so the outcome is certain and equal to the first. The same holds for qubits 2 and 3.",
          "The Python script in the last guide does exactly this, and prints the four outcomes as 0 and then three certain zeros. The lab’s GHZ demo does it for hundreds of qubits: for a 200-qubit GHZ state, all 200 outcomes are equal and 199 of them were certain.",
        ],
      },
      {
        h: "How it was checked",
        list: [
          "For 320 random Clifford states on 2 to 5 qubits the tableau’s verdict, random or certain, was compared with the exact chance of outcome 0 from a full state-vector simulation. Every case agreed: a chance of exactly one half exactly when the tableau said random, and 0 or 1 when it said certain.",
          "After each measurement the new stabilizer generators were checked against the collapsed state vector. All were +1 eigenvectors.",
          "Measuring the same qubit a second time was always certain and always gave the same result.",
          "A measurement in the X basis is done as H, then Z measurement, then H. The lab offers both.",
        ],
        callout: "A Pauli measurement of a stabilizer state is a fair coin or a certainty, never anything in between. The tableau knows which by looking at one column.",
      },
    ],
    tryIt: [
      { label: "Lab, Circuit and tableau tab: GHZ preset, then Measure Z on 0, then Measure Z on 1", href: "/stabilizer-formalism-lab" },
      { label: "Lab, Cost tab: build a 200-qubit GHZ state and measure every qubit", href: "/stabilizer-formalism-lab" },
      { label: "Teleportation Lab: Bell states and the Bell measurement", href: "/quantum-teleportation-lab/bell-states-and-the-bell-measurement" },
    ],
    faq: [
      { q: "Can I measure in any basis?", a: "Any Pauli basis. Measuring X, Y or Z on a qubit, or a product of Paulis, works the same way. Measurements in other bases fall outside the formalism." },
      { q: "Where does the randomness come from?", a: "The lab draws a pseudo-random bit from a seeded generator, so results are repeatable. A real device would produce a true random outcome." },
      { q: "Why is the partial collapse still a stabilizer state?", a: "Because measuring a Pauli and keeping the generators that commute with it, plus the measured operator, always gives n commuting independent Paulis." },
    ],
    related: ["clifford-gates-and-the-tableau", "entanglement-from-the-generators", "the-cost-of-simulation-and-gottesman-knill"],
  },
  {
    slug: "entanglement-from-the-generators",
    title: "Entanglement from the generators",
    summary: "The entanglement entropy of a stabilizer state across any cut is a whole number, found as the rank of a small bit matrix. This guide gives the rule and measures GHZ, cluster, Bell-pair and random states.",
    minutes: 10,
    sections: [
      {
        h: "The rank rule",
        p: [
          "For a stabilizer state on n qubits, take the n generators and keep only the columns that belong to a chosen set A of qubits. That gives a table of bits with n rows and 2|A| columns, one X column and one Z column per qubit. The entanglement entropy between A and the rest is the rank of that table, over arithmetic modulo 2, minus |A|, in bits.",
          "For the Bell pair with generators XX and ZZ, take A as the first qubit. The restricted rows are X and Z, which are independent, so the rank is 2 and the entropy is 2 − 1 = 1 bit. For the product state |00⟩ with generators ZI and IZ, the restricted rows are Z and nothing, rank 1, entropy 0.",
          "The result is always a whole number, and never more than the smaller of |A| and n − |A|. The lab checks the rule against the exact purity of the reduced state from a full state-vector simulation, on 965 random cuts of random states of 2 to 6 qubits. Every one agreed to rounding error.",
        ],
        formula: ["S(A) = rank( generators restricted to A ) − |A|    (bits, rank over GF(2))"],
      },
      {
        h: "Measured on eight qubits",
        p: [
          "The table lists the entropy across each prefix cut for several states on eight qubits. A product state has none. A GHZ state has exactly one bit across every cut, which is why GHZ states are fragile but not deeply entangled. A linear cluster state also has one bit across every cut, since each neighbouring pair is linked once. Four Bell pairs give one bit across a cut that splits a pair and none across a cut between pairs, so the entropy alternates.",
          "Random Clifford states are different. They are produced by circuits of 48 layers, six per qubit, with a fixed seed, and the table gives the mean over 400 of them. Near the middle cut the mean is about 3.1 bits where the largest possible is 4, and the cuts near the ends are within a fraction of a bit of their limits. Random stabilizer states are close to maximally entangled across large cuts, but not quite.",
        ],
        table: "entropy",
      },
      {
        h: "How depth builds entanglement",
        p: [
          "In the lab’s Entanglement tab, set the state to a random Clifford circuit and move the depth slider. With zero layers there is no entanglement. With one layer per qubit the average entropy across the middle cut of eight qubits is only about 1.3 bits. By three layers per qubit it is about 2.8, by six it is about 3.1, and by twelve there is no further change. In a separate run on twelve qubits the middle cut saturates near 5.15 bits out of a possible 6 (this page’s own simulation, 400 samples). The pattern is the usual one: entanglement spreads at a rate set by the circuit, then saturates just below the maximum.",
        ],
      },
      {
        h: "Why bits are always whole numbers",
        p: [
          "Entropy of a general mixed state can be any real number. For a stabilizer state, the reduced state on A is a uniform mixture over the subgroup of stabilizers supported on A, so all its nonzero eigenvalues are equal, each 2^−s for some whole s. That makes every Rényi entropy equal and a whole number of bits. A quantity that normally needs a full density matrix is read from a matrix of bits.",
        ],
        callout: "Entropy across a cut of a stabilizer state is the rank of the restricted generators minus the size of the cut. GHZ and cluster states have one bit across every cut. Random Clifford states come close to the limit.",
      },
    ],
    tryIt: [
      { label: "Lab, Entanglement tab: compare GHZ, cluster and Bell pairs on 8 qubits", href: "/stabilizer-formalism-lab" },
      { label: "Lab: random Clifford at depth 0, 1, 3 and 6", href: "/stabilizer-formalism-lab" },
      { label: "Entanglement visualizer: measuring entanglement", href: "/entanglement-visualizer/measuring-entanglement" },
    ],
    faq: [
      { q: "Why is a GHZ state only one bit across every cut?", a: "Its generators beyond the all-X one are neighbouring ZZ pairs, which only link a qubit to its neighbour. Cutting anywhere severs one such link and one global X string." },
      { q: "Do all entanglement measures reduce to this?", a: "This is the entropy of the reduced state. Other measures, such as distillable entanglement or negativity, can differ for mixed states and are not computed here." },
      { q: "Does the rule work for mixed states?", a: "No. It is for pure stabilizer states. Mixed stabilizer states need a different treatment." },
    ],
    related: ["measuring-in-the-stabilizer-picture", "counting-stabilizer-states-and-cliffords", "stabilizer-codes-and-error-correction"],
  },
  {
    slug: "counting-stabilizer-states-and-cliffords",
    title: "Counting stabilizer states and Clifford operations",
    summary: "There are exactly 6 stabilizer states on one qubit, 60 on two and 1,080 on three. This guide gives the formulas, shows the exhaustive searches that confirm them, and explains why the count matters.",
    minutes: 8,
    sections: [
      {
        h: "The formulas",
        p: [
          "The number of stabilizer states on n qubits is 2^n multiplied by the product of (2^k + 1) for k from 1 to n. The number of Clifford operations on n qubits, ignoring a global phase, is 2^(n² + 2n) times the product of (4^j − 1) for j from 1 to n. I give both formulas as I recall them from the literature, and the lab checks them against searches rather than trusting them.",
        ],
        formula: ["stabilizer states:   2^n × ∏ₖ (2^k + 1)   →  6, 60, 1,080, 36,720, …", "Clifford operations:   2^(n²+2n) × ∏ⱼ (4^j − 1)   →  24, 11,520, 92,897,280, …"],
      },
      {
        h: "Checked by exhaustive search",
        p: [
          "The lab starts from |0…0⟩ and applies H, S and CNOT in every possible way, naming each state by the reduced echelon form of its generators so that two circuits reaching the same state are recognised. The search stops when no new state appears.",
          "For one qubit it finds 6 states. For two qubits it finds 60. For three qubits it finds 1,080. For four qubits, in this page’s own test run, it finds 36,720. All four match the formula. For Clifford operations, naming each by its full tableau, destabilizers included, the search finds 24 for one qubit and 11,520 for two, matching the formula. Three qubits would need about 93 million tableaus, so only the formula is given.",
        ],
        table: "count",
      },
      {
        h: "What the numbers say",
        list: [
          "The set of stabilizer states is tiny. On three qubits there are 1,080 out of a continuum, and on ten qubits the formula gives about 9 × 10^19, still a countable set sitting inside a continuum of states in a 1,024-dimensional Hilbert space.",
          "Clifford operations are more numerous than states because many operations give the same state from |0…0⟩, and because a state fixes only the stabilizer half of a tableau.",
          "Even so, the Clifford group is finite and can be sampled efficiently, and the tableau makes it cheap to compute the inverse of a random Clifford circuit. Those are among the reasons randomized benchmarking uses Clifford circuits.",
        ],
        p: [
          "The two-qubit number, 11,520, is the one people usually quote when counting the two-qubit Clifford gates used in benchmarking: there the group is taken modulo phase and the 11,520 elements are sorted into classes by how many CNOTs they need. That is a standard fact and I give it from memory.",
        ],
        callout: "6, 60, 1,080 and 36,720 stabilizer states for one to four qubits, found by search and equal to 2^n ∏(2^k + 1). Clifford operations: 24 and 11,520 for one and two qubits.",
      },
    ],
    tryIt: [
      { label: "Lab, How many states tab: compare the formula with the search for n up to 3", href: "/stabilizer-formalism-lab" },
      { label: "Dictionary: Randomized benchmarking", href: "/dictionary/randomized-benchmarking" },
      { label: "Dictionary: Clifford group", href: "/dictionary/clifford-group" },
    ],
    faq: [
      { q: "Why does the search use canonical form?", a: "Different generator lists can describe the same state. Reducing to echelon form gives one name per state, so the count is of states and not of lists." },
      { q: "Are there more stabilizer states than just products of single-qubit ones?", a: "Yes, by a wide margin. Three qubits have 1,080 stabilizer states, of which only 6 × 6 × 6 = 216 are products of single-qubit stabilizer states." },
      { q: "Is the Clifford group a continuous group?", a: "No. It is finite for every n, unlike the full unitary group." },
    ],
    related: ["clifford-gates-and-the-tableau", "entanglement-from-the-generators", "the-cost-of-simulation-and-gottesman-knill"],
  },
  {
    slug: "the-cost-of-simulation-and-gottesman-knill",
    title: "The cost of simulation and the Gottesman–Knill theorem",
    summary: "Clifford circuits on stabilizer states can be simulated classically in polynomial time. This guide gives the numbers, a 400-qubit demonstration, and what the theorem does and does not say about quantum advantage.",
    minutes: 10,
    sections: [
      {
        h: "The theorem",
        p: [
          "The Gottesman–Knill theorem says that a quantum circuit built from stabilizer-state preparation, Clifford gates and Pauli measurements can be simulated efficiently on a classical computer. The tableau of the previous guides is the proof in the form of a program: its memory grows as n² and each gate or measurement takes polynomial time.",
          "The table puts numbers on it. A tableau for 50 qubits has about 10,000 bits. A state vector for the same 50 qubits has 2^50 amplitudes, 18 petabytes at 16 bytes each. At 100 qubits the tableau is about 40,000 bits and the state vector is 2 × 10^31 bytes. A gate on the tableau takes about 6n bit operations. A gate on the state vector touches all 2^n amplitudes.",
        ],
        table: "cost",
      },
      {
        h: "A demonstration",
        p: [
          "The lab’s Cost tab builds a GHZ state on 50, 100, 200 or 400 qubits and measures every qubit. The 200-qubit run gives 200 equal outcomes, with the first one a fair coin and the remaining 199 certain, because the first measurement fixed them. In this page’s own test, a 400-qubit run, building the state and measuring all 400 qubits, took about 0.12 seconds in a Node.js process on the machine that built the page, so the timing on your device will differ. No state-vector simulator could hold even a 60-qubit version of the same state.",
        ],
      },
      {
        h: "What the theorem does not say",
        list: [
          "It does not say quantum computers have no advantage. It says Clifford circuits alone are not enough. Add a single non-Clifford gate such as T and the circuits become universal.",
          "It does not say that circuits with a few T gates are hard. Methods exist that extend stabilizer simulation, at a cost that grows exponentially with the number of non-Clifford gates, so circuits with a handful are still easy and circuits with hundreds are not. I do not give the best known constants here because I have not verified them.",
          "It does not cover most noise. Pauli noise keeps a stabilizer state a stabilizer state, up to randomised Pauli corrections, so the simulator can include it. Amplitude damping and other non-Pauli channels cannot be tracked directly.",
        ],
      },
      {
        h: "Why this shapes the whole field",
        p: [
          "Stabilizer simulation is how error-correcting codes are studied at scale. A simulation of a surface code with hundreds of qubits and many rounds of checks is a Clifford circuit with Pauli noise, and the tableau handles it. The fault-tolerant machines that people hope to build handle Clifford operations cheaply, on the code, and pay heavily for the non-Clifford gates, using magic states made in separate factories. In designs for large algorithms those factories often take a large share of the machine. The lab’s own boundary is the same as the field’s: everything it can do cheaply is Clifford, and what it cannot do cheaply is where the interesting quantum computing begins.",
        ],
        callout: "Clifford circuits on stabilizer states cost about n² bits and n operations per gate. A state vector costs 2^n. The advantage of quantum computing has to come from outside the Clifford set.",
      },
    ],
    tryIt: [
      { label: "Lab, Cost of simulation tab: 400-qubit GHZ, measure every qubit", href: "/stabilizer-formalism-lab" },
      { label: "Future: magic states and non-Clifford gates", href: "/future/magic-states-non-clifford-future" },
      { label: "Dictionary: Magic state distillation", href: "/dictionary/magic-state-distillation" },
    ],
    faq: [
      { q: "Is Gottesman–Knill a proof that quantum computers are not faster?", a: "No. It proves that a restricted family of circuits is easy to simulate. Universal quantum computation needs gates outside that family." },
      { q: "Can classical computers simulate circuits with a few T gates?", a: "Yes, at a cost that grows exponentially with the number of T gates, so a handful is easy. The exact growth rate depends on the method." },
      { q: "Why do error-correcting codes use this?", a: "Their circuits are Clifford with Pauli errors, so the tableau simulates them at large scale, which is how thresholds are studied." },
    ],
    related: ["measuring-in-the-stabilizer-picture", "stabilizer-codes-and-error-correction", "run-a-stabilizer-simulation-in-code"],
  },
  {
    slug: "stabilizer-codes-and-error-correction",
    title: "Stabilizer codes and error correction",
    summary: "A stabilizer code is a set of commuting Pauli checks. Measuring them reveals errors without disturbing the stored qubit. This guide connects the formalism to the repetition code, the Steane code and the surface code.",
    minutes: 9,
    sections: [
      {
        h: "A code from commuting checks",
        p: [
          "A stabilizer code on n qubits is defined by m independent commuting Pauli operators, its generators. The code space is the set of states stabilized by all of them. It has dimension 2^(n − m), so it stores k = n − m logical qubits. The three-qubit repetition code has generators ZZI and IZZ, so n = 3, m = 2 and k = 1.",
          "Nothing new is needed for the mathematics. A code state is a stabilizer state when k = 0, and in general it is a stabilizer state once the logical qubits are fixed, so every tool of the previous guides applies.",
        ],
      },
      {
        h: "Errors and syndromes",
        p: [
          "A Pauli error E either commutes or anticommutes with each generator. The list of anticommuting generators is the syndrome. For the repetition code, an X error on qubit 0 anticommutes with ZZI only, so the syndrome is (1, 0). An X error on qubit 1 anticommutes with both, so (1, 1). An X error on qubit 2 anticommutes with IZZ only, (0, 1). Each single bit flip has its own syndrome, so each can be undone. A Z error commutes with both generators and goes unseen, which is why this code protects only against bit flips.",
          "Measuring a generator is a Pauli measurement of a stabilizer state, exactly the operation that the tableau handles. When no error has happened the outcome is certain and +1, so the check does not disturb the encoded information.",
        ],
      },
      {
        h: "Larger codes",
        list: [
          "The Steane code uses seven qubits and six generators, three of X type and three of Z type, to correct any single-qubit error. It stores one logical qubit.",
          "The five-qubit code uses four generators, each a mix of X and Z, and is the smallest code that corrects any single-qubit error.",
          "The surface code uses d² data qubits and d² − 1 generators, each acting on four or two neighbouring qubits. This site’s Surface Code Lab simulates it, with the decoder and the threshold.",
        ],
        p: [
          "In every case the machinery is the same: commuting Pauli generators, a syndrome from commutation, and a decoder that guesses the error from the syndrome. What differs is how many qubits are used and how errors of a given weight are handled.",
        ],
      },
      {
        h: "Logical operators",
        p: [
          "Paulis that commute with all the generators but are not products of them act on the logical qubits. They are invisible to the checks. For the repetition code, XXX is one, and it flips the logical qubit. The code’s distance is the weight of the lightest such operator. The repetition code has a lighter one than XXX, a single Z, which is why it fails against phase flips. The idea is the same as the edge-to-edge chain in the surface code, and the same reason a good code needs many qubits.",
        ],
        callout: "A stabilizer code is a stabilizer state with some logical freedom. Syndromes come from commutation, and the tableau can simulate every step.",
      },
    ],
    tryIt: [
      { label: "Surface Code Lab: checks, syndromes and the decoder", href: "/surface-code-lab" },
      { label: "Error Correction Lab: stabilizer codes and syndromes", href: "/quantum-error-correction-lab/stabilizer-codes-and-syndromes" },
      { label: "Dictionary: Stabilizer code", href: "/dictionary/stabilizer-code" },
    ],
    faq: [
      { q: "Why can’t one code fix both X and Z errors with three qubits?", a: "The repetition code’s generators are all Z type, so Z errors commute with them and leave no syndrome. Codes that fix both need generators of both types." },
      { q: "Do codes always correct every error of weight up to (d − 1)/2?", a: "A code of distance d does. Whether a decoder finds the right correction is a separate question, as the Surface Code Lab shows." },
      { q: "Is every error-correcting code a stabilizer code?", a: "No. Others exist, such as bosonic codes. Stabilizer codes are the most widely used family." },
    ],
    related: ["what-is-the-stabilizer-formalism", "the-cost-of-simulation-and-gottesman-knill", "run-a-stabilizer-simulation-in-code"],
  },
  {
    slug: "run-a-stabilizer-simulation-in-code",
    title: "Run a stabilizer simulation in code",
    summary: "A short Python tableau simulator, under a hundred lines, builds a GHZ state, measures it, computes entanglement and counts the stabilizer states by search. The output matches the lab.",
    minutes: 9,
    sections: [
      {
        h: "The program",
        p: [
          "The program is a minimal version of the Aaronson–Gottesman tableau, with H, S and CNOT, measurement in the Z basis, the entropy rule, and a search that counts stabilizer states by reducing each to echelon form. It uses only the Python standard library.",
        ],
        code: DEMO,
        callout: "This script was run before publishing. Output: GHZ(4) stabilizers +XXXX +ZZII +IZZI +IIZZ; entropy of qubit 0 against the rest 1, and of qubits 0 and 1 against the rest 1; measuring all four gave [(0, True), (0, False), (0, False), (0, False)], that is a random 0 followed by three certain zeros; stabilizer states found by search {1: 6, 2: 60, 3: 1080}, equal to the formula {1: 6, 2: 60, 3: 1080}.",
      },
      {
        h: "Reading the output",
        list: [
          "The four generators are the same as the lab’s GHZ preset on four qubits.",
          "The entropy is one bit across every cut, as in the lab’s table for eight qubits.",
          "The measurement log shows the pattern from the measurement guide: the first outcome is random, flagged True, and the others are fixed by it, flagged False.",
          "The counts 6, 60 and 1,080 equal the lab’s counts and the closed form.",
        ],
      },
      {
        h: "Things to try",
        list: [
          "Add a CZ gate by H on the target, CNOT, H on the target, and build a five-qubit cluster state. Its generators should match the lab’s +XZIII, +ZXZII, +IZXZI, +IIZXZ and +IIIZX.",
          "Run count_states(4). It will take a good while in plain Python, since every state is reduced to echelon form. I have not timed it, and the lab’s TypeScript search reaches 36,720 for four qubits.",
          "Apply a Z measurement to a Bell pair and confirm that the second qubit is then certain.",
          "Add measure_x as H, measure_z, H and check on |+⟩ that the outcome is certain.",
        ],
        p: [
          "A common mistake is to forget the sign update in H and S, which uses the product of the X and Z bits. Without it the states look right but their eigenvalues are wrong, and a minus sign turns |+⟩ into |−⟩. Checking against a small state-vector simulation, as the lab’s tests do, finds this quickly.",
        ],
        callout: "A short Python program is enough to follow stabilizer circuits exactly. The lab’s engine is the same algorithm in TypeScript, tested against a state-vector simulation.",
      },
    ],
    tryIt: [
      { label: "Lab: compare with the Circuit and tableau tab, GHZ preset on 4 qubits", href: "/stabilizer-formalism-lab" },
      { label: "Guide: Counting stabilizer states and Clifford operations", href: "/stabilizer-formalism-lab/counting-stabilizer-states-and-cliffords" },
    ],
    faq: [
      { q: "Why does the Python output have tuples?", a: "measure_z returns the outcome and a flag that says whether it was random. True means a fair coin, False means certain." },
      { q: "Does this scale?", a: "The tableau is built from Python lists and every row operation is a Python loop, so it slows down quickly as n grows. Production simulators use packed bits and are much faster." },
      { q: "Is this a quantum program?", a: "No. It is an exact classical simulation of stabilizer circuits, which is possible because of the Gottesman–Knill theorem." },
    ],
    related: ["measuring-in-the-stabilizer-picture", "counting-stabilizer-states-and-cliffords", "stabilizer-codes-and-error-correction"],
  },
];
