import type { LearningPathData } from "../learningPathTypes";
import { lesson, page } from "../learningPathHelpers";

export const business: LearningPathData = {
  id: "business",
  title: "Business and Industry Decision Maker",
  icon: "💼",
  short: "Evaluate quantum claims, vendors and timelines for your industry without needing the physics, and decide what to do now and what to wait on.",
  metaTitle: "Quantum Computing for Business Leaders: Evaluate Claims, Vendors and Readiness",
  metaDescription:
    "A learning path for executives, product managers and consultants: what quantum computing is, how to read hardware and timeline claims, hype versus reality, vendor and country landscape, and industry readiness, with plans and decision checklists.",
  description:
    "For executives, product managers, analysts and consultants who must decide how much attention, money and time quantum computing deserves in their industry, and who need to tell real progress from marketing.",
  difficulty: "Beginner",
  outcome:
    "You can brief an executive team on what quantum computers can and cannot do, apply a checklist to a vendor claim or a roadmap, tell which use cases in your industry are near-term, long-term or unproven, and propose a proportionate response such as a small pilot, a watching brief or a security review.",
  intro: [
    "Most decisions about quantum computing in a company are really decisions about attention. Should someone be assigned to follow the field? Should a team run a pilot with a cloud provider? Should security start inventorying cryptography? Each answer should depend on evidence, not on the loudest headline, and the evidence is easier to assess than it looks once you know a handful of principles.",
    "This path teaches those principles without the physics. It begins with a clear definition and a set of common myths, because most bad decisions start from a wrong picture. It then gives you tools to read the supply side: how to judge a hardware announcement, how to read a roadmap, and how to compare vendors and countries. It ends on the demand side, with industry readiness and the forecasts that are referenced rather than invented.",
    "You will not become able to build a quantum computer, and you do not need to. The aim is to ask good questions in meetings and to notice when an answer does not hold up.",
  ],
  fits: [
    "You are an executive, product manager, strategist, investor, analyst or consultant.",
    "You have been asked ‘what should we do about quantum?’ and want an evidence-based answer.",
    "You evaluate vendors, partnerships or research proposals that involve quantum technology.",
    "You have no physics or maths background, or have not used it in years.",
  ],
  notFor: [
    "You want to write code. The software engineer path teaches circuits and Qiskit.",
    "You are responsible for a security migration. The cryptography path covers that specifically.",
    "You want rigorous theory. See the academic research path.",
  ],
  selfCheck: [
    "Can you say in a sentence what a qubit is? You will refine the answer in the first lesson.",
    "Have you read a vendor press release about ‘quantum advantage’ or a record qubit count? What did you want to ask?",
    "Does your industry hold data that must remain confidential for ten years or more?",
    "Which optimisation, simulation or search problems in your business are hard enough that a faster method would change decisions?",
  ],
  stages: [
    {
      title: "Get the picture right",
      goal: "Replace the usual slogans with an accurate model of what quantum computers are, what they are good for and what they are not.",
      steps: [
        lesson("what-is-quantum-computing", {
          why: "It defines the field precisely and supplies a checklist for judging claims. You will use that checklist throughout the path.",
          focus: [
            "The definition and the list of what quantum computing is not.",
            "Where hardware stands today, with numbers and caveats.",
            "The checklist for judging any quantum computing claim.",
          ],
          check: "A salesperson says their machine ‘tries every solution at once’. What is wrong with that sentence, and what would you ask next?",
        }),
        lesson("will-quantum-computers-replace-classical-computers", {
          why: "Answers the question people most often ask. The lesson treats quantum hardware as an accelerator for particular tasks and works through break-even arithmetic and the data-loading limit.",
          focus: [
            "Why quantum is an accelerator and not a replacement.",
            "The break-even arithmetic.",
            "The data-loading limit and the hybrid future.",
          ],
          check: "Why does a quadratic speed-up not always beat a fast classical computer on a real problem?",
        }),
        page("/quantum-vs-classical", "Quantum vs Classical Computing", "reference", "Comparison", 15, {
          why: "A direct comparison, useful for answering ‘would our workloads run on this?’ with something better than ‘it depends’.",
          focus: [
            "The kinds of problems where quantum is expected to help.",
            "The kinds where classical computers remain the right tool.",
          ],
          check: "Name one workload in your organisation that quantum computers are unlikely ever to help with, and say why.",
        }),
        page("/myths", "Quantum Computing Myths, Debunked", "reference", "Reference", 20, {
          why: "Each myth you can name is a misleading pitch you can recognise. Many show up in vendor decks and news stories.",
          focus: [
            "The myths about speed, ‘instant’ results and replacing classical computers.",
            "The corrected statement for each.",
          ],
          check: "Which of these myths had you believed before reading? Which would be most dangerous in a budget meeting?",
        }),
        page("/quantum-vs-ai", "Quantum Computing vs AI", "reference", "Comparison", 15, {
          why: "Leaders are often asked about quantum and AI together. This page separates what each does and where the claims overlap.",
          focus: [
            "What quantum machine learning does and does not promise.",
            "Why current AI progress does not depend on quantum hardware.",
          ],
          check: "A proposal says quantum will make your AI projects ‘exponentially faster’. What evidence would you ask for?",
        }),
      ],
      milestone: "You can explain quantum computing to a colleague in plain language, name three common myths, and say which kinds of problems are plausible targets.",
    },
    {
      title: "Read the supply side critically",
      goal: "Learn how to evaluate announcements, roadmaps, vendors and national programmes, which is where most of the hype lives.",
      steps: [
        lesson("quantum-hardware", {
          why: "The lesson explains the main platforms and teaches how to read a hardware announcement critically, which is the skill you need most.",
          focus: [
            "The difference between physical qubits and the error-corrected logical qubits that useful programs need.",
            "Why gate fidelity, not qubit count alone, decides what a device can run.",
            "The closing checklist for reading an announcement.",
          ],
          check: "A vendor announces a processor with twice as many qubits as last year. What three numbers do you ask for?",
        }, 0),
        lesson("path-to-fault-tolerance", {
          why: "It shows how to read a roadmap and a timeline claim, and why a machine useful for long computations requires error correction.",
          focus: [
            "The status ladder from physical qubits to a fault-tolerant machine.",
            "What IBM and Google have said about their roadmaps, and what could and could not be verified.",
            "How to read a timeline claim critically.",
          ],
          check: "Which rung of the status ladder has the field reached, according to the lesson, and what is the next one?",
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
        lesson("cost-of-a-quantum-computer", {
          why: "Puts sourced prices and cloud pricing next to each other, so budget conversations start from numbers.",
          focus: [
            "Published system prices and what they include.",
            "How cloud access is priced.",
            "Where the money goes.",
          ],
          check: "What is the difference between buying a system and renting time on one, in cost and in what you get?",
        }),
        page("/hype-cycle", "Quantum Computing Hype Cycle Tracker", "reference", "Analysis", 15, {
          why: "Places technologies and claims on a hype curve, which helps you decide what to monitor and what to act on.",
          focus: [
            "Which technologies are at the peak of expectations and which are further along.",
            "How the placement is justified.",
          ],
          check: "Where would you put your own organisation’s most likely use case on the curve, and what would move it?",
        }),
        page("/vendor-comparison", "Vendor Comparison", "tool", "Interactive tool", 15, {
          why: "Compares major vendors side by side on technology, scale and access. Use it to ask better questions in procurement or partnership talks.",
          focus: [
            "Differences between technology platforms and what they imply for the kinds of work they suit.",
            "Cloud access options, which determine how cheaply you can run a pilot.",
          ],
          check: "If you wanted to run a small pilot next quarter, which access route would cost least, and what would you need to start?",
        }),
        page("/countries", "Quantum Computing by Country", "reference", "Analysis", 15, {
          why: "National programmes shape funding, talent and export rules. If you plan partnerships or hiring, this is the landscape.",
          focus: [
            "The size and focus of national programmes.",
            "Where talent and infrastructure are concentrated.",
          ],
          check: "Which two countries are most relevant to your supply chain or hiring, and why?",
        }),
      ],
      milestone: "You can apply a checklist to a hardware claim, say what a roadmap does and does not promise, and compare vendors on the dimensions that matter.",
    },
    {
      title: "Connect it to your industry",
      goal: "Decide what is near-term, long-term or speculative for your own sector and choose a proportionate response.",
      steps: [
        lesson("india-national-quantum-mission-explained", {
          why: "The national context for readers in India or working with it: the budget, the four hubs and the official targets for qubits, key distribution and sensing.",
          focus: [
            "The budget and the four hubs.",
            "The official qubit, QKD and sensing targets.",
            "What the mission means for careers and companies.",
          ],
          check: "Name two targets of the mission and the hub or area each one belongs to.",
        }),
        page("/industry-readiness", "Is My Industry Quantum-Ready?", "tool", "Interactive tool", 10, {
          why: "A structured readiness view for 24 industries. Use it as a starting point for discussion with your team, not as a verdict.",
          focus: [
            "The readiness factors and how they are weighted.",
            "Where your industry differs from the average.",
          ],
          check: "Which readiness factor is your organisation weakest on, and what is the cheapest way to improve it?",
        }),
        page("/industries", "Quantum Computing by Industry", "reference", "Industry pages", 25, {
          why: "Open the pages for your industry and two adjacent ones. They list use cases and their maturity, so you can separate pilots from promises.",
          focus: [
            "The use-case lists and the stated maturity of each.",
            "The competitors and partners named in your sector.",
          ],
          check: "Pick one use case. Is it limited by hardware size, by algorithms, or by data loading and integration?",
        }),
        page("/future", "Future Predictions", "reference", "Analysis", 20, {
          why: "Referenced forecasts across ten areas. Read them as ranges with sources, and note where forecasters disagree.",
          focus: [
            "The dates and the sources behind each forecast.",
            "Where the forecasts conflict.",
          ],
          check: "Which forecast would change your plan if it were wrong by five years in either direction?",
        }),
        page("/timeline", "Quantum Computing Timeline", "reference", "Reference", 15, {
          why: "A long view that helps you judge how quickly the field has moved, and what ‘five years away’ has meant before.",
          focus: [
            "The pace of the key milestones from the 1980s to now.",
            "Which promises on the timeline were delivered on time.",
          ],
          check: "What does the history suggest about how much weight to give a stated date for a future capability?",
        }),
        page("/quiz", "Quantum Readiness Assessment", "tool", "Interactive tool", 5, {
          why: "A short questionnaire about cryptographic exposure and potential advantage. It turns the path into a short list of actions.",
          focus: [
            "Answer for your real organisation.",
            "Use the result to decide whether a security review, a pilot or only monitoring is proportionate.",
          ],
          check: "Based on the result, what is the single next action, and who owns it?",
        }),
      ],
      milestone: "You can state, for your industry, one near-term action, one watch item and one thing to ignore for now.",
    },
  ],
  paces: [
    {
      name: "Executive briefing: one afternoon",
      summary: "A compressed version for someone who needs a working view before a meeting. Skips the comparison pages.",
      weeks: [
        { label: "Hour 1", tasks: "The what-is lesson and the myths page." },
        { label: "Hour 2", tasks: "The hardware lesson and the hype cycle. Write down three questions you would ask a vendor." },
        { label: "Hour 3", tasks: "Industry readiness and your industry’s page. Draft a one-paragraph position." },
      ],
    },
    {
      name: "Strategy lead: three weeks, about three hours a week",
      summary: "For people who will advise on a decision and want the whole picture.",
      weeks: [
        { label: "Week 1", tasks: "Stage 1. Write a one-page explainer for your own team." },
        { label: "Week 2", tasks: "Stage 2. Compare two vendors against the hardware checklist." },
        { label: "Week 3", tasks: "Stage 3. Produce an options note: pilot, watching brief, security review, or nothing yet." },
      ],
    },
  ],
  pitfalls: [
    "Judging progress by qubit count alone. Error rates, connectivity and error correction matter at least as much.",
    "Treating a roadmap as a schedule. A roadmap states intent and assumptions, and it should be read with the same care as a forecast.",
    "Mixing up quantum computing with quantum sensing, communication and annealing. They are different technologies with different timelines.",
    "Starting a pilot without a question. A useful pilot tests a specific hypothesis about a specific problem.",
    "Ignoring the security side. Even if you have no use for a quantum computer, your data may be exposed to someone who does.",
  ],
  afterwards: [
    { href: "/learning-paths/crypto", label: "Cryptography Threat path", why: "The most concrete near-term action for many organisations." },
    { href: "/investment-tracker", label: "Investment tracker", why: "Follow funding and investment activity in the sector." },
    { href: "/companies", label: "Company profiles", why: "Detailed profiles of vendors and startups, from technology to partnerships." },
    { href: "/tracks", label: "Country tracks", why: "If your decisions involve talent or programmes in India, Singapore or the United States." },
  ],
  faq: [
    { q: "Do we need a quantum strategy now?", a: "Most organisations need a proportionate response rather than a full strategy: someone who follows the field, a check of cryptographic exposure, and a small experiment if a use case justifies it. The readiness assessment and industry pages on this path help you choose." },
    { q: "How do I tell a real result from marketing?", a: "Use the checklists in the what-is and hardware lessons. They ask about error rates, the problem solved, the classical baseline and whether the result is reproducible." },
    { q: "Is quantum computing relevant to my industry?", a: "The industry pages list use cases with their maturity for 24 industries. Treat the lists as a starting point and test them against your own data and problems." },
    { q: "Do I need a technical person to follow this path?", a: "No. It avoids physics and uses plain arithmetic. A technical colleague is useful when you move from reading to a pilot." },
  ],
};
