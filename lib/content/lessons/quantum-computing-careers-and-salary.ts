import type { Lesson } from "../lessonTypes";
import { p, h3, ul, ol, math, example, callout, diagram, table, check } from "../lessonBuild";

export const careersSalaryLesson: Lesson = {
  slug: "quantum-computing-careers-and-salary",
  level: 6,
  levelTitle: "Practitioner's Corner",
  title: "Quantum Computing Careers and Salary: Roles, Degrees, Demand and What the Numbers Really Say",
  seoTitle: "Quantum Computing Careers and Salary: Job Roles, PhD vs Bachelor's, Demand Data, Salary Ranges and India's National Quantum Mission",
  description:
    "A sourced guide to quantum computing careers: the 29 industry roles identified by interviews, how often a PhD is required, how demand has moved, salary estimates with their limits, India's National Quantum Mission, and how to judge any job offer in the field.",
  intro: [
    "Quantum computing is one of the few technical fields where news about money and news about science arrive together. Governments announce national missions, companies announce funding rounds, and every few months a list of high salaries goes around social media. For someone deciding whether to study this field or move into it, the real question is simpler: what jobs actually exist, what do they require, and what do they pay? The honest answer is that the field is young, small and uneven, so the data is thinner than the headlines suggest.",
    "This lesson collects what could be verified. It uses an interview study that profiled 29 industry roles, a job-posting analysis of more than 5,000 roles, a workforce chapter from the MIT Quantum Index Report, and one editorial salary compilation that I read carefully and tested for internal consistency. It also covers India's National Quantum Mission, because the reader of this site may well be deciding in an Indian context. Wherever a number is missing or weak, the lesson says so instead of filling the gap.",
    "This is not career or financial advice. It is a map of the evidence, with the arithmetic shown, so you can ask better questions of any employer, university or recruiter.",
  ],
  youWillLearn: [
    "The four families of quantum industry roles and what each typically requires",
    "How often a PhD is requested, and how that share has changed",
    "How demand for quantum skills has moved, including the cyclical parts",
    "What published salary ranges can and cannot tell you, with a consistency check",
    "What India's National Quantum Mission funds, according to the official page",
    "A way to compare any offer by base, equity, location and risk",
  ],
  prerequisites: [
    { slug: "what-is-quantum-computing", title: "What Is Quantum Computing?" },
    { slug: "quantum-computing-stocks-explained", title: "Quantum Computing Stocks Explained" },
  ],
  next: [
    { slug: "how-to-start-a-quantum-computing-career", title: "How to Start a Career in Quantum Computing" },
    { slug: "quantum-books-and-resources", title: "Quantum Books and Resources" },
    { slug: "cost-of-a-quantum-computer", title: "The Cost of a Quantum Computer" },
  ],
  checkedOn: "December 2026",
  refsNote: "Every number below was read from the page cited in the references, unless it is labelled as my own arithmetic. The salary figures come from one editorial compilation and should be read as rough estimates.",
  sections: [
    {
      id: "the-landscape",
      heading: "The landscape: what kinds of jobs exist",
      blocks: [
        p("A common picture of a quantum career is a physicist in a lab or a programmer writing circuits. The real industry is wider. A 2026 report titled “Profiles of Roles in the Quantum Industry”, whose full text I opened, was built from semi-structured interviews: 42 interviews with professionals at 23 distinct companies. It sorts what it found into 29 roles in four categories, and it describes each role by tasks, knowledge, skills and abilities."),
        table(
          ["Category", "What it covers", "Number of roles in the report"],
          [
            ["Hardware", "Building and running the machine: cryogenics, optics, RF and electronics, fabrication, device measurement, field deployment", "15"],
            ["Software", "Software engineers, quantum software engineers, algorithm theorists and algorithm programmers", "4"],
            ["Bridging", "Application developers and trainers, technology end users, computational scientists, machine operators", "4"],
            ["Public-facing and business", "Executives, project overseers, technical sales, partnerships, education and policy advocates", "6"],
          ],
          "The four role categories in the interview study. The counts add to 29. The categories are the authors' own grouping."),
        p("The first thing to notice is the count: 15 of the 29 roles are hardware roles. A machine like a superconducting or trapped-ion computer is a large engineering system, and most of the people working on it are engineers and technicians, not theorists. The MIT Quantum Index Report workforce page makes the same point in its own words: the sector mainly needs engineers and technicians, not only physicists."),
        p("The second thing to notice is the spread of degrees. The report lists a typical degree for each role. The table below shows a selection chosen to cover the range, copied from the report's summary."),
        table(
          ["Role", "Typical degree", "Typical field", "Experience note in the report"],
          [
            ["Senior scientist", "PhD", "Electrical engineering or physics", "Often 10 or more years of industry experience"],
            ["Superconducting quantum engineer", "PhD", "Engineering or physics", "Typically hired directly after a PhD"],
            ["Cryogenics", "PhD", "Engineering or physics", "None required"],
            ["Algorithm theorist", "PhD", "Computer science or physics", "Industry exposure an advantage"],
            ["Quantum software engineer", "Bachelor, master or PhD", "Chemistry, computer science, engineering or maths", "Experience at another company or an internship preferred"],
            ["Algorithm programmer", "Bachelor or master", "Computer science, maths or physics", "Internship or prior company position preferred"],
            ["Quantum computer operator", "Bachelor", "Engineering or physics", "None required"],
            ["Optics and photonics assembly", "Associate or bachelor", "Maths, optics or physics", "3 to 4 years with optics and lasers expected"],
            ["Technical sales (hardware)", "Master or PhD", "Several fields", "Non-PhD candidates typically need 5 or more years"],
            ["Education advocate", "Bachelor, master or PhD", "Computer science, maths or physics", "About 5 years with a bachelor's, about 2 with a master's, none with a PhD"],
          ],
          "Selected rows from the role table in “Profiles of Roles in the Quantum Industry”. The authors state that some profiles rest on few interviews and that there is no universal standard for basic versus advanced skills."),
        callout("What this table tells you", "A PhD is the usual door to research and device-physics roles, but several software, operations, assembly and business roles list a bachelor's or master's degree. That is the single most useful fact for a student deciding how long to stay in school."),
        p("Across the profiles, the report found that communication, problem solving, collaboration and troubleshooting recur as general skills, and that programming appears frequently, usually described in general terms. So a candidate who can code, work in a team and explain technical ideas clearly has an advantage almost everywhere, whatever the role."),
      ],
    },
    {
      id: "degrees",
      heading: "How often is a PhD required?",
      blocks: [
        p("A separate source looks at job advertisements rather than interviews. A Physics Today article published on 8 October 2025 reported an analysis by the Chicago Quantum Exchange, drawing on job postings collected by QED-C and the Quantum Computing Report from 2021 to 2023 and covering more than 5,000 roles. Among advertisements posted in 2022 and 2023, about 31 percent asked for a PhD and about 14 percent specified a master's degree. The article does not state the rest, but by subtraction (my arithmetic: 100 − 31 − 14 = 55) roughly 55 percent asked for a bachelor's degree or no degree."),
        table(
          ["Degree level requested", "Share of advertisements (2022 and 2023)", "How I got the number"],
          [
            ["PhD", "about 31%", "Stated in the article"],
            ["Master's", "about 14%", "Stated in the article"],
            ["Bachelor's or no degree", "about 55%", "My subtraction; the article does not state it"],
          ],
          "Degree requirements in quantum job advertisements, from the Chicago Quantum Exchange analysis as reported by Physics Today."),
        p("The trend is as interesting as the level. From 2021 to 2023 the share asking for a PhD fell from about 35 percent to 29 percent, while the share asking for a bachelor's rose from about 35 percent to 38 percent. Industry advertisements were less likely to require a PhD than academic or government ones. One reasonable reading is that as companies move from pure research towards building products, they need more engineers and fewer doctoral researchers. The caution is that this is a three-year window of postings in a small market, and it ends in 2023, so I would not extrapolate it."),
        h3("Non-PhD roles in detail"),
        p("A third study asked what skills the non-PhD jobs need. It reported 37 semi-structured interviews with quantum industry employees in the United States, between December 2024 and May 2025, covering 22 distinct companies. Out of 70 individual positions identified, 22 required an associate's, bachelor's or master's degree and were analysed; that is 22 of 70, about 31 percent (my arithmetic). The authors group the experimental skills into four categories: instrumentation, computation and data analysis, experimental and project design, and communication and collaboration. Bachelor's roles lean toward the first three, and master's roles add more emphasis on communication and collaboration. The authors say plainly that the sample is not intended to be representative of all roles in the quantum industry."),
        p("An automated tally of the skills table from that report, which I did not check line by line, suggested that communication and collaboration skills appeared in about 19 of the 22 positions and project design skills in about 16; the report itself does not state proportions, so treat those counts as approximate. The qualitative message is clear enough: hands-on skills, data analysis and teamwork matter for non-PhD roles, not just quantum theory."),
      ],
    },
    {
      id: "demand",
      heading: "Demand: growth, and the part people forget (cycles)",
      blocks: [
        p("Is demand rising? The MIT Quantum Index Report 2026, workforce page, which I opened, uses U.S. job-posting data from Lightcast. Its main statements are as follows. Postings that require quantum skills rose more than fivefold from 2011 to the first quarter of 2026. Year-on-year changes in that series were plus 26 percent in 2023, plus 4 percent in 2024 and plus 16 percent in 2025, with the first quarter of 2026 the highest point of the series. The report gives shares of all postings, not absolute counts, so the series also moves with overall U.S. hiring."),
        p("A broader series, postings that mention quantum in any context, tells a more cautious story. As of the first quarter of 2026 it stood at about 3.2 times its 2012 share, but it fell 23 percent in 2020 and 22 percent in 2021, rose 49 percent in 2022 and declined roughly 3 to 8 percent per year from 2023 to 2025. That is a cyclical series, not a one-way climb."),
        table(
          ["Year", "Change in the broader ‘mentions quantum’ share", "Change in the ‘requires quantum skills’ share"],
          [
            ["2020", "−23%", "not given in the page I read"],
            ["2021", "−22%", "not given"],
            ["2022", "+49%", "not given"],
            ["2023", "about −3% to −8% per year, 2023 to 2025", "+26%"],
            ["2024", "(same range)", "+4%"],
            ["2025", "(same range)", "+16%"],
          ],
          "Year-on-year changes reported for two U.S. job-posting series in the MIT Quantum Index Report 2026. The two series measure different things and should not be compared row by row."),
        p("The practical lesson is that quantum hiring follows the funding cycle of the whole technology sector. A person who builds a career in this field should expect some years of fast growth and some of cutbacks, and should keep general skills (programming, data analysis, electronics, optics, mathematics) that transfer to neighbouring fields. That is not a reason to avoid the field; it is a reason to avoid putting every decision on one forecast."),
        h3("What governments are doing"),
        p("The same report lists national efforts to build a workforce. The United States directs the National Science Foundation, by a 2026 executive order, to begin building national workforce development institutes, and an earlier programme launched in 2024 received 39 million dollars. The United Kingdom's Quantum Skills Taskforce report of June 2025 recommends more apprenticeships and quantum modules in engineering degrees. Australia's government projections estimate about 8,700 quantum-industry jobs by 2030 and 19,400 by 2045. The European Union's Quantum Europe Strategy of 2025 includes a pilot apprenticeship programme. These are projections and plans, not guarantees; the report gives no quantified shortfall figures."),
      ],
    },
    {
      id: "tracks",
      heading: "Four tracks and the skills behind them",
      blocks: [
        p("The role categories above are an industry view. For a learner it is more useful to turn them into four tracks, each with a different mix of skills. The mapping below is my own synthesis of the role report, not a finding of the report, and the lesson links are to the lessons on this site that cover the underlying material."),
        h3("Track 1: hardware and experimental"),
        p("This track builds and measures the machine. The report's hardware roles include superconducting quantum engineers, device characterisation and measurement, RF and electronic circuit design, optics and photonics experiments and assembly, cryogenics, nano and microscale fabrication, and lab and construction technicians. The skills are instruments, fabrication, vacuum and cryogenic systems, microwave and optical engineering, and data analysis. The relevant background is physics or electrical, mechanical or optical engineering. On this site, start with the hardware lesson and the physics foundations, then the error-correction lessons to see why the hardware must meet such strict error targets."),
        h3("Track 2: software and algorithms"),
        p("This track writes the programs and the theory. The report separates quantum software engineers, who build the compilers, control software and tooling, from algorithm theorists, who typically hold a PhD, and algorithm programmers, who often hold a bachelor's or master's degree. The skills are strong programming, linear algebra and probability, an understanding of circuits and algorithms, and the habit of testing numerically. On this site, the linear algebra lesson, the qubit mathematics lesson, the algorithm lessons and the Qiskit practice lessons make up this path."),
        h3("Track 3: bridging and applications"),
        p("These roles connect the machine to a user: application developers and trainers, people who use quantum technology in chemistry or optimisation, computational scientists who model devices and systems, and machine operators. They need enough quantum knowledge to speak to both sides and enough domain knowledge, for example in chemistry, finance or logistics, to know which problems are worth attacking. The chemistry, optimisation and machine-learning lessons on this site show what these applications look like and, importantly, where the claims are weak."),
        h3("Track 4: business, policy and communication"),
        p("The report lists executives, project overseers, technical sales, partnerships, education advocates and government-industry advocates. Their technical level varies, but the report notes that non-PhD candidates for technical sales typically need five or more years of experience, so these roles are rarely a first job. They reward the ability to explain the technology accurately, which is the reason the report's role profiles keep returning to communication."),
        table(
          ["Track", "Typical entry background (from the role report)", "Core skills", "Lessons on this site to start with"],
          [
            ["Hardware and experimental", "Physics or engineering; PhD for device physics, bachelor's or associate's for assembly and technician roles", "Instrumentation, optics, RF, cryogenics, fabrication, data analysis", "Quantum Hardware; Quantum Error Correction; Path to Fault Tolerance"],
            ["Software and algorithms", "Computer science, maths or physics; PhD mainly for theory roles", "Programming, linear algebra, algorithms, testing", "Linear Algebra; Math of a Qubit; Quantum Algorithms; Your First Qiskit Circuit"],
            ["Bridging and applications", "Chemistry, computer science, physics or maths", "Domain knowledge plus quantum basics", "Quantum Chemistry; QAOA; Quantum Machine Learning"],
            ["Business, policy, communication", "Mixed; experience often substitutes for a degree", "Clear explanation, project management, sales or policy skills", "Quantum Computing Stocks Explained; Cost of a Quantum Computer"],
          ],
          "Four learning tracks and where to start. The first column of background comes from the role report; the mapping to lessons is my own."),
      ],
    },
    {
      id: "degree-math",
      heading: "A worked example: is the extra degree worth it?",
      blocks: [
        p("Students often ask whether to stop at a bachelor's, add a master's or do a PhD. No source I opened answers that for you, and it depends on the role you want. What I can do is show how to reason about it with simple arithmetic, using invented numbers so you can replace them with your own. All the numbers in this example are made up for illustration and are not salary data."),
        p("Suppose that after a bachelor's you can start a job paying 100 units per year. Suppose a two-year master's has you earning 20 per year while studying and then 130 per year afterwards. Suppose a five-year PhD pays a stipend of 30 per year and then 160 per year afterwards. Count total earnings from the day you finish the bachelor's, ignoring raises, taxes and fees."),
        table(
          ["Years since finishing the bachelor's", "Job straight away (100 per year)", "Master's path (2 years at 20, then 130)", "PhD path (5 years at 30, then 160)"],
          [
            ["5", "500", "430", "150"],
            ["10", "1,000", "1,080", "950"],
            ["11", "1,100", "1,210", "1,110"],
            ["15", "1,500", "1,730", "1,750"],
          ],
          "Cumulative earnings in the invented example. The numbers are illustrations, not data."),
        p("In this made-up case, the master's path overtakes the straight job after about 7.3 years (solving 40 + 130 × (n − 2) = 100 × n gives n ≈ 7.33), and the PhD path overtakes it after about 10.8 years (solving 150 + 160 × (n − 5) = 100 × n gives n ≈ 10.83). If the extra pay after the degree were smaller, or if the straight job led to quick promotions, the break-even would move out or disappear. If the degree is the only way into the role you want, such as device-physics research, money is not the main point and the calculation simply tells you the cost of the choice."),
        callout("What the arithmetic leaves out", "The table ignores things that matter more than the money for many people: whether you will enjoy the work, whether the role is available without the degree, how the field changes during your study, and the value of the network you build. Use arithmetic to make the cost visible, not to make the decision."),
        h3("Questions worth asking before you commit"),
        ul(
          "To a university: which companies or laboratories hired your graduates in the last three years, and into which roles? What hands-on lab or software project work is built into the programme?",
          "To an employer: is the role funded by a grant, a contract or revenue? How long is the funding secured? Is the pay in the offer base pay or does it include equity and bonus, and how is the equity valued?",
          "To yourself: if the quantum part of this field slows for two years, which of my skills still sell elsewhere?"
        ),
      ],
    },
    {
      id: "three-candidates",
      heading: "Three hypothetical candidates",
      blocks: [
        p("Evidence is easier to use when it is applied to cases. The three people below are invented, and the suggestions are my own application of the role report and the degree data, not advice from any source. Replace the details with your own."),
        h3("Candidate 1: a computer science graduate who codes well"),
        p("Her strengths are programming, testing and tooling. The role report lists quantum software engineer, algorithm programmer and traditional software engineer as roles open to bachelor's and master's graduates, with an internship or earlier company experience preferred. Her gaps are linear algebra fluency and an understanding of circuits and noise. A sensible plan is to close the maths gap first, then build two or three small, well-tested projects that use a simulator, and write them up clearly. Because the studies show that communication and collaboration appear across roles, a short written explanation of each project is part of the work, not a bonus. She should also look at adjacent software roles in the same companies, such as control software, compilers and cloud services, because the report shows software engineer roles are not limited to those who hold quantum degrees."),
        h3("Candidate 2: a physics master's graduate"),
        p("His strengths are quantum mechanics and lab methods. The role report lists experimental scientist, hardware system engineer and device roles, where a master's degree appears in several rows but a PhD is the usual door for senior device physics. His gaps are likely to be programming habits and hardware exposure. A plan is to build a data-analysis and instrument-control portfolio (scripts that read measurements, fit models and plot results), and seek lab placements or project work in the hardware track. If the roles he wants list a PhD, he can compare the cost of that route with the arithmetic of the earlier worked example, and also ask whether a research-assistant position could give him the same experience."),
        h3("Candidate 3: a mechanical or electronics technician"),
        p("Her strengths are hands-on assembly, measurement and troubleshooting. The role report lists lab and construction technicians at associate level or higher, optics and photonics assembly at associate or bachelor level with three to four years of optics and laser experience, and quantum computer operators at bachelor level with no experience required. The skills study of non-PhD roles says instrumentation matters in many of them. Her gap is the vocabulary of quantum devices, which the first lessons of this site can supply. The plan is to learn enough about the device she would be working on to talk with the engineers and to pick up cryogenics, vacuum or optics skills on the job, with attention to the apprenticeship routes that the UK and EU programmes in the MIT report are starting."),
        table(
          ["Candidate", "Roles in the report that match", "Main gap", "First step"],
          [
            ["CS graduate", "Quantum software engineer; algorithm programmer; software engineer", "Linear algebra and circuit-level understanding", "Maths lessons, then two simulator projects with write-ups"],
            ["Physics master's", "Experimental scientist; hardware system engineer; device roles", "Programming habits, hardware exposure", "Data-analysis and instrument-control portfolio; lab placement"],
            ["Technician", "Lab technician; optics assembly; computer operator", "Quantum vocabulary, optics or cryogenic depth", "Introductory lessons; apprenticeship or on-the-job training"],
          ],
          "Three hypothetical candidates mapped to the roles in the interview report. The candidates and the suggestions are my own illustration."),
        p("The pattern across the three is the same: identify which role you are aiming for, read its listed degree and experience, find the single biggest gap, and build visible evidence that you have closed it. The next lesson in this series turns that pattern into a step-by-step roadmap."),
      ],
    },
    {
      id: "india",
      heading: "India: the National Quantum Mission",
      blocks: [
        p("For readers in India, the most important official programme is the National Quantum Mission, NQM. The page of the Office of the Principal Scientific Adviser that I opened states that the Union Cabinet approved the mission on 19 April 2023 with a total cost of Rs. 6003.65 crore from 2023-24 to 2030-31. In plain numbers that is about 60,036.5 million rupees (my arithmetic, since one crore is ten million), or roughly 750 crore per year if spread evenly over the eight years (6,003.65 divided by 8 is about 750.5; real spending will not be even)."),
        table(
          ["Item", "What the official page says"],
          [
            ["Approval and outlay", "Cabinet approval on 19 April 2023; Rs. 6003.65 crore for 2023-24 to 2030-31"],
            ["Hardware goal", "Intermediate-scale quantum computers with 50 to 1,000 physical qubits in 8 years, using superconducting and photonic platforms"],
            ["Other deliverables named", "Satellite-based secure quantum communication over 2,000 km within India; inter-city quantum key distribution"],
            ["Thematic hubs", "Four: Quantum Computing; Quantum Communication; Quantum Sensing and Metrology; Quantum Materials and Devices"],
            ["Named host", "The Quantum Computing hub is set up as a not-for-profit Section-8 company by the Indian Institute of Science, Bengaluru"],
            ["Network", "43 institutions listed: 32 lead, 7 member, 4 hubs"],
            ["People", "152 researchers from 43 institutions across 17 states and 2 union territories in 14 technical groups"],
            ["Teaching", "A March 2026 item on the page refers to approval of quantum teaching facilities in 23 academic institutions, with 100 more under consideration"],
          ],
          "Facts from the official National Quantum Mission page on the PSA website. I did not open the host institutes of the other three hubs, which the page does not name."),
        p("What does this mean for a student? Three modest conclusions follow from what the page says. A large public programme exists, with a stated horizon to 2030-31, so research and training opportunities are being funded. The programme is concentrated in a defined network of institutions, so the usual route in is through those universities and laboratories, as a student, a research assistant or a project staff member. And the hardware goal names superconducting and photonic platforms, so skills in cryogenics, microwave electronics, optics and photonics are directly relevant, along with software. What the page does not give is a number of jobs, a salary scale or hiring dates, so I cannot tell you those; for them, read the individual institute's current advertisements."),
        callout("A caution about qubit goals", "A target such as “50 to 1,000 physical qubits” describes the size of a research machine. As the post-quantum cryptography and fault-tolerance lessons show, useful error-corrected computation needs far more physical qubits and much lower error rates. So the mission is best read as building national capability, not as a promise of near-term practical advantage."),
      ],
    },
    {
      id: "salary",
      heading: "Salary: what the numbers can and cannot tell you",
      blocks: [
        p("Salary is the part where careful readers should be most cautious. The field is small, employers are few, and many roles are new, so public data is limited. I looked for survey-grade data and did not find any in the sources I opened: the MIT report states that it reports no salaries, the interview studies do not give pay, and the job-posting analysis covers degrees, not pay. The only compilation I could read in full is an editorial article, “Top Quantum Computing Jobs and Salaries in 2026”, published by The Quantum Insider on 29 May 2026."),
        p("That article says its figures are “estimates compiled from aggregated sources including Glassdoor, ZipRecruiter, and LinkedIn Salary Insights as of late 2025 and early 2026”. It describes the ranges as directional guidance, not definitive benchmarks. It gives no sample size and no method for combining sources. The ranges are in dollars (the article's regional remarks imply US dollars, though it does not say so explicitly). I add a column of my own: the middle of each range, which is just arithmetic."),
        table(
          ["Role", "Range stated (US dollars, thousands per year)", "Middle of range (my arithmetic)", "Top divided by bottom"],
          [
            ["Quantum algorithm researcher", "150 to 250+", "200", "1.67"],
            ["Quantum error-correction researcher", "145 to 240+", "192.5", "1.66"],
            ["Quantum hardware engineer", "140 to 220+", "180", "1.57"],
            ["Classical QEC hardware engineer", "135 to 220+", "177.5", "1.63"],
            ["Quantum ML engineer", "140 to 210+", "175", "1.50"],
            ["Quantum product manager", "140 to 200+", "170", "1.43"],
            ["Quantum software engineer", "130 to 200+", "165", "1.54"],
            ["Post-quantum cryptography specialist", "130 to 200+", "165", "1.54"],
            ["Quantum systems engineer", "130 to 190+", "160", "1.46"],
            ["Quantum applications scientist", "120 to 180+", "150", "1.50"],
            ["Quantum technical writer", "90 to 140+", "115", "1.56"],
          ],
          "Salary ranges as listed in the Quantum Insider article (late 2025 and early 2026 estimates, editorial compilation). The ‘+’ means the top is open-ended. The middle values are simple averages of the two ends and are not medians from data."),
        p("Three honest observations follow from the table and from the article's own caveats. First, the ranges are wide: the top is roughly 1.4 to 1.7 times the bottom for every role, so the role title alone predicts little. Second, the article's headings say the ranges include equity and bonus, but its text says equity at large companies and well-funded start-ups is often not reflected in base salary figures, and it also describes most engineering and research roles as paying a certain range “before equity”. The article does not resolve that contradiction, so I cannot tell you whether a given number is base pay or total compensation. Third, the article gives no numeric figures outside the United States. It says only that Switzerland, Germany, the United Kingdom and Canada are generally below US levels, and it cites premiums of roughly 15 percent for the Bay Area and 5 to 10 percent for New York and Boston without a stated source."),
        p("For India there is no verified figure in this lesson, and I will not invent one. If you need one, check current advertisements and several independent salary sources for the specific role, employer type (research institute, start-up, multinational) and city, and treat any single number with suspicion. Converting a dollar range into rupees is also not a reliable guide, because pay in different countries is set by local markets and not by exchange rates."),
        h3("What moves the number"),
        ul(
          "Seniority and degree. The role table earlier shows that senior scientist roles often expect 10 or more years of industry experience, and several research roles expect a PhD.",
          "Employer type. Large technology companies, well-funded start-ups, national laboratories, universities and government programmes pay on very different structures; equity matters in the first two and barely at all in the others.",
          "Location. Premiums and discounts by region are real, but the only ones I can cite are the unsourced ones in the article above.",
          "Skills that cross over. Roles such as post-quantum cryptography specialist, machine learning engineer or systems engineer sit next to large non-quantum job markets, which may make the pay more stable than that of purely quantum research roles. That is my reasoning from the table, not a finding of any source."
        ),
        example("Comparing two offers (illustrative numbers, my own)",
          "Offer A is a start-up job with a base of 140 (in thousands) and equity that the company values at 40 spread over four years. Offer B is a large-company job with a base of 150 and no equity. A careless comparison says 140 + 40 = 180 for A, which beats 150 for B. A careful comparison asks three more questions. First, how likely is the equity to be worth that value? If you judge it has a 25 percent chance of being worth the stated figure and nearly nothing otherwise, then the expected value of the equity is about 25 percent of 40 = 10, spread over four years is 2.5 per year, so the expected total is about 142.5 per year, below B's 150. Second, how long can the start-up fund itself, given the cyclical funding pattern in the demand section? Third, which job teaches skills you can take elsewhere? The point of the example is the method of discounting uncertain pay, not the specific probabilities, which are invented for the illustration."),
      ],
    },
    {
      id: "advice",
      heading: "Reading career claims critically",
      blocks: [
        ul(
          "“The field has a huge talent shortage.” The MIT report says the sector mainly needs engineers and technicians and does not quantify a shortfall; a statement of a specific number of unfilled jobs should come with a source and a method.",
          "“You need a PhD in quantum physics.” The job-posting analysis found about 31 percent of advertisements asked for a PhD, and the share was falling in the window studied; the interview studies list many roles at bachelor's and master's level.",
          "“Quantum pays far above software.” The only compilation I read gives wide, partly inconsistent ranges and no method. It cannot support a confident comparison with other software jobs.",
          "“There will be millions of jobs.” The projection I could cite is Australia's: about 8,700 jobs by 2030 and 19,400 by 2045 in that country's quantum industry. Projections are plans and assumptions, not records of what will happen.",
          "“A short course makes you quantum-ready.” A course or certificate shows that you learned something; employers in the studies stress hands-on skills, project experience and teamwork. The next lesson on starting a career turns this into a plan."
        ),
      ],
    },
    {
      id: "check-yourself",
      heading: "Check your understanding",
      blocks: [
        check(
          ["How many industry roles does the interview-based report identify, and which category is the largest?", "29 roles in four categories: hardware (15), software (4), bridging (4) and public-facing and business (6). Hardware is the largest."],
          ["What share of job advertisements in the Chicago Quantum Exchange analysis asked for a PhD, and what was the trend?", "About 31 percent in 2022 and 2023; the PhD share fell from about 35 percent to 29 percent between 2021 and 2023, while the bachelor's share rose from about 35 to 38 percent."],
          ["The MIT report says postings requiring quantum skills rose more than fivefold from 2011 to Q1 2026. Why does it not follow that hiring rises every year?", "Because the series is a share of all postings and moves with year-to-year changes (+26%, +4%, +16%), and the broader ‘mentions quantum’ series fell in 2020 and 2021 and declined in 2023 to 2025. The field is cyclical."],
          ["Name two reasons the Quantum Insider salary table should be treated cautiously.", "It is an editorial compilation with no stated sample or method, and it is unclear whether the ranges include equity and bonus. It also gives no non-US numbers."],
          ["What does the NQM page give as its hardware target and budget?", "Intermediate-scale quantum computers with 50 to 1,000 physical qubits in 8 years, with a total cost of Rs. 6003.65 crore from 2023-24 to 2030-31."],
          ["In the offer example, why can an offer with higher stated total compensation be worth less?", "Because equity is uncertain; discounting it by the chance it is worth the stated value can bring the expected total below a lower but certain base salary."]
        ),
      ],
    },
  ],
  refs: [
    { title: "Profiles of Roles in the Quantum Industry", url: "https://arxiv.org/html/2601.04292v1", publisher: "arXiv (2026)", note: "Opened. 42 interviews at 23 companies; 29 roles in four categories; typical degrees and experience; stated limitations." },
    { title: "Quantum sector jobs span specialties, degree requirements", url: "https://physicstoday.aip.org/news/quantum-sector-jobs-span-specialties-degree-requirements", publisher: "Physics Today, 8 October 2025", note: "Opened. Chicago Quantum Exchange analysis of more than 5,000 roles; about 31% requested a PhD and 14% a master's in 2022 and 2023." },
    { title: "Experimental Skills for Non-PhD Roles in the Quantum Industry", url: "https://arxiv.org/html/2510.12936v2", publisher: "arXiv (2025)", note: "Opened. 37 interviews at 22 companies; 22 of 70 positions were non-PhD; four skill categories; sample not representative." },
    { title: "Quantum Index Report: workforce", url: "https://qir.mit.edu/workforce", publisher: "MIT Quantum Index Report 2026", note: "Opened. Job-posting shares from Lightcast; government workforce programmes; no salary data and no quantified skill gap." },
    { title: "Top Quantum Computing Jobs and Salaries in 2026", url: "https://thequantuminsider.com/2026/05/29/quantum-computing-jobs-and-salaries-in-2026/", publisher: "The Quantum Insider, 29 May 2026", note: "Opened. Editorial salary ranges compiled from Glassdoor, ZipRecruiter and LinkedIn Salary Insights; no method or sample stated; caveats noted in the lesson." },
    { title: "National Quantum Mission", url: "https://www.psa.gov.in/national-quantum-mission", publisher: "Office of the Principal Scientific Adviser, Government of India", note: "Opened. Outlay Rs. 6003.65 crore, 2023-24 to 2030-31; 50 to 1,000 physical qubit goal; four thematic hubs; network figures." },
  ],
};
