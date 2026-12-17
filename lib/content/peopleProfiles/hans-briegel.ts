import type { Person } from "../people";

export const person: Person = {
  slug: "hans-briegel",
  name: "Hans J. Briegel",
  born: "1962",
  birthplace: "Ochsenhausen, Germany",
  nationality: "German",
  field: "Theoretical physics: quantum information, measurement-based quantum computing and learning agents",
  affiliations: [
    "University of Innsbruck",
    "Institute for Quantum Optics and Quantum Information (IQOQI) Innsbruck, Austrian Academy of Sciences",
    "Ludwig-Maximilians-Universität München",
    "University of Konstanz (Department of Philosophy)",
  ],
  era: "algorithms",
  shortBio:
    "Innsbruck theorist who co-invented the one-way quantum computer with Robert Raussendorf and co-proposed the quantum repeater for long-distance entanglement.",
  whyTheyMatter:
    "Briegel’s name sits on two ideas that changed how people picture a quantum machine. In 1998, with Wolfgang Dür, Ignacio Cirac and Peter Zoller, he showed how a chain of short, noisy entangled links could be joined and cleaned into one long, high-quality link, which is the quantum repeater behind plans for a quantum internet. In 2000 and 2001, with Robert Raussendorf, he showed that a quantum computer need not apply gates at all: prepare one large entangled cluster state, then compute by measuring single qubits one after another. That measurement-based model is now a standard part of the theory, and the Austrian Science Fund reported in 2023 that several companies are working to build it. Since about 2011 he has applied the same habits of thought to learning agents and to questions about agency in physical systems.",
  life: [
    { year: "1962", event: "Born on 9 August in Ochsenhausen, Germany, according to his own short CV." },
    { year: "1983", event: "Begins studying physics and philosophy at Ludwig-Maximilians-Universität (LMU) Munich (1983–1990), including the 1986–1987 year at the University of Edinburgh on a DAAD fellowship." },
    { year: "1990", event: "Completes the Diploma (master’s level) in physics at LMU Munich." },
    { year: "1994", event: "PhD in physics at LMU Munich with a thesis on the dissipative Jaynes-Cummings model and microscopic lasers; research associate at Texas A&M University (1994–1995) with a Feodor Lynen Fellowship of the Humboldt Foundation (1994–1997)." },
    { year: "1996", event: "Postdoctoral fellow at Harvard University and ITAMP at the Harvard-Smithsonian Center for Astrophysics (1996–1997)." },
    { year: "1997", event: "TMR postdoc at the University of Innsbruck (1997–1998), then Wissenschaftlicher Assistent at LMU Munich (1997–2002)." },
    { year: "1998", event: "The quantum repeater paper with Dür, Cirac and Zoller is received by Physical Review Letters on 20 March and published on 28 December." },
    { year: "2000", event: "Posts the persistent-entanglement (cluster state) paper with Robert Raussendorf in April and the preprint “Quantum computing via measurements only” in October." },
    { year: "2001", event: "“A One-Way Quantum Computer”, with Raussendorf, appears in Physical Review Letters (volume 86, page 5188) on 28 May." },
    { year: "2002", event: "Habilitation in theoretical physics at LMU Munich on quantum information and quantum computers." },
    { year: "2003", event: "Becomes full professor at the University of Innsbruck and Scientific Director at IQOQI Innsbruck (to 2014), after declining a chair at the University of Düsseldorf; the detailed cluster-state paper with Raussendorf and Dan Browne is posted in January." },
    { year: "2005", event: "Heads the Institute of Theoretical Physics in Innsbruck (2005–2008) and coordinates the theory part of the first European Road Map for quantum information science." },
    { year: "2011", event: "Posts “Projective simulation for artificial intelligence” with Gemma De las Cuevas; begins six years (2011–2017) on the board of the Austrian Science Fund (FWF)." },
    { year: "2013", event: "Elected corresponding member of the Austrian Academy of Sciences and receives the PNAS Cozzarelli Prize." },
    { year: "2022", event: "Receives an ERC Advanced Grant." },
    { year: "2023", event: "Named on 22 June as the winner of the FWF Wittgenstein Award, Austria’s largest research prize, endowed with €1.5 million." },
  ],
  story: [
    {
      heading: "Physics and philosophy in Munich and Edinburgh",
      paras: [
        "Briegel’s own short CV is the main record of his early years. He was born on 9 August 1962 in Ochsenhausen, in southern Germany, went to primary school in Eisenharz and to the Gymnasium in Isny, both in the Allgäu, and did military service in 1982–1983. From 1983 to 1990 he studied physics and philosophy at LMU Munich, with a year at the University of Edinburgh in 1986–1987 supported by a fellowship of the German Academic Exchange Service (DAAD).",
        "The double subject is worth noting because it reappears thirty years later. The Austrian Science Fund’s 2023 announcement describes him as working on explainable artificial intelligence in basic research and on philosophical questions about whether physical systems can act, and his CV lists a visiting professorship in the Department of Philosophy at the University of Konstanz. The interest was there from the start of his studies, even though his doctoral work was firmly in quantum optics.",
        "He completed the Diploma in physics in 1990 and the PhD in 1994, both at LMU. The CV gives the thesis topic as the dissipative Jaynes-Cummings model and microscopic lasers. The Jaynes-Cummings model is the simplest description of one atom talking to one mode of light trapped between mirrors: the atom has two levels, the light field has photon-number states, and the coupling lets a quantum of energy pass back and forth. Adding dissipation means letting photons leak out of the cavity and letting the atom decay sideways, and a microscopic laser is what results when atoms are pumped through such a cavity one at a time. It is a small, exactly modelled open quantum system.",
        "That background mattered for what came next. Quantum information theory in the mid-1990s needed people who could treat noise properly: not as a nuisance to be averaged away, but as a quantum process acting on a state, with its own operators and rates. A thesis on a damped atom-cavity system is training in exactly that skill. Both of the ideas that later made Briegel’s name, the repeater and the one-way computer, are at heart statements about how much useful entanglement survives a process that partly destroys it.",
        "Between 1991 and 1993 he was also a member of the Studienstiftung des Deutschen Volkes, Germany’s national scholarship foundation, and he joined the German Physical Society in 1991, according to the same CV.",
      ],
    },
    {
      heading: "Postdoctoral years: Texas, Harvard and a first stay in Innsbruck",
      paras: [
        "After the PhD, Briegel spent four years abroad. A Feodor Lynen Fellowship from the Alexander von Humboldt Foundation (1994–1997) took him first to Texas A&M University as a research associate in 1994–1995, then to Harvard University and the Institute for Theoretical Atomic, Molecular and Optical Physics (ITAMP) at the Harvard-Smithsonian Center for Astrophysics in 1996–1997. The 2023 Wittgenstein announcements from the FWF and from the University of Innsbruck both single out the Harvard fellowship in their short biographies.",
        "In 1997–1998 he held a postdoctoral position in Innsbruck under the European Union’s Training and Mobility of Researchers (TMR) programme. Innsbruck was then one of the main centres where theoretical quantum optics was turning into quantum information, with Ignacio Cirac and Peter Zoller among the theorists working there. In parallel the CV lists him as Wissenschaftlicher Assistent (an assistant position) at LMU Munich from 1997 to 2002, so the Innsbruck stay was a leave from Munich.",
        "The affiliations printed on the repeater paper confirm this arrangement. Physical Review Letters lists Briegel at the Institute for Theoretical Physics in Innsbruck and at the Universidad de Castilla-La Mancha in Ciudad Real, Spain, an affiliation he shared with Cirac, with a note that he was on leave from the Institute for Theoretical Physics at the University of Munich. Wolfgang Dür and Peter Zoller are listed in Innsbruck only.",
        "This short period produced the first of his two best-known results. His CV counts the repeater paper at around 2,266 citations in Web of Science, one of four papers in his record with more than 1,000. The next sections explain what problem it solved and how.",
        "It is worth being exact about who did what. The repeater paper has four authors and the journal page does not divide credit among them. The Innsbruck newsroom’s 2023 article says that Briegel “proposed quantum repeaters”, and the FWF says that he and colleagues in Innsbruck laid groundwork for a future quantum internet. This profile follows the paper itself: a joint proposal by Briegel, Dür, Cirac and Zoller.",
      ],
    },
    {
      heading: "The distance problem that quantum repeaters address",
      paras: [
        "Classical signals in an optical fibre fade with distance, and the fix is old: every so often, an amplifier reads the weak signal and sends out a strong copy. A quantum signal cannot be treated this way. The no-cloning theorem forbids making a perfect copy of an unknown quantum state, and measuring a photon to read it destroys the very superposition that makes it useful. Whatever reaches the far end has to be the original photon, or something that carries its state without ever being copied.",
        "The 1998 abstract states the consequence plainly: over a noisy channel, the probability of an error grows exponentially with the length of the channel. Photon loss behaves the same way. If each kilometre of fibre passes a fixed fraction of the light, then n kilometres pass that fraction to the power n. A protocol that sends single photons end to end therefore slows down exponentially as the distance grows, and the state that does arrive is degraded by every metre of glass.",
        "Briegel, Dür, Cirac and Zoller turned the question around. Instead of sending one photon all the way, divide the line into many short segments, create an entangled pair across each segment, and then join neighbouring pairs into longer ones. Joining is done by entanglement swapping: a joint (Bell) measurement on the two particles that sit at the same middle station leaves the two outer particles entangled with each other, even though they never met. Repeated swapping across a chain of stations produces one pair spanning the whole distance.",
        "Swapping alone does not solve the problem, because every imperfect link drags the fidelity of the final pair down. The new ingredient in the paper was to interleave swapping with entanglement purification, a procedure in which two or more mediocre pairs are consumed to produce fewer, better pairs, and to do it in a nested pattern: purify short pairs, join them into pairs twice as long, purify those, join again, and so on. The published abstract lists three properties of the scheme: it tolerates general errors at the percent level, the time it needs grows only polynomially with distance, and each station needs only a number of particles that grows logarithmically with distance.",
        "The table and worked example below show why the exponential behaviour is so damaging, using a round figure for fibre loss that is an assumption for illustration, not a number from the paper.",
      ],
      table: {
        caption: "Fraction of photons that survive a fibre, assuming a loss of 0.2 dB per km (illustrative round figure; computed as 10 to the power of minus loss divided by 10)",
        head: ["Fibre length", "Total loss", "Surviving fraction", "One photon in every"],
        rows: [
          ["50 km", "10 dB", "0.1", "10"],
          ["100 km", "20 dB", "0.01", "100"],
          ["200 km", "40 dB", "0.0001", "10,000"],
          ["500 km", "100 dB", "0.0000000001", "10 billion"],
          ["1,000 km", "200 dB", "10 to the power −20", "100 billion billion"],
        ],
      },
      worked: {
        title: "How long would direct transmission over 1,000 km take?",
        steps: [
          "Assume, for illustration only, a fibre loss of 0.2 dB per km and a source that sends one billion (10^9) single photons per second.",
          "Total loss over 1,000 km is 0.2 × 1,000 = 200 dB. A loss of 200 dB means the surviving fraction is 10^(−200/10) = 10^(−20).",
          "Expected arrivals per second = 10^9 × 10^(−20) = 10^(−11). So the waiting time for one photon is about 10^11 seconds.",
          "There are about 3.156 × 10^7 seconds in a year, so 10^11 ÷ (3.156 × 10^7) ≈ 3,170 years for a single photon to arrive.",
          "Now split the same line into 16 segments of 62.5 km. Each segment loses 0.2 × 62.5 = 12.5 dB, so it passes 10^(−1.25) ≈ 0.056 of the light: about one photon in 18.",
          "Each short link can be retried quickly until it succeeds, and the successes are stored in memories at the stations while the others catch up. The waiting time now grows with the number of segments and the number of retries, not with an exponential in the full length. That change from exponential to polynomial is the point of the repeater.",
        ],
      },
    },
    {
      heading: "Inside the repeater: swapping, purification and nesting",
      paras: [
        "To see why purification has to be built in, it helps to follow fidelity through a chain. A convenient model of a noisy entangled pair is a Werner state: with some probability p the pair is a perfect Bell state, and otherwise it is completely random. Its fidelity with the ideal Bell state is F = (3p + 1)/4. When two Werner pairs are joined by a perfect entanglement swap, the new pair is again a Werner state, and its p is the product of the two old ones. The fidelity therefore decays multiplicatively along the chain.",
        "Purification works in the opposite direction. In the standard recurrence protocol, two pairs held by the same two stations are processed with local two-qubit gates and one pair is measured; the stations compare results over a classical channel and keep the other pair only if the results agree. When the input fidelity is above one half, the kept pair is better than either input. The price is that at least half of the pairs are thrown away, and some rounds fail.",
        "The 1998 scheme combines the two. At the lowest level, stations purify the elementary pairs until they reach a working fidelity. Pairs are then swapped to double their length, which costs fidelity, and are purified again back up to the working level. Because each level doubles the distance covered, a chain of 2^n segments needs only n levels of nesting, which is where the logarithmic count of particles per station comes from: each station holds the pairs for one level at a time. The paper’s abstract also stresses that the local operations themselves may be imperfect, at the percent level; this was the step that moved the idea from a thought experiment towards something hardware could attempt.",
        "The structure in the 1998 letter is the one that later repeater proposals inherit: short links, storage, swapping, and some form of error suppression between levels. Modern designs vary in which error suppression they use, but the nested logic is the same.",
      ],
      worked: {
        title: "Fidelity of a 16-segment chain with and without purification",
        steps: [
          "Start with elementary pairs of fidelity F = 0.95. For a Werner state, p = (4F − 1)/3 = (3.8 − 1)/3 = 0.9333.",
          "One swap joins two pairs: p becomes 0.9333 × 0.9333 = 0.8711, so F = (3 × 0.8711 + 1)/4 = 0.903.",
          "Joining all 16 segments multiplies 16 copies of p: 0.9333^16 ≈ 0.331, so F = (3 × 0.331 + 1)/4 ≈ 0.499. The end-to-end pair is now worse than one half and useless for most tasks.",
          "Intermediate values: 2 segments give F ≈ 0.903, 4 give 0.819, 8 give 0.682, 16 give 0.499. The loss is steady and unforgiving.",
          "Now apply one round of the standard recurrence purification to two Werner pairs of F = 0.80. The output fidelity is [F² + ((1 − F)/3)²] divided by [F² + 2F(1 − F)/3 + 5((1 − F)/3)²], which gives 0.6444 ÷ 0.7689 ≈ 0.838, and the round succeeds with probability 0.769.",
          "Repeating the round: 0.838 → 0.874 → 0.905 → 0.930. Four rounds bring the pair from 0.80 to 0.93, at the cost of 2^4 = 16 input pairs per output pair before counting failures.",
          "The nested repeater inserts rounds like these between swapping levels, so the fidelity never drifts as far down as in the 16-segment chain above. The cost is paid in extra pairs and memory time, which grow polynomially rather than exponentially with distance.",
        ],
      },
    },
    {
      heading: "Back in Munich: Raussendorf and persistent entanglement",
      paras: [
        "In April 2000 Briegel and Robert Raussendorf posted a paper on entanglement in arrays of interacting particles; it was published in Physical Review Letters as volume 86, page 910. The question looked modest. Take a line, square or cube of two-level particles, start them all in the same simple state, and switch on an Ising-type interaction between nearest neighbours for a fixed time. What kind of entangled state comes out?",
        "Their answer was a family of states, later called cluster states, with two notable properties stated in the abstract. First, they contain a large amount of entanglement, measured by a quantity called the Schmidt measure. Second, the entanglement is persistent: roughly half of the qubits must be measured before the rest becomes a product state with no entanglement left. That second property is unusual. In a Greenberger-Horne-Zeilinger (GHZ) state, the famous all-or-nothing entangled state, measuring a single qubit in the standard basis destroys all the entanglement.",
        "The abstract also points out a practical use. By measuring some qubits of a cluster state and communicating the results, one can turn it into other entangled states, such as GHZ states on fewer than half of the qubits. The cluster state acts as a stock from which other entangled states can be cut. This idea of an entangled state as a resource that is consumed by measurement is the bridge to the one-way computer.",
        "The physical recipe is simple enough to state in words. Prepare every qubit in the state |+⟩, an equal superposition of 0 and 1. Apply a controlled-phase interaction between each pair of neighbours, which flips the sign of the term in which both are 1. Because all these interactions commute, they can be applied in any order or all at once. On a lattice, this means that the whole state can be built in a fixed number of steps, however large the lattice is, which is exactly what a cold-atom optical lattice with switchable collisions could do in principle.",
        "Both papers carry the LMU Munich affiliation. The sources opened for this profile describe Raussendorf only as Briegel’s co-author; they do not say what position he held at the time, so this profile does not describe their working relationship further.",
      ],
      worked: {
        title: "Measuring away entanglement: a 4-qubit cluster versus a 4-qubit GHZ state",
        steps: [
          "Take a linear cluster on four qubits in a line, 1-2-3-4, where each dash is a controlled-phase bond. Use the graph-state rule that measuring a qubit in the standard (Z) basis removes that qubit and all its bonds, up to simple single-qubit corrections.",
          "Measure qubit 2 in Z. Qubit 1 loses its only bond and is now unentangled. Qubits 3 and 4 still share a bond, so an entangled pair remains.",
          "Measure qubit 3 in Z. Its bond to qubit 4 disappears. All four qubits are now unentangled. Two measurements were needed: 4 ÷ 2 = 2.",
          "Now take the 4-qubit GHZ state (|0000⟩ + |1111⟩)/√2. Measure any one qubit in Z. The result 0 leaves |000⟩ and the result 1 leaves |111⟩: in both cases a product state. One measurement was enough.",
          "For a linear cluster of N qubits, about N/2 measurements are needed, as the 2000 abstract states (roughly half). For a GHZ state, one is enough at any size. This is what ‘persistent’ means.",
        ],
      },
    },
    {
      heading: "Cluster states and graph states as objects of study",
      paras: [
        "Persistence made cluster states interesting in their own right, and Briegel spent the next few years on the broader family they belong to. In a graph state, the qubits are the vertices of a mathematical graph and the edges say which pairs received a controlled-phase interaction. A cluster state is the special case where the graph is a regular lattice; a GHZ state is, up to local operations, the case of a star graph with one centre joined to everyone else.",
        "The 2004 paper “Multi-party entanglement in graph states” by Marc Hein, Jens Eisert and Briegel, published in Physical Review A, put this on a systematic footing. Its abstract lists what it did: upper and lower bounds on the Schmidt measure of a graph state in purely graph-theoretic terms, bounds that coincide for trees, cluster states of various dimensions and graphs associated with error-correcting codes and the quantum Fourier transform; rules for how a graph changes when a vertex is measured in a Pauli basis; criteria for when two graphs describe states related by local unitary operations; and a complete classification of graph states with up to seven vertices.",
        "Why should anyone care about a classification of small graphs? Because graph states sit at a meeting point. They are the stabiliser states used in quantum error correction (every stabiliser state is related to a graph state by local operations), they serve in multi-party protocols such as secret sharing, and they are the input for measurement-based computing. A rule that tells you what happens to a graph when you measure a vertex is at once a statement about entanglement, about codes and about computation.",
        "The rules also make calculations easy that would otherwise be tedious. Measuring a vertex in Z deletes it; measuring in Y complements the bonds among its neighbours and then deletes it; measuring in X has a slightly more involved rule. With these rules, the effect of long sequences of Pauli measurements on large graph states can be followed with pencil and paper or by efficient classical algorithms, which is one reason why Clifford operations, those built from Pauli measurements, play a special role in the one-way model.",
      ],
      table: {
        caption: "Two entangled states compared, as described in the 2000 and 2004 graph-state papers",
        head: ["Property", "Linear cluster state, N qubits", "GHZ state, N qubits"],
        rows: [
          ["Graph", "A chain: each qubit bonded to its neighbours", "A star (up to local operations)"],
          ["Z measurements to remove all entanglement", "About N/2", "1"],
          ["Example, N = 10", "5", "1"],
          ["Preparation steps with nearest-neighbour Ising coupling", "Fixed, independent of N", "Needs a star-shaped interaction pattern or a sequence of gates"],
          ["Use as a computing resource", "Building block of the one-way model (2D version is universal)", "Useful for metrology and communication, not a universal resource"],
        ],
      },
    },
    {
      heading: "The one-way quantum computer",
      paras: [
        "In October 2000 Raussendorf and Briegel posted a preprint with the blunt title “Quantum computing via measurements only”. Its abstract starts from a practical worry: scaling experiments to the many qubits needed for something like Shor’s algorithm is hard, because most schemes need carefully controlled interactions between chosen pairs of particles. Their alternative was to prepare the whole computational resource at the start as one large cluster state, then write information onto it, process it and read it out using only one-particle measurements.",
        "Physical Review Letters received the shorter version, “A One-Way Quantum Computer”, on 25 October 2000 and published it on 28 May 2001. The journal abstract gives the key picture: single-qubit measurements on a cluster state implement a quantum logic circuit, the entanglement is consumed as the measurements proceed, and the cluster state therefore works as a one-way quantum computer in which the measurement sequence is the program. One-way, because a measured qubit cannot be used again; the resource is used up as the computation runs, like a fuse.",
        "How can measurements, which seem to destroy quantum information, carry out a computation? The trick is that each measurement is made on a qubit that is entangled with its neighbour, and in a basis chosen so that the information moves on rather than being destroyed. Measuring one qubit of a bonded pair, in a basis tilted by an angle φ in the equator of the Bloch sphere, teleports the state of that qubit onto its neighbour, with a rotation by φ and a Hadamard gate applied on the way. The measurement outcome is random, but its only effect is an extra Pauli X on the output, which is known once the result has been read.",
        "That random Pauli is called a byproduct operator, and handling it is the one subtle part of the model. Later measurements must adjust their angles according to earlier outcomes, flipping the sign of an angle when an earlier result says so. This is called classical feedforward: the computer is a cluster state plus a fast classical controller that remembers outcomes and chooses bases. Some byproducts never need physical correction at all; they can be tracked in software and folded into the interpretation of the final readout.",
        "The CV records that Science Watch ranked the 2001 letter in 2010 as the second most-cited paper on quantum computation since 2000, and gives its Web of Science count as about 3,032.",
      ],
      worked: {
        title: "One measurement, one gate: teleporting a qubit along a two-qubit cluster",
        steps: [
          "Put the input state |ψ⟩ = 0.6|0⟩ + 0.8|1⟩ on qubit 1 and |+⟩ = (|0⟩ + |1⟩)/√2 on qubit 2. Apply a controlled-phase gate between them.",
          "The joint state is now 0.6|0⟩|+⟩ + 0.8|1⟩|−⟩, where |−⟩ = (|0⟩ − |1⟩)/√2.",
          "Measure qubit 1 in the basis (|0⟩ ± e^{iφ}|1⟩)/√2. Take φ = 0, so the basis is |+⟩, |−⟩. Each outcome occurs with probability 0.5 (checked numerically).",
          "Outcome s = 0 (found |+⟩): qubit 2 is left in 0.6|+⟩ + 0.8|−⟩, which in the standard basis is (0.6 + 0.8)/√2 |0⟩ + (0.6 − 0.8)/√2 |1⟩ = 0.990|0⟩ − 0.141|1⟩. That is exactly H|ψ⟩, the Hadamard of the input.",
          "Outcome s = 1 (found |−⟩): qubit 2 is left in −0.141|0⟩ + 0.990|1⟩, which is X·H|ψ⟩. The extra X is the byproduct; the controller records s = 1 and accounts for it later.",
          "With a general angle φ the output is X^s · H · Rz(φ)|ψ⟩, where Rz(φ) adds a phase e^{−iφ} to |1⟩. For φ = π/2 and s = 0 the output works out to (0.424 − 0.566i)|0⟩ + (0.424 + 0.566i)|1⟩, matching H·Rz(π/2)|ψ⟩. Chaining such steps gives any single-qubit rotation.",
        ],
      },
    },
    {
      heading: "Gates, timing and the 2003 paper with Browne",
      paras: [
        "The 2001 letter was short. The full account appeared in January 2003 as “Measurement-based quantum computation with cluster states” by Raussendorf, Dan Browne and Briegel, in Physical Review A volume 68. The abstract says it proves universality, contrasts the model with the network (circuit) model, shows how algorithms map onto graphs, analyses how resources scale, works through the quantum Fourier transform and a quantum adder as examples, and treats cluster states of finite size.",
        "The paper gives concrete layouts. A general single-qubit rotation, written as three Euler angles, uses a chain of five cluster qubits: the first holds the input and qubits two to five start in |+⟩. Qubit 1 is measured in a fixed basis, and qubits 2, 3 and 4 are measured at angles whose signs depend on earlier outcomes. After those four measurements the rotated state sits on qubit 5, with a byproduct X^(s2+s4) Z^(s1+s3) that is tracked rather than undone. A controlled-NOT uses a 15-qubit patch in which two horizontal chains are joined by a vertical bridge, and the Hadamard and π/2 phase gates use five-qubit chains like the rotation.",
        "The most interesting finding concerns time. In the circuit model, the depth of a circuit is set by the order of its gates. In the one-way model, it is set by the order of measurements, and a qubit has to wait only for those earlier outcomes that change its basis. The paper calls these dependencies forward cones and shows that they define a partial order. Gates from the Clifford group, which include Hadamard, the π/2 phase gate and CNOT, need no adaptive bases at all, so all their measurements can be made at the same time, in the first round. The paper states that Clifford gates “do not contribute to the temporal complexity” of an algorithm.",
        "Two more statements in the paper set expectations. Building the cluster takes a constant number of steps whatever its size, because all the controlled-phase interactions commute. And the overhead of the one-way model compared with a circuit is at most polynomial: no exponential is gained or lost by switching model. The model is not more powerful than the circuit model. Its value lies elsewhere, in a different way of organising the same computation that suits some hardware better and exposes parallelism that a circuit diagram hides.",
      ],
      table: {
        caption: "Cluster qubits used for gates in the 2003 Physical Review A paper (Raussendorf, Browne and Briegel)",
        head: ["Gate", "Cluster qubits", "Measurements depend on earlier outcomes?"],
        rows: [
          ["General single-qubit rotation (three Euler angles)", "5 (chain)", "Yes: three of the four measured angles adapt"],
          ["Hadamard", "5 (chain)", "No: all measured at once"],
          ["π/2 phase gate", "5 (chain)", "No: all measured at once"],
          ["Controlled-NOT", "15 (two chains with a bridge)", "No: all measured at once"],
        ],
      },
    },
    {
      heading: "Professor in Innsbruck and director at IQOQI",
      paras: [
        "Briegel completed his habilitation at LMU Munich in 2002, with a thesis on quantum information and quantum computers, and served as Privatdozent there in 2002–2003. In 2003 he moved to the University of Innsbruck as full professor; his CV notes that he declined a chair in theoretical physics at the University of Düsseldorf in the same year.",
        "Also from 2003 he was Scientific Director at the new Institute for Quantum Optics and Quantum Information (IQOQI) of the Austrian Academy of Sciences in Innsbruck, a role he held until 2014. Both the FWF and the university describe him as a long-time scientific director of the institute. From 2005 to 2008 he also headed the university’s Institute of Theoretical Physics. His group is now the Quantum Information and Computation group in the Department of Theoretical Physics.",
        "The CV records a steady list of service roles. In 2005 he sat on the European Road Map committee for quantum information processing and communication and coordinated and wrote the theory part of the first European Road Map for quantum information science. He was chair professor at Tsinghua University in Beijing in November 2004 and September 2006. From 2011 to 2017 he sat on the board of the Austrian Science Fund as alternate reporter for theoretical physics and astrophysics. He chaired or co-chaired meetings including a 2008 workshop in Obergurgl on foundational structures of quantum information, the 2009 joint annual meeting of the Austrian and Swiss physical societies in Innsbruck, a 2014 Gordon Research Conference on quantum science and a 2018 conference on quantum machine learning in Innsbruck.",
        "The Austrian Academy of Sciences elected him a corresponding member of its Division of Mathematics and Natural Sciences in 2013. The academy’s member page lists the Descartes Centre senior fellowship at Utrecht University and an honorary visiting professorship at the University of Bristol among selected awards. When he won the Wittgenstein Award in 2023, the rector of the University of Innsbruck, Veronika Sexl, said he had “played a very decisive role in shaping quantum physics in Innsbruck over the past decades”.",
        "In total, the 2023 CV counts 161 peer-reviewed publications and more than 17,500 citations in Web of Science, with 28 papers above 100 citations.",
      ],
    },
    {
      heading: "From proposal to experiment",
      paras: [
        "The first experimental test of the one-way model came from Anton Zeilinger’s group in Vienna, with collaborators. In March 2005 Philip Walther and seven co-authors posted “Experimental one-way quantum computing”, published in Nature. Briegel is not an author. The abstract describes a four-qubit cluster state encoded in the polarisation of four photons, characterised by what the authors call the first experimental four-qubit quantum state tomography. With it they demonstrated a universal set of one- and two-qubit operations and ran Grover’s search algorithm, which they describe as well suited to the one-way model.",
        "Photons were a natural first platform. Photons barely interact with each other, so making two-photon gates on demand is very hard. A measurement-based scheme moves all the difficulty into preparing an entangled state at the start, which can be done probabilistically and checked, after which only single-photon measurements are needed. That logic is also why photonic computing companies have kept returning to measurement-based designs; the FWF’s 2023 announcement says that several companies are working to build a one-way quantum computer, without naming them.",
        "The other question was noise. A measurement-based computer is only useful if it can be made fault tolerant. In October 2006 Raussendorf and Jim Harrington, without Briegel, posted “Fault-tolerant quantum computation with high threshold in two dimensions”, later in Physical Review Letters. Using a three-dimensional cluster state, in effect a lattice of qubits laid out in two dimensions of space and one of measurement time, they reported an error threshold of 0.75 percent for each error source in a model that includes preparation, gate, storage and measurement errors. This line of work tied the one-way model to the surface code.",
        "In 2009 Briegel, Browne, Dür, Raussendorf and Maarten Van den Nest wrote a review of the field for Nature Physics (DOI 10.1038/nphys1157). Its abstract describes the model as formally equivalent to the circuit model yet different in its basic concepts and in what it takes to build, and it surveys computational power, fault tolerance, experimental progress and links to other parts of physics and mathematics.",
      ],
      table: {
        caption: "Dated milestones of the measurement-based model, from the papers opened for this profile",
        head: ["Date", "Event", "Authors"],
        rows: [
          ["11 April 2000", "Persistent entanglement in Ising-coupled arrays posted to arXiv", "Briegel, Raussendorf"],
          ["7 October 2000", "“Quantum computing via measurements only” posted", "Raussendorf, Briegel"],
          ["28 May 2001", "“A One-Way Quantum Computer” published in PRL 86, 5188", "Raussendorf, Briegel"],
          ["13 January 2003", "Full account with universality proof and resource analysis posted", "Raussendorf, Browne, Briegel"],
          ["18 July 2003", "Multi-party entanglement in graph states posted", "Hein, Eisert, Briegel"],
          ["14 March 2005", "Four-photon cluster-state experiment with Grover search posted", "Walther and seven co-authors"],
          ["11 October 2006", "2D fault-tolerant scheme with 0.75% threshold posted", "Raussendorf, Harrington"],
          ["6 October 2009", "Nature Physics review posted to arXiv", "Briegel, Browne, Dür, Raussendorf, Van den Nest"],
        ],
      },
    },
    {
      heading: "A worked error budget for a measurement-based machine",
      paras: [
        "A threshold number on its own says little to a newcomer. What it means is this: if every basic operation fails with probability below the threshold, then encoding the computation in a larger and larger error-correcting code suppresses logical errors faster and faster; above it, adding more qubits makes things worse. The Raussendorf-Harrington figure of 0.75 percent was notable in 2006 because it was high for a scheme that needs only nearest-neighbour interactions on a two-dimensional layout.",
        "The worked example below uses a common rule of thumb for codes of this family to estimate how the logical error rate falls with code distance d when the physical error rate is well below threshold. The rule ignores a constant prefactor and many details of real decoders, so the numbers indicate trends rather than predictions for any machine.",
        "The example also makes clear what the one-way model does and does not change. It does not lower the physical error rates that hardware must reach, and it does not reduce the large number of physical qubits needed per logical qubit. What it offers is a different way to organise the work: entangle, measure, feed forward, rather than apply long sequences of gates to long-lived qubits. For platforms where qubits are cheap to create but hard to keep, such as photons, that trade is attractive.",
      ],
      worked: {
        title: "How far below threshold, and how big a code?",
        steps: [
          "Take the reported threshold p_th = 0.75% = 0.0075 and suppose each operation fails with p = 0.1% = 0.001 (an assumed value for illustration).",
          "The ratio p/p_th = 0.001 ÷ 0.0075 = 0.1333, which is 1 in 7.5.",
          "Rule of thumb: logical error rate ≈ (p/p_th)^((d+1)/2), ignoring a constant in front.",
          "Distance 3: exponent 2, so 0.1333² ≈ 0.0178, nearly 2 in 100.",
          "Distance 5: exponent 3, so ≈ 0.00237. Distance 7: exponent 4, so ≈ 0.000316.",
          "Distance 11: exponent 6, so ≈ 5.6 × 10^(−6). Each increase of d by 2 divides the logical error by another factor of 7.5.",
          "If the physical rate were 0.5% instead, the ratio would be 1 in 1.5, and distance 11 would give only (0.667)^6 ≈ 0.088. Being just under threshold is not enough; useful machines need to be well below it.",
        ],
      },
    },
    {
      heading: "Learning agents, projective simulation and agency",
      paras: [
        "In April 2011 Briegel and Gemma De las Cuevas posted “Projective simulation for artificial intelligence”. It proposes a model of a learning agent that, before acting, uses a kind of internal simulation to project itself into possible future situations. The model’s memory is a network of “clips”, small units of episodic memory; deliberation is a random walk through that network, which reshapes itself as new perceptions arrive and as the simulation applies its own rules for combining clips. When a clip with certain features is reached, it can trigger a real action.",
        "The abstract makes two claims about where this fits. It presents the model as a contribution to embodied cognitive science, different from other computational notions of simulation, and it suggests that the random-walk structure gives a natural route to quantum versions, connecting reinforcement learning with quantum computation. The second point is the physics hook: a random walk over a network is the kind of process for which quantum walks can sometimes speed up the search for a useful path.",
        "Over the following decade this became a main line of work for his group. The FWF’s 2023 announcement lists learning and artificial intelligence in quantum physics, quantum machine learning and an approach it calls quantum amplification learning among the topics the jury cited. The University of Innsbruck’s article adds that he argues for explainable AI in basic research, meaning machine-learning tools whose results can be understood rather than only used, and studies whether physical systems can be said to act. His CV lists him as a fellow of the ELLIS Society, the European network for learning and intelligent systems, from 2018.",
        "The philosophy connection is formal as well as personal. Both 2023 announcements mention a visiting professorship at the University of Konstanz, and the university’s research-group page lists his affiliation with Konstanz’s Department of Philosophy alongside Innsbruck’s Department of Theoretical Physics. The group page describes his current main interest as the computational and simulation capabilities of machines, and his research as covering models of information processing in both physical and biological systems.",
        "The ERC Advanced Grant in 2022 and the Wittgenstein Award in 2023 support this phase of the work. The FWF announcement describes the Wittgenstein Award as giving recipients independence and flexibility in carrying out their projects.",
      ],
    },
    {
      heading: "What the work did not show, and where the field stands",
      paras: [
        "It is easy to overstate what both of Briegel’s best-known ideas achieved. The 1998 repeater paper is a theoretical protocol. It showed that, with imperfect local operations at the percent level, the time cost of long-distance entanglement can grow polynomially rather than exponentially, and that each station needs only logarithmically many particles. It did not build a repeater, and it assumed quantum memories able to hold entanglement while other links are retried. Those memories, and efficient interfaces between stationary qubits and photons, are the hard engineering problems that still limit long-distance quantum networks.",
        "The one-way model, likewise, does not make quantum computing easier in the sense of needing fewer qubits or tolerating worse hardware. Its overhead relative to circuits is at most polynomial, in either direction, and the 2003 paper is explicit about this. Its contribution is conceptual and architectural: it separates the creation of entanglement from its use, shows that measurement plus feedforward is universal, and reveals that Clifford parts of an algorithm can be done in a single time step. These insights shaped later work on fault tolerance and on photonic architectures, but none of them removes the need for low error rates.",
        "A third limit is experimental. The 2005 photonic experiment used a four-qubit cluster, enough for a demonstration of single- and two-qubit operations and a Grover search, far from the size needed for useful algorithms. The sources opened for this profile do not give a dated count of the largest cluster state realised since, so this profile does not quote one.",
        "Where things stand as of the sources opened in December 2026: the FWF said in June 2023 that several companies are working to build a one-way quantum computer, which is a description of their aims rather than a statement that any has succeeded. The 2006 Raussendorf-Harrington scheme gave measurement-based computing a path to fault tolerance with a 0.75 percent threshold. Briegel himself leads the Quantum Information and Computation group in Innsbruck, holds the 2022 ERC Advanced Grant and the 2023 Wittgenstein Award, and works mainly on learning agents and quantum machine learning.",
      ],
    },
  ],
  keyContributions: [
    {
      title: "Quantum repeater with nested purification",
      year: "1998",
      description:
        "With Wolfgang Dür, Ignacio Cirac and Peter Zoller, proposed dividing a long quantum channel into short entangled segments and joining them by entanglement swapping, with rounds of purification between levels. The Physical Review Letters abstract states that the scheme tolerates percent-level errors in local operations, needs time that grows polynomially with distance and only logarithmically many particles per station, avoiding the exponential decay of direct transmission. It is the template for later quantum-network designs.",
    },
    {
      title: "Cluster states and persistent entanglement",
      year: "2000",
      description:
        "With Robert Raussendorf, studied the states produced by an Ising-type interaction on a lattice of qubits. They found that these cluster states carry a large Schmidt measure and that roughly half the qubits must be measured to remove all entanglement, unlike a GHZ state, which one measurement destroys. They also showed that local measurements can carve other entangled states, such as smaller GHZ states, out of a cluster.",
    },
    {
      title: "The one-way quantum computer",
      year: "2001",
      description:
        "With Raussendorf, showed that single-qubit measurements on a cluster state, with bases chosen using earlier outcomes, can carry out any quantum computation. The entanglement is used up as the computation proceeds, so the cluster is a one-way resource and the measurement sequence is the program. Published in Physical Review Letters 86, 5188, the paper founded measurement-based quantum computing as an alternative to the gate model.",
    },
    {
      title: "Full theory of measurement-based computation",
      year: "2003",
      description:
        "With Raussendorf and Dan Browne, gave the universality proof, concrete cluster layouts (five qubits for a general rotation, fifteen for a CNOT) and a new notion of computational time set by measurement dependencies. Clifford gates need no adaptive measurements and can all be done in the first round, so they add nothing to the temporal complexity. Overheads versus the circuit model are at most polynomial.",
    },
    {
      title: "Entanglement theory of graph states",
      year: "2004",
      description:
        "With Marc Hein and Jens Eisert, bounded the multi-party entanglement of graph states in graph-theoretic terms, gave rules for how graphs change under local Pauli measurements and criteria for local-unitary equivalence, and classified all graph states with up to seven vertices. This connected one-way computing, stabiliser error-correcting codes and multi-party communication through a common language.",
    },
    {
      title: "Projective simulation for learning agents",
      year: "2011",
      description:
        "With Gemma De las Cuevas, proposed a model of a learning agent whose memory is a network of episodic clips and whose deliberation is a random walk through that network, reshaped by experience. The authors suggested that the random-walk structure offers a route to quantum versions of reinforcement learning. This opened the line of work on learning, agency and quantum machine learning cited by the 2023 Wittgenstein jury.",
    },
  ],
  honors: [
    { year: "1986", name: "DAAD Fellowship (University of Edinburgh, 1986–1987)" },
    { year: "1994", name: "Feodor Lynen Fellowship, Alexander von Humboldt Foundation (1994–1997)" },
    { year: "2013", name: "PNAS Cozzarelli Prize (Physical and Mathematical Sciences)" },
    { year: "2013", name: "Corresponding Member, Austrian Academy of Sciences" },
    { year: "2018", name: "Fellow of the ELLIS Society" },
    { year: "2022", name: "ERC Advanced Grant" },
    { year: "2023", name: "FWF Wittgenstein Award (€1.5 million)" },
  ],
  publications: [
    {
      title: "Quantum Repeaters: The Role of Imperfect Local Operations in Quantum Communication (with W. Dür, J. I. Cirac, P. Zoller)",
      year: "1998",
      venue: "Physical Review Letters 81, 5932",
      url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.81.5932",
    },
    {
      title: "Persistent entanglement in arrays of interacting particles (with R. Raussendorf)",
      year: "2001",
      venue: "Physical Review Letters 86, 910",
      url: "https://arxiv.org/abs/quant-ph/0004051",
    },
    {
      title: "A One-Way Quantum Computer (with R. Raussendorf)",
      year: "2001",
      venue: "Physical Review Letters 86, 5188",
      url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.86.5188",
    },
    {
      title: "Measurement-based quantum computation with cluster states (with R. Raussendorf, D. E. Browne)",
      year: "2003",
      venue: "Physical Review A 68, 022312",
      url: "https://arxiv.org/abs/quant-ph/0301052",
    },
    {
      title: "Multi-party entanglement in graph states (with M. Hein, J. Eisert)",
      year: "2004",
      venue: "Physical Review A 69, 062311",
      url: "https://arxiv.org/abs/quant-ph/0307130",
    },
    {
      title: "Measurement-based quantum computation (with D. E. Browne, W. Dür, R. Raussendorf, M. Van den Nest)",
      year: "2009",
      venue: "Nature Physics (review), DOI 10.1038/nphys1157",
      url: "https://arxiv.org/abs/0910.1116",
    },
    {
      title: "Projective simulation for artificial intelligence (with G. De las Cuevas)",
      year: "2011",
      venue: "arXiv:1104.3787",
      url: "https://arxiv.org/abs/1104.3787",
    },
  ],
  legacy: [
    "The quantum repeater set the basic plan for long-distance quantum communication: short links, stored entanglement, swapping and error suppression arranged in levels. Later proposals changed the ingredients, using different memories, different ways of heralding success and, in some designs, error-correcting codes in place of purification, but they still answer the problem posed in 1998: how to stop errors from growing exponentially with distance. The dictionary entries on quantum repeaters, entanglement swapping and entanglement distillation trace that lineage.",
    "The one-way quantum computer gave the field a second, equivalent model of computation. Measurement-based thinking now appears well beyond photonics: in descriptions of how surface-code error correction runs, in blind quantum computing protocols where a client hides the computation in the choice of measurement angles, and in the idea of gate teleportation. Fusion-based designs for photonic machines, which join small entangled states by measurement, follow the same logic of building entanglement first and consuming it later.",
    "Graph states, studied in depth by Briegel and his co-authors, became a shared language across quantum information. The rules for how graphs change under Pauli measurements are routine tools for anyone working with stabiliser codes, multi-party entanglement or cluster-state compilation.",
    "In Innsbruck, Briegel led IQOQI as a scientific director from 2003 to 2014 and built a theory group that moved from quantum computing models into learning agents and the philosophy of agency. The 2023 Wittgenstein jury, quoted by the university, called him one of the most creative researchers in a field in which Austria plays a leading role.",
  ],
  misconceptions: [
    {
      myth: "A one-way quantum computer is more powerful than an ordinary gate-based quantum computer.",
      fact: "The two models can simulate each other with at most polynomial overhead, as the 2003 paper by Raussendorf, Browne and Briegel states. The one-way model organises the same computation differently, exposing parallelism and suiting hardware where entangled states are easier to make than gates, but it solves no extra class of problems.",
    },
    {
      myth: "Because measurement destroys quantum states, a computer that only measures cannot be truly quantum.",
      fact: "The quantum work is done by the entanglement prepared in advance. Each measurement on an entangled qubit, in a well-chosen basis, teleports the information to a neighbour with a gate applied. The randomness of outcomes is absorbed by known Pauli byproducts and by adjusting later measurement angles, so the computation is fully quantum.",
    },
    {
      myth: "Quantum repeaters work like classical amplifiers, boosting the signal along the way.",
      fact: "Unknown quantum states cannot be copied, so a repeater never amplifies. It creates entanglement over short segments, joins segments by entanglement swapping and improves quality by purification, which consumes extra pairs. The 1998 paper’s gain is in how time and resources scale with distance, not in boosting any signal.",
    },
    {
      myth: "Briegel built the first one-way quantum computer.",
      fact: "Briegel is a theorist. The first experimental demonstration, a four-photon cluster state running single- and two-qubit operations and Grover search, was reported in 2005 by Philip Walther and colleagues in Anton Zeilinger’s group; Briegel was not an author of that paper.",
    },
  ],
  faq: [
    {
      q: "What is Hans Briegel best known for?",
      a: "Two ideas. In 1998, with Wolfgang Dür, Ignacio Cirac and Peter Zoller, he proposed the quantum repeater, which joins short entangled links into a long one using entanglement swapping and nested purification so that errors no longer grow exponentially with distance. In 2000 and 2001, with Robert Raussendorf, he introduced cluster states and the one-way quantum computer, in which a computation is carried out entirely by single-qubit measurements on a prepared entangled state. Since 2011 he has also worked on learning agents and quantum machine learning.",
    },
    {
      q: "What is a cluster state?",
      a: "A cluster state is an entangled state of many qubits laid out on a lattice. You prepare every qubit in the superposition |+⟩ and then apply a controlled-phase interaction between every pair of neighbours. Because these interactions commute, they can all be applied at once, so the state is made in a fixed number of steps whatever its size. Briegel and Raussendorf showed in 2000 that its entanglement is persistent: roughly half the qubits must be measured before none remains.",
    },
    {
      q: "Why is it called a one-way quantum computer?",
      a: "Because the resource is used up. Each qubit of the cluster is measured once, and a measured qubit is no longer entangled with the rest, so it cannot be reused. The computation flows through the cluster as measurements proceed, consuming entanglement as it goes. The 2001 Physical Review Letters abstract describes the cluster state as a one-way quantum computer and the sequence of measurements as its program.",
    },
    {
      q: "How can measurements implement quantum gates?",
      a: "Measuring one qubit of an entangled pair in a basis tilted by an angle φ around the Bloch sphere’s equator teleports its state to the neighbour, with a phase rotation by φ and a Hadamard gate applied. The random outcome only adds a known Pauli X to the result. Chaining several such steps along a chain of five qubits gives any single-qubit rotation, and a fifteen-qubit pattern gives a controlled-NOT, as the 2003 paper with Dan Browne shows.",
    },
    {
      q: "What is classical feedforward in the one-way model?",
      a: "Measurement outcomes are random, and each random result introduces a known Pauli correction, called a byproduct. Later measurements must take earlier results into account, usually by flipping the sign of their measurement angle. A classical controller records outcomes and chooses the next bases in real time. This back-and-forth between quantum measurement and fast classical processing is called feedforward, and it is essential for the model to work deterministically.",
    },
    {
      q: "What problem does a quantum repeater solve?",
      a: "Over a lossy or noisy channel, the chance of successfully sending a quantum state falls exponentially with distance, and quantum states cannot be copied and amplified. The 1998 repeater divides the distance into short segments, creates entanglement over each, joins them by entanglement swapping and repairs the damage by purification at each level. The published abstract says this makes the time cost grow polynomially and the particle count per station only logarithmically with distance.",
    },
    {
      q: "Was Briegel involved in building cluster-state hardware?",
      a: "Not as an experimentalist. His contributions are theoretical. The first experiment on one-way computing, published in Nature in 2005 by Philip Walther and colleagues from Anton Zeilinger’s group, used a four-photon cluster state to show single- and two-qubit operations and Grover’s search. Briegel was not an author. The FWF’s 2023 announcement says that several companies are working to build one-way quantum computers, which is a statement of their aims.",
    },
    {
      q: "What is projective simulation?",
      a: "It is a model of a learning agent that Briegel proposed with Gemma De las Cuevas in 2011. The agent’s memory is a network of clips, small pieces of episodic memory, and deciding what to do is a random walk through that network. Experience changes the network’s connections, so useful paths become more likely. The authors suggested that because deliberation is a random walk, quantum walks could provide quantum versions of the model.",
    },
    {
      q: "What positions has Briegel held?",
      a: "According to his CV, he was a research associate at Texas A&M University (1994–1995), a postdoctoral fellow at Harvard and ITAMP (1996–1997), a TMR postdoc in Innsbruck (1997–1998), an assistant at LMU Munich (1997–2002) and Privatdozent there (2002–2003). Since 2003 he has been full professor at the University of Innsbruck, and from 2003 to 2014 he was Scientific Director at IQOQI Innsbruck. He has also held a visiting professorship in philosophy at the University of Konstanz.",
    },
    {
      q: "What is the Wittgenstein Award that Briegel received in 2023?",
      a: "The FWF Wittgenstein Award is given by the Austrian Science Fund and, at €1.5 million, is described by the FWF as Austria’s most highly endowed research prize. It is open to all disciplines and is meant to give researchers independence and flexibility. The award to Briegel was announced on 22 June 2023, on the recommendation of an international jury. The University of Innsbruck noted he was the fourth Innsbruck physicist to receive it.",
    },
    {
      q: "How does measurement-based computing relate to error correction?",
      a: "Cluster states and graph states are stabiliser states, the same mathematical family used in most quantum error-correcting codes. In 2006 Robert Raussendorf and Jim Harrington used a three-dimensional cluster state, two dimensions of space and one of measurement time, to give a fault-tolerant scheme with a reported threshold of 0.75 percent per error source. That work linked the one-way model closely to the surface code.",
    },
  ],
  famousQuote: {
    text: "I am extremely happy to receive this award.",
    source: "Hans J. Briegel on the 2023 FWF Wittgenstein Award, quoted by the University of Innsbruck newsroom and the FWF, 22 June 2023",
  },
  related: [
    { label: "Measurement-based quantum computing", href: "/dictionary/measurement-based-quantum-computing" },
    { label: "Cluster state", href: "/dictionary/cluster-state" },
    { label: "Graph state", href: "/dictionary/graph-state" },
    { label: "Quantum repeater", href: "/dictionary/quantum-repeater" },
    { label: "Entanglement swapping", href: "/dictionary/entanglement-swapping" },
    { label: "Entanglement distillation", href: "/dictionary/entanglement-distillation" },
    { label: "Classical feedforward", href: "/dictionary/classical-feedforward" },
    { label: "Fusion-based quantum computing", href: "/dictionary/fusion-based-quantum-computing" },
    { label: "Blind quantum computing", href: "/dictionary/blind-quantum-computing" },
    { label: "Quantum networking fundamentals", href: "/learn/quantum-networking-fundamentals" },
  ],
  relatedPeople: ["robert-raussendorf", "peter-zoller", "ignacio-cirac", "anton-zeilinger", "charles-bennett", "daniel-gottesman"],
  reviewed: "December 2026",
  sources: [
    {
      title: "Hans J. Briegel, short curriculum vitae (2023), University of Innsbruck",
      url: "https://www.uibk.ac.at/th-physik/staff/briegel/curriculum-vitae_briegel_short_2023.pdf",
      note: "Own CV: birth date and place, citizenship, education and thesis topic, positions with dates, fellowships, awards, service roles and citation counts for the repeater and one-way papers.",
    },
    {
      title: "Hans Briegel, member page, Austrian Academy of Sciences",
      url: "https://oeaw.ac.at/en/m/briegel-hans",
      note: "Corresponding membership of the Division of Mathematics and Natural Sciences since 2013, research areas and selected awards (Descartes Centre fellowship, Bristol honorary visiting professorship, Feodor Lynen fellowship).",
    },
    {
      title: "Quantum Information and Computation group, University of Innsbruck",
      url: "https://www.uibk.ac.at/en/sp-physik/forschung/forschungsgruppen/theophys/quantum-information-computation/",
      note: "Group page: Briegel as group leader, PhD 1994 at LMU Munich, affiliation with the Konstanz Department of Philosophy, and current research interests.",
    },
    {
      title: "Quantum Physicist Hans J. Briegel to Receive the 2023 FWF Wittgenstein Award (FWF news)",
      url: "https://www.fwf.ac.at/en/news/detail/quantum-physicist-hans-j-briegel-to-receive-the-2023-fwf-wittgenstein-award",
      note: "Announcement date 22 June 2023, prize amount, jury citation themes, the statement that several companies are working to build one-way computers, and a short biography.",
    },
    {
      title: "Wittgenstein Award for quantum physicist Hans Briegel (University of Innsbruck newsroom)",
      url: "https://uibk.ac.at/en/newsroom/2023/wittgenstein-award-for-quantum-physicist-hans-briegel",
      note: "University account of the award, research summary, the rector’s and jury’s words, and Briegel’s quoted reaction used as the profile quote.",
    },
    {
      title: "Quantum Repeaters: The Role of Imperfect Local Operations in Quantum Communication (Phys. Rev. Lett. 81, 5932)",
      url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.81.5932",
      note: "Journal abstract page: authors, affiliations (Innsbruck, Ciudad Real, on leave from Munich), received and published dates, and the stated error tolerance and scaling.",
    },
    {
      title: "Persistent entanglement in arrays of interacting particles (arXiv:quant-ph/0004051)",
      url: "https://arxiv.org/abs/quant-ph/0004051",
      note: "Abstract and dates: Ising-coupled arrays, Schmidt measure, persistency of roughly half the qubits, conversion to GHZ states; journal DOI for PRL 86, 910.",
    },
    {
      title: "Quantum computing via measurements only (arXiv:quant-ph/0010033)",
      url: "https://arxiv.org/abs/quant-ph/0010033",
      note: "October 2000 preprint by Raussendorf and Briegel: motivation, cluster state as universal resource, one-particle measurements as the computation.",
    },
    {
      title: "A One-Way Quantum Computer (Phys. Rev. Lett. 86, 5188)",
      url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.86.5188",
      note: "Journal abstract page: authors, LMU Munich affiliation, received 25 October 2000, published 28 May 2001, and the one-way description of the model.",
    },
    {
      title: "Measurement-based quantum computation with cluster states (arXiv:quant-ph/0301052)",
      url: "https://arxiv.org/abs/quant-ph/0301052",
      note: "Abstract and full text (PDF): 5-qubit rotation and 15-qubit CNOT layouts, adaptive measurement rule and byproducts, Clifford gates measured simultaneously, polynomial overhead, constant-time cluster preparation.",
    },
    {
      title: "Multi-party entanglement in graph states (arXiv:quant-ph/0307130)",
      url: "https://arxiv.org/abs/quant-ph/0307130",
      note: "Abstract: Schmidt-measure bounds, Pauli measurement rules, local-unitary equivalence, classification up to seven vertices; journal reference PRA 69, 062311 (2004).",
    },
    {
      title: "Experimental one-way quantum computing (arXiv:quant-ph/0503126)",
      url: "https://arxiv.org/abs/quant-ph/0503126",
      note: "Walther et al.: four-photon polarisation cluster state, four-qubit tomography, universal one- and two-qubit operations, Grover search; Briegel not an author.",
    },
    {
      title: "Fault-tolerant quantum computation with high threshold in two dimensions (arXiv:quant-ph/0610082)",
      url: "https://arxiv.org/abs/quant-ph/0610082",
      note: "Raussendorf and Harrington: 2D local fault-tolerant scheme with a 0.75% threshold per error source; used for the later-work and error-budget sections.",
    },
    {
      title: "Measurement-based quantum computation, review (arXiv:0910.1116)",
      url: "https://arxiv.org/abs/0910.1116",
      note: "Review by Briegel, Browne, Dür, Raussendorf and Van den Nest; arXiv date and Nature Physics DOI, and the scope of the review.",
    },
    {
      title: "Projective simulation for artificial intelligence (arXiv:1104.3787)",
      url: "https://arxiv.org/abs/1104.3787",
      note: "Abstract and dates: clip network, random-walk deliberation, link to embodied cognition and to quantum versions of reinforcement learning.",
    },
  ],
};
