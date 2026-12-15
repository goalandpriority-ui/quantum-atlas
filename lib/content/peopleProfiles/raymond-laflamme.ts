import type { Person } from "../people";

export const person: Person = {
  slug: "raymond-laflamme",
  name: "Raymond Laflamme",
  nationality: "Canadian",
  field: "Quantum information science, quantum error correction, NMR quantum computing",
  affiliations: [
    "University of Waterloo (Department of Physics and Astronomy)",
    "Institute for Quantum Computing, University of Waterloo",
    "Perimeter Institute for Theoretical Physics",
    "Los Alamos National Laboratory",
    "CIFAR Quantum Information Program",
  ],
  era: "algorithms",
  shortBio:
    "Canadian physicist, Hawking’s former doctoral student, co-author of the five-qubit perfect code, leader of early NMR error-correction experiments and founding director of Waterloo’s IQC.",
  whyTheyMatter:
    "Laflamme matters for two kinds of work that rarely sit in one career. As a theorist at Los Alamos he co-wrote the 1996 paper on the five-qubit code, the smallest code that can repair any error on a single qubit, and with Emanuel Knill worked out the general rules that every quantum code must obey. He then helped put those ideas on real hardware: the 1998 liquid-state NMR experiment that first ran quantum error correction, and later NMR work that pushed control to a 12-coherence state. From 2002 to 2017 he built the Institute for Quantum Computing at Waterloo, growing it to more than 240 researchers.",
  life: [
    { year: "1983", event: "Completes a BSc in physics at Université Laval." },
    { year: "1984", event: "Completes Part III of the Mathematical Tripos at DAMTP, Cambridge; receives a Girton College graduate scholarship and the college’s Phyllis Tillyard Prize." },
    { year: "1986", event: "Receives the J.T. Knight Prize at Cambridge." },
    { year: "1988", event: "Completes his PhD at DAMTP, Cambridge, supervised by Stephen Hawking; becomes a Killam postdoctoral fellow at the University of British Columbia (to 1990)." },
    { year: "1990–1992", event: "Research Fellow at Peterhouse, Cambridge." },
    { year: "1992", event: "Moves to Los Alamos National Laboratory as a postdoctoral fellow." },
    { year: "1993", event: "Posts “The Origin of Time Asymmetry” with Stephen Hawking and G. W. Lyons (arXiv, 18 January 1993), later in Physical Review D." },
    { year: "1994", event: "Becomes an Oppenheimer Fellow at Los Alamos (to 1997)." },
    { year: "1996", event: "With Miquel, Paz and Zurek, posts the five-qubit perfect quantum error correcting code (arXiv, 27 February); published in Physical Review Letters on 1 July." },
    { year: "1997", event: "Joins the Los Alamos technical staff, where he stays until 2001." },
    { year: "1998", event: "Co-authors, with David Cory’s team, the first experimental demonstration of quantum error correction, using liquid-state NMR (arXiv, 6 February)." },
    { year: "2000", event: "Posts “Efficient Linear Optics Quantum Computation” with Emanuel Knill and Gerard Milburn (arXiv, 20 June)." },
    { year: "2001–2002", event: "Joins the University of Waterloo as professor and the Perimeter Institute as founding faculty (2001); founds the Institute for Quantum Computing and takes a Canada Research Chair in Quantum Information (2002)." },
    { year: "2006", event: "Co-authors the 12-qubit NMR control benchmark (arXiv, 27 March), published in Physical Review Letters." },
    { year: "2011", event: "Co-founds Universal Quantum Devices with Thomas Jennewein and Steve MacDonald; co-authors a solid-state NMR test of two rounds of error correction." },
    { year: "2017", event: "Ends his term as IQC executive director; takes the Mike and Ophelia Lazaridis John von Neumann Chair in Quantum Information; appointed Officer of the Order of Canada (6 December, invested 1 February 2019)." },
    { year: "2023", event: "Serves as co-chair of Canada’s National Quantum Strategy Council and chairs a Council of Canadian Academies panel on quantum information science and technology." },
  ],
  story: [
    {
      heading: "From Laval to Cambridge",
      paras: [
        "Raymond Laflamme’s training began at Université Laval, where he completed a bachelor’s degree in physics in 1983, then crossed the Atlantic for Part III of the Mathematical Tripos at the University of Cambridge. Part III is a one-year taught course run by the Department of Applied Mathematics and Theoretical Physics (DAMTP), often taken before a Cambridge doctorate. He finished it in 1984. The Perimeter Institute’s record of his career lists a Girton College graduate scholarship and the college’s Phyllis Tillyard Prize in that year, followed by the J.T. Knight Prize in 1986 and a Girton research studentship in 1987.",
        "His doctoral supervisor at DAMTP was Stephen Hawking, and the PhD was awarded in 1988. The research was in quantum gravity and cosmology, the attempt to describe the universe as a whole with quantum mechanics. That is a long way from the lab benches and spectrometers that would occupy him a decade later. Both Waterloo and Perimeter describe the change in the same terms: his career started in cosmology with Hawking and later moved to quantum information, mixing theory with experiment.",
        "After Cambridge he held a Killam postdoctoral fellowship at the University of British Columbia from 1988 to 1990, then returned to Cambridge as a Research Fellow at Peterhouse from 1990 to 1992.",
      ],
    },
    {
      heading: "The arrow of time and a change of mind",
      paras: [
        "The best-known result from Laflamme’s cosmology years concerns the arrow of time. Most laws of physics work equally well run forwards or backwards. Yet entropy grows, eggs break and do not reassemble, and we remember the past but not the future. One school of thought ties this thermodynamic arrow to the universe’s starting conditions. If the universe began in a very smooth, low-entropy state, entropy has room to grow, and it grows in the direction we call the future.",
        "Hawking’s no-boundary proposal is one candidate for those conditions. A question it raised was whether disorder would decrease, flipping the arrow of time, if the universe one day stopped expanding and fell back in on itself. Waterloo’s profile says that Laflamme and Don Page changed Hawking’s view on the direction of time in a contracting universe, an episode Hawking discussed in A Brief History of Time.",
        "The technical version is “The Origin of Time Asymmetry”, posted on 18 January 1993 by Hawking, Laflamme and G. W. Lyons and published in Physical Review D, volume 47. Modelling a closed Friedmann universe with a massive scalar field, the authors find that gravitational waves stay small and roughly symmetric about maximum expansion, so they set no direction. Density perturbations grow as the universe expands and, correcting an earlier claim, do not shrink again during a later collapse. The thermodynamic arrow therefore keeps its direction and does not reverse at the turning point.",
        "To explain why this arrow agrees with the direction of cosmic expansion, the authors appeal to the weak anthropic principle. The no-boundary proposal itself remains debated, so the result is best read as a statement about what that proposal predicts, not a settled account of why time has a direction.",
      ],
    },
    {
      heading: "Los Alamos and the turn to quantum information",
      paras: [
        "In 1992 Laflamme moved to Los Alamos National Laboratory as a postdoctoral fellow. He stayed for roughly nine years: as an Oppenheimer Fellow from 1994 to 1997 and then as a member of the technical staff from 1997 to 2001. The four authors of his most cited theory paper all gave their address as the Theoretical Astrophysics group, T-6, at Los Alamos, which explains how a cosmologist ended up writing about qubits. Wojciech Zurek was in that group. Juan Pablo Paz and Cesar Miquel, who also held positions at the University of Buenos Aires, worked with them.",
        "The timing matters. Peter Shor’s factoring algorithm had recently made quantum computers interesting to cryptographers. Sceptics soon pointed out that real qubits leak information to their surroundings long before a useful computation could finish, and that the classical cure, redundancy, looked forbidden. You cannot copy an unknown quantum state, which rules out the naive “store three copies and vote” approach. Looking at a qubit to check for errors disturbs it. And quantum errors are continuous: a qubit can rotate by any small angle, not just flip.",
        "Shor answered the first doubts with a nine-qubit code, and Andrew Steane gave a seven-qubit code. Both spread one qubit’s information across entangled qubits instead of copying it, and measured collective properties that reveal the error without revealing the stored state; that measurement also collapses continuous errors into a few discrete ones that can be undone. The Los Alamos group asked how little redundancy could do the job.",
        "At Los Alamos Laflamme also began a long collaboration with Emanuel Knill, which later produced, with Gerard Milburn, the linear-optics scheme known as KLM. In 1998 the laboratory gave him an Achievement Award.",
      ],
    },
    {
      heading: "The five-qubit perfect code",
      paras: [
        "On 27 February 1996 Laflamme, Miquel, Paz and Zurek posted “Perfect Quantum Error Correction Code” to arXiv. Physical Review Letters received it the next day and published it on 1 July 1996, in volume 77 at page 198. The claim was simple to state. One logical qubit can be protected against any error on any single physical qubit using five physical qubits in total, and five is the minimum.",
        "The paper builds the logical states 0_L and 1_L as superpositions of eight five-bit basis states each, and notes that these basis states can be obtained from Steane’s seven-qubit encoding by dropping two qubits. The signs carry the real content: an all-plus version cannot satisfy the orthogonality conditions, and the working codes share a definite pattern of minus signs, whose deeper reason the authors said they did not yet understand. The stabilizer formalism later made such patterns routine.",
        "Two practical features stood out. The encoder is a short circuit of controlled-NOT gates, a rotation and conditional phase shifts that takes the data qubit plus four helpers prepared in 0 to the encoded state. The decoder is the same circuit run backwards: afterwards the four helpers hold a four-bit syndrome naming the error, and one fixed operation on the data qubit repairs it. Earlier schemes needed a separate correction stage.",
        "Why “perfect”? In classical coding a perfect code uses its redundancy with no waste: every syndrome corresponds to a distinct correctable error. The worked example shows that five qubits achieve exactly this for single-qubit errors, and that no smaller number can.",
      ],
      worked: {
        title: "Why five qubits is the minimum: the quantum Hamming bound for one logical qubit",
        steps: [
          "A single qubit can suffer three independent kinds of error: a bit flip (X), a phase flip (Z), or both together (Y). With n physical qubits there are 3n single-qubit errors, plus the case of no error, so 3n + 1 situations must be told apart.",
          "Each situation must map the code space to its own two-dimensional subspace that does not overlap any other, so that a measurement can tell them apart without touching the stored state. That needs 2 × (3n + 1) dimensions.",
          "n qubits supply 2^n dimensions in total. So a code that corrects every single-qubit error with distinct syndromes needs 2 × (3n + 1) ≤ 2^n. The general form for k logical qubits is 2^k × (1 + 3n) ≤ 2^n.",
          "n = 3: 2 × 10 = 20 dimensions needed, only 8 available. Fails.",
          "n = 4: 2 × 13 = 26 needed, 16 available. Fails.",
          "n = 5: 2 × 16 = 32 needed, 32 available. The bound is met with equality: every dimension is used. This is the sense in which the code is perfect.",
          "The equality case also fixes the syndrome length. Four helper qubits measured at the end give 2^4 = 16 outcomes, matching 1 (no error) + 15 (5 qubits × 3 error types). The 1996 abstract makes exactly this count.",
          "A caution: this counting assumes each error gets its own syndrome. Codes that let different errors share a syndrome (degenerate codes) are not strictly covered by it; the minimum of five is stated as a result in the 1996 paper.",
        ],
      },
      table: {
        caption: "Quantum Hamming bound for one logical qubit, 2(3n + 1) ≤ 2^n, checked by hand",
        head: ["Physical qubits n", "Situations 3n + 1", "Dimensions needed 2(3n + 1)", "Dimensions available 2^n", "Bound satisfied?"],
        rows: [
          ["3", "10", "20", "8", "No"],
          ["4", "13", "26", "16", "No"],
          ["5", "16", "32", "32", "Yes, with equality"],
          ["7", "22", "44", "128", "Yes (Steane code)"],
          ["9", "28", "56", "512", "Yes (Shor code)"],
        ],
      },
    },
    {
      heading: "Reading a syndrome by hand",
      paras: [
        "The syndrome idea is the core of every quantum code. A standard way to write a five-qubit perfect code uses four check operators, or stabilizer generators: XZZXI and its cyclic shifts IXZZX, XIXZZ and ZXIXZ. Every encoded state passes all four checks with result +1. The 1996 paper wrote its code differently, as explicit signed superpositions, but this form has the same parameters and makes the counting easy.",
        "When an error E hits, each check either commutes with E or anticommutes with it. If it commutes, its result stays +1; if it anticommutes, its result flips to −1. Write 0 for an unchanged result and 1 for a flipped one, and the four checks produce a four-bit word. Two Pauli strings anticommute exactly when they disagree, with neither being the identity, on an odd number of positions. So for a single-qubit error you only need to look at one column of the checks.",
        "Take a bit flip X on qubit 1. The checks have X, I, X and Z in their first positions. X commutes with X and with I, and anticommutes with Z. The syndrome is therefore 0001. A phase flip Z on qubit 3 meets Z, Z, X and I in position 3: only the third check anticommutes, giving 0010. Repeating this for all fifteen single-qubit errors gives fifteen different nonzero words, which is all of them, because four bits allow only fifteen nonzero patterns. The table lists them. There is no spare syndrome and no duplicate, the hands-on version of the equality in the Hamming bound.",
        "In a real device the checks are measured with helper qubits and a decoder picks the correction. Each check here touches four qubits, one reason hardware groups usually prefer codes with simpler local checks, such as the surface code, at the cost of more qubits.",
      ],
      table: {
        caption: "Syndromes of the 15 single-qubit errors for the checks XZZXI, IXZZX, XIXZZ, ZXIXZ (1 = check flipped); computed by hand and confirmed with a short script",
        head: ["Qubit", "X error", "Y error", "Z error"],
        rows: [
          ["1", "0001", "1011", "1010"],
          ["2", "1000", "1101", "0101"],
          ["3", "1100", "1110", "0010"],
          ["4", "0110", "1111", "1001"],
          ["5", "0011", "0111", "0100"],
        ],
      },
    },
    {
      heading: "What a perfect code buys, and what it does not",
      paras: [
        "A code is only useful if it lowers the chance of losing the stored information. The 1996 paper framed this through fidelity: with independent errors of probability p per qubit, the encoded qubit’s failure probability starts at order p squared, while an unprotected qubit fails with probability p. Squaring a small number makes it much smaller, so for good enough qubits the trade is worth the extra four qubits. The worked example puts numbers on that statement and finds the break-even point.",
        "These numbers assume flawless encoding, checking and recovery. Real gates also err, and a careless circuit can turn one fault into two, which a distance-3 code cannot fix. Making correction work with faulty parts below a threshold error rate is the separate job of fault-tolerant design, which the five-qubit code alone does not deliver.",
        "The same Los Alamos period produced, with Knill, the general conditions under which a code can correct a given set of errors. These Knill–Laflamme conditions are covered in Knill’s profile; here it is enough that the five-qubit code satisfies them for all single-qubit errors.",
      ],
      worked: {
        title: "Failure probability with and without the five-qubit code",
        steps: [
          "Model: each of the five qubits independently suffers some error with probability p; gates and measurements are perfect; any single error is corrected.",
          "The encoded qubit fails only if two or more qubits are hit. Probability of no error: (1 − p)^5. Probability of exactly one: 5p(1 − p)^4. Failure: 1 − (1 − p)^5 − 5p(1 − p)^4.",
          "Leading term: there are C(5, 2) = 10 ways to pick two qubits, so failure ≈ 10p^2 for small p.",
          "p = 0.01: exact failure ≈ 0.00098, close to 10 × 0.0001 = 0.001. An unencoded qubit fails with 0.01, so the code gains a factor of about 10.",
          "p = 0.001: failure ≈ 0.0000100, against 0.001 unencoded. Gain of about 100.",
          "Break-even, where encoded failure equals p: solving 1 − (1 − p)^5 − 5p(1 − p)^4 = p numerically gives p ≈ 0.131. Above about 13 percent per qubit the code makes things worse.",
          "Real thresholds are far lower than 13 percent, because faulty gates and measurements add errors during correction. The example shows the logic of squaring, not a hardware target.",
        ],
      },
    },
    {
      heading: "1998: the first experimental quantum error correction",
      paras: [
        "On 6 February 1998 D. G. Cory, W. Mass, M. Price, E. Knill, R. Laflamme, W. H. Zurek, T. F. Havel and S. S. Somaroo posted “Experimental Quantum Error Correction”, later published in Physical Review Letters (volume 81, page 2152). The abstract presents it as the first experimental implementation of quantum error correction. The code was the simplest useful one: a three-qubit code that protects against phase errors, the quantum cousin of the classical majority vote. The circuit used Toffoli gates and single-spin rotations, with one carbon nucleus carrying the information and two other spins acting as helpers. In liquid-state NMR the qubits are nuclear spins in dissolved molecules, rotated by radio-frequency pulses and coupled through fixed interactions; the weak-signal problem of that platform is covered in Isaac Chuang’s profile. Laflamme’s Perimeter record also lists him as a visiting scientist at MIT’s Francis Bitter Magnet Laboratory from 2000.",
        "Two molecules were used, for two different questions. In carbon-13 labelled alanine the team created errors on purpose. A pulsed magnetic field gradient followed by molecular diffusion scrambles the phase of the spins in a controlled way, so the error model was known. In trichloroethylene, with one proton and two labelled carbons, the errors were natural dephasing. The paper gives transverse relaxation times of about 1.1 seconds and 0.6 seconds for the two carbons and about 3 seconds for the proton, with T2 much shorter than T1, so phase errors dominated, which is exactly the type the code targets.",
        "The test was the shape of the decay. Without correction, fidelity falls linearly at first. A code that corrects single errors removes that linear term, leaving a decay that starts quadratically. In alanine the individual coherence terms had fitted initial slopes near −0.0037 on average, while the net slope after correction was 0.00081, close to zero within error. In trichloroethylene, where entanglement fidelity was measured at nine delay times, correction cut the initial slope by roughly a factor of ten.",
        "The authors also listed what the experiment did not show. Using helper spins in a weakly polarised liquid costs a lot of signal. Making the helpers behave as pure states requires a deviation on all of them together, which loses polarisation exponentially in their number. Helpers cannot be reset and reused, so their number would grow with the length of a computation. Their conclusion was that the experiment demonstrated that codes can be implemented and behave as predicted, not that NMR had escaped its scaling limits. That careful wording is a fair summary of what was achieved.",
      ],
      worked: {
        title: "Why higher-order coherences die faster: checking the gradient model against the 1998 data",
        steps: [
          "In the alanine test, errors came from a field gradient plus diffusion. The paper’s model gives a decay rate 1/τ proportional to n^2, where n is the coherence order: how many spins’ phases add together in that term of the state.",
          "Measured initial slopes: the single-coherence terms averaged about −0.0037; the triple-coherence part of the three-spin term had a slope of −0.0395.",
          "Ratio: 0.0395 ÷ 0.0037 ≈ 10.7, against 3^2 = 9 predicted for a triple coherence (n = 3). Agreement within about 20 percent is reasonable for slopes fitted to early data.",
          "Why it matters: this kind of noise is correlated, since one gradient affects all spins. The code is designed for first-order phase errors from fluctuating fields along the magnet’s axis, which is the kind of error the gradient produces, so it could still remove the linear term.",
          "After correction the net initial slope was 0.00081. Compared with the average uncorrected single-coherence slope, 0.0037 ÷ 0.00081 ≈ 4.6, so the linear part of the decay was reduced roughly five-fold in this test, consistent with the authors’ statement that the residual decay was quadratic at short times within error.",
        ],
      },
      table: {
        caption: "Initial decay slopes reported for the alanine experiment (Cory et al., 1998); negative means loss",
        head: ["Term", "Coherence order", "Fitted initial slope"],
        rows: [
          ["I1 (data spin alone)", "1", "−0.0034"],
          ["2 I1 I2", "1", "−0.0030"],
          ["2 I1 I3", "1", "−0.0047"],
          ["4 I1 I2 I3, single-coherence part", "1", "−0.0038"],
          ["4 I1 I2 I3, triple-coherence part", "3", "−0.0395"],
          ["Net signal after error correction", "n/a", "+0.00081"],
        ],
      },
    },
    {
      heading: "2006: twelve qubits in a histidine molecule",
      paras: [
        "Error correction needs many qubits, and many qubits need control that does not fall apart as the register grows. On 27 March 2006 C. Negrevergne, T. S. Mahesh, C. A. Ryan, M. Ditty, F. Cyr-Racine, W. Power, N. Boulant, T. Havel, D. G. Cory and R. Laflamme posted “Benchmarking quantum control methods on a 12-qubit system”, published in Physical Review Letters 96, 170501. The aim was to see how far NMR control could be pushed and how two different control strategies compared.",
        "The sample was L-histidine labelled with carbon-13 and nitrogen-15, giving fourteen spin-half nuclei: five protons, six carbons and three nitrogens. Two equivalent protons were treated together as one three-level system, a qutrit. The paper’s own text is not fully consistent about the register size: the introduction speaks of eleven qubits plus a qutrit, while a figure caption says twelve qubits plus a qutrit. The abstract’s summary is that the team prepared a 12-coherence state, a twelve-qubit pseudo-pure cat state, and then decoded it into a labelled pseudo-pure state with eleven qubits and one qutrit. Experiments ran on a Bruker Avance-600 spectrometer at MIT and an Avance-700 at IQC.",
        "A cat state, a superposition of all-zeros and all-ones, has coherence order equal to the number of qubits, so a phase error on any spin spoils it. Building it means passing polarisation step by step along the chain of coupled nuclei, then running the chain backwards to read it out. Numerically optimised strongly modulating pulses reached the full 12-coherence; simpler selective pulses reached 10-coherence. Orders 8 to 10 fell below the relaxation prediction, which the authors trace to weak couplings to nitrogen nuclei that force slow two-qubit gates.",
        "The study did not run an algorithm, and it did not claim any computing advantage. It is a control benchmark: a measurement of how much signal survives a long, many-spin sequence, compared with what decoherence alone would allow. Its value lay in showing that numerically designed pulses could manage a Hilbert space of this size in practice.",
      ],
      worked: {
        title: "The size of the problem in the 12-coherence experiment",
        steps: [
          "Twelve qubits span 2^12 = 4,096 basis states. A general mixed state on them is a 4,096 × 4,096 density matrix with 4^12 − 1 = 16,777,215 independent real parameters.",
          "The paper writes the prepared state as the maximally mixed state plus a small term of size ε ≈ 10^-5 carrying the 12-spin coherence. Everything measured lives in that small deviation.",
          "To lift the weak cat-state signal out of noise, the group averaged 4,000 scans, against 2 scans for the reference spectrum.",
          "Averaging N scans improves signal-to-noise by √N. Relative to the reference, the gain is √(4,000 ÷ 2) = √2,000 ≈ 45.",
          "So roughly a 45-fold improvement in signal-to-noise was spent just to see the final state clearly, one concrete measure of why liquid-state NMR does not scale to large registers.",
        ],
      },
    },
    {
      heading: "2011: two rounds of correction in a crystal",
      paras: [
        "A single round of correction is a demonstration; a computer needs to correct again and again. Liquid NMR cannot reset its helper spins, so repeated rounds are out of reach there. Laflamme’s Waterloo group turned to solid-state NMR, where spins sit in a crystal and can be manipulated with different tools. On 24 August 2011 Osama Moussa, Jonathan Baugh, Colm A. Ryan and Raymond Laflamme posted “Demonstration of sufficient control for two rounds of quantum error correction in a solid state ensemble quantum information processor”, published in Physical Review Letters 107, 160501.",
        "The qubits were three carbon-13 nuclei in a single crystal of malonic acid, with the protons decoupled, in a 7.1 tesla magnet. Again the code was the three-qubit phase-error code. Here the errors came from imperfect decoupling from nearby spins and from unwanted evolution under the system’s own internal interactions. The paper reports a free-induction dephasing time T2* of about 2 milliseconds, optimised carbon pulses about 1 millisecond long and an average pulse fidelity of 99.8 percent by the Hilbert–Schmidt measure.",
        "The title is careful: “sufficient control for two rounds”. The experiment still began with helper spins prepared as a labelled pseudo-pure state, and the authors assumed a fresh supply of pure enough helpers for each round. To mimic that supply, they ran separate experiments for each possible outcome of the first round. They report that at long interaction times two rounds outperform one, and that an initial fidelity drop at zero delay comes mainly from a projection step that pure helpers would not need.",
        "The paper cites earlier proposals for removing entropy to the environment, which real helper reset needs, but does not use them. The question had moved from “can a code run at all?” in 1998 to “is control good enough to run it repeatedly?”",
      ],
      worked: {
        title: "Why simulating fresh helpers does not scale: counting experiments",
        steps: [
          "The 2011 paper states that the number of separate experiments grows as s^(m − 1), where s is the number of possible syndromes and m is the number of correction rounds.",
          "The three-qubit phase code has two helper qubits, so s = 2^2 = 4 syndromes.",
          "Two rounds (m = 2): 4^1 = 4 experiments, which is manageable.",
          "Ten rounds: 4^9 = 262,144 experiments, which is impractical for a spectrometer.",
          "Conclusion, in line with the authors’ remark that the approach has very limited applicability: repeated correction needs real reset of helper qubits, not bookkeeping across many runs.",
        ],
      },
    },
    {
      heading: "Photons, startups and the KLM scheme",
      paras: [
        "Laflamme’s interest was never limited to spins. On 20 June 2000 Knill, Laflamme and Gerard Milburn posted “Efficient Linear Optics Quantum Computation”. Photons barely interact with each other, which makes two-qubit gates hard. The abstract argues that single-photon sources, passive optics and photodetectors suffice for reliable quantum computing if detector results are fed forward to later parts of the network; without feed-forward the computation succeeds only probabilistically.",
        "Waterloo’s IQC profile lists this among his “blueprints” for quantum processors, as linear optics quantum computing (LOQC). Because Knill’s profile treats the scheme in depth, the short version here is that KLM turned a seemingly impossible platform into a possible one. Its core idea, that measurement plus feed-forward can stand in for direct interaction between photons, still shapes photonic designs.",
        "Optics also led Laflamme into business. In 2011, according to IQC, he co-founded Universal Quantum Devices with Thomas Jennewein and Steve MacDonald, and served as its chief strategy officer; the Perimeter record gives that role as running from 2011 to 2021. He also founded QuantumLaf Inc., which advises on quantum technologies, and lists himself as its president from 2016. These ventures are small next to the academic work, but they fit a theme of his career: testing ideas in hardware and finding where they could be used.",
      ],
    },
    {
      heading: "Building the Institute for Quantum Computing",
      paras: [
        "In 2001 Laflamme left Los Alamos for Waterloo, Ontario, joining the University of Waterloo as a professor of physics and the newly created Perimeter Institute for Theoretical Physics as a founding faculty member. In 2002 he founded the Institute for Quantum Computing (IQC) at the university and became its director. The same year he received a Canada Research Chair in Quantum Information, which IQC lists as running until 2022. Waterloo pages also list a Premier’s Discovery Award in Natural Science and Engineering, which IQC says came with a $500,000 grant.",
        "IQC was set up to combine theory and experiment; Laflamme is himself cross-appointed to Applied Mathematics and the Cheriton School of Computer Science. Michele Mosca was deputy director in the early years, followed by David Cory and Kevin Resch, and by 2017 the institute had more than 240 researchers. Perimeter describes the wider result as a “Quantum Valley” in the Waterloo region, linking Perimeter, IQC, a venture fund and a business school, and names Laflamme as one of its drivers.",
        "He also directed CIFAR’s Quantum Information Program from 2003 and was scientific director of the QuantumWorks network from 2006 to 2012. His term as IQC executive director ended in summer 2017, when he took up the Mike and Ophelia Lazaridis John von Neumann Chair in Quantum Information.",
        "In December 2017 he was appointed an Officer of the Order of Canada (appointment dated 6 December 2017, investiture 1 February 2019). The citation credits him with helping make Waterloo an international centre for quantum science, guiding IQC as founding director and pioneering work in quantum information processing and error correction. Perimeter’s director at the time, Neil Turok, called him “a pioneering scientist and a builder”.",
      ],
    },
    {
      heading: "Advising on national quantum strategy",
      paras: [
        "From the late 2010s much of Laflamme’s influence came through advice to governments and funders. His Perimeter record lists him as co-chair of the National Quantum Strategy Council of Innovation, Science and Economic Development Canada in 2023, and as chair, the same year, of a Council of Canadian Academies panel on quantum information science and technology. It also lists a role in an NSERC call for Canada–UK proposals on quantum technologies from 2021 to 2024, and an NSERC Discovery Grant titled “Quantum Error Correction: Theory and Experiment” for 2016–2022.",
        "His work has aged unevenly. The five-qubit code remains the textbook answer to how small a code for any single-qubit error can be. Liquid-state NMR is no longer a route to large quantum computers, as its authors said in their own papers. What carried over were techniques: numerically optimised pulses, careful benchmarking of control, and testing codes against a known noise model.",
        "Repeated, fast correction with real reset of helper qubits, the problem his 2011 experiment highlighted, is the problem hardware groups still work on. The reference points from his Los Alamos years remain in use: how much redundancy a code needs and what conditions it must meet.",
      ],
      table: {
        caption: "Laflamme’s error-correction and control experiments compared (figures from the papers listed in Sources)",
        head: ["Year", "Platform and qubits", "What was tested", "Stated limit"],
        rows: [
          ["1998", "Liquid NMR; alanine and trichloroethylene, 3 spins", "First run of a 3-qubit phase-error code", "No net gain without near-pure polarisation"],
          ["2006", "Liquid NMR; histidine, 14 nuclei, 12-coherence state", "Two control methods on a large register", "Signal loss from decoherence; slow N couplings"],
          ["2011", "Solid-state NMR; malonic acid crystal, 3 carbon spins, 7.1 T", "Control good enough for two correction rounds", "Experiment count grows as s^(m − 1)"],
        ],
      },
    },
  ],
  keyContributions: [
    {
      title: "Five-qubit perfect quantum error correcting code",
      year: "1996",
      description:
        "With Cesar Miquel, Juan Pablo Paz and Wojciech Zurek, showed that five physical qubits suffice to protect one logical qubit against any single-qubit error, and that five is the minimum. The code meets the quantum Hamming bound with equality, uses all 16 syndromes, and its decoder is the encoder run in reverse. It remains the standard example of the least redundancy needed for this task.",
    },
    {
      title: "The arrow of time in a recollapsing universe (with Hawking and Lyons)",
      year: "1993",
      description:
        "Before turning to quantum information, worked with Stephen Hawking on whether the thermodynamic arrow of time would reverse if the universe recollapsed. Their 1993 paper found that density perturbations keep growing through contraction, so under the no-boundary proposal the arrow does not flip at maximum expansion. Waterloo credits Laflamme and Don Page with changing Hawking’s view here.",
    },
    {
      title: "First experimental quantum error correction",
      year: "1998",
      description:
        "Co-authored, with David Cory’s team, Knill and Zurek, the first experimental implementation of a quantum code: a three-qubit phase-error code in liquid-state NMR. Using induced errors in alanine and natural dephasing in trichloroethylene, the experiment removed the linear part of the fidelity decay and cut the initial slope by about ten times in one case, while stating openly what NMR could not show.",
    },
    {
      title: "Efficient linear optics quantum computation (KLM)",
      year: "2000",
      description:
        "With Knill and Gerard Milburn, argued that single-photon sources, passive optics and detectors, combined with feed-forward of measurement results, are enough for reliable quantum computation. The proposal made photonic quantum computing look possible in principle despite photons barely interacting, and it remains a starting point for measurement-based photonic designs.",
    },
    {
      title: "Benchmarking control on a 12-qubit NMR register",
      year: "2006",
      description:
        "Co-authored a study that prepared a 12-coherence cat state in labelled histidine and decoded it to a labelled pseudo-pure state, comparing numerically optimised and simpler selective pulses. It showed that optimised control could manage a 4,096-dimensional state space in practice, and it measured how much signal survived compared with decoherence alone.",
    },
    {
      title: "Founding the Institute for Quantum Computing",
      year: "2002–2017",
      description:
        "Founded IQC at the University of Waterloo in 2002 and led it until 2017, when it had more than 240 researchers. With Perimeter and other local institutions, it became part of what Perimeter calls the Quantum Valley ecosystem. The Order of Canada citation names this institution-building alongside his research.",
    },
  ],
  honors: [
    { year: "1984", name: "Phyllis Tillyard Prize, Girton College, Cambridge" },
    { year: "1986", name: "J.T. Knight Prize, University of Cambridge" },
    { year: "1998", name: "Achievement Award, Los Alamos National Laboratory" },
    { year: "2002", name: "Premier’s Research Award, Government of Ontario" },
    { year: "2005", name: "Médaille Grande Escolle, Université Laval" },
    { year: "2006", name: "NSERC inaugural Top 50 Discoveries list" },
    { year: "2008", name: "Fellow of the Royal Society of Canada" },
    { year: "2011", name: "Fellow of the American Physical Society" },
    { year: "2011", name: "Fellow of the American Association for the Advancement of Science (Perimeter lists 2012)" },
    { year: "2012", name: "Honorary doctorate, Université de Sherbrooke" },
    { year: "2013", name: "Queen Elizabeth II Diamond Jubilee Medal" },
    { year: "2017", name: "CAP-CRM Prize in Theoretical and Mathematical Physics" },
    { year: "2017", name: "Officer of the Order of Canada" },
  ],
  publications: [
    { title: "The Origin of Time Asymmetry (with S. W. Hawking and G. W. Lyons)", year: "1993", venue: "Physical Review D 47 (DOI 10.1103/PhysRevD.47.5342); arXiv gr-qc/9301017", url: "https://arxiv.org/abs/gr-qc/9301017" },
    { title: "Perfect Quantum Error Correcting Code (with C. Miquel, J. P. Paz and W. H. Zurek)", year: "1996", venue: "Physical Review Letters 77, 198", url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.77.198" },
    { title: "Experimental Quantum Error Correction (Cory, Mass, Price, Knill, Laflamme, Zurek, Havel, Somaroo)", year: "1998", venue: "Physical Review Letters 81, 2152; arXiv quant-ph/9802018", url: "https://arxiv.org/abs/quant-ph/9802018" },
    { title: "Efficient Linear Optics Quantum Computation (with E. Knill and G. Milburn)", year: "2000", venue: "arXiv quant-ph/0006088", url: "https://arxiv.org/abs/quant-ph/0006088" },
    { title: "Benchmarking quantum control methods on a 12-qubit system (Negrevergne et al.)", year: "2006", venue: "Physical Review Letters 96, 170501; arXiv quant-ph/0603248", url: "https://arxiv.org/abs/quant-ph/0603248" },
    { title: "Demonstration of sufficient control for two rounds of quantum error correction in a solid state ensemble quantum information processor (with O. Moussa, J. Baugh and C. A. Ryan)", year: "2011", venue: "Physical Review Letters 107, 160501; arXiv 1108.4842", url: "https://arxiv.org/abs/1108.4842" },
  ],
  legacy: [
    "Laflamme’s most durable theoretical result is a number: five. The 1996 paper showed that one qubit can be protected against any single error with five physical qubits and no fewer, and that at five the syndromes are used with no waste. Students meet the counting argument early, and it still frames how people think about the overhead of protecting quantum information.",
    "His experimental legacy is the habit of testing codes on real hardware, honestly. The 1998 NMR experiment is described in its own abstract as the first experimental implementation of quantum error correction, and its authors were explicit that it showed codes behave as predicted, not that NMR could scale. The later 12-coherence and solid-state experiments followed the same pattern: a clear measurable target, a known noise model and a statement of what the result did not prove.",
    "Through his partnership with Emanuel Knill he is attached to ideas that every course on quantum error correction teaches, from the Knill–Laflamme conditions to the KLM scheme for photonic computing.",
    "His largest practical effect may be institutional: IQC, founded in 2002 and led by him for fifteen years, grew to more than 240 researchers, and his later advice on Canada’s national quantum strategy extends that role.",
  ],
  misconceptions: [
    {
      myth: "Laflamme invented quantum error correction.",
      fact: "The first quantum codes came from Peter Shor (nine qubits) and Andrew Steane (seven qubits). Laflamme’s 1996 paper, written with three co-authors, found the smallest possible code for any single-qubit error. His other contributions include the Knill–Laflamme conditions and the first experimental demonstration, a team effort with David Cory as first author.",
    },
    {
      myth: "The 1998 NMR experiment showed that quantum error correction had made quantum computers practical.",
      fact: "It showed that a three-qubit phase code could be implemented and behaved as theory predicted. The authors stated that in high-temperature NMR there was no net computational advantage without near-pure polarisation, and that helper spins could not be reused.",
    },
    {
      myth: "The five-qubit code is the code used in today’s large error-correction experiments.",
      fact: "It is the smallest code for any single-qubit error, but each of its checks involves four qubits. Hardware groups mostly prefer codes with simple local checks, such as the surface code.",
    },
    {
      myth: "The 12-qubit NMR experiment of 2006 ran a 12-qubit algorithm.",
      fact: "It was a control benchmark. The team prepared a 12-coherence cat state and decoded it to a labelled pseudo-pure state to test how well two control methods worked. No algorithm was run and no computing advantage was claimed.",
    },
  ],
  faq: [
    {
      q: "Who is Raymond Laflamme?",
      a: "Raymond Laflamme is a Canadian physicist at the University of Waterloo. Stephen Hawking supervised his 1988 Cambridge PhD in cosmology. At Los Alamos from 1992 to 2001 he moved into quantum information, co-authoring the five-qubit perfect code and the first experimental quantum error correction. He founded Waterloo’s Institute for Quantum Computing in 2002 and directed it until 2017, and is an Officer of the Order of Canada.",
    },
    {
      q: "What is the five-qubit code and why is it called perfect?",
      a: "It is a quantum error-correcting code that stores one logical qubit in five physical qubits and can repair any error on any single one of them. It is called perfect because it uses its redundancy without waste. There are 15 possible single-qubit errors plus the error-free case, 16 situations in all, and four helper measurements give exactly 16 outcomes. In terms of dimensions, the code needs 2 × 16 = 32 and five qubits provide exactly 32. No smaller code can do the same job, which Laflamme and co-authors showed in their 1996 paper.",
    },
    {
      q: "Did Laflamme study under Stephen Hawking?",
      a: "Yes. Waterloo’s Institute for Quantum Computing states that Hawking supervised his PhD at DAMTP, Cambridge, completed in 1988, in quantum gravity and cosmology. Waterloo and Perimeter both note that he and Don Page changed Hawking’s view on the direction of time in a contracting universe. The 1993 paper by Hawking, Laflamme and G. W. Lyons sets out the technical argument.",
    },
    {
      q: "What did the 1998 experiment actually demonstrate?",
      a: "It ran a three-qubit phase-error code on nuclear spins in liquid-state NMR, the first experimental implementation of quantum error correction. Errors were induced by a field gradient in one molecule and came from natural dephasing in another. In both, correction removed most of the linear part of the fidelity decay. The authors stated that room-temperature NMR gives no net computational gain unless spins are almost fully polarised.",
    },
    {
      q: "What are the Knill–Laflamme conditions?",
      a: "They are the mathematical conditions that decide whether a quantum code can correct a given set of errors: roughly, the errors must not reveal or scramble the encoded information in a way that cannot be undone. Laflamme developed them with Emanuel Knill at Los Alamos. Knill’s profile and the dictionary entry on this site cover them in detail.",
    },
    {
      q: "What was the 12-qubit NMR experiment?",
      a: "In 2006 a team including Laflamme, in a paper led by C. Negrevergne, used labelled L-histidine with fourteen spin-half nuclei to benchmark control. They built a 12-coherence cat state and decoded it to a labelled pseudo-pure state of eleven qubits and one qutrit. Optimised pulses reached the full 12-coherence and simpler pulses reached 10. It tested control methods, not an algorithm.",
    },
    {
      q: "What is the Institute for Quantum Computing?",
      a: "IQC is a research institute at the University of Waterloo that Laflamme founded in 2002 and led until 2017, working on quantum information in theory and experiment. By 2017 it had more than 240 researchers. Its deputy directors included Michele Mosca, David Cory and Kevin Resch. With the Perimeter Institute it forms part of what Perimeter calls the Quantum Valley ecosystem.",
    },
    {
      q: "What is Laflamme’s connection to the Perimeter Institute?",
      a: "He joined the Perimeter Institute for Theoretical Physics as a founding faculty member in 2001, the year he became a professor at Waterloo, and remains a founding associate faculty member. Perimeter’s announcement of his Order of Canada appointment quotes its then director, Neil Turok, calling him a pioneering scientist and a builder.",
    },
    {
      q: "What honours has Raymond Laflamme received?",
      a: "Pages at Waterloo and Perimeter list, among others: Fellow of the Royal Society of Canada (2008), Fellow of the American Physical Society (2011), Fellow of the American Association for the Advancement of Science (2011 on Waterloo pages, 2012 on Perimeter’s), an honorary doctorate from the Université de Sherbrooke (2012), the Queen Elizabeth II Diamond Jubilee Medal (2013), and in 2017 both the CAP-CRM Prize in Theoretical and Mathematical Physics and appointment as an Officer of the Order of Canada. Earlier he received a Los Alamos Achievement Award (1998).",
    },
  ],
  famousQuote: {
    text: "The goal of my work is to harness quantum mechanical effects and use them for information processing.",
    source: "Raymond Laflamme, research statement on his Perimeter Institute profile page",
  },
  related: [
    { label: "Five-qubit code", href: "/dictionary/five-qubit-code" },
    { label: "Quantum Hamming bound", href: "/dictionary/quantum-hamming-bound" },
    { label: "Knill–Laflamme conditions", href: "/dictionary/knill-laflamme-conditions" },
    { label: "Syndrome measurement", href: "/dictionary/syndrome-measurement" },
    { label: "Stabilizer code", href: "/dictionary/stabilizer-code" },
    { label: "Phase-flip code", href: "/dictionary/phase-flip-code" },
    { label: "NMR quantum computing", href: "/dictionary/nmr-quantum-computing" },
    { label: "Linear optical quantum computing", href: "/dictionary/linear-optical-quantum-computing" },
    { label: "Threshold theorem", href: "/dictionary/threshold-theorem" },
    { label: "Lesson: quantum error correction", href: "/learn/quantum-error-correction" },
  ],
  relatedPeople: ["emanuel-knill", "andrew-steane", "peter-shor", "isaac-chuang", "michael-nielsen", "daniel-gottesman"],
  reviewed: "December 2026",
  sources: [
    { title: "University of Waterloo, Department of Physics and Astronomy: Ray Laflamme profile", url: "https://uwaterloo.ca/physics-astronomy/profile/laflamme", note: "Degrees (Laval BSc 1983, Cambridge Part III 1984, PhD 1988), founding IQC director April 2002 to 2017, CIFAR and cross-appointments, honours with years (2006, 2008, 2011, 2012, 2013, 2017) and research interests." },
    { title: "Perimeter Institute: Raymond Laflamme", url: "https://perimeterinstitute.ca/people/raymond-laflamme", note: "Full dated career list (UBC 1988–1990, Peterhouse 1990–1992, Los Alamos 1992–2001, Waterloo from 2001, MIT visiting scientist, QuantumWorks, QuantumLaf, 2017 chair), Cambridge prizes, 2023 advisory roles, honours list and the first-person research statement quoted here." },
    { title: "University of Waterloo, Institute for Quantum Computing: Raymond Laflamme", url: "https://uwaterloo.ca/institute-for-quantum-computing/node/416", note: "Hawking as PhD supervisor, years at Los Alamos, IQC founding in 2002 and growth to more than 240 researchers by 2017, deputy directors, Canada Research Chair 2002–2022, Universal Quantum Devices co-founders, Don Page and the arrow-of-time episode, Premier’s award grant amount." },
    { title: "Governor General of Canada: Raymond Laflamme, Officer of the Order of Canada", url: "https://www.gg.ca/en/honours/recipients/146-1607", note: "Level of appointment, award date 6 December 2017, investiture 1 February 2019, location and the citation’s description of his research and institution-building." },
    { title: "Perimeter Institute news: Perimeter founding faculty member Raymond Laflamme named to Order of Canada", url: "https://perimeterinstitute.ca/news/perimeter-founding-faculty-member-raymond-laflamme-named-order-canada", note: "Founding Perimeter faculty status from 2001, end of IQC term in summer 2017, September 2017 chair announcement, Quantum Valley description, Hawking and the arrow of time, and Neil Turok’s description of him." },
    { title: "arXiv: Laflamme, Miquel, Paz and Zurek, Perfect Quantum Error Correction Code (abstract)", url: "https://www.arxiv.org/abs/quant-ph/9602019", note: "Authors, submission date 27 February 1996, five qubits as the minimum, encoder with four ancillas, decoder as reversed encoder, and the 16 = 1 + 15 syndrome count." },
    { title: "arXiv: Perfect Quantum Error Correction Code (full text PDF)", url: "https://arxiv.org/pdf/quant-ph/9602019", note: "Los Alamos T-6 and Buenos Aires affiliations, eight-term logical states and sign pattern, relation to Steane’s code, the bound 2(3n + 1) ≤ 2^n with values for n = 5, 7 and 9, circuit elements and the order p squared fidelity argument." },
    { title: "Physical Review Letters: Perfect Quantum Error Correcting Code", url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.77.198", note: "Journal details: volume 77, issue 1, page 198, received 28 February 1996, published 1 July 1996." },
    { title: "arXiv: Cory et al., Experimental Quantum Error Correction (abstract)", url: "https://arxiv.org/abs/quant-ph/9802018", note: "Author list, submission date 6 February 1998, PRL DOI 10.1103/PhysRevLett.81.2152, three-bit phase code in liquid NMR, first-implementation claim and the polarisation caveat." },
    { title: "ar5iv: Experimental Quantum Error Correction (full text)", url: "https://ar5iv.labs.arxiv.org/html/quant-ph/9802018", note: "Alanine and trichloroethylene samples, T2 values, gradient decay model with n squared dependence, fitted slopes, factor-of-ten slope reduction, error bars and the authors’ list of limitations." },
    { title: "arXiv: Negrevergne et al., Benchmarking quantum control methods on a 12-qubit system (abstract)", url: "https://arxiv.org/abs/quant-ph/0603248", note: "Authors, submission date 27 March 2006, PRL DOI 10.1103/PhysRevLett.96.170501, 12-coherence cat state and decoding to an 11-qubit-plus-qutrit labelled pseudo-pure state." },
    { title: "ar5iv: Benchmarking quantum control methods on a 12-qubit system (full text)", url: "https://ar5iv.arxiv.org/html/quant-ph/0603248", note: "Labelled histidine with 14 spin-half nuclei, qutrit from equivalent protons, epsilon near 10^-5, 12- versus 10-coherence for the two pulse methods, spectrometers at MIT and IQC, scan counts and the register-size inconsistency in the text." },
    { title: "arXiv: Hawking, Laflamme and Lyons, The Origin of Time Asymmetry", url: "https://arxiv.org/abs/gr-qc/9301017", note: "Submission date 18 January 1993, Physical Review D DOI, no-boundary proposal, behaviour of gravitational waves and density perturbations, no reversal of the arrow at maximum expansion, and the anthropic argument." },
    { title: "arXiv: Knill, Laflamme and Milburn, Efficient Linear Optics Quantum Computation", url: "https://arxiv.org/abs/quant-ph/0006088", note: "Authors, submission date 20 June 2000, and the abstract’s claims on single-photon sources, passive optics, detectors, feed-forward and a squeezer-based photon source." },
    { title: "arXiv: Moussa, Baugh, Ryan and Laflamme, two rounds of quantum error correction in a solid-state processor", url: "https://arxiv.org/abs/1108.4842", note: "Authors, submission date 24 August 2011 and PRL DOI 10.1103/PhysRevLett.107.160501; companion full text (ar5iv.arxiv.org/html/1108.4842) checked for malonic acid crystal, 7.1 T field, T2*, pulse length and fidelity, and the s^(m − 1) scaling." },
  ],
};
