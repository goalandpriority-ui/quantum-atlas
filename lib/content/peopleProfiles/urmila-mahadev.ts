import type { Person } from "../people";

export const person: Person = {
  slug: "urmila-mahadev",
  name: "Urmila Mahadev",
  nationality: "Not stated in the sources we checked",
  field: "Theoretical computer science: quantum cryptography, verification and blind delegation of quantum computation",
  affiliations: [
    "University of Southern California (B.S., 2010)",
    "University of California, Berkeley (Ph.D., 2018, advised by Umesh Vazirani; afterwards a postdoctoral researcher)",
    "California Institute of Technology (Visiting Associate 2019–20; Assistant Professor of Computing and Mathematical Sciences from 2020; Nickerson Scholar from 2021)",
  ],
  era: "modern",
  shortBio:
    "Caltech computer scientist who showed in 2018 that an ordinary classical computer can check the work of a quantum computer, assuming the learning with errors problem is hard.",
  whyTheyMatter:
    "A quantum computer that outruns every classical machine raises an awkward problem: how would anyone check its answers? Urmila Mahadev gave the first protocol in which a purely classical verifier interacts with a single untrusted quantum computer and can tell whether it carried out a requested quantum computation. Her key tool is a trapdoor claw-free function built from the learning with errors problem, a lattice problem believed to resist quantum attack. The same tool gave her a way to hide a computation from a quantum server using only classical keys, and, with four co-authors, a test that a device is genuinely quantum and a source of certified random numbers. Her verification paper won both the best paper and best student paper awards at FOCS 2018.",
  life: [
    { year: "2010", event: "Receives a B.S. from the University of Southern California, according to her Caltech faculty page." },
    { year: "2015", event: "Publishes “Rational approximations and quantum algorithms with postselection” with Ronald de Wolf in Quantum Information and Computation, volume 15, pages 295–307." },
    { year: "2016", event: "With Umesh Vazirani and Paul Christiano, develops the “secret state” method in which a quantum computer prepares a state that the verifier can describe but the computer cannot, as reported by Quanta Magazine." },
    { year: "2017", event: "On 14 April, with Dorit Aharonov, Michael Ben-Or and Elad Eban, posts “Interactive Proofs for Quantum Computations”, the full journal version of a 2008 line of work on verifiers that hold a few qubits." },
    { year: "2017", event: "On 7 August, posts “Classical Homomorphic Encryption for Quantum Circuits”, a scheme in which a classical client can have a quantum server compute on encrypted data, built from learning with errors." },
    { year: "2018", event: "On 2 April, posts “A Cryptographic Test of Quantumness and Certifiable Randomness from a Single Quantum Device” with Zvika Brakerski, Paul Christiano, Umesh Vazirani and Thomas Vidick." },
    { year: "2018", event: "On 3 April, posts the single-author paper “Classical Verification of Quantum Computations” on arXiv." },
    { year: "2018", event: "On 12 June, her doctoral thesis “Classical Verification and Blind Delegation of Quantum Computations”, advised by Umesh Vazirani, appears as Berkeley EECS technical report UCB/EECS-2018-88. Caltech lists her Berkeley Ph.D. as 2018." },
    { year: "2018", event: "At FOCS 2018 in October, her verification paper receives both the Best Paper Award and the Machtey Award for best student paper. All three of her papers above appear in the FOCS 2018 proceedings." },
    { year: "2018", event: "On 8 October, Quanta Magazine and Berkeley EECS both report the verification result; she is described as a postdoctoral researcher at Berkeley." },
    { year: "2019", event: "Joins Caltech as a Visiting Associate for 2019–20." },
    { year: "2020", event: "Becomes Assistant Professor of Computing and Mathematical Sciences at Caltech. On 10 September, Caltech announces that she will receive a 2021 Maryam Mirzakhani New Frontiers Prize." },
    { year: "2021", event: "Named a Nickerson Scholar at Caltech. On 12 August, the journal version of the test-of-quantumness paper appears in the Journal of the ACM, volume 68, issue 5, article 31." },
    { year: "2022", event: "“Efficient Certifiable Randomness from a Single Quantum Device”, with Umesh Vazirani and others, is listed in Caltech’s publication record with a 2022 arXiv identifier." },
  ],
  story: [
    {
      heading: "Los Angeles, USC and a long doctorate at Berkeley",
      paras: [
        "Quanta Magazine reported in 2018 that Mahadev grew up in Los Angeles in a family of doctors, and that as an undergraduate at the University of Southern California she moved between subjects before theoretical computer science caught her interest. Her Caltech page gives the B.S. from USC as 2010. The sources we checked do not give a date or place of birth or a nationality, so this profile leaves those out.",
        "She went to the University of California, Berkeley, for graduate study and worked with Umesh Vazirani, one of the people who set up quantum complexity theory in the 1990s. According to Quanta, she applied with little interest in quantum computing and was won over by the way Vazirani explained it. He introduced her to the question of verifying a quantum computation, and she took it up as her doctoral problem around her second year.",
        "Quanta describes the doctorate as about eight years long, and Vazirani called it a “very long road”. Most of that time went into one problem. Mahadev first looked for an unconditional answer, one that needs no assumption about what quantum computers can or cannot do. When that stalled, Vazirani suggested trying post-quantum cryptography, which builds security on problems thought to be hard even for quantum machines. That change of direction is what eventually worked.",
        "Along the way she wrote papers on other topics. A 2015 paper with Ronald de Wolf in Quantum Information and Computation used rational approximations of functions to study quantum algorithms that are allowed to postselect, that is, to condition on a chosen measurement outcome. She was also a co-author of the 2017 journal version of an earlier verification framework by Dorit Aharonov, Michael Ben-Or and Elad Eban, which is described below.",
        "Her thesis, “Classical Verification and Blind Delegation of Quantum Computations”, was filed as Berkeley EECS technical report UCB/EECS-2018-88 on 12 June 2018. The title names the two problems her early work is known for. Blind delegation means asking someone else to run a computation without telling them what it is. Verification means checking that they ran it correctly. Her approach solves both with the same cryptographic object.",
        "Asked by Quanta why she liked this kind of work, she said: “Protocols are like puzzles.” She went on to say that they are easier to get into than many questions, because one can design a protocol and then try to break it.",
      ],
    },
    {
      heading: "The question: how do you check a quantum computer?",
      paras: [
        "Quanta traces the question to Daniel Gottesman, who around 2004 asked whether a quantum computer could prove to someone without one that it had done what it claimed. The problem matters because the whole point of a large quantum computer is to do things no classical computer can do in reasonable time. If the classical user could redo the calculation, there would be no need for the quantum machine.",
        "For a few problems the answer is easy. If a quantum computer runs Shor’s algorithm and returns two factors of a large number, the user multiplies them and checks. Factoring is in the class NP: answers are hard to find but easy to check. Most problems that quantum computers solve efficiently, the class called BQP, are not known to have such short certificates. Simulating the dynamics of a molecule or sampling from a random quantum circuit produces an output that a classical machine cannot confirm by any known shortcut.",
        "Computer science has a standard tool for this situation: the interactive proof. A weak verifier asks a powerful prover a series of questions, chosen at random, and accepts or rejects based on the replies. Classical interactive proofs can convince a polynomial-time verifier of statements far beyond NP. The quantum version of the question asks whether a classical polynomial-time verifier can run such an exchange with a BQP prover, so that an honest quantum computer is always accepted and a cheating one is caught with high probability.",
        "The difficulty is that the verifier sees only classical messages. A quantum computer could in principle run any internal process and then print whatever bits it likes. Vazirani put it this way to Quanta: a quantum computer is “very powerful, but it’s also very secretive”. The verifier cannot look at the state inside, and measuring a quantum state destroys most of the information in it. Any protocol must somehow force the prover to behave honestly using only the classical bits that pass between them.",
        "By 2018 there were partial answers, each of which gave the verifier something extra: a little quantum power, or a second prover that could not talk to the first. A protocol with a fully classical verifier and a single quantum prover was the open case, and Scott Aaronson, quoted by Quanta, called it “one of the most basic questions you can ask in quantum computation.”",
      ],
    },
    {
      heading: "Earlier answers: small quantum verifiers and two provers",
      paras: [
        "The first protocols gave the verifier a small quantum device. Aharonov, Ben-Or and Eban reported such a scheme in 2008, and another group reported a different protocol independently at about the same time (cited as BFK08); the 2017 journal paper that Mahadev co-wrote with Aharonov, Ben-Or and Eban notes both. That paper defines Quantum Prover Interactive Proofs (QPIP), in which the prover is a quantum computer and the verifier is a classical randomised machine that can also handle a few qubits. Its main result is that every problem in BQP has such a proof, and that the computation can also be kept hidden from the prover.",
        "The trick in these schemes is a quantum authentication code. The verifier encodes each qubit it sends using secret random operations, for example random Clifford rotations. A prover that tampers with the encoded qubits disturbs them in a way the verifier can detect when the qubits come back. The 2017 paper lists open problems, and one of them is exactly the one Mahadev went on to solve: removing the need for quantum communication between verifier and prover.",
        "Quanta reports two later developments. First, other work reduced the verifier’s quantum ability further, so that it only had to measure one qubit at a time. Second, in 2012 a team that included Vazirani showed that a fully classical verifier could check two quantum computers that share entanglement but cannot communicate. The verifier plays them against each other, much as a police officer questions two suspects in separate rooms, and Bell-inequality statistics reveal whether they are behaving honestly. The approach depended on the two-prover setting and did not carry over to a single machine.",
        "The table below lines up the settings. The question for a single prover was whether cryptography could stand in for what the extra qubits or the second prover had supplied: some leverage over the prover that it could not escape.",
      ],
      table: {
        caption: "Settings for verifying a quantum computation, as described in the sources opened for this profile",
        head: ["Year reported", "Verifier", "Provers", "What makes cheating detectable"],
        rows: [
          ["2008", "Classical plus a few qubits", "One quantum computer", "Quantum authentication of the qubits the verifier sends (Aharonov, Ben-Or, Eban; independently BFK08)"],
          ["After 2008", "Classical plus single-qubit measurements", "One quantum computer", "Verifier measures qubits one at a time (reported by Quanta)"],
          ["2012", "Fully classical", "Two quantum computers that cannot communicate", "Bell-type correlations between the two provers (team including Vazirani, reported by Quanta)"],
          ["2018", "Fully classical", "One quantum computer", "Trapdoor claw-free functions from learning with errors (Mahadev)"],
        ],
      },
    },
    {
      heading: "Turning to cryptography: the secret state",
      paras: [
        "The change of plan that Vazirani suggested accepted a cost. A cryptographic protocol is secure only if some problem is hard for the cheater. The verifier no longer gets a proof that holds against any prover whatever, only against provers that cannot solve the chosen hard problem in polynomial time. Computer scientists call a protocol with that kind of soundness an argument rather than a proof. In return, cryptography offers something no amount of clever questioning can: a way to know something the prover cannot know.",
        "According to Quanta, in 2016 Mahadev, Vazirani and Paul Christiano worked out what the article calls a secret-state method. The verifier picks a special function and sends its description to the quantum computer, while keeping a secret key. The quantum computer runs the function on a superposition of inputs and measures the output register. That leaves it holding a superposition of exactly two inputs that map to the measured output. The verifier, using the trapdoor, can work out which two inputs those are. The quantum computer cannot, if the function is cryptographically secure.",
        "So the prover holds a quantum state whose classical description is known to the verifier and hidden from the prover. That asymmetry is the leverage Vazirani described as something “the computer just can’t shake off.” A prover that tries to cheat has to do so without knowing what state it is supposed to hold, and the verifier can test it in ways that a prover ignorant of the secret would fail.",
        "The function needed for this has two properties at once. It must be two-to-one, so that each output has exactly two preimages, and it must come with a trapdoor that lets the key holder invert it. In the cryptographic literature such a family is called trapdoor claw-free: a pair of inputs with the same output is a claw, and without the trapdoor nobody can find one. Classical constructions existed, for example from factoring, but factoring is broken by Shor’s algorithm, so a quantum-secure version was needed.",
        "Quanta reports that in 2017 Mahadev built the functions she needed from the learning with errors problem. That choice tied her work to the lattice cryptography that was already being standardised for post-quantum use, and it is the reason every one of her main results carries the same assumption.",
      ],
    },
    {
      heading: "Learning with errors, in plain numbers",
      paras: [
        "Learning with errors (LWE) asks a solver to recover a secret vector from linear equations that have each been nudged by a small random error. Without the errors, the task is school algebra: Gaussian elimination solves a system of linear equations quickly. With the errors, every row is slightly wrong, and the errors spread through any elimination. The best known algorithms, classical or quantum, take time that grows exponentially in the length of the secret for well-chosen sizes. That is why LWE is the basis of the lattice schemes that cryptographers now recommend as replacements for RSA and elliptic curves.",
        "LWE suits Mahadev’s needs because it has structure that can be turned into a trapdoor. The key generator can create the public matrix together with a hidden short basis that makes the errors removable. Anyone with the trapdoor can strip the noise and invert; anyone without it faces the hard problem. Functions built this way are not perfectly two-to-one, because the noise blurs the outputs, which is why her papers speak of “noisy” trapdoor claw-free functions and spend effort controlling how much the two preimage distributions overlap.",
        "The small example below uses numbers anyone can check with a calculator. It shows why a single unit of error per equation is enough to throw off a naive solver completely. Real instances use secrets with hundreds of entries and much larger moduli, where no amount of trial and error is feasible.",
      ],
      worked: {
        title: "A toy LWE instance: how small errors hide the secret",
        steps: [
          "Work modulo q = 97. Pick a secret s = (5, 11). The public rows a are (3, 7), (10, 2), (4, 9) and (8, 8). The errors are e = 1, −2, 0 and 1.",
          "Row 1: 3×5 + 7×11 = 15 + 77 = 92. Add the error 1: published value b₁ = 93.",
          "Row 2: 10×5 + 2×11 = 50 + 22 = 72. Add −2: b₂ = 70.",
          "Row 3: 4×5 + 9×11 = 119, and 119 − 97 = 22. Error 0: b₃ = 22.",
          "Row 4: 8×5 + 8×11 = 128, and 128 − 97 = 31. Add 1: b₄ = 32.",
          "Someone who ignores the errors solves rows 1 and 2 as if exact: 3x + 7y = 93 and 10x + 2y = 70 (mod 97). The unique solution is x = 29, y = 84, nowhere near (5, 11).",
          "Check the wrong guess on row 3: 4×29 + 9×84 = 872, and 872 mod 97 = 96. The published value was 22, so the guess fails badly. Without errors, rows 1 and 2 (92 and 72) give back exactly (5, 11).",
          "With only two unknowns, a solver could try all 97 × 97 = 9,409 candidates and keep the one that fits every row up to small error. With a secret of 500 entries the candidate count is 97 to the power 500, and no known algorithm, classical or quantum, removes that exponential growth for well-chosen parameters.",
        ],
      },
    },
    {
      heading: "Claws, superpositions and the equation test",
      paras: [
        "A trapdoor claw-free family gives two functions, f₀ and f₁, with the same range. Each output y has one preimage x₀ under f₀ and one preimage x₁ under f₁. The quantum computer starts with a superposition over a bit b and an input x, computes f_b(x) into a second register, and measures that register. It sees some y, and the rest of its state collapses to an equal superposition of |0⟩|x₀⟩ and |1⟩|x₁⟩. It now holds both members of a claw, in superposition, without being able to write either one down.",
        "The verifier can ask for this state to be measured in one of two ways. In the standard basis, the prover reports a bit b and a string x; the verifier checks with the trapdoor that it equals (0, x₀) or (1, x₁). This is a preimage test. In the Hadamard basis, the prover applies a Hadamard gate to every qubit and reports a bit c and a string d. Interference between the two branches means only outcomes satisfying c = d · (x₀ ⊕ x₁) mod 2 can appear, so the verifier checks that equation. This is the equation test.",
        "An honest quantum device passes both tests every time, because it holds the state. A classical cheater who could pass both would, roughly speaking, know a preimage and a linear equation about the claw at the same moment, and that is exactly the knowledge the cryptographic assumption forbids. The extra property the test-of-quantumness paper requires, called an adaptive hardcore bit, formalises this: no efficient algorithm can output both a valid preimage and a valid pair (c, d) for the same y with probability noticeably better than a half.",
        "The worked example below uses three-bit strings and an exclusive-or claw, a simplified version of the LWE construction, which uses addition modulo q. The arithmetic is the same in spirit and shows where the equation comes from.",
      ],
      worked: {
        title: "Toy claw state: which Hadamard outcomes can appear?",
        steps: [
          "Suppose the measured output y has preimages x₀ = 011 under f₀ and x₁ = 110 under f₁. Their exclusive-or is s = x₀ ⊕ x₁ = 101.",
          "The prover holds (|0⟩|011⟩ + |1⟩|110⟩)/√2. After Hadamards on all four qubits, the amplitude of outcome (c, d) is proportional to (−1)^(d·x₀) + (−1)^(c + d·x₁).",
          "Take d = 100. Then d·x₀ = 0 and d·x₁ = 1. For c = 0 the sum is 1 + (−1) = 0; for c = 1 it is 1 + 1 = 2. Only c = 1 can occur, and d·s = 1·1 + 0·0 + 0·1 = 1. The equation c = d·s holds.",
          "Take d = 011. Then d·x₀ = 0 + 1 + 1 = 0 (mod 2) and d·x₁ = 0 + 1 + 0 = 1. Again only c = 1 survives, and d·s = 0 + 0 + 1 = 1.",
          "Take d = 101. Then d·x₀ = 0 + 0 + 1 = 1 and d·x₁ = 1 + 0 + 0 = 1. The sum is (−1) + (−1)^(c+1), which is zero for c = 1 and −2 for c = 0. So c = 0, and d·s = 1 + 0 + 1 = 0 (mod 2).",
          "Over all 8 values of d, exactly one c appears each time, always c = d·s. The state carries a factor 1/√2 and the Hadamards a factor 1/√16 = 1/4, so each surviving amplitude is 2 × (1/√2) × (1/4) ≈ 0.354, and its probability is 0.354² = 1/8. Eight outcomes at 1/8 each add up to 1.",
          "The verifier, who knows x₀ and x₁ through the trapdoor, can check every reply. The prover, who does not know s, has passed only because it really held the superposition.",
        ],
      },
    },
    {
      heading: "Blind computing with classical keys",
      paras: [
        "The first full use of the LWE-based functions was in “Classical Homomorphic Encryption for Quantum Circuits”, posted on 7 August 2017 and published in the FOCS 2018 proceedings, pages 332–338. Homomorphic encryption lets a server compute on encrypted data and return an encrypted result, without ever seeing the input or the output. Classical fully homomorphic encryption is itself built from lattice problems such as LWE. The quantum question is whether a classical client can hand a quantum server encrypted instructions and get back an encrypted answer to a quantum computation.",
        "The arXiv abstract describes the scheme as leveled, meaning the keys are sized for circuits up to a chosen depth, and as using only classical keys. Earlier blind schemes needed the client to prepare and send qubits, the same requirement listed as an open problem in the 2017 QPIP paper. In Mahadev’s scheme the client’s whole role is classical: it generates keys, sends classical ciphertexts, and decrypts classical replies.",
        "The hard part of encrypting a quantum circuit is the T gate, or more generally any gate outside the Clifford group. Clifford gates can be applied to a state hidden by a random Pauli “one-time pad” and the client can update the pad by simple bookkeeping. A T gate turns the pad into a correction that depends on the secret pad bits, so the server would need to know them. Her construction uses the claw-state method to let the server apply that correction under encryption: the server prepares a claw state tied to an encrypted pad bit, entangles it with the data, and measures, so that the correction is applied without the server learning the bit.",
        "The abstract also states the requirements: the classical scheme underneath must be secure against quantum attackers and have particular properties, and the paper shows such a scheme can be built from LWE. This paper and the verification paper share a skeleton. In both, the prover is made to prepare a state it cannot describe, and the classical party uses its trapdoor to make sense of the prover’s measurements.",
      ],
    },
    {
      heading: "The measurement protocol: making the prover commit",
      paras: [
        "The verification paper reduces the whole problem to one task. Earlier work had shown that checking a BQP computation can be reduced to checking measurements: a verifier who could measure qubits of a prepared state in the standard basis or the Hadamard basis, one qubit at a time, could verify any quantum computation. What a classical verifier lacks is the ability to measure. Mahadev’s idea, in the paper’s own framing, is a measurement protocol that lets a classical verifier use a quantum prover as a trusted measurement device.",
        "The danger is obvious: the prover could choose its measurement results after learning which basis is requested. The protocol therefore makes the prover commit to its state before it learns the basis. For each qubit, the verifier sends the description of a function: a claw-free pair if it wants a Hadamard-basis measurement, an injective (one-to-one) function if it wants a standard-basis measurement. Under LWE the two kinds of description look the same to the prover. The prover entangles each qubit of its state with a superposition over the function’s inputs, evaluates the function, and returns the measured output y. That y is the commitment.",
        "Then the verifier decides, at random, between a test round and a measurement round. In a test round it asks for a standard-basis measurement and checks the preimage, which catches a prover that did not actually commit. In a measurement round it asks for a Hadamard-basis measurement of everything and uses the trapdoor to decode the reply into the measurement result it wanted. When the function was injective, the decoded bit is a standard-basis result; when it was claw-free, the decoding gives a Hadamard-basis result. The prover cannot tell which it is producing.",
        "The paper proves that if the prover passes test rounds with high probability, its measurement-round answers are consistent with a real quantum state measured honestly, up to errors that vanish under the LWE assumption. Repeating the protocol drives the cheating probability down, as the example below shows with illustrative figures.",
      ],
      worked: {
        title: "Why repetition makes cheating hopeless (illustrative numbers)",
        steps: [
          "Suppose a cheating prover survives a single run of a protocol with probability at most 0.9, so it is caught with probability at least 0.1. These figures are chosen for arithmetic, not taken from the paper.",
          "Run the protocol 50 times independently. The cheater must survive every run: 0.9⁵⁰ ≈ 0.0052, about one chance in 190.",
          "Run it 100 times: 0.9¹⁰⁰ ≈ 0.000027, about one in 37,600.",
          "An honest prover passes test rounds every time in the ideal case, so repetition does not hurt it; in practice the verifier also tolerates a small rate of noise.",
          "The cost is linear: 100 runs need 100 times the work of one run. That is why later papers, discussed below, look for protocols with fewer rounds and smaller circuits.",
        ],
      },
    },
    {
      heading: "A test of quantumness and certified randomness",
      paras: [
        "The day before the verification paper appeared, Mahadev and four co-authors, Zvika Brakerski, Paul Christiano, Umesh Vazirani and Thomas Vidick, posted “A Cryptographic Test of Quantumness and Certifiable Randomness from a Single Quantum Device”. It appeared in the FOCS 2018 proceedings, pages 320–331, and in the Journal of the ACM in August 2021.",
        "The paper asks a simpler question than full verification: can a classical verifier at least confirm that a device is quantum at all? The test uses the preimage and equation tests from the claw state. An honest quantum device passes both with high probability. A classical device, or a quantum device that does not hold the state, cannot, provided the function has the adaptive hardcore bit property. The paper shows how to build functions with that property from LWE. Berkeley EECS described the underlying question as: how do you know whether a quantum computer has done anything quantum at all?",
        "The same protocol gives certified random bits. When the device answers an equation test, the bit c it returns is, by the hardcore-bit property, unpredictable even to the device itself before measurement. A user who sees the device pass repeatedly can therefore trust that the outputs contain fresh randomness, without trusting how the device was built. Earlier randomness certification needed two separated devices and a Bell test; this protocol needs one device plus a cryptographic assumption.",
        "The test-of-quantumness idea matters for experiments because current demonstrations of quantum advantage, such as random circuit sampling, are checked by classical simulation that becomes infeasible exactly when the claim gets interesting. A cryptographic test is, in principle, cheap to check at any size. A later paper, “Efficient Certifiable Randomness from a Single Quantum Device”, with Vazirani and others, is listed in Caltech’s record of her publications under a 2022 arXiv identifier; its title signals the goal of reducing the cost of the original randomness protocol.",
      ],
    },
    {
      heading: "FOCS 2018 and how the result was received",
      paras: [
        "The IEEE Symposium on Foundations of Computer Science (FOCS) is one of the two main annual conferences in theoretical computer science. At FOCS 2018, held in October, Mahadev’s “Classical Verification of Quantum Computation” received the Best Paper Award, shared with two other papers, and the Machtey Award for the best student paper, shared with Shuichi Hirahara. The proceedings contain all three of her papers from that period.",
        "On 8 October 2018, Quanta Magazine ran a feature by Erica Klarreich headlined “Graduate Student Solves Quantum Verification Problem”, and Berkeley EECS reported the same news. The EECS item quoted Thomas Vidick calling the result “one of the most outstanding ideas to have emerged at the interface of quantum computing”. In Quanta, Aaronson called a solo graduate-student result of this kind “pretty astounding,” and Vidick said of the trick that the qubits had been “set in cryptographic stone.”",
        "Gottesman’s comment to Quanta was more guarded and accurate: the protocol depends on LWE being hard for quantum computers, which nobody has proven, “But so far it’s solid.” A break of LWE would let a prover fool the verifier, but it would also be a major result in its own right, because so much of post-quantum cryptography rests on the same problem.",
        "The arXiv record of the verification paper shows it was revised over several years, with the current version (v3) dated 8 December 2023. The table below gathers the three FOCS 2018 papers, using the page ranges in Caltech’s publication record.",
      ],
      table: {
        caption: "Mahadev’s papers in the FOCS 2018 proceedings (Caltech publication record and arXiv)",
        head: ["Paper", "Authors", "First posted", "FOCS 2018 pages"],
        rows: [
          ["Classical Verification of Quantum Computations", "Mahadev", "3 April 2018", "259–267"],
          ["A Cryptographic Test of Quantumness and Certifiable Randomness from a Single Quantum Device", "Brakerski, Christiano, Mahadev, Vazirani, Vidick", "2 April 2018", "320–331"],
          ["Classical Homomorphic Encryption for Quantum Circuits", "Mahadev", "7 August 2017", "332–338"],
        ],
      },
    },
    {
      heading: "What the result does not show",
      paras: [
        "The protocol is computationally sound, not unconditionally sound. It holds against any prover that cannot solve LWE efficiently. A prover with unlimited computing power, or one that found a fast quantum algorithm for LWE, could pass while lying. The original goal of an unconditional single-prover protocol with a classical verifier remains open; Mahadev’s solution changes the question in order to answer it.",
        "It is also not practical in its original form. Quanta reported in 2018 that the protocol needed too much computing power to run, and quoted Aaronson saying it was not fantasy but probably not feasible within about five years. The prover has to evaluate LWE-based functions coherently on superpositions, for every qubit of the state being checked, which multiplies the size of the computation. Fault-tolerant hardware would be needed to run it at a scale that matters.",
        "The protocol checks one computation, not a machine. Passing tells the verifier that this particular output came from a real quantum process consistent with the requested circuit. It does not certify that the device will behave well next time, and it says nothing about qubit quality in the sense hardware vendors report.",
        "It is interactive. The verifier and prover exchange several messages. Later work by other groups studied non-interactive versions in idealised models, and zero-knowledge versions in which the prover reveals nothing beyond the correctness of the result. This profile names them only as directions and does not describe their results.",
        "Finally, the verification is of BQP computations, those a quantum computer can do efficiently. It does not let a classical verifier check claims about problems beyond BQP, and it relies on the earlier reduction from computation to single-qubit measurements, which adds its own overhead.",
      ],
    },
    {
      heading: "Later work: computational Bell tests and trapped-ion experiments",
      paras: [
        "The most direct line from Mahadev’s work to the laboratory runs through the test of quantumness. In 2022, Gregory Kahanamoku-Meyer, Soonwon Choi, Umesh Vazirani and Norman Yao published “Classically verifiable quantum advantage from a computational Bell test” in Nature Physics (volume 18, pages 918–924). They keep the trapdoor claw-free idea but reshape the test so that it resembles the CHSH Bell test, with a cryptographic problem doing the job that space-like separation does in a Bell experiment. This removes the need for the adaptive hardcore bit and allows new function families, including one based on Rabin’s function x² mod N and one on the decisional Diffie–Hellman problem.",
        "In that test, an ideal quantum device passes each round with probability cos²(π/8) ≈ 0.85, while any efficient classical device passes with probability at most 0.75. The paper also gives schemes that reduce how much of the circuit must be reversible and a postselection scheme that lowers the fidelity a real device needs. It reports that without postselection an overall circuit fidelity of about 83 per cent is needed for an advantage, and that with postselection the requirement can be lowered to about 51 per cent and further. It proposes a neutral-atom (rubidium-87) implementation rather than reporting an experiment.",
        "An experiment followed. A team including Daiwei Zhu, Kahanamoku-Meyer, Alexandru Gheorghiu, Thomas Vidick, Vazirani, Yao, Marko Cetina and Christopher Monroe posted “Interactive Protocols for Classically-Verifiable Quantum Advantage” on 9 December 2021. They ran two protocols on an ion-trap quantum computer, one based on LWE and one on the computational Bell test. For both, the abstract reports performance above the asymptotic bound for classical behaviour, and it notes that keeping that fidelity at larger sizes would give a conclusive demonstration. The arXiv page lists a journal DOI for the published version.",
        "As of December 2026, these tests remain small. They show that the protocol logic works on hardware and that the margin over the classical bound is measurable, but the key sizes are far below what would make the underlying cryptography hard.",
      ],
      table: {
        caption: "Numbers from the computational Bell test paper (Nature Physics, 2022)",
        head: ["Quantity", "Value reported"],
        rows: [
          ["Pass probability, ideal quantum device", "About 0.85, that is cos²(π/8)"],
          ["Pass probability bound, efficient classical device", "0.75"],
          ["Circuit fidelity needed, no postselection", "About 83%"],
          ["Circuit fidelity needed, simplest postselection scheme", "About 51%"],
          ["Diffie–Hellman construction key size matching 1,024-bit factoring hardness", "160 bits"],
          ["Prior Rydberg-atom entangling gate fidelity cited", "At least 0.974"],
        ],
      },
      worked: {
        title: "How many rounds separate 0.85 from 0.75?",
        steps: [
          "The ideal quantum pass rate is cos²(π/8). Since cos(π/8) ≈ 0.9239, the square is ≈ 0.8536.",
          "Run 1,000 rounds. An ideal quantum device is expected to pass about 854 of them. The best classical device is expected to pass at most 750.",
          "Fluctuations for a device that passes each round with probability 0.75 have standard deviation √(1,000 × 0.75 × 0.25) = √187.5 ≈ 13.7 rounds.",
          "The gap 854 − 750 = 104 rounds is about 104 / 13.7 ≈ 7.6 standard deviations. A classical device scoring 854 by luck is practically impossible.",
          "A noisy quantum device that passes only 80 per cent of rounds scores about 800, which is 50 / 13.7 ≈ 3.7 standard deviations above 750. Noise shrinks the margin quickly, which is why the paper’s fidelity thresholds and postselection scheme matter.",
        ],
      },
    },
    {
      heading: "Caltech: assistant professor and prize",
      paras: [
        "After the Berkeley postdoctoral period, Mahadev moved to the California Institute of Technology. Her faculty page lists her as a Visiting Associate in 2019–20, Assistant Professor of Computing and Mathematical Sciences from 2020, and Nickerson Scholar from 2021. Her department sits within Caltech’s Division of Engineering and Applied Science. Berkeley EECS’s 2018 news item already described Thomas Vidick, a co-author of the test-of-quantumness paper, as a Caltech computer scientist.",
        "On 10 September 2020, Caltech announced that she would receive one of the inaugural Maryam Mirzakhani New Frontiers Prizes, dated 2021, a prize listed on the Breakthrough Prize website. The prize page gives the citation as “For work that addresses the fundamental question of verifying the output of a quantum computation.” In her comments there, she said she was grateful to be starting a research career and thanked her mentors, colleagues and family.",
        "The faculty page describes her research theme as the cryptographic possibilities of quantum information. It credits her with pioneering quantum homomorphic encryption and verifiable delegation of quantum computation, both built by adapting techniques from classical cryptography, and says she plans to keep working where theoretical computer science and quantum computing meet.",
        "Her publication list in Caltech’s library record is short by the standards of the field: seven items at the time we checked, including the three FOCS 2018 papers, the Journal of the ACM version of the test of quantumness, the 2017 QPIP paper, the 2015 paper with de Wolf and the 2022 randomness paper. The weight of her reputation rests on the 2017–2018 papers and the questions they opened.",
      ],
    },
  ],
  keyContributions: [
    {
      title: "Classical verification of quantum computations",
      year: "2018",
      description:
        "The first protocol in which a purely classical verifier interacting with one untrusted quantum computer can check that it performed a requested polynomial-time quantum computation. Soundness rests on the assumption that learning with errors is hard for quantum computers. The core is a measurement protocol that forces the prover to commit to a state before learning which basis to measure, turning the prover into a trusted measurement device. It won the FOCS 2018 Best Paper and Machtey awards.",
    },
    {
      title: "Quantum homomorphic encryption with classical keys",
      year: "2017",
      description:
        "A leveled fully homomorphic encryption scheme for quantum circuits in which the client holds only classical keys. A classical client can have a quantum server run a computation without revealing what it is. The scheme is built from a quantum-secure classical homomorphic scheme with particular properties, which the paper constructs from learning with errors. It removed the need for the client to send qubits, a requirement in earlier blind computing schemes.",
    },
    {
      title: "Cryptographic test of quantumness and certified randomness",
      year: "2018",
      description:
        "With Brakerski, Christiano, Vazirani and Vidick, a protocol by which a classical verifier can confirm that a single device is genuinely quantum, and can extract random bits certified without trusting the device. It introduced trapdoor claw-free functions with an adaptive hardcore bit, built from learning with errors. The paper appeared at FOCS 2018 and in the Journal of the ACM in 2021, and it underlies later experimental tests on trapped ions.",
    },
    {
      title: "Noisy trapdoor claw-free functions from LWE as a quantum tool",
      year: "2016–2018",
      description:
        "The secret-state method, developed with Vazirani and Christiano and then made concrete with lattice-based functions, lets a classical party give a quantum prover a state the prover cannot describe while the classical party can. This one primitive drives her blind computing, verification and randomness results and became a standard building block for later protocols on classical control of quantum devices.",
    },
    {
      title: "Interactive proofs with few-qubit verifiers (journal version)",
      year: "2017",
      description:
        "Co-author, with Aharonov, Ben-Or and Eban, of the full version of the Quantum Prover Interactive Proof framework first reported in 2008. It proves that every BQP problem has an interactive proof with a verifier holding a few qubits, which also hides the computation, gives rigorous proofs, and surveys the field. It names removing quantum communication as an open problem, which her later work addressed.",
    },
  ],
  honors: [
    { year: "2018", name: "FOCS 2018 Best Paper Award, for “Classical Verification of Quantum Computation” (shared with two other papers)" },
    { year: "2018", name: "Machtey Award for best student paper at FOCS 2018 (shared with Shuichi Hirahara)" },
    { year: "2021", name: "Maryam Mirzakhani New Frontiers Prize (announced September 2020)" },
  ],
  publications: [
    { title: "Classical Verification of Quantum Computations", year: "2018", venue: "FOCS 2018, pages 259–267 (arXiv:1804.01082)", url: "https://arxiv.org/abs/1804.01082" },
    { title: "Classical Homomorphic Encryption for Quantum Circuits", year: "2017", venue: "arXiv:1708.02130; FOCS 2018, pages 332–338", url: "https://arxiv.org/abs/1708.02130v4" },
    { title: "A Cryptographic Test of Quantumness and Certifiable Randomness from a Single Quantum Device (with Brakerski, Christiano, Vazirani, Vidick)", year: "2018", venue: "arXiv:1804.00640; FOCS 2018, pages 320–331", url: "https://arxiv.org/abs/1804.00640v4" },
    { title: "A Cryptographic Test of Quantumness and Certifiable Randomness from a Single Quantum Device (journal version)", year: "2021", venue: "Journal of the ACM 68(5), article 31", url: "https://authors.library.caltech.edu/records/r0cch-tzd63" },
    { title: "Interactive Proofs for Quantum Computations (with Aharonov, Ben-Or, Eban)", year: "2017", venue: "arXiv:1704.04487", url: "https://arxiv.org/abs/1704.04487" },
    { title: "Classical Verification and Blind Delegation of Quantum Computations (Ph.D. thesis)", year: "2018", venue: "UC Berkeley EECS technical report UCB/EECS-2018-88", url: "https://www2.eecs.berkeley.edu/Pubs/TechRpts/2018/EECS-2018-88.html" },
  ],
  legacy: [
    "Before 2018, the standard view was that checking a quantum computer needed either a bit of quantum power on the checker’s side or two quantum provers kept apart. Mahadev showed that cryptography could replace both, at the price of a hardness assumption. That reframing is now the default way to think about classical control of untrusted quantum devices, and the trapdoor claw-free function is its standard tool.",
    "Her work tied two fields that had grown up separately. Lattice-based cryptography was being developed to protect classical data from future quantum attack; she turned the same hardness against a quantum computer, using it to constrain what an untrusted quantum machine can do. Later protocols for certified randomness, remote state preparation and tests of quantumness follow that pattern.",
    "The test of quantumness gave experimentalists a target that differs from random circuit sampling: a demonstration that is cheap to check at any size. The 2022 computational Bell test and the trapped-ion experiments posted from 2021 are early, small steps toward that target, and they show the logic surviving contact with noisy hardware.",
    "The original protocols are expensive, and the assumption they rest on is unproven. Much of the follow-up work since 2018 aims to reduce rounds, circuit size and the cryptographic overhead so that a verifiable advantage can be shown before fully fault-tolerant machines exist.",
  ],
  misconceptions: [
    {
      myth: "Mahadev proved that any quantum computation can be checked classically with no assumptions.",
      fact: "Her protocol is sound only if learning with errors is hard for quantum computers. A prover able to solve LWE could fool the verifier. An unconditional single-prover protocol with a classical verifier is still an open problem.",
    },
    {
      myth: "Her protocol is how today’s quantum advantage claims are checked.",
      fact: "Random circuit sampling claims are checked by partial classical simulation. Cryptographic tests based on her ideas have been run only at small scale, for example on an ion-trap computer in experiments posted from December 2021.",
    },
    {
      myth: "Passing her test certifies a quantum processor as good hardware.",
      fact: "It certifies that a particular run produced output consistent with a requested quantum computation, or that a device behaved quantumly in a test. It does not measure gate errors or guarantee future behaviour.",
    },
    {
      myth: "Verification is unnecessary because quantum answers can always be checked, as with factoring.",
      fact: "Factoring answers are easy to check by multiplication, but most problems a quantum computer solves efficiently have no known short certificate. That gap is why verification was an open question from about 2004 until 2018.",
    },
  ],
  faq: [
    {
      q: "What problem did Urmila Mahadev solve?",
      a: "She showed how a classical computer can interact with a single untrusted quantum computer and check that it carried out a requested quantum computation. Before her 2018 paper, known protocols needed the verifier to have a small quantum device or needed two quantum provers that could not communicate. Her protocol uses only classical messages and is secure as long as the learning with errors problem is hard for quantum computers. Daniel Gottesman had posed the question around 2004, according to Quanta Magazine, and Scott Aaronson called it one of the most basic questions in quantum computation.",
    },
    {
      q: "What is a trapdoor claw-free function, and why does it matter here?",
      a: "It is a pair of functions where every output has exactly one input under each function, so outputs come from pairs of inputs called claws. Without a secret trapdoor, finding a claw is hard; with it, inverting is easy. A quantum computer can evaluate the functions on a superposition and end up holding both members of a claw at once, while the verifier, holding the trapdoor, knows which two inputs they are. That gives the verifier knowledge the prover lacks, which it uses to test the prover’s honesty.",
    },
    {
      q: "Why does the protocol depend on learning with errors?",
      a: "The trapdoor claw-free functions must stay secure against quantum attackers, so constructions based on factoring or discrete logarithms, which Shor’s algorithm breaks, are ruled out. Learning with errors is a lattice problem for which no efficient quantum algorithm is known, and it has the algebraic structure needed to build trapdoors. Mahadev built her functions from LWE in 2017. As Daniel Gottesman told Quanta, nobody has proven LWE secure, but if someone broke it, that would be a major result in its own right.",
    },
    {
      q: "Is the protocol practical today?",
      a: "Not in its original form. The prover must evaluate lattice-based functions coherently on superpositions for every qubit of the state being checked, which multiplies the size of the computation. Quanta reported in 2018 that the protocol needed too much computing power, and quoted Scott Aaronson saying it was probably not feasible within about five years. Later work has made simpler tests of quantumness, and a trapped-ion team ran two small protocols from 2021, but full verification of a large computation would need fault-tolerant hardware.",
    },
    {
      q: "What is the difference between verification and a test of quantumness?",
      a: "Verification checks that a specific quantum computation was carried out correctly and its output can be trusted. A test of quantumness asks something weaker: whether the device did anything that a classical computer could not, regardless of which computation it was. The test is much cheaper and is the natural first target for experiments. Mahadev’s 2018 paper with Brakerski, Christiano, Vazirani and Vidick gave the first cryptographic test of quantumness for a single device, and her single-author paper gave full verification.",
    },
    {
      q: "What is quantum homomorphic encryption, in her version?",
      a: "Homomorphic encryption lets a server compute on encrypted data without decrypting it. In her 2017 scheme, a client that only has a classical computer encrypts a description of a quantum computation with classical keys, sends it to a quantum server, and receives an encrypted result. The server learns nothing about the computation. Earlier blind quantum computing schemes required the client to prepare and send qubits. The scheme is leveled, meaning keys are sized for circuits up to a chosen depth, and it is built from learning with errors.",
    },
    {
      q: "How can a quantum device produce certified random numbers?",
      a: "In the test-of-quantumness protocol, the device answers equation tests on a claw state. The adaptive hardcore bit property means the answer bit cannot be predicted by any efficient process that also knows a preimage, so it must have been created by a genuine quantum measurement. A user who sees the device pass the tests often enough can trust that its outputs contain fresh randomness, without trusting the device’s design. Earlier certified randomness needed two separated devices and a Bell test.",
    },
    {
      q: "Who did she work with?",
      a: "Her doctoral adviser at Berkeley was Umesh Vazirani, and the secret-state method grew out of work with Vazirani and Paul Christiano in 2016. The test-of-quantumness paper was written with Zvika Brakerski, Paul Christiano, Umesh Vazirani and Thomas Vidick. She co-wrote the 2017 journal version of the Quantum Prover Interactive Proofs paper with Dorit Aharonov, Michael Ben-Or and Elad Eban, and a 2015 paper on postselection with Ronald de Wolf.",
    },
    {
      q: "What awards has she received?",
      a: "At FOCS 2018, her paper “Classical Verification of Quantum Computation” received the Best Paper Award, shared with two other papers, and the Machtey Award for best student paper, shared with Shuichi Hirahara. She was one of the recipients of the inaugural Maryam Mirzakhani New Frontiers Prize, dated 2021 and announced in September 2020, cited for work on verifying the output of a quantum computation. Caltech also lists her as a Nickerson Scholar from 2021.",
    },
    {
      q: "Where does she work now?",
      a: "She is at the California Institute of Technology, where her faculty page lists her as Assistant Professor of Computing and Mathematical Sciences from 2020 and Nickerson Scholar from 2021, after a year as a Visiting Associate in 2019–20. Before that she was a postdoctoral researcher at Berkeley, where she earned her Ph.D. in 2018. Her stated research theme is the cryptographic possibilities of quantum information, at the meeting point of theoretical computer science and quantum computing.",
    },
  ],
  famousQuote: {
    text: "Protocols are like puzzles.",
    source: "Urmila Mahadev, quoted by Erica Klarreich in Quanta Magazine, 8 October 2018",
  },
  related: [
    { label: "Blind quantum computing", href: "/dictionary/blind-quantum-computing" },
    { label: "Lattice-based cryptography", href: "/dictionary/lattice-based-cryptography" },
    { label: "Post-quantum cryptography", href: "/dictionary/post-quantum-cryptography" },
    { label: "BQP", href: "/dictionary/bqp" },
    { label: "Quantum complexity theory", href: "/learn/quantum-complexity-theory" },
    { label: "Bell states and the CHSH test", href: "/learn/bell-states-and-the-chsh-test" },
    { label: "Quantum random number generators", href: "/dictionary/quantum-random-number-generator" },
    { label: "Quantum supremacy", href: "/dictionary/quantum-supremacy" },
    { label: "Lattice problems lab", href: "/lattice-problems-lab" },
  ],
  relatedPeople: ["umesh-vazirani", "thomas-vidick", "dorit-aharonov", "daniel-gottesman", "scott-aaronson", "ronald-de-wolf"],
  reviewed: "December 2026",
  sources: [
    { title: "Urmila Mahadev, Caltech Computing and Mathematical Sciences people page", url: "https://cms.caltech.edu/people/umahadev", note: "Faculty page: title, B.S. USC 2010, Ph.D. Berkeley 2018, Visiting Associate 2019–20, Assistant Professor from 2020, Nickerson Scholar from 2021, research theme." },
    { title: "Classical Verification of Quantum Computations (arXiv:1804.01082)", url: "https://arxiv.org/abs/1804.01082", note: "Abstract page: single author, first submitted 3 April 2018, v3 dated 8 December 2023; measurement protocol and LWE assumption." },
    { title: "Classical Homomorphic Encryption for Quantum Circuits (arXiv:1708.02130)", url: "https://arxiv.org/abs/1708.02130v4", note: "Abstract page: submitted 7 August 2017; leveled scheme with classical keys, built from a quantum-secure classical scheme constructed from LWE." },
    { title: "A Cryptographic Test of Quantumness and Certifiable Randomness from a Single Quantum Device (arXiv:1804.00640)", url: "https://arxiv.org/abs/1804.00640v4", note: "Abstract page: five authors, submitted 2 April 2018; trapdoor claw-free functions with adaptive hardcore bit from LWE." },
    { title: "CaltechAUTHORS record: Journal of the ACM version of the test of quantumness", url: "https://authors.library.caltech.edu/records/r0cch-tzd63", note: "Journal of the ACM volume 68, issue 5, article 31, published 12 August 2021, DOI 10.1145/3441309." },
    { title: "Caltech library publication feed for Urmila Mahadev", url: "https://feeds.library.caltech.edu/people/Mahadev-Urmila/combined.html", note: "Seven listed items with venues and FOCS 2018 page ranges, the 2015 paper with de Wolf, and the 2022 certifiable randomness paper." },
    { title: "Interactive Proofs for Quantum Computations (arXiv:1704.04487)", url: "https://arxiv.org/abs/1704.04487", note: "Abstract page: Aharonov, Ben-Or, Eban, Mahadev, submitted 14 April 2017; QPIP definition, 2008 origins, independent BFK08 work, open problems." },
    { title: "Classical Verification and Blind Delegation of Quantum Computations, UC Berkeley EECS technical report UCB/EECS-2018-88", url: "https://www2.eecs.berkeley.edu/Pubs/TechRpts/2018/EECS-2018-88.html", note: "Thesis record: title, advisor Umesh Vazirani, date 12 June 2018." },
    { title: "FOCS 2018 prizes", url: "https://www.irif.fr/~focs2018/prizes", note: "Conference page listing Best Paper and Machtey Award winners, including Mahadev’s verification paper in both." },
    { title: "Graduate Student Solves Quantum Verification Problem, Quanta Magazine, 8 October 2018", url: "https://www.quantamagazine.org/graduate-student-solves-quantum-verification-problem-20181008/", note: "Feature by Erica Klarreich: upbringing in Los Angeles, USC, Berkeley with Vazirani, eight years of graduate study, 2016 secret-state work, 2017 LWE functions, Gottesman’s 2004 question, quotes, limits." },
    { title: "Urmila Mahadev Solves Quantum Verification Problem, Berkeley EECS news", url: "https://eecs.berkeley.edu/news/urmila-mahadev-solves-quantum-verification-problem/", note: "News item dated 8 October 2018: postdoctoral status, FOCS best paper and best student paper, Vidick quote." },
    { title: "Urmila Mahadev Awarded Maryam Mirzakhani New Frontiers Prize, Caltech CMS news", url: "https://www.cms.caltech.edu/news-events/news/urmila-mahadev-awarded-maryam-mirzakhani-new-frontiers-prize-1", note: "Announcement dated 10 September 2020 of the inaugural 2021 prize." },
    { title: "Breakthrough Prize laureate page: Urmila Mahadev", url: "https://breakthroughprize.org/Laureates/3/L3889", note: "2021 Maryam Mirzakhani New Frontiers Prize citation and laureate comments." },
    { title: "Classically verifiable quantum advantage from a computational Bell test, Nature Physics 18, 918–924 (2022)", url: "https://www.nature.com/articles/s41567-022-01643-7", note: "Authors, CHSH-style pass probabilities 0.85 and 0.75, fidelity thresholds, new function families, Rydberg-atom proposal." },
    { title: "Interactive Protocols for Classically-Verifiable Quantum Advantage (arXiv:2112.05156)", url: "https://arxiv.org/abs/2112.05156", note: "Abstract page: posted 9 December 2021; LWE and computational Bell test protocols run on an ion-trap computer, exceeding the asymptotic classical bound." },
  ],
};
