import type { Programme } from "./programmeTypes";

export const qsaInstitution: Programme = {
  slug: "berkeley-lab-quantum-systems-accelerator",
  name: "Berkeley Lab and the Quantum Systems Accelerator",
  shortName: "QSA",
  country: "United States",
  tagline: "The Quantum Systems Accelerator: three qubit platforms under one roof, a 1,000-fold computational goal for 2030, the Berkeley Lab and Sandia partnership and the claims that need dating.",
  metaDescription:
    "The Quantum Systems Accelerator (QSA), led by Lawrence Berkeley National Laboratory with Sandia: renewed with $125 million in November 2025, trapped ions, neutral atoms and superconducting circuits, 15 partners and a 1,000-fold goal.",
  summary:
    "The Quantum Systems Accelerator, QSA, is one of five National Quantum Information Science Research Centers funded by the US Department of Energy. It is led by Lawrence Berkeley National Laboratory with Sandia National Laboratories as lead partner, and was renewed in November 2025 with $125 million over five years. This page uses the department's announcement, Berkeley Lab's releases and partner pages to explain what the center does, how its three platforms differ and which claims need a date attached.",
  snapshot: [
    { label: "Lead", value: "Lawrence Berkeley National Laboratory, in partnership with Sandia National Laboratories" },
    { label: "Renewal", value: "$125 million over five years with $25 million in year one; later years depend on appropriations" },
    { label: "First award", value: "$115 million over five years, announced 26 August 2020 under original director Irfan Siddiqi" },
    { label: "Director", value: "Bert de Jong, a Berkeley Lab scientist" },
    { label: "Partners", value: "15 partner institutions in North America, spanning national laboratories, universities and industry" },
    { label: "Platforms", value: "Trapped ions, neutral atoms and superconducting circuits" },
    { label: "Headline goal", value: "A 1,000-fold gain in quantum computational power by 2030, as Berkeley Lab states it" },
  ],
  sections: [
    {
      heading: "What this page covers and what it leaves out",
      body: [
        "QSA is the Berkeley Lab-led member of the five national quantum centers that the US Department of Energy created in 2020 and renewed together in November 2025. It is the center that spreads its effort across three different kinds of qubit, which sets it apart from centers built around one hardware family.",
        "This page is built from documents that were opened and read: the Department of Energy announcement of the renewals, the Berkeley Lab Molecular Foundry's adaptation of the Berkeley Lab release, and the University of Colorado Boulder's story of 17 November 2025. Other details, including the 2020 award, the QUANT-NET testbed and an earlier interview with the director, were seen as search excerpts, and the sources list says which.",
        "The page does not rank QSA against the other centers or against companies, because no source offers a common measure. It does not name the 15 partners, because the opened documents name only a few of them. It does not give numbers beyond those the sources print.",
        "A word on terms. A qubit platform is a physical way to make qubits. Trapped ions are charged atoms held in electric fields. Neutral atoms are uncharged atoms held by focused light. Superconducting circuits are small electrical circuits cooled until they have no resistance. These are explained again below. For the national picture, see the page on the United States programme on this site.",
      ],
    },
    {
      heading: "History and funding",
      body: [
        "The Department of Energy announced the five centers in August 2020. A University of California Berkeley chemistry department page dated 26 August 2020 reports that the department awarded $115 million over five years to the Quantum Systems Accelerator, a new research center led by Berkeley Lab, and quotes Irfan Siddiqi of Berkeley Lab as director. The same excerpt mentions Canada's Université de Sherbrooke among the partners.",
        "In November 2025 the department announced $625 million to renew the five centers, for awards lasting up to five years, with $125 million in fiscal year 2025 dollars and out-year funding contingent on congressional appropriations. The Molecular Foundry's page says the department renewed QSA for a planned $125 million over five years, and the CU Boulder story says the planned funding includes $25 million in year one. The totals fit together: five centers at $125 million each over five years gives $625 million, and five centers at $25 million in the first year gives $125 million. That arithmetic is this page's own.",
        "The department's announcement carries a caution: selection for award negotiations is not a commitment to issue an award. Readers should treat $125 million as a planned total and not as money received.",
      ],
      bullets: [
        "26 August 2020: planned $115 million over five years announced.",
        "4 November 2025: renewal announced at a planned $125 million over five years.",
        "Year one: $25 million planned.",
        "Out-year money depends on congressional appropriations.",
      ],
    },
    {
      heading: "Leadership and partners",
      body: [
        "The director is Bert de Jong, a Berkeley Lab scientist, according to the Berkeley Lab and CU Boulder texts. In 2020 the director was Irfan Siddiqi. The sources opened do not explain the change, and this page does not guess.",
        "QSA is led by Berkeley Lab in partnership with Sandia National Laboratories, which the Berkeley Lab text calls the lead partner. The Molecular Foundry page says QSA includes 15 partner institutions in North America, spanning national laboratories, universities and industry. CU Boulder says it is one of 15 partners. A CU Boulder page dated October 2026 repeats that CU is one of 15 partners and names Qolab, the company led by Nobel laureate John Martinis, as a collaborator.",
        "The opened documents do not list all 15 partners, so this page does not either. A reader who needs the list should use the center's own website. The pattern that emerges from the opened excerpts is a mix of two national laboratories, several universities including a Canadian one in 2020, and at least one company.",
        "The CU Boulder story adds that five QSA principal investigators co-founded quantum companies and that the center produced over a dozen patents. These are counts the university reports, and the underlying list is not given.",
      ],
    },
    {
      heading: "The three platforms",
      body: [
        "The Berkeley Lab text describes three platforms, each with a goal. For neutral atoms, QSA scientists aim to build machines holding more atoms that, combined with error correction, can run calculations 1,000 times more complex, with high fidelity, than current systems. For trapped ions, they are developing new ways to encode information that can handle 100 times more data. For superconducting circuits, they aim to improve control systems and reduce the number of qubits needed for error correction, to reach a 1,000-fold gain in computational power.",
        "The overall statement on the Molecular Foundry page is that QSA aims for a 1,000-fold gain in quantum computational power by 2030. The CU Boulder story, by contrast, gives no numeric goals for individual platforms. The two sources therefore differ in detail, and the numbers come from the Berkeley Lab version.",
        "Why three platforms? Each has a different profile. Trapped ions have very high gate quality and all-to-all connection but are slower and hard to scale to large numbers. Neutral atoms can be arranged in large arrays and are being scaled quickly, with open questions about speed and error rates. Superconducting circuits are fast and use chip fabrication methods, but need dilution refrigerators and suffer from material defects. These are general comparisons from the field and not claims from the center.",
        "A center that works across all three can ask which is best suited to a given scientific problem, and can share methods such as error correction between them. That is the stated logic of the center, and de Jong has said in an earlier interview excerpt that the aim is quantum computers better suited to solving scientific problems.",
      ],
    },
    {
      heading: "Results reported",
      body: [
        "The CU Boulder story lists several accomplishments from the first five years. QSA was the first to develop and operate atom-based quantum simulators with over 200 qubits. It made world-leading advances on trapped ions, neutral atoms and superconducting circuits. It produced record-setting sensors and devices precise enough to detect tiny changes in Earth's gravity. It created quantum error-correcting techniques that move scientists closer to fault-tolerant quantum computers. It generated over a dozen patents and numerous scientific publications, and five of its principal investigators co-founded quantum companies.",
        "A Berkeley Lab computing-sciences page, seen as a search excerpt, repeats that QSA made world-leading advancements on three promising qubit technologies in its first five years and says multiple quantum companies have benefited from its research network and collaborations.",
        "These are statements in releases. The word first, in particular, needs a reference: first to develop and operate atom-based simulators with more than 200 qubits is a claim that depends on how simulator, operate and qubits are defined. The papers behind it were not among the opened documents.",
      ],
    },
    {
      heading: "Facilities and testbeds",
      body: [
        "The Molecular Foundry is a Department of Energy user facility at Berkeley Lab. Its page says that its QIS cluster tool lets researchers test dozens of materials and methods for qubit components in one automated system and that it will soon add a dilution refrigerator for high-throughput qubit analysis. The text uses the word soon, and the date of that page is not stated, so the status of the refrigerator should be checked.",
        "A Berkeley Lab article of May 2026, seen as a search excerpt, says the Advanced Quantum Testbed at Berkeley Lab offers internships and hands-on research projects that prepare students, postdocs and early-career researchers for careers such as quantum device design. The testbed is described as complementing QSA's efforts.",
        "The same article describes QUANT-NET, a separate Berkeley Lab project that is building a three-node distributed quantum computing testbed connecting Berkeley Lab with UC Berkeley, distributing entanglement across 5 km of fibre. It is led by researchers at Berkeley Lab and ESnet, with co-investigators from UC Berkeley, Caltech and the University of Innsbruck, and is described as the department's only testbed devoted to distributed quantum computing. This is a separate project from QSA, and this page mentions it for context, not as a QSA result.",
        "The opened sources do not describe the trapped ion, neutral atom and superconducting laboratories in detail, so this page does not.",
      ],
    },
    {
      heading: "Atoms, ions and circuits in plain language",
      body: [
        "A trapped ion qubit uses two internal states of an atom that has lost an electron, held in place by electric fields in a vacuum chamber. Lasers or microwaves change and read the state. Because every ion of one element is identical, ion qubits are remarkably uniform, and gates between them can be very accurate. The challenge is scaling to many ions and keeping gates fast.",
        "A neutral atom qubit uses atoms held by tightly focused laser beams called optical tweezers. Hundreds of atoms can be arranged in a pattern, and neighbouring atoms interact when excited to high energy states called Rydberg states. The challenge is error rates and atom loss, and the field has made fast progress. The CU Boulder claim of over 200 qubit simulators refers to this kind of system.",
        "A superconducting circuit qubit is a small electrical circuit made of superconducting metal that behaves like an artificial atom. It is fabricated with chip methods and controlled with microwaves, and it sits in a refrigerator at around ten millikelvin. The challenge is coherence, which is limited by materials, and wiring at scale.",
        "This background is general knowledge and is not a claim about QSA results. The center's own statements are attributed above.",
      ],
    },
    {
      heading: "A claim that needs a date",
      body: [
        "In an earlier interview, which a Berkeley Lab search excerpt dates to the fourth year of the center, de Jong said QSA works on three of the most advanced qubit technologies and is the only DOE National Quantum Initiative center that pursues atom-based technologies. At that time the statement was a description of the center's distinctiveness.",
        "The 2025 renewal documents suggest it may no longer be exclusive. Brookhaven's C2QA says it will expand from superconducting systems to neutral atoms and diamond, and Oak Ridge's QSC lists neutral-atom and trapped-ion computers among the platforms it will integrate with supercomputers. Pages on this site on those centers cover them.",
        "This does not mean the earlier statement was wrong. It means a reader quoting it should date it. A good habit with any claim of uniqueness is to ask when it was made and whether the field has moved since.",
      ],
    },
    {
      heading: "Strengths visible in the public record",
      body: [
        "Judged only by what was opened, several strengths stand out. The first is breadth: three platforms in one center, with shared methods, gives a basis for comparison that single-platform centers lack.",
        "The second is a quantified headline goal: a 1,000-fold gain by 2030 is a statement that can be checked, even if its definition needs care.",
        "The third is partnership: Sandia as lead partner, 15 institutions and ties to companies, including patents and company founding by principal investigators, show a route from research to industry.",
        "The fourth is facilities: the Molecular Foundry's automated cluster tool and the Advanced Quantum Testbed at Berkeley Lab give the center shared tools for materials and devices.",
        "The fifth is a record of results in atom-based simulation at the scale of hundreds of qubits, which is a distinctive claim, if confirmed in the papers.",
      ],
    },
    {
      heading: "Gaps and open questions",
      body: [
        "Several questions have no answer in the opened sources. The first is the definition of a 1,000-fold gain in quantum computational power. Is it a measure of the number of operations, the size of the problem, or an effective count of logical qubits? The Berkeley Lab text ties it to complexity of calculations with error correction for neutral atoms, but does not define a common measure across three platforms.",
        "The second is the split of the $125 million across the platforms and partners. The third is the list of 15 partners. The fourth is independent assessment: the opened sources are from the department, the lab and partners.",
        "The fifth is the status of the new dilution refrigerator at the Molecular Foundry, which the page says will be added soon without a date.",
      ],
    },
    {
      heading: "Where sources disagree or are incomplete",
      body: [
        "The first case is the platform goals. The Berkeley Lab text gives numeric goals per platform; the CU Boulder story says the article gives none. They are two versions of one announcement written for different audiences.",
        "The second case is the date. The Molecular Foundry page, adapted from the Berkeley Lab release, does not state a date, while the CU Boulder story says it is adapted from a Berkeley Lab version dated 4 November 2025. A CU Boulder page dated October 2026 also exists, so check which one is being quoted.",
        "The third case is the exclusivity claim described above.",
        "The fourth case is leadership: Irfan Siddiqi in 2020, Bert de Jong now. Older pages may name the earlier director.",
        "The fifth case is naming. The center appears as QSA and the Quantum Systems Accelerator, and Berkeley Lab appears as Lawrence Berkeley National Laboratory. All refer to the same entities.",
      ],
    },
    {
      heading: "For students",
      body: [
        "This is general guidance, not an admissions statement. Berkeley Lab is a national laboratory, and students typically join through a partner university, the Department of Energy's internship programme or a postdoctoral position. The Advanced Quantum Testbed, as described in the Berkeley Lab article, offers internships and hands-on research projects.",
        "Helpful preparation includes quantum mechanics, atomic and optical physics, solid-state physics, microwave engineering and Python. For trapped ions and neutral atoms, learn about laser cooling, optical tweezers and Rydberg interactions. For superconducting circuits, learn circuit quantum electrodynamics. For error correction, learn the stabiliser formalism.",
        "CU Boulder is one partner and has a large atomic physics community, and its story names several researchers. A student interested in the area can look at faculty pages of the partner universities and read two or three recent papers before writing to a professor.",
        "None of the opened sources gives placement or salary data. The jobs pages on this site cover the US market.",
      ],
    },
    {
      heading: "For engineers and professionals",
      body: [
        "Engineers can engage in several ways. Laser systems, vacuum engineering, cryogenics, microwave and RF design, FPGA control electronics, thin-film fabrication and software for quantum control are all relevant. These are general observations about the field, not a skills list from the center.",
        "Companies can interact through the partners that already work with the center, through user-facility proposals at the Molecular Foundry, or through programmes run by the department. The CU Boulder story reports that five principal investigators co-founded companies, which shows that spin-outs are a route. The opened sources do not describe industry membership terms, so a company should ask the center directly.",
        "A practical tip is to be specific. State what problem you can help with and ask early about data sharing and intellectual property.",
        "The company pages on this site cover neutral atom and trapped ion companies such as QuEra, Pasqal and IonQ, which work on the same platforms.",
      ],
    },
    {
      heading: "How to read news about QSA",
      body: [
        "News about the center mixes funding announcements, partner announcements and research results. A funding announcement says what is planned. A partner announcement says who joined. A research result says what was measured. Only the last is evidence of progress, and even then the device and conditions matter.",
        "When a headline says the first simulator of over 200 qubits, ask how simulator is defined and what was simulated. When it says 1,000 times, ask 1,000 times what. When it says record sensors, ask which measurement and what was the previous record.",
        "Prefer primary sources: the department, Berkeley Lab, Sandia and the papers. Treat university stories as adaptations and company quotes as opinion.",
      ],
    },
    {
      heading: "How QSA fits among the five national centers",
      body: [
        "The department's November 2025 announcement describes each renewed center with its own emphasis. For QSA it says the center will enable large-scale quantum computers through improved error correction using neutral atom, ion and superconducting circuits, to tackle department grand challenges. Fermilab's center centres on superconducting cavities, Brookhaven's on co-design, Argonne's on networks and sensing, and Oak Ridge's on quantum-accelerated supercomputing.",
        "QSA is the most computing-oriented of the five in a platform-neutral sense: it asks which platform and which error-correction scheme best suit scientific problems. A reader comparing the centers should compare questions, not scores. No opened source offers a common scoreboard.",
      ],
    },
    {
      heading: "Reading QSA numbers carefully",
      body: [
        "Five numbers recur in coverage. The first is $125 million, a planned five-year total that depends on appropriations. The second is 15 partners, a count of named collaborators. The third is 1,000-fold by 2030, a goal. The fourth is 200 qubits, a reported size of atom-based simulators. The fifth is 100 times more data for trapped-ion encodings, a goal.",
        "A sensible habit is to attach one question to each number: what was counted, by whom, when and under what conditions. Another is to ask whether a number is a target or a result. The 200-qubit simulator is a reported result. The 1,000-fold and 100-fold figures are goals.",
      ],
    },
    {
      heading: "Questions to put to any press release from a national center",
      body: [
        "First, is the number a target or a result? Second, is the comparison against another group, an earlier result of the same group, or nothing? Third, what device was used, and was it a single best device or a typical one? Fourth, is there a paper, and has it been peer reviewed? Fifth, who is quoted, and do they have a stake in the result?",
        "Applied to the renewal texts for QSA, the answers are mixed in a healthy way. The goals are targets. The accomplishments are results without much numerical detail. The quotes come from the director, a laboratory deputy director and university leaders, all with an interest in the center's success. None of this is a criticism. It is the normal shape of a renewal announcement, and it tells a reader to look to the papers for evidence.",
      ],
    },
    {
      heading: "What this page cannot tell you",
      body: [
        "This page cannot tell you whether any of the three platforms will reach a 1,000-fold gain, because the sources are announcements of plans and past accomplishments, not forecasts. It cannot tell you how the center compares with private companies, because no opened source offers a common measure. It cannot tell you how the money is divided or who all 15 partners are, because the opened sources do not print them. And it cannot tell you the detail behind any single result, because the papers were not among the opened documents.",
        "What it can do is show the structure: who leads, what was claimed, what is planned and what to check. Readers who need more should go to the center's website and its publications list.",
      ],
    },
    {
      heading: "Taking the 1,000-fold goal apart",
      body: [
        "The headline goal is the sentence most likely to be repeated, so it deserves a slow reading. The Molecular Foundry page says QSA aims for a 1,000-fold gain in quantum computational power by 2030. The platform lines say something slightly different in each case. For neutral atoms, the claim is calculations 1,000 times more complex than current systems, with high fidelity, using more atoms and error correction. For superconducting circuits, the route to 1,000-fold is better control and fewer qubits needed for error correction. For trapped ions, the figure is 100 times more data in a new encoding, which is a different number and a different quantity.",
        "Three questions follow. What is the baseline, meaning which current systems? What does complex mean, whether the number of gates, the size of the circuit or the size of the problem solved? And what happens to accuracy, since a larger calculation at lower fidelity is not an improvement? The Berkeley Lab text says high fidelity for neutral atoms but gives no numerical threshold.",
        "None of this makes the goal unreasonable. Large targets are normal in a renewal, and a stated number can later be audited, which is a virtue. The point is only that the number is a direction and not yet a measurement. Readers should watch for the center to define its measure in later reports.",
        "A further point: 2030 coincides with the end of the five-year award. A goal set for the final year of the funding period is a natural way to frame a programme, and the sources do not say whether the department attaches any formal milestone to it.",
      ],
    },
    {
      heading: "A short guide to the science behind the headlines",
      body: [
        "Three ideas explain most of the vocabulary. The first is the gate. Quantum computation is built from operations on one qubit and on pairs of qubits, called gates, and the fraction of gates that fail is the error rate. A calculation with many gates needs a very low error rate, or error correction, to give a trustworthy answer.",
        "The second is error correction. A logical qubit is spread over many physical qubits, and repeated checks detect and fix errors. The overhead differs by platform and code. The release's remark that a platform aims to reduce the number of qubits needed for error correction is about this overhead: if fewer physical qubits are needed per logical qubit, a given machine can run bigger calculations.",
        "The third is the simulator. An analogue quantum simulator uses a controllable quantum system, such as an array of atoms, to mimic another system whose behaviour is hard to calculate, such as a magnetic material. It does not run arbitrary programs. This is why the over 200 qubit claim is for simulators and not for general computers, and why the two should not be compared directly. That is general background, and the center's exact usage should be taken from its papers.",
        "These three ideas connect to the center's goals as the sources state them: improved gates and control address the first, error-correcting techniques address the second, and atom-based simulation addresses the third.",
      ],
    },
    {
      heading: "What to check before relying on a QSA result",
      body: [
        "Before quoting a result, find the paper and read the abstract and the methods. Check which device and how many were measured. Check whether the claim is about a single best device or about typical performance. Check whether the work has been through peer review or is a preprint. Check whether the result was reproduced by anyone outside the center.",
        "For simulator claims, check what was simulated, how the result was verified and how many qubits were actually entangled, not only how many atoms were present. For sensor claims, check the quantity measured, the sensitivity and the comparison with the previous best. For error correction claims, check the code, the number of rounds and the logical error rate compared with the best physical qubit.",
        "None of these checks suggests the center's claims are wrong. They are the habits that let a reader tell a result from a hope.",
      ],
    },
    {
      heading: "Technology transfer and the company connection",
      body: [
        "The CU Boulder story reports that five QSA principal investigators co-founded quantum companies and that the center produced over a dozen patents. The Berkeley Lab computing-sciences page, seen as a search excerpt, says multiple quantum companies have benefited from QSA's research network and collaborations by using the expertise, feedback and techniques shared by partners.",
        "These statements describe a route from national laboratory research to industry. They do not say which companies, how much investment followed or whether the patents are licensed. A reader who cares about the commercial side should look for the licensing and company information on the center's and laboratories' sites.",
        "The CU Boulder story also names Qolab, the company led by Nobel laureate John Martinis, as an industry partner, and mentions links with the Q-SEnSE institute funded by the National Science Foundation and the CUbit Quantum Initiative. That shows a layered local ecosystem at one partner university, with federal, university and company parts.",
      ],
    },
    {
      heading: "Reading the leadership change",
      body: [
        "Irfan Siddiqi directed the center when it was announced in 2020. Bert de Jong is director in the 2025 renewal texts. The opened sources do not say when or why the change happened, and this page does not speculate.",
        "A reader citing the center should use the person and title that match the date of the source. Older articles still name Siddiqi as director, which was correct then and is out of date now. The same care applies to the other four centers, several of which also changed leaders.",
        "The Berkeley Lab text quotes Carol Burns, Deputy Lab Director for Research, saying QSA will help realise a future by co-designing algorithms, devices and engineering innovations. The quote shows laboratory leadership support, which matters for a center that depends on shared facilities.",
      ],
    },
    {
      heading: "Training and careers around the center",
      body: [
        "The Berkeley Lab article seen as a search excerpt says internships and hands-on research projects at the Advanced Quantum Testbed prepare students, postdocs and early-career researchers for careers in fields such as quantum device design. The excerpt is cut off, so the full list of fields is not known here.",
        "The CU Boulder story ties the center to Q-SEnSE, an institute funded by the National Science Foundation and launched in 2020, and to the CUbit Quantum Initiative. Students at partner universities can therefore encounter the center through local programmes as well as through the laboratory.",
        "The opened sources do not give numbers of trainees, so this page does not estimate the center's reach. A prospective student should read the programme pages for current eligibility, deadlines and pay, which change each year and are not stated in the sources opened here.",
      ],
    },
    {
      heading: "The role of Sandia National Laboratories",
      body: [
        "Berkeley Lab and Sandia are named together in every opened description of the center, with Sandia as lead partner. Sandia is a national security laboratory of the Department of Energy, and the opened sources do not describe its specific contribution, such as trapped ion devices or microfabrication. This page does not assign one, because doing so from general knowledge would risk an error.",
        "What the sources do support is the structure: a lead laboratory and a lead partner laboratory, each with its own facilities, sharing the responsibility for a center with 15 partners. That mirrors the Argonne and SLAC pairing at Q-NEXT, and the Oak Ridge and Los Alamos pairing at QSC.",
      ],
    },
    {
      heading: "Glossary",
      body: [
        "QSA: Quantum Systems Accelerator. DOE: US Department of Energy. Trapped ion: a charged atom held in an electric field and used as a qubit. Neutral atom: an uncharged atom held by laser light. Optical tweezers: tightly focused laser beams that hold atoms. Rydberg state: a highly excited atomic state used for strong interactions. Superconducting circuit: a cooled circuit with no resistance used as a qubit. Error correction: protecting information by spreading it over many qubits. Testbed: a facility for trying devices and methods. Appropriations: money approved by the US Congress.",
      ],
    },
    {
      heading: "What this page is based on",
      body: [
        "Primary sources opened: the Department of Energy announcement of November 2025, the Berkeley Lab Molecular Foundry's adaptation of the Berkeley Lab release, and the University of Colorado Boulder story of 17 November 2025. The Berkeley Lab release itself could not be fetched. The 2020 award, the interview with the director, the QUANT-NET and testbed details and the October 2026 CU Boulder page were seen as search excerpts.",
        "Arithmetic marked as this page's own: the consistency of the funding totals. General explanations of platforms are background knowledge and are labelled as such. Nothing on this page is investment, admissions or career advice.",
      ],
    },
  ],
  timeline: [
    { year: "2018", event: "The National Quantum Initiative Act is signed into law." },
    { year: "26 August 2020", event: "A planned $115 million over five years is announced for the Quantum Systems Accelerator, led by Berkeley Lab with Irfan Siddiqi as director." },
    { year: "4 November 2025", event: "DOE announces $625 million to renew the five centers; QSA is renewed at a planned $125 million over five years." },
    { year: "17 November 2025", event: "CU Boulder publishes its story on the renewal." },
    { year: "By 2030", event: "Stated goal: a 1,000-fold gain in quantum computational power." },
  ],
  watch: [
    "Papers behind the over-200-qubit atom-based simulator claim.",
    "A definition of the 1,000-fold goal across the three platforms.",
    "The full list of 15 partners.",
    "Status of the new dilution refrigerator at the Molecular Foundry.",
    "Annual appropriations: whether the planned $25 million a year is delivered.",
  ],
  faq: [
    {
      q: "What is QSA?",
      a: "The Quantum Systems Accelerator is a US Department of Energy National Quantum Information Science Research Center led by Lawrence Berkeley National Laboratory with Sandia National Laboratories as lead partner. It was renewed in November 2025 with a planned $125 million over five years.",
    },
    {
      q: "Which qubit platforms does it use?",
      a: "Trapped ions, neutral atoms and superconducting circuits.",
    },
    {
      q: "What is its headline goal?",
      a: "Berkeley Lab states that QSA aims for a 1,000-fold gain in quantum computational power by 2030, with platform goals of 1,000 times more complex neutral atom calculations and trapped ion encodings that handle 100 times more data.",
    },
    {
      q: "Who leads it?",
      a: "Bert de Jong, a Berkeley Lab scientist, is the director. Irfan Siddiqi was director when the center was announced in 2020.",
    },
    {
      q: "Is QSA the only center working on atoms?",
      a: "It was described that way by its director in an earlier interview. Brookhaven's and Oak Ridge's renewed centers now also include neutral-atom work, so the claim should be dated.",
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
      title: "Quantum center renewed by DOE",
      url: "https://foundry.lbl.gov/2025/11/04/quantum-center-renewed-by-doe/",
      publisher: "Molecular Foundry, Berkeley Lab",
      note: "Adapted from the Berkeley Lab release. Source for platform goals and the Foundry role; no date stated in the text.",
    },
    {
      title: "Research center embarks on next five years of pioneering quantum tech",
      url: "https://www.colorado.edu/today/2025/11/17/research-center-embarks-next-five-years-pioneering-quantum-tech",
      publisher: "University of Colorado Boulder",
      note: "Dated 17 November 2025. Source for results, director and partner count.",
    },
    {
      title: "New $115 million Quantum Systems Accelerator to pioneer quantum technologies for discovery science",
      url: "https://chemistry.berkeley.edu/news/new-115-million-quantum-systems-accelerator-pioneer-quantum-technologies-discovery-science",
      publisher: "UC Berkeley Department of Chemistry",
      note: "Dated 26 August 2020. Seen as a search excerpt.",
    },
    {
      title: "Partnering with industry to accelerate quantum computing",
      url: "https://newscenter.lbl.gov/2026/05/28/partnering-with-industry-to-accelerate-quantum-computing/",
      publisher: "Berkeley Lab News Center",
      note: "Source for QUANT-NET and the Advanced Quantum Testbed; seen as a search excerpt.",
    },
    {
      title: "Berkeley Lab quantum information science interview with QSA director Bert de Jong",
      url: "https://newscenter.lbl.gov/?p=55303",
      publisher: "Berkeley Lab News Center",
      note: "Source for the earlier atom-based claim; seen as a search excerpt.",
    },
  ],
  links: [
    { label: "National programme: United States", href: "/programmes/usa" },
    { label: "Company: IonQ", href: "/companies/ionq" },
    { label: "Company: QuEra", href: "/companies/quera" },
    { label: "Company: Pasqal", href: "/companies/pasqal" },
    { label: "Hardware: Quantinuum H2 (trapped ion)", href: "/hardware/quantinuum-h2" },
    { label: "Jobs: United States", href: "/jobs/united-states" },
    { label: "News: United States", href: "/news/country/united-states" },
  ],
  checkedOn: "December 2026",
};
