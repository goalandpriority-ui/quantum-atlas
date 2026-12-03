import type { Lesson } from "../lessonTypes";
import { p, h3, ul, ol, math, example, callout, diagram, table, check } from "../lessonBuild";

export const interpLesson: Lesson = {
  slug: "quantum-interpretations",
  level: 8,
  levelTitle: "Quantum Physics Foundations",
  title: "Interpretations of Quantum Mechanics",
  seoTitle: "Interpretations of Quantum Mechanics Explained: Copenhagen, Many-Worlds, Bohmian, Collapse Models and What Physicists Actually Think",
  description:
    "A fair guide to the interpretations of quantum mechanics: Copenhagen, many-worlds, pilot-wave, objective collapse, QBism and relational views. What each says about reality and collapse, what is shared, a branch-weight calculation, and survey data on what physicists answered.",
  intro: [
    "Quantum mechanics gives rules that predict the results of experiments to extraordinary precision. What the rules say about reality, about what a quantum state is, and about what happens during a measurement, is disputed. The competing answers are called interpretations. Choosing between them is mostly not a calculation, so this lesson tries to describe each fairly and show where they agree.",
    "I will not tell you which is right. I will show the main positions, a calculation that makes the many-worlds idea concrete, and the results of a published survey of physicists, which I opened and quote with its limitations.",
    "A key point for computing: all the interpretations below agree on the predictions for everyday quantum computing. You can design and run algorithms without choosing one.",
  ],
  youWillLearn: [
    "The question every interpretation tries to answer, and why it arises.",
    "A short description of Copenhagen, many-worlds, pilot-wave, collapse models, QBism and relational views.",
    "What they share, and where they could in principle differ.",
    "A worked branch-weight example for many-worlds.",
    "What a survey of conference participants found, and why it should not be over-read.",
    "Why quantum computing does not require a choice.",
  ],
  prerequisites: [
    { slug: "schrodingers-cat-and-measurement", title: "Schrödinger’s Cat and the Measurement Problem" },
    { slug: "wave-particle-duality-double-slit", title: "Waves, Particles and the Double-Slit Experiment" },
  ],
  next: [
    { slug: "quantum-physics-in-daily-life", title: "Quantum Physics in Daily Life" },
    { slug: "entanglement", title: "Entanglement" },
    { slug: "superposition", title: "Superposition" },
  ],
  checkedOn: "December 2, 2026",
  refsNote:
    "I opened four papers on arXiv: the 2013 “Snapshot” survey by Schlosshauer, Kofler and Zeilinger (33 respondents), Norsen and Nelson’s “Yet Another Snapshot” (76 respondents), a small survey of 18 meeting attendees, and the 2025 paper that compares these polls. Their figures are quoted with their own caveats; multiple answers were allowed. I opened the Stanford Encyclopedia of Philosophy entry on measurement in an earlier lesson. The one-line descriptions of each interpretation are my summaries of standard positions, given as background without a source opened for each. The branch-weight numbers are my own calculation.",
  sections: [
    {
      id: "question",
      heading: "The question",
      blocks: [
        p("The rules of quantum mechanics have two parts. Between measurements, a state evolves smoothly and predictably (the Schrödinger equation). At a measurement, the rules say you get one outcome, with probabilities given by squared amplitudes (Born’s rule). The previous lesson explained that these two parts do not obviously fit together. An interpretation is an answer to some or all of these questions:"),
        ul(
          "What, if anything, is the quantum state: a description of the world, or of what someone knows?",
          "What happens in a measurement: is there a real collapse, or does it only appear so?",
          "Do measurements reveal pre-existing values, or do they create outcomes?",
          "Is the theory about a single world, or many?"
        ),
        p("The word “interpretation” can mislead. Some of these proposals change the mathematics (and so are really different theories), while others keep the mathematics and change the story."),
      ],
    },
    {
      id: "views",
      heading: "The main positions",
      blocks: [
        table(
          ["Interpretation", "In one line", "Collapse?", "Single world?"],
          [
            ["Copenhagen (a family of views)", "The theory predicts outcomes of measurements, and a classical description is needed for the apparatus. Often treats the question of what happens “between” measurements as not meaningful.", "Treated as a rule, or as updating knowledge", "Yes"],
            ["Many-worlds (Everett)", "The state evolves smoothly always. A measurement correlates the observer with each outcome, and all outcomes occur in different branches.", "No", "No, branching"],
            ["Pilot-wave (de Broglie–Bohm)", "Particles have definite positions guided by a wave. Outcomes are determined by hidden positions.", "No, but effective", "Yes"],
            ["Objective collapse (GRW, Penrose)", "A real physical process makes superpositions of large objects collapse. The equations are modified.", "Yes, physical", "Yes"],
            ["QBism", "Quantum states are an agent’s degrees of belief, and measurement is the agent’s experience.", "An update of belief", "Yes"],
            ["Relational QM", "Properties exist only relative to another system.", "Relative to an observer", "Yes"],
          ],
          "One-line summaries of standard positions. These are simplified summaries for orientation, and each view has many versions."
        ),
        p("Two of these are different theories in a sharp sense. Pilot-wave theory adds hidden variables and was shown to reproduce standard predictions. Objective collapse modifies the equations, so in principle it makes slightly different predictions for large systems, and experiments are searching for deviations (background, with no results quoted here). The others keep the standard predictions."),
        callout("The shared core", "For the experiments in this course, every interpretation above uses the same formulas for probabilities. A circuit run on a quantum computer gives the same statistics whichever view you hold."),
      ],
    },
    {
      id: "branches",
      heading: "Many-worlds made concrete: branch weights",
      blocks: [
        p("A common objection to many-worlds is that if every outcome happens in some branch, probabilities seem to lose their meaning. The theory’s answer is that branches carry weights, the squared amplitudes, and what we call probability corresponds to weight. A small calculation shows how weight differs from counting branches."),
        example(
          "Three measurements of a qubit with p = 0.8 and 0.2",
          "Prepare three qubits, each as √0.8 |0⟩ + √0.2 |1⟩ and measure each. There are 2³ = 8 branches.",
          "If you simply count branches, the number with k outcomes equal to 1 is 1, 3, 3, 1 for k = 0, 1, 2, 3, so the fractions are 1/8, 3/8, 3/8, 1/8, or 0.125, 0.375, 0.375, 0.125.",
          "If you weight each branch by its squared amplitude, the total weights are 0.8³ = 0.512 for k = 0, 3 × 0.8² × 0.2 = 0.384 for k = 1, 3 × 0.8 × 0.2² = 0.096 for k = 2, and 0.2³ = 0.008 for k = 3.",
          "The weights add to 1, and they match the ordinary probabilities from Born’s rule. Counting branches would predict that a typical observer sees k = 1 or 2 most of the time, but weights say k = 0 is most likely (51%).",
        ),
        p("So in many-worlds the experiment’s statistics are encoded in the weights, not in the number of branches. Whether that fully explains why we should expect outcomes with weight 0.512 to be more likely is itself debated, and that debate is one of the main topics in the field."),
      ],
    },
    {
      id: "copenhagen",
      heading: "Copenhagen: the working physicist’s default",
      blocks: [
        p("“Copenhagen interpretation” is a loose label for the views associated with Bohr, Heisenberg and their circle (background). Versions differ, but common threads are these: the theory’s job is to predict the results of measurements, a measurement requires a classical description of the apparatus, and the wave function is not a picture of a hidden reality. When a measurement occurs the state is updated, and the update is not the same kind of process as the smooth Schrödinger evolution."),
        p("This is the view that most closely matches the textbook recipe: prepare, evolve, measure, apply Born’s rule. Its strength is that it asks for nothing beyond the recipe. Its weakness, according to critics, is the vagueness about where the line between “quantum system” and “classical apparatus” lies, which is the measurement problem in the previous lesson."),
        table(
          ["Question", "Typical Copenhagen-style answer"],
          [
            ["What is the state?", "A tool for computing probabilities of measurement results"],
            ["Does a measurement collapse it?", "The state is updated; whether this is physical is not required"],
            ["Do particles have positions between measurements?", "The question is not meaningful, or is not answered by the theory"],
            ["Is the theory complete?", "Yes, in the sense that nothing more is needed to predict experiments"],
          ],
          "A compressed summary. Individual authors in this tradition differ among themselves."
        ),
      ],
    },
    {
      id: "everett",
      heading: "Many-worlds: no collapse, ever",
      blocks: [
        p("Everett’s proposal is to take the Schrödinger equation at face value for everything, including observers. A measurement is then just another interaction, the kind computed in the previous lesson: the system and the apparatus become entangled, and the observer becomes correlated with each outcome. Decoherence (also from the previous lesson) makes the different terms of the total state stop interfering with each other, so that each behaves like an independent “world”."),
        p("The main attraction is simplicity of the dynamics: there is one law, and it is the same for atoms and for laboratories. The main difficulty is the one the branch-weight calculation illustrated: what do the numbers 0.512, 0.384, 0.096 and 0.008 mean if all four outcomes happen? Many authors have proposed answers, and whether they succeed is disputed. I will not rule on that."),
        p("For quantum computing the practical consequence is only about language. Popular accounts say a quantum computer ‘tries all answers in parallel worlds’. As the lesson on algorithm design patterns shows, the useful part of an algorithm is how it makes the wrong answers interfere destructively, which no interpretation changes."),
      ],
    },
    {
      id: "bohm",
      heading: "Pilot-wave theory: definite positions, guided by a wave",
      blocks: [
        p("In the de Broglie–Bohm version, there is a wave function that evolves by the Schrödinger equation and, in addition, particles with definite positions. The wave function determines how the particles move through a “guidance equation”, which in its standard form says that the velocity of a particle is v = (ħ/m) Im(∇ψ/ψ), evaluated at the particle’s position (background)."),
        p("A quick sanity check of this formula: for a plane wave ψ = e^(ikx), ∇ψ/ψ = ik, so v = (ħ/m) k = p/m, which is the ordinary relation between momentum and velocity. So the guidance equation reduces to the familiar one in the simplest case."),
        p("In this picture a double-slit experiment has each particle passing through exactly one slit, but its path is steered by the wave, which passed through both. The randomness comes from not knowing the initial position, and averaging over the initial positions with the density |ψ|² reproduces the standard predictions (background). The price is that the guidance is non-local: the motion of one particle can depend instantly on the positions of others, which Bell’s theorem shows to be unavoidable in any theory of this kind that reproduces quantum predictions (also background, and covered in the entanglement lessons)."),
      ],
    },
    {
      id: "collapse",
      heading: "Collapse models: change the equation",
      blocks: [
        p("Objective-collapse proposals such as GRW (after Ghirardi, Rimini and Weber) add a small, random, spontaneous localisation to the Schrödinger equation. The idea is that for one particle it is so rare as to be unnoticeable, but for the many particles of a macroscopic object the rates add up, so large superpositions collapse quickly."),
        example(
          "How the rates add up (a toy calculation)",
          "Suppose each particle undergoes a spontaneous collapse at a rate λ = 10⁻¹⁶ per second. This is the order of magnitude I recall from the original proposal; I did not look it up in a source for this lesson, so treat it purely as an illustration.",
          "For a single particle, one collapse takes 1/λ = 10¹⁶ s on average, about 3 × 10⁸ years. Nobody would ever notice it.",
          "For an object with 10²³ particles that are all locked into the same superposition, the collapse rate of the whole is 10²³ × 10⁻¹⁶ = 10⁷ per second, or one every 100 nanoseconds.",
          "So the amplification is simply the number of particles, and a macroscopic superposition would be destroyed in a hundred nanoseconds. A small molecule would be safe for years."
        ),
        p("The key point is that such models make different predictions from standard quantum mechanics: very large objects should show less interference than the standard theory predicts, over and above decoherence. Experiments that put larger and larger objects in superposition can therefore constrain these models. I give no experimental limits because I did not open a source for them."),
      ],
    },
    {
      id: "info",
      heading: "Information-based views: QBism and relational quantum mechanics",
      blocks: [
        p("Two further families shift the emphasis from “what is the world like” to “what is the theory about”. In QBism, the quantum state represents one agent’s degrees of belief about the results of future experiences, and Born’s rule is a consistency rule on those beliefs. In relational quantum mechanics, the properties of a system are defined only relative to another system with which it interacts, and there is no view from nowhere (background summaries)."),
        p("Both views take the quantum-information perspective seriously, which is why they are popular among people who work on quantum computing and quantum information. In the first survey above, 24% of respondents favoured an information-based interpretation, 6% Quantum Bayesianism and 6% relational quantum mechanics."),
      ],
    },
    {
      id: "survey",
      heading: "What physicists answered: a survey, with its limits",
      blocks: [
        p("In 2013, Schlosshauer, Kofler and Zeilinger published a questionnaire given at a conference called “Quantum Physics and the Nature of Reality”, held in Austria in July 2011. I opened the paper. It had 33 respondents. Multiple answers were allowed, so percentages do not add to 100%."),
        table(
          ["Favourite interpretation (Question 12)", "Share of respondents"],
          [
            ["Copenhagen", "42%"],
            ["Information-based / information-theoretical", "24%"],
            ["Everett (many worlds and/or many minds)", "18%"],
            ["Other", "12%"],
            ["No preferred interpretation", "12%"],
            ["Objective collapse (e.g. GRW, Penrose)", "9%"],
            ["Quantum Bayesianism", "6%"],
            ["Relational quantum mechanics", "6%"],
            ["Consistent histories, de Broglie–Bohm, modal, ensemble, transactional", "0% each"],
          ],
          "From the paper I opened. 33 respondents at one conference, multiple answers allowed."
        ),
        table(
          ["The measurement problem (Question 5)", "Share"],
          [
            ["A pseudoproblem", "27%"],
            ["Solved by decoherence", "15%"],
            ["Solved or will be solved in another way", "39%"],
            ["A severe difficulty threatening quantum mechanics", "24%"],
            ["None of the above", "27%"],
          ],
          "Same paper and the same caveats."
        ),
        callout("How to read it", "This is a snapshot of 33 people at one meeting that was about foundations, and so it is not a poll of all physicists. The authors themselves present it as a snapshot. The useful lesson is the spread of opinions, including a quarter of respondents who consider the measurement problem a severe difficulty and a quarter who consider it a pseudoproblem or nearly so, not any particular percentage."),
      ],
    },
    {
      id: "audience",
      heading: "Three polls, three answers: why the audience matters",
      blocks: [
        p("The first survey above is one of several informal polls. I opened two more, and the 2025 paper that compares them. The results show how much the answer depends on who is asked."),
        table(
          ["Poll (as described in the sources I opened)", "Respondents", "Who", "Largest share"],
          [
            ["Schlosshauer, Kofler, Zeilinger (2011 conference, published 2013)", "33", "Attendees at “Quantum Physics and the Nature of Reality”", "Copenhagen 42%"],
            ["Norsen and Nelson (April 2013)", "76", "Attendees at “Quantum Theory Without Observers III”, Bielefeld", "de Broglie–Bohm 63% (Copenhagen 4%)"],
            ["A small 2013 survey of Black Forest meeting attendees", "18 (of 21)", "Mostly late master’s and early PhD students", "Chart only; the paper says Copenhagen loses ground to de Broglie–Bohm, and ‘shut up and calculate’ was another big winner"],
            ["Sivasundaram and Nielsen (2016), as reported in the 2025 paper", "149", "Not described in what I opened", "Copenhagen 39%, Everett 6%, de Broglie–Bohm 2%, 36% no preference"],
            ["Jedlička et al. (2020s)", "40 valid (30 answered this question)", "Not described in what I opened", "Copenhagen the majority, no exact figure in the text"],
          ],
          "Compiled from the three papers I opened. The Bielefeld meeting’s name suggests why its audience favoured a pilot-wave view (my inference, not stated in the paper)."
        ),
        p("The Bielefeld poll found 63% for de Broglie–Bohm and 4% for Copenhagen, almost the reverse of the 2011 conference, where Copenhagen had 42% and de Broglie–Bohm had 0%. The authors of the Bielefeld paper say it is “rather difficult to conclude anything of scientific significance from the poll” and that such polls should not be taken “too seriously as capturing a meaningful snapshot of anything but the views of a small and biased minority.” The 2025 paper makes a similar argument, that differences reflect “biased audiences at specialized events rather than real change over time.”"),
        example(
          "How big is the sampling error even if the sample were random?",
          "Take the 2011 poll: 33 respondents, 42% for Copenhagen. Use the normal approximation for a proportion, with a standard error of √(p(1 − p)/n).",
          "√(0.42 × 0.58 / 33) = 0.086, so a 95% interval is about ±1.96 × 0.086 = ±17 percentage points: roughly 25% to 59%.",
          "For the Bielefeld poll: 76 respondents, 63% for de Broglie–Bohm. The standard error is √(0.63 × 0.37 / 76) = 0.055, giving about ±11 points: roughly 52% to 74%.",
          "The two intervals do not overlap, but the groups were not random samples of physicists, so no conclusion about physicists in general follows. The intervals only show that, even before bias, 33 and 76 are small samples."
        ),
      ],
    },
    {
      id: "other-questions",
      heading: "What else the Bielefeld poll asked",
      blocks: [
        p("The same questionnaire asked other questions, so we can look at how the 76 Bielefeld respondents answered a few of them. I quote the figures as the paper gave them, with its caveat about multiple answers."),
        table(
          ["Question", "Answers (Bielefeld, 76 respondents)"],
          [
            ["Measurement problem (Q5)", "Solved or will be solved another way 51%; severe difficulty threatening QM 37%; pseudoproblem 12%; none of the above 9%; solved by decoherence 3%"],
            ["The quantum state (Q9)", "Ontic 45%; other 29%; mix of epistemic and ontic 12%; epistemic 9%; purely statistical 7%"],
            ["Properties well defined before measurement (Q2)", "Yes in all cases 30%; yes in some cases 47%; no 17%; undecided 5%"],
            ["Einstein’s view (Q3)", "Is wrong 45%; is correct 28%"],
          ],
          "From the paper I opened. The authors note that wording such as “properties” and “measurement” was vague."
        ),
        p("Compare the measurement-problem row with the 2011 conference: there, 24% called it a severe difficulty and 27% a pseudoproblem, whereas in Bielefeld 37% called it a severe difficulty and 12% a pseudoproblem. Again the pattern follows the audience."),
        p("One of the questions asked when a quantum computer would be built. In the Bielefeld poll the answers were: in 10 to 25 years 22%, in 50 to 100 years 21%, in 25 to 50 years 20%, never 12%, within 10 years 9% (the paper’s option labels were inconsistent, so I follow its descriptions). These are the opinions of a self-selected group in 2013, and I quote them only to show how much attitudes about the feasibility of quantum computers have been debated, not as evidence about the present. The small Black Forest survey likewise reported that about a fifth did not believe one would ever exist."),
      ],
    },
    {
      id: "wigner",
      heading: "A sharper puzzle: Wigner’s friend",
      blocks: [
        p("The cat lesson asked what happens when a measurement’s outcome is not yet recorded by us. Wigner’s friend is a sharper version (background). A friend measures a qubit inside a sealed laboratory. For the friend, there is an outcome. For Wigner, outside the lab, treating the whole lab as a quantum system, the lab is in an entangled superposition until he opens the door."),
        table(
          ["Interpretation", "What it says about the friend’s outcome"],
          [
            ["Copenhagen-style", "Depends on the version; often the cut between observer and observed can be placed either side, giving a consistent story"],
            ["Many-worlds", "Both outcomes occur in different branches, and the friend is in one of them"],
            ["Pilot-wave", "The outcome was determined by the particle positions all along"],
            ["Collapse models", "A collapse occurred inside the lab, long before Wigner looks, because the lab is large"],
            ["QBism, relational", "The outcome is real for the friend and the state is relative to the agent or system, so there is no single description"],
          ],
          "A compressed comparison of how each family reads the thought experiment. These are summaries of positions, not a survey of authors."
        ),
        p("The point of the table is that the same story has different readings, and that there is no experiment in standard quantum mechanics that tells them apart. This is why the debate persists."),
      ],
    },
    {
      id: "bell",
      heading: "What experiments can constrain: Bell’s theorem in one calculation",
      blocks: [
        p("Not everything about interpretations is untestable. Bell’s theorem (background) shows that no theory in which each measurement result is fixed in advance by local hidden values can reproduce all the predictions of quantum mechanics for entangled particles. The core of the argument is a counting exercise that you can do in a minute."),
        p("Two experimenters each choose one of two settings and get a result of +1 or −1. Alice’s settings are a and a′, Bob’s are b and b′. If the results were fixed in advance, each of the four quantities A, A′, B, B′ would be a definite ±1. Then consider S = AB − AB′ + A′B + A′B′ = A(B − B′) + A′(B + B′). One of B − B′ and B + B′ is zero and the other is ±2, so S is always +2 or −2."),
        p("I checked this by brute force. There are 2⁴ = 16 possible assignments of ±1 to (A, A′, B, B′). Evaluating S for all 16 gives a maximum absolute value of 2, and averaging over any mixture of assignments cannot exceed 2. Quantum mechanics, for two spins in the singlet state measured at the angles of the spin lesson, predicts |S| = 2√2 = 2.828."),
        table(
          ["Kind of theory", "Largest possible |S|"],
          [
            ["Local hidden values fixed in advance (any mixture)", "2"],
            ["Quantum mechanics (singlet, best angles)", "2.828"],
            ["Absolute algebraic maximum for ±1 results", "4"],
          ],
          "The first number comes from the 16-assignment enumeration above, the second from the spin lesson’s formula."
        ),
        p("Measured values above 2 therefore rule out local hidden-value theories. They do not rule out pilot-wave theory, which is non-local, nor many-worlds, which gives up the assumption that each measurement has a single result. This explains why Bell tests narrow the field of interpretations without choosing one. I do not quote the experimental values, because I did not open a source for them in this lesson."),
      ],
    },
    {
      id: "judge",
      heading: "How to read claims about interpretations",
      blocks: [
        ul(
          "Ask whether the claim is about predictions or about a story. If every interpretation predicts the same results, the claim is about the story.",
          "Distinguish a different interpretation from a different theory. Objective collapse and pilot-wave variants can change what is predicted or add structure. The others, as usually presented, do not.",
          "Treat any survey with its sample size and audience in mind, as the margins of error above show.",
          "Be wary of ‘quantum computers prove X’ and ‘consciousness causes collapse’ in popular articles, since neither follows from the standard formalism.",
          "Notice what each view must give up. Copenhagen gives up a picture of reality between measurements, many-worlds gives up a single outcome, pilot-wave gives up locality, and collapse models give up exact Schrödinger evolution."
        ),
        p("None of these costs is obviously decisive. That is why a fair summary is that the question is open, and why the survey of opinions is a patchwork."),
      ],
    },
    {
      id: "chsh-numbers",
      heading: "The Bell test with numbers: where 2.828 comes from",
      blocks: [
        p("Interpretations differ on what a quantum state is, but every interpretation must reproduce the same measured correlations. The CHSH form of the Bell test makes those correlations a single number, S. Alice picks one of two measurement angles, a₀ or a₁, and Bob picks b₀ or b₁. For the Bell state (|00⟩ + |11⟩)/√2, measuring along angles a and b in the x–z plane gives the correlation E(a, b) = cos(a − b). Then S = E(a₀,b₀) + E(a₀,b₁) + E(a₁,b₀) − E(a₁,b₁). Any theory in which the results are fixed in advance by hidden values obeys |S| ≤ 2."),
        p("Choose the standard angles a₀ = 0, a₁ = π/2, b₀ = π/4, b₁ = −π/4. Then E(a₀,b₀) = cos(π/4) = 0.7071, E(a₀,b₁) = cos(π/4) = 0.7071, E(a₁,b₀) = cos(π/4) = 0.7071 and E(a₁,b₁) = cos(3π/4) = −0.7071. So S = 0.7071 + 0.7071 + 0.7071 + 0.7071 = 2.8284 = 2√2. I computed this numerically and it matches."),
        table(
          ["Theory", "Largest |S|"],
          [
            ["Pre-assigned values (local hidden variables)", "2"],
            ["Quantum mechanics", "2.8284 (2√2)"],
            ["Experiments, reported as violating the bound", "above 2, in several loophole-closing tests"],
          ],
          "CHSH bounds. The last row is a general statement about the experimental literature, which I did not open a source for here."),
        p("Every interpretation in this lesson agrees on the value 2.828. They differ in what they say it means: that outcomes are created at measurement (Copenhagen-style views), that all outcomes occur in branches (Everett), or that there are non-local guiding influences (Bohm). Because they predict the same S, no Bell test can decide among them. This is one reason the choice is often called a matter of interpretation and not of experiment."),
        h3("What the numbers rule out"),
        p("What the test does rule out is a specific, popular picture: that each particle carries pre-written answers for every possible question, and that nothing travels between the particles. Giving up that picture, either by dropping locality or by dropping the assumption that measurement choices are independent of the system, is the price every interpretation pays in its own way."),
      ],
    },
    {
      id: "choose-interpretation",
      heading: "How to choose among interpretations without a verdict",
      blocks: [
        p("Because the interpretations agree on every number, choosing among them is not a matter of experiment today. People choose on other grounds, and it helps to say which. I list common criteria as I understand the discussion, without taking a side."),
        table(
          ["Criterion", "Question it asks", "Where the views differ"],
          [
            ["Simplicity", "How many postulates and objects does the view need?", "Everett needs only the Schrödinger equation but many branches; Bohm needs particles plus a guiding wave"],
            ["Locality", "Does it avoid influences faster than light?", "Bohm gives up locality; Everett keeps it in a sense"],
            ["Determinism", "Does the same cause always give the same effect?", "Bohm and Everett are deterministic; Copenhagen-style views are not"],
            ["Measurement", "Is measurement special or ordinary physics?", "Collapse views treat it as special; Everett treats it as ordinary"],
            ["Testability", "Does it predict anything the others do not?", "Some collapse models predict small deviations, which experiments are probing"],
          ],
          "Criteria people use to compare interpretations. A summary of the discussion, not a ranking."),
        p("For practical quantum computing the choice does not matter. The circuits, probabilities and error rates are the same under every view, which is why this site treats the interpretations as background and teaches the mathematics that all of them share. If you want to go further, work through the Bell numbers above, and then read a book that presents several views side by side, and notice which of the criteria in the table you find most persuasive."),
      ],
    },
    {
      id: "faq",
      heading: "Questions people ask",
      blocks: [
        h3("Which interpretation do most physicists believe?"),
        p("The polls I opened disagree, and each warns that it is not representative. A 2025 paper that compared several polls reports a persistent preference for Copenhagen among those who chose an interpretation, and a large share with no preference. I would not draw a firmer conclusion."),
        h3("Do I need to pick one to learn quantum computing?"),
        p("No. Circuits, amplitudes and Born’s rule are the same for all. Many practitioners use the minimal recipe and ignore the rest, a stance sometimes summarised in the survey as ‘shut up and calculate’."),
        h3("Is one of them testable?"),
        p("Collapse models are, in principle, because they predict extra loss of interference for large objects. Bell tests constrain local hidden-value theories. The others make the same predictions as standard quantum theory in the situations tested so far."),
        h3("Does many-worlds mean there are copies of me?"),
        p("In that picture, yes, in a sense that depends on how branches are counted, which is the subject of the branch-weight discussion. Whether this is meaningful or merely a way of speaking is part of the dispute."),
        h3("Is ‘Copenhagen’ one thing?"),
        p("No. Even the historical figures associated with it disagreed on details, and modern users of the label mean different things."),
      ],
    },
    {
      id: "more-practice",
      heading: "More practice",
      blocks: [
        check(
          ["In a local-hidden-values model, A = +1, A′ = −1, B = +1, B′ = −1. Compute S.", "S = AB − AB′ + A′B + A′B′ = 1 − (−1) + (−1) + 1 = 2."],
          ["Why can S never exceed 2 for fixed ±1 values?", "S = A(B − B′) + A′(B + B′), and one bracket is 0 while the other is ±2."],
          ["A poll has n = 50 and 30% choose option X. What is the approximate 95% margin of error?", "√(0.3 × 0.7 / 50) = 0.065, so ±1.96 × 0.065 = ±12.7 points."],
          ["Why might two polls on interpretations differ greatly?", "Different audiences. One was held at a meeting on a particular approach, and respondents are self-selected."],
          ["With 3 × (0.8, 0.2) qubits, what is the weight of the branch with exactly one outcome ‘1’?", "3 × 0.8² × 0.2 = 0.384."],
          ["Does Bell’s theorem rule out pilot-wave theory?", "No. Pilot-wave theory is non-local, so it escapes the local hidden-value assumption."],
          ["With a per-particle collapse rate of 10⁻¹⁶ s⁻¹ (toy value), how long until 10²⁰ particles in one superposition collapse?", "1 / (10²⁰ × 10⁻¹⁶) = 10⁻⁴ s on average."],
        ),
      ],
    },
    {
      id: "qc",
      heading: "What this means if you want to build or program quantum computers",
      blocks: [
        ul(
          "The standard recipe, prepare, evolve unitarily, measure with Born’s rule, works under all the interpretations that keep the standard predictions.",
          "Quantum computing does motivate some interpretational language. Many-worlds supporters sometimes describe quantum parallelism as computation across branches, while others consider that picture misleading, because an algorithm succeeds only by making wrong branches interfere away, not by using all of them.",
          "Collapse models, if one were right, would set a limit on how large a coherent computation could become. No evidence of such a limit is claimed here.",
          "Practically, the engineering questions are about decoherence and error rates, which are the same under all views."
        ),
        p("Treat anyone who claims their interpretation is proven, or that quantum computers prove many worlds, with caution. A quantum computer’s success is a test of the standard theory’s predictions, which all the interpretations share."),
      ],
    },
    {
      id: "mistakes",
      heading: "Common misconceptions",
      blocks: [
        table(
          ["Misconception", "Better statement"],
          [
            ["“Copenhagen is the official answer”", "It is a family of views and, in the survey above, the most common single answer among 33 respondents, not a settled one."],
            ["“Quantum computers prove many-worlds”", "They test the standard predictions, which all main interpretations share."],
            ["“Consciousness causes collapse is the standard view”", "It is one minority idea. The measurement model in the previous lesson needed only physical interactions."],
            ["“The interpretation question is just philosophy, so irrelevant”", "Some proposals, such as objective collapse, are in principle testable, which makes it partly an experimental question."],
            ["“Everyone secretly agrees”", "The survey shows disagreement even among experts attending a foundations meeting."],
          ],
          "Misconceptions about interpretations."
        ),
      ],
    },
    {
      id: "extra-check",
      heading: "Extra practice: the Bell test",
      blocks: [
        p("Use the CHSH numbers from this lesson. All values were computed."),
        check(
          ["B1. What is the CHSH value if all four correlations equal 0.7071 in magnitude and the sign pattern is +, +, +, −1 times the last?", "S = 0.7071 + 0.7071 + 0.7071 − (−0.7071) = 2.8284."],
          ["B2. A source gives correlations E = 0.5 for the first three settings and −0.5 for the fourth. What is S, and does it break the classical bound?", "S = 0.5 + 0.5 + 0.5 − (−0.5) = 2.0, which equals the classical bound and does not violate it."],
          ["B3. With a mixed Werner state of weight w, the best quantum S is 2.828 w. At what w does it drop to 2?", "w = 1/√2 = 0.7071."],
          ["B4. Does a violation of the CHSH bound tell you which interpretation of quantum mechanics is right?", "No. All the interpretations in this lesson predict the same S, so the test rules out only local pre-assigned values, not any of the interpretations."],
        ),
      ],
    },
    {
      id: "problems",
      heading: "Practice problems",
      blocks: [
        check(
          ["In the three-qubit example, what is the weight of the branch where all three outcomes are 1?", "0.2³ = 0.008."],
          ["Count the number of branches with exactly two outcomes equal to 1, and give the fraction of all 8 branches.", "3 branches, 3/8 = 0.375."],
          ["Why do branch counts differ from probabilities when p ≠ 1/2?", "Probability corresponds to the squared-amplitude weight, which is unequal even though branches are equal in number."],
          ["Which listed interpretation changes the equations of motion?", "Objective collapse."],
          ["In the survey, how many respondents were there, and why is that important?", "33, so percentages are coarse and the sample is a single conference, not all physicists."],
          ["Does a quantum algorithm’s output depend on the interpretation?", "No. The predictions are shared."],
        ),
      ],
    },
  ],
  refs: [
    { title: "Yet Another Snapshot of Foundational Attitudes Toward Quantum Mechanics", url: "https://arxiv.org/pdf/1306.4646v2", publisher: "Norsen and Nelson (arXiv:1306.4646)", note: "Opened. 76 respondents at the “Quantum Theory Without Observers III” meeting, Bielefeld, April 2013. Source of the second set of percentages." },
    { title: "Another Survey of Foundational Attitudes Towards Quantum Mechanics", url: "https://arxiv.org/pdf/1303.2719", publisher: "arXiv:1303.2719", note: "Opened. 18 of 21 attendees of a Black Forest meeting, mostly students. The paper gives the main results only in a chart." },
    { title: "Has Anything Changed? Tracking Long-Term Interpretational Preferences in Quantum Mechanics", url: "https://arxiv.org/pdf/2507.09988", publisher: "Jedlička, Kos, Šmíd, Vomlel, Slavík (arXiv:2507.09988)", note: "Opened. Compares the surveys of Tegmark, Schlosshauer et al., Norsen and Nelson, Sivasundaram and Nielsen and the authors’ own poll." },
    { title: "A Snapshot of Foundational Attitudes Toward Quantum Mechanics", url: "https://arxiv.org/pdf/1301.1069", publisher: "M. Schlosshauer, J. Kofler, A. Zeilinger (arXiv:1301.1069; published 2013)", note: "Opened. 33 respondents at the 2011 conference in Traunkirchen, Austria. Source of the percentages quoted." },
    { title: "Measurement in Quantum Theory", url: "https://plato.stanford.edu/archives/spr2006/entries/qt-measurement/", publisher: "Stanford Encyclopedia of Philosophy (H. Krips, archived 2006 edition)", note: "Opened in the previous lesson. The conflict between dynamics and collapse." },
  ],
};
