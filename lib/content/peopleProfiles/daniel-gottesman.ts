import type { Person } from "../people";

export const person: Person = {
  slug: "daniel-gottesman",
  name: "Daniel Gottesman",
  nationality: "Not stated in the sources we checked (grew up in Montgomery County, Maryland; works in the United States)",
  field: "Quantum error correction, fault-tolerant quantum computation, quantum cryptography and quantum complexity",
  affiliations: [
    "University of Maryland, College Park (Brin Family Endowed Professor in Theoretical Computer Science, from 2021)",
    "Joint Center for Quantum Information and Computer Science, QuICS (Fellow from 2021; co-director from July 2024)",
    "Perimeter Institute for Theoretical Physics, Waterloo, Canada (faculty, 2002–2021)",
    "Los Alamos National Laboratory (postdoctoral fellow, 1997–1999)",
    "Microsoft Research (postdoctoral researcher, 1999–2000)",
    "UC Berkeley (Clay Mathematics Institute long-term prize fellow, 2001–2002)",
    "Quantum Benchmark Inc. (senior scientist, 2017–2021) and Keysight Technologies (master scientist, 2021–2023)",
  ],
  era: "algorithms",
  shortBio:
    "Theorist who built the stabilizer formalism for quantum codes, showed Clifford circuits are easy to simulate, and co-invented gate teleportation and the GKP oscillator code.",
  whyTheyMatter:
    "Daniel Gottesman gave quantum error correction a working language. His 1996 and 1997 papers described a code by a small group of Pauli operators that leave encoded states unchanged, turning code design into bookkeeping with bits. From that language came a general recipe for fault-tolerant gates, the observation (credited jointly with Emanuel Knill) that circuits of Clifford gates can be simulated quickly on an ordinary computer, the teleportation trick for applying hard gates with Isaac Chuang, and, with Alexei Kitaev and John Preskill, a way to store a qubit in a single oscillator. Superconducting and trapped-ion laboratories now build that oscillator code, and he now co-directs QuICS at the University of Maryland.",
  life: [
    { year: "1987–1988", event: "Places 17th on the 1987 USA Mathematical Olympiad; his CV lists him on the 1988 Physics Olympiad Team." },
    { year: "1992", event: "Graduates from Harvard with a BA in physics, summa cum laude, and starts graduate study at Caltech in John Preskill’s group with an NSF Graduate Fellowship." },
    { year: "1996", event: "On 29 April posts “A Class of Quantum Error-Correcting Codes Saturating the Quantum Hamming Bound”, published in Physical Review A volume 54, page 1862." },
    { year: "1997", event: "On 12 February posts “A Theory of Fault-Tolerant Quantum Computation”, later published in Physical Review A volume 57; completes his Caltech PhD in physics with Preskill as adviser." },
    { year: "1997–1999", event: "Director-Funded Postdoctoral Fellow at Los Alamos National Laboratory, working with Emanuel Knill." },
    { year: "1998", event: "On 1 July posts “The Heisenberg Representation of Quantum Computers”, which states the simulation result it calls Knill’s theorem." },
    { year: "1999", event: "With Isaac Chuang posts the gate-teleportation paper on 2 August; Nature publishes it on 25 November (volume 402, pages 390–393). Joins the Microsoft Research theory group as a postdoc (1999–2000)." },
    { year: "2000", event: "On 8 August posts “Encoding a qubit in an oscillator” with Alexei Kitaev and John Preskill; receives a Clay Mathematics Institute long-term prize fellowship." },
    { year: "2001–2002", event: "Holds the Clay fellowship as a visiting scholar at UC Berkeley EECS." },
    { year: "2002", event: "Joins the faculty of the Perimeter Institute for Theoretical Physics in Waterloo, Ontario, where he stays until 2021." },
    { year: "2003", event: "Is named a CIFAR Scholar in Quantum Information Processing and one of MIT Technology Review’s TR100 top young innovators." },
    { year: "2013", event: "Is elected a Fellow of the American Physical Society; on 10 October posts “Fault-Tolerant Quantum Computation with Constant Overhead”." },
    { year: "2017–2023", event: "Senior scientist at Quantum Benchmark Inc. (2017–2021), then master scientist at Keysight Technologies (2021–2023)." },
    { year: "2021", event: "Returns to Maryland as the first Brin Family Endowed Professor in Theoretical Computer Science at the University of Maryland and becomes a QuICS Fellow." },
    { year: "2024", event: "On 1 July becomes co-director of QuICS for a five-year term, sharing the role with NIST’s Yi-Kai Liu and succeeding Andrew Childs." },
  ],
  story: [
    {
      heading: "From Montgomery County to Caltech",
      paras: [
        "Gottesman grew up in Montgomery County, Maryland, near the university where he now works. A 2021 University of Maryland profile reports that both of his parents were biologists at the National Institutes of Health in Bethesda, that he knew by third grade he wanted to be a scientist, and that an early taste of research was a science fair project in his mother’s laboratory. His CV records a strong competition record: 17th place on the 1987 USA Mathematical Olympiad, the Math Olympiad Program that year, National Merit Scholar status and a place on the 1988 Physics Olympiad Team.",
        "None of the pages checked for this profile gives his date or place of birth, and none states his citizenship, so this page leaves those fields empty. Growing up in Maryland and working in North America does not settle nationality, and QuantumAtlas does not infer it.",
        "He studied physics at Harvard, graduating with a BA in 1992, summa cum laude. During one college summer he worked on a computational project with the Maryland physicist Sankar Das Sarma and, the UMD profile says, found simulation about as unsatisfying as laboratory work. Pen-and-paper theory was what remained. In autumn 1992 he began graduate study at Caltech with an NSF Graduate Fellowship, in the group of John Preskill, who supervised his PhD.",
        "His first aim was quantum gravity, the attempt to reconcile quantum mechanics with general relativity. He grew discouraged, and the UMD profile quotes him: “It just seemed like, in the end, whatever I did, it wouldn’t definitively solve the problem.” The timing was lucky: after Peter Shor’s 1994 factoring algorithm, Caltech became a centre of the new quantum information community. The obvious objection to Shor’s algorithm was noise, since a long computation must keep fragile superpositions intact while every real qubit drifts and decays. Preskill’s group set out to study how quantum information could be protected.",
        "Gottesman says in the same profile that much of his most important work came about through serendipity. He finished his Caltech PhD in 1997, by which time he had posted the two papers explained in the next sections: the 1996 paper that introduced his stabilizer methods and the 1997 paper that used them to build fault-tolerant gates.",
      ],
    },
    {
      heading: "The 1996 paper: codes that fill the Hamming bound",
      paras: [
        "On 29 April 1996 Gottesman posted “A Class of Quantum Error-Correcting Codes Saturating the Quantum Hamming Bound”, published later that year in Physical Review A. The abstract announces two things: new methods for analysing quantum error-correcting codes, and an infinite family of codes built with those methods. Each code uses n = 2^j physical qubits to store n − j − 2 logical qubits and corrects any single-qubit error.",
        "To see why that was striking, count. A code that corrects one error must tell every single-qubit error apart. On one qubit there are three basic kinds of error, written X (a bit flip), Z (a phase flip) and Y (both at once). With n physical qubits there are 3n single-qubit errors, plus the option of no error at all, so 1 + 3n cases. For a code that gives each case its own distinct signature, every one of the 2^k states of k logical qubits must be copied into 1 + 3n separate, non-overlapping regions of the 2^n-dimensional space of n qubits. That gives the quantum Hamming bound: 2^k × (1 + 3n) ≤ 2^n.",
        "A code that comes close to equality wastes almost nothing, and Gottesman’s family does this for every block size that is a power of two. It showed the new methods were not a one-off trick: they produced codes of any size with a guaranteed property.",
        "The methods are the lasting part. Instead of writing out encoded states, which for 16 qubits means vectors of 65,536 entries, Gottesman listed the Pauli operators that leave every encoded state unchanged: the stabilizer formalism.",
      ],
      worked: {
        title: "Checking the quantum Hamming bound for small codes",
        steps: [
          "The bound for a code that corrects any single-qubit error, with each error given its own signature, is 2^k × (1 + 3n) ≤ 2^n, where n is the number of physical qubits and k the number of logical qubits.",
          "Five-qubit code, n = 5, k = 1: the left side is 2 × (1 + 15) = 32, and the right side is 2^5 = 32. The two sides are equal, so the five-qubit code meets the bound exactly.",
          "Gottesman’s family with j = 3: n = 2^3 = 8 and k = 8 − 3 − 2 = 3. Left side 2^3 × (1 + 24) = 200, right side 2^8 = 256, so the bound holds.",
          "Could k be 4 with n = 8? Then the left side would be 16 × 25 = 400, which is more than 256. So k = 3 is the largest whole number allowed, and the code achieves it.",
        ],
      },
      table: {
        caption: "Gottesman’s 1996 family of single-error-correcting codes against the quantum Hamming bound (k computed as n − j − 2; bound computed as n − log2(1 + 3n))",
        head: ["j", "Physical qubits n = 2^j", "Logical qubits k", "Largest k the bound allows", "Rate k/n"],
        rows: [
          ["3", "8", "3", "3.36", "0.375"],
          ["4", "16", "10", "10.39", "0.625"],
          ["5", "32", "25", "25.40", "0.781"],
          ["6", "64", "56", "56.41", "0.875"],
          ["7", "128", "119", "119.41", "0.930"],
        ],
      },
    },
    {
      heading: "What a stabilizer is",
      paras: [
        "Start with one qubit. Applying the Pauli operator Z to |0⟩ leaves it exactly as it was, so we say Z stabilizes |0⟩; the state |+⟩ is stabilized by X instead. For one qubit this is a curiosity. For many qubits it is a compression scheme.",
        "On n qubits, take products of Paulis such as Z⊗Z⊗I or X⊗X⊗X, where each position says what happens to one qubit. Many such products commute with each other. If you pick n independent, commuting products, there is exactly one quantum state (up to an overall phase) that all of them leave unchanged. Instead of storing 2^n amplitudes you can store the n products, each taking 2n + 1 bits: an X bit and a Z bit for each qubit, plus a sign. The set of all products that leave the state alone forms a group, the stabilizer group, and the n chosen products are its generators.",
        "A code works the same way with fewer generators. With n − k generators on n qubits, the states left unchanged by all of them form a space big enough to hold k logical qubits. Error detection then becomes a parity check. Each generator is measured. If no error has happened, every measurement returns +1. If an error such as X on qubit 3 has struck, it anticommutes with some generators, and those measurements flip to −1. The pattern of flips, called the syndrome, points to the error, and crucially it says nothing about which logical state is stored, so measuring it does not destroy the computation.",
        "This is the bookkeeping that Gottesman’s 1996 and 1997 papers made routine: designing a code means choosing commuting Pauli products, and checking which errors it catches means checking anticommutation, both exercises in binary arithmetic. Codes such as the surface code are presented this way, as stabilizer generators drawn on a lattice.",
      ],
      worked: {
        title: "Tracking a Bell state with two stabilizers instead of four amplitudes",
        steps: [
          "Begin with two qubits in |00⟩. Its stabilizer generators are Z⊗I and I⊗Z, because Z leaves |0⟩ unchanged on each qubit.",
          "Apply a Hadamard H to qubit 1. A gate U changes each generator g into U g U†. Since H Z H = X, the generator Z⊗I becomes X⊗I; I⊗Z is untouched. The state is now |+⟩|0⟩.",
          "Apply a CNOT with qubit 1 as control. The rules are: X on the control spreads to X⊗X, Z on the target spreads to Z⊗Z. So X⊗I becomes X⊗X and I⊗Z becomes Z⊗Z.",
          "The final generators X⊗X and Z⊗Z both leave (|00⟩ + |11⟩)/√2 unchanged: swapping both bits maps the pair of terms onto itself, and both terms have even parity. That is the Bell state.",
          "Bookkeeping cost: two generators of 2 × 2 + 1 = 5 bits each, 10 bits in all, updated with a few bit operations per gate. The state-vector method stores 4 complex amplitudes and multiplies 4 × 4 matrices.",
        ],
      },
    },
    {
      heading: "Fault-tolerant gates from the symmetries of a code",
      paras: [
        "A code on its own only protects a memory. A computer must also apply gates, and a gate applied naively to encoded data can spread one error into many: a CNOT between two qubits of the same block can copy a fault from one to the other, turning a correctable error into an uncorrectable one. Fault tolerance means arranging gates so that one fault anywhere leads to at most one correctable error per block.",
        "Gottesman’s paper “A Theory of Fault-Tolerant Quantum Computation”, posted on 12 February 1997 and published in Physical Review A volume 57, attacked this with the stabilizer language. Its abstract puts the key idea in one line: fault-tolerant operations can be found from the symmetries of a code’s stabilizer. If a gate maps the stabilizer group onto itself, it maps the code space onto itself, so it acts as a logical operation. If in addition it acts on each physical qubit separately, or pairs qubit i of one block only with qubit i of another, it cannot spread an error within a block. Such gates are called transversal, and the stabilizer formalism makes it quick to check which ones a code has.",
        "The paper then showed that fault-tolerant universal computation is possible with any stabilizer code, not just a few hand-picked ones, and worked through examples including the five-qubit code.",
        "The method also exposed a limit. The gates that come cheaply and transversally in such examples are Clifford gates: Hadamard, the phase gate S and CNOT, with Pauli operations. They map Pauli products to Pauli products, which is why they respect stabilizer structure. A universal set needs at least one gate outside this group, such as T or Toffoli, and those need extra tricks. The next sections explain why that limit is not an accident, and one trick Gottesman helped invent to get around it.",
      ],
    },
    {
      heading: "Los Alamos and the Heisenberg picture",
      paras: [
        "After Caltech, Gottesman spent 1997 to 1999 at Los Alamos National Laboratory as a Director-Funded Postdoctoral Fellow, working with Emanuel Knill. There he wrote “The Heisenberg Representation of Quantum Computers”, posted on 1 July 1998 as Los Alamos preprint LAUR-98-2848 from the laboratory’s T-6 theory group.",
        "The title refers to an old choice in quantum mechanics: in the Schrödinger picture the state changes and operators stay fixed, while in the Heisenberg picture the operators change. The paper’s abstract makes the point that whatever makes quantum computers hard to simulate also makes them hard to analyse, and that following operators rather than states had proved fruitful for a large class of operations, namely those that keep stabilizer states as stabilizer states.",
        "Inside the paper is a short theorem labelled “Knill’s theorem”, with Knill credited through a private communication. It says that a quantum computer restricted to Clifford gates, measurements of Pauli operators and Clifford gates chosen according to earlier measurement results can be “perfectly simulated in polynomial time on a probabilistic classical computer”. The paper also notes that the Hadamard gate, the phase gate and CNOT, applied to any qubits, generate the whole Clifford group, and that adding one more gate, such as a Toffoli gate or a π/8 rotation, is what lifts the set to full universality.",
        "The result is now called the Gottesman–Knill theorem. The University of Maryland’s 2021 profile says Gottesman showed that stabilizer circuits can be handled efficiently on a classical computer and that Knill had independently noticed part of this. The statement appeared in Gottesman’s paper, under Knill’s name, built on Gottesman’s stabilizer methods.",
        "The message is double-edged. For engineers, stabilizer circuits, including the encoding and syndrome circuits of stabilizer codes, can be simulated efficiently at large sizes. For anyone hoping for a quantum speed-up, the speed-up cannot come from Clifford gates and entanglement alone: something outside the stabilizer world must be added.",
      ],
    },
    {
      heading: "Why Clifford circuits are cheap to simulate",
      paras: [
        "The reason behind Knill’s theorem is the bookkeeping shown in the Bell-state example. A stabilizer state on n qubits is fixed by n generators. Each generator is a Pauli product, and each Clifford gate turns Pauli products into Pauli products, so after any Clifford gate the state is still described by n Pauli products. The 1998 paper notes that when analysing a network one needs to follow at most 2n operators of this type, each described by 2n + 1 bits. A gate touches only the columns for the qubits it acts on, so it costs a number of bit operations that grows only in proportion to n.",
        "Measurement is the subtle part. Measuring a Pauli operator on a stabilizer state either gives a fixed answer, if the operator or its negative is already in the stabilizer group, or a fair coin flip, if it anticommutes with some generator. Deciding which case applies originally required a form of Gaussian elimination on the bit table, which costs time growing like n³ for each measurement.",
        "In June 2004 Gottesman and Scott Aaronson posted “Improved Simulation of Stabilizer Circuits”, later published in Physical Review A volume 70. Their abstract reports two kinds of results. First, an algorithm that avoids Gaussian elimination by storing extra information, at the cost of doubling the number of bits used to represent a state; their program CHP, they write, “can handle thousands of qubits easily”. Second, a complexity result: simulating stabilizer circuits is complete for the class ⊕L (parity-L), which suggests such circuits are probably not even universal for classical computation. So Clifford circuits are not only classically simulable but are likely weaker than an ordinary computer.",
        "The worked example below shows the scale of the saving.",
      ],
      worked: {
        title: "Memory needed to store a 50-qubit state, two ways",
        steps: [
          "State-vector method: 50 qubits have 2^50 ≈ 1.13 × 10^15 complex amplitudes. At 16 bytes per amplitude (two 8-byte numbers), that is about 1.8 × 10^16 bytes, roughly 18 petabytes.",
          "Stabilizer method with the Aaronson–Gottesman layout: 2n Pauli rows of 2n + 1 bits each. For n = 50 that is 100 × 101 = 10,100 bits.",
          "10,100 bits divided by 8 is 1,262.5 bytes, a little over one kilobyte. For n = 1,000 qubits: 2,000 × 2,001 = 4,002,000 bits, about 500 kilobytes, which fits easily in a phone’s memory. The state-vector size for 1,000 qubits, 2^1000 amplitudes, has no physical meaning as storage.",
          "The catch: this only works while every gate is a Clifford gate. One T gate breaks the rule that Pauli products map to single Pauli products, and the simple table no longer describes the state.",
        ],
      },
    },
    {
      heading: "Teleporting the hard gates",
      paras: [
        "In 1999 Gottesman and Isaac Chuang posted “Quantum Teleportation is a Universal Computational Primitive” on 2 August. Nature published it on 25 November 1999 under the title “Demonstrating the viability of universal quantum computation using teleportation and single-qubit operations”.",
        "Ordinary teleportation moves an unknown qubit from one place to another using a shared entangled pair, a Bell measurement and two bits of classical communication. The receiver ends up with the original state, up to a Pauli correction (X, Z, both or neither) that depends on the measurement result. Gottesman and Chuang asked what happens if the shared entangled state is first processed with a gate U. Then the receiver gets U applied to the teleported qubit, up to a correction that is U P U†, where P is the Pauli correction from ordinary teleportation.",
        "The trick works well when that correction is easy. If U is a Clifford gate, U P U† is another Pauli, which is trivial to fix. If U is in the next level up, which includes the T gate and the Toffoli gate, then U P U† is a Clifford gate, which is still easy for a fault-tolerant code. So the difficult gate is applied once, offline, to a special resource state, and the actual data only ever meets Bell measurements, Pauli and Clifford corrections. The paper’s abstract states that single-qubit operations, Bell-basis measurements and GHZ states would be enough for a universal quantum computer, and that the approach gives a systematic way to construct an infinite family of fault-tolerant gates and unifies earlier fault-tolerant protocols.",
        "The pattern: do the hard part once, on a resource state that can be checked before use, and let the data meet only easy operations.",
      ],
      worked: {
        title: "Why the T gate needs only a Clifford correction",
        steps: [
          "Write T = diag(1, e^{iπ/4}) and S = diag(1, i). Teleporting a qubit through the state T|+⟩ applies T, followed by a possible Pauli X error from the Bell measurement outcome.",
          "Moving the stray X past T leaves a correction equal to T X T†. Multiplying the matrices gives T X T† = [[0, e^{−iπ/4}], [e^{iπ/4}, 0]].",
          "Compare with e^{−iπ/4} S X: S X = [[0, 1], [i, 0]], and multiplying by e^{−iπ/4} gives [[0, e^{−iπ/4}], [i e^{−iπ/4}, 0]]. Since i × e^{−iπ/4} = e^{iπ/4}, the two matrices are identical.",
          "So the correction is S X up to an overall phase, which has no physical effect. S and X are both Clifford gates, which codes can apply cheaply.",
          "Repeat for a Z error: T commutes with Z, so a Z outcome needs only a Z correction. Every outcome is fixed with Clifford gates, so the only non-Clifford work is preparing T|+⟩ in advance.",
        ],
      },
    },
    {
      heading: "A qubit inside an oscillator: the GKP code",
      paras: [
        "On 8 August 2000 Gottesman, Alexei Kitaev and John Preskill posted “Encoding a qubit in an oscillator”, published in Physical Review A volume 64. Their codes are now called GKP codes, after the authors’ initials.",
        "An oscillator, such as a cavity mode or a trapped ion’s motion, is described by a position-like variable q and a momentum-like variable p, and typical noise shifts both by small random amounts. The GKP idea is to store a qubit in states that look like evenly spaced combs in q. Logical 0 has peaks at even multiples of a spacing, and logical 1 has peaks at odd multiples. Because of the uncertainty principle, a comb in q is also a comb in p, so the same construction protects against shifts in both variables at once.",
        "Error correction measures q and p modulo the comb spacing. A small shift moves every peak slightly off its grid point, and measuring the offset reveals the shift without revealing whether the peaks sit at even or odd sites, so the logical information survives. Shifting back repairs the state. The abstract describes this as using the non-commutative geometry of phase space to protect against shifts of the canonical variables.",
        "The paper made several further claims. In optics, once the encoded states exist, fault-tolerant universal computation can be done with linear optics, squeezing, homodyne detection and photon counting, but preparing the encoded states themselves requires nonlinear coupling between modes. The authors gave finite-dimensional versions that protect a d-level system against shifts in amplitude or phase. And they used their codes to derive lower bounds on how much quantum information Gaussian channels can carry.",
        "Ideal GKP states would need infinite energy, since a perfect comb has infinitely many, infinitely sharp peaks. Real versions use finite, squeezed peaks, so every real GKP qubit carries some built-in error.",
      ],
      worked: {
        title: "How small a random shift the square GKP code can absorb",
        steps: [
          "Use units with [q, p] = i, in which the vacuum has variance 1/2 in each variable. In the square GKP code the stabilizers shift q and p by 2√π ≈ 3.545, and logical X and Z shift by √π ≈ 1.772.",
          "Correction rounds a measured shift to the nearest multiple of √π. A shift u is corrected properly when |u| < √π/2 ≈ 0.886; a larger shift is rounded the wrong way and causes a logical error.",
          "Model the noise as a Gaussian shift with standard deviation σ = 0.3. The chance of |u| > 0.886 is erfc(0.886 / (0.3 × √2)) ≈ 0.0031, about 0.3 percent per variable per round.",
          "With σ = 0.2 the same formula gives about 9.4 × 10^−6, more than 300 times smaller. Halving the noise width does not halve the error rate; it cuts it by orders of magnitude.",
          "In squeezing language, a peak of variance σ² compared with the vacuum’s 1/2 is −10 log10(2σ²) decibels: σ = 0.3 is about 7.4 dB and σ = 0.2 is about 11.0 dB. This rough estimate ignores wrap-around beyond 3√π/2, which only lowers the error slightly.",
        ],
      },
    },
    {
      heading: "GKP codes in the laboratory",
      paras: [
        "The GKP paper was posted in 2000; the two experiments below were posted in 2018 and 2022. Their figures are claims made by the experimental teams, reported here as published.",
        "In July 2018 Christa Flühmann, Jonathan Home and colleagues posted “Encoding a qubit in a trapped-ion mechanical oscillator”. They stored a logical qubit in the motion of a single trapped calcium ion, controlled through the ion’s internal states. Their abstract reports state preparation and readout with an average square fidelity of 87.3 ± 0.7 percent, Pauli gates with process fidelities of about 97 percent, and continuous rotations, carried out by gate teleportation, with fidelities of about 89 percent. That last detail uses Gottesman and Chuang’s 1999 trick inside an oscillator code he co-invented.",
        "In November 2022 V. V. Sivak and colleagues at Yale, a team that included Steven Girvin, Robert Schoelkopf and Michel Devoret, posted “Real-time quantum error correction beyond break-even”. They encoded a GKP qubit in a microwave mode of a superconducting cavity, controlled by a transmon. The full text reports that the error-corrected GKP qubit decayed at a rate of one per 1.82 milliseconds, against one per 800 microseconds for the best passive encoding in the same oscillator, the simple |0⟩ and |1⟩ photon-number qubit. The abstract gives the coherence gain as G = 2.27 ± 0.07 and credits better fabrication and a model-free reinforcement-learning agent that tuned the correction circuit.",
        "Break-even is a symbolic line: it means the encoded, error-corrected qubit lives longer than the best unprotected qubit available in the same device. Sivak and colleagues claim a GKP qubit that outlives every component used to build it. It is one logical qubit protected as a memory, not a fault-tolerant computer, but it shows the 2000 proposal describes a workable code.",
      ],
      table: {
        caption: "From proposal to experiment: dated milestones of the GKP code (figures as reported in each paper’s abstract or text)",
        head: ["Date posted", "Work", "Platform", "Reported figure"],
        rows: [
          ["August 2000", "Gottesman, Kitaev, Preskill: “Encoding a qubit in an oscillator”", "Theory, any oscillator", "Corrects shifts in q and p; nonlinear coupling needed to prepare states"],
          ["July 2018", "Flühmann, Home et al.", "Motion of one trapped calcium ion", "Preparation and readout 87.3 ± 0.7%; Pauli gates about 97%"],
          ["July 2018", "Same paper, rotations by gate teleportation", "Trapped ion", "Rotation fidelities about 89%"],
          ["November 2022", "Sivak et al., Yale", "Superconducting cavity with transmon", "Gain G = 2.27 ± 0.07 over best component"],
          ["November 2022", "Same paper, lifetimes", "Superconducting cavity", "1.82 ms (GKP) against 800 μs (best passive)"],
        ],
      },
    },
    {
      heading: "Perimeter, industry and the return to Maryland",
      paras: [
        "After a Clay Mathematics Institute long-term prize fellowship at UC Berkeley in 2001 and 2002, Gottesman joined the faculty of the Perimeter Institute for Theoretical Physics in Waterloo, Ontario, in 2002 and stayed nineteen years. His CV lists CIFAR appointments in quantum information processing from 2003, promotion to CIFAR Senior Fellow in 2008, and election as a Fellow of the American Physical Society in 2013.",
        "One question from this period was how expensive fault tolerance must be. In standard threshold schemes, longer computations need stronger protection, so the number of physical qubits per logical qubit keeps growing. On 10 October 2013 he posted “Fault-Tolerant Quantum Computation with Constant Overhead”, whose abstract states that in a common model of fault tolerance the ratio of physical to logical qubits can stay bounded by a constant for large circuits, using quantum low-density parity-check (LDPC) codes, in which each check touches only a few qubits. It is an asymptotic statement, not a blueprint.",
        "Other work ranged further. His CV lists US patents on quantum error-correcting codes, on quantum digital signatures with Isaac Chuang and on a quantum key system with Hoi-Kwong Lo. In July 2011 he, Thomas Jennewein and Sarah Croke posted “Longer-Baseline Telescopes Using Quantum Repeaters”, published in Physical Review Letters volume 109. An optical interferometer’s resolution improves roughly as wavelength divided by the distance between its telescopes, so 550-nanometre light over a 100-metre baseline resolves about 1.1 milliarcseconds and over 10 kilometres about 0.011. The limit is losing faint light in transit, and the paper proposed quantum repeaters to remove it in principle.",
        "From 2017 to 2021 he was also a senior scientist at Quantum Benchmark Inc., then a master scientist at Keysight Technologies until 2023. The UMD profile credits this period with a practical method for testing whether a fault-tolerance protocol actually helps on today’s noisy machines, and his CV lists a pending patent application on identifying coherent errors.",
        "In 2021 he returned to Maryland as the first Brin Family Endowed Professor in Theoretical Computer Science and a Fellow of QuICS, the Joint Center for Quantum Information and Computer Science. The UMD profile quotes co-director Yi-Kai Liu: “Gottesman is ubiquitous.” On 1 July 2024 he became co-director of QuICS for a five-year term, sharing the role with Liu and succeeding Andrew Childs. His QuICS page lists courses on quantum information, error correction, complexity and cryptography, and 2026 papers including one on Majorana-based codes and one on interferometry with quantum memories, a return to the telescope idea.",
      ],
    },
    {
      heading: "What the work did not show, and where it stands",
      paras: [
        "A formalism does not choose a code. The stabilizer framework makes candidates easy to write down and check, but questions such as how fast a decoder can turn a syndrome into a correction, or how a code copes with errors correlated across many qubits, need separate tools.",
        "The Gottesman–Knill theorem has a precise scope: Clifford gates, Pauli measurements, stabilizer inputs and classical feedback. It does not say entanglement is useless, and it says nothing either way about circuits with only a few non-Clifford gates. It marks the edge of a provably easy case, not a proof that everything beyond it is hard.",
        "Gate teleportation moves the difficulty of non-Clifford gates rather than removing it, because the resource states it consumes must themselves be prepared with high fidelity. The 1999 paper made that cost modular, not small.",
        "The GKP code’s limit is energy. Ideal code states are unphysical, and finite approximations carry an intrinsic error set by how much squeezing is achieved. The 2022 Yale experiment beat break-even with one logical memory; it did not demonstrate a large fault-tolerant GKP computer. The constant-overhead result is likewise asymptotic and does not say how many qubits a given algorithm needs on a given device.",
        "Within those limits, Gottesman’s methods are the common vocabulary of the field. Codes are specified by stabilizer generators, large code tests rely on stabilizer simulation, non-Clifford gates are treated as teleported resource states, and oscillator codes descended from the 2000 paper are built in superconducting and trapped-ion laboratories.",
      ],
    },
  ],
  keyContributions: [
    {
      title: "Stabilizer formalism for quantum codes",
      year: "1996",
      description:
        "Described quantum error-correcting codes by a group of commuting Pauli products that leave every encoded state unchanged, turning code design and error analysis into binary bookkeeping. His 1996 Physical Review A paper used the method to build an infinite family of single-error-correcting codes on 2^j qubits that reach the quantum Hamming bound, and the same language is how most later codes are written down.",
    },
    {
      title: "General theory of fault-tolerant gates",
      year: "1997",
      description:
        "Showed in “A Theory of Fault-Tolerant Quantum Computation” that the symmetries of a code’s stabilizer reveal which gates it can apply without spreading errors, and that fault-tolerant universal computation is possible with any stabilizer code. The paper worked through examples including the five-qubit code and made it routine to ask which logical gates a new code supports transversally, a question every code proposal still answers.",
    },
    {
      title: "Gottesman–Knill theorem and stabilizer simulation",
      year: "1998",
      description:
        "Stated, in his 1998 Heisenberg-representation paper and credited to Knill by private communication, that circuits of Clifford gates with Pauli measurements and classical feedback can be simulated efficiently on a classical computer. With Scott Aaronson in 2004 he gave a faster algorithm, implemented as CHP, and proved stabilizer simulation complete for parity-L.",
    },
    {
      title: "Quantum gate teleportation",
      year: "1999",
      description:
        "With Isaac Chuang, showed in Nature that a gate can be applied by teleporting a qubit through a specially prepared entangled state, leaving only Pauli or Clifford corrections. Single-qubit operations, Bell measurements and GHZ states then suffice for universal computation. The method gives an infinite family of fault-tolerant gates and underlies the resource-state approach to non-Clifford gates in current fault-tolerance plans.",
    },
    {
      title: "GKP code: a qubit in an oscillator",
      year: "2000",
      description:
        "With Alexei Kitaev and John Preskill, encoded a qubit in comb-like states of a single oscillator that protect against small shifts of position and momentum. The paper showed fault-tolerant universal computation with linear optics, squeezing, homodyne detection and photon counting once encoded states exist. Trapped-ion and superconducting experiments later built such codes, with a Yale team reporting a GKP memory beyond break-even.",
    },
    {
      title: "Fault tolerance with constant overhead",
      year: "2013",
      description:
        "Proved that in a common model of fault tolerance, quantum low-density parity-check codes let the ratio of physical to logical qubits stay bounded by a constant as circuits grow. In standard threshold schemes the overhead grows with the computation’s length. The result is asymptotic rather than a hardware design, and the UMD profile names LDPC codes as a theme he continues to pursue.",
    },
  ],
  honors: [
    { year: "1991", name: "Junior Phi Beta Kappa, Harvard" },
    { year: "1992", name: "NSF Graduate Fellowship" },
    { year: "2000", name: "Clay Mathematics Institute Long-Term Prize Fellowship" },
    { year: "2003", name: "CIFAR Scholar in Quantum Information Processing (renewed 2007 and 2013)" },
    { year: "2003", name: "MIT Technology Review TR100 Top Young Innovator" },
    { year: "2008", name: "CIFAR Senior Fellow" },
    { year: "2013", name: "Fellow of the American Physical Society" },
    { year: "2021", name: "First Brin Family Endowed Professor in Theoretical Computer Science, University of Maryland" },
  ],
  publications: [
    { title: "A Class of Quantum Error-Correcting Codes Saturating the Quantum Hamming Bound", year: "1996", venue: "Physical Review A 54, 1862", url: "https://arxiv.org/abs/quant-ph/9604038" },
    { title: "A Theory of Fault-Tolerant Quantum Computation", year: "1997", venue: "Physical Review A 57, 127", url: "https://arxiv.org/abs/quant-ph/9702029" },
    { title: "The Heisenberg Representation of Quantum Computers", year: "1998", venue: "arXiv quant-ph/9807006 (Los Alamos preprint LAUR-98-2848)", url: "https://ar5iv.labs.arxiv.org/html/quant-ph/9807006" },
    { title: "Demonstrating the viability of universal quantum computation using teleportation and single-qubit operations (with Isaac L. Chuang)", year: "1999", venue: "Nature 402, 390–393", url: "https://www.nature.com/articles/46503" },
    { title: "Encoding a qubit in an oscillator (with Alexei Kitaev and John Preskill)", year: "2000", venue: "Physical Review A 64, 012310", url: "https://arxiv.org/abs/quant-ph/0008040" },
    { title: "Improved Simulation of Stabilizer Circuits (with Scott Aaronson)", year: "2004", venue: "Physical Review A 70, 052328", url: "https://arxiv.org/abs/quant-ph/0406196" },
    { title: "Longer-Baseline Telescopes Using Quantum Repeaters (with Thomas Jennewein and Sarah Croke)", year: "2011", venue: "Physical Review Letters 109, 070503", url: "https://arxiv.org/abs/1107.2939" },
    { title: "Fault-Tolerant Quantum Computation with Constant Overhead", year: "2013", venue: "arXiv:1310.2984", url: "https://arxiv.org/abs/1310.2984" },
  ],
  legacy: [
    "The most visible legacy is a vocabulary: list stabilizer generators, work out which Pauli errors they detect, ask which Clifford gates act transversally. Those steps follow Gottesman’s 1996 and 1997 papers, and the UMD profile notes that his notes on stabilizer codes are widely referenced.",
    "The Gottesman–Knill theorem gave the field both a tool and a boundary. As a tool, it lets researchers simulate the error-correction circuits of thousands of qubits on ordinary computers, which is how thresholds and decoders are tested. As a boundary, it shows that any quantum speed-up must come from resources outside the Clifford group, which is why non-Clifford gates are treated as the scarce and costly part of every fault-tolerance budget.",
    "The GKP code shows how long a theoretical idea can wait. Posted in 2000, it reached trapped-ion experiments in 2018, and in 2022 a Yale team reported a GKP memory that outlived every part used to build it, with rotations in the 2018 work done by gate teleportation, joining two of his ideas. Since 2024 he has co-directed QuICS, where he teaches quantum error correction.",
  ],
  misconceptions: [
    {
      myth: "The Gottesman–Knill theorem says entangled quantum circuits can always be simulated classically.",
      fact: "It covers a specific class: Clifford gates, Pauli measurements, stabilizer input states and classical control based on measurement results. Such circuits can produce highly entangled states and still be simulated efficiently. Adding a single type of non-Clifford gate, such as a T gate or a Toffoli gate, breaks the guarantee, and full universality needs exactly that addition.",
    },
    {
      myth: "Gottesman alone invented stabilizer codes, and nobody else had the idea.",
      fact: "The University of Maryland’s 2021 profile notes that researchers at AT&T Research and the Institute for Defense Analyses developed an equivalent approach independently at around the same time. Gottesman’s papers developed the formalism in the form used on this page and extended it to fault-tolerant gates and classical simulation.",
    },
    {
      myth: "The GKP code was invented by experimentalists in the 2010s.",
      fact: "It was proposed in theory by Gottesman, Kitaev and Preskill in a paper posted in August 2000. Experiments came much later: a trapped-ion demonstration by Jonathan Home and colleagues was posted in 2018 and a Yale superconducting experiment beyond break-even was posted in 2022.",
    },
  ],
  faq: [
    {
      q: "What is the stabilizer formalism in simple terms?",
      a: "It is a way to describe certain quantum states and codes by listing the Pauli operators that leave them unchanged instead of listing amplitudes. A state of n qubits needs 2^n amplitudes, but a stabilizer state needs only n operators, each written with about 2n bits. For a code, measuring those operators reveals errors without revealing the stored data. Gottesman developed this approach in papers posted in 1996 and 1997, and it is now the standard way codes are written down.",
    },
    {
      q: "What exactly does the Gottesman–Knill theorem state?",
      a: "In the form given in Gottesman’s 1998 paper, where it is called Knill’s theorem, a quantum computer that uses only Clifford gates, measurements of Pauli operators, and Clifford gates chosen according to earlier measurement results can be perfectly simulated in polynomial time on a probabilistic classical computer. The Clifford group is generated by the Hadamard gate, the phase gate and CNOT. Adding a gate such as Toffoli or a π/8 rotation gives universal quantum computation, beyond the theorem’s reach.",
    },
    {
      q: "What is gate teleportation and why does it matter?",
      a: "Gate teleportation applies a gate to a qubit by teleporting the qubit through an entangled state that already has the gate built in. The receiver then needs only a correction, which is a Pauli for Clifford gates and a Clifford gate for gates such as T or Toffoli. Gottesman and Isaac Chuang published the idea in Nature in November 1999. It lets hard gates be prepared offline as resource states, an approach central to most fault-tolerance plans.",
    },
    {
      q: "What is a GKP qubit?",
      a: "A GKP qubit, named after Gottesman, Kitaev and Preskill, stores one qubit in a single oscillator, such as a cavity mode or an ion’s motion. The logical states look like evenly spaced combs in position and momentum, so a small random shift can be measured and undone without disturbing the stored information. The theory paper was posted in August 2000. Ideal GKP states need infinite energy, so experiments use squeezed approximations that carry some built-in error.",
    },
    {
      q: "Where did Daniel Gottesman study, and who supervised him?",
      a: "According to his CV, he received a BA in physics from Harvard in 1992, summa cum laude, and a PhD in physics from Caltech in 1997, with John Preskill as his adviser. The University of Maryland’s profile adds that he arrived at Caltech intending to work on quantum gravity before moving to quantum information, a field that grew at Caltech after Peter Shor’s 1994 factoring algorithm.",
    },
    {
      q: "Where does Daniel Gottesman work now?",
      a: "Since 2021 he has been the Brin Family Endowed Professor in Theoretical Computer Science at the University of Maryland, College Park, and a Fellow of the Joint Center for Quantum Information and Computer Science (QuICS). On 1 July 2024 he became co-director of QuICS for a five-year term. Before that he spent 2002 to 2021 on the faculty of the Perimeter Institute in Waterloo, Canada.",
    },
    {
      q: "What does constant-overhead fault tolerance mean?",
      a: "In standard fault-tolerance schemes, the number of physical qubits per logical qubit grows as computations get longer. Gottesman’s 2013 paper showed that, in a common theoretical model, quantum low-density parity-check codes can keep that ratio bounded by a constant for large circuits. It is an asymptotic result rather than a specific device design, and the University of Maryland’s profile names LDPC codes as a theme he continues to pursue.",
    },
    {
      q: "What is Gottesman’s nationality and when was he born?",
      a: "None of the official pages we checked states his date of birth, place of birth or citizenship, so this profile does not give them. The University of Maryland’s profile says he grew up in Montgomery County, Maryland, and his career has been spent in the United States and Canada. QuantumAtlas does not infer nationality from where someone grew up or works.",
    },
    {
      q: "Did Gottesman work on anything outside error correction?",
      a: "Yes. His listed interests include quantum cryptography and quantum complexity. His CV shows US patents on quantum digital signatures with Isaac Chuang and on a quantum key system with Hoi-Kwong Lo. In 2011 he co-proposed, with Thomas Jennewein and Sarah Croke, using quantum repeaters for longer-baseline optical telescopes, an idea a 2026 paper on his QuICS page revisits.",
    },
  ],
  famousQuote: {
    text: "It just seemed like, in the end, whatever I did, it wouldn’t definitively solve the problem.",
    source: "Daniel Gottesman, on leaving quantum gravity as a graduate student, quoted by the University of Maryland Department of Computer Science (2021)",
  },
  related: [
    { label: "Stabilizer codes", href: "/dictionary/stabilizer-code" },
    { label: "Gottesman–Knill theorem", href: "/dictionary/gottesman-knill-theorem" },
    { label: "GKP qubit", href: "/dictionary/gkp-qubit" },
    { label: "Gate teleportation", href: "/dictionary/gate-teleportation" },
    { label: "The Clifford group", href: "/learn/the-clifford-group" },
    { label: "Magic states", href: "/dictionary/magic-state" },
    { label: "Threshold theorem", href: "/dictionary/threshold-theorem" },
    { label: "Quantum error correction lesson", href: "/learn/quantum-error-correction" },
    { label: "Stabilizer formalism lab", href: "/stabilizer-formalism-lab" },
    { label: "Surface code lab", href: "/surface-code-lab" },
  ],
  relatedPeople: ["john-preskill", "emanuel-knill", "alexei-kitaev", "isaac-chuang", "scott-aaronson", "andrew-childs"],
  reviewed: "December 2026",
  sources: [
    {
      title: "Daniel Gottesman: CV (University of Maryland personal page)",
      url: "https://www.cs.umd.edu/~dgottesm/resume.html",
      note: "Degrees and adviser (Harvard BA 1992, Caltech PhD 1997 with John Preskill), every position with dates, honours with years, Olympiad record, patents and commentary pieces. Gives no birth date, birthplace or citizenship.",
    },
    {
      title: "After a Three-Decade Odyssey, Noted Quantum Error Correction Theorist Returns to Maryland (UMD Department of Computer Science)",
      url: "https://www.cs.umd.edu/node/21903",
      note: "Upbringing in Montgomery County, parents at NIH, early interest in science, summer with Sankar Das Sarma, move from quantum gravity to quantum information, independent stabilizer work at AT&T and IDA, Knill’s part in the theorem, and the quotes used here.",
    },
    {
      title: "Gottesman Assumes New Role as Co-Director of QuICS (UMIACS news, 2 July 2024)",
      url: "https://www.umiacs.umd.edu/news-events/news/gottesman-assumes-new-role-co-director-quics",
      note: "Co-director appointment effective 1 July 2024 for five years, shared with Yi-Kai Liu, succeeding Andrew Childs; summary of education, postdocs and research areas; his quoted remark.",
    },
    {
      title: "Daniel Gottesman (QuICS people page)",
      url: "https://www.quics.umd.edu/people/daniel-gottesman",
      note: "Current title as Brin Family Professor and QuICS co-director, research interests, courses taught, and recent publications listed for 2026 (Majorana codes, low-depth symmetrization, interferometry with quantum memories).",
    },
    {
      title: "A Class of Quantum Error-Correcting Codes Saturating the Quantum Hamming Bound (arXiv quant-ph/9604038)",
      url: "https://arxiv.org/abs/quant-ph/9604038",
      note: "Posting date 29 April 1996, journal reference Physical Review A 54 (1996) 1862, and the code family storing n − j − 2 qubits in 2^j qubits that corrects any single error.",
    },
    {
      title: "A Theory of Fault-Tolerant Quantum Computation (arXiv quant-ph/9702029)",
      url: "https://arxiv.org/abs/quant-ph/9702029",
      note: "Posting date 12 February 1997, DOI for Physical Review A 57, 127, and the abstract’s claims: fault-tolerant operations from stabilizer symmetries, universality for any stabilizer code, five-qubit code example.",
    },
    {
      title: "The Heisenberg Representation of Quantum Computers (arXiv HTML full text, quant-ph/9807006)",
      url: "https://ar5iv.labs.arxiv.org/html/quant-ph/9807006",
      note: "Full text read: Los Alamos T-6 affiliation and preprint number, the statement labelled Knill’s theorem with credit by private communication, generators of the Clifford group, and 2n + 1 bits per tracked operator. Posting date 1 July 1998 checked on the arXiv abstract page.",
    },
    {
      title: "Demonstrating the viability of universal quantum computation using teleportation and single-qubit operations (Nature)",
      url: "https://www.nature.com/articles/46503",
      note: "Title, authors Gottesman and Chuang, Nature volume 402, pages 390–393, publication date 25 November 1999, and the abstract’s claims about Bell measurements, GHZ states and fault-tolerant gates. arXiv version (quant-ph/9908010, posted 2 August 1999) also checked.",
    },
    {
      title: "Encoding a qubit in an oscillator (arXiv quant-ph/0008040)",
      url: "https://arxiv.org/abs/quant-ph/0008040",
      note: "Authors Gottesman, Kitaev and Preskill, posting date 8 August 2000, DOI for Physical Review A 64, 012310, and the abstract’s claims on shift errors, linear-optics computation, nonlinear state preparation, d-level versions and Gaussian channel capacity.",
    },
    {
      title: "Improved Simulation of Stabilizer Circuits (arXiv quant-ph/0406196)",
      url: "https://arxiv.org/abs/quant-ph/0406196",
      note: "Authors Aaronson and Gottesman, posting date 25 June 2004, DOI for Physical Review A 70, 052328, factor-2 memory trade-off, CHP handling thousands of qubits, and parity-L completeness.",
    },
    {
      title: "Longer-Baseline Telescopes Using Quantum Repeaters (arXiv 1107.2939)",
      url: "https://arxiv.org/abs/1107.2939",
      note: "Authors Gottesman, Jennewein and Croke, posting date 14 July 2011, DOI for Physical Review Letters 109, 070503, and the proposal to use quantum repeaters to extend interferometer baselines.",
    },
    {
      title: "Fault-Tolerant Quantum Computation with Constant Overhead (arXiv 1310.2984)",
      url: "https://arxiv.org/abs/1310.2984",
      note: "Posting date 10 October 2013 and the abstract’s claim that quantum LDPC codes give a constant ratio of physical to logical qubits for large circuits in a common fault-tolerance model.",
    },
    {
      title: "Encoding a qubit in a trapped-ion mechanical oscillator (arXiv 1807.01033)",
      url: "https://arxiv.org/abs/1807.01033",
      note: "Authors from Jonathan Home’s group, posting date 3 July 2018, calcium-ion platform, and the reported fidelities: 87.3 ± 0.7% preparation and readout, about 97% Pauli gates, about 89% rotations by gate teleportation.",
    },
    {
      title: "Real-time quantum error correction beyond break-even (arXiv 2211.09116)",
      url: "https://arxiv.org/abs/2211.09116",
      note: "Posting date 16 November 2022, DOI 10.1038/s41586-023-05782-6, and the abstract’s reported coherence gain G = 2.27 ± 0.07 over the best component, credited to fabrication and reinforcement learning.",
    },
    {
      title: "Real-time quantum error correction beyond break-even (arXiv HTML full text)",
      url: "https://ar5iv.labs.arxiv.org/html/2211.09116",
      note: "Full text read for the Yale authors, the GKP encoding in a superconducting cavity with a transmon, and the lifetimes 1.82 ms for the GKP qubit against 800 μs for the best passive encoding.",
    },
  ],
};
