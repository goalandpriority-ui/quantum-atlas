import type { Person } from "../people";

export const person: Person = {
  slug: "thomas-vidick",
  name: "Thomas Vidick",
  nationality: "Not stated in the sources we opened (originally from Belgium, according to EPFL and the Weizmann Institute)",
  field: "Theoretical computer science: quantum complexity theory, quantum interactive proofs and quantum cryptography",
  affiliations: [
    "EPFL, Lausanne: Full Professor in the School of Computer and Communication Sciences, head of the Quantum Complexity and Cryptography Laboratory (QCC); appointment announced May 2024, joined late 2024",
    "Weizmann Institute of Science, Rehovot: Department of Computer Science and Applied Mathematics (faculty from September 2022)",
    "California Institute of Technology: Computing and Mathematical Sciences (assistant professor 2014–2017, associate professor 2017–2018, professor 2018–2022)",
    "Massachusetts Institute of Technology (postdoctoral researcher, listed by Weizmann with the year 2013)",
    "University of California, Berkeley (PhD, 2011, advisor Umesh Vazirani)",
  ],
  era: "modern",
  shortBio:
    "Computer scientist at EPFL, formerly Caltech and Weizmann, co-author of MIP* = RE and of the first full security proof for device-independent quantum key distribution.",
  whyTheyMatter:
    "Thomas Vidick studies what a sceptical, purely classical verifier can learn from quantum devices it does not trust. That one question links his main results. With Umesh Vazirani he gave the first proof that quantum key distribution can be secure even when the devices themselves may have been built by the eavesdropper, with noise allowed. With four co-authors he proved MIP* = RE: a verifier talking to two entangled provers can check answers to every problem that a computer can confirm by search, including the halting problem. A consequence settled Tsirelson’s problem in physics and gave a negative answer to Connes’ embedding conjecture in operator algebras. He also co-wrote a test that lets one classical computer check that a single remote machine is genuinely quantum.",
  life: [
    { year: "2007", event: "Completes a BSc at the École Normale Supérieure in Paris and an MSc at Paris Diderot University, according to his Weizmann Institute profile." },
    { year: "2011", event: "Receives his PhD from the University of California, Berkeley. His thesis, “The Complexity of Entangled Games”, was supervised by Umesh Vazirani." },
    { year: "2012", event: "On 5 July, with Tsuyoshi Ito, posts ECCC report TR12-085 showing that MIP* contains NEXP, the first non-trivial lower bound on proofs with entangled provers; the paper appeared at FOCS 2012. On 5 October, with Vazirani, posts the first full proof of security for device-independent quantum key distribution with noisy devices." },
    { year: "2013", event: "Berkeley issues his thesis as technical report UCB/EECS-2013-32 on 1 May. Postdoctoral researcher at MIT; on 19 July, with Zeph Landau and Vazirani, posts the first polynomial-time algorithm for ground states of gapped one-dimensional Hamiltonians, listing MIT as his affiliation." },
    { year: "2014", event: "Becomes assistant professor of Computing and Mathematical Sciences at Caltech, a post he holds until 2017." },
    { year: "2016", event: "Receives a Presidential Early Career Award for Scientists and Engineers through the US National Science Foundation, for research at the interface of classical and quantum computing and communication." },
    { year: "2017", event: "Promoted to associate professor at Caltech. Named a CIFAR Azrieli Global Scholar (2017–2019)." },
    { year: "2018", event: "Becomes full professor at Caltech. “Practical device-independent quantum cryptography via entropy accumulation” appears in Nature Communications. On 2 April, with Brakerski, Christiano, Mahadev and Vazirani, posts a cryptographic test of quantumness for a single device." },
    { year: "2020", event: "On 14 January, with Zhengfeng Ji, Anand Natarajan, John Wright and Henry Yuen, posts “MIP* = RE” on arXiv." },
    { year: "2021", event: "Receives a Simons Investigator Award in Theoretical Computer Science from the Simons Foundation." },
    { year: "2022", event: "Joins the Weizmann Institute of Science in September as a principal investigator in the Department of Computer Science and Applied Mathematics." },
    { year: "2023", event: "Receives the National Academy of Sciences Michael and Sheila Held Prize, with an award of $100,000, listed with affiliations at Caltech and the Weizmann Institute." },
    { year: "2024", event: "Named a laureate of the Blavatnik Awards for Young Scientists in Israel (Physical Sciences and Engineering, Computer Science). On 23 May EPFL announces his appointment as full professor; he joins in late 2024." },
    { year: "2025", event: "In an EPFL News interview published on 4 April he describes quantum computing as noisy and somewhat over-hyped, and estimates about a decade before its breakthrough moment." },
  ],
  story: [
    {
      heading: "From Paris to Berkeley",
      paras: [
        "Vidick’s Weizmann Institute profile says he comes from Belgium and that mathematics held his attention from primary school. His formal training began in France. He completed a bachelor’s degree at the École Normale Supérieure in Paris and a master’s degree at Paris Diderot University, both in 2007. In a 2025 EPFL interview he said he first met quantum mechanics at master’s level and found it fascinating. That is a later start than many physicists have, and it shows in his work: he approaches quantum mechanics as a computer scientist, through questions about what can be computed, checked and kept secret, rather than through experiments or field theory.",
        "He moved to the University of California, Berkeley for his doctorate and worked under Umesh Vazirani, one of the founders of quantum complexity theory. Berkeley awarded the PhD in 2011. The thesis, “The Complexity of Entangled Games”, was later issued as an EECS technical report dated 1 May 2013. Its subject is a game with a referee and several players who cannot talk to each other once play starts. The players may share entangled qubits in advance. The thesis asks two linked questions. First, can entanglement help the players cheat a referee who is trying to check a mathematical claim? Second, can the strange correlations of entanglement be used for something constructive, such as producing random numbers that nobody could have predicted?",
        "Three results in the thesis set the direction of his career. He showed that a classical test for multilinear functions keeps working when the provers are entangled, which means that entangled proof systems can recognise at least the languages their classical counterparts can. He showed that the error of such games can be reduced by running many copies in parallel. And he gave a protocol, based on violating a Bell inequality, that certifies that the players’ output bits hold fresh randomness. The thesis abstract notes that the last task is impossible with classical devices alone, because a classical device could have computed its outputs from a fixed script.",
        "These three threads, entangled proofs, parallel repetition and certified randomness from Bell tests, became complexity theory, cryptography and verification in his later work. Vazirani remained a frequent co-author: he appears on the device-independent key distribution proof, the one-dimensional ground-state algorithm and the single-device test of quantumness described below.",
      ],
    },
    {
      heading: "MIT and the Caltech years",
      paras: [
        "After Berkeley, Vidick held a postdoctoral position at the Massachusetts Institute of Technology. The Weizmann profile dates it to 2013, and the 1D ground-state paper he posted in July 2013 gives MIT as his address. In 2014 he moved to the California Institute of Technology as assistant professor of Computing and Mathematical Sciences. Caltech promoted him to associate professor in 2017 and to full professor in 2018, a post he held until 2022.",
        "The Caltech years produced most of the results discussed below. The device-independent key distribution proof, already posted in 2012, was published in Physical Review Letters. The entropy accumulation paper with Rotem Arnon-Friedman, Frédéric Dupuis, Omar Fawzi and Renato Renner appeared in Nature Communications in 2018. The cryptographic test of quantumness with Zvika Brakerski, Paul Christiano, Urmila Mahadev and Vazirani was posted in April 2018 and later appeared in the Journal of the ACM. MIP* = RE was posted in January 2020.",
        "Recognition followed. The National Science Foundation lists him as a 2016 recipient of a Presidential Early Career Award for Scientists and Engineers (PECASE), citing research at the interface of classical and quantum computing and communication with consequences for data security, as well as his efforts to train interdisciplinary researchers. He was a CIFAR Azrieli Global Scholar from 2017 to 2019, received a Caltech student teaching award, and was named a Simons Investigator in Theoretical Computer Science in 2021.",
      ],
    },
    {
      heading: "Weizmann, EPFL and a sceptical view of the hype",
      paras: [
        "In September 2022 Vidick joined the Weizmann Institute of Science in Rehovot, Israel, as a principal investigator in the Department of Computer Science and Applied Mathematics. The institute’s profile of him is titled “keeping quantum computing honest”. It describes his programme as using interactive proofs and complexity theory to build verification protocols for quantum devices that scale, tolerate noise and can be trusted, and it connects that programme to quantum cryptography and a possible quantum internet. The same profile notes that his earlier research included quantum key distribution, including theoretical models of how an attacker might intercept a quantum key.",
        "Prizes in this period came from both countries he was linked to. The US National Academy of Sciences gave him its 2023 Michael and Sheila Held Prize, which carries $100,000 and rewards work in combinatorial and discrete optimisation or related areas, such as algorithm design and complexity theory, published within the previous eight years. The Academy’s citation states that he “has deepened and transformed our understanding of quantum complexity and quantum cryptography”. It names three results: MIP* = RE, the first security proof for device-independent quantum key distribution, and the first polynomial-time algorithm for ground states of gapped one-dimensional spin systems. In 2024 he was a laureate of the Blavatnik Awards for Young Scientists in Israel, nominated by the Weizmann Institute.",
        "On 23 May 2024 EPFL announced that the Board of the Swiss Federal Institutes of Technology had appointed him Full Professor of Computer Science and Communication Systems in the School of Computer and Communication Sciences. The announcement described him as a full professor at both Weizmann and Caltech at the time. He joined EPFL in late 2024 and heads the Quantum Complexity and Cryptography Laboratory. EPFL’s news office described the post as strengthening its Center for Quantum Science and Engineering, and characterised his research as sitting where theoretical computer science, quantum information and cryptography meet: complexity theory applied to quantum problems, and quantum phenomena used to look again at classical ideas in computer science.",
        "In the April 2025 EPFL interview he gave a measured view of the field. Quantum computing, he said, is “very noisy at the moment” and somewhat over-hyped. Existing machines have not yet solved a single interesting problem, though he called the experimental progress impressive. He compared the situation to machine learning some years ago, when theory was strong but practical results waited for larger computers, and estimated “a decade or so” before quantum computing has its breakthrough moment. He said he planned to spend more time at EPFL on complexity questions about many-body systems: which patterns of entanglement appear in lattices of particles, and whether such states can be written down in a form a computer can use.",
      ],
    },
    {
      heading: "Interactive proofs: checking what you cannot compute",
      paras: [
        "To see why MIP* = RE matters, start with the idea of an interactive proof. A verifier is an ordinary computer with limited time, say a number of steps that grows like a polynomial in the length of the input. A prover is an all-powerful but untrusted party. The prover claims that some statement is true, for example that a huge logical formula can be satisfied. The verifier may ask questions and must decide, from the answers, whether to accept. Two rules define a good protocol. If the claim is true, an honest prover can make the verifier accept. If the claim is false, no prover, however clever, can make the verifier accept except with small probability.",
        "With one prover, the verifier can check more than it could compute alone, but there is a ceiling. With two or more provers who are kept apart, the ceiling rises sharply. The reason is the same as in a police interview of two suspects in separate rooms. Each suspect must answer without knowing what the other was asked, so a lie told by one is likely to contradict the other. The verifier can cross-check the provers and catch inconsistencies that a single prover could hide.",
        "Babai, Fortnow and Lund turned this intuition into a theorem, published in 1991: the class MIP of problems with multi-prover interactive proofs equals NEXP, the problems whose solutions can be checked in exponential time. In plain terms, a verifier that runs for, say, n² steps on an input of n symbols can be convinced, through two separated provers, of the truth of a claim whose written proof would be about roughly 2 to the power n² symbols long. The verifier never reads that proof. It reads a handful of randomly chosen pieces of it and uses algebra to make sure the pieces fit together.",
        "The algebra is the key technical idea. The provers are asked to encode their proof as a low-degree polynomial in many variables. A polynomial of low degree is rigid: if you know its values on a few random lines, you can predict its values elsewhere, so a prover who tries to give answers that do not come from a single polynomial gets caught. Babai, Fortnow and Lund used a multilinearity test, checking that the answers behave like a polynomial of degree at most one in each variable. Vidick’s thesis began exactly here, by asking what happens to this test if the separated provers share entanglement.",
      ],
    },
    {
      heading: "Nonlocal games and the CHSH example",
      paras: [
        "A round of a two-prover protocol can be described as a nonlocal game. The referee sends question x to Alice and question y to Bob. They answer a and b without communicating. The referee checks a rule that depends on x, y, a and b. The value of the game is the best winning probability the players can achieve. Classical players can only share a fixed strategy, perhaps chosen at random beforehand. Quantum players can also share entangled qubits and choose their answers by measuring them.",
        "The best known example is the CHSH game, named after Clauser, Horne, Shimony and Holt. Each player gets one random bit and returns one bit. They win when the XOR of their answers equals the AND of their questions: answers must agree unless both questions are 1, in which case they must differ. No classical strategy wins more than 75% of the time. Players who share one Bell pair and measure at well-chosen angles win about 85.4% of the time, and Tsirelson proved that no quantum strategy does better.",
        "This gap is what makes entanglement dangerous for interactive proofs. The verifier relies on the provers’ answers being produced independently. Entangled provers are still unable to signal, yet their answers can be correlated in ways no shared script can produce. A test that classical provers pass only if honest might be passed by entangled cheaters. Before Vidick’s work it was not even known whether adding entanglement made multi-prover proofs weaker, because cheating provers grow stronger, or stronger, because honest provers can be asked to do more.",
        "The same gap is also a resource. If a referee sees players win CHSH far above 75%, it knows they must be measuring an entangled state, whatever the devices are made of. That inference, from observed statistics to facts about hidden devices, is the root of device-independent cryptography and of the verification results later in this profile.",
      ],
      worked: {
        title: "Worked example: classical and quantum scores in the CHSH game",
        steps: [
          "The questions (x, y) are each 0 or 1, giving four equally likely pairs: (0,0), (0,1), (1,0), (1,1). The players win if a XOR b equals x AND y.",
          "Classical try: both always answer 0. Then a XOR b = 0, which is correct for (0,0), (0,1) and (1,0), and wrong for (1,1). Winning probability = 3/4 = 0.75. No deterministic strategy wins all four, because the four winning conditions add up to a contradiction, so 0.75 is the classical maximum.",
          "Quantum strategy: share the Bell state (|00⟩ + |11⟩)/√2. Alice measures at angle 0 or π/4, Bob at π/8 or −π/8. For each question pair the angle between their measurements is π/8 when they should agree, and 3π/8 when they should differ.",
          "For a Bell pair, the probability that the outcomes agree is cos²(θ), where θ is the angle between the two measurement directions. With θ = π/8: cos²(π/8) = 0.8536. When they must differ, the probability of differing is sin²(3π/8) = 0.8536 as well.",
          "So the quantum winning probability is 0.8536 in every case. The usual CHSH quantity S is related to the winning probability p by S = 8p − 4. Classical: 8 × 0.75 − 4 = 2. Quantum: 8 × 0.8536 − 4 = 2.828, which is 2√2, the Tsirelson bound.",
          "Repetition sharpens the difference. If a cheating classical pair must win 10 independent rounds in a row, their chance is 0.75¹⁰ = 0.056. Over 100 rounds it falls to about 3 × 10⁻¹³. A referee who sees a long record of wins near 85% can be confident that the devices share entanglement.",
        ],
      },
    },
    {
      heading: "Entangled provers: from NEXP to NEEXP",
      paras: [
        "The first question was whether entanglement destroys the power of multi-prover proofs. For years the best lower bound for MIP*, the version with entangled provers, was much weaker than NEXP, because cheating provers could use entanglement to fool the classical tests. In a paper posted on 5 July 2012 as ECCC report TR12-085 and presented at FOCS 2012, Tsuyoshi Ito and Vidick proved that MIP* contains NEXP. Entangled provers are therefore at least as useful to a verifier as classical ones.",
        "The core of their proof is the statement from Vidick’s thesis: the multilinearity test of Babai, Fortnow and Lund stays sound when the provers share entanglement. They showed more. Any entangled strategy that passes the test with high probability can be closely imitated by a strategy that uses only shared randomness. In other words, the test forces the provers to behave almost classically, and the classical analysis then goes through. This idea, that a well-designed test can rigidly pin down how provers behave, runs through the rest of the MIP* story.",
        "The next step came from Anand Natarajan and John Wright, who would both be Vidick’s co-authors on MIP* = RE. Their 2019 paper “NEEXP in MIP*” showed that entangled provers can be used to verify problems in nondeterministic doubly exponential time, an exponential jump over the NEXP lower bound. Their abstract cites Ito and Vidick’s FOCS 2012 result as the best lower bound known before. The trick is to let the provers generate their own long, random questions by measuring shared entangled states, while uncertainty-principle arguments stop each prover from learning the other’s question.",
        "This changed the picture. Entanglement no longer looked like a weakness of the model. It let the verifier compress a large protocol into a smaller one: questions that would have been exponentially long could be sampled by the provers themselves and checked by the verifier with short messages. If one compression step was possible, perhaps it could be repeated. That idea led to MIP* = RE.",
      ],
      table: {
        caption: "Lower bounds on what multi-prover interactive proofs can verify, as stated on the pages we opened",
        head: ["Year", "Result", "Who", "Provers share entanglement?"],
        rows: [
          ["1991", "MIP = NEXP", "Babai, Fortnow and Lund (cited in Ito and Vidick’s abstract)", "No"],
          ["2012", "NEXP is contained in MIP*", "Ito and Vidick, ECCC TR12-085, FOCS 2012", "Yes"],
          ["2019", "NEEXP is contained in MIP*", "Natarajan and Wright, arXiv:1904.05870", "Yes"],
          ["2020", "MIP* = RE", "Ji, Natarajan, Vidick, Wright and Yuen, arXiv:2001.04383", "Yes"],
        ],
      },
    },
    {
      heading: "MIP* = RE: compression and the halting problem",
      paras: [
        "On 14 January 2020 Zhengfeng Ji, Anand Natarajan, Thomas Vidick, John Wright and Henry Yuen posted “MIP* = RE”. The title is the result. MIP* is the class of problems decided by a classical verifier talking to several all-powerful quantum provers who share entanglement. RE is the class of recursively enumerable problems: those where a yes answer can always be confirmed by a computer search that eventually finds it, even if a no answer can never be confirmed. The halting problem is the standard example. If a program halts, you can run it and watch it halt. If it never halts, no finite run tells you so.",
        "The upper bound, MIP* inside RE, was already known: a computer can search through ever larger strategies and will eventually find one that convinces the verifier if one exists. The new part is the lower bound. The paper gives an efficient procedure that takes any program M and produces a two-player nonlocal game G with this property: if M halts, entangled players can win G with probability 1; if M never halts, they cannot win with probability above 1/2. Deciding which case holds would decide the halting problem, which Alan Turing showed in the 1930s that no algorithm can do.",
        "The abstract names three ingredients. A quantum low-degree test pins entangled provers to answers that come from a polynomial, extending the Ito–Vidick idea. A classical test for polynomials of low individual degree supplies the algebra. A recursive compression framework does the main work. Compression takes a verifier that would need very long questions and builds a new game, with much shorter questions, whose entangled value matches the old one closely. The provers generate the long questions themselves from shared entanglement, and the tests keep them honest.",
        "Applied once, compression turns exponential checks into polynomial ones. Applied to itself, it lets a game simulate a game that simulates a game, and so on with no fixed limit. The authors use this self-reference, in the style of Turing’s own proof, to build a game whose value encodes whether a given program halts. The arXiv record lists a fourth version dated 19 October 2026, a reminder that a proof of this length is still being refined years after first posting.",
      ],
      worked: {
        title: "Worked example: how fast compression climbs the ladder of problem sizes",
        steps: [
          "Take an input of n = 10 symbols and a verifier allowed about n = 10 units of work per step, to keep the numbers small.",
          "Classical two-prover proofs (MIP = NEXP) let such a verifier check a proof of about 2ⁿ = 2¹⁰ = 1,024 symbols, by spot checks, without reading it.",
          "One level up, NEEXP, the proof can have about 2^(2ⁿ) = 2^1024 symbols. Written in decimal, 2^1024 is a 309-digit number, far more than the roughly 10⁸⁰ atoms usually estimated for the observable universe.",
          "Each further compression step adds another level to this tower of powers of two: 2^(2^(2^10)), and so on. Natarajan and Wright reached the second level; MIP* = RE removes the ceiling altogether.",
          "Halting fits on no fixed level of the tower. A program might run for 2^1024 steps and then stop, or might run forever. Because a game can now encode computations of any length, a game’s entangled value can tell the two apart: value 1 if the program halts, at most 1/2 if it does not.",
          "Consequence: suppose someone had an algorithm that estimated the entangled value of any game to within ±0.2. Run it on the game for program M. An estimate of 0.8 or more means the value cannot be 1/2 or less, so M halts; an estimate of 0.7 or less means the value is not 1, so M does not halt. That would decide the halting problem, so no such algorithm exists.",
        ],
      },
    },
    {
      heading: "Tsirelson’s problem and Connes’ embedding conjecture",
      paras: [
        "MIP* = RE is a statement about computation, but its abstract draws consequences far outside computer science. The first concerns physics. There are two standard mathematical ways to describe two parties who share a quantum system and measure it separately. In the tensor-product model, the joint system is built from two pieces, one for each party, and each party measures only its own piece. In the commuting-operator model, there is a single shared system, and the only requirement is that each party’s measurements commute with the other’s, so that the order of measurement does not matter. For finite systems the two models give the same correlations. Tsirelson’s problem asked whether they also agree in the limit, for infinite systems.",
        "The MIP* = RE paper shows they do not. If the two sets of correlations agreed, there would be an algorithm to approximate the entangled value of any game: one search from below over finite tensor-product strategies, and one search from above using the commuting-operator description, meeting in the middle. That algorithm would decide the halting problem through the reduction above. So the closure of the tensor-product correlations is strictly smaller than the set of commuting-operator correlations.",
        "The second consequence is in pure mathematics. Earlier work by other researchers had shown that a positive answer to Tsirelson’s problem was equivalent to Connes’ embedding conjecture, a question in the theory of von Neumann algebras, which are the operator algebras used in the mathematical foundations of quantum mechanics. The conjecture asserted, roughly, that every such algebra of a certain kind can be approximated by finite matrices. The MIP* = RE abstract presents its result as a refutation of the conjecture. The Blavatnik Awards citation says the work helped resolve problems in pure mathematics that had been open for more than 50 years.",
        "Two limits should be kept in mind. First, the separation is not constructive in any practical sense: it does not hand physicists a laboratory experiment whose statistics distinguish the two models, and nothing suggests such an experiment is around the corner. Second, the result says that approximating the value of a game is impossible in general. It does not say that the value of a particular small game, such as CHSH, is hard to compute. CHSH’s quantum value of about 0.854 has been known exactly for decades.",
      ],
    },
    {
      heading: "Device-independent quantum key distribution",
      paras: [
        "Quantum key distribution lets two parties, usually called Alice and Bob, grow a shared secret key while any eavesdropper who listens disturbs the quantum signals and is detected. Standard security proofs assume the devices do what their specification says: a photon source emits the states it should, a detector measures in the basis it claims. Real hardware does not always match its specification, and any mismatch is a possible opening for an attacker. Device-independent QKD removes the assumption. Alice and Bob treat their devices as black boxes with buttons and lights, possibly built by the adversary, and trust only the statistics they observe.",
        "The idea goes back to Bell tests. If the boxes win the CHSH game far above the classical 75%, the outputs must come from measurements on entangled systems, and the closer the score is to 85.4%, the less any third party can know about the outputs. Turning that intuition into a proof was hard. The boxes might keep memory between rounds and behave differently each time, and the eavesdropper might hold quantum information correlated with every round at once.",
        "In a paper posted on 5 October 2012, Vazirani and Vidick gave the first device-independent proof of security for a QKD protocol that yields a linear amount of key, meaning key length proportional to the number of rounds, even when the devices suffer a constant rate of noise. The abstract states only two assumptions: the laboratories holding the two devices are spatially isolated, and the devices and the eavesdropper obey quantum mechanics. Earlier proofs needed either many independent pairs of devices or noise-free operation, neither of which is realistic. The paper was published in Physical Review Letters as volume 113, article 140501.",
        "What the proof did not do is equally important. Its key rates and noise tolerance were far below what experiments could offer, and the number of rounds needed for a meaningful key was very large. It was a proof that device-independent security is possible in principle with one pair of noisy devices, not a recipe for a working system. Closing that gap took further theory, including work Vidick co-authored, and experiments that could perform loophole-free Bell tests over many rounds.",
      ],
    },
    {
      heading: "Entropy accumulation: making the security proof practical",
      paras: [
        "The tool that brought device-independent QKD within experimental reach is entropy accumulation. Rotem Arnon-Friedman, Frédéric Dupuis, Omar Fawzi, Renato Renner and Vidick described it in “Practical device-independent quantum cryptography via entropy accumulation”, published in Nature Communications (volume 9, article 459) in 2018. The difficulty it solves is that the rounds of a real protocol are not independent. The devices may remember earlier rounds, so the randomness in round 1,000 might depend on what happened in round 999.",
        "Entropy accumulation says that, under mild conditions on how rounds are generated in sequence, the total unpredictability of the outputs is roughly the sum of the unpredictability of each round, measured against everything that happened before. The sum carries a correction term that shrinks like one over the square root of the number of rounds. So a security analysis can be done one round at a time, as if the rounds were independent, and the price of dropping that assumption becomes small for long runs.",
        "The paper reports concrete gains. For large numbers of rounds the protocol tolerates a quantum bit error rate of up to about 7.1%, compared with about 1.6% for the previously established explicit rates. Its key-rate curve for about 10¹⁵ rounds nearly matches the best rate possible for independent rounds. The authors argue that these parameters are within reach of the technology shown in recent loophole-free Bell experiments.",
        "The paper models honest devices that share a noisy Bell pair, a Werner state with noise parameter ν. In that model, the CHSH winning probability is [2 + √2(1 − ν)]/4 and the bit error rate between Alice’s and Bob’s key bits is ν/2. These two formulas let us translate an error-rate threshold into a Bell-test score, as the worked example below does.",
      ],
      worked: {
        title: "Worked example: what a 7.1% error threshold means for the Bell score",
        steps: [
          "In the Werner-state model from the paper, bit error rate Q = ν/2. A threshold of Q = 7.1% therefore corresponds to noise ν = 2 × 0.071 = 0.142.",
          "CHSH winning probability p = [2 + √2(1 − ν)]/4 = [2 + 1.4142 × 0.858]/4 = [2 + 1.2134]/4 = 0.8033.",
          "In terms of S = 8p − 4, that is S = 2.43. The devices may fall well short of the ideal 2.83 and still produce secret key under the new analysis.",
          "The older threshold, Q = 1.6%, gives ν = 0.032 and p = [2 + 1.4142 × 0.968]/4 = 0.8422, that is S = 2.74. Devices had to be close to perfect.",
          "Finite-size cost: the correction scales like 1/√n. For n = 1.5 × 10⁶ rounds, 1/√n ≈ 0.00082. For n = 10¹⁵ rounds, 1/√n ≈ 3.2 × 10⁻⁸. That is why the 10¹⁵-round curve nearly reaches the asymptotic rate, while runs of a million rounds pay a noticeable penalty.",
        ],
      },
    },
    {
      heading: "From proof to laboratory: the 2022 trapped-ion experiment",
      paras: [
        "The theory found an experimental test in a paper posted on 29 September 2021 by D. P. Nadlinger and colleagues, a team of 15 authors that includes Renato Renner, and published in Nature in 2022 (volume 607, pages 682–686). Vidick is not an author. The experiment shows how far the device-independent programme had come by then, and its security analysis is built on the finite-statistics methods developed in the line of work that entropy accumulation belongs to.",
        "The team generated entanglement between two trapped-ion qubits in separate traps about 2 metres apart, linked by optical fibre, using an event-ready scheme: a photon detection signals that an entangled pair has been created, so no rounds are wasted on failed attempts. They then ran a complete protocol: Bell testing on a random subset of rounds, error correction, and privacy amplification, with secrecy certified from the measurement statistics alone.",
        "The numbers in the full text are modest but real. The run used 1.5 million rounds over 7.9 hours of wall-clock time, including a 4.4-hour pause caused by a laser failure. The final key was 95,884 bits long, with a soundness error of 10⁻¹⁰. In a representative characterisation dataset, the CHSH value was S = 2.677, the quantum bit error rate was 1.44%, and the fidelity of the shared state to a maximally entangled state was 96.0%. The authors write that “provably secure cryptography with real-world devices is possible.”",
        "Two metres is not a telecommunications link, and 96 kilobits in an afternoon is far too slow for practical use. The experiment shows feasibility, not readiness. It does show that the assumptions in the Vazirani–Vidick abstract, isolated labs and quantum mechanics, plus finite-round analysis of the entropy accumulation kind, are enough to produce a certified key from hardware nobody has to trust.",
      ],
      table: {
        caption: "Device-independent QKD, from first proof to first full experiment (figures from the opened pages)",
        head: ["Year", "Work", "Key figure"],
        rows: [
          ["2012", "Vazirani and Vidick, arXiv:1210.1810", "First proof with linear key length and a constant noise rate"],
          ["2018", "Arnon-Friedman, Dupuis, Fawzi, Renner and Vidick, Nature Communications 9, 459", "Error tolerance about 7.1%, up from about 1.6%"],
          ["2022", "Nadlinger et al., Nature 607, 682–686", "95,884-bit key from 1.5 million rounds, ions about 2 m apart"],
          ["2022", "Same experiment, characterisation data", "S = 2.677, error rate 1.44%, fidelity 96.0%"],
        ],
      },
      worked: {
        title: "Worked example: reading the experiment’s numbers",
        steps: [
          "Key per round: 95,884 bits ÷ 1,500,000 rounds = 0.064 bits of final key per round.",
          "Rate of entanglement: 1.5 million rounds in 7.9 hours, of which 4.4 hours were a pause, leaves 3.5 hours of running. 1,500,000 ÷ (3.5 × 3,600 s) ≈ 119 rounds per second while running.",
          "Bell score as a winning probability: p = (S + 4)/8 = (2.677 + 4)/8 = 0.835. This is well above the classical limit of 0.75, and below the ideal 0.854.",
          "Compare with the entropy accumulation thresholds: S = 2.677 lies between the old 1.6% threshold point (S ≈ 2.74) and the new 7.1% point (S ≈ 2.43). Measured error was 1.44%, comfortably inside the 7.1% tolerance. The Werner model is only a simple guide here: real devices have other imperfections, so their S and error rate need not match one formula.",
        ],
      },
    },
    {
      heading: "Proofs of quantumness and certified randomness from one device",
      paras: [
        "Device-independent protocols need two devices that cannot communicate, which in practice means distance or shielding. A natural question is whether a classical verifier can test a single quantum computer, sitting in someone else’s data centre, and become convinced that it really is quantum. Without the separation, Bell tests do not apply. In a paper posted on 2 April 2018, Zvika Brakerski, Paul Christiano, Urmila Mahadev, Umesh Vazirani and Vidick replaced the separation with cryptography. The Blavatnik Awards page lists the paper as published in the Journal of the ACM in 2021.",
        "Their model has one quantum device and one classical verifier, both limited to polynomial time. The paper gives two protocols. The first lets the verifier check efficiently that the device is quantum. The second extracts randomness from the device that the verifier can certify as fresh, even though the device is untrusted. Both rely on a new primitive: trapdoor claw-free functions with an adaptive hardcore bit, secure against quantum attackers. The authors build these from the learning with errors problem, a lattice problem that is also the basis of several post-quantum encryption schemes.",
        "A claw-free pair is two functions, f₀ and f₁, such that each output y has exactly one preimage under each: f₀(x₀) = f₁(x₁) = y. Finding both x₀ and x₁ for the same y, a claw, is assumed hard without a secret trapdoor. The verifier holds the trapdoor. A quantum device can evaluate both functions on a superposition, measure y, and be left holding a superposition of the two preimages. The verifier then asks for one of two things at random: either a preimage, which is easy for anyone, or the result of measuring in a different basis, which yields a string d that must satisfy an equation involving both x₀ and x₁. A quantum device holding the superposition can answer either request. A classical device that could answer both on demand could be used to find information about claws, which the hardness assumption forbids. The adaptive hardcore bit property is what makes this last step rigorous.",
        "The scheme is not yet a practical test. It needs a fault-tolerant quantum computer to evaluate lattice-based functions coherently, which current machines cannot do at useful sizes. But it showed that computational hardness can stand in for the spatial separation of Bell tests, and that idea became a template for later single-device tests of quantumness and certified randomness.",
      ],
      worked: {
        title: "Worked example: a toy version of the equation test",
        steps: [
          "This is a simplified illustration with 4-bit strings, not the real lattice construction. Suppose the two preimages of the measured y are x₀ = 0110 and x₁ = 1011.",
          "Their bitwise XOR is x₀ ⊕ x₁ = 1101. In the toy test, a valid answer to the second kind of request is a string d with d · (x₀ ⊕ x₁) = 0, where the dot product is taken bit by bit and added mod 2.",
          "Of the 16 possible 4-bit strings d, exactly 8 satisfy d · 1101 = 0. For example d = 0010 gives 0, while d = 1000 gives 1.",
          "A device that guesses d at random passes half the time. A real quantum device holding the superposition of x₀ and x₁ and measuring in the Hadamard basis always returns a valid d.",
          "The verifier, holding the trapdoor, knows x₀ and x₁ and checks d instantly. A classical cheater who could always produce both a valid preimage and a valid d would, in effect, learn about x₀ ⊕ x₁, and the hardness of learning with errors rules that out. Repeating the test many times turns the gap between 50% and 100% into a confident verdict.",
        ],
      },
    },
    {
      heading: "Ground states of one-dimensional quantum systems",
      paras: [
        "Not all of Vidick’s work concerns proofs and cryptography. In a paper posted on 19 July 2013, Zeph Landau, Umesh Vazirani and Vidick gave the first randomised polynomial-time algorithm for finding the ground state, the lowest-energy state, of a gapped one-dimensional quantum system. The National Academy of Sciences named this result in its Held Prize citation.",
        "The setting is a line of n particles, each with d possible levels (d = 2 for qubits). The energy is a sum of terms, each acting only on two neighbouring particles. The system is gapped when the energy of the first excited state lies a fixed amount ε above the ground energy. Physicists had long used the density matrix renormalisation group (DMRG), a heuristic that works very well on such chains but comes with no guarantee of success. The question was whether a guaranteed efficient algorithm exists.",
        "The answer uses matrix product states. A general state of n qubits needs 2ⁿ complex numbers, but ground states of gapped 1D chains have limited entanglement across any cut, and such states can be written as a chain of small matrices, one per site. Landau, Vazirani and Vidick combined structural results about gapped chains with convex programming and ideas borrowed from classical algorithms for one-dimensional constraint satisfaction. Their algorithm outputs a matrix product state of polynomial size whose overlap with the true ground state is at least 1 − η, with high probability.",
        "The guarantee comes with a large exponent. The running time is n raised to a power c(d, ε) that grows as 2 to the power of a quantity like log³d/ε, times a polynomial in n/η. For fixed d and gap it is polynomial in n, which is the point of the theorem, but for small gaps the exponent becomes very large, so DMRG remains the practical tool. The result’s value is in what it proves: in one dimension, gapped quantum systems are classically tractable, so a quantum computer is not needed for them. Later work on rigorous renormalisation algorithms and area laws for low-energy states in 1D, listed among his significant publications by the Blavatnik Awards, built on this.",
      ],
      worked: {
        title: "Worked example: why matrix product states save so much memory",
        steps: [
          "Take a chain of n = 100 qubits. A general state needs 2¹⁰⁰ ≈ 1.27 × 10³⁰ complex amplitudes. No computer can store that.",
          "A matrix product state with bond dimension D stores, for each site, d matrices of size D × D. The count is about n × d × D² numbers.",
          "With n = 100, d = 2 and D = 100: 100 × 2 × 100² = 2,000,000 numbers, which fits easily in a laptop’s memory.",
          "Bond dimension measures how much entanglement can cross a cut of the chain: at most log₂D qubits’ worth. D = 100 allows about 6.6 qubits of entanglement across each cut.",
          "The theorem shows that for a gapped 1D chain, a polynomial bond dimension is enough to approximate the ground state to inverse-polynomial accuracy, and that such an approximation can be found in polynomial time.",
        ],
      },
    },
    {
      heading: "Limits, open questions and where things stand in 2026",
      paras: [
        "Each of the main results has clear limits. MIP* = RE is a statement about idealised provers with unlimited power and unlimited entanglement. It does not say that real quantum devices can solve the halting problem, and it does not give a way to do so. It says that a polynomial-time classical verifier can be convinced, by provers who may hold infinite-dimensional entangled systems, of claims that no algorithm can settle. The honest provers in the MIP* = RE games may need enormous amounts of entanglement, growing with the length of the computation being certified.",
        "Device-independent QKD works, as the 2022 ion experiment shows, but over 2 metres and at a low key rate. Extending it to useful distances needs entanglement distribution and Bell tests with high detection efficiency over long links. The proof of quantumness from learning with errors needs a fault-tolerant quantum computer to run at useful sizes. The 1D ground-state algorithm is polynomial but has a large exponent, and its guarantee does not extend to two-dimensional systems, where the classical complexity of ground states is a central open problem.",
        "Vidick’s own description of his plans, from the 2025 EPFL interview, points to that last area: patterns of entanglement in lattices of particles and whether such states can be represented in a form a computer can use. His Weizmann profile frames his programme around verification of quantum devices that is scalable, tolerant of noise and trustworthy, and his EPFL laboratory is named for its two themes, quantum complexity and cryptography. The Blavatnik citation adds the field of quantum computational cryptography, in which security rests on both quantum effects and computational hardness, as an area his work helped shape.",
        "His public view of the field’s practical state is cautious. In April 2025 he said no existing quantum machine had yet solved a single interesting problem and that the breakthrough moment was perhaps a decade away. The verification results are, in a sense, his answer to that caution: tools that let a classical user check, rather than take on trust, what a quantum device claims to do.",
      ],
    },
  ],
  keyContributions: [
    {
      title: "MIP* = RE",
      year: "2020",
      description:
        "With Ji, Natarajan, Wright and Yuen, proved that classical verifiers interacting with entangled quantum provers can verify exactly the recursively enumerable languages. The proof uses quantum low-degree testing and recursive compression of games, and gives an efficient reduction from the halting problem to deciding whether a nonlocal game has entangled value 1 or at most 1/2. It implies a negative answer to Tsirelson’s problem and refutes Connes’ embedding conjecture.",
    },
    {
      title: "First full security proof for device-independent QKD",
      year: "2012",
      description:
        "With Umesh Vazirani, gave the first proof that a quantum key distribution protocol stays secure when the devices are untrusted and possibly built by the adversary, while still producing key proportional to the number of rounds under a constant noise rate. The only assumptions are isolated laboratories and quantum mechanics. Earlier proofs needed many independent device pairs or noise-free devices.",
    },
    {
      title: "Entanglement cannot weaken multi-prover proofs",
      year: "2012",
      description:
        "With Tsuyoshi Ito, showed that MIP* contains NEXP, the first non-trivial lower bound on proofs with entangled provers. The core lemma, from his thesis, shows that the Babai–Fortnow–Lund multilinearity test remains sound against entangled provers, and that any strategy passing it is nearly classical. This rigidity idea underlies the later NEEXP and RE results.",
    },
    {
      title: "Entropy accumulation for practical device-independent cryptography",
      year: "2018",
      description:
        "With Arnon-Friedman, Dupuis, Fawzi and Renner, showed that the total entropy of a sequential protocol is roughly the sum of per-round contributions, without assuming independent rounds. Applied to device-independent QKD, it raised the tolerable error rate from about 1.6% to about 7.1% and gave rates close to the independent-round optimum for long runs, bringing experiments within reach.",
    },
    {
      title: "Cryptographic test of quantumness for a single device",
      year: "2018",
      description:
        "With Brakerski, Christiano, Mahadev and Vazirani, designed protocols in which one classical polynomial-time verifier tests a single untrusted quantum device, both to confirm it is quantum and to certify fresh randomness from it. The protocols rest on trapdoor claw-free functions with an adaptive hardcore bit, built from the learning with errors problem.",
    },
    {
      title: "Polynomial-time algorithm for gapped 1D ground states",
      year: "2013",
      description:
        "With Zeph Landau and Umesh Vazirani, gave the first randomised polynomial-time algorithm that finds a matrix product state approximating the ground state of any gapped one-dimensional local Hamiltonian. The running time is polynomial in the chain length for fixed local dimension and gap, showing that such systems are classically tractable, though the exponent grows quickly as the gap shrinks.",
    },
  ],
  honors: [
    { year: "2016", name: "Presidential Early Career Award for Scientists and Engineers, through the US National Science Foundation (NSF lists 2016; the Blavatnik Awards page lists 2019)" },
    { year: "2017–2019", name: "CIFAR Azrieli Global Scholar, Canadian Institute for Advanced Research" },
    { year: "2017–2018", name: "Associated Students of the California Institute of Technology (ASCIT) Teaching Award (Weizmann lists 2017–2018; the Blavatnik Awards page lists 2019)" },
    { year: "2021", name: "Simons Investigator Award in Theoretical Computer Science, Simons Foundation" },
    { year: "2023", name: "Michael and Sheila Held Prize, US National Academy of Sciences" },
    { year: "2024", name: "Blavatnik Awards for Young Scientists in Israel, Laureate, Physical Sciences and Engineering (Computer Science)" },
  ],
  publications: [
    { title: "A multi-prover interactive proof for NEXP sound against entangled provers (with T. Ito)", year: "2012", venue: "ECCC TR12-085; FOCS 2012", url: "https://eccc.weizmann.ac.il/report/2012/085" },
    { title: "Fully device independent quantum key distribution (with U. Vazirani)", year: "2012", venue: "arXiv:1210.1810; Physical Review Letters 113, 140501", url: "https://arxiv.org/abs/1210.1810" },
    { title: "The Complexity of Entangled Games (PhD thesis)", year: "2013", venue: "UC Berkeley EECS Technical Report UCB/EECS-2013-32", url: "https://www2.eecs.berkeley.edu/Pubs/TechRpts/2013/EECS-2013-32.html" },
    { title: "A polynomial-time algorithm for the ground state of 1D gapped local Hamiltonians (with Z. Landau and U. Vazirani)", year: "2013", venue: "arXiv:1307.5143", url: "https://arxiv.org/abs/1307.5143" },
    { title: "Practical device-independent quantum cryptography via entropy accumulation (with R. Arnon-Friedman, F. Dupuis, O. Fawzi and R. Renner)", year: "2018", venue: "Nature Communications 9, 459", url: "https://www.doi.org/10.1038/S41467-017-02307-4" },
    { title: "A Cryptographic Test of Quantumness and Certifiable Randomness from a Single Quantum Device (with Z. Brakerski, P. Christiano, U. Mahadev and U. Vazirani)", year: "2018", venue: "arXiv:1804.00640; Journal of the ACM (2021)", url: "https://arxiv.org/abs/1804.00640v4" },
    { title: "MIP* = RE (with Z. Ji, A. Natarajan, J. Wright and H. Yuen)", year: "2020", venue: "arXiv:2001.04383", url: "https://arxiv.org/abs/2001.04383" },
  ],
  legacy: [
    "MIP* = RE changed how researchers think about entanglement in proof systems. Before 2012 it was an open question whether entangled provers made multi-prover proofs weaker. After Ito and Vidick it was known they were at least as strong; after Natarajan and Wright, strictly stronger in the sense of reaching NEEXP; after Ji, Natarajan, Vidick, Wright and Yuen, as strong as any proof system can be. The same work answered Tsirelson’s problem and refuted Connes’ embedding conjecture, an example of a computer science argument settling questions in physics and operator algebras.",
    "In cryptography, the 2012 device-independent proof with Vazirani and the 2018 entropy accumulation paper turned device independence from an idea into a theory with workable parameters. The 2022 trapped-ion experiment by Nadlinger and colleagues, which certified a 95,884-bit key from measurement statistics alone, shows the programme reaching the laboratory, even if at short range and low rates.",
    "The 2018 test of quantumness with Brakerski, Christiano, Mahadev and Vazirani opened a cryptographic route to verifying a single untrusted quantum device, replacing the spatial separation of Bell tests with computational hardness. It belongs to what the Blavatnik citation calls quantum computational cryptography, a field Vidick’s work helped shape.",
    "Through his posts at Caltech, the Weizmann Institute and EPFL he has also worked as a teacher and mentor. His Caltech PECASE citation mentions training a new generation of interdisciplinary researchers, he received a student teaching award at Caltech, and at EPFL he leads the Quantum Complexity and Cryptography Laboratory, where he said in 2025 that he found the students very strong.",
  ],
  misconceptions: [
    {
      myth: "MIP* = RE means quantum computers can solve the halting problem.",
      fact: "No. The result concerns a classical verifier checking claims made by idealised provers with unlimited computing power and possibly unlimited entanglement. It says the verifier can be convinced of halting claims, not that any physical machine can decide halting. Quantum computers can be simulated by classical ones, slowly, so they decide exactly the same problems.",
    },
    {
      myth: "Device-independent QKD needs no assumptions at all.",
      fact: "The Vazirani–Vidick abstract states two: the laboratories holding the devices are spatially isolated, and the devices and eavesdropper obey quantum mechanics. Alice and Bob also need trusted classical computing and some initial randomness to choose test rounds. What is removed is trust in how the quantum devices work inside.",
    },
    {
      myth: "Refuting Connes’ embedding conjecture shows an experiment can tell two models of quantum mechanics apart.",
      fact: "The separation between tensor-product and commuting-operator correlations concerns infinite-dimensional limits. The proof is not constructive in a laboratory sense and gives no small experiment whose statistics would distinguish the two models.",
    },
    {
      myth: "The 1D ground-state algorithm made DMRG obsolete.",
      fact: "The Landau–Vazirani–Vidick algorithm is guaranteed to run in polynomial time, but its exponent grows quickly as the energy gap shrinks. DMRG has no such guarantee but is far faster in practice. The theorem’s value is in proving that gapped 1D systems are classically tractable.",
    },
  ],
  faq: [
    {
      q: "What is Thomas Vidick best known for?",
      a: "He is best known as one of the five authors of MIP* = RE (2020), with Zhengfeng Ji, Anand Natarajan, John Wright and Henry Yuen. The paper shows that a classical verifier interacting with entangled quantum provers can verify every recursively enumerable language, including the halting problem, and it settles Tsirelson’s problem and Connes’ embedding conjecture. He is also known for the first full security proof of device-independent quantum key distribution with Umesh Vazirani, and for a cryptographic test of quantumness for a single device.",
    },
    {
      q: "Where does Thomas Vidick work?",
      a: "EPFL announced on 23 May 2024 that he had been appointed Full Professor of Computer Science and Communication Systems in its School of Computer and Communication Sciences, and he joined in late 2024. He heads the Quantum Complexity and Cryptography Laboratory there. He joined the Weizmann Institute of Science in September 2022, and before that was at Caltech from 2014 to 2022, rising from assistant professor to professor.",
    },
    {
      q: "Where did he study?",
      a: "According to his Weizmann Institute profile, he received a BSc from the École Normale Supérieure in Paris and an MSc from Paris Diderot University, both in 2007, and a PhD from the University of California, Berkeley in 2011. His doctoral advisor was Umesh Vazirani, and his thesis, “The Complexity of Entangled Games”, was issued as a Berkeley technical report in 2013. He then held a postdoctoral position at MIT.",
    },
    {
      q: "What does MIP* = RE mean in plain language?",
      a: "MIP* is the set of problems where a limited classical computer can be convinced of a true answer by questioning several separated, all-powerful provers who share entanglement, while false claims get caught. RE is the set of problems where a yes answer can be confirmed by a search that eventually finds it, such as whether a program halts. The equality says entangled provers can convince a verifier of anything in RE and nothing beyond it.",
    },
    {
      q: "Why does MIP* = RE matter outside computer science?",
      a: "The paper shows that if two standard mathematical models of separated quantum measurements gave the same correlations in the limit, there would be an algorithm to approximate the value of any nonlocal game, which would decide the halting problem. So the models differ, answering Tsirelson’s problem in the negative. Because that problem was known to be equivalent to Connes’ embedding conjecture in operator algebras, the paper also refutes that conjecture.",
    },
    {
      q: "What is device-independent quantum key distribution?",
      a: "It is key distribution in which Alice and Bob do not trust their quantum devices. They treat them as black boxes and certify security only from the statistics they see, mainly the violation of a Bell inequality such as CHSH. In 2012 Vazirani and Vidick gave the first proof that this works with one pair of noisy devices and yields a key proportional to the number of rounds, assuming only isolated labs and quantum mechanics.",
    },
    {
      q: "Has device-independent QKD been demonstrated?",
      a: "Yes, at short range. A team led by D. P. Nadlinger, including Renato Renner, reported in Nature in 2022 a full device-independent protocol using two trapped ions about 2 metres apart. Over 1.5 million rounds and 7.9 hours of wall-clock time, they produced a 95,884-bit key. They reported a CHSH value of 2.677 and an error rate of 1.44%. Vidick was not an author.",
    },
    {
      q: "What is entropy accumulation?",
      a: "It is a theorem, published in Nature Communications in 2018 by Arnon-Friedman, Dupuis, Fawzi, Renner and Vidick, saying that the unpredictability of a long sequential process is roughly the sum of its per-round contributions, with a correction that shrinks like one over the square root of the number of rounds. It lets security proofs treat rounds almost as if they were independent, raising the tolerable error rate for device-independent QKD to about 7.1%.",
    },
    {
      q: "What is a proof of quantumness?",
      a: "It is a test that lets a classical computer check that a remote device is genuinely quantum. In the 2018 protocol by Brakerski, Christiano, Mahadev, Vazirani and Vidick, the verifier uses trapdoor claw-free functions built from the learning with errors problem. A quantum device can answer either of two challenge types; a classical device that could answer both would break the hardness assumption. The same idea yields certified random numbers from a single untrusted device.",
    },
    {
      q: "What prizes has he received?",
      a: "The pages we opened list a 2016 Presidential Early Career Award for Scientists and Engineers through the NSF, a CIFAR Azrieli Global Scholar award (2017–2019), a Caltech student teaching award, a 2021 Simons Investigator Award, the 2023 Michael and Sheila Held Prize of the US National Academy of Sciences, and a 2024 Blavatnik Award for Young Scientists in Israel. The Held Prize carries $100,000 and cites MIP* = RE, device-independent QKD and the 1D ground-state algorithm.",
    },
    {
      q: "What does he think about the current state of quantum computing?",
      a: "In an April 2025 EPFL News interview he said quantum computing is very noisy and somewhat over-hyped, and that no existing machine has yet solved a single interesting problem, though experimental progress is impressive. He compared it to machine learning before computers became large enough, and estimated about a decade before its breakthrough moment.",
    },
  ],
  famousQuote: {
    text: "I’m interested in this for the model itself, not to solve a specific problem.",
    source: "Thomas Vidick on studying entanglement, EPFL News interview, 4 April 2025",
  },
  related: [
    { label: "Quantum complexity theory", href: "/learn/quantum-complexity-theory" },
    { label: "Bell states and the CHSH test", href: "/learn/bell-states-and-the-chsh-test" },
    { label: "Device-independent QKD", href: "/algorithms/device-independent-qkd" },
    { label: "Quantum nonlocality", href: "/dictionary/quantum-nonlocality" },
    { label: "Quantum key distribution", href: "/dictionary/quantum-key-distribution" },
    { label: "Quantum random number generator", href: "/dictionary/quantum-random-number-generator" },
    { label: "Lattice-based cryptography", href: "/dictionary/lattice-based-cryptography" },
    { label: "Matrix product state", href: "/dictionary/matrix-product-state" },
    { label: "Bell inequality lab", href: "/bell-inequality-lab" },
    { label: "Monogamy of entanglement", href: "/dictionary/monogamy-of-entanglement" },
  ],
  relatedPeople: ["umesh-vazirani", "urmila-mahadev", "john-watrous", "john-bell", "artur-ekert", "john-preskill"],
  reviewed: "December 2026",
  sources: [
    {
      title: "Two new quantum professors hired at EPFL (EPFL News, 23 May 2024)",
      url: "https://actu.epfl.ch/news/two-new-quantum-professors-hired-at-epfl",
      note: "Appointment as Full Professor of Computer Science and Communication Systems announced by the ETH Board; describes him as full professor at Weizmann and Caltech at the time; summary of research areas.",
    },
    {
      title: "“Quantum Computing is not yet having its ChatGPT moment” (EPFL News, 4 April 2025)",
      url: "https://actu.epfl.ch/news/quantum-computing-is-not-yet-having-its-chatgpt--3",
      note: "Interview: originally from Belgium, PhD at Berkeley, joined EPFL in late 2024, heads QCC; first met quantum mechanics at master’s level; views on noise and hype, the decade estimate, and plans for many-body complexity. Source of the quoted sentences.",
    },
    {
      title: "Keeping quantum computing honest (Weizmann Compass, new scientists)",
      url: "https://www.weizmann.ac.il/WeizmannCompass/sections/new-scientists/keeping-quantum-computing-honest",
      note: "Education (BSc ENS Paris 2007, MSc Paris Diderot 2007, PhD Berkeley 2011, MIT postdoc 2013), Caltech ranks and years 2014–2022, joining Weizmann in September 2022, awards with years, research programme on verification.",
    },
    {
      title: "Thomas Vidick, Blavatnik Awards honoree profile",
      url: "https://blavatnikawards.org/honorees/profile/thomas-vidick/",
      note: "2024 Blavatnik Awards for Young Scientists in Israel laureate (Computer Science), nominated by Weizmann; summary of MIP* = RE and quantum computational cryptography; list of significant publications and earlier honours with years.",
    },
    {
      title: "Michael and Sheila Held Prize 2023: Thomas Vidick (US National Academy of Sciences)",
      url: "https://www.nasonline.org/programs/awards/2023-awards/Vidick.html",
      note: "Prize year, $100,000 amount, affiliations listed as Caltech and Weizmann, the citation sentence, and the three results it names; description of the prize’s scope.",
    },
    {
      title: "Thomas Vidick, PECASE recipient (US National Science Foundation)",
      url: "https://www.nsf.gov/honorary-awards/pecase/recipients/thomas-vidick",
      note: "Award year 2016, Caltech as institution, CISE directorate, and the citation on research at the classical and quantum interface and on training researchers.",
    },
    {
      title: "The Complexity of Entangled Games, UC Berkeley EECS Technical Report UCB/EECS-2013-32",
      url: "https://www2.eecs.berkeley.edu/Pubs/TechRpts/2013/EECS-2013-32.html",
      note: "Thesis title, advisor Umesh Vazirani, report date 1 May 2013, and abstract: multilinearity test with entangled provers, parallel repetition, certified randomness from Bell violations.",
    },
    {
      title: "A multi-prover interactive proof for NEXP sound against entangled provers (ECCC TR12-085)",
      url: "https://eccc.weizmann.ac.il/report/2012/085",
      note: "Authors Ito and Vidick, date 5 July 2012, result that MIP* contains NEXP, soundness of the Babai–Fortnow–Lund multilinearity test against entangled provers, and the 1991 MIP = NEXP background.",
    },
    {
      title: "NEEXP in MIP* (arXiv:1904.05870)",
      url: "https://arxiv.org/abs/1904.05870?context=cs",
      note: "Natarajan and Wright, submitted 11 April 2019; shows NEEXP is contained in MIP*, cites Ito and Vidick (FOCS 2012) as the previous best lower bound, and describes provers sampling their own questions.",
    },
    {
      title: "MIP*=RE (arXiv:2001.04383)",
      url: "https://arxiv.org/abs/2001.04383",
      note: "Authors, first submission 14 January 2020 and v4 dated 19 October 2026; abstract: ingredients of the proof, halting reduction with value 1 versus at most 1/2, Tsirelson’s problem and Connes’ embedding conjecture.",
    },
    {
      title: "Fully device independent quantum key distribution (arXiv:1210.1810)",
      url: "https://arxiv.org/abs/1210.1810",
      note: "Vazirani and Vidick, v1 5 October 2012; abstract on linear key rate with constant noise, the two stated assumptions, and the limits of earlier proofs; journal reference Phys. Rev. Lett. 113, 140501.",
    },
    {
      title: "Practical device-independent quantum cryptography via entropy accumulation (Nature Communications 9, 459)",
      url: "https://www.doi.org/10.1038/S41467-017-02307-4",
      note: "Authors, journal and article number; entropy accumulation statement, error tolerance about 7.1% versus about 1.6%, the 10^15-round curve, 1/√n correction, and the Werner-state formulas for CHSH probability and error rate.",
    },
    {
      title: "A polynomial-time algorithm for the ground state of 1D gapped local Hamiltonians (arXiv:1307.5143)",
      url: "https://arxiv.org/abs/1307.5143",
      note: "Authors Landau, Vazirani and Vidick and v1 date 19 July 2013. The running-time bound, assumptions and MIT affiliation were read in the arXiv full-text HTML version of the same paper (ar5iv).",
    },
    {
      title: "A Cryptographic Test of Quantumness and Certifiable Randomness from a Single Quantum Device (arXiv:1804.00640)",
      url: "https://arxiv.org/abs/1804.00640v4",
      note: "Authors, first submission 2 April 2018, v4 4 May 2021; abstract: one classical verifier and one quantum device, two protocols, trapdoor claw-free functions with adaptive hardcore bit from learning with errors.",
    },
    {
      title: "Experimental quantum key distribution certified by Bell’s theorem (arXiv:2109.14600)",
      url: "https://www.arxiv.org/abs/2109.14600",
      note: "Nadlinger et al., 15 authors including Renner, v1 29 September 2021, journal reference Nature 607, 682–686 (2022). Trap separation, rounds, run time, key length, CHSH value, error rate and fidelity were read in the arXiv full-text HTML version of the same paper (ar5iv).",
    },
  ],
};
