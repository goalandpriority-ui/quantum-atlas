import type { Person } from "../people";

export const person: Person = {
  slug: "asher-peres",
  name: "Asher Peres",
  born: "1934",
  died: "2005",
  birthplace: "Beaulieu-sur-Dordogne, France",
  nationality: "Israeli (born in France; emigrated to Israel in 1949)",
  field: "Theoretical physics: foundations of quantum mechanics, quantum information, relativity",
  affiliations: [
    "Technion–Israel Institute of Technology, Department of Physics (1959 onwards; Distinguished University Professor from 1988)",
    "Santa Fe Institute and Los Alamos National Laboratory (listed as visiting affiliations on his 1991 paper with William Wootters)",
  ],
  era: "foundations",
  shortBio:
    "Technion physicist who gave the partial transpose test for entanglement, co-authored the 1993 quantum teleportation paper and wrote short, sharp proofs of the Kochen–Specker theorem.",
  whyTheyMatter:
    "Peres spent four decades at the Technion in Haifa asking what quantum theory lets an experimenter actually do, and his answers became working tools of quantum information science. His 1996 partial transpose test is still the first check anyone runs to decide whether a two-party mixed state is entangled. He was one of the six authors who showed in 1993 that an unknown qubit state can be sent using shared entanglement and two classical bits. With William Wootters he showed in 1991 that measuring two copies of a state together can beat measuring them one at a time. He also gave compact proofs that quantum measurement outcomes cannot be fixed in advance independent of context, and wrote a careful textbook on quantum concepts.",
  life: [
    { year: "1934", event: "Born on 30 January in Beaulieu-sur-Dordogne, in the Corrèze region of France, to Salomon and Salomea Pressman, Jewish émigrés from Lwów. He is registered as Aristide, because the name his parents wanted, Asher, was not an accepted French first name." },
    { year: "1937", event: "While the family is in Lwów, a lawyer establishes that he is a French citizen and a French passport is issued there." },
    { year: "1938", event: "On 19 October returns to France after a two-day journey; his mother follows about six weeks before the war starts in 1939." },
    { year: "1940", event: "In June leaves Paris with his mother for Beaulieu-sur-Dordogne, renting the room where he was born, and starts school in the village that October." },
    { year: "1944", event: "In spring the family’s Jewish origin is exposed through blackmail. Asher and his mother go into hiding while his father joins the French Resistance." },
    { year: "1949", event: "The family emigrates to Israel, sailing from Marseille to Haifa. He finishes secondary school at the Kalay high school in Givatayim." },
    { year: "1952", event: "Enrols at the Technion in Haifa, first in mechanical engineering at his father’s urging, while teaching himself relativity on the side." },
    { year: "1954", event: "As a second-year student publishes a note on Maxwell’s equations in curved space in Comptes Rendus (volume 239, page 1023), after Louis de Broglie accepts it." },
    { year: "1956", event: "In October travels to France for nuclear reactor training and a metallurgy placement at the Saclay nuclear research centre." },
    { year: "1957", event: "Returns to Haifa, teaches nuclear engineering at the Technion in place of military service and begins doctoral work with Nathan Rosen." },
    { year: "1959", event: "Receives his PhD for a calculation of gravitational radiation from an orbiting star and joins the Technion physics faculty." },
    { year: "1962", event: "A Technion document records a “double promotion for the young Dr. Peres”." },
    { year: "1988", event: "Appointed Distinguished University Professor at the Technion." },
    { year: "1993", event: "Co-authors the quantum teleportation paper in Physical Review Letters (published 29 March) and publishes his book Quantum Theory: Concepts and Methods with Kluwer." },
    { year: "1996", event: "Physical Review Letters publishes his separability criterion on 19 August, four months after it was received on 8 April." },
    { year: "2005", event: "Dies in Haifa on 1 January, aged 70, and is buried next to Nathan Rosen, as he had asked. Memorial and seventieth-birthday journal issues follow in 2006." },
  ],
  story: [
    {
      heading: "Aristide Pressman: a childhood in wartime France",
      paras: [
        "Asher Peres was born Aristide Pressman on 30 January 1934 in Beaulieu-sur-Dordogne, a village in the Corrèze region of south-western France. His parents, Salomon and Salomea Pressman, were Jewish émigrés from Lwów, the city now called L’viv in Ukraine; his father was an electrical engineer. In a short memoir he posted on arXiv in April 2004, Peres explains the name. His parents wanted to call him Asher after his grandfather, but French civil registers did not accept it, so the clerk wrote Aristide, after the statesman Aristide Briand. He later noted that the very French name helped hide the family’s origin during the war.",
        "The family moved between France and Poland in his first years. The memoir records that a lawyer in Lwów established his French citizenship in 1937 and that a French passport was issued there. He came back to France on 19 October 1938, and his mother arrived about six weeks before war broke out in 1939. After Paris fell in 1940, mother and son returned to Beaulieu and rented the very room where he had been born. He started at the village school that October.",
        "The Physics Today obituary, written in 2005 by Technion colleagues Joseph Terzian and Ady Mann together with Charles Bennett and William Wootters, describes what happened next. Local anti-Semites exposed the family, there were attempts at extortion, and in the spring of 1944 the father joined the Resistance while Asher and his mother hid. The memoir adds that they moved from village to village, staying with families who took them in. His father was later decorated for his service with the partisans.",
        "Peres called his memoir “I am the cat who walks by himself”, a phrase from Kipling’s Just So Stories, a book he received as a gift at about the age of eight. His graduate students, in their own obituary, say he used the phrase to describe himself. The image fits the rest of his career: he worked mostly alone or in small groups, wrote in a direct style, and was willing to disagree with colleagues about what quantum theory means.",
      ],
    },
    {
      heading: "Haifa, the Technion and a first paper at twenty",
      paras: [
        "After the war the family lived in Paris, where Peres attended the Lycée Voltaire and joined the Jewish scout movement. Israel declared independence in May 1948. According to the memoir the family’s first request for an immigration visa was refused, and they left the following year, crossing from Marseille to Haifa on the ship Negba. The Physics Today obituary dates the emigration to 1949. In Israel he finished school at the Kalay high school in Givatayim, did two months of basic military training and was then deferred from further service.",
        "He entered the Technion in Haifa in 1952. His father, a practical engineer, steered him towards mechanical engineering. Peres describes in the memoir how he learned mathematics largely by working through some 2,500 exercises from his father’s textbook rather than by attending lectures. His real interest was elsewhere. He read Einstein’s The Meaning of Relativity on his own, and Nathan Rosen, who had worked with Einstein in the 1930s and is the R in the famous EPR paper, lent him Tolman’s book on relativity and thermodynamics.",
        "In his second year he wrote a short note on how Maxwell’s equations of electromagnetism look in curved spacetime. It was published in 1954 in Comptes Rendus, the proceedings of the French Academy of Sciences, volume 239, page 1023, after Louis de Broglie accepted it. A Nobel laureate sponsoring a note from an undergraduate in Haifa was unusual, and the paper set the direction of his next decade.",
        "Around the same time he changed his name. In Israel he went back to Asher, and on official advice he replaced Pressman with the Hebrew surname Peres; his parents, the memoir says, followed reluctantly. In his third year he worked in metallurgy under a Professor Taub, trying to measure the energy stored in cold-worked copper with an electrochemical cell. He called the result his first and last experimental paper. It appeared in 1957 in the Bulletin of the Research Council of Israel. From then on he worked only on theory.",
      ],
    },
    {
      heading: "Saclay, a doctorate with Nathan Rosen and a career in Haifa",
      paras: [
        "Israel and France were then cooperating on nuclear energy, and Taub recommended Peres for training abroad. In October 1956 he arrived in Paris on a three-month visa, took a course on nuclear reactors and did a metallurgy placement at the nuclear research centre at Saclay. His visa and the question of French military service soon caused trouble with the police, and the memoir describes a hurried flight back to Israel. In 1957 he taught nuclear engineering at the Technion as his form of military service and began doctoral research with Rosen. On 5 January 1958 he met Aviva, his future wife, on a train from Tel Aviv to Haifa; they married that August.",
        "Peres received his PhD in 1959. His thesis, according to Physics Today, calculated the gravitational radiation emitted by a star in orbit, a question that matters today for detectors such as LIGO and the planned space observatory LISA. His students’ obituary says he helped establish that gravitational waves are physical rather than an artefact of coordinates, and that a family of exact solutions he studied, the pp-waves, became a standard textbook example of a strong gravitational wave.",
        "He joined the Technion physics faculty straight after his doctorate and never left. The department’s memorial page links to a 1962 document headed “Double promotion for the young Dr. Peres”, and Physics Today says he rose quickly to full professor. He chaired the physics department in the early 1980s. Physics Today also tells the story of how, in 1983, he nominated Menachem Begin for the Nobel Prize in physics as a joke, which drew a reply from the prime minister’s office and an apology from the Technion president to the Swedish Academy. In 1988 the Technion named him a Distinguished University Professor.",
        "His family life is recorded briefly in the students’ obituary: he was married to Aviva, had two daughters, Lydia and Naomi, and six grandchildren. The same text describes him as a demanding teacher who inspired his students and as a person who was warm, unpretentious and stubborn on matters of principle.",
      ],
    },
    {
      heading: "From relativity to the meaning of quantum measurement",
      paras: [
        "Over the 1970s and 1980s Peres moved from gravitation to the foundations of quantum mechanics. The sources we opened do not say exactly when or why, but they agree on his style once he got there. He treated quantum theory as a set of rules for predicting what happens when a physical system is prepared in a certain way and then tested in a certain way. Physics Today collected his aphorisms: “Unperformed experiments have no results”, “Quantum phenomena do not occur in a Hilbert space, they occur in a laboratory” and “Quantum mechanics needs no interpretation”. Each one says the same thing from a different side: talk about values that no one measured leads to paradoxes, so do not do it.",
        "This view had practical consequences. If only measurements carry meaning, then the important questions become: which measurements are possible, how much they can reveal, and what they cost. Those are exactly the questions of quantum information theory, which was taking shape in the late 1980s. Peres’s papers of that period read like engineering reports on the limits of measurement, written by someone who knew the mathematics in detail.",
        "He also worked on quantum chaos. With a graduate student, Mario Feingold, he developed what Physics Today calls the Feingold–Peres theory of the statistics of matrix elements in chaotic systems, and his students credit him with identifying signatures of chaos in quantum systems, whose evolution cannot be chaotic in the classical sense because it is linear.",
        "In 1993 Kluwer published his book Quantum Theory: Concepts and Methods, which his students say took six years to write and which they describe as the work he was proudest of. The publisher’s page lists it as volume 57 of the series Fundamental Theories of Physics, 450 pages long in twelve chapters, with a softcover in 1995. The description calls its approach pragmatic and instrumentalist: it is about what the theory says and how to calculate with it, not about philosophy. Physics Today compared it with von Neumann’s classic Mathematical Foundations of Quantum Mechanics. The book contains the 33-ray proof of the Kochen–Specker theorem discussed below and a long treatment of generalised measurements, the tool behind much of his own research.",
      ],
    },
    {
      heading: "Mixed states and the separability question",
      paras: [
        "To see why the 1996 criterion mattered, start with how physicists describe a pair of qubits that is not in a perfectly known state. A pure state is a single vector, such as the singlet (|01⟩ − |10⟩)/√2. In a real laboratory, noise and imperfect control mean that the pair is only in that state with some probability, and otherwise in something else. The complete description is then a density matrix ρ, a 4 × 4 table of numbers for two qubits that encodes every measurement probability. A valid density matrix is Hermitian, has trace 1, and has no negative eigenvalues. That last condition is what guarantees that every predicted probability is zero or positive.",
        "A two-party state is called separable when it can be prepared by two people who share no entanglement at all. Each of them prepares a local state, and they may coordinate with a shared random number. Mathematically, ρ is separable if it can be written as a weighted sum Σ w_k ρ_k^A ⊗ ρ_k^B, with positive weights that add to 1 and each term a product of a state for A and a state for B. Any state that cannot be written that way is entangled, and only entangled states can be used for tasks such as teleportation or entanglement-based key distribution.",
        "For a pure state the test is easy: a pure state is separable exactly when it is a product state, and that can be checked directly. For a mixed state it is hard, because the definition asks whether a decomposition into products exists, and there are infinitely many ways to try. A mixed state can look highly correlated and still be separable. Bell inequalities give one test: a state that violates a Bell inequality must be entangled. But in 1989 Reinhard Werner had shown that some entangled mixed states produce no Bell violation for any of the standard measurements, so a Bell test misses part of the entangled set.",
        "Peres’s contribution was a test that is simple to compute, needs nothing but linear algebra on the density matrix, and catches more entangled states than Bell inequalities do. His arXiv abstract states the condition and makes exactly that comparison with Bell’s inequality.",
      ],
    },
    {
      heading: "The partial transpose test of 1996",
      paras: [
        "Peres posted “Separability criterion for density matrices” on arXiv on 8 April 1996, the same day Physical Review Letters received it, and the journal published it on 19 August 1996 in volume 77, page 1413. The idea fits in a few lines. Take the density matrix of a two-part system and transpose only the indices that belong to the second part, leaving the first part alone. Call the result ρ^{T_B}. If ρ is separable, then ρ^{T_B} is still a valid-looking matrix with no negative eigenvalues. So if the partial transpose has even one negative eigenvalue, the state must be entangled.",
        "Why does it work? Transposing a single-qubit density matrix gives another valid density matrix: transposition keeps the eigenvalues. So if ρ is a mixture of products ρ^A ⊗ ρ^B, partially transposing each term turns it into ρ^A ⊗ (ρ^B)^T, which is still a product of valid states, and a mixture of valid states has no negative eigenvalues. Entangled states have no such decomposition, so nothing stops their partial transpose from going negative. Physics Today describes the physical picture Peres liked: transposition is related to reversing time, and if reversing time for just one of two particles produces negative probabilities, the particles were entangled.",
        "The worked example below applies the test to the family of noisy singlets that Werner had studied, written ρ(p) = p|Ψ−⟩⟨Ψ−| + (1 − p)I/4. Here p is the weight of the singlet and the remainder is completely random noise. All the numbers come from direct calculation, which we checked with a short Python script.",
        "The result is clean. Three eigenvalues of the partial transpose equal (1 + p)/4 and are always positive. The fourth equals (1 − 3p)/4, which turns negative as soon as p passes 1/3. For two qubits the Horodecki family later proved that the test is also sufficient, so the noisy singlet is entangled exactly when p > 1/3. A standard Bell test, by contrast, needs p above 1/√2, about 0.707.",
      ],
      worked: {
        title: "Partial transpose of a noisy singlet (Werner state)",
        steps: [
          "Write the singlet |Ψ−⟩ = (|01⟩ − |10⟩)/√2. In the basis |00⟩, |01⟩, |10⟩, |11⟩ its density matrix has entries 1/2 at positions (01,01) and (10,10), and −1/2 at positions (01,10) and (10,01). Every other entry is zero.",
          "Mix with noise: ρ(p) = p|Ψ−⟩⟨Ψ−| + (1 − p)I/4. The diagonal becomes (1 − p)/4, (1 + p)/4, (1 + p)/4, (1 − p)/4, and the two off-diagonal entries become −p/2.",
          "Partial transpose on qubit B swaps the second index inside each entry: the entry ⟨a b|ρ|a′ b′⟩ moves to ⟨a b′|ρ|a′ b⟩. The diagonal does not change. The −p/2 at (01,10) moves to (00,11), and the −p/2 at (10,01) moves to (11,00).",
          "The new matrix splits into two 2 × 2 blocks. The middle block, for |01⟩ and |10⟩, is diagonal with entries (1 + p)/4 and (1 + p)/4.",
          "The outer block, for |00⟩ and |11⟩, is [[(1 − p)/4, −p/2], [−p/2, (1 − p)/4]]. Its eigenvalues are (1 − p)/4 ± p/2, which gives (1 + p)/4 and (1 − 3p)/4.",
          "So the four eigenvalues are (1 + p)/4 three times and (1 − 3p)/4 once. The partial transpose has a negative eigenvalue exactly when 1 − 3p < 0, that is p > 1/3.",
          "Check at p = 1, the pure singlet: eigenvalues 1/2, 1/2, 1/2 and −1/2. The trace is still 1, as it must be, but one eigenvalue is negative, so the pure singlet fails the test and is entangled.",
          "Check at p = 0.2: the smallest eigenvalue is (1 − 0.6)/4 = 0.1, positive. The test finds no entanglement, and for two qubits that means the state really is separable.",
        ],
      },
      table: {
        caption: "Eigenvalues of the partial transpose of ρ(p) = p|Ψ−⟩⟨Ψ−| + (1 − p)I/4 (our calculation)",
        head: ["Singlet weight p", "Smallest eigenvalue (1 − 3p)/4", "Other three eigenvalues (1 + p)/4", "Verdict of the test"],
        rows: [
          ["0.2", "0.1", "0.3", "Positive: separable"],
          ["0.33", "0.0025", "0.3325", "Positive, just: separable"],
          ["1/3", "0", "1/3", "Boundary"],
          ["0.5", "−0.125", "0.375", "Negative: entangled"],
          ["1", "−0.5", "0.5", "Negative: entangled"],
        ],
      },
    },
    {
      heading: "The Horodeckis, bound entanglement and the limits of the test",
      paras: [
        "Peres proved that a negative partial transpose is sufficient evidence of entanglement. He did not prove the converse. Seven weeks later, on 28 May 1996, Michał, Paweł and Ryszard Horodecki posted “Separability of mixed states: necessary and sufficient conditions”. Their abstract states that for systems of two qubits, and for a qubit paired with a three-level system, a state is separable exactly when its partial transpose is positive. It also states that this equivalence fails in general. The combined result is now usually called the Peres–Horodecki criterion, or the PPT criterion, for positive partial transpose.",
        "The failure in larger systems is important. There exist entangled states, for example of two three-level systems, whose partial transpose has no negative eigenvalues. The PPT test is blind to them. Later work by the Horodeckis showed that such PPT entangled states cannot be distilled into pure singlets by local operations and classical communication, which is why they are called bound entangled. So the criterion does more than detect entanglement: it marks a boundary between entanglement that can be concentrated into a useful resource and entanglement that cannot. Experimental groups use PPT checks routinely when they reconstruct a two-party state from tomography.",
        "What the 1996 paper did not show is equally clear. It is a test on a density matrix you already know, so in a laboratory you first need full state tomography, which costs many measurements. It does not say how much entanglement a state contains, although the size of the negative eigenvalues later led to a quantitative measure called the negativity. It says nothing about states shared between three or more parties, where the structure of entanglement is richer.",
        "The table compares three thresholds for the same Werner family. The PPT threshold and the threshold at which the state becomes useful for teleportation coincide at p = 1/3, while a Bell violation needs a much purer state. That gap is the practical meaning of Peres’s remark that his test is stronger than Bell’s inequality.",
      ],
      table: {
        caption: "Werner family ρ(p): three thresholds compared (our calculation from standard formulas)",
        head: ["Property", "Formula in terms of p", "Threshold", "Value at p = 0.5"],
        rows: [
          ["Negative partial transpose", "(1 − 3p)/4 < 0", "p > 1/3 ≈ 0.333", "−0.125 (entangled)"],
          ["Average teleportation fidelity beats 2/3", "(1 + p)/2 > 2/3", "p > 1/3 ≈ 0.333", "0.75"],
          ["Maximum CHSH value exceeds 2", "2√2 p > 2", "p > 1/√2 ≈ 0.707", "1.414 (no violation)"],
          ["Singlet fraction exceeds 1/2", "(1 + 3p)/4 > 1/2", "p > 1/3 ≈ 0.333", "0.625"],
        ],
      },
    },
    {
      heading: "Two copies are better measured together: the 1991 paper with Wootters",
      paras: [
        "Peres’s first widely cited quantum information paper was written with William Wootters of Williams College. Physical Review Letters received “Optimal detection of quantum information” on 15 February 1990 and published it on 4 March 1991, in volume 66, page 1119. Peres listed three addresses: the Technion, the Santa Fe Institute, and the Center for Nonlinear Studies and Theoretical Division at Los Alamos National Laboratory, which places him in New Mexico for at least part of that period.",
        "The question was simple to state. Suppose two particles have been prepared in the same quantum state, chosen from a small known list, and they sit in different places. An observer wants to learn which state was chosen. Is it better to measure each particle separately, or to bring them together and make one joint measurement?",
        "The paper compared three strategies in a worked example. The first was to make an ordinary projective measurement, which physicists call a von Neumann measurement, on each particle. The second was cleverer: a sequence of generalised measurements, known as positive operator valued measures or POVMs, alternating between the two particles, with each step chosen using what the previous steps revealed. The authors found that this sequential strategy did better than the pair of plain measurements. But the best sequential scheme they could design still did worse than a single measurement made on both particles at once.",
        "A POVM is a measurement whose outcomes do not have to correspond to perpendicular directions in the state space. For a qubit, for example, a POVM can have three outcomes pointing at 120 degrees from one another on the Bloch sphere, which no projective measurement with two outcomes can do. Peres used POVMs throughout his work and later explained them at length in his textbook and in his review with Daniel Terno.",
        "The conclusion was that two copies of the same state carry information that can only be fully read by a measurement whose outcomes are entangled states of the pair. In other words, entanglement is useful on the measuring side as well as on the state side. Later results built on this: quantum state estimation, collective measurements in quantum metrology and the study of nonlocality without entanglement all start from the observation that some information is accessible only to joint measurements. Two years after this paper both authors were among the six who wrote the teleportation paper.",
      ],
    },
    {
      heading: "Six authors and the teleportation paper of 1993",
      paras: [
        "Physical Review Letters received “Teleporting an unknown quantum state via dual classical and Einstein-Podolsky-Rosen channels” on 2 December 1992 and published it on 29 March 1993, in volume 70, page 1895. The authors were Charles Bennett of IBM, Gilles Brassard of the Université de Montréal, Claude Crépeau, then in Paris, Richard Jozsa, Asher Peres of the Technion, and William Wootters of Williams College. Peres’s students later called him one of the six fathers of quantum teleportation.",
        "The abstract describes the scheme in plain terms. Alice and Bob first share a pair of particles in an EPR-correlated state, that is, a maximally entangled pair. Alice is given a third particle in a state she does not know. She makes a joint measurement on that particle and her half of the pair, and sends Bob the classical result. Bob uses the result to transform his half of the pair into an exact copy of the unknown state. Alice’s measurement destroys her copy in the process, so no cloning takes place.",
        "Several features of the protocol are easy to misread, and Peres was precise about them. Nothing travels faster than light: Bob’s particle is useless until the classical message arrives, and the message can travel no faster than any other signal. No matter moves: only the state, the pattern of amplitudes, is transferred. And the classical message carries no information about the state itself, since each of the four possible results occurs with probability 1/4 whatever the state is.",
        "The name drew press attention, and both obituaries recall Peres’s answer to a reporter who asked whether it might be possible to teleport a person’s soul as well as the body. Physics Today gives his reply as “No, not the body, just the soul”, and his students quote it as “Only the spirit”. In his memoir he also joked that, had the authors been listed in a different order, the paper would not have been known as Bennett et al.",
        "Teleportation is now a basic building block. It underlies gate teleportation in fault-tolerant designs, entanglement swapping in quantum repeaters, and measurement-based quantum computing. The worked example below goes through the bookkeeping with concrete amplitudes.",
      ],
    },
    {
      heading: "Teleportation bookkeeping: four outcomes, four corrections",
      paras: [
        "The cleanest way to see why teleportation works is to follow a specific state through the protocol. We use the shared pair |Φ+⟩ = (|00⟩ + |11⟩)/√2, which is the form most textbooks use. The 1993 paper used an EPR pair as well, and any choice of maximally entangled pair works; changing it only relabels which correction goes with which outcome. We call the unknown state a|0⟩ + b|1⟩ and, for the arithmetic, take a = 0.6 and b = 0.8, so that a² + b² = 0.36 + 0.64 = 1.",
        "The key step is an identity: the three-qubit state can be rewritten so that Alice’s two qubits are expressed in the Bell basis. When that is done, each of the four Bell outcomes multiplies a version of the unknown state on Bob’s side that differs from the original only by a known Pauli operation. Bob does not need to know a or b to undo it, only which outcome Alice got. Two classical bits are enough to name one of four outcomes.",
        "We checked the amplitudes in the steps below with a short Python calculation. Each outcome appears with probability 0.25 whatever the values of a and b, which is why the classical bits reveal nothing about the state.",
      ],
      worked: {
        title: "Teleporting 0.6|0⟩ + 0.8|1⟩ with a shared |Φ+⟩ pair",
        steps: [
          "Start: qubit 1 holds 0.6|0⟩ + 0.8|1⟩. Qubits 2 (Alice) and 3 (Bob) share (|00⟩ + |11⟩)/√2. The full state is (0.6|000⟩ + 0.6|011⟩ + 0.8|100⟩ + 0.8|111⟩)/√2.",
          "Rewrite qubits 1 and 2 using the Bell states |Φ±⟩ = (|00⟩ ± |11⟩)/√2 and |Ψ±⟩ = (|01⟩ ± |10⟩)/√2. The total becomes (1/2) times the sum of four terms: |Φ+⟩(0.6|0⟩ + 0.8|1⟩) + |Φ−⟩(0.6|0⟩ − 0.8|1⟩) + |Ψ+⟩(0.8|0⟩ + 0.6|1⟩) + |Ψ−⟩(−0.8|0⟩ + 0.6|1⟩).",
          "Each term has amplitude 1/2, so each Bell outcome has probability (1/2)² = 0.25. The four probabilities add to 1 and do not depend on 0.6 or 0.8.",
          "Outcome Φ+ (bits 00): Bob already holds 0.6|0⟩ + 0.8|1⟩. He does nothing.",
          "Outcome Φ− (bits 01): Bob holds 0.6|0⟩ − 0.8|1⟩. A Z gate flips the sign of |1⟩ and restores 0.6|0⟩ + 0.8|1⟩.",
          "Outcome Ψ+ (bits 10): Bob holds 0.8|0⟩ + 0.6|1⟩. An X gate swaps |0⟩ and |1⟩ and restores the original.",
          "Outcome Ψ− (bits 11): Bob holds −0.8|0⟩ + 0.6|1⟩. Applying X gives 0.6|0⟩ − 0.8|1⟩, then Z gives 0.6|0⟩ + 0.8|1⟩.",
          "Resource count: one shared entangled pair and two classical bits per teleported qubit. Alice’s qubit 1 ends in a Bell state with qubit 2, so no copy of 0.6|0⟩ + 0.8|1⟩ remains on her side.",
        ],
      },
      table: {
        caption: "The four outcomes for a shared |Φ+⟩ pair and input a|0⟩ + b|1⟩",
        head: ["Alice’s Bell outcome", "Two bits sent", "Bob’s qubit before correction", "Bob’s correction", "Probability"],
        rows: [
          ["Φ+", "00", "a|0⟩ + b|1⟩", "None", "1/4"],
          ["Φ−", "01", "a|0⟩ − b|1⟩", "Z", "1/4"],
          ["Ψ+", "10", "b|0⟩ + a|1⟩", "X", "1/4"],
          ["Ψ−", "11", "−b|0⟩ + a|1⟩", "X, then Z", "1/4"],
        ],
      },
    },
    {
      heading: "Contextuality and the 33 rays",
      paras: [
        "A recurring theme in Peres’s work is the claim summed up in his aphorism that unperformed experiments have no results. The strongest mathematical support for it is the Kochen–Specker theorem of 1967. It says that, for any quantum system with three or more levels, you cannot assign definite yes-or-no answers to all possible measurements in advance in a way that respects the rules quantum theory imposes on measurements that can be made together. The answer you get must depend on what else is measured alongside, a property called contextuality.",
        "The original Kochen–Specker proof was heavy. According to the Stanford Encyclopedia of Philosophy entry on the theorem, Kochen and Specker worked in three dimensions with 117 directions, each standing for a yes-or-no observable, and showed by an intricate geometric argument that no consistent assignment exists. Peres looked for shorter proofs. In “Two simple proofs of the Kochen–Specker theorem”, published in Journal of Physics A in 1991, he gave a three-dimensional proof using 33 directions. The encyclopedia entry says this proof establishes the result in full strength with great simplicity, and it points to pages 197 to 199 of his textbook for the argument.",
        "His second proof in the 1991 paper used 24 directions in four dimensions, which corresponds to a pair of qubits. These 24 rays became a small field of their own. In 2011 Mordecai Waegell and P. K. Aravind published a diagram of the 24 rays of Peres that, in the words of their abstract, makes it easy to pick out all 512 parity proofs of the theorem contained in the set. A parity proof is one where the contradiction comes down to counting: an odd number of constraints, each requiring an odd number of yes answers, applied to directions that each appear an even number of times.",
        "These proofs say nothing against quantum mechanics. They rule out a particular kind of hidden-variable theory, one where each measurement has a preset answer that does not depend on which compatible measurements accompany it. Bohmian mechanics, for instance, survives, because its predictions do depend on the measurement context. What Peres’s versions did was make the theorem checkable by hand, and that made it usable in teaching and in experiment design.",
      ],
    },
    {
      heading: "The Peres–Mermin square, step by step",
      paras: [
        "The shortest state-independent proof of contextuality for two qubits is a 3 × 3 array of nine observables now known as the Peres–Mermin square. David Mermin presented his simplified forms of the no-hidden-variable theorems in Physical Review Letters at the very end of 1990 (received 9 October, published 31 December), and the square carries both names because Peres published a closely related construction at around the same time. We were unable to open Peres’s own earliest paper on it, so we do not give its date here. The layout below follows the one used by Krishna, Spekkens and Wolfe in their 2017 paper on noise-robust tests of the square.",
        "Each entry is a product of Pauli operators on the two qubits, X, Y or Z, or the identity 1. Every entry has possible results +1 and −1. The three observables in any row commute with one another, so they can be measured together, and the same holds for any column. Multiplying the three operators in each row gives +1 times the identity. The first two columns also multiply to +1, but the third column, X⊗X times Z⊗Z times Y⊗Y, multiplies to −1. We checked all six products numerically.",
        "Quantum mechanics therefore predicts that, whatever state the qubits are in, the measured results along every row and along the first two columns multiply to +1, while the results along the third column multiply to −1. The worked example shows why no table of preset ±1 answers can reproduce this.",
        "This has been tested. In 2009 a group at Innsbruck led by Rainer Blatt and Christian Roos, with theorists including Adán Cabello and Otfried Gühne, reported in Nature 460, 494 a state-independent test of contextuality with two trapped calcium ions, measuring correlations such as σz(1)σx(2) and σy(1)σy(2) on prepared states. Their arXiv abstract states that the results cannot be explained by non-contextual models despite imperfections. Because the square is built entirely from Pauli products, it also appears in quantum computing theory, where contextuality has been studied as a possible resource behind quantum speed-ups.",
      ],
      worked: {
        title: "Why no preset ±1 values can satisfy the Peres–Mermin square",
        steps: [
          "Row 1: X⊗1, 1⊗X, X⊗X. Row 2: 1⊗Z, Z⊗1, Z⊗Z. Row 3: X⊗Z, Z⊗X, Y⊗Y.",
          "Quantum predictions: each row’s three results multiply to +1. Columns 1 and 2 multiply to +1. Column 3 (X⊗X, Z⊗Z, Y⊗Y) multiplies to −1.",
          "Suppose a hidden-variable model assigns each of the nine observables a fixed value v, either +1 or −1, independent of which row or column it is measured in.",
          "Multiply the three row constraints together: the product of all nine values must be (+1) × (+1) × (+1) = +1.",
          "Multiply the three column constraints together: the product of all nine values must be (+1) × (+1) × (−1) = −1.",
          "Each of the nine values appears exactly once in the row product and exactly once in the column product, so both products are the same number. It cannot be +1 and −1 at once.",
          "Conclusion: there is no assignment of preset values, so at least one observable’s result must depend on whether it is measured with its row or its column. That is contextuality.",
          "Counting check: of the 2⁹ = 512 possible tables of ±1 values, the best ones can satisfy at most five of the six row and column constraints, while quantum mechanics satisfies all six for every state.",
        ],
      },
    },
    {
      heading: "Quantum information meets relativity",
      paras: [
        "In the last decade of his career Peres turned to a question that most quantum information theory had skipped: what happens to the basic concepts when the observers move relative to one another at high speed, or sit in curved spacetime? Information theory had been developed with qubits treated as abstract two-level systems. Real carriers are photons and electrons, whose spin and polarisation are tied to their momentum by relativity.",
        "The main statement of this programme is the review “Quantum information and relativity theory” by Peres and his former student Daniel Terno, posted on arXiv in December 2002 and published in Reviews of Modern Physics, volume 76, page 93. The abstract lists several surprising conclusions. Special relativity restricts how information can be transferred between distant systems. Quantum entropy, the measure of uncertainty in a state, is not a Lorentz-covariant quantity, meaning that observers in relative motion can disagree about it. Lorentz transformations of the reduced density matrix of an entangled system need not be completely positive maps. Quantum field theory forces a trade-off between how reliable a detector is and how well it is localised. And general relativity produces counterintuitive effects, especially near black holes.",
        "The entropy result is easy to understand informally. A qubit stored in an electron’s spin is not really separate from the electron’s momentum. When a moving observer describes the same particle, relativity mixes spin and momentum. If the momentum is not perfectly known, the spin state alone appears more mixed to one observer than to another, so the entropy of the spin is frame-dependent. The abstract concludes that many concepts in quantum information may need reassessment when relativity is taken seriously.",
        "Physics Today notes that his final work, with students Netanel Lindner and Petra Scudo, asked how to communicate a spatial direction or a whole reference frame using quantum particles. Two parties who do not share a common sense of which way is up cannot agree on what a spin-up qubit means. The problem connects foundations to practice, since satellite and long-distance quantum communication need a shared reference. The field now called relativistic quantum information grew partly from this review.",
      ],
    },
    {
      heading: "Final years and remembrance",
      paras: [
        "Peres turned seventy on 30 January 2004. For the occasion he wrote the memoir that covers his life up to his marriage in 1958, ending with the remark that the rest of his story was in his formal CV. It was posted to arXiv on 19 April 2004 and later appeared in Foundations of Physics.",
        "He died in Haifa on 1 January 2005, aged 70. Physics Today records that he had asked to be buried next to his teacher Nathan Rosen. Neither obituary we opened gives a cause of death, and we do not state one. Two journals published memorial issues in 2006. Foundations of Physics volume 36, number 1, edited by Christopher Fuchs, collected papers that had been invited for his seventieth birthday, together with the memoir and his list of publications. The International Journal of Quantum Information devoted volume 4, number 1 to an Asher Peres memorial issue, edited by Michael Revzen and Daniel Terno.",
        "The obituaries emphasise different sides of him. The Physics Today piece, written by two Technion colleagues and two of his teleportation co-authors, focuses on the arc of his science, from gravitational radiation through quantum chaos to entanglement, and on his book. His last graduate students, Netanel Lindner, Petra Scudo and Danny Terno, wrote about him as a teacher and a person, noting that he helped turn entanglement from a topic for philosophers into a topic for physicists.",
        "A note on what we left out: the sources we opened do not list prizes or academy memberships, so this profile does not claim any beyond his Technion appointment as Distinguished University Professor. They also do not name all his doctoral students, so we name only those the obituaries mention.",
      ],
    },
  ],
  keyContributions: [
    {
      title: "Partial transpose (PPT) separability criterion",
      year: "1996",
      description:
        "Peres showed that the density matrix of any separable two-part state stays free of negative eigenvalues after partial transposition, so a single negative eigenvalue proves entanglement. The test needs only linear algebra on the state, detects entangled states that pass Bell tests, and, after the Horodeckis proved it is also sufficient for two qubits and for qubit–qutrit pairs, became the standard first check of entanglement in theory and experiment.",
    },
    {
      title: "Co-author of quantum teleportation",
      year: "1993",
      description:
        "With Bennett, Brassard, Crépeau, Jozsa and Wootters he showed that an unknown quantum state can be moved from Alice to Bob using one shared entangled pair and a classical message of two bits, while Alice’s original is destroyed. The protocol respects relativity and the no-cloning theorem and is now a basic primitive in quantum networks, repeaters and fault-tolerant computing.",
    },
    {
      title: "Joint measurements beat separate ones",
      year: "1991",
      description:
        "With William Wootters he showed that when two particles carry the same unknown state, a single measurement on both together extracts more information than any sequence of measurements on each separately, even adaptive generalised measurements. The paper made the case that entangled measurements are a resource and anticipated later work on collective measurements in state estimation and metrology.",
    },
    {
      title: "Simple proofs of the Kochen–Specker theorem",
      year: "1991",
      description:
        "Peres replaced the 117-direction original proof with a 33-direction proof in three dimensions and a 24-direction proof in four dimensions. These short constructions made contextuality easy to verify by hand and to teach. His 24 rays were later shown to contain 512 parity proofs, and the closely related nine-observable square that carries his name with Mermin’s has been tested with trapped ions.",
    },
    {
      title: "Quantum Theory: Concepts and Methods",
      year: "1993",
      description:
        "His 450-page textbook, published by Kluwer in the Fundamental Theories of Physics series, gives an operational account of quantum theory centred on preparation and measurement, with careful treatments of generalised measurements, hidden-variable theorems and quantum information. It took six years to write and is often read by researchers moving into quantum information from other areas of physics.",
    },
    {
      title: "Quantum information and relativity",
      year: "2002",
      description:
        "With Daniel Terno he wrote the review that set out what changes when quantum information is carried by real relativistic particles: quantum entropy is not Lorentz covariant, Lorentz transformations of reduced states need not be completely positive, and detectors face a trade-off between reliability and localisation. With Lindner and Scudo he studied sending reference frames with quantum particles.",
    },
  ],
  honors: [
    { year: "1988", name: "Distinguished University Professor, Technion–Israel Institute of Technology" },
    { year: "2006", name: "Foundations of Physics volume 36, number 1: issue of papers invited for his seventieth birthday (guest editor Christopher Fuchs)" },
    { year: "2006", name: "International Journal of Quantum Information volume 4, number 1: Asher Peres memorial issue (guest editors Michael Revzen and Daniel Terno)" },
  ],
  publications: [
    { title: "Optimal detection of quantum information (with W. K. Wootters)", year: "1991", venue: "Physical Review Letters 66, 1119", url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.66.1119" },
    { title: "Teleporting an unknown quantum state via dual classical and Einstein-Podolsky-Rosen channels (with C. H. Bennett, G. Brassard, C. Crépeau, R. Jozsa and W. K. Wootters)", year: "1993", venue: "Physical Review Letters 70, 1895", url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.70.1895" },
    { title: "Quantum Theory: Concepts and Methods", year: "1993", venue: "Kluwer Academic (now Springer), Fundamental Theories of Physics 57", url: "https://link.springer.com/doi/10.1007/0-306-47120-5" },
    { title: "Separability criterion for density matrices", year: "1996", venue: "Physical Review Letters 77, 1413", url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.77.1413" },
    { title: "Quantum information and relativity theory (with D. R. Terno)", year: "2002", venue: "arXiv:quant-ph/0212023; Reviews of Modern Physics 76, 93", url: "https://arxiv.org/abs/quant-ph/0212023" },
    { title: "I am the cat who walks by himself", year: "2004", venue: "arXiv:physics/0404085; Foundations of Physics", url: "https://arxiv.org/abs/physics/0404085" },
  ],
  legacy: [
    "The partial transpose test is Peres’s most used result. Anyone who reconstructs a two-qubit state in a laboratory, whether from photons, ions or superconducting circuits, can decide whether it is entangled by computing four eigenvalues. Together with the Horodeckis’ proof of sufficiency for small systems, it gave entanglement theory its first clean dividing line, and the discovery of PPT entangled states in larger systems led to the idea of bound entanglement.",
    "His share of the teleportation paper places him among the founders of quantum communication. Teleportation is now the mechanism behind entanglement swapping in repeaters, gate teleportation in error-corrected processors and the measurement-based model of quantum computing. The 1991 paper with Wootters, which showed the value of joint measurements, was an early sign of the same way of thinking.",
    "In the foundations of quantum mechanics his short proofs of the Kochen–Specker theorem and his operational slogans made contextuality something that students could check on paper and experimenters could test. The two-qubit square that carries his name with Mermin’s is still the standard teaching example and the basis of experimental tests.",
    "His review with Daniel Terno helped start relativistic quantum information as a field and reminded the community that qubits are carried by physical particles subject to relativity. His textbook continues to be read as an operational introduction to quantum theory for researchers coming from other areas.",
  ],
  misconceptions: [
    {
      myth: "Peres invented quantum teleportation by himself.",
      fact: "Teleportation was a joint result of six authors: Bennett, Brassard, Crépeau, Jozsa, Peres and Wootters. Peres was one of them, and his students described him as one of the six fathers of the idea.",
    },
    {
      myth: "The Peres criterion detects every entangled state.",
      fact: "A negative partial transpose always means entanglement, and for two qubits or a qubit with a three-level system a positive one means separability. In larger systems there are entangled states with positive partial transpose, which the test misses.",
    },
    {
      myth: "Teleportation lets information travel faster than light.",
      fact: "Bob cannot recover the state until Alice’s two classical bits reach him, and those bits travel no faster than light. Each of the four outcomes is equally likely, so the bits themselves say nothing about the state.",
    },
    {
      myth: "The Peres–Mermin square shows that quantum mechanics is inconsistent.",
      fact: "The square shows that a particular kind of hidden-variable model, one with preset answers independent of measurement context, cannot reproduce quantum predictions. Quantum mechanics itself predicts all six row and column products consistently.",
    },
  ],
  faq: [
    {
      q: "What is the Peres–Horodecki criterion in simple terms?",
      a: "It is a test for entanglement between two parts of a quantum system. You take the density matrix, transpose only the part that belongs to the second subsystem, and compute the eigenvalues. If any eigenvalue is negative, the state is entangled. Peres proved this direction in 1996. The Horodecki family proved the same year that for two qubits, and for a qubit paired with a three-level system, a state whose partial transpose has no negative eigenvalues is separable, so the test is complete there.",
    },
    {
      q: "Why is the partial transpose test called stronger than Bell’s inequality?",
      a: "A Bell violation proves entanglement, but many entangled mixed states never violate a standard Bell inequality. For the noisy singlet ρ(p) = p|Ψ−⟩⟨Ψ−| + (1 − p)I/4, the partial transpose turns negative when p is above 1/3, while the best CHSH value, 2√2 p, exceeds the classical limit of 2 only when p is above about 0.707. Every state between those two values is entangled, and the partial transpose catches it while the Bell test does not.",
    },
    {
      q: "What was Peres’s role in quantum teleportation?",
      a: "He was one of six co-authors of the 1993 Physical Review Letters paper that introduced the protocol, together with Charles Bennett, Gilles Brassard, Claude Crépeau, Richard Jozsa and William Wootters. The paper was received on 2 December 1992 and published on 29 March 1993. The sources we opened do not divide credit for individual parts of the paper among the authors, so we do not either.",
    },
    {
      q: "How many classical bits does teleportation need, and why?",
      a: "Two bits per qubit. Alice’s joint measurement on her unknown qubit and her half of the entangled pair has four possible outcomes, the four Bell states. Two bits are needed to tell Bob which one occurred. Each outcome leaves Bob’s qubit in the original state up to a known Pauli operation: nothing, Z, X, or X followed by Z. Once Bob knows the outcome, he applies the matching correction.",
    },
    {
      q: "What is the Peres–Mermin square?",
      a: "It is a 3 × 3 table of nine two-qubit observables, each a product of Pauli operators, arranged so that the observables in each row and in each column commute. Quantum mechanics predicts that the results in every row and in two of the columns multiply to +1, and in the last column to −1. No table of fixed ±1 values can satisfy all six conditions, so measurement results must depend on context. It is the simplest state-independent proof of the Kochen–Specker theorem for two qubits.",
    },
    {
      q: "Where did Peres work?",
      a: "He spent his career at the Technion–Israel Institute of Technology in Haifa. He enrolled there as a student in 1952, completed his PhD with Nathan Rosen in 1959, joined the physics faculty, chaired the department in the early 1980s and was named a Distinguished University Professor in 1988. His 1991 paper with Wootters also lists the Santa Fe Institute and Los Alamos National Laboratory as addresses, indicating visits to New Mexico around 1990.",
    },
    {
      q: "Who was Peres’s doctoral adviser?",
      a: "Nathan Rosen, the physicist who wrote the 1935 Einstein–Podolsky–Rosen paper with Einstein and Podolsky. Rosen had moved to the Technion and lent the young Peres a relativity textbook while he was still an engineering student. Peres’s thesis, completed in 1959, calculated gravitational radiation from an orbiting star. When Peres died in 2005, he was buried next to Rosen at his own request.",
    },
    {
      q: "What is Peres’s textbook about, and who should read it?",
      a: "Quantum Theory: Concepts and Methods, published by Kluwer in 1993, explains what quantum theory predicts and how to calculate with it, from an operational point of view focused on preparations and measurements. It covers generalised measurements, hidden-variable theorems including his own Kochen–Specker proofs, entanglement and quantum dynamics. It suits readers who already know undergraduate quantum mechanics and want a careful treatment of foundations and measurement rather than atomic or particle physics.",
    },
    {
      q: "What did Peres mean by “unperformed experiments have no results”?",
      a: "He meant that it is a mistake to talk about the outcome a measurement would have given if it had been made, when in fact a different measurement was made. Bell’s theorem and the Kochen–Specker theorem both show that assigning definite values to unmeasured quantities leads to contradictions with quantum predictions. Peres drew the practical conclusion: describe experiments, not hidden values. Physics Today lists this sentence among his best known aphorisms.",
    },
    {
      q: "Why did Peres study quantum information and relativity together?",
      a: "Qubits in real devices are carried by particles such as photons and electrons, which obey relativity. In their 2002 review, Peres and Daniel Terno showed that quantum entropy is not Lorentz covariant and that Lorentz transformations of reduced density matrices need not be completely positive maps. That means observers in relative motion can disagree about how mixed a spin state is. Such effects matter for long-distance and satellite quantum communication and for shared reference frames.",
    },
  ],
  famousQuote: {
    text: "Unperformed experiments have no results.",
    source: "One of Peres’s aphorisms, as listed in his Physics Today obituary (August 2005)",
  },
  related: [
    { label: "Entanglement witness", href: "/dictionary/entanglement-witness" },
    { label: "Density matrix", href: "/dictionary/density-matrix" },
    { label: "Mixed state", href: "/dictionary/mixed-state" },
    { label: "Quantum teleportation", href: "/dictionary/quantum-teleportation" },
    { label: "Quantum teleportation protocol", href: "/algorithms/quantum-teleportation-protocol" },
    { label: "Kochen–Specker theorem", href: "/dictionary/kochen-specker-theorem" },
    { label: "Quantum contextuality", href: "/dictionary/quantum-contextuality" },
    { label: "POVM", href: "/dictionary/povm" },
    { label: "Entanglement measures lab", href: "/entanglement-measures-lab" },
    { label: "Quantum teleportation lab", href: "/quantum-teleportation-lab" },
  ],
  relatedPeople: ["charles-bennett", "william-wootters", "gilles-brassard", "richard-jozsa", "john-bell"],
  reviewed: "December 2026",
  sources: [
    {
      title: "Physics Today obituary: Asher Peres (Terzian, Bennett, Mann and Wootters, August 2005)",
      url: "https://physicstoday.aip.org/obituaries/asher-peres",
      note: "Birth date and place, parents, wartime hiding, 1949 emigration, 1952 Technion enrolment, 1954 Comptes Rendus note, PhD with Rosen in 1959, Distinguished University Professor 1988, Begin anecdote, Feingold–Peres theory, teleportation and separability criterion, book, aphorisms, death and burial.",
    },
    {
      title: "Technion Physics Department, In Memoriam: Asher Peres",
      url: "https://phys.technion.ac.il/en/people/in-memoriam/person/1254",
      note: "Dates 1934–2005, seventieth birthday on 30 January 2004, 1962 “double promotion” document, and the 2006 Foundations of Physics and IJQI memorial issues with their editors.",
    },
    {
      title: "Obituary of Asher Peres by Netanel Lindner, Petra Scudo and Danny Terno (Technion PDF)",
      url: "https://phfaculty.technion.ac.il/images/in_memoriam/Grad-Obituary-Peres.pdf",
      note: "Death on 1 January 2005 at 70, family, “six fathers of quantum teleportation”, pp-waves, quantum chaos, six years spent on the book, the teleportation and spirit anecdote, and the “cat who walks by himself” self-description.",
    },
    {
      title: "A. Peres, “I am the cat who walks by himself” (arXiv:physics/0404085)",
      url: "https://arxiv.org/abs/physics/0404085",
      note: "Memoir posted 19 April 2004 (abstract and full text read): name Aristide and change to Asher Peres, 1937–1940 moves, school in Israel, Technion studies, Saclay 1956, return in 1957, meeting Aviva in January 1958.",
    },
    {
      title: "A. Peres, “Separability criterion for density matrices”, Phys. Rev. Lett. 77, 1413 (APS abstract page)",
      url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.77.1413",
      note: "Received 8 April 1996, published 19 August 1996, Technion affiliation; abstract states the partial transpose condition and its comparison with Bell’s inequality.",
    },
    {
      title: "A. Peres, “Separability criterion for density matrices” (arXiv:quant-ph/9604005)",
      url: "https://arxiv.org/abs/quant-ph/9604005",
      note: "arXiv submission date of 8 April 1996 and the abstract’s statement that the criterion is stronger than Bell’s inequality.",
    },
    {
      title: "M. Horodecki, P. Horodecki and R. Horodecki, “Separability of mixed states: necessary and sufficient conditions” (arXiv:quant-ph/9605038)",
      url: "https://arxiv.org/abs/quant-ph/9605038",
      note: "Posted 28 May 1996; abstract states that positive partial transpose is equivalent to separability for 2 × 2 and 2 × 3 systems and that this fails in general.",
    },
    {
      title: "Bennett, Brassard, Crépeau, Jozsa, Peres and Wootters, “Teleporting an unknown quantum state…”, Phys. Rev. Lett. 70, 1895 (APS abstract page)",
      url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.70.1895",
      note: "Author list and affiliations, received 2 December 1992, published 29 March 1993, and the abstract’s description of the protocol.",
    },
    {
      title: "A. Peres and W. K. Wootters, “Optimal detection of quantum information”, Phys. Rev. Lett. 66, 1119 (APS abstract page)",
      url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.66.1119",
      note: "Received 15 February 1990, published 4 March 1991; affiliations (Technion, Santa Fe Institute, Los Alamos) and the abstract’s comparison of separate, sequential and joint measurements.",
    },
    {
      title: "Springer: Quantum Theory: Concepts and Methods (A. Peres)",
      url: "https://link.springer.com/doi/10.1007/0-306-47120-5",
      note: "Series Fundamental Theories of Physics volume 57, hardcover 1993 and softcover 1995, 450 pages in 12 chapters, and the publisher’s description of its pragmatic, instrumentalist approach.",
    },
    {
      title: "A. Peres and D. R. Terno, “Quantum information and relativity theory” (arXiv:quant-ph/0212023)",
      url: "https://arxiv.org/abs/quant-ph/0212023",
      note: "Posted 4 December 2002, DOI for Reviews of Modern Physics 76, 93; abstract points on Lorentz covariance of entropy, complete positivity, detectors and black holes.",
    },
    {
      title: "Stanford Encyclopedia of Philosophy: The Kochen-Specker Theorem",
      url: "https://plato.stanford.edu/ENTRiES/kochen-specker/",
      note: "Original 1967 proof with 117 observables in three dimensions; Peres’s 1991 33-observable proof in Journal of Physics A 24, L175, and the pointer to his book.",
    },
    {
      title: "M. Waegell and P. K. Aravind, “Parity proofs of the Kochen-Specker theorem based on the 24 rays of Peres” (arXiv:1103.6058)",
      url: "https://arxiv.org/abs/1103.6058",
      note: "Attribution of the 24 four-dimensional rays to Peres and the count of 512 parity proofs contained in them.",
    },
    {
      title: "N. D. Mermin, “Simple unified form for the major no-hidden-variables theorems”, Phys. Rev. Lett. 65, 3373 (APS abstract page)",
      url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.65.3373",
      note: "Received 9 October 1990 and published 31 December 1990; abstract describes Mermin’s simplified Kochen–Specker examples.",
    },
    {
      title: "Krishna, Spekkens and Wolfe, “Deriving robust noncontextuality inequalities… the Peres-Mermin square” (arXiv:1704.01153)",
      url: "https://arxiv.org/abs/1704.01153",
      note: "Name of the Peres–Mermin square; the full text gives the nine Pauli-product observables and which row and column products are +1 or −1, which we checked numerically.",
    },
  ],
};
