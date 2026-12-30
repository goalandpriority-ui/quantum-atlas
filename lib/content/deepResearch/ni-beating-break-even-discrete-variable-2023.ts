import type { DeepProfile } from "../deepTypes";

export const niBeatingBreakEvenDiscreteVariable2023Deep: DeepProfile = {
  checkedOn: "December 30, 2026",
  sections: [
    {
      heading: "The claim in one sentence, and the five curves behind it",
      body: [
        "The paper’s claim is narrow and checkable: in one device, a logical qubit stored in the code words (|0⟩ + |4⟩)/√2 and |2⟩ and corrected over and over keeps its quantum information longer than any unencoded qubit the same device offers. Everything rests on Fig. 3e of the arXiv version, where five process-fidelity curves are fitted with the same function, A e^(−t/τ) + 0.25, and their lifetimes τ are compared.",
        "The text states the ratios; the figure labels carry the numbers. Matching the two, as the table below does, is our step, not the authors’: the labels themselves are not tied to legend entries in the extracted text. The match is unambiguous, though, because only one assignment reproduces all six stated ratios.",
      ],
      table: {
        caption: "Fitted lifetimes from the Fig. 3e labels of arXiv 2211.09319 v2, assigned to curves by the ratios stated in the main text. Ratios computed for this page.",
        headers: ["Encoding", "Fitted τ (μs)", "Two-layer QEC ÷ this", "One-layer QEC ÷ this", "Ratio stated in paper"],
        rows: [
          ["Transmon ancilla, uncorrected", "91 ± 1", "8.85", "8.30", "8.8 and 8.3"],
          ["Binomial code, uncorrected", "273 ± 2", "2.95", "2.77", "2.9 and 2.8"],
          ["Cavity Fock qubit {|0⟩, |1⟩}", "694 ± 10", "1.160", "1.088", "1.2 and 1.1; abstract: about 16%"],
          ["Binomial code, one-layer QEC", "755 ± 9", "—", "1", "—"],
          ["Binomial code, two-layer QEC", "805 ± 18", "1", "—", "—"],
        ],
      },
      after: [
        "Two details matter for reading the table. First, break-even here means beating the Fock qubit, the cavity’s two lowest levels used as a plain qubit, because in this device that is the longest-lived unencoded option; the transmon is eight times worse. Second, the uncorrected binomial code is worse than the Fock qubit by a factor of 2.5. The code is a liability when nothing is done with it, because its higher photon numbers lose photons faster, and correction has to win back that factor before it can beat the yardstick at all.",
      ],
    },
    {
      heading: "Worked example 1: why the yardstick is 694 μs when the cavity’s T1 is 578 μs",
      body: [
        "A reader who sees a single-photon lifetime of 578 μs in the device table and a Fock-qubit lifetime of 694 μs in the figure may suspect a mistake. There is none: the two numbers measure different things, and the step from one to the other shows exactly what “lifetime” means in this paper.",
        "Step 1. Store a qubit in |0⟩ and |1⟩ of the cavity. Photon loss leaves |0⟩ alone and turns |1⟩ into |0⟩ with probability γ = 1 − e^(−t/T1). The coherence between them decays as e^(−t/2T1), with an extra factor e^(−t/Tφ) from pure dephasing.",
        "Step 2. For such a channel the process fidelity with the identity is Fχ = (1 + λx + λy + λz)/4, where the λ’s are how much of each Pauli component survives. Here λx = λy = e^(−t/2T1 − t/Tφ) and λz = e^(−t/T1). So Fχ(t) = [1 + 2e^(−t/2T1 − t/Tφ) + e^(−t/T1)]/4. The leading 1 is the reason the curve sits above a plain T1 decay: the state |0⟩ never decays.",
        "Step 3. Insert T1 = 578 μs and Tφ = 4.4 ms. At t = 400 μs, Fχ = [1 + 2 × 0.6460 + 0.5005]/4 = 0.698. At t = 800 μs it is 0.521, and at 1.6 ms 0.353. The initial slope gives an effective lifetime of 766 μs, because the fidelity falls at rate (2/T1 + 2/Tφ)/4 while the fit counts only the 0.75 above the floor.",
        "Step 4. Fit A e^(−t/τ) + 0.25 to this curve over 0 to 1.6 ms, the range of the paper’s figure. The fit returns τ = 795 μs, and 938 μs if dephasing is switched off. The range matters only slightly: 784 μs for 0 to 0.8 ms, 802 μs for 0 to 3.2 ms.",
      ],
      table: {
        caption: "Process fidelity of the cavity Fock qubit in a two-parameter model (T1 = 578 μs, Tφ = 4.4 ms, from the paper’s device table) and the single-exponential fit. Computed for this page with NumPy and SciPy.",
        headers: ["Time (μs)", "Model Fχ", "Normalised (Fχ − 0.25)/0.75", "e^(−t/694 μs), the paper’s fit"],
        rows: [
          ["0", "1.0000", "1.0000", "1.0000"],
          ["100", "0.9085", "0.8781", "0.8658"],
          ["200", "0.8288", "0.7717", "0.7496"],
          ["400", "0.6981", "0.5975", "0.5619"],
          ["800", "0.5213", "0.3617", "0.3158"],
          ["1600", "0.3528", "0.1370", "0.0997"],
        ],
      },
      after: [
        "The lesson has two parts. A Fock qubit fitted this way should outlast the cavity’s T1 by roughly a third, which explains why 694 μs is not a misprint. But the model with the paper’s own T1 and Tφ predicts about 795 μs, about 15 percent more than the measured 694 μs; to land near 694 μs the model would need T1 close to 500 μs (it gives 704 μs at T1 = 500 μs). We do not know which extra effect, such as drift of the cavity lifetime between calibrations, encoding and decoding errors or residual thermal photons, closes the gap, and the paper as we read it does not discuss it. The practical point stands: the reference lifetime is a fitted number from the same procedure as the logical lifetime, and the 16 percent margin is a comparison of two such fits.",
      ],
    },
    {
      heading: "Worked example 2: one 92.46 μs cycle traced photon by photon",
      body: [
        "Why can a code that corrects every single photon loss only beat the Fock qubit by 16 percent? Trace one one-layer cycle with the paper’s numbers: waiting time T_w = 92.46 μs, cavity T1 = 578 μs. This is a simplified model of the intrinsic errors, done for this page; the authors’ own simulation includes more effects.",
        "Step 1. Each photon present at the start leaves during the cycle with probability p = 1 − e^(−92.46/578) = 0.1478. Photons leave independently, so the number lost from a Fock state |n⟩ follows a binomial distribution with n trials and probability p.",
        "Step 2. For |1_L⟩ = |2⟩: no loss with probability 0.7262, one loss with 0.2519 and two losses with 0.0219. One loss lands in |1⟩, which the parity check catches and the recovery undoes. Two losses land in |0⟩, which has even parity, so the check reports nothing and the state is silently wrong.",
        "Step 3. For |0_L⟩ = (|0⟩ + |4⟩)/√2, only the |4⟩ half can lose photons. From |4⟩: none 0.5274, one 0.3659, two 0.0952, three 0.0110, four 0.0005. Weighted by the half of the state that is |4⟩, the chance of two or more losses is 0.0534. Two losses take |4⟩ to |2⟩, which is the other code word: a logical error that looks like no error at all.",
        "Step 4. Even when nothing is lost, the state changes. Not seeing a photon leave is information: it makes the many-photon part of the state less likely. In the no-loss branch the amplitude of |4⟩ shrinks by e^(−4 × 92.46/(2 × 578)) = 0.7262 relative to |0⟩. The renormalised state has fidelity 0.9755 with the ideal |0_L⟩, a distortion of 2.5 percent if left alone. This back-action of the no-jump evolution is the reason for the second step in the paper’s two-layer scheme, which restores the deformed state to the code space.",
      ],
      table: {
        caption: "Branch probabilities in one 92.46 μs cycle from photon loss alone (T1 = 578 μs). Computed for this page; an illustration, not the authors’ simulation.",
        headers: ["Event in one cycle", "|1_L⟩ = |2⟩", "|0_L⟩ = (|0⟩ + |4⟩)/√2", "What the parity check sees"],
        rows: [
          ["No photon lost", "0.7262", "0.7637 (|0⟩ half plus 0.5274 of the |4⟩ half)", "Even: no action, but |0_L⟩ is distorted by 2.5%"],
          ["One photon lost", "0.2519", "0.1830", "Odd: corrected"],
          ["Two photons lost", "0.0219", "0.0476", "Even: missed, logical error"],
          ["Three photons lost", "0", "0.0055", "Odd: “corrected” to the wrong word"],
          ["Four photons lost", "0", "0.0002", "Even: missed, logical error"],
        ],
      },
      after: [
        "Adding the uncorrectable pieces: |1_L⟩ fails through double loss with probability 2.2 percent per cycle, and |0_L⟩ through two or more losses with 5.3 percent, plus up to 2.5 percent of no-jump distortion if nothing restores it. Double loss alone averages 3.8 percent over the two code words. The authors’ simulated intrinsic error of 6.4 percent per cycle also counts thermal photons entering the cavity and the dephasing discussed in the next section. So the toy model lands in the right range, and it shows where the budget goes: a single-loss code spends most of its error budget on double losses, which grow like the square of the waiting time.",
      ],
    },
    {
      heading: "Worked example 3: the Kerr clock, and why loss had to be made error-transparent",
      body: [
        "Photon loss is not the only thing that happens during the wait. The cavity is slightly nonlinear: its self-Kerr term, 9.7 kHz in the device table, makes each Fock level |n⟩ gather phase at a rate proportional to n(n − 1)/2. Deterministic phases can be tracked and undone. The problem is that photon loss happens at an unknown moment, and the phase gathered before and after that moment differs.",
        "Step 1. Write a logical state α|0_L⟩ + β|1_L⟩ and suppose one photon is lost at time t_j inside a cycle of length T_w. Before the loss, the relevant parts are |4⟩ (from |0_L⟩) and |2⟩ (from |1_L⟩); the |0⟩ part of |0_L⟩ is removed by the loss, since a|0⟩ = 0. After the loss they are |3⟩ and |1⟩.",
        "Step 2. The relative phase between the two logical components is therefore (f4 − f2) t_j + (f3 − f1)(T_w − t_j), where f_n is the phase rate of |n⟩. It is independent of t_j only if f4 − f2 = f3 − f1, which is the error-transparency condition the authors write as (f4 − f2) − (f3 − f1) = 0.",
        "Step 3. With pure self-Kerr, f_n = K n(n − 1)/2 with K = 2π × 9.7 kHz. Then f4 − f2 = 6K − K = 5K and f3 − f1 = 3K − 0 = 3K, a mismatch of 2K = 0.122 rad per μs. Over 92.46 μs that is 11.3 radians of phase that depends on when the photon left.",
        "Step 4. Loss times are spread almost evenly over the cycle because T_w is much shorter than T1. Averaging e^(i × 2K × t_j) over a uniform t_j gives a coherence factor |sin(x)/x| with x = 5.63, which is 0.107. Weighting the loss times by the actual exponential decay changes this only to 0.108. In plain terms: in the branch where a photon was lost and correctly detected, about 89 percent of the logical phase information would be gone. That branch occurs with probability 0.25 for |1_L⟩ and 0.18 for |0_L⟩ per cycle, so without a fix the correction would mostly be wasted.",
      ],
      after: [
        "The fix is the PASS drive: during the wait an off-resonant tone at about −3.5χ, amplitude 0.106 MHz with 100 ns rise and fall, shifts the transition frequencies by amounts that depend on photon number, chosen so that the condition in Step 2 holds. The same idea, photon-number-resolved AC Stark shifts that make an operation insensitive to when an error strikes, was used for logical gates by Ma and coauthors in work posted in 2019. Our calculation ignores the higher-order Kerr term of 0.32 kHz and any sign conventions, so it sizes the problem rather than reproducing the authors’ settings.",
      ],
    },
    {
      heading: "How parity is read with a comb of 22 tones",
      body: [
        "Measuring parity means asking the transmon one question, is the photon number odd, without learning the number itself. Because of the dispersive coupling, the transmon’s transition frequency shifts by χ for every photon in the cavity. A tone at the transmon frequency for n photons rotates the transmon only if the cavity holds exactly n photons.",
        "The authors build the pulse from 2M = 22 frequency components (M = 11), with detunings they write as δn = (2M − 2n − 1)χ and a Rabi rate Ω = χ/4 for each component. The components are arranged so that after a time close to π/χ the transmon ends in |e⟩ when the cavity holds an odd number of photons and returns to |g⟩ when it holds an even number, without the transmon learning which number. The pulse lasts about 255 ns. A 600 ns readout follows, and the feedback electronics act about 511 ns after the result.",
        "By the authors’ account the comb has three advantages over the familiar parity map, in which the transmon is put in superposition, waits π/χ and is rotated back. It needs no unconditional rotations of the transmon. It keeps the transmon’s excited-state population below one half while the cavity is in the code space, which matters because the transmon’s T1 of 98 μs is the weakest link and a transmon that decays during the check can corrupt the cavity. And it scales to codes whose words have larger or mixed parities.",
        "The measured detection errors were 1.1 percent for code-space states and 2.5 percent for error-space states. In the one-layer budget, detection errors cost 1.4 percent per cycle. The authors note that the comb extends to codes with larger photon numbers and with basis states of different parities, which is what higher-order binomial codes need.",
      ],
    },
    {
      heading: "From an 11.5 percent budget to a 757 μs lifetime, and why the wait is about 90 μs",
      body: [
        "Table 1 of the paper is an error budget per correction cycle, and the authors turn it into a lifetime with τ = −T_w / ln(1 − ε), a formula taken from the earlier binomial-code experiment of Hu and coauthors. The logic is simple: if each cycle keeps a fraction 1 − ε of the information, then after N cycles a fraction (1 − ε)^N remains, and setting that equal to e^(−N T_w/τ) gives the formula.",
      ],
      table: {
        caption: "The authors’ error budget per cycle (Table 1 of Ni et al. 2023) and the lifetimes it predicts. The predicted lifetimes were recomputed for this page.",
        headers: ["Error source", "One-layer QEC", "Two-layer QEC"],
        rows: [
          ["Intrinsic, outside {I, a} (simulated)", "6.4%", "12.4%"],
          ["Parity detection", "1.4%", "2.8%"],
          ["Recovery operation", "2.9%", "3.8%"],
          ["Thermal excitation of the ancilla", "0.8%", "1.1%"],
          ["Total ε per cycle", "11.5%", "20.1%"],
          ["Cycle length T_w", "92.46 μs", "184.92 μs"],
          ["Predicted τ = −T_w / ln(1 − ε)", "757 μs (ours: 756.8)", "824 μs (ours: 824.1)"],
          ["Measured τ", "755 ± 9 μs", "805 ± 18 μs"],
        ],
      },
      after: [
        "The waiting time is a trade-off, as the authors say: wait too briefly and the fixed cost of each check and recovery dominates; wait too long and double losses pile up. A toy version shows the shape. Keep the operation errors fixed at their one-layer total of 5.1 percent, let the intrinsic error grow as the square of the wait, calibrated to 6.4 percent at 92.46 μs, and compute the lifetime for each wait. The quadratic growth follows from worked example 2: both double loss and no-jump distortion scale as T_w² when T_w is much shorter than T1.",
      ],
      code: {
        caption: "Waiting-time trade-off in a toy model calibrated to Table 1 (an illustration, not the authors’ simulation). Run on 30 December 2026 with Python 3.13 and NumPy 2.5.3.",
        lines: [
          "import numpy as np",
          "eps_op = 0.014 + 0.029 + 0.008        # detection + recovery + thermal (Table 1)",
          "c = 0.064 / 92.46**2                  # intrinsic 6.4% at Tw = 92.46 us",
          "for Tw in [30, 50, 70, 92.46, 120, 150, 200]:",
          "    eps = eps_op + c * Tw**2",
          "    tau = -Tw / np.log(1 - eps)       # lifetime from error per cycle",
          "    print(f'Tw {Tw:6.2f} us  eps {eps:.4f}  tau {tau:4.0f} us')",
          "Tw = np.arange(20, 301, 1.0)",
          "tau = -Tw / np.log(1 - eps_op - c * Tw**2)",
          "print('best Tw', Tw[tau.argmax()], 'us, tau', round(tau.max()), 'us')",
          "# Output:",
          "# Tw  30.00 us  eps 0.0577  tau  504 us",
          "# Tw  50.00 us  eps 0.0697  tau  692 us",
          "# Tw  70.00 us  eps 0.0877  tau  763 us",
          "# Tw  92.46 us  eps 0.1150  tau  757 us",
          "# Tw 120.00 us  eps 0.1588  tau  694 us",
          "# Tw 150.00 us  eps 0.2194  tau  605 us",
          "# Tw 200.00 us  eps 0.3505  tau  464 us",
          "# best Tw 78.0 us, tau 768 us",
        ],
      },
    },
    {
      heading: "Break-even results side by side, 2016 to 2025",
      body: [
        "Break-even gains are only comparable with care, because each paper picks its own reference and its own measure of lifetime. The table lists what each source reports, in its own terms, as a snapshot of the papers we opened for this page.",
      ],
      table: {
        caption: "Reported gains over break-even in error-corrected memories. Values as reported in each paper’s abstract (Ni et al. from the figure labels); not a ranking.",
        headers: ["Year (posted)", "Group and code", "Reference for break-even", "Reported result"],
        rows: [
          ["2016", "Ofek et al., Yale; cat code in a cavity", "Cavity Fock states |0⟩, |1⟩", "320 μs, about 10% longer than the reference"],
          ["2018", "Hu et al.; smallest binomial code", "Uncorrected binomial code", "2.8 times longer (not a break-even claim)"],
          ["2022", "Ni et al., SUSTech; smallest binomial code", "Cavity Fock states |0⟩, |1⟩", "About 16% longer (805 vs 694 μs)"],
          ["2022", "Sivak et al., Yale; GKP code in a cavity", "Best component in the system", "Gain 2.27 ± 0.07"],
          ["2024", "Google Quantum AI; distance-7 surface code, 101 qubits", "Best physical qubit", "2.4 ± 0.3 times longer"],
          ["2024", "Brock et al., Yale; GKP qutrit and ququart", "Best component in the system", "Gains 1.82 ± 0.03 and 1.87 ± 0.03"],
        ],
      },
      after: [
        "Two patterns stand out. The single-cavity results cluster between 1.1 and 2.3, limited by the ancilla transmon and by errors outside the correctable set. The surface-code result is similar in size but comes with the property that matters for scaling: Google Quantum AI reports logical error falling by a factor of 2.14 ± 0.02 each time the distance grows by two. Concatenated designs try to combine the two. Putterman and coauthors report a cat-qubit memory under a distance-5 repetition code at 1.65 percent logical error per cycle, with errors falling from distance 3 to 5; they quote a per-cycle error rather than a gain over break-even.",
      ],
    },
    {
      heading: "What the paper is often taken to say, and what it does not",
      body: [
        "Short news accounts compress the result in ways the paper does not support. The corrections below follow from the numbers above.",
      ],
      bullets: [
        "“Error correction now makes qubits last longer.” Only in the sense of this one device: 805 μs against a 694 μs reference, a 16 percent margin from two fitted curves.",
        "“The first break-even.” The authors present Ofek and coauthors’ cat-code result as having already exceeded break-even; what is new is a discrete-variable code with exactly orthogonal code words.",
        "“Two-layer correction is simply better.” Its error per cycle is higher, 20.1 against 11.5 percent, but the cycle is twice as long, so the lifetime comes out 805 rather than 755 μs.",
        "“Photon loss is solved.” Single losses are corrected; double losses within a cycle are not, and the authors name them as the main remaining infidelity.",
        "“A step to a fault-tolerant computer.” The authors frame it that way, but the paper shows a memory, with no gate at break-even, one logical qubit and no adjustable code distance.",
        "“Bosonic codes beat surface codes.” The paper makes no such comparison, and the gains in the table above are measured against different references.",
      ],
    },
    {
      heading: "What the error budget says to try next",
      body: [
        "The budget is a to-do list. More than half of the one-layer error, 6.4 of 11.5 percent, is intrinsic, so better electronics alone cannot push the gain much higher. Worked example 2 shows that most of the intrinsic part is double loss. A code that corrects two losses, such as a higher-order member of the binomial family of Michael and coauthors, needs larger photon numbers and the generalised number-parity checks that paper describes; the authors name the frequency comb as a way to measure them.",
        "The operation errors, 5.1 percent per cycle, come largely from the transmon. Its T1 of 98 μs is about a sixth of the cavity’s, so every check risks importing its errors. Ancilla schemes that are more forgiving of their own errors, or ancillas with longer lifetimes, would let the cycle run faster and shift the optimum in the toy model above to shorter waits, where double losses are rarer.",
        "Finally, a memory at break-even is not a processor at break-even. Logical gates must keep the same error transparency, and two cavities must be entangled without exporting the transmon’s errors into both. The review of Joshi, Noh and Gao (2021) lays out these hardware questions for bosonic qubits in circuit QED. Whether a cavity code is better used as a stand-alone memory or as the bottom layer of a qubit code, as in concatenated designs, is an open design question; this paper supplies one well-documented data point for it.",
      ],
    },
  ],
  refs: [
    { title: "Beating the break-even point with a discrete-variable-encoded logical qubit (arXiv 2211.09319)", url: "https://arxiv.org/abs/2211.09319", publisher: "arXiv; Z. Ni, S. Li, X. Deng et al. (15 authors)", note: "Opened 30 December 2026. Abstract page: title, the 15 authors, submission on 17 November 2022, version 2 dated 5 April 2023, DOI 10.1038/s41586-023-05784-4 and the abstract’s 16 percent claim. Also opened the full text at arxiv.org/pdf/2211.09319: the Fig. 3e lifetime labels (805 ± 18, 755 ± 9, 694 ± 10, 273 ± 2, 91 ± 1 μs), device parameters (cavity 6.532 GHz, self-Kerr 9.7 kHz, higher-order Kerr 0.32 kHz), cycle lengths 92.46 and 184.92 μs, the comb pulse of about 255 ns, the PASS drive settings, the error-transparency condition and the description of two-layer correction." },
    { title: "Beating the break-even point with a discrete-variable-encoded logical qubit (Nature 616, 56–60)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10076216/", publisher: "Nature (open-access copy in PubMed Central)", note: "Opened 30 December 2026. Full text: code words, cavity lifetime 578 μs and dephasing 4.4 ms, transmon T1 98 μs, detection errors 1.1 and 2.5 percent, Table 1 error budget (11.5 and 20.1 percent), lifetimes 755 ± 9 and 805 ± 18 μs, predicted 757 and 824 μs, the stated gain ratios 8.3, 8.8, 2.8, 2.9, 1.1 and 1.2, thermal populations, feedback latency of about 511 ns and the nine affiliations." },
    { title: "Beating the break-even point with a discrete-variable-encoded logical qubit (RePEc listing)", url: "https://ideas.repec.org/a/nat/nature/v616y2023i7955d10.1038_s41586-023-05784-4.html", publisher: "IDEAS / RePEc", note: "Opened 30 December 2026. Bibliographic record: Nature volume 616, issue 7955, pages 56–60, April 2023." },
    { title: "Real-time quantum error correction beyond break-even", url: "https://arxiv.org/abs/2211.09116", publisher: "arXiv; V. V. Sivak, A. Eickbusch, B. Royer et al.; Nature DOI 10.1038/s41586-023-05782-6", note: "Opened 30 December 2026. Abstract page: submitted 16 November 2022; a fully stabilised GKP logical qubit with a coherence gain of 2.27 ± 0.07 over the best component, using reinforcement learning. Also opened the RePEc record for the DOI, which lists Nature 616, issue 7955, pages 50–55, April 2023." },
    { title: "Demonstrating quantum error correction that extends the lifetime of quantum information", url: "https://arxiv.org/abs/1602.04768", publisher: "arXiv; N. Ofek, A. Petrenko, R. Heeres et al.", note: "Opened 30 December 2026. Abstract page: cat-state encoding with real-time feedback, encoded lifetime 320 μs, 20 times the transmon, more than twice an uncorrected encoding and about 10 percent longer than the cavity’s 0 and 1 Fock states." },
    { title: "New class of quantum error-correcting codes for a bosonic mode", url: "https://arxiv.org/abs/1602.00008", publisher: "arXiv; M. H. Michael, M. Silveri, R. T. Brierley, V. V. Albert, J. Salmilehto, L. Jiang, S. M. Girvin; Physical Review X DOI 10.1103/PhysRevX.6.031006", note: "Opened 30 December 2026. Abstract page: binomial codes as finite Fock-state superpositions with binomial weights, exact correction of loss, gain and dephasing to a chosen order, detection by generalised parity, orthonormal code words and smaller mean photon number than cat codes." },
    { title: "Demonstration of quantum error correction and universal gate set on a binomial bosonic logical qubit", url: "https://arxiv.org/abs/1805.09072", publisher: "arXiv; L. Hu, Y. Ma, W. Cai et al., with L. Sun; Nature Physics DOI 10.1038/s41567-018-0414-3", note: "Opened 30 December 2026. Abstract page: submitted 23 May 2018; repeated error correction on the smallest binomial code, universal gate set at 97.0 percent average process fidelity, corrected lifetime 2.8 times the uncorrected one." },
    { title: "Error-transparent operations on a logical qubit protected by quantum error correction", url: "https://arxiv.org/abs/1909.06803", publisher: "arXiv; Y. Ma, Y. Xu, X. Mu et al., with L. Sun; Nature Physics DOI 10.1038/s41567-020-0893-x", note: "Opened 30 December 2026. Abstract page: submitted 15 September 2019; phase gates on a bosonic logical qubit made error-transparent with photon-number-resolved AC Stark shifts, outperforming non-transparent gates after a single photon loss." },
    { title: "Quantum error correction below the surface code threshold", url: "https://arxiv.org/abs/2408.13687", publisher: "arXiv; Google Quantum AI and collaborators (R. Acharya et al.); Nature DOI 10.1038/s41586-024-08449-y", note: "Opened 30 December 2026. Abstract page: distance-7 memory on 101 qubits, Λ = 2.14 ± 0.02, 0.143 percent error per cycle, lifetime 2.4 ± 0.3 times the best physical qubit." },
    { title: "Quantum error correction of qudits beyond break-even", url: "https://arxiv.org/abs/2409.15065", publisher: "arXiv; B. L. Brock, S. Singh, A. Eickbusch et al.; Nature DOI 10.1038/s41586-025-08899-y", note: "Opened 30 December 2026. Abstract page: GKP qutrit and ququart memories optimised by reinforcement learning, gains over break-even of 1.82 ± 0.03 and 1.87 ± 0.03." },
    { title: "Hardware-efficient quantum error correction via concatenated bosonic qubits", url: "https://arxiv.org/abs/2409.13025", publisher: "arXiv; H. Putterman, K. Noh et al., with O. Painter; Nature DOI 10.1038/s41586-025-08642-7", note: "Opened 30 December 2026. Abstract page: cat qubits under a distance-5 repetition code, noise-biased CX gate, logical error per cycle 1.75(2) percent at distance 3 and 1.65(3) percent at distance 5." },
    { title: "Quantum information processing with bosonic qubits in circuit QED", url: "https://arxiv.org/abs/2008.13471", publisher: "arXiv; A. Joshi, K. Noh, Y. Y. Gao; journal DOI 10.1088/2058-9565/abe989", note: "Opened 30 December 2026. Abstract page of the review: bosonic error-correcting codes in superconducting cavities, circuit QED as the platform, and progress toward fault-tolerant processing; version 3 dated 12 April 2021." },
  ],
};
