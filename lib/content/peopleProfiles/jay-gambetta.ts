import type { Person } from "../people";

export const person: Person = {
  slug: "jay-gambetta",
  name: "Jay Gambetta",
  nationality:
    "Not given in the sources checked (PhD from Griffith University, Australia; later work at the University of Waterloo in Canada and at IBM in the United States)",
  field:
    "Superconducting quantum computing: qubit control and measurement theory, gate benchmarking, error mitigation, system-level metrics and quantum software",
  affiliations: [
    "IBM Research (Director of IBM Research from 1 October 2025; IBM Fellow since 2018)",
    "IBM Quantum (Vice President before becoming Director of Research; start and end dates not given in the sources checked)",
    "MIT-IBM Computing Research Lab (IBM chair; start date not given in the sources checked)",
    "Institute for Quantum Computing, University of Waterloo (postdoctoral fellow, then research assistant professor from October 2010)",
    "Griffith University, Australia (PhD in physics; year not given in the sources checked)",
  ],
  era: "modern",
  shortBio:
    "Physicist who co-wrote the derivative pulse correction against qubit leakage and the quantum volume metric, led IBM Quantum and became Director of IBM Research in 2025.",
  whyTheyMatter:
    "Jay Gambetta’s papers sit at the points where a superconducting qubit stops being a physics experiment and becomes a machine part. In 2006 he helped explain how reading a qubit through a microwave resonator disturbs it. In 2009 he co-wrote a one-line recipe, a second control signal equal to the time derivative of the first, that keeps fast pulses from pushing a transmon out of its two working levels. In 2010 he helped make randomized benchmarking robust, and in 2016 he co-proposed two error-mitigation methods. He then co-defined quantum volume, led IBM Quantum through its cloud service, Qiskit and public roadmaps, and in October 2025 took charge of all of IBM Research.",
  life: [
    { year: "Undated", event: "Receives a PhD in physics from Griffith University in Australia, according to his IBM Research and IBM Newsroom profiles, which give no year." },
    { year: "2006", event: "On 13 February, posts “Qubit-photon interactions in a cavity: Measurement induced dephasing and number splitting” with A. Blais, D. I. Schuster, A. Wallraff and others including M. H. Devoret, S. M. Girvin and R. J. Schoelkopf; it appears in Physical Review A volume 74." },
    { year: "2009", event: "On 5 January, posts “Simple pulses for elimination of leakage in weakly nonlinear qubits” with F. Motzoi, P. Rebentrost and F. K. Wilhelm; it is published in Physical Review Letters 103, 110501." },
    { year: "2010", event: "A paper on detecting microwave photons with minimal disturbance, on which he is a co-author, is covered in the June issue of Nature Physics, according to the University of Waterloo’s Institute for Quantum Computing (IQC)." },
    { year: "2010", event: "On 19 September, posts “Robust randomized benchmarking of quantum processes” with Easwar Magesan and Joseph Emerson; it is published in Physical Review Letters 106, 180504." },
    { year: "2010", event: "In the September issue of Nature, he and former Yale colleagues report three-qubit entanglement in a superconducting circuit, as described by IQC." },
    { year: "2010", event: "In October, moves from a postdoctoral fellowship at IQC to a research assistant professorship there (IQC news item dated 8 October 2010)." },
    { year: "2016", event: "On 4 May, IBM opens the IBM Quantum Experience, a five-qubit superconducting processor on the cloud; IBM’s release pictures him using it, and a 2021 IBM blog says he and Jerry Chow made the decision to put a processor on the cloud." },
    { year: "2016", event: "On 6 December, posts “Error mitigation for short-depth quantum circuits” with Kristan Temme and Sergey Bravyi; it is published in Physical Review Letters 119, 180509." },
    { year: "2018", event: "Named an IBM Fellow “for his leadership in advancing superconducting quantum computing”, according to IBM Newsroom." },
    { year: "2019", event: "On 20 September, “Validating quantum computers using randomized model circuits” by Cross, Bishop, Sheldon, Nation and Gambetta is published in Physical Review A, defining quantum volume and reporting values up to 16." },
    { year: "2020", event: "On 15 September, publishes IBM’s processor roadmap on the IBM Quantum blog, planning a 1,121-qubit Condor processor for 2023 and reporting a quantum volume of 64 on a 27-qubit Falcon processor." },
    { year: "2021", event: "An IBM blog post of 4 May marking five years of cloud access describes him as an IBM Fellow and VP of Quantum Computing." },
    { year: "2025", event: "On 10 June, IBM announces a plan for Starling, a fault-tolerant machine with 200 logical qubits by 2029, built on quantum low-density parity-check codes." },
    { year: "2025", event: "On 30 September, IBM announces that he will become Director of IBM Research from 1 October 2025, reporting to Chairman and CEO Arvind Krishna, after Darío Gil’s move to the US Department of Energy." },
  ],
  story: [
    {
      heading: "What the public record says about his training",
      paras: [
        "The opened sources say less about Jay Gambetta’s early life than many readers might expect. IBM’s research profile and its newsroom biography both say that he holds a PhD in physics from Griffith University in Australia. Neither gives the year of the degree, the title of the thesis or the name of his supervisor, and neither gives a birth year or a birthplace. This profile therefore leaves those details out rather than filling them from secondary sites. His nationality is also not stated on any page we opened, so the field above says only where he studied and worked.",
        "What the record does show is the shape of his research from 2006 onward. His first widely cited papers in this period are theoretical studies written with experimental groups. The 2006 paper on measurement-induced dephasing has an author list that mixes theorists and experimentalists, including A. Blais, D. I. Schuster, A. Wallraff, M. H. Devoret, S. M. Girvin and R. J. Schoelkopf. By 2010 the University of Waterloo’s Institute for Quantum Computing (IQC) was describing him as a former postdoctoral fellow there who had just started as a research assistant professor, and it called his co-authors on a 2010 Nature paper his “former colleagues at Yale”. The IQC article does not give his title or dates at Yale, so this profile does not either.",
        "That mix matters for understanding his later career. A theorist who works beside the people building the chips learns which questions decide whether a device works: how fast a gate can be, how badly a measurement disturbs the qubit, how to tell whether a new calibration has actually improved anything. Each of his best-known papers answers one of those practical questions with a formula or a protocol that an experimental group can use the next week.",
        "IBM’s profile says he has worked in quantum information science for more than two decades, across theory and engineering, and lists his interests as quantum error correction, superconducting qubits, quantum algorithms and scalable quantum architecture. IBM also gives figures for his output: more than 130 scientific publications and more than 50,000 citations. Those are IBM’s numbers, and we have not counted them independently.",
      ],
    },
    {
      heading: "Reading a qubit through a resonator: the 2006 dephasing paper",
      paras: [
        "In circuit quantum electrodynamics, a superconducting qubit is coupled to a microwave resonator, a small on-chip circuit that holds photons at one frequency. When the qubit and resonator are tuned far apart, they cannot swap energy, but each still shifts the other’s frequency. The resonator’s frequency depends slightly on whether the qubit is in 0 or 1, so sending a weak microwave tone through the resonator and looking at the phase of what comes out reads the qubit without directly absorbing its energy. This is dispersive readout, the standard way superconducting qubits are measured today.",
        "The shift works in the other direction as well. Every photon in the resonator moves the qubit’s frequency by a fixed amount, an effect called the ac Stark shift. A resonator driven by a classical tone does not hold an exact number of photons: the number fluctuates. So during a measurement the qubit’s frequency wanders, and a qubit whose frequency wanders loses its phase. This is measurement-induced dephasing, and it is not a flaw in the setup. It is the physical price of learning which state the qubit is in.",
        "Gambetta and his co-authors worked out the qubit’s spectrum in this situation and compared their predictions with an earlier experiment by Schuster and colleagues published in 2005. The predicted line shapes agreed well with the measured ones. They also predicted something new. If the shift per photon is much larger than both the resonator’s decay rate and the qubit’s own linewidth, the qubit spectrum should break into separate peaks, one for each photon number in the resonator. That regime, called the strong dispersive limit, turns the qubit into a photon counter, and it later became a tool for measuring the quantum state of microwave light.",
        "For a hardware designer, the lesson is a trade-off. A stronger measurement tone gives a faster, cleaner readout but dephases the qubit faster. Readout chains on today’s processors are designed around this balance, and the worked example below shows how quickly the effect acts with ordinary textbook parameters.",
      ],
      worked: {
        title: "How fast does a measurement dephase a qubit? (illustrative textbook numbers)",
        steps: [
          "In the weak dispersive regime, a standard result gives the measurement-induced dephasing rate as Γ = 8χ²n̄/κ, where χ is the dispersive shift, n̄ the mean photon number in the resonator and κ the resonator’s decay rate (all as angular rates).",
          "Take χ/2π = 1 MHz, so χ = 2π × 10⁶ ≈ 6.28 × 10⁶ per second, and χ² ≈ 3.95 × 10¹³ per second squared.",
          "Take κ/2π = 5 MHz, so κ ≈ 3.14 × 10⁷ per second, and a mean photon number n̄ = 2.",
          "Then Γ = 8 × 3.95 × 10¹³ × 2 ÷ 3.14 × 10⁷ ≈ 2.0 × 10⁷ per second.",
          "The dephasing time is 1/Γ ≈ 50 nanoseconds. A qubit being measured loses its phase in tens of nanoseconds, which is why readout tones are switched on only when a result is wanted.",
          "If 2χ were instead 10 MHz while κ stayed near 1 MHz, the qubit line would split into peaks about 10 MHz apart for 0, 1, 2 photons: the number splitting the 2006 paper predicted.",
        ],
      },
    },
    {
      heading: "Waterloo, Yale colleagues and the 2010 papers",
      paras: [
        "On 8 October 2010 IQC published a short news item about Gambetta. It said he had been a postdoctoral fellow at the institute and had started a research assistant professorship there that month. It also pointed to two papers from that year on which he was a co-author.",
        "The first, covered in the June issue of Nature Physics, dealt with detecting photons in microwave circuits while disturbing them as little as possible. In the language of measurement theory this is a quantum non-demolition measurement: you learn how many photons are present without destroying them, so you can measure again and get the same answer. It follows directly from the 2006 work, because the same dispersive coupling that lets a resonator read a qubit also lets a qubit read a resonator. IQC described the technique as an important step for quantum communications.",
        "The second, in the September issue of Nature, was an experiment with his former Yale colleagues that entangled three superconducting qubits. IQC placed this in a sequence: one qubit in 2007, a second in 2009, and now a third. Gambetta was quoted as saying, “It definitely opens the door to show it’s possible to scale these systems up to more and more qubits.”",
        "Three entangled qubits sounds modest next to today’s chips with more than a hundred qubits, but in 2010 it addressed a real doubt. Superconducting qubits were known to lose coherence quickly, and many researchers wondered whether gates could be made accurate enough to build entanglement across several qubits before it decayed. Each additional entangled qubit was evidence that the control and measurement theory, including the kind of work Gambetta was doing on readout and pulses, matched what happened in real devices.",
        "The same year he co-wrote the robust randomized benchmarking paper with Easwar Magesan and Joseph Emerson, both of whom are named on its arXiv page. That paper, discussed below, gave experimental groups a way to put one trustworthy number on the quality of their gates. Taken together, the 2010 papers show a theorist working on three linked questions at once: how to read a qubit, how to drive it, and how to measure whether the driving is any good.",
      ],
    },
    {
      heading: "Why weakly nonlinear qubits leak",
      paras: [
        "A transmon, the most common superconducting qubit, is not a true two-level system. It is a nonlinear oscillator with a ladder of energy levels. The qubit uses the bottom two rungs, 0 and 1, but rung 2 sits just above. If the ladder were evenly spaced, any pulse that drove the 0 to 1 transition would drive 1 to 2 equally well, and the qubit would be useless. The Josephson junction makes the ladder uneven: the 1 to 2 gap is smaller than the 0 to 1 gap by an amount called the anharmonicity, typically a few hundred megahertz on a qubit near 5 GHz.",
        "A few hundred megahertz is not much. The control pulse has to be short, because the qubit is losing coherence while you drive it, and short pulses are spread out in frequency. A pulse lasting a few nanoseconds contains frequencies spread over tens to hundreds of megahertz on either side of its centre. If some of that spread reaches the 1 to 2 transition, part of the qubit’s population is pushed up to level 2. This is leakage. It is a worse kind of error than a simple rotation error, because the state has left the space where the computation, and most error-correction schemes, assume it lives.",
        "There is also a subtler effect. Even when no population actually leaks, the presence of level 2 shifts the 0 to 1 frequency slightly during the pulse, which shows up as an unwanted phase. So a naive pulse suffers both leakage and a phase error, and both get worse as the pulse gets faster.",
        "Before 2009 there were two standard responses. One was to make pulses long and smooth, accepting slower gates. The other was numerical optimal control, where a computer searches for a pulse shape that does the job, which works but produces complicated waveforms that need careful hardware. The Motzoi, Gambetta, Rebentrost and Wilhelm paper asked whether there was a simple analytic fix that kept the pulse fast and practical.",
      ],
      worked: {
        title: "How much of a Gaussian pulse reaches level 2? (illustrative numbers)",
        steps: [
          "A Gaussian pulse with time width σ has a frequency spread (standard deviation) of 1/(2πσ).",
          "For σ = 5 ns the spread is 1/(2π × 5 × 10⁻⁹) ≈ 31.8 MHz. With an anharmonicity of 300 MHz, the unwanted transition sits 300/31.8 ≈ 9.4 standard deviations from the pulse centre. The Gaussian amplitude there is exp(−9.4²/2) ≈ 5 × 10⁻²⁰: negligible.",
          "For σ = 2 ns the spread is ≈ 79.6 MHz, the distance is 3.77 standard deviations, and the relative amplitude is exp(−3.77²/2) ≈ 8 × 10⁻⁴.",
          "For σ = 1 ns the spread is ≈ 159 MHz, the distance is 1.88 standard deviations, and the relative amplitude is exp(−1.88²/2) ≈ 0.17.",
          "So shrinking the pulse from 5 ns to 1 ns raises the drive at the leakage frequency from essentially zero to about a sixth of its peak. Fast gates on a weakly nonlinear qubit need a correction, not just a shorter pulse.",
        ],
      },
    },
    {
      heading: "The derivative correction (DRAG pulses)",
      paras: [
        "The 2009 paper’s answer fits in one sentence. Keep your usual pulse on one control channel, and on the second, out-of-phase channel add a signal proportional to the time derivative of the first. The paper presented this as an analytic formula that works for any single-control pulse, whether a smooth analogue shape or a pixelated one built from discrete steps. Pulses of this kind are now usually called DRAG pulses.",
        "Why would a derivative help? A microwave drive on a transmon has two quadratures, often labelled x and y, which rotate the qubit about two perpendicular axes. The main pulse sits on x. The unwanted coupling to level 2 acts like a small, time-dependent disturbance whose size depends on how fast the main pulse is changing. Adding a y component that follows the derivative of the x pulse, scaled by one over the anharmonicity, cancels that disturbance to leading order. Seen in the frequency domain, the derivative term reshapes the pulse spectrum so that it has a dip at the leakage transition instead of a tail.",
        "The paper reported that, for realistic superconducting-qubit parameters, this reduced the error by about an order of magnitude compared with the best existing smooth, practical pulses. It also drew a broader conclusion: weak anharmonicity is generally enough, and it does not fundamentally limit how well gates can be implemented. That was an important message for the transmon, whose small anharmonicity had been seen as a weakness.",
        "The method’s appeal is practical. It needs no numerical search, only one extra parameter, the scaling of the derivative term, which experimental groups usually fine-tune by a short calibration sequence. In practice, single-qubit gates on transmon processors are built from a Gaussian-like envelope plus a derivative quadrature, and calibrating that derivative weight is a routine step.",
        "The paper did not claim to remove every error. It treated leakage and the related phase error as the dominant problems and corrected them to leading order. Other effects, such as decoherence during the pulse, distortion of the pulse by the wiring, and coupling to neighbouring qubits, are separate problems that later calibration work addresses.",
      ],
      worked: {
        title: "Sizing a derivative-corrected π pulse (illustrative numbers)",
        steps: [
          "A π pulse flips 0 to 1. For a Gaussian envelope Ω(t) = A·exp(−t²/2σ²), the rotation angle is the area A·σ·√(2π), so A = π/(σ√(2π)).",
          "With σ = 5 ns, A = π ÷ (5 × 10⁻⁹ × 2.507) ≈ 2.51 × 10⁸ per second, or A/2π ≈ 39.9 MHz of Rabi frequency at the peak.",
          "The derivative of a Gaussian peaks at t = σ with size A·e^(−1/2)/σ. Dividing by the anharmonicity Δ = 2π × 300 MHz ≈ 1.885 × 10⁹ per second gives the peak of the correcting quadrature relative to A: e^(−1/2) ÷ (σΔ) = 0.607 ÷ (5 × 10⁻⁹ × 1.885 × 10⁹) ≈ 0.064.",
          "So the second channel carries a pulse about 6 percent as tall as the main one, positive before the centre and negative after it.",
          "With σ = 2 ns the main peak rises to A/2π ≈ 99.7 MHz and the correction ratio to about 0.16: faster gates need a proportionally larger correction.",
        ],
      },
    },
    {
      heading: "Randomized benchmarking: one number for gate quality",
      paras: [
        "Once a group has a gate, it needs to know how good it is. The obvious method, full process tomography, reconstructs the gate as a matrix from many measurements. It has two problems: the cost grows exponentially with the number of qubits, and the result is mixed up with errors in preparing the starting state and measuring the end state. A gate that is excellent can look poor because the readout is poor.",
        "Randomized benchmarking takes a different approach. You apply a long random sequence of gates drawn from a set called the Clifford group, chosen so that the whole sequence should add up to doing nothing (or to a known simple operation), and then check whether the qubit came back to where it started. Repeat for many random sequences of many lengths. Errors build up with length, so the survival probability falls. The rate at which it falls measures the average error per gate, while the preparation and measurement errors only set where the curve starts and ends, not how steeply it falls.",
        "The 2010 paper by Magesan, Gambetta and Emerson set out models for how the measured fidelity decays, built from a perturbative expansion of the errors. Its abstract states that the protocol gives an efficient and reliable estimate of the average error rate for a set of gates under a general noise model that includes time-dependent and gate-dependent errors, and it states the conditions under which that estimate remains valid. That last point mattered, because earlier analyses had assumed that every gate suffers the same noise, which is rarely true in a real device.",
        "Randomized benchmarking became the standard way superconducting and trapped-ion groups report gate errors. Later variants, such as interleaved benchmarking for a single named gate, follow the same logic.",
        "Its limits are worth stating. It gives an average, not the structure of the error. It does not say whether the error is coherent (a systematic over-rotation, which can add up badly in a circuit) or random. And because it averages over a whole gate set, a single bad gate can hide among good ones. Benchmarks such as gate set tomography and cycle benchmarking were developed partly to fill those gaps.",
      ],
      worked: {
        title: "Reading an error rate off a benchmarking curve",
        steps: [
          "The decay model in its simplest form is F(m) = A·p^m + B, where m is the sequence length, p the decay per gate, and A and B absorb preparation and measurement errors.",
          "Suppose A = B = 0.5 and p = 0.998. Then F(100) = 0.5 × 0.998¹⁰⁰ + 0.5 = 0.5 × 0.819 + 0.5 ≈ 0.909, and F(500) = 0.5 × 0.998⁵⁰⁰ + 0.5 = 0.5 × 0.368 + 0.5 ≈ 0.684.",
          "Working backwards from the two measurements: (0.684 − 0.5)/(0.909 − 0.5) = 0.368/0.819 ≈ 0.449, and 0.449^(1/400) ≈ 0.998, recovering p.",
          "For one qubit (dimension d = 2), the average error per gate is r = (1 − p)(d − 1)/d = 0.002 × 1/2 = 0.001, an average gate fidelity of 99.9 percent.",
          "If readout were worse, A and B would change, but the fitted p, and therefore r, would not. That is why the method is trusted.",
        ],
      },
    },
    {
      heading: "Putting a quantum processor on the cloud (2016)",
      paras: [
        "On 4 May 2016, IBM Research announced from Yorktown Heights, New York, that anyone could run experiments on a five-qubit superconducting processor housed at the IBM T. J. Watson Research Center, through a web platform called the IBM Quantum Experience. The release named Arvind Krishna and Darío Gil as its quoted speakers and carried a photograph captioned with Gambetta, then described as an IBM quantum computing scientist, using a tablet to interact with the service.",
        "IBM’s blog post for the fifth anniversary, written by Ryan Mandelbaum and dated 4 May 2021, gives more of the background. It says that at a conference called ThinkQ in December 2015, Isaac Chuang of MIT asked the audience whether they would use a small cloud-based IBM processor, and everyone raised a hand. A mock-up followed in January 2016. The post describes Gambetta as a team lead who, with Jerry Chow, decided to put a processor on the cloud. About 7,000 users registered in the first week and more than 17,000 by the end of the second, according to the post.",
        "The 2016 release also showed how IBM framed the work. It described the five qubits as arranged in a lattice architecture and mentioned a five-qubit parity measurement, a building block for many error-correction protocols. It said IBM envisioned medium-sized processors of 50 to 100 qubits within the next decade. These were stated plans, not results at the time.",
        "Opening a real device to the public changed what counted as a result. Instead of a lab publishing a gate fidelity once, a device became a service that thousands of people used daily, with published calibration data and queues. That raised practical questions that suited Gambetta’s earlier work: how to calibrate pulses automatically, how to benchmark a device so users could compare it with yesterday’s, and how to describe a whole machine, not one gate, with a number that meant something. The 2021 post lists papers that came out of the platform’s early years, including the 2016 error-mitigation proposal and a 2017 simulation of lithium hydride on six qubits. By May 2021 it counted more than 325,000 registered users and more than 650,000 Qiskit downloads, figures that are IBM’s own.",
      ],
    },
    {
      heading: "Error mitigation: getting useful answers from noisy circuits",
      paras: [
        "Error correction protects quantum information by encoding one logical qubit in many physical qubits and repeatedly checking for errors. It works in principle but needs far more qubits and better gates than were available in 2016. Kristan Temme, Sergey Bravyi and Gambetta asked a narrower question: if all you need is the average value of some measurement, such as the energy of a molecule, can you remove most of the effect of noise without extra qubits?",
        "Their December 2016 paper proposed two methods. The first, zero-noise extrapolation, runs the same circuit at several deliberately increased noise levels, measures the expectation value each time, and extrapolates back to what it would be at zero noise. The paper used Richardson’s deferred approach to the limit, a classical numerical technique that cancels the leading terms of the error as a series in the noise strength. On superconducting hardware, a natural way to raise the noise is to stretch the pulses in time, which leaves the gate unchanged but exposes it to decoherence for longer.",
        "The second method writes the ideal, noise-free operation as a combination of noisy operations that the device can actually perform, with some coefficients negative. You then run randomly chosen noisy circuits according to the sizes of those coefficients and combine the results with the right signs. The errors cancel on average. Because negative weights are allowed, this is a quasi-probability distribution rather than an ordinary one, and the method is often called probabilistic error cancellation.",
        "The abstract stresses that both methods are deliberately simple and need no additional qubits. It is equally clear about the limit: the size of circuit they can handle is set by the rate at which errors occur. Both methods trade noise for statistical uncertainty. The extrapolated or recombined answer is less biased but has a larger variance, so you need more shots, and for probabilistic error cancellation the number of shots grows exponentially with the total amount of noise in the circuit. Error mitigation is a bridge for short circuits, not a replacement for error correction.",
      ],
      worked: {
        title: "A two-point zero-noise extrapolation",
        steps: [
          "Run the circuit at its normal noise level (scale factor c = 1) and measure an expectation value E(1) = 0.80.",
          "Stretch the pulses so the noise is three times larger (c = 3) and measure E(3) = 0.56.",
          "Assume E(c) = E₀ + a·c for small noise. The slope is a = (0.56 − 0.80)/(3 − 1) = −0.12, so E₀ = 0.80 + 0.12 = 0.92.",
          "Equivalently, Richardson’s formula for these two points is E₀ = (3·E(1) − E(3))/2 = (2.40 − 0.56)/2 = 0.92.",
          "The cost: the estimate uses weights 1.5 and −0.5. If each measurement has the same statistical uncertainty, the estimate’s uncertainty grows by √(1.5² + 0.5²) ≈ 1.58, so about 2.5 times as many shots are needed to match the unmitigated precision.",
        ],
      },
    },
    {
      heading: "Quantum volume: one number for a whole machine",
      paras: [
        "By 2018 IBM had many devices online with different qubit counts, connectivity and error rates. Counting qubits said little about what a device could run, because a large chip with poor gates can run less than a small chip with good ones. Andrew Cross, Lev Bishop, Sarah Sheldon, Paul Nation and Gambetta proposed a single figure designed to capture this, called quantum volume. Their paper appeared in Physical Review A on 20 September 2019.",
        "The test uses random model circuits of width m (qubits) and depth d (layers). Each layer randomly permutes the qubits and then applies a random two-qubit operation, drawn uniformly from all two-qubit unitaries, to each pair; if m is odd, one qubit idles. For each circuit, the ideal output probabilities are computed on a classical computer and the bit strings whose probability is above the median are labelled heavy. A perfect device returns heavy strings with probability approaching (1 + ln 2)/2, about 0.85, for large circuits. A fully noisy device returns random strings and hits heavy outputs half the time.",
        "A device passes at a given size if it returns heavy outputs more than two-thirds of the time, with two-sigma confidence over at least 100 random circuits. Quantum volume is then 2 raised to the largest size n at which square circuits, with width and depth both equal to n, pass. A device that passes at n = 4 but fails at n = 5 has a quantum volume of 16.",
        "Because it needs square circuits, the measure rewards everything that helps a whole circuit succeed: lower gate errors, better connectivity (fewer swaps), better compilers and less crosstalk. The paper said so directly: uncontrolled interactions in the system reduce the result. On the devices measured in the paper, the five-qubit Tenerife device reached a quantum volume of 4, the 20-qubit Tokyo device 8, and the 20-qubit Johannesburg device reached 16 after optimised compilation. In September 2020 Gambetta’s roadmap post reported a quantum volume of 64 on a 27-qubit Falcon processor, which IBM attributed to better compilation, two-qubit gate calibration, noise handling and readout, not to more qubits.",
        "The measure has known limits. It saturates in usefulness once circuits are too large to simulate classically, because the heavy outputs can no longer be computed. It also measures one kind of random circuit, which may not resemble the structured circuits of a real algorithm.",
      ],
      table: {
        caption:
          "A simplified error budget for passing the quantum volume test (our illustrative model: circuit fidelity ≈ (1 − ε)^N for N CNOTs, three CNOTs per random two-qubit block, no swaps or readout errors; heavy-output probability ≈ 0.5 + 0.347 × fidelity must exceed 2/3, so fidelity must exceed about 0.481)",
        head: ["Width = depth n", "Quantum volume 2ⁿ", "Two-qubit blocks", "CNOTs (3 per block)", "Largest CNOT error ε that passes"],
        rows: [
          ["2", "4", "2", "6", "≈ 11.5%"],
          ["3", "8", "3", "9", "≈ 7.8%"],
          ["4", "16", "8", "24", "≈ 3.0%"],
          ["5", "32", "10", "30", "≈ 2.4%"],
          ["6", "64", "18", "54", "≈ 1.3%"],
          ["8", "256", "32", "96", "≈ 0.76%"],
        ],
      },
    },
    {
      heading: "Qiskit and the software stack",
      paras: [
        "IBM’s biography says Gambetta spearheaded the development of Qiskit, which it calls the preeminent open-source quantum software development kit, letting users build, optimise and run quantum circuits on several hardware platforms. That is IBM’s description, and this profile does not rank Qiskit against other toolkits. The opened sources do not give the date of Qiskit’s first release, so we leave it out. The 2021 anniversary post says that a community lead joined in 2018 to build the Qiskit community and gives more than 650,000 downloads by May 2021.",
        "It helps to see where Gambetta’s physics papers sit inside such a toolkit. A user writes a circuit in Python using gates such as a Hadamard and a CNOT. A compiler, usually called a transpiler, rewrites that circuit for one device: it maps logical qubits to physical ones, inserts swaps where the chip lacks a direct connection, and converts every gate into the device’s native set. Each native gate is in turn a calibrated microwave pulse, and for single-qubit gates on a transmon that pulse typically includes the derivative correction described above.",
        "Measurement results come back through the readout chain whose physics the 2006 paper analysed. The device’s published error rates are measured with randomized-benchmarking style experiments, and, once error mitigation entered the toolkit, the user could ask for an expectation value with zero-noise extrapolation or similar methods applied. Quantum volume then summarises how the whole chain performs on random circuits. In that sense, each layer of the stack has a paper by Gambetta and colleagues near its foundations, though each layer also depends on many other people’s work.",
        "IBM’s current figures for its platform, given in Gambetta’s profiles, are more than 600,000 registered users, more than 3 trillion quantum circuits executed and more than 280 academic, industry and government partners. Those are company claims and are not independently checked here.",
        "One design choice is worth noting because it matches his research history: the toolkit exposes the lower layers. Users can inspect the transpiled circuit, see calibration data and, at various times, work with pulses directly. That openness reflects a view, stated in the 2021 post, that the devices are systems rather than laboratory experiments.",
      ],
    },
    {
      heading: "The 2020 roadmap and the habit of public targets",
      paras: [
        "On 15 September 2020, Gambetta published IBM’s roadmap for scaling its quantum hardware on the IBM Quantum blog. The post named a sequence of processors, each with a target year, and described what had to change in the chip and its packaging to reach each one. It also described a dilution refrigerator codenamed Goldeneye, larger than any then sold commercially and designed with a million-qubit system in mind, and it said IBM saw a fault-tolerant quantum computer as achievable within the coming decade.",
        "Publishing dated targets for a research programme was unusual, and the table below records exactly what the 2020 post planned. The post now carries a note that IBM has since updated its roadmap, so the table is a record of the 2020 plan, not of what was delivered when. Whether and when each processor was released is outside what the opened sources for this profile show, and readers should check IBM’s current pages and our hardware entries for that.",
        "The roadmap also shows how the engineering problem shifts with scale. At 65 qubits the post highlights readout multiplexing, where one line reads eight qubits. At 127 it highlights through-silicon vias and multi-level wiring, to bring control lines in from below the chip. At 433 and 1,121 it highlights denser controls and cryogenics. None of these is a new qubit design. They are packaging and wiring problems, which is why a system-level metric like quantum volume, rather than qubit count alone, was used alongside the roadmap.",
        "A roadmap is a statement of intent by a company. It is useful for understanding priorities and for checking later announcements against earlier ones, but it is not evidence that a goal was met, and this profile treats every roadmap date as a plan.",
      ],
      table: {
        caption: "IBM’s processor roadmap as published by Jay Gambetta on 15 September 2020 (plans as stated then; IBM has since updated the roadmap)",
        head: ["Processor", "Qubits", "Year in the 2020 plan", "Feature named in the post"],
        rows: [
          ["Canary", "5", "Available in 2020", "Cloud system"],
          ["Falcon", "27", "Available in 2020", "Quantum volume 64 reported"],
          ["Hummingbird", "65", "2020", "8:1 readout multiplexing"],
          ["Eagle", "127", "2021", "Through-silicon vias, multi-level wiring"],
          ["Osprey", "433", "2022", "Denser controls and cryogenics"],
          ["Condor", "1,121", "2023", "Milestone for error correction"],
        ],
      },
    },
    {
      heading: "From roadmap to error correction: the 2025 plan",
      paras: [
        "IBM’s later plans moved the emphasis from qubit counts to error-corrected logical qubits. On 10 June 2025, IBM announced that it intends to deliver a fault-tolerant machine called Starling by 2029 at a new IBM Quantum Data Center in Poughkeepsie, New York. The release says Starling is designed to run 100 million quantum operations on 200 logical qubits, and that a later system called Blue Jay is designed for 1 billion operations on 2,000 logical qubits. It lists intermediate processors: Loon in 2025 to test parts of the architecture, Kookaburra in 2026 as the first modular processor to store and process encoded information, and Cockatoo in 2027 to link two Kookaburra modules.",
        "The plan rests on quantum low-density parity-check codes, specifically the bivariate bicycle codes that Sergey Bravyi and IBM colleagues described in 2023–2024. IBM claims these cut the required overhead by about 90 percent compared with other leading codes. The underlying idea is that a code in which each check involves only a few qubits, but where some checks connect distant qubits, can store more logical qubits per physical qubit than the surface code. The cost is wiring: the chip needs couplers that reach beyond nearest neighbours.",
        "The June 2025 release quotes Arvind Krishna, not Gambetta, so we do not attribute particular words to him here. IBM’s announcement of his appointment as Director of Research does say that over the past decade he advanced IBM’s quantum roadmap from fundamental science to real systems and into software and services, and his IBM profile says his vision shaped that roadmap.",
        "Every figure in the table below is an IBM plan stated in June 2025, not a measured result. The opened sources do not tell us whether Loon was delivered on schedule, and we make no claim about it.",
      ],
      table: {
        caption: "IBM’s fault-tolerance plan as announced on 10 June 2025 (company targets, not results)",
        head: ["System or processor", "Target year", "Stated purpose or size"],
        rows: [
          ["Loon", "2025", "Test qLDPC architecture parts, including C-couplers"],
          ["Kookaburra", "2026", "First modular processor storing and processing encoded information"],
          ["Cockatoo", "2027", "Link two Kookaburra modules with L-couplers"],
          ["Starling", "2029", "200 logical qubits, 100 million operations"],
          ["Blue Jay", "Not given in the release", "2,000 logical qubits, 1 billion operations"],
        ],
      },
    },
    {
      heading: "Director of IBM Research",
      paras: [
        "On 30 September 2025, IBM announced that Gambetta would become Director of IBM Research from 1 October 2025, reporting to Chairman and CEO Arvind Krishna. The post followed Darío Gil’s nomination as Under Secretary for Science and Innovation at the US Department of Energy; the announcement says Gil was sworn in on 26 September. Before this, Gambetta had been Vice President of IBM Quantum, according to his IBM profiles, which give no dates for that role.",
        "The new job is broader than quantum computing. IBM’s research profile says he now leads the company’s global research and sets strategy for future computing, including artificial intelligence, semiconductors and quantum computing. The MIT-IBM page lists him as the IBM chair of the MIT-IBM Computing Research Lab, alongside his title as Director of IBM Research; the page we opened gives no start date for that role.",
        "The appointment announcement credits him with recruiting and developing talent and with working with universities, governments and enterprises. Those statements describe management rather than research, and they are IBM’s description of its own director.",
        "For a reader of this encyclopedia, the appointment is a marker of how the field has changed. A theorist whose early papers dealt with resonator line shapes and pulse derivatives now runs what IBM calls one of the world’s largest corporate research labs. That path, from device physics to system metrics to roadmaps to research strategy, mirrors the path of superconducting quantum computing itself, from single-qubit experiments to a cloud service and then to a planned error-corrected machine.",
        "It also changes how his later public statements should be read. As a research director, his statements about timelines and advantage speak for a company. This profile reports such statements as IBM’s claims and does not treat them as independent findings.",
      ],
    },
    {
      heading: "What the work did not settle",
      paras: [
        "Each of the contributions described here solved a specific problem and left a larger one open. The derivative correction made fast single-qubit gates on transmons practical, but single-qubit gates were never the main bottleneck. Two-qubit gates, readout and crosstalk between neighbouring qubits have usually set the error budget of superconducting processors, and those need separate techniques.",
        "Randomized benchmarking gave a trusted average error rate, but averages hide structure. A device can have a good benchmarked error and still fail on a particular circuit because one coupler is bad or because errors are correlated in space or time. The field has since added many benchmarks, and none has replaced the need to test the actual circuits one cares about.",
        "Error mitigation made short noisy circuits more useful, but its sampling cost grows with circuit size, as the 2016 paper itself said. It does not scale to the long computations, such as factoring large numbers, that motivated quantum computing in the first place. Those need error correction.",
        "Quantum volume gave a single comparable number for a period when devices were small enough to check classically. It is a statement about random circuits. It does not show that a device is useful for any particular application, and it becomes hard to measure once heavy outputs can no longer be computed. IBM itself began emphasising other measures, such as gate counts and logical qubits, in later plans.",
        "Finally, the roadmaps are plans. The 2020 plan pointed to fault tolerance within the decade, and the 2025 plan points to Starling in 2029. Whether those targets are met, and whether a machine of that size will outperform classical methods on problems people care about, are open questions as of December 2026, and they will be answered by results, not announcements.",
      ],
    },
  ],
  keyContributions: [
    {
      title: "Measurement-induced dephasing and number splitting in circuit QED",
      year: "2006",
      description:
        "With A. Blais, R. J. Schoelkopf and others, calculated how photon-number fluctuations in a readout resonator shift a superconducting qubit’s frequency through the ac Stark effect and so dephase it during measurement. The predicted line shapes matched an earlier experiment, and the paper predicted that in the strong dispersive limit the qubit spectrum splits into one peak per photon number, a regime later used to count microwave photons.",
    },
    {
      title: "Derivative-corrected pulses against leakage (with Motzoi, Rebentrost and Wilhelm)",
      year: "2009",
      description:
        "Gave an analytic recipe for fast gates on weakly anharmonic qubits such as the transmon: add a second, out-of-phase control signal proportional to the time derivative of the main pulse. The paper reported about a tenfold error reduction over the best smooth pulses for realistic parameters and argued that weak anharmonicity does not fundamentally limit gate quality. Pulses of this form became the standard single-qubit gate on transmon devices.",
    },
    {
      title: "Robust randomized benchmarking (with Magesan and Emerson)",
      year: "2010",
      description:
        "Derived models for the fidelity decay in randomized benchmarking and showed that the protocol gives an efficient, reliable average error rate even when errors depend on time and on which gate is applied, stating when the estimate holds. This put the most widely used gate-quality measurement on firmer ground, since real devices rarely have identical noise on every gate.",
    },
    {
      title: "Zero-noise extrapolation and probabilistic error cancellation (with Temme and Bravyi)",
      year: "2016",
      description:
        "Proposed two ways to remove the bias that noise introduces into expectation values without extra qubits: measure at amplified noise levels and extrapolate to zero with Richardson’s method, or resample randomised noisy circuits from a quasi-probability distribution so errors cancel on average. Both trade bias for a larger number of shots, and the paper noted that the usable circuit size is limited by the error rate.",
    },
    {
      title: "Quantum volume (with Cross, Bishop, Sheldon and Nation)",
      year: "2019",
      description:
        "Defined a single-number benchmark: the largest square random circuit, with equal width and depth, that a device runs while returning heavy outputs more than two-thirds of the time with two-sigma confidence. It rewards low errors, connectivity and good compilation together. The paper reported values up to 16 on IBM devices, and IBM reported 64 on a 27-qubit Falcon processor in 2020.",
    },
    {
      title: "Cloud access, Qiskit and public roadmaps at IBM",
      year: "2016–2025",
      description:
        "With Jerry Chow, decided to put a quantum processor on the cloud, according to IBM, leading to the May 2016 IBM Quantum Experience. IBM says he spearheaded Qiskit’s development and that his vision shaped IBM’s dated processor roadmaps, including the 2020 plan he published for a 1,121-qubit processor by 2023. These are IBM’s descriptions of his role.",
    },
  ],
  honors: [
    { year: "2018", name: "IBM Fellow, “for his leadership in advancing superconducting quantum computing” (IBM Newsroom)" },
    { year: "Undated in our sources", name: "Fellow of the Institute of Electrical and Electronics Engineers (IEEE)" },
    { year: "Undated in our sources", name: "Fellow of the American Physical Society" },
  ],
  publications: [
    {
      title: "Qubit-photon interactions in a cavity: Measurement induced dephasing and number splitting",
      year: "2006",
      venue: "Physical Review A 74, 042318 (with A. Blais, D. I. Schuster, A. Wallraff, L. Frunzio, J. Majer, M. H. Devoret, S. M. Girvin, R. J. Schoelkopf)",
      url: "https://arxiv.org/abs/cond-mat/0602322",
    },
    {
      title: "Simple pulses for elimination of leakage in weakly nonlinear qubits",
      year: "2009",
      venue: "Physical Review Letters 103, 110501 (with F. Motzoi, P. Rebentrost, F. K. Wilhelm)",
      url: "https://arxiv.org/abs/0901.0534v2",
    },
    {
      title: "Robust randomized benchmarking of quantum processes",
      year: "2011",
      venue: "Physical Review Letters 106, 180504 (with E. Magesan, J. Emerson); arXiv posting 2010",
      url: "https://arxiv.org/abs/1009.3639",
    },
    {
      title: "Error mitigation for short-depth quantum circuits",
      year: "2017",
      venue: "Physical Review Letters 119, 180509 (with K. Temme, S. Bravyi); arXiv posting December 2016",
      url: "https://arxiv.org/abs/1612.02058v1",
    },
    {
      title: "Validating quantum computers using randomized model circuits",
      year: "2019",
      venue: "Physical Review A 100, 032328 (with A. W. Cross, L. S. Bishop, S. Sheldon, P. D. Nation)",
      url: "https://link.aps.org/doi/10.1103/PhysRevA.100.032328",
    },
    {
      title: "IBM’s roadmap for scaling quantum technology",
      year: "2020",
      venue: "IBM Quantum blog, 15 September 2020",
      url: "https://www.ibm.com/quantum/blog/ibm-quantum-roadmap",
    },
  ],
  legacy: [
    "Gambetta’s technical legacy is a set of tools that experimental groups use without thinking about who wrote them. A transmon single-qubit gate with a derivative quadrature, a gate error quoted from a randomized benchmarking decay, an expectation value cleaned up by zero-noise extrapolation and a device described by its quantum volume each trace back to a paper he co-wrote. None of these was a solo effort: every paper discussed here has between three and nine authors, and the ideas often built on earlier work by others.",
    "His second legacy is organisational. IBM credits him, with Jerry Chow, with the decision to put a processor on the cloud in 2016, and with leading the development of Qiskit. Whatever one thinks of any company’s claims, public cloud access changed how quantum computing research is done: by May 2021 IBM was counting more than 700 papers that used its devices, including dozens at a single APS March Meeting from groups outside IBM.",
    "His third legacy is the public roadmap. Publishing dated targets made IBM’s progress checkable, and it pushed the conversation from qubit counts toward system metrics and then toward logical qubits. Those plans are claims, and the table of 2020 targets in this profile exists so that readers can compare them with what was later delivered.",
    "From October 2025 his role covers all of IBM Research, including AI and semiconductors. How that shapes IBM’s quantum programme, and whether the 2029 fault-tolerance target is met, is not yet known.",
  ],
  misconceptions: [
    {
      myth: "Gambetta wrote Qiskit by himself.",
      fact: "IBM says he spearheaded Qiskit’s development. Qiskit is an open-source project built by IBM teams and outside contributors, and IBM’s own 2021 post names other people who built its community.",
    },
    {
      myth: "Quantum volume is just the number of qubits.",
      fact: "Quantum volume is 2ⁿ, where n is the largest width-equals-depth random circuit a device runs well enough to return heavy outputs more than two-thirds of the time. In the 2019 paper a 20-qubit device scored 8, and IBM later reported 64 on a 27-qubit chip.",
    },
    {
      myth: "The transmon’s small anharmonicity makes fast, accurate gates impossible.",
      fact: "The 2009 derivative-correction paper argued the opposite: with a second control signal proportional to the pulse’s derivative, weak anharmonicity generally does not limit gate implementation, and errors fell about tenfold in its simulations.",
    },
    {
      myth: "Error mitigation is a cheaper form of error correction.",
      fact: "Error mitigation reduces bias in measured averages for short circuits by spending extra shots. It protects no quantum state, and the 2016 paper itself says the usable circuit size is limited by the error rate. Long computations still need error correction.",
    },
    {
      myth: "IBM’s roadmap dates are achievements.",
      fact: "Roadmaps are company plans. The 2020 post now carries a note that the roadmap was updated, and the 2025 Starling figures are design targets for 2029, not measurements.",
    },
  ],
  faq: [
    {
      q: "Who is Jay Gambetta?",
      a: "Jay Gambetta is a physicist who has been Director of IBM Research since 1 October 2025. Before that he was Vice President of IBM Quantum, and he has been an IBM Fellow since 2018. He holds a PhD in physics from Griffith University in Australia and worked at the University of Waterloo’s Institute for Quantum Computing as a postdoctoral fellow and then research assistant professor. He is known for theory of superconducting-qubit measurement and control, randomized benchmarking, error mitigation and the quantum volume metric.",
    },
    {
      q: "What is a DRAG pulse, and what was his part in it?",
      a: "It is a microwave control pulse for a weakly nonlinear qubit, such as a transmon, that adds a second, out-of-phase component proportional to the time derivative of the main pulse. This cancels, to leading order, the pull toward the unwanted third energy level that causes leakage and phase errors. Gambetta was the second of four authors, with F. Motzoi, P. Rebentrost and F. K. Wilhelm, on the 2009 Physical Review Letters paper that introduced it.",
    },
    {
      q: "What is quantum volume?",
      a: "Quantum volume is a benchmark introduced by Andrew Cross, Lev Bishop, Sarah Sheldon, Paul Nation and Jay Gambetta. A device runs random circuits whose width and depth are both n. If it returns heavy outputs, the strings that are more likely than the median in an ideal run, more than two-thirds of the time with two-sigma confidence, it passes at size n. Quantum volume is 2 to the power of the largest passing n.",
    },
    {
      q: "Did Jay Gambetta invent randomized benchmarking?",
      a: "No. Randomized benchmarking existed before his work. His 2010 paper with Easwar Magesan and Joseph Emerson developed models for how fidelity decays and showed that the protocol still gives a reliable average error rate when noise depends on time and on the gate, stating the conditions for that. It strengthened the method that most groups now use to report gate errors.",
    },
    {
      q: "What is the difference between error mitigation and error correction?",
      a: "Error correction encodes each logical qubit in many physical qubits and fixes errors as they happen, so long computations become possible. Error mitigation, as in the 2016 paper by Temme, Bravyi and Gambetta, uses no extra qubits. It runs extra or modified circuits and combines the results so that the average answer is less biased by noise. It costs more shots, and the cost grows with circuit size, so it only suits short circuits.",
    },
    {
      q: "What was the IBM Quantum Experience?",
      a: "It was the web platform IBM launched on 4 May 2016 that let anyone run experiments on a five-qubit superconducting processor at the IBM T. J. Watson Research Center. IBM’s 2021 blog says Gambetta and Jerry Chow made the decision to put a processor on the cloud, and that about 7,000 users registered in the first week. It grew into IBM’s current cloud quantum service.",
    },
    {
      q: "What did his 2020 roadmap promise?",
      a: "Published on 15 September 2020, it listed processors with target years: 65-qubit Hummingbird in 2020, 127-qubit Eagle in 2021, 433-qubit Osprey in 2022 and 1,121-qubit Condor in 2023. It described a large dilution refrigerator codenamed Goldeneye and called fault tolerance achievable within the decade. These were IBM’s plans, and the post now notes that the roadmap has been updated.",
    },
    {
      q: "What is IBM’s current plan for fault tolerance?",
      a: "In June 2025 IBM announced Starling, a machine it intends to deliver by 2029 in Poughkeepsie, New York, designed for 200 logical qubits and 100 million operations, with Blue Jay to follow at 2,000 logical qubits. It is based on quantum low-density parity-check codes that IBM claims cut overhead by about 90 percent. These are company targets, not results.",
    },
    {
      q: "Where did he study, and when was he born?",
      a: "IBM’s profiles say he received his PhD in physics from Griffith University in Australia. None of the pages we opened gives the year of his degree, his birth year, his birthplace or his nationality, so this profile does not state them. If you need those details, check a primary source such as a university record or an official biography that states them directly.",
    },
    {
      q: "What does the Director of IBM Research do?",
      a: "According to IBM, the director leads IBM’s global research organisation and sets strategy for future computing areas, including artificial intelligence, semiconductors and quantum computing, reporting to the chairman and CEO. Gambetta took the role on 1 October 2025, after Darío Gil left to serve at the US Department of Energy. He is also listed as IBM chair of the MIT-IBM Computing Research Lab.",
    },
  ],
  famousQuote: {
    text: "It definitely opens the door to show it’s possible to scale these systems up to more and more qubits.",
    source: "On three-qubit entanglement in a superconducting circuit, quoted by the Institute for Quantum Computing, University of Waterloo, 8 October 2010",
  },
  related: [
    { label: "DRAG pulse", href: "/dictionary/drag-pulse" },
    { label: "Quantum volume", href: "/dictionary/quantum-volume" },
    { label: "Randomized benchmarking", href: "/dictionary/randomized-benchmarking" },
    { label: "Quantum error mitigation", href: "/dictionary/quantum-error-mitigation" },
    { label: "Dispersive readout", href: "/dictionary/dispersive-readout" },
    { label: "Transmon", href: "/dictionary/transmon" },
    { label: "qLDPC codes", href: "/dictionary/qldpc-code" },
    { label: "IBM", href: "/companies/ibm" },
    { label: "Quantum volume lab", href: "/quantum-volume-lab" },
    { label: "Pulse calibration lab", href: "/pulse-calibration-lab" },
  ],
  relatedPeople: ["sergey-bravyi", "michel-devoret", "john-martinis", "isaac-chuang", "david-divincenzo"],
  reviewed: "December 2026",
  sources: [
    { title: "IBM Research: Jay Gambetta", url: "https://research.ibm.com/people/jay-gambetta", note: "Checked his title (Director of Research and IBM Fellow), PhD in physics from Griffith University with no year, past role as VP of IBM Quantum, IBM Fellow 2018, IEEE and APS fellowships without years, research interests and IBM’s platform figures." },
    { title: "IBM Newsroom: Dr. Jay M. Gambetta", url: "https://newsroom.ibm.com/Jay-Gambetta", note: "Checked the IBM Fellow 2018 citation wording, IEEE and APS fellowships, Griffith PhD, the Qiskit and roadmap statements, and IBM’s figures for users, circuits, partners, publications and citations. No birth date, birthplace or nationality given." },
    { title: "IBM Newsroom: IBM names new Director of IBM Research (30 September 2025)", url: "https://newsroom.ibm.com/blog-ibm-names-new-director-of-ibm-research", note: "Checked the announcement date, the effective date of 1 October 2025, reporting line to Arvind Krishna, Darío Gil’s departure to the Department of Energy and IBM’s description of his quantum leadership." },
    { title: "MIT-IBM: Jay Gambetta", url: "https://mitibm.mit.edu/people/jay-gambetta/", note: "Checked his listing as IBM chair of the MIT-IBM Computing Research Lab and Director of IBM Research; the page gives no dates or education." },
    { title: "IQC, University of Waterloo: New IQC research assistant professor co-authors key papers (8 October 2010)", url: "https://uwaterloo.ca/institute-for-quantum-computing/news/new-iqc-research-assistant-professor-co-authors-key-papers", note: "Checked his move from postdoctoral fellow to research assistant professor in October 2010, the June 2010 Nature Physics photon-detection paper, the September 2010 Nature three-qubit result with former Yale colleagues, and the exact wording of his quote." },
    { title: "arXiv:cond-mat/0602322, Qubit-photon interactions in a cavity", url: "https://arxiv.org/abs/cond-mat/0602322", note: "Checked the nine authors, posting date 13 February 2006, the DOI to Physical Review A 74, comparison with the 2005 Schuster experiment and the predicted photon-number splitting." },
    { title: "arXiv:0901.0534, Simple pulses for elimination of leakage in weakly nonlinear qubits", url: "https://arxiv.org/abs/0901.0534v2", note: "Checked authors (Motzoi, Gambetta, Rebentrost, Wilhelm), posting date 5 January 2009, the derivative-based second control, the order-of-magnitude error reduction and the conclusion about weak anharmonicity; DOI to Physical Review Letters 103, 110501." },
    { title: "arXiv:1009.3639, Robust randomized benchmarking of quantum processes", url: "https://arxiv.org/abs/1009.3639", note: "Checked authors (Magesan, Gambetta, Emerson), posting date 19 September 2010, the decay models, the claim of reliability under time- and gate-dependent noise and the DOI to Physical Review Letters 106, 180504." },
    { title: "arXiv:1612.02058, Error mitigation for short-depth quantum circuits", url: "https://arxiv.org/abs/1612.02058v1", note: "Checked authors (Temme, Bravyi, Gambetta), posting date 6 December 2016, the two methods (Richardson extrapolation and quasi-probability resampling), no extra qubits, the error-rate limit and the DOI to Physical Review Letters 119, 180509." },
    { title: "Physical Review A 100, 032328: Validating quantum computers using randomized model circuits", url: "https://link.aps.org/doi/10.1103/PhysRevA.100.032328", note: "Checked the five authors, publication date 20 September 2019, the definition of quantum volume and the reported values up to 16." },
    { title: "arXiv:1811.12926 (PDF), Validating quantum computers using randomized model circuits", url: "https://arxiv.org/pdf/1811.12926", note: "Checked the heavy-output definition, the 2/3 threshold with two-sigma confidence and at least 100 circuits, the ideal value (1 + ln 2)/2, the layer construction and the device results (Tenerife 4, Tokyo 8, Johannesburg 16)." },
    { title: "IBM UK Newsroom: IBM makes quantum computing available on IBM Cloud (4 May 2016)", url: "https://uk.newsroom.ibm.com/2016-May-04-IBM-Makes-Quantum-Computing-Available-on-IBM-Cloud-to-Accelerate-Innovation", note: "Checked the launch date, the five-qubit processor at the T. J. Watson Research Center, the photo caption naming Gambetta, and IBM’s stated plan for 50 to 100 qubit processors within a decade." },
    { title: "IBM Quantum blog: five years of quantum on the cloud (4 May 2021)", url: "https://www.ibm.com/quantum/blog/quantum-five-years", note: "Checked the ThinkQ December 2015 origin, Gambetta and Jerry Chow’s decision to go to the cloud, user numbers in the first two weeks, his title in 2021 and IBM’s 2021 platform figures." },
    { title: "IBM Quantum blog: IBM’s roadmap for scaling quantum technology (15 September 2020)", url: "https://www.ibm.com/quantum/blog/ibm-quantum-roadmap", note: "Checked authorship by Jay Gambetta, the date, the Canary to Condor processor list with qubit counts and years, Goldeneye, the quantum volume 64 on Falcon and the note that the roadmap was later updated." },
    { title: "IBM Newsroom: IBM sets the course to build a large-scale, fault-tolerant quantum computer (10 June 2025)", url: "https://newsroom.ibm.com/2025-06-10-IBM-Sets-the-Course-to-Build-Worlds-First-Large-Scale,-Fault-Tolerant-Quantum-Computer-at-New-IBM-Quantum-Data-Center", note: "Checked the Starling and Blue Jay targets, the Loon, Kookaburra and Cockatoo processors and years, the claimed 90 percent overhead reduction and that Arvind Krishna, not Gambetta, is quoted." },
  ],
};
