export const PHOTONIC_REVIEWED = "December 2026";

export type PSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  code?: string;
  table?: "mzi" | "ns" | "cz" | "loss";
};

export type PhotonicGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: PSection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: { label: string; note: string; href?: string }[] = [
  { label: "E. Knill, R. Laflamme and G. J. Milburn, “A scheme for efficient quantum computation with linear optics,” Nature (2001)", note: "The scheme this lab's nonlinear-sign gate comes from. Also listed in this site's research section.", href: "/research/knill-laflamme-milburn-linear-optics-2001" },
  { label: "S. Bartolucci et al., “Fusion-based quantum computation,” Nature Communications (2023)", note: "The architecture behind several current photonic efforts. Also listed in this site's research section.", href: "/research/bartolucci-fusion-based-quantum-computation-2023" },
  { label: "H.-S. Zhong et al., “Quantum computational advantage using photons,” Science (2020)", note: "A photonic sampling experiment. Also listed in this site's research section.", href: "/research/zhong-jiuzhang-photonic-advantage-2020" },
  { label: "L. S. Madsen et al., “Quantum computational advantage with a programmable photonic processor,” Nature (2022)", note: "Another photonic sampling experiment. Also listed in this site's research section.", href: "/research/madsen-borealis-photonic-advantage-2022" },
  { label: "P. Kok et al., “Linear optical quantum computing with photonic qubits,” Reviews of Modern Physics (2007)", note: "The standard review of the field up to that date. Cited from memory." },
  { label: "T. C. Ralph, N. K. Langford, T. B. Bell and A. G. White, “Linear optical controlled-NOT gate in the coincidence basis,” Physical Review A (2002)", note: "The post-selected gate with success probability 1/9 that this lab simulates. Cited from memory." },
  { label: "C. K. Hong, Z. Y. Ou and L. Mandel, “Measurement of subpicosecond time intervals between two photons by interference,” Physical Review Letters (1987)", note: "The two-photon interference effect behind the gate. Cited from memory." },
];

const DEMO = `import numpy as np
from math import factorial, sqrt

def amplitude(U, n_in, n_out):
    """<n_out| U |n_in> for photons in linear optics, by applying creation operators one at a time."""
    state = {tuple([0] * len(U)): 1.0}
    for i, n in enumerate(n_in):
        for _ in range(n):
            new = {}
            for occ, a in state.items():
                for j in range(len(U)):
                    o = list(occ); o[j] += 1
                    new[tuple(o)] = new.get(tuple(o), 0.0) + a * U[j][i] * sqrt(o[j])
            state = new
    norm = np.prod([factorial(n) for n in n_in])
    return state.get(tuple(n_out), 0.0) / sqrt(norm)

# Nonlinear-sign gate: signal mode, one extra photon, one empty mode
q = sqrt(2)
U = np.array([[1 - q, 2 ** -0.25, sqrt(3 / q - 2)],
              [2 ** -0.25, 0.5, 0.5 - 1 / q],
              [sqrt(3 / q - 2), 0.5 - 1 / q, q - 0.5]])
print("unitary error", np.abs(U @ U.T - np.eye(3)).max())
f = [amplitude(U, [m, 1, 0], [m, 1, 0]) for m in range(3)]
print("factors for 0, 1, 2 photons", np.round(f, 6), " success probability", f[0] ** 2)

# Controlled-Z on two dual-rail qubits, rails a0 a1 b0 b1
Tr, att = 1 / 3, sqrt(1 / 3)
t, r = sqrt(Tr), sqrt(1 - Tr)
V = np.array([[att, 0, 0, 0], [0, t, 0, r], [0, 0, att, 0], [0, -r, 0, t]])
cases = {"00": [1, 0, 1, 0], "01": [1, 0, 0, 1], "10": [0, 1, 1, 0], "11": [0, 1, 0, 1]}
amps = {k: amplitude(V, c, c) for k, c in cases.items()}
print("coincidence amplitudes", {k: round(a, 6) for k, a in amps.items()})
print("success probability for |+>|+>", sum(a * a for a in amps.values()) / 4)`;

