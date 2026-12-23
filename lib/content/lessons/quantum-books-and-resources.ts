import type { Lesson } from "../lessonTypes";
import { p, h3, ul, ol, math, example, callout, table, check } from "../lessonBuild";

export const booksLesson: Lesson = {
  slug: "quantum-books-and-resources",
  level: 9,
  levelTitle: "Plain-English Explainers",
  title: "Best Books and Free Resources for Learning Quantum Computing",
  seoTitle: "Best Books and Free Resources for Learning Quantum Computing: A Reading Path from Beginner to Graduate Level",
  description:
    "A checked guide to the books, lecture notes and courses people use to learn quantum mechanics and quantum computing: what each one covers, who it is for, what you need first, what the publisher lists as the price, and a reading order for beginners, programmers and physics students.",
  intro: [
    "Most lists of quantum computing books are just titles. This page tries to be more useful: for each resource it says what it covers, who it is written for, what you need to know before opening it, and where it sits on a path from a first look to graduate-level material.",
    "On 23 December 2026 I opened the publisher’s, author’s or course’s own page for every item below, and I state only what those pages showed: authors, dates, page counts, contents, listed prices and terms of use. I have not read all these books cover to cover, so where I describe how hard something is, that is a judgement from the stated audience and contents, and I say so. There are no affiliate links on this page.",
    "Prices and editions change, and some pages do not say whether material is free, so check the page again before you buy or sign up. Where a page said a resource is free or openly licensed, I quote that. Everything else here (the readiness tests, the reading plan, the arithmetic) was written and computed for this site.",
  ],
  youWillLearn: [
    "Which resources suit a complete beginner, a programmer, and a physics or maths student.",
    "What each book or course covers, from its publisher’s or author’s own page, including chapter lists where the page gives one.",
    "How to turn page counts into a rough reading-time estimate, with the arithmetic shown.",
    "What the listed prices add up to, and how far the free material alone can take you.",
    "A step-by-step reading order, with the lessons on this site that prepare you for each stage.",
    "How to test whether you are ready for a book, with two short self-tests and worked answers.",
    "How to judge any quantum book or course for your background.",
  ],
  prerequisites: [
    { slug: "quantum-computing-explained-simply", title: "Quantum Computing Explained Simply (Like You’re 12)" },
  ],
  next: [
    { slug: "the-math-of-a-qubit", title: "The Math of a Qubit" },
    { slug: "can-you-learn-quantum-computing-without-physics", title: "Can You Learn Quantum Computing Without Physics?" },
    { slug: "your-first-qiskit-circuit", title: "Your First Qiskit Circuit" },
    { slug: "common-quantum-myths-explained", title: "Common Quantum Myths, One by One" },
  ],
  checkedOn: "December 23, 2026",
  refsNote:
    "Explanations, examples, self-tests and numbers on this page were written and computed for this site (NumPy 2.5.3; the one code listing was run with Qiskit 2.6.3 and Qiskit Aer 0.18.4). Each reference was opened on 23 December 2026, and its note says what was checked there. Book details (authors, dates, page counts, contents, exercise counts, listed prices) and course details (topics, prerequisites, licences, terms) come only from those pages, and prices are the figures the publisher’s page showed on that date. Difficulty judgements, the reading order and the study plan are my own and are labelled as such.",
  sections: [
    {
      id: "how-to-choose",
      heading: "First, decide which kind of learner you are",
      blocks: [
        p("The most common mistake is to start with the famous graduate textbook and give up in chapter two. Quantum computing sits between physics, mathematics and computer science, and no single book suits everyone. Pick the row that fits you. The table is my own starting suggestion, based on the audiences the publishers state."),
        table(
          ["If you are…", "You probably have", "Start with"],
          [
            ["Curious, no maths beyond school", "Arithmetic, a little algebra", "The plain-English explainers on this site, then the maths lessons, then a first text"],
            ["A programmer or computer scientist", "Code, some linear algebra, algorithms", "Mermin’s book or Aaronson’s lecture notes, then IBM’s Basics of Quantum Information course and Qiskit"],
            ["A physics or engineering student", "Calculus, some mechanics", "A quantum mechanics textbook such as Griffiths and Schroeter, or MIT OpenCourseWare 8.04, then Nielsen and Chuang"],
            ["Self-taught with time to spare", "Motivation", "Susskind and Friedman’s Theoretical Minimum volume on quantum mechanics, then the free notes below"],
          ],
          "A starting point only. You can mix: many people read a physics text for the ideas and a computer-science text for the algorithms."
        ),
        callout("The maths you actually need", "For quantum computing, the essential maths is complex numbers, vectors and matrices. Calculus matters more for quantum mechanics as physics (wave functions, Schrödinger’s equation) than for the circuit model. The lessons “The Math of a Qubit” and “Can You Learn Quantum Computing Without Physics?” on this site cover the first set with worked examples, so this page does not repeat them."),
      ],
    },
    {
      id: "books",
      heading: "Books",
      blocks: [
        p("Five books cover most of what learners ask about. Every figure in the table is from the publisher’s own page, opened on 23 December 2026. A “list price” is the price that page showed for the format named, in the currency it showed; shops and other countries will differ."),
        table(
          ["Book", "Author(s)", "Published (as listed)", "Pages", "List price on the publisher’s page"],
          [
            ["Quantum Computation and Quantum Information, 10th Anniversary Edition", "Michael A. Nielsen and Isaac L. Chuang", "January 2011", "702", "US$91.00 hardback; US$91.00 eBook"],
            ["Quantum Computer Science: An Introduction", "N. David Mermin", "August 2007", "233", "US$79.00 or £58.00 hardback"],
            ["Quantum Computing since Democritus", "Scott Aaronson", "2013 (print); online 5 April 2013", "Not shown on the page I used", "Not shown on the page I used"],
            ["Introduction to Quantum Mechanics, 3rd edition", "David J. Griffiths and Darrell F. Schroeter", "August 2018", "508", "US$80.00 hardback; US$80.00 eBook"],
            ["Quantum Mechanics: The Theoretical Minimum", "Leonard Susskind and Art Friedman", "On-sale date May 12, 2015", "384", "US$21.99 trade paperback; US$14.99 eBook"],
          ],
          "From the Cambridge University Press and Hachette Book Group pages. The Aaronson details come from the Cambridge Core page for the book’s preface, which shows dates but no page total or price."
        ),
        h3("Nielsen and Chuang: the standard reference"),
        p("Cambridge’s page calls it “one of the most cited books in physics of all time”. It says the book will interest beginning graduate students and researchers in physics, and it also says the book contains enough background material to be read without prior knowledge of quantum mechanics. Both statements are true to the page, and they are not a contradiction: the background is there, but it moves at graduate speed. The product details list 598 exercises. At 702 pages, it is not a gentle first read. A fair plan, in my judgement, is to arrive at it after one of the lighter options below and to use it chapter by chapter alongside a course."),
        h3("Mermin: the shortest route for a computer scientist"),
        p("Cambridge describes Mermin’s book as intended primarily for computer scientists who know nothing about quantum theory, and says it does not assume any background in physics. It begins with quantum theory from a computer-science point of view, gives several elementary examples of quantum speed-up, and covers Shor’s factoring algorithm, Grover’s search algorithm and quantum error correction. At 233 pages it is a third of the length of Nielsen and Chuang. The page also says it should interest physicists learning quantum computation and philosophers interested in the foundations of quantum theory."),
        h3("Aaronson: ideas rather than a textbook"),
        p("The Cambridge Core summary of the preface lists the book’s range: quantum computing, the theorems of Gödel and Turing, the P versus NP question, interpretations of quantum mechanics, artificial intelligence, Newcomb’s Paradox and the black-hole information loss problem. The same summary admits that the title “conspicuously fails to explain” what the book is about. Treat it as a second book that deepens your sense of what quantum computers can and cannot do, not as a first course."),
        h3("Griffiths and Schroeter, and Susskind and Friedman: the physics side"),
        p("If you want the physics itself, a quantum mechanics text helps. Cambridge’s page for Griffiths and Schroeter promises a good variety of examples and problems, and says the third edition adds a chapter on symmetries, new problems and examples, more numerical problems to be worked on a computer, and new applications to solid-state physics. Hachette’s page for Susskind and Friedman describes a tool kit for amateur scientists to learn physics at their own pace, calls it a follow-up to the authors’ earlier book on classical mechanics, The Theoretical Minimum, and says each chapter includes exercises. Neither page lists formal prerequisites, so read a sample chapter to judge your readiness."),
        callout("Which edition, and the preorder oddity", "The details above are for the editions on the pages I opened. Hachette’s page for the Susskind and Friedman book still marks it as a preorder with an on-sale date of May 12, 2015, which cannot be current. That is how the page appeared on 23 December 2026, so check the listing, and any errata, before you buy."),
      ],
    },
    {
      id: "inside",
      heading: "What is inside the two big textbooks",
      blocks: [
        p("A chapter list tells you more about a textbook than any review. Cambridge’s pages for Nielsen and Chuang and for Griffiths and Schroeter both show one. I have grouped the chapters by part, as the pages do, and paired each part with lessons on this site that cover the same ground at an easier pace. The pairing is my suggestion."),
        table(
          ["Part (as listed)", "Chapters", "Lessons on this site that prepare you"],
          [
            ["Nielsen and Chuang, Part I: Fundamental concepts", "1 Introduction and overview; 2 Introduction to quantum mechanics; 3 Introduction to computer science", "The Math of a Qubit; Multi-Qubit Systems and Tensor Products"],
            ["Nielsen and Chuang, Part II: Quantum computation", "4 Quantum circuits; 5 The quantum Fourier transform and its application; 6 Quantum search algorithms; 7 Quantum computers: physical realization", "Reading a Quantum Circuit Diagram; The Quantum Fourier Transform; Grover’s Algorithm; How a Quantum Computer Works"],
            ["Nielsen and Chuang, Part III: Quantum information", "8 Quantum noise and quantum operations; 9 Distance measures for quantum information; 10 Quantum error-correction; 11 Entropy and information; 12 Quantum information theory", "Density Matrices & Mixed States; Quantum Error Correction"],
            ["Griffiths and Schroeter, Part I: Theory", "1 The wave function; 2 Time-independent Schrödinger equation; 3 Formalism; 4 Quantum mechanics in three dimensions; 5 Identical particles; 6 Symmetry", "Superposition; The Math of a Qubit (for the vector side of chapter 3)"],
            ["Griffiths and Schroeter, Part II: Application", "7 Time-independent perturbation theory; 8 The variational principle; 9 The WKB approximation; 10 Scattering; 11 Quantum dynamics; 12 Afterword", "No direct lesson here; this is physics beyond the circuit model"],
          ],
          "Chapter titles from the Cambridge University Press pages, opened 23 December 2026. Griffiths and Schroeter also list Appendix A, Linear algebra."
        ),
        p("Two things stand out from the lists alone. First, Nielsen and Chuang spends a whole part, five chapters, on noise, error correction and information theory, which is why it stays useful after you have learned the algorithms. Second, Griffiths and Schroeter is a physics book: wave functions, three dimensions, scattering. Only its formalism chapter and linear-algebra appendix sit close to the circuit model, so it suits readers who want to know why qubits behave as they do more than those who only want to write quantum programs."),
        example(
          "How long is 598 exercises?",
          "Nielsen and Chuang’s page lists 598 exercises in 702 pages. Dividing, 598 ÷ 702 ≈ 0.85, so there is almost one exercise per page on average.",
          "To do every exercise in one year: 598 ÷ 52 weeks ≈ 11.5 exercises a week.",
          "If an exercise takes 20 minutes on average (my illustrative guess, not a measured figure), 11.5 exercises take about 11.5 × 20 = 230 minutes, close to four hours a week, before any reading.",
          "The lesson is not that you must do them all. It is that the book is built to be worked, and a sensible plan picks the exercises in the chapters you need."
        ),
      ],
    },
    {
      id: "free",
      heading: "Free courses and lecture notes",
      blocks: [
        p("You can go a long way without buying anything. These are the free or openly published resources I could check on their own pages. The last column quotes or summarises what each page says about access."),
        table(
          ["Resource", "By", "What it is", "Access, as stated on the page"],
          [
            ["Physics 219 / Computer Science 219, Quantum Computation", "John Preskill, Caltech", "Lecture notes on quantum information and computation: classical information and complexity, compression, noisy channels, entanglement and cryptography, quantum algorithms, error-correcting codes and fault tolerance, physical implementations.", "Chapters posted as PDFs on the course page. The page itself makes no statement about cost or licence. Lecture videos recorded in fall 2020 cover chapters 1 to 6."],
            ["Introduction to Quantum Information Science (Spring 2017, UT Austin)", "Scott Aaronson", "Undergraduate lecture notes: 29 lectures, also as one combined 184-page PDF, posted on Aaronson’s blog on August 26, 2018.", "“Free for personal or academic use, but not for modification or sale.”"],
            ["8.04 Quantum Physics I (Spring 2016)", "Prof. Barton Zwiebach, MIT OpenCourseWare", "The first course in MIT’s undergraduate quantum physics sequence: the experimental basis of quantum physics, wave mechanics, Schrödinger’s equation in one and three dimensions. Lecture videos, lecture notes, problem sets and exams.", "Creative Commons BY-NC-SA 4.0 licence. The page lists no prerequisites."],
            ["Basics of Quantum Information (IBM Quantum Learning)", "IBM", "First of four courses in the series “Understanding quantum information and computation”. Covers the maths of single and multiple systems, quantum circuits, and entanglement through teleportation, superdense coding and the CHSH game.", "The course page does not state a price. IBM’s documentation home page describes its learning offerings as “free”. The course page says a badge comes from an exam at IBM Training, issued through Credly."],
            ["IBM Quantum documentation and Qiskit tutorials", "IBM", "Guides, end-to-end tutorials, API references and a quickstart.", "The quickstart page claims you can “Build a quantum circuit in under two minutes - no sign-in or API key required.” That is IBM’s claim."],
          ],
          "From the course, blog and documentation pages themselves, opened 23 December 2026."
        ),
        h3("Preskill’s notes, chapter by chapter"),
        p("Preskill’s course page lists each chapter with its length and the date of its latest version. That is useful planning information, because the notes were written over almost thirty years and some chapters are much newer than others."),
        table(
          ["Chapter", "Title", "Pages", "Version date (as listed)"],
          [
            ["1", "Introduction and Overview", "30", "Fall 1997"],
            ["2", "Foundations I: States and Ensembles", "52", "July 2015"],
            ["3", "Foundations II: Measurement and Evolution", "66", "July 2015"],
            ["4", "Quantum Entanglement", "70", "2001, marked incomplete"],
            ["5", "Classical and Quantum Circuits", "54", "July 2015"],
            ["6", "Quantum Algorithms", "64", "November 2020"],
            ["7", "Quantum Error Correction", "86", "March 2026 (the page says its figures are not yet available)"],
            ["8", "Fault-tolerant quantum computation", "—", "No typeset version yet"],
            ["9", "Topological Quantum Computation", "68", "June 2004"],
            ["10", "Quantum Shannon Theory", "97", "June 2025"],
            ["Total", "Nine posted chapters", "587", ""],
          ],
          "From the Physics 219 course page, opened 23 December 2026. The total is my sum."
        ),
        p("The course page says a previous course on quantum mechanics would be useful, “though this may not be essential”, and that classical information theory, coding theory and complexity theory would help, with some rudimentary group theory used for quantum codes. Preskill’s notes are the most advanced item on this page. Aaronson’s notes are the gentler of the two free sets: the blog post says the only prerequisite is “some minimal previous exposure to linear algebra and algorithms”."),
        example(
          "Turning page counts into reading hours",
          "Add Preskill’s posted chapters: 30 + 52 + 66 + 70 + 54 + 64 + 86 + 68 + 97 = 587 pages. Chapters 1 to 6, the part the 2020 videos cover, are 30 + 52 + 66 + 70 + 54 + 64 = 336 pages.",
          "Aaronson’s combined PDF is 184 pages for 29 lectures, so 184 ÷ 29 ≈ 6.3 pages per lecture.",
          "Pick a reading speed. For dense notes with equations, I use 5 pages an hour as a slow, careful pace and 10 pages an hour as a fast one. These two rates are my illustration, not measured figures.",
          "At 5 pages an hour: Preskill’s 587 pages take 587 ÷ 5 ≈ 117 hours, Aaronson’s 184 pages take about 37 hours, and Nielsen and Chuang’s 702 pages take about 140 hours.",
          "At 10 pages an hour the figures halve: about 59, 18 and 70 hours.",
          "So Aaronson’s notes are a few weeks of evenings, while Preskill or Nielsen and Chuang cover to cover is a project of months."
        ),
        callout("A caution about the IBM badge", "IBM’s course page describes the badge exam at IBM Training and says Credly receives your name, email and the badge earned. It does not state a price for the exam, and the docs page’s word “free” is about learning offerings. Do not assume the course content and the badge exam have the same cost: check the IBM Training page before you register."),
      ],
    },
    {
      id: "cost",
      heading: "What the paid route costs, and what free covers",
      blocks: [
        p("Since the publisher pages show prices, it is worth doing the sum once. These are list prices in US dollars as shown on 23 December 2026 for the format named. They are not shop prices and not advice on what to buy."),
        example(
          "Adding up the four priced books",
          "Nielsen and Chuang hardback US$91.00, Mermin hardback US$79.00, Griffiths and Schroeter hardback US$80.00, Susskind and Friedman paperback US$21.99.",
          "Total: 91.00 + 79.00 + 80.00 + 21.99 = US$271.99.",
          "A programmer who buys only Mermin and the Susskind and Friedman paperback would pay 79.00 + 21.99 = US$100.99 at these list prices.",
          "Pages per dollar: 702 ÷ 91 ≈ 7.7 for Nielsen and Chuang and 233 ÷ 79 ≈ 2.9 for Mermin. Short books cost more per page, which says nothing about how much you learn per page."
        ),
        table(
          ["Topic", "Covered by a free resource on this page?", "Which one"],
          [
            ["Complex numbers, vectors, single qubits", "Yes", "Aaronson’s notes; IBM’s Basics of Quantum Information"],
            ["Circuits, teleportation, superdense coding", "Yes", "IBM’s course; Aaronson’s notes"],
            ["Quantum algorithms", "Yes", "Preskill chapter 6; Aaronson’s notes"],
            ["Error correction", "Yes", "Preskill chapter 7; the fourth course in IBM’s series, Foundations of Quantum Error Correction"],
            ["Fault tolerance in full", "Not yet in typeset form", "Preskill chapter 8 is listed without a typeset version"],
            ["Wave mechanics and Schrödinger’s equation", "Yes", "MIT OpenCourseWare 8.04"],
            ["A large bank of graded exercises with one consistent notation", "Partly", "8.04 has problem sets and exams; the 598 exercises of Nielsen and Chuang are the main reason people buy it"],
          ],
          "My mapping of topics to the free resources, from the topics their pages list."
        ),
        p("My conclusion from the table: the free material covers almost every topic, and the main thing money buys is one consistent book with a large exercise set. A library copy can fill that gap."),
      ],
    },
    {
      id: "readiness",
      heading: "A ten-minute readiness test",
      blocks: [
        p("Before you buy a book or start a course, test the maths it will assume. These are skills every resource above leans on. If you can do them, you are ready for the introductory material. If not, spend a week on “The Math of a Qubit” on this site first. I computed every answer with NumPy."),
        check(
          ["Multiply (1 + 2i)(3 − i).", "Expand: 3 − i + 6i − 2i². Since i² = −1, the last term is +2, so the total is 3 + 2 + 5i = 5 + 5i."],
          ["What is the size |3 + 4i|?", "√(3² + 4²) = √(9 + 16) = √25 = 5."],
          ["A qubit has amplitudes 3/5 and 4i/5. What are the two measurement probabilities?", "|3/5|² = 9/25 = 0.36 and |4i/5|² = 16/25 = 0.64. They add to 1, as they must."],
          ["Apply the Hadamard matrix H = (1/√2)[[1, 1], [1, −1]] to the state (1, 0).", "The first column of H is the answer: (1/√2, 1/√2), about (0.707, 0.707), an equal superposition."],
          ["Apply H twice to (1, 0). What do you get?", "(1, 0) again, because H times H is the identity matrix. This is the interference idea in miniature."],
          ["Apply the NOT matrix X = [[0, 1], [1, 0]] to (0.6, 0.8).", "It swaps the two entries: (0.8, 0.6)."],
          ["Compute the dot product (1, 2, 3) · (4, 5, 6).", "1×4 + 2×5 + 3×6 = 4 + 10 + 18 = 32."],
          ["Write the two-qubit state |0⟩ ⊗ |1⟩ as a four-entry vector.", "(0, 1, 0, 0): the single 1 sits in the position for 01, the second of 00, 01, 10, 11."],
          ["How many numbers describe an n-qubit state, for n = 10 and n = 20?", "2ⁿ amplitudes: 2¹⁰ = 1,024 and 2²⁰ = 1,048,576."],
        ),
        callout("How to read your result", "Getting seven or more right means you can start Mermin’s book, Aaronson’s notes or the IBM course comfortably. Fewer than that points to complex numbers and matrices as the first thing to practise. This test is mine, not part of any resource listed here, so treat it as a rough guide."),
      ],
    },
    {
      id: "readiness2",
      heading: "A second test: are you ready for the algorithm chapters?",
      blocks: [
        p("The first test checks the maths of a single qubit. Algorithm chapters assume a little more: two-qubit states, a few gate identities and the habit of tracking amplitudes. This second test is mine, and every answer was computed with NumPy. Try each question on paper before opening the answer."),
        check(
          ["Q1. Normalise the vector (1, 2i). What are the two measurement probabilities?", "Its length is √(1² + 2²) = √5 ≈ 2.236, so the normalised vector is about (0.4472, 0.8944i). The probabilities are 1/5 = 0.2 and 4/5 = 0.8, which add to 1."],
          ["Q2. Apply H to (1, i)/√2. What are the probabilities of the two outcomes?", "The result has amplitudes (1 + i)/2 and (1 − i)/2, that is (0.5 + 0.5i, 0.5 − 0.5i). Each has squared size 0.25 + 0.25 = 0.5, so the outcomes are 50/50."],
          ["Q3. Compute HXH, where X is the NOT matrix.", "HXH = Z = [[1, 0], [0, −1]]. Sandwiching a gate between two H gates swaps the roles of X and Z. Textbooks use this identity constantly."],
          ["Q4. Start from |00⟩, apply H to the first qubit and then a CNOT with the first qubit as control. Write the final vector.", "After H the state is (|00⟩ + |10⟩)/√2. The CNOT flips the second qubit only in the |10⟩ term, giving (|00⟩ + |11⟩)/√2, the vector (0.7071, 0, 0, 0.7071). This is a Bell state."],
          ["Q5. Apply X on the first qubit and Z on the second to |+⟩ ⊗ |1⟩. What do you get?", "X leaves |+⟩ unchanged, and Z turns |1⟩ into −|1⟩. The result is −|+⟩|1⟩ = −(|01⟩ + |11⟩)/√2, the vector (0, −0.7071, 0, −0.7071). The overall minus sign is a global phase and changes no probabilities."],
          ["Q6. Apply H to both qubits of |00⟩. What is the state?", "All four amplitudes are 1/2 = 0.5, so each outcome has probability 0.25. Two Hadamards create 2² = 4 equal amplitudes."],
          ["Q7. About how many bits are needed to count to 1,000? Why does this matter for quantum algorithms?", "log₂ 1000 ≈ 9.97, so 10 bits suffice, since 2¹⁰ = 1,024. Speed-ups are often stated in terms of n, the number of bits, so you need to be at ease with logarithms of large numbers."],
          ["Q8. Is e^(iπ/2) = i? What is the effect of multiplying a state by this number?", "Yes: e^(iπ/2) = cos(π/2) + i sin(π/2) = 0 + i. Multiplying the whole state by a size-one complex number is a global phase and changes no probability. Multiplying only one amplitude by it is a relative phase, which does change interference."],
        ),
        callout("How to read your result", "Six or more correct means you can begin the algorithm chapters of Mermin or Aaronson’s notes. Fewer than six suggests revisiting tensor products and the Hadamard identities first, using “Multi-Qubit Systems and Tensor Products” and Practice Set 1 on this site. As before, this is a rough guide I wrote, not an official test."),
      ],
    },
    {
      id: "plan",
      heading: "A sample twelve-week plan, and what it adds up to",
      blocks: [
        p("A plan helps because most people stall without one. This is an example for a computer-science learner studying five hours a week. It is my own suggestion, not taken from any of the sources, and you should stretch or shorten it to fit."),
        table(
          ["Weeks", "Focus", "Resource", "Goal at the end"],
          [
            ["1–2", "The big picture", "The explainer pages on this site", "Explain superposition, interference and measurement without jargon"],
            ["3–4", "Qubit maths", "“The Math of a Qubit” and the two tests above", "Score full marks and compute single-qubit probabilities by hand"],
            ["5–7", "A first text", "Mermin’s book or Aaronson’s notes (first lectures)", "Follow a circuit, and describe what Deutsch’s and Grover’s problems ask"],
            ["8–9", "Run code", "IBM’s Basics of Quantum Information and “Your First Qiskit Circuit”", "Build, run and explain a Bell-state circuit"],
            ["10–12", "Go deeper on one thread", "Nielsen and Chuang’s early chapters, or Preskill’s chapter 7 on error correction", "Read one chapter and do three exercises"],
          ],
          "A sample only. If a stage feels easy, move on; if it is hard, repeat it."
        ),
        table(
          ["Stage", "Weeks", "Hours at 5 per week", "Share of total"],
          [
            ["The big picture", "2", "10", "17%"],
            ["Qubit maths", "2", "10", "17%"],
            ["A first text", "3", "15", "25%"],
            ["Run code", "2", "10", "17%"],
            ["One deeper thread", "3", "15", "25%"],
            ["Total", "12", "60", "100%"],
          ],
          "My own planning arithmetic for the sample plan. Shares are rounded: 10 ÷ 60 ≈ 16.7%, shown as 17%."
        ),
        p("Compare the 60 hours with the reading estimates in the free-resources section. At the slow pace, Aaronson’s 184 pages alone take about 37 hours, more than half the plan. That is why the plan says “first lectures” and not “all of it”. Sixty hours is enough to understand the main ideas and to run small circuits; it is not enough for research. If you have 2 hours a week, the same plan takes 60 ÷ 2 = 30 weeks. Fix the weekly hours first and let the end date move."),
      ],
    },
    {
      id: "notation",
      heading: "A notation translation table",
      blocks: [
        p("A hidden obstacle when moving between books, courses and software is notation. The same object can have three names. The table lists differences that often cause confusion. I checked each Qiskit entry by running Qiskit 2.6.3 on 23 December 2026: the method names exist on QuantumCircuit, an X gate on qubit 0 of three qubits gives the result string 001, the RY matrix equals e^(−iθY/2), and the RZ matrix equals the phase gate times e^(−iθ/2)."),
        table(
          ["Idea", "Textbook style", "Qiskit style", "What to watch"],
          [
            ["Bit order in a result", "Often |q₀ q₁ q₂⟩, qubit 0 on the left", "“q₂ q₁ q₀”, qubit 0 on the right", "X on qubit 0 of three prints as 001, not 100"],
            ["NOT gate", "X or σₓ", "x", "Same matrix, different names"],
            ["Controlled-NOT", "CNOT", "cx(control, target)", "Control comes first in the arguments"],
            ["Y rotation", "R_y(θ) = e^(−iθY/2)", "ry(θ)", "θ is the full turn on the Bloch sphere; the matrix contains θ/2"],
            ["Measurement outcome", "Probability |amplitude|²", "Counts out of shots", "Divide counts by shots to estimate a probability"],
            ["Phase gates", "S, T, R_z(θ), P(θ)", "s, t, rz, p", "R_z(θ) and P(θ) differ only by the global phase e^(−iθ/2)"],
          ],
          "Qiskit entries checked by running Qiskit 2.6.3. Textbook conventions vary from book to book; check the notation section of the book you use."
        ),
        p("Keep this table next to the book you are reading. When a result in software disagrees with a result in the text, check the notation before assuming either is wrong. A reversed bit order is the first thing to rule out."),
        math(
          [
            "from qiskit import QuantumCircuit",
            "from qiskit_aer import AerSimulator",
            "qc = QuantumCircuit(2)",
            "qc.h(0)",
            "qc.cx(0, 1)",
            "qc.measure_all()",
            "counts = AerSimulator(seed_simulator=7).run(qc, shots=1000).result().get_counts()",
            "print(counts)",
            "# output: {'11': 511, '00': 489}",
          ],
          "Run on 23 December 2026 with Python 3, Qiskit 2.6.3 and Qiskit Aer 0.18.4 (a local simulator, no account needed). The Bell state from Q4 above gives only 00 and 11, each close to half of 1,000 shots; the exact split depends on the random seed."
        ),
      ],
    },
    {
      id: "study-example",
      heading: "A worked example of studying one page",
      blocks: [
        p("To show what active reading looks like, here is how I would study the shortest famous quantum algorithm, Deutsch’s, from any of the listed books. The algorithm decides whether a one-bit function f is constant (f(0) = f(1)) or balanced (f(0) ≠ f(1)) using a single query. The steps are my own working, checked in NumPy."),
        h3("Step 1: write the claim before reading the proof"),
        p("Claim: one query to f is enough to tell constant from balanced. Classically you need two queries, because one value alone says nothing about the other. Write that sentence in your notebook. If the book’s proof ends without matching it, you have missed something."),
        h3("Step 2: write the starting state and the first gates"),
        p("Start with two qubits in |0⟩|1⟩ and apply H to both. The state becomes |+⟩|−⟩ = (|0⟩ + |1⟩)(|0⟩ − |1⟩)/2, with amplitudes (0.5, −0.5, 0.5, −0.5). Check that the squared amplitudes add to 1: four terms of size 1/2 give 4 × 1/4 = 1."),
        h3("Step 3: apply the oracle and track the phase"),
        p("The oracle sends |x⟩|y⟩ to |x⟩|y ⊕ f(x)⟩, where ⊕ means addition that wraps round (1 ⊕ 1 = 0). With the second qubit in |−⟩, this puts a sign (−1)^f(x) on the first qubit: the state becomes [(−1)^f(0)|0⟩ + (−1)^f(1)|1⟩]/√2, times |−⟩. This is phase kickback, the heart of the algorithm. Test it on f(x) = x: the signs are +1 for |0⟩ and −1 for |1⟩, so the first qubit is |−⟩."),
        h3("Step 4: apply H to the first qubit and read"),
        p("For a constant function the signs are equal, the first qubit is |+⟩ up to an overall sign, and H maps it to |0⟩. For a balanced function the signs differ, the first qubit is |−⟩ up to sign, and H maps it to |1⟩. In NumPy, the probability of reading 0 came out as exactly 1 for both constant functions and exactly 0 for both balanced ones."),
        h3("Step 5: test it yourself"),
        p("Choose each of the four possible functions and compute the result by hand. Then compare with the circuits in “The Deutsch-Jozsa Algorithm” on this site. If your hand result and the widget disagree, find the first step where they differ. This is slower than reading the proof, but it is what makes the proof yours."),
        callout("The general pattern", "Claim, setup, one gate at a time, test on a small case. The same steps work for Grover, phase estimation and error-correction chapters."),
      ],
    },
    {
      id: "pairing",
      heading: "Pairing reading with practice, and taking notes",
      blocks: [
        p("A book gives depth, and an interactive lesson gives fast feedback. Here is one way to combine them. The titles are lessons on this site, and the pairing is my suggestion, not a statement about the books."),
        table(
          ["When you are reading about…", "Use this lesson", "Then do"],
          [
            ["Qubits, amplitudes and measurement", "The Math of a Qubit", "Practice Set 1"],
            ["Several qubits and entanglement", "Multi-Qubit Systems and Tensor Products", "Practice Set 1"],
            ["Circuits and gate identities", "Reading a Quantum Circuit Diagram", "The circuit widgets in that lesson"],
            ["Deutsch, Grover and the algorithm chapters", "The Deutsch-Jozsa Algorithm; Grover’s Algorithm", "Practice Set 2"],
            ["Phase estimation and the Fourier transform", "Quantum Phase Estimation", "Practice Set 2"],
            ["Noise and error correction", "Quantum Error Correction", "Practice Set 3"],
            ["Mixed states", "Density Matrices & Mixed States", "Practice Set 3"],
          ],
          "A suggested pairing of reading topics with lessons and practice on this site."
        ),
        h3("A four-column note for each idea"),
        ul(
          "Name: the term as the book writes it, and any other name you have seen (for example, “controlled-NOT” and “cx”).",
          "One-line meaning: what it does, in your words, without symbols if you can.",
          "A computed example: one small case with real numbers, such as H applied to |1⟩ gives (|0⟩ − |1⟩)/√2, about (0.707, −0.707).",
          "A warning: the mistake people commonly make with it, such as reversed bit order."
        ),
        p("Reread the one-line meanings each week with the examples covered. Any entry whose example you cannot rebuild goes onto next week’s list."),
        h3("Common mistakes in self-study"),
        ol(
          "Buying several books and finishing none. One book read with exercises beats three browsed.",
          "Skipping the mathematics. Without complex numbers and matrices, the gate chapters become memorisation.",
          "Reading passively. If you cannot reproduce a derivation from a blank page, you have not yet learned it.",
          "Ignoring bit order and notation until a result comes out reversed.",
          "Running code without predicting the answer. Predicting first, as the widgets on this site ask, is where the learning happens.",
          "Chasing news instead of foundations. Hardware figures in a book are a snapshot of its publication year, while the maths in it does not expire.",
        ),
        p("A rule of thumb of mine: after each chapter, run one circuit that uses its main idea. After the Hadamard chapter, run a coin flip. After entanglement, build the Bell pair in the listing above. After Grover, search four items. Each takes minutes, and together they turn a book into a skill."),
      ],
    },
    {
      id: "path",
      heading: "A reading order that works",
      blocks: [
        p("This is my suggested order, built from the stated audiences and prerequisites above. It is a judgement, not a rule, and you can skip stages you already know."),
        ol(
          "Stage 1, the big picture. Read the plain-English explainers on this site, starting with “Quantum Computing Explained Simply” and “How a Quantum Computer Works”.",
          "Stage 2, the maths of a single qubit. Do “The Math of a Qubit” and “Superposition” here, checking every worked number by hand, then the two tests above.",
          "Stage 3, your first real text. A programmer or computer scientist can read Mermin’s book or Aaronson’s notes. A physics student can start Griffiths and Schroeter or MIT OpenCourseWare 8.04 in parallel.",
          "Stage 4, run something. Do IBM’s Basics of Quantum Information or the Qiskit tutorials, and “Your First Qiskit Circuit” here. Writing and running circuits teaches faster than reading alone.",
          "Stage 5, the reference. Use Nielsen and Chuang alongside a course, one chapter at a time, using the chapter table above to pick your next chapter.",
          "Stage 6, the frontier. Read Preskill’s chapter 7 on error correction and the later courses in IBM’s series, then the primary papers cited on this site’s hardware pages."
        ),
        p("The test of progress is not time but ability: after stage 2 you should be able to compute the outcome probabilities of a single-qubit circuit by hand, and after stage 4 you should be able to run a small circuit and explain its counts."),
      ],
    },
    {
      id: "judge",
      heading: "How to judge any quantum book or course",
      blocks: [
        ul(
          "Check the date. Mermin’s book is listed as 2007 and Nielsen and Chuang’s anniversary edition as 2011. In my judgement their maths and algorithms remain sound, but no book of that age can describe current machines.",
          "Check the stated audience. “Computer scientists who know nothing about quantum theory” and “beginning graduate students and researchers in physics” are very different promises.",
          "Look for exercises. Nielsen and Chuang lists 598; Griffiths and Schroeter promise a variety of problems; Susskind and Friedman put exercises in every chapter; 8.04 has problem sets and exams.",
          "Check the version of free notes. Preskill’s page dates each chapter, from 1997 to 2026, so you can see which parts are recent.",
          "Check the terms. Aaronson’s notes are free for personal or academic use but not for modification or sale; 8.04 is under CC BY-NC-SA 4.0. Those are different permissions.",
          "Be wary of hype. Anything promising instant riches, guaranteed jobs or a quick secret is not a learning resource. The lesson “Common Quantum Myths, One by One” shows how to test such claims.",
        ),
        callout("What a book cannot do", "Reading about quantum computing does not teach you to do it. Work the exercises, redo the derivations on paper, and run code. The practice problems at the end of each lesson here are meant for that."),
        p("This is not a complete list. I left out resources whose own pages I could not open and check, including some well-known courses, video series and textbooks. Their absence is not a judgement on them, and I have not compared teaching quality, because I have not worked through every course myself."),
      ],
    },
    {
      id: "faq",
      heading: "Questions people ask",
      blocks: [
        h3("Do I need a physics degree to learn quantum computing?"),
        p("No. Cambridge’s page says Mermin’s book does not assume any background in physics, and Aaronson’s post asks only for minimal exposure to linear algebra and algorithms. Physics helps with understanding where qubits come from, but the circuit model is largely linear algebra. The lesson “Can You Learn Quantum Computing Without Physics?” goes through the exact maths."),
        h3("Which single book should I buy?"),
        p("That depends on your background, so I do not pick one for everybody. On stated audience, a computer scientist may find Mermin the best fit, a physics student Griffiths and Schroeter, and someone aiming at research Nielsen and Chuang."),
        h3("Is Nielsen and Chuang too hard for a beginner?"),
        p("The publisher says it will interest beginning graduate students and researchers, and also that it has enough background to be read without prior quantum mechanics. In my judgement it is demanding as a first book, and many people use it as a reference after an easier introduction."),
        h3("Can I learn from free material alone?"),
        p("Largely, yes. Preskill’s and Aaronson’s notes, MIT OpenCourseWare 8.04 and IBM’s courses together cover quantum information, algorithms, error correction and introductory quantum mechanics. The cost section above shows what a textbook adds: mainly one large, consistent exercise set."),
        h3("Do I need a quantum computer to practise?"),
        p("No. Small circuits can be simulated on an ordinary computer: the Bell-state listing above ran on an ordinary computer with a local simulator, and IBM’s quickstart claims no sign-in or API key is needed to build a first circuit."),
      ],
    },
    {
      id: "problems",
      heading: "Check yourself",
      blocks: [
        check(
          ["According to Cambridge’s page, who is Mermin’s book written for?", "Primarily computer scientists who know nothing about quantum theory; the page says it does not assume any background in physics."],
          ["Which listed book does its publisher say will interest beginning graduate students and researchers in physics, and how many exercises does its page list?", "Nielsen and Chuang’s Quantum Computation and Quantum Information, 10th Anniversary Edition. Its page lists 598 exercises."],
          ["Nielsen and Chuang has 598 exercises in 702 pages. About how many exercises per page is that, and per week over a year?", "598 ÷ 702 ≈ 0.85 per page, and 598 ÷ 52 ≈ 11.5 per week."],
          ["Add the page counts of Preskill’s nine posted chapters (30, 52, 66, 70, 54, 64, 86, 68, 97).", "30 + 52 = 82; + 66 = 148; + 70 = 218; + 54 = 272; + 64 = 336; + 86 = 422; + 68 = 490; + 97 = 587 pages."],
          ["At 5 pages an hour, how long would Aaronson’s 184-page combined notes take? At 2 hours a week, how many weeks is that?", "184 ÷ 5 = 36.8 hours. 36.8 ÷ 2 = 18.4, so about 18 to 19 weeks."],
          ["What do the four priced books total at the list prices shown (US$91.00, US$79.00, US$80.00, US$21.99)?", "91.00 + 79.00 + 80.00 + 21.99 = US$271.99."],
          ["What does the IBM course page recommend as background?", "Familiarity with basic linear algebra and complex numbers, and elementary notions of sets and functions."],
          ["Which free resource is under a Creative Commons BY-NC-SA 4.0 licence, and what are the terms on Aaronson’s notes?", "MIT OpenCourseWare 8.04 Quantum Physics I (Spring 2016). Aaronson’s notes are free for personal or academic use, but not for modification or sale."],
          ["In Qiskit, you apply X to qubit 0 of a three-qubit circuit. What result string do you see, and why might a textbook write it differently?", "Qiskit prints 001, because it puts qubit 0 on the right. A book that writes qubit 0 on the left would write the same state as 100."],
          ["A friend says one course will make you a quantum expert in a week. What should you check?", "The stated audience, the date, whether it has exercises, and whether the claim has a source. No resource on this page promises anything like that, and the reading-time arithmetic above shows why."],
        ),
      ],
    },
  ],
  refs: [
    { title: "Quantum Computation and Quantum Information, 10th Anniversary Edition", url: "https://www.cambridge.org/9781107002173", publisher: "Cambridge University Press", note: "Opened 23 December 2026. Product page: authors Nielsen and Chuang, January 2011, 702 pages, ISBN 9781107002173, hardback and eBook each listed at US$91.00, the “most cited” line, the stated audience (beginning graduate students and researchers in physics), the background-material statement, the 598 exercises in the product details, and the chapter list in three parts." },
    { title: "Quantum Computer Science: An Introduction", url: "https://www.cambridge.org/9780521876582", publisher: "Cambridge University Press", note: "Opened 23 December 2026. Product page: N. David Mermin, August 2007, 233 pages, ISBN 9780521876582, hardback listed at US$79.00 and £58.00, the stated audience (computer scientists who know nothing about quantum theory), no physics background assumed, and the topics (speed-up examples, Shor, Grover, error correction)." },
    { title: "Quantum Computing since Democritus, Preface", url: "https://www.cambridge.org/core/books/quantum-computing-since-democritus/preface/6F740D0CF279AE2E3462CF316002FB47", publisher: "Cambridge University Press (Cambridge Core)", note: "Opened 23 December 2026. Preface page: author Scott Aaronson, print year 2013, online 5 April 2013, the summary’s list of topics and its line that the title fails to explain what the book is about. No page total or price on this page." },
    { title: "Introduction to Quantum Mechanics, 3rd edition", url: "https://www.cambridge.org/9781107189638", publisher: "Cambridge University Press", note: "Opened 23 December 2026. Product page: Griffiths and Schroeter, August 2018, 508 pages, ISBN 9781107189638, hardback and eBook each listed at US$80.00, the edition’s additions (symmetry chapter, new problems, more numerical problems for a computer, solid-state applications), and the chapter list including Appendix A on linear algebra." },
    { title: "Quantum Mechanics: The Theoretical Minimum", url: "https://www.hachettebookgroup.com/titles/leonard-susskind/quantum-mechanics/9780465062904/", publisher: "Basic Books, Hachette Book Group", note: "Opened 23 December 2026. Product page: Susskind and Friedman, 384 pages, ISBN 9780465062904, trade paperback US$21.99 and eBook US$14.99, on-sale date May 12, 2015 on a page still marked preorder, the description (tool kit for amateur scientists, follow-up to The Theoretical Minimum, exercises in each chapter)." },
    { title: "Physics 219 / Computer Science 219 Quantum Computation", url: "https://preskill.caltech.edu/ph219/", publisher: "John Preskill, Caltech", note: "Opened 23 December 2026. Course page: list of lecture-note chapters with page counts and version dates, chapter 8 without a typeset version, chapter 7 figures not yet available, prerequisites statement, course topics, and fall 2020 lecture videos covering chapters 1–6. The page states no cost or licence." },
    { title: "Lecture notes! Intro to Quantum Information Science", url: "https://scottaaronson.blog/?p=3943", publisher: "Scott Aaronson, Shtetl-Optimized", note: "Opened 23 December 2026. Blog post of August 26, 2018: Spring 2017 UT Austin course, 29 lectures, combined 184-page PDF, the prerequisite sentence, and the terms (free for personal or academic use, not for modification or sale)." },
    { title: "8.04 Quantum Physics I, Spring 2016", url: "https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2016", publisher: "MIT OpenCourseWare", note: "Opened 23 December 2026. Course page: instructor Barton Zwiebach, undergraduate level, the description (first course in the sequence; experimental basis, wave mechanics, Schrödinger’s equation in one and three dimensions), resource types (lecture videos, notes, problem sets, exams), CC BY-NC-SA 4.0 licence, no prerequisites listed." },
    { title: "Basics of quantum information", url: "https://quantum.cloud.ibm.com/learning/courses/basics-of-quantum-information", publisher: "IBM Quantum Learning", note: "Opened 23 December 2026. Course page: membership of the four-course series “Understanding quantum information and computation”, the topics (single and multiple systems, circuits, teleportation, superdense coding, CHSH game), the recommended background, and the badge exam at IBM Training via Credly. No price or duration stated." },
    { title: "IBM Quantum documentation", url: "https://quantum.cloud.ibm.com/docs", publisher: "IBM", note: "Opened 23 December 2026. Documentation home page: sections (quickstart, tutorials, learning, API references), the quickstart claim of a circuit in under two minutes with no sign-in or API key, and the description of its learning offerings as free." },
  ],
};
