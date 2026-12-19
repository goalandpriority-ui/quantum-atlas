import type { Person } from "../people";

export const person: Person = {
  slug: "vlatko-vedral",
  name: "Vlatko Vedral",
  birthplace: "Serbia, according to Closer to Truth’s contributor page; he grew up in Belgrade, then in Yugoslavia",
  nationality: "Described as a “Serbian-born British physicist” by Closer to Truth; his Oxford and Academia Europaea pages do not state a nationality (career in the United Kingdom and Singapore)",
  field: "Theoretical physics: quantum information theory, measures of entanglement and correlations, entanglement in many-body and macroscopic systems",
  affiliations: [
    "Imperial College London (BSc 1995, PhD 1998; lecturer and reader 2000–2004)",
    "University of Oxford (postdoctoral fellow 1998, Merton College junior research fellow 1998–2000, Keble College lecturer 2001–2003)",
    "University of Leeds (Centenary Professor of Quantum Information, 2004–2009)",
    "Centre for Quantum Technologies and Department of Physics, National University of Singapore (from December 2007)",
    "University of Oxford (Professor of Quantum Information Science from June 2009; Governing Body Fellow, Wolfson College)",
  ],
  era: "algorithms",
  shortBio:
    "Oxford physicist who, with Martin Plenio and colleagues, defined entanglement as distance from the unentangled states, using quantum relative entropy as the yardstick.",
  whyTheyMatter:
    "Teleportation, entanglement-based cryptography and many quantum protocols consume entanglement, so the field needs a way to say how much of it a noisy state holds. In 1997 Vlatko Vedral, then a PhD student at Imperial College London, and his co-authors listed the conditions any such measure should meet and proposed one that meets them: the relative entropy of entanglement, the distance from a state to the nearest unentangled state. It caps how many perfect Bell pairs can be distilled from noisy ones. He went on to separate classical from quantum correlations, to read entanglement off the magnetic behaviour of a crystal, and to propose entanglement as a test of whether gravity is quantum.",
  life: [
    { year: "1992–1995", event: "BSc in physics at Imperial College London, specialising in theoretical physics, with first-class honours in June 1995." },
    { year: "1995", event: "Begins a PhD at Imperial in October under Peter Knight. On 16 November posts “Quantum networks for elementary arithmetic operations” with Adriano Barenco and Artur Ekert." },
    { year: "1997", event: "On 11 February posts “Quantifying Entanglement” with Martin Plenio, M. A. Rippin and Peter Knight; in June receives Imperial’s Abdus Salam Award; on 17 July posts the follow-up with Plenio." },
    { year: "1998", event: "Completes his PhD in March with the thesis “Quantum Information Theory of Entanglement”; Elsag-Bailey postdoctoral fellow in Oxford from April to October." },
    { year: "1998–2000", event: "Junior research fellow at Merton College, Oxford." },
    { year: "2000–2003", event: "Governor’s lecturer, a permanent post, at Imperial College; from October 2001 also Senior College Lecturer at Keble College, Oxford." },
    { year: "2001", event: "Posts “The Role of Relative Entropy in Quantum Information Theory” on 19 February and, with Leah Henderson, “Classical, quantum and total correlations” on 8 May." },
    { year: "2002", event: "In March is a finalist in an international competition for young researchers held in Princeton in honour of John Archibald Wheeler." },
    { year: "2003–2004", event: "Reader in Quantum Physics at Imperial College." },
    { year: "2004", event: "In October becomes Centenary Professor of Quantum Information at Leeds. On 18 October posts, with Časlav Brukner and Anton Zeilinger, the copper nitrate entanglement paper." },
    { year: "2007", event: "Royal Society Wolfson Research Merit Award from March. In December becomes Principal Investigator at the Centre for Quantum Technologies and Professor of Physics at the National University of Singapore." },
    { year: "2009", event: "In June becomes Professor of Quantum Information Science at Oxford and a Governing Body Fellow of Wolfson College; receives the World Scientific (Physics Research) Medal and Prize of the Singapore Institute of Physics." },
    { year: "2010", event: "Receives the Marko Jarić Award of the Serbian Institute of Physics." },
    { year: "2015–2016", event: "Chair Professorship at Tsinghua University, Beijing; receives the Srpski Krivak award in Belgrade in 2015." },
    { year: "2017", event: "Becomes a Fellow of the Institute of Physics. On 19 July posts, with Chiara Marletto, a proposal to witness quantum gravity through entanglement." },
    { year: "2020–2022", event: "Elected to Academia Europaea in 2020; interviewed by Jim Al-Khalili for BBC Radio 4’s The Life Scientific in 2022." },
  ],
  story: [
    {
      heading: "From Belgrade to Imperial College",
      paras: [
        "The BBC Radio 4 programme The Life Scientific, in its episode description, says that Vedral grew up in Belgrade, then in Yugoslavia, and that as a high school student he was already drawn to one question: whether the laws of quantum mechanics, worked out for single atoms and photons, apply to large and complicated systems. That question runs through his later work, from entanglement in magnetic crystals to his proposal about gravity.",
        "He came to London for university. His curriculum vitae on the Academia Europaea site records a BSc in physics at Imperial College London from October 1992 to June 1995, first class, specialising in theoretical physics. The Life Scientific description adds that as an undergraduate he came across the title of a paper by an IBM physicist, “Information is physical”, and that it shaped his outlook. The phrase means that information always sits in some physical system, so storing, copying and erasing it are governed by physical law.",
        "The pages we opened give no date of birth, so this profile omits one. On nationality, the Closer to Truth website introduces him as a “Serbian-born British physicist”. His Oxford department page and his Academia Europaea profile state no nationality; the latter lists the United Kingdom as his main country of residence, which is a different thing. Two Serbian honours on the Academia Europaea list fit the Belgrade connection: the Marko Jarić Award of the Serbian Institute of Physics in 2010 and an award called “Srpski Krivak”, given in Belgrade in 2015. The profile does not describe either, and we have not guessed what they are for.",
      ],
    },
    {
      heading: "A PhD on entanglement with Peter Knight",
      paras: [
        "Vedral stayed at Imperial for his doctorate. His CV lists him as a PhD student from October 1995 to March 1998, supervised by Peter Knight, with a thesis titled “Quantum Information Theory of Entanglement”, which it says is summarised in his 2002 Reviews of Modern Physics article. He was funded by an Overseas Research Student Award and a University of London scholarship from the Knight Trust, and in June 1997 Imperial gave him its Abdus Salam Award.",
        "His early papers show his range. In November 1995, a month into the PhD, he posted a paper with Adriano Barenco and Artur Ekert on the circuits needed to run Shor’s factoring algorithm. By early 1997 he had moved to the question that defined his thesis: how to measure entanglement. His main collaborator there was Martin Plenio. The February 1997 paper “Quantifying Entanglement” lists Vedral, Plenio, M. A. Rippin and Knight as authors; the longer July 1997 paper “Entanglement measures and purification procedures” is by Vedral and Plenio alone.",
        "Together the two papers set out conditions for an entanglement measure, introduced measures built from distances between quantum states, and showed that the one built from quantum relative entropy caps how much entanglement can be distilled. Oxford’s physics department still lists the second paper first among his selected publications. After the PhD he went straight to Oxford, as an Elsag-Bailey postdoctoral fellow from April to October 1998 and then a junior research fellow at Merton College until 2000.",
      ],
    },
    {
      heading: "Imperial, Leeds, Singapore and Oxford",
      paras: [
        "The positions on his Academia Europaea profile move between London, Oxford, Leeds and Singapore. In October 2000 he returned to Imperial as a Governor’s lecturer, a permanent post, becoming Reader in Quantum Physics in October 2003; from 2001 to 2003 he also lectured at Keble College, Oxford. In October 2004 he became Centenary Professor of Quantum Information at Leeds, where he stayed until May 2009, held a Royal Society Wolfson Research Merit Award from March 2007 and organised a Foundations of Physics meeting in 2007.",
        "In December 2007 he also became a Principal Investigator at the Centre for Quantum Technologies and a Professor of Physics at the National University of Singapore, roles the profile lists as continuing. In 2009 the Singapore Institute of Physics gave him its World Scientific (Physics Research) Medal and Prize. In June 2009 he took up his present post as Professor of Quantum Information Science at Oxford, with a Governing Body Fellowship at Wolfson College. Oxford places him in the Atomic and Laser Physics sub-department and the Frontiers of Quantum Physics group. He held a Chair Professorship at Tsinghua University in Beijing in 2015–2016, became a Fellow of the Institute of Physics in 2017 and was elected to Academia Europaea in 2020.",
        "His CV, last updated in August 2020, gives a sense of scale: 40 graduated PhD students, more than 300 papers including 44 in Physical Review Letters and 13 in Nature, four invited reviews in Reviews of Modern Physics, more than 25,000 citations, and editorial board service for Annalen der Physik and Journal of Physics A. Closer to Truth, writing later, gives a figure of over 500 papers; the counts come from different dates.",
      ],
    },
    {
      heading: "Circuits for the arithmetic inside Shor’s algorithm",
      paras: [
        "Shor’s algorithm is often summarised as a quantum Fourier transform that finds a period. Most of the work comes earlier: the computer must evaluate a to the power x, modulo N, for a superposition of all x at once. This modular exponentiation is ordinary arithmetic, but it must be done with reversible gates, keeping intermediate results coherent and cleaning up scratch space so that it does not spoil the interference.",
        "The paper by Vedral, Barenco and Ekert, posted on 16 November 1995 and published in Physical Review A, gave explicit networks, building from a plain adder to modular addition, controlled modular multiplication and modular exponentiation. Its abstract names modular exponentiation as the most demanding part of factoring in time and memory, and shows that the extra memory needed to do it reversibly grows only linearly with the size of the number.",
        "The counts are explicit. If N needs n bits, the exponent register holds 2n qubits, because x ranges up to about N squared, and n more hold the result. The basic network adds 4n + 1 temporary qubits, for 7n + 1 in all. Noting that one adder register only ever holds classical values cuts this to 5n + 2, and an adder built from n-bit Toffoli gates with no temporary register brings it to 4n + 3. The number of elementary operations grows as n cubed. The paper makes no claim about error correction, which a real machine would need on top, but it turned “do modular exponentiation in superposition” into a circuit whose qubits and gates can be counted.",
      ],
      table: {
        caption: "Qubit counts for modular exponentiation in the Vedral, Barenco and Ekert networks (formulas from the paper; numbers computed for this profile)",
        head: ["Bits n in N", "Basic: 7n + 1", "Classical first register: 5n + 2", "No temporary adder register: 4n + 3"],
        rows: [
          ["4 (N = 15)", "29", "22", "19"],
          ["10", "71", "52", "43"],
          ["2,048 (RSA-2048)", "14,337", "10,242", "8,195"],
        ],
      },
    },
    {
      heading: "What a measure of entanglement has to do",
      paras: [
        "For a pure state of two qubits there was already a natural answer to “how entangled is it?”: the von Neumann entropy of either qubit alone, 0 for a product state and 1 bit for a Bell state. Mixed states, which is what experiments produce, were the problem. Local noise raises the entropy of one half without creating any entanglement, so that answer fails, and several competing mixed-state quantities had been proposed.",
        "“Quantifying Entanglement” began by listing what any good measure must satisfy. Condition E1: the measure is zero exactly for separable states, the ones two parties can prepare by acting separately and sharing classical randomness. Condition E2: local unitary operations, which only rotate each party’s basis, leave it unchanged. Condition E3: it cannot increase under local general measurements combined with classical communication, since anything those create is classical correlation.",
        "E3 is the heart of the matter. It says entanglement is a resource: two laboratories that act locally and phone each other cannot make more of it. The July 1997 paper by Vedral and Plenio refined E3 to cover the expected entanglement after local measurements with post-selection, closing a loophole in which a lucky outcome could seem to raise it, and proposed a fourth condition, E4: for pure states the measure should reduce to the entropy of entanglement. Additivity, the idea that two copies of a state hold exactly twice the entanglement of one, was stated as a conjecture rather than a requirement. The lasting move was methodological: from “here is a formula” to “here are the properties a formula must have”, so that any proposed measure can be checked against the list.",
      ],
    },
    {
      heading: "Entanglement as distance from the separable states",
      paras: [
        "Having stated the conditions, the 1997 papers proposed a geometric way to meet them. Picture all two-party density matrices as a space with the separable ones forming a convex region. The entanglement of a state σ is its distance to the nearest separable state ρ: E(σ) is the minimum of D(σ‖ρ) over separable ρ. The nearest separable state carries as much of the correlation as classical sharing can; what remains is quantum.",
        "Not every distance works. For E1, D must be zero only for identical states. For E3, D must not increase under completely positive, trace-preserving maps, the most general physical operations. E2 then follows because local rotations leave the separable set unchanged. Two distances qualify: the Bures metric, built from fidelity, and the quantum relative entropy S(σ‖ρ) = tr[σ(ln σ − ln ρ)]. The paper notes that relative entropy is not a true metric, since S(σ‖ρ) differs from S(ρ‖σ), but it has the monotonicity that matters, and it became the standard choice. It also has a statistical meaning: it sets how fast measurements on many copies of σ can rule out the hypothesis that they are copies of ρ.",
        "For pure states the July paper proved, as its Theorem 3, that the relative entropy of entanglement equals the entropy of entanglement in any dimension; the February paper had shown this only for maximally entangled states. The Bures version fails here, giving 4α²(1 − α²) for α|00⟩ + β|11⟩. For mixed states the measure generally needs numerical minimisation: for two qubits the paper writes a separable state with at most 16 product terms, a search over 79 real parameters, and notes that convexity makes any local minimum the global one.",
      ],
      worked: {
        title: "Worked example: the relative entropy of entanglement of a Werner state with F = 0.625",
        steps: [
          "A Werner state is a Bell state |Φ⁺⟩ mixed with white noise. Its fidelity F is the weight on |Φ⁺⟩; each of the other three Bell states gets (1 − F)/3.",
          "For Bell-diagonal states with largest weight F ≥ 1/2, the February 1997 paper gives E = F ln F + (1 − F) ln(1 − F) + ln 2. Dividing by ln 2 gives bits: E = 1 − H(F), with H the binary entropy.",
          "For F = 0.625: H(0.625) = −0.625 log₂ 0.625 − 0.375 log₂ 0.375 ≈ 0.424 + 0.531 ≈ 0.954 bits.",
          "So E ≈ 1 − 0.954 = 0.046 bits, matching the paper’s value of about 0.04 ln 2 in natural units.",
          "The paper quotes about 0.117 ln 2 for the entanglement of creation of the same state, more than twice as large: sensible measures disagree on mixed states.",
          "At F = 1/2 the formula gives 1 − H(0.5) = 0. Werner states with F ≤ 1/2 are separable.",
        ],
      },
    },
    {
      heading: "A ceiling on entanglement distillation",
      paras: [
        "Distillation takes many noisy entangled pairs and, using only local operations and classical communication, turns them into fewer pairs close to perfect Bell pairs, which teleportation and entanglement-based cryptography need. The best possible yield, the distillable entanglement, is hard to compute because it involves optimising over every protocol.",
        "Vedral and Plenio turned their measure into an upper bound using E3 directly. Start with n noisy pairs, each with relative entropy of entanglement E. A distillation protocol is a sequence of local operations and classical communication, so it cannot raise the total. If it ends with m perfect Bell pairs, each worth exactly 1, then m cannot exceed nE. However clever the protocol, the yield per pair is capped by E.",
        "The paper also proved that the entanglement of creation, the cost in Bell pairs of building a state, is never smaller than the relative entropy of entanglement, and for Werner states is strictly larger at every fidelity between 1/2 and 1. What can be extracted from a mixed state is generally less than what it costs to make. It notes that for Bell-diagonal states an independent bound by Rains matches its own. In the table, the formation column uses a standard two-qubit formula not given in the 1997 papers; it reproduces their 0.117 at F = 0.625.",
      ],
      table: {
        caption: "Werner states: relative entropy of entanglement (formula from Vedral and Plenio) versus entanglement of formation, in bits (computed for this profile)",
        head: ["Fidelity F", "Binary entropy H(F)", "Relative entropy of entanglement 1 − H(F)", "Entanglement of formation"],
        rows: [
          ["0.50", "1.000", "0.000", "0.000"],
          ["0.625", "0.954", "0.046", "0.118"],
          ["0.75", "0.811", "0.189", "0.355"],
          ["0.90", "0.469", "0.531", "0.722"],
          ["1.00", "0.000", "1.000", "1.000"],
        ],
      },
    },
    {
      heading: "Relative entropy as an organising principle",
      paras: [
        "In February 2001 Vedral posted a single-author review, “The Role of Relative Entropy in Quantum Information Theory”, published in Reviews of Modern Physics in 2002 and described in his CV as the summary of his thesis. Its abstract says that, unlike most presentations, it derives many key results of quantum information theory from one property of relative entropy, and uses information-theoretic arguments to outline the best speed-ups quantum computers can give.",
        "The property is monotonicity: for any completely positive, trace-preserving map Φ, S(Φσ‖Φρ) ≤ S(σ‖ρ). The review puts it as “quantum distinguishability never increases”. From it the review recovers the Holevo bound on how much classical information quantum states can carry, discusses the compression limit of a quantum source, frames entanglement measures, and ties the cost of erasing correlations to entropy dumped into the environment, in the spirit of Landauer’s principle. Superdense coding, teleportation and the Deutsch and Grover algorithms serve as worked illustrations.",
        "The statistical reading makes this a unifying tool. If data really come from distribution Q, the chance that a long sample looks as if it came from P falls off like e^(−nS(P‖Q)). For a coin that really lands heads with probability 2/3, S(fair‖biased) ≈ 0.085 bits, so a run of 100 tosses looks fair with probability of order 2^(−8.5), about 0.003. The review gives the quantum analogue for N copies of one state mistaken for another. Channel capacities and entanglement measures can then be read as statements about distinguishability. Many results in the review were first proved by others; its contribution was a single lens, and it explains why Vedral’s own measures are almost all built from relative entropy.",
      ],
    },
    {
      heading: "Separating classical from quantum correlations",
      paras: [
        "Entanglement is only part of how two quantum systems can be correlated. In a paper posted on 8 May 2001, Leah Henderson and Vedral asked how to split the total correlations of a two-party state, measured by the quantum mutual information, consistently into a classical and a quantum part.",
        "Their classical measure asks how much one party can learn about the other by measuring. Bob makes the best possible measurement on B; after outcome i, with probability p_i, Alice’s system is in state ρ_A^i. The classical correlation C_B is the largest achievable value of S(ρ_A) − Σ p_i S(ρ_A^i). They require such a measure to vanish on product states, be unchanged by local unitaries, not increase under local operations, and equal the entropy of either subsystem for pure states. The third is the paper’s central proof; they note it would fail if classical communication were allowed.",
        "For pure states everything fits: total correlations are twice the entanglement and the classical part equals the entanglement. For mixed states the paper found a gap. In a separable state built from the non-orthogonal states |0⟩ and |+⟩, classical correlations plus entanglement, which is zero, do not account for all of the total.",
        "That leftover became known as quantum discord. A 2012 review Vedral co-wrote with Kavan Modi, Aharon Brodutch, Hugo Cable and Tomasz Paterek defines discord as mutual information minus the classical correlation optimised over measurements on one side, and notes that “unentangled states exhibit nonclassical behavior too”. His CV records an international meeting on discord he organised in 2011.",
      ],
      worked: {
        title: "Worked example: splitting the correlations of a mixture of two Bell states",
        steps: [
          "Take p|Φ⁺⟩⟨Φ⁺| + (1 − p)|Φ⁻⟩⟨Φ⁻|, a Bell state with phase noise. Henderson and Vedral give: total correlations I = 2 − H(p), relative entropy of entanglement E = 1 − H(p), classical correlations C = 1.",
          "For p = 0.75: H(0.75) = −0.75 log₂ 0.75 − 0.25 log₂ 0.25 ≈ 0.311 + 0.5 = 0.811 bits.",
          "So I ≈ 1.189 bits, E ≈ 0.189 bits and C = 1 bit.",
          "Check: E + C = 0.189 + 1 = 1.189 = I. Here the total splits exactly.",
          "Why C stays at 1: both |Φ⁺⟩ and |Φ⁻⟩ give perfectly matching results when both qubits are measured in the 0/1 basis, so phase noise leaves one full classical bit. At p = 0.5 the entanglement is gone and that classical bit remains.",
        ],
      },
    },
    {
      heading: "Entanglement in a magnetic crystal",
      paras: [
        "Entanglement in large systems, the interest the Life Scientific description traces to his school days, is a long-running theme; his Academia Europaea profile lists many-body physics among his fields. A clear example is a paper posted on 18 October 2004 with Časlav Brukner and Anton Zeilinger, later in Physical Review A, arguing that measurements made long before quantum information existed already show entanglement in a solid.",
        "The material is copper nitrate, whose magnetic moments form spin-1/2 chains with alternating couplings, J₁ ≈ 0.44 meV within pairs and J₂ ≈ 0.11 meV between them. Because J₂/J₁ ≈ 0.24 is small, it behaves nearly as independent spin pairs, each mostly in its singlet ground state at low temperature, which is a maximally entangled Bell state.",
        "The witness comes from thermodynamics. The zero-field susceptibility depends on the neighbour correlation: χ ≈ (g²μ_B²N/kT)[1/4 + ⟨S₀·S₁⟩/3]. Separable states cannot push that correlation below −1/4, so they obey χ ≥ (g²μ_B²N/kT)/6; a measured value below the line means entanglement. Applied to susceptibility data published in 1963 by L. Berger and colleagues, it is violated below about 5 K. Neutron-scattering correlations measured in 2000 by Xu, Broholm, Reich and Adams independently give entanglement below about 5 K, give or take 1 K. The dimer model puts the switch-off at J₁/(k ln 3) ≈ 4.6 K. The inference rests on the dimer model being accurate, so it reads entanglement from bulk data rather than measuring two particular spins.",
      ],
      table: {
        caption: "Copper nitrate in the dimer model (J₁/k ≈ 5.1 K): neighbour correlation, concurrence and susceptibility relative to the separable bound (computed from the paper’s formulas)",
        head: ["Temperature (K)", "Correlation ⟨S₀·S₁⟩", "Concurrence", "χ ÷ separable bound (below 1 means entangled)"],
        rows: [
          ["1", "−0.732", "0.964", "0.04"],
          ["2", "−0.561", "0.621", "0.38"],
          ["3", "−0.396", "0.293", "0.71"],
          ["4", "−0.294", "0.089", "0.91"],
          ["5", "−0.231", "0", "1.04"],
          ["6", "−0.188", "0", "1.12"],
        ],
      },
      worked: {
        title: "Worked example: where the copper nitrate witness switches off",
        steps: [
          "Convert the coupling: 0.44 meV divided by Boltzmann’s constant, 8.617 × 10⁻⁵ eV per kelvin, gives J₁/k ≈ 5.1 K.",
          "In the dimer model, with x = e^(−J₁/kT), the neighbour correlation is −(3/4)(1 − x) ÷ (1 + 3x).",
          "The separable bound is reached when this equals −1/4: (1 − x) ÷ (1 + 3x) = 1/3, so 3 − 3x = 1 + 3x and x = 1/3.",
          "Then T = J₁/(k ln 3) ≈ 5.1 ÷ 1.0986 ≈ 4.6 K, the paper’s theoretical critical temperature.",
          "At 3 K, x ≈ 0.183 and the correlation is −0.75 × 0.817 ÷ 1.549 ≈ −0.396. The bracket 1/4 − 0.396/3 ≈ 0.118 is below 1/6 ≈ 0.167, so the witness signals entanglement. At 6 K the bracket is about 0.187, above 1/6, and the witness is silent.",
        ],
      },
    },
    {
      heading: "Entanglement as a test of quantum gravity",
      paras: [
        "On 19 July 2017 Chiara Marletto and Vedral posted “Gravitationally-induced entanglement between two massive particles is sufficient evidence of quantum effects in gravity”, published in Physical Review Letters that year and listed by Oxford among his selected papers.",
        "The abstract starts from the difficulty: gravity’s coupling is about 43 orders of magnitude weaker than the fine-structure constant, so quantum gravitational effects are tiny and detecting gravitons is considered practically impossible. Instead the authors use an argument from quantum information: any system that can mediate entanglement between two quantum systems must itself be quantum, whatever its dynamics. This echoes condition E3. Local operations and classical communication cannot create entanglement, and a classical field between two masses acts like a classical channel.",
        "The proposed experiment places each of two masses in a superposition of two locations and lets them interact only through gravity. Each pair of locations picks up a different phase because the gravitational energy depends on distance. If the masses end up entangled, the abstract argues, the field that mediated the interaction cannot have been classical. The authors stress that no quantum control of gravity itself is needed. The conclusion depends on what counts as a classical mediator, so it should be weighed together with that assumption. The abstract presents a proposal, and the sources we opened do not report the experiment as done.",
      ],
      worked: {
        title: "Worked example: the size of a gravitational phase between two small masses (illustrative numbers)",
        steps: [
          "Scale: for two electrons G m²/(ħc) ≈ 1.75 × 10⁻⁴⁵, against a fine-structure constant of about 7.3 × 10⁻³, a ratio of about 2.4 × 10⁻⁴³, one way to see the abstract’s 43 orders of magnitude.",
          "A branch where the masses sit a distance d apart gains phase φ = G m² t ÷ (ħ d) in time t.",
          "Choose illustrative values (ours, not the paper’s): m = 10⁻¹⁴ kg, d = 200 μm, t = 1 s. Then G m² ≈ 6.67 × 10⁻³⁹ J m, and dividing by ħ ≈ 1.055 × 10⁻³⁴ J s gives about 6.3 × 10⁻⁵ m per second.",
          "Dividing by d = 2 × 10⁻⁴ m gives φ ≈ 0.32 radians per second, so the superpositions must last around a second for branch phases to differ appreciably.",
          "A 10⁻¹⁴ kg carbon particle holds roughly 5 × 10¹¹ atoms (about 2 × 10⁻²⁶ kg each). Keeping that many atoms in a coherent spatial superposition for a second is the central challenge the proposal sets.",
        ],
      },
    },
    {
      heading: "His views on information, and the macroscopic programme",
      paras: [
        "Alongside research papers Vedral writes for general readers. His website lists six books: Decoding Reality, Introduction to Quantum Information Science, Solid State Quantum Information, Introductory Quantum Physics and Relativity, Modern Foundations of Quantum Optics, and Portals to a New Reality: Five Pathways to the Future of Physics. He also writes a Substack, Musings on Quantum Mechanics.",
        "The Life Scientific description states his central idea: he regards the universe as made up of quantum bits of information and argues that information, rather than energy or matter, is the better foundation for understanding reality; he calls himself a quantum information practitioner. His website’s summary of the 2022 interview with Jim Al-Khalili says he argued that the universe can be understood as a large quantum computer and that information may underlie an ultimate theory of everything. These are his views, a philosophical programme rather than results. No experiment has shown information to be more fundamental than matter, and it is not a consensus position in physics.",
        "A related research line pushes entanglement towards biology. His CV records a quantum biology workshop he organised in 2009 and a group of 15 Oxford academics at the James Martin School that he led on “bio-inspired quantum technologies”. Living cells are warm and noisy, the setting where quantum coherence is usually expected to vanish fastest, so whether entanglement plays any functional role there is far harder to settle than in a crystal at a few kelvin, and none of the sources we opened claims it has been settled.",
      ],
    },
    {
      heading: "Limits, open questions and where the work stands",
      paras: [
        "The relative entropy of entanglement solved one problem and exposed others. It has no general closed form for mixed states: even for two qubits the 1998 paper had to search numerically over 79 parameters, and the description of the separable set grows quickly with system size. The paper also left additivity open. If it fails for some states, the single-copy value and the value per copy over many copies differ, and the distillation bound is best stated with the latter.",
        "Measures also disagree, as the Werner table shows: there is no single amount of entanglement for a mixed state. Each measure answers a different operational question, such as what a state costs to make, what can be distilled from it, or how distinguishable it is from separable states. The 1997 conditions define a family of admissible answers rather than one correct one.",
        "The correlations work left its own question, since Henderson and Vedral could not say how total, classical and entangled correlations relate for general mixed states. The copper nitrate argument is model-dependent, and the gravity test rests on an assumption about classical mediators and on an experiment that has yet to be reported. What has lasted is a way of working: define the resource by what local classical operations cannot do, build measures that respect that, then look for it in unexpected places, from Shor’s circuits to magnetic crystals to the gravitational field.",
      ],
    },
  ],
  keyContributions: [
    {
      title: "Explicit quantum circuits for modular exponentiation",
      year: "1995",
      description:
        "With Adriano Barenco and Artur Ekert, gave reversible networks for addition, modular addition, modular multiplication and modular exponentiation, the costliest step of Shor’s algorithm. For an n-bit modulus the basic design needs 7n + 1 qubits, reduced to 4n + 3, with of order n³ gates, and the extra memory grows only linearly with the size of the number.",
    },
    {
      title: "Conditions for entanglement measures",
      year: "1997",
      description:
        "With Martin Plenio, M. A. Rippin and Peter Knight, set out what any entanglement measure should satisfy: zero exactly on separable states, invariance under local unitaries, and no increase under local operations with classical communication. The follow-up with Plenio refined the third condition and proposed agreement with the entropy of entanglement for pure states.",
    },
    {
      title: "The relative entropy of entanglement",
      year: "1997–1998",
      description:
        "Defined entanglement as quantum relative entropy distance to the nearest separable state. Proved that it equals the entropy of entanglement for pure states, never exceeds the entanglement of creation, and caps the Bell pairs any distillation protocol can produce. For a Werner state with fidelity 0.625 it gives about 0.046 bits, against about 0.117 for the entanglement of creation.",
    },
    {
      title: "Relative entropy as a unifying tool",
      year: "2001–2002",
      description:
        "A Reviews of Modern Physics review, summarising his thesis, that derives many results of quantum information theory from the monotonicity of relative entropy under physical operations, treating the Holevo bound, compression, entanglement measures and the cost of erasing correlations in one framework, with teleportation and the Deutsch and Grover algorithms as examples.",
    },
    {
      title: "A measure of classical correlations",
      year: "2001",
      description:
        "With Leah Henderson, measured classical correlations by the largest entropy reduction one party can cause in the other by measuring, proved it does not increase under local operations, and found separable states where classical correlations and entanglement do not add up to the total, the gap later studied as quantum discord.",
    },
    {
      title: "Entanglement read from bulk magnetic data",
      year: "2004",
      description:
        "With Časlav Brukner and Anton Zeilinger, showed that magnetic susceptibility can witness entanglement in spin chains and applied it to 1963 susceptibility data and 2000 neutron data on copper nitrate. Both independent data sets indicate entanglement below about 5 K, close to the dimer-model value of 4.6 K, an example of entanglement inferred from ordinary thermodynamic measurements on a whole crystal.",
    },
    {
      title: "Gravity-mediated entanglement as a quantum gravity test",
      year: "2017",
      description:
        "With Chiara Marletto, argued that if two masses in superpositions of location become entangled through gravity alone, the gravitational field must be non-classical, because a classical mediator cannot create entanglement. The proposal avoids graviton detection and needs no quantum control of gravity itself, but it requires massive objects to stay in spatial superposition for times of order a second.",
    },
  ],
  honors: [
    { year: "1995–1998", name: "Overseas Research Student Award, Imperial College" },
    { year: "1996–1998", name: "University of London Scholarship Award (the Knight Trust)" },
    { year: "1997", name: "Abdus Salam Award, Imperial College" },
    { year: "2002", name: "Finalist, international competition for young researchers in honour of John Archibald Wheeler, Princeton" },
    { year: "2007–2009", name: "Royal Society Wolfson Research Merit Award" },
    { year: "2009", name: "World Scientific (Physics Research) Medal and Prize, Singapore Institute of Physics" },
    { year: "2010", name: "Marko Jarić Award, Serbian Institute of Physics" },
    { year: "2015", name: "Award “Srpski Krivak”, Belgrade" },
    { year: "2015–2016", name: "Chair Professorship, Tsinghua University, Beijing" },
    { year: "2017", name: "Fellow of the Institute of Physics" },
    { year: "2020", name: "Member of Academia Europaea (physics section)" },
  ],
  publications: [
    {
      title: "Quantum networks for elementary arithmetic operations (with A. Barenco and A. Ekert)",
      year: "1995",
      venue: "arXiv:quant-ph/9511018; Physical Review A 54, 147",
      url: "https://arxiv.org/abs/quant-ph/9511018",
    },
    {
      title: "Quantifying Entanglement (with M. B. Plenio, M. A. Rippin and P. L. Knight)",
      year: "1997",
      venue: "Physical Review Letters 78, 2275",
      url: "https://arxiv.org/abs/quant-ph/9702027",
    },
    {
      title: "Entanglement measures and purification procedures (with M. B. Plenio)",
      year: "1998",
      venue: "Physical Review A 57, 1619",
      url: "https://arxiv.org/abs/quant-ph/9707035",
    },
    {
      title: "Classical, quantum and total correlations (with L. Henderson)",
      year: "2001",
      venue: "Journal of Physics A 34 (DOI 10.1088/0305-4470/34/35/315)",
      url: "https://arxiv.org/abs/quant-ph/0105028",
    },
    {
      title: "The role of relative entropy in quantum information theory",
      year: "2002",
      venue: "Reviews of Modern Physics 74, 197",
      url: "https://arxiv.org/abs/quant-ph/0102094",
    },
    {
      title: "Crucial role of quantum entanglement in bulk properties of solids (with Č. Brukner and A. Zeilinger)",
      year: "2004",
      venue: "arXiv:quant-ph/0410138; Physical Review A 73, 012110",
      url: "https://arxiv.org/abs/quant-ph/0410138",
    },
    {
      title: "Gravitationally-induced entanglement between two massive particles is sufficient evidence of quantum effects in gravity (with C. Marletto)",
      year: "2017",
      venue: "Physical Review Letters 119, 240402",
      url: "https://arxiv.org/abs/1707.06036",
    },
  ],
  legacy: [
    "The question “how much entanglement does this mixed state contain?” now has an accepted method of attack, and Vedral’s papers with Plenio, Rippin and Knight supplied much of it: state the properties a measure must have, above all that local operations and classical communication cannot increase it, then build measures that satisfy them. The relative entropy of entanglement is one of the measures routinely compared with the entanglement of formation and distillable entanglement, and its role as a ceiling on distillation follows in a few lines from the conditions.",
    "His Reviews of Modern Physics article gave the field a single lens for many of its limits: one quantity measures entanglement, bounds the classical information quantum states carry, and links information to thermodynamics. That perspective shaped later correlation measures, including the classical correlation measure with Leah Henderson and the discord measures built on it. The 1995 arithmetic networks with Barenco and Ekert, for their part, are an early example of counting qubits and gates for the whole of Shor’s algorithm, the accounting on which estimates of the resources needed to break public-key cryptography depend.",
    "His work on solids helped show that entanglement can be detected through bulk quantities such as susceptibility, linking quantum information with condensed matter physics, and his proposal with Chiara Marletto turned the question of whether gravity is quantum into a question about whether two laboratory masses can become entangled. Through 40 graduated PhD students, according to his 2020 CV, and posts in London, Leeds, Singapore and Oxford, he has also trained a sizeable part of the quantum information community.",
  ],
  misconceptions: [
    {
      myth: "There is one correct number for how entangled a mixed state is.",
      fact: "Vedral’s own papers show otherwise. For a Werner state with fidelity 0.625 the relative entropy of entanglement is about 0.046 bits, while the entanglement of creation is about 0.117. Each measure answers a different operational question; the 1997 conditions say which measures are admissible rather than picking one.",
    },
    {
      myth: "The relative entropy of entanglement is a distance in the ordinary sense.",
      fact: "The 1997 paper points out that quantum relative entropy is not a true metric, because S(σ‖ρ) differs from S(ρ‖σ). What makes it suitable is that it never increases under physical operations, which guarantees that local operations and classical communication cannot raise the resulting measure.",
    },
    {
      myth: "The copper nitrate paper measured entanglement between two specific spins.",
      fact: "It inferred entanglement from bulk data, the susceptibility of the whole crystal and neutron-scattering correlations, interpreted through a model of weakly coupled spin pairs. The conclusion, entanglement below about 5 K, depends on that dimer description being accurate.",
    },
    {
      myth: "Gravitationally induced entanglement between masses has already been observed, or Vedral has shown the universe is made of information.",
      fact: "The 2017 paper with Chiara Marletto is a proposal, and the sources we opened do not report the experiment as done. That the universe is best understood as quantum information is his view, set out in popular writing and interviews; it is a philosophical position, not an experimental result.",
    },
  ],
  faq: [
    {
      q: "What is Vlatko Vedral best known for?",
      a: "Quantifying entanglement. In 1997, during his PhD at Imperial College London, he and his co-authors set out conditions any entanglement measure should satisfy and introduced the relative entropy of entanglement, the distance from a state to the nearest separable state. Oxford’s physics department lists the 1998 paper on this measure, written with Martin Plenio, first among his selected publications. He later applied entanglement ideas to large systems such as magnetic crystals, and to gravity.",
    },
    {
      q: "What is the relative entropy of entanglement in simple terms?",
      a: "Picture all states of two quantum systems, with the unentangled ones forming a region. The relative entropy of entanglement measures how far a state is from the nearest unentangled state, using quantum relative entropy as the distance. Relative entropy sets how quickly measurements on many copies can tell two states apart, so a highly entangled state is one that tests quickly distinguish from any unentangled imitation. For pure states it equals the familiar entropy of entanglement.",
    },
    {
      q: "Why does the measure cap entanglement distillation?",
      a: "Distillation turns many noisy entangled pairs into fewer near-perfect Bell pairs using only local operations and classical communication, which cannot increase the relative entropy of entanglement. Starting with n pairs of entanglement E each and ending with m perfect pairs worth 1 each, m cannot exceed nE. So E per pair is a ceiling on what any protocol can achieve, as the 1998 paper with Martin Plenio showed.",
    },
    {
      q: "Who supervised his PhD and what was his thesis?",
      a: "His curriculum vitae on the Academia Europaea site lists Peter Knight as his supervisor at Imperial College London, where he was a PhD student from October 1995 to March 1998. The thesis was titled “Quantum Information Theory of Entanglement”. According to the same CV, its content is summarised in his 2002 Reviews of Modern Physics article on the role of relative entropy in quantum information theory.",
    },
    {
      q: "What positions has he held?",
      a: "After a BSc and PhD at Imperial he was a postdoctoral fellow in Oxford and a junior research fellow at Merton College (1998–2000), then lecturer and reader at Imperial (2000–2004), also lecturing at Keble College, Oxford, and Centenary Professor of Quantum Information at Leeds (2004–2009). Since December 2007 he has been a Principal Investigator at Singapore’s Centre for Quantum Technologies, and since June 2009 Professor of Quantum Information Science at Oxford and a fellow of Wolfson College.",
    },
    {
      q: "What did his work on Shor’s algorithm contribute?",
      a: "With Adriano Barenco and Artur Ekert he gave explicit reversible circuits for the arithmetic Shor’s algorithm needs, ending with modular exponentiation, which the paper identifies as the most demanding step. For an n-bit number the basic design uses 7n + 1 qubits, which the authors reduced to 4n + 3, with a gate count growing as n³. For N = 15 that is 29 or 19 qubits, before any error correction.",
    },
    {
      q: "How can a magnetic measurement show entanglement?",
      a: "In spin-1/2 chains the magnetic susceptibility depends on the correlation between neighbouring spins. Brukner, Vedral and Zeilinger showed that separable states cannot push that correlation below −1/4, which sets a minimum susceptibility; a measured value below it means the spins are entangled. Applied to copper nitrate data from 1963 and neutron data from 2000, this indicates entanglement below about 5 K.",
    },
    {
      q: "What is the Marletto and Vedral proposal about gravity?",
      a: "It argues that if two masses, each in a superposition of two locations, become entangled while interacting only through gravity, then gravity must have quantum features, because a classical mediator cannot create entanglement. This avoids detecting gravitons, which their abstract calls practically impossible. The difficulty is experimental: the masses must be heavy enough for gravity to matter yet stay in superposition long enough for the small gravitational phases to build up.",
    },
    {
      q: "What is his nationality?",
      a: "The Closer to Truth website describes him as a “Serbian-born British physicist”. His Oxford department page and Academia Europaea profile do not state a nationality. The BBC’s Life Scientific episode description says he grew up in Belgrade, then in Yugoslavia, and since his undergraduate years his career has been in the United Kingdom, with a continuing role in Singapore and a visiting chair in Beijing.",
    },
  ],
  related: [
    { label: "Entanglement", href: "/dictionary/entanglement" },
    { label: "Entanglement entropy", href: "/dictionary/entanglement-entropy" },
    { label: "Entanglement distillation", href: "/dictionary/entanglement-distillation" },
    { label: "Entanglement witness", href: "/dictionary/entanglement-witness" },
    { label: "Quantum discord", href: "/dictionary/quantum-discord" },
    { label: "Concurrence", href: "/dictionary/concurrence" },
    { label: "Von Neumann entropy", href: "/dictionary/von-neumann-entropy" },
    { label: "Density matrix", href: "/dictionary/density-matrix" },
    { label: "Entanglement measures lab", href: "/entanglement-measures-lab" },
    { label: "Shor’s algorithm", href: "/algorithms/shors-algorithm" },
  ],
  relatedPeople: ["artur-ekert", "anton-zeilinger", "charles-bennett", "peter-shor", "benjamin-schumacher", "david-deutsch"],
  reviewed: "December 2026",
  sources: [
    {
      title: "University of Oxford, Department of Physics: Prof Vlatko Vedral FInstP",
      url: "https://www.physics.ox.ac.uk/our-people/vedral?page=0",
      note: "Title Professor of Quantum Information Science, FInstP, Atomic and Laser Physics sub-department, Frontiers of Quantum Physics group, Clarendon Laboratory, and selected publications including the 1998 Plenio paper and the 2017 Marletto paper.",
    },
    {
      title: "Academia Europaea member profile: Vlatko Vedral",
      url: "https://ae-info.org/ae/User/Vedral_Vlatko",
      note: "Election in 2020 to the physics section, main country of residence (not a nationality), full list of positions with months and years from 1998 to the present, and the honours and awards list used here.",
    },
    {
      title: "Academia Europaea: Vlatko Vedral, Curriculum Vitae",
      url: "https://www.ae-info.org/ae/User/Vedral_Vlatko/CV",
      note: "BSc 1992–1995 and PhD 1995–1998 at Imperial, thesis title and supervisor Peter Knight, thesis summarised in the 2002 RMP review, 40 PhD graduates, publication and lecture counts, editorial boards, meetings organised and the bio-inspired quantum technologies group (page last changed August 2020).",
    },
    {
      title: "Closer to Truth: contributor page for Vlatko Vedral",
      url: "https://closertotruth.com/contributor/vlatko-vedral/",
      note: "Description as a “Serbian-born British physicist”, PhD from Imperial in 1998, positions summary, figure of over 500 papers, and the book Portals to a New Reality. The only opened page that states a nationality.",
    },
    {
      title: "The Life Scientific (BBC Radio 4): “Vlatko Vedral on the universe as quantum information”, episode description via Global Player",
      url: "https://www.globalplayer.com/podcasts/episodes/7Dre9YR",
      note: "BBC’s episode description, read on the Global Player podcast page because the BBC page could not be opened: grew up in Belgrade in Yugoslavia, high school interest in quantum laws for large systems, the “Information is physical” paper as an undergraduate, and his view of the universe as quantum information.",
    },
    {
      title: "Vlatko Vedral’s website: “The Life Scientific interview on BBC Radio 4”",
      url: "https://www.vlatkovedral.com/the-life-scientific-on-bbc-radio-4/",
      note: "Post dated 21 June 2022: interview by Jim Al-Khalili, his argument that the universe can be seen as a quantum computer, the Substack Musings on Quantum Mechanics, and the list of six books.",
    },
    {
      title: "V. Vedral, A. Barenco and A. Ekert, “Quantum Networks for Elementary Arithmetic Operations” (arXiv:quant-ph/9511018)",
      url: "https://arxiv.org/abs/quant-ph/9511018",
      note: "Submission date 16 November 1995, DOI 10.1103/PhysRevA.54.147, abstract on modular exponentiation and linear memory; full text for the 7n + 1, 5n + 2 and 4n + 3 qubit counts, register breakdown and n³ gate scaling.",
    },
    {
      title: "V. Vedral, M. B. Plenio, M. A. Rippin and P. L. Knight, “Quantifying Entanglement” (arXiv:quant-ph/9702027)",
      url: "https://arxiv.org/abs/quant-ph/9702027",
      note: "Submission date 11 February 1997, DOI 10.1103/PhysRevLett.78.2275; full text for conditions E1–E3, the distance definition, relative entropy and Bures choices, the Bell-diagonal formula and the Werner state values 0.04 ln 2 and 0.117 ln 2.",
    },
    {
      title: "V. Vedral and M. B. Plenio, “Entanglement Measures and Purification Procedures” (arXiv:quant-ph/9707035)",
      url: "https://arxiv.org/abs/quant-ph/9707035",
      note: "Submitted 17 July 1997, DOI 10.1103/PhysRevA.57.1619; refined E3 and proposed E4, pure-state theorem, Bures result 4α²(1 − α²), comparison with entanglement of creation, distillation bound, 79-parameter search and the additivity conjecture.",
    },
    {
      title: "V. Vedral, “The Role of Relative Entropy in Quantum Information Theory” (arXiv:quant-ph/0102094)",
      url: "https://arxiv.org/abs/quant-ph/0102094",
      note: "Submitted 19 February 2001, DOI 10.1103/RevModPhys.74.197; abstract on deriving results from one property of relative entropy, and full text for monotonicity, the Sanov-type interpretation, Holevo bound and erasure discussion.",
    },
    {
      title: "L. Henderson and V. Vedral, “Classical, quantum and total correlations” (arXiv:quant-ph/0105028)",
      url: "https://arxiv.org/abs/quant-ph/0105028",
      note: "Submitted 8 May 2001, DOI 10.1088/0305-4470/34/35/315; full text for the definition of C_B, the four required properties, pure-state results, the two-Bell-state example and the separable |0⟩ and |+⟩ puzzle.",
    },
    {
      title: "Č. Brukner, V. Vedral and A. Zeilinger, “Crucial Role of Quantum Entanglement in Bulk Properties of Solids” (arXiv:quant-ph/0410138)",
      url: "https://arxiv.org/abs/quant-ph/0410138",
      note: "Submitted 18 October 2004, DOI 10.1103/PhysRevA.73.012110; full text for the susceptibility witness, couplings J₁ ≈ 0.44 meV and J₂ ≈ 0.11 meV, the 1963 and 2000 data, critical temperatures of about 4.6 K and 5 K, and the 0.3 K correlation.",
    },
    {
      title: "K. Modi, A. Brodutch, H. Cable, T. Paterek and V. Vedral, “The classical-quantum boundary for correlations: discord and related measures” (arXiv:1112.6238, ar5iv HTML)",
      url: "https://ar5iv.arxiv.org/html/1112.6238",
      note: "Authors, abstract quote that unentangled states show nonclassical behaviour, definition of discord as mutual information minus measurement-optimised classical correlation, and the introduction’s account of why entanglement does not capture all nonclassical correlations.",
    },
    {
      title: "C. Marletto and V. Vedral, “Gravitationally-induced entanglement between two massive particles is sufficient evidence of quantum effects in gravity” (arXiv:1707.06036)",
      url: "https://arxiv.org/abs/1707.06036",
      note: "Submitted 19 July 2017, DOI 10.1103/PhysRevLett.119.240402; abstract on the 43 orders of magnitude, the mediator argument and the two-mass superposition proposal.",
    },
  ],
};
