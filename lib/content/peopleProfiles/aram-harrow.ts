import type { Person } from "../people";

export const person: Person = {
  slug: "aram-harrow",
  name: "Aram Harrow",
  born: "1980",
  nationality: "Not stated in the sources we checked",
  field: "Theoretical quantum information science: quantum algorithms, quantum Shannon theory, complexity and many-body entanglement",
  affiliations: [
    "Massachusetts Institute of Technology (SB mathematics and physics 2001, PhD physics 2005)",
    "University of Bristol, Departments of Computer Science and Mathematics (lecturer 2005–2010)",
    "University of Washington, Computer Science (research assistant professor 2010–2012)",
    "MIT Department of Physics (assistant professor from 2013, associate professor 2017, professor 2022)",
    "MIT Center for Theoretical Physics and MIT Center for Quantum Engineering",
  ],
  era: "modern",
  shortBio:
    "MIT theoretical physicist; co-author of the HHL quantum algorithm for linear systems and of the coherent-bit idea in quantum information theory.",
  whyTheyMatter:
    "Aram Harrow is best known as the H in HHL, the 2008 algorithm with Avinatan Hassidim and Seth Lloyd that prepares a quantum state proportional to the solution of a sparse linear system in time that grows with the logarithm of the matrix size. It became the template for many later proposals in quantum machine learning and simulation, and its own paper also spelled out the conditions under which the speedup is real. Before that, as a graduate student, he introduced the coherent bit, a resource that tidied up the bookkeeping of quantum communication. He has also worked on circuits for the Schur transform, on how entanglement limits quantum ground states, and on what experiments must show to claim quantum computational supremacy.",
  life: [
    { year: "1980", event: "Born, according to the MIT Libraries record of his doctoral thesis. His MIT faculty page says he grew up in Michigan; no page we opened gives a birthplace." },
    { year: "1997", event: "Starts undergraduate study at MIT in mathematics and physics." },
    { year: "2001", event: "Completes his MIT undergraduate degree and begins graduate study in physics at MIT." },
    { year: "2003", event: "On 12 July posts “Coherent Communication of Classical Messages”, a single-author paper later published in Physical Review Letters, which introduces the coherent bit." },
    { year: "2004", event: "On 12 July, with Dave Bacon and Isaac Chuang, posts “Efficient Quantum Circuits for Schur and Clebsch-Gordan Transforms”." },
    { year: "2005", event: "Receives his PhD in physics from MIT with a thesis supervised by Isaac Chuang, then becomes a lecturer in computer science and mathematics at the University of Bristol, a post he holds until 2010." },
    { year: "2008", event: "On 19 November, with Avinatan Hassidim and Seth Lloyd, posts “Quantum algorithm for solving linear systems of equations” (arXiv:0811.3171)." },
    { year: "2009", event: "The final arXiv version of the linear systems paper is posted on 30 September, and Physical Review Letters publishes it on 7 October. He is named an APS Outstanding Referee and serves on the QIP programme committee." },
    { year: "2010", event: "Moves to the University of Washington as a research assistant professor in computer science, staying until 2012." },
    { year: "2013", event: "Joins the MIT Department of Physics as an assistant professor. On 30 September, with Fernando Brandão, posts “Product-state Approximations to Quantum Ground States”." },
    { year: "2014", event: "Chairs the programme committee of the TQC conference, according to his CV." },
    { year: "2016", event: "Named a Kavli Frontiers Fellow and becomes a coordinating editor of the journal Quantum, a role he holds until 2021." },
    { year: "2017", event: "On 14 September, a review with Ashley Montanaro, “Quantum computational supremacy”, appears in Nature. Promoted to associate professor; on 23 October the APS announces his Rolf Landauer and Charles H. Bennett Award." },
    { year: "2018", event: "Granted tenure at MIT and receives the Landauer and Bennett Award. Chairs the programme committee of QIP, the field’s main theory conference." },
    { year: "2020", event: "On 31 March posts “Small quantum computers and large classical data sets”, which wins a USRA-Q2B Applied NISQ Computing paper award." },
    { year: "2022", event: "Promoted to full Professor of Physics at MIT; he becomes a Simons Investigator in 2023." },
  ],
  story: [
    {
      heading: "Training at MIT under Isaac Chuang",
      paras: [
        "Harrow’s own homepage gives a compact CV. He was an MIT undergraduate in mathematics and physics from 1997 to 2001 and stayed on for graduate study in physics from 2001 to 2005. His MIT faculty page adds that he grew up in Michigan. No page we opened names his school or birthplace, so we do not.",
        "The MIT Libraries record of his thesis lists his full name as Aram Wettroth Harrow, gives 1980 as his year of birth, and names Isaac Chuang as supervisor. The thesis title is “Applications of coherent classical communication and the Schur transform to quantum information theory”, and it has two halves that do not obviously belong together.",
        "The first half is about communication. In quantum information theory there are several things two parties can spend: ordinary bits, qubits sent down a quantum channel, and entangled pairs shared in advance. Harrow found a new resource that sits between ordinary and quantum bits, which he called coherent classical communication, and showed that many known protocols could be rewritten as identities between resources. The thesis abstract says this led to new protocols and to optimal trade-off curves for coding with noisy channels or noisy shared states.",
        "The second half is about symmetry. Many problems in quantum information involve n identical copies of a system, and the natural basis for such problems is the Schur basis, a generalisation of total angular momentum. The thesis gives what it describes as the first polynomial-time quantum circuit for the Schur transform, built from Clebsch-Gordan transforms, and links it to the quantum Fourier transform over the symmetric group.",
        "What joins the two halves is an attitude that runs through his later work: find the right primitive, write it down exactly, and then let it do the bookkeeping. MIT Physics described him at his 2018 tenure as working where quantum computing meets theoretical physics, mathematics and computer science, and both halves of the thesis already sit at that crossing.",
      ],
    },
    {
      heading: "Bristol, Washington and the return to MIT",
      paras: [
        "After the PhD, Harrow left for England. His homepage lists him as a lecturer in computer science and mathematics at the University of Bristol from 2005 to 2010, and MIT Physics describes this as five years as a lecturer. In the British system a lecturer holds a teaching and research post. The linear systems algorithm dates from this period: arXiv records its first version in November 2008, while his CV places him at Bristol.",
        "In 2010 he moved to the University of Washington in Seattle as a research assistant professor in computer science, a two-year appointment that ended in 2012. In 2013 he returned to MIT, this time to the Department of Physics as an assistant professor. MIT Physics announced his tenure in June 2018. His own CV lists the associate professor title from 2017 and the full professorship from 2022; the faculty page agrees on 2022 and dates the tenure to 2018. Both can be true, since promotion and the grant of tenure are separate steps at MIT.",
        "The homepage also lists a long record of service to the research community. He sat on the steering committee of QIP, the main annual theory conference, from 2011 to 2014 and again from 2024 to 2027, served on its programme committee in 2009, 2010, 2015 and 2019, and chaired that committee in 2018. He chaired the TQC programme committee in 2014 and sat on its steering committee from 2015 to 2020, and served on the FOCS programme committee in 2015. He was a coordinating editor of the open-access journal Quantum from 2016 to 2021 and has since been on its steering committee. He maintains SciRate, a website where researchers vote on and discuss new arXiv papers.",
        "At MIT he has taught the physics department’s core quantum mechanics sequence (8.04, 8.05 and 8.06) many times since 2013, as well as graduate quantum mechanics and the advanced quantum information science courses. The homepage lists fifteen former PhD students, among them Anand Natarajan, Saeed Mehraban, Elizabeth Crosson and Mehdi Soleimanifar, and six current ones. It also links two semi-technical overviews he wrote for newcomers, one for computer science undergraduates and one for MIT physics alumni.",
      ],
    },
    {
      heading: "Resources as currencies: the setting for coherent communication",
      paras: [
        "To see what Harrow’s first paper did, it helps to know how quantum information theorists count. Imagine two people, Alice and Bob, in separate labs. Alice can send Bob an ordinary bit (a cbit), or a qubit down a quantum channel. They might also share an entangled pair prepared in advance, one qubit each in the state (|00⟩ + |11⟩)/√2, which is called an ebit. These are treated like currencies, and the question is always what can be bought with what.",
        "Two famous exchange rates were known by the early 1990s. Teleportation says that 2 cbits plus 1 ebit can stand in for sending 1 qubit: Alice measures her qubit together with her half of the pair, phones Bob two bits, and Bob fixes up his half. Superdense coding runs the other way: 1 qubit plus 1 ebit can carry 2 cbits. Written as resource inequalities, these are 2 cbits + 1 ebit ≥ 1 qubit and 1 qubit + 1 ebit ≥ 2 cbits, where ≥ means “can be used to simulate”.",
        "The two protocols look like inverses, yet composing them loses something. Teleport a qubit and then use it for superdense coding, and you have turned 2 cbits and 2 ebits into 2 cbits: both ebits are gone. Researchers had long suspected that this waste was an artefact of how the protocols were written, not a law of nature. The measurement in teleportation destroys information that, kept coherently, could have been recycled.",
        "Harrow’s idea was to define a resource stronger than an ordinary bit but weaker than a qubit. A coherent bit, or cobit, is the ability to perform the map |x⟩ on Alice’s side going to |x⟩ on Alice’s side and |x⟩ on Bob’s side, for x equal to 0 or 1, applied to whatever superposition Alice holds. The bit value is copied to Bob, but Alice keeps her copy and nothing is measured, so the operation is reversible. Since Alice could always discard her copy, a cobit is at least as good as a cbit; since a qubit channel can implement the copy, a qubit is at least as good as a cobit.",
        "The key observation in the paper is that many classical communication protocols, if run with unitary operations and no measurements, automatically deliver cobits instead of cbits. The table below lists the main identities from the paper next to the familiar versions. The notation (c) means an ebit is borrowed and returned, like a catalyst, and (a) means the statement holds asymptotically, over many uses.",
      ],
      table: {
        caption: "Ordinary and coherent versions of standard protocols, from Harrow’s 2003 paper (arXiv:quant-ph/0307091)",
        head: ["Protocol", "Ordinary resource count", "Coherent resource count"],
        rows: [
          ["Superdense coding", "1 qubit + 1 ebit ≥ 2 cbits", "1 qubit + 1 ebit ≥ 2 cobits"],
          ["Teleportation", "2 cbits + 1 ebit ≥ 1 qubit", "2 cobits + 1 ebit ≥ 1 qubit + 2 ebits"],
          ["Combined", "No equality; ebits are used up", "2 cobits = 1 qubit + 1 ebit (c)"],
          ["Remote state preparation", "1 cbit + 1 ebit ≥ 1 remote qubit (a)", "1 cobit ≥ 1 remote qubit (a), in a weaker sense"],
          ["Two-qubit gates", "3 CNOT ≥ 1 SWAP ≥ 1 CNOT (earlier best)", "2 CNOT = 1 SWAP (c)"],
        ],
      },
    },
    {
      heading: "Working with cobits",
      paras: [
        "The headline identity, 2 cobits = 1 qubit + 1 ebit, says that two coherent bits are worth exactly one qubit and one entangled pair, as long as a spare ebit can be borrowed and returned. It closes the gap between teleportation and superdense coding: run coherently, they become exact inverses, and nothing is wasted in a round trip.",
        "The worked example below runs superdense coding coherently, step by step, and then uses the identity to count resources for a larger transfer. The calculation is ours; the identities are the ones stated in the paper.",
        "A striking side result concerns two-qubit gates. A CNOT gate between a qubit in Alice’s lab and one in Bob’s lab is itself a communication resource, because it can be used to send information either way. Harrow showed that a CNOT plus an ebit is equivalent to a cobit in each direction, again with catalysis. From that it follows that 2 CNOTs are worth exactly 1 SWAP when entanglement can be borrowed. Before this, the best known statements were that 3 CNOTs can make a SWAP and a SWAP can make a CNOT.",
        "The cobit also sharpened remote state preparation, a protocol in which Alice, who knows a classical description of a state, helps Bob prepare it. The standard version costs a cbit and an ebit per qubit asymptotically. The coherent version recovers all the entanglement, leaving 1 cobit per remote qubit. The paper flags a limitation: its notion of preparing n remote qubits is weaker than the original one, and the full version needs n ebits as catalysts.",
        "Later work by Harrow and others, which MIT Physics credits as his “resource inequality” approach, extended this into a calculus for the whole of quantum Shannon theory, the study of how fast information can be sent through noisy quantum channels. The thesis abstract describes optimal trade-off curves for problems that mix noisy channels or states with noiseless resources. The practical lesson is a habit of mind: whenever a protocol measures and throws away an outcome, ask whether keeping it coherent gives something back.",
      ],
      worked: {
        title: "Coherent superdense coding and a resource count",
        steps: [
          "Start with Alice and Bob sharing one ebit, (|00⟩ + |11⟩)/√2, where the first qubit is Alice’s. Alice also holds a two-bit register in some superposition of |a₁a₂⟩, where a₁ and a₂ are 0 or 1.",
          "Controlled by her register, Alice applies X to her half of the pair if a₂ = 1 and then Z if a₁ = 1. For the four values of a₁a₂ this gives (|00⟩ + |11⟩)/√2, (|01⟩ + |10⟩)/√2, (|00⟩ − |11⟩)/√2 and (|01⟩ − |10⟩)/√2 for 00, 01, 10 and 11. Nothing is measured.",
          "Alice sends her half of the pair to Bob: that is the 1 qubit spent. Bob applies a CNOT from that qubit to his own, then a Hadamard to the first qubit. Checking each case: (|00⟩ + |11⟩)/√2 becomes |00⟩, (|01⟩ + |10⟩)/√2 becomes |01⟩, (|00⟩ − |11⟩)/√2 becomes |10⟩, and (|01⟩ − |10⟩)/√2 becomes |11⟩, each with phase +1.",
          "So Bob now holds |a₁a₂⟩ while Alice still holds her register |a₁a₂⟩. Because every branch has the same phase, superpositions survive: the map is |a₁a₂⟩ to |a₁a₂⟩|a₁a₂⟩. That is 2 cobits bought with 1 qubit and 1 ebit.",
          "Now run teleportation coherently to send 1,000 qubits. Each use costs 2 cobits and 1 ebit and returns 2 ebits, a net gain of 1 ebit. Starting from a single borrowed ebit, 2,000 cobits produce 1,000 qubits and leave 1,001 ebits, so 1,000 new ebits are created.",
          "Compare ordinary teleportation: 2,000 cbits plus 1,000 ebits give 1,000 qubits and no entanglement is left over. The difference, 1,000 qubits plus 1,000 ebits from 2,000 cobits, is exactly the identity 2 cobits = 1 qubit + 1 ebit applied 1,000 times.",
        ],
      },
    },
    {
      heading: "Symmetry and the Schur transform",
      paras: [
        "The second half of Harrow’s thesis, and a 2004 paper with Dave Bacon and Isaac Chuang, deal with a basis change called the Schur transform. The motivation is that many quantum information tasks treat n identical systems symmetrically. Estimating an unknown state from n copies, compressing a source that emits the same kind of qubit again and again, or concentrating entanglement from many identical pairs all have two symmetries: you can permute the n systems, and you can rotate all of them by the same unitary at once.",
        "For qubits the right basis is familiar from physics: total angular momentum. Two spin-½ particles combine into a spin-1 triplet with three states and a spin-0 singlet with one. Three combine into one spin-3/2 block of four states and two separate spin-½ blocks of two states each. The label of the block (the total spin) tells you how the state behaves under collective rotations, and an extra label tells you which copy of the block you are in, which is where permutations act. Schur-Weyl duality is the mathematical statement that, for any local dimension d and any n, the space splits cleanly in this way.",
        "Before 2004 there was no known efficient quantum circuit for this change of basis when n is large. The Bacon, Chuang and Harrow paper builds one out of Clebsch-Gordan transforms, the operation that combines one more particle into an existing total-spin state. Adding particles one at a time and applying a Clebsch-Gordan step each time takes the computational basis to the Schur basis. According to the arXiv abstract, the circuit size is polynomial in n, in d and in log(1/ε), where ε is the accuracy.",
        "The same paper gives a circuit for a lighter task, projecting onto the different symmetry blocks without fully changing basis, using a generalised phase estimation over a non-abelian finite group together with a fast quantum Fourier transform. This connects the Schur transform to the quantum Fourier transform over the symmetric group, a link the thesis makes explicit.",
        "Why does a circuit matter if the information-theoretic results only need the basis to exist? Because protocols like universal compression or entanglement concentration are only useful if someone can carry them out. An efficient Schur transform turns many optimal coding results into procedures that a quantum computer could in principle run. Harrow’s later interest in representation theory, listed on his homepage as one of his research interests, grew from this work.",
      ],
      worked: {
        title: "Counting the Schur blocks for three and four qubits",
        steps: [
          "Two qubits have 2 × 2 = 4 states. Total spin 1 has 2(1) + 1 = 3 states and total spin 0 has 1 state, and 3 + 1 = 4.",
          "Three qubits have 2³ = 8 states. Adding a spin-½ to spin 1 gives spin 3/2 or spin ½; adding it to spin 0 gives spin ½. So there is one spin-3/2 block (4 states) and two spin-½ blocks (2 states each). Check: 4 × 1 + 2 × 2 = 8.",
          "Four qubits have 2⁴ = 16 states. Repeating the rule from the three-qubit blocks: spin 3/2 gives 2 or 1; each of the two spin-½ blocks gives 1 or 0. So spin 2 appears once, spin 1 appears 1 + 2 = 3 times and spin 0 appears 2 times.",
          "Check the dimensions: spin 2 has 5 states, spin 1 has 3, spin 0 has 1. Then 5 × 1 + 3 × 3 + 1 × 2 = 5 + 9 + 2 = 16.",
          "The multiplicities 1, 3, 2 are where permutations of the four qubits act. A Schur transform circuit outputs three registers: the total-spin label, the position inside the block (acted on by collective rotations) and the copy label (acted on by permutations).",
          "Each step above is one Clebsch-Gordan combination, which is why a circuit built from n − 1 such steps can reach the full Schur basis.",
        ],
      },
    },
    {
      heading: "How the linear systems algorithm came about",
      paras: [
        "Solving Ax = b, where A is a known N × N matrix and b a known vector, is one of the most common tasks in scientific computing. Finite-element models of bridges, circuit simulations, fluid flow and many statistics problems all end in a large linear system. For a general dense matrix, Gaussian elimination takes time proportional to N³. For sparse matrices, where each row has only a few nonzero entries, iterative methods such as conjugate gradient do far better, but they still have to touch every entry of the vector, so their cost grows at least in proportion to N.",
        "In November 2008 Harrow, then at Bristol, posted a paper with Avinatan Hassidim and Seth Lloyd titled “Quantum algorithm for solving linear systems of equations”. We did not find an opened page describing how the three began working together, so we say nothing about it. The paper went through three arXiv versions, the last dated 30 September 2009. Physical Review Letters received it on 5 July 2009 and published it on 7 October 2009 as “Quantum Algorithm for Linear Systems of Equations”, marked as an Editors’ Suggestion. It is now known by the authors’ initials, HHL.",
        "The abstract frames the problem carefully. It does not promise to output the vector x, which would take at least N steps just to write down. Instead it targets situations where one wants a property of x, such as the expectation value of some operator M in the state proportional to x. For that task the authors compare a classical cost of order N√κ with a quantum cost polynomial in log N and κ, where κ is the condition number of A. They describe this as an exponential improvement over the best classical algorithm, for that restricted task. MIT Physics later called it a rare case of an exponential quantum speedup for a practical problem.",
        "The condition number is the ratio of the largest to the smallest singular value of A. It measures how sensitive the solution is to small changes in b: a matrix with κ = 1000 can amplify an error in b by up to a factor of 1000. Iterative classical methods also slow down as κ grows, so κ appears in both the classical and quantum costs and is central to any honest comparison.",
      ],
    },
    {
      heading: "HHL step by step",
      paras: [
        "The algorithm works in the eigenbasis of A, which it never writes down. Suppose A is Hermitian, with eigenvectors |u_j⟩ and eigenvalues λ_j. Any input vector can be written as |b⟩ = Σ β_j |u_j⟩. The solution is then |x⟩ ∝ Σ β_j λ_j⁻¹ |u_j⟩: inverting A just divides each component by its eigenvalue. HHL performs this division in superposition.",
        "First, b is loaded as a quantum state |b⟩ on log₂ N qubits. The paper notes this is efficient if partial sums of |b_i|² can be computed, or if |b⟩ is the output of some other quantum routine. Second, the algorithm uses Hamiltonian simulation to apply e^{iAt} for various times t, controlled by a register of clock qubits. Quantum phase estimation then writes an estimate of each eigenvalue λ_j into the clock register, entangled with the matching |u_j⟩.",
        "Third, an extra ancilla qubit is rotated, controlled by the eigenvalue estimate, so that its |1⟩ amplitude is C/λ_j, where C is a constant no larger than the smallest eigenvalue. Fourth, phase estimation is run backwards to clear the clock register. Fifth, the ancilla is measured. If it reads 1, the remaining state is proportional to Σ β_j λ_j⁻¹ |u_j⟩, which is |x⟩. If it reads 0, the procedure is repeated, and amplitude amplification cuts the number of repeats from order κ² to order κ.",
        "If A is not Hermitian, the paper embeds it in the larger Hermitian matrix with blocks 0, A, A† and 0 and solves that system instead. The same trick handles non-square matrices.",
        "The worked example runs these steps on a 2 × 2 matrix where every number can be checked by hand. Our interactive HHL lab lets you change the matrix and watch the success probability move.",
      ],
      worked: {
        title: "HHL on a 2 × 2 system",
        steps: [
          "Take A with rows (1.5, 0.5) and (0.5, 1.5), and b = (1, 0). A is Hermitian with eigenvalues λ₁ = 2, eigenvector (1, 1)/√2, and λ₂ = 1, eigenvector (1, −1)/√2. The condition number is κ = 2/1 = 2.",
          "Expand b in the eigenbasis: b = (1/√2)(1, 1)/√2 + (1/√2)(1, −1)/√2, so β₁ = β₂ = 1/√2 ≈ 0.707.",
          "Phase estimation with two clock qubits and time t = π/2: the phase λt/2π equals λ/4, so λ = 1 gives 0.25 (binary 0.01) and λ = 2 gives 0.5 (binary 0.10). The clock reads |01⟩ next to the λ = 1 component and |10⟩ next to the λ = 2 component, with no rounding error.",
          "Controlled rotation with C = 1 (the smallest eigenvalue): the ancilla’s |1⟩ amplitude is C/λ = 0.5 for λ₁ = 2 and 1 for λ₂ = 1.",
          "Success probability: |β₁|²(0.5)² + |β₂|²(1)² = 0.5 × 0.25 + 0.5 × 1 = 0.625. On success the state is proportional to 0.354(1, 1)/√2 + 0.707(1, −1)/√2 = (0.25 + 0.5, 0.25 − 0.5) = (0.75, −0.25).",
          "Check against ordinary algebra: A⁻¹ has rows (0.75, −0.25) and (−0.25, 0.75), so A⁻¹b = (0.75, −0.25). Its squared length is 0.5625 + 0.0625 = 0.625, the same as the success probability, because C = 1. The normalised output is about (0.949, −0.316).",
          "What you get is a 1-qubit state with amplitudes 0.949 and −0.316, not the numbers 0.75 and −0.25. Reading those off needs many repeated runs and measurements, which is why the algorithm targets quantities like ⟨x|M|x⟩.",
        ],
      },
    },
    {
      heading: "What HHL costs, in numbers",
      paras: [
        "The body of the HHL paper gives the running time as roughly log(N) s² κ² / ε, up to logarithmic factors, where s is the number of nonzero entries per row and ε the target error. Each factor has a source. The log N comes from Hamiltonian simulation on log₂ N qubits. The s² comes from the simulation method of the time. One factor of κ comes from phase estimation, which must resolve eigenvalues as small as 1/κ, and the other from amplitude amplification, needed because the success probability can be as low as order 1/κ². The 1/ε comes from phase estimation, which the authors identify as the main source of error.",
        "For the classical side, the paper quotes conjugate gradient. For a positive definite matrix it needs about √κ log(1/ε) matrix-vector products, each costing about N s, giving N s √κ log(1/ε). For matrices that are not positive definite, the √κ becomes κ.",
        "The table puts illustrative numbers into these two formulas with s = 1, ignoring constant factors and the logarithmic factors hidden in the quantum bound. These are not measured running times; they show how the comparison shifts with N, κ and ε. The last row shows that a small but badly conditioned problem with demanding accuracy favours the classical method, because the quantum cost grows as κ² / ε.",
        "Even in the favourable rows, the quantum count is not the whole story. It assumes |b⟩ can be prepared cheaply, that A can be simulated in time polynomial in log N, and that the answer needed is a single number extracted from |x⟩. Each of these assumptions can cost a factor of N if it fails, which would erase the gap. The next sections look at those conditions.",
      ],
      table: {
        caption: "Leading-order operation counts from the formulas in the HHL paper (s = 1; our arithmetic, constants and log factors ignored)",
        head: ["N", "κ", "ε", "Classical N s √κ ln(1/ε)", "Quantum log₂N s² κ² / ε"],
        rows: [
          ["10⁶", "10", "0.01", "1.5 × 10⁷", "2.0 × 10⁵"],
          ["10⁹", "100", "0.01", "4.6 × 10¹⁰", "3.0 × 10⁷"],
          ["10¹²", "1000", "0.001", "2.2 × 10¹⁴", "4.0 × 10¹⁰"],
          ["10⁴", "1000", "0.001", "2.2 × 10⁶", "1.3 × 10¹⁰"],
        ],
      },
    },
    {
      heading: "Why the scaling cannot be much better",
      paras: [
        "A strong part of the HHL paper is a proof that its basic trade-offs are close to optimal, assuming widely believed conjectures in complexity theory. The argument shows that matrix inversion is BQP-complete: as hard as any problem a quantum computer can solve efficiently.",
        "The reduction goes from circuits to matrices. Take any quantum circuit on n qubits with T gates, and write it as a unitary U that steps a clock register forward one gate at a time. The authors then define A = I − U e^{−1/T}. Its inverse expands as a geometric series, the sum over k of U^k e^{−k/T}, so applying A⁻¹ amounts to running the circuit a random number of steps, with longer runs weighted down slowly. With a little padding so that most of the weight sits on completed runs, measuring the output of the inverted system reveals the circuit’s result. The matrix has dimension of order 2ⁿ T, is sparse, and has condition number of order T.",
        "The consequence is a set of limits. If a classical algorithm could do what HHL does in time polynomial in log N, κ and 1/ε, it could simulate any polynomial-size quantum circuit in polynomial time, which complexity theorists strongly doubt. On the quantum side, the paper argues that making the κ dependence much smaller than linear, in the sense of the reduction, would let quantum computers solve problems in PSPACE, and that improving the error dependence to polylog(1/ε) for the estimated quantity would put PP inside BQP. Both are considered very unlikely.",
        "These statements are about the general problem. They do not say that every linear system is hard classically. A specific family of matrices could well have a fast classical method, and in practice the matrices that arise from physical models often have structure a classical solver can exploit. The BQP-completeness result shows that matrix inversion is powerful enough to capture all of quantum computation, not that a given engineering problem will see a speedup.",
      ],
    },
    {
      heading: "The fine print",
      paras: [
        "HHL’s own paper lists the conditions under which its speedup holds. Reading them closely is the best defence against overstated claims, and Scott Aaronson’s 2015 commentary in Nature Physics, titled “Read the fine print”, made the same case for the many machine-learning proposals that grew out of it: the exponential speedups claimed for such tasks are not automatic and depend on the details.",
        "Input. The vector b must be loaded as a quantum state on log₂ N qubits. If b is a list of a billion numbers in classical memory, loading it in a way that keeps the speedup needs either a special structure (such as efficiently computable partial sums) or a quantum random access memory, which does not yet exist at scale. If loading costs order N, the advantage is gone before the algorithm starts.",
        "Matrix access. A must be sparse, or otherwise efficiently simulable as a Hamiltonian, and each entry must be computable on demand. A dense matrix stored as a table does not qualify.",
        "Conditioning. The running time grows as κ². Matrices from discretised physical problems often have condition numbers that grow as the grid is refined, that is, as N grows. If κ grows like N, the quantum running time is polynomial in N, not logarithmic. The paper also sketches a way to handle ill-conditioned matrices by inverting only part of the input state.",
        "Output. The result is a quantum state, not a list of numbers. The paper notes that learning all N components would take at least N repetitions. The speedup survives only if the question asked is a global one, such as an expectation value or an overlap, estimated to modest precision.",
        "Comparison. The classical benchmark matters. If the classical algorithm is allowed the same kind of access, for instance sampling from b and from rows of A, it may also run faster than order N. That point fed a later line of research on classical algorithms that match some quantum machine-learning results, covered in our entry on dequantization.",
      ],
    },
    {
      heading: "After HHL: better precision and a toolkit",
      paras: [
        "HHL’s weakest parameter was precision. Phase estimation needs time of order 1/ε to resolve eigenvalues finely enough, so halving the error doubles the run time. In November 2015 Andrew Childs, Robin Kothari and Rolando Somma posted a quantum linear systems algorithm whose running time is polynomial in log(1/ε), an exponential improvement in this parameter, while keeping essentially the same dependence on the other parameters. Their abstract says they achieve this by avoiding phase estimation altogether. Its DOI points to a SIAM journal.",
        "This might look like it contradicts the HHL lower bound on error. It does not, because the two statements are about different kinds of precision. Childs, Kothari and Somma improve the accuracy with which the state |x⟩ is prepared. The HHL bound concerns estimating a measured quantity from that state, where repeated measurement still costs order 1/ε² samples, or 1/ε with amplitude estimation.",
        "The way they avoided phase estimation, writing A⁻¹ as a weighted sum of simpler operators that can be applied with a technique called linear combination of unitaries, became part of a general toolkit. Later frameworks such as block encodings and quantum singular value transformation treat matrix inversion, Hamiltonian simulation and amplitude amplification as special cases of applying a polynomial to the singular values of a matrix. QuantumAtlas has separate entries on each of these.",
        "On the hardware side, the conditions listed in the previous section explain why quantum linear systems are usually discussed as an application for error-corrected machines: useful instances need many reliable qubits, long coherent run times and efficient data loading, none of which today’s small processors offer. Variational alternatives, such as the variational quantum linear solver, were proposed for near-term hardware, with their own open questions about trainability and accuracy.",
        "Eighteen years after the arXiv posting, the HHL paper is still the starting point for discussions of quantum advantage in linear algebra, both by people proposing applications and by people checking them.",
      ],
    },
    {
      heading: "Monogamy of entanglement and product-state approximations",
      paras: [
        "MIT Physics also highlights Harrow’s work on structural properties of entanglement, such as approximate monogamy. Monogamy means a qubit that is maximally entangled with one partner cannot be entangled with anyone else at all, and more generally that entanglement has to be shared out. If one particle interacts with a thousand neighbours, it cannot be strongly entangled with most of them.",
        "In a paper posted to arXiv on 30 September 2013, with a version in the STOC 2013 proceedings and a journal version in Communications in Mathematical Physics, Fernando Brandão and Harrow turned this intuition into a theorem about ground states. They consider Hamiltonians made of two-body interactions on a graph and show that if the graph has high degree, low expansion or low entanglement, then a product state, one with no entanglement at all, achieves an energy close to the true ground energy.",
        "For a D-regular interaction graph with local dimension d and interaction terms of norm at most 1, the explicit bound in the paper’s Theorem 3 is 12(d² ln d / D)^{1/3}. The error shrinks as each particle gets more neighbours and grows with the size of each particle’s state space. The proof uses an information-theoretic de Finetti theorem that, unlike earlier versions, does not need the state to be symmetric.",
        "The result bears on the quantum PCP conjecture, one of the main open questions in quantum complexity theory, which asks whether estimating ground-state energies even roughly is as hard as the exact problem. A product state can be written down classically and its energy checked efficiently, so for graph families where the theorem applies, the approximate problem sits in NP. Any family of Hamiltonians that proves a quantum PCP theorem would therefore need constant degree, limited expansion and a lot of entanglement.",
        "The worked example shows why the bound only bites at very high degree, which is typical of such general theorems: the constants are not tight, but the scaling identifies where entanglement can and cannot matter.",
      ],
      worked: {
        title: "How big must the degree be? Numbers from the Brandão–Harrow bound",
        steps: [
          "For qubits, d = 2. Then d² ln d = 4 × 0.693 = 2.77.",
          "With D = 100 neighbours: 2.77 / 100 = 0.0277; its cube root is 0.303; times 12 gives about 3.6. With interaction terms of norm at most 1, an error this large says nothing useful.",
          "With D = 10,000: 2.77 / 10⁴ = 2.77 × 10⁻⁴; cube root 0.065; times 12 gives about 0.78.",
          "With D = 10⁶: cube root of 2.77 × 10⁻⁶ is 0.014; times 12 gives about 0.17. With D = 10⁸ the bound is about 0.036.",
          "To guarantee an error of 0.1, solve 12(2.77/D)^{1/3} = 0.1: (2.77/D) = (0.1/12)³ = 5.8 × 10⁻⁷, so D ≈ 4.8 × 10⁶.",
          "The cube root is the reason: shrinking the error tenfold needs a thousandfold larger degree. The theorem is a statement about scaling, and it explains why high-degree systems, such as mean-field models, are well described without entanglement.",
        ],
      },
    },
    {
      heading: "Quantum supremacy and small quantum computers",
      paras: [
        "In September 2017 Harrow and Ashley Montanaro published a review in Nature titled “Quantum computational supremacy”. Supremacy, in this sense, means a quantum device performing some well-defined task that no classical computer could feasibly perform, whether or not the task is useful. The review argues that this is a more reachable experimental target than full-scale quantum computing, surveys the leading proposals for reaching it, and discusses how the capabilities of classical and quantum computers should be compared rigorously. It also notes that this easier experimental goal raises new theoretical questions of its own.",
        "The value of such a review is that it gives a checklist for judging later supremacy claims: what complexity assumptions they rest on, what classical algorithms they must beat, and how the argument changes once the device is noisy.",
        "In March 2020 Harrow posted a single-author paper, “Small quantum computers and large classical data sets”, that addresses a mismatch in many proposals: the data sets of interest are huge, but quantum computers are small and have no quantum memory to store the data. His proposal splits the work. A classical computer builds a coreset, a small weighted subset of the data that gives nearly the same loss for every candidate model. The quantum computer then searches over models, using Grover-style search, while evaluating each model only on the coreset.",
        "The paper names k-means clustering, logistic regression, zero-sum games and boosting as applications. It gives cost exponents for each combination of classical or quantum search, with or without a coreset, assuming the coreset can be built in time n^α and has constant size. The table applies those formulas with α = 1. The speedup is at most quadratic, the Grover limit, but it applies to real-sized data without requiring a quantum memory. The paper won a USRA-Q2B Applied NISQ Computing paper award in 2020.",
      ],
      table: {
        caption: "Running-time exponents (T = n to the power shown) from the formulas in Harrow’s 2020 coreset paper, with α = 1 (our arithmetic)",
        head: ["Outer search exponent β", "Classical, no coreset", "Classical, coreset", "Quantum, no coreset", "Quantum, coreset"],
        rows: [
          ["1", "2", "1", "1.5", "1"],
          ["2", "3", "2", "2", "1"],
          ["3", "4", "3", "2.5", "1.5"],
          ["4", "5", "4", "3", "2"],
        ],
      },
    },
  ],
  keyContributions: [
    {
      title: "Coherent classical communication (the cobit)",
      year: "2003",
      description:
        "Defined the coherent bit, a resource between a classical bit and a qubit, and showed that classical protocols run with unitary operations deliver cobits. This yielded the identity 2 cobits = 1 qubit + 1 ebit, made teleportation and superdense coding exact inverses, showed that 2 CNOTs equal 1 SWAP when entanglement can be borrowed, and gave single-letter capacity formulas for entanglement-assisted bipartite gates. Published in Physical Review Letters.",
    },
    {
      title: "Efficient circuits for the Schur transform",
      year: "2004",
      description:
        "With Dave Bacon and Isaac Chuang, gave quantum circuits for the Schur transform, the basis change that separates the effects of permuting identical systems from collective rotations, built from Clebsch-Gordan transforms with size polynomial in n, d and log(1/ε). This turned many optimal results on compression, estimation and entanglement concentration into procedures a quantum computer could run.",
    },
    {
      title: "The HHL algorithm for linear systems",
      year: "2008",
      description:
        "With Avinatan Hassidim and Seth Lloyd, gave a quantum algorithm that prepares a state proportional to the solution of a sparse, well-conditioned linear system in time of order log(N) s² κ² / ε, and showed that matrix inversion is BQP-complete. The paper set out the conditions on input, matrix access and output under which the speedup over classical methods holds.",
    },
    {
      title: "Product-state approximations to ground states",
      year: "2013",
      description:
        "With Fernando Brandão, proved that for two-body Hamiltonians on high-degree graphs, product states approximate the ground energy with error 12(d² ln d / D)^{1/3}, using a de Finetti theorem without symmetry assumptions. The result puts approximate ground-energy estimation for such graphs in NP and constrains what a quantum PCP theorem could look like.",
    },
    {
      title: "Framing quantum computational supremacy",
      year: "2017",
      description:
        "With Ashley Montanaro, wrote a Nature review of proposals for showing that a quantum device can do a task beyond classical computers, surveying the leading proposals, discussing how classical and quantum capabilities should be compared rigorously, and explaining why this nearer-term goal still raises new theoretical questions about what a demonstration must establish.",
    },
    {
      title: "Coresets for small quantum computers",
      year: "2020",
      description:
        "Proposed hybrid algorithms in which a classical computer compresses a large data set into a small weighted coreset and a quantum computer searches over models using only that coreset. This gives up to a quadratic speedup for tasks such as k-means clustering and logistic regression without needing quantum memory for the full data.",
    },
  ],
  honors: [
    { year: "2009", name: "APS Outstanding Referee" },
    { year: "2016", name: "Kavli Frontiers Fellow" },
    { year: "2017", name: "Best Paper Award, IEEE Information Theory Society" },
    { year: "2017", name: "Buechner Faculty Award for Undergraduate Advising, MIT Physics" },
    { year: "2018", name: "Rolf Landauer and Charles H. Bennett Award in Quantum Computing, American Physical Society (announced October 2017)" },
    { year: "2020", name: "USRA-Q2B Applied NISQ Computing paper award, for “Small quantum computers and large classical data sets”" },
    { year: "2023", name: "Simons Investigator" },
  ],
  publications: [
    { title: "Coherent Communication of Classical Messages", year: "2003", venue: "Physical Review Letters 92, 097902 (arXiv 2003)", url: "https://arxiv.org/abs/quant-ph/0307091" },
    { title: "Efficient Quantum Circuits for Schur and Clebsch-Gordan Transforms (with D. Bacon and I. Chuang)", year: "2004", venue: "Physical Review Letters 97, 170502 (arXiv 2004)", url: "https://arxiv.org/abs/quant-ph/0407082" },
    { title: "Quantum Algorithm for Linear Systems of Equations (with A. Hassidim and S. Lloyd)", year: "2009", venue: "Physical Review Letters 103, 150502", url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.103.150502" },
    { title: "Product-state Approximations to Quantum Ground States (with F. G. S. L. Brandão)", year: "2013", venue: "STOC 2013; Communications in Mathematical Physics", url: "https://arxiv.org/abs/1310.0017" },
    { title: "Quantum computational supremacy (with A. Montanaro)", year: "2017", venue: "Nature 549, 203–209", url: "https://dspace.mit.edu/handle/1721.1/123485" },
    { title: "Small quantum computers and large classical data sets", year: "2020", venue: "arXiv:2004.00026", url: "https://arxiv.org/abs/2004.00026" },
  ],
  legacy: [
    "The HHL algorithm turned linear algebra into a major theme of quantum algorithm research. Proposals for quantum machine learning, solving differential equations, and computing properties of large networks often start by reducing the task to a linear system and calling HHL or one of its successors. The improved precision of Childs, Kothari and Somma, and the later block-encoding and singular value transformation frameworks, were developed in direct dialogue with the original algorithm.",
    "The paper’s other lasting contribution is its list of caveats. Because the authors stated the conditions on input loading, matrix access, conditioning and output, later critics and defenders of quantum machine learning have had a precise checklist to work from. Scott Aaronson’s 2015 commentary in Nature Physics made that checklist widely known, and debates about whether a proposed quantum speedup is real still often come down to one of those four conditions.",
    "In quantum Shannon theory, the cobit and the resource inequality approach gave researchers a compact way to relate protocols and to find new ones by running old ones coherently. The idea that measurement throws away a recoverable resource has been reused across the field.",
    "Harrow’s work on entanglement monogamy and product-state approximations helped define the current picture of where quantum hardness can live in many-body systems, and fed into the continuing study of the quantum PCP conjecture. His Nature review with Montanaro became a common reference point for how claims of quantum computational supremacy should be evaluated.",
  ],
  misconceptions: [
    {
      myth: "HHL solves any linear system exponentially faster than a classical computer.",
      fact: "The speedup applies only when the matrix is sparse or otherwise easy to simulate, well conditioned, the input vector can be loaded as a quantum state cheaply, and only a summary of the solution, such as an expectation value, is needed. The paper itself sets out these conditions.",
    },
    {
      myth: "HHL outputs the solution vector x.",
      fact: "It outputs a quantum state whose amplitudes are proportional to the entries of x. Reading out all N entries would take at least N repetitions, which would cancel the speedup. The algorithm is designed for estimating properties of x.",
    },
    {
      myth: "The Childs, Kothari and Somma algorithm contradicts HHL’s lower bound on precision.",
      fact: "The two results concern different things. Childs, Kothari and Somma improved how accurately the state |x⟩ is prepared. HHL’s bound concerns estimating a measured quantity from that state, which still needs repeated sampling.",
    },
    {
      myth: "A cobit is just another name for a qubit.",
      fact: "A cobit only copies basis states to the receiver while the sender keeps her copy. It is strictly between a classical bit and a qubit: two cobits are worth one qubit plus one entangled pair, not two qubits.",
    },
  ],
  faq: [
    {
      q: "Where does Aram Harrow work?",
      a: "He is a Professor of Physics at the Massachusetts Institute of Technology, affiliated with the MIT Center for Theoretical Physics and the MIT Center for Quantum Engineering, according to his MIT faculty page. He joined the MIT physics faculty as an assistant professor in 2013, was granted tenure in 2018 and became a full professor in 2022. Before that he was a lecturer at the University of Bristol from 2005 to 2010 and a research assistant professor at the University of Washington from 2010 to 2012.",
    },
    {
      q: "Where did he study?",
      a: "Both his degrees are from MIT. His homepage lists undergraduate study in mathematics and physics from 1997 to 2001 and graduate study in physics from 2001 to 2005. The MIT Libraries record of his PhD thesis, “Applications of coherent classical communication and the Schur transform to quantum information theory”, names Isaac Chuang as thesis supervisor. His faculty page says he grew up in Michigan; we found no opened source giving his birthplace or nationality.",
    },
    {
      q: "What is the condition number and why does it matter for HHL?",
      a: "The condition number κ of a matrix is the ratio of its largest to its smallest singular value. A large κ means small changes in the input can cause large changes in the solution. In HHL the running time grows roughly as κ², one factor from phase estimation, which must resolve small eigenvalues, and one from amplitude amplification. If κ grows with the size of the matrix, as it does for many discretised physical problems, the exponential speedup in N can disappear.",
    },
    {
      q: "Has HHL been run on a real quantum computer?",
      a: "We did not check reports of specific hardware runs for this profile, so we give no experiment details here. What the paper makes clear is what a useful run would need: a large sparse matrix that can be simulated efficiently, a cheap way to load the input state, many reliable qubits and enough coherence for phase estimation and amplitude amplification. That is why HHL and its successors are usually discussed as applications for error-corrected machines. The 2 × 2 worked example on this page shows what a minimal run computes, and our HHL lab lets you explore it interactively.",
    },
    {
      q: "What is a cobit?",
      a: "A coherent bit, introduced in Harrow’s 2003 paper, is the ability to copy a basis state from Alice to Bob without measuring it: |x⟩ on Alice’s side becomes |x⟩ on both sides, for any superposition of x. It is stronger than an ordinary bit and weaker than a qubit. Its main use is bookkeeping: with it, superdense coding and teleportation become exact inverses, and many protocols can be related by simple identities such as 2 cobits = 1 qubit + 1 ebit.",
    },
    {
      q: "What award did the American Physical Society give him?",
      a: "The APS announced on 23 October 2017 that he would receive the 2018 Rolf Landauer and Charles H. Bennett Award in Quantum Computing. The citation recognises outstanding accomplishments in the mathematics of quantum information and the development of new algorithmic primitives for quantum computers. The award was established in 2015 by the APS Division of Quantum Information and is partly endowed by IBM. His faculty page also lists a 2023 Simons Investigator award, among other honours.",
    },
    {
      q: "Why is matrix inversion called BQP-complete?",
      a: "The HHL paper showed that any quantum circuit with n qubits and T gates can be encoded as a sparse matrix of dimension of order 2ⁿT with condition number of order T, such that inverting the matrix reveals the circuit’s output. So an efficient method for this kind of matrix inversion would efficiently simulate all of quantum computation, and HHL itself puts the problem inside BQP. Being both inside BQP and as hard as anything in BQP is what “BQP-complete” means.",
    },
    {
      q: "What is his work on quantum supremacy?",
      a: "In 2017 he and Ashley Montanaro published “Quantum computational supremacy”, a review in Nature, volume 549, pages 203–209. It explains why showing a quantum advantage on some well-defined task is easier than building a full-scale quantum computer, surveys the main proposals for doing so, and discusses how a rigorous comparison between classical and quantum machines should be set up. It sets out what any experiment claiming supremacy has to establish.",
    },
  ],
  related: [
    { label: "HHL algorithm", href: "/algorithms/hhl-algorithm" },
    { label: "HHL algorithm explained", href: "/learn/hhl-algorithm-explained" },
    { label: "HHL linear systems lab", href: "/hhl-linear-systems-lab" },
    { label: "Quantum phase estimation", href: "/algorithms/quantum-phase-estimation" },
    { label: "Quantum singular value transformation", href: "/algorithms/quantum-singular-value-transformation" },
    { label: "Dequantization", href: "/dictionary/dequantization" },
    { label: "Monogamy of entanglement", href: "/dictionary/monogamy-of-entanglement" },
    { label: "Quantum supremacy sampling", href: "/algorithms/quantum-supremacy-sampling" },
    { label: "Quantum teleportation", href: "/dictionary/quantum-teleportation" },
    { label: "BQP", href: "/dictionary/bqp" },
  ],
  relatedPeople: ["seth-lloyd", "avinatan-hassidim", "isaac-chuang", "andrew-childs", "scott-aaronson"],
  reviewed: "December 2026",
  sources: [
    {
      title: "MIT Physics faculty page: Aram Harrow",
      url: "https://physics.mit.edu/faculty/aram-harrow/",
      note: "Degrees (2001, 2005), Bristol and Washington posts, joining MIT in 2013, tenure 2018, full professor 2022, research interests, centre affiliations, growing up in Michigan, and the list of awards from 2009 to 2023.",
    },
    {
      title: "Aram Harrow’s MIT homepage (brief CV)",
      url: "https://www.mit.edu/~aram/",
      note: "Dated positions (1997–2001, 2001–2005, 2005–2010, 2010–2012, 2013–2017, 2017–2022), service to QIP, TQC, FOCS, Quantum and SciRate, teaching record and lists of current and former PhD students.",
    },
    {
      title: "MIT Physics news, June 2018: newly tenured physics professors",
      url: "https://physics.mit.edu/?p=8096",
      note: "Description of his research at tenure: coherent classical communication, resource inequalities, representation theory, the 2008 linear systems algorithm and work on approximate monogamy and superselection of entanglement.",
    },
    {
      title: "DSpace@MIT: PhD thesis record, “Applications of coherent classical communication and the Schur transform to quantum information theory” (2005)",
      url: "https://dspace.mit.edu/handle/1721.1/34973",
      note: "Thesis title, degree year, full name, supervisor Isaac Chuang, and the two parts of the thesis. The library record gives his birth year as 1980.",
    },
    {
      title: "APS press release: Spring 2018 prizes and awards announced",
      url: "https://aps.org/newsroom/pressreleases/spring18-prizes.cfm",
      note: "Lists Aram W. Harrow of MIT for the Rolf Landauer and Charles H. Bennett Award in Quantum Computing with its citation; dated 23 October 2017.",
    },
    {
      title: "APS: Rolf Landauer and Charles H. Bennett Award in Quantum Computing",
      url: "https://www.aps.org/funding-recognition/award/landauer-bennett",
      note: "Award established in 2015 by the APS Division of Quantum Information, partly endowed by IBM, and what it recognises.",
    },
    {
      title: "arXiv:0811.3171, Harrow, Hassidim and Lloyd, “Quantum algorithm for solving linear systems of equations”",
      url: "https://arxiv.org/abs/0811.3171",
      note: "Authors, 19 November 2008 submission, 30 September 2009 final version, DOI to Physical Review Letters and the abstract’s cost comparison. We also read the full text in arXiv’s HTML rendering for the running time, algorithm steps, BQP-completeness reduction and stated caveats.",
    },
    {
      title: "Physical Review Letters abstract page: “Quantum Algorithm for Linear Systems of Equations”",
      url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.103.150502",
      note: "Journal title, volume 103 article 150502, received 5 July 2009, published 7 October 2009, and its marking as an Editors’ Suggestion.",
    },
    {
      title: "arXiv:quant-ph/0307091, Harrow, “Coherent Communication of Classical Messages”",
      url: "https://arxiv.org/abs/quant-ph/0307091",
      note: "Single author, 12 July 2003 submission, DOI to Physical Review Letters and abstract. We read the full text in arXiv’s HTML rendering for the definition of the cobit and the resource identities in the table.",
    },
    {
      title: "arXiv:quant-ph/0407082, Bacon, Chuang and Harrow, “Efficient Quantum Circuits for Schur and Clebsch-Gordan Transforms”",
      url: "https://arxiv.org/abs/quant-ph/0407082",
      note: "Authors, 12 July 2004 submission, circuit size poly(n, d, log 1/ε), the generalised phase estimation result and DOI to Physical Review Letters.",
    },
    {
      title: "DSpace@MIT: Harrow and Montanaro, “Quantum Computational Supremacy”",
      url: "https://dspace.mit.edu/handle/1721.1/123485",
      note: "Authors, Nature volume 549, pages 203–209, 14 September 2017, and abstract summary.",
    },
    {
      title: "arXiv:1511.02306, Childs, Kothari and Somma, quantum linear systems with exponentially improved dependence on precision",
      url: "https://arxiv.org/abs/1511.02306",
      note: "7 November 2015 submission, running time polynomial in log(1/ε) by avoiding phase estimation, same dependence on other parameters, and DOI to the SIAM Journal on Computing.",
    },
    {
      title: "Nature Physics: S. Aaronson, “Read the fine print” (2015)",
      url: "https://www.nature.com/articles/nphys3272",
      note: "Volume 11, pages 291–293, and the summary that exponential speedups claimed for quantum machine learning are not automatic and depend on the details of the algorithms.",
    },
    {
      title: "arXiv:1310.0017, Brandão and Harrow, “Product-state Approximations to Quantum Ground States”",
      url: "https://arxiv.org/abs/1310.0017",
      note: "Authors, 30 September 2013 submission and DOIs to STOC 2013 and Communications in Mathematical Physics. We read the full text in arXiv’s HTML rendering for Theorem 3’s bound and the quantum PCP discussion.",
    },
    {
      title: "arXiv:2004.00026, Harrow, “Small quantum computers and large classical data sets”",
      url: "https://arxiv.org/abs/2004.00026",
      note: "Single author and 31 March 2020 submission. We read the full text in arXiv’s HTML rendering for the coreset approach, the cost exponents and the named applications.",
    },
  ],
};
