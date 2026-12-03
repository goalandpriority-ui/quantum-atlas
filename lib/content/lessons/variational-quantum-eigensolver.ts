import type { Lesson } from "../lessonTypes";
import { p, h3, ul, ol, math, example, callout, diagram, table, check } from "../lessonBuild";

export const vqeLesson: Lesson = {
  slug: "variational-quantum-eigensolver",
  level: 5,
  levelTitle: "Advanced Topics",
  title: "The Variational Quantum Eigensolver (VQE): Finding Lowest Energies on Noisy Machines",
  seoTitle: "Variational Quantum Eigensolver (VQE) Explained: Ansatz, Energy, Gradients, Measurement Cost, Barren Plateaus and Qiskit Outline",
  description:
    "A full lesson on VQE: the variational principle, building an ansatz, estimating energy from measurements, optimising with gradient descent and the parameter-shift rule, how many shots you need, why barren plateaus hurt, and a Qiskit outline, with every number computed in a simulation.",
  intro: [
    "The previous lesson showed quantum phase estimation, which can read out an energy precisely but needs long, deep circuits. Today’s machines cannot run such circuits. The variational quantum eigensolver, or VQE, is the compromise proposed for the noisy era: use a short quantum circuit with adjustable knobs, measure an energy, and let an ordinary computer tune the knobs until the energy is as low as it can get.",
    "VQE is the best-known example of a hybrid quantum-classical algorithm. The quantum computer does the one thing it is good at, preparing and measuring states that are hard to store classically. The classical computer does everything else. That division of labour is why the idea spread so quickly after the first experiment on a photonic chip in 2013.",
    "In this lesson we build VQE on a one-qubit example you can verify by hand, then scale to a two-qubit toy problem, and then look at the practical headaches: how many measurements you need, how to compute gradients on hardware, and why large circuits can become impossible to train. All numbers come from my own NumPy simulation, and the Qiskit outline is not executed.",
    "One thing to be clear about early: VQE has not been shown to beat classical methods on a useful problem. It is an active research idea and a good way to learn how near-term quantum algorithms are structured. I will say where the evidence is thin.",
  ],
  youWillLearn: [
    "The variational principle, and why a lower measured energy is always progress.",
    "What an ansatz is and how a parameterised circuit defines one.",
    "How to turn a Hamiltonian into measurable pieces and estimate its energy from shots.",
    "How gradient descent and the parameter-shift rule optimise the circuit.",
    "How many shots you need for a target precision, with real numbers.",
    "What barren plateaus are, with a simulation showing the effect.",
    "How the whole loop looks in Qiskit.",
  ],
  prerequisites: [
    { slug: "quantum-phase-estimation", title: "Quantum Phase Estimation" },
    { slug: "quantum-gates", title: "Quantum Gates" },
  ],
  next: [
    { slug: "qaoa-quantum-approximate-optimization", title: "QAOA: The Quantum Approximate Optimization Algorithm" },
    { slug: "quantum-chemistry-introduction", title: "Quantum Chemistry: An Introduction" },
    { slug: "quantum-machine-learning-introduction", title: "Quantum Machine Learning: An Introduction" },
  ],
  checkedOn: "December 2, 2026",
  refsNote:
    "I opened the arXiv pages for Peruzzo et al. 2013 (the first VQE experiment), McClean et al. 2018 (barren plateaus), Cerezo et al. 2020 (the review of variational quantum algorithms) and Preskill 2018 (the NISQ era). Statements I attribute to a paper are limited to what the abstract says. The parameter-shift rule and the measurement-grouping idea are standard techniques that I verified numerically rather than from a source opened here. Qiskit was not installed, so the code is not run. Every number in the tables comes from my own simulation.",
  sections: [
    {
      id: "idea",
      heading: "The idea in one page",
      blocks: [
        p("Every quantum system has an energy operator called the Hamiltonian, written H. It is a matrix. Its eigenvalues are the allowed energies, and the smallest one is the ground-state energy. For a molecule, the ground-state energy decides how stable it is and which reactions are possible, so finding it is one of the central goals of quantum chemistry."),
        p("The variational principle is a fact from quantum mechanics that makes VQE work. For any state |ψ⟩ whatsoever, the average energy ⟨ψ|H|ψ⟩ is at least the ground-state energy. You can never get below the true minimum by guessing. So if you try many states and keep the one with the lowest measured energy, you are always getting closer from above."),
        math([
          "E(θ)  =  ⟨ψ(θ)| H |ψ(θ)⟩   ≥   E₀  (the ground-state energy)",
        ], "The variational principle. Whatever parameters θ you choose, the energy you measure cannot fall below the true ground-state energy E₀."),
        p("VQE turns this into a loop:"),
        ol(
          "A classical computer picks parameters θ.",
          "The quantum computer runs a short circuit with those parameters, producing a state |ψ(θ)⟩, and measures it many times to estimate E(θ).",
          "The classical computer reads the estimate and picks better parameters, using an optimiser.",
          "Repeat until the energy stops improving."
        ),
        p("The circuit with adjustable parameters is called the ansatz, a German word meaning an educated starting guess. The quality of the answer depends on how well the ansatz can represent the true ground state. A poor ansatz gives a poor answer no matter how good the optimiser is."),
        p("Peruzzo and colleagues reported the first demonstration in 2013. The abstract I opened says that their approach uses a quantum processor to prepare and measure states, uses a classical computer to optimise, needs much less coherent evolution than quantum phase estimation, and that they implemented it on a photonic processor to compute the ground-state energy of the molecule He-H⁺ to chemical accuracy. I use that as the historical anchor and do not claim more than the abstract states."),
        callout("Why lower is always progress", "Because of the variational principle, a measured energy that goes down is always a step in the right direction, even if the state is wrong in other ways. You cannot overshoot below the true answer, except by statistical noise in the measurement, which we examine later."),
      ],
    },
    {
      id: "one-qubit",
      heading: "A one-qubit VQE you can check by hand",
      blocks: [
        p("Take the Hamiltonian H = Z + 0.5·X. In matrix form, Z and X are the Pauli matrices. This H has two eigenvalues, ±√(1 + 0.25) = ±1.118034, so the ground-state energy is −1.118034. We pretend we do not know this and let VQE find it."),
        p("Choose the simplest ansatz: start from |0⟩ and apply a rotation about the Y axis by angle θ. The state is cos(θ/2)|0⟩ + sin(θ/2)|1⟩. Its average energy works out to a clean formula:"),
        math([
          "E(θ)  =  cos θ  +  0.5 · sin θ",
        ], "Energy of the state Ry(θ)|0⟩ for H = Z + 0.5·X. The term cos θ comes from Z and 0.5·sin θ comes from X."),
        p("We can check a few values by hand or with a calculator. E(0) = 1.0. E(1) = 0.96104. E(2) = 0.0385. E(3) = −0.91943. The energy falls as θ moves toward π, and the exact minimum is at θ* = π + arctan(0.5) = 3.6052, where E = −1.118034, matching the eigenvalue."),
        h3("Gradient descent, step by step"),
        p("To let a computer do the tuning, we use gradient descent: move θ a little against the slope of E. With a step size of 0.4 and starting at θ = 0, I got:"),
        table(
          ["Iteration", "θ", "E(θ)", "Gradient"],
          [
            ["0", "0.0", "1.0", "0.5"],
            ["1", "−0.2", "0.88073", "0.6887"],
            ["2", "−0.4755", "0.66019", "0.9023"],
            ["3", "−0.8364", "0.29902", "1.0773"],
            ["4", "−1.2673", "−0.17832", "1.1037"],
            ["5", "−1.7088", "−0.63282", "0.9217"],
            ["6", "−2.0775", "−0.92247", "0.6317"],
            ["7", "−2.3302", "−1.0511", "0.381"],
            ["8", "−2.4826", "−1.09677", "0.217"],
            ["9", "−2.5694", "−1.11145", "0.1211"],
            ["10", "−2.6178", "−1.11602", "0.0672"],
            ["11", "−2.6447", "−1.11742", "0.0372"],
            ["12", "−2.6596", "−1.11785", "—"],
          ],
          "Gradient descent on the one-qubit problem with step size 0.4, starting at θ = 0. The gradient shown is the slope at the θ on the same row. The energy drops from 1.0 to −1.11785, close to the exact −1.118034."),
        p("The final angle −2.6596 is not the same number as 3.6052, but the two differ by exactly 2π (3.6052 − 6.2832 = −2.678, near −2.66), so they describe the same rotation. This is a good reminder that angles wrap around, and the optimiser can land at any equivalent value."),
        h3("Computing the gradient on hardware"),
        p("On a real device you cannot differentiate the circuit symbolically, but for rotation gates there is a neat trick called the parameter-shift rule. The slope is obtained from two extra energy measurements at shifted angles:"),
        math([
          "dE/dθ  =  [ E(θ + π/2)  −  E(θ − π/2) ] / 2",
        ], "The parameter-shift rule for a gate of the form e^(−iθP/2), where P is a Pauli operator. It gives the exact slope, not an approximation."),
        p("I checked it numerically on this problem. At θ = 0.3 the rule gave 0.182148, at θ = 1.0 it gave −0.57132, and at θ = 2.5 it gave −0.999044. These match the analytic derivative −sin θ + 0.5 cos θ in all three cases. The price is that every gradient component costs two extra circuit evaluations, so a circuit with 100 parameters needs about 200 evaluations per gradient step."),
      ],
    },
    {
      id: "two-qubit",
      heading: "A two-qubit toy problem",
      blocks: [
        p("To see something closer to real chemistry, I built a two-qubit Hamiltonian from five Pauli terms: ZI with coefficient −0.4, IZ with 0.2, ZZ with 0.5, XX with 0.3 and YY with 0.3. These coefficients are my own invention for teaching. They are not the constants of any real molecule such as hydrogen, and I want to be clear about that, since real values must be taken from a chemistry package."),
        p("The four exact energies, from diagonalising the 4×4 matrix, are −1.34853, 0.3, 0.34853 and 0.7. The target for VQE is therefore −1.34853."),
        h3("The ansatz"),
        p("The ansatz uses four parameters: Ry(θ₀) on qubit 0, Ry(θ₁) on qubit 1, a CNOT from qubit 0 to qubit 1, then Ry(θ₂) on qubit 0 and Ry(θ₃) on qubit 1. The CNOT makes the state entangled, which a product of single-qubit rotations alone cannot do. This matters because many interesting ground states are entangled."),
        math([
          "q0: ──Ry(θ₀)──●──Ry(θ₂)──  measure",
          "              │",
          "q1: ──Ry(θ₁)──⊕──Ry(θ₃)──  measure",
        ], "The two-qubit ansatz: single-qubit Y rotations, one CNOT, then more Y rotations."),
        h3("Optimising it"),
        p("I ran the derivative-free optimiser COBYLA from six random starting points. All six reached −1.348528, an error of about 1.2×10⁻¹⁰, using between 48 and 75 energy evaluations. A gradient-descent run using the parameter-shift rule with step size 0.15 reached −1.348528 as well. Sampling its energy every sixth step over 60 steps gave about −0.1415, −1.2699, −1.3432, −1.3476, −1.3483, −1.3485, and finally −1.348528."),
        p("Two things to keep in mind. First, this was an ideal simulation with no shot noise and no hardware noise. Second, the problem has only two qubits, so a classical computer solves it instantly. The toy shows the mechanics, not any advantage."),
      ],
    },
    {
      id: "measuring",
      heading: "Measuring the energy: groups, shots and error bars",
      blocks: [
        p("A quantum computer measures qubits in one chosen basis at a time, normally the Z basis. The Hamiltonian is a sum of Pauli terms, and not all of them can be read from the same measurement. To estimate the energy you split the terms into groups that can be measured together, run the circuit many times for each group, and add up the averages."),
        p("For our two-qubit toy there are three groups. The terms ZI, IZ and ZZ can all be read from ordinary Z-basis measurements. The XX term needs a rotation that turns X into Z before measuring, and the YY term needs a different rotation. So each energy estimate needs three separate sets of shots."),
        math([
          "E  =  −0.4⟨ZI⟩ + 0.2⟨IZ⟩ + 0.5⟨ZZ⟩   (group 1: Z basis)",
          "     + 0.3⟨XX⟩                        (group 2: rotate to X basis)",
          "     + 0.3⟨YY⟩                        (group 3: rotate to Y basis)",
        ], "The five Pauli terms of the toy Hamiltonian split into three measurement groups."),
        p("Each shot gives a random result, so the estimate of each group has a statistical error that falls as 1/√S, where S is the number of shots. At the optimal state I computed the variance contribution of each group: 0.18 for the Z-basis group, 0.045 for XX and 0.045 for YY, for a total of 0.27. With S shots for each group, the standard error of the energy is √(0.27/S)."),
        table(
          ["Shots per group S", "Total shots (3 groups)", "Standard error of E"],
          [
            ["100", "300", "0.052"],
            ["1,000", "3,000", "0.0164"],
            ["10,000", "30,000", "0.0052"],
            ["100,000", "300,000", "0.00164"],
            ["1,000,000", "3,000,000", "0.00052"],
          ],
          "Standard error of the energy estimate for the toy problem, using the group variances above. Every factor of 100 in shots buys only a factor of 10 in precision."
        ),
        h3("What chemical accuracy demands"),
        p("Chemists often use chemical accuracy as the target: an error of 1 kcal/mol, which equals 1.5936 millihartree (mHa). To reach a standard error of 1.59 mHa on this toy problem needs about 106,318 shots per group, or about 318,955 shots in total, for a single energy estimate. And an optimiser needs many energy estimates. The toy’s coefficients are not in real chemical units, so this number only shows the scaling. For real molecules the Hamiltonian has thousands or millions of terms, and the shot counts grow enormously."),
        callout("Noise can fool the optimiser", "Because each energy estimate is noisy, the measured value can dip below the true ground-state energy by pure chance. The variational principle holds for the exact energy, not for a noisy estimate. A good VQE run reports error bars and checks the final energy with extra shots."),
        h3("Why classical simulation stops being an option"),
        p("For small systems we can check VQE on a classical computer by storing the full state vector. The memory needed for n qubits at 16 bytes per amplitude grows as 2ⁿ:"),
        table(
          ["Qubits", "Memory for the state vector"],
          [
            ["20", "0.0168 GB"],
            ["30", "17.2 GB"],
            ["40", "17,592 GB"],
            ["50", "18,014,399 GB"],
          ],
          "State-vector memory at 16 bytes per amplitude. Around 30 qubits an ordinary computer is stretched; at 50 qubits brute-force storage is out of reach."
        ),
        p("This table shows why quantum hardware is interesting at all, but it does not prove VQE wins. Classical chemists have clever methods that do not store the full state vector, and they can handle many systems well beyond 50 qubits’ worth of orbitals. Whether VQE will beat them on a useful problem is an open question."),
      ],
    },
    {
      id: "barren",
      heading: "Barren plateaus: when training becomes impossible",
      blocks: [
        p("A serious obstacle to VQE is that for some circuits the energy landscape becomes almost completely flat. The slope is near zero in nearly every direction, so the optimiser has nothing to follow. McClean, Boixo, Smelyanskiy, Babbush and Neven studied this in 2018. The abstract I opened says that for a broad class of parameterised circuits, the probability that a gradient is non-zero by more than a given amount decays exponentially with the number of qubits. They call the effect a barren plateau."),
        p("I tried to see the effect myself. I built random circuits of single-qubit rotations (Rx, Ry, Rz chosen at random) followed by a chain of CZ gates, repeated for L layers. I then measured the variance of the gradient with respect to the first parameter across 150 random samples per cell. With 150 samples, each variance has an uncertainty of roughly ±12%, so treat the digits as approximate."),
        p("I compared two kinds of cost function. A global cost measures the parity Z⊗Z⊗…⊗Z across all qubits. A local cost measures only qubit 0."),
        table(
          ["Cost", "Layers L", "n = 2", "n = 4", "n = 6", "n = 8", "n = 10"],
          [
            ["global", "2", "0.0853", "0.0488", "0.0108", "0.00306", "0.00112"],
            ["global", "10", "0.105", "0.0224", "0.00383", "0.00117", "0.000285"],
            ["global", "40", "0.0872", "0.023", "0.00457", "0.00127", "—"],
            ["local", "2", "0.262", "0.238", "0.251", "0.3", "0.28"],
            ["local", "10", "0.103", "0.0973", "0.0692", "0.0676", "0.0609"],
            ["local", "40", "0.0916", "0.0275", "0.00838", "0.0105", "—"],
          ],
          "Variance of the gradient for the first parameter in my random-circuit experiment (150 samples per cell, so about ±12% each). A dash means I did not run that cell."
        ),
        p("Reading the table: for the global cost the variance falls by roughly half with each added qubit, regardless of depth. By n = 10 it is about a thousand times smaller than at n = 2. For the local cost with shallow circuits (L = 2) the variance stays flat near 0.25 to 0.3. But with deep local circuits (L = 40) it falls too, like the global case."),
        p("This is consistent with what the literature reports: the trouble depends on circuit depth, the choice of cost function and the starting point. The variational algorithms review by Cerezo and colleagues, whose abstract I opened, lists trainability, accuracy and efficiency as the key challenges for this whole family of methods. My small experiment supports the first of these, but it is a toy, not a proof."),
        callout("Practical lessons", "Prefer shallow circuits. Prefer cost functions built from local measurements. Do not start with fully random parameters on a deep circuit. These are common heuristics in the field; my experiment backs the first two but I did not test the third."),
      ],
    },
    {
      id: "entangling",
      heading: "Why the entangling gate matters: a measured comparison",
      blocks: [
        p("It is easy to say that the ansatz must be expressive enough. Here is a concrete case. I ran the same optimisation on the two-qubit toy problem with the CNOT removed, so the ansatz was just a product of single-qubit rotations, each qubit independent of the other. I used ten random starts with COBYLA and kept the best."),
        table(
          ["Ansatz", "Best energy found", "Exact ground energy", "Gap"],
          [
            ["Rotations only (no CNOT, product states)", "−1.1000", "−1.3485", "0.2485"],
            ["Rotations + CNOT + rotations (entangled)", "−1.3485", "−1.3485", "about 0"],
          ],
          "Same Hamiltonian and optimiser, with and without the entangling gate. The product ansatz cannot get below −1.1 for this Hamiltonian, however long you optimise."
        ),
        p("The gap of about 0.25 is not an optimiser failure. No product state can reach lower, because the true ground state of this Hamiltonian is entangled. The XX and YY terms reward correlations between the two qubits, and independent qubits cannot supply them. This is the first and most important rule of ansatz design: if the answer is entangled, the circuit must be able to entangle."),
        h3("The one-qubit energy landscape"),
        p("The one-qubit problem has a landscape you can print in one table. Here is E(θ) = cos θ + 0.5 sin θ at steps of 0.5 radians."),
        table(
          ["θ", "E(θ)", "θ", "E(θ)"],
          [
            ["0.0", "1.0", "3.5", "−1.1118"],
            ["0.5", "1.1173", "4.0", "−1.032"],
            ["1.0", "0.961", "4.5", "−0.6996"],
            ["1.5", "0.5695", "5.0", "−0.1958"],
            ["2.0", "0.0385", "5.5", "0.3559"],
            ["2.5", "−0.5019", "6.0", "0.8205"],
            ["3.0", "−0.9194", "—", "—"],
          ],
          "The energy landscape of the one-qubit problem. It is a smooth wave with one minimum near θ = 3.6 and one maximum near θ = 0.46 (value 1.118)."
        ),
        p("Notice that the starting point θ = 0 is not at the maximum. At θ = 0 the energy is 1.0 and the slope is +0.5, so gradient descent moves to negative θ first, which is why the table earlier went from 0.0 to −0.2. It travels the long way round the circle to reach the same minimum. A landscape on a circle always has two directions to a minimum, and the optimiser takes whichever the starting slope points to."),
      ],
    },
    {
      id: "noise-trap",
      heading: "A trap: the lowest of many noisy estimates",
      blocks: [
        p("There is a subtle way to fool yourself with VQE. Suppose you evaluate the energy at many parameter settings, each with a noisy estimate, and then report the lowest value you saw. Even if every estimate is unbiased, the lowest of many is biased downward, because you are selecting the luckiest draws."),
        p("I tested this on the one-qubit problem. I evaluated the energy on 25 evenly spaced angles around the circle, with S shots for each of the two measurement groups, repeated the whole scan 200 times, and recorded the lowest estimate from each scan. The exact answer is −1.118034."),
        table(
          ["Shots per group S", "Average of the lowest estimate", "Fraction of scans reporting below −1.118034"],
          [
            ["10", "−1.298", "0.89"],
            ["100", "−1.1468", "0.745"],
            ["1,000", "−1.1197", "0.51"],
            ["10,000", "−1.1158", "0.365"],
          ],
          "The lowest of 25 noisy estimates sits below the true ground-state energy in most scans when shots are few. This is a simulation of a one-qubit toy and shows the direction of the effect, not a universal size."),
        p("With only 10 shots per group, 89% of the scans reported an energy below the true minimum, which is physically impossible for the exact energy. At 10,000 shots the average sits slightly above the truth, because the estimates are tight enough that the selection effect is small compared with the gap between the grid and the true minimum, but 36.5% of scans still dipped below it."),
        callout("How to avoid fooling yourself", "When VQE finishes, take the final parameters and re-measure the energy with a fresh, large batch of shots. Report that number, not the lowest value seen during the search."),
      ],
    },
    {
      id: "choices",
      heading: "Choosing the pieces: ansatz, optimiser, and what the molecule becomes",
      blocks: [
        p("A real VQE project involves three design choices. I describe them at the level of what is commonly said in the field, and I flag that I verified none of these claims against an opened source beyond the abstracts listed in the references."),
        h3("The ansatz"),
        p("There are two broad families. A chemistry-inspired ansatz is built from the structure of the molecule and tends to be deep but physically motivated. A hardware-efficient ansatz uses whatever gates the device supports natively, in repeating layers, and tends to be shallower but less tied to the physics. The trade-off is that shallow, generic circuits are easier to run and more prone to the trainability problems described above, while physically motivated circuits may be deeper than current hardware can run."),
        h3("The optimiser"),
        p("Gradient-free methods like COBYLA are simple and worked well in my small examples. Gradient-based methods using the parameter-shift rule can converge in fewer steps but need many evaluations per step. With shot noise, optimisers that tolerate noisy evaluations are preferred. In my toy runs COBYLA needed 48 to 75 energy evaluations; I did not benchmark other optimisers fairly, so I will not rank them."),
        h3("From molecule to Hamiltonian"),
        p("To use VQE on a molecule, a chemistry package first computes the electron integrals for the chosen atoms and basis set, then a mapping converts the electronic Hamiltonian into a sum of Pauli terms on qubits. This lesson skipped that step on purpose and used a made-up Hamiltonian, since I did not run a chemistry package and will not invent constants for a real molecule. The next lessons on quantum chemistry take up the mapping at a conceptual level."),
        h3("One iteration, end to end"),
        ol(
          "The optimiser proposes parameters, for example θ = (0.5, 1.0, 0.3, 0.2).",
          "The program binds those numbers into the ansatz circuit. For this θ my simulation gives an exact energy of 0.3524.",
          "For each of the three measurement groups, the circuit is run S times, with the right basis rotation appended, and the counts are collected.",
          "The program computes each Pauli expectation from the counts, multiplies by the coefficients and adds them to get an energy estimate.",
          "The optimiser compares the estimate with earlier ones and proposes the next θ.",
        ),
        p("Each pass through this loop might take seconds on real hardware because of queueing and readout, and a run may need hundreds or thousands of passes. That wall-clock cost is a practical limit in its own right."),
      ],
    },
    {
      id: "qiskit",
      heading: "A Qiskit outline",
      blocks: [
        p("Below is the shape of a VQE program in Qiskit for the two-qubit toy problem. I could not run it, because Qiskit was not installed here, and Qiskit’s optimiser and estimator interfaces change between versions. Treat it as an outline to adapt after reading the current documentation."),
        math([
          "import numpy as np",
          "from scipy.optimize import minimize",
          "from qiskit import QuantumCircuit",
          "from qiskit.circuit import Parameter",
          "from qiskit.quantum_info import SparsePauliOp",
          "from qiskit.primitives import StatevectorEstimator",
          "",
          "H = SparsePauliOp.from_list([",
          "    (\"ZI\", -0.4), (\"IZ\", 0.2), (\"ZZ\", 0.5), (\"XX\", 0.3), (\"YY\", 0.3)])",
          "",
          "th = [Parameter(f\"t{i}\") for i in range(4)]",
          "ansatz = QuantumCircuit(2)",
          "ansatz.ry(th[0], 0); ansatz.ry(th[1], 1)",
          "ansatz.cx(0, 1)",
          "ansatz.ry(th[2], 0); ansatz.ry(th[3], 1)",
          "",
          "est = StatevectorEstimator()",
          "def energy(x):",
          "    job = est.run([(ansatz, H, x)])",
          "    return float(job.result()[0].data.evs)",
          "",
          "res = minimize(energy, np.random.uniform(0, 2*np.pi, 4), method=\"COBYLA\")",
          "print(res.fun)   # expected near -1.3485 for this toy H",
        ], "VQE outline. Not run here. In SparsePauliOp strings, the rightmost character acts on qubit 0, so check which qubit each of your coefficients applies to."),
        p("The ZI/IZ ordering matters. In Qiskit’s convention the string is read right to left, so “ZI” means Z on qubit 1 and identity on qubit 0. My simulation used the same convention. If you swap them, the Hamiltonian changes, and so does the answer."),
        p("The Estimator primitive hides the grouping and the basis rotations described earlier. On real hardware you would use the hardware Estimator, set a shot budget, and probably add error mitigation. I have not tested any of that here."),
      ],
    },
    {
      id: "limits",
      heading: "Honest limits of VQE",
      blocks: [
        ul(
          "The ansatz may not contain the ground state. A circuit that is too simple gives a biased answer, and you cannot tell how biased without knowing the truth.",
          "The optimisation is hard. The energy surface can have many local minima, and the noise makes gradient steps unreliable.",
          "Measurement cost is large. The shot counts for realistic Hamiltonians can be enormous, as the chemical-accuracy example hinted.",
          "Noise on current hardware biases the energy. Error mitigation helps but adds more cost.",
          "No demonstrated advantage over the best classical methods on a useful problem. Preskill’s 2018 NISQ paper, whose abstract I opened, describes near-term devices of roughly 50 to 100 qubits and says noise limits the circuit size. VQE is one candidate approach for that era, not a proven winner."
        ),
        p("None of this makes VQE worthless. It is a clean, teachable template for hybrid algorithms, and the techniques it uses (parameterised circuits, measurement grouping, parameter-shift gradients) appear all over the field, including the quantum machine learning lesson that follows."),
      ],
    },
    {
      id: "noisy-descent",
      heading: "Experiment: gradient descent with noisy gradients",
      blocks: [
        p("The earlier gradient-descent table used exact numbers. On a real device each energy is an estimate from a finite number of shots, so each gradient is noisy. To see what that does, I repeated the one-qubit problem H = Z + 0.5X with the ansatz Ry(θ)|0⟩. Each energy was estimated by simulated sampling: N shots to measure Z and N shots to measure X, at both shifted angles of the parameter-shift rule. I started at θ = 0.5, ran 40 steps with step size 0.5, and repeated the whole run 30 times for each N. The exact minimum is −1.118034. This is my own NumPy simulation."),
        table(
          ["Shots per measurement N", "Mean final energy", "Spread (std of 30 runs)", "Best run", "Worst run"],
          [
            ["10", "−1.1093", "0.0106", "−1.1180", "−1.0776"],
            ["100", "−1.1174", "0.0007", "−1.1180", "−1.1151"],
            ["1,000", "−1.1180", "0.0001", "−1.1180", "−1.1177"],
            ["10,000", "−1.1180", "0.0000", "−1.1180", "−1.1180"],
          ],
          "Final energy of noisy gradient descent on the one-qubit VQE problem, 30 runs per row. My own simulation. The starting angle 0.5 sits close to the top of the energy curve, where the gradient is small."),
        p("Two things stand out. First, even with only 10 shots per measurement, the optimiser ends within 0.01 of the minimum on average, because the problem is tiny and smooth. Second, the spread falls sharply with N: from 0.0106 to 0.0007 when N grows tenfold, which is faster than the square-root law because the landscape is flat at the minimum, so errors in θ cost energy only quadratically. A small error in the angle gives a much smaller error in the energy."),
        callout("The starting point matters", "The angle 0.5 is close to the maximum of E(θ), where the exact gradient is only −0.04. With noisy gradients, the first few steps can go either way. Runs with few shots sometimes wandered for several steps before descending. Starting away from a flat region, as the first table did at θ = 0, makes the early steps reliable."),
        p("Noise in the energy matters more for the final answer than noise in the path, because a result is judged by its last energy. The practical advice is to use few shots early, when the direction is clear, and more shots near the end, when small differences matter. I describe this as a common tactic and did not test an adaptive schedule here."),
      ],
    },
    {
      id: "cost-of-vqe",
      heading: "What a VQE run costs in circuit executions",
      blocks: [
        p("Put the pieces together and count circuit runs for a small problem. Suppose the Hamiltonian splits into g measurement groups, each estimated with N shots, and the optimiser takes S steps with the parameter-shift rule on k parameters. Each step needs two evaluations per parameter, and each evaluation needs g groups of N shots."),
        math([
          "total circuit runs  =  S × 2k × g × N",
        ], "The cost of a VQE optimisation using the parameter-shift rule. This is my own bookkeeping, not a formula from a source."),
        table(
          ["Case", "S steps", "k parameters", "g groups", "N shots", "Total runs"],
          [
            ["One-qubit toy above", "40", "1", "2", "100", "16,000"],
            ["Small molecule (illustrative)", "200", "8", "10", "1,000", "32,000,000"],
            ["Larger molecule (illustrative)", "500", "40", "100", "10,000", "40,000,000,000"],
          ],
          "Total circuit executions for three illustrative VQE runs. The first row matches my simulation (2 groups: Z and X; 100 shots). The other two rows use made-up sizes to show the scaling."),
        p("The toy needs 16,000 circuit runs, which takes a fraction of a second on a simulator. The illustrative larger case needs 40 billion. At 10,000 runs per second that is 4 million seconds, about 46 days, before counting queue times. This is the arithmetic behind the statement that variational algorithms are limited by measurement cost. It also shows why methods that reduce the number of groups g, or the number of parameters k, matter."),
        h3("Ways to reduce the cost"),
        ul(
          "Group commuting Pauli terms so they are measured together, which reduces g.",
          "Use an ansatz with fewer parameters, which reduces k, at the risk of missing the ground state.",
          "Use adaptive shots, with fewer early and more late.",
          "Start from a good classical guess so S is small.",
        ),
        p("Each of these trades some accuracy or generality for cost. The VQE lesson's earlier sections on the ansatz choice and barren plateaus describe the other side of the trade."),
      ],
    },
    {
      id: "faq",
      heading: "Frequently asked questions",
      blocks: [
        h3("How is VQE different from phase estimation?"),
        p("Phase estimation uses long coherent circuits and gives a precise energy in one go, but needs fault-tolerant hardware. VQE uses short circuits many times over, plus classical optimisation, and gives a rougher answer on noisy hardware. It trades circuit depth for repetition."),
        h3("Is VQE guaranteed to find the ground state?"),
        p("No. It finds the best state its ansatz can reach, and only if the optimiser succeeds. The variational principle guarantees the true energy is not below E₀, not that you reach it."),
        h3("Can VQE find excited states?"),
        p("Variants exist, but I did not study them here, so I will not describe them in detail."),
        h3("Why is the parameter-shift rule useful?"),
        p("It gives an exact gradient from hardware measurements alone, with no need to differentiate the circuit. The cost is two extra evaluations per parameter."),
      ],
    },
    {
      id: "practice",
      heading: "Practice questions",
      blocks: [
        check(
          ["For H = Z + 0.5X and the ansatz Ry(θ)|0⟩, what is E(θ)?", "E(θ) = cos θ + 0.5 sin θ, with minimum −√1.25 = −1.118034."],
          ["Why can a noisy energy estimate fall below E₀?", "The variational bound is for the exact energy. A finite number of shots adds random error that can push the estimate down."],
          ["How many extra circuit evaluations does one parameter-shift gradient need for a circuit with 20 parameters?", "Two per parameter, so 40."],
          ["In the toy problem, why do we need three measurement groups?", "ZI, IZ and ZZ share the Z basis, but XX needs an X-basis rotation and YY needs a Y-basis rotation."],
          ["What did the barren-plateau table show for the global cost as n grows?", "The gradient variance fell by about half for each added qubit."],
        ),
      ],
    },
    {
      id: "extra-check",
      heading: "Extra practice: VQE numbers",
      blocks: [
        p("These problems use the numbers from this lesson. Try each before opening the answer. All values were computed in Python."),
        check(
          ["V1. The energy is E(θ) = cos θ + 0.5 sin θ. What is the exact minimum value, and at what θ does it occur (between 0 and 2π)?", "The minimum is −√(1 + 0.25) = −1.118034. It occurs where the derivative −sin θ + 0.5 cos θ is zero and the energy is negative, which is θ = π + arctan(0.5) = 3.6052. This matches the value used in the practice sets."],
          ["V2. A run uses S = 100 steps, k = 4 parameters, g = 6 measurement groups and N = 500 shots with the parameter-shift rule. How many circuit runs is that?", "Total = S × 2k × g × N = 100 × 8 × 6 × 500 = 2,400,000 circuit runs. At 5,000 runs per second that is 480 seconds, 8 minutes, ignoring queue time and classical processing."],
          ["V3. Why does the noisy-descent experiment end closer to the true minimum than the shot noise alone would suggest?", "Near the minimum the energy is flat, so a small error in θ changes the energy only by a term proportional to the error squared. A noisy angle therefore costs much less energy than a noisy gradient suggests. This is a property of smooth minima and does not hold for sharp landscapes."],
          ["V4. Why can a VQE energy that goes down still be misleading?", "By the variational principle the estimate cannot go below the true ground-state energy in exact arithmetic, but with shot noise an individual estimate can. A lower number may be a lucky fluctuation, so compare averages over repeated evaluations before accepting it."],
        ),
      ],
    },
    {
      id: "summary",
      heading: "Summary",
      blocks: [
        ul(
          "VQE minimises the measured energy of a parameterised circuit, using a classical optimiser, and the variational principle guarantees the exact energy stays above E₀.",
          "The parameter-shift rule gives exact gradients from hardware at the cost of two extra evaluations per parameter.",
          "Shot noise sets precision: the standard error falls only as 1/√S, so chemical accuracy can need very many shots.",
          "Barren plateaus can flatten the landscape as qubits are added, especially for global costs and deep circuits.",
          "VQE is a teaching template and a research idea, with no demonstrated advantage yet."
        ),
      ],
    },
  ],
  refs: [
    { title: "A variational eigenvalue solver on a quantum processor", url: "https://arxiv.org/abs/1304.3061", publisher: "arXiv (Peruzzo et al., 2013)", note: "Opened the abstract. First VQE experiment on a photonic processor; He-H⁺ to chemical accuracy; less coherent evolution than phase estimation." },
    { title: "Barren plateaus in quantum neural network training landscapes", url: "https://arxiv.org/abs/1803.11173", publisher: "arXiv / Nature Communications (McClean et al., 2018)", note: "Opened the abstract. Gradient probability decays exponentially with qubit number for a broad class of circuits." },
    { title: "Variational Quantum Algorithms", url: "https://arxiv.org/abs/2012.09265", publisher: "arXiv (Cerezo et al., 2020)", note: "Opened the abstract. Names trainability, accuracy and efficiency as key challenges." },
    { title: "Quantum Computing in the NISQ era and beyond", url: "https://arxiv.org/abs/1801.00862", publisher: "arXiv / Quantum (J. Preskill, 2018)", note: "Opened the abstract. Near-term devices of about 50 to 100 qubits, limited by noise." },
  ],
};
