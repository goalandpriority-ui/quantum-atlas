import type { DeepProfile } from "../deepTypes";

export const woottersZurekNoCloning1982Deep: DeepProfile = {
  checkedOn: "December 29, 2026",
  sections: [
    {
      heading: "The claim in the letter, with its conditions spelled out",
      body: [
        "Stated in modern words, the letter proves this: there is no apparatus that, for every polarization state |s⟩ of an incoming photon, ends with two photons both in |s⟩. The apparatus is allowed to change its own state in any way it likes, and the change may depend on s. The only assumptions are that the whole process obeys quantum mechanics, so it is linear, and that it works correctly for at least two orthogonal inputs.",
        "Three features of the setting are easy to lose in later retellings. First, the starting point is physical, not abstract: stimulated emission really does produce a second photon with the input’s polarization, so the question was whether a better amplifier could finish the job. Second, the apparatus is part of the description, which is why the argument has two branches (an apparatus that keeps a record of the polarization, and one that does not). Third, the payoff named in the abstract is measurement: copies would let an experimenter measure the Stokes parameters on separate photons and learn the polarization of the original exactly.",
        "The letter’s reference list cites Nick Herbert’s FLASH paper as in the press. The connection is direct. FLASH needs exactly the device the letter rules out, and the same linear-algebra step that blocks copying also blocks the signal.",
      ],
      bullets: [
        "Forbidden: one device that copies every state of a qubit perfectly.",
        "Allowed: copying a known state (prepare it again), copying one orthogonal set such as {|↕⟩, |↔⟩}, and imperfect copying of every state.",
        "Not addressed in the letter: how good an imperfect copy can be, mixed inputs, and devices that may fail and report failure.",
      ],
    },
    {
      heading: "Worked example: a 30° photon through both kinds of replicator",
      body: [
        "Take a photon polarized at 30° from vertical: |s⟩ = cos 30°|↕⟩ + sin 30°|↔⟩, so α = 0.8660 and β = 0.5. Suppose the replicator copies vertical and horizontal photons perfectly. We follow the letter’s two cases and score each output against what a real cloner would give, the product |s⟩|s⟩. The score is the fidelity, the probability that the two-photon output would pass a test for being |s⟩|s⟩.",
        "Case 1, the apparatus keeps a record (|A_vert⟩ and |A_hor⟩ are orthogonal). Tracing out the apparatus leaves the photons in the mixture α²|↕↕⟩⟨↕↕| + β²|↔↔⟩⟨↔↔|, that is 75% two vertical photons and 25% two horizontal ones. The overlap of |s⟩|s⟩ with |↕↕⟩ is α² and with |↔↔⟩ is β², so the fidelity is α²·α⁴ + β²·β⁴ = α⁶ + β⁶ = 0.4219 + 0.0156 = 0.4375.",
        "Case 2, the apparatus ends in the same state either way. The photons are then in the pure entangled state α|↕↕⟩ + β|↔↔⟩. Its overlap with |s⟩|s⟩ is α·α² + β·β² = α³ + β³ = 0.6495 + 0.1250 = 0.7745, and the fidelity is the square, 0.5999. Keeping no record helps, but the result is still far from 1.",
        "Now look at one photon on its own. In both cases each output photon is in the mixture 75% |↕⟩, 25% |↔⟩, with no phase between the two. Its fidelity with |s⟩ is α⁴ + β⁴ = 0.5625 + 0.0625 = 0.6250. A photon that has lost the phase between |↕⟩ and |↔⟩ has lost exactly the diagonal part of the polarization, which is the information FLASH needed.",
      ],
      table: {
        caption: "Fidelity of a replicator that copies |↕⟩ and |↔⟩ perfectly, for input cos θ|↕⟩ + sin θ|↔⟩. Computed for this page in NumPy; the two cases follow the letter’s two situations as Ortigoso and Bussey describe them.",
        headers: ["Input angle θ", "Case 1 pair fidelity (record kept), α⁶ + β⁶", "Case 2 pair fidelity (no record), (α³ + β³)²", "Each photon alone, α⁴ + β⁴"],
        rows: [
          ["0° (vertical)", "1.0000", "1.0000", "1.0000"],
          ["15°", "0.8125", "0.8438", "0.8750"],
          ["22.5°", "0.6250", "0.7134", "0.7500"],
          ["30°", "0.4375", "0.5999", "0.6250"],
          ["45° (diagonal)", "0.2500", "0.5000", "0.5000"],
          ["Average over all states, phases included", "0.5", "0.5", "2/3"],
        ],
      },
      after: [
        "The bottom row is an average over the whole Bloch sphere, using 200,000 random states with a fixed seed and checked against the exact integrals (QuantumAtlas calculation). For comparison, the best possible one-to-two cloner, built for this page as the projection onto the symmetric two-photon subspace, scores 2/3 on the pair and 5/6 on each photon, for every input. The replicator that is perfect on two states pays for it with a score of 1/2 on the diagonal, where FLASH needed it most.",
      ],
    },
    {
      heading: "How many copies FLASH needed, and why a linear amplifier gives none of the signal",
      body: [
        "Herbert’s scheme, in the form Wootters and Zurek use in their 2009 retrospective, starts with two photons in the polarization singlet (|↔↕⟩ − |↕↔⟩)/√2. The sender measures hers either in the vertical–horizontal basis or in the diagonal basis. Before any copying, the receiver’s photon is in the maximally mixed state I/2 in both cases, so a single photon tells him nothing. FLASH tries to break the tie by copying.",
        "We computed how well the receiver could do if he had a perfect copier making M copies. If the sender measured in the vertical–horizontal basis, he holds an equal mixture of M vertical photons and M horizontal photons; if she measured diagonally, an equal mixture of M photons at +45° and M at −45°. The best possible guess of her choice succeeds with probability ½(1 + D), where D is the trace distance between those two mixtures (the Helstrom rule). D was computed numerically for M from 1 to 8.",
      ],
      table: {
        caption: "Receiver’s best chance of reading the sender’s basis in FLASH with M perfect copies. Computed for this page in NumPy; a perfect copier does not exist, which is the point of the 1982 letter.",
        headers: ["Copies M", "Trace distance D", "Success probability ½(1 + D)"],
        rows: [
          ["1 (no copying)", "0", "0.5000 (pure guess)"],
          ["2", "0.5000", "0.7500"],
          ["3", "0.8660", "0.9330"],
          ["4", "0.9330", "0.9665"],
          ["5", "0.9682", "0.9841"],
          ["8", "0.9961", "0.9980"],
        ],
      },
      after: [
        "Even two perfect copies would give a 75% success rate per photon pair, enough to send a message faster than light with a little repetition. With eight copies the error per bit would fall to about 0.2%. That is why the scheme looked so threatening and why the referees took it seriously.",
        "Replace the perfect copier by any physical amplifier and the table collapses to zero. We ran the same calculation with the optimal universal cloner for M = 2, 3 and 4, which Simon, Weihs and Zeilinger show is what ideal stimulated emission produces. The trace distance came out at 10⁻¹⁶ or below, zero up to rounding. The reason is the one Peres gives: the amplifier is a linear, trace-preserving map, both of the sender’s choices leave the receiver with the same input I/2, and a linear map sends the same input to the same output.",
      ],
    },
    {
      heading: "Stimulated emission counted: where 5/6 comes from",
      body: [
        "The letter starts from stimulated emission, so it is natural to ask what an ideal amplifier actually delivers. Leonard Mandel answered in Nature in 1983. He considered two excited atoms with orthogonal transition dipoles, so that the gain does not depend on the input polarization. After tracing out the atoms, he found that the two-photon output is a mixture in which the state with both photons in the input’s polarization mode is twice as probable as the state with one photon in that mode and one in the orthogonal mode. The Scarani review gives the same 2:1 ratio for one-to-two amplification.",
        "That ratio is all you need for the fidelity. Write the two outcomes as |2, 0⟩ (both photons in the input mode ψ) with probability 2/3 and |1, 1⟩ (one in ψ, one in the orthogonal mode ψ⊥) with probability 1/3. Pick one of the two output photons. In |2, 0⟩ it is certainly in ψ, fidelity 1. In |1, 1⟩ it is in ψ half the time, fidelity ½. The average is (2/3)(1) + (1/3)(½) = 5/6 ≈ 0.833.",
        "This is the same 5/6 that Bužek and Hillery found in 1996 for the best universal copier, and the agreement is not an accident. Simon, Weihs and Zeilinger explain it with bosonic enhancement: a photon is emitted into a mode already holding n photons with an amplitude √(n + 1) times the spontaneous one, so with probability weight n + 1. The input photon gives its mode a head start of one, and spontaneous emission feeds the other mode at the base rate. Mandel’s phrase for the result is that spontaneous emission is “the essential element that prevents cloning”.",
        "The same counting extends to more copies. Each new photon joins the input mode with weight (photons already there) + 1 and the orthogonal mode with weight (photons there) + 1. This is a Pólya urn, the textbook process in which drawing a colour adds another ball of that colour. We enumerated it exactly with fractions.",
      ],
      code: {
        caption: "Ideal polarization-independent amplifier as a weighted counting process. Run on 29 December 2026 with Python 3.13 and NumPy 2.5.3 (the listing itself uses only the standard library).",
        lines: [
          "from fractions import Fraction as Fr",
          "def amplify(M):",
          "    dist = {(1, 0): Fr(1)}          # (photons in psi, photons in psi-perp)",
          "    for _ in range(M - 1):",
          "        new = {}",
          "        for (k, j), p in dist.items():",
          "            w = k + j + 2",
          "            new[(k + 1, j)] = new.get((k + 1, j), 0) + p * Fr(k + 1, w)",
          "            new[(k, j + 1)] = new.get((k, j + 1), 0) + p * Fr(j + 1, w)",
          "        dist = new",
          "    return dist",
          "for M in (2, 3, 5, 10):",
          "    d = amplify(M)",
          "    F = sum(p * Fr(k, M) for (k, j), p in d.items())",
          "    print(M, \"copies: F =\", F, \"| (2M+1)/(3M) =\", Fr(2*M+1, 3*M), \"| P(all in psi) =\", d[(M, 0)])",
          "# Output:",
          "# 2 copies: F = 5/6 | (2M+1)/(3M) = 5/6 | P(all in psi) = 2/3",
          "# 3 copies: F = 7/9 | (2M+1)/(3M) = 7/9 | P(all in psi) = 1/2",
          "# 5 copies: F = 11/15 | (2M+1)/(3M) = 11/15 | P(all in psi) = 1/3",
          "# 10 copies: F = 7/10 | (2M+1)/(3M) = 7/10 | P(all in psi) = 2/11",
        ],
      },
      after: [
        "Three things fall out. The fidelity per photon is (2M + 1)/(3M), which is the Simon–Weihs–Zeilinger formula (NM + N + M)/(M(N + 2)) with N = 1, and the optimal value. The chance that every output photon lands in the right mode is 2/(M + 1), which matches the overall fidelity of the optimal cloner we computed separately with the symmetric-subspace projection (2/3, 1/2, 2/5, 1/3 for M = 2 to 5). And the number of correct photons k is spread with probability 2k/(M(M + 1)) for k = 1 to M, so a large amplifier output is a broad distribution, not a sharp copy. As M grows the fidelity falls toward 2/3, the score of simply measuring the photon once and preparing many photons in the result. A gain tube with a million photons tells you no more than one measurement does, which is the quantitative end of Herbert’s idea.",
      ],
    },
    {
      heading: "The 2002 single-photon cloning experiment, read through the 2:1 ratio",
      body: [
        "Lamas-Linares, Simon, Howell and Bouwmeester tested the stimulated-emission picture directly in a paper dated March 2002. A single input photon was sent into a parametric down-conversion crystal (2 mm of BBO pumped by frequency-doubled 120 fs pulses from a Ti:sapphire laser at 780 nm, 80 MHz repetition rate), timed to overlap with the down-converted light. When the timing matched, the rate of events with two photons in the input’s polarization rose, while the rate with one photon in each polarization stayed flat, the signature of stimulation.",
        "The authors infer the fidelity from R, the ratio of the peak to the base level of the two-photon-in-the-right-mode count, which equals p(2, 0)/p(1, 1). Their relation is F = (2R + 1)/(2R + 2). Plugging in Mandel’s ideal R = 2 gives 5/6. With no stimulation at all, R = 1 and F = 3/4, which is the score of the trivial strategy of passing the original on and adding a random photon. So the experiment measures how much of the theoretical factor of two survives imperfect mode overlap.",
      ],
      table: {
        caption: "Reported fidelities from Lamas-Linares et al. (authors’ reported values), with the ratio R that each implies. The R column is computed for this page by inverting F = (2R + 1)/(2R + 2), giving R = (2F − 1)/(2 − 2F); the paper does not print R values.",
        headers: ["Input polarization", "Reported fidelity", "Implied ratio R", "Ideal (Mandel) R"],
        rows: [
          ["Linear vertical", "0.81 ± 0.01", "1.63", "2"],
          ["Linear 45°", "0.80 ± 0.01", "1.50", "2"],
          ["Circular left-handed", "0.81 ± 0.01", "1.63", "2"],
          ["Theory, optimal cloner", "5/6 ≈ 0.833", "2.00", "2"],
          ["Theory, no stimulation", "3/4 = 0.75", "1.00", "2"],
        ],
      },
      after: [
        "The near-equal fidelities for three very different input polarizations are the important result: the copier is universal, as the theory requires, and its quality sits between the trivial 0.75 and the optimal 0.833. The paper notes that the full factor of two in the right-mode count is expected only when the input photon overlaps the down-conversion mode perfectly, so the shortfall measures how good that overlap was. Small uncertainties in R move F only slightly; the paper quotes about 3% uncertainty in R.",
      ],
    },
    {
      heading: "No-signalling sets the ceiling: from FLASH to the 5/6 bound",
      body: [
        "The letter and FLASH are two sides of one fact, and later work made the link quantitative. Nicolas Gisin’s 1998 paper “Quantum cloning without signaling” asks how good an approximate cloner can be if it must not allow Herbert’s trick. His abstract states that the bound obtained from no-signalling alone equals the fidelity of the Bužek–Hillery machine. In other words, if a copier achieved more than 5/6 per copy for every input, the FLASH table above would no longer collapse to zero, and entanglement would carry a signal.",
        "This turns the history around in a satisfying way. Herbert hoped that amplification would beat no-signalling; the letter showed that perfect amplification is impossible; Gisin showed that the best possible imperfect amplification sits exactly at the edge allowed by no-signalling; and Simon, Weihs and Zeilinger showed that ordinary stimulated emission reaches that edge. The physics that Herbert relied on, the laser, is optimal, just not good enough.",
        "The cryptographic version of the same trade-off is the one that matters in practice. An eavesdropper who wants to read BB84 photons without being noticed can clone each one, forward one copy and keep the other. A universal cloner is not her best choice, because BB84 uses only states on one great circle of the Bloch sphere. The Scarani review gives the fidelity of the optimal symmetric phase-covariant cloner for qubits as ½(1 + √½) ≈ 0.8535, above 5/6, and states that with optimal incoherent attacks of this kind the critical error rate for BB84 is about 14.6%, the point at which the receiver’s copy and the eavesdropper’s copy are equally good.",
      ],
      table: {
        caption: "Approximate cloning numbers that grew out of the 1982 letter. Sources as named; the two trivial baselines were computed for this page.",
        headers: ["Cloner or strategy", "Fidelity per copy", "Source"],
        rows: [
          ["Measure once in a random basis, prepare two copies", "2/3 ≈ 0.667", "Baseline computed for this page"],
          ["Keep the original, add a random state, shuffle", "3/4 = 0.750", "Baseline computed for this page"],
          ["Optimal universal 1 → 2 (Bužek–Hillery)", "5/6 ≈ 0.833", "Bužek and Hillery 1996; Simon, Weihs and Zeilinger 1999"],
          ["Bound from no-signalling", "equal to the Bužek–Hillery value", "Gisin 1998"],
          ["Optimal phase-covariant 1 → 2 (equator states)", "½(1 + √½) ≈ 0.8535", "Scarani et al. 2005"],
          ["Single-photon experiment by stimulated down-conversion", "0.80–0.81 ± 0.01", "Lamas-Linares et al. 2002, authors’ reported values"],
          ["Optimal universal 1 → M as M grows", "(2M + 1)/(3M) → 2/3", "Simon, Weihs and Zeilinger formula, evaluated for this page"],
        ],
      },
    },
    {
      heading: "Who proved it, who refereed it, and who named it",
      body: [
        "The priority story is more crowded than the theorem’s name suggests. Juan Ortigoso’s 2018 study argues that James Park’s 1970 paper in Foundations of Physics contains an explicit proof: Park considered a unitary operator that copies states and reached the absurd equation 1/√2 = 1/2. Park was trying to show something else, about measurements that do not disturb, and the copying result went unnoticed; Ortigoso counts 11 citations of the paper, none of them to that proof.",
        "In 1981 the editor of Foundations of Physics sent Herbert’s FLASH manuscript to Asher Peres and to GianCarlo Ghirardi. Peres’s 2002 account says he recommended publication although he was sure the paper was wrong, because finding the mistake would be instructive; he also notes that Herbert presented exact duplication only as an ideal and that the real gain tube produced a messy, entangled output. Ghirardi recommended rejection, and Peres reports that his anonymous report contained a special case of the theorem, which Ghirardi published in 1983 in Il Nuovo Cimento.",
        "Wootters and Zurek in Nature, and Dieks in Physics Letters A with electron spins and a “multiplier”, then gave the general argument almost at once. Ortigoso places both submissions in August 1982, Dieks’s six days after the Nature letter. Mandel’s 1983 Nature letter notes that Milonni and Hardies had reached a similar conclusion in Physics Letters A in 1982. Peres adds one more detail: the memorable title of the Nature letter was suggested by John Wheeler, and the theorem took its name from that title.",
      ],
      bullets: [
        "1970: Park’s unitary-copier contradiction, unnoticed (Ortigoso 2018).",
        "1981: Herbert’s FLASH manuscript refereed by Peres (accept) and Ghirardi (reject) (Peres 2002).",
        "1982: FLASH published; Wootters–Zurek letter and Dieks paper sent in August (Ortigoso 2018).",
        "1983: Mandel, Bussey and a Wootters–Zurek reply in Nature debate amplifiers and angular momentum.",
        "1996–2002: optimal cloning, the no-signalling bound, the stimulated-emission realisation and the single-photon experiment.",
      ],
    },
    {
      heading: "What the letter is often said to prove, and what it actually proves",
      body: [
        "Because the result is short and the title is catchy, it is often stretched. The corrections below are worth keeping in mind when reading popular accounts.",
      ],
      bullets: [
        "“Quantum information can never be copied.” Too strong. Known states and orthogonal sets can be copied, and every state can be copied imperfectly with fidelity 5/6 per qubit.",
        "“No-cloning is what makes faster-than-light signalling impossible.” It is one link in the chain. No-signalling follows from linearity and the tensor-product structure of quantum theory; no-cloning is one consequence of linearity that prevents a particular attempt to break it.",
        "“The theorem is about photons.” The letter is written with photons, but the abstract states the result for all quantum systems, and Dieks used electron spins.",
        "“Wootters and Zurek were first.” They were first in Nature and, with Dieks, the ones who made it known; Park had the contradiction in 1970 and Ghirardi a special case in a referee report.",
        "“Lasers fail to clone because their gain depends on polarization.” Mandel showed in 1983 that a polarization-independent amplifier can be built in principle; it fails because of spontaneous emission, which gives the 2:1 ratio and the 5/6 fidelity.",
        "“Teleportation clones a state.” Teleportation moves a state and leaves the original qubit in a state that carries no trace of the input, which is exactly what the theorem requires.",
      ],
    },
    {
      heading: "Questions the one-page argument left for others",
      body: [
        "The letter settled perfect copying in two pages, but the questions it opened are still active, and several are worth knowing about when reading current papers.",
        "How close to the bound can real devices get? The 2002 photon experiment reached 0.80–0.81 against 0.833. The gap there was set by mode overlap, and any improvement depends on the platform; this page does not list later records because the sources opened for it do not give them.",
        "How does cloning trade off against disturbance when the copies are unequal? Asymmetric cloners, which give one copy higher fidelity at the cost of the other, are the natural model of an eavesdropper who wants to stay hidden, and the Scarani review covers them as well as the symmetric case. Cryptographic security proofs now go beyond cloning attacks, but cloners remain the simplest way to see why information gain and disturbance are tied together.",
        "What does no-cloning say about the nature of the quantum state? In their 2009 retrospective, Wootters and Zurek connect copying to measurement: copies of the form (|↕↕↕…⟩ ± |↔↔↔…⟩)/√2 behave like the result of a measurement, and only states in a preferred basis can be copied or recorded faithfully. They describe the further suggestion, that an unknown state which cannot be copied or learned may not exist in the usual sense, as part of a continuing debate. Zurek’s later work on how the environment makes many records of preferred states grew from that thread.",
      ],
    },
  ],
  refs: [
    { title: "A single quantum cannot be cloned (Nature 299, 802–803, 1982)", url: "https://www.doi.org/10.1038/299802A0", publisher: "Nature (journal record via DOI)", note: "Opened 29 December 2026. Checked the title, the authors W. Wootters and W. Zurek, volume 299, pages 802–803, the DOI, the abstract (stimulated emission, Stokes parameters, linearity forbids replication, all quantum systems) and the reference list citing Herbert in Foundations of Physics as in the press. The full text was not shown on this page, so the derivation is described from Ortigoso and Bussey." },
    { title: "The no-cloning theorem (Physics Today 62(2), 76–77, 2009)", url: "https://physicstoday.aip.org/quick-study/the-no-cloning-theorem-1760088914499", publisher: "Physics Today, American Institute of Physics", note: "Opened 29 December 2026. Checked the authors’ 2009 affiliations (Williams College, Los Alamos), the linearity and inner-product arguments with vertical and horizontal polarization, the signalling argument with entangled photons, the BB84 discussion, the remark that approximate cloning is among the best attacks, and the comment on copying, measurement and preferred bases." },
    { title: "How the no-cloning theorem got its name (arXiv:quant-ph/0205076)", url: "https://www.arxiv.org/pdf/quant-ph/0205076v1", publisher: "arXiv (Asher Peres, Technion)", note: "Opened 29 December 2026. Full text. Checked that Peres refereed Herbert’s FLASH paper in 1981 and recommended publication, that Ghirardi recommended rejection with a special case of the theorem, Herbert’s laser gain tube and spontaneous-emission noise, that Wheeler suggested the Nature title, the later topics listed, and the density-matrix argument against signalling." },
    { title: "Twelve years before the quantum no-cloning theorem (arXiv:1707.06910)", url: "https://arxiv.org/pdf/1707.06910", publisher: "arXiv (Juan Ortigoso, CSIC Madrid); DOI 10.1119/1.5021356", note: "Opened 29 December 2026. Full text. Checked Park’s 1970 Foundations of Physics paper and its 1/√2 = 1/2 contradiction, the count of 11 citations, the reproduction of the Wootters–Zurek equations with apparatus states, Dieks’s multiplier argument, the August 1982 submissions and the six-day gap, and the FLASH citation details." },
    { title: "Is a photon amplifier always polarization dependent? (Nature 304, 188, 1983), with Bussey’s “On replicating photons” and the Wootters–Zurek reply", url: "https://www.nature.com/articles/304188b0.pdf", publisher: "Nature", note: "Opened 29 December 2026. Full text PDF. Checked Mandel’s two-atom model, the statement that the stimulated term is twice as probable as the spontaneous term, his conclusion that spontaneous emission is the essential obstacle, the Milonni–Hardies citation, Bussey’s angular-momentum objection to the letter’s two cases, and the reply pointing to Wigner, Araki and Yanase." },
    { title: "Quantum Copying: Beyond the No-Cloning Theorem (arXiv:quant-ph/9607018)", url: "https://arxiv.org/abs/quant-ph/9607018", publisher: "arXiv (Vladimír Bužek and Mark Hillery); DOI 10.1103/PhysRevA.54.1844", note: "Opened 29 December 2026. Checked the title, authors, July 1996 submission and the abstract’s description of a universal quantum copying machine whose output quality does not depend on the input. The abstract gives no number; the 5/6 value is taken from Simon et al. and Lamas-Linares et al." },
    { title: "Quantum cloning without signaling (arXiv:quant-ph/9801005)", url: "https://arxiv.org/abs/quant-ph/9801005", publisher: "arXiv (Nicolas Gisin); DOI 10.1016/S0375-9601(98)00170-4", note: "Opened 29 December 2026. Checked the January 1998 submission and the abstract’s statement that the fidelity bound derived from no-signalling equals the fidelity of the Bužek–Hillery cloner, and that perfect cloners would allow arbitrarily fast signalling." },
    { title: "Optimal Quantum Cloning via Stimulated Emission (arXiv:quant-ph/9910048)", url: "https://arxiv.org/pdf/quant-ph/9910048", publisher: "arXiv (Christoph Simon, Gregor Weihs, Anton Zeilinger, Universität Wien)", note: "Opened 29 December 2026. Full text. Checked the √(n + 1) bosonic enhancement, the role of spontaneous emission, the statement that fidelity equals the fraction of correctly polarized photons, and the N → M formula (NM + N + M)/(M(N + 2)) giving 5/6 for one to two copies." },
    { title: "Experimental Quantum Cloning of Single Photons (arXiv:quant-ph/0205149)", url: "https://arxiv.org/pdf/quant-ph/0205149", publisher: "arXiv (Lamas-Linares, Simon, Howell, Bouwmeester); DOI 10.1126/science.1068972", note: "Opened 29 December 2026. Full text. Checked the measured fidelities 0.81 ± 0.01, 0.80 ± 0.01 and 0.81 ± 0.01 for vertical, 45° and circular inputs, the relation F = (2R + 1)/(2R + 2), the 5/6 optimum, about 3% uncertainty in R, and the setup (120 fs pulses at 780 nm, 80 MHz, 2 mm BBO)." },
    { title: "Quantum cloning (arXiv:quant-ph/0511088), Reviews of Modern Physics 77, 1225–1256 (2005)", url: "https://arxiv.org/pdf/quant-ph/0511088", publisher: "arXiv (Scarani, Iblisdir, Gisin, Acín)", note: "Opened 29 December 2026. Full text, read in parts. Checked the history paragraph on Herbert, Wootters–Zurek, Dieks, Milonni–Hardies and Mandel, the 2:1 stimulated-emission ratio and its 5/6 fidelity, the phase-covariant fidelity ½(1 + √½) ≈ 0.8535, and the ≈ 14.6% critical error rate for incoherent attacks on BB84." },
  ],
};
