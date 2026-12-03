import type { LearningPathData } from "../learningPathTypes";
import { lesson, page } from "../learningPathHelpers";

export const curious: LearningPathData = {
  id: "curious",
  title: "Curious Generalist",
  icon: "🌍",
  short: "A no-maths introduction: what quantum computers are, what they can and cannot do, and how to judge the news you read about them.",
  metaTitle: "Quantum Computing for Beginners: A No-Maths Learning Path for Curious Readers",
  metaDescription:
    "A gentle learning path for anyone curious about quantum computing: what a qubit is, superposition and entanglement with visual lessons, myths debunked, the history, and how to read news claims critically. No science background needed.",
  description:
    "For anyone who wants to genuinely understand what the quantum computing conversation is about, without needing a science or maths background and without being sold a slogan.",
  difficulty: "Complete beginner",
  outcome:
    "You can explain what a quantum computer is and is not, describe superposition and entanglement in plain words, say what quantum computers might be good for, and read a news story about a quantum breakthrough with sensible questions in mind.",
  intro: [
    "Quantum computing has a reputation for being impossible to understand. Part of that is because the popular explanations are either too vague to mean anything or wrong in a way that sounds exciting. ‘It is both 0 and 1 at once’ and ‘it tries every answer in parallel’ are the two most common, and both mislead more than they help.",
    "This path is designed for readers with no technical background. It starts with the big picture and a plain-language definition. It then builds two key ideas, superposition and entanglement, using short visual pages before the longer lessons. After that comes the useful part: what these machines might do, what they cannot do, and how to read news about them.",
    "You do not need to do any calculations. Where a number appears, the lesson explains it. If you enjoy the lessons and want more, the path ends with suggestions for the next step, including a more technical route.",
  ],
  fits: [
    "You are curious about quantum computing and want to understand it for its own sake.",
    "You read news about quantum breakthroughs and want to know how seriously to take them.",
    "You are a student deciding whether to study the subject.",
    "You have not studied physics or advanced maths, or have forgotten it.",
  ],
  notFor: [
    "You want to write code and run circuits. The software engineer path covers that.",
    "You need a decision-oriented view for your industry. The business path is shorter and more applied.",
    "You want proofs and derivations. The academic research path provides them.",
  ],
  selfCheck: [
    "Could you explain to a friend what a computer bit is?",
    "Do you have an idea of what ‘quantum’ means? Write it down in one sentence; you will compare it at the end.",
    "Have you read any news story about a quantum computer? What was claimed?",
  ],
  stages: [
    {
      title: "The big picture",
      goal: "Get a clear, honest definition of quantum computing and of the qubit, and see how a qubit differs from an ordinary bit.",
      steps: [
        lesson("quantum-computing-explained-simply", {
          why: "A plain-English starting point before the more formal lessons. It uses a four-box game and a sunglasses experiment instead of equations, so the ideas have a picture to attach to.",
          focus: [
            "The difference between a bit and a qubit in plain words.",
            "How waves can cancel, and why that matters for computing.",
            "The two experiments the lesson uses as pictures.",
          ],
          check: "In your own words, why is a quantum computer not just a faster classical one?",
        }),
        lesson("what-is-quantum-computing", {
          why: "It gives a precise one-paragraph definition and clears the most common misunderstandings before they stick.",
          focus: [
            "The definition, and the things quantum computing is not.",
            "The three steps: prepare, evolve, measure.",
            "The short history, from Feynman’s 1982 argument to today.",
          ],
          check: "In your own words, why is ‘a quantum computer tries every answer at once’ not quite right?",
        }),
        lesson("what-is-a-qubit", {
          why: "The qubit is the basic unit. This lesson uses analogies carefully and tells you where each one misleads.",
          focus: [
            "What a two-level system is, with everyday-sounding examples.",
            "The difference between a coin flip and a qubit.",
            "The different physical ways to build a qubit.",
          ],
          check: "What is one thing the coin-flip analogy gets right about a qubit, and one thing it gets wrong?",
        }),
        lesson("bit-vs-qubit", {
          why: "A direct comparison with the ordinary bit, including why a qubit cannot hold ‘infinite information’.",
          focus: [
            "The side-by-side comparison on five axes.",
            "The fact that n qubits give you at most n bits when you read them out.",
          ],
          check: "Why does a qubit not let you store a huge amount of data in one place?",
        }),
      ],
      milestone: "You can define quantum computing and the qubit in a few sentences and say how a qubit differs from a bit.",
    },
    {
      title: "Two ideas that carry the subject",
      goal: "Understand superposition and entanglement well enough to talk about them without slogans, starting with the short visual pages.",
      steps: [
        page("/learn/superposition-visual", "Superposition (Visual)", "lesson", "Visual", 5, {
          why: "A short visual introduction. Seeing the idea first makes the longer lesson much easier to follow.",
          focus: [
            "What changes when a qubit is measured.",
            "How probabilities depend on the state.",
          ],
          check: "After measuring a qubit in superposition, can you say what state it was in before? Why or why not?",
        }),
        lesson("superposition", {
          why: "The full lesson on superposition. It explains the difference between a superposition and a mixture, which is where most confusion arises.",
          focus: [
            "The picture of a superposition as a weighted blend with signs.",
            "Interference, which is what makes the difference between a quantum and a classical coin.",
            "The Mach–Zehnder interferometer example.",
          ],
          check: "Why does applying a Hadamard gate twice return the qubit to its start, when one application gave a 50/50 result?",
        }, 0),
        page("/learn/entanglement-visual", "Entanglement (Visual)", "lesson", "Visual", 5, {
          why: "A short visual page that shows correlated measurement results before the longer treatment.",
          focus: [
            "How two entangled qubits give matched results.",
            "Why this does not send a message.",
          ],
          check: "If two entangled qubits always match, why can’t you use them to send a message faster than light?",
        }),
        lesson("entanglement", {
          why: "The full lesson, including Bell’s theorem and the experiments that tested it. It is the most surprising idea in the subject and also the most misrepresented.",
          focus: [
            "Einstein, Podolsky and Rosen’s argument, and what Bell’s theorem changed.",
            "The experiments, and what they established.",
            "How entanglement is used as a resource.",
          ],
          check: "Describe in two sentences what experiments on entangled particles have shown.",
        }),
      ],
      milestone: "You can explain superposition and entanglement in plain words and say what each can and cannot do.",
    },
    {
      title: "What quantum computers are for, and what they are not",
      goal: "Learn the realistic uses, the limits, and how to read the news about them.",
      steps: [
        page("/quantum-vs-classical", "Quantum vs Classical Computing", "reference", "Comparison", 15, {
          why: "A comparison of the two kinds of computing, including the many tasks where classical computers are and will remain better.",
          focus: [
            "Which tasks quantum computers may help with.",
            "Which tasks they will not help with.",
          ],
          check: "Name a task you do on a computer every day that quantum computers will not speed up.",
        }),
        page("/quantum-vs-supercomputers", "Quantum Computers vs Supercomputers", "reference", "Comparison", 15, {
          why: "It addresses the common headline that a quantum computer ‘beat’ a supercomputer and what that does and does not mean.",
          focus: [
            "What the comparison tasks were.",
            "Why a narrow task does not mean a general advantage.",
          ],
          check: "What do you need to know about a ‘beat the supercomputer’ claim before deciding how important it is?",
        }),
        lesson("is-quantum-computing-real-or-hype", {
          why: "A scorecard that separates five meanings of ‘real’ and ends with a checklist for headlines. Useful whenever a claim needs to be judged rather than repeated.",
          focus: [
            "The five meanings of ‘real’.",
            "What recent milestones do and do not show.",
            "The headline checklist.",
          ],
          check: "Take a recent headline about a quantum breakthrough. Which of the five meanings of ‘real’ does it support?",
        }),
        page("/myths", "Quantum Computing Myths, Debunked", "reference", "Reference", 20, {
          why: "Each myth you learn to recognise is a misleading headline you can read through.",
          focus: [
            "The myths about speed and instant results.",
            "The correct statement for each.",
          ],
          check: "Which myth surprised you most?",
        }),
        page("/timeline", "Quantum Computing Timeline", "reference", "Reference", 15, {
          why: "The history puts today’s news in context and shows how slowly and steadily the field has moved.",
          focus: [
            "The sequence of milestones from the early ideas to the present.",
            "How long each took.",
          ],
          check: "What does the history suggest about how to treat ‘five years away’?",
        }),
        page("/pop-culture", "Quantum in Pop Culture", "reference", "Culture", 10, {
          why: "Films, shows and books use quantum ideas freely. The page helps you separate fiction from fact, and it is also fun.",
          focus: [
            "What popular stories get right and wrong.",
          ],
          check: "Pick one scene or story and say what is accurate and what is invented.",
        }),
        page("/faq", "Frequently Asked Questions", "reference", "Reference", 15, {
          why: "A good way to spot gaps. Read the questions and notice which ones you could now answer.",
          focus: [
            "The questions you can answer without looking.",
            "The ones you cannot, which tell you what to read next.",
          ],
          check: "Which three questions would you most like answered, and which lesson on this site covers them?",
        }),
      ],
      milestone: "You can read a quantum news story and ask three sensible questions about it.",
    },
    {
      title: "Test yourself and keep going",
      goal: "Check what stuck, play with a few interactive pages, and decide where to go next.",
      steps: [
        page("/learn/quiz-hub", "Quiz Hub", "tool", "Interactive tool", 15, {
          why: "Short quizzes tied to the lessons. Getting a question wrong points you straight to the lesson that covers it.",
          focus: [
            "Take the quizzes for the lessons you have read.",
            "Read the explanations, including for the questions you got right.",
          ],
          check: "Which quiz section did you score lowest on?",
        }),
        page("/daily-challenge", "Daily Quantum Challenge", "tool", "Interactive tool", 10, {
          why: "A short puzzle that rewards returning. It reinforces gates and algorithm names without effort.",
          focus: [
            "Gate sequences, algorithm matching and term matching.",
          ],
          check: "Can you answer today’s puzzle without hints?",
        }),
        page("/qubit-defender", "Qubit Defender", "tool", "Game", 10, {
          why: "A game in which you protect qubits from errors. It makes the idea of error correction memorable.",
          focus: [
            "Which action fixes which kind of error.",
          ],
          check: "Why does a quantum computer need to be protected from errors more than a normal one?",
        }),
        lesson("quantum-books-and-resources", {
          why: "Gives a checked list of books, lecture notes and courses, with a reading order, so the next step after the path is not a guess.",
          focus: [
            "Who each resource is for.",
            "The suggested reading order.",
            "Which resources are free.",
          ],
          check: "Pick the first two resources you will use, and say why they fit your background.",
        }),
        page("/roadmap", "Quantum Computing Roadmap", "reference", "Roadmap", 15, {
          why: "A suggested route for what to learn next, depending on what you liked best.",
          focus: [
            "Which branch suits your interests.",
          ],
          check: "Which direction would you choose: building, programming, security, theory or business?",
        }),
      ],
      milestone: "You know what you understand, what you want to learn next, and which path to take.",
    },
  ],
  paces: [
    {
      name: "A weekend: about four hours in total",
      summary: "The core of the path, without the games and quizzes.",
      weeks: [
        { label: "Saturday", tasks: "Stage 1 and the two visual pages. Then read the superposition lesson." },
        { label: "Sunday", tasks: "The entanglement lesson, the myths page and one of the comparison pages." },
      ],
    },
    {
      name: "Relaxed: four weeks, about two hours a week",
      summary: "For reading at a gentle pace, with time to think between lessons.",
      weeks: [
        { label: "Week 1", tasks: "Stage 1. Write your definition of quantum computing again and compare it with your first one." },
        { label: "Week 2", tasks: "Stage 2: the visual pages, then the full superposition lesson." },
        { label: "Week 3", tasks: "The entanglement lesson and stage 3, the comparison pages and myths." },
        { label: "Week 4", tasks: "Rest of stage 3, then stage 4: quizzes, the challenge, and the roadmap." },
      ],
    },
  ],
  pitfalls: [
    "Settling for slogans. If you catch yourself saying ‘it is both at once’ or ‘it tries everything’, return to the definition.",
    "Skipping the visual pages because they are short. They are there to make the longer lessons easier.",
    "Reading about entanglement as if it were messaging. It is correlation, and it cannot carry information on its own.",
    "Trying to follow every equation. You can skip the maths in the lessons and still follow the ideas; the equations are there for readers who want them.",
    "Believing every headline. Apply the three questions from stage 3: what task, compared with what, and is it a repeated result?",
  ],
  afterwards: [
    { href: "/learning-paths/qse", label: "Software Engineer path", why: "If you enjoyed it and want to write circuits." },
    { href: "/learning-paths/business", label: "Business and Industry path", why: "If you want to apply what you know to decisions." },
    { href: "/learning-paths/researcher", label: "Academic Research path", why: "If you want the mathematics and the papers." },
    { href: "/glossary", label: "Acronym glossary", why: "A quick reference for the abbreviations you will meet." },
  ],
  faq: [
    { q: "Can I understand quantum computing without maths?", a: "You can understand the ideas, what quantum computers do, what they cannot do and how to judge claims, without calculation. The lessons include some arithmetic for those who want it, and you can skip it on a first reading." },
    { q: "How long will this take?", a: "A weekend for the core, or about four weeks at two hours a week for the whole path. Times on each step cover reading only." },
    { q: "Will I be able to program a quantum computer after this?", a: "No. This path is about understanding. The software engineer path continues from here with code." },
    { q: "Is quantum computing real or hype?", a: "Both exist. Real devices exist and real research is progressing. Many claims in the news are exaggerated. The myths and comparison pages help you tell them apart." },
  ],
};
