import type { DeepProfile } from "../deepTypes";

export const qramArchitecture: DeepProfile = {
  checkedOn: "December 25, 2026",
  sections: [
    {
      heading: "What the 2008 qRAM papers defined and claimed",
      body: [
        "Giovannetti, Lloyd and Maccone’s Physical Review Letters paper (arXiv 0708.1879) states the task as a single map, their Eq. (1): Σⱼ ψⱼ|j⟩ₐ → Σⱼ ψⱼ|j⟩ₐ|Dⱼ⟩_d, with a the address register, d the data register and Dⱼ the content of cell j. The address may be any superposition of the N = 2ⁿ addresses, and the device must not leave behind a record of which one was asked for. A classical RAM is the special case where the address is a single basis state.",
        "Their argument starts from the conventional design. A classical memory on a d-dimensional array throws O(N^(1/d)) switches per access; a direct quantum translation, fan-out, entangles the address qubits with O(N) switches or gates. The paper’s warning is stark: if one of the N gates is decohered, the average fidelity of the query halves, and if a gate is decohered in each of k lines, it drops by 2^(−k). Read together, these statements mean fan-out needs almost error-free switches or heavy error correction.",
        "The bucket brigade replaces each switch by a three-level element, a qutrit with states wait, left and right. Only log N of them leave the wait state in each branch of a query, and a superposition of r addresses entangles about O(r log N) of them. If a fraction ε of gates decohere, the paper estimates an average fidelity of order 1 − ε log N, valid while ε log N < 1. The companion Physical Review A paper (arXiv 0807.4994) puts the same claim in gate language in its abstract: addressing 2ⁿ locations takes O(2ⁿ) gates, of which only O(n) need to be activated per access, which could make large memories feasible without extensive error correction.",
      ],
      bullets: [
        "Caveat stated by the authors: the many routers sitting in wait could still contribute significant error, even with low individual error rates.",
        "Caveat stated by the authors: the complexity counts ignore the travel time of signals along the wires.",
        "Two counts in the PRL text: the abstract and introduction speak of O(log N) switches thrown per call, while the implementation section counts O(log² N) two-body interactions, down from O(N). Both are far below fan-out; they measure different things.",
        "On energy, the abstract claims an exponential decrease in the power needed for addressing, while the conclusions note that present-day RAM dissipation is dominated by leakage and refresh, so the saving matters mainly for future memories.",
      ],
    },
    {
      heading: "Tracing a four-cell query through 12 qubits",
      body: [
        "The QRAM and Data Loading lesson walks a three-level tree by hand for address 101 and an eight-entry vector. This page instead builds and simulates a complete circuit: a two-level bucket brigade with qubit routers, in the spirit of the two-level-router variant Hann and colleagues analyse, written for this page. Cells 0 to 3 hold the 2-bit words D = (2, 3, 0, 1), binary 10, 11, 00, 01. The address starts in √0.1|0⟩ + √0.2|1⟩ + √0.3|2⟩ + √0.4|3⟩, deliberately uneven so that each branch can be tracked by its weight.",
        "Qubit roles: q0 = a0 (low address bit); q1 = a1 (high bit), which serves directly as the root router; q2 and q3 are the left and right child routers rL and rR; q4 and q5 are the wires wL and wR into the children; q6 to q9 are the leaves l0 to l3; q10 and q11 receive the output word, bit 0 and bit 1. Because the routers are qubits, the idle state and ‘left’ are both |0⟩; a router that no branch sets simply stays |0⟩.",
        "The table follows two of the four branches. Each row lists the qubits that hold 1 after the step; all other qubits are 0. The other two branches behave the same way on their own paths.",
      ],
      table: {
        caption: "Trace of the 12-qubit query for the branches with address 1 (a1 = 0, a0 = 1) and address 3 (a1 = 1, a0 = 1). Worked for this page and checked against the Qiskit state vector.",
        headers: ["Step", "Gates", "Branch address 1: qubits at 1", "Branch address 3: qubits at 1"],
        rows: [
          ["0. Start", "address prepared", "a0", "a0, a1"],
          ["1. Load low bit", "SWAP a0 ↔ wL", "wL", "a1, wL"],
          ["2. Route it", "CSWAP(a1; wL, wR)", "wL", "a1, wR"],
          ["3. Park it in a child router", "SWAP wL ↔ rL, SWAP wR ↔ rR", "rL", "a1, rR"],
          ["4. Route a flag", "X on wL, then CSWAP(a1; wL, wR)", "rL, wL", "a1, rR, wR"],
          ["5. Flag to a leaf", "SWAP wL ↔ l0, CSWAP(rL; l0, l1), SWAP wR ↔ l2, CSWAP(rR; l2, l3)", "rL, l1", "a1, rR, l3"],
          ["6. Copy the word", "CNOT l0 → out1; l1 → out0, out1; l3 → out0", "rL, l1, out0, out1 (word 3)", "a1, rR, l3, out0 (word 1)"],
          ["7. Unroute", "steps 5 to 1 inverted", "a0, out0, out1", "a0, a1, out0"],
        ],
      },
      code: {
        caption: "The four-cell bucket-brigade query and three single-router phase errors. Run on 25 December 2026 with Python 3.13, NumPy 2.5.3 and Qiskit 2.6.3 (exact state-vector simulation).",
        lines: [
            "import numpy as np",
            "from qiskit import QuantumCircuit",
            "from qiskit.quantum_info import Statevector",
            "D = [2, 3, 0, 1]                        # 2-bit words stored in cells 0, 1, 2, 3",
            "amp = np.sqrt([0.1, 0.2, 0.3, 0.4])     # address amplitudes; qubit 1 = a1 = root router",
            "# qubits: 0 a0, 1 a1, 2 rL, 3 rR, 4 wL, 5 wR, 6-9 leaves l0-l3, 10-11 output word",
            "r = QuantumCircuit(12)",
            "r.swap(0, 4); r.cswap(1, 4, 5); r.swap(4, 2); r.swap(5, 3)   # a0 into the chosen child router",
            "r.x(4); r.cswap(1, 4, 5)                                      # flag to the chosen child wire",
            "r.swap(4, 6); r.cswap(2, 6, 7); r.swap(5, 8); r.cswap(3, 8, 9)  # flag to the addressed leaf",
            "def query(err=None):",
            "    qc = QuantumCircuit(12); qc.initialize(amp, [0, 1]); qc.compose(r, inplace=True)",
            "    if err is not None: qc.z(err)                              # one phase error on a router",
            "    for i, d in enumerate(D):",
            "        for bit in (0, 1):",
            "            if d >> bit & 1: qc.cx(6 + i, 10 + bit)            # copy the word of the flagged leaf",
            "    qc.compose(r.inverse(), inplace=True)",
            "    return Statevector(qc)",
            "ideal = query()",
            "for k, v in sorted(ideal.probabilities_dict().items(), key=lambda t: t[0][-2:]):",
            "    print(\"address\", int(k[-2:], 2), \"word\", int(k[:2], 2), \"prob\", round(float(v), 3))",
            "for q, name in [(1, \"root a1\"), (2, \"rL\"), (3, \"rR\")]:",
            "    print(\"Z on\", name, \"fidelity\", round(abs(ideal.inner(query(q))) ** 2, 4))",
            "print(\"routing gates (used twice):\", dict(r.count_ops()))",
        ],
      },
      after: [
        "Printed output, condensed onto one line with the gate dictionary written out in words: address 0 word 2 prob 0.1; address 1 word 3 prob 0.2; address 2 word 0 prob 0.3; address 3 word 1 prob 0.4; Z on root a1 fidelity 0.16; Z on rL fidelity 0.36; Z on rR fidelity 0.04; routing gates (used twice): 5 swap, 4 cswap, 1 x. No other basis state carries any probability, so every router, wire and leaf qubit is back in |0⟩ after the query.",
        "Two features of the trace are worth noticing. First, rR stays 0 in every branch with a1 = 0, and rL stays 0 in every branch with a1 = 1: each branch touches the root and one child router, log₂ 4 = 2 routers, and never the third. Second, the output is entangled with the address. Before the query the address is a pure state; after it, because the four words are different, the address alone is a mixture with purity 0.1² + 0.2² + 0.3² + 0.4² = 0.30. That is why an algorithm must later run the query again to erase the word register, or the address loses its interference.",
      ],
    },
    {
      heading: "Where a phase error lands decides how much it costs",
      body: [
        "A phase error, Z, on a router multiplies by −1 every branch in which that router holds 1. The code above applies one Z between routing and unrouting. On the root it flips addresses 2 and 3, total weight 0.7, giving overlap 0.3 − 0.7 = −0.4 and fidelity 0.16. On rL it flips only address 1 (weight 0.2), fidelity 0.6² = 0.36; on rR only address 3 (weight 0.4), fidelity 0.2² = 0.04.",
        "In a fan-out tree, the two lower switches are both set by a0 in every branch, so a Z on either one flips addresses 1 and 3 together: overlap 0.1 − 0.2 + 0.3 − 0.4 = −0.2, fidelity 0.04. A full dephasing, Z applied with probability ½, gives fidelity ½ + ½F_Z: 0.68 for rL, 0.52 for rR and 0.52 for either fan-out switch. With a uniform address, rerunning the same circuit gives 0 for the root and 0.25 for each child, against 0 for every fan-out switch.",
        "The general pattern follows from counting branches. Number the levels k = 0 (root) to n − 1. With a uniform address, a level-k router in a bucket brigade holds 1 in a fraction 2^(−(k+1)) of all branches, so a Z on it leaves fidelity (1 − 2^(−k))², and full dephasing leaves ½ + ½(1 − 2^(−k))². In fan-out every switch on level k holds address bit k in every branch, so the fidelity after full dephasing is ½ for every switch, which is Giovannetti, Lloyd and Maccone’s ‘average fidelity halves’. Averaging over the 2^k routers on each level, the mean infidelity of a bucket brigade after one randomly chosen router is fully dephased works out to (n − 1 + 1/N)/(N − 1), about (log₂ N − 1)/N.",
      ],
      table: {
        caption: "Fidelity after one randomly chosen router (or switch) is fully dephased, uniform address over N cells. Exact formula derived for this page and checked by direct summation in NumPy; the N = 4 row also matches the Qiskit run. A single-error illustration, not a full noise model.",
        headers: ["Cells N", "Routers N − 1", "Bucket brigade, mean fidelity", "Bucket brigade, mean infidelity", "Fan-out, fidelity"],
        rows: [
          ["4", "3", "0.5833", "0.4167", "0.5"],
          ["8", "7", "0.6964", "0.3036", "0.5"],
          ["16", "15", "0.7958", "0.2042", "0.5"],
          ["1,024", "1,023", "0.99120", "8.80 × 10⁻³", "0.5"],
          ["2²⁰ = 1,048,576", "1,048,575", "0.9999819", "1.81 × 10⁻⁵", "0.5"],
          ["2³⁰ ≈ 1.07 × 10⁹", "1,073,741,823", "0.99999997", "2.70 × 10⁻⁸", "0.5"],
        ],
      },
      after: [
        "The root is the weak point of both designs: dephasing it always destroys the high-bit coherence. The bucket brigade wins because almost all routers are deep in the tree and are set in very few branches. This is the same intuition Hann and colleagues make rigorous for errors that strike every router at every time step.",
      ],
    },
    {
      heading: "From o(2^(−n/2)) to log² N: two readings of bucket-brigade noise",
      body: [
        "Arunachalam, Gheorghiu, Jochym-O’Connor, Mosca and Srinivasan (arXiv 1502.03450, New Journal of Physics DOI) studied a toy model in which each routing qutrit flips between its two active values with probability ε per time step. A query then follows the right path with probability p_rp = (1 − ε)^(n(n+1)/2) and finds no path, losing the bus, with probability p_np = 1 − (1 − ε)^(n(n−1)/2); the no-path term dominates as n grows and is the one that destroys coherence. Their main claim concerns Grover search. Building on Regev and Schiff, a QRAM whose queries have constant error cannot give Grover’s quadratic speed-up, so the overall error per call must be O(2^(−n/2)), which in their analysis needs a per-gate error of order o(2^(−n/2)). They describe the earlier O(1/n²) estimate as too optimistic, and add that algorithms needing only polynomially many queries may tolerate polynomially small error rates.",
        "Hann, Lee, Girvin and Jiang (PRX Quantum, 2021) asked a different question: how fast does the infidelity of one query grow with N when every router, active or idle, suffers an error with probability ε at every time step? Their answer, for arbitrary error channels, is polylogarithmic. For mixed-unitary noise they prove 1 − F ≤ 4εT log N when εT log N ≤ ¼, with query depth T = O(log N), so order ε log² N; two-level routers give order ε log³ N; fan-out gives εNT; and a QROM circuit gives εN log² N. They attribute the resilience to the limited entanglement among routers, and checked it with a classical Monte Carlo simulation at ε = 10⁻⁴ for trees of depth 1 to 10.",
        "The two results do not contradict each other. Hann and colleagues bound the error of one query; Arunachalam and colleagues ask how small that error must be for Grover’s algorithm, which makes about (π/4)√N queries. The table puts the two side by side. The ε = 10⁻⁵ column and the choice T = log₂ N are this page’s illustration, not values from either paper.",
      ],
      table: {
        caption: "Grover query counts, the per-query error target 2^(−n/2) from Arunachalam et al., and Hann et al.’s bound 4εT log₂ N evaluated with T = log₂ N and ε = 10⁻⁵ (illustration). The last column solves 4ε n² ≤ 2^(−n/2) for ε. Computed in NumPy.",
        headers: ["Address bits n", "Cells N", "Grover queries (π/4)√N", "Error target 2^(−n/2)", "Hann bound at ε = 10⁻⁵", "ε meeting the target"],
        rows: [
          ["20", "1,048,576", "804", "9.77 × 10⁻⁴", "0.016", "6.1 × 10⁻⁷"],
          ["30", "1.07 × 10⁹", "25,736", "3.05 × 10⁻⁵", "0.036", "8.5 × 10⁻⁹"],
          ["40", "1.10 × 10¹²", "823,550", "9.54 × 10⁻⁷", "0.064", "1.5 × 10⁻¹⁰"],
        ],
      },
      after: [
        "Arunachalam and colleagues’ toy model gives a feel for the raw numbers too: for n = 20 the right-path probability is (1 − ε)^210, which is 0.8105 at ε = 10⁻³ and 0.9792 at ε = 10⁻⁴; for n = 30 and ε = 10⁻⁴ it is 0.9546. Even a log² N error is far too large for search over a billion entries unless the routers are error-corrected, and Arunachalam and colleagues argue that encoding every node in a code such as the 15-qubit Reed–Muller code makes every node active, so the architecture becomes essentially equivalent to fan-out. Hann and colleagues show the polylogarithmic bound survives error correction with logical rates in place of physical ones, provided the routing operations are themselves fault tolerant, and warn that the overhead of doing so may temper the improvement. Their discussion ends with the advice that the required resources be carefully assessed before a speed-up via QRAM is claimed.",
      ],
    },
    {
      heading: "Gate and qubit counts from 256 to 16.8 million cells",
      body: [
        "On a fault-tolerant computer a QRAM query is a circuit, and its price is counted in T gates, because each T gate needs a costly magic state. Four constructions have published cost formulas. Di Matteo, Gheorghiu and Mosca (arXiv 1902.01329) give, for a bucket-brigade circuit whose memory sits in a register of qubits, n + 2^(n+1) + 5 qubits and 21·2ⁿ − 28 T gates with T depth 3·2ⁿ − 4, and a parallelised version with 8·2ⁿ qubits, the same T count and T depth 2n − 1. Babbush and colleagues’ unary-iteration QROM costs 4L − 4 T gates for L entries, independent of word size. Low, Kliuchnikov and Schaeffer’s Table II gives b + 2⌈log₂ N⌉ qubits for that select circuit and T ≤ 4⌈N/λ⌉ + 8bλ with bλ + 2⌈log₂ N⌉ qubits for select-swap, each up to O(log N) lower-order terms.",
        "The lesson evaluates select-swap for 16-bit words. The table here uses one-bit cells, b = 1, the natural unit for the bucket-brigade circuits, at four sizes not used there. For select-swap, λ is the power of two that minimises the T bound.",
      ],
      table: {
        caption: "Costs of one query for N one-bit cells from the published formulas (leading terms only). Router counts are tree arithmetic; the circuit columns are formulas from Di Matteo et al., Babbush et al. and Low et al. evaluated in NumPy for this page.",
        headers: ["Cells N", "Routers / on one path", "Serial bucket-brigade circuit: qubits, T", "Parallel bucket-brigade circuit: qubits, T depth", "Unary QROM: T, qubits", "Select-swap, best λ: T, qubits"],
        rows: [
          ["2⁸ = 256", "255 / 8", "525; 5,348", "2,048; 15", "1,020; 17", "λ = 8: 192; 24"],
          ["2¹² = 4,096", "4,095 / 12", "8,209; 85,988", "32,768; 23", "16,380; 25", "λ = 32: 768; 56"],
          ["2¹⁶ = 65,536", "65,535 / 16", "131,093; 1,376,228", "524,288; 31", "262,140; 33", "λ = 128: 3,072; 160"],
          ["2²⁴ = 16,777,216", "16,777,215 / 24", "33,554,461; 352,321,508", "134,217,728; 47", "67,108,860; 49", "λ = 2,048: 49,152; 2,096"],
        ],
      },
      after: [
        "Three things stand out. The bucket-brigade circuits pay about 21 T gates per cell on every query, five times more than unary iteration, because the circuit does not know the data in advance; their advantage is that the memory can be rewritten without recompiling. Parallelising cuts the T depth to 47 at 2²⁴ cells, but only by holding 134 million qubits. Select-swap at 2²⁴ cells needs 49,152 T gates, 1,365 times fewer than unary iteration, with 2,096 qubits: the best gate count of the four, and still growing like √N rather than log N.",
      ],
    },
    {
      heading: "What a fault-tolerant memory would weigh",
      body: [
        "Di Matteo, Gheorghiu and Mosca carried the circuits through a surface-code analysis, assuming a code cycle of 200 ns, a state-injection error of 10⁻⁴ and a gate error of 10⁻⁵. Their Table II, reproduced in part below as the authors’ reported values, covers a 2¹⁵-cell memory and a 2³⁶-cell memory, 8 GB of bits, about half filled with ones (2^q ones with q = 14 and 35).",
      ],
      table: {
        caption: "Surface-code resource estimates reported by Di Matteo, Gheorghiu and Mosca (arXiv 1902.01329, Table II). The per-cell column is this page’s division of their physical-qubit figure by 2ⁿ.",
        headers: ["Circuit", "n", "Time per query", "Physical qubits", "Physical qubits per cell"],
        rows: [
          ["Bucket brigade, parallel", "15", "3.48 × 10⁻⁴ s", "2.89 × 10⁸", "about 8,800"],
          ["Large width, small depth", "15", "6.24 × 10⁻⁴ s", "5.84 × 10⁸", "about 17,800"],
          ["Small width, large depth", "15", "7.86 s", "4.23 × 10⁴", "about 1.3"],
          ["Bucket brigade, parallel", "36", "2.13 × 10⁻³ s", "1.50 × 10¹⁵", "about 21,800"],
          ["Large width, small depth", "36", "4.35 × 10⁻³ s", "7.06 × 10¹⁵", "about 103,000"],
          ["Small width, large depth", "36", "7.55 × 10⁷ s (about 2.4 years)", "2.80 × 10⁵", "below 0.001"],
        ],
      },
      after: [
        "The authors conclude that a fault-tolerant QRAM at laptop-memory scale is infeasible under their assumptions: millisecond queries need around 10¹⁵ physical qubits, and cutting the qubits pushes a single query to years. They expect circuit optimisation alone not to close the gap, and suggest small memories of around 10⁴ qubits may become practical sooner. The paper reproduces select-swap’s asymptotic T count and calls it a clear improvement in scaling over its own hybrid circuits, but gives no explicit select-swap counts to compare.",
      ],
    },
    {
      heading: "Bucket brigades on superconducting chips: what the 2025 experiment showed",
      body: [
        "Shen, Ji, Xiang and colleagues at Zhejiang University and China Mobile (Suzhou) report, in arXiv 2506.16682 (June 2025), the largest bucket-brigade QRAM experiment found for this page. They used 16 qubits of a superconducting processor with tunable couplers to build two-layer and three-layer QRAMs with quantum addresses and classical data, and introduced a router decomposition that, they report, cuts CZ depth by more than 30 percent relative to a controlled-SWAP construction (10 CZ gates instead of 16 in one routing case). Their median parallel gate fidelities are reported as 99.96 percent for one-qubit gates and 99.7 percent for two-qubit gates.",
      ],
      table: {
        caption: "Query fidelities reported by Shen et al. (arXiv 2506.16682, v1 of 20 June 2025), the authors’ values. Mitigation post-selects runs in which no router is left excited; the text read for this page does not say explicitly whether the three-layer figure is mitigated.",
        headers: ["Configuration", "Cells", "Address state", "Without mitigation", "With mitigation"],
        rows: [
          ["Two layers", "4", "one component", "0.694 ± 0.020", "0.800 ± 0.026"],
          ["Two layers", "4", "two components", "0.644 ± 0.031", "0.782 ± 0.029"],
          ["Two layers", "4", "four components", "0.595 ± 0.019", "0.750 ± 0.019"],
          ["Three layers", "8", "superposed", "no separate value in the text read", "up to 0.604 ± 0.005, listed in the abstract with the mitigation method"],
        ],
      },
      after: [
        "The most informative measurement is the error-injection test. In the three-layer device, depolarizing errors injected into third-layer routers lowered the query fidelity with a slope of −0.2549 ± 0.0108 when they sat on the queried branch, while errors in unqueried branches gave an average slope of −0.0211 ± 0.0069, and the branch farthest from the queried path −0.0053 ± 0.0129. That is experimental support, on eight cells, for the branch-locality argument in the phase-error section above.",
        "What it did not show: a memory larger than eight bits, query fidelities near what any algorithm needs, or a scalable error-reduction method. The authors themselves say post-selection is impractical for large-scale QRAM because the discarded runs grow exponentially, and their larger-scale results, up to nine layers, are simulations. The numbers above are a snapshot of one preprint.",
      ],
    },
    {
      heading: "Passive, active and the parallel-classical objection",
      body: [
        "Aaronson’s 2015 Nature Physics commentary ‘Read the fine print’ lists loading the input vector as the first caveat on HHL-type algorithms: either the vector must be fairly uniform, or the quantum RAM must store extra information such as partial sums or pointers to large entries, and if preparing the state takes n^c steps the exponential speed-up is gone at the first step. A footnote adds the condition that matters most for architecture: the memory must be passive, without a separate parallel processing element for each stored number, because with that many processors a classical machine could solve Ax = b in O(log² n) steps.",
        "Jaques and Rattew (arXiv 2305.10310) build their survey around that distinction. Active QRAM needs external intervention and control for each query; the error-corrected circuit model is their main example, and every QROM or select-swap circuit in the cost table above is active. Their opportunity-cost argument says the control hardware, or the qubits, could instead run a highly parallel classical algorithm and get the same answer about as fast, so with active QRAM most asymptotic advantage in quantum linear algebra disappears, with nuances that depend on architectural assumptions. Passive QRAM, which needs no input once a query begins, would require ballistic computation on passive memory, which they describe as resting on dubious physical assumptions; every non-circuit proposal they found falls short somewhere. Their abstract stops short of calling the obstacles provably inevitable, and stresses that circuit-based QRAM still helps in many applications.",
      ],
      bullets: [
        "Algorithms making few queries to a modest table, such as chemistry oracles built on QROM, are largely untouched by the critique: the lookup is a known, counted part of the cost.",
        "Algorithms whose claimed advantage comes entirely from logarithmic-time access to a huge data set are the ones at risk.",
        "Grover-type search over a stored database faces both problems at once: active hardware of order N and an error target of order 1/√N.",
      ],
    },
    {
      heading: "Questions to ask when a paper or headline mentions QRAM",
      body: [
        "The open research questions are concrete. Can any physical router be operated passively, so that a query needs no per-node control pulses? Can the bucket brigade’s polylogarithmic error be pushed below 1/√N without error-correcting every router? How do select-swap and newer lookup circuits trade T gates against qubits at the sizes real algorithms need? And how large a memory do the leading algorithms really require once their other costs are counted? The checklist below turns these into questions for a reader.",
      ],
      bullets: [
        "Is the memory a device or a circuit? A circuit is active and costs order N or order √N T gates per query; a device must be built, cooled and controlled at order N size.",
        "How many cells, how many bits per cell, and how many queries does the algorithm make? Multiply the per-query cost by the query count before comparing with a classical method.",
        "What error per query is assumed, and is it below the algorithm’s tolerance, which is near 2^(−n/2) for Grover search?",
        "For an experiment, how many cells were stored, were the data classical or quantum, and were the quoted fidelities post-selected?",
        "If the speed-up rests on sampling from stored data, would a classical algorithm with the same partial-sum access be nearly as fast? The Dequantization dictionary entry covers this test.",
      ],
    },
  ],
  refs: [
    { title: "Quantum random access memory", url: "https://arxiv.org/pdf/0708.1879", publisher: "arXiv:0708.1879, V. Giovannetti, S. Lloyd, L. Maccone; Physical Review Letters 100, 160501 (2008)", note: "Opened 25 December 2026. Full-text PDF; the abstract page, also opened, gives the 14 August 2007 submission, v2 of 26 March 2008 and DOI 10.1103/PhysRevLett.100.160501. Checked Eq. (1) for the qRAM map, the O(N^(1/d)) switches of a d-dimensional classical array and O(N) switches for the quantum fan-out, the halving of average fidelity when one of N gates decoheres and 2^(−k) for k lines, the wait/left/right qutrits, log N trits per call and O(r log N) for r superposed cells, fidelity O(1 − ε log N) for ε log N < 1, the O(log² N) two-body interactions in the implementation section, the caveats on wait-state errors and wire travel time, and the remarks on power." },
    { title: "Architectures for a quantum random access memory", url: "https://arxiv.org/abs/0807.4994", publisher: "arXiv:0807.4994, V. Giovannetti, S. Lloyd, L. Maccone; Physical Review A 78, 052310 (2008)", note: "Opened 25 December 2026. Abstract page. Checked the submission of 31 July 2008, v2 of 11 November 2008, DOI 10.1103/PhysRevA.78.052310, and the abstract’s statements that addressing 2ⁿ locations needs O(2ⁿ) gates, that fan-out and bucket-brigade architectures are compared with proof-of-principle implementations, and that only O(n) gates need be activated per access." },
    { title: "On the robustness of bucket brigade quantum RAM", url: "https://arxiv.org/pdf/1502.03450", publisher: "arXiv:1502.03450, S. Arunachalam, V. Gheorghiu, T. Jochym-O’Connor, M. Mosca, P. V. Srinivasan; New Journal of Physics 17, 123010 (2015)", note: "Opened 25 December 2026. Full-text PDF; the v3 abstract page, also opened, gives the 11 February 2015 submission and DOI 10.1088/1367-2630/17/12/123010. Checked the toy error model, p_rp = (1 − ε)^(n(n+1)/2) and p_np = 1 − (1 − ε)^(n(n−1)/2), the Regev–Schiff argument that constant query error removes Grover’s speed-up, the requirement of overall error O(2^(−n/2)) and per-gate error o(2^(−n/2)), the remark on polynomially many queries, and the Section V statement that encoding nodes in a CSS code makes every node active and essentially equivalent to fan-out." },
    { title: "Resilience of quantum random access memory to generic noise", url: "https://arxiv.org/pdf/2012.05340", publisher: "arXiv:2012.05340, C. T. Hann, G. Lee, S. M. Girvin, L. Jiang; PRX Quantum 2, 020311 (2021)", note: "Opened 25 December 2026. Full-text PDF; the abstract page, also opened, gives v1 of 9 December 2020, v2 of 7 June 2021 and DOI 10.1103/PRXQuantum.2.020311. Checked the noise model with all routers error-prone including inactive ones, the bound 1 − F ≤ 4εT log N for εT log N ≤ ¼ (Eq. 28), T = O(log N), the Table I scalings (fan-out N log N, bucket brigade log² N, two-level routers log³ N), εNT for fan-out, εN log² N for QROM (Eq. 40), the error-corrected form with logical rates (Eq. 45), O(N) qubits and O(log N) depth, and the Monte Carlo simulations at ε = 10⁻⁴ for tree depths 1 to 10." },
    { title: "Fault tolerant resource estimation of quantum random-access memories", url: "https://arxiv.org/pdf/1902.01329", publisher: "arXiv:1902.01329, O. Di Matteo, V. Gheorghiu, M. Mosca (v2, January 2020)", note: "Opened 25 December 2026. Full-text PDF, v2 dated 24 January 2020. Checked the bucket-brigade circuit costs n + 2^(n+1) + 5 qubits, 21·2ⁿ − 28 T gates and T depth 3·2ⁿ − 4 (Eq. 5), the parallel version with 8·2ⁿ qubits and T depth 2n − 1 (Eq. 6), that the memory contents sit in a qubit register, the surface-code assumptions (200 ns cycle, injection error 10⁻⁴, gate error 10⁻⁵), the Table II times and physical-qubit counts for n = 15 and 36, and the conclusion that laptop-scale fault-tolerant qRAM is infeasible under these assumptions." },
    { title: "Encoding electronic spectra in quantum circuits with linear T complexity", url: "https://arxiv.org/pdf/1805.03662", publisher: "arXiv:1805.03662, R. Babbush, C. Gidney, D. W. Berry, N. Wiebe, J. McClean, A. Paler, A. Fowler, H. Neven; Physical Review X 8, 041015 (2018)", note: "Opened 25 December 2026. Full-text PDF; the abstract page, also opened, gives the 9 May 2018 submission and DOI 10.1103/PhysRevX.8.041015. Checked the QROM map |ℓ⟩|0⟩ → |ℓ⟩|d_ℓ⟩ for classical data indexed by a quantum register, unary iteration with L − 1 AND computations at 4 T gates each for 4L − 4 T gates, about log L ancillas, and the statement that the T cost does not depend on the number of bits per entry." },
    { title: "Trading T gates for dirty qubits in state preparation and unitary synthesis", url: "https://arxiv.org/pdf/1812.00954", publisher: "arXiv:1812.00954, G. H. Low, V. Kliuchnikov, L. Schaeffer; Quantum (2024), DOI 10.22331/q-2024-06-17-1375", note: "Opened 25 December 2026. Full-text PDF; the v2 abstract page, also opened, gives the 3 December 2018 submission, v2 of 11 June 2024 and the Quantum DOI. Checked Table II of data-lookup costs: Select with b + 2⌈log₂ N⌉ qubits and T count 4N, SWAP with bN + ⌈log₂ N⌉ qubits and 8bN, select-swap with bλ + 2⌈log₂ N⌉ qubits and 4⌈N/λ⌉ + 8bλ, the dirty-qubit version 8⌈N/λ⌉ + 32bλ, each up to O(log) terms, and the choice λ = O(√(N/b))." },
    { title: "QRAM: A survey and critique", url: "https://arxiv.org/abs/2305.10310", publisher: "arXiv:2305.10310, S. Jaques, A. G. Rattew; Quantum (2025), DOI 10.22331/q-2025-12-02-1922", note: "Opened 25 December 2026. Abstract page only. Checked the 17 May 2023 submission, v2 of 9 November 2025 and the DOI; the definition of QRAM as access to data with quantum-state addresses; active QRAM as needing external control per query, with the error-corrected circuit model as an example; the opportunity-cost argument and its conclusion that most asymptotic advantage in quantum linear algebra disappears with active QRAM; passive QRAM requiring ballistic computation on dubious physical assumptions; and the statement that circuit-based QRAM still helps in many applications." },
    { title: "Experimental realization of the bucket-brigade quantum random access memory", url: "https://arxiv.org/pdf/2506.16682", publisher: "arXiv:2506.16682, F. Shen, Y. Ji, D. Xiang et al., Zhejiang University and China Mobile (Suzhou) (2025)", note: "Opened 25 December 2026. Full-text PDF and the HTML version of v1 (20 June 2025). Checked the 16-qubit superconducting device, the two-layer (four-cell) and three-layer (eight-cell) QRAMs with classical data, the query fidelities with and without post-selection mitigation, the three-layer value up to 0.604 ± 0.005, the 10 versus 16 CZ routing count, median gate fidelities 99.96 and 99.7 percent, the error-injection slopes for queried and unqueried branches, simulations up to nine layers, and the authors’ statement that post-selection is impractical for large-scale QRAM." },
    { title: "Read the fine print", url: "https://scottaaronson.com/papers/qml.pdf", publisher: "S. Aaronson, Nature Physics 11, 291–293 (2015), author’s PDF", note: "Opened 25 December 2026. Author’s PDF; the Nature Physics article page, also opened, gives volume 11, pages 291–293 and the year 2015. Checked the first caveat on loading b, the requirement that b be fairly uniform or that the quantum RAM store partial sums or pointers to large entries, the remark that n^c preparation steps remove the exponential speed-up, and the footnote that the memory must be passive, since with a processor per stored number a classical parallel algorithm solves Ax = b in O(log² n) steps." },
  ],
};
