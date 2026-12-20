import type { Person } from "../people";

export const person: Person = {
  slug: "dorit-aharonov",
  name: "Dorit Aharonov",
  nationality: "Not stated in the sources checked (professor at the Hebrew University of Jerusalem, Israel)",
  field: "Quantum computer science: fault tolerance, quantum algorithms, Hamiltonian complexity, verification of quantum computation",
  affiliations: [
    "Hebrew University of Jerusalem (faculty of the School of Computer Science and Engineering since 2001)",
    "QEDMA quantum computing (co-founder in 2020 and chief scientist, according to her NAS profile)",
    "Institute for Advanced Study, Princeton (Member, School of Mathematics, September 1998 to May 1999)",
    "University of California, Berkeley (postdoctoral research in computer science)",
    "California Institute of Technology (long-term visits, dates not given in the sources checked)",
    "Simons Institute for the Theory of Computing, Berkeley (visiting scientist in 2014, 2018 and 2020)",
  ],
  era: "algorithms",
  shortBio:
    "Hebrew University computer scientist who proved, with Michael Ben-Or, that quantum computation can tolerate a constant rate of noise, and who showed adiabatic computation is as powerful as circuits.",
  whyTheyMatter:
    "Every plan to build a large quantum computer rests on one promise: if each physical operation fails rarely enough, error correction can push the failure rate of the whole computation as low as we like. In November 1996 Dorit Aharonov and her doctoral adviser Michael Ben-Or posted a proof of that promise for a constant error rate per operation, and in 1999 a complete version covering very general noise. She then helped turn several physical ideas into computer science: quantum walks on graphs, the equivalence of adiabatic and circuit computation, the hardness of finding ground states of one-dimensional chains, an algorithm for the Jones polynomial, and protocols that let a classical user check a quantum computer.",
  life: [
    { year: "1996", event: "On 14 November, posts to arXiv with Michael Ben-Or “Fault Tolerant Quantum Computation with Constant Error”, proving fault tolerance below a constant error probability, about 10⁻⁶ for the codes given." },
    { year: "1998–1999", event: "Holds a PhD from the Hebrew University, dated 1998 on her Institute for Advanced Study profile (her own homepage lists the thesis as 1999), and is a Member of the IAS School of Mathematics from September 1998 to May 1999." },
    { year: "1999", event: "On 30 June, posts the full paper “Fault-Tolerant Quantum Computation With Constant Error Rate”, a complete proof covering general noise." },
    { year: "2000", event: "On 18 December, posts “Quantum Walks On Graphs” with Andris Ambainis, Julia Kempe and Umesh Vazirani, showing a nearly quadratic speedup in mixing on the cycle." },
    { year: "2001", event: "Joins the computer science faculty of the Hebrew University." },
    { year: "2004", event: "On 18 May, posts with Wim van Dam, Julia Kempe, Zeph Landau, Seth Lloyd and Oded Regev the equivalence of adiabatic and standard quantum computation." },
    { year: "2005", event: "Featured by Nature as one of four theoreticians making waves in their fields, according to her NAS profile. On 9 November, posts with Vaughan Jones and Zeph Landau a polynomial quantum algorithm for approximating the Jones polynomial." },
    { year: "2006", event: "Receives the Krill Prize, according to her NAS profile. The Jones polynomial paper appears at STOC 2006." },
    { year: "2007", event: "On 28 May, posts “The power of quantum systems on a line” with Daniel Gottesman, Sandy Irani and Julia Kempe." },
    { year: "2008", event: "On 30 October, posts “Interactive Proofs For Quantum Computations” with Michael Ben-Or and Elad Eban." },
    { year: "2013", event: "On 28 September, posts the survey “The Quantum PCP Conjecture” with Itai Arad and Thomas Vidick." },
    { year: "2014", event: "Receives the Michael Bruno Award, according to her NAS profile and the Israel Institute for Advanced Studies Bruno listing. Co-organises the Simons Institute program on Quantum Hamiltonian Complexity that spring." },
    { year: "2020", event: "Co-founds QEDMA with Asif Sinay and Netanel Lindner, according to her NAS profile." },
    { year: "2022", event: "On 8 November, posts with Xun Gao, Zeph Landau, Yunchao Liu and Umesh Vazirani a classical algorithm for noisy random circuit sampling." },
    { year: "2024", event: "Elected to the US National Academy of Sciences, Section 34: Computer and Information Sciences." },
  ],
  story: [
    {
      heading: "Training in Jerusalem, Rehovot and Princeton",
      paras: [
        "Dorit Aharonov’s formal training mixed physics and computer science from the start. Her National Academy of Sciences profile gives a BSc in mathematics and physics from the Hebrew University of Jerusalem and a PhD in computer science and physics from the same university. The Israel Institute for Advanced Studies adds that she completed an MSc at the Weizmann Institute before returning to the Hebrew University for a joint doctorate in physics and computer science. None of the pages checked gives a year or place of birth, and none states her nationality, so this profile leaves those fields open.",
        "Her doctoral adviser was Michael Ben-Or: the NAS profile names him as the adviser with whom she proved the quantum fault-tolerance theorem. The date of the doctorate differs between sources: the Institute for Advanced Study lists a PhD from the Hebrew University in 1998, while her own homepage lists the thesis under 1999. No source checked explains the difference, so both dates are given here.",
        "After the doctorate she spent the academic year from September 1998 to May 1999 as a Member of the School of Mathematics at the IAS in Princeton. The NAS page and the Israel Institute for Advanced Studies both describe a second postdoctoral position in computer science at the University of California, Berkeley. The Simons Institute profile adds long-term visits to Caltech, without dates. Her first major papers, on fault tolerance, were posted during these years of doctoral and postdoctoral work.",
      ],
    },
    {
      heading: "Why noise looked fatal in 1996",
      paras: [
        "Before 1996 the case against quantum computers was simple. A quantum state is described by continuous amplitudes, and every gate a laboratory applies is slightly wrong. Small errors add up. A computation with a million gates, each failing with probability one in a thousand, would on average suffer a thousand errors, and a single uncorrected error can ruin the answer. Quantum information cannot be copied, and measuring it to look for errors disturbs it.",
        "The abstract of Aharonov and Ben-Or’s November 1996 paper states the situation precisely. Peter Shor had shown that fault-tolerant quantum computation was possible if the error probability per operation was logarithmically small, which means the required accuracy grows, slowly, with the length of the computation. That is not good enough for engineering, because a laboratory cannot keep improving its hardware every time someone wants to run a longer program. What was needed was a fixed target: one number for the error rate, below which computations of any length would work.",
        "Aharonov and Ben-Or supplied that fixed target. Their abstract says fault tolerance is possible whenever the error probability is below a constant threshold, with an overhead that grows only polylogarithmically in time and space, meaning like a power of the logarithm of the computation’s size. With the codes they constructed, the threshold came out at about 10⁻⁶, one failure per million operations. The construction needed no measurements during the computation, and it also worked for circuits whose gates act only on neighbouring particles.",
      ],
    },
    {
      heading: "How concatenation beats noise",
      paras: [
        "The engine of the 1996 proof is concatenation. Take a quantum code that encodes one logical qubit into several physical ones and can fix any single error. Replace every physical qubit in that code with another copy of the same code, and repeat. Each level of nesting is a new layer of protection, and the procedures for correcting errors are applied level by level.",
        "The reason this works is a counting argument. Suppose that at the bottom level each operation fails with probability p. A block at the next level fails only if at least two of its parts fail during one round of correction, because a single fault is fixed. If there are about A ways to place two faults, the block fails with probability about A·p². When A·p² is smaller than p, which happens when p is smaller than 1/A, the encoded operation is more reliable than the bare one. Applying the same argument again, the second level fails with probability A·(A·p²)², and so on. The error falls doubly exponentially in the number of levels, while the number of physical qubits grows only exponentially. Since a computation of size N needs its logical error rate below roughly 1/N, the number of levels needed grows like log log N, which is where the polylogarithmic overhead comes from.",
      ],
      worked: {
        title: "Concatenating a 7-qubit code at a threshold of 10⁻⁶",
        steps: [
          "Model: a block at level k+1 fails with probability A·pₖ², where pₖ is the failure rate at level k. The threshold is p_th = 1/A. Take p_th = 10⁻⁶, the value Aharonov and Ben-Or reported for their 1996 codes, so A = 10⁶. (The quadratic model is a standard simplification, not their exact construction.)",
          "Rewrite the recursion as pₖ = p_th·(p₀/p_th)^(2^k). Choose physical hardware ten times better than threshold: p₀ = 10⁻⁷, so p₀/p_th = 0.1.",
          "Level 1: 10⁻⁶ × 0.1² = 10⁻⁸. Level 2: 10⁻⁶ × 0.1⁴ = 10⁻¹⁰. Level 3: 10⁻⁶ × 0.1⁸ = 10⁻¹⁴. Level 4: 10⁻⁶ × 0.1¹⁶ = 10⁻²².",
          "Cost: with a 7-qubit code, a logical qubit at level k uses 7^k physical qubits: 7, 49, 343 and 2,401 for levels 1 to 4.",
          "A computation of 10¹² logical operations needs a logical failure rate well below 10⁻¹², so level 3 (10⁻¹⁴, 343 qubits per logical qubit) is enough in this model.",
          "Now take hardware exactly at threshold, p₀ = 10⁻⁶. Then p₀/p_th = 1 and every level fails at 10⁻⁶: concatenation buys nothing. Above threshold, for example p₀ = 2 × 10⁻⁶, level 1 gives 4 × 10⁻⁶ and the errors grow.",
        ],
      },
      table: {
        caption: "The quadratic concatenation model with threshold 10⁻⁶ and physical error 10⁻⁷ (values computed for this page)",
        head: ["Level k", "Physical qubits per logical qubit (7-qubit code)", "Logical failure rate"],
        rows: [
          ["0", "1", "10⁻⁷"],
          ["1", "7", "10⁻⁸"],
          ["2", "49", "10⁻¹⁰"],
          ["3", "343", "10⁻¹⁴"],
          ["4", "2,401", "10⁻²²"],
        ],
      },
    },
    {
      heading: "The 1999 paper: a complete proof for general noise",
      paras: [
        "The 1996 posting was followed on 30 June 1999 by a much longer paper, “Fault-Tolerant Quantum Computation With Constant Error Rate”. Its abstract presents it as a self-contained and complete proof of universal fault-tolerant quantum computation and calls the result the threshold theorem. The paper states that a quantum computer can be made robust against errors and inaccuracies when the error rate per operation is below a constant η_c. The abstract does not quote a number for η_c, because the point of the full paper is the general argument.",
        "Three features made the 1999 version stronger than a sketch. The first is the noise model. Real hardware suffers not only random flips but also small systematic rotations and couplings to the environment. The abstract says the result covers a very general, not necessarily probabilistic, noise model, with a separate rigorous treatment of that case. The second is generality of the carrier. The proof works for quantum particles with any number of states, not only two-level qubits. The third is architecture. The scheme needs no measurements or classical computation during the run, and it extends to one-dimensional machines with only nearest-neighbour interactions.",
        "The technical route, as the abstract describes it, reduces error correction to correcting two kinds of error, bit flips and phase flips, and uses polynomial codes and CSS codes inside a concatenation scheme. The paper also proves that its gate sets are universal and includes a simple proof that two-qubit gates are universal. That last point matters because a threshold theorem is only useful if the protected gates can build any computation, not merely store a qubit.",
      ],
      table: {
        caption: "The two Aharonov and Ben-Or fault-tolerance postings, from their arXiv abstract pages",
        head: ["Item", "November 1996 posting", "June 1999 posting"],
        rows: [
          ["arXiv number", "quant-ph/9611025", "quant-ph/9906129"],
          ["First posted", "14 November 1996", "30 June 1999"],
          ["Threshold stated in abstract", "About 10⁻⁶ for the codes given", "A constant η_c, no number given"],
          ["Overhead stated", "Polylogarithmic in time and space", "Not stated in abstract"],
          ["Noise model", "Not detailed in abstract", "Very general, not necessarily probabilistic"],
          ["Measurements during computation", "Not needed", "Not needed"],
          ["Nearest-neighbour layouts", "Covered", "Covered, including one dimension"],
        ],
      },
    },
    {
      heading: "What the threshold theorem did not settle",
      paras: [
        "The threshold theorem is often summarised as proof that quantum computers can be built. That overstates it. It is a conditional statement: if the noise has a certain structure and is weaker than a threshold, then reliable computation is possible with modest overhead.",
        "The first condition is the size of the threshold. One error per million operations, the figure in the 1996 abstract, is a demanding target, and the abstract itself says that finding proper codes with higher thresholds would bring practical quantum computation closer. The number depends heavily on the code, the decoder and the assumptions, so thresholds quoted in different papers are not directly comparable.",
        "The second condition is the structure of the noise. Proofs of this kind assume that errors in different places and at different times are not strongly correlated, and that noise acts locally. The 1999 paper widened the class of allowed noise considerably, but no proof can cover arbitrary correlated attacks on many qubits at once. Whether a given device meets the assumptions is an experimental question.",
        "Finally, the theorem says nothing about cost in absolute terms. Polylogarithmic overhead is small asymptotically but can mean hundreds or thousands of physical qubits per logical qubit, as the worked example above shows. That gap between possible and affordable is why later work on codes, decoders and error mitigation still matters.",
      ],
    },
    {
      heading: "Quantum walks on graphs",
      paras: [
        "A random walk on a graph moves from node to node by choosing a neighbour at random at each step. Its key property is mixing: after enough steps the walker’s position follows a fixed stationary distribution, whatever the start. How quickly that happens, the mixing time, often sets an algorithm’s running time.",
        "In December 2000 Aharonov, Andris Ambainis, Julia Kempe and Umesh Vazirani posted “Quantum Walks On Graphs” to lay the groundwork for a quantum version. The first obstacle, as their abstract explains, is that a quantum walk is unitary and therefore reversible, so it never settles into a stationary distribution. The probability keeps sloshing around. To get a usable theory they relaxed the definition and measured instead how fast the walk spreads, or how well it stays confined, through three quantities: mixing time, filling time and dispersion time.",
        "On the cycle, the simplest graph with a non-trivial walk, they showed the quantum walk is almost quadratically faster than the classical one on all three measures. They also proved a limit in the other direction: on general graphs, quantum walks can be at most polynomially faster than classical walks in this sense. That second result is as important as the first. It says quantum walks will not, by mixing alone, produce exponential speedups of the kind seen in Shor’s algorithm; their natural gains are polynomial, like Grover’s search.",
        "The source of the quadratic gain is interference. A classical walker’s steps are independent, so its distance from the start grows like the square root of the number of steps. In a quantum walk, amplitudes for left and right moves interfere, and the walker spreads in proportion to the number of steps itself.",
      ],
      worked: {
        title: "Spreading of a classical walk and a Hadamard quantum walk on a line (simulated for this page)",
        steps: [
          "Classical walk: each step is +1 or −1 with probability ½. After t steps the variance is t, so the standard deviation of the position is √t. At t = 100 that is 10 sites; at t = 200 it is about 14.1 sites.",
          "Quantum walk: the walker carries a coin qubit. Each step applies a Hadamard gate to the coin, then moves left if the coin is 0 and right if it is 1. Start at site 0 with coin state (|0⟩ + i|1⟩)/√2 so the distribution is symmetric.",
          "Simulating this exactly with python3 gives a standard deviation of 13.55 sites at t = 25, 27.07 at t = 50, 54.12 at t = 100 and 108.24 at t = 200.",
          "The ratio of standard deviation to t settles at 0.5412, matching √(1 − 1/√2) ≈ 0.5412. So the quantum walk spreads in proportion to t, not √t.",
          "At t = 100 the quantum walk has spread 54.12 ÷ 10 ≈ 5.4 times further than the classical walk; at t = 200 the factor is 108.24 ÷ 14.14 ≈ 7.7. The gap keeps widening as √t grows.",
          "To spread across a region of width w, the classical walk needs about w² steps and the quantum walk about w. That is the nearly quadratic gap Aharonov, Ambainis, Kempe and Vazirani proved for the cycle.",
        ],
      },
    },
    {
      heading: "Adiabatic computation is as powerful as circuits",
      paras: [
        "Adiabatic quantum computation uses a different picture from gates. Prepare a system in the lowest-energy state, the ground state, of a simple Hamiltonian. Then change the Hamiltonian slowly into one whose ground state encodes the answer to a problem. The adiabatic theorem of quantum mechanics says that if the change is slow enough, the system stays in the ground state throughout. How slow is slow enough depends on the energy gap between the ground state and the first excited state: the smaller the gap, the longer the evolution must take.",
        "The model attracted interest as a possible route to solving hard optimisation problems, but, as the 2004 abstract by Aharonov, Wim van Dam, Julia Kempe, Zeph Landau, Seth Lloyd and Oded Regev says, its computational power was unknown. Could it do everything a gate-based quantum computer can, or was it weaker?",
        "Their answer was that the two models are polynomially equivalent. They showed that any quantum circuit can be simulated efficiently by an adiabatic process, and the abstract concludes that each model can solve the same problems with at most polynomial overhead relative to the other. Constructions of this type, in outline, build a Hamiltonian whose ground state is a superposition over the whole history of the circuit, each time step paired with the state of the computation at that step. Reading out the final step of that history gives the circuit’s answer, and the adiabatic evolution only has to reach that ground state.",
        "The abstract adds two points that made the result more than a formal curiosity. First, it holds for particles on a two-dimensional grid with only nearest-neighbour interactions, a more physical setting than arbitrary interactions. Second, it recasts questions about quantum algorithms as questions about the spectral gaps of sparse matrices, a subject studied in mathematical physics, expander graphs and rapidly mixing Markov chains. Designing a fast adiabatic algorithm becomes the problem of keeping a gap from closing too quickly.",
      ],
      worked: {
        title: "The energy gap of a one-qubit adiabatic sweep",
        steps: [
          "Use H(s) = (1 − s)(−X) + s(−Z), where X and Z are Pauli matrices and s runs from 0 to 1. At s = 0 the ground state is |+⟩; at s = 1 it is |0⟩.",
          "For a Hamiltonian aX + bZ the eigenvalues are ±√(a² + b²). Here a = −(1 − s) and b = −s, so the gap between the two levels is g(s) = 2√((1 − s)² + s²).",
          "At s = 0 and s = 1 the gap is 2. At s = 0.25 and 0.75 it is 2√(0.625) ≈ 1.581. At s = 0.5 it reaches its minimum, 2√0.5 ≈ 1.414.",
          "A common rule of thumb from the adiabatic theorem is that the run time must grow like 1/g_min². Here 1/1.414² = 0.5 in natural units, so this sweep can be fast.",
          "If a harder problem had g_min = 0.01, the same rule gives 1/0.0001 = 10,000, a run 20,000 times longer than the one-qubit example. This is why the 2004 paper turns questions about adiabatic algorithms into questions about spectral gaps.",
        ],
      },
    },
    {
      heading: "Hamiltonian complexity and quantum chains on a line",
      paras: [
        "Hamiltonian complexity asks how hard it is to compute properties of quantum many-body systems, above all their ground-state energies. Its central complexity class is QMA, which the 2007 paper discussed below describes as the quantum analogue of NP: problems where a quantum proof, a state handed to a quantum verifier, can convince the verifier of a yes answer. A problem is QMA-complete if it is in QMA and every QMA problem reduces to it, the quantum counterpart of a problem being NP-complete.",
        "One might hope one-dimensional systems would be easier. The classical analogue is reassuring: as the 2007 paper by Aharonov, Daniel Gottesman, Sandy Irani and Julia Kempe notes, one-dimensional MAX-2-SAT with nearest-neighbour constraints is in P, solvable efficiently by dynamic programming along the line.",
        "Their paper, “The power of quantum systems on a line”, showed that the quantum case behaves very differently. Using particles with 12 states each, arranged on a line with nearest-neighbour interactions, they proved that approximating the ground-state energy is QMA-complete. Using 9 states per particle, the same construction gives universal adiabatic quantum computation in one dimension, which the authors suggest could help experimentalists.",
        "The proof had to overcome a real obstacle. Some invalid configurations of the chain cannot be detected by any local check. The authors handled this by showing that such configurations evolve into states that are locally detectable as illegal. The abstract also draws a physical conclusion: if quantum computers cannot efficiently solve QMA-complete problems, then there are one-dimensional systems that take exponential time to relax to their ground states at any temperature. They propose these as candidates for one-dimensional spin glasses, systems that get stuck far from equilibrium.",
        "The table below collects the numbers stated in the abstracts opened for this profile.",
      ],
      table: {
        caption: "Dimension and particle-state results in the abstracts opened for this profile",
        head: ["Setting", "Result", "Source"],
        rows: [
          ["Classical 1D MAX-2-SAT, nearest neighbour", "In P (efficiently solvable)", "Aharonov, Gottesman, Irani, Kempe 2007"],
          ["2D grid, nearest-neighbour interactions", "Universal adiabatic computation", "Aharonov, van Dam, Kempe, Landau, Lloyd, Regev 2004"],
          ["1D chain, 9 states per particle", "Universal adiabatic computation", "Aharonov, Gottesman, Irani, Kempe 2007"],
          ["1D chain, 12 states per particle", "Ground-state energy approximation is QMA-complete", "Aharonov, Gottesman, Irani, Kempe 2007"],
        ],
      },
    },
    {
      heading: "The quantum PCP question",
      paras: [
        "The classical PCP theorem says that every NP proof can be rewritten so that a verifier can check it by reading only a constant number of randomly chosen bits. An equivalent form says that approximating the best fraction of satisfied constraints, for some constraint problems, is already NP-hard. The survey by Aharonov, Itai Arad and Thomas Vidick, posted on 28 September 2013, describes the PCP theorem as one of the most important results in complexity theory of the previous 25 years.",
        "The quantum PCP conjecture asks whether the same holds for QMA. In Hamiltonian language: is it QMA-hard to approximate the ground-state energy of a local Hamiltonian to within a constant fraction of the total number of terms, not merely to within a much finer accuracy? Hardness results such as the one-dimensional theorem above concern fine approximations. A constant-fraction version would say something about the entanglement in ground states of physical systems even at finite temperature.",
        "The survey traces how attempts to settle the question reach well beyond complexity theory. It lists connections to the foundations of quantum mechanics, to global and topological properties of entanglement, to quantum error correction and to information theory. It is written for a general theoretical computer science audience. They state plainly that the question remains open.",
        "The topic links back to her fault-tolerance work: the survey names quantum error correction and the global, topological properties of entanglement among the areas the question touches. The Simons Institute’s spring 2014 program on Quantum Hamiltonian Complexity, which Aharonov co-organised according to her Simons Institute profile, brought these communities together a few months after the survey appeared.",
      ],
    },
    {
      heading: "A quantum algorithm for the Jones polynomial",
      paras: [
        "Knot theory studies closed loops in three-dimensional space and asks when two loops can be deformed into each other without cutting. A knot invariant is a quantity that stays the same under such deformations, so two knots with different invariants are certainly different. The Jones polynomial, named after Vaughan Jones, is one such invariant. The 2005 abstract counts it among #P-hard problems, a class believed to be far beyond both classical and quantum computers when exact answers are required.",
        "Approximating its value at certain points is a different matter. In November 2005 Aharonov, Vaughan Jones and Zeph Landau posted “A Polynomial Quantum Algorithm for Approximating the Jones Polynomial”, presented at STOC 2006. According to the abstract, the algorithm approximates the Jones polynomial of a braid with n strands and m crossings at any primitive root of unity e^(2πi/k), in time polynomial in m, n and k. Earlier work on topological quantum field theory had only implicitly implied such an approximation at the fifth root of unity, e^(2πi/5), and that algorithm had never been written out.",
        "The new algorithm was built from established mathematical results rather than from topological quantum field theory, which made it accessible to computer scientists. Using results of Freedman and colleagues, the abstract states that the problem it solves is BQP-complete: any efficient quantum computation can be recast as a Jones polynomial approximation of this kind. That gave the field a natural problem, from pure mathematics, that captures exactly the power of a quantum computer.",
      ],
      worked: {
        title: "Evaluating the trefoil knot’s Jones polynomial at e^(2πi/5)",
        steps: [
          "For one handedness of the trefoil knot, the Jones polynomial is V(t) = −t⁻⁴ + t⁻³ + t⁻¹.",
          "Check 1: every knot has V(1) = 1. Here −1 + 1 + 1 = 1.",
          "Check 2: every knot has V(e^(2πi/3)) = 1. With ω = e^(2πi/3), ω³ = 1 so ω⁻⁴ = ω⁻¹ and ω⁻³ = 1, giving −ω⁻¹ + 1 + ω⁻¹ = 1.",
          "Check 3: |V(−1)| is the knot’s determinant. Here V(−1) = −1 − 1 − 1 = −3, and the trefoil’s determinant is 3.",
          "Now set t = e^(2πi/5), the point earlier work had implicitly covered. Computing with python3 gives V ≈ −0.809 − 1.314i, so |V| ≈ 1.543.",
          "For a braid of 3 strands this takes seconds by hand. For large braids the quantum algorithm runs in time polynomial in n, m and k. Because the problem is BQP-complete, an efficient classical algorithm for it in general would let classical computers efficiently simulate every quantum computation.",
        ],
      },
    },
    {
      heading: "How can anyone check a quantum computer?",
      paras: [
        "If quantum computers really outperform classical ones, a classical user faces an awkward problem. How do you know the answer is right when you cannot compute it yourself? For problems like factoring, the answer can be checked by multiplication. For a general quantum computation, there may be no such shortcut. The 2008 abstract by Aharonov, Michael Ben-Or and Elad Eban attributes to Umesh Vazirani a sharper version of the question: if predicting quantum mechanics requires exponential resources, is quantum mechanics still a falsifiable theory at the scale of large systems?",
        "The paper, “Interactive Proofs For Quantum Computations”, answers within the framework of interactive proofs from complexity theory. In a standard interactive proof a weak verifier exchanges messages with a powerful but untrusted prover and accepts only if convinced. Aharonov, Ben-Or and Eban define Quantum Prover Interactive Proofs, in which the prover is a quantum computer (its power limited to BQP) and the verifier is a classical randomised polynomial-time machine with access to only a few qubits. Their main result is that every language in BQP has such a proof system, and that it can be made fault tolerant.",
        "They give two protocols. The simpler one uses a new quantum authentication scheme based on random Clifford operations. The fault-tolerant one combines polynomial-code authentication from earlier work with fault-tolerance and multiparty computation techniques, echoing the polynomial codes of her threshold proofs. A modification makes the protocol blind: the prover learns neither the computation nor its input. The abstract notes that Broadbent and colleagues independently reached related results on blind quantum computation by different methods.",
      ],
    },
    {
      heading: "When noise wins: random circuit sampling",
      paras: [
        "Several claims of quantum advantage have rested on random circuit sampling: run a randomly chosen circuit on many qubits and output samples from its probability distribution, a task believed to be hard for classical computers. Real devices are noisy, and in November 2022 Aharonov returned to the effect of noise on what quantum computers can do.",
        "Her paper with Xun Gao, Zeph Landau, Yunchao Liu and Umesh Vazirani, “A polynomial-time classical algorithm for noisy random circuit sampling”, gives a classical algorithm that samples from the output distribution of a noisy random quantum circuit to within inverse-polynomial total variation distance. It assumes a constant rate of noise per gate and works in the regime where the output distribution is anti-concentrated, that is, not dominated by a few outcomes. The running time is polynomial in the size of the circuit.",
        "The authors read this as strong evidence that random circuit sampling with constant noise per gate cannot be the basis of a scalable experimental violation of the extended Church-Turing thesis, the claim that any physical computation can be simulated efficiently by a classical probabilistic computer. The abstract says the algorithm is not practical in its current form and does not address the finite-size random circuit sampling experiments used in quantum supremacy claims.",
        "The result fits neatly with her first paper. The threshold theorem says that with error correction, constant noise per gate is survivable. The 2022 paper says that without error correction, constant noise per gate eventually makes this kind of quantum experiment classically simulable. Both point to the same conclusion: scalable quantum advantage needs error correction or something close to it.",
      ],
      worked: {
        title: "Why a constant error per gate erodes an uncorrected circuit",
        steps: [
          "Simple model: if each gate fails independently with probability ε, the chance that a circuit of G gates runs with no error is (1 − ε)^G, which is close to e^(−εG) when ε is small.",
          "With ε = 0.005 (a 0.5% error per gate) and G = 100: (0.995)¹⁰⁰ ≈ 0.606, so about 61% of runs are error-free.",
          "Same ε, G = 1,000: (0.995)¹⁰⁰⁰ ≈ 0.0067, under 1% of runs.",
          "Same ε, G = 10,000: (0.995)¹⁰⁰⁰⁰ ≈ 1.7 × 10⁻²², effectively zero.",
          "Improving hardware to ε = 0.001 buys only a constant factor: G = 1,000 gives about 0.368 and G = 10,000 gives about 4.5 × 10⁻⁵.",
          "Without error correction, the useful signal decays exponentially in circuit size for any fixed ε. This is the intuition behind the 2022 classical algorithm, and it is exactly the decay that the threshold theorem, with error correction, avoids.",
        ],
      },
    },
    {
      heading: "Teaching in Jerusalem, a company and recognition",
      paras: [
        "Aharonov joined the computer science faculty of the Hebrew University in 2001, a date given by both her NAS profile and the Simons Institute. Her homepage records the teaching that followed: a graduate course on quantum computation taught most autumns from 2004 to 2008, a course on Markov chains in theoretical computer science in spring 2002, data structures for undergraduates, a theory course for MSc students, and a long-running quantum lunch seminar. In spring 2001 she co-taught a quantum computation course at Tel Aviv University.",
        "She also took on organising roles in the young field. Her homepage lists her as a co-organiser of the Quantum Computation semester at the Mathematical Sciences Research Institute in Berkeley in 2002, on the programme committees of QIP from 2002 to 2004, AQIP 2007 in Kyoto and FOCS 2010, and on the steering committee of QIP in 2009, 2010 and 2011. The FOCS role placed her on the committee of a general theoretical computer science conference, not only quantum-specific ones.",
        "In 2020 Aharonov co-founded QEDMA, a quantum computing company, with Asif Sinay and Netanel Lindner, according to her NAS profile, which also lists her as the company’s chief scientist. This profile does not describe or assess the company’s products; any statements by the company about its technology or performance should be read as company claims, not as established results.",
        "The honours on the pages opened for this profile run from a 2005 Nature feature and the 2006 Krill Prize to the 2014 Michael Bruno Award, which also appears on the Israel Institute for Advanced Studies list of Bruno laureates for that year, and election to the US National Academy of Sciences in 2024. The NAS profile calls the fault-tolerance theorem she proved with Ben-Or “one of the main pillars of quantum computation today”.",
      ],
    },
  ],
  keyContributions: [
    {
      title: "Threshold theorem for fault-tolerant quantum computation",
      year: "1996–1999",
      description:
        "With Michael Ben-Or, proved that quantum computation can be made reliable when the error probability per operation is below a fixed constant, rather than one that must shrink as computations grow. The 1996 version used concatenated proper codes, needed no mid-computation measurements and gave a threshold of about 10⁻⁶; the 1999 paper gave a complete proof covering general non-probabilistic noise, qudits and one-dimensional nearest-neighbour layouts.",
    },
    {
      title: "Equivalence of adiabatic and circuit quantum computation",
      year: "2004",
      description:
        "With van Dam, Kempe, Landau, Lloyd and Regev, showed that any quantum circuit can be simulated efficiently by an adiabatic process, making the two models polynomially equivalent, even with nearest-neighbour interactions on a two-dimensional grid. The work recast algorithm design as a question about spectral gaps of sparse matrices.",
    },
    {
      title: "Quantum algorithm for approximating the Jones polynomial",
      year: "2005–2006",
      description:
        "With Vaughan Jones and Zeph Landau, gave an explicit polynomial-time quantum algorithm approximating the Jones polynomial of a braid at any primitive root of unity e^(2πi/k). Built on standard mathematics rather than topological quantum field theory, it solves a BQP-complete problem and pointed towards Potts model partition functions.",
    },
    {
      title: "Hardness of one-dimensional quantum chains",
      year: "2007",
      description:
        "With Gottesman, Irani and Kempe, proved that approximating the ground-state energy of a one-dimensional chain of 12-state particles is QMA-complete, and that 9-state chains support universal adiabatic computation. The classical analogue is in P, so the result showed a sharp quantum-classical difference and suggested candidates for one-dimensional spin glasses.",
    },
    {
      title: "Interactive proofs for quantum computations",
      year: "2008",
      description:
        "With Ben-Or and Eban, defined quantum prover interactive proofs and showed that every problem in BQP has one, with a verifier that is classical apart from a few qubits. One protocol uses Clifford-based authentication; another is fault tolerant. A blind variant hides the computation and its input from the prover.",
    },
    {
      title: "Classical simulation of noisy random circuit sampling",
      year: "2022",
      description:
        "With Gao, Landau, Liu and Vazirani, gave a polynomial-time classical algorithm for sampling noisy random circuits with constant noise per gate in the anti-concentrated regime. The authors present it as strong evidence that such experiments cannot scale into a violation of the extended Church-Turing thesis, while noting it is not practical and does not address finite-size experiments.",
    },
  ],
  honors: [
    { year: "2005", name: "Featured in Nature as one of four theoreticians making waves in their fields (per NAS profile)" },
    { year: "2006", name: "Krill Prize" },
    { year: "2014", name: "Michael Bruno Award" },
    { year: "2024", name: "Member, US National Academy of Sciences (Section 34: Computer and Information Sciences)" },
  ],
  publications: [
    { title: "Fault Tolerant Quantum Computation with Constant Error (with M. Ben-Or)", year: "1996", venue: "arXiv quant-ph/9611025", url: "https://arxiv.org/abs/quant-ph/9611025" },
    { title: "Fault-Tolerant Quantum Computation With Constant Error Rate (with M. Ben-Or)", year: "1999", venue: "arXiv quant-ph/9906129", url: "https://arxiv.org/abs/quant-ph/9906129" },
    { title: "Quantum Walks On Graphs (with A. Ambainis, J. Kempe, U. Vazirani)", year: "2000", venue: "arXiv quant-ph/0012090", url: "https://arxiv.org/abs/quant-ph/0012090" },
    { title: "Adiabatic Quantum Computation is Equivalent to Standard Quantum Computation (with W. van Dam, J. Kempe, Z. Landau, S. Lloyd, O. Regev)", year: "2004", venue: "arXiv quant-ph/0405098", url: "https://arxiv.org/abs/quant-ph/0405098" },
    { title: "A Polynomial Quantum Algorithm for Approximating the Jones Polynomial (with V. Jones, Z. Landau)", year: "2005", venue: "STOC 2006; arXiv quant-ph/0511096", url: "https://arxiv.org/abs/quant-ph/0511096" },
    { title: "The power of quantum systems on a line (with D. Gottesman, S. Irani, J. Kempe)", year: "2007", venue: "arXiv 0705.4077", url: "https://arxiv.org/abs/0705.4077" },
    { title: "Interactive Proofs For Quantum Computations (with M. Ben-Or, E. Eban)", year: "2008", venue: "arXiv 0810.5375", url: "https://arxiv.org/abs/0810.5375" },
    { title: "A polynomial-time classical algorithm for noisy random circuit sampling (with X. Gao, Z. Landau, Y. Liu, U. Vazirani)", year: "2022", venue: "arXiv 2211.03999", url: "https://arxiv.org/abs/2211.03999" },
  ],
  legacy: [
    "The threshold theorem changed the question engineers ask. Before 1996 it was unclear whether any amount of hardware improvement would let quantum computations run for arbitrarily long times. After the Aharonov and Ben-Or result, the question became quantitative: get the error per operation below a threshold, and error correction does the rest at a cost that grows only slowly with the size of the computation. Roadmaps toward fault-tolerant machines are framed in those terms.",
    "Her work on adiabatic computation and one-dimensional chains helped found quantum Hamiltonian complexity as a field linking computer science with condensed matter physics. The equivalence of adiabatic and circuit models showed that computational power can hide in ground states, and the line result showed that even very simple-looking physical systems can be computationally hard.",
    "Across three decades her results show both sides of noise: with error correction it can be defeated, and without it, as the 2022 random circuit sampling paper argues, it eventually makes certain quantum experiments classically simulable. In 2020 she also co-founded the quantum computing company QEDMA, according to her NAS profile.",
  ],
  misconceptions: [
    {
      myth: "The threshold theorem proves that large quantum computers will work.",
      fact: "It is a conditional result. It says reliable computation is possible if the noise is weaker than a threshold and has a suitable structure, such as limited correlations. Whether real hardware meets those conditions, and at what cost in qubits, is an engineering question the theorem does not answer.",
    },
    {
      myth: "Aharonov and Ben-Or showed the threshold is about one per cent.",
      fact: "Their 1996 abstract gives a threshold of about 10⁻⁶ for the codes they constructed, one error per million operations. Their 1999 paper proves the existence of a constant threshold without quoting a number. Higher thresholds came from later codes and analyses, and threshold values depend strongly on the code and the assumptions.",
    },
    {
      myth: "The 2022 noisy random circuit sampling paper disproved Google-style supremacy experiments.",
      fact: "The authors state that their algorithm is not practical in its current form and does not address the finite-size experiments used in supremacy claims. It is an asymptotic result: with a constant noise rate per gate and no error correction, random circuit sampling cannot scale into a violation of the extended Church-Turing thesis.",
    },
  ],
  faq: [
    {
      q: "What is Dorit Aharonov best known for?",
      a: "She is best known for proving, with her doctoral adviser Michael Ben-Or, the threshold theorem for fault-tolerant quantum computation. Their 1996 arXiv posting showed that quantum computations can be made reliable if each operation fails with probability below a fixed constant, about 10⁻⁶ for their codes, and their 1999 paper gave a complete proof for very general noise. She is also known for showing adiabatic quantum computation is equivalent to the circuit model and for work on quantum walks, Hamiltonian complexity and verification.",
    },
    {
      q: "Where does Dorit Aharonov work?",
      a: "She is a professor at the School of Computer Science and Engineering of the Hebrew University of Jerusalem, where she joined the faculty in 2001 according to her NAS and Simons Institute profiles. Her NAS profile also lists her as chief scientist and co-founder of the company QEDMA.",
    },
    {
      q: "What is Hamiltonian complexity, and what did she contribute?",
      a: "Hamiltonian complexity studies how hard it is to compute properties, especially ground-state energies, of quantum many-body systems. With Daniel Gottesman, Sandy Irani and Julia Kempe she proved in 2007 that approximating the ground-state energy of a one-dimensional chain of 12-state particles is QMA-complete, while the classical one-dimensional analogue is in P. She also co-wrote a 2013 survey of the quantum PCP conjecture and co-organised the 2014 Simons Institute program on the subject.",
    },
    {
      q: "Why is the Jones polynomial algorithm important?",
      a: "It gave an explicit polynomial-time quantum algorithm, with Vaughan Jones and Zeph Landau, for approximating a knot invariant at any primitive root of unity. Using results of Freedman and colleagues, the abstract states that the problem is BQP-complete, so it captures exactly the power of quantum computers. It also offered a route to related problems such as Potts model partition functions from statistical physics.",
    },
    {
      q: "How can a classical computer check a quantum computer?",
      a: "Aharonov, Ben-Or and Eban addressed this in 2008 with quantum prover interactive proofs. A verifier that is classical apart from a few qubits exchanges messages with an untrusted quantum prover. They showed every problem in BQP has such a protocol, that it can be made fault tolerant, and that a blind version hides the computation and its input. One version uses authentication based on random Clifford operations to detect cheating.",
    },
    {
      q: "Did her 2022 paper show quantum supremacy experiments were wrong?",
      a: "No. The paper with Gao, Landau, Liu and Vazirani gives a polynomial-time classical algorithm for random circuit sampling when every gate has a constant noise rate, in the anti-concentrated regime. The authors present it as evidence that this approach cannot scale into a violation of the extended Church-Turing thesis, but they state that the algorithm is not practical as it stands and does not address finite-size supremacy experiments.",
    },
    {
      q: "What honours has Dorit Aharonov received?",
      a: "The pages checked for this profile list a 2005 feature in Nature as one of four theoreticians making waves in their fields, the Krill Prize in 2006, the Michael Bruno Award in 2014, and election to the US National Academy of Sciences in 2024 in Section 34, Computer and Information Sciences.",
    },
    {
      q: "What is Dorit Aharonov’s nationality?",
      a: "None of the sources opened for this profile states her nationality, birth date or birthplace, so this page does not give them. The sources do state that she studied at the Hebrew University of Jerusalem and the Weizmann Institute, and that she has been a faculty member at the Hebrew University in Jerusalem since 2001.",
    },
  ],
  related: [
    { label: "Threshold theorem", href: "/dictionary/threshold-theorem" },
    { label: "Concatenated code", href: "/dictionary/concatenated-code" },
    { label: "Path to fault tolerance", href: "/learn/path-to-fault-tolerance" },
    { label: "Adiabatic quantum computing", href: "/learn/adiabatic-quantum-computing" },
    { label: "Quantum walks explained", href: "/learn/quantum-walks-explained" },
    { label: "QMA", href: "/dictionary/qma" },
    { label: "Quantum complexity theory", href: "/learn/quantum-complexity-theory" },
    { label: "Quantum supremacy sampling", href: "/algorithms/quantum-supremacy-sampling" },
    { label: "Quantum error mitigation", href: "/dictionary/quantum-error-mitigation" },
  ],
  relatedPeople: ["peter-shor", "seth-lloyd", "julia-kempe", "umesh-vazirani", "andris-ambainis", "daniel-gottesman"],
  reviewed: "December 2026",
  sources: [
    { title: "National Academy of Sciences member directory: Dorit Aharonov", url: "https://www.nasonline.org/directory-entry/dorit-aharonov-i0a4uv/", note: "Checked 2024 election and Section 34, Hebrew University professorship, BSc and PhD at the Hebrew University, IAS and Berkeley postdocs, joining the faculty in 2001, Ben-Or as PhD adviser, QEDMA co-founding in 2020 with Sinay and Lindner, chief scientist role, the 2005 Nature feature, 2006 Krill Prize and 2014 Michael Bruno Award. No nationality or birth details." },
    { title: "Israel Institute for Advanced Studies: Dorit Aharonov (Bruno laureate profile)", url: "https://iias.huji.ac.il/node/103888", note: "Checked MSc at the Weizmann Institute, joint PhD in physics and computer science at the Hebrew University, postdocs at IAS Princeton and UC Berkeley, research interests, and the link to the 2014 Bruno laureates." },
    { title: "Simons Institute for the Theory of Computing: Dorit Aharonov", url: "https://simons.berkeley.edu/people/dorit-aharonov", note: "Checked Hebrew University faculty since 2001, stays at IAS, UC Berkeley and Caltech, research interests, and roles in the 2014 Quantum Hamiltonian Complexity program (organiser), 2018 summer cluster and 2020 Quantum Wave in Computing program." },
    { title: "Institute for Advanced Study: Dorit Aharonov, past Member", url: "https://www.ias.edu/scholars/dorit-aharonov", note: "Checked Membership in the School of Mathematics from September 1998 to May 1999 and the PhD listed as Hebrew University of Jerusalem, 1998." },
    { title: "Dorit Aharonov homepage, Hebrew University", url: "https://www.cs.huji.ac.il/~doria/", note: "Checked professorship in computer science and engineering, thesis listed under 1999, courses taught including spring 2001 at Tel Aviv University, MSRI 2002 co-organisation, QIP, AQIP and FOCS committee roles, media appearances and research interests." },
    { title: "arXiv quant-ph/9611025: Fault Tolerant Quantum Computation with Constant Error (Aharonov, Ben-Or)", url: "https://arxiv.org/abs/quant-ph/9611025", note: "Checked first posting date of 14 November 1996, the comparison with Shor’s logarithmic requirement, polylogarithmic overhead, no measurements, nearest-neighbour circuits, proper codes, qupits and the threshold of about 10⁻⁶." },
    { title: "arXiv quant-ph/9906129: Fault-Tolerant Quantum Computation With Constant Error Rate (Aharonov, Ben-Or)", url: "https://arxiv.org/abs/quant-ph/9906129", note: "Checked posting date of 30 June 1999, the constant threshold η_c, general non-probabilistic noise, qudits, no measurements, one-dimensional nearest-neighbour extension, polynomial and CSS codes, concatenation and universality proofs." },
    { title: "arXiv quant-ph/0012090: Quantum Walks On Graphs (Aharonov, Ambainis, Kempe, Vazirani)", url: "https://arxiv.org/abs/quant-ph/0012090", note: "Checked posting date of 18 December 2000, the absence of a stationary distribution, mixing, filling and dispersion times, the near-quadratic speedup on the cycle and the polynomial upper bound on speedups." },
    { title: "arXiv quant-ph/0405098: Adiabatic Quantum Computation is Equivalent to Standard Quantum Computation", url: "https://arxiv.org/abs/quant-ph/0405098", note: "Checked authors, posting date of 18 May 2004, polynomial equivalence, the two-dimensional nearest-neighbour setting and the recasting of algorithm questions as spectral-gap questions." },
    { title: "arXiv quant-ph/0511096: A Polynomial Quantum Algorithm for Approximating the Jones Polynomial", url: "https://arxiv.org/abs/quant-ph/0511096", note: "Checked authors, posting date of 9 November 2005, STOC 2006 reference, primitive roots of unity e^(2πi/k), running time polynomial in m, n and k, BQP-completeness via Freedman et al. and the Potts model outlook." },
    { title: "arXiv 0705.4077: The power of quantum systems on a line", url: "https://arxiv.org/abs/0705.4077", note: "Checked authors, posting date of 28 May 2007, 9-state universal adiabatic computation, 12-state QMA-completeness, the classical 1D MAX-2-SAT comparison, the proof idea and the spin-glass implication." },
    { title: "arXiv 1309.7495: The Quantum PCP Conjecture (Aharonov, Arad, Vidick)", url: "https://arxiv.org/abs/1309.7495", note: "Checked posting date of 28 September 2013, the survey’s scope, the connections to entanglement, error correction and information theory, and that the question was open at the time." },
    { title: "arXiv 0810.5375: Interactive Proofs For Quantum Computations (Aharonov, Ben-Or, Eban)", url: "https://arxiv.org/abs/0810.5375", note: "Checked posting date of 30 October 2008, the QPIP definition, BQP result, Clifford-based authentication, fault-tolerant protocol, blind variant, Vazirani’s falsifiability question and the independent Broadbent et al. work." },
    { title: "arXiv 2211.03999: A polynomial-time classical algorithm for noisy random circuit sampling", url: "https://arxiv.org/abs/2211.03999", note: "Checked authors, posting date of 8 November 2022, constant noise per gate, anti-concentration regime, inverse-polynomial total variation distance and the authors’ stated limits on practicality and finite-size experiments." },
  ],
};
