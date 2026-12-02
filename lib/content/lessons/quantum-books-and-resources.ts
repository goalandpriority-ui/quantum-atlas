import type { Lesson } from "../lessonTypes";
import { p, h3, ul, ol, math, example, callout, diagram, table, check } from "../lessonBuild";

export const booksLesson: Lesson = {
  slug: "quantum-books-and-resources",
  level: 9,
  levelTitle: "Plain-English Explainers",
  title: "Best Books and Free Resources for Learning Quantum Computing",
  seoTitle: "Best Books and Free Resources for Learning Quantum Computing: A Reading Path from Beginner to Graduate Level",
  description:
    "A checked guide to the books, lecture notes and courses people use to learn quantum mechanics and quantum computing: what each one covers, who it is for, what you need first, and a reading order for beginners, programmers and physics students.",
  intro: [
    "Most lists of quantum computing books are just titles. This page tries to be more useful: for each resource it says what it covers, who it is written for, what you need to know before opening it, and where it sits on a path from a first look to graduate-level material.",
    "I opened the publisher or course page for every item below, and I only state facts those pages state. I have not read all these books cover to cover, so where I describe how hard something is, that is a judgement from the stated audience and prerequisites, and I say so. There are no affiliate links on this page.",
    "Prices change and some pages do not state whether material is free, so check before you buy or sign up. Where a page said a resource is openly available, I say that.",
  ],
  youWillLearn: [
    "Which resources suit a complete beginner, a programmer, and a physics or maths student.",
    "What each book or course covers, with its publisher’s own description.",
    "A step-by-step reading order, with the lessons on this site that prepare you for each stage.",
    "How to judge whether a quantum book or course is right for your background.",
    "Which resources are stated to be freely available.",
  ],
  prerequisites: [],
  next: [
    { slug: "quantum-computing-explained-simply", title: "Quantum Computing Explained Simply" },
    { slug: "the-math-of-a-qubit", title: "The Math of a Qubit" },
    { slug: "your-first-qiskit-circuit", title: "Your First Qiskit Circuit" },
  ],
  checkedOn: "December 2, 2026",
  refsNote:
    "Every publisher, university and course page listed in the references was opened on the checked date, and the descriptions, authors, dates, page counts and ISBNs come from those pages. Difficulty ratings and the reading order are my own judgement. I have not read every book in full. Prices and availability change, so confirm them at the source.",
  sections: [
    {
      id: "how-to-choose",
      heading: "First, decide which kind of learner you are",
      blocks: [
        p("The most common mistake is to start with the famous graduate textbook and give up in chapter two. Quantum computing sits between physics, mathematics and computer science, and no single book suits everyone. Pick the row that fits you."),
        table(
          ["If you are…", "You probably have", "Start with"],
          [
            ["Curious, no maths beyond school", "Arithmetic, a little algebra", "The plain-English explainers on this site, then a popular-level book, then the maths lessons"],
            ["A programmer or computer scientist", "Code, some linear algebra, algorithms", "Mermin’s book or Aaronson’s lecture notes, then the IBM Quantum Learning course and Qiskit"],
            ["A physics or engineering student", "Calculus, some mechanics", "A quantum mechanics textbook such as Griffiths, or MIT OCW 8.04, then Nielsen and Chuang"],
            ["Self-taught with time to spare", "Motivation", "The Theoretical Minimum quantum mechanics volume, then the notes below"],
          ],
          "A starting point only. You can mix: many people read a physics text for the ideas and a computer-science text for the algorithms."
        ),
        callout("The maths you actually need", "For quantum computing, the essential maths is complex numbers, vectors and matrices. Calculus matters more for quantum mechanics as physics (wave functions, Schrödinger’s equation) than for the circuit model. This site’s “The Math of a Qubit” lesson covers the first set."),
      ],
    },
    {
      id: "books",
      heading: "Books",
      blocks: [
        p("Four books cover most of what learners ask about. The figures below are from the publishers’ pages."),
        table(
          ["Book", "Author(s)", "Published", "Pages", "What the publisher says"],
          [
            ["Quantum Computation and Quantum Information (10th Anniversary Edition)", "Michael A. Nielsen and Isaac L. Chuang", "January 2011", "702", "Covers the basics of quantum mechanics and computer science, quantum circuits and algorithms, physical implementations, error correction and information theory. Hundreds of exercises. Aimed at beginning graduate students and researchers."],
            ["Quantum Computer Science: An Introduction", "N. David Mermin", "September 2007", "233", "A concise introduction covering quantum theory from a computer-science view, speed-up examples, Shor’s and Grover’s algorithms and error correction. Written for computer scientists with no knowledge of quantum theory, without assuming a physics background."],
            ["Quantum Computing since Democritus", "Scott Aaronson", "2013", "Not stated on the page I opened", "The preface describes a wide-ranging book: quantum computing, Gödel and Turing, P versus NP, interpretations of quantum mechanics, artificial intelligence, Newcomb’s Paradox and black-hole information loss."],
            ["Introduction to Quantum Mechanics (3rd edition)", "David J. Griffiths and Darrell F. Schroeter", "August 2018", "508", "A textbook on the foundations of quantum mechanics with many problems. The third edition adds a chapter on symmetries, more computer-based numerical problems and solid-state applications."],
            ["Quantum Mechanics: The Theoretical Minimum", "Leonard Susskind and Art Friedman", "Listed as May 12, 2015 on the publisher’s page (a preorder listing)", "384", "An accessible introduction to the maths and science of quantum mechanics: states, uncertainty, time dependence, entanglement. Exercises in each chapter. Follows the authors’ earlier book on classical mechanics."],
          ],
          "From the Cambridge University Press and Hachette Book Group pages. The Theoretical Minimum date comes from a page that marks it as a preorder, so check the current edition."
        ),
        h3("Nielsen and Chuang: the standard reference"),
        p("Cambridge’s page calls it “one of the most cited books in physics of all time”. It is the reference most courses assume you can look things up in. At 702 pages, written for beginning graduate students, it is not a gentle first read. A fair plan is to arrive at it after one of the lighter options below, and to use it chapter by chapter alongside a course."),
        h3("Mermin: the shortest route for a computer scientist"),
        p("Mermin’s book is 233 pages and is stated to need no physics background. That makes it the quickest serious route for someone who thinks in algorithms. It covers Shor’s and Grover’s algorithms and error correction, the same topics the site’s algorithm lessons introduce."),
        h3("Aaronson: ideas rather than a textbook"),
        p("Quantum Computing since Democritus is about the ideas around the subject, including complexity and the limits of computation. The publisher’s own preface says its title does not explain what the book is about. Treat it as a second book that deepens your sense of what quantum computers can and cannot do, not a first course."),
        h3("Griffiths and Susskind: the physics side"),
        p("If you want to understand the physics itself, a quantum mechanics text helps. Griffiths is a standard undergraduate textbook with a large problem set. Susskind and Friedman’s volume is written for self-learners, with exercises in each chapter, and builds on the authors’ earlier classical mechanics book. I did not find a stated prerequisites list on either page, so read a sample chapter to judge your readiness."),
        callout("Which edition?", "Several of these have had later editions or reprints. The details above are for the editions on the pages I opened. Check the current edition and its errata before buying."),
      ],
    },
    {
      id: "readiness",
      heading: "A ten-minute readiness test",
      blocks: [
        p("Before you buy a book or start a course, test the maths it will assume. These are the skills every resource above leans on. If you can do them, you are ready for the introductory material. If not, spend a week on “The Math of a Qubit” on this site first. I computed every answer with numpy."),
        check(
          ["Multiply (1 + 2i)(3 − i).", "3 − i + 6i − 2i² = 3 + 5i + 2 = 5 + 5i."],
          ["What is the size |3 + 4i|?", "√(9 + 16) = 5."],
          ["A qubit has amplitudes 3/5 and 4i/5. What are the two measurement probabilities?", "|3/5|² = 0.36 and |4i/5|² = 0.64. They add to 1, as they must."],
          ["Apply the Hadamard matrix H = (1/√2)[[1, 1], [1, −1]] to the state (1, 0).", "The result is (1/√2, 1/√2), about (0.707, 0.707): an equal superposition."],
          ["Apply H twice to (1, 0). What do you get?", "(1, 0) again, because H times H is the identity matrix. This is the interference idea in miniature."],
          ["Apply the NOT matrix X = [[0, 1], [1, 0]] to (0.6, 0.8).", "It swaps the two entries: (0.8, 0.6)."],
          ["Compute the dot product (1, 2, 3) · (4, 5, 6).", "4 + 10 + 18 = 32."],
          ["Write the two-qubit state |0⟩ ⊗ |1⟩ as a four-entry vector.", "(0, 1, 0, 0): the single 1 sits in the position for 01."],
          ["How many numbers describe an n-qubit state, for n = 10 and n = 20?", "2ⁿ amplitudes: 1,024 and 1,048,576."],
        ),
        callout("How to read your result", "Getting seven or more right means you can start Mermin’s book, Aaronson’s notes or the IBM course comfortably. Fewer than that points to linear algebra and complex numbers as the first thing to practise. This test is mine, not part of any resource listed here, so treat it as a rough guide."),
      ],
    },
    {
      id: "plan",
      heading: "A sample twelve-week plan",
      blocks: [
        p("A plan helps because most people stall without one. This is an example for a computer-science learner studying a few hours a week. It is my own suggestion, not taken from any of the sources, and you should stretch or shorten it to fit."),
        table(
          ["Weeks", "Focus", "Resource", "Goal at the end"],
          [
            ["1–2", "The big picture", "The explainer pages on this site", "Explain superposition, interference and measurement without jargon"],
            ["3–4", "Qubit maths", "“The Math of a Qubit” and the readiness test above", "Score 9 out of 9 and compute single-qubit probabilities by hand"],
            ["5–7", "A first text", "Mermin’s book or Aaronson’s lecture notes (first lectures)", "Follow a circuit, and describe what Deutsch’s and Grover’s problems ask"],
            ["8–9", "Run code", "IBM Quantum Learning course and “Your First Qiskit Circuit”", "Build, run and explain a Bell-state circuit"],
            ["10–12", "Go deeper on one thread", "Nielsen and Chuang’s early chapters, or Preskill’s notes on error correction", "Read one chapter and do three exercises"],
          ],
          "A sample only. If a stage feels easy, move on; if it is hard, repeat it."
        ),
        h3("How to read a hard textbook"),
        ul(
          "Do not read it like a novel. Read a section, close the book, and write down what it claimed.",
          "Work the exercises. If you cannot do a worked example from memory, you have not learned it yet.",
          "Keep a notebook of symbols. Notation differs between books (kets, vectors, and different gate names), and a table of what each symbol means saves hours.",
          "Skip ahead when stuck, then return. Later chapters often explain why the earlier ones mattered.",
          "Pair a book with code. Reproducing a worked example in a simulator catches misunderstandings fast."
        ),
      ],
    },
    {
      id: "free",
      heading: "Free courses and lecture notes",
      blocks: [
        p("You can go a long way without buying anything. These are the free or openly published resources I could check."),
        table(
          ["Resource", "By", "What it is", "Availability (as stated on the page)"],
          [
            ["Physics 219 / CS 219, Quantum Computation", "John Preskill, Caltech", "Lecture notes on the theory of quantum information and computation. Topics: classical information theory, compression, noisy channels, entanglement, cryptography, complexity, algorithms, error-correcting codes, fault tolerance and implementations. Chapters 1–7, 9 and 10 are PDFs; chapter 8 has no typeset version yet.", "Notes listed as PDFs on the course page. Lecture videos from fall 2020 cover chapters 1–6."],
            ["Introduction to Quantum Information Science", "Scott Aaronson, UT Austin (Spring 2017 course)", "Undergraduate lecture notes: 29 lectures, a combined 184-page PDF. Needs minimal prior linear algebra and algorithms.", "Free PDFs for personal or academic use, not for modification or sale."],
            ["8.04 Quantum Physics I (Spring 2016)", "Prof. Barton Zwiebach, MIT OpenCourseWare", "Undergraduate physics: the experimental basis of quantum physics, wave mechanics, Schrödinger’s equation. Video lectures, notes, problem sets and exams.", "Creative Commons BY-NC-SA 4.0 licence. The page lists no prerequisites."],
            ["Basics of Quantum Information (IBM Quantum Learning)", "IBM", "First course in the series “Understanding quantum information and computation”. Covers the maths of single and multiple systems, quantum circuits, teleportation, superdense coding and the CHSH game. Recommends basic linear algebra, complex numbers, and elementary sets and functions.", "The page I opened did not say whether the course is free. It mentions an exam through IBM Training that leads to a digital badge."],
            ["IBM Quantum documentation and Qiskit tutorials", "IBM", "How-to guides, end-to-end tutorials and API references for Qiskit. A quickstart claims you can build a circuit in under two minutes with no sign-in or API key.", "The page does not state price; the quickstart statement is the company’s."],
          ],
          "From the course and documentation pages themselves. “Not stated” means the page I opened did not say."
        ),
        p("Preskill’s notes are the most advanced item here. The course page says a prior quantum mechanics course is useful but may not be essential, and that classical information, coding and complexity are reviewed. Aaronson’s notes are the gentler of the two, aimed at a mostly computer-science undergraduate class."),
        callout("An important caution about the IBM course", "IBM’s course page lists a digital badge exam run through IBM Training. I did not verify how that exam is priced or delivered, so do not assume the course content and the badge have the same cost."),
      ],
    },
    {
      id: "path",
      heading: "A reading order that works",
      blocks: [
        p("This is my suggested order, built from the stated audiences and prerequisites above. It is a judgement, not a rule, and you can skip stages you already know."),
        ol(
          "Stage 1, the big picture. Read the plain-English explainers on this site, starting with “Quantum Computing Explained Simply” and “How a Quantum Computer Works”.",
          "Stage 2, the maths of a single qubit. Do “The Math of a Qubit” and “Superposition” here, checking every worked number by hand.",
          "Stage 3, your first real text. A programmer or computer scientist can read Mermin’s book or Aaronson’s lecture notes. A physics student can start Griffiths or MIT OCW 8.04 in parallel.",
          "Stage 4, run something. Do the IBM Quantum Learning course or Qiskit tutorials and “Your First Qiskit Circuit” here. Writing and running circuits teaches faster than reading.",
          "Stage 5, the reference. Use Nielsen and Chuang alongside a course, one chapter at a time.",
          "Stage 6, the frontier. Read Preskill’s notes on error correction and fault tolerance, and the primary papers cited on this site’s hardware and cost pages."
        ),
        h3("How long does it take?"),
        p("No source I opened gives a time to learn this, and it depends on your background, so I will not invent one. A better test is progress: after stage 2 you should be able to compute the outcome probabilities for a single-qubit circuit by hand, and after stage 4 you should be able to run a small circuit and explain the result."),
      ],
    },
    {
      id: "judge",
      heading: "How to judge any quantum book or course",
      blocks: [
        ul(
          "Check the date. The hardware part of the field changes fast. A 2007 or 2011 book is still sound on the maths and algorithms, but it cannot describe today’s machines.",
          "Check the stated audience. “Beginning graduate students” and “computer scientists with no knowledge of quantum theory” are very different promises.",
          "Look for exercises. Books and notes with problems (Nielsen and Chuang, Griffiths, Susskind and Friedman) let you test yourself.",
          "Be wary of hype. Anything promising instant riches, guaranteed jobs or a quick ‘secret’ to quantum computing is not a learning resource. The cost and stocks pages on this site show how to check claims against numbers.",
          "Prefer primary or official sources for facts about companies and machines, and use books for ideas.",
          "Try a free sample first. A first chapter or lecture shows quickly whether the style suits you."
        ),
        callout("What a book cannot do", "Reading about quantum computing does not teach you to do it. Work the exercises, redo the derivations on paper, and run code. The practice problems at the end of each lesson here are meant for that."),
      ],
    },
    {
      id: "gaps",
      heading: "What this list leaves out",
      blocks: [
        p("This is not a complete list. I left out resources I could not open and check, including some well-known courses, video series and textbooks. Their absence is not a judgement on them. I also did not review programming-language guides other than the IBM documentation page, and I have not compared teaching quality, because I have not worked through these courses myself."),
      ],
    },
    {
      id: "faq",
      heading: "Questions people ask",
      blocks: [
        h3("Do I need a physics degree to learn quantum computing?"),
        p("No. Mermin’s book is stated to need no physics background, and Aaronson’s notes ask only for minimal linear algebra and algorithms. Physics helps with understanding where qubits come from, but the circuit model is largely linear algebra."),
        h3("Which single book should I buy?"),
        p("That depends on your background, so I do not pick one for everybody. A computer scientist may find Mermin the best fit on stated audience, a physics student Griffiths, and someone aiming at research Nielsen and Chuang."),
        h3("Is Nielsen and Chuang too hard for a beginner?"),
        p("The publisher aims it at beginning graduate students and researchers, so it is demanding as a first book. Many people use it as a reference after an easier introduction."),
        h3("Can I learn from free material alone?"),
        p("Preskill’s and Aaronson’s notes and MIT OCW 8.04 are openly published, and together they cover quantum information and introductory quantum mechanics. You may still want a textbook for the exercises."),
        h3("Do I need a quantum computer to practise?"),
        p("No. Circuits can be simulated on an ordinary computer, as the code and numbers on this site show."),
      ],
    },
    {
      id: "problems",
      heading: "Check yourself",
      blocks: [
        check(
          ["According to the publisher, who is Mermin’s book written for?", "Primarily computer scientists with no knowledge of quantum theory, without assuming a physics background."],
          ["Which listed resource is aimed at beginning graduate students and researchers?", "Nielsen and Chuang’s Quantum Computation and Quantum Information."],
          ["Why is a 2011 textbook still useful when hardware changes fast?", "The maths, algorithms and error-correction theory change slowly, while descriptions of machines date quickly."],
          ["What does the IBM course page say about prerequisites?", "It recommends familiarity with basic linear algebra, complex numbers and elementary sets and functions, but does not call them requirements."],
          ["Which free resource has a Creative Commons BY-NC-SA 4.0 licence?", "MIT OpenCourseWare 8.04 Quantum Physics I (Spring 2016)."],
          ["A friend says one course will make you a quantum expert in a week. What should you check?", "The stated audience, the date, whether it has exercises, and whether the claim has a source, since no resource here promises that."],
        ),
      ],
    },
  ],
  refs: [
    { title: "Quantum Computation and Quantum Information, 10th Anniversary Edition", url: "https://www.cambridge.org/9781107002173", publisher: "Cambridge University Press", note: "Opened. Authors, January 2011, 702 pages, ISBN 9781107002173, description and audience." },
    { title: "Quantum Computer Science: An Introduction", url: "https://www.cambridge.org/9780521876582", publisher: "Cambridge University Press", note: "Opened. Mermin, September 2007, 233 pages, ISBN 9780521876582, audience and contents." },
    { title: "Quantum Computing since Democritus (preface)", url: "https://www.cambridge.org/core/books/quantum-computing-since-democritus/preface/6F740D0CF279AE2E3462CF316002FB47", publisher: "Cambridge University Press", note: "Opened. Aaronson, 2013, topics named in the preface. Page count not stated there." },
    { title: "Introduction to Quantum Mechanics, 3rd edition", url: "https://www.cambridge.org/9781107189638", publisher: "Cambridge University Press", note: "Opened. Griffiths and Schroeter, August 2018, 508 pages, ISBN 9781107189638." },
    { title: "Quantum Mechanics: The Theoretical Minimum", url: "https://www.hachettebookgroup.com/titles/leonard-susskind/quantum-mechanics/9780465062904/", publisher: "Basic Books, Hachette Book Group", note: "Opened. Susskind and Friedman, 384 pages, ISBN 9780465062904. The page is a preorder listing dated May 12, 2015." },
    { title: "Physics 219 / CS 219 Quantum Computation, course information", url: "https://preskill.caltech.edu/ph219/", publisher: "John Preskill, Caltech", note: "Opened. Topics, lecture notes chapters, prerequisites, lecture videos." },
    { title: "Lecture notes! Intro to Quantum Information Science", url: "https://scottaaronson.blog/?p=3943", publisher: "Scott Aaronson, Shtetl-Optimized", note: "Opened. 29 lectures, combined 184-page PDF, prerequisites and usage terms." },
    { title: "8.04 Quantum Physics I, Spring 2016", url: "https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2016", publisher: "MIT OpenCourseWare", note: "Opened. Instructor, materials, topics and Creative Commons licence." },
    { title: "Basics of quantum information", url: "https://quantum.cloud.ibm.com/learning/courses/basics-of-quantum-information", publisher: "IBM Quantum Learning", note: "Opened. Course contents, recommended background, badge exam. Price not stated on the page." },
    { title: "IBM Quantum documentation", url: "https://quantum.cloud.ibm.com/docs", publisher: "IBM", note: "Opened. Qiskit guides, tutorials, API references and the quickstart." },
  ],
};
