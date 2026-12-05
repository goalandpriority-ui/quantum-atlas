import type { Programme } from "./programmeTypes";

export const qnextInstitution: Programme = {
  slug: "argonne-q-next-center",
  name: "Argonne National Laboratory and the Q-NEXT Center",
  shortName: "Q-NEXT",
  country: "United States",
  tagline: "The Next Generation Quantum Science and Engineering center: quantum networks, sensing, materials, the Argonne and SLAC foundries and the places where the public record is inconsistent.",
  metaDescription:
    "Q-NEXT, the Argonne-led National Quantum Information Science Research Center: renewed with $125 million in November 2025, quantum communication, sensing and materials goals, the Argonne and SLAC Quantum Foundries, partners and open questions.",
  summary:
    "Q-NEXT is one of five National Quantum Information Science Research Centers funded by the US Department of Energy. It is led by Argonne National Laboratory near Chicago, with SLAC National Accelerator Laboratory, universities and companies, and was renewed in November 2025 with $125 million over five years. This page uses the department's announcement and the center's own release to explain its goals, structure, results and the inconsistencies in the public partner counts.",
  snapshot: [
    { label: "Lead laboratory", value: "Argonne National Laboratory, with SLAC National Accelerator Laboratory as the second national laboratory" },
    { label: "Renewal", value: "$125 million over five years, with $25 million allocated for fiscal year 2026; later years depend on appropriations" },
    { label: "Established", value: "2020, under the National Quantum Initiative Act of 2018" },
    { label: "Director", value: "Martin Holt, an Argonne scientist; Jennifer Dionne of Stanford and SLAC is deputy director; David Awschalom, the founding director, is now chief science officer" },
    { label: "Three goals", value: "Communication (quantum networks), sensing (entanglement-enhanced precision) and materials (scalable integration)" },
    { label: "Distinctive asset", value: "The Argonne and SLAC Quantum Foundries, which supply standardised materials and devices" },
    { label: "Record cited", value: "A qubit lifetime of 5 seconds in silicon carbide" },
  ],
  sections: [
    {
      heading: "What this page covers and what it leaves out",
      body: [
        "Q-NEXT is the Argonne-led member of the five national quantum centers that the US Department of Energy created in 2020 and renewed together in November 2025. Argonne is a national laboratory near Chicago, and the center is closely linked to the University of Chicago and the Chicago Quantum Exchange through its founding director.",
        "This page is built from documents that were opened and read: the Department of Energy announcement of the renewals and the Q-NEXT renewal release distributed on 4 November 2025. The release names the leadership, partners, goals, facilities and accomplishments. Where only a search excerpt was seen, the sources list says so.",
        "The page does not rank Q-NEXT against the other centers or against companies, because no opened source provides a common measure. It does not give numbers beyond those the sources print, and it flags places where the release's own counts do not match its own lists.",
        "A word on terms. Quantum networking means linking quantum devices so that they share entanglement. A qubit lifetime is how long a qubit keeps its state. A foundry, in this context, is a shared facility that makes standardised materials and devices for many research groups. These terms are explained again below. For the national picture, see the page on the United States programme on this site.",
      ],
    },
    {
      heading: "What Q-NEXT is for",
      body: [
        "The renewal release says the mission centres on distributed quantum entanglement, which keeps qubits connected across large distances. It lists three scientific goals. The first is communication: build quantum communication networks that link devices across metropolitan areas, and demonstrate algorithms that run across multiple remote, connected quantum processors. The second is sensing: use quantum entanglement for very high precision sensing, with real-world uses in medicine and navigation and with foundational work in gravitation and quantum mechanics. The third is materials: develop scalable methods for integrating materials and address the challenge of combining distinct quantum materials into practical devices.",
        "The release says the work is done through large, team-based projects combining materials science, device engineering and quantum theory. That fits a center whose problem is the chain from material to device to network, where a failure at any link limits the whole.",
        "The three goals are related. A network needs reliable quantum memories and sources, which are materials and device problems. A distributed sensor needs entanglement shared between sites, which is a networking problem. The center is therefore less a computing center than an infrastructure center, concerned with the parts a future quantum internet or sensor network would need.",
      ],
    },
    {
      heading: "History and funding",
      body: [
        "The Department of Energy announced the five centers in 2020. The release says Q-NEXT was established that year and that in its first five years it led the creation of the Argonne and SLAC Quantum Foundries, which together support a supply chain of standardised materials and devices. The original 2020 award amount is not printed in the renewal release opened for this page, and this page does not state it.",
        "In November 2025 the department announced $625 million to renew the five centers, for awards lasting up to five years, with $125 million in fiscal year 2025 dollars and later money contingent on congressional appropriations. The Q-NEXT release says the department renewed the center for five years at $125 million total, with $25 million allocated for fiscal year 2026 and later years dependent on appropriations. The totals fit together: five centers at $125 million each over five years gives $625 million. That arithmetic is this page's own.",
        "The department's announcement carries a caution: selection for award negotiations is not a commitment to issue an award. Readers should treat the $125 million as a planned total.",
      ],
      bullets: [
        "2018: National Quantum Initiative Act.",
        "2020: Q-NEXT established, led by Argonne.",
        "November 2025: renewal at a planned $125 million over five years.",
        "Fiscal year 2026: $25 million allocated, according to the release.",
      ],
    },
    {
      heading: "Leadership",
      body: [
        "The release names three leaders. Martin Holt, an Argonne scientist, is the director. Jennifer Dionne, a professor of materials science and engineering and, by courtesy, of radiology at Stanford University and SLAC, is deputy director. David Awschalom, the founding director, is also an Argonne senior scientist, director of quantum engineering at the University of Chicago Pritzker School of Molecular Engineering and director of the Chicago Quantum Exchange. He has now become chief science officer.",
        "The release also quotes Paul Kearns, the Argonne director, and Jay Gambetta, director of IBM Research and an IBM Fellow, who speaks about exploring how efficient quantum networks can be created through optical links.",
        "That structure, with a new director, a deputy from the second national laboratory and a founding director in a senior science role, shows an intended continuity. The sources do not describe how decisions are made inside the center.",
      ],
    },
    {
      heading: "Partners, and where the release does not add up",
      body: [
        "The release says the center's partners include two national laboratories, Argonne as lead and SLAC, and names ten universities: the California Institute of Technology, Cornell University, the Massachusetts Institute of Technology, Stanford University, the University of California Berkeley, the University of California Santa Barbara, the University of Chicago, the University of Illinois Urbana-Champaign, the University of Iowa and the University of Wisconsin-Madison. It names five companies: IBM, Intel, IonQ, PsiQuantum and Quantum Opus.",
        "The release's own text, however, says 11 universities and six companies. The named lists give ten universities and five companies. The release also says the partners are expected to be joined by others, so the lists may be incomplete or the counts may include partners to be confirmed. This page reports the discrepancy and does not guess which count is right.",
        "A separate Argonne page, seen as a search excerpt, indicates that Amazon Web Services joined earlier as a partner. That would be a possible sixth company, but this page did not open a document confirming the current status and does not rely on it.",
        "Whatever the exact count, the pattern is clear. The center combines two national laboratories with a group of leading research universities, mostly in the Midwest and on the coasts, and with companies from computing, chips and photonics. Quantum Opus, for example, is known for single-photon detectors, which is an important component in quantum communication, a general fact from the field.",
      ],
    },
    {
      heading: "The foundries",
      body: [
        "The release says the center led the creation of the Argonne and SLAC Quantum Foundries, which together support a supply chain of standardised materials and devices. A foundry in this sense is not a chip factory in the commercial meaning. It is a shared research facility that grows, processes and tests materials and devices to a documented standard so that groups across the country can compare results on like-for-like samples.",
        "Why does that matter? In quantum research, a difference in a result can come from the idea or from a sample that was made differently. If the samples are standardised, differences are more likely to reflect the idea. The release describes this as a supply chain, which suggests the aim of supplying materials to partners in the way a commercial foundry supplies chips.",
        "The center's earlier 2020 materials, as noted in earlier research for this site, referred to a National Quantum Devices Database. This page did not open a source describing its current status, so it does not rely on it.",
        "The release does not give the foundries' capacity, the list of materials they supply or the rules for access by outside groups, so a reader needing those should consult the center.",
      ],
    },
    {
      heading: "Results reported in the first five years",
      body: [
        "The release lists four accomplishments. First, a record qubit lifetime of five seconds for a qubit in silicon carbide. A qubit in silicon carbide is typically a defect in the crystal, such as a vacancy, whose spin acts as the qubit, a general explanation from the field. Five seconds is a very long time for a solid-state qubit compared with the millisecond scale of superconducting circuits, although the two kinds of qubit are used differently, and the numbers cannot be compared directly.",
        "Second, an engineered high-performance qubit based on niobium, a previously understudied material in this role. Third, a method to pinpoint correlations between magnetic fields detected by quantum sensors. Fourth, a published roadmap titled A Roadmap for Quantum Interconnects, which outlines the research needed to distribute quantum information within 10 to 15 years and was co-authored by 39 experts at 15 organisations.",
        "The roadmap is worth a note. A roadmap written by many authors is a community document that sets priorities. It is not a result, and the 10 to 15 year horizon it states is a stated expectation for distributing quantum information, not a promise.",
        "As with other centers, these are statements in a renewal release. The papers behind them were not among the opened documents.",
      ],
    },
    {
      heading: "Facilities",
      body: [
        "The release names several facilities. Argonne's Advanced Photon Source is a very bright X-ray source used to study materials. The Center for Nanoscale Materials supports nanofabrication and characterisation. The Argonne Leadership Computing Facility provides supercomputing. At SLAC, the Linac Coherent Light Source is an X-ray free-electron laser, and the Stanford Synchrotron Radiation Lightsource is a synchrotron source. The Argonne and SLAC Quantum Foundries complete the list.",
        "These are Department of Energy facilities, many of them user facilities open to outside researchers through proposals. A center whose work is at the interface of materials and devices benefits from tools that can see atoms and interfaces and from computing that can simulate them.",
        "The sources do not describe how much of the facilities' time is used by Q-NEXT, so this page does not estimate it.",
      ],
    },
    {
      heading: "Quantum networks in plain language",
      body: [
        "A classical network sends copies of bits. A quantum network cannot copy an unknown quantum state, so it works differently. It shares entanglement between distant nodes, and that shared entanglement is then used to move quantum states by a process called teleportation, which needs a classical message alongside it.",
        "The practical difficulty is loss. Photons that carry quantum information are lost in optical fibre, and a quantum state cannot simply be amplified. The standard answer is the quantum repeater, a device that stores quantum states in memories and extends entanglement in steps. Quantum memories, photon sources and detectors are the parts that materials and device research must supply, which explains why a networking centre is also a materials centre.",
        "Q-NEXT's stated goal is metropolitan-scale links, networks across a city region, and demonstrations of algorithms that run across multiple remote processors. The deputy director is quoted describing systems that work chip to chip, lab to lab and city to city. The release does not give a date or a distance for any demonstration, so this page treats them as goals.",
        "This background is general knowledge and is not a claim about Q-NEXT results. The center's own statements are attributed above.",
      ],
    },
    {
      heading: "Sensing in plain language",
      body: [
        "A quantum sensor uses a quantum system, such as a spin in a crystal, as a probe whose state changes with a magnetic field, an electric field, temperature or motion. Entanglement between several sensors can improve precision beyond what independent sensors could reach, which is the idea the release points to.",
        "The release names uses in medicine and navigation and foundational work in gravitation and quantum mechanics. It also mentions a method for pinpointing correlations between magnetic fields detected by quantum sensors, which is a data-analysis tool for sensor arrays. The release does not give sensitivities.",
        "Sensing is often the nearest commercial application of quantum technology, because it does not require the large error-corrected machines that computing does. That is a general view in the field, and this page does not claim it for the center.",
      ],
    },
    {
      heading: "Strengths visible in the public record",
      body: [
        "Judged only by what was opened, several strengths stand out. The first is infrastructure: the foundries and the facilities at two national laboratories give the center shared tools that individual labs would struggle to build.",
        "The second is a clear structure of three goals that fit together, from materials through devices to networks and sensors.",
        "The third is a record-setting result in a different qubit family from most headlines. A five second qubit lifetime in silicon carbide, if confirmed in the paper, is a distinctive achievement.",
        "The fourth is community leadership. A 39-author roadmap across 15 organisations, and a founding director who leads the Chicago Quantum Exchange, show that the center is a node in a wider regional network.",
        "The fifth is an education plan: the release names the Department of Energy's undergraduate internship programme and the Open Quantum Initiative Undergraduate Fellowship.",
      ],
    },
    {
      heading: "Gaps and open questions",
      body: [
        "Several questions have no answer in the opened sources. The first is the exact partner count, given the inconsistency between stated counts and named lists. The second is the split of the $125 million across goals and partners. The third is the timeline and distances for networking demonstrations.",
        "The fourth is access. How can outside groups obtain materials and devices from the foundries, and on what terms? The fifth is independent assessment: the opened sources are from the department, the lab and the center.",
        "The sixth is the original 2020 award amount, which the renewal release does not print, and which would let a reader compare the first and second periods.",
      ],
    },
    {
      heading: "Where sources disagree or are incomplete",
      body: [
        "The clearest case is the partner count described above: 11 universities and six companies stated, ten and five named. A second case is leadership lists. Older pages name David Awschalom as director, while the 2025 release names Martin Holt as director and Awschalom as chief science officer. Check dates when reading any page about the center.",
        "A third case is the way funding is described. The department's page gives $125 million in fiscal year 2025 dollars for the whole program, while the center's release gives $125 million for Q-NEXT alone. Both are correct, as explained above, but the same number means different things.",
        "A fourth is naming. The center appears as Q-NEXT, the Next Generation Quantum Science and Engineering center and the Argonne-led center. They are the same entity.",
      ],
    },
    {
      heading: "For students",
      body: [
        "This is general guidance, not an admissions statement. Argonne is a national laboratory, and students typically join through a partner university, the Department of Energy's undergraduate internship programme, the Open Quantum Initiative fellowship named in the release, or a postdoctoral position.",
        "Helpful preparation includes quantum mechanics, solid-state physics, optics and photonics, materials science and Python. For networking, learn about photons, entanglement and quantum repeaters. For sensing, learn about spin systems and magnetometry. For materials, learn about crystal defects and thin films.",
        "The partner list shows where groups are, including the University of Chicago, Illinois, Wisconsin, Iowa, Stanford, Caltech, MIT, Cornell and Berkeley. A student can read two or three recent papers from a group before writing to a professor.",
        "None of the opened sources gives placement or salary data. The jobs pages on this site cover the US market.",
      ],
    },
    {
      heading: "For engineers and professionals",
      body: [
        "Engineers can engage in several ways. Photonics, single-photon detection, fibre networking, cryogenics, materials growth and characterisation, control electronics and software are all relevant. These are general observations about the field, not a skills list from the center.",
        "Companies can interact through the partners that already work with the center, through user-facility proposals at the laboratories, or through programmes run by the department. The opened sources do not describe industry membership terms, so a company should ask the center directly.",
        "A practical tip is to be specific. State what problem you can help with, such as a detector specification or a packaging method, and ask early about data sharing and intellectual property.",
        "The company pages on this site cover IBM and IonQ, both named as Q-NEXT partners.",
      ],
    },
    {
      heading: "How to read news about Q-NEXT",
      body: [
        "News about the center mixes funding announcements, partner announcements and research results. A funding announcement says what is planned. A partner announcement says who joined. A research result says what was measured. Only the last is evidence of progress, and even then the device and conditions matter.",
        "When a headline says a record lifetime, ask what kind of qubit, how it was measured and how it compares with other groups. When it says a network, ask how many nodes, what distance and what entanglement rate. When it says a roadmap, remember it is a plan.",
        "Prefer primary sources: the department, Argonne, SLAC and the papers. Treat trade publications as summaries and quotes from partners as opinion.",
      ],
    },
    {
      heading: "How Q-NEXT fits among the five national centers",
      body: [
        "The department's November 2025 announcement describes each renewed center with its own emphasis. Fermilab's centers on superconducting cavities, Brookhaven's on co-design for superconducting, neutral atom and diamond platforms, Berkeley's on error correction across several qubit families, and Oak Ridge's on quantum-accelerated supercomputing. Q-NEXT's emphasis is on networks, sensing and the materials that make both possible.",
        "That makes it the most infrastructure-minded of the five. Where others ask how to build a better processor, Q-NEXT asks how to connect devices and how to make the underlying materials reliably. The answers feed the others: modular computers need interconnects, which is the theme of the roadmap the center published.",
        "A reader comparing the centers should compare questions, not scores. No opened source offers a common scoreboard, and any ranking would be this page's invention.",
      ],
    },
    {
      heading: "Reading Q-NEXT numbers carefully",
      body: [
        "Five numbers recur in coverage. The first is $125 million, a planned five-year total that depends on appropriations. The second is $25 million for fiscal year 2026, a first-year allocation. The third is five seconds, a record lifetime for a silicon carbide qubit that is a best value under particular conditions. The fourth is 39 experts at 15 organisations, the authorship of the roadmap. The fifth is the partner count, which as shown above is inconsistent in the release itself.",
        "A sensible habit is to attach one question to each number: what was counted, by whom, when and under what conditions. That habit works for any research center.",
        "Another habit is to ask whether a number is a target or a result. The five second lifetime is a result. The ten to fifteen year roadmap horizon is an expectation. The metropolitan network is a goal.",
      ],
    },
    {
      heading: "Questions to put to any press release from a national center",
      body: [
        "First, is the number a target or a result? Second, is the comparison against another group, an earlier result of the same group, or nothing? Third, what device was used, and was it a single best device or a typical one? Fourth, is there a paper, and has it been peer reviewed? Fifth, who is quoted, and do they have a stake in the result?",
        "Applied to the November 2025 release for Q-NEXT, the answers are mixed in a healthy way. The three goals are directions. The accomplishments are results, with a few numbers: five seconds, 39 experts and 15 organisations. The quotes come from the director, the deputy director, the founding director, an IBM research leader and the laboratory director, all with an interest in the center's success. None of this is a criticism. It is the normal shape of a renewal announcement, and it tells a reader to look to the papers for evidence.",
        "The difference between a research center and a company also matters. A company reports products and roadmaps that investors will judge. A national center reports research that its funder will review. The second kind tends to be more cautious in public, but it is still a press office describing its own center.",
      ],
    },
    {
      heading: "A short guide to the science behind the headlines",
      body: [
        "Three ideas explain most of the center's vocabulary. The first is the spin qubit in a solid. Some crystal defects trap an electron whose spin can be prepared, controlled and read out with light or microwaves. Because a crystal such as silicon carbide can be very pure, the spin can stay coherent for a long time. This is why a lifetime of seconds is possible in such systems, while superconducting circuits are measured in fractions of a millisecond. The two kinds of qubit are good at different jobs, and this is general background, not a claim from the release.",
        "The second is the photonic link. A photon can carry quantum information along a fibre, and defects that emit photons are candidates for quantum network nodes. The difficulty is making emitters that are identical and bright and that connect efficiently to fibre, which is a materials and nanofabrication problem and explains why the center has a foundry.",
        "The third is the sensor array. If several quantum sensors measure the same field, their combined data can be analysed for correlations, which helps separate signal from noise. The release's method for pinpointing correlations between magnetic fields detected by quantum sensors belongs to this idea, although the release does not give details.",
        "These three ideas connect to the center's goals as the release states them: materials work addresses the first, communication addresses the second and sensing addresses the third.",
      ],
    },
    {
      heading: "What to check before relying on a Q-NEXT result",
      body: [
        "Before quoting a result, find the paper and read the abstract and the methods. Check which device and how many were measured. Check whether the claim is about a single best device or about typical performance. Check whether the work has been through peer review or is a preprint. Check whether the result was reproduced by anyone outside the center.",
        "For lifetime claims, check which time is meant, such as spin coherence or relaxation, at what temperature and with what protocol. A lifetime measured with sophisticated pulse sequences that protect the spin is not the same as a lifetime of an unprotected qubit. For network claims, check the distance, the number of nodes, the entanglement rate and the fidelity. For roadmap claims, remember that a roadmap is a plan.",
        "None of these checks suggests the center's claims are wrong. They are the habits that let a reader tell a result from a hope.",
      ],
    },
    {
      heading: "How the center connects to the wider Chicago and national ecosystem",
      body: [
        "The release introduces David Awschalom as the director of the Chicago Quantum Exchange as well as of quantum engineering at the University of Chicago's Pritzker School of Molecular Engineering. That means the leader of the center's founding period also leads a regional network of universities, laboratories and companies. The sources opened do not describe the Exchange in detail, so this page does not.",
        "The partner list shows a second type of connection: universities in several regions, including Illinois, Wisconsin, Iowa, California, Massachusetts and New York, together with the two laboratories. The center is therefore a national collaboration with a Midwestern core, not a regional one.",
        "A third connection is with the other four centers. Interconnects are a topic in several of them, and the roadmap the center published, with 39 experts at 15 organisations, is a community document that others can use. A reader should expect the centers to cite each other's work.",
      ],
    },
    {
      heading: "What this page cannot tell you",
      body: [
        "This page cannot tell you whether Q-NEXT will build a working metropolitan quantum network, because the sources are announcements of plans and past accomplishments, not forecasts. It cannot tell you how the center compares with private companies, because no opened source offers a common measure. It cannot tell you how the money is divided or what the center's internal milestones are, because the sources do not print them. And it cannot tell you the detail behind any single result, because the papers were not among the opened documents.",
        "What it can do is show the structure: who leads, who participates, what was claimed, what is planned and what to check. Readers who need more should go to the center's website and its publications list.",
      ],
    },
    {
      heading: "Reading the leadership changes",
      body: [
        "Three leadership facts in the release are worth reading together. The founding director, David Awschalom, has become chief science officer. A new director, Martin Holt, an Argonne scientist, now runs the center. And a deputy director, Jennifer Dionne, comes from Stanford and SLAC, the second national laboratory. A reader can draw two cautious observations. One is continuity: the founding director stays in a senior science role. The other is balance between the two laboratories, since the director is from Argonne and the deputy from the SLAC side.",
        "The release does not say how responsibilities are divided, whether the chief science officer has authority over research priorities, or how the two laboratories share budget. Those are questions for the center's management documents, which were not opened.",
        "Leadership changes at renewal are common in large collaborative centers, because the first period builds the structure and the second period often benefits from a fresh manager. That is a general observation and not a claim about why this change was made.",
        "A practical note for readers who cite the center: use the title and date of any person named. Older articles still describe Awschalom as director, which was correct then and is out of date now.",
      ],
    },
    {
      heading: "Education and workforce",
      body: [
        "The release names two education programmes: the Department of Energy's Science Undergraduate Laboratory Internship and the Open Quantum Initiative Undergraduate Fellowship. Both are aimed at undergraduates, so the release as read gives no detail on graduate or professional training. The release does not give the number of participants, the length of the placements or the selection process.",
        "For a reader considering these routes, the practical step is to read the programme pages themselves, since eligibility, deadlines and stipends change each year and none is stated in the opened sources. The department's internship programme is a general programme across its laboratories and is not specific to this center, which is a general fact and not a claim from the release.",
        "A national center's education plan is a good indicator of what it expects to need: people who can work across materials, devices and networks. That is also a hint to students that breadth, not only depth in one subject, is valued.",
      ],
    },
    {
      heading: "Making sense of the ten to fifteen year roadmap",
      body: [
        "The release says the roadmap outlines the research needed to distribute quantum information within 10 to 15 years. The sentence is easy to misread. It does not say a quantum internet will exist in that time. It says the roadmap sets out the research needed for distributing quantum information over that horizon. That is a statement about a research agenda, written by 39 experts at 15 organisations.",
        "A fair way to use such a roadmap is as a checklist. Each item names a capability, such as a memory with a given storage time or a transducer with a given efficiency, and the community can later report whether it has been reached. The release does not list those items, so this page cannot.",
      ],
    },
    {
      heading: "Glossary",
      body: [
        "Q-NEXT: the Argonne-led national quantum center. DOE: US Department of Energy. Entanglement: a quantum link between particles that shares information across distance. Quantum repeater: a device that extends entanglement over long distances using memories. Qubit lifetime: how long a qubit keeps its state. Silicon carbide: a crystal whose defects can act as qubits. Foundry: a shared facility that makes standardised materials and devices. Interconnect: a link between quantum devices. APS: the Advanced Photon Source. LCLS: the Linac Coherent Light Source. Appropriations: money approved by the US Congress.",
      ],
    },
    {
      heading: "What this page is based on",
      body: [
        "Primary sources opened: the Department of Energy announcement of November 2025 and the Q-NEXT renewal release distributed on 4 November 2025. A separate Argonne page mentioning a further partner was seen only as a search excerpt.",
        "Arithmetic marked as this page's own: the consistency of the funding totals. General explanations of networking, sensing and silicon carbide qubits are background knowledge and are labelled as such. Nothing on this page is investment, admissions or career advice.",
      ],
    },
  ],
  timeline: [
    { year: "2018", event: "The National Quantum Initiative Act is signed into law." },
    { year: "2020", event: "DOE establishes five national quantum research centers; Argonne leads Q-NEXT." },
    { year: "2020 to 2025", event: "Q-NEXT leads creation of the Argonne and SLAC Quantum Foundries, per the 2025 release." },
    { year: "4 November 2025", event: "DOE announces $625 million to renew the five centers; Q-NEXT is renewed at $125 million over five years." },
    { year: "Fiscal year 2026", event: "$25 million allocated to Q-NEXT, according to the release." },
  ],
  watch: [
    "Papers behind the five second silicon carbide qubit lifetime and the niobium qubit.",
    "A metropolitan-scale network demonstration, with distances and entanglement rates.",
    "Clarification of the partner list against the stated counts.",
    "Foundry access rules for outside research groups.",
    "Annual appropriations: whether the planned funding arrives.",
  ],
  faq: [
    {
      q: "What is Q-NEXT?",
      a: "Q-NEXT is a US Department of Energy National Quantum Information Science Research Center led by Argonne National Laboratory. It was renewed in November 2025 with a planned $125 million over five years.",
    },
    {
      q: "What are its three goals?",
      a: "Communication, meaning quantum networks across metropolitan areas; sensing, meaning entanglement-enhanced precision; and materials, meaning scalable integration of distinct quantum materials.",
    },
    {
      q: "What are the Quantum Foundries?",
      a: "The Argonne and SLAC Quantum Foundries are shared facilities, created with Q-NEXT's leadership, that support a supply chain of standardised materials and devices for researchers.",
    },
    {
      q: "Who leads it?",
      a: "Martin Holt is the director and Jennifer Dionne is deputy director. David Awschalom, the founding director, is now chief science officer.",
    },
    {
      q: "Why do the partner counts not match?",
      a: "The release says 11 universities and six companies but names ten and five. It also says partners are expected to be joined by others, so the counts may include partners not yet listed.",
    },
  ],
  refs: [
    {
      title: "Energy Department announces $625 million to advance the next phase of National Quantum Information Science Research Centers",
      url: "https://www.energy.gov/articles/energy-department-announces-625-million-advance-next-phase-national-quantum-information",
      publisher: "US Department of Energy",
      note: "Dated 4 November 2025. Source for the total and the caution on funding.",
    },
    {
      title: "Argonne-led Q-NEXT quantum center renewed for five years",
      url: "https://businesswire.com/news/home/20251104882576/en/Argonne-led-Q-NEXT-Quantum-Center-Renewed-for-Five-Years",
      publisher: "Business Wire",
      note: "Primary source for leadership, goals, partners and results; the partner counts in the text do not match its named lists.",
    },
    {
      title: "National QIS Research Centers",
      url: "https://science.osti.gov/Initiatives/QIS/QIS-Centers",
      publisher: "DOE Office of Science",
      note: "Listing of centers; director names on some pages may be out of date.",
    },
  ],
  links: [
    { label: "National programme: United States", href: "/programmes/usa" },
    { label: "Company: IBM", href: "/companies/ibm" },
    { label: "Company: IonQ", href: "/companies/ionq" },
    { label: "Learn: post-quantum cryptography and NIST standards", href: "/learn/post-quantum-cryptography-nist-standards" },
    { label: "Jobs: United States", href: "/jobs/united-states" },
    { label: "News: United States", href: "/news/country/united-states" },
  ],
  checkedOn: "December 2026",
};
