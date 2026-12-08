import type { LearningPathData } from "../learningPathTypes";
import { lesson, page } from "../learningPathHelpers";

export const crypto: LearningPathData = {
  id: "crypto",
  title: "Understand the Quantum Cryptography Threat",
  icon: "🔒",
  short: "What quantum computers do and do not break, how key distribution differs from post-quantum cryptography, and how to judge your own exposure.",
  metaTitle: "Quantum Cryptography Threat Learning Path: Shor’s Algorithm, QKD and Post-Quantum Migration",
  metaDescription:
    "A guided path for security professionals and decision makers: what Shor’s algorithm breaks, why harvest-now-decrypt-later matters, how QKD differs from post-quantum cryptography, resource estimates, and a readiness check. With plans and self-checks.",
  description:
    "For security professionals, IT managers and policy makers who need an accurate picture of what quantum computing means for encryption, what it does not threaten, and what the sensible next steps are.",
  difficulty: "Beginner to intermediate",
  outcome:
    "You can explain which cryptography is exposed to a large quantum computer and which is not, describe harvest-now-decrypt-later and why it makes the timeline matter now, compare QKD with post-quantum cryptography, and brief a stakeholder with numbers rather than slogans.",
  intro: [
    "News about quantum computers and encryption swings between ‘everything will be broken tomorrow’ and ‘this is decades away and irrelevant’. Both are poor guides to action. The accurate picture is narrower and more useful: a specific algorithm, Shor’s, would break specific public-key systems on a machine that does not exist yet, while other cryptography is affected much less. The timeline for such a machine is uncertain, but the cost of waiting depends on how long your data must stay secret and how long your migration takes.",
    "This path builds that picture in layers. It starts with just enough quantum computing to understand why Shor’s algorithm works and what it needs. It then looks at the estimates of the machine size required, which have fallen sharply over several years and are worth understanding with their assumptions. Next it covers the two kinds of defence: post-quantum cryptography, which is software, and quantum key distribution, which is hardware. Finally it turns to your own exposure and a migration plan.",
    "You do not need any physics background. A few steps involve numbers, but every calculation is explained, and the self-check questions use plain arithmetic.",
  ],
  fits: [
    "You are responsible for security, risk, compliance or infrastructure and need to brief others on quantum risk.",
    "You have heard claims that quantum computers will break all encryption and want to know what is true.",
    "You work on a system whose data must stay confidential for many years, such as health, legal, government or long-lived financial records.",
    "You want to understand the difference between post-quantum cryptography and quantum key distribution.",
  ],
  notFor: [
    "You want to write quantum code. The software engineer path teaches circuits and Qiskit.",
    "You want the physics of key distribution in depth. The networking and secure communication path goes further into the protocols.",
    "You want a general introduction with no focus on security. Start with the curious generalist path.",
  ],
  selfCheck: [
    "Can you name two public-key systems in everyday use, and say what problem each relies on being hard?",
    "Do you know the difference between encrypting data and signing it?",
    "Can you say how long a given piece of your organisation’s data needs to stay confidential?",
    "Do you know roughly how long a major cryptographic migration takes in a large organisation?",
    "Have you heard the term ‘harvest now, decrypt later’? Can you say what the attacker does and when?",
  ],
  stages: [
    {
      title: "Know what a quantum computer is, in one sitting",
      goal: "Get an accurate, jargon-light picture of quantum computing so that security claims can be checked against it.",
      steps: [
        lesson("what-is-quantum-computing", {
          why: "Without a precise definition, claims about ‘breaking encryption’ cannot be judged. The lesson also includes a checklist for evaluating any quantum claim, which you can reuse on vendor material.",
          focus: [
            "The definition, and the list of what quantum computing is not.",
            "Where hardware stands today, with the numbers and the caveats.",
            "The checklist for judging a claim.",
          ],
          check: "Why do today’s quantum computers, with their qubit counts, not threaten RSA-2048 now?",
        }),
        page("/myths", "Quantum Computing Myths, Debunked", "reference", "Reference", 20, {
          why: "A short tour of the common misconceptions, several of which are about security. It sets the tone of precision for the rest of the path.",
          focus: [
            "The myths about encryption and ‘instant’ cracking.",
            "The difference between a headline and an engineering fact.",
          ],
          check: "Pick one myth about encryption and rewrite it as a correct two-sentence statement.",
        }),
      ],
      milestone: "You can state what a quantum computer is and is not, and you can name at least two security-related myths and their corrections.",
    },
    {
      title: "The threat: Shor’s algorithm and the size of the machine",
      goal: "Understand which mathematics is broken, why, and how large a machine it would take, including how the estimates have changed.",
      steps: [
        lesson("shors-algorithm", {
          why: "This is the algorithm behind the threat. The lesson shows how factoring reduces to order finding, and it lists what Shor’s algorithm does not break.",
          focus: [
            "How factoring reduces to finding the order of a number modulo N, with worked examples.",
            "The qubit and gate cost formulas, and the RSA-2048 estimates with their assumptions.",
            "What the algorithm does not break, and the NIST post-quantum standards.",
          ],
          check: "Find the order of 7 modulo 15 and use it to factor 15.",
        }),
        page("/algorithms/shors-algorithm", "Shor’s Algorithm: algorithm page", "algorithm", "Algorithm page", 15, {
          why: "A compact reference page to check the speed-up, complexity class and applications after reading the lesson.",
          focus: [
            "The summary of the speed-up compared with the best classical methods.",
            "The listed applications and limits.",
          ],
          check: "Is Shor’s algorithm an exponential, a quadratic or a polynomial speed-up over the best known classical factoring, and in what sense?",
        }),
        page("/research/gidney-rsa-million-qubits-2025", "Gidney 2025: RSA with under a million qubits", "paper", "Research summary", 15, {
          why: "It shows how the estimated machine size for RSA-2048 fell, and why a threat model built on one old estimate goes out of date.",
          focus: [
            "The assumptions behind the estimate: error rate, code, cycle time.",
            "What stays unchanged: no such machine exists yet.",
          ],
          check: "Name two assumptions that could make the real machine larger than the estimate.",
        }),
        page("/research/gidney-ekera-rsa-20-million-qubits-2019", "Gidney and Ekerå 2019: 20 million qubits", "paper", "Research summary", 15, {
          why: "The earlier estimate. Reading the two together shows the trend and teaches you to ask what changed between them.",
          focus: [
            "How the 2019 and 2025 results differ in approach.",
            "Why estimates keep falling as algorithms and codes improve.",
          ],
          check: "Why should a security plan not depend on a single qubit estimate staying the same?",
        }),
        lesson("quantum-hardware", {
          why: "To judge the timeline you need to know where real machines are. The lesson gives the gap between today’s qubit counts and what Shor’s algorithm needs.",
          focus: [
            "How to read a hardware announcement critically.",
            "The gap between physical qubit counts and logical, error-corrected ones.",
          ],
          check: "A press release announces a 1,000-qubit processor. What three questions do you ask before treating that as progress toward breaking RSA?",
        }),
      ],
      milestone: "You can say what Shor’s algorithm breaks, give the order of magnitude of the machine it needs, and explain why the estimate has changed.",
    },
    {
      title: "Why the clock is already running",
      goal: "Understand the timing argument, harvest now and decrypt later, and the practical difference between data that expires and data that does not.",
      steps: [
        page("/dictionary/harvest-now-decrypt-later", "Harvest Now, Decrypt Later", "reference", "Dictionary", 10, {
          why: "It defines the attack that makes the threat relevant before a large machine exists.",
          focus: [
            "What an attacker records, and when the recording becomes valuable.",
            "Which data is exposed and which is not.",
          ],
          check: "Your data needs 15 years of confidentiality and your migration takes 5. How many years until a large machine would have to exist to leave you exposed?",
        }),
        page("/research/mosca-cybersecurity-quantum-computers-2018", "Mosca 2018: cybersecurity in an era with quantum computers", "paper", "Research summary", 15, {
          why: "It sets out the timing argument in terms of how long data must stay secure, how long migration takes, and how long until a large machine exists.",
          focus: [
            "The three-quantity argument and how to apply it to your own systems.",
            "Why the uncertainty in the third quantity does not remove the need to plan.",
          ],
          check: "Fill in the three quantities for one real system you know, even roughly. What does the result suggest?",
        }),
        page("/dictionary/post-quantum-cryptography", "Post-Quantum Cryptography", "reference", "Dictionary", 10, {
          why: "It introduces the main family of defences, which run as ordinary software on ordinary hardware.",
          focus: [
            "How post-quantum schemes differ from RSA and elliptic curves in what they rely on.",
            "Why they need no special hardware.",
          ],
          check: "Why can a post-quantum algorithm be deployed by a software update, when quantum key distribution cannot?",
        }),
        page("/research/castryck-decru-sidh-break-2022", "Castryck and Decru 2022: the SIDH break", "paper", "Research summary", 15, {
          why: "A candidate post-quantum scheme was broken with an ordinary classical computer. It is a reminder that new cryptography needs time, review and a backup plan.",
          focus: [
            "That the break used classical, not quantum, computing.",
            "What it implies about relying on a single new scheme.",
          ],
          check: "What lesson does a classical break of a post-quantum candidate teach about migration plans?",
        }),
      ],
      milestone: "You can apply the data-lifetime-versus-migration-time argument to a real system and explain why waiting for a large machine is not a plan.",
    },
    {
      title: "Defences: key distribution and the migration plan",
      goal: "Compare QKD with post-quantum cryptography, then assess your own exposure and sketch a plan.",
      steps: [
        lesson("post-quantum-cryptography-nist-standards", {
          why: "The practical side of the threat. It lists what Shor’s algorithm breaks, what survives, and the NIST standards ML-KEM, ML-DSA and SLH-DSA, with real key and signature sizes and a migration outline.",
          focus: [
            "What Shor breaks and what it does not.",
            "The three NIST standards and what each is for.",
            "Sizes, and what they mean for bandwidth and storage.",
          ],
          check: "Which of your systems would need ML-KEM, and which would need a signature scheme?",
        }),
        lesson("will-quantum-computers-break-bitcoin", {
          why: "A concrete case study of the threat. It separates mining from signatures, explains exposed keys and the block-time race, and notes the BIP-360 proposal.",
          focus: [
            "Mining and signatures are different risks.",
            "Which keys are exposed and when.",
            "The qubit estimates and the block-time race.",
          ],
          check: "Why is the signature risk larger than the mining risk?",
        }),
        lesson("quantum-cryptography-lesson", {
          why: "It explains key distribution properly: BB84, how an eavesdropper is detected, how much key survives for a given error rate, and where QKD stops being practical.",
          focus: [
            "The 25% error rate that an intercept-and-resend attack causes, and where it comes from.",
            "The secret-key fraction as a function of error, and the roughly 11% limit for BB84.",
            "The comparison table of QKD against post-quantum cryptography.",
          ],
          check: "Why does QKD provide a key but not a digital signature?",
        }),
        page("/industries/cybersecurity", "Quantum for Cybersecurity", "reference", "Industry page", 20, {
          why: "The industry view: where quantum affects security teams and what the realistic use cases are.",
          focus: [
            "The list of use cases and their maturity.",
            "Which items are about defence and which are about quantum-assisted attack.",
          ],
          check: "Which two items on the page would matter most to your organisation in the next five years?",
        }),
        page("/migration-timeline-lab", "Migration Timeline Lab", "tool", "Interactive tool", 15, {
          why: "Work out how much time a migration needs with Mosca’s inequality: data shelf life, migration time and the time until a capable quantum computer.",
          focus: [
            "The inventory step, because you cannot migrate what you cannot find.",
            "Hybrid approaches that run old and new algorithms together.",
          ],
          check: "List the first three tasks you would assign if you started a migration next week.",
        }),
        page("/quiz", "Quantum Readiness Assessment", "tool", "Interactive tool", 5, {
          why: "A short questionnaire about your organisation’s exposure. Use it to turn what you have learned into a starting list of questions.",
          focus: [
            "Answer for a real system, not a hypothetical one.",
            "Treat the result as a prompt for discussion, not as an audit.",
          ],
          check: "Which of your answers was ‘not sure’, and who in your organisation could find out?",
        }),
        page("/quantum-vs-blockchain", "Quantum Computing vs Blockchain", "reference", "Comparison", 15, {
          why: "A worked example of a large public-key system with a hard migration problem, plus an interactive threat checker.",
          focus: [
            "Which parts of a blockchain depend on signatures and which on hashing.",
            "Why migration is harder when the system cannot be centrally updated.",
          ],
          check: "Why is a hash function generally in a better position against quantum attack than a signature scheme?",
        }),
      ],
      milestone: "You can brief a non-expert on exposure, timing and options, and you have a first draft list of systems to inventory.",
    },
  ],
  paces: [
    {
      name: "Two evenings and a morning",
      summary: "A compressed schedule for a manager who needs a working briefing quickly. It leaves out the papers.",
      weeks: [
        { label: "Evening 1", tasks: "Stages 1 and 2 without the optional papers: the what-is lesson, myths, Shor’s lesson and the hardware lesson." },
        { label: "Evening 2", tasks: "Stage 3: harvest now decrypt later, the Mosca paper summary and the post-quantum entry." },
        { label: "Morning", tasks: "Stage 4: the cryptography lesson and the readiness assessment. Draft a one-page briefing." },
      ],
    },
    {
      name: "Thorough: three weeks, about three hours a week",
      summary: "For people who will own the migration plan and want to read the sources.",
      weeks: [
        { label: "Week 1", tasks: "Stages 1 and 2, all steps, including both resource-estimate papers. Write down the assumptions of each." },
        { label: "Week 2", tasks: "Stage 3. Apply the timing argument to three real systems in your organisation." },
        { label: "Week 3", tasks: "Stage 4. Finish the cryptography lesson, the migration case study and the assessment. Produce a migration outline." },
      ],
    },
  ],
  pitfalls: [
    "Treating the question as ‘when will a quantum computer break RSA?’ A better question is whether the time your data must stay secret, plus the time to migrate, exceeds the time until it might.",
    "Assuming quantum key distribution is the main defence. It needs special hardware and links and gives keys only, so most organisations will rely on post-quantum cryptography.",
    "Believing symmetric encryption and hashing are broken. They are affected much less, and the usual response is larger key and output sizes.",
    "Skipping the inventory. Migration plans fail because nobody knows where cryptography is used, in libraries, devices, certificates and third-party services.",
    "Relying on one estimate of machine size. The numbers have fallen by an order of magnitude over a few years, and they may move again.",
  ],
  afterwards: [
    { href: "/learning-paths/networking", label: "Networking and Secure Communication path", why: "Goes deeper into key distribution, teleportation and the quantum internet." },
    { href: "/learning-paths/business", label: "Business and Industry Decision Maker path", why: "Adds vendor evaluation, hype cycle and readiness across industries." },
    { href: "/interview-questions/cryptography-and-pqc", label: "Cryptography and PQC interview questions", why: "Practice explaining what you learned under questioning." },
    { href: "/industry-readiness", label: "Industry readiness guide", why: "Compares exposure and opportunity across 24 industries." },
  ],
  faq: [
    { q: "Will a quantum computer break all encryption?", a: "No. Shor’s algorithm threatens the public-key systems built on factoring and discrete logarithms, such as RSA and elliptic-curve schemes. Symmetric ciphers and hash functions are affected much less, and the usual response is longer keys and outputs. The lessons on this path give the details." },
    { q: "Is this urgent if no large quantum computer exists?", a: "It depends on how long your data must stay secret and how long migration takes. If data recorded today would still matter after a large machine exists, it is already at risk from harvest now and decrypt later. The Mosca paper summary on this path sets out that argument." },
    { q: "Should we buy quantum key distribution?", a: "For most organisations, post-quantum cryptography is the practical route because it runs on existing hardware. QKD suits specific high-value links and has distance limits. The cryptography lesson compares them. Check guidance from your national security authority for your own case." },
    { q: "Do I need to understand the quantum mechanics?", a: "Not in depth. This path teaches only what is needed to follow the security arguments, and it uses plain arithmetic for its calculations." },
  ],
};
