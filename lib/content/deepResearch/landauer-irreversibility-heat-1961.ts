import type { DeepProfile } from "../deepTypes";

export const landauerIrreversibilityHeat1961Deep: DeepProfile = {
  checkedOn: "December 29, 2026",
  sections: [
    {
      heading: "Two kinds of irreversible, and the claim that joins them",
      body: [
        "The title of the paper uses one word for two different ideas, and the argument only works once they are pulled apart. Logical irreversibility belongs to a function on paper: a step is logically irreversible when knowing its output does not let you work out its input. Thermodynamic irreversibility belongs to a physical process: a process is thermodynamically irreversible when the total entropy of the system and its surroundings goes up, so that running it backwards would break the second law. Landauer’s claim is that the first forces a minimum amount of the second.",
        "The bridge is a counting argument. Bennett’s 2003 notes describe it in terms of information-bearing degrees of freedom, the parts of a machine whose state is the logical state, such as which way a magnet points, and everything else, such as the vibrations of the atoms in the device and its surroundings. Microscopic physics is reversible, so the total number of microscopic arrangements the whole machine could be in cannot shrink. If a logical step takes two possible logical states into one, the information-bearing part now has fewer possibilities. Those possibilities do not vanish; they are pushed into the rest of the machine and the environment, which means entropy there must rise by at least as much as it fell in the logic.",
        "Entropy turned into heat at temperature T is TΔS. For one bit that was equally likely to be 0 or 1, the logical entropy falls by k ln 2, so the surroundings receive at least kT ln 2 of heat. The abstract of the 1961 paper phrases the result more loosely, as a minimum heat generation per machine cycle typically of the order of kT for each irreversible function. That looseness is reasonable: an irreversible function other than a plain reset can lose more or less than one bit.",
      ],
      bullets: [
        "Logically reversible: each output has exactly one input. Examples: NOT, CNOT, Toffoli, copying onto a register known to hold 0.",
        "Logically irreversible: some output has two or more inputs. Examples: AND, OR, XOR keeping only its output, resetting a bit to 0.",
        "Thermodynamically irreversible: total entropy rises. Landauer’s claim is that logical irreversibility of random data forces at least k ln 2 of this per bit lost.",
        "Standardizing a signal, in the abstract’s sense: putting a device into a state that carries no record of how it got there.",
      ],
    },
    {
      heading: "A truth-table method for the minimum heat",
      body: [
        "The principle turns any truth table into a heat floor, once you say how likely each input is. Write down the input distribution, push it through the function to get the output distribution, and compute the Shannon entropy of each, H = −Σ p log₂ p bits. The difference is the information destroyed, and the minimum heat is that number of bits times kT ln 2. A function that only relabels states leaves the entropy unchanged and has no floor. This is the method behind the abstract’s “order of kT”, made explicit; the numbers below assume every input pattern is equally likely and were computed for this page.",
        "The table extends the AND example worked in the Reversible Computation lesson to the other operations a programmer meets. Note the half adder: it has two outputs for two inputs, yet it still loses half a bit, because the output pattern sum 0 and carry 1 and the pattern sum 1 and carry 0 are not equally likely, and the combination sum 1 with carry 1 never occurs.",
      ],
      table: {
        caption: "Information destroyed by common operations on uniformly random inputs, and the Landauer floor in units of kT (computed for this page)",
        headers: ["Operation", "Input entropy (bits)", "Output entropy (bits)", "Bits lost", "Minimum heat (kT)"],
        rows: [
          ["NOT", "1", "1", "0", "0"],
          ["CNOT, (a, b) → (a, a ⊕ b)", "2", "2", "0", "0"],
          ["Toffoli, 3 bits in and out", "3", "3", "0", "0"],
          ["Copy onto a blank bit, (x, 0) → (x, x)", "1", "1", "0", "0"],
          ["Reset a random bit to 0", "1", "0", "1", "0.693"],
          ["XOR keeping only a ⊕ b", "2", "1", "1", "0.693"],
          ["AND keeping only a·b", "2", "0.811", "1.189", "0.824"],
          ["Half adder, (a, b) → (sum, carry)", "2", "1.5", "0.5", "0.347"],
          ["Full adder, (a, b, c) → (sum, carry)", "3", "1.811", "1.189", "0.824"],
        ],
      },
      after: [
        "Two warnings come with the method. First, the floor depends on the input distribution, not on the gate alone; the section on biased bits below shows how fast it falls when inputs are predictable. Second, the bound applies to information that is finally thrown away. A circuit that keeps an AND gate’s inputs somewhere and later uses them to undo the step has not yet paid anything. That is the loophole Bennett exploited in 1973.",
      ],
    },
    {
      heading: "Worked example: the minimum cost of adding two numbers",
      body: [
        "A clean test of the truth-table method is ordinary addition. Take two n-bit numbers a and b, each uniformly random, and keep only their (n + 1)-bit sum s = a + b. The inputs carry 2n bits of uncertainty. The sum is not uniform: there is one way to make 0, two ways to make 1, and so on up to 2ⁿ ways to make 2ⁿ − 1, then down again, a triangular distribution. Its entropy is a little more than n bits, so a little less than n bits are destroyed.",
        "Step by step for n = 1. The inputs 00, 01, 10 and 11 each have probability 1/4, which is 2 bits. The sums are 0 with probability 1/4, 1 with probability 1/2 and 2 with probability 1/4. Their entropy is 0.25 × 2 + 0.5 × 1 + 0.25 × 2 = 1.5 bits. So 2 − 1.5 = 0.5 bits are lost, and the minimum heat at 300 K is 0.5 × 2.87 × 10⁻²¹ J = 1.44 × 10⁻²¹ J. This is the half adder row of the previous table, as it should be.",
        "For larger n the script below sums the triangular distribution exactly. The gap between n and the bits lost settles at 0.7213 by n = 8 and stays there; the value matches 1/(2 ln 2) to four decimals. So adding two random 32-bit numbers and discarding the addends destroys 32 − 0.7213 = 31.28 bits, a floor of 31.28 × 2.87 × 10⁻²¹ J = 9.0 × 10⁻²⁰ J at 300 K.",
      ],
      table: {
        caption: "Information destroyed by n-bit addition when only the sum is kept, and the Landauer floor at 300 K (computed for this page; the 32-bit row uses the limiting gap of 0.7213 bits)",
        headers: ["n", "Input bits", "Entropy of the sum (bits)", "Bits lost", "Minimum heat at 300 K (J)"],
        rows: [
          ["1", "2", "1.5000", "0.5000", "1.44 × 10⁻²¹"],
          ["2", "4", "2.6556", "1.3444", "3.86 × 10⁻²¹"],
          ["4", "8", "4.7159", "3.2841", "9.43 × 10⁻²¹"],
          ["8", "16", "8.7213", "7.2787", "2.09 × 10⁻²⁰"],
          ["16", "32", "16.7213", "15.2787", "4.39 × 10⁻²⁰"],
          ["24", "48", "24.7213", "23.2787", "6.68 × 10⁻²⁰"],
          ["32", "64", "32.7213", "31.2787", "8.98 × 10⁻²⁰"],
        ],
      },
      code: {
        caption: "Exact information loss of n-bit addition. Run on 29 December 2026 with Python 3.13 and NumPy 2.5.3; output: n=1 bits lost 0.5000 (1.435e-21 J), n=2 1.3444 (3.860e-21 J), n=4 3.2841 (9.428e-21 J), n=8 7.2787 (2.090e-20 J), n=16 15.2787 (4.386e-20 J), n=24 23.2787 (6.683e-20 J), with n − lost = 0.7213 from n = 8 on",
        lines: [
          "import numpy as np",
          "from math import log",
          "",
          "def bits_lost_by_adder(n):",
          "    # a, b uniform on 0..2^n - 1; keep only s = a + b",
          "    N = 2 ** n",
          "    up = np.arange(1, N + 1, dtype=np.float64)",
          "    counts = np.concatenate([up, up[:-1][::-1]])  # ways to make s",
          "    p = counts / float(N) ** 2",
          "    H_sum = -(p * np.log2(p)).sum()",
          "    return 2 * n - H_sum",
          "",
          "kTln2_300K = 1.380649e-23 * 300 * log(2)  # joules",
          "for n in [1, 2, 4, 8, 16, 24]:",
          "    lost = bits_lost_by_adder(n)",
          "    print(f\"n={n:2d}  bits lost={lost:8.4f}  n-lost={n-lost:.4f}\"",
          "          f\"  min heat at 300 K={lost*kTln2_300K:.3e} J\")",
        ],
      },
      after: [
        "Now compare a ripple-carry adder that discards as it goes: each full-adder stage keeps its sum bit and carry and throws away its three inputs. Computing each stage’s loss from its actual input distribution, the first stage (no carry in) loses 0.5 bits, the second 1.062, the third 1.158, and later stages approach the uniform full-adder value of 1.189. Over 32 stages the total is 37.18 bits, or 1.07 × 10⁻¹⁹ J at 300 K, which is 5.9 bits more than the 31.28 bits the function itself destroys (computed for this page). The extra comes from erasing carries that the final sum did not need to forget. The lesson is Landauer’s: the floor belongs to what is discarded and when, not to the gate count. If instead the adder keeps a and replaces b by a + b, the map is one-to-one and the floor is zero, which is how the reversible adders on the Quantum Arithmetic Adders page are built.",
      ],
    },
    {
      heading: "Prior knowledge changes the bill: biased bits and partial erasure",
      body: [
        "The figure kT ln 2 assumes the bit was equally likely to be 0 or 1. Maroney’s 2009 generalisation of the principle bounds the mean heat by the drop in entropy of the logical state, ⟨ΔQ⟩ ≥ −TΔS. For a bit that is 0 with probability p, the entropy is h(p) = −p log₂ p − (1 − p) log₂ (1 − p) bits, so resetting it needs at least h(p) × kT ln 2. A bit that is already very likely to be 0 is cheap to reset, because there is little uncertainty to dump.",
        "Experiments rarely erase perfectly, and Bérut, Petrosyan and Ciliberto use the matching bound for an erasure that ends in the target state only with probability P: ⟨Q⟩ ≥ kT [ln 2 + P ln P + (1 − P) ln (1 − P)]. A short calculation for this page shows the two formulas are the same fact seen from two sides: the partial-erasure bound equals kT ln 2 × (1 − h(P)), the information actually removed. At P = 0.5 nothing is erased and the bound is zero; at P = 1 it is the full kT ln 2.",
      ],
      table: {
        caption: "Landauer floors for a biased bit and for imperfect erasure of a random bit (computed for this page from the formulas above; joules at 300 K)",
        headers: ["Case", "Parameter", "Bits removed", "Floor (kT)", "Floor at 300 K (zJ)"],
        rows: [
          ["Biased bit, reset fully", "p = 0.5", "1.000", "0.693", "2.87"],
          ["Biased bit, reset fully", "p = 0.7", "0.881", "0.611", "2.53"],
          ["Biased bit, reset fully", "p = 0.9", "0.469", "0.325", "1.35"],
          ["Biased bit, reset fully", "p = 0.99", "0.081", "0.056", "0.23"],
          ["Random bit, partial erasure", "P = 0.75", "0.189", "0.131", "0.54"],
          ["Random bit, partial erasure", "P = 0.9", "0.531", "0.368", "1.52"],
          ["Random bit, partial erasure", "P = 0.95", "0.714", "0.495", "2.05"],
          ["Random bit, partial erasure", "P = 0.99", "0.919", "0.637", "2.64"],
        ],
      },
      after: [
        "One zeptojoule (zJ) is 10⁻²¹ J, and kT at 300 K is 4.14 zJ. The table explains why experiments report success rates alongside heat: a protocol that succeeds 95% of the time is bound only by 0.495 kT, not 0.693 kT, and Bérut and colleagues note that their procedure never exceeded about 95% success. It also explains a point in Bennett’s notes: erasing data whose value is already known removes no uncertainty, yet resetting it blindly, without using that knowledge, is thermodynamically irreversible.",
      ],
    },
    {
      heading: "How slow is slow enough? What the finite-time fits say",
      body: [
        "Landauer’s floor is reached only in the limit of infinitely slow operation, the quasi-static limit. Every real erasure takes a finite time τ, and both colloidal experiments fitted their data with a correction that falls as 1/τ. Bérut, Petrosyan and Ciliberto report ⟨Q⟩ = kT ln 2 + B/τ with B = 8.15 kT·s for their double-well bead, over cycle times from 5 s to 40 s. Jun, Gavrilov and Bechhoefer report ⟨W⟩ = W∞ + a/τ with W∞ = 0.71 kT and a = 1.39 when τ is measured in units of their diffusion time τ₀ ≈ 15 s.",
        "Plugging numbers into those fits, which is all the table does, shows how demanding the limit is. With Bérut’s constant, a 5 s erasure costs 3.35 times the floor; reaching within 10% of kT ln 2 needs τ = 8.15 / 0.0693 ≈ 118 s, and within 1% needs about 1,180 s, roughly 20 minutes for one bit. These are extrapolations of a fitted curve, labelled as such; the experiments themselves stopped at 40 s (Bérut) and about 64 τ₀ (Jun).",
      ],
      table: {
        caption: "Mean erasure cost predicted by the two published finite-time fits (computed for this page from the fitted constants; values beyond the measured range are extrapolations)",
        headers: ["Fit", "Cycle time", "Predicted mean cost (kT)", "Ratio to ln 2", "Within measured range?"],
        rows: [
          ["Bérut et al., ln 2 + 8.15/τ", "5 s", "2.32", "3.35", "Yes"],
          ["Bérut et al., ln 2 + 8.15/τ", "20 s", "1.10", "1.59", "Yes"],
          ["Bérut et al., ln 2 + 8.15/τ", "40 s", "0.90", "1.29", "Yes"],
          ["Bérut et al., ln 2 + 8.15/τ", "118 s", "0.76", "1.10", "No"],
          ["Jun et al., 0.71 + 1.39/(τ/τ₀)", "1 τ₀ ≈ 15 s", "2.10", "3.03", "Yes"],
          ["Jun et al., 0.71 + 1.39/(τ/τ₀)", "10 τ₀ ≈ 150 s", "0.85", "1.22", "Yes"],
          ["Jun et al., 0.71 + 1.39/(τ/τ₀)", "64 τ₀ ≈ 960 s", "0.73", "1.06", "Yes"],
        ],
      },
      after: [
        "The 1/τ behaviour connects back to the second half of Landauer’s paper, which, by its abstract, used bistable device models to relate switching speed to dissipation. Speed is the expensive part. The 2025 review by Chattopadhyay, Misra, Pandit and Paul lists quasi-static erasure as thermodynamically reversible with heat exactly kT ln 2 and erasure at finite speed as irreversible with heat above it, and surveys finite-time bounds in which the extra cost grows with how far the state must move and falls inversely with the time allowed.",
      ],
    },
    {
      heading: "The laboratory record, 2012 to 2016",
      body: [
        "For fifty years the principle went unmeasured: the energies are a few zeptojoules, and the heat of one erasure must be inferred from the motion of one particle or the magnetisation of one domain. Three groups produced the measurements now cited as its confirmation.",
      ],
      table: {
        caption: "Direct tests of the Landauer bound, with each group’s reported values (sources in the reference list; σ distances computed for this page)",
        headers: ["Year", "Group", "Memory", "Conditions", "Reported result"],
        rows: [
          ["2012 (Nature 483, 187–189); details 2015", "Bérut, Arakelyan, Petrosyan, Ciliberto, Dillenschneider, Lutz (ENS Lyon and collaborators)", "Silica bead of radius 1.00 µm in a laser double well, wells about 1 µm apart", "Barrier above 8 kT, lowered to about 2.2 kT during erasure; cycles 5–40 s", "Free fit of long-cycle heat 0.72 kT against 0.693; fit constant B = 8.15 kT·s"],
          ["2014 (Phys. Rev. Lett. 113, 190601)", "Jun, Gavrilov, Bechhoefer (Simon Fraser University)", "200 nm fluorescent particle in a feedback trap, wells at ±2.5 µm", "Barrier 13 kT; about ±0.10 kT error per point", "0.71 ± 0.03 kT, 0.6σ above ln 2; no-erasure control 0.05 ± 0.03 kT"],
          ["2016 (Science Advances 2, e1501492)", "Hong, Lambson, Dhuey, Bokor (UC Berkeley)", "Elliptical Permalloy nanomagnets under 100 nm, 10 nm thick, 400 nm apart", "300 K; quasi-static field sweeps of 20 minutes per loop", "(4.2 ± 0.9) zJ = (1.0 ± 0.22) kT, 1.4σ above ln 2; five trials (6.09 ± 1.43) zJ, 2.2σ above"],
        ],
      },
      after: [
        "Three features recur. Each measured mean sits at or slightly above kT ln 2, never clearly below it. Each needed slow operation: tens of seconds for the beads, tens of minutes per magnetic loop. And Jun and colleagues stress something Landauer could not have tested: single erasure cycles can cost less than kT ln 2, even negative work, while the average obeys the bound, as the Jarzynski equality from fluctuation theory requires. The principle is a statement about averages.",
        "Hong and colleagues describe their result as within two standard deviations of the limit and attribute most of the excess to small random misalignments of the magnets; they also note that the fields used to drive a practical device would add further losses. The 2025 review lists later tests that extend the record into the quantum regime, with a trapped calcium ion coupled to its motional modes, three fluorine nuclear spins, superconducting flux logic and an Fe₈ molecular magnet, and reports that the principle held in each.",
      ],
    },
    {
      heading: "What the paper is often misquoted as saying",
      body: [
        "Landauer’s principle is cited far more often than the 1961 paper is read, and stronger statements get attached to it.",
      ],
      bullets: [
        "“Every logic operation costs kT ln 2.” The abstract ties the minimum to irreversible functions, and the truth-table section shows that reversible gates have no floor at all. Bennett’s 1973 work then showed that a whole computation can be arranged to avoid irreversible steps.",
        "“Computers must use at least kT per step.” This was the informal belief Bennett says the field held. Landauer’s abstract uses “of the order of kT” for each irreversible function, which is narrower; a reversible step’s cost depends on speed and noise, not on a fixed floor.",
        "“Measurement is what saves the second law from Maxwell’s demon.” This was Brillouin’s and Gabor’s position as Bennett describes it. Maroney’s entry notes that Landauer in 1961 did not settle the question; Bennett argued in 1982 that measurement can be reversible and the cost falls on resetting the demon’s memory.",
        "“The bound is the energy today’s chips use.” The 2025 review says practical erasure dissipates far more than the bound, by many orders of magnitude. The bound is a floor for slow erasure, not a prediction for any device.",
        "“The principle was proved in 1961.” The paper is an argument that assumes the second law and a particular way of counting entropy. Critics such as Earman and Norton accept neither its independence nor, in Norton’s case, its entropy counting; the experiments support the bound without settling that dispute.",
        "A small citation slip also travels with the paper: Bennett’s 2003 notes give its title as “Dissipation and Heat Generation in the Computing Process”. The published title, confirmed on the bibliographic records checked for this page, is “Irreversibility and Heat Generation in the Computing Process”.",
      ],
    },
    {
      heading: "Erasure inside a quantum computer",
      body: [
        "A quantum computer would seem to escape the paper entirely, because every gate is unitary and therefore reversible. The escape is incomplete. Error correction measures ancilla qubits every round and resets them, and a reset maps every input state onto |0⟩, which is the reset of Landauer’s table. The 2025 review states the quantum version of the link plainly: perfect cooling and perfect erasure are fundamentally equivalent, since both take a system to a single pure state, and erasing a state that has coherence in the energy basis costs strictly more than the classical bound.",
        "An illustration with stated assumptions shows the scale. Take a distance-7 rotated surface code, which uses 49 data qubits and 48 measurement qubits, and assume, for illustration only, one round per microsecond. If every measurement qubit were reset from a completely uncertain state into a bath at 15 mK, the Landauer floor would be 48 × 10⁶ × 1.44 × 10⁻²⁵ J per second = 6.9 × 10⁻¹⁸ W. If instead the 48-bit syndrome record of every round were finally discarded in room-temperature electronics, the floor would be 48 × 10⁶ × 2.87 × 10⁻²¹ J per second = 1.4 × 10⁻¹³ W (both computed for this page).",
        "Real control and readout hardware dissipates vastly more than either figure. The point is the one Bennett drew from the demon: once a measurement result has been copied into the controller, resetting the qubit is the reset of a known bit and can in principle be done without the random-bit cost, so the unavoidable payment moves to wherever the syndrome record is eventually forgotten.",
      ],
    },
    {
      heading: "Arguments that remain open",
      body: [
        "Sixty-five years on, three questions remain live. The first is foundational: what exactly the principle adds to the second law. Earman and Norton’s dilemma, as Maroney’s entry presents it, is that the principle is either derived from the second law, and so cannot independently explain why Maxwell’s demon fails, or it is a new axiom that needs its own support. Norton’s 2019 essay goes further and argues that the standard derivation misuses Boltzmann’s formula by inserting probabilities that are not dynamical; he concludes that the principle’s supporting propositions are each “either unfounded or refutable”.",
        "The second is how general the bound is. Maroney’s 2009 paper derives a general form for indeterministic operations and for logical states with different entropies, temperatures and mean energies, and shows that the equality can be reached in principle by any logical transformation. The 2025 review covers finite-size baths, baths with memory and correlations between system and bath, where the simple accounting must be redone. Maroney’s encyclopedia entry also records an argument by Allahverdyan and Nieuwenhuizen that the bound can be beaten in a low-temperature quantum regime.",
        "The third is practical: whether reversible hardware can ever exploit the loophole Landauer identified and Bennett opened. Frank’s 2018 survey argues that it can and describes adiabatic and superconducting circuits that dissipate little per operation in simulation or in small devices; those are the authors’ projections, not demonstrated computers. What has been shown is narrower and firm: the floor sits where Landauer put it, on discarded information, and slow, careful erasure in the laboratory comes within a few hundredths of kT of it.",
      ],
    },
  ],
  refs: [
    {
      title: "Irreversibility and Heat Generation in the Computing Process (bibliographic record)",
      url: "https://scilit.com/publications/307b121fc39fba344dc560299e75e9ab",
      publisher: "Scilit, record of IBM Journal of Research and Development 5(3)",
      note: "Opened 29 December 2026. Checked the title, the journal (IBM Journal of Research and Development), volume 5, issue 3, pages 183–191, the date 1 July 1961 and the DOI 10.1147/rd.53.0183; the record shows no abstract.",
    },
    {
      title: "Irreversibility and Heat Generation in the Computing Process (record with abstract)",
      url: "https://synapsesocial.com/papers/W4233798822",
      publisher: "Synapse Social, paper record for R. Landauer (1961)",
      note: "Opened 29 December 2026. Checked the author Rolf Landauer, the publication date of 1 July 1961, the DOI, and the abstract’s content: logical functions without a single-valued inverse, a minimum heat per machine cycle of order kT per irreversible function, dissipation that standardizes signals, and two bistable device models for switching kinetics and thermal errors.",
    },
    {
      title: "Notes on Landauer’s principle, reversible computation, and Maxwell’s Demon",
      url: "https://arxiv.org/abs/physics/0210005",
      publisher: "C. H. Bennett, arXiv:physics/0210005 (v2, January 2003)",
      note: "Opened 29 December 2026. Abstract page: the principle and its converse, the “trivial and obvious restatement of the Second Law” concession. Full text opened at arxiv.org/pdf/physics/0210005: information-bearing degrees of freedom, two logical states with one successor, entropy exported as heat or otherwise, known versus random data, Gabor and Brillouin on measurement, Earman and Norton’s objection, the Leff and Rex reprint pages, and the citation of the 1961 title as Dissipation and Heat Generation.",
    },
    {
      title: "Information Processing and Thermodynamic Entropy (Winter 2011 edition)",
      url: "https://plato.stanford.edu/archives/win2011/entries/information-entropy/",
      publisher: "Stanford Encyclopedia of Philosophy, O. Maroney",
      note: "Opened 29 December 2026. Checked the account of Landauer’s definitions (maps between logical states, NOT reversible and AND irreversible, reset as the basic irreversible operation), that he regarded logical irreversibility as essential and did not settle measurement, the assumptions of his argument, and the critics: Earman and Norton, Shenker, Hemmo and Shenker, Norton (2005), Allahverdyan and Nieuwenhuizen.",
    },
    {
      title: "Generalising Landauer’s Principle",
      url: "https://arxiv.org/abs/quant-ph/0702094",
      publisher: "O. J. E. Maroney, arXiv:quant-ph/0702094 (Physical Review E, DOI 10.1103/PhysRevE.79.031105)",
      note: "Opened 29 December 2026. Abstract page: extension to indeterministic operations and logical states of varying entropy, temperature and energy, and the claim that all logical operations can be done thermodynamically reversibly. Full text opened: the heat form ⟨ΔQ⟩ ≥ −TΔS used here for biased bits, and the statement that the equality is reachable in principle.",
    },
    {
      title: "Back to the Future: The Case for Reversible Computing",
      url: "https://arxiv.org/pdf/1803.02789",
      publisher: "M. P. Frank, Sandia National Laboratories, arXiv:1803.02789 (2018)",
      note: "Opened 29 December 2026. Full text: Landauer noted that irreversible operations can be embedded in reversible ones but thought saving the extra information only delays erasure; Bennett’s decomputing removes the need; adiabatic and superconducting reversible-logic proposals presented as the author’s projections.",
    },
    {
      title: "Information and thermodynamics: experimental verification of Landauer’s erasure principle",
      url: "https://arxiv.org/abs/1503.06537",
      publisher: "A. Bérut, A. Petrosyan, S. Ciliberto, arXiv:1503.06537 (J. Stat. Mech. 2015, P06015)",
      note: "Opened 29 December 2026. Abstract page: one-bit colloidal memory whose mean heat saturates at the Landauer bound for long cycles. Full text opened: bead radius 1.00 ± 0.05 µm, barrier above 8 kT and about 2.2 kT, cycles from 5 s to 40 s, fits B = 8.15 kT·s and A = 0.72 kT, success never above about 95%, the partial-erasure bound, and the reference to Nature 483, 187–189 (2012).",
    },
    {
      title: "High-precision test of Landauer’s principle in a feedback trap",
      url: "https://arxiv.org/abs/1408.5089",
      publisher: "Y. Jun, M. Gavrilov, J. Bechhoefer, arXiv:1408.5089 (Phys. Rev. Lett. 113, 190601, 2014)",
      note: "Opened 29 December 2026. Abstract page: authors, journal reference, the feedback-trap method and single cycles below the limit consistent with the Jarzynski equality. Full text opened: 200 nm particles, wells at ±2.5 µm, τ₀ ≈ 15 s, barrier 13 kT, asymptotic work 0.71 ± 0.03 kT with a = 1.39, control 0.05 ± 0.03 kT.",
    },
    {
      title: "Experimental test of Landauer’s principle in single-bit operations on nanomagnetic memory bits",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4795654",
      publisher: "J. Hong, B. Lambson, S. Dhuey, J. Bokor, Science Advances 2, e1501492 (2016), PubMed Central",
      note: "Opened 29 December 2026. Checked the Permalloy nanomagnet dimensions and spacing, 300 K operation, MOKE measurement, 20-minute loops, the results (4.2 ± 0.9) zJ = (1.0 ± 0.22) kT and (6.09 ± 1.43) zJ = (1.45 ± 0.35) kT, the quoted limit of about 2.8 zJ, and the “within 2 SDs” statement.",
    },
    {
      title: "Landauer Principle and Thermodynamics of Computation",
      url: "https://arxiv.org/abs/2506.10876",
      publisher: "P. Chattopadhyay, A. Misra, T. Pandit, G. Paul, arXiv:2506.10876 (2025, DOI 10.1088/1361-6633/add6b3)",
      note: "Opened 29 December 2026. Abstract page: scope of the review. Full text opened: quasi-static versus finite-speed erasure, the quantum equality with its assumptions, extra cost for coherent states, the equivalence of perfect cooling and perfect erasure, the table of experiments (ion, NMR, flux logic, Fe₈ magnet), and the statement that practical erasure exceeds the bound by many orders of magnitude.",
    },
  ],
};
