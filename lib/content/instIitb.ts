import type { Programme } from "./programmeTypes";

export const iitbInstitution: Programme = {
  slug: "iit-bombay-qmet-sensing-hub",
  name: "IIT Bombay and the Qmet Tech Foundation",
  shortName: "IIT Bombay",
  country: "India",
  tagline: "India's quantum sensing and metrology hub at IIT Bombay: what the hub is, the money attached to it, the diamond-sensor lab behind it and what is not yet public.",
  metaDescription:
    "IIT Bombay and the Qmet Tech Foundation, the quantum sensing and metrology hub of India's National Quantum Mission: sanctioned funding by institution, the P-Quest diamond sensing lab, fabrication facilities, programmes and how to study there.",
  summary:
    "IIT Bombay hosts the quantum sensing and metrology thematic hub of India's National Quantum Mission through the Qmet Tech Foundation, a not-for-profit company. This page uses official sanction tables, ministry releases and a profile of the lab that anchors the hub to show how large the hub is, who is funded with it, what technology is described and what the public record leaves out.",
  snapshot: [
    { label: "Hub", value: "Qmet Tech Foundation, the quantum sensing and metrology thematic hub at IIT Bombay" },
    { label: "Legal form", value: "Section 8 not-for-profit company, established by IIT Bombay under the National Quantum Mission" },
    { label: "Sanctioned to the sensing hub", value: "Rs 589.40 crore across 16 institutions plus the Foundation, till March 2031 (annexure sub-total)" },
    { label: "Foundation row", value: "Rs 288.41 crore, about 49 per cent of the hub sub-total (this page's arithmetic)" },
    { label: "Structure at kick-off", value: "16 institutes and 40 researchers across India, as stated in January 2025" },
    { label: "Named leaders", value: "Kasturi Saha, Project Director; Kiran Shesh, Chief Executive Officer" },
    { label: "Anchor technology described", value: "Nitrogen-vacancy centres in diamond: a quantum diamond microscope and a portable magnetometer" },
  ],
  sections: [
    {
      heading: "What this page covers and what it leaves out",
      body: [
        "IIT Bombay is one of the Indian Institutes of Technology, based in Mumbai. In India's National Quantum Mission it is the host of the thematic hub for quantum sensing and metrology, run through a separate not-for-profit company called the Qmet Tech Foundation. It is also a research institution in its own right, with rows in the sanction tables for computing and for materials and devices, and it is named as a site for two of the mission's new fabrication facilities.",
        "This page is built from documents that were opened and read: a Press Information Bureau release and its copy on the Department of Science and Technology site about the hub's kick-off meeting, a Department profile of the lab that leads the hub, a Department page about a national conference on quantum biotechnology, the Department's page about Rs 720 crore of fabrication facilities, and two undated annexures with institution-level sanctions on the Press Information Bureau document server. News reports of the fabrication announcement were read as search excerpts.",
        "The hub's own website could not be opened from this workspace, so anything that only the site would say, such as its list of technical groups or the terms of its calls, is marked as not confirmed. This page does not rank IIT Bombay against other institutions, because no public source compares them on a common measure, and it does not claim that the hub has delivered a particular sensor, because none of the opened documents reports a delivered device.",
        "A note on what sensing means here. Quantum sensing is the use of quantum systems, such as atoms or defects in crystals, to measure physical quantities like magnetic fields, time or acceleration with unusually high sensitivity. Metrology is the science of measurement. Together they are the least hyped and in some ways the most commercially near-term part of quantum technology, which makes this hub's progress worth following closely.",
      ],
    },
    {
      heading: "Quantum sensing in plain language",
      body: [
        "Every measuring instrument works by letting something in the world change the state of a probe. Quantum sensors use probes whose state is itself quantum mechanical, such as the spin of an electron or the energy levels of an atom. Such probes can be extremely sensitive and, for some types, reproducible in a way that makes them useful as standards. Atomic clocks, which define time, are the best known example. Magnetometers based on atomic vapours or on defects in diamond are another.",
        "The defect in diamond that matters for this hub is the nitrogen-vacancy centre, usually shortened to NV centre. It is a place in the diamond crystal where one carbon atom is replaced by a nitrogen atom next to an empty site. Its electron spin can be set and read out with light and microwaves, and its energy shifts with the magnetic field around it. According to the Department of Science and Technology profile of the lab, when NV centres are excited with green light they emit red light, and because the spin couples to magnetic fields the amount of red light acts as a very sensitive field reading.",
        "NV sensors work at room temperature, which is unusual for quantum devices, and can be made very small. That is why they are used in magnetic microscopes, in sensors that image tiny currents in chips, and in experiments on biological tissue. They also have limits. They need lasers and microwave control, the diamond must be of high quality, and the strongest sensitivities are reached only in carefully shielded setups.",
        "This background is general knowledge and not a claim about IIT Bombay. The descriptions of what the IIT Bombay lab does are attributed below to the ministry profile.",
      ],
    },
    {
      heading: "The Qmet Tech Foundation: what it is",
      body: [
        "A Department of Science and Technology release dated around 19 and 20 January 2025 says the Quantum Sensing and Metrology Hub, the Qmet Tech Foundation, was established by IIT Bombay under the National Quantum Mission. It describes Qmet as a Section 8, not-for-profit company that serves as a leadership hub for translational research, manages funds and promotes interdisciplinary collaboration among member institutions. Translational research means work meant to move from laboratory results toward usable technology.",
        "The release reports a kick-off meeting that brought together researchers to set a shared vision, milestones and collaborative frameworks. It was inaugurated by Prof. Abhay Karandikar, Secretary of the Department of Science and Technology. IIT Bombay's Dean of Research and Development and Dean of Strategy were present. The meeting date is not given in the text, and the page shows a last-updated date of 20 January 2025.",
        "Prof. Kasturi Saha is named as Project Director and Kiran Shesh as Chief Executive Officer. The release quotes Kiran Shesh as saying the hub structure is intricate, comprising 16 institutes and 40 researchers located across India. It quotes Prof. Saha as saying Qmet aims to lead globally in quantum sensing, metrology and imaging by advancing technology, workforce training and innovation.",
        "The Department's stated goals for the hub, as summarised in the release, include bridging fundamental research and practical applications, fostering international collaboration and applying the work to healthcare, national security and scientific discovery. These are aims, not results. The release gives no budget for the hub, no list of technical groups and no timeline, so this page does not invent one.",
        "A later Department page, undated in the extract, reports a one-day national conference on quantum biotechnology hosted by Qmet Tech at the IIT Bombay campus. It describes participation from researchers, clinicians, industry leaders, startups and students and says the goal was to advance the translation of quantum science into diagnostics, biomedical imaging, drug discovery and precision medicine. It is useful as a sign of the hub's thinking about applications. It does not report scientific results.",
      ],
    },
    {
      heading: "The lab behind the hub: P-Quest",
      body: [
        "A Department profile, last updated 17 February 2025, describes the Photonics and Quantum Sensing Technology Lab at IIT Bombay, headed by Prof. Kasturi Saha, as ready with technologies that can give the hub a kick start. The two it names are a quantum diamond microscope and a portable magnetometer. The lab is referred to as the P-Quest lab.",
        "The profile says Prof. Saha's group works with NV centres in diamond as magnetic field and temperature sensors, and that these can be used to probe neurons or cells. It says the team aims to use the quantum diamond microscope for non-destructive testing of semiconductor chips by mapping magnetic fields in three-dimensional layers of an encapsulated chip. It also describes using the microscope to trace the location of neurons in neuronal cultures at single-neuron resolution, and to study magnetic materials as potential quantum materials by producing magnetic maps, videos of magnetic maps and field direction.",
        "On the portable magnetometer, the profile says the team plans to convert it into chips for drones used in surveillance. That is a plan, not a delivered product. The profile also notes that the diamonds used for quantum work are lab-grown by chemical vapour deposition, that benchmarking diamond samples involves measuring NV spin properties and coherence time, and that the team works with diamond companies to develop diamonds domestically for quantum applications.",
        "The stated goals of the microscope work are to reach the highest spatial resolution possible for a quantum microscope by pushing sensitivity toward fundamental limits, to understand and correct noise constraints, and to connect quantum theory to engineering through design and experiment. The profile mentions possible commercialisation under the mission.",
        "This profile is a ministry description of a lab's work, written for a general audience. It does not give sensitivity numbers, resolution figures or publications, so this page does not either. If you want to judge the science, look for the lab's papers.",
      ],
    },
    {
      heading: "The money: the sensing hub table",
      body: [
        "The most concrete public numbers come from an undated annexure on the Press Information Bureau document server. It has no title other than Annexure and does not say whether it was an answer in Parliament. Its columns are the total sanctioned amount till March 2031, funds released and utilised in financial year 2024-25, and funds released and utilised in 2025-26 till November 2025, in crore of rupees. One crore is ten million.",
        "The sensing and metrology sub-total is Rs 589.40 crore. The table lists 16 institutions plus the Qmet Tech Foundation. The largest rows are the Foundation at Rs 288.41 crore, IIT Kanpur at Rs 118.29 crore, IIT Madras at Rs 37.80 crore, IIT Bombay at Rs 33.90 crore, IIT Ropar at Rs 25.25 crore, IISc Bangalore at Rs 22.00 crore, IISER Bhopal at Rs 21.39 crore and TIFR Mumbai at Rs 18.60 crore. The remaining rows are smaller: TCG Centres for Research and Education in Science and Technology at Rs 7.09 crore, TIFR Hyderabad at Rs 5.43 crore, IIT Delhi at Rs 4.47 crore, S.N. Bose National Centre for Basic Sciences at Rs 1.54 crore, IIT Gandhinagar at Rs 1.34 crore, Harish Chandra Research Institute at Rs 1.12 crore, IACS at Rs 1.00 crore, BITS Pilani Goa at Rs 0.91 crore and the University of Hyderabad at Rs 0.85 crore.",
        "The sizes are unusual. The Foundation's row alone is about 49 per cent of the sub-total, and the Foundation and the IIT Bombay institute row together are Rs 322.31 crore, about 55 per cent. Those percentages are this page's own arithmetic. IIT Kanpur is the second largest row, at more than three times the size of the next institute row, IIT Madras, which fits the ministry statement that IIT Bombay and IIT Kanpur will anchor national sensing infrastructure.",
        "A Foundation row of this size might reflect central equipment, shared facilities or funds passed on to partners, but the table does not say which. A reader should resist the temptation to treat the Foundation row as the host institute's own research budget. The cautions that apply to every hub table also apply here: a sanction is an approved ceiling till March 2031 and not spending, the table is a snapshot, and a row for an institution is shared among its own groups.",
      ],
      bullets: [
        "Sensing hub sub-total: Rs 589.40 crore, from the annexure.",
        "Foundation row: Rs 288.41 crore. IIT Kanpur: Rs 118.29 crore. IIT Bombay: Rs 33.90 crore.",
        "The hub has 16 partner institutions plus the Foundation, consistent with the 16 institutes stated at kick-off.",
        "All figures are sanctions till March 2031, not spending to date.",
      ],
    },
    {
      heading: "IIT Bombay across the hub tables",
      body: [
        "IIT Bombay appears in three of the four hub tables. In the sensing table its row is Rs 33.90 crore. In the computing table it has Rs 75.89 crore, which is the second largest institute row in that table after IISc. In the materials and devices table it has Rs 96.33 crore, the largest institute row in that table, ahead of the host institute IIT Delhi at Rs 61.93 crore. It does not appear in the communication table.",
        "Adding those three institute rows gives Rs 206.12 crore, and adding the Qmet Tech Foundation row makes Rs 494.53 crore. Both sums are this page's own, and the second mixes an institute with a company, so it is only a rough indication of how much of the mission's sanctioned money is attached to IIT Bombay and its hub. For comparison, the same method gives about Rs 304.92 crore for IISc and its hub and about Rs 290.12 crore for IIT Madras and its hub, as shown on the pages for those institutions.",
        "The grand total across the four hubs in the annexure is Rs 2,169.62 crore, with sub-totals of Rs 614.31 crore for communication, Rs 653.13 crore for computing, Rs 312.79 crore for materials and devices and Rs 589.40 crore for sensing. The sensing hub is therefore close in size to the computing and communication hubs, which may surprise readers who expect computing to dominate.",
        "For a student, the practical meaning is that IIT Bombay has funded groups in sensing, computing and materials. A student interested in devices might find the materials row as relevant as the sensing row, since sensors are devices.",
      ],
    },
    {
      heading: "Released and utilised: how far along is the money",
      body: [
        "The annexure also shows money released and utilised. For the sensing hub as a whole, the sub-total is Rs 5.80 crore released and Rs 5.80 crore utilised in 2024-25, and Rs 88.34 crore released and Rs 18.01 crore utilised in 2025-26 up to November 2025. The first-year figures are identical, which means every rupee released in 2024-25 was reported as utilised. Other hubs show lower first-year utilisation, so the sensing hub's first-year record stands out as the cleanest in the table.",
        "For the Foundation row the figures are Rs 0.86 crore released and Rs 0.86 crore utilised in 2024-25, then Rs 11.08 crore released and Rs 3.66 crore utilised in 2025-26. For the IIT Bombay institute row in the sensing table, the figures are Rs 0.58 crore released and utilised in 2024-25 and Rs 5.86 crore released with Rs 0.25 crore utilised in 2025-26.",
        "Two other rows show how uneven the picture is. IIT Kanpur shows Rs 33.60 crore released in 2025-26 and nothing utilised by November 2025, while IIT Madras shows Rs 9.19 crore released and Rs 8.05 crore utilised. Large releases with little use are common when an institute is about to buy major equipment, but the table does not say what is planned.",
        "The data do not define utilised, do not cover the period after November 2025 and do not say how much of the Foundation's row is passed to partners. The fair summary is that the hub started spending early, that most of the larger 2025-26 releases had not yet been reported as used by the cut-off date, and that later data would be needed to say more.",
      ],
    },
    {
      heading: "Who is in the sensing hub",
      body: [
        "The February 2026 annexure lists the sensing hub's institutions without amounts. They are IIT Delhi, BITS Pilani Goa, IIT Gandhinagar, IISc Bangalore, IISER Bhopal, IIT Bombay, the Qmet Tech Foundation, TIFR Mumbai, IIT Ropar, IIT Madras, TIFR Hyderabad, University of Hyderabad, Harish Chandra Research Institute, IIT Kanpur, IACS, S.N. Bose National Centre for Basic Sciences and the TCG Centres for Research and Education in Science and Technology. That is 16 institutions and the Foundation, matching the count stated at the kick-off meeting.",
        "The roster mixes IITs, science institutes such as the Tata Institute of Fundamental Research and the Indian Association for the Cultivation of Science, university campuses and other research centres. That variety helps in sensing, because the field needs atomic physicists, materials growers, device engineers, photonics experts and biologists who can define useful measurements.",
        "The 40 researchers mentioned at the kick-off meeting are a small number for 16 institutes, which suggests a few principal investigators per site. A Department of Science and Technology research-call page counts 152 researchers from 43 institutes across the whole mission. The two numbers come from different documents and dates and refer to different scopes, so they should not be combined.",
        "A map of who is in the hub is more useful to a student than a ranking. If you want to work on atomic clocks or atomic magnetometers, look at the institutions with matching groups. If you want NV centres, look at IIT Bombay and partners. The sanction table tells you where money exists, and the faculty pages tell you what people actually do.",
      ],
    },
    {
      heading: "Fabrication facilities and what they could change",
      body: [
        "On 24 November 2025, according to the news agencies PTI and IANS, Union Minister of State for Science and Technology Dr Jitendra Singh announced four quantum fabrication and central facilities worth Rs 720 crore during a visit to IIT Bombay. The ministry page says the facilities will be at IIT Bombay, IISc Bengaluru, IIT Kanpur and IIT Delhi. It says IIT Bombay and IIT Kanpur will anchor sensing and metrology infrastructure, and IISc Bengaluru and IIT Bombay will advance quantum computing fabrication using superconducting, photonic and spin qubits. IIT Delhi will host the quantum materials and device development ecosystem.",
        "The page says the facilities will give a controlled environment for prototyping indigenous quantum devices, support translational research and train hardware experts, and will be open to mission investigators, academia, industry, startups and strategic sectors. It gives no amount per facility. A trade publication converted the total to about 80.7 million US dollars, which is a secondary conversion at an unstated exchange rate.",
        "For IIT Bombay this matters twice. It hosts a sensing facility and is a computing fabrication partner. A fabrication facility is a place with clean rooms and tools for making devices on chips. Devices that are made at home can be improved quickly, and researchers and startups that can use a shared facility avoid buying the tools themselves.",
        "What is not yet known includes the opening date, the exact tool list, the access rules and the pricing for outside users. These details decide whether the facilities become a national resource or mainly an internal one. They are worth checking when published. The IISc page on this site covers the same announcement from the computing side.",
      ],
    },
    {
      heading: "Programmes and startup support",
      body: [
        "The Department of Science and Technology lists calls for startups connected to each hub. For sensing and metrology the call is named NextSense: From Innovation to Impact in Sensing and Metrology, with a page on the Qmet Tech site. The department also says rolling calls for supporting startups in the domain are under way through all four hubs. The terms, such as grant sizes, eligibility and selection, were not in the opened pages.",
        "That the hub runs a startup call matters because sensing is the area where products are nearest. A magnetometer for non-destructive chip inspection, a sensor for mineral exploration or a precision clock for timing are all products that could be sold without waiting for a large quantum computer. The ministry profile of the P-Quest lab names chip testing and a drone-mounted sensor as targets, which fits that logic.",
        "No source opened for this page describes training programmes, internships or fellowships at Qmet in detail, although the hub's stated goals include workforce training. If you are interested in a programme, the hub website is the place to check eligibility and deadlines, and the name of a programme should not be taken as a promise of a position.",
        "The quantum biotechnology conference is an example of outreach. It aimed to define national research directions in quantum biotechnology and to strengthen the path from laboratory demonstration to deployable healthcare technology. A conference is not a result, but it shows which communities the hub wants to connect.",
      ],
    },
    {
      heading: "Strengths visible in the public record",
      body: [
        "Several strengths stand out from the opened sources. The first is size and early spending. The sensing hub has the third largest sanction of the four hubs, close behind computing and communication, and the cleanest first-year utilisation record in the table.",
        "The second is a concrete technology anchor. Many hubs are described in abstract terms. The sensing hub can point to a lab with a named instrument, the quantum diamond microscope, and a defined set of applications, including chip inspection and neuron mapping.",
        "The third is domestic materials work. The profile says the team works with diamond companies to develop diamonds domestically for quantum applications. Control over the supply of high-quality diamond or other materials is a real strategic issue for sensing, since the sensor is only as good as the crystal.",
        "The fourth is the link to national infrastructure. The fabrication facility at IIT Bombay and the second sensing facility at IIT Kanpur, if they open to outside users, could let startups and labs build devices without owning cleanrooms.",
        "The fifth is the breadth of use cases the hub names, from healthcare and national security to scientific discovery. Sensing results can be tested against physical reality more easily than some other quantum claims, which makes the field a good place to see whether quantum technology delivers.",
      ],
    },
    {
      heading: "Gaps and open questions",
      body: [
        "The opened sources leave several questions unanswered. No document gives a measured performance for any hub-funded device, such as a magnetic sensitivity, a spatial resolution or a clock stability. The mission's own targets for sensing are described in words, namely highly sensitive atomic magnetometers and atomic clocks, and the India programme page notes that the cabinet approval gives no numbers for them.",
        "The hub's technical groups are not listed in the opened pages. Without that list it is hard to see which institutions work on which sensing modality, such as NV centres, atomic vapours, trapped ions or superconducting detectors.",
        "The split of the Foundation's Rs 288.41 crore between central equipment and partner pass-through is not visible. For a company managing that much, the public would normally like to see a budget summary and an annual report. They may exist on the hub website, which could not be opened.",
        "The relationship between the hub and Indian companies, and the outcomes of the NextSense call, are not described. And the facility details discussed above are missing.",
        "Finally, talent outcomes are not reported, such as how many students, postdoctoral researchers or engineers have been trained or have stayed in India.",
      ],
    },
    {
      heading: "Where sources disagree or are incomplete",
      body: [
        "A few places do not line up. The first is the facilities count. The ministry page and the news agency reports speak of four facilities at four institutions, while one trade article says two major facilities will be set up at IIT Bombay and IISc Bengaluru for computing chips and sensors. The ministry text says IIT Bombay and IISc handle computing fabrication, and IIT Bombay and IIT Kanpur handle sensing, so the two descriptions can both be partly right, but the sources do not give a single table of facilities.",
        "The second is names. The hub is called the Qmet Tech Foundation, QMet Technology Foundation and the sensing hub in different places, and the IIT Bombay director's name is spelled differently across pages. All appear to refer to the same entities.",
        "The third is the dating of the tables, both undated. The first includes utilisation up to November 2025. The second is hosted under a February 2026 path and contains no amounts. A reader should treat both as snapshots.",
        "The fourth is that two different counts of institutions appear: 16 for the sensing hub, and 43 for the whole mission. They refer to different scopes.",
        "When a figure matters for a decision, go to the primary document and check its date.",
      ],
    },
    {
      heading: "For students: how to approach IIT Bombay and the hub",
      body: [
        "This is general guidance, not an admissions statement. Entry rules change, so read IIT Bombay's own admission pages. Hub programmes and calls are separate from normal admissions.",
        "For quantum sensing, a useful preparation is quantum mechanics at an introductory graduate level, atomic and optical physics, solid-state physics, electronics for low-noise measurement and signal processing, and Python for data analysis. For NV-diamond work specifically, learn about spin, magnetic resonance, optical readout and noise sources. The lessons on this site start from the basics.",
        "If you prefer engineering, study cleanroom fabrication, thin films, lithography and cryogenics, since the new facilities will need people who can run and improve processes. If you prefer applications, look at biomedical imaging, geophysics, navigation and semiconductor inspection, which the ministry sources name.",
        "Use the sanction table and the roster as a map. Read two or three recent papers of a group before writing to a professor, and say clearly what you want to do.",
        "None of the opened sources reports placement or salary data for this hub, so this page does not either.",
      ],
    },
    {
      heading: "For engineers and professionals",
      body: [
        "Engineers outside academia can engage with the hub in three ways. The first is the startup call. The second is the shared fabrication facilities, which are described as open to industry. The third is collaboration with institutions in the roster, for example through sponsored projects or hiring.",
        "Skills that are likely to matter are low-noise electronics and lock-in measurement, microwave and laser control systems, optical design, cryogenic and vacuum engineering, materials growth and characterisation, and software for data acquisition and calibration. This is a general observation about the field, not a published skills list from the hub.",
        "A practical tip: for a sensor product, the hard part is often not the physics demo but packaging, calibration, repeatability and cost. Ask early about test standards and customer requirements. Defence, mining, healthcare and semiconductor customers all have different needs.",
        "The jobs pages on this site collect roles by country, and the hardware pages explain the platforms. For a broad view of where sensing sits among quantum technologies, see the industries section.",
      ],
    },
    {
      heading: "How to read news about IIT Bombay and quantum sensing",
      body: [
        "News about quantum sensing mixes announcements of money, facilities, lab results and products. A money announcement says what has been approved. A facility announcement says what will be built. A lab result says what has been shown under controlled conditions. A product means something someone can buy.",
        "When a headline gives a sensitivity or a resolution, check the units, the conditions and whether it is a design target or a measurement. When it describes an application such as detecting submarines or finding minerals, check whether it is a demonstration or a possibility. When it gives a funding figure, check whether it is a sanction, a release or a utilisation, since the annexure shows how different those can be.",
        "Prefer primary sources, namely the Department of Science and Technology, the Press Information Bureau and the institute. Treat trade publications as useful summaries and aggregator sites as pointers only.",
      ],
    },
    {
      heading: "Glossary",
      body: [
        "NV centre: nitrogen-vacancy centre, a defect in diamond whose spin can be used to sense magnetic fields and temperature. Magnetometer: an instrument that measures magnetic field. Metrology: the science of measurement. Coherence time: how long a quantum state stays usable. CVD diamond: diamond grown by chemical vapour deposition. Translational research: work that moves results toward use. Section 8 company: a not-for-profit company form under Indian company law. Crore: ten million. Sanctioned: approved up to a ceiling. Released: transferred. Utilised: reported as spent. Fabrication facility: a clean room and tool set for making devices.",
      ],
    },
    {
      heading: "What this page is based on",
      body: [
        "Primary sources opened: the Department of Science and Technology release on the Qmet kick-off, its profile of the P-Quest lab, its page on the quantum biotechnology conference and its page on the Rs 720 crore facilities, plus two annexures on the Press Information Bureau document server. News agency reports and trade publications about the facilities were read as search excerpts. The Qmet Tech website and the Department's original hub announcement could not be rendered, so details that only they carry are not stated here.",
        "Arithmetic marked as this page's own: shares of the sub-total and sums of IIT Bombay rows. Nothing on this page is investment, admissions or career advice.",
      ],
    },
  ],
  timeline: [
    { year: "April 2023", event: "India's Union Cabinet approves the National Quantum Mission with an outlay of Rs 6,003.65 crore." },
    { year: "2024-25", event: "Hubs established; the sensing hub records Rs 5.80 crore released and utilised in the first year, according to the annexure." },
    { year: "January 2025", event: "Kick-off meeting of the Qmet Tech Foundation, inaugurated by the Secretary of the Department of Science and Technology; release dated 19 January 2025." },
    { year: "February 2025", event: "Department profile of the P-Quest lab, headed by the hub's Project Director, is updated." },
    { year: "24 November 2025", event: "Minister announces four fabrication and central facilities worth Rs 720 crore during a visit to IIT Bombay, as reported by PTI and IANS." },
    { year: "November 2025", event: "Cut-off for the utilisation figures in the December 2025 annexure." },
  ],
  watch: [
    "A newer annexure with released and utilised figures for the sensing hub after November 2025.",
    "Published measurements from hub-funded sensors, with units and conditions.",
    "The opening date, tool list and access rules of the IIT Bombay and IIT Kanpur sensing facilities.",
    "Results of the NextSense startup call.",
    "A published list of the hub's technical groups and a budget summary for the Foundation.",
  ],
  faq: [
    {
      q: "What is the Qmet Tech Foundation?",
      a: "It is a Section 8 not-for-profit company established by IIT Bombay as the quantum sensing and metrology thematic hub of India's National Quantum Mission.",
    },
    {
      q: "How much money is sanctioned to the sensing hub?",
      a: "An undated annexure on the Press Information Bureau server gives a sub-total of Rs 589.40 crore till March 2031, of which Rs 288.41 crore is the Foundation's own row. It is a sanction, not money already spent.",
    },
    {
      q: "What technology does the hub's lead lab work on?",
      a: "A Department of Science and Technology profile describes nitrogen-vacancy centres in diamond, used in a quantum diamond microscope and a portable magnetometer. No performance numbers are given.",
    },
    {
      q: "How many institutions are in the sensing hub?",
      a: "Sixteen institutes and 40 researchers were stated at the January 2025 kick-off, and the annexure lists 16 institutions plus the Foundation.",
    },
    {
      q: "What are the Rs 720 crore facilities?",
      a: "Four fabrication and central facilities at IIT Bombay, IISc Bengaluru, IIT Kanpur and IIT Delhi, announced on 24 November 2025 according to news agencies. They are described as open to academia, industry and startups.",
    },
  ],
  refs: [
    {
      title: "Kick-off meeting of Quantum Sensing Hub at IIT Bombay strategizes way forward",
      url: "https://dst.gov.in/kick-meeting-quantum-sensing-hub-iit-bombay-strategizes-way-forward",
      publisher: "Department of Science and Technology",
      note: "Release copy; also issued by the Press Information Bureau on 19 January 2025.",
    },
    {
      title: "Journey of NQM's Quantum Sensing and Metrology Hub with lab grown technologies at IIT Bombay",
      url: "https://dst.gov.in/journey-nqms-quantum-sensing-and-metrology-hub-lab-grown-technologies-iit-bombay",
      publisher: "Department of Science and Technology",
      note: "Profile of the P-Quest lab, last updated 17 February 2025. Descriptions are the ministry's.",
    },
    {
      title: "National Conference on Quantum Biotechnology charts India's path in quantum-enabled life sciences",
      url: "https://dst.gov.in/national-conference-quantum-biotechnology-charts-indias-path-quantum-enabled-life-sciences",
      publisher: "Department of Science and Technology",
      note: "Date not shown in the extract.",
    },
    {
      title: "Union Minister announces Rs 720 crore quantum fabrication and central facilities",
      url: "https://dst.gov.in/union-minister-dr-jitendra-singh-announces-rs-720-crore-quantum-fabrication-central-facilities-iit",
      publisher: "Department of Science and Technology",
      note: "Page last updated 3 December 2025; no per-facility amounts.",
    },
    {
      title: "Jitendra Singh announces Rs 720-crore quantum fabrication facilities at IISc Bengaluru, 3 IITs",
      url: "https://news.careers360.com/jitendra-singh-announces-rs-720-crore-quantum-fabrication-facilities-iisc-bengaluru-iit-delhi-kanpur-bombay-academia-startups/amp",
      publisher: "Careers360, Press Trust of India",
      note: "News agency report dated 24 November 2025. Secondary.",
    },
    {
      title: "Indian Government Commits INR 720 Crore to Establish Four Quantum Fabrication Facilities",
      url: "https://quantumcomputingreport.com/indian-government-commits-inr-720-crore-80-7-million-usd-to-establish-four-quantum-fabrication-facilities/",
      publisher: "Quantum Computing Report",
      note: "Secondary; source of the US dollar conversion.",
    },
    {
      title: "Annexure: sanctioned, released and utilised amounts by hub and institute",
      url: "https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/dec/doc2025123716301.pdf",
      publisher: "Press Information Bureau document server",
      note: "Undated and untitled; utilisation till November 2025. Source of all rupee figures on this page.",
    },
    {
      title: "Annexure I: institutions by thematic hub",
      url: "https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/feb/doc202624779701.pdf",
      publisher: "Press Information Bureau document server",
      note: "Undated; roster without amounts.",
    },
    {
      title: "National Quantum Mission (NQM)",
      url: "https://dst.gov.in/national-quantum-mission-nqm",
      publisher: "Department of Science and Technology",
      note: "Lists the four hubs, their websites and the NextSense call.",
    },
    {
      title: "Parliament answer on the National Quantum Mission",
      url: "https://eparlib.sansad.in/bitstream/123456789/2994685/1/AU2939_NuhKD4.pdf",
      publisher: "Parliament of India digital library",
      note: "Seen as a search excerpt only.",
    },
  ],
  links: [
    { label: "National programme: India", href: "/programmes/india" },
    { label: "Learn: India's National Quantum Mission explained", href: "/learn/india-national-quantum-mission-explained" },
    { label: "Jobs: India", href: "/jobs/india" },
    { label: "News: India", href: "/news/country/india" },
    { label: "Hardware: Google Willow (superconducting)", href: "/hardware/google-willow" },
  ],
  checkedOn: "December 2026",
};
