import type { Person } from "../people";

export const person: Person = {
  slug: "richard-feynman",
  name: "Richard Feynman",
  born: "1918",
  died: "1988",
  birthplace: "New York, United States (Caltech’s 1988 obituary gives Far Rockaway, New York)",
  nationality: "Not stated in the sources we opened; born in New York and worked in the United States throughout his career",
  field: "Theoretical physics: quantum electrodynamics, the path-integral formulation of quantum mechanics and the physics of computation",
  affiliations: [
    "Massachusetts Institute of Technology (BSc 1939)",
    "Princeton University (PhD 1942)",
    "Los Alamos Laboratory, Manhattan Project (from 1943)",
    "Cornell University (1945–1950)",
    "California Institute of Technology (1950–1988)",
  ],
  era: "foundations",
  shortBio:
    "Caltech theorist who shared the 1965 Nobel Prize for quantum electrodynamics and, in a 1981 keynote, argued that only quantum computers could simulate nature efficiently.",
  whyTheyMatter:
    "Feynman never built a qubit or wrote a quantum algorithm. He contributed a precise question with a sharp argument attached. In his keynote at the 1981 Physics of Computation Conference, published in 1982, he showed why an ordinary computer needs an amount of memory that grows exponentially with the number of particles it tries to simulate, and why no local classical machine running on positive probabilities can reproduce the correlations of entangled photons. His conclusion was that a simulator of nature should itself be built from quantum parts. Fourteen years later Seth Lloyd proved the conjecture for local systems, and in 2023 a team running a 127-qubit IBM processor reported simulating a two-dimensional spin model, the kind of problem Feynman had in mind.",
  life: [
    { year: "1918", event: "Born on 11 May in New York; Caltech’s obituary names Far Rockaway, New York, as his birthplace." },
    { year: "1939", event: "Graduates from MIT with a BSc and begins graduate study at Princeton under John Wheeler." },
    { year: "1942", event: "Receives his Princeton PhD; the Department of Energy history notes that Eugene Wigner saw it through after Wheeler left for Chicago early that year." },
    { year: "1943", event: "Joins the new Los Alamos laboratory, attends its Planning Board meeting on 2 April and becomes a group leader in Hans Bethe’s Theoretical Division." },
    { year: "1945–1950", event: "Professor of theoretical physics at Cornell University, where he works with Bethe on quantum electrodynamics." },
    { year: "1948–1949", event: "Publishes the path-integral formulation of quantum mechanics (April 1948) and “Space-Time Approach to Quantum Electrodynamics” (September 1949)." },
    { year: "1950", event: "Visits Caltech as a visiting professor early in the year and accepts a permanent appointment later the same year." },
    { year: "1959", event: "Becomes Richard Chace Tolman Professor of Theoretical Physics at Caltech." },
    { year: "1965", event: "Shares the Nobel Prize in Physics with Sin-Itiro Tomonaga and Julian Schwinger, gives his Nobel Lecture on 11 December and is elected a Foreign Member of the Royal Society." },
    { year: "1981", event: "Gives the keynote at the Physics of Computation Conference at MIT’s Endicott House, 6–8 May; the written version is received by the journal on 7 May." },
    { year: "1982", event: "“Simulating Physics with Computers” appears in the International Journal of Theoretical Physics, volume 21." },
    { year: "1984–1986", event: "Gives a plenary talk on quantum mechanical computers at the 1984 CLEO/IQEC meeting; it appears in Optics News in February 1985 and in Foundations of Physics in June 1986." },
    { year: "1986", event: "Serves on the Presidential Commission on the Space Shuttle Challenger Accident and writes its Appendix F on Shuttle reliability." },
    { year: "1988", event: "Dies in Los Angeles on 15 February after an eight-year fight with a rare abdominal cancer." },
  ],
  story: [
    {
      heading: "New York, MIT and a doctorate at Princeton",
      paras: [
        "The Nobel Foundation records Richard P. Feynman’s birth on 11 May 1918 in New York. Caltech’s 1988 obituary places his birth in Far Rockaway, New York.",
        "He took a bachelor’s degree at the Massachusetts Institute of Technology in 1939. The US Department of Energy’s Manhattan Project history says he started at MIT in mathematics, tried electrical engineering briefly, and settled on physics. In 1939 he moved to Princeton for graduate work with John Archibald Wheeler.",
        "The partnership with Wheeler shaped the rest of his physics. In his Nobel Lecture Feynman described how, as a student, he wanted to rebuild electrodynamics so that a charge acts only on other charges and never on itself. That would remove the infinite self-energy that plagued the theory. He came to see that the idea clashed with radiation resistance, the recoil a radiating charge must feel if energy is to be conserved. Wheeler proposed that the recoil could come from waves sent backwards in time by the distant matter that absorbs the radiation. In their version half of each charge’s influence travels forward in time and half backward. Feynman said he “fell deeply in love” with the theory.",
        "The lecture explains that the theory could be written as a principle of least action involving only the paths of particles, with no separate field, and that this pushed him towards a space-time view of physics rather than the usual step-by-step Hamiltonian method, the energy function that ordinary quantum mechanics starts from. He completed his doctorate at Princeton in 1942. Caltech’s obituary says he did the PhD working with Wheeler. The Department of Energy history adds that Wheeler left for the Metallurgical Laboratory in Chicago early in 1942, and Eugene Wigner supervised the final stage.",
      ],
    },
    {
      heading: "Los Alamos, Cornell and the move to Caltech",
      paras: [
        "Early in 1943 Edwin McMillan, who was helping J. Robert Oppenheimer set up a weapons laboratory in New Mexico, recruited Feynman to Los Alamos. The Department of Energy history says he was among the first arrivals and attended the laboratory’s Planning Board meeting on 2 April 1943. Hans Bethe, head of the Theoretical Division, made him a group leader with four people under him at the age of 25. He worked on bomb efficiency, critical mass, implosion and neutron diffusion. With Bethe he derived a formula for the efficiency of a fission weapon. Caltech’s obituary, written in a lighter tone, says he divided his time between atomic physics and cracking safes.",
        "After the war he went to Cornell University, where the Nobel Foundation lists him as Professor of Theoretical Physics from 1945 to 1950. Bethe was also at Cornell, and Caltech’s obituary says the work that led to the Nobel Prize took about four years there. Both of his key theory papers, in 1948 and 1949, carry a Cornell address.",
        "Caltech’s obituary says he came to Pasadena as a visiting professor early in 1950 and accepted a permanent post later that year. He became the Richard Chace Tolman Professor of Theoretical Physics in 1959 and stayed at Caltech for the rest of his life. The obituary dates The Feynman Lectures on Physics to 1963 and records that in 1982 Caltech students voted him a teaching excellence award.",
        "The sources disagree on two small points. The Department of Energy page gives his birth date as 11 March 1918 and his place of death as Pasadena, while both the Nobel Foundation and Caltech give 11 May and Los Angeles. This profile follows the Nobel Foundation and Caltech.",
      ],
    },
    {
      heading: "Sum over histories: the path integral",
      paras: [
        "In his Nobel Lecture he recalled a beer party at which Herbert Jehle showed him a paper by Paul Dirac. Dirac had noticed that the amplitude for a particle to go from one point to another over a short time is related to the exponential of the classical Lagrangian. Feynman tried setting the two equal, found that the result reproduced the Schrödinger equation, and then pushed on to finite times.",
        "The 1948 paper in Reviews of Modern Physics states the full rule. Suppose an event can happen in several ways. Quantum mechanics assigns each way a complex number, an amplitude, and the probability of the event is the squared size of the sum of the amplitudes. For a particle travelling from one place and time to another, the “ways” are all the paths it could take. Each path contributes an amplitude of fixed size whose phase equals the classical action along that path divided by the reduced Planck constant ħ. Add the contributions of all paths ending at a given point and you get the wave function there. This obeys Schrödinger’s equation, so it is equivalent to the usual theory.",
        "Why does a thrown ball follow one path if every path counts? Because the phase is the action divided by ħ, and ħ is tiny. For a heavy object, neighbouring paths have actions that differ by enormous multiples of ħ, so their phases point in every direction and cancel. Only near the path of stationary action, the classical path, do nearby paths have almost equal phases and add up. For an electron the actions are comparable to ħ, many paths keep similar phases, and they interfere.",
        "This picture carries straight over to quantum circuits. A circuit applied to n qubits is a sum over computational paths: each sequence of intermediate bit strings contributes an amplitude, and the output probability is the squared size of the total. Interference between those paths, some adding and some cancelling, is what quantum algorithms exploit.",
      ],
      worked: {
        title: "How big is the phase? A ball against an electron",
        steps: [
          "Take a 1 g ball moving at 1 m/s for 1 s with no forces. Its classical action is the kinetic energy times the time: S = ½ × 0.001 kg × (1 m/s)² × 1 s = 0.0005 J·s.",
          "Divide by ħ = 1.055 × 10⁻³⁴ J·s: S/ħ ≈ 4.7 × 10³⁰ radians. A path that differs even slightly changes this phase by many full turns, so neighbouring paths cancel and only the classical path survives.",
          "Now take an electron (mass 9.11 × 10⁻³¹ kg) moving at 10⁶ m/s for 10⁻¹⁵ s, a distance of 1 nm. S = ½ × 9.11 × 10⁻³¹ × (10⁶)² × 10⁻¹⁵ ≈ 4.6 × 10⁻³⁴ J·s.",
          "S/ħ ≈ 4.3 radians, less than one full turn. Many different paths have phases within a radian or two of each other, so they add and interfere instead of cancelling.",
        ],
      },
    },
    {
      heading: "Diagrams, renormalisation and the 1965 Nobel Prize",
      paras: [
        "Quantum electrodynamics, the quantum theory of light and electrons, gave infinite answers when its corrections were calculated. Feynman’s Nobel Lecture describes how, after the Lamb shift measurement, he worked with Bethe on the electron’s self-energy and assembled a set of practical rules for writing down each term in the calculation, each drawn as a small diagram of particle lines.",
        "His 1949 Physical Review paper, received on 9 May 1949 and published on 15 September, does two things according to its abstract. First, it shows that the terms for complicated processes can be written much more simply by viewing the solutions in space and time. Second, it modifies how electrons interact at very short distances so that the matrix elements become finite, apart from vacuum polarisation, which is handled by a method suggested by Pauli and Bethe. Observable results agree with Julian Schwinger’s.",
        "From Wheeler he borrowed the idea that a positron can be treated as an electron moving backwards in time. The lecture says he went on to use that idea in his calculations, where a positron line can be drawn as an electron line running backwards in time.",
        "The Nobel Prize in Physics for 1965 was shared in equal thirds by Sin-Itiro Tomonaga, Julian Schwinger and Feynman “for their fundamental work in quantum electrodynamics”, a citation that also notes the work’s consequences for elementary particle physics. The Nobel Foundation lists his affiliation at the time as Caltech. He gave his Nobel Lecture, “The Development of the Space-Time View of Quantum Electrodynamics”, on 11 December 1965.",
        "The lecture is unusually candid about limits. Feynman said that many ideas he had loved, including the absorber theory that started him off, were not used in the final result, and that he remained doubtful whether renormalisation, the procedure of absorbing infinities into measured mass and charge, had really solved the underlying problem.",
      ],
    },
    {
      heading: "Endicott House, May 1981",
      paras: [
        "Simson Garfinkel’s 2021 history in MIT Technology Review sets out the background to the meeting. In 1961 Rolf Landauer of IBM had shown that erasing a bit of information must release a small amount of heat, tying computing to thermodynamics. Landauer hired Charles Bennett in 1972, and Bennett showed that a computer that works reversibly can avoid that entropy cost. At MIT, Edward Fredkin and Tommaso Toffoli were developing conservative logic, a reversible model of computation.",
        "Fredkin and Landauer co-sponsored the Physics of Computation Conference at MIT’s Endicott House on 6–8 May 1981. The article puts attendance at nearly 50 researchers, and the photograph caption lists 46 names, among them Toffoli and Paul Benioff. Fredkin asked Feynman to give the keynote. According to the article Feynman at first refused and then agreed once he was told he could talk about anything he liked.",
        "What he chose to talk about was whether a computer could simulate physics exactly, and in particular quantum physics. The written version, “Simulating Physics with Computers”, carries a received date of 7 May 1981, the second day of the meeting, and was published in the International Journal of Theoretical Physics, volume 21, issue 6/7, pages 467–488, in 1982.",
        "Garfinkel’s article argues that quantum computers would probably have remained an intellectual curiosity without Peter Shor’s factoring algorithm of 1994. Feynman’s paper did not propose a general-purpose quantum computer, did not offer an algorithm and did not address errors. Its value was narrower: simple counting arguments showing why classical simulation of quantum systems hits a wall, and a hint at the way around.",
      ],
    },
    {
      heading: "Why classical computers run out of room",
      paras: [
        "Feynman began by setting himself a rule. He wanted the number of computing elements to grow in proportion to the space-time volume of the physical system being simulated. In his words, “If doubling the volume of space and time means I’ll need an exponentially larger computer, I consider that against the rules (I make up the rules, I’m allowed to do that).” Classical physics passes this test: it is local and causal, so each cell of a simulated lattice only needs to know about its neighbours.",
        "Quantum mechanics gives probabilities. Feynman counts what it costs to calculate the full distribution. Put R particles on a lattice of N points. A complete description needs a number for every configuration, roughly N to the power R of them. Doubling the size of the region doubles both N and R, so the count does not double: it is squared and then some. He concluded that simulating nature by calculating probabilities directly breaks his rule.",
        "In qubit language, a register of n qubits is described by 2ⁿ complex amplitudes. Every extra qubit doubles the list. The table below gives the raw arithmetic. Thirty qubits need about 17 gigabytes, the memory of a well-equipped laptop. Fifty need about 18 petabytes, and sixty about 18 exabytes. Methods that exploit structure go further for some problems, but in general the wall is exponential.",
        "Feynman also considered a second option: a probabilistic classical computer that does not store the distribution but samples from it, producing outcomes with the same frequencies as nature. Repeat the experiment many times in the laboratory and in the machine, and the frequencies should agree within the usual statistical error, roughly the square root of the number of trials. Whether such a sampler can exist for quantum systems is where entanglement enters.",
      ],
      table: {
        caption: "Memory needed to store a general n-qubit state as a list of amplitudes, at 16 bytes per complex amplitude (two 64-bit numbers)",
        head: ["Qubits n", "Amplitudes 2ⁿ", "Memory"],
        rows: [
          ["10", "1,024", "16 kilobytes"],
          ["20", "about 1.05 million", "about 17 megabytes"],
          ["30", "about 1.07 billion", "about 17 gigabytes"],
          ["40", "about 1.10 × 10¹²", "about 18 terabytes"],
          ["50", "about 1.13 × 10¹⁵", "about 18 petabytes"],
          ["60", "about 1.15 × 10¹⁸", "about 18 exabytes"],
        ],
      },
      worked: {
        title: "Feynman’s N to the power R, doubled",
        steps: [
          "Start with a small lattice of N = 10 sites holding R = 5 particles, with any number allowed on a site. The number of configurations is about Nᴿ = 10⁵ = 100,000. A classical computer can list all of them.",
          "Double the volume, keeping the density the same: N = 20 sites and R = 10 particles. Now Nᴿ = 20¹⁰ ≈ 1.02 × 10¹³ configurations.",
          "The physical system grew by a factor of 2. The description grew by a factor of about 10¹³ ÷ 10⁵ = 10⁸, a hundred million.",
          "Double again to N = 40 and R = 20: Nᴿ = 40²⁰ ≈ 1.1 × 10³². No conceivable memory holds that many numbers.",
        ],
      },
    },
    {
      heading: "Negative probabilities and the 30-degree experiment",
      paras: [
        "Could a classical sampler using ordinary random numbers reproduce quantum statistics? Feynman’s answer is no, for two reasons.",
        "The first works with the Wigner function, a way of writing a quantum state that looks like a probability distribution. Its marginals, the totals obtained by summing over one variable, always give correct, non-negative probabilities for real measurements. But the underlying values can be negative. Feynman gives a spin-½ example with four quasi-probabilities of 0.6, −0.1, 0.3 and 0.2. They add up to 1 and every observable combination comes out non-negative, yet one entry is below zero. No random-number generator produces a negative frequency.",
        "The second argument is a version of Bell’s theorem, although the paper does not use that name. Two photons leave an atom in opposite directions and each meets a calcite crystal, which sends it into an ordinary (O) or extraordinary (E) beam depending on its polarisation. Feynman restricts the crystal angles to multiples of 30 degrees: 0, 30, 60, 90, 120 and 150. If the photons carried hidden instructions for every angle, like a card listing O or E for each setting, the two cards would have to match exactly, because measuring one photon at a given angle lets you predict the other at the same angle. Each card has three O and three E entries. Feynman checks the possible patterns and finds that, when the two crystals are set 30 degrees apart, the best a card can do is agree two-thirds of the time.",
        "Quantum mechanics predicts that the chance the photons agree when the crystals differ by 30 degrees is cos²(30°) = 3/4, and Feynman notes that experiments agree with this. Since 3/4 is larger than 2/3, no scheme of pre-assigned answers with positive probabilities can match nature.",
        "The paper closes with his best-known line: “nature isn’t classical, dammit, and if you want to make a simulation of nature, you’d better make it quantum mechanical, and by golly it’s a wonderful problem, because it doesn’t look so easy.”",
      ],
      worked: {
        title: "Telling 3/4 from 2/3 in a real experiment",
        steps: [
          "Quantum prediction for crystals 30 degrees apart: cos²(30°) = (√3 ÷ 2)² = 3 ÷ 4 = 0.75.",
          "Best classical card strategy, from Feynman’s count: 2 ÷ 3 ≈ 0.667. The gap is 0.75 − 0.667 ≈ 0.083.",
          "Suppose an experiment records 1,200 photon pairs at this setting. Quantum mechanics expects 0.75 × 1,200 = 900 agreements. The classical maximum is 0.667 × 1,200 = 800.",
          "The statistical spread of the quantum count is √(1,200 × 0.75 × 0.25) = √225 = 15 agreements.",
          "The difference of 100 agreements is 100 ÷ 15 ≈ 6.7 standard deviations, far beyond what chance could produce.",
        ],
      },
    },
    {
      heading: "The universal quantum simulator",
      paras: [
        "Feynman then turned the problem around: perhaps a computer built from quantum elements could simulate quantum systems naturally. Take a lattice of two-state systems, each site either occupied or empty. Describe it with operators that create a particle, remove a particle, count particles or do nothing. These operators can be written with the Pauli matrices that are now the everyday vocabulary of qubits.",
        "He was almost certain that such a spin-lattice simulator could imitate systems of bosons, particles such as photons that are happy to share a state. He was not sure it could handle fermions, particles such as electrons that obey the Pauli exclusion principle, and he left that open. He then posed the general problem as a question: “What, in other words, is the universal quantum simulator?” In modern terms: can some fixed class of controllable quantum systems be programmed to imitate any other efficiently?",
        "The proposal is a programme for quantum simulation: build a quantum system whose interactions can be adjusted to mimic the system you care about, then measure it. It is not a proposal for a general-purpose machine. Algorithms with large advantages for problems unrelated to physics, such as the factoring algorithm Peter Shor published in 1994, came from other people later.",
        "Feynman also raised an awkward point about time. A computer advances in discrete steps, so it cannot reproduce continuous time exactly. He speculated that time might be discrete on a scale smaller than 10⁻²⁷ seconds, and noted that cellular automata imitate time by stepping from one state to the next. The same question, how small each time step must be, returns in digital quantum simulation.",
        "When Seth Lloyd proved the result for local systems in 1996, he presented it in Science as confirming “Feynman’s 1982 conjecture, that quantum computers can be programmed to simulate any local quantum system”.",
      ],
    },
    {
      heading: "Quantum mechanical computers, 1984–1986",
      paras: [
        "Feynman returned to the subject in a plenary talk at the 1984 CLEO/IQEC meeting. Caltech’s library record says the talk appeared in the February 1985 issue of Optics News and was reprinted as “Quantum Mechanical Computers” in Foundations of Physics, volume 16, issue 6, pages 507–531, in June 1986. The Russian translation published in Uspekhi Fizicheskikh Nauk in August 1986 dates the talk to 19 June 1984.",
        "This paper is closer to a modern quantum computer than the 1982 one. Building on the reversible-computing ideas of Bennett, Fredkin and Toffoli, Feynman showed how to compute using only reversible logic. His primitives were NOT, CONTROLLED NOT, which flips a target bit when a control bit is 1, and CONTROLLED CONTROLLED NOT, which flips a target only when two controls are both 1. The last of these, now called the Toffoli gate, can produce AND, and the CONTROLLED NOT can copy a bit. Swaps and fan-outs follow. These correspond to the CNOT and Toffoli gates of quantum computing today.",
        "Reversible machines generate intermediate “garbage” bits. Feynman described the standard fix: copy the answer into a clean register, then run the machine backwards to restore the garbage to zeros.",
        "The quantum part of the paper is a Hamiltonian that runs a program. Each gate is written as an operator built from creation and annihilation operators. A row of program-counter sites holds a single “cursor”. The Hamiltonian is a sum of terms, each of which moves the cursor one site forward while applying one gate to the register, plus the reverse move. Left to evolve, the cursor hops along the program like a particle on a chain, applying gates as it goes. When the cursor reaches the end, the register holds the result.",
        "Feynman then estimated the energy cost of running such a machine imperfectly. If the cursor scatters with probability p per step, the free energy lost per step is roughly p times kT multiplied by the ratio of the minimum to the actual running time. Run slowly enough and the dissipation per step can be pushed towards zero, well below Landauer’s kT ln 2 for erasing a bit.",
      ],
      worked: {
        title: "Landauer’s limit at room temperature",
        steps: [
          "Landauer’s bound for erasing one bit is kT ln 2, where k = 1.381 × 10⁻²³ J/K is Boltzmann’s constant and T is the temperature.",
          "At room temperature, T = 300 K, so kT = 1.381 × 10⁻²³ × 300 ≈ 4.14 × 10⁻²¹ J.",
          "Multiply by ln 2 ≈ 0.693: kT ln 2 ≈ 2.87 × 10⁻²¹ J per erased bit, or about 0.018 electronvolts.",
          "A device erasing 10²⁰ bits per second at exactly this limit would dissipate 10²⁰ × 2.87 × 10⁻²¹ ≈ 0.29 W.",
          "Feynman’s reversible design erases nothing, so this floor does not apply; its loss is set by cursor scattering and driving speed instead.",
        ],
      },
    },
    {
      heading: "Appendix F: reliability arithmetic on the Space Shuttle",
      paras: [
        "In 1986 Feynman served on the Presidential Commission on the Space Shuttle Challenger Accident. Caltech’s obituary recalls his demonstration with an O-ring in ice water. His written contribution was Appendix F of the commission’s report, “Personal Observations on Reliability of Shuttle”.",
        "He found that estimates of the chance of losing a Shuttle ranged “from roughly 1 in 100 to 1 in 100,000”, with working engineers giving the higher figures and management the very low ones. He pointed out what the low figure means: one could launch a Shuttle every day for 300 years expecting to lose only one.",
        "For the solid rocket boosters he took the range safety officer’s data, 121 failures in nearly 2,900 flights, or 1 in 25 including early design errors, and suggested about 1 in 50 for mature rockets. For the main engines he reported estimates of 1 in 10,000 from Rocketdyne engineers, 1 in 300 from Marshall engineers and 1 in 100,000 from NASA management, while an independent consultant thought one or two per hundred reasonable. His own view was that unknown surprises alone kept the risk from falling below 1 in 500.",
        "He also criticised the reasoning that had treated partial erosion of O-rings, observed to one-third of the radius, as showing “a safety factor of three”. A real safety factor, he explained with the example of a bridge, is a margin designed in from the start: materials that can take several times the expected load without cracking. The O-rings were never meant to erode at all, so the erosion was “a clue that something was wrong”, not evidence of a margin. The appendix ends with the sentence: “For a successful technology, reality must take precedence over public relations, for nature cannot be fooled.”",
      ],
      worked: {
        title: "What the two ends of the estimate imply over 25 flights",
        steps: [
          "Take the engineers’ figure of 1 failure in 100 per flight. The chance of a single flight succeeding is 0.99, so the chance of 25 flights in a row all succeeding is 0.99²⁵ ≈ 0.778.",
          "That leaves a 1 − 0.778 ≈ 22% chance of at least one loss in 25 flights.",
          "Now take management’s figure of 1 in 100,000. The chance of 25 clean flights is 0.99999²⁵ ≈ 0.99975, so the chance of a loss is about 0.025%.",
          "Feynman’s booster figure shows how quickly risks combine: with 1 in 50 per booster and two boosters, the chance that at least one fails is 1 − 0.98² ≈ 0.040, about 1 in 25 per flight. The same arithmetic turns per-gate error rates into a circuit’s success probability.",
        ],
      },
    },
    {
      heading: "What the 1982 paper did not show",
      paras: [
        "It is easy to credit the 1982 paper with more than it contains.",
        "It did not prove that quantum computers are faster than classical ones. Feynman argued that the obvious classical methods, storing the full distribution or sampling it with positive probabilities, fail, and his photon example shows that one class of classical models cannot work at all. That is not the same as proving that no clever classical algorithm could simulate quantum systems efficiently.",
        "It did not give an algorithm. It gives no procedure for simulating a given Hamiltonian to a given accuracy, and no operation count. Lloyd supplied that in 1996.",
        "It did not settle fermions. Feynman said he was unsure whether his spin-lattice simulator could handle Fermi particles. Lloyd’s 1996 paper addressed the point, noting that keeping track of Fermi statistics costs at most an extra factor of N, where N is the number of particles.",
        "It did not discuss errors. A real quantum simulator is built from imperfect parts, and the paper says nothing about how small errors accumulate or how they could be corrected. Errors remain the central practical difficulty: the 2023 experiment described below relied on error mitigation precisely because its hardware was not error-corrected.",
        "It did not propose a universal quantum computer for arbitrary problems. Its focus was physics. Garfinkel’s history in MIT Technology Review suggests that without Shor’s 1994 algorithm quantum computers would likely have stayed an intellectual plaything.",
      ],
    },
    {
      heading: "How Lloyd answered the question in 1996",
      paras: [
        "Seth Lloyd, then at MIT’s Department of Mechanical Engineering, published “Universal Quantum Simulators” in Science on 23 August 1996. He began from the same counting problem that Feynman had described, noting that merely recording the state of a quantum system is exponentially hard, before even trying to integrate its equations of motion. He then showed that a quantum computer can be programmed to simulate any quantum system whose dynamics come from local interactions.",
        "The method is simple to describe. A local Hamiltonian is a sum of terms, each acting on only a few particles. Evolving under the whole sum is hard, but each term alone is easy. Split the total time t into many short slices. In each slice, apply the evolution for each term one after another. Because the terms do not commute, this ordering introduces a small error in each slice, but the error shrinks faster than the slice length, so making the slices shorter makes the total error as small as you like. This is the Trotter decomposition.",
        "Lloyd’s paper estimated the cost. The resources needed grow roughly in proportion to the number of variables in the system and to the length of time being simulated, so they grow only polynomially as the system gets larger. That satisfies Feynman’s rule.",
        "The paper also named candidate hardware. Lloyd wrote that ion-trap quantum logic devices of the kind being built by Christopher Monroe and colleagues could act as universal quantum simulators, and mentioned small-cavity quantum electrodynamics, quantum dots, photons, atoms and spins as other possibilities.",
      ],
      table: {
        caption: "From Feynman’s question to a quantum simulation at scale: dated milestones in the sources for this profile",
        head: ["Date", "Event", "Source"],
        rows: [
          ["6–8 May 1981", "Physics of Computation Conference at Endicott House; Feynman’s keynote", "MIT Technology Review, 2021"],
          ["1982", "“Simulating Physics with Computers”, IJTP vol. 21, pp. 467–488", "The published paper"],
          ["19 June 1984", "Plenary talk on quantum mechanical computers at CLEO/IQEC", "Uspekhi translation, 1986"],
          ["June 1986", "“Quantum Mechanical Computers”, Foundations of Physics vol. 16, pp. 507–531", "Caltech library record"],
          ["23 August 1996", "Lloyd proves the conjecture for local quantum systems", "Science vol. 273, pp. 1073–1077"],
          ["14 June 2023", "A team using an IBM processor reports a 127-qubit simulation of a 2D Ising model with 2,880 CNOT gates", "Nature vol. 618, pp. 500–505"],
        ],
      },
    },
    {
      heading: "Quantum simulation in practice: a 2023 snapshot",
      paras: [
        "Forty-two years after the Endicott House meeting, a paper in Nature on 14 June 2023 showed how far the idea had travelled: “Evidence for the utility of quantum computing before fault tolerance”, by 11 authors with Youngseok Kim and Andrew Eddins as joint first authors, run on an IBM processor. Its problem, the time evolution of a lattice of interacting spins, is exactly the kind Feynman had in mind.",
        "The team used a 127-qubit superconducting processor with fixed-frequency transmon qubits connected in a heavy-hexagon pattern, reporting median relaxation and coherence times of 288 and 127 microseconds. They simulated the two-dimensional transverse-field Ising model. Using the Trotter method, they ran up to 20 time steps, which amounted to 60 layers of two-qubit gates and 2,880 CNOT gates in total.",
        "Because the hardware is noisy and not error-corrected, they used error mitigation rather than error correction. Their method, zero-noise extrapolation, deliberately amplifies the noise in a controlled way, measures how the results change, and extrapolates back to an estimate of the zero-noise answer, using a learned model of the device’s noise.",
        "What they claimed should be stated precisely. The authors report accurate expectation values at a scale beyond brute-force classical simulation, and they report that two approximate classical methods based on tensor networks broke down in the strongly entangling regime while the quantum processor still gave correct results. They also state that they did not implement problems with proven speed-ups. Their claims concern a specific benchmark, and any claim that classical methods cannot catch up is open to challenge by improved classical algorithms.",
      ],
      table: {
        caption: "Numbers reported for the 2023 IBM Ising simulation (Nature 618, 500–505)",
        head: ["Quantity", "Reported value", "Simple check"],
        rows: [
          ["Qubits", "127", "2¹²⁷ ≈ 1.7 × 10³⁸ amplitudes for a full state vector"],
          ["Trotter steps", "up to 20", "60 layers ÷ 20 steps = 3 layers per step"],
          ["Two-qubit gate layers", "60", "same as above"],
          ["CNOT gates", "2,880", "2,880 ÷ 20 steps = 144 CNOTs per step"],
          ["Median T1 / T2", "288 μs / 127 μs", "coherence times of the device"],
          ["Error handling", "zero-noise extrapolation", "mitigation, not correction"],
        ],
      },
    },
  ],
  keyContributions: [
    {
      title: "Path-integral formulation of quantum mechanics",
      year: "1948",
      description:
        "Feynman showed that the amplitude for a particle to go from one point to another is a sum over every possible path, each weighted by a phase equal to its classical action divided by ħ. The 1948 Reviews of Modern Physics paper proved this equivalent to Schrödinger’s equation. The same picture describes quantum circuits, whose computational paths interfere.",
    },
    {
      title: "Space-time approach to quantum electrodynamics",
      year: "1949",
      description:
        "His 1949 Physical Review paper gave a simpler way to write down the terms of QED calculations, drawn as diagrams, and a short-distance modification that made results finite apart from vacuum polarisation. Observable predictions agreed with Schwinger’s. This work earned him a one-third share of the 1965 Nobel Prize in Physics with Tomonaga and Schwinger.",
    },
    {
      title: "The case for simulating physics with quantum computers",
      year: "1981–1982",
      description:
        "In his keynote at the 1981 Physics of Computation Conference, published in 1982, Feynman argued that classical computers need exponentially growing memory to describe quantum systems and that no local classical sampler with positive probabilities can reproduce entangled-photon correlations. He proposed building simulators from quantum parts and asked what the universal quantum simulator would be. Lloyd confirmed the idea for local systems in 1996.",
    },
    {
      title: "A Hamiltonian model of a reversible quantum computer",
      year: "1985–1986",
      description:
        "In “Quantum Mechanical Computers”, Feynman built computation from reversible NOT, CONTROLLED NOT and CONTROLLED CONTROLLED NOT gates, removed garbage bits by running the machine backwards, and designed a Hamiltonian in which a cursor hops along a program, applying one gate per step. He estimated that the energy lost per step could approach zero if the machine runs slowly.",
    },
  ],
  honors: [
    { year: "1954", name: "Albert Einstein Award" },
    { year: "1962", name: "Lawrence Award (E. O. Lawrence Award of the Atomic Energy Commission)" },
    { year: "1965", name: "Nobel Prize in Physics, shared with Sin-Itiro Tomonaga and Julian Schwinger" },
    { year: "1965", name: "Foreign Member of the Royal Society, London" },
    { year: "1982", name: "Teaching excellence award voted by Caltech students" },
  ],
  publications: [
    {
      title: "Space-Time Approach to Non-Relativistic Quantum Mechanics",
      year: "1948",
      venue: "Reviews of Modern Physics 20, 367",
      url: "https://journals.aps.org/rmp/abstract/10.1103/RevModPhys.20.367",
    },
    {
      title: "Space-Time Approach to Quantum Electrodynamics",
      year: "1949",
      venue: "Physical Review 76, 769",
      url: "https://journals.aps.org/pr/abstract/10.1103/PhysRev.76.769",
    },
    {
      title: "The Development of the Space-Time View of Quantum Electrodynamics (Nobel Lecture)",
      year: "1965",
      venue: "Nobel Foundation",
      url: "https://nobelprize.org/prizes/physics/1965/feynman/lecture",
    },
    {
      title: "Simulating Physics with Computers",
      year: "1982",
      venue: "International Journal of Theoretical Physics 21 (6/7), 467–488",
      url: "https://cqi.inf.usi.ch/qic/Feynman1982.pdf",
    },
    {
      title: "Quantum Mechanical Computers",
      year: "1986",
      venue: "Foundations of Physics 16 (6), 507–531 (first in Optics News, February 1985)",
      url: "https://authors.library.caltech.edu/records/q2nej-gkv15",
    },
    {
      title: "Personal Observations on Reliability of Shuttle (Appendix F)",
      year: "1986",
      venue: "Report of the Presidential Commission on the Space Shuttle Challenger Accident, Volume 2",
      url: "https://www.nasa.gov/history/rogersrep/v2appf.htm",
    },
  ],
  legacy: [
    "For quantum computing, Feynman’s legacy is a question and a rule. The rule is that a good simulator should grow in proportion to the system it simulates; the question is what kind of machine can meet that rule for quantum physics. Every claim of quantum advantage in simulation is, at bottom, a claim that a quantum device meets Feynman’s rule where classical methods do not.",
    "His path-integral picture gave quantum information theorists a way of thinking about circuits as sums over computational histories. That picture explains both why quantum algorithms can work, through interference between paths, and why classical simulation is hard in general, because the number of paths grows exponentially.",
    "The 1985–1986 paper on quantum mechanical computers put reversible logic, including what are now called the CNOT and Toffoli gates, into a Hamiltonian framework. It treated computing as the controlled time evolution of a physical system, with each gate a term in the Hamiltonian.",
  ],
  misconceptions: [
    {
      myth: "Feynman invented the quantum computer and designed the first quantum algorithm.",
      fact: "His 1982 paper proposed using quantum systems to simulate quantum physics and asked what a universal quantum simulator would be. It gave no algorithm. Others at the same 1981 meeting, including Paul Benioff, were also thinking about quantum computation, and Shor’s famous algorithm came in 1994.",
    },
    {
      myth: "Feynman proved that quantum computers are faster than classical computers for every problem.",
      fact: "His argument concerned simulating quantum systems. He showed that straightforward classical methods break down and that local classical samplers with positive probabilities cannot reproduce entangled-photon statistics. He did not prove a general speed-up, and the paper is silent on problems without physical content.",
    },
    {
      myth: "The line “Nature isn’t classical, dammit” comes from a memoir or an interview.",
      fact: "It is the closing sentence of “Simulating Physics with Computers”, published in the International Journal of Theoretical Physics in 1982, which records his 1981 keynote at the Physics of Computation Conference.",
    },
    {
      myth: "Feynman did his Nobel Prize work at Caltech.",
      fact: "Both of the key papers, the 1948 path-integral paper and the 1949 QED paper, carry a Cornell University address. He moved to Caltech in 1950, and Caltech was his affiliation when the prize was awarded in 1965.",
    },
  ],
  faq: [
    {
      q: "Why is Richard Feynman associated with quantum computing?",
      a: "In May 1981 he gave the keynote at the Physics of Computation Conference at MIT’s Endicott House. The written version, “Simulating Physics with Computers”, published in 1982, argued that classical computers need exponentially growing resources to simulate quantum systems and that a simulator built from quantum parts could avoid this. Seth Lloyd later proved the idea for local quantum systems, presenting it as confirming Feynman’s 1982 conjecture.",
    },
    {
      q: "What exactly did Feynman propose in 1982?",
      a: "He set a rule that a simulator should grow in proportion to the space-time volume of the system it imitates, showed that classical methods break this rule for quantum systems, and suggested using a lattice of quantum two-state systems, controlled by Pauli-matrix operators, as a simulator. He believed this would work for bosons, was unsure about fermions, and posed the general question of what the universal quantum simulator would be.",
    },
    {
      q: "Did Feynman invent the CNOT gate?",
      a: "Not on his own. In his 1985–1986 paper “Quantum Mechanical Computers” he used reversible NOT, CONTROLLED NOT and CONTROLLED CONTROLLED NOT gates, building on reversible-computing work by Charles Bennett, Edward Fredkin and Tommaso Toffoli. Those gates correspond to today’s CNOT and Toffoli gates. His new step was to build them into a Hamiltonian, a quantum system whose natural evolution carries out the program.",
    },
    {
      q: "What is the 2/3 versus 3/4 argument in his paper?",
      a: "Two photons from one atom pass through calcite crystals set at multiples of 30 degrees. If each photon carried a predetermined answer for every angle, the best possible agreement between detectors 30 degrees apart would be two-thirds. Quantum mechanics predicts cos²(30°), which is three-quarters, and experiments agree. Since three-quarters exceeds two-thirds, no local classical model with positive probabilities can reproduce nature.",
    },
    {
      q: "Did Feynman win a Nobel Prize?",
      a: "Yes. The Nobel Prize in Physics for 1965 was shared in equal thirds by Sin-Itiro Tomonaga, Julian Schwinger and Feynman “for their fundamental work in quantum electrodynamics”. His share rested on the space-time approach he published from Cornell in 1948 and 1949. The Nobel Foundation lists his affiliation at the time of the award as Caltech, and he delivered his Nobel Lecture in Stockholm on 11 December 1965.",
    },
    {
      q: "Who supervised Feynman’s PhD?",
      a: "He began graduate work at Princeton under John Wheeler in 1939, and Caltech’s obituary says he completed the PhD working with Wheeler. The US Department of Energy’s Manhattan Project history adds that Wheeler moved to the Metallurgical Laboratory in Chicago early in 1942 and that Feynman finished under Eugene Wigner.",
    },
    {
      q: "What did Feynman find in the Challenger investigation?",
      a: "In Appendix F of the commission’s report he showed that estimates of the chance of losing a Shuttle ranged from about 1 in 100, from working engineers, to 1 in 100,000, from management. He reworked solid-rocket failure rates from flight data, suggesting about 1 in 50 for mature rockets, and criticised treating partial O-ring erosion as a “safety factor of three”. He concluded that reality must take precedence over public relations.",
    },
    {
      q: "Did Feynman’s idea work in practice?",
      a: "Lloyd proved in 1996 that quantum computers can efficiently simulate local quantum systems. A 2023 Nature paper by a team using an IBM processor reported simulating a two-dimensional Ising model on 127 qubits with 2,880 CNOT gates and error mitigation, claiming accurate results beyond brute-force classical simulation. The authors note that they did not implement problems with proven speed-ups, so such claims remain open to classical challenge.",
    },
  ],
  famousQuote: {
    text: "Nature isn’t classical, dammit, and if you want to make a simulation of nature, you’d better make it quantum mechanical, and by golly it’s a wonderful problem, because it doesn’t look so easy.",
    source: "Richard P. Feynman, “Simulating Physics with Computers”, International Journal of Theoretical Physics 21 (1982), closing remarks",
  },
  related: [
    { label: "Quantum simulator", href: "/dictionary/quantum-simulator" },
    { label: "Hamiltonian simulation", href: "/dictionary/hamiltonian-simulation" },
    { label: "Trotter–Suzuki decomposition", href: "/algorithms/trotter-suzuki-decomposition" },
    { label: "State-vector simulator", href: "/dictionary/state-vector-simulator" },
    { label: "Reversible computing", href: "/dictionary/reversible-computing" },
    { label: "Toffoli and Fredkin gates", href: "/learn/toffoli-and-fredkin-gates" },
    { label: "Bell inequality", href: "/dictionary/bell-inequality" },
    { label: "Bell inequality lab", href: "/bell-inequality-lab" },
    { label: "Quantum error mitigation", href: "/dictionary/quantum-error-mitigation" },
    { label: "A short history of quantum computing", href: "/learn/a-short-history-of-quantum-computing" },
  ],
  relatedPeople: ["john-wheeler", "paul-benioff", "rolf-landauer", "charles-bennett", "tommaso-toffoli", "seth-lloyd"],
  reviewed: "December 2026",
  sources: [
    {
      title: "Richard P. Feynman: Facts (Nobel Prize in Physics 1965)",
      url: "https://www.nobelprize.org/prizes/physics/1965/feynman/facts/",
      note: "Nobel Foundation facts page: birth on 11 May 1918 in New York, death on 15 February 1988 in Los Angeles, Caltech affiliation at the time of the award, one-third prize share and the prize motivation.",
    },
    {
      title: "Richard P. Feynman: Biographical (Nobel Foundation)",
      url: "https://www.nobelprize.org/nobel_prizes/physics/laureates/1965/feynman-bio.html",
      note: "Degrees (MIT BSc 1939, Princeton PhD 1942), Princeton research assistantship 1940–1941, Cornell professorship 1945–1950, Caltech positions, awards of 1954 and 1962, Royal Society election in 1965, memberships and family details.",
    },
    {
      title: "The Development of the Space-Time View of Quantum Electrodynamics (Nobel Lecture)",
      url: "https://nobelprize.org/prizes/physics/1965/feynman/lecture",
      note: "Lecture of 11 December 1965: Wheeler absorber theory, Jehle and Dirac’s paper as the origin of the path integral, Wheeler’s positron idea, work with Bethe and his doubts about renormalisation; source of the “fell deeply in love” quote.",
    },
    {
      title: "Richard Feynman obituary, Engineering & Science (Caltech), Spring 1988",
      url: "https://calteches.library.caltech.edu/53/02/Obituaries.pdf",
      note: "Caltech’s obituary: birth in Far Rockaway, PhD with Wheeler, Los Alamos, Cornell with Bethe, arrival at Caltech in 1950, Tolman professorship from 1959, Feynman Lectures (1963), 1982 teaching award, O-ring demonstration, death in Los Angeles and cause.",
    },
    {
      title: "Richard Feynman, Manhattan Project history (US Department of Energy, OSTI)",
      url: "https://www.osti.gov/opennet/manhattan-project-history/People/Scientists/richard-feynman.html",
      note: "Princeton from 1939 under Wheeler, uranium recruitment in 1941, PhD completed under Wigner, Los Alamos from 1943 as a group leader in Bethe’s Theoretical Division. It gives 11 March as his birth date and Pasadena as place of death, which conflict with the Nobel and Caltech pages.",
    },
    {
      title: "Space-Time Approach to Non-Relativistic Quantum Mechanics, Rev. Mod. Phys. 20, 367 (1948)",
      url: "https://journals.aps.org/rmp/abstract/10.1103/RevModPhys.20.367",
      note: "APS abstract page: Cornell address, publication on 1 April 1948, and the sum-over-paths rule with phases set by the classical action, shown equivalent to Schrödinger’s equation.",
    },
    {
      title: "Space-Time Approach to Quantum Electrodynamics, Phys. Rev. 76, 769 (1949)",
      url: "https://journals.aps.org/pr/abstract/10.1103/PhysRev.76.769",
      note: "APS abstract page: received 9 May 1949, published 15 September 1949, Cornell address; simplified matrix elements, short-distance modification, Pauli–Bethe treatment of vacuum polarisation and agreement with Schwinger.",
    },
    {
      title: "Simulating Physics with Computers, Int. J. Theor. Phys. 21, 467–488 (1982), full text",
      url: "https://cqi.inf.usi.ch/qic/Feynman1982.pdf",
      note: "Full text of the paper: received 7 May 1981, volume 21 nos. 6/7, pages 467–488; the simulation rule, the N-to-the-R count, negative quasi-probabilities, the 30-degree photon argument (2/3 versus 3/4), bosons and fermions, and the exact closing quote.",
    },
    {
      title: "Tomorrow’s Computer, Yesterday (MIT Technology Review, 27 April 2021)",
      url: "https://www.technologyreview.com/2021/04/27/1021714/tomorrows-computer-yesterday/amp/",
      note: "Simson Garfinkel’s history of the Physics of Computation Conference: Endicott House, 6–8 May 1981, sponsors Fredkin and Landauer, nearly 50 attendees, Feynman’s initial refusal, and background on Landauer (1961) and Bennett (1972).",
    },
    {
      title: "Quantum Mechanical Computers, Foundations of Physics 16, 507–531 (1986), Caltech library record",
      url: "https://authors.library.caltech.edu/records/q2nej-gkv15",
      note: "Caltech Authors record: volume, issue, pages, June 1986 date, DOI and abstract, plus the note that the paper is based on a 1984 CLEO/IQEC plenary talk first printed in Optics News in February 1985.",
    },
    {
      title: "Quantum Mechanical Computers, Russian translation in Uspekhi Fizicheskikh Nauk (August 1986)",
      url: "https://ufn.ru/ufn86/ufn86_8/Russian/r868c.pdf",
      note: "Journal’s own copy of the translation, used for the technical content: reversible NOT, CNOT and Toffoli gates, garbage removal, cursor Hamiltonian and dissipation per step; its footnote dates the plenary talk to 19 June 1984.",
    },
    {
      title: "Personal Observations on Reliability of Shuttle, Appendix F (NASA history)",
      url: "https://www.nasa.gov/history/rogersrep/v2appf.htm",
      note: "Feynman’s appendix to the Challenger commission report: the 1 in 100 to 1 in 100,000 range, booster and main-engine estimates, the 300-years remark, the O-ring “safety factor of three” and the final sentence quoted here.",
    },
    {
      title: "Universal Quantum Simulators, Science 273, 1073–1077 (1996), by Seth Lloyd",
      url: "https://fab.cba.mit.edu/classes/862.22/notes/computation/Lloyd-1996.pdf",
      note: "Full text hosted by MIT: publication date 23 August 1996, the “Feynman’s 1982 conjecture” wording, time-slicing method and cost scaling, the factor of at most N for Fermi statistics, and candidate hardware including ion traps.",
    },
    {
      title: "Evidence for the utility of quantum computing before fault tolerance, Nature 618, 500–505 (2023)",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10266970/",
      note: "PubMed Central copy: 11 authors, published 14 June 2023; 127-qubit processor, median T1 and T2, 2D transverse-field Ising model, up to 20 Trotter steps, 60 layers and 2,880 CNOTs, zero-noise extrapolation, the authors’ claims and their caveat about proven speed-ups.",
    },
  ],
};
