import type { Lesson } from "../lessonTypes";
import { p, h3, ul, math, example, callout, diagram, table, check, circuit, g } from "../lessonBuild";

export const controlElectronicsForQubitsLesson: Lesson = {
  slug: "control-electronics-for-qubits",
  level: 4,
  levelTitle: "Hardware & Error Correction",
  title: "Control Electronics for Qubits",
  seoTitle: "Control Electronics for Qubits: IQ Upconversion (5.0 GHz LO + 100 MHz IF), Pulse Area θ = ∫Ω dt, Gaussian π Pulses, DAC Specs, Feedback Latency, 63 µs Decoders and Cryo-CMOS",
  description:
    "How a gate in a program becomes a shaped microwave pulse on a superconducting qubit: the control stack, carrier and envelope, IQ modulation and single-sideband upconversion with worked sidebands at 4.9 and 5.1 GHz, image rejection in dB, the Rabi rule θ = ∫Ω(t)dt with a Gaussian π pulse computed to 20.9 MHz peak Rabi frequency, pulse spectra, amplitude calibration by error amplification, sampling rates and DAC resolution from vendor specifications, the readout return path, feedback latency for dynamic circuits, decoder throughput for surface-code QEC with Google’s reported 63 µs latency, cryogenic CMOS controllers, and what happened to Qiskit Pulse.",
  intro: [
    "A quantum program says “apply RX(π/2) to qubit 3”. The qubit, a superconducting circuit at about ten millikelvin, understands none of that. It responds only to an oscillating voltage at its transition frequency, a few gigahertz, with a particular amplitude, duration and phase. Everything between the line of code and that voltage is classical electronics: compilers, sequencers, digital-to-analog converters, mixers, filters, attenuators and cables. On the way back, a weak microwave tone leaving the chip has to be amplified, digitised and turned into a 0 or a 1, sometimes fast enough to change what the next pulse does.",
    "This lesson follows that path with numbers. It shows how a 5.0 GHz local oscillator and a 100 MHz intermediate frequency produce a clean tone at 5.1 GHz and an unwanted image at 4.9 GHz, why the rotation angle of a gate is the area under the pulse envelope, how big a Gaussian π pulse has to be, how many bits a DAC needs, how long a feedback decision takes, and how fast an error-correction decoder must run to keep up with a 1.1 µs cycle. Vendor specifications and published results are quoted from pages opened for this lesson and labelled as the vendors’ or authors’ figures.",
    "The examples use superconducting transmon qubits, because their control is the most electronics-heavy and the best documented, but the same ideas carry over to spin qubits (microwave and baseband pulses) and, with lasers in place of microwaves, to trapped ions and neutral atoms. The Superconducting Qubits and Transmon Qubit lessons cover the device physics, Ramsey calibration and DRAG; this lesson links to them rather than repeating them.",
  ],
  youWillLearn: [
    "The layers between a quantum program and the voltage that reaches a qubit, and the time scale each works on.",
    "How IQ modulation turns two slow baseband signals and one fast local oscillator into a single-sideband microwave tone, and where the image and the LO leakage come from.",
    "Why the rotation angle of a resonant pulse is θ = ∫Ω(t)dt, and how to size a Gaussian π or π/2 pulse from that rule.",
    "How pulse shape sets the spectrum, why smooth edges matter for leakage and crosstalk, and how repeated pulses expose a 2% amplitude error.",
    "What sampling rate and DAC resolution mean for timing and angle precision, read against real instrument specifications.",
    "How the readout signal is amplified and digitised, and why the first amplifier dominates the noise.",
    "What sets the latency of mid-circuit feedback, what IBM’s dynamic circuits currently allow, and why a QEC decoder needs throughput as well as low latency.",
    "Why cryogenic CMOS controllers are being built, what the published prototypes report, and what replaced pulse-level programming in Qiskit.",
  ],
  prerequisites: [
    { slug: "superconducting-qubits", title: "Superconducting Qubits" },
    { slug: "rotation-gates", title: "Rotation Gates" },
  ],
  next: [
    { slug: "t1-t2-and-decoherence", title: "T1, T2 and Decoherence" },
    { slug: "readout-and-measurement-errors", title: "Readout and Measurement Errors" },
  ],
  checkedOn: "December 21, 2026",
  refsNote:
    "The explanations, worked examples and numbers on this page were written and computed for this site. Sidebands, image rejection, pulse areas, Rabi frequencies, pulse spectra, error amplification, DAC step sizes, noise temperatures, latency budgets and decoder data rates were computed in NumPy 2.5.3 (QuantumAtlas calculation); parameters marked as illustrations were chosen for teaching and do not describe a specific device. Circuit widgets are QuantumAtlas simulations. Each reference below was opened on 21 December 2026, and its note says what was checked there. Instrument specifications are the vendors’ published figures and hardware results are the authors’ reported values, both as of the date of each source.",
  sections: [
    {
      id: "stack",
      heading: "From a line of code to a voltage on a wire",
      blocks: [
        p("Start at the top. A circuit written in Qiskit or another framework is first transpiled: mapped onto the device’s qubit layout and rewritten in the device’s native gates. That list is short, typically a √X pulse, a z rotation, one two-qubit gate and measurement. Each native gate has a calibrated pulse recipe kept by the provider: a waveform, an amplitude, a duration, a frequency and a phase for a particular physical channel. Compilation therefore ends with a timed list of pulses, one list per channel, sometimes called a schedule."),
        p("The schedule is loaded into the control hardware. A sequencer, a small processor clocked in step with the rest of the system, steps through the list and tells a waveform generator which samples to play and when. A digital-to-analog converter (DAC) turns those samples into a voltage. Analog electronics then mix the voltage up to the qubit frequency, filter it, and send it into the refrigerator, where attenuators on each temperature stage cut down both the signal and the thermal noise travelling with it. A readout pulse goes in the same way; its reflection or transmission comes back through amplifiers, is digitised by an analog-to-digital converter (ADC), demodulated and compared with a threshold to give a bit."),
        diagram("qc-stack", "The five layers of a quantum computer, from physical qubits at the bottom to applications at the top. This lesson is about the second layer from the bottom, control and compilation: the classical electronics that turn native gates into pulses and readout signals into bits. The bracket marks the lower three layers, where error rates and qubit counts currently limit progress."),
        table(
          ["Stage", "What it does", "Typical time scale"],
          [
            ["Transpiler", "Maps the circuit to the chip and to native gates", "Milliseconds to seconds, before the job runs"],
            ["Pulse library and scheduler", "Replaces each native gate with a calibrated waveform on a channel", "Done once per job; calibrations refreshed as the device drifts"],
            ["Sequencer", "Plays the schedule, waits for triggers, branches on results", "Clock periods of about a nanosecond"],
            ["DAC and IQ upconversion", "Produces the shaped microwave pulse", "Sample spacing of 0.17 to 1 ns in the instruments below"],
            ["Cryogenic wiring", "Attenuates and filters on the way down", "Signal delay of a few nanoseconds per metre of cable"],
            ["Readout chain and ADC", "Amplifies, digitises and demodulates the returning tone", "Hundreds of nanoseconds to a microsecond per measurement"],
            ["Real-time decision", "Turns readout into a bit and, if needed, changes later pulses", "Hundreds of nanoseconds and up"],
          ],
          "The control path in order. The sample spacings follow from the vendor sampling rates quoted later; the readout and decision ranges are order-of-magnitude illustrations, made concrete later in this lesson."
        ),
        p("The stack is not one-directional. Mid-circuit measurement, active reset and error correction need results to flow back to the sequencer and change the schedule while the qubits wait, which makes latency a figure of merit alongside noise and resolution."),
      ],
    },
    {
      id: "carrier",
      heading: "Carrier, envelope and phase: what a drive pulse is",
      blocks: [
        p("A single-qubit drive is a microwave voltage of the form V(t) = A(t)·cos(ω_d·t + φ). Three numbers do three different jobs. The carrier frequency ω_d = 2π·f_d is set close to the qubit transition frequency f_01, so that the drive is resonant. The envelope A(t) is slow compared with the carrier: it rises and falls over tens of nanoseconds while the carrier oscillates hundreds of times. The phase φ chooses the axis of the rotation."),
        p("The cleanest way to see this is the rotating frame. Viewed in a frame that turns at the drive frequency, and after dropping terms that oscillate at twice the carrier frequency (the rotating-wave approximation), the qubit sees a nearly static Hamiltonian. Its detuning term rotates the state about z, and its drive term rotates the state about an axis in the x-y plane whose direction is the drive phase φ. The strength of that drive, written Ω(t) and called the Rabi frequency, is proportional to the envelope A(t); the constant of proportionality depends on how strongly the line couples to the qubit and is measured, not computed, on each device."),
        math([
          "V(t) = A(t)·cos(ω_d t + φ)",
          "H_rot / ħ = (Δ/2)·σz + (Ω(t)/2)·(cos φ·σx + sin φ·σy),   Δ = ω_01 − ω_d",
          "Ω(t) = κ·A(t),   κ fixed by the coupling of line to qubit",
        ], "The resonant drive in the rotating frame, with the rotating-wave approximation. Sign conventions for Δ and φ differ between textbooks; the structure is what matters here."),
        p("With Δ = 0, φ = 0 gives a rotation about x and φ = π/2 a rotation about y."),
        callout("Z rotations cost nothing", "A rotation about z needs no pulse at all: shifting the phase of every later pulse on that qubit by an angle is equivalent to an RZ by that angle, which is why the Superconducting Qubits lesson calls these virtual Z gates. The electronics implement them by adding a number to a phase register, so they take zero time and add no error. That one trick removes a whole class of pulses from every circuit, and it means the phase of the hardware oscillators must be tracked continuously for the whole job: every pulse’s phase is measured against the same reference clock."),
      ],
    },
    {
      id: "iq",
      heading: "IQ modulation: making 5.1 GHz from 5.0 GHz and 100 MHz",
      blocks: [
        p("A DAC could in principle synthesise the whole 5 GHz waveform directly, but that needs a sampling rate above 10 GSa/s per channel and a lot of data. The traditional and still common approach splits the job in two. A fixed microwave oscillator, the local oscillator (LO), supplies the fast carrier. Two DAC channels, called I (in-phase) and Q (quadrature), produce slow signals that carry the envelope and a small frequency offset called the intermediate frequency (IF). An IQ mixer multiplies I by cos(ω_LO·t) and Q by sin(ω_LO·t) and subtracts the products. The result is the LO frequency shifted by the IF, with the envelope and phase carried along."),
        math([
          "I(t) = A(t)·cos(ω_IF t + φ),   Q(t) = A(t)·sin(ω_IF t + φ)",
          "V(t) = I(t)·cos(ω_LO t) − Q(t)·sin(ω_LO t)",
          "V(t) = A(t)·cos((ω_LO + ω_IF)·t + φ)",
          "flip the sign of Q:  V(t) = A(t)·cos((ω_LO − ω_IF)·t − φ)",
        ], "The product-to-sum identity cos a·cos b − sin a·sin b = cos(a + b). The two sidebands at ω_LO ± ω_IF are selected by the sign of the Q signal."),
        p("Herrmann and colleagues at ETH Zurich and Zurich Instruments, in a 2022 preprint comparing up-conversion schemes, write the ideal mixer output in exactly this way and note that reversing the sign of the IF moves the tone from f_LO + f_IF to f_LO − f_IF. In a physical mixer the two products are formed by separate circuits and combined; the unwanted sideband, which they call the image, is removed by destructive interference, so it disappears only if the I and Q paths are perfectly balanced."),
        example(
          "LO at 5.0 GHz, IF at 100 MHz",
          "Sum sideband: 5.0 + 0.1 = 5.1 GHz. Difference sideband: 5.0 − 0.1 = 4.9 GHz. These are the only two frequencies a mixer can produce from these inputs at first order.",
          "With I = cos(2π·100 MHz·t) and Q = +sin(2π·100 MHz·t), the formula above gives a pure 5.1 GHz tone. I checked by building the signal on a 100 GSa/s time grid and taking a Fourier transform: the 4.9 GHz bin is 3 × 10⁻¹¹ of the 5.1 GHz bin, numerical noise, and the 5.0 GHz bin is equally empty.",
          "Changing the sign of Q swaps the result: a pure 4.9 GHz tone. So one LO can serve a qubit at 5.1 GHz or one at 4.9 GHz, chosen in software.",
          "Why not set the IF to zero and the LO to 5.1 GHz? Because any LO that leaks through the mixer would then sit exactly on the qubit frequency and drive it all the time. With a 100 MHz IF the leakage lands 100 MHz away from the qubit, where it does far less. QuantumAtlas calculation.",
        ),
        h3("How good is the cancellation?"),
        p("Herrmann and colleagues write the image amplitude as Y_IM = ½·|1 − r·e^(iδ)|, where r is the ratio of the gains of the two paths and δ the phase error between them; the wanted sideband scales as ½·|1 + r·e^(iδ)|. The ratio of the two, in decibels relative to the carrier (dBc), shows how unforgiving the scheme is."),
        table(
          ["Gain mismatch r", "Phase error δ", "Image relative to wanted tone"],
          [
            ["1.01 (1%)", "0°", "−46.1 dBc"],
            ["1.00", "1°", "−41.2 dBc"],
            ["1.01 (1%)", "1°", "−40.0 dBc"],
            ["1.05 (5%)", "5°", "−26.0 dBc"],
            ["1.001 (0.1%)", "0.1°", "−60.0 dBc"],
          ],
          "Image rejection from gain and phase imbalance, from the image formula of Herrmann et al. The 1% and 1° case was also checked by direct simulation of the imbalanced mixer, which gives −40.0 dBc. QuantumAtlas calculation."
        ),
        p("A −40 dBc image is an amplitude ratio of 1%, which sounds small but is a coherent tone 200 MHz away from the intended one, exactly where a neighbouring qubit might sit. Mixers are therefore calibrated: DC offsets on I and Q cancel the LO leakage, and small gain and phase corrections cancel the image. Herrmann and colleagues report that after calibration the LO leakage and image of their IQ setup were about 70 dB below a 6 GHz test tone (made from a 5.9 GHz LO and a 100 MHz IF), while the spurious-free dynamic range was limited to 52 dB by a higher-order mixing product at f_LO + 2f_IF. Their alternative double-conversion scheme, which uses fixed filters instead of interference and needs no IQ calibration, reached 72 dB. In single-qubit randomised benchmarking with 50 ns DRAG pulses, they report average errors per Clifford of 0.169 ± 0.007% for IQ mixing and 0.161 ± 0.008% for double conversion, a difference of about one standard deviation."),
        example(
          "Several qubits on one LO",
          "An illustration: three qubits at 4.85, 5.05 and 5.20 GHz share one LO at 5.0 GHz. The IFs are 4.85 − 5.0 = −150 MHz, +50 MHz and +200 MHz.",
          "The DAC plays the sum of three IQ pairs, one per IF, each with its own envelope and phase. All three tones fit inside a ±500 MHz band, which is the instantaneous RF bandwidth Zurich Instruments specifies for the SHFSG’s RF path.",
          "The price is that the DAC’s amplitude range is shared, and every intermodulation product of the three tones is a potential stray drive. This is one reason vendors quote spurious-free dynamic range alongside bandwidth. QuantumAtlas calculation.",
        ),
      ],
    },
    {
      id: "area",
      heading: "Pulse area: why the rotation angle is ∫Ω(t)dt",
      blocks: [
        p("On resonance (Δ = 0) and with a fixed phase φ, the rotating-frame Hamiltonian at every instant is proportional to the same matrix, cos φ·σx + sin φ·σy. Matrices that are multiples of one fixed matrix commute with each other, so the time-ordered evolution collapses into a single exponential, and the angles of all the infinitesimal rotations simply add. The total rotation angle is the integral of the Rabi frequency over the pulse, called the pulse area. The shape of the envelope does not matter for the angle; only its area does."),
        math([
          "U = exp(−i·(θ/2)·(cos φ·σx + sin φ·σy)),   θ = ∫ Ω(t) dt",
          "square pulse of length T:  θ = Ω·T",
          "Gaussian Ω(t) = Ω_max·exp(−t²/2σ²), untruncated:  θ = Ω_max·σ·√(2π)",
          "truncated to |t| ≤ 2σ:  θ = Ω_max·σ·√(2π)·erf(√2) = 0.9545·Ω_max·σ·√(2π)",
        ], "Pulse area for resonant driving with constant phase. This is the rule the RX(θ) gate rests on; the Rotation Gates lesson defines RX(θ) itself."),
        example(
          "Sizing a Gaussian π pulse with σ = 10 ns, cut at ±2σ",
          "Total length 4σ = 40 ns. Untruncated area per unit peak: σ·√(2π) = 10 ns × 2.5066 = 25.07 ns. Truncation at ±2σ keeps a fraction erf(√2) = 0.9545, so the area is 23.93 ns per unit Ω_max. A direct numerical integral gives the same 23.93 ns.",
          "For θ = π: Ω_max = π / 23.93 ns = 1.313 × 10⁸ rad/s, so Ω_max/2π = 20.9 MHz. Without truncation it would be 19.9 MHz.",
          "For θ = π/2: halve the amplitude, Ω_max/2π = 10.4 MHz, keeping the same duration. Halving the amplitude rather than the length keeps every single-qubit gate on the same time grid.",
          "A square pulse of the same 40 ns needs only Ω/2π = 1/(2T) = 12.5 MHz for a π rotation, because it spends its whole length at full height. The Gaussian pays for its smooth edges with a higher peak.",
          "Check: integrating the two-level Schrödinger equation step by step with this Gaussian gives P(1) = 0.99999999 for the π pulse and 0.5000 for the half-amplitude pulse. QuantumAtlas calculation.",
        ),
        p("Real systems often use a “lifted” Gaussian, shifting the curve down so that it starts and ends exactly at zero instead of jumping from 0.135 of the peak. For the same σ and 40 ns length that reduces the area per unit peak to 21.41 ns, so the π pulse needs Ω_max/2π = 23.4 MHz. The number that matters for the hardware is the maximum: it sets how much of the DAC’s range and the line’s power a π pulse uses."),
        p("The widgets below stand for two pulses on the same channel, one with half the area of the other. The simulator applies ideal rotations; it does not model the envelope, but by the rule above an ideal resonant pulse of area θ is exactly RX(θ)."),
        circuit({
          title: "A pulse of area π/2: RX(π/2) then measure",
          n: 1,
          cols: [[g.RX(0, Math.PI / 2)]],
          measure: [0],
          shots: 1024,
          predict: "The pulse rotates |0⟩ a quarter turn about x, to a point on the equator of the Bloch sphere. What fraction of shots should read 1?",
          explain: "P(0) = P(1) = 0.5 exactly (NumPy: [0.5, 0.5]), so about 512 of 1,024 shots read 1, give or take the usual sampling spread of about ±16. On hardware this is the pulse at the 10.4 MHz peak computed above. QuantumAtlas simulation.",
        }),
        circuit({
          title: "Double the area: RX(π) then measure",
          n: 1,
          cols: [[g.RX(0, Math.PI)]],
          measure: [0],
          shots: 1024,
          predict: "Doubling the pulse amplitude at fixed length doubles the area to π. What should every shot read?",
          explain: "P(1) = 1 (NumPy: [0, 1]), so all 1,024 shots read 1. Two RX(π/2) pulses back to back would give the same result, because areas add. A real device would show a few 0s from readout error and relaxation; this noiseless widget does not. QuantumAtlas simulation.",
        }),
      ],
    },
    {
      id: "shapes",
      heading: "Pulse shapes, spectra and amplitude calibration",
      blocks: [
        p("If only the area matters for the angle, why not use square pulses? Because the qubit is not the only thing the pulse reaches. A transmon has a second transition, |1⟩ to |2⟩, sitting below f_01 by the anharmonicity, a few hundred megahertz; the Transmon Qubit lesson’s worked device has α = −287.3 MHz. A neighbouring qubit may sit 100 MHz away. Any spectral content of the pulse at those offsets drives transitions it should not. The spectrum of a pulse is the Fourier transform of its envelope, shifted to the carrier, and sharp edges spread energy far from the carrier."),
        table(
          ["40 ns envelope", "Largest spectral amplitude 90–110 MHz from carrier", "Largest spectral amplitude 280–320 MHz from carrier"],
          [
            ["Square", "−21.5 dB", "−31.2 dB"],
            ["Gaussian, σ = 10 ns, cut at ±2σ", "−34.3 dB", "−44.1 dB"],
            ["Lifted Gaussian, σ = 10 ns, starts and ends at zero", "−42.8 dB", "−61.7 dB"],
          ],
          "Fourier amplitude of each envelope relative to its value at the carrier (which is the pulse area), maximised over each band. Smooth edges lower the stray drive by tens of dB. QuantumAtlas calculation."
        ),
        p("The table shows why the step from a cut Gaussian to a lifted one matters: the residual jump at the edges of the cut Gaussian is what keeps its far-off spectrum at −44 dB rather than −62 dB. Shaping alone has limits, though. For short pulses the leakage to |2⟩ remains too large, and the standard fix is DRAG: the I channel carries the Gaussian and the Q channel carries a scaled copy of its time derivative. The Transmon Qubit lesson derives DRAG, following Motzoi and colleagues, and simulates its effect on leakage. For the electronics the point is simple: DRAG needs both quadratures to be independently programmable, with their relative timing and gain accurate, which an IQ architecture provides naturally."),
        h3("Calibrating the amplitude by repeating the pulse"),
        p("The constant κ linking DAC amplitude to Rabi frequency is not known in advance; it depends on cable losses, attenuators and the coupling capacitor, and it drifts. So the π-pulse amplitude is measured. A single π pulse is a poor test, because a small error ε in the amplitude leaves P(1) = sin²(π(1 + ε)/2) = 1 − sin²(πε/2), which is quadratic in ε: a 1% error shifts P(1) by only 2.5 × 10⁻⁴ and a 2% error by 9.9 × 10⁻⁴, both buried in readout noise. Repeating the pulse an odd number of times n multiplies the angle error by n, and the error becomes visible."),
        table(
          ["Number of pulses n, each 1.02π", "Total angle", "P(1)"],
          [
            ["1", "1.02π", "0.999"],
            ["5", "5.10π", "0.976"],
            ["11", "11.22π", "0.885"],
            ["21", "21.42π", "0.624"],
            ["51", "52.02π", "0.001"],
          ],
          "Error amplification for a π pulse that is 2% too strong. After 51 pulses the qubit has made an extra full turn and reads 0. QuantumAtlas calculation."
        ),
        circuit({
          title: "Five π pulses, each 2% too strong",
          n: 1,
          cols: [[g.RX(0, 1.02 * Math.PI)], [g.RX(0, 1.02 * Math.PI)], [g.RX(0, 1.02 * Math.PI)], [g.RX(0, 1.02 * Math.PI)], [g.RX(0, 1.02 * Math.PI)]],
          measure: [0],
          shots: 1024,
          predict: "Five perfect π pulses would leave the qubit in |1⟩. Each of these rotates by 1.02π, so the total is 5.1π. How many of 1,024 shots should read 0?",
          explain: "P(0) = sin²(0.1π/2) = 0.0245 (NumPy: [0.0245, 0.9755]), so about 25 shots read 0, against about 1 for a single pulse. A calibration routine scans the amplitude and picks the value where the error after many pulses vanishes. The widget stands for amplitude miscalibration only; it does not model decoherence. QuantumAtlas simulation.",
        }),
      ],
    },
    {
      id: "dac",
      heading: "Sampling rate, DAC resolution and vendor specifications",
      blocks: [
        p("A DAC outputs a new voltage every 1/f_s seconds, where f_s is the sampling rate, and each voltage is one of 2^N levels for an N-bit converter. Both numbers matter. The sampling rate sets the time grid of pulses and, through the Nyquist limit f_s/2, the highest frequency the DAC can produce directly. The resolution sets how finely amplitudes, and therefore rotation angles, can be chosen, and how much quantisation noise rides on every pulse."),
        table(
          ["Instrument (vendor specification)", "DAC sampling rate", "Resolution", "Output frequency range", "Other figures on the page"],
          [
            ["Zurich Instruments SHFSG", "6 GSa/s after ×3 interpolation; AWG 2 GSa/s", "14 bit", "Synthesiser 0.6–8 GHz; output DC–8.5 GHz", "±500 MHz instantaneous RF bandwidth; 96 kSa waveform memory per channel; −110 dBc/Hz phase noise at 10 kHz offset from 5 GHz"],
            ["Quantum Machines OPX1000, MW-FEM", "Not stated on the specification page", "16 bit (outputs); 12-bit ADC inputs", "50 MHz–10.5 GHz out; 2–10.5 GHz in", "8 outputs and 2 inputs per module; −11 to +16 dBm output power"],
            ["Qblox Cluster, QCM-RF II", "1 GS/s for I and Q", "16 bit", "2–18.5 GHz", "500 MHz −3 dB bandwidth; 2 RF outputs; up to +10 dBm below 8 GHz; 48 W maximum module power"],
            ["Room-temperature reference system in Bardin et al. (2019)", "1 Gsps", "14 bit", "Not given", "The baseline the cryogenic controller below was compared with"],
          ],
          "Published specifications as stated on each vendor’s page or in the paper, opened 21 December 2026. They are vendor figures for different product generations and purposes, not a ranking."
        ),
        example(
          "What the sampling rate buys",
          "Sample spacing: 1/(2 GSa/s) = 0.5 ns, 1/(6 GSa/s) = 0.17 ns, 1/(1 GS/s) = 1 ns.",
          "A 40 ns Gaussian is 80 samples at 2 GSa/s and 40 at 1 GS/s. Both are plenty to describe a smooth curve whose spectrum, from the table above, is concentrated within a few tens of MHz of the carrier.",
          "Nyquist limits: 1 GHz at 2 GSa/s and 0.5 GHz at 1 GS/s. The baseband I and Q signals, with IFs of a few hundred MHz, must fit under that limit, which is why the IF choices in the IQ section were kept within ±500 MHz.",
          "With 6 GSa/s and a 3 GHz Nyquist limit, an instrument can instead synthesise a signal at a higher IF and convert it once more, which is the double-conversion approach Herrmann and colleagues describe with a 6 GSa/s RF DAC and IFs of 1.5 to 2.5 GHz. QuantumAtlas calculation.",
        ),
        example(
          "What the resolution buys",
          "A signed 14-bit DAC has codes from −8,192 to +8,191. Suppose the π pulse uses half of full scale: its peak is 4,096 codes, so the smallest amplitude step changes the rotation angle by π/4,096 = 7.7 × 10⁻⁴ rad.",
          "The worst rounding error is half a step, 3.8 × 10⁻⁴ rad, which flips a population of only sin²(1.9 × 10⁻⁴) = 3.7 × 10⁻⁸. Amplitude resolution is not what limits a 14-bit or 16-bit system.",
          "With an 8-bit DAC and the same half-scale π pulse, the peak is 64 codes, the step is π/64 = 0.049 rad, and a half-step error costs 1.5 × 10⁻⁴ in population, already comparable with good gate errors.",
          "The ideal quantisation signal-to-noise ratio of an N-bit converter is 6.02N + 1.76 dB: 49.9 dB for 8 bits, 86.0 dB for 14 and 98.1 dB for 16. Real converters fall short of this, and phase noise, spurs and thermal noise usually dominate before quantisation does. QuantumAtlas calculation.",
        ),
        p("The 8-bit case is not hypothetical: the cryogenic controller described later uses 8-bit sub-DACs, trading resolution for power."),
      ],
    },
    {
      id: "readout",
      heading: "The return path: readout tones and amplifiers",
      blocks: [
        p("Readout runs the control chain in reverse. A pulse at the frequency of a resonator coupled to the qubit is sent in; the qubit state shifts the resonator frequency slightly, so the reflected or transmitted tone comes back with a state-dependent amplitude and phase. That tone is extremely weak and must be amplified enormously before a room-temperature ADC can see it. After digitisation the instrument multiplies the samples by cos and sin at the readout IF and sums them over the measurement window, which gives one point in the I-Q plane per shot; a threshold or a trained classifier turns that point into a bit. The Readout and Measurement Errors lesson treats the physics and the error budget; here the concern is the electronics."),
        p("The noise of an amplifier chain is dominated by its first stage. If stage k has gain G_k and adds noise equivalent to a temperature T_k, the chain’s total added noise, referred to its input, is given by the Friis formula. A later stage’s noise is divided by the gain of everything in front of it."),
        math([
          "T_total = T₁ + T₂ / G₁ + T₃ / (G₁·G₂) + …",
          "quantum limit for a phase-preserving amplifier:  T ≈ h·f / (2·k_B)",
          "f = 7 GHz:  h·f / (2·k_B) = 0.168 K;   f = 5 GHz: 0.120 K",
        ], "The Friis noise formula and the quantum limit, using the exact SI values of h and k_B."),
        example(
          "Why a parametric amplifier goes first (illustrative numbers)",
          "Chain A: a Josephson parametric amplifier near the quantum limit at the coldest stage (T₁ = 0.3 K, G₁ = 20 dB = 100), then a HEMT transistor amplifier at about 4 K (T₂ = 2 K, G₂ = 40 dB = 10⁴), then room-temperature electronics (T₃ = 300 K). T_total = 0.3 + 2/100 + 300/10⁶ = 0.320 K.",
          "Chain B: the same without the parametric amplifier, so the HEMT comes first. T_total = 2 + 300/10⁴ = 2.03 K.",
          "To reach the same signal-to-noise ratio, the integration time scales with the noise temperature, so chain B needs about 2.03/0.320 = 6.3 times longer measurements, time in which the qubit can relax.",
          "These temperatures and gains are round numbers chosen for the illustration, not specifications of particular amplifiers. QuantumAtlas calculation.",
        ),
        p("The same IF trick used on the drive side lets one line serve several qubits. Each qubit’s resonator is designed at a different frequency, one readout pulse contains several tones, and the ADC stream is demodulated separately at each IF. Quantum Machines’ OPX1000 microwave module, for example, lists two inputs covering 2 to 10.5 GHz with 12-bit ADCs alongside its eight outputs, so a small number of inputs serves many outputs. A broadband first amplifier is what makes such multiplexing practical, because it must amplify all the tones on the line without saturating."),
      ],
    },
    {
      id: "latency",
      heading: "Latency and real-time feedback",
      blocks: [
        p("A circuit that only measures at the end puts no time pressure on the electronics: the results can be shipped to a computer whenever convenient. Dynamic circuits change that. Teleportation, active qubit reset, repeat-until-success gates and error correction all apply operations that depend on a mid-circuit measurement result. The qubits keep decohering while the electronics decide, so the delay between the end of a measurement and the start of the conditional pulse is a direct source of error."),
        example(
          "A feedback latency budget (illustrative)",
          "Readout pulse and integration: 500 ns. ADC pipeline, demodulation and thresholding: 100 ns. Sharing the bit with the sequencer that drives another qubit: 364 ns, taking Qblox’s specification that its LINQ link shares measurement outcomes between modules in under 364 ns as an upper value. Triggering the conditional pulse: 50 ns.",
          "Total: 500 + 100 + 364 + 50 = 1,014 ns, about 1 µs.",
          "For a qubit with T1 = 100 µs (an illustrative value), the chance of decaying during that wait is 1 − e^(−1.014/100) = 1.0%. That is ten times a good two-qubit gate error, spent while waiting.",
          "Only the 364 ns figure comes from a vendor page; the other entries are round numbers for teaching. The lesson is the proportion: every stage of the loop has to be engineered for latency, and the loop as a whole is usually longer than a two-qubit gate. QuantumAtlas calculation.",
        ),
        p("IBM’s documentation says much the same in words. Its guide to executing dynamic circuits notes that mid-circuit measurements and classical operations usually take longer than two-qubit gates. The same page, read on 21 December 2026, sets out what IBM hardware currently accepts:"),
        ul(
          "Only the conditional if, written if_test in Qiskit, is supported on hardware; for, while and switch are not.",
          "Conditionals cannot be nested, and reset or measurement inside a conditional is not supported; arithmetic is not supported.",
          "The if_test operand must be 32 bits or fewer, while a single bit can be tested from a register of any size.",
          "Limits apply per job: about 300 broadcasts of 60 bits each, or 2,400 broadcasts of 1 bit each.",
          "A MidCircuitMeasure instruction, mapped to measure_2, is offered on backends that support it, as a measurement designed for use in the middle of a circuit.",
        ),
        p("300 broadcasts of 60 bits is 18,000 bits per job, while 2,400 single-bit broadcasts carry only 2,400 bits, so each broadcast evidently has a fixed cost beyond its bits. Limits like these come from the control system, not the qubits."),
      ],
    },
    {
      id: "qec-timing",
      heading: "Feeding a decoder: error-correction timing in numbers",
      blocks: [
        p("Surface-code error correction measures all its stabilizers every cycle and hands the results, the syndrome, to a classical decoder that infers which errors probably happened. Google Quantum AI’s 2024 paper on error correction below the surface code threshold gives the clearest public numbers. It reports a distance-7 surface-code memory on 101 qubits with a logical error of 0.143% per cycle, an error-suppression factor Λ = 2.14 when the distance grows by two, a cycle time of 1.1 µs, and, for a distance-5 code run with a real-time decoder, an average decoder latency of 63 µs over up to a million cycles."),
        example(
          "How much data the decoder must swallow",
          "A distance-d rotated surface code has d² − 1 stabilizers. For d = 5 that is 24 syndrome bits per cycle; for d = 7, 48.",
          "One cycle every 1.1 µs is 909,091 cycles per second. Syndrome data rate for one d = 5 logical qubit: 24 / 1.1 µs = 21.8 Mb/s; for d = 7: 43.6 Mb/s.",
          "Google’s 63 µs average latency equals 63 / 1.1 = 57 cycles. The decoder’s answer arrives about 57 cycles after the syndrome it describes. QuantumAtlas calculation from the paper’s reported times.",
        ),
        p("Latency and throughput are different requirements. For a memory experiment, a decoder that answers 57 cycles late is fine, as long as it keeps up on average: its corrections can be applied in software to the final result. What it cannot do is fall behind. If each cycle took 1.2 µs to decode while new cycles arrived every 1.1 µs, the backlog after a million cycles (1.1 s of operation) would be 0.1 s and would keep growing without limit."),
        callout("When latency itself matters", "Latency starts to matter on its own once a logical operation, such as the correction that follows a magic-state injection, depends on the decoder’s answer: the computer then waits for the decoder, and every waiting cycle adds a little logical error. The Magic States and Decoders lesson takes this up; for the control system the message is that the syndrome has to leave the readout electronics and reach a decoder within a fraction of a microsecond, every cycle, for every logical qubit."),
      ],
    },
    {
      id: "cryo-cmos",
      heading: "Wiring and cryogenic CMOS controllers",
      blocks: [
        p("Room-temperature control needs at least one coaxial line per qubit for driving, plus flux lines on tunable designs and shared readout lines. The Cryogenics and Dilution Refrigerators lesson works through the heat these cables carry and shows that cable count, not base temperature, caps a refrigerator at a few hundred qubits. The alternative is to move the electronics into the cold, so that a few digital links replace hundreds of analog cables."),
        p("Bardin and colleagues at Google and the University of Massachusetts reported such a chip at ISSCC 2019: a 28 nm bulk-CMOS pulse modulator for XY gates on a transmon, sitting on the 3 K stage of a dilution refrigerator while the qubit was below 25 mK. It dissipated under 2 mW. Instead of streaming samples, it stores 16 waveforms; two current-mode DACs, each made of eleven 8-bit sub-DACs switched on in sequence, build a staircase envelope over 22 clock cycles, and passive mixers move it to a 4 to 8 GHz carrier, with raised-cosine shapes in the experiments. In an uncalibrated three-gate test they report an RMS error below 12%, and they state a long-term goal of under 1 mW per qubit."),
        example(
          "What those figures imply",
          "Pulse length: 22 clock cycles at 1 GHz is 22 ns; the paper reports operation with clock frequencies across 0.5 to 3 GHz, which spans 44 ns down to 7.3 ns.",
          "Power: at the stated 1 mW-per-qubit goal, 1,000 qubits put 1 W on the 3 K stage, and 10,000 qubits 10 W; at the prototype’s 2 mW the numbers double. Whether a stage can absorb that is exactly the cooling-power question of the Cryogenics lesson.",
          "Resolution: the 8-bit sub-DACs land in the regime of the earlier resolution example, where amplitude steps start to matter at the 10⁻⁴ level. QuantumAtlas calculation from the paper’s stated figures.",
        ),
        callout("Intel’s Horse Ridge II, as Intel describes it", "Intel’s Horse Ridge II, announced on 3 December 2020, takes the same direction with silicon spin qubits in view. Intel says the chip, built in its 22 nm FinFET low-power process and verified at 4 K, adds on-chip qubit readout, the ability to pulse many qubit gate electrodes at once, and a programmable microcontroller that filters pulses digitally to reduce crosstalk. Intel’s claims are that this cuts wiring and that progress should bring increased fidelity and lower power; the announcement gives no qubit count."),
        table(
          ["", "Room-temperature instruments", "Cryogenic CMOS controller"],
          [
            ["Cables into the fridge", "At least one analog line per qubit", "A few digital links shared by many qubits"],
            ["Power budget", "Tens of watts per module is fine (Qblox lists 48 W maximum)", "Milliwatts per qubit, set by stage cooling power"],
            ["Flexibility", "Arbitrary waveforms, high resolution", "Stored pulse library, fewer bits (8-bit sub-DACs in Bardin et al.)"],
            ["Maturity", "Commercial products", "Research prototypes and announced chips"],
          ],
          "The trade-off in moving control into the cryostat, using the figures quoted in this lesson."
        ),
      ],
    },
    {
      id: "software",
      heading: "Pulse-level programming in Qiskit today",
      blocks: [
        p("For several years Qiskit let users write pulses directly with its qiskit.pulse module. That has changed. The Qiskit SDK 2.0 release notes state that Qiskit Pulse has been completely removed, following its deprecation in v1.3, and that users who still want it can use versions before 2.0; a planned move of the module into Qiskit Dynamics was put on hold. IBM’s pulse migration guide states that pulse-level control on all IBM Quantum processors was deprecated and scheduled for removal in early 2025."),
        p("The same guide names the replacements. For running jobs, Heron processors offer fractional gates: loading a backend with use_fractional_gates=True exposes RX(θ) and RZZ(θ) for arbitrary θ in the backend’s Target, rotations that previously needed custom pulse schedules. For studying pulses, Qiskit Dynamics simulates pulse schedules and device physics."),
        example(
          "What a fractional RX(θ) saves",
          "Without fractional gates, RX(θ) is compiled into two √X pulses and three virtual z rotations: RX(θ) = RZ(π/2)·SX·RZ(θ + π)·SX·RZ(π/2), up to a global phase. I checked this identity in NumPy for θ = 0.37.",
          "With a native RX(θ), the same rotation is one physical pulse whose area is θ, the pulse-area rule of this lesson in action.",
          "Two pulses become one, roughly halving the time spent on each such rotation in a variational circuit. QuantumAtlas calculation.",
        ),
        p("The control flow side moved too: the 2.0 notes record that the old c_if conditional was removed in favour of IfElseOp, and they add a box construct for grouping instructions that are scheduled together and a stretch type for timing expressions that can serve as a delay’s duration."),
      ],
    },
    {
      id: "practice",
      heading: "Practice",
      blocks: [
        check(
          ["An LO at 6.0 GHz and an IF of −250 MHz drive a qubit. Where is the tone, and where is the image?", "The wanted tone is at 6.0 − 0.25 = 5.75 GHz and the image at 6.25 GHz. Any LO leakage sits at 6.0 GHz, 250 MHz from the qubit."],
          ["An IQ mixer has 1% gain mismatch and no phase error. How far below the wanted tone is the image?", "r = 1.01: image/wanted = |1 − 1.01| / |1 + 1.01| = 0.01/2.01 = 0.0050, which is 20·log₁₀(0.0050) = −46.1 dBc."],
          ["A square π pulse lasts 25 ns. What Rabi frequency Ω/2π does it need?", "Ω·T = π gives Ω/2π = 1/(2T) = 1/(50 ns) = 20 MHz."],
          ["A Gaussian with σ = 10 ns, cut at ±2σ, gives a π rotation at Ω_max/2π = 20.9 MHz. What peak gives π/2, and what peak gives π if σ is halved to 5 ns with the same cut?", "π/2 needs half the area, so 10.4 MHz. Halving σ halves the area per unit peak (to 11.96 ns), so π needs double the peak: 41.8 MHz."],
          ["A π pulse is 1% too weak. What is P(1) after one pulse, and after 25 pulses?", "One pulse: P(1) = sin²(0.99π/2) = 1 − sin²(0.005π) = 0.99975. Twenty-five pulses give a total angle of 24.75π, so P(1) = sin²(12.375π) = sin²(0.375π) = 0.854: a clear 15% dip."],
          ["How many samples is a 32 ns pulse at 2 GSa/s and at 6 GSa/s, and what is the Nyquist limit of each?", "64 and 192 samples; Nyquist limits 1 GHz and 3 GHz."],
          ["A 16-bit signed DAC plays a π pulse at a quarter of full scale. What angle step does one code give?", "The peak is 2¹⁵/4 = 8,192 codes, so one code changes the angle by π/8,192 = 3.8 × 10⁻⁴ rad."],
          ["An amplifier chain has a first stage at 0.2 K with 20 dB gain, then a 3 K stage with 40 dB gain, then 300 K. What is the total noise temperature?", "0.2 + 3/100 + 300/10⁶ = 0.2303 K. The first stage supplies 87% of it."],
          ["A feedback loop takes 1.5 µs and the qubit has T1 = 150 µs. What is the decay probability during the wait?", "1 − e^(−1.5/150) = 1 − e^(−0.01) = 0.995%, about 1%."],
          ["A distance-9 surface code runs 1.1 µs cycles. What is its syndrome data rate, and how many cycles does a 63 µs decoder latency cover?", "d² − 1 = 80 bits per cycle, so 80/1.1 µs = 72.7 Mb/s. 63/1.1 = 57 cycles, the same as at distance 5, since latency is a time, not a per-bit cost (assuming, without a reported figure, that the decoder kept the same latency at larger distance)."],
        ),
      ],
    },
  ],
  refs: [
    { title: "Frequency Up-Conversion Schemes for Controlling Superconducting Qubits", url: "https://arxiv.org/pdf/2210.02513", publisher: "J. Herrmann et al. (ETH Zurich and Zurich Instruments), arXiv:2210.02513 (2022)", note: "Opened 21 December 2026 (full text). Checked: ideal IQ mixer output and the sign of the IF selecting f_LO ± f_IF (Appendix A); image amplitude Y_IM = ½|1 − (α̃/α)e^(i(φ̃−φ))| and LO leakage cancelled by DC offsets (Sec. III); calibrated IQ test with a 5.9 GHz LO and 100 MHz IF giving a 6 GHz tone, LO leakage and image about 70 dB down, SFDR 52 dB set by a spur at f_LO + 2f_IF; double conversion SFDR 72 dB with a 6 GSa/s RF DAC and 1.5–2.5 GHz IF; randomised benchmarking with 50 ns DRAG pulses, 0.169 ± 0.007% (IQ) and 0.161 ± 0.008% (double conversion) error per Clifford." },
    { title: "SHFSG User Manual: Specifications", url: "https://docs.zhinst.com/shfsg_user_manual/specifications.html", publisher: "Zurich Instruments", note: "Opened 21 December 2026. Checked the vendor specifications: DAC 6 GSa/s after ×3 interpolation, AWG 2 GSa/s, 14-bit resolution, synthesiser 0.6–8 GHz, output DC–8.5 GHz, RF analog bandwidth ±500 MHz instantaneous, 96 kSa waveform memory per channel, RF phase noise −110 dBc/Hz at 10 kHz offset from a 5 GHz carrier." },
    { title: "OPX1000 Hardware Specifications", url: "https://docs.quantum-machines.co/1.4.1/docs/Hardware/OPX1000_hardware/", publisher: "Quantum Machines, documentation v1.4.1", note: "Opened 21 December 2026. Checked the MW-FEM figures: 8 analog outputs and 2 analog inputs, 16-bit DAC, 12-bit ADC, output 50 MHz–10.5 GHz at −11 to +16 dBm, input 2–10.5 GHz. The page does not state sampling rate or feedback latency." },
    { title: "QCM-RF II", url: "https://docs.qblox.com/en/main/cluster/qcm_rf.html", publisher: "Qblox, Cluster documentation", note: "Opened 21 December 2026. Checked the vendor specifications: 2 RF outputs, DAC 1 GS/s for I and Q at 16 bits, RF range 2–18.5 GHz, −3 dB bandwidth 500 MHz, up to +10 dBm below 8 GHz, 48 W maximum power, and the LINQ link sharing measurement outcomes in under 364 ns." },
    { title: "A 28nm Bulk-CMOS 4-to-8GHz <2mW Cryogenic Pulse Modulator for Scalable Quantum Computing", url: "https://arxiv.org/pdf/1902.10864", publisher: "J. C. Bardin et al. (Google, UMass Amherst, UC Santa Barbara), ISSCC 2019, arXiv:1902.10864", note: "Opened 21 December 2026 (full text). Checked: XY-gate controller for a transmon on the 3 K stage with the qubit below 25 mK; under 2 mW total AC and DC power; 4–8 GHz LO design target and clock range 0.5–3 GHz; two current-mode DACs of eleven 8-bit sub-DACs, 16 stored waveforms, 22-clock-cycle pulses, raised-cosine shapes, passive mixers; RMS error below 12% in an uncalibrated three-gate sequence; comparison system with 1 Gsps 14-bit AWGs; stated goal of under 1 mW per qubit." },
    { title: "Intel Debuts 2nd-Gen Horse Ridge Cryogenic Quantum Control Chip", url: "https://www.intel.com/content/www/us/en/newsroom/news/2nd-gen-horse-ridge-cryogenic-quantum-control-chip.html?wapkw=horse+ridge", publisher: "Intel Newsroom (3 December 2020)", note: "Opened 21 December 2026. Checked the company’s description: Intel 22FFL process, functionality verified at 4 K, qubit drive, on-chip readout, multigate pulsing and a programmable microcontroller with digital filtering to reduce crosstalk; claims of reduced wiring complexity and of increased fidelity with lower power. No qubit count is given." },
    { title: "Quantum error correction below the surface code threshold", url: "https://arxiv.org/abs/2408.13687", publisher: "Google Quantum AI and collaborators (R. Acharya et al.), arXiv:2408.13687; Nature (2024)", note: "Opened 21 December 2026 (abstract). Checked: distance-7 surface code on 101 qubits with 0.143% ± 0.003% logical error per cycle; Λ = 2.14 ± 0.02; distance-5 code with a real-time decoder, average latency 63 µs up to a million cycles; cycle time 1.1 µs." },
    { title: "Qiskit SDK 2.0 release notes", url: "https://quantum.cloud.ibm.com/docs/en/api/qiskit/release-notes/2.0", publisher: "IBM Quantum, Qiskit documentation", note: "Opened 21 December 2026. Checked: Qiskit Pulse completely removed in 2.0 after deprecation in v1.3, still usable in earlier versions, migration to Qiskit Dynamics on hold; c_if removed and superseded by IfElseOp; new BoxOp and box() for grouping and scheduling instructions; new Stretch type usable as a delay duration." },
    { title: "Migrate from Qiskit Pulse to fractional gates", url: "https://quantum.cloud.ibm.com/docs/en/guides/pulse-migration.md", publisher: "IBM Quantum documentation", note: "Opened 21 December 2026. Checked: pulse-level control on all IBM Quantum processors deprecated and to be removed in early 2025; qiskit.pulse deprecated in v1.3.0; fractional RX(θ) and RZZ(θ) on Heron processors via use_fractional_gates=True; Qiskit Dynamics suggested for pulse-level simulation." },
    { title: "Execute dynamic circuits", url: "https://quantum.cloud.ibm.com/docs/guides/execute-dynamic-circuits", publisher: "IBM Quantum documentation", note: "Opened 21 December 2026. Checked: only the conditional if (if_test) supported, no for, while or switch; no nested conditionals; no reset or measurement inside conditionals; no arithmetic; if_test operand of 32 bits or fewer; about 300 broadcasts of 60 bits or 2,400 of 1 bit per job; MidCircuitMeasure mapping to measure_2 where supported; mid-circuit measurements and classical operations typically longer than two-qubit gates." },
  ],
};
