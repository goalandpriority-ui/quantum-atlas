export const QC_REVIEWED = "December 2026";

export type QcSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  code?: string;
  table?: "gates" | "optimize" | "route" | "success";
};

export type QcGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: QcSection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: { label: string; note: string; href?: string }[] = [
  { label: "A. Barenco et al., “Elementary gates for quantum computation,” Physical Review A (1995)", note: "The classic paper showing that CNOT and one-qubit gates are enough, with constructions for controlled gates and the Toffoli gate. Cited from memory." },
  { label: "F. Vatan and C. Williams, “Optimal quantum circuits for general two-qubit gates,” Physical Review A (2004)", note: "I recall that any two-qubit gate can be built from at most three CNOT gates and one-qubit gates. Cited from memory." },
  { label: "V. V. Shende, I. L. Markov and S. S. Bullock, “Minimal universal two-qubit controlled-NOT-based circuits,” Physical Review A (2004)", note: "A related result on the minimum number of CNOT gates for two-qubit unitaries. Cited from memory." },
  { label: "M. Y. Siraichi et al., “Qubit allocation,” CGO (2018)", note: "I recall that this work treats the placement of qubits on a device as a problem that is hard in general. Cited from memory." },
  { label: "G. Li, Y. Ding and Y. Xie, “Tackling the qubit mapping problem for NISQ-era quantum devices,” ASPLOS (2019)", note: "A heuristic router, often called SABRE, that is widely used as a baseline. Cited from memory. The lab's router is much simpler." },
  { label: "A. Cowtan et al., “On the qubit routing problem,” TQC (2019)", note: "A study of routing circuits onto limited coupling maps. Cited from memory." },
  { label: "M. A. Nielsen and I. L. Chuang, Quantum Computation and Quantum Information (Cambridge University Press, 2000)", note: "The standard textbook treatment of universal gate sets and circuit identities." },
];

const DEMO = `import numpy as np
from collections import deque

I2 = np.eye(2); X = np.array([[0, 1], [1, 0]], complex); H = np.array([[1, 1], [1, -1]], complex) / np.sqrt(2)
T = np.diag([1, np.exp(1j * np.pi / 4)]); Tdg = T.conj().T
def rz(a): return np.diag([np.exp(-1j * a / 2), np.exp(1j * a / 2)])
SX = 0.5 * np.array([[1 + 1j, 1 - 1j], [1 - 1j, 1 + 1j]])

def same(a, b):                                   # equal up to a global phase
    k = np.vdot(a.ravel(), b.ravel()); k /= abs(k)
    return np.abs(a * k - b).max()

def embed(n, gate, qs):                           # gate on qubits qs (first qubit is the most significant bit of the gate)
    D = 2 ** n; U = np.zeros((D, D), complex)
    for col in range(D):
        bits = [(col >> q) & 1 for q in range(n)]
        sub = 0
        for q in qs: sub = 2 * sub + bits[q]
        for out in range(2 ** len(qs)):
            amp = gate[out, sub]
            if amp == 0: continue
            nb = bits[:]
            for k, q in enumerate(qs): nb[q] = (out >> (len(qs) - 1 - k)) & 1
            U[sum(b << q for q, b in enumerate(nb)), col] += amp
    return U

CX = np.array([[1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 0, 1], [0, 0, 1, 0]], complex)
SWAP = np.eye(4)[[0, 2, 1, 3]].astype(complex)
CZ = np.diag([1, 1, 1, -1]).astype(complex)
def CP(l): return np.diag([1, 1, 1, np.exp(1j * l)])
CCX = np.eye(8, dtype=complex); CCX[[6, 7]] = CCX[[7, 6]]

def run(n, ops):                                  # ops: (gate matrix, qubits)
    U = np.eye(2 ** n, dtype=complex)
    for g, qs in ops: U = embed(n, g, qs) @ U
    return U

# 1. gate identities used by the decomposition
l = 0.7
print("h    : %.1e" % same(run(1, [(H, [0])]), run(1, [(rz(np.pi / 2), [0]), (SX, [0]), (rz(np.pi / 2), [0])])))
print("cz   : %.1e" % same(run(2, [(CZ, [0, 1])]), run(2, [(H, [1]), (CX, [0, 1]), (H, [1])])))
print("swap : %.1e" % same(run(2, [(SWAP, [0, 1])]), run(2, [(CX, [0, 1]), (CX, [1, 0]), (CX, [0, 1])])))
print("cp   : %.1e" % same(run(2, [(CP(l), [0, 1])]), run(2, [(rz(l / 2), [0]), (CX, [0, 1]), (rz(-l / 2), [1]), (CX, [0, 1]), (rz(l / 2), [1])])))
a, b, t = 0, 1, 2
toffoli = [(H, [t]), (CX, [b, t]), (Tdg, [t]), (CX, [a, t]), (T, [t]), (CX, [b, t]), (Tdg, [t]), (CX, [a, t]), (T, [b]), (T, [t]), (H, [t]), (CX, [a, b]), (T, [a]), (Tdg, [b]), (CX, [a, b])]
print("ccx  : %.1e" % same(run(3, [(CCX, [0, 1, 2])]), run(3, toffoli)))

# 2. any one-qubit unitary as rz sx rz sx rz
rng = np.random.default_rng(3)
worst = 0
for _ in range(200):
    th, ph, la = rng.uniform(0, np.pi), rng.uniform(-np.pi, np.pi), rng.uniform(-np.pi, np.pi)
    U = np.array([[np.cos(th / 2), -np.exp(1j * la) * np.sin(th / 2)], [np.exp(1j * ph) * np.sin(th / 2), np.exp(1j * (ph + la)) * np.cos(th / 2)]])
    V = rz(ph + np.pi) @ SX @ rz(th + np.pi) @ SX @ rz(la)
    worst = max(worst, same(U, V))
print("rz sx rz sx rz, 200 random unitaries: %.1e" % worst)

# 3. route a circuit on a line with SWAPs and check it against the original, up to the final qubit order
def route_line(n, cxs):
    lay = list(range(n)); out = []; swaps = 0                 # lay[logical] = physical
    for (c, t) in cxs:
        while abs(lay[c] - lay[t]) > 1:
            step = 1 if lay[t] > lay[c] else -1
            p, q = lay[c], lay[c] + step
            out.append((SWAP, [p, q])); swaps += 1
            for k in range(n):
                if lay[k] == q: lay[k] = p
            lay[c] = q
        out.append((CX, [lay[c], lay[t]]))
    return out, lay, swaps

n = 4
cxs = [(0, 1), (0, 2), (0, 3)]                                  # GHZ fan-out after a Hadamard
orig = run(n, [(H, [0])] + [(CX, list(p)) for p in cxs])
ops, lay, swaps = route_line(n, cxs)
comp = run(n, [(H, [0])] + ops)
perm = np.zeros((2 ** n, 2 ** n))                               # moves logical qubit k to physical position lay[k]
for x in range(2 ** n):
    y = sum(((x >> k) & 1) << lay[k] for k in range(n)); perm[y, x] = 1
print("GHZ-4 on a line: %d SWAPs, difference from the original %.1e" % (swaps, same(perm @ orig, comp)))`;

const OUT = `h    : 1.2e-16
cz   : 2.2e-16
swap : 0.0e+00
cp   : 2.2e-16
ccx  : 2.8e-16
rz sx rz sx rz, 200 random unitaries: 4.7e-16
GHZ-4 on a line: 2 SWAPs, difference from the original 0.0e+00`;

