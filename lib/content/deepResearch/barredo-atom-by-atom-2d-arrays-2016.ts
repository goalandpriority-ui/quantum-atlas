import type { DeepProfile } from "../deepTypes";

export const barredoAtomByAtom2dArrays2016Deep: DeepProfile = {
  checkedOn: "December 30, 2026",
  sections: [
    {
      heading: "The claim, stated with its conditions",
      body: [
        "Stripped to one sentence, the paper claims that a two-dimensional array of single atoms in any planar pattern of up to about 50 sites can be filled with a mean filling fraction of 96–98%, starting from an array of roughly twice as many traps that is loaded at random to about half full, in a single sorting pass lasting about 50 ms. Each part of that sentence carries a condition worth keeping.",
        "Any planar pattern means any set of points that fits inside the field of the trap optics, with nearest-neighbour spacing above 3 µm. The authors show chains, ladders and square, triangular, honeycomb and kagome lattices. Points far from the optical axis are worse: the supplement reports that coma in the lens degrades traps beyond about 20 µm off axis, which is why the authors put the ceiling for their optics at about 200 traps.",
        "Mean filling fraction is not the same as success. The 96% figure for a 5×5 target is an average over 100 runs, and the same data give a perfect, hole-free array in about 40% of runs. A reader who needs a defect-free register, for example to run a simulation that assumes every site is a spin, gets one a little less than half the time at 25 sites and less often for larger targets.",
        "Finally, the claim is about atoms, not qubits. The paper never prepares a superposition, never excites a Rydberg state and never checks whether an atom keeps an internal quantum state through a move. Those steps came later, in other papers.",
      ],
    },
    {
      heading: "One sorting cycle, from loading to the check image",
      body: [
        "The protocol in the paper is a short loop of measurement and feedback. Its stages and their durations, as far as the paper states them, are collected below. The total is dominated by two camera exposures and the moves themselves; the computation is almost free.",
      ],
      table: {
        caption: "Stages of one assembly cycle in Barredo et al. (2016), with the durations the authors report in the main text and supplement. MOT loading time and the overall repetition rate are not given in the paper.",
        headers: ["Stage", "What happens", "Duration reported"],
        rows: [
          ["Load", "About 2N traps fill from the magneto-optical trap; loading continues until at least N traps hold an atom", "Not stated"],
          ["First image", "Fluorescence at 780 nm on a camera locates the filled traps", "50 ms exposure"],
          ["Plan", "Python finds atoms and builds the shortest-move-first list", "Under 1 ms for the largest arrays"],
          ["Encode", "Two Arduino Due boards output intensity and x, y waveforms through 12-bit converters", "Not stated separately"],
          ["Move", "Moving tweezer at about 10 times the static depth, 0.3 ms ramps, about 10 nm/µs", "About 50 ms in total for N ≈ 50"],
          ["Check image", "A second fluorescence image counts the result", "50 ms exposure"],
        ],
      },
      after: [
        "Two design choices stand out. The trigger, which waits until at least N atoms are present before imaging, removes the chance of starting a sort that cannot possibly succeed. And the moving tweezer is made about ten times deeper than the static traps, so that when both overlap the atom follows the moving beam, and the moving beam is ramped down slowly at the target so the atom settles into the static trap rather than being thrown out.",
      ],
    },
    {
      heading: "Worked example: the shortest-move-first rule on a 16-trap grid",
      body: [
        "To see how the rule behaves, and where it falls short of the best possible plan, take a small case built for this page. The traps form a 4×4 grid with spacing a. Rows are numbered 0 to 3 from the top and columns 0 to 3 from the left, and the target is the middle two rows, eight sites in all. That is 2N traps for N = 8, the ratio the paper uses.",
        "Suppose the first image shows eight atoms, which just meets the trigger. Row 0 is empty. In row 1, sites (1,0) and (1,1) are filled. In row 2, sites (2,0) and (2,2) are filled. Row 3 is full. So four of the eight target sites already hold an atom, which is the N/2 that the paper’s estimate expects, and the four empty targets are (1,2), (1,3), (2,1) and (2,3). The four spare atoms, the sources, are the whole of row 3.",
        "Step 1 is to list every source-to-target distance, in units of a, for type-1 straight-line moves. Step 2 is to sort them and accept the shortest move whose source and target are both still unused. The two moves of length 1, (3,1) → (2,1) and (3,3) → (2,3), are accepted first. That leaves sources (3,0) and (3,2) and targets (1,2) and (1,3). Of the four remaining options the shortest is (3,2) → (1,2) at length 2, and the only move left is (3,0) → (1,3) at length √13 ≈ 3.606.",
        "The total path is 1 + 1 + 2 + 3.606 = 7.606 spacings. The best possible assignment, found with SciPy’s linear_sum_assignment, uses the same four sources but pairs them differently: (3,0) → (2,1) at √2, (3,1) → (1,2) at √5, (3,2) → (1,3) at √5 and (3,3) → (2,3) at 1, for a total of 6.886. The greedy plan is 10.4% longer. The cause is visible: by grabbing the easy move (3,1) → (2,1) first, the rule leaves the corner atom (3,0) to make the longest trip on the board.",
      ],
      table: {
        caption: "Distances, in trap spacings, from each spare atom to each empty target in the worked example. Computed for this page with NumPy; G marks the greedy choice, O the optimal assignment.",
        headers: ["Source", "To (1,2)", "To (1,3)", "To (2,1)", "To (2,3)"],
        rows: [
          ["(3,0)", "2.828", "3.606 G", "1.414 O", "3.162"],
          ["(3,1)", "2.236 O", "2.828", "1.000 G", "2.236"],
          ["(3,2)", "2.000 G", "2.236 O", "1.414", "1.414"],
          ["(3,3)", "2.236", "2.000", "2.236", "1.000 G O"],
        ],
      },
      after: [
        "Now put in the paper’s hardware numbers, as an illustration. Take a = 4 µm, the spacing at which the supplement measured transfers, and the speed of 10 nm/µs, so that one spacing takes 0.4 ms. The greedy path of 30.4 µm takes 3.04 ms of travel and the optimal one of 27.5 µm takes 2.76 ms. If each move also has one 0.3 ms ramp up and one 0.3 ms ramp down, an assumption for this example, the four moves add 2.4 ms, giving about 5.4 ms against 5.2 ms. The empty trips of the tweezer between moves are ignored here.",
        "The lesson of the arithmetic is that, at this size, the plan barely matters for time: ramps cost almost as much as travel. What matters is the number of moves, because each succeeds with probability 0.993, so four moves all succeed with probability 0.993⁴ = 0.972. That is why the authors could live with a non-optimal rule at 50 atoms, and why the count of moves, not the distance, became the target of later algorithm work.",
      ],
    },
    {
      heading: "Scaling the example to 25 sites: 2,000 simulated loadings",
      body: [
        "One hand-picked case could mislead, so the same rule was run on 2,000 random loadings of a 7×7 grid of 49 traps with the central 5×5 as the target, close to the 2N-for-N layout of the paper’s 5×5 test. Each trap was filled with probability 0.5, loadings with fewer than 25 atoms were discarded to mimic the trigger, and the greedy plan was compared with the optimal assignment. Moves are type 1 and ignore obstacles, so this models the paper’s large-spacing mode only.",
      ],
      code: {
        caption: "Core lines of heuristic_mc.py (imports, the random generator seeded with 2016 and the print lines are omitted). Run on 30 December 2026 with Python 3.13 and NumPy 2.5.3 (SciPy 1.18.1 for the optimal assignment). Output: runs 2000, mean moves 11.08, max 19; mean path in spacings 20.57 for shortest-first and 19.59 optimal; heuristic 5.0% longer.",
        lines: [
          "sites = np.array([(r, c) for r in range(7) for c in range(7)], float)",
          "target = np.array([1 <= r <= 5 and 1 <= c <= 5 for r, c in sites])",
          "def shortest_first(src, tgt):",
          "    d = np.linalg.norm(src[:, None] - tgt[None], axis=2)",
          "    pairs = sorted((d[i, j], i, j) for i in range(len(src)) for j in range(len(tgt)))",
          "    used_s, used_t, total = set(), set(), 0.0",
          "    for dist, i, j in pairs:",
          "        if i not in used_s and j not in used_t:",
          "            used_s.add(i); used_t.add(j); total += dist",
          "    return len(used_t), total",
          "while runs < 2000:",
          "    full = rng.random(49) < 0.5",
          "    if full.sum() < 25: continue          # the paper waits until >= N atoms",
          "    runs += 1",
          "    src = sites[full & ~target]; tgt = sites[~full & target]",
          "    n, L = shortest_first(src, tgt); d = np.linalg.norm(src[:, None] - tgt[None], axis=2)",
          "    r, c = linear_sum_assignment(d); moves.append(n); h_len.append(L); opt_len.append(d[r, c].sum())",
        ],
      },
      after: [
        "Three things come out. First, the mean number of moves is 11.08, a little below the N/2 = 12.5 of the simple estimate. The reason is the trigger: a loading that is allowed to start has on average 27.3 atoms in 49 traps, not 24.5, so slightly more targets are already full. The exact expectation, 25 × (1 − 27.31/49) = 11.07, matches the simulation (both computed for this page). Second, the greedy path is only about 5% longer than the optimum on average, smaller than the 10% of the hand-picked case. Third, the worst run needed 19 moves, and at 0.993 per move that run would succeed with probability 0.993¹⁹ ≈ 0.875 even before vacuum loss.",
        "The simulation also shows what it leaves out. With type-2 moves at spacings below 5 µm, each obstacle adds a move, and the paper’s own supplement finds that the total grows roughly as N^1.4 for compact targets. That extra growth, not the path length, is what the next section turns into a size limit.",
      ],
    },
    {
      heading: "Reading 96% and 40% together, and next to the Harvard numbers",
      body: [
        "If every site after sorting were filled independently with the same probability q, a perfect 25-site array would occur with probability q²⁵. Turning the paper’s 40% around gives q = 0.40^(1/25) = 0.964, close to the reported mean of 96%. So the two headline numbers are consistent with roughly independent defects at a rate of about one site in 28; nothing in them suggests that defects cluster. That is an inference made for this page, not a claim of the paper.",
        "A second way to read the gain is in information. The paper credits Weiss and colleagues (2004) with framing such sorting as a Maxwell’s demon, and the numbers make that picture concrete. Fifty traps loaded at p = 0.5 hold 50 bits of uncertainty about which traps are full. After sorting, the 25 target sites at 96% filling hold 25 × H(0.96) ≈ 6.1 bits, where H is the binary entropy function, about 0.24 bits per site. At 98% filling the figure would be 3.5 bits. The camera image is what pays for the difference: it records the loading pattern, and the moves use that record (all values computed for this page).",
        "The Harvard paper by Endres and colleagues reports its numbers differently, which makes direct comparison tempting and slippery. They start from a loading probability of about 0.6, move every atom in the line at once by sweeping radio-frequency tones in 3 ms, and quote defect-free probabilities for chains of fixed length. The table sets the two side by side with the same arithmetic applied to each.",
      ],
      table: {
        caption: "Reported results of the two 2016 papers (authors’ values from the arXiv full texts), with per-site filling implied by assuming independent defects, computed for this page.",
        headers: ["Quantity", "Barredo et al., Paris (2D)", "Endres et al., Harvard (1D)"],
        rows: [
          ["Loading probability", "About 0.5", "About 0.6"],
          ["Traps", "Up to 100, spatial light modulator", "100, acousto-optic deflector tones"],
          ["How atoms move", "One at a time, single moving tweezer", "All together, 3 ms frequency sweep"],
          ["Rearrangement time", "About 50 ms for N ≈ 50", "50 ms whole procedure"],
          ["Defect-free result", "About 40% at N = 25", "0.75 at N = 30; 0.53 at N = 50"],
          ["Per-site filling", "96% mean (std 4%)", "0.988 in the left 40 traps"],
          ["Implied per-site q", "0.40^(1/25) = 0.964", "0.53^(1/50) = 0.987"],
          ["Random-loading chance", "0.5²⁵ ≈ 3.0 × 10⁻⁸", "0.6⁵⁰ ≈ 8.1 × 10⁻¹²"],
        ],
      },
      after: [
        "On these numbers the one-dimensional machine produced cleaner arrays, and it was faster per atom. The two-dimensional machine bought something the one-dimensional one could not: any planar geometry, including lattices such as kagome and honeycomb whose physics is the reason to build a simulator in the first place. Treat the comparison as a snapshot of two 2016 apparatuses, not as a verdict on the methods.",
      ],
    },
    {
      heading: "Why about 100 atoms was the ceiling in 2016",
      body: [
        "The authors give the limit in one picture. Each atom is lost to collisions with residual gas at a rate 1/τ_vac with τ_vac ≈ 10 s, so N atoms together lose their first member after about τ_vac/N: 0.2 s for 50 atoms and 0.1 s for 100. Meanwhile the time to sort grows with N, linearly for a checkerboard target and roughly as N^1.4 for a compact square, in their simulation. Where the two curves cross, near N ≈ 100, adding traps stops helping.",
        "The move count gives a second view of the same wall. The Paris group’s 2020 follow-up by Schymik and colleagues reports that the 2016 rule needed 444 moves for a compact 14×14 target of 196 sites, against 195 for their compression algorithm. Fitting the N^1.4 law through 444 moves at N = 196 gives a prefactor of 0.274, and the table projects it to other sizes. It then applies the 2016 transfer success of 0.993 per move. The projection is an illustration computed for this page, not a measurement.",
      ],
      table: {
        caption: "Moves and all-moves-succeed probability for compact square targets. The N^1.4 column is a fit anchored to Schymik et al.’s 444 moves at N = 196; the about-N column uses their finding that compression needs at most about N moves. Success uses 0.993 per move (Barredo et al.). Computed for this page; vacuum loss and imaging loss are not included.",
        headers: ["Target N", "Moves, 0.274·N^1.4", "All succeed", "Moves, about N", "All succeed"],
        rows: [
          ["25", "25", "0.840", "25", "0.839"],
          ["49", "64", "0.639", "49", "0.709"],
          ["100", "173", "0.297", "100", "0.495"],
          ["196", "444", "0.044", "196", "0.252"],
          ["400", "1,205", "0.0002", "400", "0.060"],
        ],
      },
      after: [
        "At 196 sites, Schymik and colleagues’ 195 moves make a perfect run about 5.75 times more likely than the 2016 rule’s 444 on transfer losses alone (0.993¹⁹⁵ ≈ 0.254 against 0.993⁴⁴⁴ ≈ 0.044). It also shows why algorithm work alone could not carry arrays to thousands of atoms: even with N moves, 400 sites at 0.993 per move succeed only 6% of the time. Later scale-ups needed repeated sorting cycles that fix the holes left by the first one, and longer vacuum lifetimes, as well as better algorithms.",
        "The light budget, by contrast, was not the binding limit. The supplement puts it at about 10 mW per trap for 2N traps, so 100 target atoms need about 2 W and 300 need about 6 W, which the authors describe as feasible.",
      ],
    },
    {
      heading: "From 50 atoms to thousands: what later work built on the cycle",
      body: [
        "The table lists results that kept the paper’s load, image and move logic and changed its parts. Each row gives the number the cited paper reports. Atom counts mean different things in different rows, from defect-free assembled sites to atoms merely trapped, so the column headed What was counted matters as much as the number.",
      ],
      table: {
        caption: "Selected results after Barredo et al. (2016), authors’ reported values from the arXiv pages listed in the references, opened 30 December 2026. Not a complete list of records.",
        headers: ["Year", "Group and paper", "What was counted", "Number"],
        rows: [
          ["2016", "Barredo et al., Paris", "Assembled 2D array, mean filling 96–98%", "About 50"],
          ["2016", "Endres et al., Harvard", "Defect-free 1D chain", "Over 50"],
          ["2017", "Bernien et al., Harvard", "Atoms in a Rydberg simulator", "Up to 51"],
          ["2018", "Barredo et al., Paris", "Atoms in assembled 3D structures", "Up to 72"],
          ["2020", "Schymik et al., Paris", "Defect-free assembled array", "Up to 209"],
          ["2021", "Ebadi et al., Harvard", "Atoms in a 2D Rydberg simulator", "64 to 256"],
          ["2024", "Pause et al., Darmstadt", "Defect-free clusters, total; mean atoms loaded", "441; 1,167"],
          ["2025", "Manetsch et al., Caltech", "Atoms trapped in about 12,000 sites", "Over 6,100"],
        ],
      },
      after: [
        "The Darmstadt result shows how the 2016 one-pass design was extended. Pause and colleagues report running up to 50 assembly cycles, with filling that plateaus after about five, and a defect-free 10×10 cluster in 97% of attempts, against 3.1% in their own earlier work. Their mean of 1,167 atoms in 3,000 sites is a loading efficiency of about 39%, below the 50% of the 2016 Paris setup; they made up the difference with a second array that feeds the first.",
        "The Caltech result attacks the vacuum wall directly. Manetsch and colleagues report a trapping lifetime of 23 minutes at room temperature, about 138 times the 10 s of the 2016 paper, imaging survival of 99.98952(1)% and hyperfine-qubit coherence of 12.6 s. With 6,100 atoms, the τ_vac/N budget is then about 0.23 s, the same order as for 50 atoms in 2016.",
      ],
    },
    {
      heading: "Readings the paper does not support",
      body: [
        "Because this paper is often cited in one line, a few claims attached to it go beyond what it shows.",
      ],
      bullets: [
        "That it built a quantum computer or a qubit register. It prepared atoms in traps and counted them; no qubit operation was performed.",
        "That arrays came out perfect. The mean filling was 96–98%, and only about 40% of 25-site runs were free of defects.",
        "That 50 atoms was a hard limit. It was the demonstrated size; the authors’ own estimate was near 100 for their vacuum and timing, with a tenfold better vacuum called realistic.",
        "That the sorting was optimal. The authors call their rule simple and non-optimal, and their own group later cut the move count for a 14×14 target from 444 to 195.",
        "That it was the first atom rearrangement. Smaller sorting experiments came earlier, including those the paper cites from 2006 and early 2016; the advance was large, arbitrary two-dimensional patterns at high filling.",
        "That it shows moves preserve quantum coherence. Heating was checked (temperature stayed near 50 µK), but no internal state was stored and read back after a move.",
      ],
    },
    {
      heading: "Open questions the paper left, and how they stood by late 2026",
      body: [
        "The outlook section of the paper names its own next steps: more atoms with filling close to one, combination with Raman sideband cooling, and repeating the procedure with spare atoms to fill remaining defects. Several of these have been answered in the papers above, and some remain partly open.",
      ],
      bullets: [
        "Repeated cycles: proposed in 2016, shown by Schymik and colleagues in 2020 (a second cycle raised a 10×10 success rate from 2% to 20%) and taken to up to 50 cycles by Pause and colleagues in 2024.",
        "Better algorithms: Schymik and colleagues found assignment-based moves 20–30% above the N/2 lower bound for scattered targets, and a compression scheme with at most about N moves for compact ones. Whether faster parallel planning removes the move count as a constraint at many thousands of atoms is still an engineering question.",
        "Vacuum lifetime: the 10 s of 2016 became 23 minutes in the Caltech array of 2025, removing much of the time pressure that set the 2016 ceiling.",
        "Third dimension: the same group assembled three-dimensional structures of up to 72 atoms in 2018.",
        "Quantum state through moves: not addressed in 2016. The 2025 Caltech paper reports 12.6 s qubit coherence in a 6,100-atom array, but each experiment that moves qubits in the middle of a computation has to show this for its own sequence.",
      ],
      after: [
        "The review by Kaufman and Ni (2021) groups rearrangement with ground-state cooling in a figure on entropy mitigation in tweezer arrays, and cites both 2016 assembly papers. That matches where this paper sits: the first general solution in two dimensions, since improved in every part.",
      ],
    },
  ],
  refs: [
    {
      title: "An atom-by-atom assembler of defect-free arbitrary 2d atomic arrays (arXiv:1607.03042)",
      url: "https://arxiv.org/abs/1607.03042",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Abstract page: title, the five authors, submission date 11 July 2016 (single version) and DOI 10.1126/science.aah3778. The full text at arxiv.org/pdf/1607.03042 was opened too and is the source of the trap, loading, transfer, timing, algorithm, 5×5 statistics and scaling figures used on this page.",
    },
    {
      title: "An atom-by-atom assembler of defect-free arbitrary two-dimensional atomic arrays (publication record)",
      url: "https://researchportal.ip-paris.fr/en/publications/an-atom-by-atom-assembler-of-defect-free-arbitrary-two-dimensiona/",
      publisher: "Institut Polytechnique de Paris research portal",
      note: "Opened 30 December 2026. Checked the published title, authors, journal (Science), volume 354, issue 6315, pages 1021–1023 and the publication date of 25 November 2016.",
    },
    {
      title: "Cold Matter Assembled Atom-by-Atom (arXiv:1607.03044)",
      url: "https://arxiv.org/abs/1607.03044",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Abstract page for the Harvard companion: authors, 11 July 2016 submission, 100 tweezers, over 50 atoms in under 400 ms. The full text at arxiv.org/pdf/1607.03044 was opened for the loading probability of about 0.6, the 3 ms sweep, the 50 ms procedure, 0.988(3) occupation and the defect-free values 0.75 at 30 and 0.53 at 50 atoms.",
    },
    {
      title: "Atom-by-atom assembly of defect-free one-dimensional cold atom arrays (publication record)",
      url: "https://par.nsf.gov/biblio/10059576",
      publisher: "NSF Public Access Repository",
      note: "Opened 30 December 2026. Checked that the Harvard paper appeared in Science volume 354, issue 6315, pages 1024–1027, the same issue as the Paris paper.",
    },
    {
      title: "In situ single-atom array synthesis by dynamic holographic optical tweezers (arXiv:1601.03833)",
      url: "https://arxiv.org/abs/1601.03833",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Checked the authors (Kim, Lee, Lee, Jo, Song, Ahn), the January 2016 submission, the rearrangement of N = 9 rubidium atoms at once with dynamic holograms, and DOI 10.1038/ncomms13317.",
    },
    {
      title: "Synthetic three-dimensional atomic structures assembled atom by atom (arXiv:1712.02727)",
      url: "https://arxiv.org/abs/1712.02727",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Checked the same five authors, December 2017 submission, DOI 10.1038/s41586-018-0450-2, and the abstract’s figure of up to 72 atoms in three-dimensional structures.",
    },
    {
      title: "Enhanced atom-by-atom assembly of arbitrary tweezers arrays (arXiv:2011.06827)",
      url: "https://arxiv.org/abs/2011.06827",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Abstract page: authors, November 2020 submission, DOI 10.1103/PhysRevA.102.063107, over 100 atoms and four algorithm variants. The full text at arxiv.org/pdf/2011.06827 was opened for 444 against 195 moves at 14×14, the N^1.4 scaling, 2% to 20% with a second cycle, 209 atoms and τ_vac ≈ 20 s.",
    },
    {
      title: "Probing many-body dynamics on a 51-atom quantum simulator (arXiv:1707.04344)",
      url: "https://arxiv.org/abs/1707.04344",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Checked the authors, July 2017 submission, DOI 10.1038/nature24622 and system sizes up to 51 qubits.",
    },
    {
      title: "Quantum Phases of Matter on a 256-Atom Programmable Quantum Simulator (arXiv:2012.12281)",
      url: "https://arxiv.org/abs/2012.12281",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Checked the authors, December 2020 submission, DOI 10.1038/s41586-021-03582-4 and two-dimensional system sizes from 64 to 256 qubits.",
    },
    {
      title: "Supercharged two-dimensional tweezer array with more than 1000 atomic qubits (arXiv:2310.09191)",
      url: "https://arxiv.org/abs/2310.09191",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Abstract page: authors, DOI 10.1364/OPTICA.513551, 3,000 sites, mean 1,167(46) atoms, defect-free clusters up to 441 qubits. The full text at arxiv.org/pdf/2310.09191 was opened for up to 50 assembly cycles, the plateau after about five, 97% against 3.1% for a 10×10 cluster and loading of about 40%.",
    },
    {
      title: "A tweezer array with 6100 highly coherent atomic qubits (arXiv:2403.12021)",
      url: "https://arxiv.org/abs/2403.12021",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Checked the authors, March 2024 submission, DOI 10.1038/s41586-025-09641-4, over 6,100 atoms in about 12,000 sites, 23-minute trapping lifetime, 99.98952(1)% imaging survival and 12.6(1) s coherence.",
    },
    {
      title: "Quantum science with optical tweezer arrays of ultracold atoms and molecules",
      url: "https://www.nature.com/articles/s41567-021-01357-2",
      publisher: "Nature Physics",
      note: "Opened 30 December 2026. Review by Kaufman and Ni, volume 17, pages 1324–1333 (2021). Checked the figure on entropy mitigation by rearrangement and ground-state cooling and that the reference list cites both 2016 assembly papers.",
    },
  ],
};
