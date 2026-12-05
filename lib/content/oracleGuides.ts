export const ORACLE_REVIEWED = "December 2026";

export type OSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  table?: "dj" | "fooled" | "bv" | "simon" | "scaling";
};

export type OracleGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: OSection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: { label: string; note: string; href?: string }[] = [
  { label: "D. Deutsch, “Quantum theory, the Church–Turing principle and the universal quantum computer” (1985)", note: "Introduced the quantum computer as a physical model and posed the first problem where it differs from a classical one.", href: "/research/deutsch-universal-quantum-computer-1985" },
  { label: "D. Deutsch and R. Jozsa, “Rapid solution of problems by quantum computation” (1992)", note: "The constant-or-balanced problem and its quantum solution.", href: "/research/deutsch-jozsa-rapid-solution-1992" },
  { label: "R. Cleve, A. Ekert, C. Macchiavello and M. Mosca, “Quantum algorithms revisited” (1998)", note: "The compact one-query circuit that textbooks and this lab use, usually credited to this paper." },
  { label: "E. Bernstein and U. Vazirani, “Quantum complexity theory” (1993, journal version 1997)", note: "The hidden-string problem and the first oracle separation of a quantum class from a classical one.", href: "/research/bernstein-vazirani-quantum-complexity-theory-1997" },
  { label: "D. Simon, “On the power of quantum computation” (1994)", note: "The hidden-period problem, an exponential query separation, and the idea that led to Shor’s algorithm.", href: "/research/simon-power-of-quantum-computation-1994" },
  { label: "M. Nielsen and I. Chuang, Quantum Computation and Quantum Information, section 1.4", note: "The standard textbook treatment of these three algorithms." },
];

