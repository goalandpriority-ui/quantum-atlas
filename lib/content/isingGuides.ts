export const ISING_REVIEWED = "December 2026";

export type IsSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  code?: string;
  table?: "convert" | "partition" | "penalty" | "heuristic";
};

export type IsGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: IsSection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: { label: string; note: string; href?: string }[] = [
  { label: "A. Lucas, “Ising formulations of many NP problems,” Frontiers in Physics (2014)", note: "As I recall, a survey that writes many classic problems, including number partitioning, as Ising energies. Cited from memory; check the paper for the exact list and the penalty conditions." },
  { label: "F. Glover, G. Kochenberger and Y. Du, “A tutorial on formulating and using QUBO models” (2018)", note: "As I recall, a practical tutorial on turning constrained problems into QUBO form with penalties. Cited from memory." },
  { label: "T. Kadowaki and H. Nishimori, “Quantum annealing in the transverse Ising model,” Physical Review E (1998)", note: "As I recall, the paper that introduced quantum annealing for Ising problems. Cited from memory." },
  { label: "S. Kirkpatrick, C. D. Gelatt and M. P. Vecchi, “Optimization by simulated annealing,” Science (1983)", note: "As I recall, the paper that introduced simulated annealing. Cited from memory." },
  { label: "S. Mertens, “The easiest hard problem: number partitioning” (2006)", note: "As I recall, a review of number partitioning as a hard problem and as a physics model. Cited from memory." },
  { label: "F. Barahona, “On the computational complexity of Ising spin glass models,” Journal of Physics A (1982)", note: "As I recall, a proof that finding the ground state of an Ising model is hard in general, though easy on some graphs. Cited from memory." },
];
const DEMO = `import itertools
import numpy as np

# 1. QUBO to Ising, checked on every assignment
Q = np.array([[-2.0, 3.0, 0.0], [0.0, -3.0, 1.0], [0.0, 0.0, -1.0]])
n = len(Q)
h = np.diag(Q) / 2.0
J = np.triu(Q, 1) / 4.0
h = h + J.sum(axis=1) + J.sum(axis=0)
c = np.diag(Q).sum() / 2.0 + np.triu(Q, 1).sum() / 4.0
worst = 0.0
for bits in itertools.product([0, 1], repeat=n):
    x = np.array(bits, float)
    s = 2 * x - 1
    e_qubo = x @ np.triu(Q) @ x
    e_ising = c + h @ s + s @ J @ s
    worst = max(worst, abs(e_qubo - e_ising))
print("fields", h, "offset", c)
print("largest energy mismatch", worst)

# 2. number partitioning
a = np.array([4, 5, 6, 7, 8], float)
best = min(abs(a @ np.array(s)) for s in itertools.product([-1, 1], repeat=len(a)))
print("smallest difference", best, "lowest energy", best ** 2)

# 3. choose exactly 3 of 6 items, smallest working penalty
v = np.array([5, 3, 8, 6, 2, 7], float)
K = 3
def lowest(lam):
    bestE, bestX = 1e9, None
    for bits in itertools.product([0, 1], repeat=len(v)):
        x = np.array(bits, float)
        e = -v @ x + lam * (x.sum() - K) ** 2
        if e < bestE - 1e-9:
            bestE, bestX = e, bits
    return bestX
for lam in (0.5, 2.0, 4.95, 5.05, 10.0):
    x = lowest(lam)
    print("lambda", lam, "chosen", sum(x), "value", int(v @ np.array(x)))

# 4. random Ising model: exact minimum, local minima, annealing
rng = np.random.default_rng(1)
m = 10
Jr = np.triu(rng.normal(size=(m, m)), 1)
Jf = Jr + Jr.T
states = np.array(list(itertools.product([-1, 1], repeat=m)), float)
E = 0.5 * np.einsum("ki,ij,kj->k", states, Jf, states)
print("exact minimum", round(E.min(), 4), "reached by", int((E < E.min() + 1e-9).sum()))
flips = -2 * states * (states @ Jf)
print("single-flip local minima", int((flips >= -1e-12).all(axis=1).sum()))

def anneal(sweeps, t0=3.0, t1=0.05):
    s = rng.choice([-1.0, 1.0], m)
    e = 0.5 * s @ Jf @ s
    best = e
    for k in range(sweeps):
        T = t0 * (t1 / t0) ** (k / (sweeps - 1))
        for i in range(m):
            dE = -2 * s[i] * (Jf[i] @ s)
            if dE <= 0 or rng.random() < np.exp(-dE / T):
                s[i] = -s[i]
                e += dE
                best = min(best, e)
    return best
for sweeps in (10, 100):
    hits = sum(anneal(sweeps) <= E.min() + 1e-9 for _ in range(200))
    print("annealing", sweeps, "sweeps found the minimum in", hits, "of 200 runs")`;

const OUT = `fields [-0.25 -0.5  -0.25] offset -2.0
largest energy mismatch 0.0
smallest difference 0.0 lowest energy 0.0
lambda 0.5 chosen 5 value 29
lambda 2.0 chosen 4 value 26
lambda 4.95 chosen 4 value 26
lambda 5.05 chosen 3 value 21
lambda 10.0 chosen 3 value 21
exact minimum -14.7023 reached by 2
single-flip local minima 6
annealing 10 sweeps found the minimum in 168 of 200 runs
annealing 100 sweeps found the minimum in 200 of 200 runs`;

