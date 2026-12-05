import type { Programme } from "./programmeTypes";

export const tsinghuaInstitution: Programme = {
  slug: "tsinghua-quantum-information-duan",
  name: "Tsinghua University: Center for Quantum Information and the Duan Luming group",
  shortName: "Tsinghua CQI",
  country: "China",
  tagline: "Trapped ions at Tsinghua: a 512-ion two-dimensional crystal, a 300-qubit simulation, dual-type qubits and what the public record says about the centre around them.",
  metaDescription:
    "Tsinghua University's Center for Quantum Information at the Institute for Interdisciplinary Information Sciences: Luming Duan's trapped-ion group, the 512-ion crystal and 300-ion simulation reported in Nature in 2024, dual-type qubits and open questions.",
  summary:
    "Tsinghua University's Center for Quantum Information sits in the Institute for Interdisciplinary Information Sciences in Beijing. Its best-known experimental group, led by Luming Duan, works on trapped ions and reported a two-dimensional crystal of 512 ions with a 300-qubit quantum simulation in Nature in 2024. This page uses Tsinghua's own news pages and a wire release to explain what was done, what the numbers mean and what the public record does not say.",
  snapshot: [
    { label: "Institution", value: "Tsinghua University, Beijing: Center for Quantum Information (CQI) within the Institute for Interdisciplinary Information Sciences (IIIS)" },
    { label: "Group", value: "Luming Duan, IIIS professor and corresponding author of the 2024 Nature paper" },
    { label: "Platform", value: "Trapped ions in a cryogenic monolithic trap, using a two-dimensional ion crystal" },
    { label: "Headline result", value: "Stable trapping and sideband cooling of up to 512 ions, and a quantum simulation with 300 ion qubits resolved site by site" },
    { label: "Previous record", value: "61 ion qubits in a one-dimensional crystal, as the university states it" },
    { label: "First author", value: "Shian Guo, a PhD student at IIIS" },
    { label: "Other results", value: "Quantum superposition of topological defects (Science Advances, 2024); dual-type qubits from one ion species (Nature Physics); multi-ion sympathetic cooling (Physical Review Letters)" },
  ],
  sections: [
    {
      heading: "What this page covers and what it leaves out",
      body: [
        "This page is about the Center for Quantum Information at Tsinghua University in Beijing and, in particular, the trapped-ion experimental group led by Luming Duan. Tsinghua is among China's leading universities, and its quantum information centre is part of the Institute for Interdisciplinary Information Sciences.",
        "It is built from documents that were opened and read: Tsinghua University's English news page on the 2024 trapped-ion result, which gives ion numbers, method, model, verification, authors and funding. Several other items, including the centre's own news pages and a wire release, were seen as search excerpts, and the sources list says which.",
        "The page does not compare Tsinghua with groups elsewhere, because no source offers a common measure. It does not describe the centre's budget, staff numbers or organisation beyond what the sources print, and it does not describe other Tsinghua quantum groups, such as work on superconducting qubits, except where an affiliation line mentions them.",
        "A word on terms. A trapped-ion qubit is an atom that has lost an electron, held in place by electric fields, with two of its internal states used as zero and one. A quantum simulator is a controllable quantum system used to mimic another system that is hard to calculate. These terms are explained again below. For the national picture, see the page on China's programme on this site.",
      ],
    },
    {
      heading: "The centre and its place in Tsinghua",
      body: [
        "The Center for Quantum Information, CQI, is the name used on a Tsinghua news site that publishes the group's results in English. A paper-correction page seen as a search excerpt lists author affiliations that include the Center for Quantum Information in the Institute for Interdisciplinary Information Sciences, Tsinghua University, Beijing, alongside Hefei National Laboratory and the Beijing Academy of Quantum Information Sciences. That pattern shows that researchers hold several affiliations across the main Chinese quantum institutions.",
        "The 2024 paper's university release names the corresponding author as IIIS Professor Luming Duan and the first author as IIIS PhD student Shian Guo. A long list of co-authors follows, mostly students and researchers whose names are printed in the release. That a PhD student is first author on a paper of this size is typical of experimental physics, and it also tells a reader that the group trains many students.",
        "The sources opened do not describe the centre's founding date, leadership structure or number of faculty. This page therefore describes the group and its results, not the centre as an administrative unit.",
      ],
    },
    {
      heading: "The 2024 result: 512 ions and a 300-qubit simulation",
      body: [
        "The university's release says Luming Duan's group achieved, for the first time, stable trapping and cooling of a two-dimensional crystal of up to 512 ions and performed a quantum simulation with 300 ion qubits. It describes this as the world's largest-scale multi-ion quantum simulation with single-qubit resolution, advancing the previous record of 61 ion qubits.",
        "The release explains why this matters. Previous simulations with up to 61 ions were done in a one-dimensional crystal in a Paul trap. Penning traps can hold around 200 ions but, the release says, lack the single-qubit resolution needed for quantum computation or complicated simulation. The new work combined cryogenic monolithic ion trap technology with a two-dimensional ion crystal scheme, which the release says improved the stability of the crystal and allowed more ion qubits.",
        "The paper is titled A site-resolved two-dimensional quantum simulator with hundreds of trapped ions and was published in Nature. The page opened gives no date beyond the word recently, and the centre's own news page carries a release date of 1 June 2024, while a wire release dated 31 May 2024 carries the same text. This page therefore dates the result to late May or June 2024.",
        "Two numbers should be kept apart. Five hundred and twelve is the number of ions trapped and cooled in the crystal. Three hundred is the number of ion qubits on which the quantum simulation was performed with each qubit measured separately. The release does not say why the simulation used fewer ions than the crystal held, and this page does not guess.",
      ],
    },
    {
      heading: "What was simulated and how it was checked",
      body: [
        "The release says the team simulated a long-range transverse-field Ising model with tunable coupling. They prepared the ground state of a frustrated Ising model by quasi-adiabatic evolution, simulated the dynamics of the model and sampled from the final states.",
        "For verification, the release says the team measured spatial correlations between qubits and extracted collective vibrational mode information, which they compared with theoretical results. Through coarse-grained analysis they verified non-trivial probability distributions of the samples, which the release says were challenging to sample directly with classical computers.",
        "Two cautions apply. First, challenging to sample directly is a weaker statement than classically intractable. It says a direct method is hard, not that no classical method exists. Second, an Ising model with long-range coupling is a model system chosen for what the hardware can do, and the release does not claim a practical application. The authors describe the system as a tool for studying many-body non-equilibrium quantum dynamics.",
        "Reviewer comments quoted in the release call the result a dramatic advance over one-dimensional geometries where the largest ion number was 61, and the largest quantum simulation or computation performed to date in a trapped-ion system, a milestone to be recognised. Reviewer remarks quoted by a university are a favourable selection, and a reader should read the paper's reviewer file if it is published.",
      ],
    },
    {
      heading: "Trapped ions in plain language",
      body: [
        "A trapped ion is an atom, often ytterbium or calcium, with one electron removed so that it carries charge and can be held by electric fields in a vacuum. Two internal energy levels are used as the qubit states. Lasers or microwaves change the state, and a laser that makes the ion fluoresce reads it out.",
        "Ions in a trap repel each other and settle into a regular arrangement called a crystal. In a linear trap they line up in a chain, which is a one-dimensional crystal. Their shared vibrations couple the qubits, which is how gates between them work. A long chain becomes hard to control because the vibrational modes become crowded, so adding ions is hard.",
        "A two-dimensional crystal lets many more ions fit, but the ions' motion is more complex and the crystal must be stable. The release says the cryogenic trap and the two-dimensional scheme improved stability. Cooling is essential, and the release names sideband cooling of the 512 ions.",
        "Trapped-ion qubits are known for high-quality gates and for long coherence, and the challenge, as the release itself says, is scalability. That statement is a general description from the field and is supported in the release's own words about scalability remaining a primary challenge.",
        "This background is general knowledge and is not a claim about the Tsinghua results beyond what the release states.",
      ],
    },
    {
      heading: "Other results from the group",
      body: [
        "Search excerpts of Tsinghua pages show a run of results from the same group. In October 2024 the centre reported that the group observed for the first time the quantum superposition of topological defects in an ion-trap quantum simulator, in a paper in Science Advances titled Observation of quantum superposition of topological defects in a trapped ion quantum simulator. The excerpt says the team prepared an initial single-spin-kink state on a one-dimensional chain of 20 ions by individually addressing each ion qubit.",
        "A second item, in Physical Review Letters, is titled Experimental Realization of Multi-ion Sympathetic Cooling on a Trapped Ion Crystal. Its excerpt says the team used a narrow cooling beam focused on two adjacent ions and chose the cooling ions according to the collective oscillation modes of the chain, and that cooling a small fraction of the ions at suitable locations gave cooling close to global Doppler cooling. The excerpt says the work is a step towards large-scale ion-trap computing and simulation that requires long runtime.",
        "A third item, in Nature Physics, describes a new approach to realising coherently convertible dual-type qubits with the same ion species. The excerpt explains that large ion-trap computers and networks need two types of qubit, one for computation and storage and another for auxiliary operations such as detection, sympathetic cooling and entanglement generation through photon links, and that it was previously assumed these must come from two species. The researchers instead implemented two types in one species.",
        "These excerpts show a coherent research agenda: bigger crystals, better cooling, and architectures for networked ion-trap machines. The dates of the Nature Physics and Physical Review Letters items are not given in the excerpts, so this page does not date them.",
      ],
    },
    {
      heading: "Funding and support named in the release",
      body: [
        "The university's release lists funding sources for the 2024 paper: the Innovation Program for Quantum Science and Technology, with grant numbers 2021ZD0301601 and 2021ZD0301605, the Tsinghua University Initiative Scientific Research Program, the Ministry of Education of China, the New Cornerstone Investigator Program, the Tsinghua University Dushi programme and a start-up fund.",
        "That list shows a mix of national programme money, university funds and a private-philanthropy funded investigator programme. The release gives no amounts, so this page does not estimate the cost of the experiment or the group.",
        "Funding acknowledgments are a useful way to see how research is supported. The reader can follow the grant names to find programme descriptions, which the opened sources did not do.",
      ],
    },
    {
      heading: "How the group fits among Chinese quantum research",
      body: [
        "The USTC and Hefei page in this section describes photonic and superconducting machines aimed at advantage demonstrations. The Tsinghua group works on a third platform, trapped ions, with a focus on scale in the simulator setting. The shared affiliations in paper author lists, which include Tsinghua's centre, Hefei National Laboratory and Beijing's quantum academy, suggest collaboration and shared personnel across them.",
        "The commercial side of Chinese trapped-ion computing is not covered by the sources opened for this page. A co-affiliation line seen as an excerpt in earlier research for this site mentioned a company, but this page did not open a source that describes it, so it does not state it.",
        "The page on China's programme on this site gives the national picture of which platforms are pursued. This page's reading, that Tsinghua is a leading trapped-ion group within that picture, rests on the 2024 result and the follow-on items described above and is not an official ranking.",
      ],
    },
    {
      heading: "Strengths visible in the public record",
      body: [
        "Judged only by what was opened, several strengths stand out. The first is a clear scale record in a platform with otherwise strong qualities: single-site resolution in a crystal of hundreds of ions is a different thing from simply having many ions.",
        "The second is a coherent research agenda. The results span crystal size, cooling and dual-type qubits, all of which are needed for larger trapped-ion machines.",
        "The third is a verification approach that uses more than one measure, including correlations and vibrational mode information compared with theory.",
        "The fourth is student participation. A PhD student is first author and many students are co-authors, which suggests a training pipeline.",
        "The fifth is transparency about the main challenge. The release says plainly that scalability is the primary challenge of trapped-ion systems.",
      ],
    },
    {
      heading: "Gaps and open questions",
      body: [
        "Several questions have no answer in the opened sources. The first is gate performance: how accurate are two-qubit operations in the 300-ion simulation, and how does that compare with smaller, higher-fidelity ion systems? The release does not give gate fidelities.",
        "The second is the path from simulation to computation. Analogue-style simulation of an Ising model is different from running arbitrary circuits, and the release does not describe a plan or timeline for digital operations at this scale.",
        "The third is the relation of the 300 simulated qubits to the 512 trapped ions. The release does not say how many ions could be used and why not all.",
        "The fourth is independent replication. The sources opened are from the university and a wire release, and no independent assessment was found.",
        "The fifth is the status of the centre itself: its size, leadership structure and budget are not described.",
      ],
    },
    {
      heading: "Where sources disagree or are incomplete",
      body: [
        "The first case is dating. The centre's page says release time 1 June 2024, the wire release says 31 May 2024, and the university page says recently. All describe the same announcement, and this page dates the result to the turn of May and June 2024.",
        "The second case is the nature of the record. The release says the world's largest-scale multi-ion quantum simulation with single-qubit resolution, which has qualifiers, and a reviewer quote calls it the largest quantum simulation or computation performed to date in a trapped-ion system. The first statement is the more careful one, and readers repeating the claim should keep its qualifiers.",
        "The third case is the use of the word first. The release says first for stable trapping and cooling of a 512-ion two-dimensional crystal in its setting. Penning traps hold around 200 ions, which the release says do not give single-qubit resolution, so the claim depends on that qualification.",
        "The fourth case is the naming of the centre: Center for Quantum Information, CQI, and the Institute for Interdisciplinary Information Sciences, IIIS, are related units and are used interchangeably in some pages.",
      ],
    },
    {
      heading: "For students",
      body: [
        "This is general guidance, not an admissions statement. Tsinghua's IIIS runs graduate programmes, and routes for international students change, so read the official English pages. The 2024 paper shows that PhD students can be first authors on major experiments.",
        "Helpful preparation includes quantum mechanics, atomic physics, laser physics and optics, electronics, vacuum and cryogenic engineering, and Python for data analysis. For simulation, learn about spin models, the Ising model and many-body dynamics. For ion traps, learn about Paul traps, laser cooling and collective vibrational modes.",
        "A student can read the Nature paper and the Science Advances paper together as examples of building a machine and then using it for physics.",
        "None of the opened sources gives placement or salary data. The page on China's programme gives national context.",
      ],
    },
    {
      heading: "For engineers and professionals",
      body: [
        "Trapped-ion experiments need laser systems at several wavelengths, ultra-high vacuum, cryogenics, radio-frequency electronics, optics for single-ion addressing and imaging, and large-scale control software. These are general observations about the field, not a skills list from Tsinghua.",
        "The release's reference to a cryogenic monolithic trap points to precision fabrication and cryostat design, areas where engineers in microfabrication and cryogenics can contribute.",
        "The company and hardware pages on this site cover trapped-ion machines elsewhere, including Quantinuum H2 and IonQ, which are useful for comparing platform approaches. Those pages describe commercial machines, which are different in purpose from a university simulator.",
      ],
    },
    {
      heading: "How to read news about Tsinghua's ion trap work",
      body: [
        "News about the group usually restates the university release. Read each report in four steps. First, find the number: ions trapped, ion qubits simulated, gate fidelity. Second, find what the number refers to, since 512 and 300 are different quantities. Third, find the qualifier, such as single-qubit resolution or a particular geometry. Fourth, find the paper and the journal.",
        "When a headline says world's largest, ask whether it is a record for ions, for qubits with individual readout or for a particular kind of experiment. When it says quantum advantage, ask whether the paper makes that claim. The release as read says classical sampling is challenging, but it does not claim advantage.",
        "Prefer primary sources: the paper, the university and the centre's news page. Treat wire reprints as copies of the same release.",
      ],
    },
    {
      heading: "Reading the numbers carefully",
      body: [
        "Five numbers recur. The first is 512, the number of ions in the crystal. The second is 300, the number of qubits in the simulation. The third is 61, the previous one-dimensional record as the release states it. The fourth is about 200, the number of ions in Penning traps, per the release. The fifth is 20, the chain length in the topological-defect experiment seen in an excerpt.",
        "A sensible habit is to attach one question to each number: what was counted, how and under what conditions. Ion counts are not qubit counts, and record claims are always bounded by a definition.",
      ],
    },
    {
      heading: "What to check before relying on a result from this group",
      body: [
        "Before quoting a result, find the paper and read the abstract and the methods. Check what the number counts. Check what the verification showed and what it did not. Check whether the claim is for a simulator or a general computer. Check whether other groups have reproduced or surpassed it.",
        "For cooling claims, check the temperature or occupation reached. For qubit claims, check readout fidelity and crosstalk. For architecture claims, check whether a device was built or only proposed.",
        "None of these checks suggests the group's claims are wrong. They are the habits that let a reader tell a result from a hope.",
      ],
    },
    {
      heading: "What this page cannot tell you",
      body: [
        "This page cannot tell you how the Tsinghua group compares with groups elsewhere, because no opened source offers a common measure. It cannot tell you the centre's budget or staff, or the relationship between the centre and the national laboratory in Hefei. It cannot tell you whether the group will reach error-corrected computation, because the sources describe results and not forecasts. And it cannot tell you the detail behind any single result beyond what the release prints, because the papers were not opened.",
        "What it can do is show the structure: who leads, what was claimed, how it was verified and what to check. Readers who need more should read the papers and the centre's news pages.",
      ],
    },
    {
      heading: "Simulation and computation: why the difference matters",
      body: [
        "A quantum simulator in the sense of the 2024 paper is a device built to realise one family of interactions, here a long-range transverse-field Ising model with tunable coupling, and to observe how it evolves. A universal quantum computer, by contrast, can in principle run any sequence of gates. The first is easier to scale because it does not need every operation to be individually programmable and precise. The second is what error-corrected algorithms such as those for chemistry or cryptanalysis would require.",
        "That is why this page keeps saying simulation. The release uses that word, and it describes the system as a tool for studying many-body non-equilibrium quantum dynamics. A reader should not translate 300 ion qubits into a statement about a 300-qubit computer. The release does not make that claim, and gate fidelities at this scale are not reported in it.",
        "Simulation can still be valuable science. Many questions in condensed matter and high-energy physics concern how interacting spins behave out of equilibrium, which is hard to compute classically beyond small sizes. A programmable system with hundreds of individually readable spins is a new kind of laboratory. Whether it answers questions that classical methods cannot is the research question the group is pursuing, and the release is cautious in saying only that the sampled distributions are challenging to sample directly.",
      ],
    },
    {
      heading: "A closer look at the three supporting results",
      body: [
        "The topological-defect experiment, reported in October 2024, is a good example of using the machine for physics. A spin kink is a boundary between two ordered regions in a chain of spins. The excerpt says the team prepared a single-spin-kink state on a chain of 20 ions through individual addressing of each qubit. Observing a quantum superposition of such defects shows that the system keeps coherence long enough for a defect to spread over several positions at once. The excerpt also refers to errors in state preparation and measurement, which the paper accounts for.",
        "The sympathetic-cooling experiment addresses a practical bottleneck. Ions heat up during operation, and cooling them with lasers disturbs the qubit states. Sympathetic cooling uses some ions as coolant for others. The excerpt says the team showed that cooling a small fraction of ions at well-chosen positions gives cooling close to cooling every ion, which allows long runs. This matters for the 2D crystals as well, although the excerpts do not say whether the same technique was used there.",
        "The dual-type qubit experiment addresses architecture. In a large machine, some ions would hold data and others would serve as helpers for detection, cooling and photon links to other traps. Using two species complicates the trap, because the species differ in mass and wavelengths. The excerpt says the group instead made two convertible types within one species. That is an engineering simplification for future networked machines, though the excerpt does not give performance numbers.",
        "Taken together the three results show a group working on the practical problems of scaling, not only on a record number of ions.",
      ],
    },
    {
      heading: "Placing the three platforms of this section side by side",
      body: [
        "The pages in this section cover institutions that use different platforms. The Hefei group builds photonic and superconducting machines aimed at sampling advantage. Tsinghua's group uses trapped ions for programmable simulation. Beijing's quantum academy lists superconducting and semiconductor work. Peking University's centre studies quantum materials from the condensed-matter side.",
        "The comparison is useful in one way: each platform has a different strength and a different limit. Photonic machines reach large mode counts but depend on loss. Superconducting machines are fast but need dilution refrigerators and have material-limited coherence. Trapped ions have high-quality qubits but are hard to scale in number. Those are general statements about the field, and the Tsinghua release itself says that scalability is the main challenge for ions.",
        "A reader should resist the temptation to score the platforms against each other from press releases. A 300-qubit simulation, a 105-qubit sampling experiment and a 3,050-photon boson sampling run measure different things.",
      ],
    },
    {
      heading: "Questions to put to any university press release on a record",
      body: [
        "First, is the number a target or a result? Second, is the comparison against another group, an earlier result of the same group, or nothing? Third, what qualifiers sit on the word record: single-qubit resolution, a particular trap type, a particular geometry? Fourth, is there a paper, and has it been peer reviewed? Fifth, who is quoted, and do they have a stake in the result?",
        "Applied to the Tsinghua release, the answers are mostly good. The numbers are results. The comparison is against the one-dimensional record of 61 and the roughly 200 ions of Penning traps, with the qualifier of single-qubit resolution stated. The paper is in Nature. The quotes are from journal reviewers, selected by the university, and the reader cannot see the full reports.",
        "The release is also candid about limits: it says scalability remains a primary challenge for trapped-ion systems and that Penning traps lack single-qubit resolution. That candour is useful, and it is a reason to trust the factual parts of the release more than the superlatives.",
      ],
    },
    {
      heading: "How a result like this is built",
      body: [
        "An experiment of this size is the work of many hands over years. The release lists 17 co-authors beyond the first and corresponding authors, and the funding list includes a national innovation programme, a ministry, a university initiative and a private-philanthropy investigator programme. The release does not describe the timeline or the cost, so this page does not.",
        "What the reader can infer from the author list and the content is that the work combined trap design, cryogenics, laser systems, control software and data analysis. A crystal of 512 ions must be loaded, cooled, imaged and controlled for many repetitions, and each qubit must be addressed. Each of these is a project in itself. The reasoning here is general, and the paper's methods section would give the details.",
        "It also shows the value of a durable group. The follow-on results, on cooling and on topological defects, use the same apparatus and skills. A reader assessing a research centre should look at whether it produces a sequence of results that build on each other, and the Tsinghua record does.",
      ],
    },
    {
      heading: "Why cooling and stability are the quiet heroes",
      body: [
        "Headlines concentrate on the ion count, but the release spends effort on stability and cooling, and for good reason. A two-dimensional crystal of hundreds of ions is a delicate object. Small heating rates, collisions with background gas and imperfect trap potentials can melt the crystal or reorder the ions. The release credits the cryogenic monolithic trap with improving stability, which fits the general fact that colder surroundings reduce heating and collisions.",
        "Cooling also sets the quality of the simulation. If the ions still carry a lot of vibrational energy, the interactions between them are less clean and the measured dynamics are harder to compare with theory. The release says the team verified the results by comparing collective vibrational mode information with theoretical results, which is a check on exactly this.",
        "For a reader, the lesson is that scale and quality go together. A record crystal that cannot be cooled and read out per ion would be a curiosity, which is why the release's qualifier of single-qubit resolution is the real content of the claim.",
      ],
    },
    {
      heading: "What would count as the next milestone",
      body: [
        "The release does not state next steps, so this page offers the questions a reader could ask rather than predictions. Can the same crystal be used for digital gates, and with what fidelity? Can the simulation size approach the full crystal, from 300 toward 512 qubits? Can several traps be linked through photons, which the dual-type qubit work is aimed at? Can the system run long enough to study slow dynamics, which the sympathetic-cooling work addresses?",
        "Each question corresponds to a published direction in the group's own papers, as seen in the excerpts. If a later paper answers one, it would be a useful marker. If the group instead reports a different direction, that would also be informative about where it sees the platform going.",
      ],
    },
    {
      heading: "A note on citing this group's results",
      body: [
        "When citing the 2024 result, give the paper title, the journal and the year, and say what the numbers refer to. A short accurate sentence would be: a two-dimensional crystal of up to 512 trapped ions was stably trapped and cooled, and a quantum simulation was performed on 300 ion qubits with single-qubit resolution. That sentence avoids the two common errors, which are to say 512 qubits and to say a computer.",
        "If you cite the follow-on results, check the date in the journal, because the centre's news pages and the excerpts seen here give release dates that may differ from publication dates. A release date is when the university announced the paper, which can be days or weeks after the paper appeared online.",
      ],
    },
    {
      heading: "Glossary",
      body: [
        "CQI: Center for Quantum Information, Tsinghua University. IIIS: Institute for Interdisciplinary Information Sciences. Trapped ion: a charged atom held by electric fields and used as a qubit. Paul trap: an ion trap using oscillating electric fields. Penning trap: an ion trap using magnetic and static electric fields. Ion crystal: ions arranged in a regular pattern by mutual repulsion. Sideband cooling: laser cooling to near the lowest vibrational state. Sympathetic cooling: cooling some ions to cool others. Ising model: a model of interacting spins. Single-qubit resolution: measuring each qubit individually. Dual-type qubits: two kinds of qubit used for computation and for auxiliary tasks.",
      ],
    },
    {
      heading: "What this page is based on",
      body: [
        "Primary source opened: Tsinghua University's English news page on the 2024 trapped-ion quantum simulation. The centre's own news pages, the HPCwire reprint, the pages on the topological-defect, sympathetic-cooling and dual-type qubit results and a paper-correction affiliation page were seen as search excerpts.",
        "Arithmetic marked as this page's own: none beyond restating the sources. Nothing on this page is investment, admissions, career or policy advice.",
      ],
    },
  ],
  timeline: [
    { year: "Before 2024", event: "Previous record of 61 ion qubits in a one-dimensional crystal, as stated by Tsinghua." },
    { year: "31 May to 1 June 2024", event: "Tsinghua and a wire release announce 512-ion trapping and a 300-qubit simulation, published in Nature." },
    { year: "October 2024", event: "The centre reports observation of superposition of topological defects in a trapped-ion simulator, in Science Advances." },
    { year: "Undated", event: "Multi-ion sympathetic cooling (Physical Review Letters) and dual-type qubits from one species (Nature Physics) are reported." },
  ],
  watch: [
    "Gate fidelities and digital circuit demonstrations at the 100-ion scale.",
    "Independent replication or surpassing of the 512-ion crystal.",
    "Networking of ion traps using photon links and dual-type qubits.",
    "Official description of the centre's budget, staffing and leadership.",
    "Relationships with Hefei National Laboratory and the Beijing quantum academy.",
  ],
  faq: [
    {
      q: "What did the Tsinghua group achieve in 2024?",
      a: "Tsinghua reports stable trapping and sideband cooling of a two-dimensional crystal of up to 512 ions, and a quantum simulation with 300 ion qubits measured individually, published in Nature.",
    },
    {
      q: "Is 300 qubits a record?",
      a: "Tsinghua calls it the world's largest multi-ion quantum simulation with single-qubit resolution, against a previous 61 ion qubits in a one-dimensional crystal. The qualifiers matter.",
    },
    {
      q: "Does this show quantum advantage?",
      a: "The release says the sample distributions are challenging to sample directly with classical computers, but it does not claim a proven advantage or a practical application.",
    },
    {
      q: "Who leads the group?",
      a: "Luming Duan, a professor at the Institute for Interdisciplinary Information Sciences, is the corresponding author. The first author is PhD student Shian Guo.",
    },
    {
      q: "What other results has the group reported?",
      a: "Excerpts show superposition of topological defects in a 20-ion chain, multi-ion sympathetic cooling and dual-type qubits from a single ion species.",
    },
  ],
  refs: [
    {
      title: "Prof. Luming Duan's group achieves largest-scale ion trap quantum simulation",
      url: "https://www.tsinghua.edu.cn/en/info/1420/13497.htm",
      publisher: "Tsinghua University",
      note: "Opened. Source for ion numbers, method, verification, authors and funding.",
    },
    {
      title: "Prof. Luming Duan's group achieved largest-scale ion trap quantum simulation",
      url: "https://cqi.tsinghua.edu.cn/en/info/1018/2931.htm",
      publisher: "Center for Quantum Information, Tsinghua University",
      note: "Release time 1 June 2024. Seen as a search excerpt.",
    },
    {
      title: "Researchers at Tsinghua University achieve largest-scale ion trap quantum simulation",
      url: "https://www.hpcwire.com/off-the-wire/researchers-at-tsinghua-university-achieve-largest-scale-ion-trap-quantum-simulation/",
      publisher: "HPCwire (press release reprint)",
      note: "Dated 31 May 2024. Seen as a search excerpt.",
    },
    {
      title: "Researchers at Tsinghua University observed quantum superposition of topological defects in an ion trap quantum simulator for the first time",
      url: "https://cqi.tsinghua.edu.cn/en/info/1018/2926.htm",
      publisher: "Center for Quantum Information, Tsinghua University",
      note: "Release time 22 October 2024. Seen as a search excerpt.",
    },
    {
      title: "Tsinghua physicists advance quantum information processing with large ion crystals",
      url: "https://cqi.tsinghua.edu.cn/en/info/1018/2948.htm",
      publisher: "Center for Quantum Information, Tsinghua University",
      note: "Sympathetic cooling result; seen as a search excerpt.",
    },
    {
      title: "Coherently convertible dual-type qubits with the same ion species",
      url: "https://iiis.tsinghua.edu.cn/en/show-9696-1.html",
      publisher: "Institute for Interdisciplinary Information Sciences, Tsinghua University",
      note: "Nature Physics result; seen as a search excerpt.",
    },
  ],
  links: [
    { label: "National programme: China", href: "/programmes/china" },
    { label: "Company: Quantinuum (trapped ion)", href: "/companies/quantinuum" },
    { label: "Company: IonQ (trapped ion)", href: "/companies/ionq" },
    { label: "Hardware: Quantinuum H2", href: "/hardware/quantinuum-h2" },
    { label: "Hardware: Origin Wukong", href: "/hardware/origin-wukong" },
  ],
  checkedOn: "December 2026",
};
