import type { DeepProfile } from "../deepTypes";

export const quantumPositionVerification: DeepProfile = {
  "checkedOn": "December 29, 2026",
  "sections": [
    {
      "heading": "The one-dimensional challenge, timed to the nanosecond",
      "body": [
        "Every protocol on this page uses the same geometry. Verifier V0 sits at position 0, verifier V1 at position D, and the prover claims a point P between them. Both verifiers send their part of the challenge at times chosen so that the parts meet at P together, and both expect the reply at the time a light-speed signal would take to come back from P. A reply that arrives later is rejected however correct it is.",
        "The attackers are modelled as two parties, one at a point between V0 and P and one between P and V1, with no one at P. They may compute anything, send anything at light speed and, depending on the model, start each round with some shared entanglement. Three attacker models recur in the literature: no pre-shared entanglement (the No-PE model of Buhrman et al.), bounded entanglement of q qubits per attacker (Beigi and König, Tomamichel et al., Bluhm et al.), and unbounded entanglement, against which nothing is secure.",
        "The table below uses an illustrative line with D = 3 km, the prover at 1.5 km and attackers at 1.0 km and 2.0 km, and vacuum light speed 299,792.458 km/s. It shows why classical challenges cannot work in one dimension: the attackers’ path, V0 to attacker 0 to attacker 1 to V1, is the same straight 3 km as the honest path, so the attackers lose no time by meeting in the middle by message instead of in person. This holds for any attacker placement between the verifiers, from 0 km and 3 km to both at 1.5 km, as the check script confirms."
      ],
      "table": {
        "caption": "Timeline of one round on a 3 km line (illustrative distances; times from the send time, computed on 29 December 2026)",
        "headers": [
          "Event",
          "Honest prover at 1.5 km",
          "Attackers at 1.0 km and 2.0 km"
        ],
        "rows": [
          [
            "Challenge parts reach the receiver",
            "Both at 5.0035 µs, at P",
            "Qubit at attacker 0 and basis bit at attacker 1, both at 3.3356 µs"
          ],
          [
            "Local operation",
            "Measure in basis θ",
            "Attacker 0 makes a Bell measurement; attacker 1 measures its EPR half in basis θ"
          ],
          [
            "Exchange between attackers",
            "None needed",
            "Two classical messages cross the 1 km gap, arriving at 6.6713 µs"
          ],
          [
            "Reply reaches V0 and V1",
            "10.0069 µs",
            "10.0069 µs, computed from both messages"
          ],
          [
            "Classical challenge only",
            "Accepted",
            "Accepted: attacker 0 copies and forwards the data, so the attack never fails"
          ]
        ]
      },
      "after": [
        "The table assumes zero processing time. A real honest prover needs some, and the verifiers must allow for it, which in turn lets attackers placed a little away from P finish in time. Kavuri and colleagues measured this effect in their 2026 experiment, where coaxial cables at about 86% of light speed and the prover’s processing set how small a region could be certified."
      ]
    },
    {
      "heading": "Tagging, false starts and the general attack: what the 2009–2013 papers proved",
      "body": [
        "Kent, Munro and Spiller describe six tagging schemes developed in 2002–3. Their Scheme I asks the tag to route each incoming qubit to V0 or V1 according to a classical bit; Scheme III sends one of six states, |0⟩, |1⟩, |±⟩ and |±i⟩, from one base and a trit choosing the Z, X or Y basis from the other, and asks the tag to measure and broadcast. Their teleportation attack on Scheme III uses one singlet per round and works because the four teleportation corrections I, X, Z and XZ each map every one of the three bases onto itself, so the outcome in the wrong Pauli frame can be relabelled afterwards. The check script confirms that property for all 4 × 3 × 2 combinations. For Schemes IV to VI the paper gives arguments, not proofs, and later work broke them.",
        "Chandran, Goyal, Moriarty and Ostrovsky had already shown in 2009 that no classical protocol can do secure positioning in the standard model, and moved to a bounded retrieval model in which attackers cannot store everything they receive. Malaney’s 2010 Physical Review A abstract claimed quantum location verification that holds whatever the adversary’s resources; Buhrman et al. list Malaney’s schemes among those broken by pre-shared entanglement.",
        "Buhrman, Chandran, Fehr, Gelles, Goyal, Ostrovsky and Schaffner turned the attacks into a theorem. Extending a technique of Vaidman, they showed that two parties can apply any unitary to a state split between them using only local operations, one simultaneous round of classical messages and pre-shared entanglement. Any position-verification protocol, multi-round ones included, is then broken: the attackers simulate the honest prover non-locally. Their construction uses a number of EPR pairs double exponential in the number of qubits involved. On the positive side they proved the one-round BB84 scheme sound against attackers with no pre-shared entanglement, with per-round error ε = 1 − h⁻¹(1/2); h⁻¹(1/2) = 0.1100, so ε = 0.8900, close to the 0.85 that a single measurement in an intermediate basis already achieves.",
        "Beigi and König reduced the general attack’s entanglement to exponential in the number of communicated qubits, using port-based teleportation, and proved a linear lower bound for a particular non-local measurement. Tomamichel, Fehr, Kaniewski and Wehner then closed the gap for the BB84 scheme itself, as the next sections trace."
      ],
      "table": {
        "caption": "How much attacker entanglement breaks each protocol, as the opened papers state (n is the number of qubits or input bits)",
        "headers": [
          "Protocol",
          "Secure against",
          "Broken by",
          "Source"
        ],
        "rows": [
          [
            "Any classical positioning",
            "Nothing in the standard model",
            "Two colluding attackers, no entanglement",
            "Chandran et al. 2009"
          ],
          [
            "Kent Scheme III (six states, three bases)",
            "No proof given",
            "One singlet per round",
            "Kent, Munro, Spiller 2011"
          ],
          [
            "QPV_BB84, one qubit",
            "No-PE attackers (success ≤ 0.8536)",
            "One EPR pair",
            "Tomamichel et al. 2013; this page’s simulation"
          ],
          [
            "QPV_BB84, n parallel qubits",
            "Up to about 0.2284·n shared qubits",
            "n EPR pairs",
            "Tomamichel et al. 2013"
          ],
          [
            "QPV_f, n-bit x and y",
            "At most n/2 − 5 qubits per attacker",
            "About 2ⁿ EPR pairs (best known)",
            "Bluhm, Christandl, Speelman 2022"
          ],
          [
            "Any protocol sending m qubits",
            "Nothing, given enough entanglement",
            "Entanglement exponential in m",
            "Beigi and König 2011"
          ]
        ]
      }
    },
    {
      "heading": "The one-EPR-pair attack on QPV_BB84, outcome by outcome",
      "body": [
        "Attacker 0 holds the incoming qubit |ψ⟩ = H^θ|x⟩ and half of |Φ⁺⟩ = (|00⟩ + |11⟩)/√2; attacker 1 holds the other half. Attacker 0 measures its two qubits in the Bell basis. Whatever the outcome, attacker 1’s qubit is now X^a Z^b |ψ⟩, where the two bits (b, a) name the outcome: Φ⁺ gives (0, 0), Φ⁻ gives Z, Ψ⁺ gives X and Ψ⁻ gives both. Attacker 1 does not wait for those bits. It reads θ from V1 and measures at once in that basis, getting m.",
        "The trick is that each Pauli either leaves the measured basis alone or flips its outcome. In the Z basis, Z changes only a sign and X swaps |0⟩ and |1⟩, so the right answer is m ⊕ a. In the X basis, X leaves |±⟩ alone up to a sign and Z swaps |+⟩ and |−⟩, so the answer is m ⊕ b. Once the two classical messages, (a, b) one way and (θ, m) the other, have crossed, both attackers know x and send it to their nearer verifier.",
        "The table traces two inputs through the simulation. Each Bell outcome occurs with probability 0.25 regardless of the input, because attacker 0’s measurement reveals nothing about |ψ⟩; that is why attacker 0 needs no knowledge of θ."
      ],
      "table": {
        "caption": "Simulated attack for inputs |−⟩ (x = 1, θ = 1) and |0⟩ (x = 0, θ = 0); NumPy 2.5.3, 29 December 2026",
        "headers": [
          "Bell outcome (prob.)",
          "Bob’s qubit, input |−⟩",
          "m, flip, answer",
          "Bob’s qubit, input |0⟩",
          "m, flip, answer"
        ],
        "rows": [
          [
            "Φ⁺ (0.25)",
            "|−⟩",
            "1, 0, 1",
            "|0⟩",
            "0, 0, 0"
          ],
          [
            "Φ⁻ (0.25)",
            "|+⟩",
            "0, 1, 1",
            "|0⟩",
            "0, 0, 0"
          ],
          [
            "Ψ⁺ (0.25)",
            "−|−⟩",
            "1, 0, 1",
            "|1⟩",
            "1, 1, 0"
          ],
          [
            "Ψ⁻ (0.25)",
            "|+⟩",
            "0, 1, 1",
            "|1⟩",
            "1, 1, 0"
          ]
        ]
      },
      "code": {
        "caption": "The full attack over all four BB84 states, 20 lines. Run on 29 December 2026 with Python 3.13, NumPy 2.5.3; the output below is what it printed.",
        "lines": [
          "import numpy as np, itertools",
          "k = np.eye(2); H = np.array([[1, 1], [1, -1]]) / np.sqrt(2)",
          "def bb84(x, th): return H @ k[x] if th else k[x]",
          "epr = (np.kron(k[0], k[0]) + np.kron(k[1], k[1])) / np.sqrt(2)",
          "bell = {(0, 0): epr, (1, 0): (np.kron(k[0], k[0]) - np.kron(k[1], k[1])) / np.sqrt(2),",
          "        (0, 1): (np.kron(k[0], k[1]) + np.kron(k[1], k[0])) / np.sqrt(2),",
          "        (1, 1): (np.kron(k[0], k[1]) - np.kron(k[1], k[0])) / np.sqrt(2)}",
          "total = 0.0",
          "for x, th in itertools.product([0, 1], [0, 1]):",
          "    state = np.kron(bb84(x, th), epr)          # verifier qubit, Alice's half, Bob's half",
          "    win = 0.0",
          "    for (z, xb), b in bell.items():            # Alice's Bell measurement",
          "        bob = np.kron(b, np.eye(2)) @ state    # Bob's unnormalised qubit",
          "        for m in [0, 1]:                       # Bob measures in basis th",
          "            p = abs(bb84(m, th) @ bob) ** 2",
          "            answer = m ^ (xb if th == 0 else z)  # undo the Pauli frame",
          "            win += p * (answer == x)",
          "    print(f'x={x} theta={th}: attackers correct with probability {win:.6f}')",
          "    total += win / 4",
          "print(f'average over the four BB84 states: {total:.6f}')"
        ]
      },
      "after": [
        "Output: for x = 0 and 1 and θ = 0 and 1, attackers correct with probability 1.000000 in each case; average over the four BB84 states 1.000000.",
        "The attack consumes exactly one Bell pair per round, which is why Tomamichel et al. note that n EPR pairs break the n-fold parallel version. Distributing one Bell pair per round between two points a few hundred metres apart is within reach of present photonic hardware, as the 2026 Bell-test experiment itself shows over 195.1 m, so QPV_BB84 on its own is a teaching protocol, not a deployable one."
      ]
    },
    {
      "heading": "Where cos²(π/8) comes from, and why it is not the CHSH number",
      "body": [
        "Without shared entanglement, the attackers’ options are limited by the order of events. Attacker 0 receives the qubit before anyone knows θ; it can apply any operation that splits the qubit into a part it keeps and a part it sends to attacker 1, but no later communication arrives in time. Tomamichel and co-authors recast this as a monogamy-of-entanglement game: the verifier is equivalent to someone holding the other half of an EPR pair, who measures in basis θ after the attackers have separated, and the attackers win only if both guess the result.",
        "Their 2013 paper proves the optimum is 1/2 + 1/(2√2) = cos²(π/8) = 0.853553, reached without any entanglement: measure in the basis rotated 22.5° between Z and X and send the result both ways. The angle scan below, computed for this page, shows the shape of that optimum. The paper also proves strong parallel repetition: n independent copies played at once are won with probability exactly 0.853553ⁿ, so the attackers gain nothing by treating the rounds together.",
        "The same number appears in the CHSH game on the Bell inequality pages, but the games differ. In CHSH two players who share entanglement answer separate questions and win by correlation; entanglement raises their chance from 0.75 to 0.8536. In the monogamy game the players must both produce the same third-party outcome, and entanglement does not help them at all within the game’s rules. The coincidence comes from the 45° angle between the Z and X bases, which sets both optima."
      ],
      "table": {
        "caption": "Unentangled measure-and-forward attack at angle φ from the Z axis (computed 29 December 2026)",
        "headers": [
          "Angle φ",
          "Success probability",
          "Comment"
        ],
        "rows": [
          [
            "0°",
            "0.750000",
            "Right on Z-basis states, a coin toss on X-basis states"
          ],
          [
            "10°",
            "0.820428",
            ""
          ],
          [
            "22.5°",
            "0.853553",
            "Optimum, equal for all four states; equals cos²(π/8)"
          ],
          [
            "30°",
            "0.841506",
            ""
          ],
          [
            "45°",
            "0.750000",
            "Mirror image of 0°"
          ],
          [
            "General strategies, attacker memory of dimension 1 to 4",
            "0.853553 at best",
            "See-saw search, 15 random starts per dimension; never higher"
          ]
        ]
      },
      "after": [
        "Bounded entanglement degrades the guarantee gracefully. If the attackers start with a shared state of dimension d, the 2013 bound becomes d·0.853553ⁿ. With d = 2^(αn) this still decays as long as α < log₂(1/0.853553) = 0.2284, matching the paper’s statement that the scheme survives roughly 0.22n shared qubits. In numbers: at n = 100 qubits and 20 shared qubits the bound is 0.139; at n = 281 and 56 shared qubits it is 3.4 × 10⁻³; at n = 1,000 and 200 shared qubits it is 2.7 × 10⁻⁹. Against attackers with no entanglement, 88 rounds give 2⁻²⁰, 281 give 2⁻⁶⁴ and 561 give 2⁻¹²⁸."
      ]
    },
    {
      "heading": "Noise: choosing an acceptance threshold that separates provers from attackers",
      "body": [
        "A real prover makes errors from imperfect state preparation, detector dark counts and misalignment, so verifiers accept when the fraction of correct answers clears a threshold instead of demanding all of them. The threshold has to sit below the honest success rate and above the attacker’s. Tomamichel et al. state that their result extends to such a noise-tolerant version with weaker parameters, without giving a number for position verification.",
        "The table is an illustration for this page, not a security proof: it treats rounds as sequential and independent and the unentangled attacker as playing the optimal 0.853553 strategy in every round, and uses binomial tails. The threshold is 90% correct."
      ],
      "table": {
        "caption": "Sequential rounds with acceptance at 90% correct (binomial model, SciPy 1.18.1, 29 December 2026)",
        "headers": [
          "Rounds N, threshold",
          "Honest, 2% errors: rejected",
          "Honest, 5% errors: rejected",
          "Unentangled attack: accepted",
          "One EPR pair per round: accepted"
        ],
        "rows": [
          [
            "200, 180",
            "9.33 × 10⁻¹⁰",
            "1.16 × 10⁻³",
            "3.46 × 10⁻²",
            "1"
          ],
          [
            "500, 450",
            "6.41 × 10⁻²¹",
            "1.63 × 10⁻⁶",
            "1.34 × 10⁻³",
            "1"
          ],
          [
            "1,000, 900",
            "2.28 × 10⁻³⁹",
            "3.91 × 10⁻¹¹",
            "8.29 × 10⁻⁶",
            "1"
          ]
        ]
      },
      "after": [
        "Two things stand out. The window between the honest rate and 0.8536 is narrow, so a prover with 10% errors could not be told apart from an unentangled attacker at any N. And no threshold helps against the one-EPR-pair attack, whose answers are perfect; noise tolerance only matters once the protocol already forces attackers to spend more entanglement than they have."
      ]
    },
    {
      "heading": "Loss: the guess-the-basis attack and the commitment fix",
      "body": [
        "Photons get lost in fibre and detectors, and an honest prover will often have nothing to report. If verifiers simply accept a “no photon” reply, attackers gain a free option. Attacker 0 guesses θ at random and measures the qubit in that basis. When the real θ arrives, the attackers answer with the measured bit if the guess was right, which happens half the time and is then always correct, and claim a lost photon otherwise. Their answer rate is 0.5 with conditional accuracy 1. This page’s calculation: if the honest detection rate is 50% or lower, this attack is indistinguishable from the honest prover by counting answers.",
        "The illustration below shows how quickly fibre reaches that point, assuming 0.2 dB/km attenuation and no other loss; real setups lose more in detectors and couplers. Kanneworff and colleagues reported overall transmission of 7.2–12.4% in their 2025 setup, already far below 50%."
      ],
      "table": {
        "caption": "Fibre transmission at an assumed 0.2 dB/km against the 50% limit of plain QPV_BB84 (illustration, computed 29 December 2026)",
        "headers": [
          "Verifier–prover fibre length",
          "Transmission",
          "Plain QPV_BB84 still meaningful?"
        ],
        "rows": [
          [
            "1 km",
            "0.955",
            "Yes"
          ],
          [
            "3 km",
            "0.871",
            "Yes"
          ],
          [
            "10 km",
            "0.631",
            "Yes, if all other losses are small"
          ],
          [
            "15.05 km",
            "0.500",
            "Limit"
          ],
          [
            "50 km",
            "0.100",
            "No"
          ]
        ]
      },
      "after": [
        "Allerstorfer, Bluhm, Buhrman, Christandl, Escolà-Farràs, Speelman and Verduyn Lunel (Physical Review Letters, December 2025) change the order of events. Their abstract names three ingredients: photon presence detection, a small time delay at the prover and a commitment to play before proceeding. The prover thus declares which rounds it will answer before the classical inputs that fix the basis can be used, and the abstract says the effective loss is reduced to the prover’s own laboratory. Their adapted protocol, c-QPV_BB84^f, combines this with the function-based basis choice.",
        "Escolà-Farràs, Škorić and Speelman (arXiv:2606.25037, 2026) analyse a version that tolerates arbitrary loss in a single execution. Its acceptance probability for bounded-entanglement attackers is at most 3λ_γ^k, where k is the number of committed qubits and λ_γ = 2^(h(γ))·cos²(π/8) for error rate γ. The paper reports λ_γ < 1 for γ below about 3.7%, and this page’s check gives the crossover at 0.0370. For k = 1,000 the bound is 1.1 × 10⁻⁴⁴ at γ = 1%, 1.9 × 10⁻²⁶ at 2% and 1.7 × 10⁻¹⁰ at 3%, and useless at 3.7%. The analysis needs 4q ≤ n − k/4 − log n − 7 for attackers holding q qubits each, and only the classical inputs need to travel at light speed."
      ]
    },
    {
      "heading": "QPV_f: one honest qubit against linearly many attacker qubits",
      "body": [
        "Bluhm, Christandl and Speelman (Nature Physics, 2022) keep the honest prover’s quantum work at one BB84 qubit but move the basis choice into a classical function. V0 sends the qubit and an n-bit string x, V1 sends an n-bit string y, and the prover measures in the Z basis if f(x, y) = 0 and the X basis if f(x, y) = 1. A routing version forwards the qubit to the verifier named by f(x, y) instead. The measuring version has a classical reply, which the authors note suits networks where quantum signals travel slower than light.",
        "Their main theorem: for a random Boolean function f on 2n bits, attackers who each control at most n/2 − 5 qubits at the start are caught with probability at least 2 × 10⁻² per run, and a uniformly random f fails to have this property with probability at most 2^(−2ⁿ). Sequential repetition drives the detection probability towards 1; at a catch rate of 2% per round, 2,196 rounds bring attacker success below 2⁻⁶⁴ by this page’s arithmetic. For the inner-product function the bound weakens to ½ log₂ n − 5 qubits, which is positive only from n = 2¹² = 4,096 and reaches 5 qubits at n = 2²⁰."
      ],
      "table": {
        "caption": "QPV_f: the proven qubit bound against the best known attack (bounds from Bluhm, Christandl and Speelman 2022; numbers computed 29 December 2026)",
        "headers": [
          "Input length n",
          "Secure if each attacker holds at most",
          "Best known attack (EPR pairs, about 2ⁿ)"
        ],
        "rows": [
          [
            "20",
            "5 qubits",
            "1.05 × 10⁶"
          ],
          [
            "32",
            "11 qubits",
            "4.29 × 10⁹"
          ],
          [
            "64",
            "27 qubits",
            "1.84 × 10¹⁹"
          ],
          [
            "128",
            "59 qubits",
            "3.40 × 10³⁸"
          ],
          [
            "256",
            "123 qubits",
            "1.16 × 10⁷⁷"
          ]
        ]
      },
      "after": [
        "The gap between the two columns is the central open question the authors state. If the lower bound could be raised to match the attack, QPV_f with n = 64 would require attackers to share more Bell pairs than any conceivable device holds. If instead a cheap attack exists, the protocol’s advantage is only linear. A second catch is that a truly random f needs a circuit of size exponential in n to evaluate, so the honest prover’s classical work also grows; whether a pseudorandom or polynomial-size f keeps the security is open in the paper."
      ]
    },
    {
      "heading": "Two experiments, read against their own numbers",
      "body": [
        "Kanneworff, Poortvliet, Bouwmeester, Steindl, Löffler and colleagues at Leiden and QuSoft (arXiv:2502.04125, 2025) tested the loss-tolerant SWAP protocol of Allerstorfer et al. with a quantum-dot single-photon source and Hong–Ou–Mandel interference. The protocol’s key statistic is the probability of outcome 0 for parallel inputs given a conclusive result; local attackers using classical communication can reach at most 2/3. They measured 0.48, below that threshold, because the two-photon interference visibility was 37.4 ± 6.4%. They write that they cannot claim fully secure QPV, model 0.870 for a near-ideal source, and list a classical return channel, other bases and the slow quantum information loophole as missing.",
        "Kavuri, Zhang, Gookin and colleagues at NIST, the University of Colorado Boulder, Oak Ridge National Laboratory and other institutions (Nature 659, 933–939, November 2026; arXiv:2601.16892) ran a device-independent Bell-test protocol whose security rests on observed Bell correlations, not on trusting the photon source or detectors. The runs took place on 20 September and 7 October 2024."
      ],
      "table": {
        "caption": "The two reported experiments, as the authors report them",
        "headers": [
          "Item",
          "Kanneworff et al. 2025",
          "Kavuri et al. 2026"
        ],
        "rows": [
          [
            "Protocol",
            "Loss-tolerant SWAP protocol, single photons",
            "Device-independent Bell-test QPV"
          ],
          [
            "Geometry",
            "200 m of fibre per verifier, one laboratory",
            "Verifiers 195.1 m apart, prover 92.8 m from verifier B"
          ],
          [
            "Attacker model",
            "LOCC attackers (bound 2/3)",
            "No prior entanglement (day 1); weak bounded entanglement (day 2)"
          ],
          [
            "Key result",
            "0.48 measured against a 2/3 threshold",
            "224 of 232 runs passed (96.55%) on day 1; 102 of 103 (99.03%) on day 2"
          ],
          [
            "Security parameter",
            "Not reached",
            "Soundness 2⁻⁶⁴ per run"
          ],
          [
            "Rates and efficiency",
            "Overall transmission 7.2–12.4%",
            "250,000 trials per second; detection efficiency above 81% against a 2/3 threshold"
          ],
          [
            "Localisation",
            "Not claimed",
            "2.47 times finer in one dimension than the ideal classical protocol; 4.53 times smaller volume at equal latency"
          ]
        ]
      },
      "after": [
        "What the 2026 result does not show is security against well-equipped attackers. The authors state that an attack using two qubit pairs at the source’s own robustness could break the implemented extended version, that larger prior entanglement requires more challenge bits, and that verifier labs, clocks and distance measurements must be trusted. It is a certified quantum advantage in localisation under stated attacker limits, not a deployable location credential."
      ]
    },
    {
      "heading": "Open problems and how to read a position-verification headline",
      "body": [
        "The field’s theory has one big question: is there a protocol in which honest parties use polynomial resources but any attack needs exponential entanglement? Bluhm et al. and Kavuri et al. both name the gap between linear lower bounds and exponential known attacks as open. Practical questions follow: geometries beyond one dimension, slow quantum channels, trusted verifier hardware and the processing time of a real prover."
      ],
      "bullets": [
        "Ask which attacker model the claim covers: no pre-shared entanglement, a stated number of qubits, or a stated robustness. “Unconditionally secure” position verification has been ruled out since 2011.",
        "Ask what the honest prover had to do and how long it took; processing time and signal speed set the certified region, as the 86% coaxial cables did in 2026.",
        "Ask whether loss was handled by a commitment step or by assuming photons arrive; plain BB84-type protocols fail at 50% transmission.",
        "Ask whether the verifiers, their clocks and their distance measurements are trusted, and whether the experiment completed the full classical return path.",
        "Ask whether a localisation factor, such as 2.47 or 4.53, is compared with the best classical protocol, and in which geometry."
      ]
    }
  ],
  "refs": [
    {
      "title": "Position Based Cryptography",
      "url": "https://eprint.iacr.org/2009/364",
      "publisher": "N. Chandran, V. Goyal, R. Moriarty and R. Ostrovsky, IACR Cryptology ePrint Archive 2009/364 (full version of the CRYPTO 2009 paper)",
      "note": "Opened 29 December 2026. Abstract page. Checked that the authors show secure positioning is impossible in the standard model and that they construct information-theoretically secure positioning and position-based key exchange in the Bounded Retrieval Model; received 27 July 2009."
    },
    {
      "title": "Quantum Tagging: Authenticating Location via Quantum Information and Relativistic Signalling Constraints",
      "url": "https://arxiv.org/pdf/1008.2147",
      "publisher": "A. Kent, W. J. Munro and T. P. Spiller, Physical Review A 84, 012326 (2011); arXiv:1008.2147",
      "note": "Opened 29 December 2026. Full text PDF, plus the abstract page for dates (v1 12 August 2010) and the DOI. Checked the 2002 origin, the 2002–3 development of six schemes, the 2006 Tagging Systems patent by Kent, Beausoleil, Munro and Spiller, Scheme III with six states and a trit basis choice, and the one-singlet-per-round teleportation attack relying on Pauli corrections preserving each basis."
    },
    {
      "title": "Position-Based Quantum Cryptography: Impossibility and Constructions",
      "url": "https://arxiv.org/pdf/1009.2490",
      "publisher": "H. Buhrman, N. Chandran, S. Fehr, R. Gelles, V. Goyal, R. Ostrovsky and C. Schaffner, CRYPTO 2011; journal version DOI 10.1137/130913687; arXiv:1009.2490",
      "note": "Opened 29 December 2026. Full text PDF and the v4 abstract page (v1 13 September 2010). Checked the general attack by instantaneous non-local computation extending Vaidman, its double-exponential EPR-pair count, security of the BB84 scheme in the No-PE model with ε = 1 − h⁻¹(1/2) ≤ 0.89, the remark that an intermediate-basis attack achieves about 0.85, sequential repetition, and the attribution of broken schemes to Kent et al., Malaney and others."
    },
    {
      "title": "Simplified Instantaneous Non-Local Quantum Computation with Applications to Position-Based Cryptography",
      "url": "https://arxiv.org/abs/1101.1065v2",
      "publisher": "S. Beigi and R. König, New Journal of Physics 13, 093036 (2011); arXiv:1101.1065",
      "note": "Opened 29 December 2026. Abstract page. Checked the exponential reduction in entanglement over earlier techniques, that entanglement exponential in the number of communicated qubits suffices to break any position-based scheme, and the linear lower bound for a certain non-local measurement."
    },
    {
      "title": "A Monogamy-of-Entanglement Game with Applications to Device-Independent Quantum Cryptography",
      "url": "https://arxiv.org/pdf/1210.4359",
      "publisher": "M. Tomamichel, S. Fehr, J. Kaniewski and S. Wehner, New Journal of Physics 15, 103002 (2013); arXiv:1210.4359",
      "note": "Opened 29 December 2026. Full text PDF and the v3 abstract page for the DOI. Checked the game definition, the optimum cos²(π/8) = 1/2 + 1/(2√2) reached without entanglement, strong parallel repetition (1/2 + 1/(2√2))ⁿ, the position-verification soundness, the d·(…)ⁿ bound for a shared state of dimension d, the roughly 0.22n qubit tolerance, and that n EPR pairs break the n-fold scheme."
    },
    {
      "title": "A Single-Qubit Position Verification Protocol That Is Secure Against Multi-Qubit Attacks",
      "url": "https://arxiv.org/pdf/2104.06301v3",
      "publisher": "A. Bluhm, M. Christandl and F. Speelman, Nature Physics (2022), DOI 10.1038/s41567-022-01577-0; arXiv:2104.06301",
      "note": "Opened 29 December 2026. Full text PDF. Checked the QPV_f routing and measuring versions, security for q ≤ n/2 − 5 qubits per attacker with detection probability at least 2 × 10⁻², failure probability 2^(−2ⁿ) over random f, the ½ log n − 5 inner-product bound, the 2ⁿ EPR-pair best known attack, and the open questions on circuit size and the entanglement gap."
    },
    {
      "title": "Making Existing Quantum Position Verification Protocols Secure Against Arbitrary Transmission Loss",
      "url": "https://arxiv.org/abs/2312.12614v2",
      "publisher": "R. Allerstorfer, A. Bluhm, H. Buhrman, M. Christandl, L. Escolà-Farràs, F. Speelman and P. Verduyn Lunel, Physical Review Letters 135, 260801 (2025); arXiv:2312.12614",
      "note": "Opened 29 December 2026. Abstract page, plus the APS journal page for volume 135, article 260801 and publication on 22 December 2025. Checked photon presence detection, a small prover delay and a commitment step that reduce the effective loss to the prover’s laboratory, and the c-QPV_BB84^f protocol."
    },
    {
      "title": "Arbitrarily Loss-Tolerant Quantum Position Verification in a Single Execution",
      "url": "https://arxiv.org/pdf/2606.25037",
      "publisher": "L. Escolà-Farràs, B. Škorić and F. Speelman, arXiv:2606.25037 (2026)",
      "note": "Opened 29 December 2026. Full text PDF. Checked tolerance of arbitrary loss and noise up to 3.7%, the bound Pr[accept] ≤ 3λ_γ^k with λ_γ = 2^(h(γ))(1/2 + 1/(2√2)), the condition 4q ≤ n − k/4 − log n − 7, and that only classical inputs must travel at light speed."
    },
    {
      "title": "Towards Experimental Demonstration of Quantum Position Verification Using True Single Photons",
      "url": "https://arxiv.org/html/2502.04125",
      "publisher": "K. Kanneworff, M. Poortvliet, D. Bouwmeester, R. Allerstorfer, P. Verduyn Lunel, F. Speelman, H. Buhrman, P. Steindl and W. Löffler (Leiden University, QuSoft and others), arXiv:2502.04125 (2025)",
      "note": "Opened 29 December 2026. Full text HTML. Checked the quantum-dot source near 935 nm, 200 m of fibre per verifier, overall transmission 7.2–12.4%, HOM visibility 37.4 ± 6.4%, measured 0.48 against the 2/3 LOCC threshold, the modelled 0.870 for a near-ideal source, and the authors’ statement that they cannot yet claim fully secure QPV."
    },
    {
      "title": "Quantum Position Verification with Remote Untrusted Devices",
      "url": "https://arxiv.org/html/2601.16892",
      "publisher": "G. A. Kavuri, Y. Zhang, A. R. Gookin, …, E. Knill and L. K. Shalm (NIST, University of Colorado Boulder, Oak Ridge National Laboratory and others), Nature 659, 933–939 (2026); arXiv:2601.16892",
      "note": "Opened 29 December 2026. Full text HTML, plus the abstract page (v1 23 January 2026) and the Oak Ridge National Laboratory publication page for the Nature volume and pages. Checked 195.1 m verifier separation, 92.8 m prover distance, 224 of 232 and 102 of 103 runs passed, soundness 2⁻⁶⁴, 250,000 trials per second, detection efficiency above 81% against 2/3, coaxial signals at about 86% of light speed, the 2.47 and 4.53 localisation factors, run dates in 2024, and the two-qubit-pair attack the authors say could break the extended version."
    }
  ]
};
