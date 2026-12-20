import type { Person } from "../people";

export const person: Person = {
  slug: "rolf-landauer",
  name: "Rolf Landauer",
  born: "1927",
  died: "1999",
  birthplace: "Stuttgart, Germany",
  nationality: "Not stated in the sources checked: born in Germany, he lived in New York from 1938, served in the US Navy and worked in the United States for the rest of his life",
  field: "Condensed matter physics and the physics of computation: electrical conduction as transmission, and the thermodynamic cost of erasing information",
  affiliations: [
    "Harvard University (SB 1945, AM 1947, PhD in physics 1950)",
    "Lewis Laboratory, National Advisory Committee for Aeronautics, Cleveland (1950–1952)",
    "IBM Research, Poughkeepsie and later the Thomas J. Watson Research Center, Yorktown Heights, New York (1952–1999; IBM Fellow from 1969)",
  ],
  era: "foundations",
  shortBio:
    "IBM physicist who showed that erasing a bit has an unavoidable heat cost and who treated electrical conductance as the transmission of electrons between contacts.",
  whyTheyMatter:
    "Landauer gave two ideas that physicists still use every day. In 1957 he described the electrical conductance of a small structure in terms of how likely electrons are to get through it, an approach that became the standard language of nanoscale electronics once conductance steps were seen in 1988. In 1961 he argued that the only computing steps with an unavoidable heat cost are those that throw information away, at least kT ln 2 per erased bit. That separated logic from energy, opened the way to reversible computing, and resolved Maxwell’s demon. Quantum gates are reversible by nature, so his question of what physics charges for computing sits underneath quantum computing too. He was also one of its sharpest early critics.",
  life: [
    { year: "1927", event: "Born on 4 February in Stuttgart, Germany, to Karl and Anna Landauer." },
    { year: "1934", event: "His father, an architect and builder wounded in the First World War, dies of his war wounds." },
    { year: "1938", event: "Early in the year, at about age 11, his mother brings the family to New York to escape Nazi rule." },
    { year: "1943", event: "Graduates from Stuyvesant High School and enters Harvard College." },
    { year: "1945", event: "Receives an SB from Harvard on an accelerated schedule, then joins the US Navy as an electronic technician’s mate shortly after turning 18." },
    { year: "1947", event: "Receives an AM from Harvard while working on his doctorate, begun under Léon Brillouin and finished under Wendell Furry." },
    { year: "1950", event: "Completes his Harvard PhD in physics, marries Muriel Jussim and joins the NACA Lewis Laboratory in Cleveland." },
    { year: "1952", event: "Joins IBM’s recently founded research laboratory in Poughkeepsie, New York." },
    { year: "1957", event: "Publishes in the IBM Journal of Research and Development the scattering view of conduction later called the Landauer formula." },
    { year: "1961", event: "Publishes “Irreversibility and Heat Generation in the Computing Process”, the source of Landauer’s principle." },
    { year: "1961–1969", event: "Manages IBM research: director of physical sciences, then assistant director of research (sources give slightly different dates)." },
    { year: "1969", event: "Named an IBM Fellow and returns to his own research." },
    { year: "1978", event: "Elected to the National Academy of Engineering; elected to the National Academy of Sciences in 1988." },
    { year: "1991", event: "Publishes “Information is physical” in Physics Today." },
    { year: "1995", event: "Receives the APS Oliver E. Buckley Condensed Matter Prize; the IEEE Edison Medal follows in 1998." },
    { year: "1999", event: "Dies on 27 April in Briarcliff Manor, New York, of a brain tumour, still an IBM Fellow." },
  ],
  story: [
    {
      heading: "From Stuttgart to Harvard and the Navy",
      paras: [
        "Rolf William Landauer was born in Stuttgart on 4 February 1927. His National Academy of Sciences memoir, written by his IBM colleagues Charles Bennett and Alan Fowler, describes the family as prosperous, assimilated and Jewish. His father, Karl, an architect and builder, had been wounded in the First World War and died of those wounds in 1934; IBM’s history page places the death shortly after Hitler rose to power. His mother, Anna, once she understood what the Third Reich meant for Jewish families, brought the children to New York early in 1938, when Rolf was about 11. None of the sources checked for this profile states when, or whether, he became a US citizen, so no nationality is given here.",
        "He graduated from Stuyvesant High School in 1943, at 16 according to IBM, and entered Harvard College. On an accelerated schedule he took his bachelor’s degree, listed by the American Institute of Physics as an SB, in 1945. Shortly after his 18th birthday he joined the US Navy and trained as an electronic technician’s mate; the National Academy of Engineering tribute by Robert Keyes calls the service brief.",
        "Back at Harvard he took an AM in 1947 and a PhD in physics in 1950. The memoir says he began his thesis under Léon Brillouin, whose claim that measurement must cost energy Landauer’s line of work would help overturn, and finished it with Wendell Furry after Brillouin left. The thesis dealt with reflection in one-dimensional wave mechanics and with phase integral approximations, methods for following a wave through a slowly varying medium. A wave on a line, partly reflected and partly transmitted, is exactly the picture he would later use for electrons in a resistor. His fellow graduate students, the memoir notes, included Philip Anderson, Walter Kohn, Charles Slichter, Tom Lehrer and John Swanson.",
        "In 1950 he married Muriel Jussim; they had three children. The same year he joined the Lewis Laboratory of the National Advisory Committee for Aeronautics in Cleveland, a predecessor of NASA, where, according to the memoir, he studied conduction and diffusion in metals for an exploratory nuclear-powered aircraft project. In 1952 he moved with Swanson to IBM’s recently established research laboratory in Poughkeepsie, New York. He would stay at IBM for 47 years.",
      ],
    },
    {
      heading: "Running IBM research, then leaving management",
      paras: [
        "His early IBM work, according to the Keyes tribute and the Physics Today obituary, was on ferroelectric materials and semiconductors; the memoir counts 11 papers between 1953 and 1959. In the 1960s he spent most of his time managing. The sources agree on the shape of this period but not on every date, so the table shows them side by side. Roughly, he led IBM’s physical or solid state sciences work as the laboratory moved to Yorktown Heights, and later became one of the two most senior managers of the Research Division. The memoir adds that from 1963 he helped reorganise research at Yorktown, San Jose and Zurich under the division’s director, Gardner Tucker.",
        "His judgement shaped products. The memoir and the Keyes tribute say he pushed early work on the semiconductor injection laser, developed at IBM at about the same time as at General Electric and Bell Labs, and supported Peter Sorokin’s laser research. He also championed metal-oxide-semiconductor (MOS) transistors and large-scale integration; the memoir credits that push with helping IBM reach the world’s first viable n-channel technology by 1968, and IBM’s history page notes that MOSFET work became central to its later memory and microprocessors.",
        "In 1969 he became an IBM Fellow, free to choose his own research, and left line management, though the memoir says he went on leading task forces and acting as an ombudsman in personnel matters. Just before, in 1967, he wrote “Wanted: A Physically Possible Theory of Physics” for IEEE Spectrum, which the Keyes tribute lists. IBM’s page quotes the memoir’s verdict on his character: “He set high standards for his own work and expected (or rather hoped for) the same levels of honesty and taste in others.”",
      ],
      table: {
        caption: "Landauer’s IBM management roles as dated by four sources (they disagree slightly, so all are shown)",
        head: ["Source", "Physical or solid state sciences", "Senior division role", "IBM Fellow"],
        rows: [
          ["AIP Physics History Network", "Director, Physical Sciences, 1961–1966", "Assistant Director of Research, 1966–1969", "1969–1999"],
          ["NAE tribute (Keyes, 2001)", "Director, Solid State Sciences Department, 1962", "Assistant director of research, 1965", "1969"],
          ["Physics Today obituary", "Director, solid-state sciences department, 1962", "Assistant director of research, 1965", "Not dated"],
          ["NAS memoir (Bennett and Fowler, 2009)", "Head, Physical Sciences Department, by 1960", "Associate director of the Research Division, 1968", "1969"],
        ],
      },
    },
    {
      heading: "Conduction seen as transmission: the 1957 idea",
      paras: [
        "The textbook account of resistance starts with an electric field that pushes electrons, which bump into impurities and vibrating atoms until pushing and bumping balance. Resistance is then a property of the bulk, spread evenly along the wire. Landauer started elsewhere. In a 1957 paper in the IBM Journal of Research and Development, titled “Spatial Variations of Currents and Fields Due to Localized Scatterers in Metallic Conduction” according to the memoir, he looked at what happens around a single obstacle. It reflects some arriving electrons, charge piles up on one side and thins on the other, and that local charge produces the voltage drop. The resistance sits where the reflection happens.",
        "Turned around, this gives a new way to calculate conductance. Connect a sample to two large reservoirs of electrons at slightly different energies. Electrons leave each reservoir, enter the sample and either get through or bounce back; the current is the rate at which they make it across. Landauer and Yoseph Imry summarised the view in their 1999 Reviews of Modern Physics paper, “Conductance viewed as transmission”: rather than a response to a field, current can be seen as the result of carriers injected at the contacts and their chance of reaching the far end, a picture especially useful for the tiny samples of modern microfabrication.",
        "In 1957 almost nobody could make such samples. The Keyes tribute records that the theory appeared in expanded form in 1970, and the memoir says the 1957 and 1970 papers included a scaling rule for the resistance of disordered one-dimensional wires. In such a chain, reflections from many scatterers interfere and resistance grows much faster than length, an effect called localization that would return in his doubts about quantum computers. IBM’s history page also describes the 1957 work as a scattering approach to electromigration, the drift of metal atoms pushed by current, and the memoir mentions later electromigration studies with J. W. F. Woo. The Physics Today obituary says the 1995 Buckley Prize recognised the 1957 conductance work.",
      ],
    },
    {
      heading: "The Landauer formula in numbers",
      paras: [
        "For a narrow conductor that lets electrons through in separate channels, the modern formula reads G = (2e²/h) times the sum of the channels’ transmission probabilities, where e is the electron charge, h is Planck’s constant and the 2 counts spin. A perfectly transmitting channel contributes exactly 2e²/h, the conductance quantum, about 77.5 microsiemens or a resistance of about 12.9 kilohms, whatever the material.",
        "Landauer’s 1957 version differed, and the difference was instructive. Van Houten and Beenakker’s review of quantum point contacts gives his original single-channel expression as G = (2e²/h) × t/(1 − t), with t the transmission probability. It predicts infinite conductance when t = 1. Imry pointed out the missing piece: the resistance of the contacts. Feeding a single channel from a wide reservoir costs a finite resistance even if nothing inside scatters, and including it gives G = (2e²/h) × t. The two forms describe voltages measured in different places, across the scatterer or between the reservoirs. Van Houten and Beenakker sum up the lesson of the long debate as “conduction is transmission”, crediting the idea to Landauer’s 1957 paper.",
      ],
      worked: {
        title: "Worked example: conductance from transmission",
        steps: [
          "With e = 1.602 × 10⁻¹⁹ C and h = 6.626 × 10⁻³⁴ J s, 2e²/h = 7.75 × 10⁻⁵ S = 77.5 μS. Its inverse is 12,906 Ω.",
          "Two perfect channels give 155 μS (6.45 kΩ); three give 232 μS (4.30 kΩ). Each new channel adds one quantum, which is what produces steps.",
          "Compare the 1957 form, proportional to t/(1 − t), with the modern form, proportional to t. At t = 0.5: 1 quantum against 0.5. At t = 0.9: 9 against 0.9. At t = 0.99: 99 against 0.99.",
          "The 1957 form diverges as the scatterer disappears; the modern form saturates at one quantum, because the contact resistance h/2e² ≈ 12.9 kΩ remains.",
        ],
      },
      table: {
        caption: "Conductance and resistance of a constriction with N perfectly transmitting channels, from G = N × 2e²/h",
        head: ["Open channels N", "Conductance G (μS)", "Resistance R (kΩ)"],
        rows: [
          ["1", "77.5", "12.9"],
          ["2", "155.0", "6.45"],
          ["3", "232.4", "4.30"],
          ["4", "309.9", "3.23"],
        ],
      },
    },
    {
      heading: "1988: conductance steps and Büttiker",
      paras: [
        "For thirty years the formula was a theorist’s argument. In 1988 two groups made conductors short and clean enough to test it. Van Houten and Beenakker describe the work: a Delft and Philips team, van Wees and colleagues, in Physical Review Letters (volume 60, page 848), and a Cambridge team, Wharam and colleagues, in Journal of Physics C (volume 21, page L209). Both narrowed a two-dimensional electron gas with gate electrodes into a short constriction, a quantum point contact. As the gate voltage widened it, the conductance rose in steps close to whole multiples of 2e²/h, one step per newly opened channel.",
        "The steps were not perfect. The wide leads add a series resistance that cannot be pinned down exactly, and electrons scatter back at the abrupt ends of the constriction; a magnetic field suppresses this and sharpens the steps. For an ideal contact of realistic shape, the review estimates the remaining deviation from exact quantization at about 1%.",
        "Landauer’s IBM colleague Markus Büttiker extended the formula to many contacts. The review credits him with a theory of the quantum Hall effect built on this multi-reservoir version (Physical Review B 38, 9375, 1988), in which current flows in edge channels that cannot be backscattered. The memoir says Landauer’s scaling rule for one-dimensional wires became important for nanoelectronics and for edge-state conduction. The two men also worked together, with Thierry Martin, on about ten papers on how long a particle takes to tunnel through a barrier, a question with no single agreed answer. The memoir also mentions work on shot noise in 1993 and, with Büttiker, on solitons.",
      ],
    },
    {
      heading: "1961: why erasing a bit costs heat",
      paras: [
        "Landauer’s best-known paper asked whether a computer must turn a minimum amount of energy into heat for each logical operation. A common view, which he described in his 1991 Physics Today article, held that each logic step involves a degree of freedom carrying about kT of energy, k being Boltzmann’s constant and T the temperature, which must be dissipated every step. Others used the energy-time uncertainty relation to set a minimum cost for fast steps. He regarded these as rough estimates, not laws.",
        "His 1961 paper, “Irreversibility and Heat Generation in the Computing Process” (IBM Journal of Research and Development 5, pages 183–191, as Bennett cites it), separated two kinds of step. One-to-one operations, such as NOT or copying a bit onto a blank register, can always be undone. Many-to-one operations cannot: resetting a bit to 0 whatever it held maps two states onto one, and an AND gate’s output 0 has three possible inputs. Bennett’s later notes describe the key move as distinguishing information-bearing degrees of freedom, such as a bit’s switch position, from everything else, such as the vibrations of atoms in the device and its surroundings.",
        "A many-to-one step shrinks the number of states the information-bearing part can occupy. The second law does not allow the total to shrink, so the lost possibilities must reappear as disorder elsewhere, which means heat. Lutz and Ciliberto’s 2015 Physics Today account puts it simply: copying is one-to-one and can in principle be done without heat, while erasure does not conserve phase-space volume and is dissipative. For a bit equally likely to be 0 or 1, the second law gives at least kT ln 2 of heat per bit erased; Landauer’s 1991 article writes the step as ΔQ = TΔS with an entropy change of k ln 2. The unavoidable cost attaches to forgetting, not to computing as such.",
      ],
      worked: {
        title: "Worked example: the Landauer bound at four temperatures",
        steps: [
          "E = kT ln 2, with k = 1.380649 × 10⁻²³ J/K and ln 2 = 0.693.",
          "At 300 K: kT = 4.14 × 10⁻²¹ J, so E = 2.87 × 10⁻²¹ J, or 0.0179 eV after dividing by 1.602 × 10⁻¹⁹ J/eV. Lutz and Ciliberto quote about 3 × 10⁻²¹ J.",
          "At 77 K (liquid nitrogen): 7.37 × 10⁻²² J. At 4.2 K (liquid helium): 4.02 × 10⁻²³ J. At 15 mK, an illustrative dilution refrigerator temperature: 1.44 × 10⁻²⁵ J, about 0.9 μeV.",
          "Erasing a gigabyte (8 × 10⁹ bits) at 300 K costs at least 8 × 10⁹ × 2.87 × 10⁻²¹ J = 2.3 × 10⁻¹¹ J, a floor set by principle rather than engineering.",
        ],
      },
      table: {
        caption: "Minimum heat to erase one bit, E = kT ln 2",
        head: ["Setting", "Temperature", "E (joules)", "E (electronvolts)"],
        rows: [
          ["Room temperature", "300 K", "2.87 × 10⁻²¹", "1.79 × 10⁻²"],
          ["Liquid nitrogen", "77 K", "7.37 × 10⁻²²", "4.60 × 10⁻³"],
          ["Liquid helium", "4.2 K", "4.02 × 10⁻²³", "2.51 × 10⁻⁴"],
          ["Dilution refrigerator", "0.015 K", "1.44 × 10⁻²⁵", "8.96 × 10⁻⁷"],
        ],
      },
    },
    {
      heading: "Reversible computing: avoiding the bill",
      paras: [
        "If only erasure has an unavoidable cost, a computer that never erases might have no minimum cost per step. Landauer’s IBM colleague Charles Bennett showed how in “Logical Reversibility of Computation”, published in the same journal in 1973 (volume 17, pages 525–532). In his later notes Bennett states the result: any deterministic computation can be reprogrammed as logically reversible steps, provided it keeps a copy of its input. IBM’s history page records that Landauer engaged seriously with this proposal.",
        "Landauer’s 1991 article explains such machines. Gates like AND and OR are embedded in larger reversible functions that keep the extra information, which he called history or garbage. When the answer is ready it is copied, and the computation is run backwards to unwind the garbage. At worst, what finally has to be erased scales with the size of the program and input, not with the number of steps.",
        "He insisted that reversible does not mean free. In the same article a computation drifts along its track under a small forward push against friction, with dissipation proportional to speed: go slower, waste less, with no fixed floor. His examples include time-modulated potential wells, in which a bit is copied into a neighbouring well and later uncopied back to a standard state, which is not erasure. He also lists Fredkin’s balls pushed through pipes, Likharev’s Josephson junction circuits and Feynman’s wave packets on a lattice.",
        "Reversibility is also the bridge to quantum computing. Quantum gates are unitary and can always be undone, so a quantum circuit is reversible by construction. When a quantum algorithm evaluates an ordinary function, it must keep its scratch work and then uncompute it so that leftover garbage does not spoil interference: the same compute, copy, uncompute pattern, used for a different reason.",
      ],
    },
    {
      heading: "Maxwell’s demon pays when it forgets",
      paras: [
        "In 1867 Maxwell imagined a being at a trapdoor between two chambers of gas, letting fast molecules one way and slow ones the other, so that one side heats up without any work being done. In 1929 Szilard reduced the puzzle to one molecule in a box: knowing which half holds the molecule lets the demon extract at most kT ln 2 of work per bit, as Lutz and Ciliberto explain.",
        "The long-standing answer, associated with Brillouin and Dennis Gabor, was that acquiring the information costs at least as much as the work gained. Landauer’s principle moved the bill. Bennett argued in 1982 that measurement can be done reversibly, as a copy into a blank memory. What the demon cannot avoid is resetting that memory to measure again, and the reset is erasure. Lutz and Ciliberto note that Roger Penrose made a similar argument about a decade earlier, and Bennett’s notes add that Szilard’s own mathematics put the entropy increase in the resetting step. The NAS memoir credits Landauer, Bennett and others with establishing that erasing information, not acquiring it, keeps the demon within the second law.",
      ],
      worked: {
        title: "Worked example: balancing the books on a Szilard engine",
        steps: [
          "At T = 300 K, kT = 4.14 × 10⁻²¹ J.",
          "The demon records which half holds the molecule, one bit, by a reversible copy: no cost in principle.",
          "The molecule expands isothermally from half the box to all of it, delivering work kT ln 2 = 2.87 × 10⁻²¹ J drawn from the surroundings as heat.",
          "To start again, the demon resets its random one-bit record, releasing at least kT ln 2 = 2.87 × 10⁻²¹ J of heat.",
          "Net work per cycle is at most zero. The second law survives, with the payment made at erasure, not measurement.",
        ],
      },
    },
    {
      heading: "Communication, measurement and noise",
      paras: [
        "Many believed, following Claude Shannon’s analysis of communication channels, that sending a bit costs at least kT ln 2. In a 1988 Nature review, “Dissipation and noise immunity in computation and communication” (volume 335, pages 779–784), Landauer argued that only steps that discard information carry a fundamental bound, and that such steps can be avoided in transmitting information. The memoir records his favourite counterexample, magnetic tape: write the message, carry the tape, read it. His 1991 article adds a letter in the post and a floppy disk, and says Shannon’s figure applies to a particular kind of channel, a linear one with added noise.",
        "He cared just as much about noise. Thermal agitation can kick a bit into the wrong state. The 1991 article explains that strong biasing forces and slow operation can make the error probability as small as desired, but not zero, and that errors can be caught by running three copies and comparing them, with the cost of discarding errors scaling with the error rate rather than the speed. A bistable well is robust because it is nonlinear: small disturbances are pulled back to the nearest stable state. Schemes without that restoring behaviour let errors accumulate, a test he applied to every new proposal. For illustration, the textbook Boltzmann factor exp(−E/kT) shows how fast thermal errors fall as a barrier E rises: about 2 × 10⁻⁹ for a 20 kT barrier and 4 × 10⁻¹⁸ for 40 kT.",
      ],
    },
    {
      heading: "Testing the principle in the laboratory",
      paras: [
        "At about 3 × 10⁻²¹ J at room temperature, the bound sat far below anything a practical device dissipated, and for half a century it was argued about rather than measured. In 2012 Bérut and colleagues, a group at the École Normale Supérieure de Lyon that included Sergio Ciliberto, reported a measurement in Nature (volume 483, page 187). Lutz and Ciliberto describe it: a single colloidal particle held by two strongly focused laser beams formed a double well whose sides encode 0 and 1. To erase, the team lowered the barrier, tilted the potential with a flow driven by a piezoelectric device, and raised the barrier again, so the particle ended on one side whatever its start. The heat, computed from the measured trajectory, approached but always stayed above the Landauer bound as erasure was slowed. They list further tests, including a feedback-trap experiment by Jun, Gavrilov and Bechhoefer in Physical Review Letters in 2014.",
        "J. Hong, B. Lambson, S. Dhuey and J. Bokor, at the University of California, Berkeley and Lawrence Berkeley National Laboratory, took the test to memory technology, posting results to arXiv in November 2014. They erased bits in arrays of single-domain Permalloy nanomagnets, each under 100 nm across and 400 nm apart, read with the magneto-optic Kerr effect, and report dissipation consistent with the limit within two standard deviations, attributing the excess mainly to lithographic variation.",
        "These experiments confirm the principle where it was stated: slow operations near equilibrium. Lutz and Ciliberto note that today’s chips still generate heat several orders of magnitude above the limit, and cite a projection that CMOS switching energy could reach it around 2035, a forecast rather than a result.",
      ],
      table: {
        caption: "Selected laboratory tests of Landauer’s bound (kT ln 2 = 0.69 kT)",
        head: ["Year", "Group", "System", "Reported result"],
        rows: [
          ["2012", "Bérut and colleagues (ENS Lyon), Nature 483", "Colloidal particle in a laser double well", "Heat approaches the bound from above for slow erasure"],
          ["2014", "Jun, Gavrilov, Bechhoefer, Phys. Rev. Lett. 113", "Colloidal particle in a feedback trap", "Listed by Lutz and Ciliberto among confirming tests"],
          ["2014", "Hong, Lambson, Dhuey, Bokor (Berkeley), arXiv", "Permalloy nanomagnets at 300 K", "(4.2 ± 0.9) zJ = (1.0 ± 0.22) kT; (6.09 ± 1.43) zJ = (1.45 ± 0.35) kT"],
        ],
      },
      worked: {
        title: "Worked example: how close did the nanomagnets come?",
        steps: [
          "At 300 K, kT = 4.14 zJ (1 zJ = 10⁻²¹ J), so the limit kT ln 2 = 2.87 zJ.",
          "The first reported result, 6.09 zJ, is 6.09 / 4.14 = 1.47 kT (the paper gives 1.45 kT), or 6.09 / 2.87 = 2.1 times the limit.",
          "The second, 4.2 zJ, is 1.01 kT, or 1.46 times the limit.",
          "With uncertainties of about ± 0.35 kT and ± 0.22 kT, each sits roughly two standard deviations above 0.69 kT, hence “consistent with” rather than “equal to” the bound.",
        ],
      },
    },
    {
      heading: "A demanding critic of quantum computing",
      paras: [
        "Landauer was among the first to ask whether a computer could run entirely by coherent quantum evolution, and among the most persistent doubters that it would work in practice. His 1991 article treats Paul Benioff’s Hamiltonian models, which showed that the uncertainty principle forces no energy cost per step, as an important result. But it also explains a problem he kept returning to. A computation driven by a fixed Hamiltonian, as in Richard Feynman’s proposal, behaves like a wave on a track; small imperfections reflect part of it, and in one dimension many reflections interfere so that the wave localizes and the computation can turn back. Occasional dissipative events might be needed to keep it moving, and he concluded that fully coherent, dissipation-free quantum computation might be unachievable, perhaps even undesirable.",
        "In a 1996 Physics Letters A paper, “The physical nature of information”, he wrote that the practical usefulness of superpositions of information-bearing states needed to be understood, and gave a pessimistic assessment of quantum parallelism. The NAS memoir says he was at first hostile because quantum computing seemed to need unattainable perfection in hardware, but that after the threshold theorems of quantum error correction, which show that errors below a certain rate can be corrected faster than they build up, he became a “reluctant supporter”.",
        "His scepticism was general. The memoir lists optical computing, logic built from threshold devices such as Esaki diodes and Josephson junctions, and catastrophe theory among the fashions he opposed, and he wrote essays titled “Nanostructure Physics: Fashion or Depth?” (1989) and “Advanced Technology and Truth in Advertising” (1990). The same 1991 article offers one hopeful note: quantum mechanics sets no obvious limit on the spatial density of storage.",
      ],
      worked: {
        title: "Worked example: tunnelling transfer time in Landauer’s quantum well",
        steps: [
          "The 1991 article describes a particle tunnelling between two coupled wells in a time of roughly πħ/ΔE, where ΔE is the energy splitting of the coupled states.",
          "With ħ = 6.582 × 10⁻¹⁶ eV s, πħ = 2.07 × 10⁻¹⁵ eV s.",
          "For ΔE = 1 μeV: t = 2.07 × 10⁻¹⁵ / 10⁻⁶ = 2.1 × 10⁻⁹ s, about 2 ns. For ΔE = 10 μeV, about 0.2 ns.",
          "A 1 μeV splitting is close to the erasure bound at 15 mK (0.9 μeV) in the earlier table, one way to see why such coherent devices must be very cold.",
        ],
      },
    },
    {
      heading: "What the principle does not say",
      paras: [
        "The principle is often quoted more strongly than Landauer stated it. It does not say every computation dissipates kT ln 2 per step; his 1991 article opens by saying there is no unavoidable energy cost per step. It says that erasing a bit, or any other many-to-one step, must release at least that much heat, and that one-to-one operations can in principle cost as little as one likes if done slowly. The bound also concerns random data: Bennett explains that erasing a bit whose value is already known is like letting a gas expand freely, while erasing a random bit carefully can be thermodynamically reversible.",
        "It has had serious critics. Bennett’s notes single out John Earman and John Norton’s argument that the principle is either unnecessary or insufficient to exorcise Maxwell’s demon, because it cannot be proved independently of the second law, as the objection of greatest merit. He concedes that in one sense the principle is “a trivial and obvious restatement of the Second Law”, but argues that it still tells physicists exactly where the second law bites in an information-processing device. He also notes a subtler form of erasure: whenever two computational paths merge into the same state, information is lost as surely as in an explicit reset.",
        "Nor is the bound a prediction of what real machines use. Speed costs energy, and conventional computers erase information at almost every step, so practical hardware sits far above kT ln 2. The laboratory tests reached the bound only in the limit of slow erasure, and every faster cycle cost more. The principle is best read as a statement about where an unavoidable cost lies, not as an estimate of how much a given device will spend.",
      ],
    },
    {
      heading: "Information is physical",
      paras: [
        "The phrase most linked to Landauer is the title of his 1991 article. IBM’s history page quotes him saying information is “inevitably physical”, and the memoir glosses the idea as the view that every bit must be embodied in physical apparatus. From it he drew demanding conclusions: physics limits what can be computed, stored and sent, and the resources of the universe cap information processing. His 1996 paper speculated that the laws of physics are themselves algorithms for handling information, which must be executable in our universe, and the 1991 article questioned whether real numbers of unlimited precision are physically meaningful, since computing π to ever more places would need unlimited memory. He presented these as speculations, and the 1991 article notes that John Wheeler’s view, tying physical law to observation and to the history of the universe, was related but different. The thread goes back at least to his 1967 IEEE Spectrum article, whose title asked for a physically possible theory of physics.",
        "For quantum computing the slogan is practical advice. A qubit is a physical object whose information leaks into its surroundings, and a quantum computer still erases: resetting ancilla qubits and discarding error syndromes throws information away, and the heat must be carried off by the refrigerator.",
        "Landauer died on 27 April 1999 in Briarcliff Manor, New York, of a brain tumour, at 72, still an IBM Fellow, by then emeritus. A special issue of Superlattices and Microstructures had marked his 70th birthday in 1998. Bennett, quoted on IBM’s page from a New York Times obituary, said he did more than anyone else “to establish the physics of information processing as a serious subject for scientific inquiry”.",
      ],
    },
  ],
  keyContributions: [
    {
      title: "Landauer formula for conductance",
      year: "1957",
      description:
        "Treated conductance as the probability that electrons injected at one contact reach the other. In its corrected modern form, G = (2e²/h) times the sum of channel transmissions, it predicts steps of about 77.5 μS per open channel, seen in quantum point contacts in 1988. It became a standard way to describe transport through nanostructures and was recognised by the 1995 Buckley Prize.",
    },
    {
      title: "Landauer’s principle",
      year: "1961",
      description:
        "Argued that logically irreversible operations, which merge several states into one, must release at least kT ln 2 of heat per erased random bit, about 2.9 × 10⁻²¹ J at room temperature, while one-to-one operations have no unavoidable cost. It separated the logic of computing from its energy cost, and laboratory tests from 2012 onwards confirmed it for slow erasure near equilibrium.",
    },
    {
      title: "Groundwork for reversible computing",
      year: "1961–1991",
      description:
        "By locating the unavoidable cost in erasure, the 1961 paper raised the question Bennett answered in 1973: computing can avoid erasure altogether. Landauer engaged with that answer and later explained reversible machines in detail, showing their dissipation falls with speed and has no fixed floor. The same compute, copy and uncompute pattern now appears in quantum circuits.",
    },
    {
      title: "Resolution of Maxwell’s demon",
      year: "1961–1982",
      description:
        "His principle, developed by Bennett in 1982, moved the cost of Maxwell’s demon from measurement to memory reset. Measurement can be a reversible copy, but the demon must erase its records to keep working, and that costs at least the kT ln 2 per bit it gains from a Szilard engine. The NAS memoir credits Landauer, Bennett and others with this account.",
    },
    {
      title: "Critical analysis of quantum computation",
      year: "1991–1996",
      description:
        "Identified problems a fully coherent quantum computer would face: localization that could turn a computation back, accumulating small errors and the demand for perfect parts. He was pessimistic about quantum parallelism in 1996, then became, as his memoir puts it, a reluctant supporter once error correction threshold theorems appeared. His questions became part of the field’s engineering checklist.",
    },
  ],
  honors: [
    { year: "1969", name: "IBM Fellow" },
    { year: "1978", name: "Elected member, National Academy of Engineering" },
    { year: "1988", name: "Elected member, National Academy of Sciences" },
    { year: "1992", name: "Stuart Ballantine Medal, Franklin Institute" },
    { year: "1993", name: "Centennial Medal, Harvard University" },
    { year: "1995", name: "Oliver E. Buckley Condensed Matter Prize, American Physical Society" },
    { year: "1998", name: "Edison Medal, IEEE" },
  ],
  publications: [
    {
      title: "Spatial Variations of Currents and Fields Due to Localized Scatterers in Metallic Conduction",
      year: "1957",
      venue: "IBM Journal of Research and Development 1, 223",
    },
    {
      title: "Irreversibility and Heat Generation in the Computing Process",
      year: "1961",
      venue: "IBM Journal of Research and Development 5, 183–191",
    },
    {
      title: "Dissipation and noise immunity in computation and communication",
      year: "1988",
      venue: "Nature 335, 779–784",
      url: "https://www.nature.com/articles/335779a0.pdf",
    },
    {
      title: "Information is physical",
      year: "1991",
      venue: "Physics Today 44(5), 23–29",
      url: "https://physicstoday.aip.org/features/information-is-physical",
    },
    {
      title: "The physical nature of information",
      year: "1996",
      venue: "Physics Letters A (published 15 July 1996)",
      url: "https://research.ibm.com/publications/the-physical-nature-of-information",
    },
    {
      title: "Conductance viewed as transmission (with Yoseph Imry)",
      year: "1999",
      venue: "Reviews of Modern Physics 71, S306–S312",
      url: "https://scilit.com/publications/77dad252aa48d760ba03db7d6144004f",
    },
  ],
  legacy: [
    "Landauer’s 1961 principle is the starting point of the modern thermodynamics of information; Bennett’s notes call it the basic principle of that subject. The experiments that began in 2012 with a single particle in a laser trap turned it from an argument into a measured result, and it is now the standard reference point for the energy cost of memory, measurement and feedback in microscopic machines.",
    "His 1957 view of conduction as transmission became the usual description of electrical transport in small structures once quantum point contacts showed conductance steps in 1988, and Büttiker’s multi-terminal extension explained the precision of the quantum Hall effect.",
    "For quantum computing his legacy is double. Reversibility, which his principle made central, is built into every quantum gate. His scepticism about errors, signal restoration and perfect parts framed questions that quantum error correction and fault tolerance had to answer before he called himself a supporter.",
  ],
  misconceptions: [
    {
      myth: "Landauer showed that every logic operation must dissipate at least kT ln 2.",
      fact: "Only logically irreversible steps, such as erasing a bit, carry that minimum. One-to-one operations can in principle be done with arbitrarily little dissipation if run slowly, the basis of reversible computing.",
    },
    {
      myth: "The Landauer bound explains why today’s computers get hot.",
      fact: "The bound is about 3 × 10⁻²¹ J per bit at room temperature, and Lutz and Ciliberto note that real chips still dissipate several orders of magnitude more. It is a floor set by physics, not a description of current hardware.",
    },
    {
      myth: "Maxwell’s demon is defeated because measuring a molecule costs energy.",
      fact: "Measurement can be a reversible copy into a blank memory. The cost that saves the second law comes when the demon erases its memory to measure again.",
    },
    {
      myth: "Landauer opposed quantum computing to the end.",
      fact: "He was an early, sharp critic, but his NAS memoir says he became a reluctant supporter after the threshold theorems of quantum error correction.",
    },
  ],
  faq: [
    {
      q: "What is Landauer’s principle in simple terms?",
      a: "Forgetting has a price. Any operation that merges several possible states of a memory into one, such as resetting a bit to 0 whatever it held, must push at least kT ln 2 of heat into the surroundings per random bit erased, about 2.9 × 10⁻²¹ joules at room temperature. Operations that keep enough information to be undone have no such minimum. Landauer published the argument in 1961.",
    },
    {
      q: "What is the Landauer formula for conductance?",
      a: "It gives the conductance of a small conductor from the probability that electrons get through it: 2e²/h, about 77.5 microsiemens, times the sum of the transmission probabilities of its channels. Landauer introduced the idea in 1957; Imry later added the contact resistance missing from the original. Quantum point contact experiments in 1988 showed the predicted steps.",
    },
    {
      q: "Did Landauer work on quantum computers?",
      a: "He worked on the physics beneath them and was one of their sternest critics. By 1991 he had warned that localization and accumulated errors could stop a coherent quantum computer, and in 1996 he was pessimistic about quantum parallelism. His NAS memoir says he became a reluctant supporter once error correction threshold theorems showed errors could be controlled.",
    },
    {
      q: "What nationality was Rolf Landauer?",
      a: "None of the sources checked states his citizenship, so it is not given here. They record that he was born in Stuttgart in 1927, moved with his family to New York in 1938 to escape Nazi rule, served in the US Navy in 1945, and lived and worked in New York State until his death in 1999.",
    },
    {
      q: "Has Landauer’s principle been tested experimentally?",
      a: "Yes. In 2012 a Lyon team erased a bit stored in a colloidal particle held in a laser double well and found the heat released approached the bound from above as erasure slowed. Later tests used a feedback trap and Permalloy nanomagnets; the Berkeley team reported about 1.0 to 1.45 kT at 300 K, consistent with the 0.69 kT bound within two standard deviations.",
    },
    {
      q: "How does the principle relate to reversible computing?",
      a: "If only erasure has an unavoidable cost, a computer that never erases could work with no minimum energy per step. Bennett showed in 1973 that any deterministic computation can be made logically reversible by keeping intermediate results and then uncomputing them. Landauer explained that such machines still dissipate energy in proportion to speed, but with no fixed floor.",
    },
    {
      q: "What did Landauer mean by “information is physical”?",
      a: "That information always sits in some physical state, such as a charge, a magnetisation or a particle’s position, and so obeys the laws of physics. The idea explains why erasure has a thermodynamic cost and why the universe’s resources limit computing. In 1996 he speculated further that physical laws are themselves algorithms for handling information.",
    },
    {
      q: "What honours did Rolf Landauer receive?",
      a: "The sources list election to the National Academy of Engineering in 1978 and the National Academy of Sciences in 1988, the Franklin Institute’s Stuart Ballantine Medal in 1992, Harvard’s Centennial Medal in 1993, the APS Oliver E. Buckley Condensed Matter Prize in 1995 and the IEEE Edison Medal in 1998, plus undated fellowships and an honorary Technion degree.",
    },
  ],
  famousQuote: {
    text: "There are no unavoidable energy consumption requirements per step in a computer.",
    source: "Rolf Landauer, “Information is physical”, Physics Today 44(5), May 1991 (opening sentence of the abstract)",
  },
  related: [
    { label: "Reversible computing", href: "/dictionary/reversible-computing" },
    { label: "Reversible computation lesson", href: "/learn/reversible-computation" },
    { label: "Quantum tunnelling", href: "/learn/quantum-tunnelling" },
    { label: "Decoherence", href: "/dictionary/decoherence" },
    { label: "Threshold theorem", href: "/dictionary/threshold-theorem" },
    { label: "Shot noise", href: "/dictionary/shot-noise" },
    { label: "Unitary operator", href: "/dictionary/unitary-operator" },
    { label: "A short history of quantum computing", href: "/learn/a-short-history-of-quantum-computing" },
    { label: "IBM", href: "/companies/ibm" },
  ],
  relatedPeople: ["charles-bennett", "paul-benioff", "richard-feynman", "edward-fredkin", "john-wheeler"],
  reviewed: "December 2026",
  sources: [
    {
      title: "National Academy of Sciences Biographical Memoir: Rolf W. Landauer, by Charles H. Bennett and Alan B. Fowler (2009)",
      url: "https://www.nasonline.org/wp-content/uploads/2024/06/landauer-rolf.pdf",
      note: "Birth date and place, parents, father’s death in 1934, emigration in early 1938 at about 11, Stuyvesant and Harvard, Navy service, thesis under Brillouin and Furry, NACA work, joining IBM in 1952, management roles, 1957 and 1961 papers, demon, magnetic tape, Büttiker work, views on quantum computing, honours and death.",
    },
    {
      title: "National Academy of Engineering, Memorial Tributes Volume 9 (2001): Rolf Landauer, by Robert W. Keyes",
      url: "https://nap.nationalacademies.org/read/10094/chapter/34",
      note: "Stuyvesant 1943, Harvard BS 1945 and PhD 1950, IBM roles in 1962, 1965 and 1969, the 1957 formula and its 1970 expanded form, MOS work, the 1967 IEEE Spectrum article, and dated honours (NAE 1978, NAS 1988, Ballantine 1992, Harvard 1993, Buckley 1995, Edison 1998).",
    },
    {
      title: "IBM History: Rolf W. Landauer",
      url: "https://www.ibm.com/history/rolf-landauer",
      note: "Jewish family in Stuttgart, flight around 1938, Navy in 1945, Harvard PhD 1950, IBM Poughkeepsie 1952, management in the 1960s, IBM Fellow 1969, support for lasers and MOSFETs, his phrase that information is inevitably physical, and quotes from Bennett and the NAS memoir.",
    },
    {
      title: "Physics Today: Rolf Landauer (obituary note)",
      url: "https://physicstoday.aip.org/news/rolf-landauer",
      note: "Birth on 4 February 1927, emigration in 1938, Harvard degrees, IBM from 1952, the 1957 conductance formula, the 1961 erasure result, 1962 and 1965 roles, the Buckley Prize for the conductance work, and death in 1999 at 72.",
    },
    {
      title: "AIP Physics History Network: Rolf William Landauer",
      url: "https://history.aip.org/phn/11604017.html",
      note: "Full name, birth and death dates, death in Briarcliff Manor, New York, Harvard SB 1945, AM 1947 and PhD 1950, and dated positions at NACA and IBM (1961–1966 and 1966–1969 roles, IBM Fellow 1969–1999).",
    },
    {
      title: "Scilit record: Imry and Landauer, “Conductance viewed as transmission”, Reviews of Modern Physics 71, S306–S312 (1999)",
      url: "https://scilit.com/publications/77dad252aa48d760ba03db7d6144004f",
      note: "Authors, volume, pages, publication date (1 March 1999), DOI and the abstract describing current as the result of carriers injected at contacts and their chance of reaching the far end, most useful for very small samples.",
    },
    {
      title: "Landauer, “Information is physical”, Physics Today 44(5), 23–29 (1991), article page and PDF",
      url: "https://physicstoday.aip.org/features/information-is-physical",
      note: "Abstract and opening sentence used for the quote; the linked PDF was read for reversible machines, garbage and uncomputing, dissipation proportional to speed, modulated wells, Shannon’s channel, error correction, localization, the πħ/ΔE transfer time and speculations on physical law.",
    },
    {
      title: "Landauer, “Dissipation and noise immunity in computation and communication”, Nature 335, 779–784 (1988)",
      url: "https://www.nature.com/articles/335779a0.pdf",
      note: "Bibliographic details (published 27 October 1988) and the abstract’s argument that only information-discarding steps have a fundamental energy cost and that such steps can be avoided in transmitting information.",
    },
    {
      title: "IBM Research publication record: Landauer, “The physical nature of information”, Physics Letters A (1996)",
      url: "https://research.ibm.com/publications/the-physical-nature-of-information",
      note: "Publication date 15 July 1996 and the abstract: information tied to physical representation, the usefulness of superpositions, a pessimistic view of quantum parallelism, costs of measurement and communication, and laws of physics as algorithms.",
    },
    {
      title: "Bennett, “Notes on Landauer’s Principle, Reversible Computation and Maxwell’s Demon” (arXiv physics/0210005)",
      url: "https://arxiv.org/abs/physics/0210005",
      note: "Abstract and full text: information-bearing degrees of freedom, the 1961 and 1973 IBM journal citations, reversible reprogramming of any deterministic computation, merging of paths, Szilard’s reset step, and the objections by Earman, Norton and others.",
    },
    {
      title: "Lutz and Ciliberto, “Information: From Maxwell’s demon to Landauer’s eraser”, Physics Today 68(9), 30–35 (2015)",
      url: "https://physicstoday.aip.org/features/information-from-maxwells-demon-to-landauers-eraser",
      note: "Szilard engine, the measurement versus erasure resolution, the 2012 Lyon colloidal-particle experiment and its erasure protocol, the list of later tests including Jun et al. 2014, the room-temperature value of kT ln 2 and the CMOS projection.",
    },
    {
      title: "Van Houten and Beenakker, “Quantum Point Contacts” (arXiv cond-mat/0512609)",
      url: "https://arxiv.org/pdf/cond-mat/0512609",
      note: "The 1957 formula and its citation, the original t/(1 − t) form and Imry’s contact resistance, the 1988 Delft-Philips and Cambridge experiments with their citations, the 1% quantization estimate and Büttiker’s 1988 multi-terminal theory.",
    },
    {
      title: "Hong, Lambson, Dhuey and Bokor, “Experimental verification of Landauer’s principle in erasure of nanomagnetic memory bits” (arXiv 1411.6730)",
      url: "https://arxiv.org/pdf/1411.6730",
      note: "Permalloy nanomagnet arrays under 100 nm across and 400 nm apart, MOKE readout, dissipation of 4.2 and 6.09 zJ (1.0 and 1.45 kT) at 300 K, and the two-standard-deviation consistency with the bound; arXiv abstract page checked for the November 2014 date.",
    },
  ],
};
