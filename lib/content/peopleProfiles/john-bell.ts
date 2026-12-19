import type { Person } from "../people";

export const person: Person = {
  slug: "john-bell",
  name: "John Stewart Bell",
  born: "1928",
  died: "1990",
  birthplace: "Belfast, Northern Ireland",
  nationality: "Born in Belfast; the Nobel Prize’s popular information calls him a Northern Irish physicist and the MacTutor biography calls him Irish",
  field: "Theoretical physics: foundations of quantum mechanics, particle physics and quantum field theory, accelerator physics",
  affiliations: [
    "CERN, Geneva, Theory Division (1960–1990)",
    "Atomic Energy Research Establishment, Harwell, UK (1949–1960, with time at Malvern on accelerator design)",
    "University of Birmingham (doctoral work under Rudolf Peierls, PhD 1956)",
    "Queen’s University Belfast (technical assistant from 1944; BSc 1948 and 1949)",
    "Stanford Linear Accelerator Center, University of Wisconsin and Brandeis University (leave of absence, 1963–64)",
  ],
  era: "foundations",
  shortBio:
    "Belfast-born CERN theorist whose 1964 inequality turned the debate over local hidden variables into a question that experiments could settle.",
  whyTheyMatter:
    "Bell showed in 1964 that any theory in which measurement results are fixed by local hidden properties must obey a numerical limit on correlations between distant measurements, and that quantum mechanics predicts a breach of that limit. A question that had been treated as philosophy became a measurement. Experiments from 1972 onwards, including a 2015 test across 1.3 km, came down on the side of quantum mechanics, and the 2022 Nobel Prize in Physics went to three of the experimenters. For quantum computing readers, Bell’s inequality is the reason entanglement counts as a resource with no classical copy, and it is the security test inside device-independent key distribution, demonstrated between two trapped ions in 2022.",
  life: [
    { year: "1928", event: "Born on 28 July in Belfast, the second of four children of John and Annie Bell. Because his father was also John, the family called him Stewart." },
    { year: "1944", event: "At 16, starts work as a junior laboratory assistant in the physics department of Queen’s University Belfast." },
    { year: "1948", event: "Graduates from Queen’s with first-class honours in experimental physics." },
    { year: "1949", event: "Takes a second first-class degree, in mathematical physics, taught mainly by Peter Paul Ewald, and joins the Atomic Energy Research Establishment at Harwell." },
    { year: "1951", event: "Takes leave from accelerator design work to study with Rudolf Peierls at the University of Birmingham (the year given by MacTutor and the Dictionary of Irish Biography; Jackiw and Shimony date the Birmingham leave to 1953–54)." },
    { year: "1954", event: "Marries Mary Ross, an accelerator physicist, and returns to a new elementary particle theory group at Harwell." },
    { year: "1956", event: "Receives his PhD from the University of Birmingham; the thesis includes a proof of the PTC (now usually called CPT) theorem." },
    { year: "1960", event: "Moves with Mary Bell to CERN in Geneva, joining the Theory Division while she works in the Accelerator Research Group." },
    { year: "1963–64", event: "On leave at SLAC, the University of Wisconsin and Brandeis University, writes his two papers on hidden variables." },
    { year: "1964", event: "“On the Einstein Podolsky Rosen paradox” appears in volume 1 of Physics Physique Fizika, in the issue dated November 1964." },
    { year: "1966", event: "“On the problem of hidden variables in quantum mechanics”, written first but delayed at the journal, appears in Reviews of Modern Physics, volume 38." },
    { year: "1969", event: "With Roman Jackiw, publishes “A PCAC puzzle: π0 → γγ in the σ-model” in Il Nuovo Cimento A, the paper behind the Adler–Bell–Jackiw anomaly." },
    { year: "1972", event: "Elected a Fellow of the Royal Society." },
    { year: "1990", event: "Dies of a stroke at his home in Geneva on 1 October, aged 62." },
  ],
  story: [
    {
      heading: "Belfast, a laboratory job and two degrees",
      paras: [
        "John Stewart Bell was born in Belfast on 28 July 1928, the second of four children of John Bell and Annie Bell (née Brownlee), according to the Dictionary of Irish Biography. MacTutor explains that the family used his middle name because his father was also John. APS News describes a household that was not well off: his mother was a dressmaker and his father sold horses. MacTutor says the family could not afford a grammar school, so he went to the Belfast Technical High School, which mixed university preparation with practical training.",
        "At 16, in 1944, Bell became a junior laboratory assistant in the physics department of Queen’s University Belfast, and after about a year he enrolled there as a student. He took a first-class honours degree in experimental physics in 1948 and a second first-class degree, in mathematical physics, in 1949. MacTutor names his main teacher that year as Peter Paul Ewald.",
        "Bell therefore knew laboratory work from the inside before he became a theorist, and his later foundational writing keeps asking what an actual apparatus does. APS News says he was already sceptical as a student of the Copenhagen habit of treating measurement as a primitive notion that the theory does not explain. That unease lasted forty years and became the subject of his 1990 paper “Against ‘measurement’”.",
        "Queen’s later honoured him. In July 1988, according to MacTutor, he received honorary degrees from Queen’s and from Trinity College Dublin. In 2015, APS News reports, a road on the Belfast waterfront was named Bell’s Theorem Crescent, commemorating the result rather than the man.",
      ],
    },
    {
      heading: "Harwell, Malvern and Birmingham: accelerators and the PTC theorem",
      paras: [
        "In 1949 Bell joined the UK Atomic Energy Research Establishment at Harwell. The Dictionary of Irish Biography says he started in reactor physics, in a group led by Klaus Fuchs, and soon moved to accelerator design at Malvern. Jackiw and Shimony, in their 2001 survey of his physics, say his first published paper was on strong focusing, the use of alternating magnetic lenses to keep a particle beam narrow, and describe one of his internal reports as setting out its algebra.",
        "In 1954 he married Mary Ross, who MacTutor says held mathematics and physics degrees from Scotland and worked in accelerator design for her whole career. In the preface to Speakable and Unspeakable in Quantum Mechanics, quoted by Jackiw and Shimony, Bell wrote of his papers: “When I look through these papers again I see her everywhere.”",
        "Harwell gave him leave to study theoretical physics at the University of Birmingham with Rudolf Peierls. MacTutor and the Dictionary of Irish Biography put the leave in 1951; Jackiw and Shimony date it to 1953–54 and name Paul Matthews alongside Peierls as supervisor. All agree on a PhD in 1956. He then rejoined Harwell, in a new elementary particle theory group, until 1960.",
        "His thesis contained a proof of what was then called the PTC theorem, now usually written CPT: any local quantum field theory that respects special relativity is unchanged when time reversal (T), reflection of space through a point (P) and swapping particles for antiparticles (C) are applied together. Each operation alone need not be a symmetry of nature; the combination must be.",
        "Bell was not first. MacTutor notes that Lüders and Pauli published slightly earlier, and Jackiw and Shimony say he lost priority to Lüders by about a year, though his 1955 paper “Time reversal in field theory” is still valued for its simple derivation. The CPT theorem is a statement about what follows from locality plus relativity. His 1964 theorem would be another statement about what follows from locality, with a very different answer.",
      ],
    },
    {
      heading: "CERN from 1960: theory, accelerators and accelerated electrons",
      paras: [
        "In 1960 John and Mary Bell moved to CERN in Geneva, where both stayed for the rest of their careers: he in the Theory Division, she in the Accelerator Research Group, according to Jackiw and Shimony. MacTutor counts around 80 papers by him on high-energy physics and quantum field theory. Foundations of quantum mechanics was something he did alongside that job.",
        "He did not leave accelerators behind. Jackiw and Shimony describe his papers on electron cooling, which shrinks the momentum spread of a heavy-particle beam by sending it alongside cold electrons, written while the Super Proton Synchrotron was being designed. Stochastic cooling was chosen for that machine, but electron cooling of the kind he analysed was later used on CERN’s Low Energy Antiproton Ring. He also wrote on bremsstrahlung losses in electron–positron linear colliders and lectured on Hamiltonian mechanics at the CERN Accelerator School.",
        "One later project joined accelerators to quantum field theory. In 1976 William Unruh predicted that a uniformly accelerated detector in empty space should register thermal radiation at a temperature proportional to its acceleration. Jackiw and Shimony recount that Jon Leinaas, a CERN fellow in the early 1980s, asked Bell whether an elementary particle could serve as such a detector. Bell suggested looking at the spin polarisation that electrons acquire circling in a storage ring, and the study gave what Jackiw and Shimony call a qualified positive answer.",
        "Bell died suddenly of a stroke on 1 October 1990, at home in Geneva, aged 62, according to the Dictionary of Irish Biography. MacTutor reports that he had been nominated for a Nobel Prize and suggests he would probably have received one had he lived about ten years longer.",
      ],
    },
    {
      heading: "How the 1964 theorem came about",
      paras: [
        "Jackiw and Shimony trace Bell’s interest in hidden variables to 1952 and discussions with Franz Mandl at Harwell. That year David Bohm published a version of quantum mechanics in which particles have definite positions guided by the wavefunction, although a proof by John von Neumann was widely taken to rule out such hidden-variable theories. Bell’s reaction, quoted by MacTutor and APS News, was that in 1952 he “saw the impossible done”.",
        "That left two puzzles. What was wrong with von Neumann’s proof, if a counterexample existed? And in Bohm’s theory, what happens to one particle of a pair depends instantly on how the other is measured, however far away. Would every hidden-variable theory have to behave that way?",
        "Bell had time to answer both only on leave. APS News says he and Mary went to the United States on sabbatical in 1963, and Jackiw and Shimony name the stops: the Stanford Linear Accelerator Center, the University of Wisconsin and Brandeis University. The 1966 paper lists his address as SLAC with a permanent address at CERN; the 1964 paper lists Wisconsin, with a footnote saying he was on leave from SLAC and CERN.",
        "He wrote the von Neumann paper first, but APS News says the manuscript was misfiled at the journal and letters went unanswered, so it appeared only in 1966. The second paper, which relies on the first, came out in November 1964 in volume 1 of Physics Physique Fizika, a new journal that closed four years later. APS News adds that it collected fewer than a dozen citations in its first six years. Interest grew once it was clear, from 1969, that the theorem could be tested with pairs of photons.",
      ],
    },
    {
      heading: "What Einstein, Podolsky and Rosen asked",
      paras: [
        "The title of Bell’s 1964 paper points back to an argument by Einstein, Podolsky and Rosen, usually shortened to EPR, which the paper cites as its first reference. It opens with an epigraph from Einstein, shown on the journal’s page: the real situation of a distant system S2 is independent of what is done to the system S1. That is the locality assumption, and the paper is about what follows from it.",
        "Bell worked with a spin version of the EPR set-up. Two spin-1/2 particles are prepared in the singlet state, which has zero total spin, and sent in opposite directions. Each passes a magnet that measures its spin along a chosen direction, giving +1 (up) or −1 (down). In qubit notation the singlet is (|01⟩ − |10⟩)/√2, one of the four Bell states.",
        "Two facts set up the puzzle. Each particle alone gives +1 or −1 at random, 50% each, whatever direction is chosen. Yet if both sides measure along the same direction, the results are always opposite: find +1 at side 1 and you know side 2 will give −1.",
        "EPR reasoned that if the result at side 2 can be predicted with certainty without touching side 2, and nothing travels faster than light, then it must have been fixed all along. Each particle must carry an instruction, a hidden variable usually written λ, saying what to answer for every direction. Quantum mechanics has no λ, so on this view it is incomplete.",
        "Until 1964 this looked like a matter of taste, because perfect anticorrelation at equal settings is easy to explain with instructions: give the two particles opposite lists. Bell’s step was to ask what happens when the two sides choose different directions. There the two pictures part company, and the gap can be measured.",
      ],
    },
    {
      heading: "The 1966 paper: why the old proofs did not settle it",
      paras: [
        "Before showing what local hidden variables cannot do, Bell had to deal with the claim that hidden variables of any kind were already ruled out. The abstract of his 1966 Reviews of Modern Physics paper says he examines the proofs by von Neumann and others, finds their essential axioms unreasonable, and suggests that the assumption worth studying is that distant systems are independent of one another.",
        "Von Neumann had assumed that values assigned by a hidden-variable state must add like quantum averages: the value of A + B equals the value of A plus the value of B, even when A and B cannot be measured together. Jackiw and Shimony summarise Bell’s objection: averages over many runs are additive, but there is no physical reason for individual results of incompatible measurements to be, since measuring A + B may need a different apparatus altogether. Bell then built explicit hidden-variable models for a single spin-1/2 that reproduce all the quantum averages. Jackiw and Shimony quote his verdict: “That so much follows from such apparently innocent assumptions leads us to question their innocence.”",
        "The paper also examines a stronger argument based on a theorem of Gleason. Bell showed that for systems with three or more distinguishable states, no consistent assignment of definite values exists if each observable’s value is fixed independently of what is measured alongside it. Jackiw and Shimony note that Kochen and Specker published an independent proof the following year.",
        "Bell located the hidden assumption: that a value does not depend on which compatible observables are measured with it. Drop it and you have contextual hidden variables, where the outcome depends on the whole arrangement. Bohm’s theory is contextual in this sense.",
        "If the context includes a setting a kilometre away, contextuality becomes nonlocality. The 1966 paper asks whether that is unavoidable; the 1964 paper, published first, answers yes.",
      ],
    },
    {
      heading: "Bell’s inequality, step by step",
      paras: [
        "Jackiw and Shimony set out the 1964 argument in a few lines. Each pair carries a hidden variable λ drawn from some distribution. The result at side 1 for direction a is A(a, λ) = ±1, and at side 2 for direction b it is B(b, λ) = ±1. Locality means A does not depend on b and B does not depend on a. Perfect anticorrelation means B(x, λ) = −A(x, λ) for every direction x.",
        "Define the correlation P(a, b) as the average of A × B over many pairs, from +1 (always the same) to −1 (always opposite). Bell showed that any three directions must then satisfy 1 + P(b, c) ≥ |P(a, b) − P(a, c)|. The proof uses only the facts that each result is ±1 and that the instructions are fixed before the particles separate, so the distribution of λ never matters and the bound covers every local hidden-variable theory at once.",
        "For the singlet, quantum mechanics gives P(a, b) = −cos θ, where θ is the angle between the directions (Jackiw and Shimony write it as −a·b). The worked example shows three directions 60° apart breaking the inequality by a factor of two.",
        "The original version assumes perfect anticorrelation, which no real apparatus achieves, and fully deterministic results. Bell’s 1971 version, described by Jackiw and Shimony, drops both: λ may fix only probabilities, and the inequality becomes |P(a, b) − P(a, b′)| + |P(a′, b′) + P(a′, b)| ≤ 2. That is essentially the form Clauser, Horne, Shimony and Holt had published in 1969 with an experiment in mind.",
      ],
      worked: {
        title: "Breaking Bell’s 1964 inequality with three directions 60° apart",
        steps: [
          "Choose three measurement directions in one plane: a at 0°, b at 60°, c at 120°.",
          "Angles between them: a to b is 60°, a to c is 120°, b to c is 60°.",
          "Quantum predictions for the singlet, P = −cos θ: P(a, b) = −cos 60° = −0.5; P(a, c) = −cos 120° = +0.5; P(b, c) = −cos 60° = −0.5.",
          "Left side of the inequality: 1 + P(b, c) = 1 − 0.5 = 0.5.",
          "Right side: |P(a, b) − P(a, c)| = |−0.5 − 0.5| = 1.0.",
          "Bell requires 0.5 ≥ 1.0 for any local hidden-variable theory. Quantum mechanics predicts 1.0, twice the allowed amount.",
          "Checking other choices of the form b = φ, c = 2φ in python3 shows that φ = 60° gives the largest gap for this inequality: 1.0 against a bound of 0.5.",
        ],
      },
    },
    {
      heading: "From Bell to CHSH: an inequality you can test",
      paras: [
        "Physical Review Letters received “Proposed experiment to test local hidden-variable theories” by Clauser, Horne, Shimony and Holt on 4 August 1969 and published it on 13 October. The abstract says they generalise Bell’s theorem to experiments that can actually be done, proposing an extension of an experiment by Kocher and Commins on polarisation correlations of photon pairs.",
        "Two stations, Alice and Bob, each choose between two settings (a or a′, b or b′) and record +1 or −1. From many runs they estimate four correlations and combine them into S = E(a, b) − E(a, b′) + E(a′, b) + E(a′, b′).",
        "Why is |S| at most 2 for any local model? In each run a local model fixes Alice’s answers x and x′ and Bob’s answers y and y′, each ±1. The combination xy − xy′ + x′y + x′y′ equals x(y − y′) + x′(y + y′). One bracket is 0 and the other ±2, so every run contributes exactly +2 or −2, and the average cannot exceed 2 in size. Checking all 16 sign choices in python3 gives only −2 and +2.",
        "For polarisation-entangled photons in the state (|HH⟩ + |VV⟩)/√2, the correlation between polarisers at angles α and β is E = cos 2(α − β). The angles in the table give three correlations of +0.7071 and one of −0.7071, so S = 4 × 0.7071 = 2.828, which is 2√2. No quantum state or choice of angles does better, so experimenters work with a ratio of at most 1.414 over the local limit, and noise eats into it: in a simple model where only a fraction V of pairs behave ideally, S = 2.828 × V, so the violation vanishes below V = 0.707.",
        "CHSH needs no perfect anticorrelation and only two settings per side. It can also be read as a game: Alice and Bob win a round if their answers agree, except when both use their second setting, when they must differ. Any local strategy wins at most 75% of rounds; the ideal entangled strategy wins about 85.4%, since the winning probability is 1/2 + S/8. That game form is how device-independent protocols state nonlocality.",
      ],
      table: {
        caption: "Optimal CHSH settings for polarisation-entangled photons, with E = cos 2(α − β)",
        head: ["Pair of settings", "Alice’s angle α", "Bob’s angle β", "α − β", "Correlation E"],
        rows: [
          ["a, b", "0°", "22.5°", "−22.5°", "+0.7071"],
          ["a, b′", "0°", "67.5°", "−67.5°", "−0.7071"],
          ["a′, b", "45°", "22.5°", "+22.5°", "+0.7071"],
          ["a′, b′", "45°", "67.5°", "−22.5°", "+0.7071"],
          ["S = E(a,b) − E(a,b′) + E(a′,b) + E(a′,b′)", "", "", "", "2.828 (local limit 2)"],
        ],
      },
    },
    {
      heading: "Experiments from 1972 to 2015 and the loopholes",
      paras: [
        "According to the Nobel Prize’s popular information for 2022, John Clauser became interested in Bell’s idea as a student in the 1960s. In 1972, with doctoral student Stuart Freedman, he ran the first test: excited calcium atoms emitted polarisation-entangled photon pairs, measured by polarising filters on each side. The result clearly violated a Bell inequality. The Nobel text also notes that only a small fraction of photons were produced and detected, and that the filter angles were fixed in advance.",
        "Each weakness is a loophole. If most photons go undetected, the detected ones might be a biased sample (the detection loophole). If settings are fixed before emission, a signal no faster than light could in principle tell the source what to expect (the locality loophole).",
        "Aspect, Dalibard and Roger at the Institut d’Optique in Orsay attacked the locality loophole. Their paper, published on 20 December 1982, describes acousto-optical switches running near 50 MHz that flipped each analyser between two orientations in a time short compared with the photons’ flight. The abstract reports agreement with quantum mechanics and a violation of Bell’s inequalities by 5 standard deviations; the Nobel text gives the filter separation as about six metres.",
        "Closing both loopholes at once took until 2015. A team with B. Hensen as first author and R. Hanson as last posted the result on arXiv on 24 August 2015: entangled electron spins 1.3 km apart, produced by an event-ready scheme and read out efficiently, gave S = 2.42 ± 0.20 over 245 trials, with a P-value of 0.039. That is (2.42 − 2) / 0.20 = 2.1 standard deviations above the local limit. Zeilinger’s group, the Nobel text adds, used random number generators to switch settings and, in one test, light from distant galaxies.",
        "One assumption cannot be tested away: that setting choices are not correlated with the hidden variables, often called measurement independence. The galaxy experiment pushes any such correlation far back in time but cannot remove it.",
      ],
      table: {
        caption: "Selected Bell-test milestones, as reported in the sources listed for this profile",
        head: ["Year", "Who", "System", "Reported result", "Main step forward"],
        rows: [
          ["1969", "Clauser, Horne, Shimony, Holt", "Proposal using photon polarisation", "Inequality for realisable experiments", "Made Bell’s theorem testable with real detectors"],
          ["1972", "Freedman and Clauser", "Calcium atomic cascade photons", "Clear violation, agrees with quantum mechanics", "First experimental test"],
          ["1982", "Aspect, Dalibard, Roger, Orsay", "Photons with switches near 50 MHz", "Violation by 5 standard deviations", "Settings changed during flight"],
          ["2015", "Hensen et al. (last author Hanson)", "Electron spins 1.3 km apart", "S = 2.42 ± 0.20, 245 trials, P = 0.039", "Locality and detection loopholes closed together"],
          ["2022", "Nadlinger et al.", "Two strontium ions about 2 m apart", "S = 2.677(6), 1.5 million pairs", "Bell violation used to certify a secret key"],
        ],
      },
      worked: {
        title: "The timing budget of a locality test",
        steps: [
          "Speed of light: c = 299,792,458 m/s, or about 0.3 m per nanosecond.",
          "Aspect 1982: filters about 6 m apart. Light needs 6 / 299,792,458 s ≈ 20 ns to cross that gap.",
          "The switches ran near 50 MHz, so one full cycle takes 1 / (50 × 10⁶) s = 20 ns, and the paper’s abstract says each change of orientation takes a time short compared with the photons’ transit time. The setting at one end can change after the photons have left the source and before any light-speed signal could carry the choice to the far analyser.",
          "Hensen et al. 2015: stations 1.3 km apart. Light needs 1,300 / 299,792,458 s ≈ 4.3 μs to cross.",
          "So in the 2015 test each side had about 4.3 μs, counted from its setting choice, to finish its measurement before a light-speed signal from the other side’s choice could arrive. The larger distance is what made room for slow but efficient spin readout.",
        ],
      },
    },
    {
      heading: "The other half of his physics: the Adler–Bell–Jackiw anomaly",
      paras: [
        "Within particle physics Bell is equally known for a paper with Roman Jackiw. Springer’s record shows that Il Nuovo Cimento A received “A PCAC puzzle: π0 → γγ in the σ-model” on 11 September 1968 and published it in volume 60, pages 47 to 61, in March 1969, with Bell at CERN and Jackiw a Junior Fellow at Harvard.",
        "The puzzle concerned the observed decay of the neutral pion into two photons. Current algebra and the hypothesis called PCAC (partially conserved axial current), together with gauge invariance, implied that the decay should vanish for a massless pion, so a light real pion should barely decay this way. The abstract states that expectation and reports that an explicit calculation in the σ-model, a model of pions and nucleons, does not give zero.",
        "Bell and Jackiw traced the mismatch to regularisation, the procedure used to tame infinities in quantum field theory. Conservation of the axial current, a symmetry of the classical theory, cannot survive quantisation together with gauge invariance. Jackiw and Shimony call this a new form of symmetry breaking produced by quantisation. Stephen Adler found it independently and, with Bardeen, showed that no further diagrams contribute, hence the name Adler–Bell–Jackiw anomaly.",
        "Jackiw and Shimony note that requiring anomalies to cancel constrains which gauge theories are consistent; in the Standard Model it demands a balance of quarks and leptons with their observed charges. ’t Hooft used the anomaly to show that proton decay is allowed in principle but exponentially suppressed.",
        "The method echoes 1964: take a trusted conclusion, find exactly which assumptions it rests on, and show that quantum theory breaks one of them.",
      ],
    },
    {
      heading: "Beables, measurement and Bell’s later views",
      paras: [
        "Bell kept refining the theorem. Jackiw and Shimony describe three versions: the deterministic 1964 one, the probabilistic 1971 one, and a later one titled “La nouvelle cuisine” that states locality explicitly in terms of regions of space-time and what can influence events in them.",
        "He also changed his vocabulary. Jackiw and Shimony report that he disliked the phrase hidden variables because it suggests quantities beyond the reach of experiment. In “The theory of local beables” (1975) he introduced beables, the things a theory says exist, as opposed to observables, the things it says we measure. A local beable belongs to a region of space-time. A theory, he argued, should say what is there and explain measurement results in terms of it.",
        "That is the theme of “Against ‘measurement’” (1990), which Jackiw and Shimony describe as a polemic against textbook treatments of measurement; they quote his objection to restricting quantum mechanics to “piddling laboratory operations”. APS News quotes his name for the Copenhagen boundary between quantum system and classical apparatus: the “shifty split”.",
        "Bell did not settle on one interpretation. Jackiw and Shimony say he admired the de Broglie–Bohm theory for making nonlocality impossible to ignore, while finding its particle positions suspiciously classical and doubting its field-theory form could be made fully relativistic. He saw the spontaneous-collapse model of Ghirardi, Rimini and Weber as very promising, because it suggested that only a small change might make the theory, in his word, rational.",
      ],
    },
    {
      heading: "What the theorem does not say",
      paras: [
        "Bell’s theorem is often summarised in ways that go beyond what it proves. It does not show that quantum mechanics is correct. It shows that local hidden-variable theories and quantum mechanics predict different results for the same experiment; experiments decide which nature follows.",
        "It does not allow faster-than-light messages. Each side of a singlet sees a fair coin whatever the other side does. The correlation appears only when the two lists are compared, which needs an ordinary signal. This no-signalling property coexists with Bell nonlocality.",
        "It does not say which assumption to give up. The derivation needs locality, pre-existing values (often loosely called realism) and measurement independence; a violation means at least one fails. Bohm’s theory keeps definite properties and gives up locality; other readings keep no signalling and drop pre-assigned outcomes. And the 1966 paper had already shown that hidden variables as such survive if they are contextual.",
        "Bell did not work on quantum computing. He died in October 1990, and none of the papers discussed here addresses it. His work enters quantum information through later readings: entanglement produces correlations with no classical explanation, and a Bell violation can be checked from input and output statistics alone.",
        "Finally, a CHSH test checks one pattern of correlations between two parties, and passing or failing it does not measure everything a state can do. For quantum hardware, fidelity and error rates are the everyday measures; Bell tests are kept for certification without trust.",
      ],
    },
    {
      heading: "From foundations to devices: Bell tests as a security check",
      paras: [
        "What turned Bell’s theorem into a tool is that S can be computed from nothing but the inputs (settings) and outputs (±1 results) of two boxes. If S is well above 2, the outputs could not have been fixed in advance by shared instructions, whoever built the boxes. That is what device-independent means: no model of the hardware is needed.",
        "Key distribution is the clearest application. If Alice and Bob see a strong violation, an eavesdropper holding classical information about the boxes cannot also know their results, because that would be a local hidden-variable description. The Nobel popular information lists quantum-encrypted communication among the applications, along with entanglement over tens of kilometres of fibre and between a satellite and a ground station.",
        "A 15-author team with D. P. Nadlinger first and J.-D. Bancal last posted a demonstration of device-independent key distribution on arXiv on 29 September 2021, published in Nature in 2022 (volume 607, pages 682 to 686). Two strontium-88 ions about two metres apart were entangled via photons sent over short fibres to a central station. The paper reports a fidelity of 96.0% to the closest maximally entangled state and S = 2.677 during characterisation, with 2.64 used conservatively in the security analysis.",
        "The worked example turns these figures into rates. The key arrived at a few bits per second over metres, far from a practical link, but its security rested only on the Bell statistics, the property Bell’s inequality uniquely provides.",
      ],
      worked: {
        title: "Key rate in the 2022 device-independent key distribution experiment",
        steps: [
          "Reported figures: about 1.5 million Bell pairs, roughly 7.9 hours of data acquisition, 95,884 bits of key generated, 256 bits of private randomness consumed, net key gain 95,628 bits.",
          "Check the net figure: 95,884 − 256 = 95,628 bits.",
          "Pairs per second: 1,500,000 / (7.9 × 3,600 s) = 1,500,000 / 28,440 ≈ 53 pairs per second.",
          "Net key per second: 95,628 / 28,440 ≈ 3.4 bits per second.",
          "Net key per entangled pair: 95,628 / 1,500,000 ≈ 0.064 bits, so roughly 16 pairs are spent for each secret bit.",
          "Why so few bits per pair: some rounds are used for testing, and the amount of key that can be certified depends on how far S is above 2. The analysis used S = 2.64, against the ideal 2.828.",
        ],
      },
    },
  ],
  keyContributions: [
    {
      title: "Bell’s theorem and inequality",
      year: "1964",
      description:
        "In “On the Einstein Podolsky Rosen paradox”, Bell showed that any theory in which two separated particles carry pre-set answers and no influence passes between the measurements must satisfy 1 + P(b, c) ≥ |P(a, b) − P(a, c)|. Quantum mechanics predicts correlations for the singlet state that break this bound, so local hidden variables and quantum theory disagree about an experiment that can be performed.",
    },
    {
      title: "Critique of the impossibility proofs for hidden variables",
      year: "1966",
      description:
        "In Reviews of Modern Physics, Bell showed that von Neumann’s proof rested on an unreasonable assumption about adding values of incompatible observables, built hidden-variable models for a single spin that reproduce quantum averages, and proved a Gleason-type result that points to contextuality. He identified the independence of distant systems as the assumption that really needed study.",
    },
    {
      title: "Adler–Bell–Jackiw anomaly",
      year: "1969",
      description:
        "With Roman Jackiw, Bell resolved the puzzle of why the neutral pion decays into two photons despite current-algebra arguments that the decay should vanish for a massless pion. They showed that the classical conservation of the axial current is broken by quantisation itself. Anomaly cancellation later became a consistency condition for gauge theories, including the Standard Model.",
    },
    {
      title: "Proof of the PTC (CPT) theorem",
      year: "1955–1956",
      description:
        "In his Birmingham doctoral work and the 1955 paper “Time reversal in field theory”, Bell proved that local, relativistically invariant quantum field theories are unchanged under combined space inversion, time reversal and charge conjugation. Lüders and Pauli published slightly earlier, but Jackiw and Shimony describe Bell’s derivation as notable for its elementary approach.",
    },
    {
      title: "Generalised inequality for stochastic local theories",
      year: "1971",
      description:
        "Following the 1969 CHSH proposal, Bell reworked his theorem so that hidden variables need only fix probabilities of results rather than the results themselves, and so that perfect anticorrelation is no longer assumed. The resulting inequality, bounded by 2 for any local model, is the form used in experiments and in device-independent protocols.",
    },
    {
      title: "Accelerator physics at Harwell and CERN",
      year: "1950s–1980s",
      description:
        "Bell’s early reports set out the algebra of strong focusing for particle beams. At CERN he analysed electron cooling, a method later used on the Low Energy Antiproton Ring, studied bremsstrahlung losses in linear colliders, lectured at the CERN Accelerator School and, with Jon Leinaas, related the Unruh effect to the spin polarisation of electrons in storage rings.",
    },
  ],
  honors: [
    { year: "1972", name: "Fellow of the Royal Society" },
    { year: "1982", name: "Reality Foundation Prize (shared with John Clauser)" },
    { year: "1987", name: "Honorary foreign member, American Academy of Arts and Sciences" },
    { year: "1988", name: "Dirac Medal of the Institute of Physics" },
    { year: "1988", name: "Honorary degrees from Queen’s University Belfast and Trinity College Dublin" },
    { year: "1989", name: "Dannie Heineman Prize for Mathematical Physics (American Physical Society)" },
    { year: "1989", name: "Hughes Medal of the Royal Society" },
  ],
  publications: [
    {
      title: "On the Einstein Podolsky Rosen paradox",
      year: "1964",
      venue: "Physics Physique Fizika 1, 195–200",
      url: "https://journals.aps.org/ppf/abstract/10.1103/PhysicsPhysiqueFizika.1.195",
    },
    {
      title: "On the problem of hidden variables in quantum mechanics",
      year: "1966",
      venue: "Reviews of Modern Physics 38, 447",
      url: "https://journals.aps.org/rmp/abstract/10.1103/RevModPhys.38.447",
    },
    {
      title: "A PCAC puzzle: π0 → γγ in the σ-model (with R. Jackiw)",
      year: "1969",
      venue: "Il Nuovo Cimento A 60, 47–61",
      url: "https://link.springer.com/article/10.1007/BF02823296",
    },
    {
      title: "Time reversal in field theory",
      year: "1955",
      venue: "Proceedings of the Royal Society of London A 231, 479–495",
    },
    {
      title: "Speakable and Unspeakable in Quantum Mechanics (collected papers)",
      year: "1987",
      venue: "Book",
    },
  ],
  legacy: [
    "Bell’s main legacy is a change in what counts as a physics question. Before 1964, whether quantum mechanics could be completed by hidden instructions was argued about in words. After 1964 it had a number attached, and from 1972 that number was being measured. The Nobel Prize in Physics for 2022, awarded to Alain Aspect, John Clauser and Anton Zeilinger, recognised that line of experiments with entangled photons. Bell had died 32 years earlier.",
    "For quantum information, his inequality supplies the cleanest proof that entanglement is not just correlation. Two parties who share classical randomness can win the CHSH game at most 75% of the time; with entanglement they can reach about 85%. That gap is the reason entanglement is treated as a resource, and it is the basis for device-independent protocols in which a Bell violation, rather than a model of the hardware, guarantees security. A 2022 experiment showed such a protocol producing a secret key between two trapped ions.",
    "Within particle physics, the anomaly paper with Roman Jackiw has had a separate and very long life. The requirement that gauge anomalies cancel is one of the consistency checks every candidate theory has to pass, and in the Standard Model it ties the charges of quarks and leptons together.",
    "Bell also left a style. His foundations papers, collected in Speakable and Unspeakable in Quantum Mechanics, insist that a theory say what exists and treat measurement as a physical process like any other. Terms he used, such as beables and the shifty split, give a compact way to state what a complete theory owes its readers: an account of what exists, from which measurement results follow.",
  ],
  misconceptions: [
    {
      myth: "Bell’s theorem proves that quantum mechanics is true.",
      fact: "The theorem proves that local hidden-variable theories and quantum mechanics predict different results for the same experiment. It is experiments, starting with Freedman and Clauser in 1972, that found nature follows the quantum predictions.",
    },
    {
      myth: "Entanglement lets you send signals faster than light, and Bell proved it.",
      fact: "Each side of a Bell test on its own sees random results whatever the other side does. The correlations only show up when the two records are compared through an ordinary channel, so no message travels faster than light.",
    },
    {
      myth: "Bell showed that hidden-variable theories are impossible.",
      fact: "His 1966 paper argued the opposite about von Neumann’s proof and built working hidden-variable models for a single spin. What his 1964 theorem rules out is hidden variables that are also local. Bohm’s nonlocal theory survives.",
    },
    {
      myth: "Bell received a Nobel Prize for his theorem.",
      fact: "He did not. MacTutor reports that he was nominated, but he died in 1990. The 2022 Nobel Prize in Physics went to Aspect, Clauser and Zeilinger, three experimenters who tested his inequalities.",
    },
  ],
  faq: [
    {
      q: "What is Bell’s theorem in one paragraph?",
      a: "Suppose two particles fly apart and each carries a hidden list of answers for every measurement it might face, with no influence passing between the two measuring stations. Bell showed in 1964 that the correlations between the two sides’ results must then obey an inequality. Quantum mechanics predicts that suitably entangled particles break it. So no theory of that local, pre-programmed kind can reproduce all of quantum mechanics, and experiments can tell the two apart.",
    },
    {
      q: "When and where did Bell write the 1964 paper?",
      a: "During a leave of absence from CERN in 1963–64, which Jackiw and Shimony say he spent at the Stanford Linear Accelerator Center, the University of Wisconsin and Brandeis University. The published paper gives his address as the Department of Physics at the University of Wisconsin, Madison, with a footnote that he was on leave from SLAC and CERN. It appeared in the November 1964 issue of Physics Physique Fizika, volume 1.",
    },
    {
      q: "Who first tested Bell’s inequality experimentally?",
      a: "Stuart Freedman and John Clauser, in 1972, according to the Nobel Prize’s popular information. They measured polarisation correlations of photon pairs emitted by excited calcium atoms and found a violation consistent with quantum mechanics. The Nobel popular information notes that the experiment detected only a small fraction of the photons and used filter settings fixed in advance, which left loopholes for later experiments to close.",
    },
    {
      q: "What was the first loophole-free Bell test?",
      a: "The 2015 experiment posted on arXiv on 24 August 2015 by a team with B. Hensen as first author and R. Hanson as last closed the locality and detection loopholes in one experiment. It used entangled electron spins in two labs 1.3 km apart, with event-ready entanglement and efficient readout, and reported S = 2.42 ± 0.20 over 245 trials, P = 0.039. The assumption that setting choices are independent of hidden variables cannot be removed by any experiment.",
    },
    {
      q: "What does Bell’s theorem have to do with quantum computing?",
      a: "Bell never worked on quantum computing; he died in 1990. His theorem matters to the field in two ways. It shows that entangled qubits produce correlations that no classical shared randomness can copy, which is part of why entanglement is treated as a resource. And because a Bell violation can be checked from inputs and outputs alone, it lets users certify keys or randomness from devices they do not trust, as in the 2022 trapped-ion key distribution experiment.",
    },
    {
      q: "What is the Adler–Bell–Jackiw anomaly?",
      a: "It is the breaking of a classical symmetry, conservation of the axial current, by the process of quantisation. Bell and Roman Jackiw found it in 1969 while explaining why the neutral pion decays into two photons when standard arguments said the decay should vanish for a massless pion. Stephen Adler found the effect independently. Requiring such anomalies to cancel is now a basic consistency check on gauge theories, including the Standard Model.",
    },
    {
      q: "Was Bell Irish or British?",
      a: "He was born in Belfast, in Northern Ireland, in 1928 and worked in England and then Switzerland. The sources consulted for this profile describe him in different ways: the Nobel Prize’s popular information calls him a Northern Irish physicist, and the MacTutor biography calls him an Irish mathematician who worked in quantum mechanics. None of them states his citizenship, so we do not state one here.",
    },
    {
      q: "What are beables?",
      a: "Beables is Bell’s word for the things a physical theory says actually exist, as opposed to observables, which are defined by what we measure. He introduced it in “The theory of local beables” in 1975, partly because he disliked the phrase hidden variables, which suggested quantities beyond the reach of experiment. A local beable belongs to a definite region of space-time, and he used the idea to state precisely what a local theory is.",
    },
  ],
  famousQuote: {
    text: "In 1952 I saw the impossible done.",
    source: "John Bell, on David Bohm’s 1952 hidden-variable theory, as quoted in the MacTutor History of Mathematics biography (University of St Andrews)",
  },
  related: [
    { label: "Bell inequality", href: "/dictionary/bell-inequality" },
    { label: "Bell state", href: "/dictionary/bell-state" },
    { label: "Bell states and the CHSH test (lesson)", href: "/learn/bell-states-and-the-chsh-test" },
    { label: "Bell inequality lab", href: "/bell-inequality-lab" },
    { label: "EPR paradox", href: "/dictionary/epr-paradox" },
    { label: "Local hidden variables", href: "/dictionary/local-hidden-variables" },
    { label: "Quantum nonlocality", href: "/dictionary/quantum-nonlocality" },
    { label: "No-signalling theorem", href: "/dictionary/no-signalling-theorem" },
    { label: "Device-independent QKD", href: "/algorithms/device-independent-qkd" },
    { label: "E91 protocol", href: "/algorithms/e91-protocol" },
  ],
  relatedPeople: ["john-clauser", "alain-aspect", "anton-zeilinger", "artur-ekert", "daniel-greenberger", "asher-peres"],
  reviewed: "December 2026",
  sources: [
    {
      title: "John Stewart Bell, MacTutor History of Mathematics biography (University of St Andrews)",
      url: "https://mathshistory.st-andrews.ac.uk/Biographies/Bell_John/",
      note: "Birth date 28 July 1928 and place, family name Stewart, schooling, Queen’s degrees 1948 and 1949 with Ewald, Harwell and Malvern, Birmingham leave and PhD 1956, marriage in 1954, CPT priority, about 80 papers, FRS 1972, 1988 honorary degrees, Nobel nomination, death on 1 October 1990, and the quote on Bohm.",
    },
    {
      title: "Bell, John Stewart, Dictionary of Irish Biography (Royal Irish Academy), by Patricia M. Byrne",
      url: "https://www.ria.ie/ga/node/93825",
      note: "Parents and siblings, 1944 laboratory job, degrees, Harwell under Fuchs, PhD at Birmingham under Peierls, 1960 move to CERN, the 1955 Proc. R. Soc. paper, honours with years (Reality Foundation Prize 1982, AAAS 1987, Dirac Medal 1988, Hughes Medal 1989) and death at home in Geneva aged 62.",
    },
    {
      title: "November 1964: John Stewart Bell Quietly Rings in New Era of Quantum Theory, APS News (Dan Garisto, 13 October 2022)",
      url: "https://www.aps.org/apsnews/2022/10/john-stewart-bell-quantum-theory",
      note: "Family background, 1963 sabbatical in the United States, the delay of the 1966 paper, the short life of Physics Physique Fizika, early citation count, the “shifty split” and “saw the impossible done” quotes, and the 2015 naming of Bell’s Theorem Crescent.",
    },
    {
      title: "R. Jackiw and A. Shimony, The Depth and Breadth of John Bell’s Physics (arXiv:physics/0105046)",
      url: "https://arxiv.org/abs/physics/0105046",
      note: "Abstract page and full text read: Theory Division post, 1963–64 leave at SLAC, Wisconsin and Brandeis, thesis and PTC theorem, strong focusing and electron cooling, the 1964, 1966 and 1971 forms of the theorem, the anomaly, beables, Against ‘measurement’, the Leinaas work, and honours including the 1989 Heineman Prize.",
    },
    {
      title: "J. S. Bell, On the Einstein Podolsky Rosen paradox, Physics Physique Fizika 1, 195 (1964), APS journal page",
      url: "https://journals.aps.org/ppf/abstract/10.1103/PhysicsPhysiqueFizika.1.195",
      note: "Title, volume 1 issue 3 dated November 1964, author address at the University of Wisconsin with the footnote on leave from SLAC and CERN, and the Einstein epigraph on locality.",
    },
    {
      title: "J. S. Bell, On the Problem of Hidden Variables in Quantum Mechanics, Reviews of Modern Physics 38, 447 (1966)",
      url: "https://journals.aps.org/rmp/abstract/10.1103/RevModPhys.38.447",
      note: "Publication date 1 July 1966, address at SLAC with permanent address CERN, and the abstract on von Neumann’s proof and the independence of distant systems.",
    },
    {
      title: "J. S. Bell and R. Jackiw, A PCAC puzzle: π0→γγ in the σ-model, Il Nuovo Cimento A 60, 47–61 (1969), Springer",
      url: "https://link.springer.com/article/10.1007/BF02823296",
      note: "Authors and affiliations (CERN; Harvard Junior Fellow), volume and pages, received 11 September 1968, March 1969 issue, and the abstract on the vanishing π0 → γγ coupling and the modified regularisation.",
    },
    {
      title: "Clauser, Horne, Shimony and Holt, Proposed Experiment to Test Local Hidden-Variable Theories, Phys. Rev. Lett. 23, 880 (1969)",
      url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.23.880",
      note: "Received 4 August 1969, published 13 October 1969; abstract on generalising Bell’s theorem to realisable experiments and extending the Kocher–Commins photon polarisation experiment.",
    },
    {
      title: "Aspect, Dalibard and Roger, Experimental Test of Bell’s Inequalities Using Time-Varying Analyzers, Phys. Rev. Lett. 49, 1804 (1982)",
      url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.49.1804",
      note: "Published 20 December 1982; Orsay affiliation, acousto-optical switches near 50 MHz, agreement with quantum mechanics and a violation of Bell’s inequalities by 5 standard deviations.",
    },
    {
      title: "Hensen et al., Experimental loophole-free violation of a Bell inequality using entangled electron spins separated by 1.3 km (arXiv:1508.05949)",
      url: "https://arxiv.org/abs/1508.05949",
      note: "Submitted 24 August 2015; 1.3 km separation, event-ready entangled electron spins, 245 trials, S = 2.42 ± 0.20 and P = 0.039; DOI 10.1038/nature15759.",
    },
    {
      title: "The Nobel Prize in Physics 2022, popular information (nobelprize.org)",
      url: "https://www.nobelprize.org/prizes/physics/2022/popular-information/",
      note: "Bell described as a Northern Irish physicist at CERN; Clauser and Freedman’s 1972 calcium experiment and its loopholes; Aspect’s switching with filters about six metres apart; Zeilinger’s later tests; applications including fibre and satellite entanglement.",
    },
    {
      title: "Nadlinger et al., Experimental quantum key distribution certified by Bell’s theorem (arXiv:2109.14600; Nature 607, 682–686, 2022)",
      url: "https://arxiv.org/abs/2109.14600",
      note: "Abstract page and full text: submitted 29 September 2021; two 88Sr+ ions about 2 m apart, fidelity 96.0%, S = 2.677(6) with 2.64 used in the analysis, 1.5 million pairs, about 7.9 hours, net key 95,628 bits.",
    },
  ],
};