export const guides: IsGuide[] = [
  {
    slug: "what-qubo-and-ising-models-are",
    title: "What QUBO and Ising models are",
    summary: "The two standard ways to write an optimisation problem as an energy over bits or spins, what the lowest energy means, how many numbers describe a problem, and why the form matters for quantum hardware.",
    minutes: 7,
    sections: [
      {
        h: "An energy over a string of choices",
        p: [
          "Many problems ask for the best of a huge number of discrete choices: which items to pick, which side of a cut each node falls on, which of two groups each number joins. Each choice is a yes or no. Write the whole set of choices as a string of n bits, and the problem becomes: among the 2^n strings, find one with the lowest cost. That is what a QUBO, short for quadratic unconstrained binary optimisation, describes. The cost of a string x is a sum of terms that each involve one bit or a pair of bits: a number Q_ii for every bit that is 1, and a number Q_ij for every pair of bits that are both 1.",
          "An Ising model is the same idea written with spins instead of bits. A spin s is plus one or minus one. The energy is a constant, plus a field h_i times each spin, plus a coupling J_ij times each pair of spins. The name comes from physics, where the spins are tiny magnets pointing up or down and the couplings say whether neighbours prefer to line up or to oppose one another. In both forms the task is the same: find the assignment with the lowest energy, called the ground state. The word unconstrained in QUBO means that nothing outside the energy forbids any string. Every one of the 2^n strings is allowed, and any rule must be written into the energy itself, which the fourth guide covers.",
          "Only terms with at most two variables appear. That restriction is what makes the form simple to store and simple to hand to hardware. Terms with three or more variables are possible in general, and there are standard tricks for reducing them to pairs at the cost of extra variables, but they are not part of a QUBO.",
        ],
      },
      {
        h: "What the numbers mean",
        p: [
          "In the bit form, a negative Q_ii rewards setting bit i to 1 and a positive one punishes it. A negative Q_ij rewards setting both bits of the pair to 1 together, and a positive Q_ij punishes it. A large positive Q_ij between two bits says that they conflict: choosing both is expensive. A large negative one says that they cooperate.",
          "In the spin form, a field h_i pushes spin i toward minus one when h_i is positive and toward plus one when it is negative. A positive coupling J_ij makes the pair prefer opposite signs, which physicists call antiferromagnetic. A negative coupling makes them prefer to agree, called ferromagnetic. The lab uses the plain sum, so the sign convention is that the energy is the sum of h_i s_i and J_ij s_i s_j with no extra minus signs. Papers differ here: some write minus signs in front of the sums. The two conventions describe the same problems with every h and J flipped in sign, so always check which one a source uses before comparing numbers.",
        ],
      },
      {
        h: "Worked example: three bits",
        p: [
          "Take three bits with costs of minus 2, minus 3 and minus 1 for being 1, a cost of plus 3 when bits 1 and 2 are both 1, and a cost of plus 1 when bits 2 and 3 are both 1. Bit 1 and bit 3 do not interact. Try all eight strings. The string 000 costs 0. The string 100 costs minus 2, 010 costs minus 3 and 001 costs minus 1. The string 110 costs −2 − 3 + 3 = −2, the string 011 costs −3 − 1 + 1 = −3, the string 101 costs −2 − 1 = −3, and the string 111 costs −2 − 3 − 1 + 3 + 1 = −2. The lowest cost is minus 3, reached by three different strings: 010, 011 and 101.",
          "That three strings tie is worth noticing. A problem can have several equally good answers, and any method that returns one of them has succeeded. The table below lists all eight strings together with their spin form and both energies. Read the first two columns as the same assignment written two ways, and the last two as the same energy written two ways. They agree on every row, and the next guide shows why.",
        ],
        table: "convert",
      },
      {
        h: "How big the description is",
        p: [
          "A QUBO on n bits is described by n numbers on the diagonal and n(n − 1)/2 numbers above it, so n(n + 1)/2 numbers in all. For 10 bits that is 55 numbers, for 100 bits it is 5,050, and for 1,000 bits it is 500,500. That is small and easy to store. The difficulty is not the description but the search: the number of assignments is 2^n, which is 1,024 for 10 bits and more than 10^30 for 100.",
          "That contrast is the heart of the subject. The problem is written compactly and checked quickly, since computing the energy of one assignment takes a number of steps proportional to the number of nonzero terms. Finding the best assignment is the hard part. In general it is hard enough that the decision version belongs to the class called NP-complete, as I recall from the literature on Ising ground states. Structure can make particular instances easy, and the guides on heuristics return to this.",
        ],
      },
      {
        h: "Why quantum computing cares about this form",
        p: [
          "Quantum annealers accept a problem in exactly this form. The hardware has a field on each qubit and a coupling between connected pairs, which is an Ising energy, and it is run in the hope that the final state is a low-energy assignment. The variational gate-model algorithm QAOA also takes an Ising energy and builds its circuit from it, and Grover-type search can be applied to the list of 2^n assignments with a quadratic reduction in the number of energy evaluations, which I recall as a standard result and cite from memory. In every case the first job is the same: write the problem as a QUBO or an Ising model.",
          "That is why the encoding deserves its own study. A poor encoding can make a good algorithm look bad, and a good one can make a classical method competitive. Nothing in the form itself gives a quantum advantage. It is only the common language.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Mixing sign conventions between sources. Check whether the energy has plus or minus signs in front of the field and coupling sums.",
          "Writing both Q_ij and Q_ji. In the lab only the upper triangle is used, and a symmetric matrix must be folded by adding the two halves.",
          "Forgetting the constant. It does not change which assignment is best, but it changes the energy values that you compare with a reference.",
          "Reading a tie as a failure. Several assignments often share the lowest energy.",
          "Assuming a compact description means an easy problem.",
        ],
      },
      {
        h: "Limits of the lab",
        p: [
          "The lab enumerates every assignment, so it works up to 14 spins on the search tab and a few more in the other tabs. That is enough to see every effect described here, and not enough to say anything about problems of practical size.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: QUBO and Ising tab, try the three presets and the random integers button", href: "/ising-qubo-lab" },
      { label: "Guide: Converting between QUBO and Ising", href: "/ising-qubo-lab/converting-between-qubo-and-ising" },
      { label: "Quantum Annealing Lab: run an Ising problem through an anneal", href: "/quantum-annealing-lab" },
    ],
    faq: [
      { q: "Is QUBO the same as Ising?", a: "They are equivalent. Any QUBO converts to an Ising model with a constant offset, and the reverse also holds. Only the variables differ: bits that are 0 or 1 against spins that are minus one or plus one." },
      { q: "Why do papers use both?", a: "Physics and annealing hardware use spins. Operations research and machine learning usually use bits. Each community kept its own notation." },
      { q: "Does the lowest energy always have one answer?", a: "No. In the three-bit example three assignments tie. An Ising model without fields always has at least a pair, because reversing every spin leaves the energy unchanged." },
      { q: "Can any problem be written as a QUBO?", a: "Any problem in the class NP can be, in principle, with extra variables and penalties. The size of the resulting model and the range of its numbers can make it impractical." },
      { q: "What does unconstrained mean?", a: "No assignment is forbidden outside the energy. A rule such as choose exactly three items must be added to the energy as a penalty." },
    ],
    related: ["converting-between-qubo-and-ising", "constraints-and-penalty-weights", "the-energy-landscape-and-local-minima"],
  },
  {
    slug: "converting-between-qubo-and-ising",
    title: "Converting between QUBO and Ising",
    summary: "Derive the substitution that turns bits into spins, carry it out term by term on the lab's three-bit example, check it on all eight assignments, and see what the offset and the fields really mean.",
    minutes: 7,
    sections: [
      {
        h: "The substitution",
        p: [
          "A bit x is 0 or 1 and a spin s is minus one or plus one. The map between them is linear: x = (1 + s)/2, or equivalently s = 2x − 1. Setting the spin to plus one gives x = 1, and minus one gives x = 0. The lab uses this convention, so a plus sign in the spin column always means the bit is 1. Another source may use the opposite map, with s = 1 − 2x. Everything below flips sign for those fields, but the method is the same.",
          "Because the map is linear and the QUBO energy has only terms of degree one and two, the substitution gives an energy of the same kind. A squared bit is the bit itself, since 0 and 1 are their own squares. A product of two bits becomes a product of two spins plus single spins plus a constant. No term of higher degree appears.",
        ],
      },
      {
        h: "Term by term",
        p: [
          "A diagonal term Q_ii x_i becomes Q_ii (1 + s_i)/2, which is Q_ii/2 plus a field Q_ii/2 on spin i. A pair term Q_ij x_i x_j becomes Q_ij (1 + s_i)(1 + s_j)/4. Multiplying out gives Q_ij/4 times the sum of 1, s_i, s_j and s_i s_j. So each pair term contributes a coupling Q_ij/4, a field Q_ij/4 on each of the two spins, and a constant Q_ij/4.",
          "Collect the results. The coupling is J_ij = Q_ij/4. The field on spin i is h_i = Q_ii/2 plus the sum over all partners j of Q_ij/4. The constant is the sum of Q_ii/2 over all bits plus the sum of Q_ij/4 over all pairs. The reverse map follows from s = 2x − 1 in the same way: a field h_i becomes a diagonal term 2 h_i, a coupling J_ij becomes a pair term 4 J_ij together with minus 2 J_ij added to each of the two diagonal terms, and the constant shifts by minus the sum of the fields plus the sum of the couplings. The lab's engine implements both directions and checks them against each other.",
        ],
        formula: [
          "J_ij = Q_ij / 4",
          "h_i  = Q_ii / 2 + (1/4) * sum over j of Q_ij",
          "c    = (1/2) * sum_i Q_ii + (1/4) * sum_{i<j} Q_ij",
        ],
      },
      {
        h: "Worked example",
        p: [
          "Use the three-bit problem from the first guide: Q_11 = −2, Q_22 = −3, Q_33 = −1, Q_12 = 3, Q_23 = 1, Q_13 = 0. The couplings are J_12 = 3/4 = 0.75, J_23 = 1/4 = 0.25 and J_13 = 0. The fields are h_1 = −2/2 + 3/4 = −0.25, h_2 = −3/2 + 3/4 + 1/4 = −0.5, and h_3 = −1/2 + 1/4 = −0.25. The constant is (−2 − 3 − 1)/2 + (3 + 1)/4 = −3 + 1 = −2. These are the values printed in the table of the first guide and in the lab.",
          "Check one assignment by hand. Take x = 010, which is s = (−, +, −). The Ising energy is the constant, minus 2, plus the fields, which give (−0.25)(−1) + (−0.5)(+1) + (−0.25)(−1) = 0.25 − 0.5 + 0.25 = 0, plus the couplings, which give 0.75(−1)(+1) + 0.25(+1)(−1) = −0.75 − 0.25 = −1. The total is −2 + 0 − 1 = −3. The QUBO energy of 010 is the single diagonal term −3. They agree. Repeat for 101: spins (+, −, +), fields give (−0.25)(1) + (−0.5)(−1) + (−0.25)(1) = 0, couplings give 0.75(1)(−1) + 0.25(−1)(1) = −1, total −3, and the QUBO energy is −2 − 1 = −3. Good.",
          "The lab does this check for every assignment. The largest difference it finds between the two energies is at the level of floating-point rounding, about 10^−15 for the random integer problems. I also checked the same map in an independent NumPy script, with the same result, and the Python script in the last guide prints a mismatch of exactly 0 for this example.",
        ],
      },
      {
        h: "What the offset does and does not do",
        p: [
          "The constant c shifts every energy by the same amount, so it cannot change which assignment is lowest. A solver that only compares energies can ignore it. It matters in three places: when a published value of the ground energy is quoted, when two formulations are compared, and when a measured energy is converted back to the original cost. Dropping it is a common reason for a result that is off by a fixed amount.",
          "Fields also deserve a note. An Ising model with fields has no symmetry that pairs up solutions, while one with no fields is unchanged when every spin is reversed. A QUBO with no diagonal terms still gets fields after conversion, because each pair term feeds a field into both of its spins, and the fields vanish only if those contributions cancel. This surprises people who expect the physics picture to carry over unchanged. The fields h_i above are not the physical magnetic fields of any device. They are bookkeeping from the substitution.",
        ],
      },
      {
        h: "Scale changes",
        p: [
          "The substitution changes the size of the numbers. Couplings shrink by a factor of 4, and fields collect contributions from every partner. For a dense problem with n bits and pair costs near some value q, each field is of order n q/4, which grows with n while the couplings stay at q/4. A hardware device has a limited range for fields and couplings, and the usual practice is to scale the whole energy so that the largest coefficient fits. After that rescaling, the smallest differences between energies may fall below what the device can resolve. The seventh guide returns to this with the ratio of largest to smallest coefficients, which the lab reports.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Using x = (1 − s)/2 in one place and x = (1 + s)/2 in another. Pick one map and keep it.",
          "Forgetting that pair terms also feed the fields. The most common error is to set h_i = Q_ii/2 and omit the contribution of the partners.",
          "Dividing the pair terms by 2 instead of 4. The factor of 4 comes from the two halves in each factor of (1 + s)/2.",
          "Dropping the constant and then comparing with a reference energy.",
          "Converting a symmetric matrix without folding it into the upper triangle first. Counting each pair twice doubles its cost.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: QUBO and Ising tab, compare the two printed tables with the hand calculation", href: "/ising-qubo-lab" },
      { label: "Guide: What QUBO and Ising models are", href: "/ising-qubo-lab/what-qubo-and-ising-models-are" },
      { label: "Guide: Hardware limits, precision and embedding", href: "/ising-qubo-lab/hardware-limits-precision-connectivity-and-embedding" },
    ],
    faq: [
      { q: "Is the conversion exact?", a: "Yes. It is an algebraic identity, so the energies agree on every assignment. Any difference you see in your own code is a bug or rounding." },
      { q: "Does the conversion change the hardness?", a: "No. It is a relabelling of the same problem, and the set of lowest-energy assignments is the same." },
      { q: "Why are fields created from pair terms?", a: "Because x_i x_j expands into s_i s_j plus s_i plus s_j plus one, and the single-spin terms are fields." },
      { q: "Which convention does QuantumAtlas use?", a: "x = (1 + s)/2, with the energy written as plain sums and no leading minus signs." },
      { q: "Can I convert a problem with three-variable terms?", a: "Not directly. Terms of degree three or more must first be reduced to pairs by adding auxiliary variables." },
    ],
    related: ["what-qubo-and-ising-models-are", "number-partitioning-as-an-ising-model", "hardware-limits-precision-connectivity-and-embedding"],
  },
  {
    slug: "number-partitioning-as-an-ising-model",
    title: "Number partitioning as an Ising model",
    summary: "Split a list of numbers into two groups with nearly equal sums, write it as an Ising energy by squaring, and see the mirror symmetry, the gap, and the huge range of coupling sizes that result.",
    minutes: 8,
    sections: [
      {
        h: "The problem",
        p: [
          "Number partitioning asks for a way to split a list of positive numbers into two groups whose sums are as close as possible. It is a classic problem, and it appears in practice as dividing work between two machines, balancing two shifts, or splitting an inheritance. The best possible outcome is a difference of zero, which needs an even total. When the total is odd, the best difference is at least 1.",
          "The problem is a good first example of the Ising form because the mapping is short and it needs no constraints. Give every number a spin. Plus one puts it in the first group and minus one puts it in the second. Then the sum of a_i s_i is the first group's total minus the second group's total, which is the difference. The goal is to make that difference as close to zero as possible.",
        ],
      },
      {
        h: "Squaring gives the energy",
        p: [
          "A difference can be positive or negative, and the aim is closeness to zero, so square it. The energy is H(s) = (sum of a_i s_i) squared. The lowest possible value is the square of the smallest achievable absolute difference. Expand the square: it is the sum of a_i squared, since each s_i squared is 1, plus twice the sum over pairs of a_i a_j s_i s_j. So the model has no fields, a constant equal to the sum of the squares of the numbers, and a coupling J_ij = 2 a_i a_j between every pair. All the couplings are positive, which means every pair prefers opposite spins, and the bigger the product, the stronger the preference.",
          "Two features follow at once. With no fields, reversing every spin does not change the energy, so assignments come in mirror pairs: a split and the same split with the two groups swapped. The lowest energy is therefore reached by at least two assignments, and the lab reports counts that are even. And the couplings connect every pair of numbers, so the model is dense. A hardware device with limited connectivity would need extra qubits to represent it, as the seventh guide explains.",
        ],
        formula: [
          "H(s) = ( sum_i a_i s_i )^2",
          "     = sum_i a_i^2 + 2 * sum_{i<j} a_i a_j s_i s_j",
        ],
      },
      {
        h: "Worked example",
        p: [
          "Take the numbers 4, 5, 6, 7 and 8. The total is 30, which is even, so a difference of zero might be possible. The constant is 16 + 25 + 36 + 49 + 64 = 190. The couplings run from 2 times 4 times 5 = 40 up to 2 times 7 times 8 = 112, so the largest is 2.8 times the smallest. A split into 4, 5 and 6 against 7 and 8 gives 15 against 15, a difference of zero and an energy of zero. The lab confirms that it is the only split with zero difference, so two assignments reach the minimum, the split and its mirror image. The next energy level is 4, which is a difference of 2, so the gap is 4.",
          "For a harder case take 7, 9, 13, 21, 34 and 55. The total is 139, an odd number, so zero is impossible. The best split is 55 and 13 against 7, 9, 21 and 34, which gives 68 against 71, a difference of 3 and an energy of 9. The lab finds four assignments at that level, which is two distinct splits and their mirrors. The next level is a difference of 11, an energy of 121, so the gap is 112, more than ten times the lowest energy. The couplings span from 2 times 7 times 9 = 126 to 2 times 34 times 55 = 3,740, a ratio of 29.7. The table below lists these and two more sets.",
        ],
        table: "partition",
      },
      {
        h: "What the table shows",
        p: [
          "Three patterns appear. First, the number of splits that reach the minimum varies a great deal. The set 3, 1, 1, 2, 2, 1 has 10 minimum assignments, which is 5 distinct splits, because the numbers are small and repeated. Large, distinct numbers give few solutions. Second, the energy gap is large compared with the lowest energy once the numbers are big, which says that near-perfect splits are rare and a good heuristic must be precise. Third, the ratio of largest to smallest coupling grows with the spread of the numbers. For these sets it ranges from 2.8 to 29.7. Numbers with many digits give ratios in the thousands or millions.",
          "That last point matters for hardware. A device stores couplings with limited precision, so two numbers that differ only in their last digits are indistinguishable, and the model is no longer the one you intended. Number partitioning with many-digit numbers is notoriously hard to put on hardware for exactly this reason. The best known classical methods exploit the arithmetic structure of the numbers, which the Ising form throws away.",
        ],
      },
      {
        h: "Is the Ising form a good way to solve it?",
        p: [
          "Not obviously. Number partitioning is NP-hard in general, but it has an unusual feature: it can be solved exactly by dynamic programming in time proportional to the number of items times the total, which is fast when the numbers are small. For the set 12, 15, 31, 40, 52, 66 and 71 the total is 287, and a table of 287 entries per item settles the question instantly. The Ising form does not use that structure. It is a useful teaching example and a benchmark for annealers and heuristics, and a poor way to solve the problem when the numbers are modest.",
          "As I recall from the review literature, random instances of number partitioning show a transition: when the numbers have few digits compared with the count, there are many perfect splits and the problem is easy to satisfy, and when they have many digits, perfect splits are rare and the problem becomes hard. I cite this from memory and the lab does not test it. The lab's sets are too small to show a transition.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Forgetting that the energy is the square of the difference. A solver reporting an energy of 9 found a difference of 3, not 9.",
          "Counting a split and its mirror as different solutions when asking how many answers exist.",
          "Treating the model as sparse. All pairs are coupled.",
          "Using numbers with many digits and assuming hardware can resolve them.",
          "Using this model to claim that annealing beats dynamic programming. The comparison is not meaningful.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Number partitioning tab, pick each of the four sets", href: "/ising-qubo-lab" },
      { label: "Guide: The energy landscape and local minima", href: "/ising-qubo-lab/the-energy-landscape-and-local-minima" },
      { label: "Quantum Annealing Lab: compare with Ising problems on a graph", href: "/quantum-annealing-lab" },
    ],
    faq: [
      { q: "Why square the difference?", a: "Because the Ising energy must be a polynomial of degree two in the spins, and the square of a linear sum is exactly that. The absolute value is not." },
      { q: "Why is the minimum count always even?", a: "There are no fields, so reversing all the spins gives another assignment of the same energy. Each solution has a mirror image." },
      { q: "Can the minimum be zero for an odd total?", a: "No. The difference has the same parity as the total, so an odd total gives a difference of at least 1 and an energy of at least 1." },
      { q: "Is this the same as the knapsack problem?", a: "No, but they are related. Partitioning is a special case of a subset-sum question, and the knapsack problem adds values and a capacity." },
      { q: "Does the lab handle more than seven numbers?", a: "The partition tab offers four fixed sets of five to seven numbers. The engine accepts longer lists, with a cost that doubles with each added number." },
    ],
    related: ["converting-between-qubo-and-ising", "hardware-limits-precision-connectivity-and-embedding", "heuristics-greedy-descent-and-annealing"],
  },
  {
    slug: "constraints-and-penalty-weights",
    title: "Constraints and penalty weights",
    summary: "How to write a rule such as choose exactly K items into an unconstrained energy, why the penalty weight has a smallest working value, and what happens to the numbers when the weight is too large.",
    minutes: 8,
    sections: [
      {
        h: "Rules do not fit inside a QUBO",
        p: [
          "A QUBO has no constraints. Every string of bits is a legal input. Real problems have rules: pick exactly K items, assign each task to exactly one machine, use no more than a certain weight. The standard way to include a rule is to add a penalty to the energy. The penalty is zero for assignments that obey the rule and positive for those that break it, and a weight, usually called lambda, sets how large it is. Then a minimiser looking for low energy is pushed away from rule-breaking assignments, as long as lambda is big enough.",
          "For the rule that exactly K of the n bits are 1, the natural penalty is lambda times (x_1 + ... + x_n − K) squared. The bracket is the number of bits set minus the target. It is zero exactly when the rule holds, and squaring makes both too few and too many cost something. This is a polynomial of degree two in the bits, so it fits the QUBO form. Expanding it, each diagonal entry gains lambda times (1 − 2K), each pair gains 2 lambda, and the constant is lambda K squared. The constant plays no part in the search.",
        ],
        formula: [
          "E(x) = - sum_i v_i x_i + lambda * ( sum_i x_i - K )^2",
          "Q_ii = - v_i + lambda * (1 - 2K),   Q_ij = 2 * lambda,   constant = lambda * K^2",
        ],
      },
      {
        h: "Worked example",
        p: [
          "Six items have values 5, 3, 8, 6, 2 and 7, and the rule is to choose exactly 3, with the goal of the largest total value. The legal answer is the three largest values, 8, 7 and 6, which total 21. An exact search over all 64 assignments with no penalty at all, lambda = 0, would choose all six items and ignore the rule, because every item has positive value.",
          "Now find the smallest working penalty by hand. Start from the best legal set, 8, 7 and 6. Adding the best leftover item, the 5, raises the number chosen to four. The objective improves by 5 and the penalty grows by lambda times 1 squared, which is lambda. Breaking the rule this way is attractive whenever lambda is below 5. Adding two items, 5 and 3, gains 8 and costs 4 lambda, which is attractive below 2, so the single addition is the binding one. Removing an item only lowers the total value and adds a penalty, so it never helps. The smallest working penalty is therefore 5, and the lab confirms it by checking all 64 assignments.",
          "The table shows what the lowest-energy assignment looks like as lambda changes. At lambda = 0.5 it picks five items with value 29. At 2 and at 4.95 it picks four items with value 26. At 5.05 and above it picks three items with value 21, the correct answer. The Python script in the last guide prints the same pattern.",
        ],
        table: "penalty",
      },
      {
        h: "Too small, too large",
        p: [
          "If lambda is too small, the minimum breaks the rule, as in the first rows of the table. The answer looks reasonable, a high-value set, but it is not allowed. This is the dangerous failure, because the energy is low and nothing in the output marks the rule as broken. Always count the chosen items after solving and check the constraint on the result.",
          "If lambda is far too large, the minimum obeys the rule but the energy landscape is dominated by the penalty. All the structure of the real objective, here the item values, becomes a small ripple on top of a deep penalty valley. A search method that has to climb out of valleys, such as a heuristic or a hardware annealer, then sees the values as tiny differences, and the coefficients span a wide range. The last column of the table shows the ratio of the largest to the smallest nonzero coefficient in the Ising form. It is 4.0 at lambda = 2 and 15.0 at lambda = 30. A ratio of 15 is harmless here. For problems with large penalty weights and many constraints, ratios in the thousands are common, and the precision limits of the seventh guide start to bite.",
          "The ratio is not monotonic in lambda. At lambda = 0.5 the table shows 16.0, because with a tiny penalty the pair couplings are the smallest numbers in the model and the item values are large. In the table the ratio is smallest, at 4.0, for lambda between 2 and 4. This is a reminder that the right weight is not simply the smallest or the largest one.",
        ],
      },
      {
        h: "Choosing lambda in practice",
        p: [
          "For small problems the lab's method of trying every assignment finds the smallest working weight, but that is circular for a problem that needs a solver in the first place. The usual advice is to find an upper bound on how much the objective can gain by breaking the rule, and set lambda a little above it. Here the bound is the largest single item value, 8, and anything above 5 works. For a general problem the best that I recall from the tutorial literature is a safe bound from the largest coefficient, adjusted by trial. I cite this from memory, and the guide does not claim a general formula.",
          "A second approach is to avoid penalties where possible. Some rules can be built into the encoding: choosing exactly one option out of m can use a one-hot block, and a rule that two groups have equal size is automatic in the partition problem. For inequality rules, a slack variable is added to turn the inequality into an equality, at the cost of more bits. Each of these choices changes the size and the numerical range of the model.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Checking only the energy and not the rule. A low energy with a broken rule is a wrong answer.",
          "Using a single lambda for several rules of different scale. Each rule needs its own weight.",
          "Setting lambda as large as possible to be safe. The cost is a wide coefficient range, which hurts both heuristics and hardware.",
          "Forgetting the constant lambda K squared when comparing an energy with a reference.",
          "Assuming a weight that works on a small instance works on a large one. The needed weight grows with the objective's scale.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Constraints as penalties tab, move lambda across the value 5", href: "/ising-qubo-lab" },
      { label: "Guide: Hardware limits, precision and embedding", href: "/ising-qubo-lab/hardware-limits-precision-connectivity-and-embedding" },
      { label: "Guide: Reproduce the Ising and QUBO lab in Python", href: "/ising-qubo-lab/reproduce-the-ising-and-qubo-lab-in-python" },
    ],
    faq: [
      { q: "Why squared and not absolute value?", a: "A QUBO allows terms of degree at most two. The square of a sum of bits is degree two, and the absolute value is not a polynomial." },
      { q: "Is there a formula for the best lambda?", a: "Not a general one that I can give. For simple cases such as this one you can reason it out, and in general it is tuned. Check the tutorial literature for bounds." },
      { q: "What if two lambdas both work?", a: "Any value above the smallest working weight gives the same lowest-energy assignment for this problem. The choice then affects only the coefficient range and how easy the problem is for a heuristic." },
      { q: "What if the rule is at most K?", a: "Use slack variables to make it an equality, or choose a penalty that is zero for every legal count. Each costs extra variables or a more complex penalty." },
      { q: "Can penalties be exact for any rule?", a: "For rules that are polynomial in the bits, yes in principle. The number of auxiliary variables and the size of the numbers can grow quickly." },
    ],
    related: ["what-qubo-and-ising-models-are", "hardware-limits-precision-connectivity-and-embedding", "reproduce-the-ising-and-qubo-lab-in-python"],
  },
  {
    slug: "the-energy-landscape-and-local-minima",
    title: "The energy landscape and local minima",
    summary: "Think of the 2^n assignments as points in a landscape, count the places where a single flip cannot improve, and see how their number grows on random problems with n.",
    minutes: 8,
    sections: [
      {
        h: "A landscape on a hypercube",
        p: [
          "Arrange the 2^n assignments so that two are neighbours if they differ in one spin. For three spins this is the corners of a cube, and for n spins it is a hypercube in n dimensions. Each corner has n neighbours. The energy is a height above each corner, and the problem is to find the lowest one. Searching this landscape one step at a time, flipping a single spin when it helps, is the simplest strategy, and its behaviour depends on the shape of the terrain.",
          "A local minimum is a corner with no lower neighbour: every single flip raises the energy or leaves it unchanged. The global minimum is always a local minimum, but a landscape may have many others. A search that only goes downhill stops at the first one it reaches, which may be much higher than the global minimum. The number and depth of local minima is therefore the main reason a problem is hard for simple methods.",
        ],
      },
      {
        h: "The cost of one flip",
        p: [
          "Flipping spin i changes the energy by a simple amount. The spin has a local field, the sum of its own field and the couplings times its neighbours' spins: f_i = h_i + sum over j of J_ij s_j. Flipping it changes the energy by minus 2 s_i f_i. If s_i and f_i have the same sign, the flip lowers the energy by twice the size of the field. If they have opposite signs, it raises it. A spin is at rest when it points against its field in the sense that s_i f_i is negative. A state is a single-flip local minimum when every spin satisfies this.",
          "This formula is why Ising models are cheap to search locally. Evaluating one flip takes a number of steps proportional to the number of couplings of that spin, not to the total number of terms. The lab uses it for both the local-minimum count and the heuristics, and I checked the count against an independent NumPy computation that flips every spin of every assignment at once. The counts matched exactly on all 80 instances I compared, for 6, 8, 10 and 12 spins.",
        ],
        formula: [
          "f_i = h_i + sum_j J_ij s_j",
          "energy change when spin i flips = - 2 * s_i * f_i",
          "local minimum: s_i * f_i <= 0 for every i",
        ],
      },
      {
        h: "Counting minima on random problems",
        p: [
          "The lab draws couplings between every pair of spins from a Gaussian distribution with no fields and counts the single-flip local minima by enumeration. The table below gives the average count over 20 random instances for each size. With 6 spins there are on average 3.7 local minima out of 64 assignments. With 10 spins it is 7.8 of 1,024, with 12 spins 12.3 of 4,096, and with 16 spins 25.4 of 65,536. The count grows steadily, roughly doubling for every four extra spins in this range, while the fraction of assignments that are local minima falls sharply, from about 6 percent at 6 spins to about 0.04 percent at 16.",
          "Two things should be kept in mind. First, these numbers are averages over a small sample of random instances, and individual instances vary: in a sample of 20 instances at 12 spins, which is not the same sample as the table's, the counts ranged from 6 to 20. Second, the minima come in mirror pairs, because with no fields reversing all the spins preserves the energy, so the minimum counts are even for every instance. At 6 spins, 17 of the 20 instances in that sample had two or four local minima, and the rest had six or eight.",
        ],
        table: "heuristic",
      },
      {
        h: "Worked example: reading a local minimum",
        p: [
          "Use the three-bit problem from the first guide, in its Ising form with fields of −0.25, −0.5 and −0.25 and couplings 0.75 between spins 1 and 2 and 0.25 between spins 2 and 3. Start at all spins minus one, which is the bit string 000 and has energy 0. The local field on spin 1 is −0.25 + 0.75(−1) = −1, on spin 2 it is −0.5 + 0.75(−1) + 0.25(−1) = −1.5, and on spin 3 it is −0.25 + 0.25(−1) = −0.5. All three spins have the same sign as their fields, which is negative, so each flip lowers the energy: by 2 for spin 1, by 3 for spin 2 and by 1 for spin 3. This matches the QUBO costs of −2, −3 and −1 for turning on one bit. A greedy search that always takes the biggest gain flips spin 2 and reaches 010 with energy −3, which is a global minimum.",
          "From 100, which has energy −2, the field on spin 1 is −0.25 + 0.75(−1) = −1 with s_1 = +1, so s_1 f_1 = −1 is negative and spin 1 is at rest. The field on spin 2 is −0.5 + 0.75(+1) + 0.25(−1) = 0, so flipping it changes nothing, and the field on spin 3 is −0.25 + 0.25(−1) = −0.5 with s_3 = −1, so flipping lowers the energy by 1. The result is 101 with energy −3. The state 100 is therefore not a local minimum, because flipping spin 3 helps. This tiny example has no trapping minimum, which is the point of the lab's random instances: traps need frustration.",
        ],
      },
      {
        h: "Frustration",
        p: [
          "Why do random problems have local minima at all? Because their couplings conflict. Three spins with all couplings positive cannot all disagree with one another: if spin 1 opposes spin 2 and spin 2 opposes spin 3, then spin 1 agrees with spin 3, and that pair pays the cost. Such a conflict is called frustration. Every ring of odd length with antiferromagnetic couplings is frustrated, and in random couplings frustration is the rule. Frustration creates many arrangements that are almost as good as the best, separated by barriers, and that is what makes the landscape rugged.",
          "Problems without frustration, such as a chain or tree of couplings, have a landscape in which greedy descent usually finds the answer. This is part of why the ground state of an Ising model is easy on some graphs and hard on others. I recall that for planar graphs without fields it can be found in polynomial time, and that the hardness results apply to nonplanar graphs. I cite this from memory.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Assuming that a local minimum is a good answer. It can be far above the best.",
          "Forgetting mirror pairs when counting minima. Without fields every minimum has a partner.",
          "Extrapolating the average counts to large n. The lab covers 6 to 16 spins, and larger systems can behave differently.",
          "Treating the number of local minima as the only measure of difficulty. Their depths and the barriers between them matter as much.",
          "Believing that flipping several spins at once is never needed. A move that flips two at once can escape a state that no single flip can.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Finding the minimum tab, change n and read the local-minima count", href: "/ising-qubo-lab" },
      { label: "Guide: Heuristics, greedy descent and annealing", href: "/ising-qubo-lab/heuristics-greedy-descent-and-annealing" },
      { label: "Quantum Annealing Lab: energy levels and the gap", href: "/quantum-annealing-lab" },
    ],
    faq: [
      { q: "Is a local minimum the same as a metastable state?", a: "In the physics language, roughly yes: a state that is stable against single flips but not the lowest. The term is used loosely, so check the definition in each source." },
      { q: "Why are minima counted for single flips only?", a: "It is the simplest definition and the cheapest to test. A state can be stable against one flip yet unstable against two." },
      { q: "Do all instances have the same number of minima?", a: "No. They vary a lot between random draws, so an average hides the spread." },
      { q: "Do the lab's counts include the global minimum?", a: "Yes, and its mirror image." },
      { q: "Does more local minima mean a harder problem?", a: "Usually it makes simple methods fail more often, but depth and barriers also matter. It is a rough guide, not a rule." },
    ],
    related: ["heuristics-greedy-descent-and-annealing", "number-partitioning-as-an-ising-model", "hardware-limits-precision-connectivity-and-embedding"],
  },
  {
    slug: "heuristics-greedy-descent-and-annealing",
    title: "Heuristics: greedy descent and simulated annealing",
    summary: "Two classical ways to search an Ising landscape, how often each finds the true minimum on random problems of 6 to 16 spins, and why such a table says little about large instances or about quantum hardware.",
    minutes: 8,
    sections: [
      {
        h: "Greedy descent",
        p: [
          "The simplest search starts from a random assignment and flips any spin whose flip lowers the energy, repeating until no flip helps. It ends at a local minimum, as the previous guide defined. It is fast, since each flip is cheap, and it needs no settings. Its weakness is that it can never go uphill, so the minimum it reaches depends entirely on the start. The standard remedy is restarts: run it many times from different random states and keep the best result.",
          "The lab measures how often a single greedy run ends at the true lowest energy. On random problems with Gaussian couplings between all pairs, the success rate of a single run falls as n grows: 64 percent at 6 spins, 48 percent at 10, 46.5 percent at 12 and 34.5 percent at 16 in the table below. The fall is gradual, which is why restarts work well at this scale. If a single run succeeds with probability p, then k independent runs succeed at least once with probability 1 − (1 − p)^k. For p = 0.345, ten restarts give 1 − 0.655^10, about 98.5 percent.",
        ],
      },
      {
        h: "Simulated annealing",
        p: [
          "Simulated annealing adds the ability to go uphill. At each step it picks a spin and computes the energy change dE of flipping it. If dE is zero or negative it flips. If dE is positive it flips anyway with probability exp(−dE/T), where T is a temperature. At high T almost every flip is accepted and the state wanders. At low T almost no uphill flip is accepted and the search behaves like greedy descent. The method starts hot and cools slowly, so that the state can escape shallow traps early and settle into a deep one late. The lab uses a geometric ladder from T = 3 down to T = 0.05, one sweep of every spin per temperature step, and records the lowest energy seen.",
          "The number of sweeps is the only setting that matters here. With 10 sweeps the method finds the minimum in 95 percent of runs at 6 spins and in 58 percent at 16 spins. With 100 sweeps it finds it in every run at 6 and 8 spins and in about 91 percent of runs at 16 spins. The method works because accepting a few uphill moves lets it cross barriers that greedy descent cannot. The cost is time: 100 sweeps of 16 spins is 1,600 flip attempts, against a handful for a greedy descent, and the lab's exhaustive check of all 65,536 assignments is still cheaper in absolute terms at this size.",
          "Kirkpatrick, Gelatt and Vecchi introduced the method in 1983, as I recall, borrowing the idea from the cooling of metals. I cite this from memory.",
        ],
        table: "heuristic",
      },
      {
        h: "Worked example",
        p: [
          "In the Python script of the last guide I generated a random ten-spin model with NumPy's generator seeded at 1. Exhaustive search found a lowest energy of −14.7023, reached by 2 assignments, a state and its mirror. There were 6 single-flip local minima, which is 3 mirror pairs. Simulated annealing with 10 sweeps found the minimum in 168 of 200 runs, which is 84 percent, and with 100 sweeps it found it in all 200. These are the numbers the script printed when I ran it. The rate for this single instance sits close to the table's 75 percent at 10 sweeps, but it is only one instance and instances vary.",
          "Check the arithmetic of a restart strategy against it. If 10 sweeps succeed 84 percent of the time, three independent runs of 10 sweeps, a total of 30 sweeps, succeed with probability 1 − 0.16^3 = 99.6 percent. That beats one run of 100 sweeps in cost, 30 against 100, at almost the same reliability. For problems like this, many short anneals are often more efficient than one long one, which is a known practical point in the annealing literature and which I cite from memory.",
        ],
      },
      {
        h: "How to read the table",
        p: [
          "The rows are averages over 20 random instances with 20 random starts each, so each entry rests on 400 runs, and the scatter of a rate is about 2 to 3 percentage points. I checked the sizes 6 to 12 against an independent Python implementation with a different random generator. The three rates agreed to within a few percentage points: for 12 spins, greedy was 46.3 percent against 46.5 in the lab, annealing at 10 sweeps 63.5 against 67.2, and at 100 sweeps 98.8 against 99.3. I did not run the independent check for 14 and 16 spins.",
          "Three cautions apply. The sizes are tiny. Random Gaussian couplings are one family of problems, and structured instances behave differently, as the partitioning guide showed with its few distinct solutions. And the table counts only whether the exact minimum was reached. A heuristic that returns a value within 1 percent of the minimum is often good enough in practice, and the table does not credit that.",
        ],
      },
      {
        h: "What this says about quantum methods",
        p: [
          "Nothing directly. The table shows that a simple classical method solves every instance of up to 16 spins with high reliability, so any claim that a quantum method helps must be about much larger problems or about particular hard families. Quantum annealing and QAOA are heuristics of the same kind: they return low-energy assignments with some probability. A fair comparison needs equal effort, tuned classical baselines and problems large enough that the baseline struggles. The Quantum Annealing Lab and its guide on fair comparison discuss this in more detail.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Comparing one long annealing run against a single greedy run. Give the baseline restarts and equal time.",
          "Reporting a success rate from one instance. Average over several.",
          "Using the same temperature ladder for every problem. The scale of the couplings sets the useful range.",
          "Forgetting that the lab's rates are for exact minimum only.",
          "Reading small-n success as evidence about scaling.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Finding the minimum tab, slide the annealing sweeps from 2 to 200", href: "/ising-qubo-lab" },
      { label: "Quantum Annealing Lab: the quantum version on small problems", href: "/quantum-annealing-lab" },
      { label: "Guide: Hardware limits, precision and embedding", href: "/ising-qubo-lab/hardware-limits-precision-connectivity-and-embedding" },
    ],
    faq: [
      { q: "Why does annealing beat greedy descent?", a: "It can accept uphill moves early, so it is not trapped by the first local minimum. It pays for that with more steps." },
      { q: "How should I choose the temperatures?", a: "Start near the typical size of an energy change and end well below the smallest one that matters. The lab's values suit couplings of size about 1." },
      { q: "Is simulated annealing guaranteed to find the minimum?", a: "Only with a cooling schedule far slower than anyone uses in practice, as I recall from the theory. In practice it is a heuristic." },
      { q: "Do restarts or longer runs work better?", a: "It depends on the instance. For the ten-spin example, three short runs were cheaper than one long run for similar reliability." },
      { q: "Are the lab's rates reproducible?", a: "The seeds are fixed, so the page shows the same numbers each time. A different generator gives slightly different values within the scatter." },
    ],
    related: ["the-energy-landscape-and-local-minima", "hardware-limits-precision-connectivity-and-embedding", "reproduce-the-ising-and-qubo-lab-in-python"],
  },
  {
    slug: "hardware-limits-precision-connectivity-and-embedding",
    title: "Hardware limits: precision, connectivity and embedding",
    summary: "What happens between a clean Ising model and a physical device: coefficient range and precision, limited connections, chains of qubits, and what the lab's ratios say about each.",
    minutes: 8,
    sections: [
      {
        h: "Three gaps between the model and the machine",
        p: [
          "An Ising model on paper has any real numbers for its fields and couplings and a coupling between any pair of spins. A device has limits on all three. The numbers can be set only to a finite precision and within a limited range. Only certain pairs of qubits are physically connected. And the device has a fixed number of qubits. Each gap forces a change to the problem, and each change can alter the answer. This guide treats the first two and the overhead they create. It does not give figures for any particular device, because I would be citing them from memory and they change with each generation.",
        ],
      },
      {
        h: "Precision and range",
        p: [
          "A device scales the whole problem so that the largest coefficient fits inside its allowed range. After that, the smallest coefficient is set by the ratio of the largest to the smallest in the original problem. If the device can distinguish only a limited number of levels, coefficients below the smallest level are rounded to zero or to a neighbouring level. That changes the energy function, and the lowest-energy assignment of the rounded problem may be different from that of the original.",
          "The lab reports this ratio. For the three-bit example the Ising coefficients range from 0.25 to 0.75, a ratio of 3. For the partitioning sets the ratio of largest to smallest coupling is 2.8 for 4, 5, 6, 7, 8; 6.0 for 3, 1, 1, 2, 2, 1; 29.7 for 7, 9, 13, 21, 34, 55; and 26.0 for 12, 15, 31, 40, 52, 66, 71. For the item-selection problem with penalty weights it is 4.0 at lambda = 2 and 15.0 at lambda = 30. The ratio is only a proxy: what matters is whether the gaps between the best and next-best energies survive the rounding.",
          "Check that on the partitioning example. For 7, 9, 13, 21, 34 and 55 the lowest energy is 9, the next level is 121, and the couplings span 126 to 3,740. The largest coupling is 3,740, so scaling it to 1 makes the smallest 0.034 and the gap of 112 becomes about 0.030. There are 21 couplings among seven spins, so if each is off by an absolute amount e, an energy can shift by at most 21 e. That worst case reaches the gap when e is about 0.0014, which is one part in 700 of the largest coupling. A device that cannot resolve better than that could, in the worst case, confuse the best split with the next one. This is my own calculation from the lab's numbers. It is a worst-case bound, and real errors rarely all line up.",
        ],
        table: "partition",
      },
      {
        h: "Connectivity and embedding",
        p: [
          "A model with a coupling between every pair of spins, such as number partitioning, is called fully connected. Devices usually connect each qubit to a few others. To run a fully connected model, a logical spin is represented by a chain of several physical qubits that are strongly coupled to agree with one another. Each logical coupling is placed on some link between two chains. This is called minor embedding, and I recall it from the annealing literature. A chain costs several qubits, so the largest fully connected problem a device can hold is much smaller than its qubit count. For a graph with n nodes and sparse hardware, chain lengths typically grow with n, which I state as a general pattern and do not quantify.",
          "Chains add their own problems. The coupling holding a chain together must be strong enough that the qubits agree, but a strong coupling is a large coefficient, which uses up the available range and shrinks everything else after scaling. This is exactly the same trade-off as the penalty weight in the fourth guide, and it has the same cause: a rule, here that the chain agrees, is enforced by an energy cost. A chain that breaks, with its qubits disagreeing, produces a result that does not correspond to any assignment of the original problem, and software has to repair it by majority vote or discard it.",
        ],
      },
      {
        h: "Worked example: the cost of density",
        p: [
          "Count the couplings. A fully connected model on n spins has n(n − 1)/2 of them. For the seven-number partition set, that is 21. Seven physical qubits with four neighbours each provide at most 7 × 4 / 2 = 14 links, fewer than the 21 the model needs, so at least some spins must be represented by chains of two or more qubits. The exact number depends on the layout and is found by an embedding program, which the lab does not include. The general point is the counting: dense models need more hardware links than a sparse device provides per qubit, so chains are unavoidable.",
          "Compare the sparse alternative. A chain of n spins with each coupled to its neighbour has n − 1 couplings, which needs no embedding on a device with a chain layout. This is why the structure of the problem matters more than its size, and why a benchmark that picks problems matching the hardware graph can look much better than one built from a realistic fully connected problem.",
        ],
      },
      {
        h: "What the lab does not model",
        p: [
          "The lab treats the Ising model as exact. It does not round coefficients, embed, simulate noise or model any device. The Quantum Annealing Lab has a guide on real hardware, noise and embedding. The numbers here are only the ratios and the counts that those effects depend on.",
          "Reading about devices, look for three things: how many distinct coefficient levels the hardware can set, how the reported problem size counts chains, and whether the benchmark used problems that match the hardware graph or problems with a natural structure.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Counting the qubits of a device as the problem size. The usable size is smaller after chains.",
          "Choosing a very large penalty or chain strength to be safe, which uses up the coefficient range.",
          "Treating the coefficient ratio as a precise threshold. It is a rough indicator.",
          "Comparing a hardware-graph problem with a dense one and drawing a general conclusion.",
          "Ignoring chain breaks when counting successes.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Number partitioning tab, read the range of coupling sizes for each set", href: "/ising-qubo-lab" },
      { label: "Quantum Annealing Lab: guide on hardware, noise and embedding", href: "/quantum-annealing-lab/real-hardware-noise-and-embedding" },
      { label: "Guide: Constraints and penalty weights", href: "/ising-qubo-lab/constraints-and-penalty-weights" },
    ],
    faq: [
      { q: "What is a minor embedding?", a: "A mapping from a logical problem graph to a hardware graph in which each logical node becomes a connected chain of physical qubits. I describe it from memory of the literature." },
      { q: "Why not set every chain very strong?", a: "A strong chain coupling is a large coefficient, so after scaling the other coefficients shrink and may fall below the device's precision." },
      { q: "Is the ratio of coefficients a hard limit?", a: "No. It is a proxy. What matters is whether the energy gaps that separate the answer from the alternatives survive rounding." },
      { q: "Does a gate-model device have the same limits?", a: "Different ones. Coupling between distant qubits costs extra gates, and precision limits show up as gate errors. The idea that structure matters carries over." },
      { q: "Where can I find device numbers?", a: "In the manufacturers' current documentation. They change, and I do not give them here." },
    ],
    related: ["number-partitioning-as-an-ising-model", "constraints-and-penalty-weights", "heuristics-greedy-descent-and-annealing"],
  },
  {
    slug: "reproduce-the-ising-and-qubo-lab-in-python",
    title: "Reproduce the Ising and QUBO lab in Python",
    summary: "A short NumPy script that converts a QUBO to an Ising model, partitions numbers, finds the smallest penalty weight and runs simulated annealing, with the real output of one run printed and explained.",
    minutes: 9,
    sections: [
      {
        h: "What the script does",
        p: [
          "The script below uses only NumPy and the standard library. It does four things in order. It converts the three-bit QUBO from the first guide to an Ising model and checks the two energies on all eight assignments. It finds the smallest difference for the numbers 4, 5, 6, 7 and 8. It looks for the lowest-energy choice of three items out of six at several penalty weights. And it builds a random ten-spin Ising model, finds the exact minimum, counts the local minima and measures how often simulated annealing finds the minimum.",
          "I ran the script exactly as printed here and copied its output without editing. The sections below compare each printed line with the lab and with the hand calculations in the earlier guides. The random part uses NumPy's default generator with a fixed seed, so you should see the same numbers with the same NumPy version, and a slightly different count for the annealing lines with another version, since generator streams can change between releases. The annealing code was written separately from the TypeScript in the lab, with its own random generator, which is why the rates differ a little from the lab's table.",
        ],
      },
      {
        h: "The script",
        code: DEMO,
      },
      {
        h: "What I got",
        code: OUT,
        p: [
          "The first two lines show the fields −0.25, −0.5 and −0.25 and an offset of −2, the same numbers as the hand calculation in the second guide, and a largest energy mismatch of exactly 0 over all eight assignments. The partition line shows a smallest difference of 0 and an energy of 0 for 4, 5, 6, 7 and 8, as the lab reports. The penalty lines show five items at lambda = 0.5 with value 29, four items at 2 and 4.95 with value 26, and three items at 5.05 and 10 with value 21. This is the pattern of the penalty table, with the switch between 4.95 and 5.05 that the hand argument predicted.",
          "The last four lines are the random ten-spin model. The exact minimum is −14.7023 and 2 assignments reach it, a state and its mirror. There are 6 single-flip local minima. Annealing with 10 sweeps found the minimum in 168 of 200 runs, and with 100 sweeps in 200 of 200. For comparison, the lab's average over 20 random ten-spin instances is 75 percent at 10 sweeps and 99 percent at 100, so this one instance is a little easier than average at 10 sweeps. That is ordinary variation between instances, not a discrepancy.",
        ],
      },
      {
        h: "How each part of the script works",
        p: [
          "The conversion uses the three formulas from the second guide directly. The array J holds the upper triangle of Q divided by 4. The fields start as half the diagonal, and adding the row sums and the column sums of J gives every spin the contribution of each partner, once from each side of the triangle. The offset is half the sum of the diagonal plus a quarter of the sum above it. The loop then compares the two energies on every assignment, using s = 2x − 1, so that a bit of 1 is a spin of plus one.",
          "The partitioning part tries every sign vector and keeps the smallest absolute difference. It does not use the Ising form at all, and that is deliberate: it gives an answer that does not depend on the expansion of the square, so the lab's Ising energy can be checked against it. The penalty part computes the energy as minus the value of the chosen items plus lambda times the squared miscount, which is the formula in the fourth guide before it is expanded into a matrix, so it avoids repeating any error in the expansion. The loop keeps a candidate only when its energy is lower by more than a small tolerance, so ties do not flip the answer back and forth.",
          "The random part builds the energy of all 1,024 states at once with an einsum, and finds the local minima by computing the energy change of every possible single flip for every state, then keeping the states where none is negative. The annealing function is the same algorithm as the lab's: sweeps of every spin, the Metropolis rule, and a geometric ladder from 3 to 0.05. It records the lowest energy it ever sees rather than the final state, which is a small difference from reporting the end state.",
        ],
      },
      {
        h: "Checks you can run",
        p: [
          "Change the seed to 2, 3 and 4 and rerun the last part. The exact minimum changes, the count of local minima changes, and the annealing success at 10 sweeps moves around the lab's average. I did not run those variants, so I cannot give you their numbers. If your minimum count is always 2, check that you are using a model with no fields. With fields added the mirror symmetry is broken and the count can be 1.",
          "Replace the numbers 4, 5, 6, 7, 8 by 7, 9, 13, 21, 34, 55 in the partition part. You should find a smallest difference of 3 and a lowest energy of 9, matching the table in the third guide. I also did not run this variant as a separate script, but the lab's engine, which was checked against a brute-force enumeration, gives those values.",
        ],
      },
      {
        h: "Extending it",
        list: [
          "Fold a symmetric QUBO matrix into the upper triangle before converting, with Q = np.triu(Q) + np.tril(Q, -1).T, to avoid counting each pair twice.",
          "Add a second constraint with its own weight and check which pair of weights gives a legal minimum.",
          "Time the exhaustive search for n = 14, 16, 18 and 20 and note where it stops being practical on your machine.",
          "Write a restart loop around the annealing and compare three short runs with one long run, as in the sixth guide.",
          "Replace the Gaussian couplings with a chain or a tree and see how the local-minimum count changes.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Comparing annealing results from different random generators and treating small differences as errors.",
          "Forgetting that the exhaustive minimum is only available for small n. The script cannot tell you whether annealing found the minimum for n = 40.",
          "Reading the annealing success rate for one instance as a general property of the method.",
          "Using the Gaussian model and concluding that all Ising problems are this easy.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: compare the first lines of output with the QUBO and Ising tab", href: "/ising-qubo-lab" },
      { label: "Lab: compare the penalty lines with the Constraints tab", href: "/ising-qubo-lab" },
      { label: "Guide: Heuristics, greedy descent and annealing", href: "/ising-qubo-lab/heuristics-greedy-descent-and-annealing" },
    ],
    faq: [
      { q: "Do I need anything besides NumPy?", a: "No. The script uses itertools from the standard library and NumPy." },
      { q: "How long does it take?", a: "A few seconds on an ordinary computer. The annealing part takes most of the time." },
      { q: "Will I get the same numbers?", a: "The first lines, yes, since they are exact. The annealing counts depend on the NumPy version and its generator." },
      { q: "Why does it differ from the lab's table?", a: "The script uses one instance and 200 runs, the table averages over 20 instances and 20 starts each, and the two use different random generators." },
      { q: "Can I use the code for larger problems?", a: "The exhaustive parts double in cost with each added spin, so they stop being practical around 22 to 25 spins. The annealing part scales much better but cannot verify its own answer." },
    ],
    related: ["heuristics-greedy-descent-and-annealing", "constraints-and-penalty-weights", "converting-between-qubo-and-ising"],
  },
];

export function getGuide(slug: string): IsGuide | undefined {
  return guides.find((g) => g.slug === slug);
}
