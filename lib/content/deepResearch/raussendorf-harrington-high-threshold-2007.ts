import type { DeepProfile } from "../deepTypes";

export const raussendorfHarringtonHighThreshold2007Deep: DeepProfile = {
  checkedOn: "December 30, 2026",
  sections: [
    {
      heading: "Three claims in a four-page letter, and what kind of evidence backs each",
      body: [
        "The letter packs three different kinds of statement into four pages, and they deserve different levels of trust. The first is a construction: an explicit pattern of preparations, nearest-neighbour Ising gates and single-qubit measurements on a flat array that, if run without errors, performs any quantum circuit. The second is a number, the threshold of 7.5 × 10⁻³ per error source, which comes from computer simulation of one noise model with one decoder. The third is a scaling law for the cost, S′ ~ S log³ S, which is an asymptotic argument about how the size of the holes must grow with the length of the computation.",
        "Keeping these apart avoids most misreadings. Nothing in the letter is a proof that the threshold is 0.75%; it is an estimate for a specific model, and a better decoder could raise it. The magic-state threshold of 1/(6√35) is not a simulation at all but a leading-order formula and the overhead result says nothing about constant factors.",
      ],
      table: {
        caption: "The letter’s main statements and what supports each (sorted for this page from the arXiv full text of quant-ph/0610082)",
        headers: ["Statement", "Value or form", "Type of evidence", "Rests on"],
        rows: [
          ["Universal computation with local 2D operations", "Explicit pattern, period six in time", "Construction", "Cluster-state identities and the slice-by-slice reduction"],
          ["Topological threshold", "7.5 × 10⁻³ per source", "Numerical simulation", "Four equal error sources, matching decoder, instant classical processing"],
          ["Magic-state threshold", "1/(6√35) ≈ 2.8 × 10⁻²", "Leading-order estimate", "Injected error 6p and recursion 35ε³"],
          ["Overall threshold", "7.5 × 10⁻³", "Minimum of the two above", "Both estimates holding"],
          ["Overhead", "S log³ S", "Asymptotic scaling", "Exponents 3 (topological) and log₃ 15 (distillation)"],
        ],
      },
    },
    {
      heading: "Inside the elementary cell: a worked check of the parity structure",
      body: [
        "The lattice behind the scheme is easy to describe and easy to get wrong, so this page builds it and checks it directly. Take a cubic lattice and put one qubit at the centre of every face and one at the centre of every edge. Join a face qubit to the four edge qubits on that face’s border. With periodic boundaries, every cube then owns three faces and three edges, giving 6 qubits per elementary cell, and every qubit has exactly 4 neighbours: a face touches its 4 border edges, and an edge lies on 4 faces.",
        "A cluster state on this graph is the joint +1 eigenstate of one operator per qubit, K_q = X on q times Z on each neighbour of q. Multiply the six operators belonging to the faces of one cube. Each of the cube’s 12 edges lies on exactly two of its six faces, so every Z appears twice and cancels. What remains is X on the six face qubits. So in an error-free run, the product of the six X-measurement outcomes on any cube’s faces is +1. That product is the parity check that the bulk measurements in region V provide, read off from outcomes already collected. The same cancellation happens for the six edges meeting at a vertex, which gives the checks of the second, dual lattice. The Python check for this page confirms both products: X weight 6, Z weight 0.",
        "Now trace an error. A Z error on a face qubit flips that qubit’s X outcome. A face is shared by two cubes, so both of those cubes now show odd parity. A chain of errors on faces that touch end to end flips every cube along the chain twice, except the two at the ends. As a worked case, flip three faces in a bent line: the face between cubes (0,1,1) and (1,1,1), then the face between (1,1,1) and (1,1,2), then the face between (1,1,2) and (1,0,2). Counting per cube: (0,1,1) is hit once, (1,1,1) twice, (1,1,2) twice and (1,0,2) once. Only the two end cubes report a problem; the Python check for this page, run on a 4 × 4 × 4 periodic lattice of 384 qubits, returns exactly (0,1,1) and (1,0,2).",
        "This is all the decoder ever sees: a set of odd cubes, which are the ends of error chains. Minimum-weight matching pairs them up by the shortest connecting paths. Here the shortest path between (0,1,1) and (1,0,2) has length 3, the same as the true chain, so a correction along any length-3 path between them succeeds. If the decoder picks a different path from the real one, the error and the correction together form a closed loop of faces. A closed loop is harmless, unless it encircles a defect or stretches between two defects. That is the whole topological idea in one sentence: mistakes only matter when they have the shape of a long loop or a long bridge, and those are exponentially unlikely below threshold.",
      ],
    },
    {
      heading: "Turning one axis of the lattice into a clock",
      body: [
        "The letter’s main practical step is to show that the third axis of the lattice can be time. The device holds roughly one layer at a time, entangles it with fresh qubits that will form the next layer, then measures the old one. The full 3D cluster never exists at once; only its history does.",
        "The paper spells out what happens to each kind of qubit. Qubits on time-like edges, the ones pointing along the time axis, turn into syndrome qubits that are measured and prepared again every period. Qubits on space-like edges turn into the code qubits that carry the encoded data from one period to the next. A controlled-Z gate along a time-like link becomes a Hadamard gate, because linking a qubit to its own future copy and then measuring the old copy in the X basis amounts to moving the state forward with a Hadamard applied, up to a known Pauli correction. Controlled-Z gates within a layer stay as controlled-Z gates. The paper’s Figure 4 gives the resulting pattern, which repeats in space and repeats in time with period six.",
        "Read this way, the scheme is recognisably the surface-code cycle used in today’s superconducting experiments: a planar array of data qubits and measurement qubits, a fixed schedule of nearest-neighbour two-qubit gates, and a measurement of every measurement qubit at the end of each round. Fowler, Stephens and Groszkowski made that reading explicit in their 2008 review; Fowler and Goyal’s 2008 review did the opposite and wrote everything in terms of the 3D cluster.",
        "The follow-up paper in the New Journal of Physics counts 16 operations per elementary cell and adds that the identity step could even be replaced by a completely depolarizing map without harming the scheme.",
      ],
    },
    {
      heading: "Holes, braids and the two ways an error can become a logical error",
      body: [
        "Measuring a thick tube of qubits in the Z basis removes them from the cluster and leaves a hole, called a defect. A defect in the primal lattice switches off the cube checks inside it; a defect in the dual lattice switches off the vertex checks. In a single time slice these look like the two kinds of holes in a surface code, and a pair of same-type holes stores one logical qubit. Over time, each hole traces out a tube in spacetime, and the shape of the tubes is the program.",
        "The CNOT gate comes from winding a primal tube around a dual tube. What matters is only how the two tubes are linked, which is a topological property: bending a tube or shifting it by a few cells does not change the gate.",
        "The follow-up paper turns this into a formula. Let each logical cell be λ × λ × λ elementary cells, and let each defect have a d × d cross-section. An error chain does damage in one of two ways. It can wrap around a defect, and the shortest such loop has length 4(d + 1), the perimeter of the hole’s cross-section. Or it can stretch from one defect to its neighbour, and the shortest such chain has length λ − d, the gap between them. Each extra unit of chain length costs a factor of about e^(−κ). The resulting estimate for a gate of length L_G logical cells is ε_top = λL_G (e^(−4κ(d+1)) + 2(d + 1) e^(−κ(λ−d))). The authors measured κ = 0.85 ± 0.03 for time-like chains and κ = 0.93 ± 0.03 for space-like chains at an error rate of one third of threshold, and state that the best thickness is d ≈ λ/5 for large d and λ.",
      ],
      bullets: [
        "Loop around a defect: minimum length 4(d + 1); controlled by making holes thicker.",
        "Chain between defects: minimum length λ − d; controlled by spacing holes further apart.",
        "Both lengths grow if λ grows with d fixed at λ/5, so the logical error falls exponentially with λ.",
        "κ is a fitted constant for one error rate, p = p_c/3 = 2.5 × 10⁻³ (computed for this page from 7.5 × 10⁻³), not a universal number.",
      ],
    },
    {
      heading: "Worked example: how big must the holes be?",
      body: [
        "This page takes κ = 0.85, the smaller and therefore more cautious of the two fitted values, and a gate one logical cell long (L_G = 1). All values in the table were computed for this page; they apply only at the error rate where κ was fitted, about 0.25% per source.",
        "Take λ = 20 with d = 4 as a single case. The loop term is 20 × e^(−4 × 0.85 × 5) ≈ 8.3 × 10⁻⁷. The gap term is 20 × 2 × 5 × e^(−0.85 × 16) ≈ 2.5 × 10⁻⁴. The gap term dominates by a factor of about 300, which means the holes are thicker than they need to be for that spacing. Trying every thickness from 1 to 19 shows that d = 3 is best at λ = 20, giving about 1.1 × 10⁻⁴, less than half the d = 4 value. The λ/5 rule is only the large-size limit.",
        "The trend across rows is the point. Each step of 5 in λ, with d rising by 1, multiplies both exponentials by e^(−4κ) ≈ 1/30. The computed drop from λ = 20 to λ = 25 is a factor of about 20, smaller than 30 because the prefactors λ and 2(d + 1) also grow.",
      ],
      table: {
        caption: "Logical error per gate from ε_top = λL_G(e^(−4κ(d+1)) + 2(d+1)e^(−κ(λ−d))) with κ = 0.85 and L_G = 1 (formula and constants from Raussendorf, Harrington and Goyal 2007; values computed for this page)",
        headers: ["λ", "d = λ/5", "ε_top at d = λ/5", "Best d", "ε_top at best d", "Operations per logical cell (16λ³)"],
        rows: [
          ["10", "2", "6.7 × 10⁻²", "1", "3.0 × 10⁻²", "16,000"],
          ["15", "3", "4.5 × 10⁻³", "2", "2.0 × 10⁻³", "54,000"],
          ["20", "4", "2.5 × 10⁻⁴", "3", "1.1 × 10⁻⁴", "128,000"],
          ["25", "5", "1.3 × 10⁻⁵", "4", "5.5 × 10⁻⁶", "250,000"],
          ["30", "6", "5.8 × 10⁻⁷", "5", "2.5 × 10⁻⁷", "432,000"],
        ],
      },
    },
    {
      heading: "What S log³ S means for a circuit of a given size",
      body: [
        "The overhead claim says that a circuit of S gates needs about S log³ S operations once encoded. The cube comes straight from the previous section: to keep the total failure probability of S gates small, each gate must fail with probability well below 1/S, so λ must grow in proportion to ln S, and each logical cell costs 16λ³ operations. The follow-up paper writes this as λ_opt ~ ln Ω/κ, with Ω the circuit size.",
        "To make this concrete, this page set a target of 1/(10S) for the failure probability of each gate, so that the expected number of failed gates in the whole circuit is about 0.1, and found the smallest λ (with the best d) that meets it under the same assumptions as before. The target is an illustration chosen here, not a figure from the paper. Going from a million gates to a million million gates raises λ from 32 to 54 and the cost per logical cell by a factor of about 4.8. A million times longer circuit makes each gate less than five times dearer.",
        "These figures are a floor, not an estimate of a real machine. They leave out magic-state factories, routing space, the decoder and all noise outside the model. Full compilations of algorithms onto braided surface-code layouts, such as those in the 2012 tutorial by Fowler and co-authors summarised elsewhere on this site, come out much larger.",
      ],
      table: {
        caption: "Smallest λ meeting a per-gate target of 1/(10S), with κ = 0.85, L_G = 1 and the best d (illustration computed for this page from the follow-up’s Eq. 26)",
        headers: ["Circuit size S", "Per-gate target", "λ", "Best d", "ε_top reached", "16λ³ operations per logical cell"],
        rows: [
          ["10⁶", "10⁻⁷", "32", "5", "8.6 × 10⁻⁸", "524,288"],
          ["10⁹", "10⁻¹⁰", "43", "8", "9.5 × 10⁻¹¹", "1,272,112"],
          ["10¹²", "10⁻¹³", "54", "10", "7.1 × 10⁻¹⁴", "2,519,424"],
        ],
      },
    },
    {
      heading: "Worked example: following one magic state from injection to the π/8 gate",
      body: [
        "Braiding gives only Clifford gates, which a classical computer can simulate efficiently. An isolated qubit in region S is measured in the (X+Y)/√2 basis instead of the X basis, and this leaves behind a noisy encoded copy of the magic state |Ā⟩. Because that qubit sits outside the protection of any thick defect, its error is not suppressed; the letter puts it at ε₀ = 6p. The noisy copies are then fed through Bravyi and Kitaev’s 15-to-1 routine, built entirely from protected Clifford operations, which to leading order turns input error ε into output error 35ε³.",
        "The recursion has a tidy closed form. Write u = √35 ε. Then one round sends u to u³, so after l rounds u = u₀^(3^l), and ε_l = (√35 ε₀)^(3^l)/√35. The error shrinks only if √35 ε₀ < 1, that is ε₀ < 1/√35 ≈ 0.169. With ε₀ = 6p this becomes p < 1/(6√35) ≈ 0.0282, the letter’s distillation threshold. As a cross-check, Bravyi and Kitaev’s own abstract says purification works when the polarization along the magic direction exceeds about 65%. Polarization 1 − 2ε = 0.65 corresponds to ε = 0.175, close to the leading-order 0.169.",
        "The table runs the recursion at four physical error rates chosen for this page. At p = 0.4%, three rounds take a state from 2.4% error to about 2 × 10⁻²⁴, at a cost of 15³ = 3,375 noisy inputs per output, before counting rejected runs. Two rounds give about 4 × 10⁻⁹, so a target of 10⁻¹⁰ needs the third round. At p = 3%, just above the distillation threshold, the error grows each round.",
      ],
      table: {
        caption: "Leading-order distillation ε → 35ε³ starting from ε₀ = 6p (recursion and ε₀ from the letter; values computed for this page)",
        headers: ["Physical p", "ε₀ = 6p", "35ε₀² (must be < 1)", "After 1 round", "After 2 rounds", "After 3 rounds"],
        rows: [
          ["0.4%", "0.024", "0.020", "4.8 × 10⁻⁴", "4.0 × 10⁻⁹", "2.2 × 10⁻²⁴"],
          ["0.75%", "0.045", "0.071", "3.2 × 10⁻³", "1.1 × 10⁻⁶", "5.1 × 10⁻¹⁷"],
          ["2%", "0.12", "0.50", "6.1 × 10⁻²", "7.7 × 10⁻³", "1.6 × 10⁻⁵"],
          ["3%", "0.18", "1.13", "0.20", "0.30", "0.92"],
        ],
      },
      after: [
        "At the topological threshold of 0.75%, distillation still converges comfortably, which is why the letter can say that the topological part alone sets the overall threshold.",
      ],
    },
    {
      heading: "Thresholds side by side, and why they do not form a single ladder",
      body: [
        "Each threshold in the table comes with its own error model, its own count of what one error is, and its own decoder, so only rows with the same model are directly comparable.",
        "Three comparisons are fair enough to state. Against the concatenated Steane code on a 2D nearest-neighbour lattice, the jump is from 1.85 × 10⁻⁵ to 7.5 × 10⁻³, a factor of about 400, although the Svore, DiVincenzo and Terhal figure is a lower bound from a failure analysis while 7.5 × 10⁻³ is a simulation estimate. Against the authors’ own 2005 3D scheme in a model with storage errors, the per-source value rose from 0.11% to 0.75%, about 6.8 times, partly because the new schedule has no idle qubits. Wang, Fowler and Hollenberg’s 2011 range of 1.1% to 1.4% for nearest-neighbour surface-code circuits is about 1.5 to 1.9 times the 2007 value, with different noise models.",
      ],
      table: {
        caption: "Reported thresholds for related schemes (each figure as stated in the source named; ratios in the text computed for this page)",
        headers: ["Scheme", "Operations allowed", "Error model in brief", "Threshold", "Source"],
        rows: [
          ["Concatenated [[7,1,3]] Steane code", "2D nearest neighbour, SWAP to move", "Gates, preparation, measurement; memory at one-tenth", "1.85 × 10⁻⁵ (lower bound)", "Svore, DiVincenzo, Terhal abstract, 2006"],
          ["Same code, nonlocal", "Any pair", "Same", "3.61 × 10⁻⁵", "Svore, DiVincenzo, Terhal abstract, 2006"],
          ["Fault-tolerant one-way computer", "3D cluster state", "Local depolarizing", "1.4%", "Raussendorf, Harrington, Goyal abstract, 2005"],
          ["Same scheme", "3D cluster state", "Preparation, gate, storage, measurement", "0.11% per source", "Raussendorf, Harrington, Goyal abstract, 2005"],
          ["This letter", "2D plus time, nearest neighbour", "Four equal sources, no idle qubits", "0.75% per source", "Raussendorf, Harrington, 2007"],
          ["2005 setting with distillation", "Layered 2D structure", "Slightly different operations and order", "0.67% per source", "Raussendorf, Harrington, Goyal NJP, 2007"],
          ["Knill’s post-selection scheme", "Nonlocal", "Per operation", "3%", "As cited in this letter"],
          ["Surface-code review", "2D nearest neighbour", "Circuit noise", "Approaching 1%", "Fowler, Stephens, Groszkowski abstract, 2008"],
          ["Surface-code circuits", "2D square lattice", "Several physical models", "1.1% to 1.4%", "Wang, Fowler, Hollenberg abstract, 2011"],
        ],
      },
      after: [
        "Two further numbers in the letter are not schemes at all. The three-dimensional random plaquette gauge model has a threshold of 3.3 × 10⁻² in numerical simulation and 2.9 × 10⁻² with matching, as cited in the letter. They refer to that model’s own simpler noise, not the four-source circuit model, so they are a reference point, not a rival scheme.",
      ],
    },
    {
      heading: "Hardware that has tested pieces of the scheme",
      body: [
        "No experiment has run the full scheme, with braided defects and distilled magic states. Yao and colleagues’ 2012 eight-photon demonstration of topological error correction, described in the long summary, tested the cluster-state error correction on the smallest possible scale.",
        "In 2024 Google Quantum AI and collaborators reported surface-code memories operating below threshold on superconducting processors. Their abstract gives a distance-7 code using 101 qubits, a logical error of 0.143% ± 0.003% per cycle, a suppression factor Λ = 2.14 ± 0.02 for each increase of the distance by two, and a logical lifetime 2.4 ± 0.3 times that of the best physical qubit. The same abstract reports a real-time decoder with an average latency of 63 µs at distance 5 over up to a million cycles, against a cycle time of 1.1 µs, and notes rare correlated error events about once an hour, or once every 3 × 10⁹ cycles.",
        "Those last two figures speak directly to the letter’s assumptions. The letter assumes classical processing takes no time; the Google decoder keeps up but trails the qubits by about 57 cycles on average (63/1.1, computed for this page). The letter assumes independent errors; the correlated events are exactly what its model leaves out. It is a memory, so it tests threshold behaviour, not the letter’s logical gates.",
        "In photonics, where measurement-based computing is the natural model, Bourassa and colleagues’ 2021 blueprint in Quantum takes the Raussendorf–Harrington–Goyal lattice as its target state, built from Gottesman–Kitaev–Preskill (GKP) qubits and squeezed light, and decodes it with minimum-weight perfect matching. Its simulations, run with the design used as a quantum memory, give a minimum of 10.5 dB of squeezing, paired with a maximum tolerable swap-out probability of about 0.236; at 15 dB the tolerable swap-out probability is about 0.133. These are simulated values, not hardware results.",
      ],
    },
    {
      heading: "What the letter is often said to show, and the questions it left open",
      body: [
        "Common descriptions, compared with what the arXiv full text says:",
      ],
      bullets: [
        "“It proved a 1% threshold.” It reported 0.75% per source from simulation. The figure near 1% comes from the 2008 reviews by Fowler and co-authors, and values above 1% from Wang, Fowler and Hollenberg in 2011.",
        "“It invented the surface code.” The surface code came earlier, from Kitaev and from Bravyi and Kitaev. The letter’s contribution was a complete, local way to compute with it.",
        "“It handles storage errors.” The abstract lists them, but the body explains that no qubit is idle, so they never arise in the scheme as described.",
        "“Magic states limit the threshold.” In the letter’s analysis the distillation threshold, about 2.8%, is almost four times the topological one, so it is not the limit; magic states are costly in space and time instead.",
      ],
      after: [
        "Several questions the letter set aside remain open. Decoding must keep up with a growing three-dimensional record of syndromes; the 2024 Google work does this for a memory at distance 5, not yet for many interacting logical qubits. Moving holes around each other is no longer the only option: lattice surgery, summarised separately on this site, performs logical gates by merging and splitting patches. The cost of magic states, which the letter treats only through its exponent log₃ 15 ≈ 2.46, has driven better schemes such as magic state cultivation, also summarised on this site.",
        "For readers who want a broader map, Terhal’s 2015 review in Reviews of Modern Physics places the surface code, its decoders and the route to universal computation in one framework, and the site’s lessons on the surface code and on magic states and decoders cover the basics this letter assumes.",
      ],
    },
  ],
  refs: [
    { title: "Fault-tolerant quantum computation with high threshold in two dimensions (arXiv:quant-ph/0610082)", url: "https://arxiv.org/abs/quant-ph/0610082", publisher: "arXiv (published in Physical Review Letters 98, 190504, 2007)", note: "Opened 30 December 2026. Abstract page: title, authors Raussendorf and Harrington, submitted 11 October 2006, revised 14 May 2007, DOI 10.1103/PhysRevLett.98.190504, abstract threshold of 0.75% per source. Also opened the full text at arxiv.org/pdf/quant-ph/0610082: affiliations, regions V, D and S with their bases, period-six 2D schedule, ε₀ = 6p, 35ε³, 1/(6√35), threshold 7.5 × 10⁻³, comparison values 3.3 × 10⁻², 2.9 × 10⁻², 3 × 10⁻² and 1.9 × 10⁻⁵, overhead S log³ S, candidate platforms, and that no lattice sizes are stated." },
    { title: "Topological fault-tolerance in cluster state quantum computation (arXiv:quant-ph/0703143)", url: "https://arxiv.org/abs/quant-ph/0703143", publisher: "arXiv (New Journal of Physics 9, 199, 2007)", note: "Opened 30 December 2026. Abstract page: authors Raussendorf, Harrington and Goyal, 16 March 2007, DOI 10.1088/1367-2630/9/6/199, 0.75% per source. Also opened the full text at arxiv.org/pdf/quant-ph/0703143: Eq. 21 (7.5 × 10⁻³), Eq. 23 (6.7 × 10⁻³ for the earlier layered setting with distillation) and its footnote, Eq. 26 for ε_top, κ = 0.85 ± 0.03 and 0.93 ± 0.03 at p_c/3, d_opt = λ/5, 16 operations per elementary cell, λ³ cells per logical cell, ln³ scaling, no idle qubits." },
    { title: "A fault-tolerant one-way quantum computer (arXiv:quant-ph/0510135)", url: "https://arxiv.org/abs/quant-ph/0510135", publisher: "arXiv (Annals of Physics 321, 2242, 2006)", note: "Opened 30 December 2026. Checked authors, submission date of 17 October 2005, DOI 10.1016/j.aop.2006.01.012, and the abstract thresholds of 1.4% for local depolarizing error and 0.11% per source with preparation, gate, storage and measurement errors. The journal volume and page are as listed in the bibliography of the follow-up paper above." },
    { title: "Noise threshold for a fault-tolerant two-dimensional lattice architecture (arXiv:quant-ph/0604090)", url: "https://arxiv.org/abs/quant-ph/0604090", publisher: "arXiv", note: "Opened 30 December 2026. Checked authors Svore, DiVincenzo and Terhal, April 2006 submission, the concatenated [[7,1,3]] code with SWAP-based movement, the lower bound 1.85 × 10⁻⁵ for the local model with memory errors at one-tenth, and 3.61 × 10⁻⁵ for the nonlocal setting." },
    { title: "Universal quantum computation with ideal Clifford gates and noisy ancillas (arXiv:quant-ph/0403025)", url: "https://arxiv.org/abs/quant-ph/0403025", publisher: "arXiv (Physical Review A 71, 022316, 2005)", note: "Opened 30 December 2026. Checked authors Bravyi and Kitaev, journal reference and DOI, and the abstract’s statement that purification succeeds when polarization along a magic direction exceeds about 65%." },
    { title: "High threshold universal quantum computation on the surface code (arXiv:0803.0272)", url: "https://arxiv.org/abs/0803.0272", publisher: "arXiv (Physical Review A 80, 052312, 2009)", note: "Opened 30 December 2026. Checked authors Fowler, Stephens and Groszkowski, March 2008 submission, DOI 10.1103/PhysRevA.80.052312, that it reviews the scheme of PRL 98, 190504 in surface-code terms, and the abstract’s threshold approaching 1%." },
    { title: "Topological cluster state quantum computing (arXiv:0805.3202)", url: "https://arxiv.org/abs/0805.3202", publisher: "arXiv", note: "Opened 30 December 2026. Checked authors Fowler and Goyal, May 2008 submission, that it reviews the PRL 98, 190504 scheme purely in terms of the 3D cluster state and its stabilizers, and its stated threshold near 1%." },
    { title: "Quantum computing with nearest neighbor interactions and error rates over 1% (arXiv:1009.3686)", url: "https://arxiv.org/abs/1009.3686", publisher: "arXiv (Physical Review A 83, 020302(R), 2011)", note: "Opened 30 December 2026. Checked authors Wang, Fowler and Hollenberg, journal reference, the 2D square lattice with nearest-neighbour gates, and the abstract’s threshold range of 1.1% to 1.4%." },
    { title: "Experimental demonstration of topological error correction (arXiv:1202.5459)", url: "https://arxiv.org/abs/1202.5459", publisher: "arXiv (Nature 482, 489–494, 2012)", note: "Opened 30 December 2026. Checked the twelve authors including Raussendorf and Fowler, journal reference and DOI 10.1038/nature10770, the eight-photon cluster state, protection of a correlation against a single error on any qubit, and the description of topological error correction as having the highest known tolerable error rate for a local architecture." },
    { title: "Blueprint for a scalable photonic fault-tolerant quantum computer (arXiv:2010.02905)", url: "https://arxiv.org/abs/2010.02905", publisher: "arXiv (Quantum, 2021, DOI 10.22331/q-2021-02-04-392)", note: "Opened 30 December 2026. Abstract page: authors, dates, DOI. Also opened the full text at arxiv.org/pdf/2010.02905: use of the Raussendorf–Harrington–Goyal lattice, minimum-weight perfect matching as the outer decoder, minimum squeezing of 10.5 dB with swap-out probability about 0.236, and about 0.133 at 15 dB, from Monte Carlo simulations of the architecture run as a quantum memory." },
    { title: "Quantum error correction below the surface code threshold (arXiv:2408.13687)", url: "https://arxiv.org/abs/2408.13687", publisher: "arXiv (Google Quantum AI and collaborators; Nature, DOI 10.1038/s41586-024-08449-y)", note: "Opened 30 December 2026. Checked the abstract values: distance-7 code with 101 qubits, Λ = 2.14 ± 0.02, 0.143% ± 0.003% logical error per cycle, 2.4 ± 0.3 times the best physical qubit lifetime, 63 µs average decoder latency at distance 5, 1.1 µs cycle, correlated events about once per hour (3 × 10⁹ cycles)." },
    { title: "Quantum error correction for quantum memories (arXiv:1302.3428)", url: "https://arxiv.org/abs/1302.3428", publisher: "arXiv (Reviews of Modern Physics 87, 307, 2015)", note: "Opened 30 December 2026. Checked author Terhal, version dates, DOI 10.1103/RevModPhys.87.307, and that the review covers the surface code architecture, the noise threshold, decoding complexity and a route to universal fault-tolerant computation." },
  ],
};