export const guides: OracleGuide[] = [
  {
    slug: "what-is-a-quantum-oracle",
    title: "What is a quantum oracle, and what does counting queries mean?",
    summary: "An oracle is a black box that computes a function. Query complexity counts how often you must call it. That is the setting for all three algorithms in this lab.",
    minutes: 8,
    sections: [
      {
        h: "A function you can call but not read",
        p: [
          "Every algorithm in this lab starts from the same setup. Someone hides a function f that takes an n-bit string x and returns one bit, or in Simon’s case an n-bit string. You may call it as often as you like, but each call is counted, and you may not look inside. The hidden function is called an oracle, after the old idea of a source that answers questions without explaining how.",
          "The setting is artificial on purpose. It strips away everything about how f is built and leaves one clean question: how many calls does it take to learn a certain fact about f? The answer is the query complexity of the problem. Because only calls are counted, you can prove statements about it that are very hard to prove for real running time.",
        ],
      },
      {
        h: "How a quantum computer calls an oracle",
        p: [
          "A classical call takes an input x and returns f(x). A quantum computer needs a reversible version, because quantum gates are reversible. The standard form uses two registers: an input register holding x and an answer register holding a bit y. The oracle maps |x⟩|y⟩ to |x⟩|y ⊕ f(x)⟩, where ⊕ is addition modulo 2. The input is left alone, and f(x) is added into the answer.",
          "Nothing stops you from feeding the oracle a superposition of inputs. If the input register holds a sum of many x values, the oracle acts on all of them in one call and returns a state in which each x is paired with its own f(x). That is the sense in which a quantum computer evaluates f on many inputs at once. It is not yet a useful answer, because measuring gives only one pair. The three algorithms in this lab show how to arrange interference so that a single call yields a global property of f.",
        ],
        formula: ["|x⟩|y⟩  →  |x⟩|y ⊕ f(x)⟩"],
      },
      {
        h: "Three problems, three promises",
        p: ["Each problem comes with a promise about f. The algorithm may rely on the promise, and nothing is claimed if the promise is broken."],
        list: [
          "Deutsch–Jozsa: f takes n bits to one bit and is either constant (the same answer for every input) or balanced (0 for exactly half the inputs and 1 for the other half). Decide which.",
          "Bernstein–Vazirani: f(x) = s·x ⊕ b for a hidden string s. Find s.",
          "Simon: f takes n bits to n bits and f(x) = f(x ⊕ s) for a hidden non-zero s, with no other collisions. Find s.",
        ],
      },
      {
        h: "What the lab counts",
        p: [
          "The Query counts tab shows how many oracle calls a classical algorithm needs against a quantum one for each problem. Treat those numbers as statements about this model, not about real computers. The guide on what a query advantage does and does not mean explains the limits.",
        ],
        callout: "Query complexity counts calls to the box. It says nothing about how long the box takes to run, or how hard it is to build.",
      },
    ],
    tryIt: [
      { label: "Open the Query counts tab", href: "/oracle-algorithms-lab" },
      { label: "Dictionary: quantum oracle", href: "/dictionary/quantum-oracle" },
      { label: "Build a Grover oracle", href: "/grovers-builder/building-the-oracle" },
    ],
    faq: [
      { q: "Is an oracle a real device?", a: "No. It is a modelling device. In practice the oracle is a circuit you build from the problem’s own data, and building it costs time that the query count ignores." },
      { q: "Why must the oracle be reversible?", a: "Quantum evolution is reversible, so a quantum oracle must be too. Writing f(x) into a separate answer register, instead of overwriting x, keeps the map reversible." },
    ],
    related: ["phase-kickback-explained", "what-a-query-advantage-does-not-mean"],
  },
  {
    slug: "phase-kickback-explained",
    title: "Phase kickback: how an oracle writes its answer into signs",
    summary: "Put the answer qubit in the minus state and the oracle stops changing it. Instead it flips the sign of every input where f is 1. That one trick powers all three algorithms.",
    minutes: 8,
    sections: [
      {
        h: "The two-line calculation",
        p: [
          "Take the answer qubit in the state |−⟩ = (|0⟩ − |1⟩)/√2. Adding a bit c into it with ⊕ gives |c⊕0⟩ − |c⊕1⟩ over √2. If c is 0 nothing changes. If c is 1 the two terms swap and the state becomes (|1⟩ − |0⟩)/√2, which is −|−⟩. So the oracle’s effect on the answer qubit is just a factor of (−1)^c.",
          "Now apply this to the oracle with c = f(x). The input is |x⟩, the answer qubit is |−⟩, and the oracle returns (−1)^f(x) |x⟩|−⟩. The answer qubit is unchanged and the sign has moved, or kicked back, onto the input register. For a superposition of inputs the sign attaches to each term separately.",
        ],
        formula: ["U_f |x⟩|−⟩  =  (−1)^f(x) |x⟩|−⟩", "U_f ( Σ_x a_x |x⟩ ) |−⟩  =  ( Σ_x (−1)^f(x) a_x |x⟩ ) |−⟩"],
      },
      {
        h: "Why this is useful",
        p: [
          "A sign on a basis state cannot be seen by measuring that state: the chances are the same. But a sign changes how the terms interfere when another Hadamard layer mixes them. The algorithms encode the property of f they want in a pattern of signs across all inputs, then use a Hadamard layer to turn the sign pattern into a measurable pattern of chances.",
          "The lab’s Deutsch–Jozsa tab shows this directly. At the Hadamard step every input has the same positive amplitude. At the oracle step the amplitudes of inputs where f is 1 turn negative, and nothing else changes. The last step reveals the pattern.",
        ],
      },
      {
        h: "Getting the minus state",
        p: [
          "The answer qubit starts in |0⟩. An X gate makes it |1⟩, and a Hadamard makes it |−⟩. That is why the lab’s first two steps are Start and Flip answer qubit, and why the Hadamard step touches every qubit including the last.",
        ],
      },
      {
        h: "A picture in three lines",
        list: [
          "Before the oracle: all amplitudes equal, 1/√N each, all positive.",
          "After the oracle: amplitude of x is (−1)^f(x)/√N.",
          "After the final Hadamards: amplitude of z is (1/N) Σ_x (−1)^(f(x) + x·z).",
        ],
        callout: "Phase kickback is also what lets Grover’s algorithm mark a solution and what lets phase estimation read an eigenvalue. It is the most reused trick in the subject.",
      },
    ],
    tryIt: [
      { label: "Step through Deutsch–Jozsa", href: "/oracle-algorithms-lab" },
      { label: "Dictionary: phase kickback", href: "/dictionary/phase-kickback" },
      { label: "Dictionary: Hadamard gate", href: "/dictionary/hadamard-gate" },
    ],
    faq: [
      { q: "Does the answer qubit really not change?", a: "Right: it stays in |−⟩ throughout. That is what lets the sign be attributed entirely to the input register." },
      { q: "Is the sign a global phase?", a: "A single overall sign would be. Here each basis state gets its own sign, so the signs are relative phases, which interference can reveal." },
    ],
    related: ["deutsch-jozsa-step-by-step", "what-is-a-quantum-oracle"],
  },
  {
    slug: "deutsch-jozsa-step-by-step",
    title: "Deutsch–Jozsa step by step: one query to tell constant from balanced",
    summary: "Follow the amplitudes through the five steps, see why the chance of 00…0 is exactly 1 or 0 under the promise, and what happens when the promise is broken.",
    minutes: 10,
    sections: [
      {
        h: "The problem",
        p: [
          "A function f takes n bits to one bit. It is promised to be constant, giving the same output for every input, or balanced, giving 0 for exactly half the inputs and 1 for the other half. A classical algorithm must query inputs one at a time. To be certain, it needs 2^(n−1) + 1 queries in the worst case, because the first 2^(n−1) answers could all agree even for a balanced function. The quantum circuit asks once.",
        ],
      },
      {
        h: "The circuit, five steps",
        list: [
          "Start with n input qubits in |0⟩ and one answer qubit in |0⟩.",
          "Flip the answer qubit with X so that it is |1⟩.",
          "Apply Hadamard to every qubit. The inputs are an equal superposition of all x, and the answer qubit is |−⟩.",
          "Call the oracle once. By phase kickback, each x picks up the sign (−1)^f(x).",
          "Apply Hadamard to the n input qubits and measure them.",
        ],
        callout: "Use Back and Next in the lab’s Deutsch–Jozsa tab to walk through these steps. The table shows the input amplitudes at each stage.",
      },
      {
        h: "Why the answer is clean",
        p: [
          "After the last Hadamards the amplitude of the all-zeros string is the average of the signs: (1/N) Σ_x (−1)^f(x), where N = 2^n. If f is constant, every sign is the same and the average is +1 or −1, so the chance of reading 00…0 is 100 percent. If f is balanced, half the signs are +1 and half are −1, the average is 0, and the chance of 00…0 is exactly 0. Any other reading means balanced.",
          "That is the whole algorithm. The decision rule is: read the input register; if it is all zeros the function is constant, otherwise balanced.",
        ],
        formula: ["amplitude of 00…0  =  (1/N) Σ_x (−1)^f(x)", "chance of 00…0  =  | (N₀ − N₁) / N |²,  where N₀, N₁ count inputs with f = 0, 1"],
      },
      {
        h: "Worked example with three bits",
        table: "dj",
        p: ["The table is computed by the same simulator as the lab. The first two rows are constant and give 100 percent. The other rows are balanced and give 0 percent. A balanced function can be very different from another one, and the circuit does not care."],
      },
      {
        h: "When the promise is broken",
        p: [
          "Click cells in the lab’s truth table so that f has, say, three ones among eight inputs. The chance of 000 is now neither 0 nor 1. It equals ((N₀ − N₁)/N)², here (2/8)² = 6.25 percent. The circuit still runs, but its answer no longer settles anything, because the algorithm was only designed to decide between the two promised cases.",
          "This is a general feature of promise problems. A quantum algorithm can be far better than a classical one on the promised inputs and give no useful guarantee outside them.",
        ],
      },
      {
        h: "History note",
        p: [
          "Deutsch posed the one-bit version in 1985, and Deutsch and Jozsa generalised it in 1992. The compact one-query circuit used here is usually credited to Cleve, Ekert, Macchiavello and Mosca in 1998. See the sources at the foot of the lab page.",
        ],
      },
    ],
    tryIt: [
      { label: "Open the Deutsch–Jozsa tab", href: "/oracle-algorithms-lab" },
      { label: "Algorithm page: Deutsch–Jozsa", href: "/algorithms/deutsch-jozsa" },
      { label: "Circuit Builder example", href: "/circuit-builder/examples/deutsch-jozsa" },
    ],
    faq: [
      { q: "Why 2^(n−1) + 1 classical queries?", a: "A balanced function has 2^(n−1) zeros and 2^(n−1) ones. You could see 2^(n−1) equal answers and still be unsure. The next query settles it." },
      { q: "Does the circuit work for any balanced function?", a: "Yes. The amplitude of 00…0 depends only on how many inputs map to 0 and how many to 1, and balanced means those counts are equal." },
    ],
    related: ["phase-kickback-explained", "what-a-query-advantage-does-not-mean"],
  },
  {
    slug: "bernstein-vazirani-step-by-step",
    title: "Bernstein–Vazirani step by step: reading a hidden string in one query",
    summary: "The same circuit as Deutsch–Jozsa, applied to a different promise, returns a whole n-bit secret with certainty. See why the Hadamard layer is a decoder.",
    minutes: 9,
    sections: [
      {
        h: "The problem",
        p: [
          "A hidden string s of n bits defines f(x) = s·x ⊕ b, where s·x is the parity of the bits of x at the positions where s has a 1, and b is a constant bit. You may query f. Find s. A classical algorithm can read s one bit at a time by querying the n inputs with a single 1. If b is known to be 0, that costs n queries. If b is unknown, one more query, at x = 0, reveals it. The quantum circuit needs one query for any b.",
        ],
      },
      {
        h: "Why the circuit works",
        p: [
          "The circuit is identical to the Deutsch–Jozsa circuit. After the oracle, the input register holds the signs (−1)^(s·x ⊕ b), which equal (−1)^b times (−1)^(s·x). The factor (−1)^b is one sign for the whole register, so it is a global phase and cannot be detected. What remains is the state in which the amplitude of x has sign (−1)^(s·x).",
          "That state is exactly what a Hadamard layer produces when applied to the basis state |s⟩. Hadamards are their own inverse, so applying them again returns |s⟩. Measuring the input register reads s with 100 percent probability.",
        ],
        formula: ["H^⊗n |s⟩  =  (1/√N) Σ_x (−1)^(s·x) |x⟩", "so  H^⊗n [ (1/√N) Σ_x (−1)^(s·x) |x⟩ ]  =  |s⟩"],
      },
      {
        h: "Why the offset b does not matter",
        p: [
          "Flip the offset button in the lab’s Bernstein–Vazirani tab. The chance of reading s stays at 100 percent. The quantum state changes only by an overall sign, which no measurement can see, so b is invisible to the algorithm. Classically, b matters because it shifts every answer.",
        ],
        table: "bv",
      },
      {
        h: "The classical side, in the lab",
        p: [
          "The table on the right of the tab shows the classical method. It queries f at 00…0 to learn b, then at each one-hot string. The answer at a one-hot string e_i is s_i ⊕ b, so s_i is that answer XOR the answer at zero. The lab counts n + 1 queries when b is unknown.",
        ],
      },
      {
        h: "What to take from it",
        list: [
          "The Hadamard layer acts as a decoder from signs back to a bit string.",
          "One query returns n bits, but you must know in advance that f has the linear form.",
          "Bernstein and Vazirani used this problem to show that a quantum machine can differ from a classical one in a precise complexity-theoretic sense, relative to an oracle.",
        ],
        callout: "The speed-up is n queries to 1. That is a polynomial gap, not an exponential one, and a randomised classical algorithm cannot close it either, because each query returns one bit while the answer has n.",
      },
    ],
    tryIt: [
      { label: "Open the Bernstein–Vazirani tab", href: "/oracle-algorithms-lab" },
      { label: "Algorithm page: Bernstein–Vazirani", href: "/algorithms/bernstein-vazirani" },
      { label: "Circuit Builder example", href: "/circuit-builder/examples/bernstein-vazirani" },
    ],
    faq: [
      { q: "Is Bernstein–Vazirani really faster than classical?", a: "In query count, yes: 1 against n. Each classical query returns a single bit and the secret has n bits, so no classical method, randomised or not, can do it in fewer than about n queries." },
      { q: "What if f is not linear?", a: "Then the promise is broken and the output is not a reliable secret. The lab does not model that case." },
    ],
    related: ["deutsch-jozsa-step-by-step", "simons-algorithm-step-by-step"],
  },
  {
    slug: "simons-algorithm-step-by-step",
    title: "Simon’s algorithm step by step: finding a hidden period",
    summary: "Each run of the circuit yields a random string orthogonal to the secret. Collect about n of them, solve a small linear system, and the secret appears. Classically this takes exponentially many queries.",
    minutes: 11,
    sections: [
      {
        h: "The problem",
        p: [
          "A function f takes n bits to n bits. It is promised that there is a hidden non-zero string s such that f(x) = f(y) exactly when y = x or y = x ⊕ s. So f is two-to-one, and the two inputs that share an output differ by s. Find s.",
          "Classically the only way in is to find a collision: two inputs with the same output. Their XOR is s. With N = 2^n possible inputs, a random search needs on the order of 2^(n/2) queries before a collision appears, the same effect as the birthday problem.",
        ],
        table: "simon",
      },
      {
        h: "The circuit",
        list: [
          "Two registers of n qubits, both starting at 0.",
          "Hadamard on the first register: an equal superposition of all x.",
          "Call the oracle, which writes f(x) into the second register: Σ_x |x⟩|f(x)⟩.",
          "Hadamard on the first register again, then measure it. (The second register can be measured or ignored. The lab ignores it, and the result for the first register is the same.)",
        ],
      },
      {
        h: "Why every reading is orthogonal to s",
        p: [
          "Imagine measuring the second register first and seeing some value v. The first register collapses to the two inputs that give v, which are x and x ⊕ s: the state (|x⟩ + |x ⊕ s⟩)/√2. The Hadamard layer turns this into a sum over y of ((−1)^(x·y) + (−1)^((x⊕s)·y)) |y⟩, up to normalisation. The two terms cancel when s·y is 1, and add when s·y is 0.",
          "So only strings y with s·y = 0 (mod 2) can appear, and each of the N/2 such strings appears with chance 2/N. The right-hand table above shows this for n = 3 and s = 101: four readings are possible, each with 25 percent, and the other four never occur.",
        ],
        formula: ["only y with  y·s ≡ 0 (mod 2)  can be read,  each with chance 2/N"],
      },
      {
        h: "Solving for s",
        p: [
          "Each reading y gives one linear equation over the two-element field: y·s = 0. A reading of all zeros carries no information. You need n − 1 independent equations to pin s down to one non-zero value. Gaussian elimination over bits does it, and the lab shows the shortcut that is feasible at small n: check every non-zero candidate against the equations and list the survivors.",
          "How many runs are needed? The readings are uniform on an (n − 1)-dimensional space, so the expected number of runs until they span it is the sum over i from 0 to n − 2 of 1/(1 − 2^(i − (n − 1))). That sum is about n − 1 plus a small constant, and the Query counts tab prints it. This page’s own arithmetic: for n = 4 it is about 4.48 runs.",
        ],
      },
      {
        h: "Why this matters historically",
        p: [
          "Simon’s 1994 result is an exponential separation in query count between quantum and bounded-error classical algorithms, for a problem with a clean mathematical form. Its structure, a period hidden in a function and found by Fourier-style interference, directly inspired Shor’s algorithm, which finds periods of a different function and so factors integers.",
        ],
        callout: "Try it: set n = 4, press Run once five times, and watch the candidate list shrink. Then press New hidden function and see that the pattern of readings stays orthogonal to the same s.",
      },
    ],
    tryIt: [
      { label: "Open the Simon tab", href: "/oracle-algorithms-lab" },
      { label: "Algorithm page: Simon’s algorithm", href: "/algorithms/simons-algorithm" },
      { label: "Lesson: Simon’s algorithm explained", href: "/learn/simons-algorithm-explained" },
    ],
    faq: [
      { q: "Why is the classical cost about 2^(n/2)?", a: "You need to find two inputs that collide. With k queries you have about k²/2 pairs, and each pair collides with chance about 1/2^n, so you need k near 2^(n/2)." },
      { q: "Does Simon’s algorithm break encryption?", a: "No. It solves an artificial problem with an oracle. It matters because the same idea, period finding, powers Shor’s algorithm for factoring." },
    ],
    related: ["bernstein-vazirani-step-by-step", "classical-vs-quantum-query-counts"],
  },
  {
    slug: "classical-vs-quantum-query-counts",
    title: "Classical against quantum query counts: reading the scaling table",
    summary: "How many oracle calls each problem needs as n grows, with the exact formulas used by the lab and the one place where an estimate replaces an exact count.",
    minutes: 8,
    sections: [
      {
        h: "The three counts",
        table: "scaling",
        p: [
          "Deutsch–Jozsa classical cost is 2^(n−1) + 1 for a guaranteed answer. Bernstein–Vazirani classical cost is n queries when the offset is known and n + 1 when it is not. Simon classical cost grows like 2^(n/2). The quantum costs are 1, 1 and about n − 1 plus a small constant respectively.",
        ],
      },
      {
        h: "Exact versus estimated",
        list: [
          "Deutsch–Jozsa classical: exact worst case. A balanced function can hide behind 2^(n−1) equal answers.",
          "Bernstein–Vazirani classical: exact lower bound of n, since each answer is one bit and the secret has n bits.",
          "Simon classical: an order of growth, not an exact count. The lab shows a union-bound estimate: k queries make k(k−1)/2 pairs, each equal to s with chance 1/(2^n − 1), so the chance of a hit is at most that ratio. This page’s own arithmetic.",
          "Simon quantum: an exact expected value of runs under the uniform model, from the sum in the Simon guide.",
        ],
      },
      {
        h: "Reading growth, not size",
        p: [
          "At n = 32 the Deutsch–Jozsa classical count is over two billion queries and the quantum count is one. That makes a dramatic table, but remember that the model charges nothing for the oracle. A 32-bit oracle that must also be run in superposition is a circuit with its own cost.",
          "The gap that matters most for the history of the subject is Simon’s. It is exponential, it holds against any classical algorithm that errs with small probability, and its mechanism generalised. The Deutsch–Jozsa gap is exponential only against deterministic classical algorithms, as the next guide explains.",
        ],
      },
      {
        h: "Using the slider",
        p: [
          "In the lab’s Query counts tab, drag n from 2 to 40. The Deutsch–Jozsa row doubles with each step. The Bernstein–Vazirani row climbs by one. The Simon row grows by a factor of about 1.41 per step, the square root of two. Those three growth rates, exponential, linear and square-root-of-exponential, are the real content of the table.",
        ],
      },
    ],
    tryIt: [
      { label: "Open the Query counts tab", href: "/oracle-algorithms-lab" },
      { label: "Quantum vs classical race", href: "/race" },
    ],
    faq: [
      { q: "Why is Simon’s classical cost not exact?", a: "It depends on the search strategy and on the function. The 2^(n/2) figure is the standard order of growth for random search, not an exact formula." },
      { q: "Are these counts the speed-up of a real computer?", a: "No. They count oracle calls only. Real speed-ups depend on the cost of building and running the oracle and on the hardware." },
    ],
    related: ["what-a-query-advantage-does-not-mean", "simons-algorithm-step-by-step"],
  },
  {
    slug: "what-a-query-advantage-does-not-mean",
    title: "What a query advantage does and does not mean",
    summary: "Deutsch–Jozsa looks exponential but a randomised classical algorithm solves it in a few queries. Here is the honest reading of all three results.",
    minutes: 9,
    sections: [
      {
        h: "The randomised classical answer to Deutsch–Jozsa",
        p: [
          "The exponential cost of Deutsch–Jozsa applies to a classical algorithm that must be certain. Allow a small chance of error and the picture changes. Query k distinct random inputs. If the answers differ, f is balanced for certain. If they all agree, guess constant. The only way to be wrong is for a balanced function to return the same bit k times in a row.",
          "That chance is at most 2^(1−k), and it falls quickly. The table gives exact values from the product formula. After ten queries the chance of error is below 0.2 percent for every n, and after twenty it is below two in a million.",
        ],
        table: "fooled",
      },
      {
        h: "So what does Deutsch–Jozsa show?",
        p: [
          "It shows a gap between a quantum algorithm and a deterministic classical one with zero error. That is a real mathematical difference, and it was the first of its kind. It does not show a practical speed-up, because a randomised classical algorithm with a tiny error rate nearly matches it. This is why the later problems in the lab matter more.",
        ],
      },
      {
        h: "Bernstein–Vazirani and Simon are stronger",
        list: [
          "Bernstein–Vazirani: any classical algorithm, randomised or not, needs about n queries, because each query reveals one bit and the secret has n bits. The gap is n against 1.",
          "Simon: any classical algorithm that errs with small probability needs exponentially many queries, about 2^(n/2). The quantum algorithm needs about n. This is an exponential separation that survives randomisation.",
        ],
      },
      {
        h: "What no query result says",
        list: [
          "It does not say the oracle is cheap. You must build the oracle as a circuit, and its size counts in real time.",
          "It does not say the same advantage exists for a problem with no oracle. Real problems come with their own structure and their own best classical algorithms.",
          "It does not say today’s hardware can run the circuit at useful sizes. These circuits are small and are easy to run on a simulator. Hardware needs error control to scale them.",
          "It does not say the promise holds in practice. Outside the promise the answer is not guaranteed.",
        ],
        callout: "A query advantage is a clean proof that quantum computation can differ from classical in a model. It is not a forecast about any product.",
      },
      {
        h: "Why teach them anyway",
        p: [
          "These three algorithms are the cleanest places to see the ingredients of larger ones: superposition over inputs, phase kickback, and interference through a Hadamard layer. Simon’s idea of finding a hidden period by sampling and solving linear equations leads straight to Shor’s algorithm. Learning the small cases makes the large ones readable.",
        ],
      },
    ],
    tryIt: [
      { label: "Try the classical slider in the Deutsch–Jozsa tab", href: "/oracle-algorithms-lab" },
      { label: "Algorithm page: Shor’s algorithm", href: "/algorithms/shors-algorithm" },
      { label: "Dictionary: quantum Fourier transform", href: "/dictionary/quantum-fourier-transform" },
    ],
    faq: [
      { q: "Is Deutsch–Jozsa useless, then?", a: "It is not a practical algorithm, but it is a clear teaching case and the historical first example of a quantum advantage in a model." },
      { q: "Which of the three is the strongest result?", a: "Simon’s, because the separation is exponential even against randomised classical algorithms." },
    ],
    related: ["classical-vs-quantum-query-counts", "deutsch-jozsa-step-by-step"],
  },
  {
    slug: "run-oracle-algorithms-in-code",
    title: "Running Deutsch–Jozsa and Bernstein–Vazirani in code",
    summary: "Short Qiskit sketches of the circuits in this lab, labelled clearly as not run here, and a checklist for verifying them against the lab’s numbers.",
    minutes: 7,
    sections: [
      {
        h: "What the lab guarantees, and what these sketches do not",
        p: [
          "The simulator in the lab is exact and was tested for every case on this page: constant and balanced functions for n from 2 to 6, every Bernstein–Vazirani secret on a grid of sizes, and every Simon secret for n from 2 to 5. The code below is a sketch written for readers who want to reproduce the circuits in a framework. It was not run when this page was written, so check it against your installed version. Qiskit changes its interfaces often.",
        ],
        callout: "Code on this page is labelled not run. The numbers in the tables are computed by the lab’s own simulator.",
      },
      {
        h: "Bernstein–Vazirani in Qiskit, sketch (not run)",
        formula: [
          "from qiskit import QuantumCircuit",
          "s = '10110'                      # the secret, written with qubit 0 on the right",
          "n = len(s)",
          "qc = QuantumCircuit(n + 1, n)",
          "qc.x(n); qc.h(range(n + 1))      # answer qubit in |−>, inputs in uniform superposition",
          "for i, bit in enumerate(reversed(s)):",
          "    if bit == '1': qc.cx(i, n)   # the oracle: add s·x into the answer qubit",
          "qc.h(range(n))",
          "qc.measure(range(n), range(n))",
        ],
        p: ["Qiskit orders bits with qubit 0 on the right of a printed string, which is why the secret is reversed. In the lab, bit 1 is on the left. Mismatched ordering is the most common reason a hand-written circuit appears to return the wrong secret."],
      },
      {
        h: "Deutsch–Jozsa with a balanced oracle, sketch (not run)",
        formula: [
          "qc = QuantumCircuit(n + 1, n)",
          "qc.x(n); qc.h(range(n + 1))",
          "qc.cx(0, n)                      # balanced oracle: f(x) = first bit of x (qubit 0 here)",
          "qc.h(range(n))",
          "qc.measure(range(n), range(n))",
          "# Expect a reading other than all zeros every time.",
        ],
        p: ["For a constant oracle, apply nothing for f = 0 or X on the answer qubit for f = 1, and expect all zeros every time."],
      },
      {
        h: "A checklist for comparing with the lab",
        list: [
          "Bit order: decide which end is qubit 0 before you compare strings.",
          "Count shots: with a perfect simulator a Bernstein–Vazirani run returns the secret every time. A single wrong reading means a circuit or ordering mistake.",
          "Deutsch–Jozsa: every constant oracle gives all zeros and every balanced oracle gives a non-zero reading.",
          "Simon: every reading y must satisfy y·s = 0 modulo 2.",
          "Noise: a real device will return wrong readings. The Noise Lab shows how errors accumulate.",
        ],
      },
      {
        h: "Where to go next",
        p: [
          "The Circuit Builder has ready-made examples for both algorithms, and the Circuit Converter can translate a circuit between frameworks. For a longer walk-through in code, see the lesson on Qiskit, Deutsch–Jozsa and Bernstein–Vazirani.",
        ],
      },
    ],
    tryIt: [
      { label: "Lesson: Qiskit Deutsch–Jozsa and Bernstein–Vazirani", href: "/learn/qiskit-deutsch-jozsa-bernstein-vazirani" },
      { label: "Circuit Builder: Deutsch–Jozsa example", href: "/circuit-builder/examples/deutsch-jozsa" },
      { label: "Circuit Converter", href: "/quantum-circuit-converter" },
      { label: "Noise and Decoherence Lab", href: "/quantum-noise-lab" },
    ],
    faq: [
      { q: "Why is my circuit returning the reversed secret?", a: "Almost always bit ordering. Qiskit prints qubit 0 on the right, while the lab prints the first bit on the left." },
      { q: "Can I run these on real hardware?", a: "Small versions can be run, but readings will contain errors. The ideal results in this lab show what a noise-free machine returns." },
    ],
    related: ["bernstein-vazirani-step-by-step", "deutsch-jozsa-step-by-step"],
  },
];
