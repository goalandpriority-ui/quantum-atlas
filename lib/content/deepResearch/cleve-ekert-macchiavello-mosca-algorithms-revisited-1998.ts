import type { DeepProfile } from "../deepTypes";

export const cleveEkertMacchiavelloMoscaAlgorithmsRevisited1998Deep: DeepProfile = {
  checkedOn: "December 29, 2026",
  sections: [
    {
      heading: "What the paper claims, stated as four checkable sentences",
      body: [
        "The paper is short, sixteen journal pages, and its claims are easy to blur into a slogan. Pulled apart, they are four separate statements, and each can be checked against a specific section.",
      ],
      bullets: [
        "Kernel (Section 1). If a register holds an eigenvector |u⟩ of U with eigenvalue e^(iφ), then Hadamard, controlled-U, Hadamard on a control qubit leaves |u⟩ untouched and puts the control in the state cos(φ/2)|0⟩ − i sin(φ/2)|1⟩, up to a global phase. That is a Mach–Zehnder interferometer with the phase shifter replaced by a controlled gate.",
        "Query savings (Sections 2 and 3). With the helper qubit in |0⟩ − |1⟩, one call to the function suffices, with certainty, for Deutsch’s problem, for Deutsch–Jozsa and for Bernstein–Vazirani, and m calls recover every entry of the matrix A in an affine function f(x) = Ax ⊕ b with m output bits.",
        "Phase estimation (Section 5 and Appendix C). With controlled-U^(2^j) for j = 0 to m − 1, one eigenvector and an inverse quantum Fourier transform, the best m-bit estimate of the phase appears with probability at least 4/π², and adding extra control qubits raises the success probability to any 1 − ε.",
        "Order finding (Section 6). Running that procedure on modular multiplication from the state |1⟩ produces a network identical to Shor’s, and a constant expected number of runs finds the order.",
      ],
      after: [
        "Section 7 adds a fifth, more abstract claim: any phase pattern e^(2πiφ(x)) for which a reversible circuit can add φ(x) into a register can be imprinted on a control register by kickback. The paper calls this a universal construction for generating interference patterns with arbitrary precision. It gives no gate count for it.",
      ],
    },
    {
      heading: "From a Mach–Zehnder to a controlled gate, with numbers",
      body: [
        "In the optical version a photon’s two paths pick up phases φ₀ and φ₁, and only the difference φ = φ₁ − φ₀ matters. The paper writes the detector probabilities as ½(1 + cos φ) for detector 0 and ½(1 − cos φ) for detector 1. Replace the first half-silvered mirror with a Hadamard, the phase shifter with a controlled-U acting on an eigenvector, and the second mirror with another Hadamard, and the same two probabilities come out of the circuit. The table checks this for four phases. The third phase, 2π·5/12, is chosen because it is one of the eigenphases that appears in the order-finding example further down this page.",
      ],
      table: {
        caption: "Probability that the control qubit reads 0 after Hadamard, controlled phase e^(iφ), Hadamard, compared with the interferometer formula ½(1 + cos φ). Computed for this page with NumPy.",
        headers: ["Relative phase φ", "Circuit, P(0)", "½(1 + cos φ)", "What it means"],
        rows: [
          ["0", "1.000", "1.000", "Paths add fully at detector 0"],
          ["π/2", "0.500", "0.500", "Detectors equally likely"],
          ["2π·5/12 ≈ 2.618", "0.067", "0.067", "Mostly detector 1"],
          ["π", "0.000", "0.000", "Paths cancel fully at detector 0"],
        ],
      },
      after: [
        "Two readings of this table matter for what follows. First, one run of the kernel measures cos φ only roughly: at φ = 2π·5/12 a single shot says “1” with probability 0.933, which does not pin down the phase. The rest of the paper is about getting many bits of φ from one shot each by using several control qubits and the powers U, U², U⁴, and so on. Second, the phases 0 and π give certain outcomes. Deutsch’s problem is built so that its phases are exactly 0 or π, which is why it can be solved with certainty.",
      ],
    },
    {
      heading: "Where the one-query saving came from",
      body: [
        "The table lists the query counts as the paper states them. “Original network” is the paper’s description of the earlier quantum circuit, not a re-reading of the earlier papers. For Deutsch’s problem the improvement is in certainty, not in the number of calls; for the n-bit problems it is a factor of two in calls.",
      ],
      table: {
        caption: "Function evaluations, as stated in Cleve, Ekert, Macchiavello and Mosca (1998), full text opened 29 December 2026.",
        headers: ["Problem", "Classical method", "Original quantum network", "Network in this paper"],
        rows: [
          ["Deutsch: f from 1 bit to 1 bit, constant or balanced", "2 evaluations", "1 evaluation, inconclusive with probability ½ (Deutsch 1985)", "1 evaluation, always conclusive"],
          ["Deutsch–Jozsa: f on n bits, promised constant or balanced", "2^(n−1) + 1 in the worst case (deterministic)", "2 f-controlled-NOT operations", "1 evaluation, certain"],
          ["Bernstein–Vazirani: f(x) = a·x ⊕ b, find a", "At least n", "2 queries", "1 evaluation, returns a with certainty"],
          ["Affine f(x) = Ax ⊕ b with m output bits, find A", "Not given in the paper", "Not given", "m evaluations"],
        ],
      },
      after: [
        "The mechanism is the same in every row. The gate |x⟩|y⟩ → |x⟩|y ⊕ f(x)⟩ has |0⟩ − |1⟩ as an eigenvector on its second qubit, with eigenvalue +1 when f(x) = 0 and −1 when f(x) = 1. So the call does not need to be undone: it leaves the helper qubit as it was and multiplies each input branch by (−1)^f(x). For Deutsch’s problem the final state of the first qubit is ±|f(0) ⊕ f(1)⟩. A direct simulation for this page of the four one-bit functions gives probability 0 of reading 1 for f = (0, 0) and (1, 1) and probability 1 for (0, 1) and (1, 0), with no third outcome.",
        "The paper credits Alain Tapp with finding a similar Deutsch algorithm independently, and Peter Høyer with an independent treatment of the multi-output case in terms of abelian group homomorphisms. It does not claim priority over either.",
      ],
    },
    {
      heading: "How sharp the phase estimate is: the 4/π² bound and the extra bits",
      body: [
        "Write the phase as φ = a/2^m + δ, where a/2^m is the closest m-bit fraction and |δ| ≤ 1/2^(m+1). After the controlled powers, the control register holds Σ_y e^(2πiφy)|y⟩, and the inverse Fourier transform sends this to |a⟩ exactly when δ = 0. Otherwise the amplitude on |a⟩ is a geometric sum, and its square has the closed form sin²(π2^m δ) / (2^(2m) sin²(πδ)). The worst case is δ exactly halfway between two m-bit values. The table evaluates that worst case for several m.",
      ],
      table: {
        caption: "Worst-case probability of reading the single best m-bit estimate (δ = 1/2^(m+1)), and of reading either of the two nearest estimates. Computed for this page with NumPy; the closed form and a direct sum agree to five decimals.",
        headers: ["Control qubits m", "P(best estimate), worst case", "P(one of two nearest), worst case"],
        rows: [
          ["1", "0.50000", "1.00000"],
          ["2", "0.42678", "0.85355"],
          ["3", "0.41053", "0.82107"],
          ["4", "0.40659", "0.81318"],
          ["8", "0.40529", "0.81058"],
          ["12", "0.40528", "0.81057"],
          ["Limit", "4/π² ≈ 0.40528", "8/π² ≈ 0.81057"],
        ],
      },
      after: [
        "The worst case falls towards 4/π² from above, so the paper’s bound holds for every m and is tight for large m. The right-hand column, which the paper does not give, shows why practitioners rarely worry about it: an error of at most one unit in the last place happens at least 81 percent of the time.",
        "Appendix C turns this into a recipe. To get n correct bits with failure probability at most ε, use m = n + ⌈log₂(1/(2ε) + ½)⌉ control qubits and keep only the top n bits. For ε = 0.1 that is 3 extra qubits, for ε = 0.01 it is 6, for ε = 0.001 it is 9 and for ε = 10⁻⁶ it is 19. As a check for this page, with n = 3 and the phase stepped through 401 values in one 1/8-wide interval, the worst-case chance of an estimate within 1/16 of the phase came out at 0.950 with 3 extra qubits (target 0.9) and 0.994 with 6 (target 0.99), so the recipe meets its promise with room to spare in this test.",
      ],
    },
    {
      heading: "Worked example: the order of 2 modulo 39 as an eigenvalue problem",
      body: [
        "The site’s phase estimation lessons use phases such as 1/3 and 3/8 and order finding for N = 15 and N = 21. This example uses N = 39 = 3 × 13 and base a = 2, which are not used elsewhere on the site, to follow Section 6 of the paper step by step, including its key trick of starting from |1⟩.",
        "Step 1, the order. The powers of 2 modulo 39 are 1, 2, 4, 8, 16, 32, 25, 11, 22, 5, 10, 20 and then 1 again, so the order is r = 12. Since 39 < 64, the work register needs n = 6 qubits, and the paper’s choice of 2n bits of precision means m = 12 control qubits, or 2^12 = 4,096 outcomes.",
        "Step 2, the eigenvectors. Let U multiply a work-register value by 2 modulo 39. For each k from 0 to 11, the state |ψ_k⟩ = (1/√12) Σ_j e^(−2πijk/12) |2^j mod 39⟩ satisfies U|ψ_k⟩ = e^(2πik/12)|ψ_k⟩. A NumPy check for this page confirms all twelve eigenvalue equations. Preparing any one |ψ_k⟩ would require knowing r already, which is the difficulty the paper points out.",
        "Step 3, the trick. Adding the twelve eigenvectors and dividing by √12 gives exactly |1⟩, because every phase sum cancels except on the value 2⁰ mod 39 = 1. So |1⟩ is an equal superposition of all eigenvectors. Phase estimation acts on each eigenvector separately, and the authors argue that measuring the work register in the eigenbasis at the end would not change the statistics of the control register. The output is therefore distributed as if k had been chosen uniformly from 0 to 11 and phase estimation run on |ψ_k⟩.",
        "Step 4, the peaks. For each k the ideal outcome is y = 4,096·k/12 = 341.33·k. When k is a multiple of 3, k/12 is a two-bit fraction and the outcome is certain; for every other k the nearest integer is a third of a step away, and the best outcome has probability 0.684 given that k. The table lists all twelve.",
      ],
      table: {
        caption: "Order finding for a = 2, N = 39 with 12 control qubits. Each eigenphase k/12 occurs with probability 1/12. Computed for this page with NumPy; the full circuit and the eigenvector-mixture model agree to 2 × 10⁻¹⁴.",
        headers: ["k", "Ideal y = 4096k/12", "Most likely y", "P(that y | k)", "P(y within ±1 | k)", "Continued fraction of y/4096"],
        rows: [
          ["0", "0", "0", "1.000", "1.000", "0"],
          ["1", "341.33", "341", "0.684", "0.898", "1/12"],
          ["2", "682.67", "683", "0.684", "0.898", "1/6"],
          ["3", "1024", "1024", "1.000", "1.000", "1/4"],
          ["4", "1365.33", "1365", "0.684", "0.898", "1/3"],
          ["5", "1706.67", "1707", "0.684", "0.898", "5/12"],
          ["6", "2048", "2048", "1.000", "1.000", "1/2"],
          ["7", "2389.33", "2389", "0.684", "0.898", "7/12"],
          ["8", "2730.67", "2731", "0.684", "0.898", "2/3"],
          ["9", "3072", "3072", "1.000", "1.000", "3/4"],
          ["10", "3413.33", "3413", "0.684", "0.898", "5/6"],
          ["11", "3754.67", "3755", "0.684", "0.898", "11/12"],
        ],
      },
      after: [
        "Step 5, reading r. The continued-fraction column uses the best fraction with denominator at most 39. Only k = 1, 5, 7 and 11, the numerators coprime to 12, show the denominator 12 itself. Summed over every outcome of the full circuit, one run returns denominator 12 directly with probability 0.324, slightly under the ideal 4/12 = 0.333 because of the spread around non-dyadic peaks. The other runs return divisors of 12: denominator 3 or 4 or 6 about one time in six each, and 1 or 2 about one time in twelve each. About 1.3 percent of runs land far enough from a peak to give a denominator that does not divide 12, such as 29 or 37; checking whether 2 raised to that power is 1 modulo 39 rejects them.",
        "Step 6, two runs. The paper’s fix is to run twice and take the least common multiple of the two denominators. For an ideal uniform k this gives 12 whenever the two numerators and 12 share no common factor, which is 96 of the 144 pairs, or 0.667. With the real 12-qubit output distribution the probability computed for this page is 0.644. Both sit above the paper’s general bound of 0.54, which comes from 1 − Σ 1/p² over all primes p; summing over primes below two million gives 1 − 0.45225 = 0.548.",
        "Step 7, the factors. With r = 12 even, 2^6 mod 39 = 25, and gcd(25 − 1, 39) = 3 while gcd(25 + 1, 39) = 13, so 39 = 3 × 13. This final classical step is Shor’s and is not specific to this paper; it is included to show that the eigenvalue picture leads to the same answer.",
      ],
    },
    {
      heading: "Checking the eigenvector-mixture argument in code",
      body: [
        "The step that makes the paper’s derivation of Shor’s algorithm work is the claim in Step 3 above: running the circuit on |1⟩ gives the same output statistics as a random eigenvector. The listing builds the full state after the controlled powers, which is Σ_x |x⟩|2^x mod 39⟩, applies the inverse Fourier transform to the control register, and compares the result with the average of twelve single-eigenvector runs. NumPy’s fft uses the sign e^(−2πixy/M), which is the inverse quantum Fourier transform up to normalisation.",
      ],
      code: {
        caption: "Run on 29 December 2026 with Python 3.13 and NumPy 2.5.3. Output: order r = 12; max |P_full − P_mix| = 4.9e-14; top outcomes y: [0, 1024, 2048, 2731, 3072]; P(y = 341) = 0.057, P(y = 1024) = 0.0833.",
        lines: [
          "import numpy as np",
          "a, N, m = 2, 39, 12            # base, modulus, control qubits (2n with n = 6)",
          "M = 2**m",
          "r = next(k for k in range(1, N) if pow(a, k, N) == 1)",
          "state = np.zeros((M, 64), complex)   # control x, work register value",
          "for x in range(M):",
          "    state[x, pow(a, x, N)] = 1 / np.sqrt(M)",
          "P_full = (np.abs(np.fft.fft(state, axis=0) / np.sqrt(M))**2).sum(axis=1)",
          "x = np.arange(M)",
          "P_mix = np.zeros(M)",
          "for k in range(r):",
          "    amp = np.exp(2j * np.pi * x * k / r)   # pattern kicked back by |psi_k>",
          "    P_mix += np.abs(np.fft.fft(amp) / M)**2 / r",
          "print(\"order r =\", r)",
          "print(\"max |P_full - P_mix| =\", f\"{np.max(np.abs(P_full - P_mix)):.1e}\")",
          "top = np.argsort(P_full)[::-1][:5]",
          "print(\"top outcomes y:\", sorted(top.tolist()))",
          "print(\"P(y = 341) =\", round(P_full[341], 4), \" P(y = 1024) =\", round(P_full[1024], 4))",
        ],
      },
      after: [
        "The four certain peaks at 0, 1,024, 2,048 and 3,072 each carry 1/12 ≈ 0.0833 of the probability. The outcome 341, the best reading for k = 1, carries 0.684/12 ≈ 0.057, and 2,731 is the most likely of the non-dyadic outcomes only by rounding. The agreement to 5 × 10⁻¹⁴ is numerical noise, which is what the paper’s argument predicts.",
      ],
    },
    {
      heading: "Section 7 and the appendices: imprinting phases, RSA without factoring, Grover as repeated interference",
      body: [
        "Section 7 asks the reverse question: given a phase pattern you want, how do you make the oracle that kicks it back? The paper’s device is modular addition. On m qubits the state |Ψ⟩ = Σ_y e^(−2πiy/2^m)|y⟩ is an eigenvector of “add a modulo 2^m” with eigenvalue e^(2πia/2^m). A check for this page with m = 3 confirms the eigenvalue e^(2πi/8) ≈ 0.707 + 0.707i for a = 1 and e^(2πi·5/8) ≈ −0.707 − 0.707i for a = 5. So any reversible circuit that adds f(x) into that register, controlled by |x⟩, imprints the pattern e^(2πif(x)/2^m). As an illustration chosen for this page, with f(x) = 3x mod 8 on three control qubits the imprinted pattern is e^(2πi·3x/8), and an inverse Fourier transform sends it to |3⟩ with probability 1.",
        "Appendix A notes that order finding alone breaks RSA encryption. If C = P^e mod N and e is coprime to φ(N), then P and C have the same order modulo N, so finding the order of C and inverting e modulo that order recovers P without factoring N. A small instance chosen for this page: N = 33, e = 3, P = 7 gives C = 343 mod 33 = 13. The order of 13 modulo 33 is 10, the inverse of 3 modulo 10 is 7, and 13^7 mod 33 = 7, which is P.",
        "Appendix B draws Grover’s search in the same style, as a Fourier transform, an oracle that flips a phase and another Fourier transform, repeated. The paper states the count as O(2^(n/2)) evaluations, about 2^(n/2) repetitions for a success probability above one half, against 2^(n−1) classical evaluations for a 50 percent chance. The appendix is descriptive; it does not derive Grover’s speedup from phase estimation. The combination of Grover iterations with phase estimation, amplitude estimation, is a later development covered in the site’s amplitude estimation lesson.",
      ],
    },
    {
      heading: "What the paper is often credited with, and what it actually says",
      body: [
        "Because the paper became a standard citation for several textbook circuits, it is often credited with more, or different, things than it claims. The list compares common statements with the text.",
      ],
      bullets: [
        "“It invented phase estimation.” The paper says its phase estimation scenario is motivated by Kitaev’s 1995 method and cites related work on optimal phase measurement. What it adds is the presentation with controlled-U^(2^j) and an inverse Fourier transform, the 4/π² bound and the amplification appendix.",
        "“It made Deutsch–Jozsa exact.” The paper describes the original Deutsch–Jozsa network as already certain, using two f-controlled-NOT operations. Its improvement is one call. For one-bit Deutsch’s problem the improvement is certainty, since the 1985 version was inconclusive half the time.",
        "“It discovered the |0⟩ − |1⟩ trick alone.” The paper itself credits Alain Tapp with a similar algorithm found independently, and Chuang and co-workers in 1998 cite both.",
        "“Shor’s algorithm is phase estimation with a different circuit.” The paper says the opposite: derived through eigenvalues, the order-finding network is identical to Shor’s, which was found by a different method.",
        "“4/π² is the success probability.” It is a lower bound for the single best estimate in the worst case. For exact binary phases the answer is certain, and within one unit of the last digit the worst case is about 0.81.",
        "“All quantum algorithms are phase estimation.” The paper lists specific algorithms that fit the pattern. It does not claim that every quantum algorithm does, and its Grover appendix is a different kind of interference.",
      ],
    },
    {
      heading: "How the framing travelled after 1998",
      body: [
        "The table collects follow-ups that were opened for this page. It is a selection, not a complete list, and the experimental numbers are the authors’ reported values.",
      ],
      table: {
        caption: "Selected follow-ups to Cleve, Ekert, Macchiavello and Mosca (1998), each opened 29 December 2026.",
        headers: ["Year", "Authors", "What was done", "Link to this paper"],
        rows: [
          ["1998 (preprint January)", "Jones and Mosca", "Deutsch’s problem on a two-qubit NMR computer: two ¹H spins in partially deuterated cytosine, 500 MHz; constant and balanced functions distinguished by absorption versus emission of spin I", "Cites the paper for the |0⟩ − |1⟩ derivation; 90° pulses stand in for Hadamards"],
          ["1998 (preprint January)", "Chuang, Vandersypen, Zhou, Leung, Lloyd", "Deutsch–Jozsa for one input bit on ¹³C-labelled chloroform; relative error 8 to 12 percent on the output density matrix", "Uses the one-call version, crediting Cleve et al. and Tapp"],
          ["2022 (preprint 2021)", "Lin and Tong", "Ground-state energy estimation for early fault-tolerant machines with one ancilla qubit and no inverse Fourier transform, keeping Heisenberg-limited precision", "Kickback on one control qubit, with the Fourier step replaced by classical post-processing"],
          ["2023 (revised 2025)", "Dalzell and co-authors", "Survey of end-to-end costs of quantum algorithms, with a chapter on quantum phase estimation and its use for Fermi–Hubbard energy eigenvalues", "Phase estimation treated as a primitive in its own right"],
          ["2016 (preprint 2015)", "Montanaro", "Survey of quantum algorithms; Shor’s algorithm explained via the hidden subgroup problem", "Shows the competing group-theory framing of the same circuits"],
        ],
      },
      after: [
        "Two threads are visible. The experiments of 1998 took the paper’s smallest circuit and ran it within months, partly because one call to the function and a certain answer suit a two-spin molecule well. The theoretical thread took the phase estimation scenario and kept reducing what it needs: first the Fourier transform done semiclassically, as Griffiths and Niu had already shown possible in 1995, then single-ancilla schemes such as Lin and Tong’s.",
      ],
    },
    {
      heading: "Questions the unifying view leaves open",
      body: [
        "The paper ends by suggesting that eigenvalue estimation could guide the design of new algorithms. That suggestion is a hope, not a result, and the paper gives no new problem solved this way. Whether a given hard problem can be recast as estimating the eigenvalue of an efficiently implementable unitary is still the question to ask of any proposed speedup, and for many problems the answer is unknown.",
        "A second open question is practical. The paper assumes controlled-U^(2^j) is available for every j, but the cost of those powers dominates real resource estimates, and for a generic unitary no shortcut is known that makes U^(2^j) cheaper than 2^j copies of U. The phase estimation trick is efficient only when the powers can be made cheaply, as with modular exponentiation. Finding other families of unitaries with cheap powers is the same search for structure that the paper’s framing makes visible but does not settle.",
      ],
    },
  ],
  refs: [
    {
      title: "Quantum Algorithms Revisited (Cleve, Ekert, Macchiavello, Mosca)",
      url: "https://arxiv.org/abs/quant-ph/9708016",
      publisher: "arXiv (published in Proceedings of the Royal Society A 454, 339–354, 1998)",
      note: "Opened 29 December 2026. Checked the title, the four authors, the submission date of 8 August 1997, the abstract and the DOI 10.1098/rspa.1998.0164. The full text at arxiv.org/pdf/quant-ph/9708016 was also opened that day: checked the affiliations, the section list, the Mach–Zehnder probabilities ½(1 ± cos φ), Eq. 1.2 and the phrase “kernel of quantum algorithms”, the one-query Deutsch algorithm and the credit to Tapp, the 2^(n−1) + 1 and two-call counts for Deutsch–Jozsa, the Bernstein–Vazirani and affine multi-output cases and the credit to Høyer, the product form of the Fourier transform, the 4/π² bound and m controlled-U^(2^j) plus O(m²) gates, the eigenvector-mixture argument and the 0.54 bound in Section 6, the statement that the network is identical to Shor’s, Section 7, and Appendices A to C including the extra-bits formula.",
    },
    {
      title: "Quantum algorithms revisited (Oxford University Research Archive record)",
      url: "https://ora.ox.ac.uk/objects/uuid:398d4202-0ed4-4cde-a218-2aa546b7f0d1",
      publisher: "University of Oxford, ORA",
      note: "Opened 29 December 2026. Checked the journal (Proceedings of the Royal Society A), volume 454, issue 1969, pages 339–354 and the publication date of 8 January 1998.",
    },
    {
      title: "Quantum measurements and the Abelian Stabilizer Problem (Kitaev)",
      url: "https://arxiv.org/abs/quant-ph/9511026",
      publisher: "arXiv",
      note: "Opened 29 December 2026. Checked the submission date of 20 November 1995 and the abstract: a polynomial-time algorithm for the abelian stabiliser problem, including factoring and discrete logarithms, built on a procedure for measuring an eigenvalue of a unitary operator.",
    },
    {
      title: "Polynomial-Time Algorithms for Prime Factorization and Discrete Logarithms on a Quantum Computer (Shor)",
      url: "https://arxiv.org/abs/quant-ph/9508027",
      publisher: "arXiv (published in SIAM Journal on Computing, DOI 10.1137/S0097539795293172)",
      note: "Opened 29 December 2026. Checked the submission date of 31 August 1995, the revision of 29 January 1996, the DOI and the abstract on polynomial-time factoring and discrete logarithms.",
    },
    {
      title: "Semiclassical Fourier Transform for Quantum Computation (Griffiths, Niu)",
      url: "https://arxiv.org/abs/quant-ph/9511007",
      publisher: "arXiv (published in Physical Review Letters 76, 3228, 1996)",
      note: "Opened 29 December 2026. Checked the submission date of 7 November 1995, the DOI 10.1103/PhysRevLett.76.3228 and the abstract: the Fourier transform in Shor’s algorithms can be done by measuring one qubit at a time, with classical signals choosing one-qubit gates on the next.",
    },
    {
      title: "Implementation of a Quantum Algorithm to Solve Deutsch’s Problem on a Nuclear Magnetic Resonance Quantum Computer (Jones, Mosca)",
      url: "https://arxiv.org/abs/quant-ph/9801027",
      publisher: "arXiv (DOI 10.1063/1.476739)",
      note: "Opened 29 December 2026. Checked the submission date of 14 January 1998 and the abstract. The full text at arxiv.org/pdf/quant-ph/9801027 was also opened: checked the two-qubit system of two ¹H spins in partially deuterated cytosine, the 500 MHz operating frequency, the citation of Cleve et al. for the |0⟩ − |1⟩ derivation, the 90° pulses used in place of Hadamards and the absorption or emission readout of spin I.",
    },
    {
      title: "Experimental realization of a quantum algorithm (Chuang, Vandersypen, Zhou, Leung, Lloyd)",
      url: "https://arxiv.org/abs/quant-ph/9801037",
      publisher: "arXiv (DOI 10.1038/30181)",
      note: "Opened 29 December 2026. Checked the submission date of 19 January 1998 and the abstract. The full text at arxiv.org/pdf/quant-ph/9801037 was also opened: checked the two qubits (¹H and ¹³C in labelled chloroform), the one-input-bit Deutsch–Jozsa problem, the citation of Cleve et al. and Tapp for the one-call version, and the relative error of 8 to 12 percent on the output density matrix.",
    },
    {
      title: "Heisenberg-limited ground state energy estimation for early fault-tolerant quantum computers (Lin, Tong)",
      url: "https://arxiv.org/abs/2102.11340",
      publisher: "arXiv (published in PRX Quantum 3, 010318, 2022)",
      note: "Opened 29 December 2026. Checked the submission date of 22 February 2021, the DOI 10.1103/PRXQuantum.3.010318 and the abstract: one ancilla qubit, no inverse quantum Fourier transform, classical post-processing, Heisenberg-limited precision.",
    },
    {
      title: "Quantum algorithms: A survey of applications and end-to-end complexities (Dalzell and co-authors)",
      url: "https://arxiv.org/abs/2310.03011",
      publisher: "arXiv (DOI 10.1017/9781009639651)",
      note: "Opened 29 December 2026. Checked the authors, the submission date of 4 October 2023 and the 2025 revision, and the abstract. The full text at arxiv.org/pdf/2310.03011 was also opened in part: checked the table-of-contents entry for Chapter 13, Quantum phase estimation, and the statement in Section 1.1 that phase estimation can measure energy eigenvalues of the Fermi–Hubbard Hamiltonian.",
    },
    {
      title: "Quantum algorithms: an overview (Montanaro)",
      url: "https://arxiv.org/abs/1511.04206",
      publisher: "arXiv (DOI 10.1038/npjqi.2015.23)",
      note: "Opened 29 December 2026. Checked the abstract and the DOI. The full text at arxiv.org/pdf/1511.04206 was also opened: checked that Shor’s algorithm is explained via the hidden subgroup problem in Section 2 and that phase estimation is mentioned only in Section 7, on high-precision measurement.",
    },
  ],
};
