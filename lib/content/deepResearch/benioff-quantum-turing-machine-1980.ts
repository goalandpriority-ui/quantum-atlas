import type { DeepProfile } from "../deepTypes";

export const benioffQuantumTuringMachine1980Deep: DeepProfile = {
  checkedOn: "December 29, 2026",
  sections: [
    {
      heading: "The 1980 claim, clause by clause",
      body: [
        "The abstract of the 1980 paper is short, and almost every phrase in it carries a technical commitment. Benioff reproduced it on a slide for Argonne’s 2016 quantum computing workshop, which is the source used here, since the publisher’s page could not be opened for this review. Reading it one clause at a time is the quickest way to see what was proved and what was left for later papers.",
        "The table lists each clause in our own words, what it means in plain language, and what it does not say. The third column matters most, because several popular retellings of the paper credit it with things that belong to Feynman, Deutsch or Benioff’s own later work.",
      ],
      table: {
        caption: "The abstract of Benioff (1980), as reproduced on his 2016 workshop slides, read clause by clause",
        headers: ["Clause (paraphrased)", "Plain meaning", "What it does not claim"],
        rows: [
          ["A microscopic quantum mechanical model of computers, represented as Turing machines, is constructed", "Every part of the computer, including the tape, is a quantum system", "That the computer uses superposition or interference to compute"],
          ["For each number N and Turing machine Q there is a Hamiltonian and a class of initial states", "The model is tailored to one machine and one run length", "That one fixed Hamiltonian runs every program, or runs until the machine halts"],
          ["Ψ(t) = exp(−iHt)Ψ(0) describes the configuration after step 1, 2, … N at times t3, t6, … t3N", "Ordinary Schrödinger evolution delivers the right configurations at known times", "What the state looks like between those times"],
          ["Parameters can be adjusted so that, for an arbitrary interval around each of those times, the machine part of Ψ(t) is stationary", "The tape and head can be made to hold still after each step", "That this is free of cost, or that it holds with noise or imperfections"],
        ],
      },
      after: [
        "Two keywords from the Santa Fe Institute record fill in the picture: “closed conservative system”, meaning no outside agent drives the steps and the total energy is constant, and “quantum spin lattices”, meaning the parts are modelled as spins arranged on a lattice. A third keyword, “Coleman model approximation”, points to the technical device used in the analysis; without the full text we do not describe it.",
      ],
    },
    {
      heading: "Why a system of constant energy looked unable to compute",
      body: [
        "The paper states, in a passage that Preskill’s 2021 essay quotes, a concession: that it might be impossible even in principle to build a quantum mechanical Hamiltonian model of computation, because such a model evolves as an isolated system with constant total energy. The worry is easy to state with a picture. An ordinary computer is driven: a power supply pushes it from one step to the next, and the energy it uses is turned into heat. An isolated quantum system has nothing pushing it and nowhere to put heat. It is not obvious that it can be made to do anything as directed as running a program, and it is not obvious that it would ever stop in a definite final configuration.",
        "The worry was part of a live argument. Benioff’s 2016 slides list papers from the early 1980s that took the opposite side, arguing for an essential energy cost of computing or of transmitting information: Bekenstein (1981), Mundici (1981) and Bremermann (1982). The same slides list replies: David Deutsch’s 1982 Physical Review Letters paper, whose abstract states that the laws of physics impose no fundamental bound on the rate at which information can be processed, and Landauer’s 1982 analysis of uncertainty and dissipation in computers. As late as 1984, the slides note, Porod and colleagues argued in Physical Review Letters that dissipation is an integral part of computation.",
        "Bennett’s 1982 review gives the frame that most readers then used. It sorts reversible computers into kinds, including ballistic computers, whose parts move along a trajectory that mirrors the computation without friction. Benioff’s model is a quantum ballistic computer in this sense. Bennett identified wave packet spreading as a new internal instability for such machines, and credited a Benioff paper, then forthcoming, with a way to prevent it using a periodically varying Hamiltonian, though not, apparently, any reasonably simple time-independent one.",
        "Against that background the 1980 result is modest in form and important in content. It does not say that quantum computers are fast, or even practical. It says that the constant-energy objection is not a proof of impossibility: a suitable Hamiltonian exists for any chosen computation.",
      ],
    },
    {
      heading: "Worked example: one step of a two-cell machine as a permutation",
      body: [
        "To see the central idea with real numbers, take the smallest machine that still has a tape, a head and a rule. This is an illustration built for this page, not Benioff’s own construction. The tape is a ring of 2 cells, each holding 0 or 1. The head sits on cell 0 or cell 1. The machine has a single internal state and one rule: flip the cell under the head, then move one cell to the right, wrapping round the ring.",
        "A configuration is the head position plus the two cell values, written (head, cell0 cell1). There are 2 × 2 × 2 = 8 configurations. Starting from (0, 00), the head flips cell 0 and moves to cell 1, giving (1, 10). It then flips cell 1 and moves back to cell 0, giving (0, 11). The next two steps give (1, 01) and then (0, 00) again. After 4 steps the machine is back where it started. The other 4 configurations form a second cycle of the same length, starting from (0, 10).",
      ],
      table: {
        caption: "The toy machine’s two cycles, computed for this page with check.py",
        headers: ["Step", "Cycle A: (head, cells)", "Cycle B: (head, cells)"],
        rows: [
          ["0", "(0, 00)", "(0, 10)"],
          ["1", "(1, 10)", "(1, 00)"],
          ["2", "(0, 11)", "(0, 01)"],
          ["3", "(1, 01)", "(1, 11)"],
          ["4", "(0, 00), back to start", "(0, 10), back to start"],
        ],
      },
      after: [
        "Because every configuration has exactly one successor and exactly one predecessor, the step is a permutation of the 8 configurations. Written as a matrix T acting on basis states, one per configuration, T has a single 1 in each row and each column and zeros elsewhere. Such a matrix is unitary: the check gives TᵀT = I exactly, and T⁴ = I, while T² ≠ I. Its 8 eigenvalues are the fourth roots of unity, 1, i, −1 and −i, each appearing twice, once per cycle.",
        "This is where reversibility enters. If the rule had been “write 0 and move right”, two different configurations would lead to the same successor, two columns of the matrix would be identical, which no unitary matrix allows, and no closed quantum system could carry out that step. Bennett’s 1973 construction, which keeps a history of each step, is what makes every Turing machine computation fit this form; Benioff’s 2016 slides say the 1980 model kept exactly such a history tape.",
      ],
    },
    {
      heading: "Two ways to make the step happen by itself",
      body: [
        "A unitary matrix is not yet a physical process. Benioff’s problem was to find an energy operator, a Hamiltonian H, whose own evolution exp(−iHt) produces the steps without outside help. There are two natural ways to do this for the toy machine, and comparing them shows the design choice that separated Benioff and Feynman from Deutsch.",
        "The first way is to find H with exp(−iH) = T exactly, so that one unit of time is one step. Since T is unitary, such an H always exists: take the logarithm of T, which our check computes with SciPy. The result is Hermitian and reproduces T to machine precision. But it is not local. In the column for (0, 00) it has nonzero entries coupling (0, 00) to all three other configurations in its cycle, including (0, 11), which is two steps away and differs in both tape cells. In total 32 of its 64 entries are nonzero: each 4-configuration cycle is a completely filled 4 × 4 block. A physical interaction that changes two separated cells at once is not what a machine built from parts touching their neighbours provides. Benioff’s 1998 review makes the general version of this objection to Deutsch’s fixed-time unitary step: there is no local Hamiltonian H with T = exp(−iHt) for finite t.",
        "The second way is Feynman’s. Add a clock, a chain of N + 1 positions labelled 0 to N, and let each hop of the clock from j to j + 1 apply one step T to the machine, with the reverse hop applying T†. The Hamiltonian is H = −Σ (|j+1⟩⟨j| ⊗ T + |j⟩⟨j+1| ⊗ T†), summed over j from 0 to N − 1. Each term changes the clock by one position and the machine by one step, which here means one cell and the head. For N = 4 the matrix is 40 × 40 and has only 64 nonzero entries out of 1,600.",
      ],
      code: {
        caption: "Run on 29 December 2026 with Python 3.13 and NumPy 2.5.3 (SciPy 1.18.1). Output: unitary: True | T^4 = I: True; exp(-iH1) = T: True | nonzeros in H1: 32; nonzeros in H2: 64 of 1600; t=1.0: P(clock=0..4) = [0.333 0.498 0.15  0.018 0.001]; t=2.0: P(clock=0..4) = [0.001 0.132 0.422 0.298 0.147]; t=3.38: P(clock=0..4) = [0.    0.057 0.001 0.    0.942]",
        lines: [
          "import numpy as np",
          "from scipy.linalg import expm, logm",
          "cfg = [(h, a, b) for h in (0, 1) for a in (0, 1) for b in (0, 1)]",
          "def step(c):                      # flip the cell under the head, move right on a 2-cell ring",
          "    h, *t = c; t[h] ^= 1",
          "    return ((h + 1) % 2, *t)",
          "T = np.zeros((8, 8))",
          "for i, c in enumerate(cfg):",
          "    T[cfg.index(step(c)), i] = 1",
          "print('unitary:', np.allclose(T.T @ T, np.eye(8)), '| T^4 = I:', np.allclose(np.linalg.matrix_power(T, 4), np.eye(8)))",
          "H1 = 1j * logm(T)                 # exact generator: exp(-i H1) = T",
          "print('exp(-iH1) = T:', np.allclose(expm(-1j * H1), T), '| nonzeros in H1:', np.sum(abs(H1) > 1e-9))",
          "N = 4; S = np.eye(N + 1, k=-1)    # clock |j> -> |j+1>",
          "H2 = -(np.kron(S, T) + np.kron(S.T, T.T))   # Feynman-style clock Hamiltonian",
          "print('nonzeros in H2:', np.count_nonzero(H2), 'of', H2.size)",
          "psi0 = np.zeros(40); psi0[cfg.index((0, 0, 0))] = 1",
          "for t in (1.0, 2.0, 3.38):",
          "    p = np.abs(expm(-1j * H2 * t) @ psi0) ** 2",
          "    print(f't={t}: P(clock=0..4) =', np.round(p.reshape(5, 8).sum(1), 3))",
        ],
      },
      after: [
        "Neither Hamiltonian is the one in Benioff’s 1980 paper, which we could not read. They are the two standard answers to the problem the paper posed, and they bracket it: the first is exact but nonlocal, the second is local but, as the next section shows, does not deliver the answer at a sharp time.",
      ],
    },
    {
      heading: "Spreading along the clock, and what stationarity buys",
      body: [
        "Start the clock model in clock position 0 with the machine in (0, 00) and let it evolve. The clock behaves like a particle hopping along a line of 5 sites, and the machine register simply follows it: whenever the clock is at position j, the machine is in the configuration reached after j steps. Our check confirms that when the clock is found at position 4, the machine is in (0, 00), the correct result of 4 steps, with all the weight there.",
        "The catch is that the clock does not move as a single point. At time t = 2 (in units where the hopping strength is 1) its probability is spread over positions 1 to 4: 0.132, 0.422, 0.298 and 0.147, with 0.001 left at position 0. The computation is in a superposition of having done 1, 2, 3 and 4 steps. The chance of finding it finished first peaks at t ≈ 3.38, at 0.942. A longer chain is worse, because a wave on a line spreads as it travels.",
      ],
      table: {
        caption: "Probability of finding Feynman’s clock at its final site at the first peak, for a chain of k steps with hopping strength 1, computed for this page from the exact eigenvectors, next to the fits reported by Costales, Gunning and Dorlas (2025)",
        headers: ["Steps k", "Peak time (units of ħ/hopping)", "Peak probability, this page", "P × k^(2/3), this page", "5.14 k^(−2/3), their analytic value", "6.76 k^(−2/3), their numerical fit"],
        rows: [
          ["4", "3.38", "0.942", "2.38", "2.04 (above 1: the formula is meant for large k)", "2.68"],
          ["10", "6.66", "0.781", "3.63", "1.11", "1.46"],
          ["100", "52.76", "0.286", "6.15", "0.239", "0.314"],
          ["1,000", "504.98", "0.0703", "7.03", "0.0514", "0.0676"],
          ["10,000", "5,009.69", "0.0156", "7.23", "0.0111", "0.0146"],
        ],
      },
      after: [
        "The computed values fall as k^(−2/3), as Costales and colleagues find, and the constant P × k^(2/3) climbs towards about 7.2 at large k; their analytic estimate of 5.14 comes from an approximation they say should improve with k, and their numerical fit of 6.76 lies between. With a 7% chance of success at k = 1,000, getting the answer with 99% confidence takes 64 independent runs, computed as the smallest n with (1 − 0.0703)ⁿ ≤ 0.01.",
        "This is the problem Benioff’s stationarity clause addresses. His abstract claims that the machine part of the state can be held stationary over an arbitrary interval around each step-completion time, so the configuration can be read cleanly rather than smeared across neighbouring steps. Bennett’s review suggests why that was hard to get from a simple time-independent Hamiltonian. The free clock above has no such property, which is why later analyses of Feynman’s construction, such as that of Costales and colleagues, rely on repeating the run, or on modified clocks, to raise the chance of catching the answer.",
      ],
    },
    {
      heading: "How the paper was answered, 1981 to 1998",
      body: [
        "The 1980 paper was read quickly and answered in print within five years. The table collects the responses we could check, with the dates shown on the pages we opened.",
      ],
      table: {
        caption: "Responses to Benioff’s quantum Hamiltonian models in the sources opened for this page",
        headers: ["Year", "Who and where", "What they said about Benioff’s models"],
        rows: [
          ["1981 (received 8 May)", "Bennett, Int. J. Theor. Phys. 21 (1982)", "A forthcoming Benioff paper shows wave packet spreading can be prevented by a periodically varying Hamiltonian, not apparently by a simple time-independent one"],
          ["1981–1982", "Landauer, as recorded on Benioff’s 2016 slides", "Saving a history tape “delays the inevitable”; Landauer encouraged Benioff to publish in Physical Review Letters to make quantum computers more visible"],
          ["1984 (received 13 July)", "Deutsch, Proc. R. Soc. A 400 (1985)", "The model is effectively classical: no quantum property is detectable after each step, and a Turing machine can simulate it; equivalent to Bennett’s machines but using quantum dynamics"],
          ["1985 (February)", "Feynman, Optics News", "No reference to Benioff among 5 references; gives the cursor Hamiltonian that later work adopted"],
          ["1997 (arXiv, 28 August)", "Benioff, “Models of quantum Turing machines”", "Uses Feynman’s H = K(2 − T − T†); argues that no local H gives Deutsch’s fixed-time unitary step"],
          ["2021", "Preskill, “Quantum computing 40 years later”", "Benioff mainly asked whether a quantum computer can run without dissipation, not about complexity"],
        ],
      },
      after: [
        "Benioff’s own sequence ran in parallel. His 2016 slides place the 1980 paper first, followed by the 1982 history-erasing model in the International Journal of Theoretical Physics and the 1982 Physical Review Letters paper. The Physical Review Letters abstract describes Turing machine models on a finite lattice of spin-½ systems that dissipate no energy and operate near the quantum limit set by the time-energy uncertainty principle. Its affiliation line reads Division of Environmental Impact Studies, Argonne National Laboratory.",
      ],
    },
    {
      heading: "Feynman’s speed estimate, checked",
      body: [
        "Feynman’s 1985 article puts a number on how fast a ballistic quantum computer could step. With interaction terms of about 0.1 eV, it estimates roughly 6 × 10⁻¹⁵ s per step and compares this with the transistors of the day. The figure is simply the natural time unit of the hopping: ħ divided by the coupling energy. With ħ = 6.582 × 10⁻¹⁶ eV·s, ħ / 0.1 eV = 6.58 × 10⁻¹⁵ s, which matches.",
        "Combining this with the clock table above gives a feel for the timescales, as an illustration only. If each hop has strength 0.1 eV, the 4-step toy machine reaches its best chance of being finished after 3.38 time units, or 3.38 × 6.58 × 10⁻¹⁵ ≈ 2.2 × 10⁻¹⁴ s. A 1,000-step computation peaks after about 505 units, or 3.3 × 10⁻¹² s, because the front of the wave moves about 2 sites per time unit. Speed is not the obstacle; holding a coherent wave together over many steps is.",
        "Feynman himself flagged the weakness. The article says such a computer seems very delicate and that imperfections may produce considerable havoc: irregular couplings or thermal vibrations scatter the cursor, which then moves diffusively, and a driving force is needed, at a cost in energy. Benioff’s 1980 model, as an idealised closed system, does not address imperfections at all.",
      ],
    },
    {
      heading: "What the 1980 paper is often credited with, and what it did",
      body: [
        "Short histories of quantum computing compress the early 1980s into one sentence, and several claims attached to this paper do not survive a look at the sources.",
      ],
      bullets: [
        "Claimed: Benioff proposed a computer that uses superposition to compute faster. In the sources: the model reproduces an ordinary Turing machine’s steps; Deutsch in 1985 judged it effectively classical.",
        "Claimed: the paper introduced the quantum Turing machine as complexity theory uses it. In the sources: Deutsch’s 1985 definition, a unitary step of fixed duration on a universal machine, is the one later complexity theory built on; Benioff’s 1998 review argues against that definition’s locality.",
        "Claimed: Feynman’s 1985 computer built on Benioff. In the sources: the Optics News version cites Bennett, Fredkin, Toffoli and Priese, not Benioff; the influence ran the other way, with Benioff adopting Feynman’s prescription in the 1990s.",
        "Claimed: the 1980 model already erased its history. In the sources: Benioff’s 2016 slides say the first paper created and saved a history tape; erasure came in the 1982 International Journal of Theoretical Physics paper.",
        "Claimed: the paper showed a quantum computer could be built. In the sources: it is an existence proof for a Hamiltonian model, with no device proposal and no treatment of noise.",
      ],
    },
    {
      heading: "What has and has not been shown since",
      body: [
        "Shown: a closed quantum system can, in principle, carry out any Turing machine computation, step by step, without dissipating energy. Benioff’s 1980 and 1982 papers established this, and Feynman’s construction gave a simple local Hamiltonian that does it with one clock and one gate per hop. Shown also, by Deutsch, that quantum dynamics can do more than imitate classical steps, through interference.",
        "Shown, with numbers: Hamiltonian computation of Feynman’s kind delivers its answer only with a probability that shrinks as the computation grows. Costales, Gunning and Dorlas analyse the clock directly, find a success probability that falls about as k^(−2/3), and estimate a total running time of order k^(5/3) once repetitions are included, which they compare favourably with the order k⁴ of adiabatic implementations. Our own computation above reproduces the k^(−2/3) scaling.",
        "Not shown: that a computer of Benioff’s or Feynman’s continuous-time kind is a practical design. Today’s quantum processors use gates applied by external control pulses, which is closer to Deutsch’s fixed-time step than to a free-running Hamiltonian. We found no experiment that implements Benioff’s 1980 construction itself, and this page reports none.",
        "Open: how to keep a free-running Hamiltonian computation on schedule without outside timing. This is the question Bennett raised about wave packet spreading, which Benioff’s stationarity clause addressed for his own model, and which later clock designs keep revisiting. Benioff’s 1998 review notes a related open point, that no general procedure is known for deciding whether a step operator generates distinct paths in some basis other than the computation basis.",
      ],
    },
  ],
  refs: [
    {
      title: "The computer as a physical system: A microscopic quantum mechanical Hamiltonian model of computers as represented by Turing machines (bibliography record)",
      url: "https://centre.santafe.edu/thermocomp/The_computer_as_a_physical_system:_A_microscopic_quantum_mechanical_Hamiltonian_model_of_computers_as_represented_by_Turing_machines",
      publisher: "Santa Fe Institute, Thermodynamics of Computation bibliography",
      note: "Opened 29 December 2026. Record of the paper itself: confirmed title, sole author Paul Benioff, Journal of Statistical Physics 22(5), 563–591, 1980, DOI 10.1007/BF01011339, the six author-supplied keywords (including closed conservative system, quantum spin lattices and Coleman model approximation) and the citation count of 809 shown on the page. No abstract on the page. The publisher’s page at link.springer.com could not be fetched from this environment.",
    },
    {
      title: "OpenAlex work record for DOI 10.1007/BF01011339",
      url: "https://api.openalex.org/works/https://doi.org/10.1007/BF01011339",
      publisher: "OpenAlex",
      note: "Opened 29 December 2026. Checked publication date 1980-05-01 (month precision), volume 22, issue 5, pages 563–591, the raw affiliation string Centre de Physique Théorique, Section II, CNRS, Marseilles, France, and a cited-by count of 1,847. The record holds no abstract.",
    },
    {
      title: "Quantum computing, the early days (workshop slides)",
      url: "https://www.phy.anl.gov/theory/workshops/qc2016/talks/qc2016_benioff.pdf",
      publisher: "Paul Benioff, Argonne National Laboratory quantum computing workshop, 2016",
      note: "Opened 29 December 2026. Read the slide reproducing the 1980 abstract (Hamiltonian for each N and Q, evolution exp(−iHt), step completions at t3, t6, … t3N, stationarity of the machine part over an interval Δ), the motivation slides, the note that the first paper saved a history tape, Landauer’s comment, and the slides listing the 1981–1984 dissipation debate.",
    },
    {
      title: "Quantum Mechanical Models of Turing Machines That Dissipate No Energy",
      url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.48.1581",
      publisher: "P. Benioff, Physical Review Letters 48, 1581 (1982), American Physical Society",
      note: "Opened 29 December 2026. Checked the abstract (finite lattice of spin-½ systems, no dissipation, operation near the time-energy uncertainty limit), the affiliation Division of Environmental Impact Studies, Argonne National Laboratory, and the dates received 22 March 1982 and published 7 June 1982.",
    },
    {
      title: "The thermodynamics of computation — a review",
      url: "https://fab.cba.mit.edu/classes/863.18/notes/computation/Bennett-1982.pdf",
      publisher: "C. H. Bennett, International Journal of Theoretical Physics 21, 905–940 (1982); copy hosted on an MIT course page",
      note: "Opened 29 December 2026. Opened the full text. Checked the received date of 8 May 1981, the section on ballistic computers with its sentence on Benioff, wave packet spreading and a periodically varying Hamiltonian, and the reference entry listing a Benioff paper of 1982 as forthcoming.",
    },
    {
      title: "Quantum theory, the Church–Turing principle and the universal quantum computer",
      url: "https://www.daviddeutsch.org.uk/wp-content/deutsch85.pdf",
      publisher: "D. Deutsch, Proceedings of the Royal Society of London A 400, 97–117 (1985); author’s copy",
      note: "Opened 29 December 2026. Opened the full text. Checked the received date of 13 July 1984, the definition of the machine’s dynamics as a constant unitary operator applied in steps of fixed duration, the Section 2 passages calling Benioff’s 1982 model effectively classical and equivalent to Bennett’s machines, and the reference to Benioff in Int. J. Theor. Phys. 21, 177.",
    },
    {
      title: "Quantum Mechanical Computers",
      url: "https://www.optica-opn.org/home/articles/on/volume_11/issue_2/features/quantum_mechanical_computers/",
      publisher: "R. P. Feynman, Optics News 11(2), February 1985, Optica",
      note: "Opened 29 December 2026. Checked the February 1985 date and abstract on the page, then opened the full-text PDF linked from it: the cursor and program-site Hamiltonian, the comparison with a one-dimensional hopping wave, the estimate of about 6 × 10⁻¹⁵ s per step for 0.1 eV terms, the remark on imperfections, and the five-item reference list, which does not cite Benioff.",
    },
    {
      title: "Models of quantum Turing machines",
      url: "https://arxiv.org/pdf/quant-ph/9708054",
      publisher: "P. Benioff, arXiv quant-ph/9708054 (1997)",
      note: "Opened 29 December 2026. Opened the full text. Checked the submission date of 28 August 1997, the Hamiltonian H = K(2 − T − T†) from Feynman’s prescription, the statement that no local Hamiltonian gives Deutsch’s fixed-time unitary step, and the open question on deciding distinct path generation.",
    },
    {
      title: "Efficiency of Feynman’s quantum computer",
      url: "https://arxiv.org/html/2309.09331v2",
      publisher: "R. J. Costales, A. Gunning and T. Dorlas, arXiv 2309.09331 (version dated 23 January 2025), Dublin Institute for Advanced Studies",
      note: "Opened 29 December 2026. Opened the full text. Checked the clock Hamiltonian (unit hopping, no endpoint terms), the definition of the success probability at the final clock site, the analytic value 5.14 k^(−2/3), the numerical fit 6.76 k^(−2/3), the run-time estimate of order k^(5/3) and the comparison with order k⁴ for adiabatic versions. This is a theory and simulation paper, not an experiment.",
    },
    {
      title: "Quantum computing 40 years later",
      url: "https://arxiv.org/pdf/2106.10522",
      publisher: "J. Preskill, arXiv 2106.10522 (2021), for Feynman Lectures on Computation, 2nd edition",
      note: "Opened 29 December 2026. Opened the full text. Checked Section 1.2, which quotes Benioff’s 1980 paper on the constant-energy objection and says Benioff mainly asked whether a quantum computer can run without dissipation, and the account of Manin, Feynman and Deutsch around it.",
    },
  ],
};
