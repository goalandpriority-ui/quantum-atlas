import type { Person } from "../people";

export const person: Person = {
  slug: "avinatan-hassidim",
  name: "Avinatan Hassidim",
  nationality: "Not stated in the sources we checked",
  field: "Theoretical computer science: quantum algorithms, then algorithmic game theory and market design",
  affiliations: [
    "Hebrew University of Jerusalem (bachelor’s and master’s 2001, PhD awarded 2009)",
    "MIT Research Laboratory of Electronics (two years as a Keck fellow)",
    "Bar-Ilan University, Department of Computer Science (faculty)",
    "Google Research",
  ],
  era: "algorithms",
  shortBio:
    "Computer scientist at Bar-Ilan University and Google; the middle H in HHL, the 2008 quantum algorithm for linear systems of equations.",
  whyTheyMatter:
    "Avinatan Hassidim is one of the three authors of the Harrow–Hassidim–Lloyd (HHL) algorithm, posted in November 2008 while he was at MIT’s Research Laboratory of Electronics. HHL showed that a quantum computer can, under strict conditions, produce a quantum state proportional to the solution of a sparse, well-conditioned linear system in time that grows only with the logarithm of the system size. The paper also proved that matrix inversion captures the full power of quantum computation. HHL became the starting point for quantum linear algebra and much of quantum machine learning, and debate about its fine print shaped how the field judges speed-up claims. Around it, Hassidim wrote on quantum Byzantine agreement, quantum interactive proofs and quantum money, and he later moved to market design and Google Research.",
  life: [
    { year: "1999", event: "Begins undergraduate studies at the Hebrew University of Jerusalem in October, according to the university research portal of Bar-Ilan University." },
    { year: "2001", event: "Receives a bachelor’s degree and a master’s degree from the Hebrew University of Jerusalem; the Bar-Ilan research portal lists both as awarded on 1 July 2001." },
    { year: "2004", event: "Starts doctoral studies at the Hebrew University of Jerusalem in October." },
    { year: "2005", event: "With Michael Ben-Or presents “Fast quantum byzantine agreement” at the ACM Symposium on Theory of Computing (pages 481–485): agreement in a constant expected number of rounds, tolerating fewer than one third faulty players." },
    { year: "2007", event: "On 24 March, with Ben-Or, posts a paper on noisy binary search that gives an error-free quantum search of an ordered list with expected cost below (log₂ n)/3 queries." },
    { year: "2008", event: "On 24 June, with Ben-Or and Haran Pilpel, posts a paper showing that every NEXP language has a two-prover, two-round quantum interactive proof when unentangled provers may talk to each other classically." },
    { year: "2008", event: "On 19 November posts “Quantum algorithm for solving linear systems of equations” with Aram Harrow and Seth Lloyd; his affiliation is given as the MIT Research Laboratory of Electronics." },
    { year: "2009", event: "The HHL paper appears in Physical Review Letters, volume 103, article 150502, in October." },
    { year: "2009", event: "His PhD from the Hebrew University is recorded as awarded on 30 September; a Google Research Tel Aviv speaker page instead gives 2008 for his PhD in quantum computing." },
    { year: "2009", event: "On 21 December posts “Quantum state restoration and single-copy tomography” with Edward Farhi, David Gosset, Andrew Lutomirski, Daniel Nagaj and Peter Shor." },
    { year: "2010", event: "On 28 April posts “Quantum money from knots” with Farhi, Gosset, Lutomirski and Shor, an MIT Center for Theoretical Physics report (MIT CTP-4146)." },
    { year: "2011", event: "Receives the SIGMETRICS 2011 Best Paper award, as listed on a Google Research Tel Aviv speaker page." },
    { year: "2011", event: "Teaches “Mechanism Design Without Money” at Bar-Ilan University in the 2011–2012 academic year, according to his departmental home page." },
    { year: "2012", event: "Named runner-up for the INFOCOM 2012 Best Paper award; he is runner-up again for INFOCOM 2013." },
    { year: "2026", event: "Appears as a co-author on “Accelerating scientific discovery with Co-Scientist” in Nature, volume 655, one of several 2026 papers listed on his Bar-Ilan research profile." },
  ],
  story: [
    {
      heading: "Training in Jerusalem",
      paras: [
        "Hassidim’s formal education took place at the Hebrew University of Jerusalem. The research portal of Bar-Ilan University, where he later joined the faculty, lists an undergraduate programme that began in October 1999, a bachelor’s degree and a master’s degree both recorded as awarded on 1 July 2001, and a doctorate that ran from October 2004 to September 2009, with the award date given as 30 September 2009. A speaker biography on a Google Research Tel Aviv events page describes the doctorate as a PhD in quantum computing from the Hebrew University and dates it to 2008. The two pages disagree by a year; the university record is the more formal of the two, and the difference may simply reflect the gap between finishing a thesis and the formal award.",
        "During the doctoral years his most frequent collaborator was Michael Ben-Or, also at the Hebrew University. Their joint papers show the shape of Hassidim’s early interests. They are not about building qubits. They ask what quantum information changes in classic problems of theoretical computer science: reaching agreement among unreliable processors, searching a sorted list when answers can be wrong, and checking a proof supplied by untrusted provers. Each question has a well-understood classical answer, and each paper looks for a precise place where quantum resources move the boundary.",
        "This style, taking a crisp classical problem and asking exactly what quantum mechanics buys, carries straight into the linear systems paper. HHL is not a new physical effect. It is a careful accounting of what a quantum computer can do with a matrix, what it cannot do, and which assumptions are needed to make the accounting work.",
        "The sources we checked do not name his doctoral adviser, his place of birth or his year of birth, so this profile leaves them out. They also do not describe his life before university, and we do not guess at it.",
      ],
    },
    {
      heading: "Quantum Byzantine agreement with Michael Ben-Or",
      paras: [
        "The Byzantine agreement problem asks a group of n processors, some of which may be faulty or malicious, to agree on a single bit. The honest processors must all output the same value, and if they all started with the same input, that must be the value they agree on. The faulty ones can lie, send different messages to different players, and coordinate with each other. Classical randomised protocols exist, but against a strong adversary that sees everything and can choose which players to corrupt as the protocol runs, the number of communication rounds they need grows with n.",
        "Ben-Or and Hassidim’s paper “Fast quantum byzantine agreement”, published in the proceedings of the 2005 ACM Symposium on Theory of Computing, showed that quantum communication removes that growth. Their protocol reaches agreement in O(1) expected rounds, a constant independent of the number of players, against a full-information, dynamic adversary. In the synchronous model, where messages arrive in lockstep rounds, it tolerates t < n/3 faulty players, which is the best possible threshold for Byzantine agreement. In the asynchronous model, where messages can be delayed arbitrarily, it tolerates t < n/4. The abstract contrasts this with a classical lower bound: with a linear number of faults, synchronous classical protocols against this adversary need a number of rounds that grows faster than √n / log n.",
        "The quantum ingredient is, in essence, a source of shared randomness that the adversary cannot bias. Classically, the hard part of fast agreement is generating randomness that every honest player sees and that the cheaters cannot predict or steer. Quantum states can be distributed and checked so that a dishonest party who tampers with them is caught with good probability, which lets the honest majority flip a fair common coin in a constant number of rounds. Once such a coin exists, standard agreement techniques finish the job quickly.",
        "The result is a clean example of a quantum advantage that has nothing to do with factoring or simulation. It is a gain in a distributed protocol, measured in rounds of communication rather than in computation time.",
      ],
      worked: {
        title: "Worked example: how many traitors can each setting survive?",
        steps: [
          "Take n = 10 processors. In the synchronous model the protocol needs t < n/3 = 10/3 ≈ 3.33, so up to t = 3 faulty processors are tolerated.",
          "In the asynchronous model the bound is t < n/4 = 2.5, so up to t = 2 faulty processors are tolerated.",
          "Now take n = 100. Synchronous: t < 33.3, so 33 faults. Asynchronous: t < 25, so 24 faults.",
          "Rounds: the quantum protocol needs a constant expected number of rounds for both n = 10 and n = 100. The classical lower bound quoted in the abstract grows with n: for n = 100, √n / log₂ n = 10 / 6.64 ≈ 1.5, and for n = 1,000,000 it is 1,000 / 19.9 ≈ 50, so the classical cost keeps climbing while the quantum cost does not.",
        ],
      },
      table: {
        caption: "Fault tolerance of the Ben-Or–Hassidim protocol (STOC 2005) for sample group sizes",
        head: ["Players n", "Synchronous: max faulty (t < n/3)", "Asynchronous: max faulty (t < n/4)"],
        rows: [
          ["4", "1", "0"],
          ["10", "3", "2"],
          ["31", "10", "7"],
          ["100", "33", "24"],
        ],
      },
    },
    {
      heading: "Searching a sorted list when answers can be wrong",
      paras: [
        "Binary search finds an item in a sorted list of n entries with about log₂ n comparisons: each comparison halves the range. In 2007 Ben-Or and Hassidim studied what happens when each comparison may be wrong. Their arXiv paper, later retitled “Quantum Search in an Ordered List via Adaptive Learning”, treats noisy binary search as a learning problem. The searcher keeps a probability distribution over where the target might be and, after each noisy answer, updates it with Bayes’ rule. Each new question is chosen to split the current distribution, not the current interval.",
        "The paper covers two noise models. In one, each comparison is wrong with probability 1 − p. In the other, comparisons at each stage are run in parallel and the stage returns a noisy answer. For both, the authors give a classical algorithm that is optimal up to an additive O(log log n) term and prove matching information-theoretic lower bounds. In other words, they show that the Bayesian learner wastes almost nothing compared with the limit set by how much information a noisy answer can carry.",
        "The quantum part connects to a 1999 paper by Edward Farhi and co-authors (cited in the abstract as FGGS99) on quantum search in an ordered list. A quantum algorithm for that problem can be built from small blocks that each behave like a noisy comparison. Plugging the optimal Bayesian strategy into that framework gives an error-free quantum algorithm for ordered search whose expected number of queries is below (log₂ n)/3. That is a constant-factor improvement over classical binary search, not an exponential one, and constant factors are exactly what this problem allows: it is known that quantum computers cannot search a sorted list with a number of queries that grows more slowly than a constant times log n.",
        "The paper is a good reminder that many quantum speed-ups are modest and precise. A factor of three on a problem that is already logarithmic is small in absolute terms, yet proving it requires both a clever algorithm and an argument that the classical side cannot do better.",
      ],
      worked: {
        title: "Worked example: classical versus quantum ordered search",
        steps: [
          "Let the list have n = 2²⁰ = 1,048,576 sorted entries.",
          "Classical binary search with error-free comparisons needs log₂ n = 20 comparisons in the worst case.",
          "The Ben-Or–Hassidim quantum algorithm has expected query count below (log₂ n)/3 = 20/3 ≈ 6.7.",
          "For n = 2⁴⁰ (about 1.1 trillion entries), classical needs 40 comparisons and the quantum bound is below 40/3 ≈ 13.3.",
          "The ratio stays near 3 at every size: the gain is a constant factor, which is the most that ordered search permits.",
        ],
      },
    },
    {
      heading: "Provers that may talk to each other",
      paras: [
        "An interactive proof is a conversation in which a powerful but untrusted prover tries to convince a limited verifier that a statement is true. With several provers who cannot communicate, the verifier can cross-examine them, much as police question suspects in separate rooms. The classical result MIP = NEXP says that two such provers can convince a polynomial-time verifier of any statement in NEXP, the class of problems solvable in nondeterministic exponential time. The separation between provers is essential: if they could coordinate their answers, cross-examination would lose its force.",
        "Quantum mechanics complicates this picture in two ways. Provers might share entanglement, which can help them correlate answers without talking. And the messages between verifier and provers might be quantum. In June 2008 Ben-Or, Hassidim and Haran Pilpel posted “Quantum Multi Prover Interactive Proofs with Communicating Provers”, which looks at an unusual variant. The provers share no entanglement and the verifier exchanges quantum messages with them, but the provers are allowed to send each other classical messages freely.",
        "Classically, provers who can talk freely are no better than a single prover, so the system would collapse to the power of a single-prover interactive proof. The paper shows that quantum communication rescues the verifier: any NEXP language can still be recognised with two provers, two rounds and a constant gap between completeness and soundness. The verifier’s quantum messages carry information that classical chatter between the provers cannot fully share, because unknown quantum states cannot be copied and sent as classical data. The abstract notes that before this work there was no efficient scheme for NEXP in the unentangled quantum setting apart from one earlier result.",
        "This paper sits close to the HHL period in time but far from it in subject. It shows that Hassidim’s quantum work in 2008 ranged across complexity theory, distributed computing and algorithms, and that the no-cloning principle was a tool he used repeatedly, as it would be again in the quantum money papers two years later.",
      ],
    },
    {
      heading: "MIT and the linear systems collaboration",
      paras: [
        "After Jerusalem, Hassidim spent two years at the MIT Research Laboratory of Electronics as a Keck fellow, according to the Google Research Tel Aviv speaker biography. The linear systems paper lists him at “MIT - Research Laboratory for Electronics”. Seth Lloyd is listed at the same laboratory and at MIT’s Department of Mechanical Engineering, and Aram Harrow at the Department of Mathematics of the University of Bristol. MIT’s institutional repository files the published version under the Department of Mechanical Engineering and the Research Laboratory of Electronics.",
        "The paper was submitted to arXiv on 19 November 2008 under the title “Quantum algorithm for solving linear systems of equations”. A revised third version is dated 30 September 2009, and the journal version, titled “Quantum Algorithm for Linear Systems of Equations”, appeared in Physical Review Letters, volume 103, article 150502, in October 2009. The authors’ initials gave the method its usual name, HHL.",
        "The sources we checked do not describe how the three authors divided the work, and we do not speculate. What the paper itself shows is a blend of styles. It uses Hamiltonian simulation and phase estimation, the toolkit of physics-minded quantum algorithm designers. It also contains a hardness reduction showing that matrix inversion is complete for the class BQP, and a set of conditional lower bounds on how much the algorithm could ever be improved, which is the toolkit of complexity theory. Hassidim’s earlier papers with Ben-Or were in that second tradition.",
        "The timing matters too. In 2008 the best-known exponential quantum speed-ups were for factoring, discrete logarithms and simulating physical systems. Linear algebra is the workhorse of scientific computing, statistics and engineering, and a quantum method for it suggested that quantum computers might help with a far wider range of problems. That promise, and the limits that come with it, are the subject of the next several sections.",
      ],
    },
    {
      heading: "What HHL actually computes",
      paras: [
        "A linear system is a set of equations written as Ax = b, where A is an N × N matrix of known numbers, b is a known vector of N numbers and x is the unknown vector. Solving it classically means producing all N entries of x, which takes at least N steps just to write down. The HHL paper changes the goal. Instead of the whole vector, it asks for a quantum state |x⟩ whose amplitudes are proportional to the entries of x, and then for some summary of that state, such as an expectation value ⟨x|M|x⟩ of an operator M.",
        "That shift is the source of both the speed-up and the caveats. A state of n qubits has 2ⁿ amplitudes, so N = 2ⁿ numbers can be stored in only n = log₂ N qubits. If the algorithm can build |x⟩ using a number of steps that grows like a power of log N, it has, in a sense, processed an N-dimensional vector in time logarithmic in N. The paper states its running time as Õ(log(N) s² κ² / ε), where s is the sparsity (the maximum number of non-zero entries in any row), κ is the condition number and ε is the target accuracy. The tilde hides slowly growing factors.",
        "Three assumptions make that possible. First, A must be sparse and its entries computable on demand, so that the quantum computer can simulate the evolution e^{iAt} efficiently. Second, the state |b⟩ must be preparable quickly; the paper assumes a unitary that does this and adds its cost separately. Third, κ must be small. The condition number is the ratio of the largest to the smallest singular value of A, and the paper scales A so that its singular values lie between 1/κ and 1. A large κ means the system is close to singular and small errors in b produce large errors in x.",
        "If A is not Hermitian, the paper embeds it in a larger Hermitian matrix with A and its conjugate transpose in the off-diagonal blocks, so the method covers general square and even non-square matrices. The output is still a quantum state, and extracting all of x from it would take about N repetitions, wiping out the gain. HHL is useful only when a small number of global properties of x are what the user needs.",
      ],
    },
    {
      heading: "Inside the algorithm: phase estimation and a rotation",
      paras: [
        "The idea behind HHL is to work in the eigenbasis of A, where inverting a matrix is easy: each eigenvalue λ is replaced by 1/λ. Write |b⟩ as a combination of eigenvectors |u_j⟩ of A with coefficients β_j. Then the solution is |x⟩ ∝ Σ β_j (1/λ_j) |u_j⟩. The quantum computer never computes the eigenvectors explicitly; it manipulates all of them at once inside the superposition.",
        "Step one is quantum phase estimation. The algorithm applies e^{iAt}, controlled on a clock register prepared in a superposition of times, then takes a quantum Fourier transform of that register. Afterwards the clock register holds an estimate of λ_j entangled with each |u_j⟩. The paper uses a specially shaped initial clock state with sinusoidal amplitudes to reduce the error of these estimates, and it sets the total evolution time t₀ = O(κ/ε) so that each eigenvalue is known well enough for the final answer to have error ε.",
        "Step two is a controlled rotation of one extra qubit, the ancilla. Conditioned on the eigenvalue estimate λ̃, the ancilla is rotated so that the amplitude of its “success” outcome is C/λ̃, where C is a constant of order 1/κ chosen so that C/λ̃ never exceeds 1. This is the only place where division by λ happens, and it happens in an amplitude, not in a register of digits.",
        "Step three is uncomputation: running phase estimation backwards to return the clock register to its starting state, so that it no longer carries information that would spoil interference. Finally the ancilla is measured. If it shows success, the remaining register is in a state proportional to Σ β_j (1/λ_j) |u_j⟩, which is |x⟩. If not, the procedure is repeated, or, better, amplitude amplification is used to boost the success probability. The paper also describes filter functions that handle the badly conditioned part of the spectrum by flagging it with an extra qubit instead of inverting it.",
      ],
      worked: {
        title: "Worked example: HHL by hand on a 2 × 2 system",
        steps: [
          "Take A = [[1.5, 0.5], [0.5, 1.5]] and b = (1, 0). The eigenvectors are u₁ = (1, 1)/√2 with eigenvalue 2 and u₂ = (1, −1)/√2 with eigenvalue 1.",
          "Scale A by 1/2 so that its eigenvalues lie in [1/κ, 1]: the scaled eigenvalues are 1 and 0.5, so κ = 2.",
          "Expand b in the eigenbasis: b = (u₁ + u₂)/√2, so β₁ = β₂ = 1/√2 ≈ 0.707.",
          "Phase estimation writes the eigenvalue next to each component: 0.707 |u₁⟩|1⟩ + 0.707 |u₂⟩|0.5⟩.",
          "Choose C = 1/κ = 0.5. The ancilla success amplitudes are C/λ = 0.5/1 = 0.5 for u₁ and 0.5/0.5 = 1 for u₂.",
          "Success probability: 0.5 × 0.5² + 0.5 × 1² = 0.125 + 0.5 = 0.625.",
          "After success, the state is proportional to 0.5 u₁ + 1 u₂ = (1.5, −0.5)/√2, which normalises to (0.949, −0.316).",
          "Check classically: the scaled system (A/2) x = b has solution x = (1.5, −0.5), which normalises to (0.949, −0.316). The two agree. For the original A, x = (0.75, −0.25), the same direction.",
        ],
      },
    },
    {
      heading: "Why the condition number controls the cost",
      paras: [
        "The condition number κ appears in the HHL running time squared, and the paper explains where each factor comes from. One factor of κ is in the phase estimation time t₀ = O(κ/ε). Small eigenvalues, near 1/κ, are the ones that matter most after inversion, because 1/λ is largest there. An absolute error δ in a small eigenvalue λ becomes a relative error of about δ/λ in 1/λ, so resolving eigenvalues of size 1/κ to relative accuracy ε requires absolute accuracy about ε/κ, which needs evolution time of order κ/ε.",
        "The other factor of κ comes from the success probability of the ancilla measurement. Because C is of order 1/κ, an eigenvalue of size 1 gets a success amplitude of only about 1/κ. The paper shows the overall success probability is at least of order 1/κ². Simply repeating the whole procedure until success would take about κ² attempts. Amplitude amplification, the generalisation of Grover’s search, raises a success amplitude a to near 1 with about π/(4a) rounds, so the number of repetitions drops to order κ. The paper notes that a geometric schedule of amplification steps needs at most 4κ repetitions even when the success probability is not known in advance.",
        "Put together, the κ from amplification multiplies the κ/ε cost of each run, giving the κ²/ε dependence. Large κ is therefore deadly. A matrix with κ = 10⁶ would add a factor of 10¹² to the running time, which no logarithmic saving in N can easily repay unless N is astronomically large.",
        "The paper suggests preconditioning as a remedy. If a matrix B can be found such that AB has a smaller condition number, one can solve (AB)c = Bb and recover x = Bc. This works only if B is itself sparse and the state proportional to B|b⟩ can be prepared efficiently, which are strong requirements. For many real-world matrices, especially those coming from fine discretisations of differential equations, κ grows with N, and that growth eats into the advantage.",
      ],
      worked: {
        title: "Worked example: repetitions with and without amplitude amplification",
        steps: [
          "Take κ = 100. The success amplitude is of order 1/κ = 0.01, so the success probability is of order 1/κ² = 0.0001.",
          "Naive repetition: on average 1/0.0001 = 10,000 runs are needed before one succeeds.",
          "Amplitude amplification: about π/(4 × 0.01) ≈ 79 rounds bring the success probability close to 1.",
          "With an unknown success probability, the paper’s geometric schedule caps the cost at 4κ = 400 repetitions, still 25 times fewer than 10,000.",
          "Phase estimation time per run: t₀ is of order κ/ε. With ε = 0.01, t₀ ≈ 100 / 0.01 = 10,000 time units of evolution under A.",
        ],
      },
    },
    {
      heading: "A complete problem and the limits on improvement",
      paras: [
        "A striking part of the HHL paper is its proof that matrix inversion is BQP-complete. BQP is the class of decision problems that a quantum computer can solve with bounded error in polynomial time. Saying that matrix inversion is complete for BQP means that any quantum computation can be rewritten as an instance of the HHL problem, so an efficient classical algorithm for HHL’s task would give an efficient classical simulation of every quantum computer.",
        "The reduction is concrete. A quantum circuit on n qubits with T gates is turned into an O(1)-sparse matrix of dimension about 2ⁿ times a factor depending on κ. The matrix is built so that its inverse, applied to a starting state, produces a history of the circuit’s computation, and measuring a property of the solution reveals the circuit’s output. The condition number of this matrix grows only polynomially in T: the paper gives κ = O(T) or O(T²), depending on whether positive definiteness is required.",
        "From this the paper draws its main complexity conclusion. If a classical computer could solve the same task in time polynomial in log N, κ and 1/ε, it could simulate polynomial-size quantum circuits in polynomial time, which is widely believed to be impossible. This is why the HHL speed-up is described as exponential under standard complexity assumptions, rather than proved exponential outright: no one has proved that BQP is larger than classical polynomial time.",
        "The paper also limits how much better any quantum algorithm can be. Using the same reduction, it argues that a running time of κ^{1−δ} poly(log N) for any δ > 0 would imply BQP = PSPACE, an equality almost nobody believes. So linear dependence on κ is the best one can hope for. For classical algorithms in an oracle setting it gives a separate lower bound, showing that no relativising classical method can get the dimension dependence down to poly(log N) for these instances.",
        "These results are why HHL is read as more than a single algorithm. They establish that “invert a well-conditioned sparse matrix and measure something about the result” is as hard, and as powerful, as quantum computing in general.",
      ],
    },
    {
      heading: "The speed-up in numbers",
      paras: [
        "Asymptotic notation can hide how large the problem must be before an advantage appears. The HHL paper compares its Õ(log(N) s² κ² / ε) cost with the classical conjugate gradient method, which costs O(N s √κ log(1/ε)) for positive definite matrices and O(N s κ log(1/ε)) for general ones. Ignoring constant factors, which both formulas hide and which can be large on real hardware, one can plug in sample values and see where the lines cross.",
        "Fix s = 10 non-zero entries per row, κ = 100 and ε = 0.01. The classical cost is N × 10 × 10 × ln(100) ≈ 460 N operations. The quantum cost is log₂ N × 100 × 10,000 × 100 = 10⁸ × log₂ N. For N = 2²⁰, about a million, the classical count is about 4.8 × 10⁸ and the quantum count is 2 × 10⁹: the classical method wins by a factor of about four. At N = 2³⁰, about a billion, the classical count is about 4.9 × 10¹¹ and the quantum count is 3 × 10⁹, so the quantum method is about 165 times cheaper on this crude measure. At N = 2⁵⁰ the gap is about 10⁸.",
        "The comparison is unfair in both directions. It ignores the cost of preparing |b⟩, which for arbitrary data can be as large as N, and the overhead of fault-tolerant quantum operations, which multiplies every quantum step by a large factor. It also ignores that the quantum algorithm returns a state rather than a vector. On the other hand, it uses the original HHL scaling, which later algorithms improved substantially, as described below.",
        "The useful lesson is that the κ² / ε factor is expensive. With κ = 100 and ε = 0.01 it contributes a factor of a million before N enters at all. That is one reason later work focused on bringing κ and ε dependence down.",
      ],
      table: {
        caption: "Illustrative operation counts, ignoring constants: s = 10, κ = 100, ε = 0.01 (classical: N s √κ ln(1/ε); HHL: log₂N s² κ² / ε)",
        head: ["Dimension N", "Classical conjugate gradient", "HHL (2008 scaling)", "Classical ÷ HHL"],
        rows: [
          ["2²⁰ ≈ 1.0 × 10⁶", "4.8 × 10⁸", "2.0 × 10⁹", "0.24"],
          ["2³⁰ ≈ 1.1 × 10⁹", "4.9 × 10¹¹", "3.0 × 10⁹", "165"],
          ["2⁴⁰ ≈ 1.1 × 10¹²", "5.1 × 10¹⁴", "4.0 × 10⁹", "1.3 × 10⁵"],
          ["2⁵⁰ ≈ 1.1 × 10¹⁵", "5.2 × 10¹⁷", "5.0 × 10⁹", "1.0 × 10⁸"],
        ],
      },
    },
    {
      heading: "Quantum money and single-copy tomography",
      paras: [
        "While at MIT, Hassidim was part of a group that included Edward Farhi, David Gosset, Andrew Lutomirski and Peter Shor, with Daniel Nagaj on one paper. Two of their preprints, posted in December 2009 and April 2010, both turn on a single question: what can you learn about, or do with, a quantum state when you hold only one copy of it?",
        "“Quantum state restoration and single-copy tomography” starts from a tension. The no-cloning theorem says an unknown quantum state cannot be copied, which limits what one copy can reveal. A procedure that verifies whether a state is the right one does not, by itself, let you prepare that state. The paper combines the two resources, one copy plus a verifier, and shows they are stronger together. With them one can restore a state from a large piece of it, extending a damaged subsystem back to the full state, which in turn allows small subsystems to be effectively copied. One can also characterise small subsystems (single-copy tomography) and estimate the outcome statistics of any efficiently implementable measurement on the state, in time polynomial in the number of outcomes. The DOI on the arXiv page points to Physical Review Letters.",
        "That result is a warning for anyone designing quantum money. Quantum money is a state that a mint can make, that anyone can verify, and that no one can copy. If a money state can be verified, the restoration techniques show that some forms of information about it leak, so a scheme must be built so that this leakage does not enable forgery.",
        "“Quantum money from knots” proposes a concrete scheme. The money state is a superposition of diagrams of oriented links (knots and collections of knots) that share the same Alexander polynomial, a classical knot invariant that is easy to compute. The serial number is the polynomial. Verification checks that the state has the right polynomial and is a genuine superposition over equivalent diagrams, using moves that change a diagram without changing the link it represents. The authors expected the scheme to be secure against computationally bounded forgers but did not prove it, and its security remains a research question.",
      ],
    },
    {
      heading: "The fine print: data loading, output and dequantisation",
      paras: [
        "HHL’s conditions are not footnotes. Each one can erase the advantage in practice, and the debate over them became a standard part of how researchers evaluate quantum algorithms, especially proposals for quantum machine learning that use HHL as their engine. The main concerns are loading the input vector b, the sparsity and conditioning of A, and the fact that the output is a state and not a list of numbers.",
        "Input is the first issue. If b is arbitrary data stored classically, preparing |b⟩ may take time proportional to N, unless one assumes a quantum random access memory (QRAM) that loads it in logarithmic time, a device whose practicality at large scale is still debated. Output is the second. To read all N amplitudes of |x⟩ would need about N measurements. A third issue is that, even when everything else works, the relevant κ for a real problem may grow with N.",
        "A fourth issue emerged in 2018, when classical “quantum-inspired” algorithms began to match some quantum linear algebra speed-ups. In November 2018 András Gilyén, Seth Lloyd and Ewin Tang, building on Tang’s earlier work, posted a classical analogue of HHL for low-rank matrices. Assuming length-squared sampling access to the input, the classical algorithm approximates the matrix’s singular value decomposition by subsampling, inverts the singular values and samples from the solution, with cost logarithmic in the dimension. The authors suggested that many low-rank quantum algorithms could be dequantised in the same way.",
        "Dequantisation narrows HHL’s territory but does not abolish it. The classical analogues need low rank and a specific sampling-friendly data structure. The HHL paper’s BQP-completeness proof involves sparse matrices of full rank, and for those no efficient classical method is expected. The honest summary is that exponential speed-ups from quantum linear algebra survive in the sparse, well-conditioned, high-rank setting with efficiently prepared inputs and global outputs, and that finding natural problems that fit all of those conditions is the hard part.",
      ],
    },
    {
      heading: "Experiments and the improved algorithms that followed",
      paras: [
        "Small demonstrations came quickly. In February 2013 a team including X.-D. Cai, Chao-Yang Lu and Jian-Wei Pan posted an experiment, later published in Physical Review Letters, that implemented the simplest case, 2 × 2 linear systems, for several input vectors, using four qubits and four controlled logic gates. Experiments at this size check that the circuit logic works. They cannot show a speed-up, since a 2 × 2 system is solved by hand in seconds.",
        "The theory moved faster than the hardware. Andrew Childs, Robin Kothari and Rolando Somma posted an algorithm in November 2015, revised in 2017 and carrying a SIAM journal DOI, whose running time is polynomial in log(1/ε) where HHL’s was polynomial in 1/ε: an exponential improvement in the dependence on precision, with essentially the same dependence on the other parameters.",
        "The κ dependence also improved. A line of work using adiabatic methods reached nearly linear scaling in κ. In 2022 Pedro Costa, Dong An, Yuval Sanders, Yuan Su, Ryan Babbush and Dominic Berry published in PRX Quantum a solver based on a discrete adiabatic theorem with complexity O(κ log(1/ε)). Their abstract states that this is strictly linear in κ, matching a known lower bound, and optimal in the combined scaling of κ and ε. Linear in κ is exactly the limit that the HHL paper’s BQP = PSPACE argument predicted could not be beaten.",
        "These improvements change the numbers in the earlier table sharply. With κ = 100 and ε = 0.01, the HHL factor κ²/ε is 10⁶, while κ log(1/ε) is about 460, a reduction by more than three orders of magnitude in that part of the cost. The data-loading and output caveats are unchanged, and none of the sources we checked for this profile, as of December 2026, reports an experiment in which a quantum linear systems algorithm beat the best classical solver on a practical problem.",
      ],
      table: {
        caption: "Dependence on condition number κ and precision ε in quantum linear systems algorithms (from the opened papers)",
        head: ["Year", "Authors", "Dependence on κ and ε", "Value of that factor at κ = 100, ε = 0.01"],
        rows: [
          ["2008 (PRL 2009)", "Harrow, Hassidim, Lloyd", "κ² / ε (times log N s²)", "1,000,000"],
          ["2015", "Childs, Kothari, Somma", "polynomial in log(1/ε)", "depends on the polynomial"],
          ["2022", "Costa, An, Sanders, Su, Babbush, Berry", "κ log(1/ε), proven optimal", "about 460"],
        ],
      },
    },
    {
      heading: "Bar-Ilan, Google and designing real markets",
      paras: [
        "After MIT, Hassidim joined Google Research and the faculty of Bar-Ilan University, according to the Google Research Tel Aviv speaker biography. His Bar-Ilan home page lists him as a senior lecturer in the Department of Computer Science and gives his research interests as auction theory, mechanism design, cake cutting, algorithmic game theory and approximation algorithms. The university’s research portal describes his interests as theoretical computer science, especially at the intersection of algorithms and economics. None of these pages lists quantum computing as a current interest.",
        "His applied work in this area is unusually concrete. Both Bar-Ilan pages say his research was used to devise the Israeli Medical Interns Lottery and the Israeli Psychology Match, and to assign children to schools in several Israeli cities; the research portal says he founded the Israeli medical lottery. These are matching problems: participants rank options, institutions have capacities, and an algorithm must produce an assignment that is fair and that gives nobody an incentive to misreport preferences. The home page links to code, a proposal presentation and a spreadsheet comparing algorithms for the internship lottery. His teaching listed there, from 2011–2012 to 2014–2015, includes Introduction to Computer Science, Mechanism Design Without Money and seminars in algorithmic game theory.",
        "The speaker biography lists the SIGMETRICS 2011 Best Paper award and runner-up placings for the INFOCOM 2012 and INFOCOM 2013 Best Paper awards; the biography text is cut off at that point, so the list may be incomplete. The pages we checked do not give his Google job title, so we do not state one.",
        "His recent publications, as listed on his Bar-Ilan research profile, are largely Google applied research in artificial intelligence and health: a 2026 Nature paper on an AI “Co-Scientist”, a 2026 Nature Medicine paper on conversational diagnostic AI with multimodal reasoning, work on chest X-ray vision-language models at MICCAI 2025, and a JAMA Dermatology study of an AI tool for skin concerns. He is one of many co-authors on these papers. The arc from quantum protocols to market design to large-scale applied AI is unusual, but the common thread in the record is a preference for precisely stated problems with a clear measure of success.",
      ],
    },
  ],
  keyContributions: [
    {
      title: "HHL algorithm for linear systems",
      year: "2008",
      description:
        "With Aram Harrow and Seth Lloyd, gave a quantum algorithm that prepares a state proportional to the solution of a sparse, well-conditioned system Ax = b in time Õ(log(N) s² κ² / ε), and estimates features such as x†Mx. Compared with classical conjugate gradient, which scales with N, this is an exponential speed-up in the dimension under standard complexity assumptions, provided the input state is cheap to prepare and only global properties of the solution are needed.",
    },
    {
      title: "Matrix inversion is BQP-complete",
      year: "2008",
      description:
        "The HHL paper encodes any quantum circuit of T gates as the inversion of an O(1)-sparse matrix with condition number polynomial in T. So an efficient classical algorithm for the HHL task would simulate all of quantum computation. The same reduction shows that scaling better than linear in κ would imply BQP = PSPACE, a bound later met exactly by optimal solvers.",
    },
    {
      title: "Constant-round quantum Byzantine agreement",
      year: "2005",
      description:
        "With Michael Ben-Or, showed at STOC 2005 that quantum communication allows Byzantine agreement in a constant expected number of rounds against a strong, full-information, dynamic adversary. The protocol tolerates fewer than n/3 faulty players in synchronous networks, the optimal threshold, and fewer than n/4 in asynchronous ones, where classical protocols against such adversaries need a number of rounds that grows with n.",
    },
    {
      title: "Optimal noisy binary search and quantum ordered search",
      year: "2007",
      description:
        "With Ben-Or, treated noisy binary search as Bayesian learning and gave classical algorithms optimal up to an additive O(log log n) term, with matching information-theoretic lower bounds. Applied to the 1999 ordered-search framework of Farhi and co-authors, this yields an error-free quantum algorithm for searching an ordered list with expected query count below (log₂ n)/3.",
    },
    {
      title: "Quantum interactive proofs with talking provers",
      year: "2008",
      description:
        "With Ben-Or and Haran Pilpel, showed that a verifier exchanging quantum messages with two unentangled provers can recognise every NEXP language in two rounds with a constant soundness gap, even when the provers may exchange classical messages freely. Classically, such communication would let the provers act as one, so the result isolates a gain that comes from quantum communication.",
    },
    {
      title: "Single-copy tomography and knot-based quantum money",
      year: "2009–2010",
      description:
        "With Farhi, Gosset, Lutomirski, Nagaj and Shor, showed that one copy of a state plus a verification procedure allows state restoration, tomography of small subsystems and estimation of measurement statistics. With the same group minus Nagaj, proposed public-key quantum money built from superpositions of link diagrams sharing an Alexander polynomial, believed but not proved secure against bounded forgers.",
    },
  ],
  honors: [
    { year: "2011", name: "SIGMETRICS Best Paper award" },
    { year: "2012", name: "INFOCOM Best Paper award, runner-up" },
    { year: "2013", name: "INFOCOM Best Paper award, runner-up" },
  ],
  publications: [
    {
      title: "Quantum algorithm for linear systems of equations (with A. W. Harrow and S. Lloyd)",
      year: "2009",
      venue: "Physical Review Letters 103, 150502 (arXiv:0811.3171, 2008)",
      url: "https://arxiv.org/abs/0811.3171",
    },
    {
      title: "Fast quantum byzantine agreement (with M. Ben-Or)",
      year: "2005",
      venue: "Proceedings of the 37th Annual ACM Symposium on Theory of Computing, pp. 481–485",
      url: "https://cris.huji.ac.il/en/publications/fast-quantum-byzantine-agreement/",
    },
    {
      title: "Quantum Search in an Ordered List via Adaptive Learning (with M. Ben-Or)",
      year: "2007",
      venue: "arXiv:quant-ph/0703231",
      url: "https://arxiv.org/abs/quant-ph/0703231",
    },
    {
      title: "Quantum Multi Prover Interactive Proofs with Communicating Provers (with M. Ben-Or and H. Pilpel)",
      year: "2008",
      venue: "arXiv:0806.3982",
      url: "https://arxiv.org/abs/0806.3982",
    },
    {
      title: "Quantum state restoration and single-copy tomography (with E. Farhi, D. Gosset, A. Lutomirski, D. Nagaj and P. Shor)",
      year: "2009",
      venue: "arXiv:0912.3823; Physical Review Letters (DOI 10.1103/PhysRevLett.105.190503)",
      url: "https://arxiv.org/abs/0912.3823",
    },
    {
      title: "Quantum money from knots (with E. Farhi, D. Gosset, A. Lutomirski and P. Shor)",
      year: "2010",
      venue: "arXiv:1004.5127",
      url: "https://arxiv.org/abs/1004.5127",
    },
  ],
  legacy: [
    "HHL opened the field now called quantum linear algebra. Before it, exponential quantum speed-ups were tied to number theory and physical simulation. After it, researchers asked which problems in statistics, optimisation, machine learning and numerical analysis could be recast as preparing a state proportional to a matrix function applied to a vector. The later frameworks of linear combinations of unitaries, block encodings and quantum singular value transformation generalise the eigenvalue-by-eigenvalue picture that HHL introduced.",
    "The BQP-completeness result in the same paper has had a quieter but lasting influence. It shows that the linear systems problem, suitably defined, contains all of quantum computation, which is why it is used as a benchmark problem for fault-tolerant resource estimates and why its lower bounds guide algorithm design. The optimal κ log(1/ε) solver published in 2022 matched exactly the linear-in-κ limit that the HHL reduction implies.",
    "The criticism of HHL-based applications, sharpened by dequantisation results from 2018 onward, changed how the field states speed-up claims. A credible quantum linear algebra proposal is now expected to say how its data is loaded, what its condition number is, what it reads out, and why a sampling-based classical algorithm cannot match it. That discipline traces directly to the conditions written into the original paper.",
    "Hassidim’s other quantum papers are smaller in reach but still cited in their areas: constant-round quantum Byzantine agreement as an example of quantum advantage in distributed protocols, and the single-copy and quantum money work as part of the study of what verification allows when cloning is forbidden. His later career shows that a researcher trained in quantum complexity can move into market design and applied AI, carrying the same habit of stating problems precisely.",
  ],
  misconceptions: [
    {
      myth: "HHL outputs the solution vector x, so a quantum computer can solve a million-variable system and print the answer in about twenty steps.",
      fact: "HHL prepares a quantum state whose amplitudes are proportional to x. Reading out all N entries would take about N measurements and cancel the gain. The paper’s own abstract frames the goal as estimating features such as x†Mx, not writing out x.",
    },
    {
      myth: "HHL gives an exponential speed-up for any linear system.",
      fact: "The running time Õ(log(N) s² κ² / ε) assumes a sparse matrix whose entries can be computed on demand, a small condition number κ, and an input state |b⟩ that can be prepared quickly. When κ grows with N, or loading b costs order N, the advantage shrinks or disappears.",
    },
    {
      myth: "Dequantisation proved that HHL has no real quantum advantage.",
      fact: "The 2018 classical analogue by Gilyén, Lloyd and Tang works for low-rank matrices with a specific sampling data structure. The HHL paper shows that inverting sparse, well-conditioned matrices in general is BQP-complete, so an efficient classical algorithm for that case would mean classical computers can simulate all quantum computation, which is not expected.",
    },
    {
      myth: "The 2013 photonic experiment showed a quantum computer beating classical linear solvers.",
      fact: "The Cai et al. experiment solved 2 × 2 systems with four qubits and four controlled gates. It verified that the circuit logic works. At that size a classical computer, or a person with a pencil, is faster, and no speed-up was claimed.",
    },
    {
      myth: "Avinatan Hassidim has spent his career in quantum physics.",
      fact: "His quantum papers date mainly from 2005 to 2010. His Bar-Ilan pages list auction theory, mechanism design, cake cutting, algorithmic game theory and approximation algorithms as his research interests, and his recent listed papers are applied AI work at Google.",
    },
  ],
  faq: [
    {
      q: "What does the H in the middle of HHL stand for?",
      a: "HHL is named after the authors of the 2008 paper “Quantum algorithm for solving linear systems of equations”: Aram Harrow, Avinatan Hassidim and Seth Lloyd, in that order. Hassidim is the second H. At the time the arXiv paper lists Harrow at the Department of Mathematics of the University of Bristol, and Hassidim and Lloyd at the MIT Research Laboratory of Electronics, with Lloyd also in MIT’s Department of Mechanical Engineering. The journal version appeared in Physical Review Letters in October 2009.",
    },
    {
      q: "Where did Avinatan Hassidim study?",
      a: "Bar-Ilan University’s research portal lists all three of his degrees from the Hebrew University of Jerusalem: a bachelor’s and a master’s degree recorded as awarded in July 2001, and a doctorate studied from October 2004 and awarded on 30 September 2009. A Google Research Tel Aviv speaker page describes the doctorate as a PhD in quantum computing and dates it to 2008. The sources we checked do not name his doctoral adviser, though many of his doctoral-era papers are joint work with Michael Ben-Or of the Hebrew University.",
    },
    {
      q: "What is the condition number and why does HHL care about it?",
      a: "The condition number κ of a matrix is the ratio of its largest to its smallest singular value. A large κ means the matrix is nearly singular, so tiny changes in b cause large changes in x. In HHL, κ enters twice: phase estimation must run for time of order κ/ε to resolve small eigenvalues accurately, and the chance of the final ancilla measurement succeeding is of order 1/κ², which amplitude amplification turns into order κ repetitions. Together these give the κ² factor in the running time.",
    },
    {
      q: "Is the HHL speed-up proven to be exponential?",
      a: "Not unconditionally. The HHL paper shows that its task is BQP-complete, meaning any quantum computation can be expressed as an instance of it. So a classical algorithm with cost polynomial in log N, κ and 1/ε would let classical computers simulate quantum circuits efficiently, which is widely believed to be impossible but has not been proved. The exponential speed-up is therefore stated under standard complexity-theoretic assumptions, as is the case for most quantum speed-ups.",
    },
    {
      q: "Has HHL been run on real quantum hardware?",
      a: "Yes, at very small sizes. A 2013 experiment by a team including X.-D. Cai, Chao-Yang Lu and Jian-Wei Pan, published in Physical Review Letters, solved 2 × 2 linear systems for several input vectors with four qubits and four controlled logic gates. Experiments at this scale test the logic of the circuit. They cannot show an advantage, because a classical computer solves such systems instantly and the full algorithm needs error-corrected hardware to run at useful sizes.",
    },
    {
      q: "How have later algorithms improved on HHL?",
      a: "Two main improvements followed. Childs, Kothari and Somma, posting in 2015, made the cost polynomial in log(1/ε) instead of 1/ε, an exponential improvement in precision dependence. Work on adiabatic methods reduced the κ dependence, and in 2022 Costa, An, Sanders, Su, Babbush and Berry published in PRX Quantum a solver with complexity O(κ log(1/ε)), strictly linear in κ and proven optimal. Both kept HHL’s basic input and output model, so the data-loading and readout caveats still apply.",
    },
    {
      q: "What is dequantisation and how does it affect HHL?",
      a: "Dequantisation means finding a classical algorithm that matches a claimed quantum speed-up when given comparable access to the data. In November 2018 Gilyén, Lloyd and Ewin Tang, building on Tang’s earlier work, gave a classical analogue of HHL for low-rank matrices, using length-squared sampling to approximate the singular value decomposition with cost logarithmic in the dimension. This rules out exponential advantage for low-rank cases with that data structure, but not for the sparse, full-rank, well-conditioned matrices covered by HHL’s hardness result.",
    },
    {
      q: "What was the quantum Byzantine agreement result?",
      a: "Byzantine agreement asks honest processors to agree on a bit while some processors behave maliciously. At STOC 2005 Michael Ben-Or and Hassidim gave a quantum protocol that reaches agreement in a constant expected number of communication rounds against a full-information, dynamic adversary. It tolerates fewer than n/3 faulty players in synchronous networks, which is optimal, and fewer than n/4 in asynchronous networks. Classical protocols facing such an adversary need a number of rounds that grows with n when faults are a constant fraction.",
    },
    {
      q: "What is quantum money from knots?",
      a: "Quantum money is a quantum state that a mint can create, anyone can verify, and nobody can copy. In a 2010 preprint Farhi, Gosset, Hassidim, Lutomirski and Shor proposed money states built as superpositions of diagrams of oriented links that share the same Alexander polynomial, a knot invariant used as the serial number. Verification checks the polynomial and that the state is a proper superposition of equivalent diagrams. The authors expected it to resist computationally bounded forgers, but they did not prove security.",
    },
    {
      q: "What does Avinatan Hassidim work on now?",
      a: "His Bar-Ilan pages describe his interests as theoretical computer science at the intersection of algorithms and economics: auction theory, mechanism design, cake cutting, algorithmic game theory and approximation algorithms. His work was used for the Israeli Medical Interns Lottery, the Israeli Psychology Match and school assignment in several Israeli cities. He is also at Google Research, and his recent listed papers include 2026 articles in Nature and Nature Medicine on AI systems for science and medicine, written with many co-authors.",
    },
  ],
  related: [
    { label: "HHL algorithm", href: "/algorithms/hhl-algorithm" },
    { label: "HHL algorithm explained", href: "/learn/hhl-algorithm-explained" },
    { label: "HHL linear systems lab", href: "/hhl-linear-systems-lab" },
    { label: "Quantum phase estimation", href: "/algorithms/quantum-phase-estimation" },
    { label: "Quantum amplitude amplification", href: "/algorithms/quantum-amplitude-amplification" },
    { label: "Hamiltonian simulation", href: "/dictionary/hamiltonian-simulation" },
    { label: "Quantum singular value transformation", href: "/algorithms/quantum-singular-value-transformation" },
    { label: "Dequantization", href: "/dictionary/dequantization" },
    { label: "BQP", href: "/dictionary/bqp" },
    { label: "Introduction to quantum machine learning", href: "/learn/quantum-machine-learning-introduction" },
  ],
  relatedPeople: ["aram-harrow", "seth-lloyd", "andrew-childs", "peter-shor", "edward-farhi"],
  reviewed: "December 2026",
  sources: [
    {
      title: "Avinatan Hassidim, home page, Department of Computer Science, Bar-Ilan University",
      url: "https://u.cs.biu.ac.il/~avinatan/",
      note: "Checked his position as senior lecturer, research interests, the use of his work for the medical interns lottery, psychology match and school assignment, and his teaching from 2011–2012 to 2014–2015.",
    },
    {
      title: "Avinatan Hassidim, Bar-Ilan University research portal (CRIS)",
      url: "https://cris.biu.ac.il/en/persons/avinatan-hassidim/",
      note: "Checked degree dates at the Hebrew University of Jerusalem (bachelor’s and master’s 2001, PhD awarded 30 September 2009), his stated research interests, founding of the medical lottery, and recent 2025–2026 publications.",
    },
    {
      title: "Google Research Tel Aviv events: speakers",
      url: "https://sites.google.com/view/research-tlv/speakers",
      note: "Speaker biography: PhD in quantum computing from the Hebrew University dated 2008, two years at MIT RLE as a Keck fellow, joining Google Research and Bar-Ilan, SIGMETRICS 2011 best paper and INFOCOM 2012 and 2013 runner-up awards.",
    },
    {
      title: "Harrow, Hassidim, Lloyd: Quantum algorithm for linear systems of equations (arXiv abstract page)",
      url: "https://arxiv.org/abs/0811.3171",
      note: "Checked authors, submission date of 19 November 2008, v3 date of 30 September 2009, PRL DOI and the abstract’s statement of the problem and claimed speed-up.",
    },
    {
      title: "Harrow, Hassidim, Lloyd: full text PDF on arXiv",
      url: "https://arxiv.org/pdf/0811.3171",
      note: "Checked author affiliations, the running time Õ(log(N) s² κ² / ε), the classical conjugate gradient costs, the t₀ = O(κ/ε) choice, the 4κ amplification bound, BQP-completeness, the κ^(1−δ) argument, preconditioning and suggested applications.",
    },
    {
      title: "MIT DSpace record: Quantum Algorithm for Linear Systems of Equations",
      url: "https://dspace.mit.edu/handle/1721.1/51753",
      note: "Checked the journal citation (Physical Review Letters 103, 150502, October 2009) and the MIT departments credited.",
    },
    {
      title: "Ben-Or and Hassidim: Fast quantum byzantine agreement (Hebrew University research portal)",
      url: "https://cris.huji.ac.il/en/publications/fast-quantum-byzantine-agreement/",
      note: "Checked venue (STOC 2005, pages 481–485), O(1) expected rounds, t < n/3 synchronous and t < n/4 asynchronous tolerance, and the classical lower bound quoted.",
    },
    {
      title: "Ben-Or and Hassidim: Quantum Search in an Ordered List via Adaptive Learning (arXiv)",
      url: "https://arxiv.org/abs/quant-ph/0703231",
      note: "Checked submission date of 24 March 2007, the two noise models, optimality up to O(log log n), and the expected quantum query bound below (log₂ n)/3.",
    },
    {
      title: "Ben-Or, Hassidim, Pilpel: Quantum Multi Prover Interactive Proofs with Communicating Provers (arXiv)",
      url: "https://arxiv.org/abs/0806.3982",
      note: "Checked submission date of 24 June 2008 and the result that NEXP has two-prover, two-round quantum proofs when unentangled provers exchange classical messages.",
    },
    {
      title: "Farhi, Gosset, Hassidim, Lutomirski, Nagaj, Shor: Quantum state restoration and single-copy tomography (arXiv)",
      url: "https://arxiv.org/abs/0912.3823",
      note: "Checked authors, submission date of 21 December 2009, the PRL DOI, and the three results: state restoration, single-copy tomography and POVM statistics.",
    },
    {
      title: "Farhi, Gosset, Hassidim, Lutomirski, Shor: Quantum money from knots (arXiv)",
      url: "https://arxiv.org/abs/1004.5127",
      note: "Checked submission date of 28 April 2010, report number MIT CTP-4146, and the scheme based on link diagrams sharing an Alexander polynomial, expected but not proved secure.",
    },
    {
      title: "Childs, Kothari, Somma: Quantum algorithm for systems of linear equations with exponentially improved dependence on precision (arXiv)",
      url: "https://arxiv.org/abs/1511.02306v2",
      note: "Checked submission date of 7 November 2015, the SIAM DOI, and the claim of running time polynomial in log(1/ε) versus HHL’s poly(1/ε).",
    },
    {
      title: "Costa et al.: Optimal Scaling Quantum Linear Systems Solver via Discrete Adiabatic Theorem (Google Research publication page)",
      url: "https://research.google/pubs/optimal-scaling-quantum-linear-systems-solver-via-discrete-adiabatic-theorem/",
      note: "Checked authors, venue (PRX Quantum 3, 040303, 2022) and the O(κ log(1/ε)) complexity, strictly linear in κ and matching a known lower bound.",
    },
    {
      title: "Cai et al.: Experimental Quantum Computing to Solve Systems of Linear Equations (arXiv)",
      url: "https://www.arxiv.org/abs/1302.4310",
      note: "Checked authors, dates (February and June 2013), PRL publication, and the experiment size: 2 × 2 systems, four qubits and four controlled logic gates.",
    },
    {
      title: "Gilyén, Lloyd, Tang: Quantum-inspired low-rank stochastic regression with logarithmic dependence on the dimension (arXiv)",
      url: "https://arxiv.org/abs/1811.04909",
      note: "Checked submission date of 12 November 2018 and the description of a classical analogue of HHL for low-rank matrices using length-squared sampling and approximate SVD.",
    },
  ],
};
