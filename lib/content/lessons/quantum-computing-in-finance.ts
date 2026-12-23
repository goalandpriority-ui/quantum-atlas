import type { Lesson } from "../lessonTypes";
import { p, h3, ul, math, example, callout, table, check, circuit, g } from "../lessonBuild";

// RY angle that gives P(1) = 0.4 on one qubit: θ = 2·asin(√0.4) = 1.36944 rad.
const UP = 2 * Math.asin(Math.sqrt(0.4));

export const quantumComputingInFinanceLesson: Lesson = {
  slug: "quantum-computing-in-finance",
  level: 9,
  levelTitle: "Plain-English Explainers",
  title: "Quantum Computing in Finance",
  seoTitle: "Quantum Computing in Finance, Explained Simply: Monte Carlo Pricing, the 1/√N Versus 1/N Sample Table, Portfolio QUBOs, What Banks Reported, and Why the Speed-Up Is Not Here Yet",
  description:
    "A plain-English guide to what banks hope quantum computers will do: pricing by Monte Carlo simulation and the square-root law worked through in rupees, a computed table of classical samples against amplitude-estimation calls, why error correction and slow logical clocks eat the advantage (Goldman Sachs and IBM resource estimates), portfolio choice as a yes-or-no QUBO puzzle solved for four assets, QAOA and annealing status, risk sensitivities, machine learning and dequantisation, what JPMorgan Chase, HSBC and Goldman Sachs have publicly reported, and the encryption risk.",
  intro: [
    "Banks, insurers and trading firms spend a great deal of computer time on a few kinds of calculation: putting a price on contracts whose payoff depends on an uncertain future, measuring how much money a portfolio could lose, choosing which assets to hold, and spotting suspicious transactions. Several of these are slow enough that firms run them overnight on large computer clusters. That is why finance shows up on almost every list of possible uses for quantum computers.",
    "This lesson explains, without physics, what a quantum computer could change in those jobs and what it cannot. The central idea is a sampling speed-up: a classical simulation needs about 100 times more work for each extra digit of accuracy, while a quantum method called amplitude estimation needs about 10 times more. We work that out in a table with real arithmetic, then show why published resource estimates by researchers at Goldman Sachs and IBM still put a practical advantage far beyond today’s machines.",
    "We also turn a small portfolio choice into the yes-or-no puzzle format that quantum optimisers accept and solve it by listing every option, look at what banks have actually reported (labelled as their claims or as experiments), meet the classical algorithms that removed some claimed quantum speed-ups, and close with the one finance risk that is not speculative: the need to replace today’s encryption. Nothing here is investment advice.",
  ],
  youWillLearn: [
    "The four families of finance calculation that quantum algorithms target: pricing, risk, portfolio optimisation and machine learning.",
    "How Monte Carlo pricing works, and why its error falls only as one over the square root of the number of samples.",
    "How amplitude estimation changes that to roughly one over the number of samples, worked out in a table for a toy option priced in rupees.",
    "Why slow error-corrected hardware and large constant factors can wipe out the advantage, using the resource estimates of Chakrabarti and colleagues.",
    "How a portfolio choice becomes a QUBO (a yes-or-no puzzle with a penalty), and what QAOA and quantum annealing do with it.",
    "What JPMorgan Chase, HSBC and Goldman Sachs have publicly reported, and how to read those reports.",
    "Why quantum-inspired classical algorithms are a reality check, and why encryption migration matters to finance today.",
  ],
  prerequisites: [
    { slug: "why-we-need-quantum-computers", title: "Why We Need Quantum Computers" },
  ],
  next: [
    { slug: "quantum-computing-in-medicine-and-chemistry", title: "Quantum Computing in Medicine and Chemistry" },
    { slug: "judging-quantum-advantage-claims", title: "Judging Quantum Advantage Claims" },
  ],
  checkedOn: "December 23, 2026",
  refsNote:
    "The explanations, worked examples and numbers on this page were written and computed for this site. Sample counts, error bounds, crossover times, the two-day price tree and the four-asset portfolio puzzle were computed in NumPy 2.5.3 (QuantumAtlas calculation); prices, returns, risks and machine speeds marked as illustrations are our own choices, not market data. The circuit widget is a QuantumAtlas simulation of a noiseless circuit. Each reference was opened on 23 December 2026, and its note says what was checked there. Resource estimates and experimental results are the authors’ reported values at the date of their paper; company statements are the companies’ own claims at the date of their release.",
  sections: [
    {
      id: "what-finance-computes",
      heading: "What banks actually compute, and why some of it is slow",
      blocks: [
        p("Herman, Googin, Liu and five co-authors, in a 2022 survey of quantum computing for finance, sort the candidate problems into three groups: stochastic modelling (pricing and risk, which rely on random simulation), optimisation (such as choosing a portfolio) and machine learning (such as fraud detection and reading text). Their abstract also repeats an estimate that finance could be the first industry sector to benefit from quantum computing. That is an estimate about the future, not a measured result, and the same survey says in its full text that none of the algorithms it discusses provides a decisive advantage on today’s noisy devices."),
        p("It helps to know what each job looks like before asking what a quantum computer would do to it."),
        table(
          ["Job", "What it means in plain words", "Usual classical method", "Quantum idea", "Status in this lesson’s sources"],
          [
            ["Pricing", "What is a fair price today for a contract whose payoff depends on future prices?", "Monte Carlo simulation of many possible futures", "Amplitude estimation", "Speed-up proven in theory; resource estimates far beyond current hardware"],
            ["Risk", "How much could a portfolio lose, and how sensitive is its value to market moves?", "Monte Carlo, plus re-pricing after small nudges", "Amplitude estimation plus quantum gradient methods", "Resource estimates only"],
            ["Portfolio choice", "Which assets to hold, balancing expected return against risk, under rules", "Optimisation solvers", "QAOA, quantum annealing", "Small demonstrations; no shown advantage"],
            ["Machine learning", "Spotting fraud, predicting customer behaviour, reading documents", "Statistical models and neural networks", "Quantum models and kernels", "Experiments; some claimed speed-ups removed by classical methods"],
          ],
          "The four families. The grouping follows the Herman et al. survey; the status column summarises the papers opened for this lesson.",
        ),
        p("The common thread is that many of these jobs are not hard because a single step is hard. They are slow because they repeat a modest calculation a very large number of times. That is exactly the kind of work where a quantum speed-up, if it exists, has to fight against cheap, fast, massively parallel classical hardware."),
        callout("What this does not mean", "No quantum computer can tell you whether a share price will rise tomorrow. Pricing models do not predict the market; they compute an average over many possible futures that the model itself assumes. A faster average is useful to a bank, but it is not a crystal ball."),
      ],
    },
    {
      id: "monte-carlo",
      heading: "Monte Carlo pricing in plain English",
      blocks: [
        p("Monte Carlo simulation means estimating an average by trying many random cases and averaging the results, the way you could estimate the chance of rolling a six by rolling a die a thousand times. In finance each random case is called a path: one possible story of how prices move between today and a contract’s end date. For each path the computer works out what the contract would pay, and the price estimate is the average payoff (in practice discounted for interest, which we ignore here to keep the arithmetic clean)."),
        p("Take a toy contract, chosen to keep the numbers simple. It pays ₹100 if a share ends the year above a set level, and nothing otherwise. Traders call this a digital option. Suppose our price model says the share ends above the level with probability 0.3. Then the true average payoff is ₹100 × 0.3 = ₹30. All the numbers here are illustrations, not market data."),
        example(
          "How noisy is one simulated path?",
          "Each path pays either ₹100 (probability 0.3) or ₹0 (probability 0.7).",
          "The spread of a single payoff, measured by its standard deviation, is ₹100 × √(0.3 × 0.7) = ₹100 × √0.21 = ₹45.83.",
          "So one path tells you almost nothing: it says ₹0 or ₹100 when the answer is ₹30.",
          "Averaging N independent paths shrinks the spread of the average to ₹45.83 / √N. This number is called the standard error.",
          "N = 100 paths: ₹45.83 / 10 = ₹4.58. N = 10,000: ₹45.83 / 100 = ₹0.46. N = 1,000,000: ₹45.83 / 1,000 = ₹0.046.",
        ),
        math([
          "standard error  =  σ / √N",
          "σ = spread of one payoff (₹45.83 in the toy),   N = number of paths",
          "paths needed for error ε:   N = (σ / ε)²",
        ], "The square-root law of Monte Carlo. The error falls as one over the square root of the number of samples."),
        p("The last line is the painful one. To make the error 10 times smaller you need 10² = 100 times as many paths. To make it 100 times smaller you need 10,000 times as many. Each extra digit of accuracy costs a factor of 100 in computer time. Real contracts make this worse, because one path can involve hundreds of dates and several linked prices, so each path is itself an expensive calculation."),
        p("To give a sense of scale from a published source: Chakrabarti and colleagues, writing from Goldman Sachs, the University of Maryland and IBM, note in an appendix of their 2020 paper that pricing an autocallable (a contract that ends early if prices pass certain levels on set dates) can take five to ten seconds with classical Monte Carlo using at least forty thousand paths. Dividing gives 125 to 250 microseconds per path, which is our arithmetic on their figures. With 40,000 paths the standard error is σ/200, because √40,000 = 200."),
        callout("Where the comparison breaks down", "Rolling a die is a good picture of sampling, but real paths are not independent dice in one important sense: banks use tricks such as variance reduction and cleverly spread-out random numbers that make the error fall faster than the plain square-root law in some cases. The quantum speed-up has to be measured against those improved methods, not against the textbook version."),
        h3("A two-qubit picture of sampling"),
        p("A quantum computer can hold a whole probability distribution at once. Here is the smallest honest example. Picture a share that starts at ₹100 and on each of two days moves up 10% with probability 0.4 or down 10% with probability 0.6 (illustration). There are four possible two-day stories, and a qubit (quantum bit) can stand for each day: 1 means the price went up that day, 0 means down."),
        table(
          ["Day 2 (q1)", "Day 1 (q0)", "Readout q1q0", "Probability", "Final price", "Digital option pays?"],
          [
            ["down", "down", "00", "0.6 × 0.6 = 0.36", "100 × 0.9 × 0.9 = ₹81", "No"],
            ["down", "up", "01", "0.4 × 0.6 = 0.24", "100 × 1.1 × 0.9 = ₹99", "No"],
            ["up", "down", "10", "0.6 × 0.4 = 0.24", "100 × 0.9 × 1.1 = ₹99", "No"],
            ["up", "up", "11", "0.4 × 0.4 = 0.16", "100 × 1.1 × 1.1 = ₹121", "Yes, ₹100"],
          ],
          "The two-day price tree. The readout column lists q1 first and q0 last, the order the widget uses. Expected final price ₹96.04; the option worth ₹100 × 0.16 = ₹16. QuantumAtlas calculation.",
        ),
        circuit({
          title: "Two qubits holding a two-day price tree",
          n: 2,
          cols: [[g.RY(0, UP), g.RY(1, UP)]],
          shots: 1024,
          predict: "Each RY rotation by 1.36944 rad sets its qubit to read 1 with probability 0.4 (an up day). q0 is day 1 and q1 is day 2. Results show q0 as the rightmost bit, so 01 means day 1 up and day 2 down. Which outcome pays the ₹100 digital option, and how often should it appear in 1,024 shots?",
          explain: "The exact probabilities are 00: 0.36, 01: 0.24, 10: 0.24, 11: 0.16, so about 164 of 1,024 shots should read 11, the only path that ends above ₹100. Each shot is one random path, so counting shots is ordinary Monte Carlo with the same square-root law: with 1,024 shots the estimate of 0.16 has a standard error of about 0.011. The quantum gain comes only from amplitude estimation, which repeats a reflection circuit instead of simply measuring many times; this widget does not do that. QuantumAtlas simulation.",
        }),
        p("The widget makes a point that is easy to miss. Holding all four paths in superposition (a blend of possibilities that a measurement turns into one definite outcome) does not by itself give the average. Measure the qubits and you get one path, just like one roll of a die. To beat the square-root law, the algorithm has to use interference over repeated rounds, which is what the next section describes."),
      ],
    },
    {
      id: "amplitude-estimation",
      heading: "Amplitude estimation: one extra digit for 10 times the work",
      blocks: [
        p("Amplitude estimation is a quantum algorithm that estimates a probability, such as the 0.3 chance that our toy option pays, with far fewer uses of the simulation than sampling needs. It was introduced by Brassard, Høyer, Mosca and Tapp, and it reuses the trick behind Grover’s search algorithm: a pair of reflections that turns the quantum state by a fixed angle each time, where that angle encodes the probability you want. Measuring the angle precisely tells you the probability precisely. The lessons Quantum Amplitude Estimation Explained and Quantum Speed-Ups for Monte Carlo go through the circuits; here we only need the result."),
        math([
          "classical Monte Carlo:     error ≈ σ / √N        →   N ≈ (σ / ε)²",
          "amplitude estimation:     error ≈ c / M          →   M ≈ c / ε",
          "M = number of uses of the quantum simulation circuit (often called oracle calls)",
        ], "The headline comparison. N grows with the square of the accuracy, M only in proportion to it."),
        p("For the toy option I used the error bound that Brassard and colleagues prove in their Theorem 12: with exactly M calls, the estimate of the probability a is off by at most 2π√(a(1 − a))/M + π²/M², with probability at least 8/π² ≈ 0.81. For a = 0.3 the first term is 2.8793/M, which is ₹287.93/M in rupees on a ₹100 payoff. I solved the full bound for M at each target error and compared with the classical paths needed for one standard error."),
        table(
          ["Target error", "Classical paths (σ/ε)²", "Quantum calls M", "Ratio classical ÷ quantum"],
          [
            ["₹1", "2,100", "291", "7.2"],
            ["₹0.10", "210,000", "2,883", "73"],
            ["₹0.01", "21,000,000", "28,797", "729"],
            ["₹0.001", "2,100,000,000", "287,935", "7,293"],
          ],
          "Toy digital option (₹100 payoff, probability 0.3, true price ₹30). Classical column: one standard error, about 68% confidence. Quantum column: the amplitude-estimation bound at 81% confidence. The two confidence levels differ, so treat the ratios as an illustration of the trend. QuantumAtlas calculation in NumPy.",
        ),
        p("Read the table down a column. Each row asks for 10 times more accuracy. The classical paths grow by a factor of 100 per row; the quantum calls grow by a factor of 10. That is what people mean by a quadratic speed-up: the quantum count grows like the square root of the classical count. For this toy the link is exact apart from the small π²/M² term: M ≈ 2π√N, and indeed √2,100,000,000 ≈ 45,826 and 2π × 45,826 ≈ 287,930."),
        example(
          "Why the gap only matters at high accuracy",
          "At ₹1 accuracy the quantum method saves a factor of about 7 in the number of calls.",
          "At ₹0.001 accuracy it saves a factor of about 7,300.",
          "But no trader needs a ₹30 contract priced to a tenth of a paisa. If ₹0.10 (a third of one percent of the price) is good enough, the saving is about 73 times in calls, before we ask how long each call takes.",
          "So the advantage is real in the count, and it grows with the accuracy demanded, but the accuracy a business needs caps how much of it is usable.",
        ),
        callout("What this does not mean", "The table compares counts of simulation runs, not seconds. A classical path on a modern processor takes microseconds and millions can run side by side on graphics cards. A quantum call on an error-corrected machine is a long chain of slow, carefully protected operations. The next section puts time back in."),
      ],
    },
    {
      id: "where-advantage-goes",
      heading: "Where the advantage goes: slow, error-corrected calls",
      blocks: [
        p("Amplitude estimation needs long circuits run without mistakes, so it needs a fault-tolerant quantum computer: one that uses error correction to bundle many noisy physical qubits into each reliable logical qubit. The price is speed. Each protected operation takes many rounds of checking, and one kind of operation, the T gate, is especially costly to make. Resource estimates therefore count T gates, and the T-depth: the number of T-gate layers that must happen one after another, which sets the running time."),
        p("Chakrabarti and colleagues did this count for two real contract types, an autocallable and a target accrual redemption forward (TARF). Their Table 1 and abstract report the following resources for their best method, which they call re-parameterisation and which combines pre-trained variational circuits with fault-tolerant computing. Their table caption sets a target error of 2 × 10⁻³, measured relative to a payoff scale defined in the paper."),
        table(
          ["Contract", "Logical qubits", "T-count (total T gates)", "T-depth (sequential T layers)"],
          [
            ["Autocallable", "8,000", "1.2 × 10¹⁰", "5.4 × 10⁷"],
            ["TARF", "11,500", "9.8 × 10⁹", "8.2 × 10⁷"],
          ],
          "Resources reported by Chakrabarti, Krishnakumar, Mazzola, Stamatopoulos, Woerner and Zeng (arXiv 2012.03819, Quantum 5, 463, 2021) for their re-parameterisation method. These are the authors’ estimates, not measurements.",
        ),
        p("In the same paper they set a target of one second for pricing an autocallable, to compete with the five to ten seconds of classical Monte Carlo, and they note that current estimates target logical clock rates around 10 kHz (ten thousand protected steps per second). Their paper also shows that a more direct method fails outright for these contracts: its normalisation leads to estimated errors of at least 10⁴³ for the autocallable."),
        example(
          "How long would 54 million layers take?",
          "Assume, as a simplification, one T layer per logical clock tick.",
          "At 10 kHz: 5.4 × 10⁷ ÷ 10⁴ = 5,400 seconds = 1.5 hours for one price. The classical benchmark is 5 to 10 seconds.",
          "To finish in one second: 5.4 × 10⁷ layers per second, about 54 million per second.",
          "Stamatopoulos, Mazzola, Woerner and Zeng, in a later paper, summarise the Chakrabarti estimate as needing a logical clock rate of 50 MHz (50 million steps per second). Against 10 kHz that is a gap of 50,000,000 ÷ 10,000 = 5,000 times.",
          "For the TARF, 8.2 × 10⁷ layers at 10 kHz would take 8,200 seconds, about 2.3 hours.",
        ),
        h3("A toy crossover calculation"),
        p("We can see the same effect with the toy option. Suppose, purely as an illustration, that a classical path costs 1 microsecond and one quantum call costs 10 milliseconds. Classical time is (₹45.83/ε)² × 10⁻⁶ s and quantum time is (₹287.93/ε) × 0.01 s. Setting them equal gives ε = ₹0.00073. At ₹0.10 accuracy the classical run takes 0.21 seconds and the quantum run 28.8 seconds; at ₹0.01 the classical run takes 21 seconds and the quantum run 288 seconds. The quantum computer only wins below an error of about 0.0024% of the ₹30 price, and if the classical job is spread over 1,000 processor cores, the crossover moves 1,000 times further away, to ₹0.00000073."),
        callout("The lesson of the numbers", "A quadratic speed-up in the number of calls is real mathematics. Whether it becomes a faster answer depends on the speed of each call, the accuracy a business actually needs, and how well the classical side can run in parallel. Today all three point the same way: classical wins comfortably. The Resource Estimation lesson shows how such counts are built."),
      ],
    },
    {
      id: "risk",
      heading: "Risk and the “greeks”",
      blocks: [
        p("A bank wants more than a price. It wants to know how the price changes if the market moves: how much the value shifts if the share price rises by a rupee, if volatility (how wildly prices swing) rises, or if interest rates change. These sensitivities are nicknamed the greeks, because traders label them with Greek letters such as delta and vega."),
        p("The simple classical way is bump and revalue: nudge one input up, price again, nudge it down, price again, and compare. With central differences, each greek needs two extra pricings. Four greeks need 1 + 2 × 4 = 9 full Monte Carlo runs, ten greeks need 21, and twenty need 41. Banks use smarter methods too, but the cost still grows with the number of sensitivities."),
        p("Stamatopoulos, Mazzola, Woerner and Zeng, from Goldman Sachs and IBM Quantum according to the first page of their paper, propose a quantum method for these sensitivities. Their abstract reports a quadratic advantage in accuracy, as for pricing, and a second quadratic gain in the number of greeks from quantum gradient estimation. Combined, they estimate that the logical clock rate needed for an advantage falls from the 50 MHz they attribute to Chakrabarti and colleagues to 7 MHz, assuming four greeks, which they call a modest number by industry standards. They add that with enough hardware the work could be split across 60 quantum processors, each needing about 100 kHz."),
        table(
          ["Scenario (authors’ estimates)", "Logical clock rate needed", "Times the 10 kHz figure"],
          [
            ["Pricing alone (Chakrabarti et al., as summarised by Stamatopoulos et al.)", "50 MHz", "5,000"],
            ["Price plus four greeks (Stamatopoulos et al.)", "7 MHz", "700"],
            ["Same work split over 60 processors (Stamatopoulos et al.)", "about 100 kHz each", "10"],
          ],
          "Rates are the authors’ estimates. The last column is our division by the roughly 10 kHz logical clock rate that Chakrabarti et al. cite as a current target.",
        ),
        p("Notice that 50 ÷ 7 ≈ 7.1, the factor of about 7 the authors report. Even the most favourable line, sixty machines at 100 kHz each, asks for ten times the clock rate cited as a current target, on machines with thousands of logical qubits that do not yet exist."),
      ],
    },
    {
      id: "portfolio-qubo",
      heading: "Portfolio choice as a yes-or-no puzzle",
      blocks: [
        p("Choosing a portfolio means deciding what to hold so that expected return is high and risk (how much the value could swing) is low. In the classic mean-variance version you score each portfolio by risk minus return, with a dial called risk aversion that sets how much you dislike risk. Real versions add rules: hold exactly so many assets, stay within a budget, limit any one sector."),
        p("Quantum optimisers want the problem in a particular shape called a QUBO, short for quadratic unconstrained binary optimisation. Binary means every decision is a yes-or-no switch, xᵢ = 1 (hold asset i) or 0 (do not). Quadratic means the score can include products of two switches, which is how risk enters: two assets that tend to move together add extra risk when held together. Unconstrained means there are no separate rules, so any rule has to be folded into the score as a penalty that makes rule-breaking portfolios look bad."),
        p("Here is a four-asset example I made up. Assets A, B, C and D have expected yearly returns of 8%, 12%, 10% and 7% and volatilities (yearly swings, measured as a standard deviation) of 15%, 25%, 20% and 10%. Their correlations, which say how much they move together on a scale from −1 to 1, are A–B 0.3, A–C 0.4, A–D 0.1, B–C 0.5, B–D 0 and C–D 0.2. The rule is: hold exactly two, half your money in each. The risk-aversion dial is set to 2."),
        math([
          "score(x) = 2 × (portfolio variance) − (portfolio return) + P × (x_A + x_B + x_C + x_D − 2)²",
          "each held asset gets weight ½;   variance = Σᵢ Σⱼ wᵢ wⱼ × (covariance of i and j)",
          "lower score is better;   P = penalty strength",
        ], "The toy portfolio as a QUBO. The last term is zero when exactly two assets are held and positive otherwise."),
        table(
          ["Pair held", "Expected return", "Risk (volatility)", "Score (lower is better)"],
          [
            ["B + D", "9.50%", "13.46%", "−0.05875 (best)"],
            ["A + D", "7.50%", "9.42%", "−0.05725"],
            ["C + D", "8.50%", "12.04%", "−0.05600"],
            ["A + C", "9.00%", "14.71%", "−0.04675"],
            ["A + B", "10.00%", "16.39%", "−0.04625"],
            ["B + C", "11.00%", "19.53%", "−0.03375"],
          ],
          "All six portfolios that obey the rule, scored by 2 × variance − return. Illustrative numbers. QuantumAtlas calculation in NumPy over all 16 on/off patterns.",
        ),
        p("The winner is B with D. B has the highest return but is risky; D is calm and does not move with B at all (correlation 0), so the pair keeps most of B’s return with much less swing. Notice that the highest-return pair, B with C, comes last, because B and C tend to fall together."),
        example(
          "Why the penalty matters",
          "Without the penalty term, the best of all 16 patterns is A + B + D, scoring −0.07475. With three halves it puts 150% of your money to work, which breaks the rule.",
          "With P = 1, that pattern gets 1 × (3 − 2)² = 1 added and scores +0.92525, so B + D wins again.",
          "How small can P be? A + B + D must score worse than −0.05875, so P must exceed −0.05875 − (−0.07475) = 0.016. Checking every rule-breaking pattern, 0.016 is the binding case.",
          "With P = 0.01 the puzzle would return A + B + D (−0.06475), a portfolio that breaks the rule. Choosing penalties is a real practical difficulty.",
        ),
        p("Four assets give only 2⁴ = 16 patterns, so a laptop checks them all instantly. With 50 assets there are 2⁵⁰ ≈ 1.13 × 10¹⁵ patterns, and even “exactly 10 of 50” leaves 10,272,278,170. That growth is why people hope quantum optimisers can help. But the number of patterns is not the same as the difficulty: classical solvers rarely list every option, because they can rule out whole groups of bad portfolios at once."),
      ],
    },
    {
      id: "qaoa-annealing",
      heading: "QAOA and quantum annealing: what they do, and the honest status",
      blocks: [
        p("Once a problem is a QUBO, each pattern of switches has a score, and the score can be turned into the energy of a set of qubits. The best portfolio becomes the lowest-energy state. Two quantum approaches try to find it."),
        ul(
          "Quantum annealing: start the qubits in an easy lowest-energy state and slowly change the machine’s settings until the energy landscape matches your puzzle. If the change is slow enough and nothing disturbs the qubits, they stay near the lowest-energy state and you read off a good answer. The Annealing versus Gate Models and Adiabatic Quantum Computing lessons explain this.",
          "QAOA, the quantum approximate optimisation algorithm: on a gate-based machine, alternate layers that apply the puzzle’s scores as phases with layers that mix the possibilities, and let a classical optimiser tune the layer settings. The QAOA lesson works through it for a graph-cutting puzzle.",
        ),
        p("Both are heuristics: methods that often give good answers but come with no guarantee of beating classical ones. Brandhofer and colleagues wrote a practical guide to portfolio optimisation with several QAOA variants, framed as a quadratic binary problem with a limit on how many assets are held. Their abstract says the literature often skips technical details needed in practice, compares choices of circuit and of classical optimiser, studies how limited measurement repetitions, gate errors and readout errors affect the results on today’s noisy hardware, and proposes a way to sort portfolio instances into easy and hard. That is a careful engineering study, not a claim of advantage."),
        p("The Herman survey’s full text is blunter: none of the algorithms it discusses, run on noisy intermediate-scale quantum (NISQ) devices, provides a decisive advantage. It also notes that training variational quantum algorithms is itself NP-hard, a computer-science label for problems believed to have no fast general solution."),
        callout("What this does not mean", "A demonstration in which a quantum computer picks the best portfolio from a handful of assets shows that the pipeline works. It does not show an advantage, because a laptop finds the same answer by listing every option in a fraction of a second. An advantage claim needs a problem size where the best classical solvers struggle, a fair time comparison and an answer quality at least as good. The Judging Quantum Advantage Claims lesson gives a checklist."),
      ],
    },
    {
      id: "machine-learning",
      heading: "Machine learning, fraud, and the dequantisation reality check",
      blocks: [
        p("Fraud detection and credit scoring are pattern-spotting jobs: learn from past examples which transactions or customers look unusual. Quantum machine learning proposes models built from quantum circuits, and some early algorithms promised exponential speed-ups, meaning the quantum time would grow far more slowly with data size than any classical method."),
        p("A famous case shows why such promises need checking. Kerenidis and Prakash had proposed a quantum algorithm for recommendation systems, the kind of system that suggests products to customers, and it was considered one of the strongest candidates for a provable exponential quantum speed-up in machine learning. In 2018 Ewin Tang gave a classical algorithm that, given the data in a structure allowing certain sampling operations, runs in time polynomial in the rank (roughly, the number of hidden factors) and only logarithmic in the size of the data. Her abstract concludes that this is only polynomially slower than the quantum algorithm, so the exponential speed-up disappears. Classical methods built from quantum ideas like this are called quantum-inspired, and removing a speed-up this way is called dequantisation."),
        example(
          "Why logarithmic growth is such a big deal",
          "Suppose a data set has n = 10⁹ entries (one billion rows).",
          "A method whose time grows in proportion to n does about 10⁹ units of work.",
          "A method whose time grows like log₂ n does about log₂ 10⁹ ≈ 29.9 units, times whatever constant and rank factors apply.",
          "The quantum recommendation algorithm promised the second kind of growth. Tang showed a classical method can also have it, given the same kind of data access. Both still pay polynomial costs in the rank and accuracy, which can be large.",
        ),
        p("The lesson for finance is not that quantum machine learning is useless. It is that every claimed speed-up has to be compared with the best classical method given the same access to data, and that loading large classical data sets into a quantum computer is itself a serious cost. The Quantum Machine Learning and QRAM and Data Loading lessons cover both points."),
      ],
    },
    {
      id: "bank-reports",
      heading: "What banks have publicly reported",
      blocks: [
        p("Several large financial firms run quantum research teams and publish results. Below are three kinds of public output, each labelled for what it is. None is a report of quantum computers running a bank’s everyday pricing or trading."),
        table(
          ["Firm and partners", "What was reported", "Kind of evidence", "Key numbers (as reported)"],
          [
            ["JPMorgan Chase with Quantinuum, Argonne, Oak Ridge and UT Austin", "Certified random numbers from a remote quantum computer", "Peer-reviewed experiment (Nature, 2025)", "56-qubit trapped-ion machine; 71,313 bits of entropy certified; classical verification at a combined 1.1 × 10¹⁸ operations per second"],
            ["HSBC with IBM", "Better prediction of whether a bond quote will be filled", "Company press release, 25 September 2025", "“Up to 34 percent” improvement over common classical techniques, using IBM Heron"],
            ["Goldman Sachs with IBM (and University of Maryland)", "How big a quantum computer must be to price and risk-manage derivatives", "Resource-estimate papers", "8,000 logical qubits and T-depth 5.4 × 10⁷ for one autocallable price; 50 MHz → 7 MHz with greeks"],
          ],
          "Sources: Liu et al. arXiv 2503.20498 and the JPMorgan Chase technology blog; the HSBC media release; Chakrabarti et al. and Stamatopoulos et al. Figures are the authors’ or companies’ own.",
        ),
        h3("Certified randomness (JPMorgan Chase and partners)"),
        p("Liu, Shaydulin, Niroula, DeCross and co-authors report in their abstract that a client sent challenge circuits, built from a small random seed, to Quantinuum’s 56-qubit H2-1 trapped-ion computer, accessed remotely, and checked the answers on several supercomputers. The certification holds against a restricted class of realistic near-term adversaries and under extra assumptions, which the abstract states. The JPMorgan Chase blog post adds that the quantum computer took about 2 seconds per circuit while the largest supercomputer would need about 100 seconds to simulate one, and that answers had to come back within 2.5 seconds. Its suggested uses are lotteries, jury selection, encryption and privacy-preserving machine learning; it does not name a trading use."),
        example(
          "Putting the randomness numbers in everyday units",
          "71,313 bits ÷ 8 bits per byte = 8,914 bytes, about 8.9 kilobytes, roughly the size of a short text file.",
          "The time margin in the blog post: about 100 seconds to simulate against about 2 seconds to run is a factor of 100 ÷ 2 = 50.",
          "The verification needed supercomputers working at 1.1 × 10¹⁸ operations per second, so this is a scientific demonstration of a protocol, not a cheap source of random numbers yet.",
        ),
        h3("Bond-trading predictions (HSBC and IBM)"),
        p("HSBC’s release says that a hybrid of quantum and classical computing, using IBM’s Heron processor, delivered up to a 34 percent improvement in predicting how likely a trade would be filled at a quoted price, in requests for quote in the European corporate bond market, compared with common classical techniques. HSBC calls it the world’s first known empirical evidence of the potential value of current quantum computers for such trading problems. These are the company’s claims. The release gives no average gain, baseline details or error bars, and “up to” signals the best result among the tests run."),
        callout("How to read a bank’s quantum announcement", "Ask five questions. Is it a press release or a paper with methods? Is the number a best case (“up to”) or an average? What exactly was the classical baseline, and was it tuned as hard as the quantum method? Which part of the work ran on the quantum processor? Has anyone outside the firm reproduced it? Investor-facing context is covered, as education only, in Quantum Computing Stocks Explained."),
      ],
    },
    {
      id: "encryption",
      heading: "The risk that is already real: encryption",
      blocks: [
        p("Every speed-up so far in this lesson is a possibility. One finance issue is a practical task today. Online banking, card payments and messages between banks rely on public-key cryptography, and a large enough fault-tolerant quantum computer running Shor’s algorithm could break the widely used RSA and elliptic-curve methods. No machine today can do this, but replacing cryptography across a bank’s systems takes years."),
        p("On 13 August 2024 the US National Institute of Standards and Technology (NIST) released its first three finalised post-quantum standards: FIPS 203 (ML-KEM, for setting up shared keys), FIPS 204 (ML-DSA, for digital signatures) and FIPS 205 (SLH-DSA, a backup signature method built on different mathematics). NIST urged system administrators to start integrating them immediately, and its release notes that some experts predict a code-breaking quantum computer could appear within a decade. That is a prediction by unnamed experts, reported by NIST, not a NIST forecast of its own."),
        example(
          "A simple planning sum (illustration)",
          "Let x be how many years some data must stay secret, y how many years a migration to new cryptography takes, and z how many years until a code-breaking quantum computer exists.",
          "Data encrypted today and recorded by an eavesdropper could be read in z years. If x + y > z, some data will still need protection after it can be broken.",
          "Example: loan records that must stay private for 10 years and a 5-year migration give x + y = 15. Any z under 15 years is a problem, so the work has to start well before the machine exists.",
        ),
        p("The Post-Quantum Cryptography, Explained Simply lesson covers this in everyday terms, the NIST standards lesson covers the algorithms, and Will Quantum Computers Break Bitcoin applies the same reasoning to cryptocurrencies."),
      ],
    },
    {
      id: "faq",
      heading: "Quick questions",
      blocks: [
        h3("Can a quantum computer predict share prices?"),
        p("No. The finance algorithms in this lesson compute averages, probabilities and best choices under a model that someone has to supply. A wrong model gives a wrong answer faster."),
        h3("Are banks using quantum computers for daily trading?"),
        p("None of the sources opened for this lesson describes that. They describe research papers, resource estimates, one peer-reviewed randomness experiment and one company-reported trial."),
        h3("When might the pricing speed-up become practical?"),
        p("The sources give no date. Chakrabarti and colleagues describe their requirements as beyond current systems and offer them as a roadmap. Before advantage arrives, error-corrected machines need thousands of logical qubits and protected clock rates well above the roughly 10 kHz cited as a current target."),
        h3("Should I invest in quantum computing because of finance uses?"),
        p("This site does not give investment advice. Quantum Computing Stocks Explained describes, for education only, how to read company reports and their risks."),
      ],
    },
    {
      id: "practice",
      heading: "Practice",
      blocks: [
        p("Try each question before opening the answer. All numbers are illustrations unless a source is named."),
        check(
          [
            "A digital option pays ₹200 with probability 0.5. What is the spread σ of one payoff, and the standard error with 10,000 paths?",
            "σ = ₹200 × √(0.5 × 0.5) = ₹200 × 0.5 = ₹100. Standard error = ₹100 ÷ √10,000 = ₹100 ÷ 100 = ₹1.",
          ],
          [
            "For the same option, how many paths give a standard error of ₹0.25?",
            "N = (σ/ε)² = (100 ÷ 0.25)² = 400² = 160,000 paths.",
          ],
          [
            "A classical simulation needs 4,000,000 paths for some accuracy. How many does it need for twice the accuracy? How does an amplitude-estimation count change?",
            "Halving the error multiplies the paths by 2² = 4, so 16,000,000. The amplitude-estimation count is roughly proportional to 1/ε, so it only doubles.",
          ],
          [
            "In the toy table, the quantum count satisfied M ≈ 2π√N. If N = 1,000,000, what is M and the ratio N ÷ M?",
            "√N = 1,000, so M ≈ 2π × 1,000 ≈ 6,283. Ratio = 1,000,000 ÷ 6,283 ≈ 159. The ratio itself grows like √N, which is why the saving grows with accuracy.",
          ],
          [
            "Chakrabarti et al. report a T-depth of 5.4 × 10⁷ for one autocallable. How long would it take at a logical clock rate of 1 MHz, assuming one T layer per tick?",
            "5.4 × 10⁷ ÷ 10⁶ = 54 seconds, still slower than the 5 to 10 seconds of classical Monte Carlo the paper cites. At 10 kHz it would be 5,400 seconds, or 1.5 hours.",
          ],
          [
            "With bump-and-revalue using central differences, how many full pricings do six greeks need?",
            "One base price plus two per greek: 1 + 2 × 6 = 13 pricings.",
          ],
          [
            "How many ways are there to choose exactly 3 of 6 assets? How many on/off patterns does a QUBO with 6 switches have?",
            "C(6, 3) = 6 × 5 × 4 ÷ (3 × 2 × 1) = 20 portfolios. All patterns: 2⁶ = 64. The other 44 must be pushed away by the penalty.",
          ],
          [
            "In the four-asset puzzle, why does a penalty strength of P = 0.01 fail?",
            "A + B + D scores −0.07475 without penalty. With P = 0.01 it scores −0.07475 + 0.01 × (3 − 2)² = −0.06475, which is lower than the best legal score of −0.05875 for B + D. The puzzle would pick the illegal three-asset portfolio. P must exceed 0.016.",
          ],
          [
            "Change the two-day widget so each day goes up with probability 0.5. What is the chance of reading 11, the option’s value, and the expected count of 11 in 1,024 shots?",
            "P(11) = 0.5 × 0.5 = 0.25, so the ₹100 digital option is worth ₹25, and about 0.25 × 1,024 = 256 shots should read 11. Each RY angle would be 2·asin(√0.5) = π/2.",
          ],
          [
            "A release says a method gave “up to” a 34% improvement. Name two facts you would need before judging it.",
            "For example: the average improvement over all tests (not just the best), and the exact classical baseline and how carefully it was tuned. Error bars, which part ran on quantum hardware, and independent replication also matter.",
          ],
          [
            "Records must stay secret for 7 years and migration to new cryptography takes 4 years. Within how many years would a code-breaking quantum computer put some records at risk?",
            "x + y = 7 + 4 = 11. If such a machine arrives in fewer than 11 years, some records protected by today’s cryptography would still need secrecy after they could be read.",
          ],
        ),
      ],
    },
  ],
  refs: [
    {
      title: "A Threshold for Quantum Advantage in Derivative Pricing",
      url: "https://arxiv.org/abs/2012.03819",
      publisher: "arXiv (S. Chakrabarti, R. Krishnakumar, G. Mazzola, N. Stamatopoulos, S. Woerner, W. J. Zeng); Quantum 5, 463 (2021)",
      note: "Opened 23 December 2026. Abstract page and full text (arxiv.org/pdf/2012.03819) both opened. Checked the abstract’s 8k logical qubits, T-depth of 54 million and the order-of-a-second runtime target; the first-page affiliations (Goldman, Sachs & Co., University of Maryland, IBM Quantum); Table 1 resources for re-parameterisation (autocallable 1.2 × 10¹⁰ T-count, 5.4 × 10⁷ T-depth, 8k qubits; TARF 9.8 × 10⁹, 8.2 × 10⁷, 11.5k) and the Riemann-sum normalisation errors of at least 10⁴³ and 10¹⁸; the 2 × 10⁻³ target in the Table 1 caption; the Section 6 one-second target and the statement that current estimates target logical clock rates around 10 kHz; and the appendix remark that autocallables can take five to ten seconds with at least forty thousand classical paths.",
    },
    {
      title: "Quantum Amplitude Amplification and Estimation",
      url: "https://arxiv.org/pdf/quant-ph/0005055",
      publisher: "arXiv (G. Brassard, P. Høyer, M. Mosca, A. Tapp), full text",
      note: "Opened 23 December 2026. Abstract page and full text opened. Checked that the abstract presents amplitude estimation as combining ideas from Grover’s and Shor’s algorithms, and Theorem 12: the estimate satisfies |ã − a| ≤ 2πk√(a(1 − a))/M + k²π²/M² with probability at least 8/π² for k = 1, using exactly M evaluations.",
    },
    {
      title: "Quantum computing for finance",
      url: "https://arxiv.org/abs/2201.02773v4",
      publisher: "arXiv (D. Herman, C. Googin, X. Liu, A. Galda, I. Safro, Y. Sun, M. Pistoia, Y. Alexeev)",
      note: "Opened 23 December 2026. Abstract page and full text (arxiv.org/pdf/2201.02773v4) opened. Checked the grouping into stochastic modelling, optimisation and machine learning with derivative pricing, risk, portfolio optimisation, natural language processing and fraud detection as examples; the abstract’s statement that finance is estimated to be the first sector to benefit; and in the full text the Section 3.3 statement that none of the discussed algorithms on NISQ devices provides a decisive advantage and the Section 4.7 remarks that variational algorithms are heuristic and their training NP-hard.",
    },
    {
      title: "Benchmarking the performance of portfolio optimization with QAOA",
      url: "https://arxiv.org/abs/2207.10555v1",
      publisher: "arXiv (S. Brandhofer, D. Braun, V. Dehn, G. Hellstern, M. Hüls, Y. Ji, I. Polian, A. S. Bhatia, T. Wellens)",
      note: "Opened 23 December 2026. Abstract page only. Checked the framing of portfolio selection as a quadratic binary problem with a limit on the number of assets, the comparison of circuit choices and classical optimisers, the study of finite sampling, gate errors and readout errors on NISQ hardware, and the proposed easy/hard classification of instances.",
    },
    {
      title: "Towards Quantum Advantage in Financial Market Risk using Quantum Gradient Algorithms",
      url: "https://arxiv.org/abs/2111.12509v2",
      publisher: "arXiv (N. Stamatopoulos, G. Mazzola, S. Woerner, W. J. Zeng); Quantum (2022)",
      note: "Opened 23 December 2026. Abstract page and full text (arxiv.org/pdf/2111.12509) opened. Checked the first-page affiliations (Goldman, Sachs & Co.; IBM Quantum), the quadratic advantages in error and in the number of greeks, the reduction of the required logical clock rate from 50 MHz (their summary of Chakrabarti et al.) to 7 MHz assuming four greeks, and the option of 60 QPUs at about 100 kHz each.",
    },
    {
      title: "Certified randomness using a trapped-ion quantum processor",
      url: "https://arxiv.org/abs/2503.20498",
      publisher: "arXiv (M. Liu, R. Shaydulin, P. Niroula, M. DeCross and co-authors); DOI 10.1038/s41586-025-08737-1",
      note: "Opened 23 December 2026. Abstract page only. Checked the 56-qubit Quantinuum H2-1 accessed remotely, challenge circuits generated from a small seed, security against a restricted class of realistic near-term adversaries, classical verification on multiple supercomputers at a combined sustained 1.1 × 10¹⁸ floating-point operations per second, and 71,313 bits of certified entropy.",
    },
    {
      title: "Harnessing Quantum Computing for Certified Randomness",
      url: "https://www.jpmorganchase.com/about/technology/news/certified-randomness",
      publisher: "JPMorganChase Global Technology Applied Research",
      note: "Opened 23 December 2026. Checked the date (26 March 2025), that the work is published in Nature, the partners (Quantinuum, Oak Ridge, Argonne, UT Austin), about 2 seconds per circuit on the quantum computer against about 100 seconds for the largest supercomputer to simulate it, the 2.5-second return deadline, at least 71,313 bits certified, and the listed example uses (lotteries, jury selection, encryption, private machine learning).",
    },
    {
      title: "HSBC demonstrates world’s first-known quantum-enabled algorithmic trading with IBM",
      url: "https://www.hsbc.com/news-and-views/news/media-releases/2025/hsbc-demonstrates-worlds-first-known-quantum-enabled-algorithmic-trading-with-ibm",
      publisher: "HSBC media release",
      note: "Opened 23 December 2026. Checked the date (25 September 2025), the claim of up to a 34 percent improvement in predicting how likely a trade would be filled at a quoted price versus common classical techniques, the setting (requests for quote in the European corporate bond market), the use of IBM Heron and multiple IBM quantum computers, and the “first-known empirical evidence” wording. Treated as the companies’ claim.",
    },
    {
      title: "A quantum-inspired classical algorithm for recommendation systems",
      url: "https://arxiv.org/abs/1807.04271v3",
      publisher: "arXiv (E. Tang); DOI 10.1145/3313276.3316310",
      note: "Opened 23 December 2026. Abstract page only. Checked that it gives a classical analogue of the Kerenidis–Prakash quantum recommendation system, described as a strong candidate for an exponential speed-up, running in time polynomial in the rank and logarithmic in the matrix size given ℓ²-norm sampling access, and so only polynomially slower than the quantum algorithm.",
    },
    {
      title: "NIST Releases First 3 Finalized Post-Quantum Encryption Standards",
      url: "https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards",
      publisher: "National Institute of Standards and Technology (NIST)",
      note: "Opened 23 December 2026. Checked the date (13 August 2024), FIPS 203 (ML-KEM), FIPS 204 (ML-DSA) and FIPS 205 (SLH-DSA) and their roles, the call to start integrating them immediately, and the statement that some experts predict a code-breaking device could appear within a decade.",
    },
  ],
};
