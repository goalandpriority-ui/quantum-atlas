import type { Person } from "../people";

export const person: Person = {
  slug: "stephen-wiesner",
  name: "Stephen Wiesner",
  died: "2021",
  nationality: "Not stated in the sources we opened (studied in the United States, later lived in Israel)",
  field: "Physics: quantum information, quantum cryptography and quantum communication",
  affiliations: ["Brandeis University (undergraduate)", "Columbia University, Department of Physics (graduate student)"],
  era: "foundations",
  shortBio:
    "Physicist whose paper “Conjugate Coding”, written around 1970 and published only in 1983, introduced quantum money and the coding idea behind BB84; later co-discovered superdense coding.",
  whyTheyMatter:
    "Wiesner was the first person to use quantum mechanics as a tool for information security rather than as a nuisance for measurement. As a Columbia physics graduate student he noticed that two incompatible ways of measuring a quantum system could hide information from anyone who measured the wrong way, and he turned that into two inventions: banknotes that physics itself protects from copying, and a channel that delivers one of two messages but never both. His manuscript was rejected and sat unpublished for over a decade, yet through his friend Charles Bennett it became the starting point for BB84 and quantum key distribution. In 1992 he and Bennett added superdense coding, an early and influential example of entanglement used to boost a communication channel.",
  life: [
    { year: "1960s", event: "After undergraduate studies at Brandeis University, where Charles Bennett was a classmate and friend, becomes a graduate student in the physics department at Columbia University." },
    { year: "Late 1960s–early 1970s", event: "On visits to Bennett’s communal house in Boston, while Bennett is doing graduate research at Harvard, explains his ideas for unforgeable quantum banknotes and a two-message quantum channel." },
    { year: "c. 1970", event: "Writes the manuscript “Conjugate Coding” with a Columbia physics department byline and partial support from the US National Science Foundation." },
    { year: "1970s", event: "Submits the paper to a journal that Gilles Brassard identifies as most likely IEEE Transactions on Information Theory. It is rejected and stays unpublished for well over a decade." },
    { year: "Early 1970s", event: "Leaves physics research abruptly and joins the counterculture in California, according to Quanta Magazine." },
    { year: "1979", event: "In late October, during the 20th FOCS conference in San Juan, Puerto Rico, Bennett describes Wiesner’s ideas to Gilles Brassard. The conversation starts the Bennett–Brassard collaboration." },
    { year: "1982", event: "Co-authors “Quantum cryptography, or Unforgeable subway tokens” with Bennett, Brassard and S. Breidbart, presented at Crypto ’82." },
    { year: "1983", event: "“Conjugate Coding” finally appears in SIGACT News, volume 15, issue 1, pages 78–88." },
    { year: "1984", event: "Bennett and Brassard publish BB84 in Bangalore, India, citing Wiesner’s manuscript as the first description of quantum coding." },
    { year: "1992", event: "With Bennett, publishes the superdense coding paper in Physical Review Letters 69, 2881 (received 16 June, published 16 November), giving a private address in Brookline, Massachusetts." },
    { year: "1996", event: "On 26 March posts a single-author arXiv paper arguing that quantum computers could solve quantum many-body problems that are impractical on classical machines. In June an Innsbruck group publishes an experimental demonstration of dense coding." },
    { year: "2010", event: "Farhi, Gosset, Hassidim, Lutomirski and Shor propose public-key quantum money from knots, and Lutomirski publishes an online attack on Wiesner’s original scheme." },
    { year: "2012", event: "Aaronson and Christiano propose quantum money from hidden subspaces and a repaired private-key version of Wiesner’s scheme. Molina, Vidick and Watrous prove that the best counterfeiting attack on his scheme succeeds with probability (3/4)^n." },
    { year: "2017", event: "Bozzio and colleagues report an experimental quantum money protocol with classical verification, describing Wiesner’s scheme as often regarded as the first quantum information application." },
    { year: "2021", event: "Dies. In later life, according to Quanta Magazine, he had embraced religion, moved to Israel and worked in construction." },
    { year: "2026", event: "On 18 March Bennett and Brassard are named recipients of the 2025 ACM A.M. Turing Award. Coverage by Quanta Magazine and Columbia University credits Wiesner’s quantum money as the seed of their work." },
  ],
  story: [
    {
      heading: "Brandeis, Columbia and a friendship with Charles Bennett",
      paras: [
        "Very little about Stephen Wiesner’s life is documented in sources we could open, and this profile sticks to what they state. Gilles Brassard, in a 2006 essay on the history of quantum cryptography, records that Wiesner and Charles Bennett were undergraduates together at Brandeis University near Boston and moved in the same circle of friends. After Brandeis the two went to different graduate schools: Bennett to Harvard, Wiesner to Columbia University in New York. Columbia’s own quantum initiative describes him as a graduate student in its physics department in the 1960s.",
        "The friendship survived the move. Brassard writes that the two kept in touch and that Wiesner often came to stay at Bennett’s communal house in Boston. Quanta Magazine, reporting in 2026, uses Bennett’s own description of the place as a communal hippie house and places Bennett there in the late 1960s while he was doing graduate research at Harvard. It was on one of these visits, in the late 1960s or early 1970s, that Wiesner explained the ideas that would later make his name. Brassard adds a footnote that Bennett’s memory of the exact timing has faded, which is why sources give a range rather than a date.",
        "The manuscript that came out of this work carries the byline “Department of Physics, Columbia University, New York” and acknowledges partial support from the National Science Foundation. Bennett and Brassard, citing it in 1984, date it to about 1970. Quanta describes him as having devised the first quantum money scheme in 1970. None of the sources we opened says what his doctoral research was, whether he completed a doctorate, or who supervised him, so we leave those questions open.",
      ],
    },
    {
      heading: "A rejected manuscript and a life outside physics",
      paras: [
        "Wiesner sent “Conjugate Coding” to a journal that Brassard believes was IEEE Transactions on Information Theory. It was rejected. Brassard offers what he calls an educated guess about why: the editors and referees, trained in information theory, probably found it hard to follow, because it was written in the technical language of physicists. Its central objects were Hilbert space bases and the uncertainty principle, not the channels and codes that readers of an information theory journal expected. Information theory in 1970 treated a channel as something that adds classical noise to classical symbols. A paper claiming that the physics of the carrier could make some messages unreadable in principle did not fit any existing category.",
        "The rejection had a long tail. Quanta reports that the paper stayed unpublished for nearly fifteen years. It finally appeared in 1983 in SIGACT News, the newsletter of the ACM’s special interest group on algorithms and computation theory, in volume 15, issue 1, on pages 78 to 88. Brassard explains that publication was prompted by the 1982 Crypto paper he wrote with Bennett and others, which drew attention to Wiesner’s unpublished ideas and created demand for the original.",
        "By then Wiesner had left research. Quanta states that in the early 1970s he abruptly abandoned physics research and joined the California counterculture, and that he later embraced religion, moved to Israel and became a construction worker. It reports that he died in 2021. We found no institutional obituary that we could open, so we do not give a birth year, a birthplace or the circumstances of his death.",
      ],
    },
    {
      heading: "What “conjugate” means: two incompatible questions",
      paras: [
        "The word in Wiesner’s title comes from the physics of position and momentum, which textbooks call conjugate variables. His paper makes the analogy directly: if you know a particle’s momentum exactly, you know nothing about its position. Wiesner noticed that the same structure exists in the smallest possible quantum system, one with only two distinguishable states, which today we call a qubit.",
        "A measurement on a qubit always picks a basis: a pair of perfectly distinguishable states that the measurement can tell apart. For a photon’s polarisation, one choice is horizontal versus vertical, which we can label 0 and 1. Another is diagonal at plus 45 degrees versus minus 45 degrees. A third, which Wiesner used in his first example, is right circular versus left circular. Wiesner defined two bases as conjugate when every state of one basis overlaps every state of the other by the same amount. For a two-level system that overlap, written as a squared inner product, is exactly 1/2. In general, for a system with N levels it is 1/N. Today the same idea is usually called mutually unbiased bases.",
        "The practical meaning is simple. If a photon is prepared in a state of one basis and you measure in that same basis, you get the right answer every time. If you measure in a conjugate basis, you get each outcome with probability one half, a fair coin, whatever was encoded. Worse, the measurement changes the photon: afterwards it sits in a state of the basis you used, and the original information is gone. You cannot first measure one way and then the other to learn both answers.",
        "Wiesner points out that a two-level system allows three mutually conjugate bases, and the three polarisation pairs above are an example. Each of his schemes hides information in a basis the reader does not know, so that anyone who measures in the wrong one gets noise and leaves a trace.",
      ],
      table: {
        caption: "Probability of reading the encoded bit correctly for one photon, by preparation and measurement basis (two-level system, squared overlaps of 1 or 1/2)",
        head: ["Prepared in", "Measured in linear (H/V)", "Measured in diagonal (±45°)", "Measured in circular (R/L)"],
        rows: [
          ["Linear (H or V)", "1", "1/2", "1/2"],
          ["Diagonal (+45° or −45°)", "1/2", "1", "1/2"],
          ["Circular (R or L)", "1/2", "1/2", "1"],
        ],
      },
    },
    {
      heading: "Conjugate coding as a channel: two messages, only one readable",
      paras: [
        "Wiesner’s first example is a communication channel. He imagines a light pipe that carries polarised light, with the same speed and loss for every polarisation, so that the pipe itself does not favour any basis. The sender has two messages. Bits of the first are written as vertical or horizontal polarisation, bits of the second as right or left circular polarisation. Each burst of light is chosen at random to carry a digit of one message or the other, and the bursts are kept so faint that usually only a single photon is detected.",
        "The receiver has to set its apparatus to sort photons in one basis. Set to linear, it reads the first message’s bursts correctly. On bursts that carried the second message, its output is equally likely to be 0 or 1, and the paper stresses that a receiver tuned to the first message learns nothing at all about the second. Wiesner notes that the resulting errors in the chosen message can be removed with ordinary error-correcting codes, but he adds a warning: too much redundancy would let a receiver recover both messages, defeating the point. A third message can be added in the diagonal basis, but going beyond three is not straightforward in his words.",
        "He was also honest about the limits. Complicated joint measurements on many photons could, in principle, recover both messages, so the scheme rested on the technology of the day rather than on physics alone. His summary line is often quoted: the system works in practice but not in principle. Brassard notes that the paper itself sets out how to attack the channel, while hoping such an attack would be too complex to carry out.",
        "This is the first appearance of a pattern that runs through quantum cryptography: randomly chosen conjugate bases, a reader who must commit to one, and noise that reveals the wrong choice. BB84 uses the same two bases in the same way, but for a different purpose: the noise reveals an eavesdropper instead of protecting one message from the receiver. Brassard also points out that the channel is an early form of what cryptographers now call one-out-of-two oblivious transfer, in which a receiver learns exactly one of two secrets of its choosing and nothing about the other. In his account Wiesner had the idea about ten years before Michael Rabin independently introduced oblivious transfer, and Wiesner’s channel can implement Rabin’s version.",
      ],
      worked: {
        title: "Worked example: what a receiver gets from 1,000 single-photon bursts",
        steps: [
          "Set-up: the sender has message A (written in linear polarisation) and message B (written in circular polarisation). For each of 1,000 bursts a fair coin decides which message the burst carries, so about 500 bursts carry A and about 500 carry B.",
          "The receiver chooses to read A and sets its polariser to the linear basis. On the roughly 500 A-bursts the basis matches, so every bit comes out right (probability 1 from the table above).",
          "On the roughly 500 B-bursts the basis is conjugate. Each outcome is 0 or 1 with probability 1/2 whatever B’s bit was. About 250 outputs will happen to agree with B and about 250 will not, but because the outcome does not depend on B at all, these 500 numbers carry zero information about message B.",
          "Error rate if the receiver tried to use those outputs as message B: 50 per cent, exactly the same as guessing with a coin. That is the 50 per cent error of measuring in the wrong basis.",
          "If the receiver had instead chosen circular, the roles swap: about 500 correct B bits and 500 coin flips for A. Either way it ends up with one message and no knowledge of the other, and the photons it measured can no longer be re-read the other way.",
        ],
      },
    },
    {
      heading: "Quantum money: how a Wiesner banknote works",
      paras: [
        "The second example in “Conjugate Coding” is the one that made Wiesner famous. Each banknote holds a row of isolated two-state quantum systems. Wiesner suggests spin-1/2 nuclei, and for definiteness he gives the note twenty of them. Each system is prepared in one of four states: two from one basis, which we can call 0 and 1, and two from a conjugate basis, the equal superpositions (0 + 1)/√2 and (0 − 1)/√2. In modern notation these are the four BB84 states, often written |0⟩, |1⟩, |+⟩ and |−⟩.",
        "The mint generates two random binary strings for each note. One string picks the basis for each position, the other picks the bit value. The note also carries an ordinary printed serial number, and the mint keeps a record linking that serial number to the two secret strings, perhaps with copies at branch banks. When a note comes back, the mint looks up the strings and measures each system in its correct basis. A genuine note passes every check with certainty, because each system is measured in the basis it was prepared in.",
        "A counterfeiter holding a genuine note does not know the bases. To copy the note, they must learn each state, and here the table of conjugate bases bites. Measuring a system in the wrong basis gives a random result and moves the system into the wrong kind of state. Wiesner argued further that if a perfect copy of one note could be made, copies of copies could also be made, and with unlimited copies anyone could measure many identical systems and work out the hidden strings. Since quantum mechanics does not let a single unknown state be pinned down from one copy, the starting assumption must be false. This argument contains, in an applied form, the content of what is now called the no-cloning theorem.",
        "Wiesner was candid about engineering. He noted that phase coherence in two-state systems then lasted about a second, far too short for a banknote, and hoped advances in cryogenics would help.",
      ],
    },
    {
      heading: "Counting a counterfeiter’s chances",
      paras: [
        "Wiesner’s paper gives a clean estimate of how badly a counterfeiter does with the most obvious attack, which is to measure each system in a guessed basis and then prepare a fresh system in whatever state the measurement returned. For each position, the guess is right half the time, and then the copy is perfect. The other half of the time the guess is wrong, the result is random, and the mint’s check of the forged system fails with probability one half. The chance that a single position is caught is therefore one half times one half, a quarter, and the chance it passes is three quarters.",
        "Because the bases and values are chosen independently for every position, the passing probabilities multiply. For Wiesner’s twenty-system note the forgery passes with probability (3/4)^20, about 0.0032, or roughly one chance in 315. That is not bank-grade security, but the number falls exponentially as the note gets longer. Quanta’s summary that a note with a few dozen particles would almost always expose a forger is the same calculation.",
        "Can a cleverer attack do better than measure and resend? In 2012 Abel Molina, Thomas Vidick and John Watrous answered it using semidefinite programming. They showed that the best possible attack, using any quantum operation whatsoever, that turns one genuine n-qubit note into two notes that both pass verification succeeds with probability exactly (3/4)^n. The simple attack Wiesner analysed is, in this sense, already as good as it gets per qubit. The same paper studied a variant in which verification needs only classical messages with the bank and found a weaker optimal factor of 3/4 + √2/8, about 0.927 per qubit, so such notes need to be much longer for the same security.",
        "The table below compares three cases: a forger who prepares random BB84 states without even looking at the note (which passes with probability 1/2 per position, since a random state matches one quarter of the time and is conjugate half of the time), the measure-and-resend or optimal attack at 3/4, and the classical-verification variant at about 0.927.",
      ],
      table: {
        caption: "Probability that a forged note passes the bank’s check, for n qubits (computed from the per-qubit factors; 3/4 and 3/4 + √2/8 from Molina, Vidick and Watrous, 2012)",
        head: ["Qubits n", "Blind random guess (1/2)^n", "Measure-and-resend or optimal copy (3/4)^n", "Classical-verification variant (0.927)^n"],
        rows: [
          ["10", "0.00098", "0.0563", "0.467"],
          ["20", "9.5 × 10^-7", "0.00317", "0.219"],
          ["50", "8.9 × 10^-16", "5.7 × 10^-7", "0.0223"],
          ["100", "7.9 × 10^-31", "3.2 × 10^-13", "0.00050"],
        ],
      },
      worked: {
        title: "Worked example: measure-and-resend against a Wiesner note",
        steps: [
          "Take one position whose secret state is |+⟩ (diagonal basis, bit 0). The forger does not know this.",
          "Case 1, probability 1/2: the forger guesses the diagonal basis, measures, gets + with certainty, and prepares a new |+⟩. The bank’s diagonal measurement passes with probability 1.",
          "Case 2, probability 1/2: the forger guesses the standard basis, gets 0 or 1 at random, and prepares |0⟩ or |1⟩. The bank measures in the diagonal basis and gets + with probability 1/2.",
          "Pass probability for this position: (1/2 × 1) + (1/2 × 1/2) = 3/4. By symmetry the same holds for any of the four states.",
          "For a note of n independent positions: pass probability = (3/4)^n. For n = 10 this is 0.0563; for n = 20, 0.00317; for n = 50, 5.7 × 10^-7; for n = 100, 3.2 × 10^-13.",
          "How long must a note be for a one-in-a-million forgery rate? Solve (3/4)^n ≤ 10^-6: n ≥ ln(10^-6)/ln(0.75) ≈ 48.0, so 49 qubits. For one in a billion, n ≥ 72.0, so 73 qubits.",
        ],
      },
    },
    {
      heading: "Holes in the original scheme",
      paras: [
        "Wiesner’s scheme is called information-theoretically secure, meaning its protection does not depend on any problem being hard to compute. That claim holds for the setting he described: a forger gets one note and tries to produce two. Later researchers found that the claim depends on how the bank behaves when notes are checked.",
        "In 2010 Andrew Lutomirski posted a short paper showing that if the bank will validate forged or altered bills and give valid ones back, Wiesner’s scheme can be broken in time that grows only linearly with the number of qubits. Each verification answer, pass or fail, leaks a little information about the hidden states, so an attacker who can submit modified notes many times can use the bank as an oracle and learn the secret one position at a time. Linear cost replaces the exponential protection in the table; the paper gives the exact procedure.",
        "Scott Aaronson and Paul Christiano returned to this in 2012. Alongside a new public-key scheme, they described a private-key scheme in Wiesner’s setting that, in their words from the abstract, fixes a major security hole in his original design, allowing unlimited verifications while staying unconditionally secure even against adaptive interaction with the bank. Their verification, like Wiesner’s, uses just two kinds of test, one in the standard basis and one in the Hadamard (diagonal) basis.",
        "A second limitation is practical rather than cryptographic. Only the mint can check a Wiesner note, because only the mint knows the secret strings. Every shop would have to send every note back to the bank, which defeats much of the purpose of cash. That restriction drove the search for public-key quantum money, where anyone can verify a note but nobody except the mint can make one.",
      ],
    },
    {
      heading: "The beach in San Juan, subway tokens and BB84",
      paras: [
        "The idea survived because Bennett kept it. In late October 1979, during the 20th Symposium on Foundations of Computer Science (FOCS) in San Juan, Puerto Rico, Bennett walked up to Gilles Brassard, then a young computer scientist, on the beach and told him about Wiesner’s banknotes. Brassard calls it probably the most bizarre and certainly the most magical moment of his professional life. His essay does not say that Wiesner was there.",
        "The first fruit of the Bennett–Brassard collaboration was a paper presented at Crypto ’82 with the playful title “Quantum cryptography, or Unforgeable subway tokens”. Its authors were Bennett, Brassard, S. Breidbart and Wiesner. The idea, as the title suggests, was a quantum token for a transit system that could not be duplicated. The Crypto ’82 work, in Brassard’s account, is also what prompted the publication of Wiesner’s own paper in SIGACT News the following year.",
        "Wiesner’s banknotes had a fatal practical flaw that Bennett and Brassard turned into a virtue. A banknote has to store its qubits for a long time, which was impossible. A message sent down an optical fibre or through the air does not: the photons are created, flown and measured within a fraction of a second. If Wiesner’s randomly chosen conjugate bases are used on photons in flight, then any eavesdropper who measures them disturbs them, and the disturbance can be detected afterwards by comparing a sample of the results.",
        "That is BB84, published by Bennett and Brassard in December 1984 in the proceedings of a conference on computers, systems and signal processing held in Bangalore, India, and reprinted in Theoretical Computer Science in 2014 for its thirtieth anniversary. The paper opens by stating that quantum coding was first described in Wiesner’s manuscript, along with two applications: money that cannot in principle be counterfeited, and multiplexing two or three messages so that reading one destroys the others. Its bases are Wiesner’s rectilinear and diagonal ones, and it uses his word “conjugate” for them. In 2026 Bennett and Brassard were named recipients of the 2025 ACM A.M. Turing Award; Columbia’s announcement notes that Wiesner, a Columbia physics graduate student in the 1960s, laid the groundwork for their protocol.",
      ],
    },
    {
      heading: "From banknote to key: what BB84 kept and what it changed",
      paras: [
        "It is worth seeing exactly how much of BB84 is already in “Conjugate Coding”, and what is new. Kept: the four states drawn from two conjugate bases, the random choice of basis per particle, the fact that measuring in the wrong basis gives a coin flip and destroys the original state, and the probability arguments built on those facts. The 3/4 pass rate per qubit for a measure-and-resend forger is the same arithmetic as the 25 per cent error rate that an intercept-and-resend eavesdropper introduces in BB84 on the positions where sender and receiver used the same basis.",
        "Changed: the purpose. Wiesner’s states protect a fixed secret that the bank already knows. BB84 creates a new shared secret between two parties who start with nothing in common except an authenticated classical channel. The receiver in BB84 does not know the bases in advance; it picks them at random, and the two parties afterwards announce publicly which bases they used, keeping only the positions that match. That step of public basis comparison, called sifting, is absent from Wiesner’s paper because his bank never needs it.",
      ],
      table: {
        caption: "Wiesner’s quantum money compared with BB84 key distribution (from the two original papers as summarised above)",
        head: ["Feature", "Wiesner money (c. 1970, published 1983)", "BB84 (1984)"],
        rows: [
          ["States used", "Four: two bases of two states each", "Same four states"],
          ["Who knows the bases", "The mint, in advance", "Nobody in advance; compared publicly afterwards"],
          ["Goal", "Stop copying of a stored token", "Create a fresh shared secret key"],
          ["How long qubits must survive", "Life of the banknote", "Flight time of a photon"],
          ["Disturbance from wrong basis", "Forgery fails a check with probability 1/4 per qubit", "Eavesdropper causes errors that the parties can estimate"],
        ],
      },
    },
    {
      heading: "Superdense coding with Bennett, 1992",
      paras: [
        "Wiesner returned to physics publishing two decades after “Conjugate Coding”. On 16 June 1992 Physical Review Letters received a paper by Bennett, at IBM’s Thomas J. Watson Research Center, and Stephen J. Wiesner, who gave a private address in Brookline, Massachusetts. It was published on 16 November 1992 as volume 69, page 2881, under the title “Communication via one- and two-particle operators on Einstein-Podolsky-Rosen states”. The idea it introduced is now called superdense coding or dense coding.",
        "The paper begins from a known fact: nothing done to one particle of an entangled Einstein–Podolsky–Rosen (EPR) pair changes the statistics of measurements on the other particle alone. That is why entanglement cannot send signals faster than light. Bennett and Wiesner asked what one-particle operations can do to the joint state, and found that they can move it to any of four mutually orthogonal entangled states. Since orthogonal states can be told apart perfectly by a joint measurement, the choice among four operations is two bits of information, carried by one spin-1/2 particle travelling one way.",
        "In the protocol as the abstract describes it, Alice prepares an EPR pair and sends one particle to Bob ahead of time. Later Bob applies one of four unitary operations to his particle and sends it back. Alice measures the two particles together and finds out with certainty which operation Bob used. Many textbooks swap the names so that Alice encodes, but the physics is the same.",
        "Nothing is free. Without shared entanglement, a single qubit can carry at most one classical bit, a limit known as the Holevo bound. Superdense coding does not break that limit; it uses two qubits in total, one of which was delivered in advance. What it shows is that entanglement shared beforehand acts as a resource that can be spent to double the capacity of a later quantum transmission. Quantum teleportation runs the trade the other way, spending one shared entangled pair and two classical bits to move one unknown qubit state; the two protocols are mirror images.",
      ],
      worked: {
        title: "Worked example: sending two classical bits through one qubit",
        steps: [
          "Shared resource: the two parties hold the Bell state Φ+ = (|00⟩ + |11⟩)/√2. The first qubit stays with the receiver; the second is with the sender.",
          "Encoding rule for the sender, acting only on its own qubit: bits 00 → do nothing (I); 01 → bit flip X; 10 → phase flip Z; 11 → X then Z.",
          "Bits 01: X turns |00⟩ + |11⟩ into |01⟩ + |10⟩, giving Ψ+ = (|01⟩ + |10⟩)/√2.",
          "Bits 10: Z leaves |00⟩ alone and flips the sign of |11⟩, giving Φ− = (|00⟩ − |11⟩)/√2.",
          "Bits 11: X gives |01⟩ + |10⟩, then Z flips the sign of the term whose second qubit is 1, giving |10⟩ − |01⟩, which is Ψ− = (|01⟩ − |10⟩)/√2 up to an overall minus sign that no measurement can see.",
          "The sender transmits its single qubit. The receiver now holds both qubits in one of four orthogonal Bell states.",
          "Decoding: apply CNOT with the first qubit as control, then a Hadamard on the first qubit, then measure both in the standard basis.",
          "Check Φ+: CNOT gives (|00⟩ + |10⟩)/√2 = |+⟩|0⟩; Hadamard gives |0⟩|0⟩; result 00. Ψ+: CNOT gives |+⟩|1⟩, result 01. Φ−: CNOT gives |−⟩|0⟩, result 10. Ψ−: CNOT gives |−⟩|1⟩, result 11.",
          "Every outcome is certain, so two bits arrive with one qubit sent at encoding time, at the cost of one Bell pair prepared in advance.",
        ],
      },
      table: {
        caption: "Superdense coding lookup table, starting from Φ+ (derived above)",
        head: ["Bits to send", "Operation on sender’s qubit", "Resulting Bell state", "Receiver’s outcome after CNOT and H"],
        rows: [
          ["00", "I", "Φ+ = (|00⟩ + |11⟩)/√2", "00"],
          ["01", "X", "Ψ+ = (|01⟩ + |10⟩)/√2", "01"],
          ["10", "Z", "Φ− = (|00⟩ − |11⟩)/√2", "10"],
          ["11", "X then Z", "Ψ− = (|01⟩ − |10⟩)/√2 (up to sign)", "11"],
        ],
      },
    },
    {
      heading: "Dense coding in the laboratory and a 1996 note on simulation",
      paras: [
        "The first experiment came from Anton Zeilinger’s group in Innsbruck. Klaus Mattle, Harald Weinfurter, Paul Kwiat and Zeilinger submitted their paper to Physical Review Letters on 22 November 1995, and it appeared on 17 June 1996 in volume 76, page 4656. They transmitted one of three distinguishable messages by manipulating only one of two entangled particles. Three messages is log₂3, about 1.58 bits, more than the single bit a lone two-state particle can carry.",
        "Why three and not four? In the ideal protocol the receiver must tell all four Bell states apart, and a joint measurement that does this perfectly is hard to build; a measurement that separates only three outcomes still beats one bit. The abstract demonstrates the gain concretely: they sent ASCII text using five three-valued symbols per character instead of eight bits. Five trits give 3^5 = 243 combinations, enough for the 128 characters of seven-bit ASCII. The 1996 result showed, four years after the theory paper, that Bennett and Wiesner’s idea worked with real particles.",
        "Wiesner also left a short single-author contribution from this period. On 26 March 1996 he posted to arXiv a paper titled “Simulations of Many-Body Quantum Systems by a Quantum Computer”. Its abstract makes the case that quantum computers could solve quantum many-body problems that are impractical to solve on classical computers. This was one of several papers in the mid-1990s that took Richard Feynman’s early-1980s question about simulating physics and asked how it might be made concrete for systems of many interacting particles, a direction that is now one of the most commonly cited motivations for building quantum computers. The abstract we opened is brief, so we do not attempt to summarise the paper’s methods.",
      ],
    },
    {
      heading: "Public-key quantum money and where the field stands",
      paras: [
        "Wiesner’s money needs the bank to check every note. The goal that drove research from the late 2000s onwards was public-key quantum money: anyone with a quantum device can verify a note, but only the mint can make one. Such schemes cannot be unconditionally secure in the same way as Wiesner’s, because a public verifier gives the forger unlimited checks. They rest instead on computational assumptions.",
        "In April 2010 Edward Farhi, David Gosset, Avinatan Hassidim, Andrew Lutomirski and Peter Shor proposed quantum money from knots: a note is a superposition of diagrams of oriented links that share the same Alexander polynomial, an invariant from knot theory, and the authors expected it to resist computationally bounded attackers. In March 2012 Scott Aaronson and Paul Christiano proposed quantum money from hidden subspaces, which they described as the first public-key scheme whose security rests on a classical hardness assumption that has nothing to do with quantum money. They hide a secret subspace in the zero sets of random multivariate polynomials and proved security in an idealised black-box version. Their abstract opens by recalling Wiesner’s claim, forty years earlier, that physics could make money impossible to counterfeit.",
        "Experiments have targeted the private-key setting, which is closer to Wiesner’s original. In 2017 Mathieu Bozzio, Eleni Diamanti, Iordanis Kerenidis and colleagues posted results from a quantum money protocol with classical verification that met the condition for unforgeability. They encoded information in the polarisation of weak coherent light pulses, worked out secure operating regimes that allow for real-world imperfections, and chose conditions compatible with current quantum memories. Their abstract calls Wiesner’s scheme often regarded as the first quantum information application.",
        "As of December 2026, no quantum banknote is in circulation, and long-lived storage of qubits outside a laboratory remains the main obstacle. Quantum key distribution, the descendant of Wiesner’s conjugate coding, is the branch of his idea that left the laboratory first, because it needs qubits to survive only in flight. When Bennett and Brassard were named for the 2025 Turing Award in March 2026, both Quanta Magazine and Columbia University traced the story back to Wiesner’s banknotes.",
      ],
    },
  ],
  keyContributions: [
    {
      title: "Conjugate coding",
      year: "c. 1970 (published 1983)",
      description:
        "Showed that information written in randomly chosen conjugate bases of a quantum system can be read only by someone who measures in the right basis, while anyone else gets random results and disturbs the state. The manuscript defined conjugate bases as those whose states all overlap by 1/N, noted that two-level systems allow three mutually conjugate bases, and used these facts to design codes whose security comes from the uncertainty principle rather than from computational difficulty.",
    },
    {
      title: "Quantum money",
      year: "c. 1970 (published 1983)",
      description:
        "Proposed banknotes holding isolated two-state systems, twenty in his example, each prepared in one of four states from two conjugate bases according to secret strings kept by the mint against a printed serial number. A forger who measures and re-prepares each system passes the mint’s check with probability 3/4 per system, (3/4)^20 or about 0.0032 for his note. In 2012 Molina, Vidick and Watrous proved that no attack does better per qubit.",
    },
    {
      title: "Two-message quantum multiplexing",
      year: "c. 1970 (published 1983)",
      description:
        "Described a light channel carrying two messages, one in linear and one in circular polarisation, with bursts faint enough that usually one photon is detected. A receiver can extract either message but not both, because measuring one basis destroys the other. Wiesner noted a third message could use diagonal polarisation and admitted joint measurements could in principle defeat it. Brassard later identified it as an early form of one-out-of-two oblivious transfer.",
    },
    {
      title: "Unforgeable subway tokens (with Bennett, Brassard and Breidbart)",
      year: "1982",
      description:
        "Co-authored the Crypto ’82 paper “Quantum cryptography, or Unforgeable subway tokens”, the first paper of the Bennett–Brassard collaboration, which applied the logic of quantum money to transit tokens. According to Brassard, this paper is what prompted the belated publication of “Conjugate Coding” in SIGACT News in 1983, and it set up the step from stored quantum tokens to photons in flight that became BB84 two years later.",
    },
    {
      title: "Superdense coding (with Charles Bennett)",
      year: "1992",
      description:
        "Showed that local operations on one particle of an EPR pair can move the pair into any of four orthogonal entangled states, so a single spin-1/2 particle sent one way can carry two classical bits when the parties already share entanglement. Published in Physical Review Letters 69, 2881, it was an early demonstration in theory that pre-shared entanglement is a resource for boosting communication. Innsbruck physicists demonstrated a three-message version in 1996.",
    },
  ],
  publications: [
    { title: "Conjugate coding", year: "1983 (written c. 1970)", venue: "SIGACT News 15(1), 78–88", url: "https://mitqcrypto.github.io/wiesner.pdf" },
    { title: "Quantum cryptography, or Unforgeable subway tokens (with C. H. Bennett, G. Brassard and S. Breidbart)", year: "1982", venue: "Advances in Cryptology: Proceedings of Crypto ’82" },
    { title: "Communication via one- and two-particle operators on Einstein-Podolsky-Rosen states (with C. H. Bennett)", year: "1992", venue: "Physical Review Letters 69, 2881", url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.69.2881" },
    { title: "Simulations of many-body quantum systems by a quantum computer", year: "1996", venue: "arXiv:quant-ph/9603028", url: "https://arxiv.org/abs/quant-ph/9603028" },
  ],
  legacy: [
    "Every quantum key distribution system descends from the four states and two conjugate bases that Wiesner wrote down around 1970. BB84 names his manuscript as the first description of quantum coding, uses his bases and his vocabulary, and turned his stored banknote into a photon in flight. Bennett and Brassard’s 2025 Turing Award was, in the accounts published by Quanta and Columbia, also a recognition of the idea they inherited from him.",
    "Quantum money became a research area of its own, with a clear line from Wiesner’s private-key scheme to the public-key proposals of Farhi and co-authors in 2010 and Aaronson and Christiano in 2012, to proofs of optimal attacks by Molina, Vidick and Watrous, to laboratory demonstrations such as Bozzio and colleagues’ 2017 classical-verification protocol. The attack by Lutomirski and the repair by Aaronson and Christiano show the field doing what cryptography always does: probing an original scheme until its assumptions are clear.",
    "His argument that a copier of quantum money would lead to copies of copies, and so to full knowledge of the hidden state, contained in applied form the idea now known as the no-cloning theorem. The insight that the inability to copy is not just a limitation but a resource for security is the conceptual core of quantum cryptography.",
    "Superdense coding, with Bennett, was one of the first clear examples of entanglement used as a communication resource. Together with teleportation it set up the accounting of qubits, classical bits and shared entangled pairs that runs through quantum information theory, and it was demonstrated experimentally within four years.",
  ],
  misconceptions: [
    {
      myth: "Wiesner invented quantum key distribution.",
      fact: "Quantum key distribution was introduced by Charles Bennett and Gilles Brassard in BB84. Wiesner’s manuscript provided the coding idea, the four states and the conjugate bases, and applied them to money and to a two-message channel. Creating a fresh shared key between two strangers, with public comparison of bases afterwards, is the step Bennett and Brassard added.",
    },
    {
      myth: "Since “Conjugate Coding” was published in 1983, the idea came after early quantum cryptography papers.",
      fact: "The manuscript dates from about 1970 and was rejected by a journal, most likely IEEE Transactions on Information Theory. It appeared in SIGACT News in 1983 only after the Bennett–Brassard Crypto ’82 paper drew attention to it. BB84 explicitly cites it as a manuscript from around 1970.",
    },
    {
      myth: "A counterfeiter who guesses bases at random fails half the time on each qubit.",
      fact: "With measure and resend, a single position passes the bank’s check with probability 3/4, not 1/2, because a wrong basis guess still lands on the right state half the time. Wiesner’s paper uses 3/4 per position, and Molina, Vidick and Watrous showed in 2012 that (3/4)^n is the best any attack can do for producing two passing notes.",
    },
    {
      myth: "Wiesner’s original quantum money is unconditionally secure no matter how the bank operates.",
      fact: "Its security holds when the forger gets one note and makes a copy. Lutomirski showed in 2010 that if the bank validates submitted notes and returns them, an attacker can use the bank’s answers to break the scheme with effort that grows only linearly in the number of qubits. Aaronson and Christiano gave a repaired private-key scheme in 2012.",
    },
  ],
  faq: [
    {
      q: "Who was Stephen Wiesner?",
      a: "Stephen Wiesner was a physicist who, as a graduate student in Columbia University’s physics department, wrote the manuscript “Conjugate Coding” around 1970. It introduced quantum money and a two-message quantum channel and supplied the coding idea later used in BB84. He studied at Brandeis University as an undergraduate alongside Charles Bennett. According to Quanta Magazine he left physics research in the early 1970s, later moved to Israel and worked in construction, and died in 2021. In 1992 he co-authored the superdense coding paper with Bennett.",
    },
    {
      q: "What is conjugate coding?",
      a: "Conjugate coding writes information into quantum states chosen from two or more conjugate bases, sets of states where every state of one basis overlaps every state of another equally. For a qubit, horizontal and vertical polarisation form one basis and the two diagonals form another. Someone measuring in the right basis reads the bit perfectly; someone measuring in a conjugate basis gets a random answer and destroys the original state. Wiesner used this to protect banknotes and to build a channel where only one of two messages can be read.",
    },
    {
      q: "How does Wiesner’s quantum money work?",
      a: "Each note holds a row of two-state quantum systems, twenty in Wiesner’s example. The mint prepares each one in one of four states, chosen by two secret random strings that pick the basis and the bit. The note carries a printed serial number, and the mint keeps the secret strings on record. To verify, the mint measures each system in its correct basis; a genuine note always passes. A forger who does not know the bases disturbs the states when trying to read them and is caught with high probability.",
    },
    {
      q: "Why was “Conjugate Coding” not published until 1983?",
      a: "Wiesner submitted it to a journal that Gilles Brassard believes was IEEE Transactions on Information Theory, and it was rejected. Brassard’s guess is that the referees found it hard to understand because it was written in the language of physicists. Wiesner then left research. The paper reached print in SIGACT News in 1983, after Bennett and Brassard’s Crypto ’82 paper on unforgeable subway tokens, co-authored with Wiesner and Breidbart, created interest in the original.",
    },
    {
      q: "How is Wiesner connected to BB84?",
      a: "Wiesner told his friend Charles Bennett about his ideas in the late 1960s or early 1970s. In October 1979 Bennett passed them on to Gilles Brassard at a conference in Puerto Rico. Their collaboration produced the 1982 subway tokens paper, with Wiesner as co-author, and then BB84 in 1984. BB84 uses Wiesner’s four states and two conjugate bases, credits his manuscript as the first description of quantum coding, and replaces his long-stored banknote with photons in flight.",
    },
    {
      q: "What is superdense coding?",
      a: "Superdense coding, introduced by Bennett and Wiesner in 1992, lets one party send two classical bits by transmitting a single qubit, provided the two parties already share an entangled pair. The sender applies one of four operations (do nothing, bit flip, phase flip, or both) to its half of the pair, turning the joint state into one of four orthogonal Bell states. The receiver then measures both qubits together and identifies which operation was used, recovering both bits with certainty.",
    },
  ],
  famousQuote: {
    text: "The system therefore works in practice but not in principle.",
    source: "Stephen Wiesner, “Conjugate Coding” (written c. 1970, published in SIGACT News in 1983), on his two-message polarisation channel",
  },
  related: [
    { label: "Quantum money", href: "/dictionary/quantum-money" },
    { label: "BB84 protocol", href: "/algorithms/bb84-protocol" },
    { label: "BB84 quantum key lab", href: "/bb84-quantum-key-lab" },
    { label: "Quantum cryptography lesson", href: "/learn/quantum-cryptography-lesson" },
    { label: "The no-cloning theorem", href: "/learn/no-cloning-theorem" },
    { label: "Measurement in other bases", href: "/learn/measurement-in-other-bases" },
    { label: "Change of basis", href: "/learn/change-of-basis" },
    { label: "Bell state", href: "/dictionary/bell-state" },
    { label: "Uncertainty principle", href: "/dictionary/uncertainty-principle" },
    { label: "Quantum key distribution", href: "/dictionary/quantum-key-distribution" },
  ],
  relatedPeople: ["charles-bennett", "gilles-brassard", "scott-aaronson", "anton-zeilinger", "william-wootters", "richard-feynman"],
  reviewed: "December 2026",
  sources: [
    {
      title: "Stephen Wiesner, “Conjugate Coding” (copy of the paper hosted for an MIT quantum cryptography course)",
      url: "https://mitqcrypto.github.io/wiesner.pdf",
      note: "Read the paper itself: Columbia physics byline and NSF support, the definition of conjugate bases, the two-message polarisation channel and its limits, the twenty-system banknote, the 3/4 per-digit pass rate, and the one-second coherence remark.",
    },
    {
      title: "Gilles Brassard, “Brief History of Quantum Cryptography: A Personal Perspective” (arXiv:quant-ph/0604072)",
      url: "https://arxiv.org/abs/quant-ph/0604072",
      note: "Abstract page and full text: Brandeis undergraduate friendship with Bennett, graduate study at Columbia, visits to Bennett’s communal house, the rejected IEEE submission, the 1979 FOCS beach meeting, the Crypto ’82 subway tokens authors, SIGACT News 15(1):78–88, and the oblivious transfer link.",
    },
    {
      title: "Bennett and Brassard, “Quantum cryptography: Public key distribution and coin tossing” (arXiv:2003.06557)",
      url: "https://arxiv.org/abs/2003.06557",
      note: "Abstract page and scanned paper: Bangalore conference, December 1984, reprint in Theoretical Computer Science 560 (2014), and the opening credit to Wiesner’s c. 1970 manuscript with its two applications.",
    },
    {
      title: "Quanta Magazine, “Quantum cryptography pioneers win Turing Award” (18 March 2026)",
      url: "https://www.quantamagazine.org/quantum-cryptography-pioneers-win-turing-award-20260318/",
      note: "Checked the account of Wiesner’s 1970 quantum money, the communal house visits, the nearly fifteen years unpublished, his move from physics to the California counterculture, his later life in Israel, and his death in 2021.",
    },
    {
      title: "Columbia University Quantum Initiative, “Turing Award Goes to Quantum Science”",
      url: "https://quantum.columbia.edu/news/turing-award-goes-quantum-science",
      note: "Confirms Wiesner was a graduate student in Columbia’s physics department in the 1960s and credits his unclonable quantum money as groundwork for Bennett and Brassard’s protocol.",
    },
    {
      title: "NSF CISE, “Pioneers of quantum information science recognized with 2025 ACM A.M. Turing Award”",
      url: "https://www.nsf.gov/cise/updates/pioneers-quantum-information-science-recognized-2025-acm-am",
      note: "Confirms the award is the 2025 ACM A.M. Turing Award to Charles Bennett and Gilles Brassard and its emphasis on the 1984 BB84 protocol. It does not mention Wiesner.",
    },
    {
      title: "Bennett and Wiesner, Physical Review Letters 69, 2881 (1992), abstract page",
      url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.69.2881",
      note: "Title, authors and addresses, received 16 June 1992, published 16 November 1992, and the abstract describing two bits encoded in one spin-1/2 particle of an EPR pair.",
    },
    {
      title: "Mattle, Weinfurter, Kwiat and Zeilinger, “Dense Coding in Experimental Quantum Communication”, Physical Review Letters 76, 4656 (1996)",
      url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.76.4656",
      note: "Received 22 November 1995, published 17 June 1996; one of three messages (about 1.58 bits) sent by acting on one photon, and ASCII in five trits instead of eight bits.",
    },
    {
      title: "Wiesner, “Simulations of Many-Body Quantum Systems by a Quantum Computer” (arXiv:quant-ph/9603028)",
      url: "https://arxiv.org/abs/quant-ph/9603028",
      note: "Single-author paper submitted 26 March 1996; abstract arguing that quantum computers could solve many-body problems impractical on classical computers.",
    },
    {
      title: "Molina, Vidick and Watrous, “Optimal counterfeiting attacks and generalizations for Wiesner’s quantum money” (arXiv:1202.4010)",
      url: "https://arxiv.org/abs/1202.4010",
      note: "Abstract: optimal two-copy counterfeiting probability (3/4)^n for Wiesner’s scheme and (3/4 + √2/8)^n for the classical-verification variant; submitted February 2012.",
    },
    {
      title: "Lutomirski, “An online attack against Wiesner’s quantum money” (arXiv:1010.0256)",
      url: "https://arxiv.org/abs/1010.0256",
      note: "Abstract, submitted 1 October 2010: if the bank validates forged bills and returns valid ones, the scheme can be broken in linear time.",
    },
    {
      title: "Aaronson and Christiano, “Quantum Money from Hidden Subspaces” (arXiv:1203.4740)",
      url: "https://arxiv.org/abs/1203.4740",
      note: "Abstract, submitted March 2012: first public-key scheme based on a classical hardness assumption, and a repaired private-key version of Wiesner’s scheme with two-basis verification.",
    },
    {
      title: "Farhi, Gosset, Hassidim, Lutomirski and Shor, “Quantum money from knots” (arXiv:1004.5127)",
      url: "https://arxiv.org/abs/1004.5127",
      note: "Abstract, submitted 28 April 2010: public verification using superpositions of link diagrams sharing an Alexander polynomial, expected secure against computationally bounded adversaries.",
    },
    {
      title: "Bozzio et al., “Experimental investigation of practical unforgeable quantum money” (arXiv:1705.01428)",
      url: "https://arxiv.org/abs/1705.01428v3",
      note: "Abstract, submitted May 2017: classical-verification quantum money with weak coherent polarisation states, compatible with current quantum memories; calls Wiesner’s scheme often regarded as the first quantum information application.",
    },
  ],
};