export const guides: PhotonicGuide[] = [
  {
    slug: "what-a-photonic-qubit-is",
    title: "What a photonic qubit is",
    summary: "A single particle of light carrying a qubit in its path, polarisation or timing, and why light is both the best carrier and the hardest thing to make interact.",
    minutes: 9,
    sections: [
      {
        h: "Light as the qubit",
        p: [
          "A photonic qubit is encoded in a single photon. There are several ways to do it. In the dual-rail encoding used in this lab the photon can be in one of two paths, and path 0 is the state |0⟩ while path 1 is |1⟩. In a polarisation encoding the two states are two polarisations of light, and in a time-bin encoding they are two arrival times. These are all two-level descriptions of a photon, and a beam splitter or wave plate can convert one to another. Each has practical uses, as I recall: polarisation is easy to manipulate in free space, time bins suit optical fibre, and paths suit chips, where light runs in waveguides.",
          "Photons have two properties that make them attractive. They barely interact with their environment, so a photon in a fibre or waveguide holds its quantum state for as long as it survives, and they travel at the speed of light, which is why they are the carrier of quantum communication. The same property creates the central difficulty: photons barely interact with each other either. A two-qubit gate needs an interaction, and photons will not supply one without help.",
        ],
      },
      {
        h: "Single-qubit operations are easy",
        p: [
          "An arbitrary single-qubit operation on a dual-rail photon is built from beam splitters, which mix the two paths, and phase shifters, which delay one path relative to the other. A beam splitter with a chosen reflectivity rotates the qubit by an angle set by that reflectivity. These are passive linear elements: they do not need power at the photon level and they add very little noise except loss. The next guide examines one such device, the Mach–Zehnder interferometer, and shows how imperfect splitting shows up in numbers.",
        ],
      },
      {
        h: "Two-qubit gates are hard, and a way around that",
        p: [
          "Two photons will pass through each other in a linear optical circuit without any effect on each other except interference, because the interference of identical photons depends on how they bunch. The 2001 scheme of Knill, Laflamme and Milburn showed that interference, extra photons, and measurements that tell you whether an operation worked can together make a universal quantum computer with linear optics alone, at a high cost in resources. This lab simulates its key components: the nonlinear-sign gate and a simpler post-selected controlled-Z gate.",
          "Another way is to give up the idea of building computations from gates. In the measurement-based and fusion-based approaches, as I recall, small entangled states of photons are produced and joined by measurements, and the computation is done by choosing which measurements to make. These approaches are the basis of several current photonic efforts, and the fusion guide describes them in outline.",
        ],
      },
      {
        h: "What you need to make a photonic computer",
        list: [
          "Sources: devices that emit single photons on demand, or probabilistic sources, such as the spontaneous parametric down-conversion process, that emit them at random. The quality of the photons, in particular how identical they are, matters enormously.",
          "Circuits: networks of beam splitters and phase shifters, built as bulk optics or as waveguides on a chip.",
          "Detectors: devices that count photons, often cooled, as I recall, with high efficiency, whose output heralds that a gate has worked.",
          "Low loss: every component must lose few photons.",
        ],
        callout: "The lab models the circuit part. It assumes ideal sources and detectors and puts imperfect photons and loss in separate controls, so that you can see what each costs.",
      },
      {
        h: "Photonic devices in this site's hardware pages",
        p: [
          "This site has hardware pages for photonic machines, for example the Xanadu Borealis and an NTT photonic device. They are of a different kind from the gate-based circuits this lab models: the sampling experiments of the 2020 and 2022 papers listed in the sources were boson-sampling-type tasks, where the output of a large linear-optical network is sampled. The Boson Sampling Lab on this site covers that. The distinction matters because a boson-sampling machine is not a universal quantum computer.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Thinking that because photons are good carriers they are easy to compute with. Their weak interaction is the reason it is hard.",
          "Confusing a photonic sampling machine with a gate-based photonic computer.",
          "Treating loss as a small correction. For many photons it is the dominant problem, as the loss tab shows.",
          "Assuming that photons from different sources are identical.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Interferometer qubit tab", href: "/photonic-lab" },
      { label: "Dictionary: photonic qubit", href: "/dictionary/photonic-qubit" },
      { label: "Boson Sampling Lab", href: "/boson-sampling-lab" },
    ],
    faq: [
      { q: "What is a dual-rail qubit?", a: "A single photon in one of two paths, with the two paths as the states 0 and 1." },
      { q: "Why do photons not interact?", a: "In vacuum and in most linear materials, light beams pass through each other without effect, apart from interference of overlapping fields." },
      { q: "Can light do universal quantum computing with linear optics?", a: "Yes in principle, the KLM scheme shows, using extra photons, detectors and feedback, at a high resource cost." },
      { q: "What is a heralded event?", a: "A detector click pattern that announces that an operation has worked, without destroying the output." },
      { q: "Is a boson sampler a quantum computer?", a: "It is a quantum machine that does one task. It is not universal." },
    ],
    related: ["beam-splitters-and-the-mach-zehnder-qubit", "photon-interference-and-the-controlled-z-gate", "the-nonlinear-sign-gate-and-klm"],
  },
  {
    slug: "beam-splitters-and-the-mach-zehnder-qubit",
    title: "Beam splitters and the Mach–Zehnder qubit",
    summary: "How two beam splitters and a phase shifter rotate a dual-rail qubit, and what an imperfect splitting ratio costs, with numbers.",
    minutes: 9,
    sections: [
      {
        h: "The beam splitter as a rotation",
        p: [
          "A beam splitter has two input paths and two output paths. A photon entering one input leaves by one output or the other, with probabilities set by the splitter's reflectivity R and transmissivity 1 − R. In the amplitude picture it acts on the two path states with a real rotation: the amplitude to be transmitted is √(1 − R) and to be reflected is √R, with a relative minus sign for the other input, as the lab defines it. A 50:50 splitter has R = 1/2 and puts a photon into an equal superposition of the two paths, which is the Hadamard-like operation of the dual-rail qubit.",
        ],
        formula: [
          "B(R) = [[√(1 − R), √R], [−√R, √(1 − R)]]",
          "Mach–Zehnder: B(R₂) · diag(e^{iφ}, 1) · B(R₁)",
        ],
      },
      {
        h: "The Mach–Zehnder interferometer",
        p: [
          "Put a phase shifter between two beam splitters and you have a Mach–Zehnder interferometer. With two perfect 50:50 splitters and a photon entering path 0, the probability of leaving by path 1 is (1 + cos φ)/2 in the lab's convention, so the phase φ switches the photon smoothly from one path to the other. At φ = 0 the photon leaves by one path with certainty and at φ = π by the other. In the lab's convention, the photon entering path 0 leaves by path 1 with probability 1 at φ = 0 and 0 at φ = π, which the lab confirms. This single device is a programmable single-qubit gate: the phase sets one rotation angle and the splitters fix the axes.",
        ],
      },
      {
        h: "What an imperfect splitter costs",
        p: [
          "If the reflectivities are not exactly 1/2 the photon cannot be fully switched off at either output. The fringe visibility, the ratio of the swing to the sum of the maximum and minimum output, is 2√(R₁(1 − R₁)R₂(1 − R₂)) / (R₁(1 − R₂) + R₂(1 − R₁)), which I compared with the lab's numerical value for each row of the table. A splitter of 0.45 followed by 0.55 gives a visibility of 0.980, so 2 percent of the fringe is lost. A single splitter at 0.4 with the other at 0.5 gives 0.980. At 0.3 and 0.5 it is 0.917, at 0.2 it is 0.800 and at 0.1 it is 0.600.",
          "For a single splitter off from 1/2 by a deviation x, the lost contrast is about twice x squared: 0.020 for x = 0.1 and 0.084 for x = 0.2. This is this page's reading of the table and not a derivation. It shows that the loss of contrast is quadratic in the error, so a small error in the splitter is cheap and a large one is not.",
        ],
        table: "mzi",
      },
      {
        h: "Loss is separate from visibility",
        p: [
          "Every component can also lose the photon. In the lab, the survival through three components at 1 percent loss each is 0.99³ = 0.970. This is a different kind of error from imperfect splitting: it reduces the rate at which photons arrive, and not the fringe contrast. In a heralded scheme, where you only keep events in which all photons were detected, loss costs time and not accuracy. In a scheme that has to keep every photon, it ends the computation, which is the subject of the loss guide.",
        ],
      },
      {
        h: "From one qubit to a mesh",
        p: [
          "A network of Mach–Zehnder interferometers can implement any linear-optical unitary on many modes. This is how programmable photonic chips are described, as I recall: a triangular or rectangular mesh of interferometers, each with two tunable phases, can realise an arbitrary transformation of the modes. Each interferometer introduces its own imperfections, and they accumulate across the mesh. The Boson Sampling Lab uses Haar-random unitaries of this kind and shows how the output statistics depend on them.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Treating a beam splitter as a coin flip. It has amplitudes, and amplitudes interfere.",
          "Quoting visibility without saying which splitters.",
          "Confusing loss with imperfect contrast.",
          "Assuming the phase is stable. Real interferometers drift and need active control, which the lab does not model.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Interferometer qubit tab", href: "/photonic-lab" },
      { label: "Boson Sampling Lab", href: "/boson-sampling-lab" },
      { label: "Guide: Photon interference and the controlled-Z gate", href: "/photonic-lab/photon-interference-and-the-controlled-z-gate" },
    ],
    faq: [
      { q: "What is fringe visibility?", a: "How completely the output can be switched off, measured as the swing of the output probability divided by the sum of its maximum and minimum." },
      { q: "Why does a 0.45 splitter cost 2 percent?", a: "The photon cannot be fully switched off at the output, so the contrast falls to 0.98 for the lab's two-splitter case." },
      { q: "What does the phase shifter do?", a: "It changes the relative phase of the two paths, which sets the rotation angle of the qubit." },
      { q: "Can any unitary be made this way?", a: "As I recall, a mesh of such interferometers can make any linear transformation of the modes." },
      { q: "Is loss the same as imperfect splitting?", a: "No. Loss reduces the number of photons that arrive, and imperfect splitting reduces contrast." },
    ],
    related: ["what-a-photonic-qubit-is", "photon-interference-and-the-controlled-z-gate", "loss-heralding-and-resource-costs"],
  },
  {
    slug: "photon-interference-and-the-controlled-z-gate",
    title: "Photon interference and the controlled-Z gate",
    summary: "How two photons meeting on a beam splitter make an entangling gate that works one time in nine, with the amplitudes worked out and checked.",
    minutes: 10,
    sections: [
      {
        h: "Two photons on a beam splitter",
        p: [
          "When one photon enters each input of a beam splitter, there are two ways for them to come out in different outputs: both are transmitted, or both are reflected. Their amplitudes are t² and −r², where t is the amplitude to be transmitted and r to be reflected, and the minus sign comes from the splitter's unitarity. For identical photons the two ways cannot be told apart and their amplitudes add: t² − r². For a 50:50 splitter this is zero, and the photons never leave in different outputs: they bunch, both leaving through one output. This is the Hong–Ou–Mandel effect, from the 1987 paper listed in the sources, and it is the simplest case of the interference that photonic gates use.",
          "If the splitter is not 50:50, the coincidence amplitude is not zero. For transmissivity 1/3 it is 1/3 − 2/3 = −1/3. A photon that passes alone, without a partner, has amplitude t = 1/√3 for staying in its path. The difference between these cases is the source of the gate.",
        ],
        formula: ["coincidence amplitude for identical photons: t² − r²,   t² = 1/3,  r² = 2/3  →  −1/3"],
      },
      {
        h: "The gate",
        p: [
          "Take two dual-rail qubits with rails a₀, a₁ and b₀, b₁. Overlap the two |1⟩ rails a₁ and b₁ on a beam splitter with transmissivity 1/3. Dim the two |0⟩ rails, a₀ and b₀, by an amplitude 1/√3 so that a photon passing through them is as likely to arrive as one passing through the splitter. Keep only events in which one photon is found in each qubit's pair of rails. Now check the four input states. For |00⟩ both photons are in dimmed rails: amplitude (1/√3)² = 1/3. For |01⟩, one is dimmed and the other stays in its rail: (1/√3)(1/√3) = 1/3. For |10⟩ the same: 1/3. For |11⟩ the two photons meet on the splitter and the coincidence amplitude is −1/3. So all four amplitudes have the same size, 1/3, and the |11⟩ one has the opposite sign: this is a controlled-Z gate, and it succeeds with probability (1/3)² = 1/9 for a given computational input.",
          "I computed these amplitudes with permanents in the lab's engine and by a separate script that applies creation operators one at a time; both give 0.3333, 0.3333, 0.3333 and −0.3333, and a success probability of 0.1111 for the |+⟩|+⟩ input. The code in the last guide reproduces it. The gate is post-selected, meaning that you only know it worked by detecting the photons after the fact, and the photons are consumed by the detection. That makes this gate useful as a demonstration, and not as a building block inside a longer computation. The next guide describes how KLM fixes that.",
        ],
        table: "cz",
      },
      {
        h: "What the table shows",
        p: [
          "The first rows of the table vary the overlap v between the two photons: the fidelity of the output state falls from 1 for identical photons to 0.985 at v = 0.99, 0.929 at 0.95, 0.864 at 0.9, 0.5 at 0.5 and 0.25 at 0, where the photons are fully distinguishable and no entanglement is made. The success probability rises as photons become distinguishable, from 0.111 to 0.222, because distinguishable photons no longer interfere destructively on |11⟩. This is a striking fact: a gate with a higher success rate is a worse gate. The distinguishability guide derives the formula.",
          "The last rows vary the splitter transmissivity with the dimming kept at its ideal value. A splitter of 0.32 instead of 1/3 gives a fidelity of 0.998. At 0.30 it is 0.990, at 0.36 it is 0.993 and at 0.40 it is 0.956. The gate is therefore fairly tolerant of the splitter, and not at all tolerant of the photons being different. If the dimming is instead re-matched to each transmissivity, taken as the square root of it, the fidelities at 0.30 and 0.40 are slightly lower (0.983 and 0.942), so re-matching in that way does not help.",
        ],
      },
      {
        h: "Why 1/9 matters",
        p: [
          "A success probability of 1/9 means that on average nine attempts are needed, and each needs a new pair of photons. For a computation of many gates, the probability of every gate working in one pass falls as (1/9) to the number of gates. For ten gates that is 3 × 10⁻¹⁰ by this page's arithmetic. A post-selected gate therefore cannot scale, which is the reason for the KLM construction, with heralding and teleportation, and for the fusion-based approach.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Reading the 1/9 as a loss rate. It is the probability that the photons end up in the right outputs, and it is a property of the interference.",
          "Thinking a higher success rate means a better gate. In this gate it means worse photons.",
          "Forgetting the dimmed rails. Without them the amplitudes do not match.",
          "Using the gate inside a larger circuit. It destroys the photons when it is checked.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Two-photon gate tab", href: "/photonic-lab" },
      { label: "Guide: Distinguishability and imperfect photons", href: "/photonic-lab/distinguishability-and-imperfect-photons" },
      { label: "Research: KLM, 2001", href: "/research/knill-laflamme-milburn-linear-optics-2001" },
    ],
    faq: [
      { q: "What is the Hong–Ou–Mandel effect?", a: "Two identical photons entering a 50:50 beam splitter from opposite sides leave together by one output, because the coincidence amplitudes cancel." },
      { q: "Why does the gate work one time in nine?", a: "Each of the four basis outcomes has amplitude of magnitude 1/3, so the probability of the right photon pattern is 1/9." },
      { q: "Is the gate heralded?", a: "No. You learn it worked only by detecting the photons, which consumes them." },
      { q: "Why dim the 0 rails?", a: "So that all four outcomes have equal magnitude, which makes the gate a pure phase gate." },
      { q: "Is this the gate used in real devices?", a: "It is a demonstration gate. Scalable schemes need heralding and are described in the following guides." },
    ],
    related: ["beam-splitters-and-the-mach-zehnder-qubit", "distinguishability-and-imperfect-photons", "the-nonlinear-sign-gate-and-klm"],
  },
  {
    slug: "the-nonlinear-sign-gate-and-klm",
    title: "The nonlinear-sign gate and the KLM scheme",
    summary: "The heralded gate that flips the sign of the two-photon part of a mode, its success probability of one in four, and what component errors do to it.",
    minutes: 10,
    sections: [
      {
        h: "What the gate does",
        p: [
          "The nonlinear-sign gate acts on a single light mode that holds 0, 1 or 2 photons. It leaves the 0- and 1-photon parts alone and flips the sign of the 2-photon part: c₀|0⟩ + c₁|1⟩ + c₂|2⟩ becomes c₀|0⟩ + c₁|1⟩ − c₂|2⟩. This is a nonlinear operation, in the sense that the phase it applies is not proportional to the photon number, and it is exactly what linear optics alone cannot do. A cross-Kerr-like phase on two modes would give a controlled-Z directly, and the nonlinear sign is the linear-optics substitute for it.",
        ],
      },
      {
        h: "How it is built",
        p: [
          "The signal mode, an ancilla mode with exactly one photon in it, and an empty ancilla mode are mixed by a three-mode linear network. The matrix has entries involving √2: 1 − √2, 2^(−1/4), √(3/√2 − 2), 1/2, 1/2 − 1/√2 and √2 − 1/2, which I recalled from the literature and checked: the lab confirms that it is orthogonal to machine precision, so it is a valid lossless network. The gate is declared a success if, after the network, a detector finds exactly one photon in the first ancilla mode and none in the second. Because the total number of photons is conserved, this leaves the signal mode with the same number it had before.",
          "The amplitudes for that event are computed with permanents. For 0, 1 and 2 signal photons the lab finds 0.5, 0.5 and −0.5. So whatever the input, the heralded output is the same state with the 2-photon sign flipped, and the probability of the herald is the sum of the squares of the three amplitudes weighted by the input, which is 0.25 for any normalised input because the three factors have equal magnitude. That is the 1/4 success probability, and it is independent of the input state, which is what makes it useful: the gate can be applied to an unknown state.",
        ],
        formula: [
          "factors ⟨m,1,0|U|m,1,0⟩ = ½, ½, −½   for m = 0, 1, 2",
          "success probability = Σ |cₘ|²/4 = 1/4",
        ],
        table: "ns",
      },
      {
        h: "What component errors do",
        p: [
          "The lab perturbs the two ancilla modes by a rotation of angle d before the network, as a simple stand-in for component error. The table shows an input of equal weights on 0, 1 and 2 photons. At d = 0.02 the infidelity is 1.1 × 10⁻⁴, at 0.05 it is 6.8 × 10⁻⁴, at 0.1 it is 2.8 × 10⁻³ and at 0.2 it is 1.2 × 10⁻². The success probability falls from 0.25 to 0.247, 0.242, 0.234 and 0.214. So the error is roughly quadratic in the angle, about 0.28 times d² at d = 0.1.",
          "The main effect is that the three factors stop being equal: at d = 0.1 they are 0.518, 0.460 and −0.470. Then the heralded state is a distorted version of the intended one, and the success probability depends on the input. For the pure inputs |0⟩, |1⟩ and |2⟩ at d = 0.1 the success probabilities are 0.269, 0.211 and 0.221. Such a gate is no longer input-independent, which matters when it is part of a larger circuit, and any scheme that uses it must tolerate that.",
        ],
      },
      {
        h: "From the NS gate to a controlled-Z",
        p: [
          "Two NS gates, one on each of two modes, with a beam splitter between them, make a controlled-Z. The success probability is the product of the two, 1/16, as I recall from the KLM paper's construction, and I did not simulate this combination here. Its value follows from the 1/4 of each gate, if one assumes that both must succeed independently. A gate that works one time in sixteen would be hopeless in a long computation if failure destroyed the qubits. KLM's central contribution was to show, as I recall, that failure can be made harmless by teleporting the qubits through the gate using entangled ancilla photons prepared in advance, so that a failed attempt can be repeated, and the success probability can be pushed toward one at a cost in extra photons. This is described from memory; the paper has the details and I do not reproduce its resource counts.",
        ],
      },
      {
        h: "Why the scheme was important and why it is not what is built",
        p: [
          "The KLM scheme proved that linear optics, single photons and detectors are enough for universal quantum computing. It did not claim to be practical, and the overhead is very large. Current approaches, as I recall, use the fusion-based architecture, where the overhead is organised differently. The scheme remains the cleanest statement of why the technique works, and the NS gate is the simplest part of it to study.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Treating the NS gate as a controlled gate. It acts on one mode, and two are needed for a two-qubit gate.",
          "Assuming the 1/4 success holds with imperfect components. The lab shows how it varies with input.",
          "Forgetting that the gate needs photon-number-resolving detectors that tell 1 from 2.",
          "Quoting 1/16 for the gate without saying it is the product of two 1/4 values.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Nonlinear-sign gate tab", href: "/photonic-lab" },
      { label: "Research: Knill, Laflamme, Milburn, 2001", href: "/research/knill-laflamme-milburn-linear-optics-2001" },
      { label: "Guide: Loss, heralding and resource costs", href: "/photonic-lab/loss-heralding-and-resource-costs" },
    ],
    faq: [
      { q: "What does the NS gate do?", a: "It flips the sign of the 2-photon component of a mode and leaves the 0- and 1-photon parts unchanged." },
      { q: "Why is it called nonlinear?", a: "The phase it applies is not linear in the photon number, which ordinary linear optics cannot produce deterministically." },
      { q: "What is its success probability?", a: "One in four, for any input, in the ideal case." },
      { q: "How is the success detected?", a: "By finding one photon in the first ancilla mode and none in the second." },
      { q: "Does it work with imperfect detectors?", a: "The lab assumes perfect photon-number-resolving detectors. Real detector imperfections lower the fidelity." },
    ],
    related: ["photon-interference-and-the-controlled-z-gate", "loss-heralding-and-resource-costs", "fusion-and-measurement-based-photonic-computing"],
  },
  {
    slug: "distinguishability-and-imperfect-photons",
    title: "Distinguishability and imperfect photons",
    summary: "Why interference-based gates need identical photons, the formula for the controlled-Z fidelity as the overlap falls, and what it implies for sources.",
    minutes: 9,
    sections: [
      {
        h: "What identical means",
        p: [
          "Two photons are identical, for interference, when they have the same frequency, the same polarisation, the same spatial shape and the same arrival time, within the resolution of the measurement. If any of these differ, in principle the experimenter could tell which photon is which by measuring that property, and the interference between the two paths is weakened or lost. The measure used is the overlap v between the two photons' internal states: v = 1 for identical photons and v = 0 for photons that can be told apart with certainty. It is the fraction of the possible interference that survives.",
          "Real photon sources produce photons that are not perfectly identical, and photons from different sources, in particular, differ in timing and frequency unless special steps are taken. How well photons from a given source can be made identical is a topic of active work, and I do not quote figures for any source here.",
        ],
      },
      {
        h: "The formula for the gate",
        p: [
          "For the post-selected controlled-Z gate, the |11⟩ outcome can be reached in two ways, both photons transmitted and both reflected. With internal overlap v, the two ways differ in which photon sits in which output. This page derives the effect as follows. The coherent amplitude that interferes with the other three outcomes is t² − r²v, and the rest of the |11⟩ probability, r⁴(1 − v²), is incoherent and carries no phase relation. At the ideal settings, t² = 1/3 and r² = 2/3, so the coherent amplitude is (1 − 2v)/3, and the output for an input |+⟩|+⟩ is a state with components (1, 1, 1, 1 − 2v)/6 plus an incoherent part of weight (1 − v²)/9 on |11⟩.",
          "The fidelity with the ideal output (1, 1, 1, −1)/2 and the success probability follow directly, and they come out as F = (1 + v) / (2(2 − v)) and P = (2 − v)/9. I verified the formula in two ways: by the lab's engine, which gives the same numbers at v = 1, 0.9, 0.5 and 0, and by a separate calculation in which each photon has two internal modes and the beam splitter acts on the path while leaving the internal mode alone. The two calculations agree to six decimals at all four values, and so does an off-ideal case with transmissivity 0.36 and dimming 0.58.",
        ],
        formula: [
          "F = (1 + v) / (2 (2 − v)),    P = (2 − v) / 9    (ideal splitter and dimming)",
          "for v close to 1:   1 − F ≈ 1.5 (1 − v)",
        ],
      },
      {
        h: "What the numbers mean",
        p: [
          "Take the rows of the gate table in the previous guide. At v = 0.99 the fidelity is 0.985, so the infidelity is 1.5 percent for a 1 percent loss of overlap, consistent with the factor 1.5 in the formula. At v = 0.9 it is 0.864. At v = 0 the output is a mixture with a fidelity of 0.25, no better than an unentangled state could do with this target. To reach a gate infidelity of 10⁻³ the overlap would have to be above 0.9993. This is this page's arithmetic from the formula, for this one gate.",
          "The success probability goes the opposite way. A distinguishable pair is more likely to produce the right photon pattern, because it does not interfere destructively, and the probability rises from 1/9 at v = 1 to 2/9 at v = 0. A gate's success rate therefore cannot be used as a sign of quality, and a rate above 1/9 here is a symptom of imperfect photons.",
        ],
      },
      {
        h: "How to measure the overlap",
        p: [
          "The standard measurement is the Hong–Ou–Mandel dip. Send two photons into a 50:50 splitter and count coincidences, as a function of the relative delay. For identical photons the coincidence rate falls to zero at zero delay. The depth of the dip is the visibility, which for ideal splitters equals the overlap v of the lab. A source that gives a visibility of 0.9 gives a gate with the fidelity above, if nothing else is wrong. The same quantity is why the Boson Sampling Lab lets you vary photon distinguishability.",
        ],
      },
      {
        h: "Other imperfections that look similar",
        list: [
          "Multi-photon emission: a source that sometimes emits two photons instead of one adds events with the wrong photon number. The lab does not model it.",
          "Spectral correlations: in probabilistic sources, the two photons of a pair can be entangled in frequency, which reduces the purity of each one.",
          "Time jitter and drift: photons from separate sources may arrive at slightly different times, which reduces the overlap.",
          "Polarisation and mode mismatch in the circuit, which reduce the overlap in the same way.",
        ],
        callout: "A photon source specification should state the indistinguishability of its photons, how it was measured, and over what timescale. A single-number purity without that context is not enough to predict a gate.",
      },
      {
        h: "Common mistakes",
        list: [
          "Treating the overlap as a small correction. For this gate 1 percent of it costs 1.5 percent of fidelity.",
          "Assuming that the dip visibility in an experiment equals the overlap when the splitter is not 50:50.",
          "Reading a high success rate as good.",
          "Applying the formula to other gates. It was derived for this one.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Two-photon gate tab, vary the overlap", href: "/photonic-lab" },
      { label: "Boson Sampling Lab", href: "/boson-sampling-lab" },
      { label: "Guide: Photon interference and the controlled-Z gate", href: "/photonic-lab/photon-interference-and-the-controlled-z-gate" },
    ],
    faq: [
      { q: "What is photon distinguishability?", a: "The extent to which two photons can be told apart by any property, which reduces how much they interfere." },
      { q: "How is it measured?", a: "By the depth of the Hong–Ou–Mandel dip in coincidences as a function of delay." },
      { q: "How sensitive is the gate?", a: "For small loss of overlap, the infidelity is about 1.5 times the loss in the lab's formula." },
      { q: "Why does success probability rise?", a: "Distinguishable photons do not cancel on the |11⟩ outcome, so more events pass the coincidence test, and they are the wrong ones." },
      { q: "Does the formula apply to every gate?", a: "No. It was derived and checked for this post-selected controlled-Z gate only." },
    ],
    related: ["photon-interference-and-the-controlled-z-gate", "the-nonlinear-sign-gate-and-klm", "loss-heralding-and-resource-costs"],
  },
  {
    slug: "loss-heralding-and-resource-costs",
    title: "Loss, heralding and resource costs",
    summary: "How photon loss and probabilistic gates compound with circuit size, with the survival arithmetic for different photon numbers and depths.",
    minutes: 9,
    sections: [
      {
        h: "Loss is the main enemy",
        p: [
          "A photon that is lost leaves no trace in the qubit, and in a dual-rail encoding it takes the information with it. Photons are lost at every component: scattering in waveguides, imperfect coupling between components, absorption, and inefficient sources and detectors. In a circuit with many photons and many components, the chance that every photon survives falls exponentially. If each photon passes through d components and each component loses a fraction l, the probability that all n photons survive is (1 − l) to the power n·d.",
        ],
        table: "loss",
      },
      {
        h: "Reading the table",
        p: [
          "With 0.1 percent loss per component, 10 photons each passing through 50 components all survive with probability 0.606, and 50 photons through 50 components with probability 0.082. At 1 percent, the same cases give 0.0066 and 1.2 × 10⁻¹¹. At 5 percent, 10 photons through 10 components all survive with probability 0.0059, and 50 photons through 50 components with probability 2 × 10⁻⁵⁶. Even a loss of 1 percent per component, which sounds small, makes a circuit of this size hopeless if it needs every photon. These numbers are this page's arithmetic for independent loss.",
          "The lesson is that photonic computing needs very low-loss components, or schemes that tolerate loss. I give no figures for achieved component loss because they vary widely by technology and change quickly. The hardware pages and the manufacturers' documents are the place to look.",
        ],
      },
      {
        h: "Heralding and repeat-until-success",
        p: [
          "A heralded gate announces whether it worked. The NS gate does this with its detector pattern. If the gate fails, the signal photon has been disturbed, but, as I recall, the KLM scheme arranges teleportation so that the quantum information is kept elsewhere, and the gate attempt can be repeated using fresh ancilla photons. The expected number of attempts is 1 over the success probability: 4 for an NS gate with a one-in-four chance, 9 for the post-selected controlled-Z, and 16 for a controlled-Z built from two NS gates. The lab's last tab shows this in its table.",
          "Repeating a gate costs photons and time, and each new photon is another chance for loss. So the resource count of a heralded scheme is the number of attempts times the photons per attempt times the loss cost of every one. This is why the KLM scheme, though it proves universality, is described, as I recall, as having a very large overhead. I do not quote the overhead numbers, because I cannot reproduce them reliably.",
        ],
      },
      {
        h: "Without heralding, success multiplies",
        p: [
          "A scheme with no heralding and no repeat has to succeed every time. For a gate with success probability p in a circuit of G such gates, the chance of success is p^G. With p = 1/4 and G = 10 that is 9.5 × 10⁻⁷, and with p = 1/9 it is 2.9 × 10⁻¹⁰, by this page's arithmetic. That is the difference between a demonstration, which is run until it succeeds once, and a computation.",
        ],
        formula: ["P(all photons survive) = (1 − l)^(n d),    P(G gates all succeed) = p^G"],
      },
      {
        h: "What helps",
        list: [
          "Lower loss per component. The exponent makes this the most effective improvement.",
          "Fewer components per photon path: a shallower circuit.",
          "Error correction that treats a lost photon as an erasure, whose location is known from the missing detection, as I recall. Erasures are easier to correct than unknown errors.",
          "Multiplexing: using many attempts in parallel and choosing the one that worked, to turn a probabilistic source or gate into a nearly deterministic one, as I recall.",
        ],
      },
      {
        h: "How to read a photonic claim",
        list: [
          "How many photons were detected, out of how many generated?",
          "What is the total transmission of the circuit, including sources and detectors?",
          "Is the quoted success rate for a single attempt or after multiplexing?",
          "Were results post-selected, and on what?",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Quoting loss per component as if it were the whole system's loss.",
          "Forgetting that survival is multiplicative over photons.",
          "Treating post-selection as free. It reduces the data rate and hides failures.",
          "Comparing a heralded rate with an unheralded one.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Loss and resources tab", href: "/photonic-lab" },
      { label: "Hardware: Xanadu Borealis", href: "/hardware/xanadu-borealis" },
      { label: "Guide: The nonlinear-sign gate and KLM", href: "/photonic-lab/the-nonlinear-sign-gate-and-klm" },
    ],
    faq: [
      { q: "Why is loss so damaging?", a: "Survival of all photons falls exponentially with the number of photons and components." },
      { q: "What does heralding do?", a: "It announces whether a gate worked, so failed attempts can be discarded and repeated." },
      { q: "What is an erasure?", a: "An error whose location is known, such as a missing photon, which is easier to correct than one whose location is unknown." },
      { q: "How many tries does the 1/9 gate need?", a: "Nine on average." },
      { q: "Is multiplexing a fix?", a: "It helps the probabilistic steps, but it needs many sources and fast switching, which have their own loss." },
    ],
    related: ["the-nonlinear-sign-gate-and-klm", "fusion-and-measurement-based-photonic-computing", "reproduce-the-photonic-lab-in-python"],
  },
  {
    slug: "fusion-and-measurement-based-photonic-computing",
    title: "Fusion and measurement-based photonic computing",
    summary: "The alternative to gate-by-gate computation: build small entangled states of photons, join them by measurements, and compute by choosing what to measure.",
    minutes: 9,
    sections: [
      {
        h: "A different way to compute",
        p: [
          "In the gate model, qubits are stored and gates are applied one after another. In measurement-based computing, a large entangled state of many qubits, called a cluster state, is prepared first, and the computation is done by measuring the qubits one at a time, with the choice of each measurement depending on earlier results. The measurement outcomes are random, but the dependence on earlier outcomes corrects them. This model is equivalent in power to the gate model, as I recall from the literature. For photons it has a large attraction: photons are easy to measure, and are consumed anyway.",
        ],
      },
      {
        h: "Fusion gates",
        p: [
          "How does one build a large entangled state out of photons that do not interact? The answer used in the photonic literature, as I recall, is the fusion gate. Two small entangled states are brought together, and two of their photons are sent through a beam splitter and measured. The measurement joins the two states into a larger one, if the outcome is the right kind. The basic fusion operation succeeds with probability one half, as I recall from the work of Browne and Rudolph, and when it fails it leaves the state in a form that can be repaired, rather than destroying it. This is related to the interference in the controlled-Z gate of the earlier guides: the measurement is of a pair of photons after interference on a beam splitter, with the outcome determined by that interference.",
          "I do not simulate fusion in this lab, and the one-half is cited from memory. The lab's two-photon gate shows the underlying idea: interference on a splitter followed by a coincidence detection. Fusion uses a variant of it in which the detection projects two photons onto an entangled state.",
        ],
      },
      {
        h: "Fusion-based quantum computation",
        p: [
          "The 2023 paper by Bartolucci and coauthors, listed in the sources and on the site's research pages, proposes an architecture in which the computation is organised as many small resource states, each made from a few photons, joined by fusion measurements, with error correction built in at the level of the pattern of fusions. As I recall, it is the basis of the design of at least one large photonic effort, and I do not claim which. I also do not quote the loss thresholds or resource counts of that paper, since I cannot reproduce them reliably from memory. Read the paper.",
        ],
        callout: "Fusion-based computing turns the problem of photon loss and probabilistic gates into a problem of error correction thresholds. How much loss a given architecture tolerates is a question for the paper and the engineers, and not for this lab.",
      },
      {
        h: "Where the lab's tabs fit",
        list: [
          "Interferometer tab: the beam splitters and phase shifters that route photons to the fusion measurements.",
          "Two-photon gate tab: the interference and detection that fusion uses, and the sensitivity to photon overlap.",
          "Loss tab: why the amount of loss each photon sees decides whether the scheme can work.",
          "Nonlinear-sign tab: the earlier KLM route, which this architecture largely replaces in practice, as I recall.",
        ],
      },
      {
        h: "Sampling machines are different again",
        p: [
          "The photonic advantage experiments of 2020 and 2022 on this site's research pages were Gaussian boson sampling, where squeezed light is sent through a large interferometer and the photon patterns at the output are sampled. That is not a gate-based or measurement-based computation of a general problem. It is a sampling task for which classical simulation is believed to be hard at large size. The Boson Sampling Lab on this site works through the physics and the verification problem, and its guides discuss how claims about it were challenged by classical algorithms.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Conflating Gaussian boson sampling with a gate-based photonic computer.",
          "Treating a 50 percent fusion success as a gate error rate. It is a heralded success probability, and failures are handled by the architecture.",
          "Quoting a resource number for an architecture without saying which error model it assumes.",
          "Assuming that measurement-based computing needs no gates at all. It needs entangled resource states, which must be made by something.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Two-photon gate tab", href: "/photonic-lab" },
      { label: "Research: Bartolucci et al., 2023", href: "/research/bartolucci-fusion-based-quantum-computation-2023" },
      { label: "Future: photonic quantum computing", href: "/future/photonic-quantum-computing-future" },
    ],
    faq: [
      { q: "What is a cluster state?", a: "A large entangled state used as the resource for measurement-based computing." },
      { q: "What is a fusion gate?", a: "A measurement on two photons, from different small states, that joins the states into one larger entangled state when it succeeds." },
      { q: "Is fusion deterministic?", a: "As I recall, the basic version succeeds half the time, and failures are handled in the architecture." },
      { q: "Does the lab simulate fusion?", a: "No. It simulates the interference and detection that the idea builds on." },
      { q: "Is Gaussian boson sampling measurement-based computing?", a: "No. It is a sampling experiment, covered in the Boson Sampling Lab." },
    ],
    related: ["the-nonlinear-sign-gate-and-klm", "loss-heralding-and-resource-costs", "what-a-photonic-qubit-is"],
  },
  {
    slug: "reproduce-the-photonic-lab-in-python",
    title: "Reproduce the photonic lab in Python",
    summary: "A short script that applies creation operators one at a time to get the nonlinear-sign gate and the controlled-Z amplitudes without permanents, with its output.",
    minutes: 8,
    sections: [
      {
        h: "What the script does",
        p: [
          "The script computes photon-number amplitudes through a linear-optical network in the most direct way: it starts with the vacuum and applies, for each input photon, the operator that turns a photon in input mode i into a sum over output modes weighted by the matrix elements. Each application raises the occupation of the chosen output mode and multiplies by the square root of the new occupation. After all input photons are applied the state is a sum over output patterns, and the amplitude of a pattern is read off, with a factor to normalise inputs with several photons in one mode.",
          "The lab uses a different method, the permanent of a submatrix, which is the standard closed form for these amplitudes. The two should agree, and they do, so the script is a check of the lab's engine. It then builds the nonlinear-sign network, checks its unitarity and the three factors, and builds the dimmed beam-splitter network of the controlled-Z gate and prints its four coincidence amplitudes. I ran it. The printed output below is what it gave.",
        ],
        code: DEMO,
      },
      {
        h: "Reading the output",
        p: [
          "The unitarity error of the nonlinear-sign matrix is 2 × 10⁻¹⁶, so it is orthogonal to machine precision. The three factors are 0.5, 0.5 and −0.5, and the success probability is 0.25. For the controlled-Z network the four coincidence amplitudes are 0.333333, 0.333333, 0.333333 and −0.333333, and the success probability for the |+⟩|+⟩ input is 0.1111, which is 1/9. These match the lab's numbers.",
          "I also ran a larger version of the check, with each photon given two internal modes so that partial distinguishability can be represented, and compared the lab's formula F = (1 + v)/(2(2 − v)) at v = 1, 0.9, 0.5 and 0, and the nonlinear-sign fidelities at three error angles. All agree to the six decimals printed in the lab's tables. That larger script is not reproduced here, but it only adds a second internal index to each mode.",
        ],
      },
      {
        h: "Extensions to try",
        list: [
          "Add the error angle: multiply the network by a rotation of the two ancilla modes and reproduce the infidelities 1.1 × 10⁻⁴, 6.8 × 10⁻⁴ and 2.8 × 10⁻³ at angles 0.02, 0.05 and 0.1.",
          "Change the beam-splitter transmissivity of the controlled-Z network to 0.36 with dimming 0.58 and see the success probability and fidelity of 0.1084 and 0.9927.",
          "Build the Hong–Ou–Mandel experiment: one photon in each input of a 50:50 splitter, and check that the coincidence amplitude is zero.",
          "Add loss by embedding the network in a larger unitary with extra environment modes, and see how the heralded amplitudes shrink.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Forgetting the square root of the occupation when raising a mode, which gives wrong amplitudes for two photons in one mode.",
          "Forgetting to divide by the square root of the factorial of the input occupations.",
          "Mixing up the matrix index convention: here U[j][i] takes input i to output j.",
          "Counting coincidence events without restricting to the patterns that correspond to the qubit basis.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: compare with the Nonlinear-sign gate tab", href: "/photonic-lab" },
      { label: "Lab: compare with the Two-photon gate tab", href: "/photonic-lab" },
      { label: "Guide: The nonlinear-sign gate and KLM", href: "/photonic-lab/the-nonlinear-sign-gate-and-klm" },
    ],
    faq: [
      { q: "Do I need special packages?", a: "Only NumPy. The standard library supplies the factorial." },
      { q: "Why not use permanents?", a: "The script is a check, so it uses a different method from the lab. Permanents are faster for many photons." },
      { q: "Why does the output pattern use three numbers?", a: "They are the photon counts in the signal mode and the two ancilla modes." },
      { q: "Is this efficient for many photons?", a: "No. The number of terms grows quickly, which is related to why photon sampling is hard to simulate." },
      { q: "Does it include loss?", a: "No. Loss can be added with extra environment modes." },
    ],
    related: ["photon-interference-and-the-controlled-z-gate", "the-nonlinear-sign-gate-and-klm", "distinguishability-and-imperfect-photons"],
  },
];

export function getGuide(slug: string): PhotonicGuide | undefined {
  return guides.find((g) => g.slug === slug);
}
