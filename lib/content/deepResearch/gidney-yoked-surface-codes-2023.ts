import type { DeepProfile } from "../deepTypes";

export const gidneyYokedSurfaceCodes2023Deep: DeepProfile = {
  checkedOn: "December 30, 2026",
  sections: [
    {
      heading: "Four statements in the paper, each with its condition",
      body: [
        "The paper is easy to quote too broadly, because its headline factor depends on a storage format, a target error rate, a noise model and an extrapolation method. The list below states each main claim the way the authors support it. The values are the authors’ reported values, checked in the arXiv full text and in the Nature Communications version opened for this page.",
      ],
      bullets: [
        "Density: nearly 3× more logical qubits per physical qubit for 2D yoked codes in cold storage, nearly 2× for 1D yoked codes in hot storage. Condition: teraquop-regime targets of about 10⁻¹³ to 10⁻¹⁴ logical error per round, SI1000 noise at p = 10⁻³, layouts of at most 250 logical qubits, and memory only.",
        "Distance: a distance-2 outer code roughly doubles the effective distance and a distance-4 outer code roughly quadruples it. Condition: the outer decoder must receive soft information, the complementary gap, from every patch; a hard yes-or-no answer from each patch would not do this.",
        "Scaling: fitted suppression factors of about 8 (1D) and 50 (2D) per unit of patch diameter, against about 3 for a plain patch. Condition: these are single-significant-figure fits to simulations at one physical error rate, and they carry extra polynomial factors in block size and check period.",
        "Hardware: everything runs on a square grid with nearest-neighbour coupling, using lattice surgery. Condition: the yoke measurements are slow, hundreds of times d rounds for 2D blocks, so stored qubits are only accessible between long cycles.",
      ],
      after: [
        "The paper makes no claim about logical gates on yoked qubits, about magic states, or about any device. Its contribution is a memory construction and a carefully argued footprint estimate.",
      ],
    },
    {
      heading: "From a row of patches to [[n, n−2, 2]], and from a grid to distance 4",
      body: [
        "Think of each surface-code patch as a single, very good qubit. Put n of them in a row and measure two extra operators: X on every patch’s logical qubit at once, and Z on every patch’s logical qubit at once. These two checks commute when n is even, because the X product and the Z product overlap on n patches and each overlap contributes one anticommuting pair. Two independent checks remove two logical qubits, so the row stores n − 2. Any single logical X or Z flip on one patch changes one of the checks, so the outer distance is 2: a single patch failure is always noticed, though not by itself located.",
        "The 2D construction adds the same kind of checks along columns. A row check and a column check of opposite Pauli type would share exactly one patch and anticommute, so the paper permutes which patches the Z-type checks act on; in Table 1 they become bi-row and bi-column checks, and the trick works when the side length is a multiple of 4. Of the 4w checks, two are redundant, because the product of all row checks of one type equals the product of all column checks of that type. That leaves w² − (4w − 2) logical qubits. The smallest undetectable error now sits on the four corners of a rectangle, giving outer distance 4.",
        "The general r-dimensional formula in Appendix C is [[∏nᵢ, 2∏(nᵢ−1) − ∏nᵢ, 2^r]], with each side a multiple of 2^r. The table below evaluates it for the codes the paper names and a few more; all rows are computed for this page and checked against the paper’s own examples ([[24, 22, 2]], [[64, 34, 4]] and the 75%-rate sizes in Appendix C).",
      ],
      table: {
        caption: "Outer codes of yoked surface codes: parameters and rate (computed for this page from the paper’s formula)",
        headers: ["Layout", "Patches n", "Logical qubits k", "Outer distance", "Rate k/n"],
        rows: [
          ["1D row of 8", "8", "6", "2", "0.750"],
          ["1D row of 24", "24", "22", "2", "0.917"],
          ["2D, 8 × 8 (paper’s Table 1)", "64", "34", "4", "0.531"],
          ["2D, 12 × 12", "144", "98", "4", "0.681"],
          ["2D, 16 × 16", "256", "194", "4", "0.758"],
          ["3D, 24 × 24 × 24", "13,824", "10,510", "8", "0.760"],
          ["4D, side 32", "1,048,576", "798,466", "16", "0.761"],
        ],
      },
      after: [
        "The last rows show the authors’ reason for stopping at two dimensions. Reaching about 75% rate takes 8 patches in 1D and 256 in 2D, but 13,824 in 3D and over a million in 4D, and the check periods grow with the block. The paper judges three or more dimensions likely too expensive.",
      ],
    },
    {
      heading: "Worked example: one yoke, four patches and their confidence scores",
      body: [
        "The step that turns an outer distance of 2 into roughly double the inner distance is the use of soft information. Here is a small case traced by hand, with numbers chosen for this page as an illustration, not taken from the paper. Four patches share one X-type yoke. After a check period, each patch has been decoded on its own, and each decoder reports its complementary gap in decibels: 30, 12, 45 and 28 dB. A gap of g dB means the best correction with the opposite logical outcome is less likely by a factor 10^(g/10).",
        "Step 1. The yoke result comes back odd: an odd number of the four patches have suffered a logical X flip that their own decoders missed. In the usual case that number is one. Step 2. Turn each gap into odds that that patch’s decoder chose wrongly: 10^(−3.0) = 0.0010, 10^(−1.2) = 0.0631, 10^(−4.5) = 0.00003 and 10^(−2.8) = 0.0016. Step 3. Assuming exactly one patch flipped, the chance that it is patch i is its odds divided by the sum of all four, which is 0.0658. Patch 2 gets 0.0631 / 0.0658 ≈ 0.960. Step 4. The outer decoder flips patch 2’s logical value. The choice is wrong about 4% of the time, mostly when patch 4 (2.4%) or patch 1 (1.5%) was the real culprit.",
        "Why this doubles the distance: a gap of 12 dB is a patch that was close to failing, with an error chain about halfway across. For the stored data to be corrupted without anyone noticing, a second patch in the same row would also have to fail, or one patch would have to fail with a larger gap than an innocent neighbour. Either way the noise has to do roughly twice the work it needs against a lone patch. Without gaps, the outer decoder would know only that some patch failed, and an outer code of distance 2 could detect but not correct.",
      ],
      code: {
        caption: "The posterior calculation above. Run on 30 December 2026 with Python 3.13 and NumPy 2.5.3 (the listing uses only the standard library).",
        lines: [
          "gaps_db = [30, 12, 45, 28]",
          "odds = [10 ** (-g / 10) for g in gaps_db]",
          "total = sum(odds)",
          "for i, (g, o) in enumerate(zip(gaps_db, odds), start=1):",
          "    print(f\"patch {i}: gap {g} dB  P(flipped | odd parity) = {o / total:.4f}\")",
          "best = max(range(4), key=lambda i: odds[i])",
          "print(f\"flip patch {best + 1}; chance wrong = {1 - odds[best] / total:.4f}\")",
          "# output:",
          "# patch 1: gap 30 dB  P(flipped | odd parity) = 0.0152",
          "# patch 2: gap 12 dB  P(flipped | odd parity) = 0.9602",
          "# patch 3: gap 45 dB  P(flipped | odd parity) = 0.0005",
          "# patch 4: gap 28 dB  P(flipped | odd parity) = 0.0241",
          "# flip patch 2; chance wrong = 0.0398",
        ],
      },
      after: [
        "The paper does the same thing at scale: it treats each gap as a log-likelihood ratio, rescales it by 0.9 because the raw gaps were slightly overconfident in calibration, and feeds the results as edge weights to a minimum-weight perfect matching over the outer code. In 2D, a patch error is seen by both its row yoke and its column yoke, which is what lets the outer code locate errors rather than only detect them.",
      ],
    },
    {
      heading: "Why the suppression factors come out at 8 and 50, not 9 and 81",
      body: [
        "Section 5.1 of the paper argues by counting the cheapest ways to fail. A plain patch fails along one shortest error path, so its error rate scales as Θ(r·n·λ₀⁻ᵈ): linear in time r and number of patches n, exponential in d. A 1D yoked block fails along a combination of two such paths in two patches during one check period, so the rate scales as Θ(r²·n²·λ₁⁻ᵈ) with λ₁ at most λ₀². A 2D block needs four failures on the corners of a rectangle, giving Θ(r⁴·n²·λ₂⁻ᵈ) with λ₂ at most λ₀⁴.",
        "The fits in Section 5.2 put numbers on this: p_L,0 ≈ r_i·n·3⁻ᵈ/20, p_L,1 ≈ r_o·r_i²·n²·8⁻ᵈ/500 and p_L,2 ≈ r_o·r_i⁴·n²·50⁻ᵈ/200,000. With λ₀ ≈ 3, the ideal values would be 9 and 81; the fits reach 8, about 89% of 9, and 50, about 62% of 81. The paper notes in general terms that the path-counting picture can break down for higher-weight inner failures; a further possible factor, suggested here rather than by the authors, is that the soft information is not perfectly calibrated, which is why the gaps had to be rescaled by 0.9.",
        "The table divides each fit by the number of outer rounds, check rounds and patches to give the error per patch per round, the measure the paper plots in Figure 12. The block sizes are chosen for this page: a 1D row of 24 patches checked every 90d rounds (eleven blocks sharing a workspace) and the paper’s 8 × 8 2D block checked every 204d rounds.",
      ],
      table: {
        caption: "Logical error per patch per round from the paper’s fitted formulas, SI1000 at p = 10⁻³ (computed for this page; the fits are extrapolations)",
        headers: ["Patch diameter d", "Plain patch", "1D, n = 24, r_i = 90d", "2D, n = 64, r_i = 204d"],
        rows: [
          ["9", "2.5 × 10⁻⁶", "2.9 × 10⁻⁷", "1.0 × 10⁻⁹"],
          ["11", "2.8 × 10⁻⁷", "5.5 × 10⁻⁹", "7.4 × 10⁻¹³"],
          ["13", "3.1 × 10⁻⁸", "1.0 × 10⁻¹⁰", "4.9 × 10⁻¹⁶"],
          ["15", "3.5 × 10⁻⁹", "1.8 × 10⁻¹²", "3.0 × 10⁻¹⁹"],
          ["17", "3.9 × 10⁻¹⁰", "3.3 × 10⁻¹⁴", "1.7 × 10⁻²²"],
        ],
      },
      after: [
        "Read across a row and the trade is plain. At d = 9 the 2D block is already about 2,500 times better per patch-round than a plain patch, but the polynomial factors (r_i³·n with r_i in the thousands) eat much of the exponential gain; that is why the 2D advantage is modest at loose targets and grows at strict ones. A plain patch needs d = 25 to reach 5.9 × 10⁻¹⁴, which the 1D row passes near d = 17 and the 2D block between d = 11 and 13.",
      ],
    },
    {
      heading: "Measuring a yoke by lattice surgery, stretched in time",
      body: [
        "A yoke is a multi-patch Pauli product measurement. In the paper’s constructions, drawn in the ZX-calculus, the patches in a row are joined through a workspace of surface code, the joint parity is read out, and the workspace is split off again. A 1D yoke occupies 2n patch-sized areas for 8d rounds, twice the area of the row it checks. A 2D yoke uses 3w patch areas for 25d rounds, where w is the side of the square block.",
        "The time is deliberately long. Measuring a weight-n operator through a merged region creates correlated failure modes across patches, the multi-patch cousin of a hook error in which one fault on a measurement qubit spreads to several data qubits. Surface-code boundaries can be lengthened in time instead of space, so the authors stretch the yoke measurements until these correlated errors are protected to distance 2d in 1D and 4d in 2D, matching what the yoked code promises. They argue the cost is modest because the error rate grows only polynomially with the check period but falls exponentially with d, and they call the choice conservative.",
        "From the paper’s cycle formulas, a cold-storage group of m 1D blocks needs 8d·m + 2d rounds per cycle and a single 2D block of side w needs 25dw + 4d. As an illustration computed for this page at a 1 μs surface-code round, the 1D group of eleven 24-patch rows at d = 17 cycles every 1,530 rounds, about 1.5 ms, and the 8 × 8 2D block at d = 12 every 2,448 rounds, about 2.4 ms. Hot storage gives every patch a side on an access hallway; yokes run in the hallways in a 50d-round cycle that keeps them busy 40% of the time, leaving the rest for moving qubits in and out.",
      ],
    },
    {
      heading: "Recomputing a footprint with the paper’s own fits",
      body: [
        "The paper’s footprint figure is the output of a layout search. A simplified version can be done by hand and shows where the savings come from. The rules used here are simplifications chosen for this page, not the authors’ exact accounting: every patch area costs 2(d+1)² physical qubits, as in the paper; a cold-storage 1D group of m rows of n patches has one extra row of workspace; a 2D block of side w has one extra row, one extra column and a corner; the target is a logical error of 10⁻¹³ per logical qubit per round, the start of the teraquop regime; and the paper’s fits are taken at face value.",
        "Step by step for the 1D row: with m = 11 rows of n = 24 patches, the cycle is 8 × 17 × 11 + 2 × 17 = 1,530 rounds at d = 17. The fit gives a block error per round of 1,530 × 24² × 8⁻¹⁷ / 500, and dividing by the 22 logical qubits per row gives 3.6 × 10⁻¹⁴, under target. At d = 15 it would be 2.0 × 10⁻¹², over target. The layout has 12 × 24 = 288 patches of 2 × 18² = 648 qubits, 186,624 physical qubits for 242 logical qubits, or 771 each.",
      ],
      table: {
        caption: "Simplified cold-storage footprints at a target of 10⁻¹³ logical error per logical qubit per round (computed for this page from the paper’s fits; illustrations, not the paper’s figures)",
        headers: ["Layout", "d", "Check period", "Error per logical qubit-round", "Physical qubits per logical qubit", "Gain over plain"],
        rows: [
          ["Plain patches", "25", "none", "5.9 × 10⁻¹⁴", "1,352", "1.00×"],
          ["1D: 11 rows of 24, shared workspace row", "17", "1,530 rounds (90d)", "3.6 × 10⁻¹⁴", "771", "1.75×"],
          ["2D: [[64, 34, 4]] block plus workspace", "12", "2,448 rounds (204d)", "3.6 × 10⁻¹⁴", "805", "1.68×"],
          ["2D: [[256, 194, 4]] block plus workspace", "13", "5,252 rounds (404d)", "2.0 × 10⁻¹⁴", "584", "2.32×"],
        ],
      },
      after: [
        "Three lessons come out of the table. First, a plain sweep with these simple rules already lands between 1.7× and 2.3×, the same order as the paper’s nearly 2× and nearly 3×. Second, the 2D gain needs large blocks: the [[64, 34, 4]] block wastes almost half its patches on checks and does no better than 1D here. Third, the best 2D row uses a check period of 404d rounds, about twice the longest period the paper’s phenomenological simulations covered (up to about 200d), so it leans hardest on extrapolation. A brute-force sweep over d, n and m with the same rules gives 1.41× (1D) and 1.51× (2D) at 10⁻⁹ and 1.89× and 2.36× at 10⁻¹⁵, so the gain rises as the target tightens, as the authors report. The paper’s own search uses its exact workspace layouts and reaches the higher figures.",
      ],
    },
    {
      heading: "Where yoked codes sit among dense quantum memories",
      body: [
        "Yoked surface codes are one of several 2023–2026 proposals to store more logical qubits per physical qubit. They differ in what hardware they ask for and in how their numbers were obtained. The table lists the ones opened for this page, with each group’s own reported figure; the figures use different noise models and targets, so they are not a ranking.",
      ],
      table: {
        caption: "Dense-memory proposals and their reported figures (as stated on the pages opened for this summary)",
        headers: ["Work (year)", "Idea", "Connectivity", "Reported figure", "Noise assumption"],
        rows: [
          ["Pattison, Krishna, Preskill (2023; Quantum 2025)", "Hierarchical code: qLDPC outer code over surface codes", "2D nearest-neighbour, bilayer architecture", "K = Ω(N/log(N)²); beats an all-surface-code baseline under conservative assumptions", "Conservative assumptions (no rate in the abstract)"],
          ["Bravyi and colleagues, IBM (2023; Nature 2024)", "Bivariate bicycle qLDPC code", "Degree 6, two planar layers", "12 logical qubits in 288 physical; nearly 3,000 for surface codes (authors’ estimate)", "Circuit noise at 0.1%"],
          ["Gidney, Newman, Brooks, Jones (2023; Nat. Commun. 2025)", "Row and column yokes over surface-code patches", "Square grid, nearest neighbour", "Nearly 3× (2D cold) and 2× (1D hot) in the teraquop regime", "SI1000 at 10⁻³"],
          ["Low and colleagues, Google Quantum AI (2026)", "Densely packed, yoked twist defects", "Hex grid, nearest neighbour", "Encoding rate up to 4.5× a rotated surface-code patch", "Uniform depolarizing at 10⁻³"],
          ["Hirai and Suzuki, RIKEN and Keio (2026)", "Several levels of distance-2 outer codes", "Nearest-neighbour lattice surgery, movable workspaces", "About 4 to 4.5× denser than plain surface codes", "SI1000"],
        ],
      },
      after: [
        "The IBM comparison is the one most often made. Its abstract’s own numbers work out to 288 / 12 = 24 physical qubits per logical qubit against about 3,000 / 12 = 250 for surface codes, a much larger factor than yoking gives, but with wiring a planar chip lacks. The yoked paper says as much: its savings are likely less dramatic than long-range LDPC codes, but they need no extra connectivity. Hirai and Suzuki also state, in their full text, that their three-level code is about 1.3 to 1.5 times denser than the one-level yoked code.",
      ],
    },
    {
      heading: "What the paper is often taken to say, and what it says",
      body: [
        "Because the paper fed directly into a headline RSA-2048 estimate, a few compressed versions of it circulate. Each is checked here against the text.",
      ],
      bullets: [
        "“Yoked codes make quantum computers three times smaller.” The factor applies to idle storage in cold-storage 2D layouts at teraquop targets. Gates, routing and magic-state production still use ordinary patches. In Gidney’s 2025 RSA estimate yoking is one of three changes, alongside approximate residue arithmetic and magic state cultivation.",
        "“Yoked codes are an LDPC code.” The outer checks act on every patch in a row or column, so the outer code is a high-density parity check code; the paper uses exactly that phrase. The low-density structure lives inside each patch.",
        "“The savings were demonstrated.” They were estimated. The authors simulated small cases in full, used gap sampling and extrapolation for the rest, and call for full-scale simulations to verify them.",
        "“The outer code corrects errors by itself.” A distance-2 outer code can only detect a single patch failure. Correction comes from combining that detection with each patch decoder’s complementary gap.",
        "“Any error rate works.” All numbers are at p = 10⁻³. The published version adds a uniform depolarizing comparison, giving about 350 rather than 500 physical qubits per logical qubit for a trillion logical-qubit-rounds, which shows how much the noise model alone moves the answer.",
      ],
    },
    {
      heading: "Open questions after the paper",
      body: [
        "The authors list most of the open problems themselves. How should a computation move qubits between hot and cold storage, and how do yoked memories fit into a full fault-tolerant algorithm? Would richer outer codes, single Y-type yokes or joint X and Z decoding lower the overhead further? Can simulation tools, perhaps based on the ZX-calculus, reach full-scale yoked circuits instead of extrapolating from 10d-round gap samples? The later multi-level and twist-defect papers answer parts of the second question with more aggressive designs, still in simulation.",
        "The experimental side is further off. Google Quantum AI reported in 2024 a distance-7 surface-code memory on 101 qubits with 0.143% error per cycle and an error suppression factor of 2.14 per step of two in distance, 2.4 times better than its best physical qubit. Le Régent’s 2025 review of experiments across ion, superconducting, neutral-atom, NV-centre and semiconductor platforms tracks code sizes of that order and concludes that scalable fault tolerance is still a challenge. A first test of the yoked idea would need several logical patches with complementary gaps reported and a lattice-surgery parity measurement between them, which no page opened for this summary describes.",
        "One more question is how sensitive the gain is to the physical error rate. The fits use λ₀ ≈ 3 at p = 10⁻³; with a smaller λ₀ the ideal yoked factors λ₀² and λ₀⁴ shrink too, and the polynomial penalties weigh more. The paper gives one operating point, so readers should not carry its factor to other hardware without redoing the estimate.",
      ],
    },
  ],
  refs: [
    {
      title: "Yoked surface codes (arXiv:2312.04522)",
      url: "https://arxiv.org/abs/2312.04522",
      publisher: "arXiv; C. Gidney, M. Newman, P. Brooks, C. Jones, 7 December 2023",
      note: "Opened 30 December 2026. Abstract page: checked the title, the four authors, the single version dated 7 December 2023, and the abstract’s claims of nearly tripling logical qubits per physical qubit in the teraquop regime, row and optional column yokes measured by lattice surgery, square-grid nearest-neighbour connectivity and a 10⁻³ physical error rate.",
    },
    {
      title: "Yoked surface codes (full text, arXiv:2312.04522v1)",
      url: "https://arxiv.org/pdf/2312.04522",
      publisher: "arXiv PDF; Google Quantum AI, 2023",
      note: "Opened 30 December 2026. Full text: checked the affiliations, the [[n, n−2, 2]] and [[64, 34, 4]] outer codes, the general r-dimensional formula, yoke costs of 2n patches for 8d rounds (1D) and 3w patches for 25d rounds (2D), the cycle formulas, the 50d hot-storage cycle at 40% hallway use, complementary gaps rescaled by 0.9, SI1000 rates, 10⁹-shot gap sampling, suppression factors near 3, 8 and 50, the 2(d+1)² patch size, the 250-qubit search cap, Appendix C sizes and the listed limitations.",
    },
    {
      title: "Yoked surface codes (Nature Communications version, PMC12078507)",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12078507/",
      publisher: "Nature Communications via PubMed Central, published 14 May 2025",
      note: "Opened 30 December 2026. Full text: checked the DOI 10.1038/s41467-025-59714-1, the published abstract (upwards of a thousand qubits per logical qubit; as few as one third with yoking), the fitted equations p_L,0, p_L,1 and p_L,2 with constants 1/20, 1/500 and 1/200,000, the teraquop range 10⁻¹³ to 10⁻¹⁴ per round, the 350 versus 500 qubits passage comparing noise models, and the closing list of open items.",
    },
    {
      title: "Yoked surface code (Error Correction Zoo entry)",
      url: "https://errorcorrectionzoo.org/c/yoked_surface",
      publisher: "Error Correction Zoo, ed. V. V. Albert and colleagues",
      note: "Opened 30 December 2026. Checked the description as a concatenation of a multi-dimensional parity check code with rotated surface codes, the roughly doubled and quadrupled distance, the links to Poulin’s 2006 decoder and to the 2026 dense twist-defect code, and the page history (created 8 December 2023, edited 8 June 2026).",
    },
    {
      title: "Efficient soft-output decoders for the surface code (arXiv:2405.07433)",
      url: "https://www.arxiv.org/abs/2405.07433",
      publisher: "arXiv; N. Meister, C. A. Pattison, J. Preskill, May 2024",
      note: "Opened 30 December 2026. Abstract page: checked the authors, the 13 May 2024 submission and 1 June 2024 revision, and that soft-output decoders derived from matching and union-find estimate the logical failure probability and can improve hierarchical codes with a surface-code inner code.",
    },
    {
      title: "Multi-Yoked Surface Codes (arXiv:2610.04613)",
      url: "https://arxiv.org/pdf/2610.04613",
      publisher: "arXiv; Y. Hirai and Y. Suzuki, Keio University and RIKEN, October 2026",
      note: "Opened 30 December 2026. Full text: checked the [[256, 166, 8]] three-level outer code, the SI1000 evaluation with surface-code soft information, the claims of about 4 to 4.5× density over plain surface codes and 1.3 to 1.5× over one-level yoked codes, the 2 to 3× figure given for the original construction, and the citation of the yoked paper as Nature Communications 16, 4498 (2025).",
    },
    {
      title: "How to factor 2048 bit RSA integers with less than a million noisy qubits (arXiv:2505.15917)",
      url: "https://arxiv.org/abs/2505.15917",
      publisher: "arXiv; C. Gidney, May 2025",
      note: "Opened 30 December 2026. Abstract page: checked the 21 May 2025 date, fewer than a million noisy qubits and under a week at 0.1% gate error with 1 μs cycles and 10 μs reaction time, and that storing idle logical qubits with yoked surface codes is named as one of the savings.",
    },
    {
      title: "High-threshold and low-overhead fault-tolerant quantum memory (arXiv:2308.07915)",
      url: "https://arxiv.org/abs/2308.07915",
      publisher: "arXiv; S. Bravyi, A. W. Cross, J. M. Gambetta, D. Maslov, P. Rall, T. J. Yoder (IBM), 2023–2024",
      note: "Opened 30 December 2026. Abstract page: checked the 0.8% threshold, 12 logical qubits in 288 physical qubits for nearly a million cycles at 0.1% error, the authors’ estimate of nearly 3,000 qubits for surface codes, the degree-6 connectivity on two planar subgraphs, and the DOI 10.1038/s41586-024-07107-7.",
    },
    {
      title: "Quantum error correction below the surface code threshold (arXiv:2408.13687)",
      url: "https://arxiv.org/abs/2408.13687",
      publisher: "arXiv; Google Quantum AI and collaborators, August 2024",
      note: "Opened 30 December 2026. Abstract page: checked the distance-7 code on 101 qubits, 0.143% error per cycle, suppression factor 2.14 per distance step of two, 1.1 μs cycle, lifetime 2.4 times the best physical qubit, and the DOI 10.1038/s41586-024-08449-y.",
    },
    {
      title: "Hierarchical memories: Simulating quantum LDPC codes with local gates (arXiv:2303.04798)",
      url: "https://arxiv.org/abs/2303.04798",
      publisher: "arXiv; C. A. Pattison, A. Krishna, J. Preskill, 2023 (Quantum, 2025)",
      note: "Opened 30 December 2026. Abstract page: checked the 8 March 2023 submission, the DOI 10.22331/q-2025-05-05-1728, the K = Ω(N/log(N)²) scaling, the concatenation of a constant-rate qLDPC code with a surface code, nearest-neighbour 2D gates and the bilayer architecture.",
    },
    {
      title: "A Denser Planar Surface Code (arXiv:2605.30455)",
      url: "https://arxiv.org/abs/2605.30455",
      publisher: "arXiv; G. H. Low, W. J. Huggins, D. W. Berry and colleagues, Google Quantum AI, May 2026",
      note: "Opened 30 December 2026. Abstract page: checked the 28 May 2026 submission, densely packed yoked twist defects on a hex grid, an encoding rate up to 4.5× a rotated surface-code patch under 10⁻³ uniform depolarizing noise, and the FeMoco estimate of about 89k noisy qubits in under a month.",
    },
    {
      title: "Awesome Quantum Computing Experiments: Benchmarking Experimental Progress Towards Fault-Tolerant Quantum Computation (arXiv:2507.03678)",
      url: "https://web3.arxiv.org/abs/2507.03678",
      publisher: "arXiv; François-Marie Le Régent, July 2025",
      note: "Opened 30 December 2026. Abstract page: checked that this 2025 review benchmarks physical metrics and realized [[n, k, d]] codes across trapped ions, superconducting circuits, neutral atoms, NV centres and semiconductors, and concludes that scalable fault tolerance remains a challenge.",
    },
  ],
};
