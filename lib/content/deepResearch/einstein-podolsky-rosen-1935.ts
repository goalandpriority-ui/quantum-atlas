import type { DeepProfile } from "../deepTypes";

export const einsteinPodolskyRosen1935Deep: DeepProfile = {
  checkedOn: "December 29, 2026",
  sections: [
    {
      heading: "The two premises and the either-or they force",
      body: [
        "The argument is easiest to check when its logical skeleton is written out separately from the physics. The paper uses one definition and one criterion. The definition says what a complete theory is: every element of physical reality has a counterpart in the theory. The criterion says when something counts as an element of reality: if the value of a quantity can be predicted with certainty, without in any way disturbing the system, then there is an element of reality corresponding to it. The authors call the criterion sufficient, not necessary, and they say so explicitly; it is a way of recognising reality, not a full account of what reality is.",
        "From these two pieces and the standard rule that non-commuting operators cannot both have sharp values in one state, section 1 derives an either-or. Either (A) the quantum description by the wavefunction is incomplete, or (B) when two operators do not commute, the corresponding quantities cannot have simultaneous reality. Section 2 then shows that if (A) is false, so is (B). Since at least one of (A) or (B) must hold, (A) has to be true. That is the whole shape of the proof, and it is valid: anyone who wants to reject the conclusion has to reject a premise.",
      ],
      bullets: [
        "Premise 1, completeness: every element of reality has a counterpart in the theory.",
        "Premise 2, reality criterion: certain prediction without disturbance implies an element of reality.",
        "Quantum rule: non-commuting quantities have no common sharp values in any state.",
        "Hidden premise: once two systems stop interacting, acting on one does not disturb the other.",
        "Step: a correlated pair lets one predict either of two non-commuting quantities of the far system.",
        "Conclusion: the wavefunction is incomplete, or else reality depends on a distant measurement choice, which the authors reject as unreasonable.",
      ],
      after: [
        "The fourth bullet is the one that is not labelled as a premise in the paper. It sits inside the words “without in any way disturbing” and in the description of the systems as no longer interacting. Bohr’s reply targets the criterion; Bell’s theorem, three decades later, targets the fourth bullet together with the idea of pre-existing values. Keeping the four ingredients apart is the single most useful thing a reader can do with this paper.",
      ],
    },
    {
      heading: "What the eighteen equations do, in order",
      body: [
        "The full text, read for this page from a university course copy of the Physical Review pages, runs from page 777 to page 780 and has two numbered sections. The table below maps each equation or group to its role. The authors write Planck’s constant as h, so factors of 2π appear where a modern text would use ħ.",
      ],
      table: {
        caption: "Equation map of the EPR paper, compiled for this page from the full text. Modern notation in brackets where it helps.",
        headers: ["Equation(s)", "What is written", "Role in the argument"],
        rows: [
          ["(1)", "Aψ = aψ", "If ψ is an eigenfunction of A, the quantity has value a with certainty"],
          ["(2)", "ψ = exp((2πi/h)p₀x)", "A one-particle plane wave with fixed momentum p₀"],
          ["(3)–(4)", "p = (h/2πi)∂/∂x and pψ = p₀ψ", "Momentum is certain, so by the criterion it is real"],
          ["(5)–(6)", "Position operator q = x; probability of [a, b] is b − a", "Every position is equally likely, so position fails the criterion"],
          ["(7)", "Ψ(x₁, x₂) = Σ ψₙ(x₂)uₙ(x₁)", "Measuring quantity A on system I leaves system II in some ψₖ"],
          ["(8)", "Ψ(x₁, x₂) = Σ φₛ(x₂)vₛ(x₁)", "Measuring a different quantity B leaves system II in some φᵣ instead"],
          ["(9)–(11)", "Ψ = ∫ exp((2πi/h)(x₁ − x₂ + x₀)p) dp", "The explicit pair state, built from momentum eigenfunctions of particle 1"],
          ["(12)–(13)", "Particle 2 states with P = (h/2πi)∂/∂x₂", "If particle 1 shows momentum p, particle 2 has momentum −p"],
          ["(14)–(16)", "Ψ = h δ(x − x₂ + x₀) form", "If particle 1 shows position x, particle 2 is at x + x₀"],
          ["(17)–(18)", "Q = x₂ and PQ − QP = h/2πi", "Particle 2’s position and momentum are a non-commuting pair"],
        ],
      },
      after: [
        "Two features of the layout are easy to miss. First, equations (7) and (8) already carry the general point without any particular state: one joint wavefunction admits several expansions, and the experimenter’s choice of what to measure on system I picks which family of states system II ends up in. The explicit state of (9) to (16) is there to show the two families can be eigenstates of non-commuting operators. Second, the paper has no footnotes or reference list at all; it does not cite Heisenberg, Bohr or the earlier Solvay debates by name.",
      ],
    },
    {
      heading: "A worked example: replacing the delta function with a Gaussian pair",
      body: [
        "The state in equation (11) is a delta function in x₁ − x₂ + x₀ with perfectly sharp total momentum. It has infinite norm, so it cannot be prepared even in principle. A useful way to see what the paper claims is to take a normalisable state that approaches it and watch the numbers. The example below was chosen and computed for this page; it is an illustration, not a model of any experiment. Units are chosen so that ħ = 1, positions are in some length unit L and momenta in ħ/L.",
        "Take the two-particle wavefunction ψ(x₁, x₂) ∝ exp(−(x₁ − x₂ + x₀)²/(4a²)) · exp(−(x₁ + x₂ − x₀)²/(4b²)) with a = 0.2, b = 5 and x₀ = 3. The first factor keeps the relative coordinate u = x₁ − x₂ + x₀ within a spread a of zero; the second lets the centre coordinate v = x₁ + x₂ − x₀ wander with spread b. Small a and large b is the direction of EPR’s state.",
      ],
      bullets: [
        "Step 1, the joint distribution. |ψ|² is a product of independent Gaussians in u and v with standard deviations a = 0.2 and b = 5. The most likely configuration is u = 0, v = 0, which means x₁ = 0 and x₂ = 3.",
        "Step 2, particle 2 alone. Since x₂ = (v − u)/2 + 3 in these coordinates, its variance is (a² + b²)/4 = 6.26, so Δx₂ = 2.502. In momentum space the roles swap: the relative momentum has spread ħ/(2a) and the total momentum has spread ħ/b, giving Δp₂ = (ħ/2)√(1/a² + 1/b²) = 2.502 ħ/L. The two numbers match only because a × b = 1 here. Their product is 6.26 ħ, far above the Heisenberg bound ħ/2.",
        "Step 3, Alice measures x₁. The best linear prediction of x₂ is 0.9968 x₁ + 3, with a remaining spread √(a²b²/(a² + b²)) = 0.1998. If she reads x₁ = 1.0, Bob’s particle is at about 3.997 ± 0.20. EPR’s ideal state would give exactly x + x₀ = 4.",
        "Step 4, Alice measures p₁ instead. The best prediction is p₂ ≈ −0.9968 p₁, with remaining spread ħ/√(a² + b²) = 0.1998 ħ/L. If she reads p₁ = 2.0, Bob’s momentum is about −1.994 ± 0.20. EPR’s ideal state gives exactly −p = −2.",
        "Step 5, compare. Each inferred spread is 12.5 times smaller than the spread of particle 2 on its own. The product of the two inferred spreads is ħab/(a² + b²) = 0.0399 ħ, which is 12.5 times below ħ/2. No single state of particle 2 could have spreads that small in both variables at once.",
        "Step 6, the EPR limit. The same formula with a = 0.001 and b = 1000 gives an inferred product of 10⁻⁶ ħ. As a shrinks and b grows, both predictions approach certainty, which is the limit the paper’s delta function describes.",
      ],
      after: [
        "Step 5 is the precise sense in which the pair seems to beat the uncertainty principle. It does not. Particle 2’s own spreads (Step 2) obey the bound by a wide margin. What falls below ħ/2 is a product of two spreads that refer to two different, mutually exclusive experiments on particle 1. EPR read this as evidence that particle 2 carries both values all along; Bohr read it as a reminder that the two experiments cannot be combined. The numbers alone do not decide between them, which is why the question stayed open until Bell found a quantity that does.",
        "One more number from the same state: computed from a singular value decomposition of the wavefunction on a 1,024 × 1,024 grid, the reduced state of particle 2 has purity 0.0799 and an entanglement entropy of about 4.09 bits. The purity agrees with the closed form 2ab/(a² + b²), and it equals the ratio of the inferred product to ħ/2, an identity that holds for pure Gaussian pairs of this form.",
      ],
    },
    {
      heading: "How sharp the correlations must be: varying the two widths",
      body: [
        "The table extends the example to other widths. Every row was computed for this page from the closed forms in the previous section and the 0.2 and 5 row was also checked numerically on a grid. The first row, a = b = 1, is the control: the wavefunction then factorises into a state of particle 1 times a state of particle 2, there is no entanglement, and the inferred product sits exactly at the bound.",
      ],
      table: {
        caption: "Gaussian EPR pairs with ħ = 1 (illustrative values computed for this page). Δx₂ and Δp₂ are particle 2 alone; the inferred columns are the spreads left after the best linear prediction from particle 1.",
        headers: ["a (relative spread)", "b (centre spread)", "Δx₂ · Δp₂ alone", "Inferred Δx₂ · Δp₂", "Factor below ħ/2"],
        rows: [
          ["1", "1", "0.5", "0.5", "1.0 (no entanglement)"],
          ["0.5", "2", "1.0625", "0.2353", "2.1"],
          ["0.2", "5", "6.26", "0.0399", "12.5"],
          ["0.1", "10", "25.0", "0.0100", "50.0"],
          ["0.01", "100", "2,500", "0.0001", "5,000"],
        ],
      },
      code: {
        caption: "Grid check of the a = 0.2, b = 5 row with a two-dimensional FFT for the momentum distribution. Run on 29 December 2026 with Python 3.13 and NumPy 2.5.3.",
        lines: [
          "import numpy as np",
          "a, b, x0, N, L = 0.2, 5.0, 3.0, 1024, 80.0   # units with hbar = 1",
          "x = (np.arange(N) - N//2) * (L/N)",
          "X1, X2 = np.meshgrid(x, x, indexing=\"ij\")",
          "psi = np.exp(-(X1 - X2 + x0)**2/(4*a*a) - (X1 + X2 - x0)**2/(4*b*b))",
          "def infer(P, g1, g2):                 # best linear guess of g2 from g1",
          "    P = P/P.sum(); m1, m2 = (P*g1).sum(), (P*g2).sum()",
          "    v1, v2 = (P*(g1-m1)**2).sum(), (P*(g2-m2)**2).sum()",
          "    c = (P*(g1-m1)*(g2-m2)).sum()",
          "    return v2, v2 - c*c/v1, c/v1",
          "vx, vx_inf, sx = infer(np.abs(psi)**2, X1, X2)",
          "k = np.fft.fftshift(np.fft.fftfreq(N, d=L/N))*2*np.pi",
          "K1, K2 = np.meshgrid(k, k, indexing=\"ij\")",
          "phi = np.fft.fftshift(np.fft.fft2(psi))",
          "vp, vp_inf, sp = infer(np.abs(phi)**2, K1, K2)",
          "print(f\"slope x2 on x1 {sx:.4f}, slope p2 on p1 {sp:.4f}\")",
          "print(f\"particle 2 alone: dx*dp = {np.sqrt(vx*vp):.4f}\")",
          "print(f\"inferred from 1:  dx*dp = {np.sqrt(vx_inf*vp_inf):.4f}\")",
          "print(f\"Heisenberg bound hbar/2 = 0.5000\")",
          "# output:",
          "# slope x2 on x1 0.9968, slope p2 on p1 -0.9968",
          "# particle 2 alone: dx*dp = 6.2600",
          "# inferred from 1:  dx*dp = 0.0399",
          "# Heisenberg bound hbar/2 = 0.5000",
        ],
      },
      after: [
        "Two things in the table matter for reading the paper. Any choice with a different from b gives an inferred product below ħ/2, so for pure states of this family the EPR effect is not an extreme case; it appears as soon as there is any entanglement at all. And the “alone” column grows as the inferred column shrinks: the sharper the correlation, the more spread out each particle is by itself. EPR’s idealised state is the corner of the table where particle 2 alone is completely undetermined in both variables, yet completely predictable in either one.",
      ],
    },
    {
      heading: "Bohr’s reply and what it did and did not dispute",
      body: [
        "Bohr’s answer appeared in Physical Review 48, page 696, under exactly the same title as the EPR paper. The journal page gives it as received on 13 July 1935, 59 days after EPR was published, and published on 15 October 1935. Its abstract says the EPR criterion of physical reality contains an essential ambiguity when applied to quantum phenomena, and presents complementarity as a viewpoint under which quantum mechanics meets all reasonable demands of completeness within its own domain.",
        "As Fine’s Stanford Encyclopedia entry explains, Bohr did not dispute the mathematics or claim that measuring particle 1 mechanically disturbs particle 2. He conceded there is no mechanical disturbance. His point was that the measurement on particle 1 is an influence on the very conditions that define what kinds of prediction about particle 2 are possible. On this view the two measurements on particle 1 are incompatible arrangements, and only the arrangement actually chosen gives meaning to talk of particle 2’s position or momentum.",
        "Fine notes a tension that critics have pointed to: an influence on the conditions of prediction at a distance sounds like a nonlocal effect, which Bohr elsewhere rejected. Read charitably, Bohr is rejecting the counterfactual step where the result of the measurement that was not made is treated as real. Read less charitably, he relabels the problem. Either way, Bohr and EPR agreed on every prediction; they disagreed about what the predictions mean.",
        "Einstein’s own later statements of the argument, as listed by Fine, move away from the criterion that Bohr attacked. In the letter to Schrödinger of 19 June 1935, in the 1936 essay Physik und Realität, in Dialectica in 1948 and in his reply in the 1949 Schilpp volume, he puts it as a direct choice: if the real state of a distant system cannot depend on what is done nearby (separability and locality), then because different nearby measurements leave the far system with different wavefunctions, the wavefunction cannot be that system’s complete real state. This version needs no criterion of reality at all, and it is closer to what Bell later formalised.",
      ],
    },
    {
      heading: "From thought experiment to testable inequality",
      body: [
        "The table collects steps that took EPR’s question from interpretation to experiment, each tied to a page opened for this summary. It is a selection.",
      ],
      table: {
        caption: "Selected responses to the EPR paper, 1935–2022. Values are as reported by the cited source.",
        headers: ["Year", "Work", "What it added", "Source opened"],
        rows: [
          ["1935", "Einstein, Podolsky, Rosen, Phys. Rev. 47, 777", "Criterion of reality; two-particle argument for incompleteness", "APS journal page and full text"],
          ["1935", "Bohr, Phys. Rev. 48, 696", "Claims an essential ambiguity in the criterion; complementarity", "APS journal page"],
          ["1935–36", "Schrödinger", "Names the effect entanglement and calls the distant influence steering", "Stanford Encyclopedia; Reid et al. review"],
          ["1951", "Bohm, Quantum Theory", "Spin-½ version from a zero-spin molecule that splits in two", "Stanford Encyclopedia"],
          ["1957", "Bohm and Aharonov, Phys. Rev. 108, 1070", "Revisits the spin version and early experimental data", "Bell 1964 reference list; Reid et al. review"],
          ["1964", "Bell, Physics 1, 195", "Local hidden variables obey 1 + P(b, c) ≥ |P(a, b) − P(a, c)|; the singlet violates it", "Bell 1964 full text"],
          ["1992", "Ou, Pereira, Kimble, Peng, PRL 68, 3663", "First continuous-variable EPR test; inferred product 0.70 ± 0.01", "Caltech record"],
          ["2007", "Wiseman and colleagues", "Define steering; the EPR criterion is a steering test for Gaussian measurements", "Reid et al. review"],
          ["2015", "Hensen et al., Delft", "Loophole-free Bell test, S = 2.42 ± 0.20 over 245 trials at 1.3 km", "arXiv abstract page"],
          ["2022", "Nobel Prize in Physics", "Clauser, Aspect, Zeilinger, for entangled-photon Bell tests", "Nobel press release"],
        ],
      },
      after: [
        "Bell’s paper is explicit about its debt. Section I starts from the EPR argument that quantum mechanics needs additional variables to restore causality and locality, and says that the locality requirement is what makes such variables incompatible with quantum statistics. His reference 1 is the EPR paper. His equation (1) writes the EPR idea as outcomes A(a, λ) = ±1 and B(b, λ) = ±1 fixed by a local setting and a shared hidden variable λ, and his worked case with a·c = 0 and a·b = b·c = 1/√2 leads to 4(ε + δ) ≥ √2 − 1, so no local model can approximate the singlet arbitrarily well. His conclusion is that a theory reproducing quantum predictions with added parameters needs one device’s setting to affect a distant reading, by a signal that would have to propagate instantaneously.",
        "The point that is often lost is that Bell needed more than EPR’s perfect correlations. Perfect correlation in matching settings is exactly what a local model of pre-assigned values can reproduce, and the Bell’s Theorem lesson on this site shows such a toy model. Bell’s contradiction comes from intermediate settings that EPR never considered. EPR’s state is the starting point, not the test.",
      ],
    },
    {
      heading: "The original position-momentum version in the laboratory",
      body: [
        "For almost sixty years EPR’s own variables were left aside in favour of spins and photon polarisations. Ou, Pereira, Kimble and Peng at Caltech returned to them with light. Their 1992 Physical Review Letters paper (received 20 February 1992, published 22 June 1992) used nondegenerate parametric amplification to produce two beams whose continuous quadrature amplitudes play the roles of position and momentum. Measuring one beam lets one infer the other beam’s quadratures, and they report the product of the two inferred variances as 0.70 ± 0.01, below the value 1 that marks an EPR paradox in Reid’s 1989 criterion.",
        "The Reid et al. colloquium in Reviews of Modern Physics (2009) gathers later results in the same normalisation, in which the Heisenberg bound is 1 and an EPR demonstration needs the product of inferred variances below 1. The table lists the values the review gives, in its own wording where it qualifies them.",
      ],
      table: {
        caption: "Continuous-variable EPR demonstrations as reported in Reid et al., Rev. Mod. Phys. 81, 1727 (2009). Lower is stronger; below 1 demonstrates the EPR paradox in Reid’s criterion.",
        headers: ["Experiment", "Year", "Reported inferred-variance product", "Note from the review"],
        rows: [
          ["Ou, Pereira, Kimble, Peng", "1992", "0.70", "Intracavity parametric oscillator below threshold"],
          ["Silberhorn et al.", "2001", "0.64 ± 0.08", "Pulsed light in optical fibre"],
          ["Bowen et al.", "2002", "0.72", "Polarisation (Stokes) variables"],
          ["Bowen et al.", "2003", "0.58", "Two type-I oscillators; best direct result in the review"],
          ["Laurat et al.", "2005", "0.42", "Inferred value"],
          ["Wenger et al.", "2005", "1.06 raw, 0.83 corrected", "Pulsed amplifier; raw value does not pass"],
        ],
      },
      after: [
        "Placed next to the worked example, these numbers show how far real light is from the paper’s ideal. In the same normalisation, the pure Gaussian pair with a = 0.2 and b = 5 would give an inferred-variance product of 0.0064 (0.0799 squared, computed for this page). A measured 0.70 corresponds to a ratio of about 0.84 between the inferred spread product and the bound. Loss and detector inefficiency mix the state and pull the number back toward 1, which is why the review’s values cluster between 0.4 and 0.8 rather than near zero.",
        "The review also connects these experiments to steering as Wiseman and colleagues defined it in 2007: for Gaussian quadrature measurements, failing their local-hidden-state model is equivalent to Reid’s EPR criterion. So the 1992 result is, in modern terms, a steering demonstration, a weaker claim than a Bell-inequality violation.",
      ],
    },
    {
      heading: "Common misreadings of the 1935 paper",
      body: [
        "Because the paper is famous and short, it is quoted far more often than it is read. These are claims about it that the text, read for this page, does not support.",
      ],
      bullets: [
        "“EPR is about spins or photons.” The paper uses positions and momenta. The spin version is Bohm’s, from 1951.",
        "“EPR claimed one particle instantly affects the other.” The paper assumes there is no such effect and uses that assumption to reach incompleteness.",
        "“Bell proved Einstein wrong about everything.” Bell ruled out local hidden-variable completions. Bell’s own paper notes that Bohm’s 1952 hidden-variable theory exists and is grossly nonlocal; completeness itself is still argued.",
        "“EPR proposed an experiment.” It contains none, and no numbers that could be measured.",
      ],
      after: [
        "One more piece of history explains part of the confusion. According to the Institute for Advanced Study’s 2013 history article, the New York Times ran a story on 4 May 1935, before the paper appeared, under the headline “Einstein Attacks Quantum Theory”. Einstein responded with a statement that the information had been given without his authority and that he disapproved of advance publication of scientific matters in the popular press. The same article relays an account attributed to Asher Peres that Einstein never spoke to Podolsky again; that is a second-hand anecdote, not a documented fact. The word “attack” stuck, though the paper’s own claim is the narrower one about completeness.",
      ],
    },
    {
      heading: "What has been settled since 1935, and what has not",
      body: [
        "Settled, under stated assumptions: the specific completion EPR had in mind, in which each particle carries its own pre-existing values and nothing done at one place affects the other, cannot reproduce quantum statistics. Bell’s 1964 theorem shows this mathematically, and experiments confirm the violation. Hensen and colleagues’ 2015 loophole-free test reported a p-value of 0.039 for its 245 trials. The release does not mention Einstein or the EPR paper by name, which is a fair sign of how far the subject has moved from its 1935 framing.",
        "Also settled: the correlations EPR described are real and usable. The site’s pages on teleportation, the E91 protocol and continuous-variable key distribution start from a shared entangled pair, and the Reid et al. review lists teleportation, entanglement swapping and key distribution among the applications of continuous-variable EPR states.",
        "Not settled: whether quantum mechanics is complete, in EPR’s sense or any other. Fine’s entry cautions that deriving Bell inequalities needs assumptions besides locality, such as statistical independence of the settings from the hidden variables, so experiments rule out a family of models, not every possible deeper theory. Nonlocal hidden-variable theories in Bohm’s style reproduce the predictions by design. Interpretations that deny a single outcome, or that take the wavefunction itself as the whole of reality, answer EPR in different ways. The paper’s question, put precisely by Bell, now has a sharp negative answer for local completions and an open one for everything else.",
      ],
    },
  ],
  refs: [
    {
      title: "Can Quantum-Mechanical Description of Physical Reality Be Considered Complete? (journal page)",
      url: "https://journals.aps.org/pr/abstract/10.1103/PhysRev.47.777",
      publisher: "American Physical Society, Physical Review 47, 777 (1935)",
      note: "Opened 29 December 2026. Checked title, authors A. Einstein, B. Podolsky and N. Rosen, affiliation (Institute for Advanced Study, Princeton), received date 25 March 1935, publication date 15 May 1935, DOI 10.1103/PhysRev.47.777, and the abstract’s completeness condition, reality criterion and either-or conclusion. Full text is behind a login on this page.",
    },
    {
      title: "Can Quantum-Mechanical Description of Physical Reality Be Considered Complete? (full text, course copy)",
      url: "https://www.physics.wisc.edu/courses/home/spring2020/407/experiments/bell/Bell's%20Theorem%20Background%20Papers/EPR_Paradox_PhysRev.47.777.pdf",
      publisher: "University of Wisconsin–Madison Physics 407 course materials (scan of Physical Review 47, 777–780)",
      note: "Opened 29 December 2026. Read the full text: pages 777–780, two numbered sections, equations (1)–(18) including the plane wave, Ψ = ∫exp((2πi/h)(x₁ − x₂ + x₀)p)dp, eigenvalues −p and x + x₀ for particle 2, PQ − QP = h/2πi, the reply to the objection about simultaneous prediction, the closing belief that a complete theory is possible, and the absence of a reference list.",
    },
    {
      title: "Can Quantum-Mechanical Description of Physical Reality be Considered Complete? (Bohr’s reply)",
      url: "https://journals.aps.org/pr/abstract/10.1103/PhysRev.48.696",
      publisher: "American Physical Society, Physical Review 48, 696 (1935)",
      note: "Opened 29 December 2026. Checked author N. Bohr (Institute for Theoretical Physics, Copenhagen), received 13 July 1935, published 15 October 1935, and the abstract’s claim of an essential ambiguity in the EPR criterion and its appeal to complementarity. Only the abstract is open.",
    },
    {
      title: "The Einstein-Podolsky-Rosen Argument in Quantum Theory",
      url: "https://plato.stanford.edu/entries/qt-epr/",
      publisher: "Stanford Encyclopedia of Philosophy (Arthur Fine; first published 2004, revised 2017)",
      note: "Opened 29 December 2026. Checked that Podolsky wrote the text and Einstein was dissatisfied (letter to Schrödinger, 19 June 1935), the separability and locality distinction, Bohr’s “influence on the very conditions” reply and the critique of it, Bohm’s 1951 spin version, Schrödinger’s terms entanglement and steering, Einstein’s later versions (1936, 1948, 1949), and the caution that Bell inequalities need assumptions besides locality.",
    },
    {
      title: "On the Einstein Podolsky Rosen Paradox",
      url: "https://people.disim.univaq.it/~serva/teaching/Bell.1964.pdf",
      publisher: "J. S. Bell, Physics 1, 195–200 (1964); teaching copy hosted at Università dell’Aquila",
      note: "Opened 29 December 2026. Read the full text: received 4 November 1964, section I’s framing of the EPR argument, equations (1) and (2) for local hidden variables, inequality (15), the example giving 4(ε + δ) ≥ √2 − 1, the remark that Bohm’s 1952 theory is grossly nonlocal, references [1] (EPR) and [6] (Bohm and Aharonov 1957), and the conclusion about an instantaneous signal.",
    },
    {
      title: "The Einstein-Podolsky-Rosen paradox: from concepts to applications",
      url: "https://arxiv.org/pdf/0806.0270",
      publisher: "M. D. Reid, P. D. Drummond, E. G. Cavalcanti and others, arXiv:0806.0270 (Rev. Mod. Phys. 81, 1727, 2009)",
      note: "Opened 29 December 2026. Read the full text up to its last fifth and the arXiv abstract page: the Reid criterion with bound 1, the continuous-variable results 0.70 (1992), 0.64 ± 0.08 (2001), 0.72 (2002), 0.58 (2003), 0.42 (2005) and 1.06 raw versus 0.83 corrected (2005), Schrödinger’s steering term, Wiseman and colleagues’ 2007 steering link, Bohm and Aharonov 1957, and proposals with massive particles.",
    },
    {
      title: "Realization of the Einstein-Podolsky-Rosen paradox for continuous variables",
      url: "https://authors.library.caltech.edu/records/x6hzp-11v78",
      publisher: "Caltech Authors repository record for Ou, Pereira, Kimble and Peng, Phys. Rev. Lett. 68, 3663–3666 (1992)",
      note: "Opened 29 December 2026. Checked authors, Caltech affiliation, received 20 February 1992, published 22 June 1992, DOI 10.1103/PhysRevLett.68.3663, the use of nondegenerate parametric amplification, and the reported uncertainty product of 0.70 ± 0.01 for the inferred variances.",
    },
    {
      title: "Experimental loophole-free violation of a Bell inequality using entangled electron spins separated by 1.3 km",
      url: "https://arxiv.org/abs/1508.05949",
      publisher: "B. Hensen and others, arXiv:1508.05949 (Nature, DOI 10.1038/nature15759, 2015)",
      note: "Opened 29 December 2026. Checked the abstract: 1.3 km separation, CHSH value S = 2.42 ± 0.20 against the local bound 2, 245 trials and p = 0.039. Only the abstract page was read.",
    },
    {
      title: "Press release: The Nobel Prize in Physics 2022",
      url: "https://nobelprize.org/prizes/physics/2022/press-release/",
      publisher: "The Royal Swedish Academy of Sciences, nobelprize.org",
      note: "Opened 29 December 2026. Checked the announcement date (4 October 2022), laureates Aspect, Clauser and Zeilinger with affiliations, the motivation about entangled photons and Bell inequalities, Clauser’s first practical test, Aspect’s setting changes after the pairs left the source, and that the release does not mention Einstein or EPR.",
    },
    {
      title: "The Advent and Fallout of EPR",
      url: "https://www.ias.edu/ideas/2013/epr-fallout",
      publisher: "Institute for Advanced Study (Kelly Devine Thomas, Institute Letter, Fall 2013)",
      note: "Opened 29 December 2026. Checked the New York Times story of 4 May 1935 headlined “Einstein Attacks Quantum Theory”, Einstein’s statement that it appeared without his authority, the Peres anecdote, that Podolsky wrote the paper, the 25 March 1935 submission, and that Podolsky and Rosen joined the Institute in 1934.",
    },
  ],
};
