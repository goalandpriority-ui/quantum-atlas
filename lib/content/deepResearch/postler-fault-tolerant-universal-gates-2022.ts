import type { DeepProfile } from "../deepTypes";

export const postlerFaultTolerantUniversalGates2022Deep: DeepProfile = {
  checkedOn: "December 30, 2026",
  sections: [
    {
      heading: "Five encoded operations and the numbers attached to each",
      body: [
        "The paper is easiest to judge as a list of separate encoded operations, each with its own circuit, its own flags and its own pair of numbers: what the machine gave and what the authors’ depolarizing simulation predicted. Reading them side by side shows where flags pay off, where they cost, and where the model stops describing the machine.",
        "All values below are the authors’ reported values from the arXiv full text (version 2, 17 December 2021). “Infidelity” is the logical infidelity after ideal decoding of the final readout, on runs that passed every flag. A dash means the paper does not give the value in its text.",
      ],
      table: {
        caption: "Reported values from the arXiv full text of Postler et al., opened on 30 December 2026. Uncertainties are statistical only, as the authors note.",
        headers: ["Operation", "How it is made", "Entangling gates / flags", "Measured infidelity", "Simulated infidelity", "Acceptance"],
        rows: [
          ["|0⟩_L without verification", "Encoding circuit only", "8 / 0", "0.090(4)", "0.0538(2)", "100% (nothing discarded)"],
          ["|0⟩_L with verification", "Encoder plus one flag ion", "11 / 1", "0.012(1)", "0.0101(1)", "78.9(5)% (84.42(4)% simulated)"],
          ["Six Pauli eigenstates, averaged", "Verified |0⟩_L plus transversal Cliffords", "11 / 1", "0.011(1)", "0.01203(4)", "80.6(2)%"],
          ["Logical CNOT, six inputs averaged", "Two verified blocks plus 7 transversal CNOTs", "29 / 2", "0.110", "0.1035(1)", "—"],
          ["Magic state |H⟩_L", "Encoding, flagged Hadamard measurement, flagged stabilizer round", "— / 8", "0.006", "—", "13.7(3)% (about 27% simulated)"],
          ["Logical T-type gate, four inputs averaged", "Teleport |H⟩_L with a transversal controlled-Y", "— / 8 for the magic state", "0.10(1)", "qualitative agreement only", "—"],
        ],
      },
      after: [
        "Two rows stand out. The flag on |0⟩_L costs three extra gates and one run in five, and buys a factor of 0.090/0.012 = 7.5 in infidelity (5.3 in simulation). The logical CNOT, by contrast, sits near 0.11 in both experiment and simulation, and although the averaged infidelity matches the simulation well, the authors write in their outlook that the largest deviations between experiment and numerical predictions were seen for the logical CNOT. The CNOT circuit is long and entangles two blocks, so it collects many correctable single faults, and with only one round of decoding at the end, two of them in one block are enough to fail.",
      ],
    },
    {
      heading: "Sixteen ions, one triangle: how the code sits on the chain",
      body: [
        "The seven-qubit colour code places seven qubits on a triangle split into three four-sided faces. Each face carries an X-type and a Z-type stabilizer of weight 4. The methods give the Z-type supports in binary as 1010101, 1111000 and 1100110, which in a 1-to-7 numbering are {1,3,5,7}, {1,2,3,4} and {1,2,5,6}. Any two faces share two qubits and all three meet at one qubit, which is why one bit-flip produces a pattern of fired checks that identifies it uniquely.",
        "The code is self-dual: X-type and Z-type checks have the same supports, which is what makes the Hadamard, the phase gate (applied as its inverse on every qubit) and the CNOT transversal. A logical X_L or Z_L can be taken as X or Z on all seven qubits, or, after multiplying by a stabilizer, as a weight-3 operator. Seven such weight-3 representatives exist for each type.",
        "On the chain, the full text assigns data and ancilla roles by position. For the magic state, ions 9 to 15 hold the data and ions 1 to 8 are the eight flags. Once the magic state is ready, the same eight ancilla positions are reused to encode the second logical qubit with the verified |0⟩_L protocol. That reuse is how two logical qubits and eight flags fit in 16 ions: seven plus seven data ions, with ancillas and the second block sharing positions in time.",
        "All-to-all coupling matters twice. A transversal CNOT between two blocks needs seven long-range pairs, which a line of nearest-neighbour qubits would have to move or swap into place. And the flag circuits connect each flag to qubits scattered across the triangle. On the ion chain both are single Mølmer–Sørensen gates between the right two ions, at the cost that every such gate in the long chain has roughly the 2.5% error that the noise model assigns.",
      ],
    },
    {
      heading: "Worked example: finding the one check that guards an 8-CNOT encoder",
      body: [
        "The paper says its non-fault-tolerant encoder uses 8 entangling gates and that one flag, with 3 more, makes it fault-tolerant, but it does not list which operator the flag measures. This example builds such an encoder from scratch and finds a check that works, to show the logic of verification. The circuit and its numbering are ours, made for this page, not the paper’s.",
        "Step 1, the encoder. |0⟩_L is an equal superposition of the eight bit strings generated by the three supports {1,3,5,7}, {1,2,3,4} and {1,2,5,6}. A breadth-first search in check.py over CNOT circuits (each CNOT a→b adds column a to column b of the generator matrix) found that 8 CNOTs suffice, starting with qubits 1, 2 and 3 in |+⟩: 1→4, 1→5, 1→6, 2→4, 2→7, 3→1, 1→7, 7→5. The search confirmed that the final span equals the code’s X-stabilizer span.",
        "Step 2, the faults. After each CNOT, insert each of the 15 non-identity two-qubit Paulis on its two qubits, 8 × 15 = 120 single faults. Only the X part matters for |0⟩_L, because a Z error either is caught by the X-type checks or acts like Z_L, which leaves |0⟩_L unchanged. Propagate the X part through the remaining CNOTs, decode with the standard weight-1 lookup, and ask whether the result is X_L.",
        "Step 3, the count. Of the 120 faults, 20 cause a logical failure: four Paulis at each of five CNOTs, those that put an X on the control while the control still has to fan out. Two error patterns come out, X₅X₇ and X₁X₅X₆X₇, and the second equals X₂X₇ times the stabilizer on {1,2,5,6}. Both are weight-2 errors in disguise. For X₅X₇ the syndrome fires only the {1,2,5,6} check, the decoder flips qubit 6, and the residual X₅X₆X₇ is a weight-3 representative of X_L.",
      ],
      table: {
        caption: "Single two-qubit faults in our 8-CNOT |0⟩_L encoder that cause a logical X after ideal decoding (check.py, 30 December 2026). Qubit labels are ours, not the paper’s.",
        headers: ["CNOT (position)", "Data X error left behind", "Fired checks", "Decoder flips", "Result"],
        rows: [
          ["1→5 (2nd)", "X₁X₅X₆X₇ (= X₂X₇ × stabilizer)", "all three", "qubit 1", "X₅X₆X₇ = logical X"],
          ["1→6 (3rd)", "X₁X₅X₆X₇", "all three", "qubit 1", "logical X"],
          ["2→7 (5th)", "X₅X₇", "{1,2,5,6} only", "qubit 6", "logical X"],
          ["1→7 (7th)", "X₅X₇", "{1,2,5,6} only", "qubit 6", "logical X"],
          ["7→5 (8th)", "X₅X₇", "{1,2,5,6} only", "qubit 6", "logical X"],
        ],
      },
      after: [
        "Step 4, the check. The ideal |0⟩_L has every weight-3 Z_L representative at +1, so measuring one with a flag ion costs three CNOTs (data to flag) and detects any X error with odd overlap on its support. Of the seven candidates, check.py found that Z₃Z₄Z₇ catches both patterns: each overlaps it only on qubit 7. With the flag added the circuit has 11 entangling gates, matching the paper’s count, and 11 × 15 = 165 single faults. Of these 88 fire the flag, 68 of them needlessly, and the other 77 leave correctable or harmless errors. None of the 165 slips through as a logical failure.",
        "Step 5, a rough rate. With only two-qubit depolarizing noise at the paper’s p₂ = 0.025, a 200,000-shot Monte Carlo in check.py gives a logical infidelity of 0.034 without the flag (first-order estimate 20 × 0.025/15 = 0.033) and 0.0046 with it, keeping 87.1% of runs. The paper’s full-noise simulation, with single-qubit, preparation and measurement errors added, gives 0.0538, 0.0101 and 84.42%. Our numbers are an illustration with a different circuit and less noise; they show the same pattern of a large drop for a small loss of runs.",
      ],
    },
    {
      heading: "Worked example: teleporting a Y rotation with a controlled-Y",
      body: [
        "The paper’s T-type gate is T_L = exp(−iπY_L/8), and its magic state is T_L|0⟩_L = cos(π/8)|0⟩_L + sin(π/8)|1⟩_L. This example traces why a controlled-Y and a Y measurement apply it, using single qubits; in the experiment each line below is a whole seven-ion block and every gate is transversal.",
        "Step 1. Put the magic state in register 1 and the input |ψ⟩ in register 2: (cos(π/8)|0⟩ + sin(π/8)|1⟩) ⊗ |ψ⟩.",
        "Step 2. Apply controlled-Y with register 1 as control: cos(π/8)|0⟩|ψ⟩ + sin(π/8)|1⟩ Y|ψ⟩.",
        "Step 3. Measure Y on register 1. Its eigenstates are |±i⟩ = (|0⟩ ± i|1⟩)/√2, so projecting onto ⟨±i| = (⟨0| ∓ i⟨1|)/√2 leaves register 2 in a state proportional to cos(π/8)|ψ⟩ ∓ i sin(π/8) Y|ψ⟩ = exp(∓iπY/8)|ψ⟩. Since Y² = 1, this is an exact rotation.",
        "Step 4. Outcome +1 gives T_L|ψ⟩ directly. Outcome −1 gives T_L†|ψ⟩, a rotation by −π/4, and the correction R_Y(π/2) brings it to R_Y(π/4), since rotations about one axis add. Both outcomes are equally likely, because each branch is a unitary acting on |ψ⟩. In the experiment the correction is not applied as a pulse: R_Y(π/2) turns Z-basis states into X-basis states, so the authors apply it by changing the basis of the final readout.",
        "Step 5. The gate is related to the textbook T = diag(1, e^{iπ/4}) by a Clifford change of basis. check.py confirms that conjugating T_L by H·S† gives T up to a global phase, so adding T_L to the Cliffords gives the same universal set. It also confirms that T_L leaves |+i⟩ unchanged apart from a global phase, which is why the paper finds |+i⟩_L the easiest input.",
      ],
      code: {
        caption: "Run on 30 December 2026 with Python 3.13 and NumPy 2.5.3 (listing.py). Single-qubit model of the paper’s T-gate teleportation for the input 0.6|0⟩ + 0.8i|1⟩.",
        lines: [
          "import numpy as np",
          "I = np.eye(2); Y = np.array([[0, -1j], [1j, 0]])",
          "RY = lambda t: np.cos(t / 2) * I - 1j * np.sin(t / 2) * Y",
          "T_L = RY(np.pi / 4)                      # T gate of the paper: exp(-i(pi/8)Y)",
          "H = T_L @ [1, 0]                         # magic state cos(pi/8)|0> + sin(pi/8)|1>",
          "CY = np.kron(np.diag([1, 0]), I) + np.kron(np.diag([0, 1]), Y)",
          "yplus = np.array([1, 1j]) / np.sqrt(2); yminus = np.array([1, -1j]) / np.sqrt(2)",
          "psi = np.array([0.6, 0.8j])              # an arbitrary input on register 2",
          "state = (CY @ np.kron(H, psi)).reshape(2, 2)   # register 1 = magic state, control",
          "for name, m in [('+1', yplus), ('-1', yminus)]:",
          "    out = m.conj() @ state               # measure Y on register 1",
          "    p = np.vdot(out, out).real; out = out / np.sqrt(p)",
          "    fixed = out if name == '+1' else RY(np.pi / 2) @ out",
          "    F = abs(np.vdot(T_L @ psi, fixed)) ** 2",
          "    print(f'Y outcome {name}: probability {p:.3f}, fidelity with T|psi> {F:.6f}')",
        ],
      },
      after: [
        "Output: “Y outcome +1: probability 0.500, fidelity with T|psi> 1.000000” and “Y outcome -1: probability 0.500, fidelity with T|psi> 1.000000”. In the experiment the fidelity is limited by the magic state, the controlled-Y and the readout of two noisy blocks, which together give the reported mean infidelity of 0.10(1).",
      ],
    },
    {
      heading: "Where the gates, flags and attempts go",
      body: [
        "The methods table on acceptance rates is the paper’s most honest summary of cost, because it ties each circuit’s depth and flag count to how often the machine got through it cleanly. The last two columns are computed for this page: how many attempts an accepted state costs on average (1 divided by the acceptance), and how far the measured acceptance falls short of the simulated one.",
      ],
      table: {
        caption: "Depth, flags and acceptance as reported in the methods of the arXiv full text; attempts per success and shortfall computed with check.py on 30 December 2026.",
        headers: ["Circuit", "Depth", "Flag ions", "Accepted, simulated", "Accepted, measured", "Attempts per success (measured)", "Shortfall vs simulation"],
        rows: [
          ["Verified |0⟩_L", "25", "1", "85%", "79%", "1.27", "7%"],
          ["Magic-state encoding plus Hadamard measurement", "32", "2", "72%", "57%", "1.75", "21%"],
          ["Full fault-tolerant |H⟩_L", "75", "8", "27%", "14% (13.7(3)% in the main text)", "7.3", "48%"],
        ],
      },
      after: [
        "Two counts can be cross-checked from the paper’s own numbers. The logical CNOT’s 29 entangling gates equal two verified encoders of 11 gates each plus the 7 transversal CNOTs: 11 + 11 + 7 = 29. And without any encoding at all, the chance that 7 physical two-qubit gates at 2.5% each all succeed is 0.975⁷ = 0.838, so a bare transversal layer alone would meet at least one fault in about 16% of runs; the code’s job is to make those single faults harmless.",
        "A T-type gate needs both an accepted magic state and an accepted second block. If the two acceptances were independent, which the paper does not state, the joint rate would be 0.137 × 0.789 = 0.108, about 9.3 attempts per gate. That is an illustration of why post-selected preparation is fine for a demonstration and why a working machine would prepare magic states in parallel factories and keep them until needed.",
      ],
    },
    {
      heading: "Reading 0.110 and 0.006 against the physical error rates",
      body: [
        "The two most quoted numbers point in opposite directions, and both need context. The logical CNOT infidelity of 0.110 is 4.4 times the noise model’s two-qubit gate error of 0.025. That ratio is expected for a distance-3 code at this physical error rate: the 29-gate circuit has many places where two independent faults can land in one block, and only one round of decoding follows. The paper is a demonstration of fault-tolerant structure, not of a logical gate better than a physical one.",
        "The magic state’s infidelity of 0.006 looks better than the physical gates, but it is measured only on the 13.7% of runs that passed eight flags, and after ideal decoding. It is a property of the accepted ensemble. As a rough illustration only, if the remaining error were pure depolarizing noise, a fidelity of 0.994 would correspond to a Bloch-vector length of 1 − 2 × 0.006 = 0.988. Bravyi and Kitaev’s abstract gives about 65% polarisation along a magic direction as the level above which distillation works, so a state like this one would be a valid input to distillation, under that assumption.",
        "The stabilizer values tell a quieter story. With the flag, the average X-type stabilizer value was 0.826(3) against 0.842(3) without; Z-type was 0.760(3) against 0.790(3). The verified circuit is noisier on average, because it has more gates, yet logical failures fell by more than a factor of 7. A reader who checks only stabilizer values would conclude the flag made things worse. The right measure is the share of outcomes the decoder cannot fix, which is what fault tolerance targets.",
      ],
      bullets: [
        "Logical CNOT infidelity over physical two-qubit error: 0.110 / 0.025 = 4.4 (computed for this page).",
        "Logical T-type gate infidelity over physical one-qubit error: 0.10 / 0.005 = 20 (computed for this page).",
        "Gain from verification, measured and simulated: 7.5 and 5.3 (computed from the reported infidelities).",
      ],
    },
    {
      heading: "Logical gates on encoded qubits after this paper",
      body: [
        "The table lists results on encoded gates and error correction opened for this page, with the year of the preprint. They use different codes, different measures and different machines, so the rows show what was demonstrated, not a ranking.",
      ],
      table: {
        caption: "Authors’ reported values from the pages opened on 30 December 2026. Company results are the companies’ claims; measures differ between rows.",
        headers: ["Year", "Group (first author)", "Platform", "Code", "What was shown", "Reported number"],
        rows: [
          ["2021", "Ryan-Anderson et al.", "10-qubit QCCD trapped-ion machine", "[[7,1,3]] colour code", "Repeated real-time error correction on one logical qubit", "Logical SPAM error 1.7(6) × 10⁻³ vs 2.4(8) × 10⁻³ physical"],
          ["2021", "Postler et al. (this paper)", "16 ⁴⁰Ca⁺ ions", "Seven-qubit colour code", "Logical CNOT, magic state, T-type gate with flags", "CNOT infidelity 0.110; T-type gate 0.10(1)"],
          ["2022", "Ryan-Anderson et al. (37 authors)", "Trapped ions", "Five-qubit code and colour code", "Fault-tolerant entangling gates", "Colour-code sequence fidelity bounded in [0.9957, 0.9963] vs [0.9850, 0.9903] physical"],
          ["2023", "Bluvstein et al.", "Up to 280 neutral atoms", "Surface, colour and [[8,3,2]] codes", "Logical processor with 48 logical qubits", "228 logical two-qubit gates, 48 logical CCZ gates"],
          ["2023", "Postler et al.", "16 ⁴⁰Ca⁺ ions", "Seven-qubit colour code and repetition codes", "Steane-type vs flag-type error correction, up to 3 colour-code cycles", "Steane-type better; up to 2× lower logical error in a two-qubit-gate-only simulation"],
          ["2026 (published)", "Butt et al.", "16 ⁴⁰Ca⁺ ions", "[[4,1,2]] and [[8,3,2]]", "Measurement-free teleportation and universal gate set", "Teleportation fidelity up to 93(2)%; logical Grover success 0.40(4)"],
        ],
      },
      after: [
        "The 2022 Ryan-Anderson sequence result and the 2023 Innsbruck comparison are the closest follow-ups in spirit: the first takes the same transversal colour-code CNOT past its physical counterpart for a whole sequence, and the second shows that the flag method of the 2022 paper is not the best way to extract syndromes on this hardware. The 2026 measurement-free paper keeps the universal-gate goal but removes the mid-circuit measurements that the 2022 protocol depended on; its authors report that a qubit reset takes 1.7 ms against about 30 ms for a mid-circuit measurement on that platform.",
      ],
    },
    {
      heading: "What the paper is taken to say, and what it says",
      body: [
        "Short summaries of the paper tend to drop the conditions under which its numbers hold. The list below pairs common shorthand with what the full text supports.",
      ],
      bullets: [
        "“Errors were corrected during the gates.” The fault-tolerant results rely on discarding flagged runs and decoding at the end; repeated correction cycles were not combined with the gates.",
        "“The logical qubits beat physical ones.” The paper compares fault-tolerant with non-fault-tolerant encodings. Its logical gate infidelities are above the physical gate errors.",
        "“A standard T gate was applied.” The gate is exp(−iπY/8), Clifford-equivalent to T, not the diagonal T itself.",
        "“The magic state has fidelity 99.4%.” Only on the 13.7% of attempts that passed all eight flags, after ideal decoding.",
        "“The CNOT was the T gate’s entangler.” The logical CNOT is a separate demonstration; the T-type gate uses a transversal controlled-Y.",
        "“Simulation and experiment agree.” They agree well for short circuits and drift apart with depth; the authors say their depolarizing model needs improving.",
      ],
    },
    {
      heading: "Questions the experiment leaves open",
      body: [
        "The authors’ outlook names two next steps: combining repeated error-correction cycles with these fault-tolerant gates, and moving to codes of larger distance. Both remain the core questions for any platform, and the later papers in the table above address parts of them. Campbell, Terhal and Vuillot’s review of routes to fault-tolerant universal computation frames the wider choice behind this paper: magic-state distillation, colour-code techniques and other routes differ mainly in their resource costs, and no small experiment settles which costs least at scale.",
      ],
      bullets: [
        "Can flagged magic-state preparation keep a useful acceptance rate as circuits get deeper, given the 48% shortfall at depth 75 here?",
        "Which noise model reproduces the measured acceptance rates? The paper calls for validated models beyond simple depolarizing noise.",
        "How should corrections be applied in real time, instead of in post-processing, for a teleported non-Clifford gate in the middle of a circuit?",
        "On a long ion chain, does the error of each long-range gate stay flat as the chain grows, so that transversal gates remain cheap?",
        "For larger distances, do flag circuits or Steane-type syndrome extraction give lower logical error, given the 2023 comparison on the same kind of machine?",
      ],
    },
  ],
  refs: [
    {
      title: "Demonstration of fault-tolerant universal quantum gate operations (arXiv abstract page)",
      url: "https://arxiv.org/abs/2111.12654v2",
      publisher: "arXiv:2111.12654, L. Postler, S. Heußen, I. Pogorelov and 10 others",
      note: "Opened 30 December 2026. Checked the exact title, the 13 authors, submission on 24 November 2021, version 2 of 17 December 2021, the DOI 10.1038/s41586-022-04721-1, and the abstract: flag fault tolerance, logical CNOT between two seven-qubit colour codes, fault-tolerant magic state, T gate by teleportation.",
    },
    {
      title: "Demonstration of fault-tolerant universal quantum gate operations (arXiv full text)",
      url: "https://arxiv.org/pdf/2111.12654",
      publisher: "arXiv:2111.12654, full text",
      note: "Opened 30 December 2026. Read the full text for the affiliations, the 16-ion ⁴⁰Ca⁺ platform, the noise model (p₂ = 0.025, p₁ = 0.005, preparation and measurement 0.003), the |0⟩_L, Pauli-state, CNOT, magic-state and T-gate results, the definition T_L = exp(−iπY_L/8), the controlled-Y teleportation, the acceptance-rate table and the outlook.",
    },
    {
      title: "Demonstration of fault-tolerant universal quantum gate operations (bibliographic record)",
      url: "https://ideas.repec.org/a/nat/nature/v605y2022i7911d10.1038_s41586-022-04721-1.html",
      publisher: "IDEAS/RePEc record of Nature 605 (7911)",
      note: "Opened 30 December 2026. Checked the journal, volume 605, issue 7911, pages 675–680, May 2022, the DOI and the author list, since the Nature article page did not open from this session.",
    },
    {
      title: "University of Innsbruck press release on the fault-tolerant universal gate set",
      url: "https://www.eurekalert.org/news-releases/953426",
      publisher: "EurekAlert!, University of Innsbruck, 25 May 2022",
      note: "Opened 30 December 2026. Checked the release date, the “first time” claim (the university’s claim), the 16 ions, two logical qubits of seven ions each, the CNOT and T gate, and short quotes from Lukas Postler and Thomas Monz.",
    },
    {
      title: "Quantum error correction with only two extra qubits",
      url: "https://arxiv.org/abs/1705.02329",
      publisher: "arXiv:1705.02329, R. Chao and B. W. Reichardt; Physical Review Letters",
      note: "Opened 30 December 2026. Abstract page: flag qubits catch faults that would cause correlated data errors; the [[5,1,3]] code with seven qubits in total; extension to [[7,1,3]] and [[15,7,3]]; DOI 10.1103/PhysRevLett.121.050502.",
    },
    {
      title: "Universal Quantum Computation with ideal Clifford gates and noisy ancillas",
      url: "https://arxiv.org/abs/quant-ph/0403025",
      publisher: "arXiv:quant-ph/0403025, S. Bravyi and A. Kitaev; Phys. Rev. A 71, 022316 (2005)",
      note: "Opened 30 December 2026. Abstract page: Clifford operations plus noisy one-qubit ancillas, purification along magic directions above about 65% polarisation, Clifford gates plus magic states give universality; journal reference checked.",
    },
    {
      title: "Roads towards fault-tolerant universal quantum computation",
      url: "https://arxiv.org/abs/1612.07330",
      publisher: "arXiv:1612.07330, E. T. Campbell, B. M. Terhal and C. Vuillot; DOI 10.1038/nature23460",
      note: "Opened 30 December 2026. Abstract page: submitted 21 December 2016, version 2 of 12 November 2018; review comparing magic-state distillation, colour-code techniques and other routes by resource cost, with no-go results for low-dimensional topological codes.",
    },
    {
      title: "Realization of real-time fault-tolerant quantum error correction",
      url: "https://arxiv.org/abs/2107.07505",
      publisher: "arXiv:2107.07505, C. Ryan-Anderson, J. G. Bohnet, K. Lee and 14 others",
      note: "Opened 30 December 2026. Abstract page: submitted 15 July 2021; ten-qubit QCCD trapped-ion computer; one [[7,1,3]] colour-code logical qubit; logical SPAM error 1.7(6) × 10⁻³ against 2.4(8) × 10⁻³ physical.",
    },
    {
      title: "Implementing Fault-tolerant Entangling Gates on the Five-qubit Code and the Color Code",
      url: "https://arxiv.org/abs/2208.01863",
      publisher: "arXiv:2208.01863, C. Ryan-Anderson, N. C. Brown, M. S. Allman and 34 others",
      note: "Opened 30 December 2026. Abstract page: submitted 3 August 2022; colour-code sequence of preparation, logical CNOT and measurement with average fidelity bounded in [0.9957, 0.9963] against [0.9850, 0.9903] for physical qubits; fault-tolerant SPAM fidelities.",
    },
    {
      title: "Logical quantum processor based on reconfigurable atom arrays",
      url: "https://arxiv.org/abs/2312.03982",
      publisher: "arXiv:2312.03982, D. Bluvstein and 20 others; DOI 10.1038/s41586-023-06927-3",
      note: "Opened 30 December 2026. Abstract page: submitted 7 December 2023; up to 280 physical qubits, 48 logical qubits, 228 logical two-qubit gates, 48 logical CCZ gates, 40 colour-code qubits, surface code distance 3 to 7, [[8,3,2]] blocks.",
    },
    {
      title: "Demonstration of fault-tolerant Steane quantum error correction",
      url: "https://arxiv.org/pdf/2312.09745",
      publisher: "arXiv:2312.09745, L. Postler, F. Butt, I. Pogorelov and 7 others; DOI 10.1103/PRXQuantum.5.030326",
      note: "Opened 30 December 2026. Opened the abstract page and the full text: 16 ⁴⁰Ca⁺ ions, up to 3 colour-code cycles and 5 repetition-code rounds, Steane-type correction better than flag-type and most clearly for |0⟩_L, up to a factor of 2 in a two-qubit-gate-only simulation; two-qubit gate error 0.027; cites the 2022 paper as the flag-based approach.",
    },
    {
      title: "Demonstration of measurement-free universal logical quantum computation",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12848042/",
      publisher: "Nature Communications 17, 995 (2026), F. Butt, I. Pogorelov, R. Freund, A. Steiner, M. Meyer, T. Monz, M. Müller",
      note: "Opened 30 December 2026. Checked the authors, publication on 26 January 2026, the 16-qubit ⁴⁰Ca⁺ processor, teleportation between [[4,1,2]] codes with fidelity up to 93(2)%, a universal gate set on the [[8,3,2]] code, Grover success 0.40(4), and reset 1.7 ms against about 30 ms for mid-circuit measurement.",
    },
  ],
};
