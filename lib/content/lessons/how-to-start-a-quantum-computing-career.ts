import type { Lesson } from "../lessonTypes";
import { p, h3, ul, ol, math, example, callout, diagram, table, check } from "../lessonBuild";

export const careerRoadmapLesson: Lesson = {
  slug: "how-to-start-a-quantum-computing-career",
  level: 6,
  levelTitle: "Practitioner's Corner",
  title: "How to Start a Career in Quantum Computing: A 12-Month Roadmap With Courses, Skills, Projects and Certification",
  seoTitle: "How to Start a Career in Quantum Computing: Roadmap, IBM Courses, Qiskit Certification, Skills, Projects and a 12-Month Study Plan",
  description:
    "A practical, sourced roadmap for starting in quantum computing: choosing a track, the maths and Python you need, IBM Quantum Learning courses with their listed hours, the Qiskit developer certification, the Qiskit Global Summer School, portfolio projects, reading papers, and a month-by-month plan with hour budgets.",
  intro: [
    "Most people who ask how to get into quantum computing are not asking about physics. They are asking something more practical: what should I study first, in what order, for how long, and what will convince an employer or a university that I am serious? This lesson answers those questions with a plan that you can follow starting this week.",
    "The plan has two kinds of content. Some of it is factual and comes from pages I opened: the IBM Quantum Learning course list with its stated hours, the IBM certification announcement for the current Qiskit version, the Qiskit Global Summer School 2026 page, and the National Quantum Mission page. The rest, such as the month-by-month schedule and the project ideas, is my own design, and I mark it as such. It is a reasonable plan, not the only one.",
    "Read the previous lesson, on careers and salary, first if you can. It explains which roles exist and what they require, which is the reason this roadmap begins by choosing a track.",
  ],
  youWillLearn: [
    "How to choose between the hardware, software, applications and business tracks",
    "Which mathematics and programming you need and how much is enough",
    "What the IBM Quantum Learning catalogue contains, with its stated course hours",
    "What the current Qiskit developer certification involves and how to read its pass mark",
    "How to build a small portfolio that an employer can check",
    "A 12-month plan with an hour budget for each month",
  ],
  prerequisites: [
    { slug: "quantum-computing-careers-and-salary", title: "Quantum Computing Careers and Salary" },
    { slug: "what-is-quantum-computing", title: "What Is Quantum Computing?" },
  ],
  next: [
    { slug: "your-first-qiskit-circuit", title: "Your First Qiskit Circuit" },
    { slug: "quantum-books-and-resources", title: "Quantum Books and Resources" },
    { slug: "practice-problem-set", title: "Practice Problem Set" },
  ],
  checkedOn: "December 2026",
  refsNote: "Course hours, exam details and summer school facts were read from IBM pages in December 2026. They change; check the current page before paying or planning around them.",
  sections: [
    {
      id: "choose-track",
      heading: "Step 0: choose a track before you choose a course",
      blocks: [
        p("The most common mistake is to start with a course because it exists. The better order is to start with the kind of job you want, because the studying differs. The role report discussed in the previous lesson found 29 industry roles in four categories (hardware, software, bridging and public-facing or business). For learning purposes I merge them into four tracks."),
        table(
          ["Track", "You enjoy", "Entry degrees seen in the role report", "What to prove with a portfolio"],
          [
            ["Hardware and experimental", "Instruments, labs, electronics, optics, debugging physical systems", "Physics or engineering; associate to PhD depending on the role", "Data-analysis scripts on real or published measurement data; lab or fabrication experience"],
            ["Software and algorithms", "Programming, mathematics, testing", "Computer science, maths, physics; bachelor to PhD", "Clean, tested code that implements and benchmarks algorithms"],
            ["Applications (bridging)", "A domain such as chemistry or logistics plus some quantum", "Chemistry, computer science, physics", "A small study that compares a quantum method against a classical baseline honestly"],
            ["Business, policy, communication", "Explaining, organising, selling, writing", "Mixed; experience often substitutes for degree", "Accurate public writing; a project plan; a clear explainer"],
          ],
          "Four learning tracks. The entry-degree column summarises the role report discussed in the careers lesson."),
        p("If you are unsure, the software and algorithms track is the easiest to start alone, because everything you need is free and runs on an ordinary laptop. The hardware track needs lab access sooner or later. The business track benefits most from knowing enough physics and computer science to avoid repeating hype. You can change track later; the first three months of the plan are the same for all of them."),
        callout("A note on the PhD question", "The job-posting analysis in the careers lesson found about 31 percent of quantum advertisements asked for a PhD, and the interview studies list many bachelor's and master's roles. This roadmap is therefore built to be useful whether or not you later do a doctorate. It is not a shortcut around one if your target role requires it."),
      ],
    },
    {
      id: "foundations",
      heading: "Stage 1: the mathematics and Python you need",
      blocks: [
        p("You do not need a physics degree to begin. The Qiskit Global Summer School 2026 page, which I opened, says no prior quantum experience is required, that lab exercises recommend some Python and basic programming, and that linear algebra, group theory, complex numbers and probability are helpful but optional. IBM's own qualification of linear algebra as helpful but optional is encouraging, but my advice is to treat the first three of those topics as strongly recommended anyway, because every lesson after the first gets easier with them."),
        table(
          ["Topic", "Why it is needed", "Minimum useful level", "Lesson on this site"],
          [
            ["Complex numbers", "Amplitudes are complex numbers; phases come from them", "Add, multiply, magnitude, the form e^(iθ)", "The Math of a Qubit"],
            ["Vectors and matrices", "States are vectors; gates are matrices", "Matrix-vector product, inner product, unit vectors, unitary matrices", "Linear Algebra for Quantum Computing"],
            ["Tensor products", "Multi-qubit states", "Computing the tensor product of two small vectors", "Multi-Qubit Systems and Tensor Products"],
            ["Probability", "Measurement outcomes are probabilities", "Expected value, independent events", "Quantum Algorithms (probability in outcomes)"],
            ["Python", "Qiskit and almost every tool is Python", "Functions, lists, loops, NumPy arrays, reading error messages", "Your First Qiskit Circuit"],
          ],
          "A minimum maths and Python list. The ‘minimum useful level’ column is my own judgement."),
        h3("How to tell whether you are ready to move on"),
        p("Use a simple test. Without looking anything up, can you write the state of one qubit as a two-entry vector, apply a Hadamard matrix to it by hand, and compute the probability of each measurement outcome? If yes, you are ready for circuits. If not, return to the first lessons and use the practice sets on this site. You should be able to do this arithmetic comfortably, because the rest of the field is a larger version of it."),
        example("A readiness check you can do in five minutes",
          "Take the state |0⟩ = (1, 0). The Hadamard matrix is (1/√2) times [[1, 1], [1, −1]]. Multiply: the result is (1/√2, 1/√2). The probability of each outcome is the square of the magnitude of each entry: (1/√2)² = 1/2. So measuring gives 0 with probability 0.5 and 1 with probability 0.5. Now apply the Hadamard matrix again to (1/√2, 1/√2): the first entry is (1/√2) × (1/√2 + 1/√2) = 1 and the second is (1/√2) × (1/√2 − 1/√2) = 0, so the state returns to |0⟩ with certainty. If you can explain why the second Hadamard undoes the first, you have met the idea of interference, which is the engine of every quantum algorithm."),
      ],
    },
    {
      id: "courses",
      heading: "Stage 2: structured courses and what they cost in hours",
      blocks: [
        p("IBM Quantum Learning is the largest free-to-browse catalogue tied to a widely used toolkit. The course page I opened lists 16 courses with their stated durations. The page does not say which courses are free and does not show prerequisites, badges or certificates, so check each course page for those before you plan around them. I copy the titles and hours as listed."),
        table(
          ["Group on the page", "Course", "Hours as listed"],
          [
            ["Get started", "Use a quantum computer today", "5"],
            ["Get started", "Quantum computing in practice", "8"],
            ["Course series (John Watrous)", "Basics of quantum information", "15"],
            ["Course series (John Watrous)", "Fundamentals of quantum algorithms", "15"],
            ["Course series (John Watrous)", "General formulation of quantum information", "15"],
            ["Course series (John Watrous)", "Foundations of quantum error correction", "15"],
            ["Key techniques and applications", "Practical Near-Term Quantum Computing", "20"],
            ["Key techniques and applications", "Tools for quantum advantage", "12"],
            ["Key techniques and applications", "Integrating quantum and high-performance computing", "6"],
            ["Key techniques and applications", "Quantum diagonalization algorithms", "10"],
            ["Key techniques and applications", "Quantum machine learning", "10"],
            ["Key techniques and applications", "Variational algorithm design", "8"],
            ["Key techniques and applications", "Quantum chemistry with VQE", "5"],
            ["Key techniques and applications", "Utility-scale quantum computing", "15"],
            ["Quantum computing for business", "Quantum business foundations", "3"],
            ["Quantum computing for business", "Designing and leading quantum projects", "4"],
          ],
          "The IBM Quantum Learning course list, as it appeared when I opened the page in December 2026. Titles and hours are copied; the grouping is the page's own."),
        p("Add the hours and you get 166 hours for all 16 courses (my arithmetic). That is a useful number, because it tells you that finishing the whole catalogue is a project of months, not weeks. If you study 6 hours a week, 166 hours is about 27.7 weeks; at 4 hours a week it is about 41.5 weeks; at 8 hours a week it is about 20.8 weeks. These are the hours IBM lists, and real time varies with background, so treat them as estimates."),
        h3("A core path of 43 hours"),
        p("For the software and algorithms track I suggest a core of four courses: Use a quantum computer today (5 hours), Basics of quantum information (15), Fundamentals of quantum algorithms (15) and Quantum computing in practice (8). That is 5 + 15 + 15 + 8 = 43 hours by the listed durations, or about 7.2 weeks at 6 hours a week. It covers the circuit model, the standard algorithms and running real programs, which is what the certification exam below also assumes. The selection is my own judgement, not an IBM recommendation."),
        p("The catalogue also includes advanced items, such as Foundations of quantum error correction and Practical Near-Term Quantum Computing. Take them after the core path and after your first project, when you know what you want to specialise in."),
        callout("Courses are inputs, not outputs", "Employers in the interview studies stress hands-on skills, project experience and teamwork. Completing a course shows you studied; building something and explaining it shows you can work. The plan below puts projects alongside courses on purpose."),
      ],
    },
    {
      id: "certification",
      heading: "Stage 3: certification, and how to read the numbers",
      blocks: [
        p("IBM announced the first quantum developer certification in March 2021. The announcement I opened describes a 60-question exam on the Pearson VUE platform, testing familiarity with quantum computing and the ability to use Qiskit to build and execute circuits. It did not state a price and said scholarships were planned. That is the old exam."),
        p("A newer announcement, published on 10 September 2025, describes the current exam: “IBM Certified Quantum Computation using Qiskit v2.X Developer - Associate”. The post gives these facts: 68 questions, 90 minutes, a pass mark of at least 47 of the 68 questions, a registration fee of up to 200 US dollars depending on the test taker's location, an optional assessment exam through Pearson VUE at 30 dollars, and delivery by Pearson VUE either at a test centre or at home. It notes that you cannot take the exam on a Linux machine. It lists no formal prerequisites and says the certification suits novice and experienced Qiskit users."),
        table(
          ["Item", "2021 exam (older announcement)", "2025 exam (Qiskit v2.X announcement)"],
          [
            ["Questions", "60", "68"],
            ["Time limit", "Not stated in the post", "90 minutes"],
            ["Pass mark", "Not stated in the post", "At least 47 of 68"],
            ["Price", "Not stated; scholarships planned", "Up to $200 depending on location; optional $30 assessment"],
            ["Platform", "Pearson VUE", "Pearson VUE, test centre or OnVUE at home"],
          ],
          "The two IBM certification announcements compared. The two exams are different versions; use the current page when you register."),
        p("Two calculations help you prepare. The pass mark of 47 out of 68 is 47 ÷ 68 = 0.691, so you need about 69 percent, which also means you can miss 21 questions (68 − 47) and still pass. The time per question is 90 ÷ 68 = 1.32 minutes, about 79 seconds. A candidate who spends three minutes on a hard question must make up the time elsewhere. Practise with timed sample questions, not only reading."),
        p("Is the certificate worth it? It is evidence of familiarity with one toolkit, from the company that makes it, and it is cheap compared with a degree. It is not a substitute for a project portfolio, and none of the studies I opened lists a certificate as a requirement for any role. My own suggestion is to take it if you want a structured goal and a credential that shows you learned the syntax and the standard circuits, and to treat it as a milestone, not an end."),
      ],
    },
    {
      id: "summer-school",
      heading: "Stage 4: community programmes, the Qiskit Global Summer School",
      blocks: [
        p("IBM's Qiskit Global Summer School is the best-known free programme. The 2026 page, which I opened, says the 2026 edition ran from 13 to 24 July, fully virtual and self-paced, with recorded lectures, interactive labs, optional live sessions and a Discord community, and that it is free. Optional workshops cover reading quantum papers, using GitHub and networking. A beginners-only track exists for learners without Qiskit experience. A participation certificate or badge requires watching 80 percent of the core lectures, and the advanced track also requires completing the labs. The page says that spots fill up quickly, often in less than a week, and that registration for the 2026 edition was closed on 29 June."),
        p("I do not know the date of the next edition, and I will not guess it. The practical lesson from the page is to watch IBM's announcements, register as soon as it opens, and in the meantime use the Learning catalogue the page points to. The workshop topics are a clue to what the organisers think matters: how to read papers, how to use version control, how to meet people."),
      ],
    },
    {
      id: "portfolio",
      heading: "Stage 5: a portfolio an employer can check",
      blocks: [
        p("A portfolio is a small number of public, well-explained projects. Quality and honesty count for more than quantity. Choose two or three from the list below, depending on your track. All the projects here can be done with free tools on a laptop and use simulators, which do not need access to a real quantum computer."),
        table(
          ["Project", "Track", "What it shows", "Lesson on this site to learn from"],
          [
            ["Implement Grover's search for 3 and 4 qubits and plot success probability against iterations", "Software", "You can translate an algorithm into a circuit and verify it numerically", "Grover's Algorithm; Qiskit Grover's Algorithm"],
            ["Implement phase estimation for a simple gate and measure the error against the number of clock qubits", "Software", "You can reason about precision and resources", "Quantum Phase Estimation"],
            ["Compare a small variational algorithm against exact diagonalisation for a two-qubit problem", "Applications", "You can compare a quantum method against a classical baseline honestly", "Variational Quantum Eigensolver"],
            ["Simulate a noisy circuit and show how errors grow with depth", "Hardware or software", "You understand why error correction is needed", "Quantum Error Correction; Path to Fault Tolerance"],
            ["Analyse a published dataset of qubit coherence times and plot trends", "Hardware", "Data analysis skills that the hardware roles list", "Quantum Hardware"],
            ["Write an accurate 1,500-word explainer on one topic with sources", "Business and communication", "Clear explanation, which appears in almost every role profile", "Any lesson on this site, as a model"],
          ],
          "Six portfolio project ideas. The list and the mapping are my own suggestions."),
        h3("What makes a project credible"),
        ul(
          "A short README that states the goal, the method and the result in plain words, including what did not work.",
          "Code that runs from a clean checkout, with the exact library versions you used, because quantum libraries change quickly.",
          "A comparison with a classical or exact baseline. If your quantum result is not better, say so. An honest negative result is more impressive than an unsupported claim.",
          "Numbers with units and definitions. State the number of shots, the noise model and the random seed.",
          "A short note on what you would do with more time."
        ),
        p("Hype is the main enemy of credibility in this field. The lessons on this site are written with explicit sources and with honest limits on what is known; use the same discipline in your own writing, and a reader who has met plenty of exaggeration will notice."),
      ],
    },
    {
      id: "self-assessment",
      heading: "A self-assessment ladder, so you know where you stand",
      blocks: [
        p("A roadmap is easier to follow when you know your starting point. The ladder below is my own design. Each level has a test that you can do without help; if you cannot, stay on that level a little longer. The tests use only material covered by lessons on this site."),
        table(
          ["Level", "You can", "A test you can try"],
          [
            ["0 Curious", "Explain in your own words why a qubit is not just a bit that is both 0 and 1", "Write a paragraph and compare it with the lesson on qubits"],
            ["1 Mathematical", "Compute with single-qubit vectors and matrices by hand", "Apply X, H and Z to |0⟩ and write the resulting vectors and measurement probabilities"],
            ["2 Circuit-literate", "Read a circuit diagram and predict its output distribution", "For a Hadamard followed by a CNOT on two qubits, predict the four outcome probabilities (0.5, 0, 0, 0.5)"],
            ["3 Algorithmic", "Explain and simulate Deutsch-Jozsa, Grover and the QFT, and count their resources", "Compute the success probability of Grover's search for N = 8 after 2 iterations and compare with 1 and 3 iterations"],
            ["4 Practitioner", "Write tested code, compare against a classical baseline, and explain the limits", "Reproduce one result from a paper and list every assumption you had to make"],
          ],
          "A five-step self-assessment ladder with a concrete test at each level. The ladder is my own design."),
        p("To make level 3 concrete, here is the Grover test worked out. For N = 8 items with one marked item, the success probability after k iterations is sin²((2k + 1)θ) where sinθ = 1/√8, so θ ≈ 0.3614 radians. After 1 iteration the probability is sin²(3θ) = sin²(1.0842) ≈ 0.7813. After 2 iterations it is sin²(5θ) = sin²(1.8068) ≈ 0.9453. After 3 iterations it is sin²(7θ) = sin²(2.5296) ≈ 0.3301. This is my own arithmetic from the standard formula, and it shows the characteristic feature of Grover's algorithm: more iterations can make the result worse, so you must stop at the right moment. If you can reproduce those numbers and explain the drop at 3 iterations, you are at level 3."),
        h3("A sample week at 6 hours"),
        table(
          ["Session", "Length", "Content"],
          [
            ["Monday evening", "2 hours", "Watch or read one lesson or course unit; take notes in your own words"],
            ["Thursday evening", "2 hours", "Do exercises or code the examples; fix what you did not understand on Monday"],
            ["Weekend", "2 hours", "Work on the current project or write a short summary of the week"],
          ],
          "A sample weekly rhythm. Three shorter sessions with one for practice and one for the project tend to work better than a single long block, though people differ."),
      ],
    },
    {
      id: "readme",
      heading: "What a good project README looks like",
      blocks: [
        p("A reader will spend perhaps two minutes on your repository before deciding whether to look further. The README is therefore the most valuable file in it. The outline below is a template that you can copy and fill in."),
        math([
          "Title: Grover's search on 3 qubits, simulated and benchmarked",
          "",
          "Goal: Implement Grover's algorithm for N = 8, verify the success",
          "      probability against the closed-form formula, and compare with",
          "      classical random guessing.",
          "",
          "Method: Qiskit (version X.Y.Z), simulator, 4,096 shots, seed 42.",
          "",
          "Results: table of iterations vs measured success probability",
          "         vs predicted sin^2((2k+1)theta). Include the plot.",
          "",
          "Limits: simulator only; no noise model; N is tiny, so there is no",
          "        practical advantage. State this plainly.",
          "",
          "How to run: pip install -r requirements.txt; python run.py",
          "",
          "What I would do next: add a noise model; try N = 16.",
        ], "A README template. The example project is from the portfolio list. The wording is my own."),
        p("Notice the Limits line. Stating plainly that a toy project shows no practical advantage is not a weakness; it tells the reader that you understand the field. In a sector that attracts exaggeration, accurate modesty stands out."),
        h3("Where to look for opportunities"),
        p("I did not verify any specific listings for this lesson, so the list below is general guidance. University research groups often post project-assistant or intern positions on their department pages. Companies list roles on their own careers pages, and the role titles in the previous lesson (quantum software engineer, algorithm programmer, hardware system engineer, quantum computer operator, optics assembly) are good search terms. Online communities and summer-school discussion channels are another route, since the summer school page lists a community server and a networking workshop. When you apply, send a short message that links to your best project and states which role you are targeting and why."),
      ],
    },
    {
      id: "time-and-money",
      heading: "Time and money: planning honestly",
      blocks: [
        p("Many readers will study alongside a job or a degree, so here is the arithmetic for slower schedules. The plan above needs 312 hours. At 6 hours a week that is 52 weeks. At 3 hours a week it is 312 ÷ 3 = 104 weeks, or two years. At 10 hours a week it is 31.2 weeks, a little over seven months. The point is not to rush: a smaller steady schedule that you keep is better than a larger one that you abandon in month two."),
        table(
          ["Hours per week", "Weeks needed for 312 hours", "Approximate calendar time"],
          [
            ["3", "104", "2 years"],
            ["6", "52", "1 year"],
            ["10", "31.2", "about 7 months"],
            ["15", "20.8", "about 5 months"],
          ],
          "Calendar time for the 312-hour plan at different weekly hours. My arithmetic; actual progress depends on your background."),
        p("Now money. The costs that I can verify from pages I opened are few. The Qiskit Global Summer School is described as free. The current Qiskit v2.X certification can cost up to 200 US dollars depending on location, with an optional 30 dollar assessment exam, so up to 230 dollars if you take both (my arithmetic). The course list page does not state the prices of its courses, and I do not claim that they are free; check each course page. Everything else in the plan, including the simulators and the lessons on this site, runs on a laptop with free software. So the money barrier is lower than in most technical fields, and the main cost is your time."),
        callout("Beware of expensive shortcuts", "Be careful with any paid programme that promises a quantum job. Ask what proportion of past participants found work in the field, in which roles, and how that was measured. A seller who cannot answer with specifics is selling hope, not evidence. The studies in the careers lesson show that the field is small and varied, so no course can guarantee a job."),
        h3("Switching from another career"),
        p("If you already work in software, data, electronics, optics or finance, you are not starting from zero. The role report lists many roles that value experience from another company or an internship, and the skills study stresses data analysis, project design and communication. A software engineer can aim at quantum software or tooling roles and show projects; an electronics engineer can aim at RF and control electronics roles; a person from finance can aim at the applications or business track and show a rigorous, honest comparison of a quantum method against a classical baseline. In each case, the story you tell is: here is what I already do well, here is the quantum knowledge I added, and here is the evidence."),
      ],
    },
    {
      id: "plan",
      heading: "The 12-month plan with an hour budget",
      blocks: [
        p("Here is a plan for the software and algorithms track, built on 6 hours of study a week. Over 52 weeks that is 6 × 52 = 312 hours, about 26 hours per month (my arithmetic). Each month below is budgeted at 26 hours. The structure is my own design. If you can study more or less, scale the schedule instead of skipping the projects."),
        table(
          ["Month", "Focus", "Hours", "Main activities", "Output you can show"],
          [
            ["1", "Mathematics", "26", "Complex numbers, vectors, matrices, probability, using this site's maths lessons and the practice set", "Solved practice problems; notes in your own words"],
            ["2", "Python and first circuits", "26", "Python refresh with NumPy; IBM ‘Use a quantum computer today’ (5 h); your first Qiskit circuit", "Repository with 5 small circuits and their outputs"],
            ["3", "Basics of quantum information", "26", "IBM course (15 h) plus the qubit, gate and entanglement lessons here (11 h)", "A one-page summary and a notebook reproducing key examples"],
            ["4", "Algorithms", "26", "IBM ‘Fundamentals of quantum algorithms’ (15 h) plus Deutsch-Jozsa, Grover, QFT and phase-estimation lessons (11 h)", "Notebook with the algorithms implemented and tested"],
            ["5", "Practice on real tools", "26", "IBM ‘Quantum computing in practice’ (8 h); run circuits on a simulator and, if you have access, a real device (18 h)", "A comparison of simulator and device results with an explanation of the difference"],
            ["6", "Project 1", "26", "Choose one portfolio project and finish it with tests and a README", "Public repository, project 1"],
            ["7", "Error correction and hardware", "26", "IBM ‘Foundations of quantum error correction’ (15 h) plus hardware and fault-tolerance lessons here (11 h)", "A short note on why error correction is needed, with a noisy simulation"],
            ["8", "Specialise", "26", "Pick: Practical Near-Term Quantum Computing (20 h) or applications courses (VQE, QML, chemistry), plus 6 h reading", "A list of 3 papers you read, each with a 200-word summary"],
            ["9", "Project 2", "26", "A second project in your specialty, with a classical baseline", "Public repository, project 2"],
            ["10", "Certification preparation", "26", "Study guide, sample test and timed practice; take the exam if you decide to", "Exam result, if taken"],
            ["11", "Portfolio and writing", "26", "Polish both projects; write one explainer with sources; make a one-page CV", "Portfolio page, explainer, CV"],
            ["12", "Applications and buffer", "26", "Apply for roles, internships, research placements or programmes; use leftover hours to catch up", "Applications sent; list of follow-ups"],
          ],
          "A 12-month plan at about 6 hours a week. The schedule is my own design. The course hours are those listed by IBM; the rest are budgets that you can adjust."),
        p("A few notes on using the plan. Months 6 and 9 are project months on purpose: they are where learning turns into evidence. If you fall behind, drop optional reading before you drop a project. If you are quicker than the plan, compress months 1 to 5 and spend the time on a harder project, not on collecting more certificates."),
        h3("If you chose the hardware track"),
        p("Replace the Qiskit-heavy months with hands-on and data-analysis work. Keep months 1 to 3 (maths, Python, basics), then use the hardware, error-correction and physics lessons here as the conceptual spine, and look for a lab placement, a university project or a technician or assembly position, since the role report lists associate and bachelor level roles in optics assembly, lab construction and machine operation. Add Python data analysis: fitting curves to measurement data and reporting uncertainties. A hardware portfolio can be a set of analysed datasets plus a clear description of your practical lab work."),
        h3("If you chose the business or communication track"),
        p("Keep months 1 to 3 at a lighter level, replace the algorithm months with the IBM business courses (Quantum business foundations, 3 hours, and Designing and leading quantum projects, 4 hours) plus the plain-English lessons here, and make the writing the portfolio. The role report says non-PhD candidates for technical sales typically need five or more years of experience, so a realistic path is a technical or project role first, then a move into business roles. That timeline comes from the report's role table, and it is a typical case, not a rule."),
      ],
    },
    {
      id: "reading-papers",
      heading: "Learning to read a quantum paper",
      blocks: [
        p("The summer school page lists a workshop on reading quantum papers, which suggests that this is a skill that has to be learned. Here is a method that works for most research papers, including the ones cited in this site's lessons."),
        ol(
          "Read the title and abstract and write one sentence: what claim does this paper make? If you cannot, the abstract uses terms you need to look up first.",
          "Find the assumptions. Resource estimates, for example, depend on error rates, gate speeds and architecture. A number without its assumptions is not a result.",
          "Skim the figures and tables before the text. Look for the main comparison: against what baseline?",
          "Check the limitations section, or the discussion near the end. Honest authors state what the result does not show.",
          "Check whether the paper is a preprint (for example on arXiv) or has been peer reviewed. A preprint is a draft that other researchers have not necessarily checked.",
          "Write a 200-word summary in your own words. If you cannot, you have not understood it yet."
        ),
        p("The same method protects you from headlines. The Bitcoin lesson on this site shows how much a qubit estimate depends on its assumptions; once you have the habit of asking for the assumptions, you can read news about quantum advantage more calmly."),
      ],
    },
    {
      id: "india-path",
      heading: "If you are in India",
      blocks: [
        p("The National Quantum Mission page, which I opened, describes a funded programme to 2030-31 with four thematic hubs and a network of 43 institutions, and mentions approval of quantum teaching facilities in 23 academic institutions as of a March 2026 item. For a student the useful steps are practical ones. First, find which institutions in your region belong to the mission network, using the official page and the institutions' own sites. Second, look for open advertisements for project assistants, research fellows and internships at those institutions. Third, ask your own university whether it has a quantum course or laboratory, since the page indicates that more are being approved."),
        p("I have not verified the details of any particular course, fellowship or admission process, so I do not list them. Check each institution's current notices. The free online resources above, including the IBM catalogue and the summer school, do not depend on where you live, though you should check the platform's current requirements and any regional restrictions at registration."),
      ],
    },
    {
      id: "mistakes",
      heading: "Common mistakes",
      blocks: [
        ul(
          "Collecting certificates instead of building projects. The role studies emphasise skills in use.",
          "Skipping the mathematics. Without linear algebra the rest turns into memorising recipes, and you cannot debug what you do not understand.",
          "Starting with the hardest topics. Error correction and advanced algorithms make sense after the basics; start in order.",
          "Believing hype. Treat claims of quantum advantage, stock tips and ‘guaranteed jobs’ with the same questions: what is the source, what are the assumptions, what is the baseline?",
          "Studying alone and silently. Use the communities, workshops and open-source repositories the programmes point to, and write up what you learn. Explaining is part of the job, as the role reports show.",
          "Planning around one forecast. The workforce data are cyclical, so keep general skills (programming, data analysis, electronics, optics, mathematics) that sell in neighbouring fields as well."
        ),
      ],
    },
    {
      id: "check-yourself",
      heading: "Check your understanding",
      blocks: [
        check(
          ["Using IBM's listed hours, how long is the 43-hour core path at 6 hours a week?", "43 ÷ 6 ≈ 7.2 weeks (the core path is Use a quantum computer today 5 h, Basics of quantum information 15 h, Fundamentals of quantum algorithms 15 h and Quantum computing in practice 8 h)."],
          ["The current Qiskit v2.X exam has 68 questions and a pass mark of at least 47. What percentage is that, and how many questions can you miss?", "47 ÷ 68 ≈ 69.1 percent; you can miss 21 questions (68 − 47)."],
          ["Why does the plan budget 26 hours per month?", "At 6 hours a week for 52 weeks, 6 × 52 = 312 hours, and 312 ÷ 12 = 26 hours per month."],
          ["Why does the plan put two project months in a 12-month schedule?", "Because the interview studies stress hands-on skills and project experience, and projects are the evidence an employer can check."],
          ["Name two questions to ask of any quantum paper before trusting its headline number.", "What are the assumptions behind the number (for example error rate and gate speed), and what is the baseline it is compared with? You could also ask whether it is peer reviewed or a preprint."],
          ["What does the National Quantum Mission page give as the hardware goal?", "Intermediate-scale quantum computers with 50 to 1,000 physical qubits in 8 years, using superconducting and photonic platforms."]
        ),
      ],
    },
  ],
  refs: [
    { title: "IBM Quantum Learning: courses", url: "https://quantum.cloud.ibm.com/learning/courses", publisher: "IBM Quantum Platform", note: "Opened. List of 16 courses with listed hours; the page does not state prices, prerequisites or badges." },
    { title: "IBM offers Qiskit v2.X developer certification", url: "https://ibm.com/quantum/blog/qiskit-v2x-developer-certification", publisher: "IBM Quantum blog, 10 September 2025", note: "Opened. 68 questions, 90 minutes, pass mark 47 of 68, up to $200, optional $30 assessment, Pearson VUE." },
    { title: "IBM offers quantum industry's first developer certification", url: "https://www.ibm.com/quantum/blog/quantum-developer-certification", publisher: "IBM Quantum blog, 29 March 2021", note: "Opened. The earlier 60-question exam; Qiskit needs only Python and basic linear algebra." },
    { title: "Qiskit Global Summer School 2026", url: "https://www.ibm.com/quantum/blog/qiskit-summer-school-2026", publisher: "IBM Quantum blog", note: "Opened. Free, virtual, 13 to 24 July 2026; no prior quantum experience required; 80% lecture attendance for a certificate; registration closed 29 June." },
    { title: "Profiles of Roles in the Quantum Industry", url: "https://arxiv.org/html/2601.04292v1", publisher: "arXiv (2026)", note: "Opened. 29 roles in four categories with typical degrees." },
    { title: "Experimental Skills for Non-PhD Roles in the Quantum Industry", url: "https://arxiv.org/html/2510.12936v2", publisher: "arXiv (2025)", note: "Opened. Skills required in 22 non-PhD positions; sample not representative." },
    { title: "National Quantum Mission", url: "https://www.psa.gov.in/national-quantum-mission", publisher: "Office of the Principal Scientific Adviser, Government of India", note: "Opened. Outlay, hardware goal, hubs, network and teaching facilities." },
  ],
};
