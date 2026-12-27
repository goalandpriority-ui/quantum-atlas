import type { DeepProfile } from "../deepTypes";

export const quantumCoinFlipping: DeepProfile = {
  checkedOn: "December 27, 2026",
  sections: [
    {
      heading: "What Mayers, Lo and Chau ruled out in 1997, and why coin flipping survived",
      body: [
        "Bit commitment is the sealed-envelope task. In the commit phase Alice fixes a bit and gives Bob something that hides it; in the reveal phase she opens it, and Bob must be sure she could not have changed her mind. Perfect bit commitment would give perfect coin flipping at once: Alice commits to a, Bob announces b, Alice opens, and c = a ⊕ b. Bob cannot pick b with knowledge of a, and Alice cannot change a after seeing b.",
        "Dominic Mayers’s paper, first posted in May 1996 and published in Physical Review Letters in 1997, showed that no quantum bit commitment protocol can be unconditionally secure. His abstract states that the model covers all reasonable implementations in which the parties have not met before, including those that rely on special relativity. Lo and Chau reached the same conclusion in their 1997 paper and stated it for coin tossing as well: ideal quantum coin tossing is impossible.",
        "Both arguments use what Lo and Chau call an EPR-type attack. Instead of choosing a and preparing the matching state, Alice prepares an entangled state and keeps one part. If the protocol hides a perfectly from Bob, then Bob’s part looks the same whichever bit Alice later claims, and a local operation on her kept part can turn the honest state for a = 0 into the honest state for a = 1. Perfect hiding therefore means no binding at all. Lo and Chau note that the attack in general needs a quantum computer, but security that only holds against players without one is not unconditional.",
        "The theorems leave room. They say a protocol cannot be both perfectly hiding and perfectly binding, not that partial hiding and partial binding cannot coexist. A coin flip does not need a perfect envelope; it needs only that neither player can raise his or her chance of a chosen outcome too far above 1/2. Everything on this page lives in that gap between zero bias, which is impossible, and bias 1/2, which is what classical protocols give against an unbounded cheater.",
      ],
    },
    {
      heading: "Kitaev’s product bound and the trade-off it forces",
      body: [
        "Alexei Kitaev’s 2003 result, as Chailloux and Kerenidis state it in their 2009 paper, is a lower bound of 1/2 on the product of the two cheating probabilities: P*_A × P*_B ≥ 1/2 for any quantum strong coin-flipping protocol. Here P*_A is the largest probability with which a dishonest Alice, facing an honest Bob, can force the outcome she wants, and P*_B is the same for Bob. Kitaev’s bound holds for any number of rounds and any dimension of the quantum systems exchanged.",
        "Two consequences follow. If the protocol is fair, so that P*_A = P*_B, then each is at least 1/√2 ≈ 0.7071 and the bias is at least 1/√2 − 1/2 ≈ 0.2071. If the designers protect one player more, the other must pay: a protocol that holds Alice to 0.6 must let Bob reach at least 1/(2 × 0.6) ≈ 0.833. The table below gives the floor on Bob’s cheating probability for several values of Alice’s, computed from the product bound.",
        "Aharonov, Chailloux, Ganz, Kerenidis and Magnin stress that Kitaev’s proof does not apply to weak coin flipping. In the weak setting Alice only wants c = 0 and Bob only wants c = 1, so the bound on the product of their chances of forcing their own wins can be much smaller. That loophole is what Mochon exploited.",
      ],
      table: {
        caption: "Kitaev’s bound P*_A × P*_B ≥ 1/2: the smallest possible P*_B for a given P*_A (our arithmetic)",
        headers: ["Alice’s cheating probability P*_A", "Smallest allowed P*_B", "Larger of the two", "Bias of the protocol at best"],
        rows: [
          ["0.50 (Alice cannot cheat at all)", "1.000", "1.000", "0.500"],
          ["0.60", "0.833", "0.833", "0.333"],
          ["0.65", "0.769", "0.769", "0.269"],
          ["0.7071 (fair point)", "0.7071", "0.7071", "0.2071"],
          ["0.75", "0.667", "0.750", "0.250"],
          ["0.80", "0.625", "0.800", "0.300"],
          ["0.90", "0.556", "0.900", "0.400"],
          ["1.00 (Bob cannot cheat at all)", "0.500", "1.000", "0.500"],
        ],
      },
      after: [
        "The last column shows why the fair point matters: moving away from it in either direction raises the worse of the two cheating probabilities. A protocol that protects one party perfectly, at the top or bottom row, is no better than a classical protocol for the other.",
      ],
    },
    {
      heading: "Worked example traced: a three-message qutrit protocol with a tunable weight",
      body: [
        "We use a commit-and-reveal protocol on two qutrits, chosen for this page because every cheating probability can be computed exactly. The states are |ψ_a⟩ = √α|a⟩_A|a⟩_B + √(1 − α)|2⟩_A|2⟩_B for a = 0 or 1, with a weight α between 0 and 1. Alice keeps register A and sends B. The third level |2⟩ is the part that hides a: it is the same in both states.",
        "Bob’s reduced states are ρ₀ = diag(α, 0, 1 − α) and ρ₁ = diag(0, α, 1 − α). They commute, so the trace distance is D = α and the root fidelity is F(ρ₀, ρ₁) = 1 − α. All numbers below were computed in NumPy 2.5.3 and SciPy 1.18.1 on 27 December 2026.",
      ],
      bullets: [
        "Honest run with α = 1/2, a = 1, b = 0: Alice sends B; Bob sends 0; Alice announces 1 and sends A; Bob projects onto |ψ₁⟩ and passes with probability 1.000 (computed); the coin is c = 1 ⊕ 0 = 1. Over random a and b each value of c has probability 1/2.",
        "Cheating Bob, wanting c = 0: he measures B in the basis |0⟩, |1⟩, |2⟩. With probability α he sees 0 or 1 and learns a exactly; with probability 1 − α he sees 2 and guesses. His success is α + (1 − α)/2 = (1 + α)/2. At α = 1/2 that is 0.75, equal to the Helstrom value (1 + D)/2.",
        "Cheating Alice, wanting c = 0: she must later claim a = b. She sends B in the state σ = diag(s, s, 1 − 2s) with s = α/(2(2 − α)), keeping the purifying register. When b arrives she applies the Uhlmann rotation for ρ_b. Her pass probability for either claim is F(σ, ρ_b)² = (√(αs) + √((1 − α)(1 − 2s)))², which equals 1 − α/2 at this s. At α = 1/2, s = 1/6 and the pass probability is 0.7500.",
        "Certificate: the semidefinite programme for Alice’s best strategy maximises (1/2) Σ_b ⟨ψ_b|X_b|ψ_b⟩ over two-qutrit states X_b whose B-marginal is the same σ for both b. Its dual asks for matrices Y_b with (1/2)|ψ_b⟩⟨ψ_b| ≤ I ⊗ Y_b and Y₀ + Y₁ ≤ tI. The choice Y₀ = diag(t, 0, t/2), Y₁ = diag(0, t, t/2) with t = 1 − α/2 is feasible (checked by eigenvalues) and gives value t, so no strategy of Alice’s can beat 1 − α/2.",
        "Sanity check: 20,000 random states σ per value of α never exceeded the certified value (for α = 1/2 the best random σ reached 0.7448).",
      ],
      table: {
        caption: "Exact cheating probabilities of the qutrit protocol for seven weights α (our computation; primal and dual agree to 4 decimals)",
        headers: ["α", "Bob P*_B = (1 + α)/2", "Alice P*_A = 1 − α/2", "Product (Kitaev needs ≥ 0.5)", "Worse of the two", "Bias"],
        rows: [
          ["0.10", "0.5500", "0.9500", "0.5225", "0.9500", "0.4500"],
          ["0.25", "0.6250", "0.8750", "0.5469", "0.8750", "0.3750"],
          ["0.40", "0.7000", "0.8000", "0.5600", "0.8000", "0.3000"],
          ["0.50", "0.7500", "0.7500", "0.5625", "0.7500", "0.2500"],
          ["0.60", "0.8000", "0.7000", "0.5600", "0.8000", "0.3000"],
          ["0.75", "0.8750", "0.6250", "0.5469", "0.8750", "0.3750"],
          ["0.90", "0.9500", "0.5500", "0.5225", "0.9500", "0.4500"],
        ],
      },
      code: {
        caption: "Exact cheating probabilities for three weights. Run on 27 December 2026 with Python 3.13, NumPy 2.5.3 and SciPy 1.18.1.",
        lines: [
          "import numpy as np",
          "from scipy.linalg import eigh, eigvalsh",
          "def psi(c, a):                        # sqrt(a)|c,c> + sqrt(1-a)|2,2>",
          "    v = np.zeros(9); v[4*c] = np.sqrt(a); v[8] = np.sqrt(1 - a); return v",
          "def bob(v):                           # reduced state of the qutrit Bob holds",
          "    M = v.reshape(3, 3); return M.T @ M",
          "def fid(r, s):                        # root fidelity tr|sqrt(r) sqrt(s)|",
          "    w, U = eigh(r); q = (U * np.sqrt(np.clip(w, 0, None))) @ U.T",
          "    return np.sqrt(np.clip(eigvalsh(q @ s @ q), 0, None)).sum()",
          "for a in (0.25, 0.5, 0.75):",
          "    r0, r1 = bob(psi(0, a)), bob(psi(1, a))",
          "    pb = 0.5 + 0.25 * np.abs(eigvalsh(r0 - r1)).sum()     # Helstrom guess of a",
          "    s = a / (2 * (2 - a)); sig = np.diag([s, s, 1 - 2 * s])  # best commit for Alice",
          "    pa = 0.5 * (fid(sig, r0) ** 2 + fid(sig, r1) ** 2)    # Uhlmann pass rates",
          "    print(f'alpha={a:.2f}  P_B*={pb:.4f}  P_A*={pa:.4f}  product={pa*pb:.4f}')",
          "print(f'Kitaev floor 1/sqrt(2) = {1/np.sqrt(2):.4f}')",
          "# output:",
          "# alpha=0.25  P_B*=0.6250  P_A*=0.8750  product=0.5469",
          "# alpha=0.50  P_B*=0.7500  P_A*=0.7500  product=0.5625",
          "# alpha=0.75  P_B*=0.8750  P_A*=0.6250  product=0.5469",
          "# Kitaev floor 1/sqrt(2) = 0.7071",
        ],
      },
      after: [
        "Three things stand out. First, the exact formulas are simple: P*_B = (1 + D)/2 and P*_A = (1 + F)/2 with D = α and F = 1 − α, so the weight α moves protection from one player to the other one-for-one. Second, the fair point α = 1/2 gives 3/4 for both, the same value as Ambainis’s protocol, and 0.0429 above Kitaev’s floor. Third, the product (1 + α)(2 − α)/4 approaches 1/2 only at the extremes α → 0 and α → 1, where the protocol protects one player perfectly and the other not at all. So this family touches Kitaev’s bound only where it is useless.",
        "This example differs from the experiments’ protocols. Berlín and colleagues send qubits in one of four states and have Bob measure on arrival, which makes loss harmless; here Bob stores his qutrit until the reveal, which is simpler to analyse but not loss-tolerant.",
      ],
    },
    {
      heading: "From a weak flip to an optimal strong flip: the Chailloux–Kerenidis wrapper in numbers",
      body: [
        "Chailloux and Kerenidis’s 2009 construction is classical on the outside. Alice picks a random bit a and sends it to Bob. The players then run an unbalanced weak coin flip in which an honest Alice wins with probability z and an honest Bob with probability 1 − z. If Alice wins, both output a. If Bob wins, he chooses b, equal to a with some probability p and opposite otherwise, sends it, and both output b. If the weak flip aborts, so does the protocol. All the quantum power sits inside the weak flip, which they build by combining balanced weak flips recursively.",
        "With a perfect weak flip, Bob’s best cheat is easy to count. Whatever Alice announced, half the time it is already the value he wants and he simply lets her win; otherwise he must win the weak flip, which he can do with probability at most 1 − z. That gives P*_B = 1/2 + (1 − z)/2 = (2 − z)/2. The paper states Alice’s bound as P*_A ≤ 1/(2 − z − ε). Setting z = 2 − √2 ≈ 0.5858 makes both equal to 1/√2 ≈ 0.7071 when ε = 0.",
        "A quick consistency check of our own: if Alice announces the value she wants and wins the weak flip with probability at most z, her success is z + (1 − z)p, and the value of p that brings this down to 1/(2 − z) is p = (1 − z)/(2 − z) ≈ 0.2929 at z = 2 − √2. This p is our reading of how the pieces fit, not a number quoted from the paper.",
      ],
      table: {
        caption: "Cheating probabilities of the Chailloux–Kerenidis protocol, using the first-order forms the paper gives (our arithmetic)",
        headers: ["Bias ε of the weak flip inside", "Alice’s bound 1/√2 + √2ε", "Bob’s bound 1/√2 + ε", "Rounds, 2⌈log₂(1/ε)⌉N + 2 if log is base 2"],
        rows: [
          ["0 (ideal)", "0.7071", "0.7071", "not defined"],
          ["0.1", "0.8485", "0.8071", "8N + 2"],
          ["0.01", "0.7212", "0.7171", "14N + 2"],
          ["0.001", "0.7085", "0.7081", "20N + 2"],
        ],
      },
      after: [
        "N is the number of rounds of the weak protocol, and that is where the cost hides. Aharonov et al. bound Mochon-style weak protocols at O(log 1/ε) qubits but (1/ε)^O(1/ε) rounds. The strong protocol is therefore optimal in its bias, not in its length, and the first-order forms in the table are only accurate for small ε.",
      ],
    },
    {
      heading: "The bias race, 2000 to 2020",
      body: [
        "Progress on the two problems ran on separate tracks until the 2009 reduction joined them. The table collects the values reported in the papers opened for this page; the last column names the paper each value was taken from.",
      ],
      table: {
        caption: "Reported biases of quantum coin-flipping protocols (cheating probability = 1/2 + bias)",
        headers: ["Year", "Authors", "Type", "Bias", "Cheating probability", "Source used here"],
        rows: [
          ["2000", "Aharonov, Ta-Shma, Vazirani, Yao", "Strong", "just under 0.4143", "about 0.914", "History table of Aharonov et al."],
          ["early 2000s", "Ambainis; also Spekkens–Rudolph and others", "Strong", "0.25", "0.75", "Chailloux–Kerenidis, Aharonov et al."],
          ["2002", "Spekkens, Rudolph", "Weak", "1/√2 − 1/2 ≈ 0.2071", "0.7071", "Aharonov et al."],
          ["2003", "Kitaev (lower bound)", "Strong", "at least 0.2071", "at least 0.7071", "Chailloux–Kerenidis"],
          ["2004", "Mochon", "Weak", "0.192", "0.692", "Aharonov et al."],
          ["2005", "Mochon", "Weak", "1/6 ≈ 0.1667", "0.6667", "Aharonov et al., Arora et al."],
          ["2007", "Mochon", "Weak", "any ε > 0 (existence)", "1/2 + ε", "Mochon’s arXiv abstract"],
          ["2009", "Chailloux, Kerenidis", "Strong", "0.2071 + O(ε)", "1/√2 + O(ε)", "Chailloux–Kerenidis"],
          ["2019", "Arora, Roland, Weis", "Weak", "1/10", "0.6", "Arora, Roland, Vlachou"],
          ["2020", "Arora, Roland, Vlachou", "Weak", "any ε > 0, analytic; example 1/14 ≈ 0.0714", "0.5714 for the example", "Arora, Roland, Vlachou"],
        ],
      },
      after: [
        "Mochon’s 2007 paper is an existence proof built on Kitaev’s point games, a picture in which a protocol is a sequence of moves of points in the plane and the allowed moves are set by operator monotone functions. Aharonov et al. note that the 2007 proof had not been peer-reviewed and that its technique had not been used elsewhere; their simpler version replaces about 20 pages of integral and perturbation analysis with a topological argument and gives the first resource bounds.",
        "Arora, Roland and Vlachou describe Mochon’s 2007 family as reaching bias close to 1/(4k + 2) for large k, so k = 1 matches the 1/6 protocol. Their own contribution is a fully analytic route to explicit protocols with bias as close to zero as wanted, avoiding the non-constructive step in Mochon’s proof.",
        "A round lower bound limits how cheap this can get: Aharonov et al. cite Ambainis for Ω(log log 1/ε) rounds at bias ε. Between that floor and the (1/ε)^O(1/ε) upper bound the true cost of near-perfect weak coin flipping is open.",
      ],
    },
    {
      heading: "Experiments from 2005 to 2023 and what each one showed",
      body: [
        "Every reported implementation uses photons, because coin flipping is a two-party communication task. The useful question for each is not whether coins were flipped, but whether the measured cheating probabilities beat what a classical protocol could do under the same noise. The numbers below are the authors’ reported values.",
      ],
      table: {
        caption: "Reported quantum coin-flipping experiments (authors’ values)",
        headers: ["Year", "Group", "Protocol and platform", "Reported numbers", "What it did not show"],
        rows: [
          ["2005", "Molina-Terriza, Vaziri, Ursin, Zeilinger (Physical Review Letters 94, 040501)", "Coin tossing with qutrits carried by photons entangled in orbital angular momentum; a row of coins tossed remotely", "The abstract gives no bias values; it describes the work as the first complete quantum communication protocol with qutrits and examines bounds on a cheater", "No loss-tolerant analysis or comparison with a classical bound at equal abort rate in the abstract"],
          ["2011", "Berlín, Brassard, Bussières, Godbout, Slater, Tittel (Nature Communications 2, 561)", "Loss-tolerant strong protocol with time-bin entangled photon pairs; fair states at φ = arccos(4/5) ≈ 36.9° with ideal cheating probability 90% for each player", "At least 80,000 instances per configuration; honest mismatch below 2% at 10 m; cheating probabilities 91.1 ± 0.1% (Alice, BB84 states) and 88.4 ± 0.1% (Bob, fair states); losses 23.2 ± 2.0 dB (10 m) and 32.8 ± 2.0 dB (12.4 km)", "Advantage over classical only on the 10 m link; about zero for fair states and negative for BB84 states at 12.4 km"],
          ["2014", "Pappa, Jouguet, Lawson, Chailloux, Legré, Trinkler, Kerenidis, Diamanti (DOI 10.1038/ncomms4717)", "Protocol of Pappa et al. 2011 on an enhanced ID Quantique Clavis² plug-and-play system, 1,550 nm, InGaAs detectors", "Honest abort 0.8%; cheating probability 0.914 ± 0.002 at 15 km from 131,000 rounds; 0.942 to 0.947 at 25 km", "No advantage at 25 km; cheating bounds above 90% against an unbounded adversary"],
          ["2022 (arXiv)", "Neves, Yacoub, Chabaud, Bozzio, Kerenidis, Diamanti (DOI 10.1038/s41467-023-37566-x)", "Cheat-sensitive weak coin flipping with heralded single photons, variable-reflectivity beam splitters and a fast optical switch", "About 51 kHz average rate; at least 1.5 × 10⁵ valid iterations per 15-minute run; visibility about 96% after sound insulation; heralding efficiency up to 63%", "No bias value near zero; the arXiv version reports a high abort probability, typically above 0.7"],
        ],
      },
      after: [
        "Berlín and colleagues explain why their BB84-state run was unfair: with the BB84 choice φ = 45° the ideal bound for Bob is 85.4%, which matches cos²(π/8) ≈ 0.8536 by our calculation, while Alice can do better. The fair angle φ = arccos(4/5) evens the two at 90%. Their measured values are slightly above the ideal ones for the same states.",
        "Neves and colleagues target a property rather than a smaller bias. In a cheat-sensitive protocol each party can detect a cheating opponent without an honest party ever being penalised, and the authors say no classical protocol with information-theoretic security is known to give this.",
      ],
    },
    {
      heading: "Reading an experiment against the classical bound at the same abort rate",
      body: [
        "An ideal classical protocol lets a cheater win with probability 1, but that comparison is unfair to real experiments, in which honest players sometimes abort because of noise. Allowing an honest abort probability H gives classical protocols room too. Pappa and colleagues use the classical bound p_c = 1 − √(H/2) for H < 1/2, citing earlier work, and call the experiment successful when the measured quantum cheating probability p_q is below p_c at the same H.",
        "We computed p_c for the abort rates mentioned in their paper. At their operating point H = 0.8%, p_c ≈ 0.9368, and the 15 km value of 0.914 sits about 0.023 below it. At 25 km the measured 0.942 is about 0.005 above it, so the classical bound wins. The paper states the advantage holds for H between about 0.4% and 1.45% at 15 km; at those ends p_c is 0.955 and 0.915.",
      ],
      table: {
        caption: "Classical bound p_c = 1 − √(H/2) against measured quantum cheating probabilities (bound computed by us; p_q values reported by Pappa et al. 2014)",
        headers: ["Honest abort H", "Classical bound p_c", "Reported p_q", "Margin p_c − p_q"],
        rows: [
          ["0.4%", "0.9553", "not reported at this H", "not applicable"],
          ["0.8% (15 km)", "0.9368", "0.914 ± 0.002", "0.023"],
          ["0.8% (25 km)", "0.9368", "0.942 ± 0.003", "−0.005"],
          ["1.45%", "0.9149", "not reported at this H", "not applicable"],
          ["1.8% (Berlín et al. 10 m, as quoted by Pappa et al.)", "0.9051", "not compared here", "not applicable"],
        ],
      },
      after: [
        "The margins are small. A gain of a few hundredths in cheating probability is the whole quantum advantage at 15 km, and it needs the honest abort rate held below about 1.5%. The rates are low as well: from the paper’s counts, the 15 km run sent 1.1458 × 10¹⁰ pulses for 593,272 detections, about 19,300 pulses per detection by our arithmetic, and the authors estimate a few tens of coin flips per second at a 10 MHz laser rate.",
        "The other comparison that matters is with the ideal quantum bound. Even a perfect implementation of the 2014 protocol would not reach 1/√2; Pappa and colleagues note that an unbounded adversary can bias their basic protocol above 90%. They also show how to combine it with protocols that are almost perfectly secure against bounded adversaries, which is a different security model.",
      ],
    },
    {
      heading: "Where quantum coin flipping sits among mistrustful protocols",
      body: [
        "The protocols on the BB84 page assume Alice and Bob trust each other and fight an outsider. The impossibility theorems do not touch that setting, and key rates there are limited by loss and noise, not by a bias floor. Coin flipping, bit commitment and oblivious transfer instead assume that one of the two parties is the adversary. That changes the attacks: the cheater controls one end of the channel, can prepare any state, keep any purification and delay any measurement.",
        "Quantum digital signatures and quantum secret sharing sit in between. They involve dishonest participants, but they distribute quantum states among several parties ahead of time and rely on the honest ones to check each other, which lets their failure probabilities fall exponentially. Blind quantum computation and Wiesner’s quantum money, which have their own pages, are further members of this family. Together they show that two-party quantum cryptography is possible in some forms and impossible in others, and that each task needs its own proof.",
      ],
    },
    {
      heading: "Open questions and how to read a quantum coin-flipping headline",
      body: [
        "Several questions remain open in the papers opened for this page. How many rounds does weak coin flipping with bias ε really need, somewhere between Ambainis’s Ω(log log 1/ε) and the (1/ε)^O(1/ε) bound of Aharonov et al.? Can explicit weak protocols with small bias be made loss-tolerant and run on hardware? How should aborts be handled when noise makes honest aborts common, as in the cheat-sensitive experiment, where typical abort probabilities were above 0.7?",
        "Arora, Roland and Vlachou’s analytic construction removes the existence-only gap that Aharonov et al. pointed out, but their example protocol has bias 1/14, and a protocol with very small bias is still long. The point-game method itself, Aharonov et al. write, is not yet fully understood.",
      ],
      bullets: [
        "Ask whether the claim is strong or weak coin flipping. A strong protocol that claims bias below 0.2071 contradicts Kitaev’s bound; a weak protocol may legitimately claim much less.",
        "Ask for both cheating probabilities, not one. A protocol can protect Alice almost perfectly by giving Bob nearly free control, as the α → 0 row of the worked example shows.",
        "Ask for the classical bound at the measured honest abort rate. A cheating probability of 0.91 is a quantum advantage only if the classical bound at the same H is higher, as at 15 km in the 2014 experiment and not at 25 km.",
        "Ask whether loss was handled. If a player may report a lost photon after learning something, the security analysis has to include that option.",
        "Ask what the adversary may do. Results against bounded or memoryless adversaries are a different, weaker security model than the unconditional bounds discussed here.",
      ],
    },
  ],
  refs: [
    { title: "Unconditionally secure quantum bit commitment is impossible", url: "https://arxiv.org/abs/quant-ph/9605044", publisher: "Dominic Mayers, arXiv:quant-ph/9605044; Physical Review Letters 78, 3414 (1997)", note: "Opened 27 December 2026. Abstract page: author, first submission on 30 May 1996, revised version of 14 January 1997, DOI 10.1103/PhysRevLett.78.3414, and the abstract’s statement that the model covers implementations by parties who have not met before, including relativistic ones." },
    { title: "Why Quantum Bit Commitment And Ideal Quantum Coin Tossing Are Impossible", url: "https://arxiv.org/abs/quant-ph/9711065", publisher: "H.-K. Lo and H. F. Chau, arXiv:quant-ph/9711065 (1997)", note: "Opened 27 December 2026. Abstract page: authors, submission on 26 November 1997, DOI 10.1016/S0167-2789(98)00053-0, the EPR-type attack with delayed measurement, the remark that cheating generally needs a quantum computer, and the statement that ideal quantum coin tossing is impossible." },
    { title: "Quantum weak coin flipping with arbitrarily small bias", url: "https://arxiv.org/abs/0711.4114v1", publisher: "Carlos Mochon, arXiv:0711.4114 (2007)", note: "Opened 27 December 2026. Abstract page: author, submission on 26 November 2007, and the abstract’s claim of weak coin flipping with arbitrarily small bias built on Kitaev’s formalism relating coin flipping and operator monotone functions." },
    { title: "Optimal quantum strong coin flipping", url: "https://arxiv.org/pdf/0904.1511", publisher: "André Chailloux and Iordanis Kerenidis, arXiv:0904.1511 (2009)", note: "Opened 27 December 2026. Full text: Kitaev’s bound stated as a lower bound of 1/2 on the product of cheating probabilities; the construction (Alice’s bit, unbalanced weak flip with z, Bob’s bit b); bounds 1/(2 − z − ε) and (2 − z + ε)/2 with z = 2 − √2; round count 2⌈log(1/ε)⌉N + 2; the 3/4 protocols of Ambainis and others; the classical probability-1 statement." },
    { title: "A simpler proof of existence of quantum weak coin flipping with arbitrarily small bias", url: "https://arxiv.org/pdf/1402.7166", publisher: "D. Aharonov, A. Chailloux, M. Ganz, I. Kerenidis and L. Magnin, arXiv:1402.7166", note: "Opened 27 December 2026. Full text (first 100,000 characters): definitions of strong and weak coin flipping and bias, Kitaev’s 2003 bound and that it does not cover weak flipping, the history of biases (0.4143, 1/4, 1/√2 − 1/2, 0.192, 1/6), Ambainis’s Ω(log log 1/ε) rounds, the remark that Mochon’s proof was not peer-reviewed, and the O(log 1/ε) qubits and (1/ε)^O(1/ε) rounds bound." },
    { title: "Analytic quantum weak coin flipping protocols with arbitrarily small bias", url: "https://arxiv.org/abs/1911.13283v2", publisher: "Atul Singh Arora, Jérémie Roland and Chrysoula Vlachou, arXiv:1911.13283", note: "Opened 27 December 2026. Abstract page: authors, versions of 29 November 2019 and 13 July 2020, classical bias 1/2, Mochon’s family approaching 1/(4k + 2) and the 1/6 protocol, the 1/10 protocol of Arora, Roland and Weis (STOC 2019), the analytic construction and its example with bias 1/14." },
    { title: "Experimental Quantum Coin Tossing", url: "https://arxiv.org/abs/quant-ph/0404027v1", publisher: "G. Molina-Terriza, A. Vaziri, R. Ursin and A. Zeilinger, arXiv:quant-ph/0404027; Physical Review Letters 94, 040501", note: "Opened 27 December 2026. Abstract page: authors, submission on 5 April 2004, DOI 10.1103/PhysRevLett.94.040501, the use of qutrits carried by photons entangled in orbital angular momentum, a row of coins tossed, and the study of bounds on a cheater; no bias numbers are given in the abstract." },
    { title: "Experimental loss-tolerant quantum coin flipping", url: "https://www.nature.com/articles/ncomms1572", publisher: "G. Berlín, G. Brassard, F. Bussières, N. Godbout, J. A. Slater and W. Tittel, Nature Communications 2, 561 (2011)", note: "Opened 27 December 2026. Article page: protocol steps and loss handling, fair angle φ = arccos(4/5) with 90% for both players, Bob’s 85.4% bound for BB84 states, at least 80,000 instances, losses of 23.2 and 32.8 dB, measured 91.1% and 88.4%, honest mismatch below 2% at 10 m, and the sign of the figure of merit on each link." },
    { title: "Experimental plug&play quantum coin flipping", url: "https://arxiv.org/pdf/1306.3368", publisher: "A. Pappa, P. Jouguet, T. Lawson, A. Chailloux, M. Legré, P. Trinkler, I. Kerenidis and E. Diamanti, arXiv:1306.3368; DOI 10.1038/ncomms4717 (2014)", note: "Opened 27 December 2026. Full text: enhanced Clavis² system, H = 0.8%, Table I values (0.914 ± 0.002 at 15 km with 131,000 rounds; 0.942 and 0.947 at 25 km), classical bound 1 − √(H/2), advantage range of H, detector efficiencies 7.7% and 5.2%, pulse and detection counts, 10 MHz rate and a few tens of flips per second." },
    { title: "Experimental cheat-sensitive quantum weak coin flipping", url: "https://arxiv.org/pdf/2211.03472", publisher: "S. Neves, V. Yacoub, U. Chabaud, M. Bozzio, I. Kerenidis and E. Diamanti, arXiv:2211.03472; DOI 10.1038/s41467-023-37566-x", note: "Opened 27 December 2026. Full text and abstract page: submission on 7 November 2022, heralded SPDC photons with variable-reflectivity beam splitters and a fast optical switch, about 51 kHz rate, at least 1.5 × 10⁵ valid iterations per 15-minute run, visibility about 96%, heralding efficiency up to 63%, abort probability typically above 0.7, and the statement that cheat sensitivity is not known to be classically achievable." },
  ],
};
