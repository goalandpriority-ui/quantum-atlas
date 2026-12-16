import type { Person } from "../people";

export const person: Person = {
  slug: "john-wheeler",
  name: "John Archibald Wheeler",
  born: "1911",
  died: "2008",
  birthplace: "Jacksonville, Florida, United States",
  nationality: "American",
  field: "Theoretical physics: nuclear physics, general relativity, quantum measurement and the physics of information",
  affiliations: [
    "Johns Hopkins University (PhD 1933)",
    "New York University (postdoctoral work with Gregory Breit)",
    "University of Copenhagen (with Niels Bohr)",
    "University of North Carolina",
    "Princeton University",
    "Manhattan Project (Metallurgical Laboratory and Hanford)",
    "University of Texas at Austin",
  ],
  era: "foundations",
  shortBio:
    "Princeton and Texas physicist who co-wrote the theory of nuclear fission, named the black hole, proposed the delayed-choice experiment and coined “it from bit”.",
  whyTheyMatter:
    "Wheeler never built a qubit or wrote a quantum algorithm, yet two ideas central to quantum information carry his name. His delayed-choice thought experiment turned the wave and particle pictures of a photon into a question about which measurement is chosen, and when, and it became a standard test case for single-photon interferometry. His slogan “it from bit” proposed that yes-or-no answers to measurement questions are the raw material of physics, an attitude that shaped how a generation thought about information. He also trained or encouraged people who built the field: Wojciech Zurek and William Wootters, who proved the no-cloning theorem, and David Deutsch, who worked with him as a postdoc before describing the universal quantum computer.",
  life: [
    { year: "1911", event: "Born on 9 July in Jacksonville, Florida, the first of four children." },
    { year: "1927", event: "Enters Johns Hopkins University at the age of 16." },
    { year: "1933", event: "Completes a PhD at Johns Hopkins under Karl Herzfeld on how helium atoms scatter and absorb light; begins postdoctoral work with Gregory Breit at New York University." },
    { year: "1934", event: "Spends 1934–1935 in Copenhagen working with Niels Bohr." },
    { year: "1935", event: "Becomes an assistant professor at the University of North Carolina (to 1937)." },
    { year: "1937", event: "Joins Princeton University, where he stays until 1976 (Princeton’s own obituary gives 1938 as the start of his faculty service)." },
    { year: "1939", event: "Bohr and Wheeler’s paper on the mechanism of nuclear fission is received by Physical Review on 28 June and appears in volume 56." },
    { year: "1942", event: "Joins Arthur Compton’s Metallurgical Laboratory; Richard Feynman, his first doctoral student, completes his PhD." },
    { year: "1943", event: "From March, serves as the Manhattan Project’s liaison to DuPont for the Hanford production reactors." },
    { year: "1944", event: "The Hanford reactor’s chain reaction is choked by a neutron-absorbing fission product, a risk Wheeler had argued the design should allow for." },
    { year: "1951", event: "Sets up Project Matterhorn at Princeton’s Forrestal Research Center to work on thermonuclear weapons design." },
    { year: "1952", event: "Elected to the National Academy of Sciences; begins to move his research towards general relativity." },
    { year: "1957", event: "Publishes his work on quantum geometrodynamics and “quantum foam”; his student Hugh Everett’s thesis on the relative-state formulation is accepted in March." },
    { year: "1967", event: "In the autumn, adopts the name “black hole” during a talk at NASA’s Goddard Institute for Space Studies in New York (several sources date the naming to 1968, when it appeared in print)." },
    { year: "1976", event: "Retires from Princeton and moves to the University of Texas at Austin, where he stays until 1986–1987 and teaches a course on quantum measurement." },
    { year: "1989", event: "Presents “Information, physics, quantum: the search for links”, the paper that sums up his programme as “it from bit”, at a symposium in Tokyo (28–31 August)." },
    { year: "1997", event: "Receives the Wolf Prize in Physics (listed by the Wolf Foundation as 1996/7)." },
    { year: "2008", event: "Dies on 13 April at his home in Hightstown, New Jersey, aged 96." },
  ],
  story: [
    {
      heading: "From Jacksonville to a doctorate at 21",
      paras: [
        "John Archibald Wheeler was born on 9 July 1911 in Jacksonville, Florida, the eldest of four children of Joseph and Mabel Wheeler. Princeton University’s obituary records two books from his childhood that pointed him towards science: J. Arthur Thomson’s Introduction to Science and Franklin Jones’s Mechanisms and Mechanical Movements, a catalogue of gears, cams and linkages. The second is a revealing choice. All through his career Wheeler liked to think in pictures of devices, and many of his most famous ideas were thought experiments built from beam splitters, clocks and imaginary apparatus.",
        "He entered Johns Hopkins University in Baltimore in 1927, at 16, on a scholarship, and stayed through to a doctorate. Kip Thorne’s biographical memoir for the National Academy of Sciences says the PhD came in 1933 under Karl Herzfeld, with a thesis that applied the new quantum mechanics to the way helium atoms scatter and absorb light. That was a natural problem for the time: quantum theory had been in its modern form for only six or seven years, and atomic spectra were the main place where it could be compared with precise measurements.",
        "In the same spring of 1933 he met Janette Hegner at a dance in Baltimore. Thorne’s memoir notes that they became engaged after three dates and married after his year in Copenhagen. She died in October 2007, a few months before him.",
        "After the PhD, Wheeler took a National Research Council style postdoctoral path that was typical for promising American theorists of the 1930s: first to Gregory Breit at New York University for 1933–1934, then to Niels Bohr’s institute in Copenhagen for 1934–1935. Breit was one of the leading nuclear theorists in the United States, and Copenhagen was the centre of debate about how quantum mechanics should be interpreted. Wheeler absorbed both traditions. Nuclear physics gave him his first major results, and Bohr’s habit of arguing about what a measurement really is stayed with him for the rest of his life, resurfacing forty years later in the delayed-choice experiment and in “it from bit”.",
        "His first faculty job was as an assistant professor at the University of North Carolina from 1935 to 1937. He then moved to Princeton, which remained his home institution until 1976. Princeton’s obituary dates his faculty service from 1938, while Thorne’s memoir gives 1937; the difference probably reflects appointment versus arrival dates, and this profile does not try to resolve it.",
      ],
    },
    {
      heading: "Nuclear physics and the first students",
      paras: [
        "Wheeler’s first decade as a professional physicist was spent almost entirely on nuclei and particles. Thorne’s memoir lists several ideas from this period that outlived their original context. He developed a “resonating group structure” method for describing nuclei as clusters of smaller groups of nucleons, an early version of what nuclear physicists now call clustering. He introduced the scattering matrix, or S-matrix, a compact way of writing every possible outcome of a collision as a single table of amplitudes that connects incoming states to outgoing ones. The Wolf Foundation’s citation in 1997 singled out his work on nuclear scattering alongside fission and gravity. He also predicted bound systems of electrons and positrons, positronium and polyelectrons, which were later observed.",
        "The S-matrix is worth pausing on, because it is close in spirit to how quantum information theorists think today. Instead of following a particle through every instant of a collision, you only ask: given this input state, what is the amplitude for each possible output state? A quantum circuit is described in exactly that way, as a unitary matrix that maps input amplitudes to output amplitudes, without a narrative about what happens in between.",
        "At Princeton Wheeler started to attract graduate students. The Wolf Foundation page states that Richard Feynman was his first doctoral student, and a 2009 Physics Today article by Terry Christensen gives Feynman’s PhD year as 1942. Thorne’s memoir describes how Wheeler and Feynman worked together on the absorber theory of radiation, a reformulation of classical electrodynamics in which charges interact directly with one another through waves that travel both forwards and backwards in time. The memoir also notes that Feynman credited Wheeler with an early suggestion about positrons, the idea that a positron can be described as an electron moving backwards in time, which reappeared in Feynman’s later diagrams. Christensen quotes Thorne as estimating that about a fifth of Feynman’s 1965 Nobel lecture draws on his conversations with Wheeler.",
        "This early collaboration set a pattern. Wheeler enjoyed outrageous starting points, such as waves running backwards in time or particles made of pure geometry, and then pushed hard to see which parts survived careful calculation. Students who could keep up with him found that the exercise trained them to separate a good wild idea from a merely wild one.",
      ],
    },
    {
      heading: "The mechanism of nuclear fission (1939)",
      paras: [
        "In January 1939 the news that uranium nuclei could split reached the United States. Bohr was visiting Princeton, and he and Wheeler wrote what became the standard theory of the process. Their paper, “The mechanism of nuclear fission”, was received by Physical Review on 28 June 1939 and appears in volume 56 starting on page 426. The abstract describes the approach: treat the nucleus as a drop of charged liquid, work out the critical energy needed to deform it far enough to split, see how that energy varies from one nucleus to another, and compare the predicted fission cross sections with experiments.",
        "The liquid-drop picture is easy to state in words. Nucleons attract each other with a short-range force, so the nucleus behaves like a droplet with surface tension: any distortion from a sphere increases the surface area and costs energy. At the same time the protons repel each other electrically, and stretching the drop moves them further apart, which releases energy. For light nuclei surface tension wins and the sphere is stable. For heavy nuclei the electrical repulsion is large enough that only a modest energy barrier holds the drop together. If a captured neutron supplies enough excitation energy to get over that barrier, the drop elongates, necks and breaks into two fragments.",
        "A standard way to see the trend is the ratio Z²/A, where Z is the number of protons and A the number of nucleons. Coulomb energy grows roughly as Z² divided by the radius, surface energy roughly as the radius squared, and the radius grows as the cube root of A; combining these, the ratio of the two energies scales with Z²/A. The table below gives this number for a few nuclei. It is a textbook illustration of the liquid-drop trend, not a figure quoted from the 1939 paper.",
        "Thorne’s memoir states that the Bohr–Wheeler analysis identified uranium-235 and plutonium-239 as the nuclei best suited to fission by slow neutrons, at a time when plutonium-239 had not yet been made. The reason is not visible in Z²/A alone: it comes from the extra binding energy released when a nucleus with an odd number of neutrons captures one more neutron and pairs it up. Uranium-235 (143 neutrons) and plutonium-239 (145 neutrons) gain that pairing bonus; uranium-238 (146 neutrons) does not, so it needs a fast neutron to fission. That distinction became the central engineering fact of the Manhattan Project.",
        "Princeton’s obituary records Wheeler’s own later judgement that fission work was “a job, not a calling”. It was nonetheless the result that made his reputation, and the National Medal of Science citation in 1970 and the Franklin Institute award in 1969 both mention it.",
      ],
      table: {
        caption: "Z²/A for selected nuclei (computed; a larger value means a lower liquid-drop fission barrier)",
        head: ["Nucleus", "Protons Z", "Nucleons A", "Z²/A", "Neutron number"],
        rows: [
          ["Lead-208", "82", "208", "32.3", "126 (even)"],
          ["Thorium-232", "90", "232", "34.9", "142 (even)"],
          ["Uranium-238", "92", "238", "35.6", "146 (even)"],
          ["Uranium-235", "92", "235", "36.0", "143 (odd)"],
          ["Plutonium-239", "94", "239", "37.0", "145 (odd)"],
        ],
      },
    },
    {
      heading: "Hanford, the hydrogen bomb and public service",
      paras: [
        "When the United States began building nuclear weapons, Wheeler’s fission expertise made him a natural recruit. Thorne’s memoir says he joined Arthur Compton’s Metallurgical Laboratory in Chicago in 1942 and from March 1943 acted as liaison to the DuPont company, which was designing and building the plutonium production reactors at Hanford in Washington State.",
        "His most consequential contribution there was cautious engineering. Wheeler worried that some fission product nobody had yet measured might absorb slow neutrons so strongly that it would choke the chain reaction once it built up in the fuel. He pushed for a reactor design with spare capacity, including extra fuel channels. According to Thorne’s memoir, exactly that poisoning appeared when the first Hanford reactor started up, and it was diagnosed about a month before 25 October 1944. The spare capacity let the reactor be loaded with more uranium and run anyway. The memoir does not name the absorbing nucleus; this profile therefore does not either.",
        "The date has a personal side. Thorne records that Wheeler’s brother Joe was killed in action in Italy on 25 October 1944. Princeton’s obituary adds that Joe had sent him a two-word message, “Hurry up, John”, which Wheeler took as a plea to finish the bomb faster.",
        "After the war Wheeler worked on thermonuclear weapons. Princeton’s obituary says he set up Project Matterhorn at the university’s Forrestal Research Center in 1951, and Thorne’s memoir says the Princeton group’s calculations predicted the yield of the 1952 “Mike” test to within 30 per cent. In January 1953 he lost a classified document on an overnight train to Washington, an incident that led to a formal reprimand. He later served on the US General Advisory Committee on Arms Control and Disarmament in the 1970s and was president of the American Physical Society.",
        "Wheeler’s weapons work sits uneasily with his later reputation as a philosopher of physics, and readers should hold both in mind. The point for this encyclopedia is narrower: the same habits that made him a careful reactor designer, asking what unmeasured effect could ruin the plan, also show up in his later insistence that a measurement is not finished until it has left an irreversible record.",
      ],
    },
    {
      heading: "General relativity, geons and the black hole",
      paras: [
        "Around 1952 Wheeler changed fields. Princeton’s obituary quotes his recollection that once general relativity and gravitation emerged as his subject, “I finally had a calling.” At the time, Einstein’s theory was regarded by many physicists as beautiful but remote from experiment, and few universities taught it seriously. Wheeler built Princeton into one of the places where it was revived.",
        "Thorne’s memoir lists his main ideas from this period. In 1955 he proposed geons, hypothetical lumps of electromagnetic or gravitational waves held together by their own gravity. He developed geometrodynamics, the description of gravity as the evolution of three-dimensional geometry in time. In 1957 he identified the Planck length, about 1.6 × 10⁻³⁵ m, as the scale at which quantum effects on geometry should become large, and suggested that spacetime at that scale is a churning “quantum foam” with fluctuating shape and even topology. He coined the word “wormhole” for a handle-like tunnel in spacetime geometry. With Bryce DeWitt he wrote down the Wheeler–DeWitt equation, an early attempt at a quantum equation for the geometry of the whole universe. And with his former students Charles Misner and Kip Thorne he wrote Gravitation (1973), a 1,200-page textbook that is still in use.",
        "The word for which he is best known came in the late 1960s. Physicists had been calling the end state of a collapsed massive star a “frozen star” or “completely collapsed object”. Princeton’s obituary says that in autumn 1967, during a talk on pulsars at NASA’s Goddard Institute for Space Studies in New York, Wheeler was looking for a better name when someone in the audience called out a suggestion of “black hole”. He adopted it, and recalled that it suddenly seemed exactly right. The Wolf Foundation and Thorne’s memoir both date the naming to 1968, the year it appeared in print, so different sources give 1967 or 1968 depending on whether they count the talk or the publication.",
        "Wheeler also coined the phrase that “a black hole has no hair”, meaning that once a black hole settles down, its outside is described by only a few numbers: mass, spin and electric charge. Every other detail of what fell in is hidden. The Wolf Foundation citation notes that he recognised black holes as sinks of information. That observation is the bridge between his gravity years and his information years: if a black hole hides almost everything about what made it, how much information is hidden, and where does it go?",
      ],
    },
    {
      heading: "How small would the Sun have to be?",
      paras: [
        "A black hole forms when a mass is squeezed inside its Schwarzschild radius, r = 2GM/c², where G is Newton’s gravitational constant, M the mass and c the speed of light. Inside that radius not even light can climb out. The formula comes straight from Einstein’s equations for a non-rotating, uncharged mass, which is exactly the situation the no-hair idea says every settled, non-spinning, neutral black hole reaches.",
        "Working through the numbers for familiar objects shows why black holes seemed so exotic when Wheeler named them. The worked example uses CODATA values for G and c and standard values for the masses of the Sun and Earth; the arithmetic was checked in Python.",
      ],
      worked: {
        title: "Schwarzschild radius of the Sun and of Earth",
        steps: [
          "Constants: G = 6.674 × 10⁻¹¹ m³ kg⁻¹ s⁻², c = 2.998 × 10⁸ m/s, so c² = 8.988 × 10¹⁶ m²/s².",
          "Sun: M = 1.989 × 10³⁰ kg. Then 2GM = 2 × 6.674 × 10⁻¹¹ × 1.989 × 10³⁰ = 2.655 × 10²⁰ m³/s².",
          "Divide by c²: r = 2.655 × 10²⁰ / 8.988 × 10¹⁶ ≈ 2.95 × 10³ m. The Sun would have to be squeezed into a ball about 2.95 km in radius, against its real radius of roughly 700,000 km.",
          "Earth: M = 5.972 × 10²⁴ kg. Then 2GM = 7.972 × 10¹⁴ m³/s², and r = 7.972 × 10¹⁴ / 8.988 × 10¹⁶ ≈ 8.87 × 10⁻³ m, about 8.9 mm, the size of a large marble.",
          "Because r is proportional to M, a star of 10 solar masses has r ≈ 29.5 km and a black hole of a million solar masses has r ≈ 2.95 million km, about four times the Sun’s present radius.",
          "Lesson: ordinary matter is nowhere near the density needed. Only the collapse of a massive star, or the growth of a galaxy’s central mass, gets there, which is why Wheeler and others first had to be convinced that nature actually completes the collapse.",
        ],
      },
      table: {
        caption: "Schwarzschild radius r = 2GM/c² for selected masses (computed with CODATA G and c)",
        head: ["Mass", "Mass in kg", "Schwarzschild radius"],
        rows: [
          ["Earth", "5.97 × 10²⁴", "8.87 mm"],
          ["Sun (1 solar mass)", "1.99 × 10³⁰", "2.95 km"],
          ["10 solar masses", "1.99 × 10³¹", "29.5 km"],
          ["1 million solar masses", "1.99 × 10³⁶", "2.95 × 10⁶ km"],
        ],
      },
    },
    {
      heading: "Black hole entropy: counting the hidden bits",
      paras: [
        "In the early 1970s Wheeler’s graduate student Jacob Bekenstein pursued the question the no-hair idea raised. Thorne’s memoir explains the background: Stephen Hawking had shown that the total surface area of black hole horizons can never decrease, which looks just like the second law of thermodynamics for entropy. Bekenstein argued that the resemblance is not a coincidence and that the horizon area is the black hole’s entropy. Many physicists thought this was wrong, because an object with entropy should have a temperature and glow. Thorne records that Wheeler backed his student strongly. Hawking later showed that black holes do radiate, with a temperature that fits Bekenstein’s entropy.",
        "Wheeler read this result in the language of information. In his 1989 paper on “it from bit” he described dividing the horizon into cells of about 2.77 Planck areas each, with one bit hidden per cell. The number 2.77 is not arbitrary: it is 4 × ln 2. In modern notation the Bekenstein–Hawking entropy is S = k_B A / (4 ℓ_P²), where A is the horizon area and ℓ_P the Planck length. Entropy measured in bits is S divided by k_B ln 2, which gives A / (4 ln 2 × ℓ_P²), one bit per 2.77 Planck areas. The paper sums up the point by saying that entropy measures lost information, and that a black hole’s size is fixed by the number of bits hidden inside it.",
        "The worked example below shows how large that number is for a black hole with the mass of the Sun. It is a useful exercise because every step uses only school algebra and well-known constants.",
      ],
      worked: {
        title: "How many bits does a solar-mass black hole hide?",
        steps: [
          "Constants (CODATA): G = 6.674 × 10⁻¹¹ m³ kg⁻¹ s⁻², c = 2.998 × 10⁸ m/s, ħ = 1.0546 × 10⁻³⁴ J s, k_B = 1.3806 × 10⁻²³ J/K. Solar mass M = 1.989 × 10³⁰ kg.",
          "Planck length: ℓ_P = √(ħG/c³) = 1.616 × 10⁻³⁵ m, so one Planck area is ℓ_P² = 2.612 × 10⁻⁷⁰ m².",
          "Horizon radius from the previous section: r = 2.953 × 10³ m. Horizon area A = 4πr² = 4π × (2.953 × 10³)² ≈ 1.096 × 10⁸ m², about 110 square kilometres.",
          "Area in Planck units: A / ℓ_P² = 1.096 × 10⁸ / 2.612 × 10⁻⁷⁰ ≈ 4.20 × 10⁷⁷.",
          "Bekenstein–Hawking entropy in units of k_B: S/k_B = (A/ℓ_P²)/4 ≈ 1.05 × 10⁷⁷. In SI units that is S ≈ 1.45 × 10⁵⁴ J/K.",
          "Convert to bits by dividing by ln 2 = 0.693: N ≈ 1.05 × 10⁷⁷ / 0.693 ≈ 1.51 × 10⁷⁷ bits. Equivalently, 4.20 × 10⁷⁷ Planck areas divided by 2.77 Planck areas per bit gives the same 1.51 × 10⁷⁷.",
          "Scaling: A grows as M², so a 10-solar-mass black hole hides 100 times as many bits (about 1.5 × 10⁷⁹), and an Earth-mass black hole about 1.4 × 10⁶⁶ bits.",
          "Matching temperature (Hawking): T = ħc³/(8πGMk_B) ≈ 6.2 × 10⁻⁸ K for one solar mass, far colder than the 2.7 K cosmic microwave background, so such a black hole absorbs more than it emits today.",
        ],
      },
    },
    {
      heading: "Texas and the measurement problem",
      paras: [
        "In 1976 Wheeler retired from Princeton under its age rules and moved to the University of Texas at Austin, where Thorne’s memoir places him until 1987 and Princeton’s obituary says he directed the Center for Theoretical Physics until 1986. The memoir describes his final decades as a turn to what we would now call quantum information: what a measurement is, how information is gained from it, and whether information could be the foundation of physics rather than a description laid on top.",
        "At Texas he taught a course on quantum measurement theory. Its reading list grew into Quantum Theory and Measurement, a large collection of classic papers on the foundations of quantum mechanics that Wheeler edited with Wojciech Zurek and Princeton University Press published (the NAS memoir dates it 1983; the 2007 delayed-choice paper cites a 1984 printing). For many physicists who entered quantum information in the 1980s and 1990s, that book was the first place they read Einstein, Podolsky and Rosen, Bohr’s reply, von Neumann on measurement, Everett, and Bell side by side.",
        "The Texas group overlapped with several people who appear elsewhere on QuantumAtlas. Christensen’s Physics Today article says Zurek completed his PhD in 1979 and stayed as a postdoc until 1981. William Wootters completed a 1980 PhD at Austin titled “The Acquisition of Information from Quantum Measurements”; the Mathematics Genealogy Project lists Linda Reichl and Wheeler as his advisers, while Christensen describes Wheeler as someone who gave Wootters a great deal of time without being his formal adviser, quoting the thesis acknowledgements in which Wootters thanks Wheeler for awakening his interest in the foundations of quantum mechanics. Thorne’s memoir names David Deutsch among Wheeler’s postdocs and Jeff Kimble, later a leading quantum optics experimentalist, as a Texas assistant professor from 1979 to 1985.",
        "In 1982 Wootters and Zurek proved that an unknown quantum state cannot be copied. Thorne’s memoir counts the phrase “a single quantum cannot be cloned”, the title of their Nature paper, among Wheeler’s coinages, and says Wheeler inspired the work rather than co-authoring it. The theorem is now a basic fact behind quantum key distribution and quantum error correction. It also fits Wheeler’s outlook: if you cannot copy a quantum state, you cannot learn everything about it by measuring copies, so what you learn depends on which single question you ask.",
      ],
    },
    {
      heading: "A mentor with an unusual reach",
      paras: [
        "Princeton’s obituary quotes Kip Thorne calling Wheeler the most influential mentor of young scientists he had known. Christensen’s 2009 Physics Today study tried to put numbers on that. Counting doctorates at North Carolina and Princeton from 1935 to 1976, he found 47 dissertations supervised and 4 co-advised, plus 4 supervised and 1 co-supervised at Texas, roughly 51 in all. Thorne’s memoir gives similar round figures: about 50 PhD dissertations, about 50 undergraduate senior theses and about 40 postdocs. Christensen also notes that Wheeler supervised more Princeton senior theses than any other faculty member in his tables.",
        "The list of students is unusually varied. Richard Feynman (PhD 1942) went on to quantum electrodynamics and, much later, to the 1981 lecture that is often taken as the starting point of quantum computing. Hugh Everett, according to the Stanford Encyclopedia of Philosophy, wrote his thesis under Wheeler; it was accepted in March 1957 after Wheeler insisted on cutting a much longer 1956 draft, partly because Bohr disapproved of its critical tone, and it appeared as the relative-state formulation in Reviews of Modern Physics in July 1957. That paper is the root of the many-worlds interpretation, which David Deutsch later used to motivate quantum computation. Charles Misner (PhD 1957) and Kip Thorne (PhD 1965) became leaders in relativity; Jacob Bekenstein gave black holes an entropy; Robert Wald, William Unruh and Robert Geroch shaped quantum fields in curved spacetime and relativity theory. Daniel Holz was his last advisee of record.",
        "The recollections Christensen collected describe a recognisable style. Misner called it “inspiration before content”: Wheeler would open with the research that excited him and fill in the technique later. Several students describe learning by watching him think aloud, mistakes included. Zurek remembered a class in which Wheeler found an error early in a long calculation, wrote “WRONG” across the boards in huge letters and crossed everything out, and the students felt that a great scientist could admit an error openly. Feynman recalled Wheeler’s phrase “little steps for little people” when he skipped intermediate algebra.",
        "For quantum information the important point is not the count but the spread. Wheeler did not tell students which interpretation of quantum mechanics to believe. He kept insisting that questions about measurement and information were proper physics, which in the 1960s and 1970s was not a common view. People who took that seriously, including Everett, Zurek, Wootters and Deutsch, produced several of the founding ideas of the field.",
      ],
    },
    {
      heading: "The delayed-choice thought experiment",
      paras: [
        "The idea Wheeler is most associated with in quantum optics is the delayed-choice experiment. In their 2016 review in Reviews of Modern Physics, Xiao-song Ma, Johannes Kofler and Anton Zeilinger date his main proposal to 1978, followed by a series of papers from 1979 to 1981 that were merged into a long essay in Quantum Theory and Measurement. Thorne’s memoir describes the same idea and lists a 1980 talk and a 1981 publication on it.",
        "Start with a Mach–Zehnder interferometer: a first beam splitter divides a beam of light into two paths, mirrors steer the paths back together, and a second beam splitter recombines them in front of two detectors. Send in a single photon. If the second beam splitter is in place and the two paths are equal in length, the photon always reaches the same detector, because the two routes interfere constructively at one output and destructively at the other. That behaviour only makes sense if both routes contributed. If the second beam splitter is removed, each detector looks straight down one path, and each fires half the time at random. Now the detector that clicks tells you which path the photon took.",
        "Wheeler’s twist was timing. Decide whether to insert or remove the second beam splitter only after the photon has passed the first one. If you think of the photon as having to “decide” at the first beam splitter whether to behave as a wave and take both paths or as a particle and take one, then the late choice seems to reach back and fix what the photon did earlier. Wheeler also offered a cosmic version: light from a distant quasar can reach Earth by two routes bent around an intervening galaxy by gravity, and an astronomer choosing today whether to combine the two images or look at each separately is making the choice billions of years after the light passed the galaxy.",
        "Wheeler’s own conclusion was not that the present changes the past. In the 1989 paper he states explicitly that the observer does not influence the past; the choice of question determines which feature of the photon one can make a clear statement about. His summary, which Ma, Kofler and Zeilinger quote, is that no elementary phenomenon is a phenomenon until it is a registered (observed) phenomenon. In plain words: it is a mistake to assign the photon a definite story (one path, or both) before the measurement that would distinguish those stories has been made and recorded.",
      ],
    },
    {
      heading: "Working the interferometer by amplitudes",
      paras: [
        "The cleanest way to see that nothing mysterious travels backwards is to follow the amplitudes. Quantum mechanics assigns a complex number to each route, and the probability of a detector click is the squared magnitude of the total amplitude arriving there. The second beam splitter changes which amplitudes are added together at each detector; it does not change anything that has already happened on the paths.",
        "The example uses a common convention for a 50:50 beam splitter: transmission keeps the amplitude and multiplies it by 1/√2, reflection multiplies it by i/√2 (a quarter-turn phase). Call the two paths a and b, add an adjustable phase φ to path b, and call the outputs of the second beam splitter c and d. Mirrors add the same phase to both paths and can be ignored.",
      ],
      worked: {
        title: "Mach–Zehnder amplitudes with and without the second beam splitter",
        steps: [
          "Photon enters in mode a with amplitude 1. After the first beam splitter the state is (1/√2)|a⟩ + (i/√2)|b⟩. Each path has probability |1/√2|² = 0.5.",
          "Path b picks up a phase φ: the state becomes (1/√2)|a⟩ + (i e^{iφ}/√2)|b⟩.",
          "Open configuration (second beam splitter removed): detector A watches path a and detector B watches path b. P(A) = |1/√2|² = 0.5 and P(B) = |i e^{iφ}/√2|² = 0.5 for every φ. The phase has no effect, and the click reveals the path.",
          "Closed configuration (second beam splitter in place): it maps |a⟩ → (|c⟩ + i|d⟩)/√2 and |b⟩ → (i|c⟩ + |d⟩)/√2.",
          "Collect amplitudes. Output c: (1/√2)(1/√2) + (i e^{iφ}/√2)(i/√2) = (1 − e^{iφ})/2. Output d: (1/√2)(i/√2) + (i e^{iφ}/√2)(1/√2) = i(1 + e^{iφ})/2.",
          "Probabilities: P(c) = |1 − e^{iφ}|²/4 = sin²(φ/2) and P(d) = |1 + e^{iφ}|²/4 = cos²(φ/2). They add to 1.",
          "Check values: φ = 0 gives P(c) = 0, P(d) = 1 (every photon goes to d). φ = π/3 gives P(c) = 0.25, P(d) = 0.75. φ = π/2 gives 0.5 and 0.5. φ = π gives P(c) = 1, P(d) = 0.",
          "Real interferometers do not reach perfect contrast. With fringe visibility V the output varies as (1 ± V cos φ)/2. Jacques and colleagues measured V = 0.94, so the best output port received about (1 + 0.94)/2 = 0.97 of the photons instead of 1, and the dark port about 0.03.",
          "Delayed choice in this language: the state in step 2 is the same whatever is decided later. Inserting or removing the second beam splitter only changes whether amplitudes from a and b are added before detection (steps 4 to 6) or kept apart (step 3). No amplitude in the past is altered.",
        ],
      },
    },
    {
      heading: "From thought experiment to laboratory",
      paras: [
        "Turning the thought experiment into a real test needed three things that were hard to get together: genuine single photons, a switch fast enough to make the choice while the photon is in flight, and a random choice made far enough away that no signal at light speed could connect it to the photon’s entry. The Ma, Kofler and Zeilinger review lists the attempts. Carroll Alley’s group at the University of Maryland reported a first version in 1986 using random choices in a 4 m by 0.3 m interferometer; Thorne’s memoir credits William Wickes, Alley and Oleg Jakubowicz with this work. Hellmuth and colleagues in 1987 used attenuated picosecond laser pulses, a Pockels cell switch and fibre delays, without true single photons. Baldzuhn and colleagues in 1989 used heralded single photons from parametric down-conversion in a Sagnac interferometer, but without space-like separation of the choice.",
        "The version usually taken as closing those gaps was published in Science in February 2007 by Vincent Jacques, E. Wu, Frédéric Grosshans, François Treussart, Philippe Grangier, Alain Aspect and Jean-François Roch (volume 315, page 966). Their arXiv paper, first posted on 28 October 2006, describes a single nitrogen-vacancy colour centre in a diamond nanocrystal of about 90 nm, excited by green 532 nm pulses, as the single-photon source. The interferometer arms were 48 m long, so a photon took about 160 ns to cross. The output beam splitter was built from an electro-optic modulator and a Wollaston prism: with no voltage the paths stayed separate (open), and with the half-wave voltage they were recombined (closed). The modulator switched in 40 ns, driven by a quantum random number generator that sampled amplified shot noise.",
        "The results matched the amplitude calculation. In the closed configuration the detection probabilities varied as cos²Φ and sin²Φ with the phase, with 94 per cent visibility. In the open configuration each output received 0.50 ± 0.01 of the photons and the path could be identified with better than 99 per cent reliability. A separate anticorrelation measurement gave α = 0.12 ± 0.01, far below the value of 1 that any classical wave model requires, confirming that the source really emitted single photons. The timing analysis showed that the photon entered the future light cone of the random choice only around the middle of the interferometer, so the choice was space-like separated from its entry.",
        "Later work extended the test to matter: the review describes a 2012 experiment by Manning and colleagues with single atoms split and recombined by laser pulses, with the choice again made by an external random number generator after the atom had entered. None of these experiments contradicted standard quantum mechanics. What they established is that the prediction holds without loopholes from classical light or slow switching.",
      ],
      table: {
        caption: "Laboratory versions of Wheeler’s delayed-choice experiment (from the Ma–Kofler–Zeilinger review and the Jacques et al. papers)",
        head: ["Year", "Group", "Light or matter source", "Key feature or limitation"],
        rows: [
          ["1986", "Alley et al. (Maryland)", "Laser light", "Random choices; 4 m × 0.3 m interferometer"],
          ["1987", "Hellmuth et al.", "Attenuated picosecond laser pulses", "Pockels cell and fibre delays; not true single photons"],
          ["1989", "Baldzuhn et al.", "Heralded photons from down-conversion", "Sagnac interferometer; no space-like separation"],
          ["2007", "Jacques et al. (Science 315, 966)", "Single NV centre in diamond", "48 m arms, 40 ns switch, quantum random choice, 94% visibility"],
          ["2012", "Manning et al.", "Single atoms", "Bragg-pulse interferometer; external random choice"],
        ],
      },
    },
    {
      heading: "It from bit (1989)",
      paras: [
        "Wheeler’s most quoted phrase comes from a paper titled “Information, physics, quantum: the search for links”. The version usually cited was presented at the Third International Symposium on Foundations of Quantum Mechanics in Tokyo, 28–31 August 1989, and printed in its proceedings. The paper itself notes earlier versions given at Santa Fe Institute meetings in May and June 1989, as a Penrose Lecture at the American Philosophical Society in Philadelphia in April 1989, and at the Accademia Nazionale dei Lincei in Rome in October 1989.",
        "The central claim is compressed into one sentence of the abstract: every physical quantity, every “it”, derives its ultimate significance from bits, binary yes-or-no indications. Wheeler reached that position through a list of what he called four “no”s: no tower of turtles (no infinite regress of explanations), no laws fixed in advance, no continuum and no space or time at the deepest level. He then offered five clues: the boundary of a boundary is zero (a mathematical identity at the heart of both electromagnetism and gravity), no question, no answer, a “super-Copernican” principle that refuses to privilege any time as special, consciousness, and the observation that more is different. He calls the elementary quantum phenomenon, a yes-or-no question asked by a device and answered by nature, the elementary act of observer-participancy, and he closes by calling this a participatory universe.",
        "The paper uses a parlour game to make the idea concrete. In ordinary twenty questions, one player thinks of a word and the questioner narrows it down. In Wheeler’s “surprise” version the other players secretly agree not to choose a word at all. Each answers yes or no as they like, with the single constraint that their answer must be consistent with every earlier answer. The questioner still ends up with a word, but the word did not exist until the questions were asked, and different questions would have produced a different word. The analogy is with quantities such as position or momentum: on Wheeler’s reading, they do not have values before a device asks the corresponding question, and asking about one excludes a sharp answer about the other.",
        "The paper also connects the slogan to his black hole work through the 2.77 Planck areas per bit discussed above, and it estimates the information content of the observable universe from the entropy of the cosmic background radiation. The word “bit” itself is traced to John Tukey, and the acknowledgements thank Rolf Landauer, whose principle that erasing information costs energy was one of the first precise links between physics and information.",
      ],
    },
    {
      heading: "What the ideas did not show",
      paras: [
        "It is easy to overstate Wheeler’s late work, and some popular accounts do. Three limits are worth stating plainly.",
        "First, the delayed-choice experiment does not demonstrate that the future changes the past. Standard quantum mechanics predicts the outcome of every version without any backward-in-time influence, as the amplitude calculation above shows, and Wheeler himself said so in the 1989 paper. What the experiment rules out is a particular classical picture: one in which the photon carries a hidden label “wave” or “particle” from the moment it enters, set by the apparatus as it stood at that moment. That is a meaningful result, but it is a statement about which stories are consistent with quantum predictions, not a demonstration of retrocausation.",
        "Second, “it from bit” is a programme and a slogan, not a theory with equations that make new predictions. The 1989 paper lists directions to explore, including information theory, algorithmic entropy and the structure of computer programs, but it does not derive Schrödinger’s equation, the value of any constant or the outcome of any experiment from information principles. Later researchers who tried to reconstruct quantum theory from information-theoretic axioms have worked in a related spirit, but those reconstructions are their own work and should not be credited to Wheeler.",
        "Third, Wheeler’s bits are classical yes-or-no answers. The quantum information theory that grew up in the 1990s treats the qubit, not the bit, as the basic unit, and many of its central results, from entanglement as a resource to quantum error correction, involve superpositions of answers rather than answers alone. In that sense the field moved beyond the letter of his slogan even as it adopted its spirit.",
        "There is also a historical caution. The phrase “a single quantum cannot be cloned” is listed in Thorne’s memoir among Wheeler’s coinages, but the theorem belongs to Wootters and Zurek, and the 1982 proof also has an independent counterpart by Dennis Dieks. Wheeler’s role was as a source of questions and of a vocabulary, which is real influence but a different kind from authorship.",
      ],
    },
    {
      heading: "Honours and final years",
      paras: [
        "Wheeler received most of the major honours available to a theoretical physicist without a Nobel Prize. Thorne’s memoir records his election to the National Academy of Sciences in 1952. Princeton’s obituary records the Enrico Fermi Award, presented by President Lyndon Johnson in December 1968; the Franklin Institute lists his award in 1969 for his contributions to understanding fission and the production of fissionable material; the National Science Foundation lists the National Medal of Science for 1970, presented by President Nixon on 21 May 1971, citing his work on the nuclei of atoms and on gravitational and electromagnetic phenomena. The Wolf Foundation awarded him its physics prize for 1996/7 for black hole physics, quantum gravity and the theories of nuclear scattering and fission. Princeton’s obituary also lists the Albert Einstein Prize and the Niels Bohr International Gold Medal, honorary degrees from 18 institutions including Princeton in 1986, and membership of the American Philosophical Society and the Accademia Nazionale dei Lincei.",
        "After Texas he returned to Princeton, keeping an office in Jadwin Hall until 2006. With Kenneth Ford he wrote an autobiography, Geons, Black Holes and Quantum Foam. In it, and as Princeton’s obituary summarises, he divided his career into three phases: “everything is particles”, “everything is fields” and “everything is information”. In 2001 a gift of 3 million US dollars created the John Archibald Wheeler/Battelle Professorship in Physics at Princeton.",
        "Janette Wheeler died in October 2007. John Wheeler died of pneumonia at his home in Hightstown, New Jersey, on 13 April 2008, aged 96. He was buried privately in Benson, Vermont, and a memorial service was held in the Princeton University Chapel on 12 May 2008. Princeton’s obituary quotes the cosmologist James Peebles describing him as something approaching a wonder of nature in the world of physics.",
      ],
    },
  ],
  keyContributions: [
    {
      title: "Liquid-drop theory of nuclear fission (with Niels Bohr)",
      year: "1939",
      description:
        "Treated a heavy nucleus as a charged drop whose surface tension competes with electrical repulsion, and calculated how the energy needed to split it varies across nuclei and how fission cross sections depend on neutron energy. The analysis singled out uranium-235 and plutonium-239 as the nuclei most easily split by slow neutrons. Published in Physical Review volume 56, it remains the starting point of fission theory and shaped reactor and weapons design in the 1940s.",
    },
    {
      title: "Scattering matrix and nuclear structure methods",
      year: "1937–1949",
      description:
        "Introduced the S-matrix, a single table of amplitudes that links every incoming state of a collision to every outgoing one, and the resonating group method for describing nuclei as clusters. He also predicted positronium and polyelectrons. The S-matrix habit of describing a process only by how it maps inputs to outputs is the same viewpoint quantum circuit theory takes when it treats a computation as a unitary matrix.",
    },
    {
      title: "Revival of general relativity and the language of black holes",
      year: "1952–1973",
      description:
        "Built Princeton into a centre for gravitation research, introduced geons, geometrodynamics, quantum foam and the Planck-length scale for quantum gravity, coined “wormhole”, “black hole” and “a black hole has no hair”, and co-wrote the Wheeler–DeWitt equation and the textbook Gravitation with Misner and Thorne. The Wolf Foundation also credits him with recognising black holes as sinks of information, the link to his later work.",
    },
    {
      title: "Delayed-choice thought experiment",
      year: "1978",
      description:
        "Proposed choosing whether to recombine the two paths of an interferometer only after a single photon has entered it, including a cosmic version with gravitationally lensed quasar light. The proposal showed that a photon cannot be assigned a definite wave or particle story before the deciding measurement is registered. It was realised in increasingly clean experiments from 1986, culminating in the 2007 single-photon test by Jacques and colleagues with a space-like separated random choice.",
    },
    {
      title: "It from bit and the participatory universe",
      year: "1989",
      description:
        "Argued in “Information, physics, quantum: the search for links” that every physical quantity draws its meaning from yes-or-no answers to questions posed by measuring devices. The paper linked the idea to black hole entropy measured in bits and to quantum complementarity, illustrated by a surprise version of twenty questions. It is a research programme rather than a predictive theory, but it helped make information a respectable subject in fundamental physics.",
    },
    {
      title: "Mentoring and the Quantum Theory and Measurement collection",
      year: "1942–1992",
      description:
        "Supervised about 50 doctorates and many postdocs, among them Richard Feynman, Hugh Everett, Charles Misner, Kip Thorne and Jacob Bekenstein, and gave time and ideas to Wojciech Zurek, William Wootters and David Deutsch in Texas. With Zurek he edited Quantum Theory and Measurement, the collection of foundational papers that many early quantum information researchers used as their introduction to the measurement problem.",
    },
  ],
  honors: [
    { year: "1952", name: "Elected member, US National Academy of Sciences" },
    { year: "1968", name: "Enrico Fermi Award (presented in December 1968)" },
    { year: "1969", name: "Franklin Institute award (Franklin Medal) for contributions to understanding fission" },
    { year: "1970", name: "National Medal of Science (presented on 21 May 1971)" },
    { year: "1986", name: "Honorary degree, Princeton University" },
    { year: "1997", name: "Wolf Prize in Physics (1996/7)" },
  ],
  publications: [
    {
      title: "The Mechanism of Nuclear Fission (with Niels Bohr)",
      year: "1939",
      venue: "Physical Review 56, 426",
      url: "https://www.doi.org/10.1103/PHYSREV.56.426",
    },
    {
      title: "On the nature of quantum geometrodynamics",
      year: "1957",
      venue: "Annals of Physics (cited in the NAS biographical memoir)",
    },
    {
      title: "Gravitation (with Charles Misner and Kip Thorne)",
      year: "1973",
      venue: "Book, W. H. Freeman",
    },
    {
      title: "Quantum Theory and Measurement (edited with Wojciech Zurek), including Wheeler’s delayed-choice essay, pp. 182–213",
      year: "1983",
      venue: "Princeton University Press",
    },
    {
      title: "Information, physics, quantum: the search for links",
      year: "1989",
      venue: "Proceedings of the 3rd International Symposium on Foundations of Quantum Mechanics, Tokyo, pp. 354–368",
      url: "https://philarchive.org/rec/WHEIPQ",
    },
  ],
  legacy: [
    "In quantum optics, “Wheeler’s delayed choice” is now the name of a family of experiments rather than a single thought experiment. The 2016 Reviews of Modern Physics review by Ma, Kofler and Zeilinger organises a whole subfield around it, covering interferometer versions with photons and atoms, versions in which the choice is itself made by a quantum system, and versions based on entanglement. Each new photonic or atomic platform tends to run a delayed-choice test early, because it checks single-particle sources, fast switching and interference visibility at once.",
    "In quantum information, his influence runs mainly through people and vocabulary. The no-cloning theorem came from two researchers who were in his Texas circle; Quantum Theory and Measurement put the foundational papers in one place; and his insistence that information and measurement are physics rather than philosophy helped legitimise a research area that, before the 1990s, had few jobs and little funding. David Deutsch, whom Thorne’s memoir lists among Wheeler’s postdocs, went on to define the universal quantum computer.",
    "In gravity, the language Wheeler introduced is still in daily use, and the connection he drew between black holes and hidden bits is the starting point of the black hole information problem, now a central question linking quantum information to quantum gravity. Ideas such as counting entropy in bits per Planck area recur in modern discussions of holography and of entanglement in quantum gravity, though the technical work is due to later researchers.",
    "As a teacher he left a model of how to supervise: start from the exciting question, think aloud in front of students, admit errors loudly, and let students follow their own paths. Christensen’s count of about 51 doctoral students across three institutions, many of whom founded research groups of their own, gives an idea of how far that model spread.",
  ],
  misconceptions: [
    {
      myth: "The delayed-choice experiment proves that a measurement today can change what a photon did in the past.",
      fact: "Standard quantum mechanics predicts the results without any influence travelling backwards in time, and Wheeler said in 1989 that the observer does not influence the past. The experiment rules out assigning the photon a fixed wave or particle character before the deciding measurement is registered.",
    },
    {
      myth: "Wheeler invented the term black hole by himself, in a paper.",
      fact: "According to Princeton’s obituary, he was searching for a name during a 1967 talk at NASA’s Goddard Institute for Space Studies when someone in the audience suggested “black hole”, and he adopted it. Its appearance in print in 1968 is why some sources give that year.",
    },
    {
      myth: "Wheeler proved the no-cloning theorem.",
      fact: "The 1982 theorem is by Wootters and Zurek (with an independent proof by Dieks). Thorne’s memoir credits Wheeler with inspiring the work and with the phrase used as the paper’s title, not with the proof.",
    },
    {
      myth: "“It from bit” is a theory that derives quantum mechanics from information.",
      fact: "It is a slogan and research programme. The 1989 paper offers principles, clues and questions but no equations that predict new results. Later information-theoretic reconstructions of quantum theory are separate work by other researchers.",
    },
    {
      myth: "William Wootters was formally Wheeler’s doctoral student.",
      fact: "Sources differ. The Mathematics Genealogy Project lists Linda Reichl and Wheeler as advisers of Wootters’s 1980 Texas thesis, while Physics Today describes Wheeler as a generous mentor who was not his formal adviser. Both agree Wheeler strongly shaped his interest in foundations.",
    },
  ],
  faq: [
    {
      q: "Why does a physicist known for fission and black holes appear in a quantum computing encyclopedia?",
      a: "Because two ideas central to quantum information carry his name and several founders of the field passed through his group. The delayed-choice experiment is a standard test of single-photon interferometry, and “it from bit” is the best-known early statement that information is fundamental to physics. In Texas he worked alongside Wojciech Zurek and William Wootters, who proved the no-cloning theorem, and David Deutsch was among his postdocs. His edited book Quantum Theory and Measurement was a common entry point to the foundations of quantum mechanics for early researchers.",
    },
    {
      q: "What exactly is the delayed-choice experiment?",
      a: "A single photon goes through a two-path interferometer. If the paths are recombined at a second beam splitter, the photon shows interference, as if it took both paths. If they are not recombined, each detector reveals one path. Wheeler proposed making that choice only after the photon had already passed the first beam splitter, to show that you cannot say the photon “decided” to be a wave or a particle at the entrance. Quantum mechanics predicts the results either way without any backward-in-time effect.",
    },
    {
      q: "When was the delayed-choice experiment first done properly?",
      a: "Partial versions came from Carroll Alley’s group at Maryland in 1986, Hellmuth and colleagues in 1987 and Baldzuhn and colleagues in 1989, each with a limitation such as attenuated laser light or no space-like separation. The version usually cited as closing these gaps was by Jacques, Aspect, Roch and colleagues, published in Science in February 2007. It used single photons from a diamond colour centre, 48 m interferometer arms, a 40 ns electro-optic switch and a quantum random number generator, and found 94 per cent interference visibility in the closed setting.",
    },
    {
      q: "What does “it from bit” mean in plain words?",
      a: "It is the suggestion that every physical thing (“it”) gets its meaning from the answers to yes-or-no questions (“bits”) asked by measuring devices. Wheeler argued that quantities such as an electron’s position have no definite value until a device poses the question, and that the world we describe is built up from many such answers. He presented it in a 1989 paper in Tokyo, after earlier versions in Santa Fe, Philadelphia and Rome. It is a philosophical programme, not a tested theory.",
    },
    {
      q: "What is the surprise version of twenty questions?",
      a: "In the normal game, someone picks a word and you ask up to twenty yes-or-no questions to find it. In Wheeler’s surprise version the other players agree, without telling you, not to pick a word at all. Each answers however they like, so long as the answer is consistent with all previous answers. You still end with a word, but it was created by your sequence of questions. Wheeler used this to illustrate his view that measurement outcomes are not read off a pre-existing reality.",
    },
    {
      q: "How is black hole entropy connected to bits?",
      a: "The Bekenstein–Hawking entropy is proportional to the area of the horizon: one quarter of the area measured in Planck units, times Boltzmann’s constant. Dividing by ln 2 to convert to bits gives one bit for every 4 ln 2 ≈ 2.77 Planck areas, the number Wheeler quoted in 1989. For a black hole of one solar mass that comes to about 1.5 × 10⁷⁷ bits. Wheeler read this as the number of yes-or-no facts about the collapsed matter that the black hole hides.",
    },
    {
      q: "Did Wheeler win a Nobel Prize?",
      a: "No. His opened sources list many other honours: election to the National Academy of Sciences in 1952, the Enrico Fermi Award in 1968, a Franklin Institute award in 1969, the National Medal of Science for 1970, and the Wolf Prize in Physics for 1996/7, as well as the Albert Einstein Prize and the Niels Bohr International Gold Medal. Several of his students, Richard Feynman among them, did receive Nobel Prizes.",
    },
    {
      q: "Who were Wheeler’s best-known students?",
      a: "Richard Feynman, his first doctoral student (PhD 1942); Hugh Everett, whose 1957 relative-state thesis became the many-worlds interpretation; Charles Misner and Kip Thorne, his co-authors on Gravitation; and Jacob Bekenstein, who proposed black hole entropy. Robert Wald, William Unruh, Robert Geroch and Kenneth Ford were also his students, and Daniel Holz was the last. In Texas he worked closely with Wojciech Zurek (PhD 1979, postdoc to 1981) and William Wootters (PhD 1980).",
    },
    {
      q: "What was Wheeler’s role in the Manhattan Project?",
      a: "He joined Arthur Compton’s Metallurgical Laboratory in 1942 and from March 1943 was liaison to DuPont for the Hanford plutonium reactors. He argued for spare capacity in the reactor design in case an unknown fission product absorbed neutrons. When the first reactor started in 1944, such poisoning did occur, and the extra capacity allowed it to keep running. After the war he worked on thermonuclear weapons and set up Project Matterhorn at Princeton in 1951.",
    },
    {
      q: "Did Wheeler coin the word “black hole”?",
      a: "He popularised it. Princeton’s obituary says that during a talk on pulsars at NASA’s Goddard Institute for Space Studies in autumn 1967 an audience member suggested the name when he was searching for one, and Wheeler adopted it. The Wolf Foundation and the National Academy of Sciences memoir date the naming to 1968, when he used it in print. He also coined “wormhole”, “quantum foam” and the phrase “a black hole has no hair”.",
    },
  ],
  famousQuote: {
    text: "every physical quantity, every it, derives its ultimate significance from bits",
    source: "J. A. Wheeler, “Information, physics, quantum: the search for links” (1989), abstract",
  },
  related: [
    { label: "Mach–Zehnder interferometer", href: "/dictionary/mach-zehnder-interferometer" },
    { label: "Beam splitter", href: "/dictionary/beam-splitter" },
    { label: "Wave–particle duality and the double slit", href: "/learn/wave-particle-duality-double-slit" },
    { label: "Quantum interference", href: "/dictionary/quantum-interference" },
    { label: "Interpretations of quantum mechanics", href: "/learn/quantum-interpretations" },
    { label: "No-cloning theorem", href: "/learn/no-cloning-theorem" },
    { label: "Measurement collapse", href: "/dictionary/measurement-collapse" },
    { label: "Von Neumann entropy", href: "/dictionary/von-neumann-entropy" },
    { label: "Single-photon source", href: "/dictionary/single-photon-source" },
    { label: "A short history of quantum computing", href: "/learn/a-short-history-of-quantum-computing" },
  ],
  relatedPeople: ["richard-feynman", "wojciech-zurek", "william-wootters", "david-deutsch", "alain-aspect", "anton-zeilinger"],
  reviewed: "December 2026",
  sources: [
    {
      title: "Princeton University: Leading physicist John Wheeler dies at age 96 (14 April 2008)",
      url: "https://www.princeton.edu/news/2008/04/14/leading-physicist-john-wheeler-dies-age-96?section=topstories",
      note: "Birth date and place, death date, place and cause, Johns Hopkins PhD 1933, Princeton 1938–1976, Texas directorship to 1986, Project Matterhorn 1951, 1953 lost document, black hole naming at Goddard in autumn 1967, Fermi Award December 1968, other honours, autobiography, three-phase description, quotations from Thorne and Peebles.",
    },
    {
      title: "National Academy of Sciences Biographical Memoir: John Archibald Wheeler, by Kip S. Thorne (2019)",
      url: "https://www.nasonline.org/wp-content/uploads/2024/06/wheeler_john.pdf",
      note: "Johns Hopkins entry 1927, PhD under Herzfeld, Breit and Bohr postdocs, UNC 1935–1937, Princeton 1937–1976, Texas 1976–1987, fission paper and fissile nuclei, Hanford liaison and poisoning, Mike yield, geons, quantum foam, coinages, Bekenstein, delayed choice, Quantum Theory and Measurement, students and postdoc counts, NAS 1952.",
    },
    {
      title: "Physical Review: The Mechanism of Nuclear Fission (Bohr and Wheeler, 1939)",
      url: "https://www.doi.org/10.1103/PHYSREV.56.426",
      note: "Received 28 June 1939, volume 56 page 426; abstract on the liquid-drop treatment, critical fission energies and cross sections compared with experiment.",
    },
    {
      title: "PhilArchive: Information, physics, quantum: the search for links (Wheeler, 1989)",
      url: "https://philarchive.org/rec/WHEIPQ",
      note: "Record page and archived full text: Tokyo symposium of 28–31 August 1989, earlier versions in Santa Fe, Philadelphia and Rome, abstract wording of it from bit, four no’s, five clues, surprise twenty questions, 2.77 Planck areas per bit, statement that the observer does not influence the past.",
    },
    {
      title: "arXiv: Experimental realization of Wheeler’s delayed-choice GedankenExperiment (Jacques et al.)",
      url: "https://arxiv.org/abs/quant-ph/0610241",
      note: "Abstract and full text: posted 28 October 2006; NV centre source, 48 m arms, 160 ns transit, 40 ns EOM switch, QRNG, 94% visibility, 0.50 ± 0.01 open-port split, α = 0.12, timing argument, citation of Wheeler’s essay in Quantum Theory and Measurement.",
    },
    {
      title: "NASA ADS: Experimental Realization of Wheeler’s Delayed-Choice Gedanken Experiment (Science 315, 966)",
      url: "https://ui.adsabs.harvard.edu/abs/2007Sci...315..966J/abstract",
      note: "Journal, volume, page, February 2007 date and DOI of the published Science paper.",
    },
    {
      title: "arXiv: Delayed-choice gedanken experiments and their realizations (Ma, Kofler, Zeilinger)",
      url: "https://arxiv.org/abs/1407.2930",
      note: "Abstract and full text: Reviews of Modern Physics 88, 015005 (2016); dates Wheeler’s proposal to 1978 with papers to 1981, cosmic version, registered-phenomenon quotation, list of realisations from 1986 to 2012.",
    },
    {
      title: "Wolf Foundation: John A. Wheeler, Wolf Prize in Physics 1996/7",
      url: "https://wolffund.org.il/john-a-wheeler/",
      note: "Prize year and citation, affiliations, 1968 naming of the black hole, black holes as sinks of information, Feynman as first doctoral student.",
    },
    {
      title: "National Science Foundation: National Medal of Science recipient John A. Wheeler",
      url: "https://www.nsf.gov/honorary-awards/national-medal-science/recipients/john-a-wheeler",
      note: "Award year 1970, presentation on 21 May 1971, citation, Joseph Henry Professor at Princeton.",
    },
    {
      title: "Franklin Institute laureates: John Archibald Wheeler",
      url: "https://www.fi.edu/laureates/john-archibald-wheeler",
      note: "Franklin award in 1969 and its citation on fission and fissionable material.",
    },
    {
      title: "Physics Today: John Wheeler’s mentorship: An enduring legacy (Terry M. Christensen, April 2009)",
      url: "https://physicstoday.aip.org/features/john-wheelers-mentorship-an-enduring-legacy",
      note: "Counts of supervised theses at UNC, Princeton and Texas; Feynman PhD 1942; Zurek PhD 1979 and postdoc to 1981; Wootters thesis acknowledgements; recollections of Misner, Zurek, Feynman and others.",
    },
    {
      title: "Mathematics Genealogy Project: William Kent Wootters",
      url: "https://mathgenealogy.org/id.php?id=343378",
      note: "PhD University of Texas at Austin 1980, thesis title, advisers Linda Reichl and John Archibald Wheeler.",
    },
    {
      title: "Stanford Encyclopedia of Philosophy: Everett’s Relative-State Formulation of Quantum Mechanics (Jeffrey Barrett)",
      url: "https://plato.stanford.edu/archives/fall2022/entries/qm-everett/",
      note: "Wheeler as Everett’s PhD adviser, thesis accepted March 1957 after shortening a January 1956 draft, Bohr’s disapproval, Reviews of Modern Physics paper of July 1957.",
    },
  ],
};