export const guides: QcGuide[] = [
  {
    slug: "what-a-quantum-compiler-does",
    title: "What a quantum compiler does: from an algorithm to the gates a device can run",
    summary: "The stages of compiling a circuit: decomposition into native gates, optimisation, routing onto a coupling map, and why every stage must keep the same operation.",
    minutes: 6,
    sections: [
      {
        h: "The gap between an algorithm and a device",
        p: [
          "An algorithm is written with convenient gates: a Hadamard, a controlled phase, a Toffoli, a SWAP between any two qubits. A device offers a short list of operations it can run well, called its native gates, and it often lets only some pairs of qubits interact. A quantum compiler, also called a transpiler, translates the first into the second. It must not change what the circuit computes, and it should keep the number of noisy operations as small as possible, because every extra gate costs fidelity.",
          "This lab compiles circuits of up to five qubits to the native set rz, sx and cx, where rz is a rotation about z, sx is the square root of X, and cx is the controlled-NOT. I picked this set because it is a common choice of the kind used on superconducting devices, and I recall that other platforms use other native two-qubit gates, so it should be read as one example. The lab checks every compiled circuit against the original by building both unitary matrices and comparing them.",
        ],
      },
      {
        h: "The stages",
        list: [
          "Decomposition. Gates with three or two qubits are rewritten with cx and one-qubit gates. A Toffoli becomes 6 cx and some one-qubit gates, a SWAP becomes 3 cx, a controlled phase becomes 2 cx.",
          "Translation. Every one-qubit gate becomes rz and sx gates. Any one-qubit unitary can be written as five gates, rz sx rz sx rz, and often fewer.",
          "Optimisation. Neighbouring one-qubit gates are merged into one, and pairs of identical cx gates that meet are cancelled.",
          "Routing. If a cx acts on two qubits that are not coupled, SWAP gates move them next to each other along a shortest path. The SWAPs are themselves decomposed into cx.",
          "Layout. The choice of which physical qubit holds each logical qubit at the start. A good choice reduces the SWAPs needed.",
        ],
      },
      {
        h: "What stays the same",
        p: [
          "The compiled circuit must act on every input state exactly as the original does, up to two things that have no physical effect. The first is a global phase, which multiplies the whole state by a number of modulus one and cannot be observed. The second, after routing, is the order of the qubits: SWAPs leave the logical qubits in different physical places, and the compiler records where. The lab's check removes the global phase and applies the recorded permutation, and then compares all entries of the two unitary matrices. For the circuits in the lab, the largest difference is about 10⁻¹⁵, which is rounding error of the computer.",
          "I should say what this check covers. It compares unitaries, which needs a matrix of size 2^n by 2^n, so it is possible for five qubits and not for fifty. For large circuits, compilers use identities that are known to be correct and do not check the whole matrix. That is a limit of the lab's method and not of compilers.",
        ],
      },
      {
        h: "Worked example: a Hadamard",
        p: [
          "A Hadamard gate is not in the native set. The lab writes it as rz(π/2), sx, rz(π/2), three gates, in time order. In matrix terms these three multiply to the Hadamard times a global phase, which the check removes. On a device where rz is a virtual gate that costs no time, the Hadamard costs one sx. If you put an H on a qubit and then another H straight after it, the compiler's optimisation level 1 merges the six gates into one identity and removes them all. I verified the three-gate form numerically, against a NumPy calculation, as the Python guide shows.",
          "The point of the example is the shape of the work. Each stage takes a circuit and returns another one with the same operation. The stages differ in what they aim to improve: the first makes the circuit runnable, the next ones make it cheaper.",
        ],
      },
      {
        h: "Why the order of the stages matters",
        p: [
          "The stages are run in a fixed order because each one makes the next easier or harder. Decomposition comes first, since the router and the optimiser work on a circuit of one- and two-qubit gates only. Routing comes before the final optimisation, because the SWAPs it adds are made of cx gates, and some of those cancel against neighbours. Running the optimiser only before routing would miss that saving, which is why the lab runs it again after.",
          "A different order can give a different count. A circuit with a controlled phase between distant qubits, for example, can be routed as a controlled phase and then decomposed, or decomposed and then routed. In the lab the order is decompose, translate, route, then optimise, and I did not compare other orders, so I cannot say which is best in general.",
        ],
      },
      {
        h: "Worked example: a three-qubit GHZ circuit end to end",
        p: [
          "Take the GHZ circuit on three qubits: a Hadamard on qubit 0, then cx(0,1) and cx(0,2). Decomposition has nothing to do, since the gates are already one- and two-qubit gates. Translation turns the Hadamard into rz, sx, rz, so the circuit now has 2 cx, 2 rz and 1 sx. On an all-to-all device that is the end. On a line, cx(0,2) is not on a coupled pair, so one SWAP is inserted, three cx, which makes 5 cx before optimisation. Part of the SWAP cancels against a neighbouring cx, and the lab reports 3 cx at level 2. In each case the compiled circuit prepares the same three-qubit GHZ state, which the equivalence check confirms.",
        ],
      },
      {
        h: "What the compiler does not decide",
        list: [
          "Which algorithm to run. A compiler does not replace a poor algorithm by a good one.",
          "How the device is calibrated. The compiler uses the native gates as given.",
          "Whether the result is worth running. That depends on the noise, as the success-estimate guide discusses.",
        ],
        callout: "A compiler changes how a circuit is written, never what it computes, and the interesting question is how many noisy gates the new form contains.",
      },
    ],
    tryIt: [
      { label: "Lab: Gate decomposition tab, pick the Hadamard", href: "/compiler-lab" },
      { label: "Dictionary: transpilation", href: "/dictionary/transpilation" },
      { label: "Dictionary: universal gate set", href: "/dictionary/universal-gate-set" },
    ],
    faq: [
      { q: "Is a compiler the same as a transpiler?", a: "In this context the words are used for the same thing: rewriting a circuit into the native gates and connectivity of a device. Some authors reserve compiler for going from a high-level program to a circuit." },
      { q: "Why rz, sx and cx?", a: "It is a small set that can express any circuit, and it is one that, as I recall, matches the native operations of some superconducting devices. The lab uses it as an example." },
      { q: "Does the compiled circuit give exactly the same results?", a: "Yes on an ideal device, up to a global phase and the qubit order after routing. On a real device it gives different results because of noise, which is why the number of gates matters." },
      { q: "Can a compiler make a circuit faster?", a: "It can lower the depth by merging and cancelling gates, as the optimisation tab shows. It cannot go below what the connectivity requires." },
      { q: "Why is there a global phase?", a: "A global phase multiplies the whole state and cannot be measured. The compiler is free to change it." },
    ],
    related: ["decomposing-gates-to-native-gates", "peephole-optimization-and-merging", "routing-and-swap-insertion"],
  },
  {
    slug: "decomposing-gates-to-native-gates",
    title: "Decomposing gates into native gates: rz, sx and cx",
    summary: "How multi-qubit gates become cx and one-qubit gates, how any one-qubit gate becomes rz and sx, and what each costs, with a numerical check of every identity.",
    minutes: 7,
    sections: [
      {
        h: "Multi-qubit gates",
        p: [
          "The lab's native two-qubit gate is the cx. Every other gate with two or three qubits is rewritten with it. The decompositions used are standard ones, going back to the early work on elementary gates for quantum computation, which I cite from memory, and they are not always the cheapest.",
        ],
        list: [
          "Controlled-Z is a cx with a Hadamard on the target before and after. Cost: 1 cx.",
          "SWAP is three cx: cx from a to b, cx from b to a, cx from a to b. Cost: 3 cx.",
          "A controlled phase by angle λ is an rz of λ/2 on the control, a cx, an rz of −λ/2 on the target, a cx, and an rz of λ/2 on the target. Cost: 2 cx.",
          "The Toffoli gate uses 6 cx with seven T-type gates and two Hadamards. Cost: 6 cx.",
        ],
      },
      {
        h: "Any one-qubit gate as rz and sx",
        p: [
          "A one-qubit unitary has, up to a global phase, three angles. It can be written as a rotation about z, then a rotation about y, then another about z. On a device with only rz and sx, the middle rotation is made from two sx gates: the formula, as a matrix product, is rz(φ + π) · sx · rz(θ + π) · sx · rz(λ), so rz(λ) acts first in time, for a unitary with angles θ, φ and λ. I did not trust my memory of this formula and checked it numerically for 200 random unitaries in Python, with the largest difference 5 × 10⁻¹⁶.",
          "Two cases are cheaper. If θ is zero, the gate is a single rz, with angle φ + λ, and it can be dropped if that angle is zero. If θ is a quarter turn, π/2, the gate needs only one sx: rz(λ − π/2), sx, rz(φ + π/2). The Hadamard is of this kind, and costs two rz and one sx. The lab uses these cases.",
          "The angles themselves are found from the matrix. The phase of the top-left entry gives the global phase, and the phases of the lower-left and minus the upper-right entries, less that phase, give φ and λ. In writing the lab's code I first took a half-sum and half-difference of two phase differences, and this has a sign ambiguity of π that turned some gates into the wrong ones. The circuits then failed the equivalence check, which is what the check is for, and the fix was to measure both angles against the global phase.",
        ],
        table: "gates",
      },
      {
        h: "Reading the table",
        p: [
          "The table gives the native gate counts at optimisation level 0, with no merging. A Hadamard is 2 rz and 1 sx, an X gate is 2 sx, and the S and T gates are single rz rotations by π/2 and π/4. The controlled-Z has 1 cx and, since it contains two Hadamards, 4 rz and 2 sx. The controlled phase has 2 cx and 3 rz, and no sx. The SWAP is 3 cx and nothing else. The Toffoli has 6 cx, 11 rz and 2 sx.",
          "Because rz is virtual on many devices, a common way to read the table is to look at the cx and sx columns, since those cost time and error. The Toffoli then costs 6 cx and 2 sx. That reading is the one the lab's success estimate uses, and it is an assumption about the device and not a law.",
        ],
      },
      {
        h: "Worked example: the controlled phase",
        p: [
          "Take a controlled phase of 0.8 rad on qubits 0 and 1. Its matrix is the identity except for the entry e^{0.8i} on the state where both qubits are 1. The decomposition rz(0.4) on qubit 0, cx(0,1), rz(−0.4) on qubit 1, cx(0,1), rz(0.4) on qubit 1 gives the same matrix up to a global phase. The lab's engine checks it and finds a largest difference of 2 × 10⁻¹⁶, and the Python guide checks the same identity independently with the angle 0.7 and finds 2 × 10⁻¹⁶.",
          "Why does it work? The two cx gates make the phase on the target depend on the parity of the two qubits, and the three rz rotations put the right phase on each of the four basis states. The check does not need the explanation, which is why it is useful.",
        ],
        callout: "A decomposition is correct only if its matrix equals the original up to a global phase. The lab verifies that for every gate it uses, and so should any code that does the same.",
      },
      {
        h: "Cheaper is possible",
        p: [
          "The Toffoli decomposition with 6 cx is a standard one. I recall that 6 is the minimum number of cx gates for a Toffoli with no extra qubits, and I do not claim to have verified that. Some devices have native gates for other operations, and then the counts differ. The lab does not search for cheaper circuits, and a real compiler may find some.",
        ],
      },
      {
        h: "Worked example: the SWAP",
        p: [
          "To see why three cx exchange two qubits, follow a state where qubit a holds x and qubit b holds y, both bits. The first cx replaces y by x XOR y. The second, with the roles reversed, replaces x by x XOR (x XOR y), which is y. The third replaces the second qubit by (x XOR y) XOR y, which is x. The two values have been exchanged, using three steps and no extra storage. The same argument works for superposition states because every step is a linear map, and the lab confirms the matrix equals the SWAP exactly, with a difference of zero in the script.",
          "This is also why a SWAP is expensive: it costs as much as three of the gates the algorithm asked for, and a routing step that needs several of them can dominate the circuit.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Assuming a decomposition is correct because it looks right. Always check the matrix.",
          "Forgetting that the order of the gates in the formulas is time order from left to right, the reverse of the order in a matrix product.",
          "Taking the angle of the controlled phase with the wrong sign.",
          "Counting rz gates as costly on a device where they are virtual, or as free on a device where they are not.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Gate decomposition tab, pick the Toffoli", href: "/compiler-lab" },
      { label: "Lab: QFT and Phase Estimation Lab, a circuit full of controlled phases", href: "/qft-phase-estimation-lab" },
      { label: "Dictionary: universal gate set", href: "/dictionary/universal-gate-set" },
    ],
    faq: [
      { q: "Why does the lab not use the minimum number of gates?", a: "It uses standard decompositions that are easy to check. Finding the cheapest circuit is a harder problem that the lab does not attempt." },
      { q: "Is a Hadamard really three gates?", a: "In rz and sx, yes: two rz and one sx. The two rz are virtual on many devices, so the real cost is one sx." },
      { q: "What does 'up to a global phase' mean?", a: "That the matrices differ by a factor of modulus one, which has no physical effect." },
      { q: "Why does a SWAP take three cx?", a: "Three alternating cx gates exchange the two qubit values, the same as the three XOR steps that swap two bits." },
      { q: "Are the decompositions unique?", a: "No. Many circuits give the same operation, and the compiler picks one." },
    ],
    related: ["what-a-quantum-compiler-does", "peephole-optimization-and-merging", "reproduce-the-compiler-lab-in-python"],
  },
  {
    slug: "peephole-optimization-and-merging",
    title: "Peephole optimization: merging one-qubit gates and cancelling cx pairs",
    summary: "How runs of one-qubit gates are merged into a single rotation, how matching cx pairs cancel, how much this saves on the lab's circuits, and what such a simple optimiser cannot see.",
    minutes: 7,
    sections: [
      {
        h: "Optimising by looking at a few gates at a time",
        p: [
          "A peephole optimiser looks at a small window of the circuit, finds a pattern that has a cheaper equivalent, and replaces it. It does not need to understand the whole algorithm. The lab's optimiser has two such patterns, and they are applied one after the other. Level 1 merges one-qubit gates. Level 2 adds the cancellation of identical cx pairs and repeats both until nothing changes.",
        ],
      },
      {
        h: "Merging runs of one-qubit gates",
        p: [
          "Between two two-qubit gates, a qubit may receive many one-qubit gates in a row. Their product is one two-by-two unitary, and any such unitary can be written with at most five native gates, rz sx rz sx rz, with two sx among them. So a run of any length costs at most two sx. The lab multiplies the matrices of the run, extracts the three angles, and writes the product with the shortest form it knows: nothing if the product is the identity, one rz if it is a z rotation, one sx and two rz for a quarter-turn rotation, and two sx otherwise.",
          "The saving is largest where the circuit has many one-qubit gates and few two-qubit gates, as in a random circuit. In the table, a random four-qubit circuit with 8 cx has 51 one-qubit gates after level 0 translation, and 32 after merging, a drop of 37 percent. A Toffoli chain has 26 and then 24. A GHZ circuit and a QFT have none to save, since in the GHZ circuit the one-qubit gate is a single Hadamard, and in the QFT the one-qubit gates are separated by cx gates.",
        ],
        table: "optimize",
      },
      {
        h: "Cancelling cx pairs",
        p: [
          "A cx is its own inverse. Two identical cx gates in a row, with no gate between them on either qubit, do nothing, so the compiler removes both. The lab keeps a stack of recent gates for each qubit, and when a cx finds the same cx on top of the stack of both of its qubits, it cancels the pair.",
          "On the circuits as they come, cancellation finds nothing: the table shows the same cx count at levels 1 and 2. It matters after routing. A SWAP is three cx, cx(a,b), cx(b,a), cx(a,b), and if a cx(a,b) of the circuit sits just before it, the first two cancel and the pair costs two cx in place of four. This is simple algebra and I checked it only through the routed circuits. In the GHZ fan-out on a line of four qubits, the plain count is 3 cx for the circuit plus 6 for two SWAPs, 9 in all, and the optimiser reduces this to 5. On five qubits, the plain count on a line is 4 + 9 = 13, and the optimised one is 7.",
          "The orientation of the SWAP matters. If the preceding cx has the opposite direction to the first cx of the lab's fixed SWAP decomposition, nothing cancels, even though a SWAP is symmetric and could be written with either orientation. A router that chose the orientation to match would save more. I did not implement this, and it may explain why the QFT and the Toffoli chain show no cancellation at all.",
        ],
      },
      {
        h: "Worked example: a Toffoli chain",
        p: [
          "Four qubits, two Toffoli gates: Toffoli(0,1,2) then Toffoli(1,2,3). After decomposition each has 6 cx and the circuit has 12. At level 0 the one-qubit gates number 26 and the depth is 25. The second Toffoli begins with a Hadamard on qubit 3 and the first ends with one on qubit 2, and the two gates share qubits 1 and 2, so several one-qubit gates meet at the boundary and merge. At level 1 the count is 24 and the depth 23. The cx count remains 12, because no two identical cx gates meet.",
          "Could a smarter optimiser save cx here? Perhaps, with a rule that uses the way gates commute, which the lab's optimiser does not have. I did not look for such savings, and I do not claim any.",
        ],
        callout: "Peephole optimisation is safe and cheap, and it is local. It removes waste that is visible in a few neighbouring gates, and it does not find a better way to build the whole circuit.",
      },
      {
        h: "Worked example: three gates on one qubit",
        p: [
          "Suppose a qubit receives T, then S, then T, with no two-qubit gate between them. In rz terms these are rotations by π/4, π/2 and π/4, all about the z axis, and rotations about one axis add: the total is π, a single rz. Without merging, the translated circuit has three rz gates, and with merging one. Since the product is a pure z rotation, no sx is needed. A run such as H, T, H is different: the product is not a z rotation, the lab extracts its three angles, and it is written with at most two sx.",
          "On a device where rz is virtual this saving is small, because rz costs nothing. The saving that matters is the sx count, and it appears when a run contains several gates that each need an sx, for example a run of Hadamards and X gates, whose product needs at most two.",
        ],
      },
      {
        h: "What it cannot see",
        list: [
          "Gates that commute. Two cx gates with the same control commute, so a pair separated by another cx on the same control could cancel after reordering. The lab does not reorder.",
          "Identities over larger groups of gates, such as those that replace a whole block by a cheaper block.",
          "Gates that do nothing because of the state. If a qubit is known to be in a basis state, a controlled gate on it can be simplified. The lab does not track states.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Applying an optimisation that is correct only up to a phase in a controlled setting. A global phase is harmless on its own, and a phase inside a controlled gate is not.",
          "Believing that fewer gates always means a better circuit. The depth, the kind of gate and the noise of each also matter.",
          "Merging across a gate that acts on the same qubit. The lab flushes the run at every two-qubit gate.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Optimization tab, compare levels 0, 1 and 2 on the random circuit", href: "/compiler-lab" },
      { label: "Lab: Routing tab, watch cancellation after SWAPs on the GHZ circuit", href: "/compiler-lab" },
      { label: "Dictionary: transpilation", href: "/dictionary/transpilation" },
    ],
    faq: [
      { q: "Is the optimised circuit exactly the same operation?", a: "Yes, up to a global phase. The lab checks this by comparing unitary matrices." },
      { q: "Why does level 2 not reduce cx for the QFT?", a: "Because no identical cx gates meet in the circuit as written, and the SWAPs inserted by routing do not meet matching cx either, with the lab's fixed orientation." },
      { q: "How many gates can one run of one-qubit gates cost at most?", a: "Five native gates, with two sx. In many cases fewer." },
      { q: "What is a peephole?", a: "A small window of neighbouring gates that the optimiser examines at one time." },
      { q: "Could optimisation make a circuit worse?", a: "Not in gate count, with the lab's rules. A merged rotation is never longer than the run it replaces, and cancellation only removes gates." },
    ],
    related: ["decomposing-gates-to-native-gates", "routing-and-swap-insertion", "estimating-success-after-compilation"],
  },
  {
    slug: "routing-and-swap-insertion",
    title: "Routing and SWAP insertion: working within a coupling map",
    summary: "Why limited connectivity costs gates, how a greedy router moves qubits along shortest paths, and what it does on a line, a ring and a star, with the numbers from the lab and from an independent check.",
    minutes: 7,
    sections: [
      {
        h: "The coupling map",
        p: [
          "On many devices a two-qubit gate can act only on pairs of qubits that are physically coupled. The list of allowed pairs is the coupling map, a graph with the qubits as nodes. The lab offers four. On a line, qubit i is coupled to i + 1. A ring adds a coupling between the last qubit and the first. A star has one hub, qubit 0, coupled to all others, and none of the others coupled to each other. The all-to-all map has every pair, and is what an idealised circuit assumes.",
          "If a circuit asks for a cx on a pair that is not coupled, the compiler has to bring the two qubits together. The only tool is the SWAP, which exchanges the states of two coupled qubits, and costs three cx.",
        ],
      },
      {
        h: "The router",
        p: [
          "The lab's router goes through the circuit in order. One-qubit gates are placed on wherever the logical qubit currently sits. For a cx between logical qubits a and b, it finds the physical positions, and if they are not coupled, it finds a shortest path between them in the coupling graph and swaps the first qubit along the path until it is next to the second. Each SWAP changes the layout, which is the map from logical to physical qubits, and later gates see the new layout. When the circuit ends, the logical qubits are in a different arrangement from the one at the start, and the lab records both so that the equivalence check can account for it.",
          "This is a greedy method. It makes the best move for the next gate and does not look ahead, so it can undo later in the circuit what it did earlier. I recall that more careful routers, such as the one often called SABRE, look at several upcoming gates when they choose a SWAP, and that finding the least number of SWAPs is hard in general. Both are from memory, and the lab's router is much simpler.",
        ],
      },
      {
        h: "What it costs",
        p: [
          "The table lists, for each of four five-qubit circuits and each coupling map, the number of SWAPs with the identity layout, then the cx count after optimisation with that layout, and then the cx count with the best of 20 random layouts. All-to-all needs no SWAPs, so its cx count is the baseline: 4 for the GHZ fan-out, 26 for the QFT, 18 for the Toffoli chain and 10 for the random circuit.",
          "On a line, the QFT needs 11 SWAPs and 59 cx, 2.3 times the baseline. The Toffoli chain needs 11 SWAPs and 51 cx, 2.8 times. The random circuit needs 14 SWAPs and 52 cx, 5.2 times. The GHZ fan-out on a line needs 3 SWAPs, and the optimiser cancels some of the cx, so the 4 + 9 = 13 becomes 7. On a ring, the SWAP counts are lower: 9 for the QFT, 7 for the Toffoli chain, 7 for the random circuit.",
        ],
        table: "route",
      },
      {
        h: "The star, and matching the circuit to the map",
        p: [
          "The GHZ fan-out is cx(0, i) for every i. On a star with qubit 0 as the hub, every one of these gates is already on a coupled pair, so the router inserts nothing: 0 SWAPs, 4 cx. The same circuit on a line needs 3. The QFT on a star needs 10 SWAPs, because it asks for gates between many pairs of non-hub qubits, and each must be routed through the hub. The difference shows that no coupling map is better in general: it depends on the circuit.",
          "I checked the router's SWAP counts against an independent Python implementation of the same greedy rule, on the deterministic circuits for four and five qubits, on the line, the ring and the star. Every count I compared agreed. That checks that the lab's code does what the rule says, not that the rule is good.",
        ],
      },
      {
        h: "Worked example: GHZ on four qubits on a line",
        p: [
          "The circuit is H on qubit 0, then cx(0,1), cx(0,2), cx(0,3). The first cx is on a coupled pair. For cx(0,2), qubit 0 is at position 0 and qubit 2 at position 2, so the router swaps positions 0 and 1, which puts logical qubit 0 at position 1, next to position 2, and applies the cx. For cx(0,3), qubit 0 is now at 1 and qubit 3 at 3, so one more SWAP moves it to 2, and then the cx. That is 2 SWAPs, 6 cx, in addition to the 3 of the circuit, 9 in all, and the optimiser brings it to 5. The routed circuit equals the original up to the qubit order, with a largest difference of 0 in the Python check.",
        ],
        callout: "Routing adds gates that the algorithm did not ask for. Each SWAP is three cx, and the number of SWAPs depends on both the circuit and the coupling map.",
      },
      {
        h: "Why a shortest path is not always the best path",
        p: [
          "The router moves the first qubit along a shortest path toward the second, one SWAP per edge. On a line that is the only sensible choice. On a ring there are two paths around, and the router takes the shorter. On a star the path between two non-hub qubits always passes through the hub, so every such gate costs one SWAP, and the SWAP puts one of the two logical qubits on the hub.",
          "That last effect has a price. After the SWAP the hub holds a different logical qubit, so a later gate that expected the original one at the hub now finds it elsewhere and needs its own SWAP. A router with look-ahead could choose which of the two qubits to move, and the lab's rule always moves the first. I did not test the alternative, and I mention it as a reason the star's numbers for the QFT and the Toffoli chain should be read as results of this particular rule.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Comparing routed circuits without allowing for the final permutation of the qubits.",
          "Counting SWAPs and forgetting that each is three cx before optimisation.",
          "Judging a coupling map without a circuit to run on it.",
          "Assuming that the router gives the minimum number of SWAPs. It does not.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Routing tab, GHZ on a star and on a line", href: "/compiler-lab" },
      { label: "Lab: Quantum Volume Lab, connectivity and compilation", href: "/quantum-volume-lab/connectivity-compilation-and-what-is-hidden" },
      { label: "Lab: Trapped-Ion Lab, a platform with all-to-all coupling", href: "/trapped-ion-lab" },
    ],
    faq: [
      { q: "What is a layout?", a: "The assignment of logical qubits to physical ones. It changes every time a SWAP is applied." },
      { q: "Why does the lab's check allow a permutation?", a: "Because routing leaves the logical qubits on different physical qubits at the end, and that is a relabelling, not an error." },
      { q: "Why is the star good for GHZ and bad for the QFT?", a: "The GHZ circuit only couples the hub to others. The QFT couples many pairs of non-hub qubits." },
      { q: "Could a better router lower the counts?", a: "Yes. The lab's router is greedy, and the layout search of the next guide shows how large the gap can be." },
      { q: "Are SWAPs always needed?", a: "Not on a device that couples every pair, or if the circuit only uses coupled pairs." },
    ],
    related: ["layout-and-the-cost-of-connectivity", "peephole-optimization-and-merging", "estimating-success-after-compilation"],
  },
  {
    slug: "layout-and-the-cost-of-connectivity",
    title: "Layout: where you start decides how many SWAPs you need",
    summary: "How the initial placement of qubits changes the routed cost, what a search over layouts finds for the lab's circuits, and how far a small search is from the best possible layout for this router.",
    minutes: 7,
    sections: [
      {
        h: "The first choice matters",
        p: [
          "Before routing starts, each logical qubit has to be assigned a physical qubit. The lab's default is the identity: logical qubit i on physical qubit i. There is no reason for that to be a good choice. If two logical qubits interact many times, they should start next to each other, and if a qubit interacts with everything, it should sit at a well-connected place, such as the hub of a star.",
          "The lab's routing tab has a slider for the number of layout tries. With one try it uses the identity. With more it adds random permutations, routes each, and keeps the one with the fewest cx after optimisation, breaking ties by depth. The diagram in the tab shows which logical qubit starts on each physical qubit.",
        ],
      },
      {
        h: "What a search of 20 layouts finds",
        p: [
          "The routing table gives the cx count with the identity layout and with the best of 20 layouts, five qubits. On a line, the random circuit falls from 52 to 22, a reduction of 58 percent. The Toffoli chain falls from 51 to 49 and the QFT from 59 to 53. On a ring the QFT goes from 53 to 44, the Toffoli chain from 35 to 27, the random circuit from 31 to 22 and the GHZ fan-out from 7 to 6. On a star, the QFT goes from 56 to 44 and the Toffoli chain from 54 to 43. For the GHZ fan-out on a star, and for every circuit on the all-to-all map, nothing improves, since there is nothing to improve.",
          "The gain depends strongly on the circuit. The random circuit contains cx gates on a handful of pairs, and a good layout puts those pairs on edges. The QFT contains gates on every pair of qubits, so no layout is good for all of them, and the gain is modest.",
        ],
        table: "route",
      },
      {
        h: "How far from the best",
        p: [
          "With five qubits there are only 120 layouts, so I tried all of them with the lab's router, and report the results as my own measurement. For the random circuit on a line, the best of 120 gave 19 cx, against 22 for the best of 20, 52 for the identity, and a mean of 40 over all layouts. For the Toffoli chain on a line the best of 120 was 43 against 49, with a mean of 61.3. For the QFT on a line it was 53, equal to the best of 20, with a mean of 65. On the ring the best of 120 equalled the best of 20 for the QFT (44) and the Toffoli chain (27), and was 22 for the random circuit, which is what the 20 tries found.",
          "So a search of 20 layouts reaches the best layout for this router in some cases and misses by 3 to 6 cx in others. The identity layout is far from the best for the random circuit on a line, 52 against 19. In the other direction, it is near the best for the GHZ fan-out on a line, 7 against 6, even though the mean over layouts is 14. Which means that the identity is by chance a good layout for that circuit, and a bad one for many others.",
        ],
      },
      {
        h: "Why a random search is only a start",
        p: [
          "For five qubits one can try every layout. For a device with fifty qubits the number of layouts is astronomical, and a compiler uses smarter methods, such as starting from a placement that puts frequently interacting qubits close together, and then improving it. I recall that the layout problem is hard in general, in the sense that no efficient method is known that always finds the best answer, and I cite that from memory. The lab's search is the simplest method that works for a few qubits.",
          "The layout also interacts with the router: a layout is good only for a particular router, since the router decides which SWAPs are made. The numbers above are for the lab's greedy rule.",
        ],
      },
      {
        h: "Worked example: the random circuit on a line",
        p: [
          "The random five-qubit circuit has 10 cx on a few pairs. With the identity layout on a line, the router inserts 14 SWAPs, and the total after optimisation is 52 cx, 5.2 times the all-to-all count of 10. The best of 120 layouts puts the busiest pairs next to each other and ends at 19 cx, 1.9 times the baseline. Using the success estimate of the next guide with a 1 percent two-qubit error, the identity gives 0.589 and the best of 20 gives 0.797. That is the effect of a layout choice alone, with no change to the circuit or the device.",
        ],
        callout: "Where the qubits start is a free choice, and it can be worth more than any other optimisation in this lab for a circuit with few interacting pairs.",
      },
      {
        h: "How to choose a layout by hand",
        p: [
          "For a small circuit one can often choose a good layout by looking at which pairs of logical qubits share the most two-qubit gates. Count the cx gates on each pair, and place the pair with the highest count on a coupled edge, then the next pair, and so on, keeping connected pairs adjacent where the map allows. On a star, put the qubit that interacts with the most others on the hub. For the GHZ fan-out this is qubit 0, which is the identity layout, and it explains why the identity layout needs no SWAPs on the star.",
          "This rule is a heuristic of my own and not the lab's method, and I did not test it against the 120-layout search. It is offered because it explains the pattern in the table: the circuits whose gates concentrate on a few pairs gain the most from a search, and the circuits whose gates spread over all pairs gain the least.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Assuming that the identity layout is neutral. It is a particular layout, and it can be good or bad.",
          "Judging a router on one circuit with one layout.",
          "Searching layouts without checking that the routed circuit is still equivalent, which the lab does.",
          "Treating the best layout as independent of the router.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Routing tab, slide the layout tries from 1 to 40", href: "/compiler-lab" },
      { label: "Lab: Success estimate tab, see the same gain in probability", href: "/compiler-lab" },
      { label: "Dictionary: NISQ", href: "/dictionary/nisq" },
    ],
    faq: [
      { q: "Does a good layout change the circuit?", a: "No. It changes which physical qubit each logical qubit starts on, and the compiled circuit has the same operation up to the qubit order." },
      { q: "Why is the gain small for the QFT?", a: "Because the QFT has gates on every pair of qubits, so no placement keeps all of them next to each other." },
      { q: "How many layouts does the lab try?", a: "One, the identity, by default, and up to 40 with the slider. The first is always the identity." },
      { q: "Is the best layout the same on every device?", a: "No. It depends on the coupling map, the circuit and the router." },
      { q: "Could errors differ between qubits?", a: "On a real device they do, and a good layout would also prefer the better qubits. The lab treats all qubits alike." },
    ],
    related: ["routing-and-swap-insertion", "estimating-success-after-compilation", "what-compilers-do-not-tell-you"],
  },
  {
    slug: "estimating-success-after-compilation",
    title: "Estimating success after compilation: why every extra cx counts",
    summary: "How the lab turns gate counts into a success estimate, how well that estimate matches a noisy simulation, and what the numbers say about connectivity, layout and error rates.",
    minutes: 7,
    sections: [
      {
        h: "From gate counts to a probability",
        p: [
          "A compiled circuit is a list of noisy operations. If each two-qubit gate succeeds with probability 1 − e2 and each sx gate with 1 − e1, and the errors are independent, the chance that nothing goes wrong is (1 − e1) to the power of the number of sx gates, times (1 − e2) to the power of the number of cx gates. The rz gates are treated as free, as they are virtual on many devices. This product is the lab's success estimate. It is a rough guide and not a prediction, because real errors are not all independent, not all harmful to the answer, and not the same on every qubit.",
          "The estimate shows why the compiler matters. With e2 = 1 percent, the 4 cx of a five-qubit GHZ circuit on an all-to-all device give 0.99⁴ = 0.960. The same circuit on a line has 7 cx and gives 0.932. The circuit did not change, and the device connectivity cost almost three points.",
        ],
        table: "success",
      },
      {
        h: "What the numbers say",
        p: [
          "The success table uses e2 = 1 percent and e1 = 0.03 percent, with five qubits, and shows the identity layout and the best of 20 layouts. For the QFT the estimate is 0.769 on all-to-all, 0.552 on a line with the identity layout, and 0.586 with a layout search. For the Toffoli chain it is 0.833, 0.598 and 0.610 on a line, and 0.702 and 0.761 on a ring. For the random circuit the line goes from 0.589 to 0.797 when the layout is searched, close to the all-to-all value of 0.899.",
          "A useful way to read the result is the error rate at which the estimate falls to one half. For the QFT with the best of 20 layouts, the lab's formula gives 50 percent success at e2 of about 2.6 percent on all-to-all and 1.3 percent on a line. For the Toffoli chain, about 3.8 percent and 1.4 percent. In other words, on a line the device needs error rates less than half as large as on an all-to-all device to give the same success on these circuits. These values are my own calculation from the lab's formula with e1 = 0.03 percent, and they inherit all of its assumptions.",
        ],
      },
      {
        h: "How good is the product formula?",
        p: [
          "I checked it with a density-matrix simulation of five compiled four-qubit circuits, with depolarizing noise after each cx, at an average error r of 0.5 and 2 percent, and the fidelity to the ideal output state as the measure. At r = 0.5 percent the simulation and the product agree within 0.003 in every case: for the QFT on an all-to-all device, 0.9141 against 0.9137, and for the GHZ circuit on a line with 5 cx, 0.9728 against 0.9752. At r = 2 percent the gap is at most 0.017: for the QFT on a line with 33 cx, the simulation gives 0.5292 and the product 0.5134, and for the Toffoli chain on a line 0.5317 against 0.5134.",
          "The simulation is always a little higher than the product, so the formula is slightly pessimistic for this noise model. The reason is probably that some errors leave the ideal state unchanged or are partly undone later, though I did not isolate this. The check has limits: only four qubits, only depolarizing noise, only a handful of circuits. It supports the formula as a rough guide for this model and nothing more.",
        ],
      },
      {
        h: "Worked example: a 20-layout search for the random circuit",
        p: [
          "On a line with five qubits and e2 = 1 percent, the random circuit with the identity layout has 52 cx and 0.589 success. A layout search finds 22 cx and 0.797. Going from 0.589 to 0.797 is a factor of 1.35 in the chance of a clean run, which means that on a device that is run many times to estimate the answer, the number of repetitions needed for the same accuracy falls by a similar factor. No hardware changed, and the compiler did it alone.",
        ],
        callout: "On a noisy device the number of two-qubit gates after compilation is the number that matters most, and connectivity and layout can change it by a factor of two or more.",
      },
      {
        h: "Reading the estimate against a threshold",
        p: [
          "A way to use the estimate is to ask what error rate a circuit can tolerate. Set the target success at one half and solve the formula for e2, with the cx and sx counts of the compiled circuit. Because the counts enter as powers, the result scales roughly as one over the number of cx: doubling the cx count roughly halves the tolerable error. For the QFT the lab's numbers fit this closely, 2.6 percent at 26 cx and 1.3 percent at 53 cx.",
          "This is a useful rule of thumb for comparing compilers. A compiler that lowers the cx count by 20 percent raises the tolerable error by about 25 percent, since the formula depends on the count through (1 − e2) to that power. It is also a reminder of what the estimate leaves out: on a real device the gates that matter are the ones on the worst qubits, and an average count hides them.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Reading the estimate as the probability of getting the right answer. It is the probability that no error occurs in the model, and some errors do not change the answer.",
          "Using one error rate for every qubit and gate on a real device.",
          "Ignoring single-qubit errors where there are many of them. With a few hundred sx gates, e1 stops being negligible.",
          "Extrapolating to many qubits from five. The estimate falls fast as gates are added.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Success estimate tab, move the two-qubit error", href: "/compiler-lab" },
      { label: "Lab: Randomized Benchmarking Lab, where gate error rates come from", href: "/randomized-benchmarking-lab" },
      { label: "Lab: Quantum Volume Lab, a benchmark that includes compilation", href: "/quantum-volume-lab" },
    ],
    faq: [
      { q: "Why are rz gates free in the estimate?", a: "On many devices an rz is done by changing the frame of later pulses, with no pulse of its own. On a device where it is not virtual, the estimate would be too optimistic." },
      { q: "Is the estimate a fidelity?", a: "Not exactly. It is the probability of no error in an independent-error model, which is close to the fidelity for the depolarizing check but not the same quantity." },
      { q: "How accurate is it?", a: "Within 0.003 at a 0.5 percent error and within 0.017 at 2 percent, on five four-qubit circuits in my simulation. It has not been tested beyond that." },
      { q: "Where do e1 and e2 come from?", a: "From calibration and benchmarking on the device, for example randomized benchmarking." },
      { q: "Does a better compiler beat a better device?", a: "Sometimes on a given circuit, as the layout example shows. It cannot make up for large errors on every gate." },
    ],
    related: ["layout-and-the-cost-of-connectivity", "routing-and-swap-insertion", "what-compilers-do-not-tell-you"],
  },
  {
    slug: "what-compilers-do-not-tell-you",
    title: "What a compiler does not tell you: limits of the lab and of the method",
    summary: "What the lab's compiler leaves out, where real compilers go further, and which of the lab's conclusions would change on a real device or a bigger circuit.",
    minutes: 6,
    sections: [
      {
        h: "A small, honest compiler",
        p: [
          "The lab's compiler is small on purpose. It decomposes, merges, cancels, routes greedily and searches layouts at random, on at most five qubits. That makes every number reproducible and checkable, and it also means that the lab does not show what a production compiler can do. A reader should take the lab's counts as examples of the kinds of cost, not as the best achievable.",
        ],
      },
      {
        h: "What the lab does not model",
        list: [
          "Qubit-specific errors. On a real device every qubit and every coupled pair has its own error rate, and a good compiler places the circuit on the best ones. The lab uses one e1 and one e2.",
          "Gate times and decoherence. A longer circuit also loses coherence while it waits. The success estimate counts gates only, so depth matters in the lab only through the gate count.",
          "Crosstalk, leakage, readout error and the other errors that are not a failed gate.",
          "Direction of the two-qubit gate. Some devices run a cx in only one direction between a pair, and need extra one-qubit gates to reverse it. The lab treats couplings as bidirectional.",
          "Other native gates. Some platforms have a native controlled-Z, or an interaction gate with an adjustable angle, and a compiler would use them. The lab has only cx.",
          "Gates that depend on measurement results, and mid-circuit operations.",
        ],
      },
      {
        h: "Limits of the optimisation",
        p: [
          "The optimiser is local. It cannot find that a whole block of gates is equal to a cheaper block, and it does not use the way gates commute, so on the QFT and the Toffoli chain it removed no cx. A stronger optimiser might. I did not test one, so I cannot say by how much. For T-gate counts, I recall that there is a separate body of work on minimising them, which matters for error-corrected devices and not for the rz, sx, cx set here, and I cite that from memory.",
          "The router is greedy, and the layout search is random. The 120-layout check in the layout guide shows that the 20-layout search is near the best for this router in some cases and a few cx away in others. How far the router itself is from the best possible routing, I did not measure. I recall that finding the least number of SWAPs is hard in general, and that published routers use look-ahead to do better, but the lab does neither.",
        ],
      },
      {
        h: "Limits of the checking",
        p: [
          "The lab proves equivalence by comparing unitary matrices, which needs memory that doubles with every qubit. At five qubits that is a 32 by 32 matrix, trivial. At thirty qubits it would be a matrix with about 10¹⁸ entries, which no computer holds. Real compilers rely on rules that are correct by construction and on tests of small cases, and some tools check equivalence by other methods. The lab's check is a good test of its own code at small size and says nothing about how to check a large circuit.",
          "A related point: the check can only catch a wrong compilation, not a wrong circuit. If the benchmark itself does not do what you wanted, the compiled version will faithfully do the same wrong thing.",
        ],
      },
      {
        h: "Worked example: the same circuit on a better and a worse qubit",
        p: [
          "Suppose two physical qubits on a device have two-qubit error rates of 0.5 and 2 percent. In the lab's formula, the 26 cx of the all-to-all QFT give (1 − 0.005)^26 = 0.878 on the good pair and (1 − 0.02)^26 = 0.591 on the bad one. A lab that uses one average error cannot show this difference, and a real compiler would try to use the good pair, even at the cost of a few extra SWAPs. This calculation is my own, from the formula, and it is the reason the lab's conclusions about layout would be stronger on a real device, not weaker.",
        ],
        callout: "The lab shows how connectivity, layout and gate counts interact. It does not give a forecast for any real machine.",
      },
      {
        h: "Limits of the benchmark circuits",
        p: [
          "The four benchmark circuits are small and of different character. The GHZ fan-out has one qubit interacting with all others. The QFT has gates on every pair. The Toffoli chain is a staircase of three-qubit gates. The random circuit has a handful of cx on random pairs, and its result depends on the seed, which the lab sets to 1 for the tables. A different seed gives a different circuit and different counts, and I only tried a small number of seeds for the optimisation numbers, so the random circuit's results should be read as one example.",
          "None of the four is a circuit from a real application. Real circuits can be much deeper, can have structure that a compiler exploits, and can have gates that the lab does not support at all. The lab is a way to see mechanisms, and not a benchmark suite.",
        ],
      },
      {
        h: "Which conclusions should carry over",
        list: [
          "More cx means less success, roughly exponentially in the count. This follows from the formula and is supported by the simulation check.",
          "Limited connectivity adds SWAPs, and the amount depends on the circuit and the map. This is a structural fact, and the numbers are specific to the lab's router.",
          "Layout is a free choice that can matter a lot. The size of the gain is specific to the lab's circuits.",
          "Merging one-qubit gates is cheap and helps most where the one-qubit gates are many.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Success estimate tab, compare circuits at one error rate", href: "/compiler-lab" },
      { label: "Lab: Pulse Calibration Lab, where native gates come from", href: "/pulse-calibration-lab" },
      { label: "Lab: Tomography Lab, measuring what a compiled circuit actually did", href: "/tomography-lab" },
    ],
    faq: [
      { q: "Would a real compiler give lower counts?", a: "Usually yes for larger circuits, because it uses look-ahead routing, better layouts and stronger optimisation. By how much on the lab's circuits, I did not measure." },
      { q: "Why only five qubits?", a: "So that the equivalence check by matrices stays cheap and every claim can be checked." },
      { q: "Can the lab predict my device?", a: "No. It uses one error for all gates and no decoherence, and real devices have neither." },
      { q: "Is routing known to be hard?", a: "I recall that it is hard in general, from the literature on qubit allocation and mapping, and I cite that from memory." },
      { q: "What would you add first?", a: "Per-qubit error rates, since they change the choice of layout the most." },
    ],
    related: ["estimating-success-after-compilation", "layout-and-the-cost-of-connectivity", "reproduce-the-compiler-lab-in-python"],
  },
  {
    slug: "reproduce-the-compiler-lab-in-python",
    title: "Reproduce the compiler lab's checks in Python with NumPy",
    summary: "A script that verifies the gate identities used by the lab, the rz sx rz sx rz form of a one-qubit gate on 200 random unitaries, and a routed GHZ circuit on a line, with its real output.",
    minutes: 7,
    sections: [
      {
        h: "Why a second implementation",
        p: [
          "The lab's equivalence check compares unitary matrices built by its own code. If that code had a mistake in how it builds a matrix, a wrong decomposition could pass. The script below builds the matrices in a different way, from a single embedding function, and checks the same identities. It needs NumPy only and runs in well under a second.",
          "The script has three parts. The first checks the decompositions of the Hadamard, controlled-Z, SWAP, controlled phase and Toffoli gates. The second checks the five-gate form of a one-qubit gate on 200 random unitaries. The third routes a four-qubit GHZ circuit on a line with a swap-along-the-line router and compares it with the original up to the final qubit order.",
        ],
      },
      {
        h: "The script",
        code: DEMO,
      },
      {
        h: "Output from one run",
        p: [
          "This is the output when the script was run for this guide. The numbers are the largest entry of the difference between the two matrices, after removing a global phase, so they should be at the level of rounding error, about 10⁻¹⁶.",
        ],
        code: OUT,
      },
      {
        h: "How to read it",
        list: [
          "Every identity agrees to between 0 and 3 × 10⁻¹⁶. The SWAP agrees exactly, since its matrix has only zeros and ones.",
          "The random check gave 4.7 × 10⁻¹⁶ over 200 unitaries. It tests the formula rz(φ + π), sx, rz(θ + π), sx, rz(λ) as a matrix product, written with the rightmost gate first in time.",
          "The router inserted 2 SWAPs for GHZ on four qubits on a line, the same as the lab, and the difference from the original is 0 after the permutation is applied.",
          "The Toffoli decomposition in the script uses 6 cx, 7 T-type gates and 2 Hadamards, the same one the lab uses.",
        ],
      },
      {
        h: "What each part does",
        p: [
          "The function same removes the global phase before comparing. It takes the inner product of the two flattened matrices, which is a complex number whose phase is the phase between them, divides it by its own modulus, and multiplies the first matrix by it. The largest absolute entry of the difference is then the number printed. If the two matrices differ by a phase only, the number is rounding-sized, and if they differ in any other way, it is of order one.",
          "The function embed places a gate on chosen qubits of an n-qubit register. For each basis state it reads the bits of the chosen qubits, looks up the column of the gate matrix, and writes the amplitudes to the new basis states. It is slow, but it is short and does not depend on any ordering convention other than the one in its comment, that qubit 0 is the least significant bit. The function run multiplies the embedded gates in time order, each new gate on the left.",
          "The router is the simplest one possible: for each cx, while the two qubits are not adjacent, swap the first qubit one step toward the second, and update the table that says where each logical qubit is. The permutation matrix at the end moves each logical qubit to its final position, and applying it to the original matrix gives the matrix the routed circuit should have.",
        ],
      },
      {
        h: "Worked example: reading one line of output",
        p: [
          "Take the controlled-phase line, which prints 2.2 × 10⁻¹⁶ for the angle 0.7. The script builds the matrix of a controlled phase directly, a diagonal with one entry e^{0.7i}. It then builds the product of five embedded gates: an rz of 0.35 on qubit 0, a cx, an rz of −0.35 on qubit 1, a second cx, and an rz of 0.35 on qubit 1. The two matrices are multiplied by a phase to line them up and compared entry by entry, and the largest difference is 2.2 × 10⁻¹⁶, the size of one rounding step for numbers near one.",
          "If one of the angles had the wrong sign, the difference would be about the size of the phase, around 0.3 to 0.7, not 10⁻¹⁶. That is what makes the check sharp: a correct identity gives a tiny number and a wrong one gives a large number, with nothing in between.",
        ],
      },
      {
        h: "Extending the script",
        list: [
          "Add a check that mimics the lab's Euler angles: build the angles from a random unitary, rebuild the gate, and compare. This tests the angle-extraction code, which the script as written does not, since it generates the unitary from the angles.",
          "Route on a ring or a star by changing the distance test and the step rule, and compare the SWAP count with the lab for the QFT on four qubits. I did this for the lab's deterministic circuits and did not include it here.",
          "Replace the matrix comparison by a check on a few random input states, which needs only vectors of size 2 to the n and so reaches more qubits. This is a weaker test, since a few states can miss a difference, and I did not run it.",
        ],
      },
      {
        h: "What the script does not do",
        p: [
          "It does not run the lab's optimiser, its layout search or its success estimate. For routing, I compared the lab's SWAP counts with a separate Python router on the deterministic circuits for four and five qubits on a line, ring and star, and they agreed. That script is not reproduced here. For the success estimate, I compared the product formula with a density-matrix simulation of five four-qubit circuits, and the results are in the success-estimate guide. That script is also not reproduced here.",
          "A check against an independent script finds mistakes in the code. It does not show that the lab's model of a device is realistic, and the model-limits guide says where it is not.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Comparing matrices without removing the global phase. Two correct decompositions then look different.",
          "Mixing up the order of the qubits when building a matrix. In this script qubit 0 is the least significant bit.",
          "Multiplying gates in time order instead of from the right. The script applies each gate as embed(gate) @ U.",
          "Comparing a routed circuit with the original without the permutation of the qubits.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Gate decomposition tab, compare the equivalence figure", href: "/compiler-lab" },
      { label: "Lab: Routing tab, GHZ on a line with four qubits", href: "/compiler-lab" },
      { label: "Guide: Decomposing gates into native gates", href: "/compiler-lab/decomposing-gates-to-native-gates" },
    ],
    faq: [
      { q: "Do I need SciPy or Qiskit?", a: "No. The script uses NumPy only." },
      { q: "Why is the difference not exactly zero?", a: "Because computers round numbers. A value near 10⁻¹⁶ is the size of that rounding." },
      { q: "Will I get the same numbers?", a: "The identities, yes, to rounding. The random check uses a fixed seed, so the same library gives the same value, and another version may differ slightly." },
      { q: "Can I check bigger circuits this way?", a: "Up to about a dozen qubits, since the matrix has 4 to the power n entries." },
      { q: "Does this prove the compiler is correct?", a: "It tests the identities and one routing case. It is evidence for those, and not a proof for every circuit." },
    ],
    related: ["decomposing-gates-to-native-gates", "routing-and-swap-insertion", "what-compilers-do-not-tell-you"],
  },
];

export function getGuide(slug: string): QcGuide | undefined {
  return guides.find((g) => g.slug === slug);
}
