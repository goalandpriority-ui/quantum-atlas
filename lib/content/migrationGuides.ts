export const MIGRATION_REVIEWED = "December 2026";

export type MgSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  code?: string;
  table?: "mosca" | "arrival" | "inventory" | "plan";
};

export type MgGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: MgSection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: { label: string; note: string; href?: string }[] = [
  { label: "M. Mosca, “Cybersecurity in an era with quantum computers: will we be ready?” IEEE Security & Privacy (2018; earlier preprint 2015)", note: "As I recall, the source of the inequality in which the shelf life plus the migration time is compared with the time until a quantum computer. Cited from memory." },
  { label: "NIST, Federal Information Processing Standards 203, 204 and 205 (2024)", note: "As I recall, the first post-quantum standards: a key-encapsulation mechanism derived from CRYSTALS-Kyber, a lattice signature derived from CRYSTALS-Dilithium and a hash-based signature derived from SPHINCS+. Cited from memory." },
  { label: "NIST, “Transition to post-quantum cryptography standards,” NIST IR 8547 (draft, 2024)", note: "As I recall, a draft that proposes deprecating the quantum-vulnerable public-key algorithms around 2030 and disallowing them around 2035. I do not quote exact wording and the final text may differ. Cited from memory." },
  { label: "National Security Agency, Commercial National Security Algorithm Suite 2.0 (2022)", note: "As I recall, sets transition timelines for national security systems. I do not quote the dates. Cited from memory." },
  { label: "M. Mosca and M. Piani, Quantum Threat Timeline Report (Global Risk Institute, annual)", note: "As I recall, an annual survey of expert opinion on when a cryptographically relevant quantum computer might exist. Cited from memory, and opinion surveys are not forecasts." },
  { label: "C. Gidney, “How to factor 2048 bit RSA integers with less than a million noisy qubits” (2025)", note: "As I recall, the most recent widely discussed estimate of the machine needed. Cited from memory.", href: "/research/gidney-rsa-million-qubits-2025" },
];

const DEMO = `import numpy as np

rng = np.random.default_rng(11)

# 1. arrival time z ~ triangular(8, 15, 35). Chance of being late = P(z < x + y + delay), by simulation
z = rng.triangular(8, 15, 35, 2_000_000)
print("arrival percentiles 10/50/90: %.1f %.1f %.1f years" % tuple(np.quantile(z, [0.1, 0.5, 0.9])))
for x, y in ((5, 4), (10, 6), (10, 10), (20, 6)):
    print("x=%2d y=%2d chance late if start after 0/2/5/10 years: %s" % (x, y, "  ".join("%5.1f%%" % (100 * (z < x + y + d).mean()) for d in (0, 2, 5, 10))))

# 2. exposed share: data created uniformly over the migration window [0, y], sensitive for x years, machine at time zz
def exposed(x, y, zz, n=400000):
    t = rng.uniform(0, y, n)
    return ((t + x) > zz).mean()
for x, y, zz in ((10, 6, 12), (10, 6, 15), (10, 6, 8), (30, 6, 15), (5, 6, 12)):
    formula = min(max(y - max(0, zz - x), 0), y) / y
    print("x=%2d y=%d z=%2d exposed share: simulated %.3f, formula %.3f" % (x, y, zz, exposed(x, y, zz), formula))

# 3. a schedule of four phases with an overrun factor
phases = (1, 1.5, 4, 2)
for ov in (1, 1.5, 2):
    y = sum(phases) * ov
    print("overrun %.1fx: duration %.2f years, latest start for x=10: z=15 -> %.2f, z=25 -> %.2f" % (ov, y, 15 - 10 - y, 25 - 10 - y))

# 4. the margin of each illustrative asset class at z = 15
assets = [("Web sessions", 1, 3), ("VPN traffic", 5, 4), ("Backups and archives", 10, 5), ("Medical records", 30, 6), ("Government secrets", 50, 8), ("Payment data", 5, 7), ("Code-signing keys", 5, 4), ("Embedded device roots", 20, 6), ("Certificate authority roots", 15, 5), ("Legal signatures", 40, 6)]
for name, x, y in sorted(assets, key=lambda a: 15 - a[1] - a[2]):
    print("%-28s x=%2d y=%d margin %3d" % (name, x, y, 15 - x - y))`;

const OUT = `arrival percentiles 10/50/90: 12.3 18.6 27.7 years
x= 5 y= 4 chance late if start after 0/2/5/10 years:   0.5%    4.7%   19.0%   52.6%
x=10 y= 6 chance late if start after 0/2/5/10 years:  33.1%   46.4%   63.7%   85.0%
x=10 y=10 chance late if start after 0/2/5/10 years:  58.3%   68.7%   81.4%   95.3%
x=20 y= 6 chance late if start after 0/2/5/10 years:  85.0%   90.9%   97.0%  100.0%
x=10 y=6 z=12 exposed share: simulated 0.668, formula 0.667
x=10 y=6 z=15 exposed share: simulated 0.166, formula 0.167
x=10 y=6 z= 8 exposed share: simulated 1.000, formula 1.000
x=30 y=6 z=15 exposed share: simulated 1.000, formula 1.000
x= 5 y=6 z=12 exposed share: simulated 0.000, formula 0.000
overrun 1.0x: duration 8.50 years, latest start for x=10: z=15 -> -3.50, z=25 -> 6.50
overrun 1.5x: duration 12.75 years, latest start for x=10: z=15 -> -7.75, z=25 -> 2.25
overrun 2.0x: duration 17.00 years, latest start for x=10: z=15 -> -12.00, z=25 -> -2.00
Government secrets           x=50 y=8 margin -43
Legal signatures             x=40 y=6 margin -31
Medical records              x=30 y=6 margin -21
Embedded device roots        x=20 y=6 margin -11
Certificate authority roots  x=15 y=5 margin  -5
Backups and archives         x=10 y=5 margin   0
Payment data                 x= 5 y=7 margin   3
VPN traffic                  x= 5 y=4 margin   6
Code-signing keys            x= 5 y=4 margin   6
Web sessions                 x= 1 y=3 margin  11`;

export const guides: MgGuide[] = [
  {
    slug: "harvest-now-decrypt-later-and-why-the-clock-started-already",
    title: "Harvest now, decrypt later, and why the clock may have started already",
    summary: "What an attacker can do today with a machine that does not exist yet, which kinds of data this applies to, which it does not, and how the idea turns a future threat into a present planning problem.",
    minutes: 7,
    sections: [
      {
        h: "The attack in one paragraph",
        p: [
          "Public-key cryptography protects most traffic on the internet by letting two parties agree on a secret key over a channel that anyone can watch. An attacker who records the traffic cannot read it today. But the recording does not expire. If, years from now, someone has a quantum computer able to run Shor's algorithm on the key exchange, they can recover the session keys from the recording and decrypt everything in it. The attack is called harvest now, decrypt later, or store now, decrypt later. It needs no quantum computer today. It needs storage, which is cheap, and access to the traffic, which some organisations are in a position to have.",
          "This changes the question from when will the machine exist to when will the data stop mattering. If a message is worthless in a year, a machine that arrives in ten years is irrelevant to it. If a message must stay secret for thirty years, a machine that arrives in fifteen is a failure that has already been scheduled, whether or not anyone intends to exploit it.",
        ],
      },
      {
        h: "What is exposed and what is not",
        list: [
          "Data protected by a key agreed with a quantum-vulnerable public-key scheme, such as RSA or elliptic-curve key exchange, and recorded in transit. This is the main case.",
          "Data encrypted under a symmetric key that was itself wrapped with a public-key scheme and stored, such as encrypted backups whose keys are held by an RSA-protected service.",
          "Not exposed in this way: data protected only by a strong symmetric cipher with a key that was never sent over a public-key channel. Grover's algorithm weakens symmetric keys by a square root, and the usual advice is to use long keys, but that is a different and milder problem.",
          "Not exposed in this way: live authentication. A signature can only be forged by a machine that exists at the time of forgery, which is a different timeline from harvesting. The fourth guide treats it.",
        ],
      },
      {
        h: "Who can harvest",
        p: [
          "Recording traffic at scale requires a position on the network or a cooperating party. Large intelligence services are the usual example in public discussion. The lab does not model who the attacker is or how much traffic they hold. It assumes that anything worth protecting for many years may be recorded, which is the conservative assumption and the one used in the standard planning argument. I cannot give evidence from memory about what any particular party is doing, and I do not claim that harvesting at any scale is taking place.",
        ],
      },
      {
        h: "Worked example: a record with a thirty-year life",
        p: [
          "A hospital sends patient genetic data over a link protected by a classical key exchange, and the data remains sensitive for the lifetime of the patient, say 30 years. If a quantum computer arrives 15 years from now, a recording made today is readable with 15 years of sensitivity still left. In the lab's first tab, set x = 30, y = 6 and z = 15. The margin is 15 − 36 = −21 years. All data created during the six years of migration is exposed, and so is all data recorded before it. Moving to a quantum-resistant key exchange early stops new recordings from being readable. It does not help the recordings already made, which is why the time already spent counts. These numbers are made up to illustrate the arithmetic, and not a prediction of arrival.",
        ],
        table: "mosca",
      },
      {
        h: "What can be done about data already recorded",
        p: [
          "Nothing cryptographic, in general. A recording made under a classical key exchange stays vulnerable, and re-encrypting the stored ciphertext does not remove the copy an attacker holds. What can be done is to limit what is sent, to shorten the life of the information where possible, and to move quickly so that fewer new recordings are made. Some organisations also add a layer of a post-quantum or pre-shared symmetric key on top of existing links as an interim measure, which I recall as a common recommendation and cite from memory.",
        ],
      },
      {
        h: "Why the planning argument does not need evidence of harvesting",
        p: [
          "A planner can reasonably ask whether anyone is really recording traffic. The honest answer is that it is not knowable from the outside, and the argument does not need it. The cost of storing encrypted data falls every year, the data is already travelling over networks that several parties can observe, and the harm of being wrong is irreversible. Seen as insurance, the premium is the cost of migrating early, and the claim is the loss of secrets that cannot be made secret again. For data with a short shelf life the premium is not worth paying, which is why the lab ranks assets and does not tell everyone to move at once.",
          "The same logic explains why shelf life is the quantity to estimate carefully. It is the one number that the organisation controls, in part, by deciding what to keep and for how long. Data that is deleted on schedule has a short shelf life, and data that is retained forever has an unbounded one. A retention policy is therefore a cryptographic control, which many planners overlook.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Waiting for a quantum computer to be demonstrated before starting. The inequality counts from the recording, not from the arrival.",
          "Treating all data alike. A web session and a genetic record have shelf lives decades apart.",
          "Believing harvest attacks cover signatures. They do not, since forgery needs the machine at the time.",
          "Assuming that re-encrypting stored data removes the risk from copies already taken.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Three numbers tab, x = 30, y = 6, z = 15", href: "/migration-timeline-lab" },
      { label: "Lab: Asset classes tab, compare confidentiality assets by shelf life", href: "/migration-timeline-lab" },
      { label: "Post-Quantum Crypto Lab", href: "/post-quantum-crypto-lab" },
    ],
    faq: [
      { q: "What is harvest now, decrypt later?", a: "Recording encrypted traffic now in order to decrypt it when a quantum computer exists." },
      { q: "Does it need a quantum computer today?", a: "No. It needs storage and access to the traffic." },
      { q: "Which data is at risk?", a: "Data protected by a quantum-vulnerable key exchange, with a shelf life that reaches beyond the arrival of a suitable machine." },
      { q: "Does it apply to signatures?", a: "Not in the same way. Forging a signature needs the machine at the time of forgery." },
      { q: "Is it happening?", a: "I cannot say from memory. The planning argument does not depend on it, since the cost of being wrong is high." },
    ],
    related: ["moscas-inequality-in-three-numbers", "confidentiality-versus-authenticity-two-different-deadlines", "building-a-cryptographic-inventory"],
  },
  {
    slug: "moscas-inequality-in-three-numbers",
    title: "Mosca's inequality in three numbers",
    summary: "The inequality x + y > z, what each number means, how to read the margin, the lab's addition of an exposed share, and why the arithmetic is simple but the inputs are not.",
    minutes: 7,
    sections: [
      {
        h: "The three numbers",
        p: [
          "The inequality is attributed to Michele Mosca, and I cite it from memory. It uses three durations measured from today. The first, x, is the shelf life: how long the information must stay secret. The second, y, is the migration time: how long it takes to replace the vulnerable cryptography with something quantum-resistant, across all the systems that need it. The third, z, is the collapse time: how long until a quantum computer able to break the vulnerable schemes exists. If x + y is greater than z, there is a problem.",
          "The reasoning is a short story about the last piece of data you encrypt with the old scheme. You finish migrating at time y, so the last data protected the old way is created just before y. It must stay secret until y + x. If the machine arrives before then, that data is readable by anyone who recorded it. The inequality says exactly this.",
        ],
      },
      {
        h: "Reading the margin",
        p: [
          "The lab reports the margin, z − (x + y). A positive margin is the number of years to spare. A negative margin is the number of years by which the inequality is violated. The latest start is the same number seen from a different side: if you have a margin of 4, you could wait 4 years before starting and still just finish in time. The lab reports the latest start as a number of years from now, or as years ago when it is negative.",
          "In the lab's default case x = 10, y = 6 and z = 12, the margin is 12 − 16 = −4 years, and the latest start was four years ago. That does not mean everything is lost. It means that data created in the last four years of the migration window is exposed. The lab adds a figure the standard statement does not give, which I call the exposed share.",
        ],
        table: "mosca",
      },
      {
        h: "The exposed share",
        p: [
          "Suppose data is created at an even rate from now until the migration ends at time y. A piece of data created at time t is still sensitive at time t + x, and it is exposed if t + x is greater than z, that is if t is greater than z − x. The creation times in [0, y] that satisfy this form an interval of length y − max(0, z − x), limited to between 0 and y. The exposed share is that length divided by y. This is my own derivation, and I checked it by drawing 400,000 random creation times in Python: for x = 10, y = 6 and z = 12 the simulated share was 0.668 and the formula gives 0.667, for z = 15 it was 0.166 against 0.167, and the extreme cases gave exactly 0 and 1.",
          "The share is more informative than the sign of the margin. A margin of −1 with y = 6 exposes 17 percent of the data created during migration. A margin of −4 exposes 67 percent. A reader who cares about the amount of sensitive material at risk can use it as a rough guide. It ignores data created before today, which is already at risk at the full shelf life if it exists in the form of recordings.",
        ],
      },
      {
        h: "Worked example: three organisations, one z",
        p: [
          "Take z = 15 years and y = 6. A retailer protects card sessions that stay sensitive for 2 years: margin 15 − 8 = 7 years, nothing exposed. A law firm keeps client files sensitive for 10 years: margin −1, exposed share (6 − 5) / 6 = 17 percent. A genomics archive keeps data sensitive for 30 years: margin −21, exposed share 100 percent. The same arrival date, and the same migration speed, gives very different answers, because x differs by a factor of 15. This is why a blanket statement such as everyone must migrate by a certain year is a policy choice, and not a result of the inequality.",
        ],
      },
      {
        h: "What the inequality does not say",
        list: [
          "When z is. It takes z as an input. The next guide treats the uncertainty.",
          "What x is. The shelf life is often hard to know and tends to be underestimated.",
          "Whether y is achievable. It can be a guess, and projects tend to overrun.",
          "Anything about signatures without a reinterpretation of x, which the fourth guide gives.",
        ],
      },
      {
        h: "A note on strictness",
        p: [
          "The inequality is strict. At exactly x + y = z the margin is zero and the lab reports an exposed share of zero, because the last data created is sensitive only until the moment the machine arrives. In practice nobody can plan to the day, and a margin of zero should be read as no safety at all. A planner who wants room for error will choose a margin target, such as two or three years, and treat anything below it as a problem. The lab shows the margin as a plain number so that you can apply your own target.",
          "The units are also worth care. Everything is in years from now, so the numbers move as time passes: a margin of 4 years today becomes 3 next year if nothing else changes, because z − x − y falls by one for each year of waiting. This is why a migration that was comfortable a few years ago can become urgent without anything having changed except the calendar.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Treating z as a known date because a headline gave one.",
          "Using the shelf life of the document and not of the secret inside it. A contract may expire in a year while the trade secret in it does not.",
          "Counting migration time from the day of a decision. It begins with the inventory.",
          "Reading a positive margin as safety. It is safety for the assumed z only.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Three numbers tab, set x = 10, y = 6, z = 12, then raise z to 16", href: "/migration-timeline-lab" },
      { label: "Lab: raise x from 2 to 30 at z = 15 and watch the exposed share", href: "/migration-timeline-lab" },
      { label: "Guide: Nobody knows z", href: "/migration-timeline-lab/nobody-knows-z-planning-under-an-uncertain-arrival-date" },
    ],
    faq: [
      { q: "What is Mosca's inequality?", a: "The statement that if the shelf life x plus the migration time y exceeds the time z until a suitable quantum computer, then information is at risk. Cited from memory." },
      { q: "What is the margin?", a: "z − (x + y), in years. Negative means the inequality holds." },
      { q: "What is the exposed share?", a: "In the lab, the share of data created during the migration that is still sensitive when the machine arrives, assuming even creation." },
      { q: "Does it say when to start?", a: "It gives the latest start for a given z, x and y, which is z − x − y years from now." },
      { q: "Is z known?", a: "No. The lab treats it as an input, and the next guide shows how to use a range." },
    ],
    related: ["harvest-now-decrypt-later-and-why-the-clock-started-already", "nobody-knows-z-planning-under-an-uncertain-arrival-date", "migration-schedules-and-why-they-overrun"],
  },
  {
    slug: "nobody-knows-z-planning-under-an-uncertain-arrival-date",
    title: "Nobody knows z: planning under an uncertain arrival date",
    summary: "How to replace a single guess for the arrival time with a range, how a triangular distribution turns it into a chance of being late, what delay costs in probability, and why expert surveys are inputs and not answers.",
    minutes: 8,
    sections: [
      {
        h: "Why a single date misleads",
        p: [
          "Every discussion of the quantum threat ends up asking when. The honest answer is that nobody knows. The estimates of the machine that is needed have fallen over the years, and I cite them from memory and not from a table: the 2019 estimate of about 20 million noisy qubits and the 2025 estimate of under a million are both on this site's research pages. Hardware has progressed too, but the distance from today's devices to the machines in those estimates is still large, and no calculation here narrows it. A planner who picks one year and builds on it has hidden the main uncertainty in the problem.",
          "A better habit is to give a range. The lab asks for three numbers: the earliest time you think the machine could arrive, the most likely time, and the latest time you think is plausible. It turns them into a triangular distribution, which is the simplest shape that has a peak and two ends. The shape is a convenience. It does not claim that the real uncertainty has that form, and a reader can change the three numbers to see how much the conclusions depend on them.",
        ],
      },
      {
        h: "From a distribution to a chance of being late",
        p: [
          "Given the distribution of z, the chance that the inequality is violated is the chance that z is less than x + y. That is the cumulative distribution at x + y. The lab computes it in closed form. If the start is delayed by d years, the migration finishes d years later, and the chance becomes the cumulative distribution at x + y + d. So a table of delays against chances shows what waiting costs.",
          "For a triangular distribution with lowest 8, most likely 15 and highest 35 years, the lab gives a 10th percentile of 12.3 years, a median of 18.6 years and a 90th percentile of 27.7 years. The chance that z is under 15 is 25.9 percent. I checked these numbers by drawing two million values in Python, which gave 12.3, 18.6 and 27.7, and the chances of being late in the table below to within 0.2 percentage points.",
        ],
        table: "arrival",
      },
      {
        h: "Worked example: waiting is not free",
        p: [
          "Take x = 10 and y = 6, so x + y = 16. Starting now, the chance of being late is the chance that z is below 16, which is 33.1 percent with this distribution. Delay the start by 2 years and it is the chance that z is below 18: 46.5 percent. Delay by 5 years: 63.7 percent. Delay by 10 years: 85.0 percent. Each year of delay adds roughly 6 to 7 percentage points in the first few years, and the increments shrink only when the chance approaches 1. So even a modest delay raises the chance of failure by a large amount, and that is the practical lesson, since the delays are the part under the planner's control.",
          "The same arithmetic shows why short shelf lives matter. With x = 5 and y = 4, the chance of being late starting now is 0.5 percent, and after a delay of 5 years it is still only 19.0 percent. The difference between 9 years and 16 years of x + y is a difference between a low-risk and a high-risk position.",
        ],
      },
      {
        h: "Using surveys and estimates",
        p: [
          "Several groups collect opinions on when a machine might appear. I recall that one of them, run by the Global Risk Institute with Mosca among its authors, publishes a yearly report in which experts give probabilities for different time horizons, and I cite it from memory. Such surveys are useful as one input for the range, and they are not forecasts. The experts are not independent and they have been wrong about technology timelines in both directions. The lab gives no estimate of z and the default values in its sliders are there to illustrate the arithmetic.",
          "A second input is the resource estimates for the machine, such as the ones in the Shor Resource Lab on this site. They say how large a machine is needed. They do not say when it will be built, because that depends on funding, engineering and unknown obstacles.",
        ],
      },
      {
        h: "Choosing a risk level",
        p: [
          "A planner needs a rule for how much chance of failure is acceptable. For data whose exposure would be catastrophic, the acceptable chance might be a few percent, which forces the migration to finish before the earliest plausible arrival, not before the most likely one. For data whose exposure would be an inconvenience, a chance of 30 or 50 percent might be tolerable. In the lab's setting, the earliest plausible arrival of 8 years makes x + y of 16 look risky even though the most likely arrival is 15. The choice of risk level is a judgement about consequences and the lab does not make it.",
        ],
      },
      {
        h: "What to do with the answer",
        p: [
          "A table of chances of being late is not a decision. It is an input to one. A useful way to use it is to pick a tolerable chance of failure for each class of asset, find the delay at which the chance crosses it, and treat that delay as the real deadline. In the lab's first example, a tolerance of 50 percent for x = 10 and y = 6 is crossed at a delay of about 2.6 years. A tolerance of 10 percent is already exceeded at a delay of zero, since the chance of being late is 33.1 percent starting now, so that class of asset needs a shorter shelf life or a shorter migration, not just an early start.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Using the most likely arrival as the planning date. The tail before it carries real probability.",
          "Reading a survey percentage as a forecast of when.",
          "Forgetting that delay raises the chance of being late for every year of waiting.",
          "Treating the triangular shape as a finding.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Uncertain arrival tab, move the earliest arrival from 8 down to 5", href: "/migration-timeline-lab" },
      { label: "Lab: the same tab, raise the migration time from 6 to 10 and compare the delay table", href: "/migration-timeline-lab" },
      { label: "Shor Resource Lab", href: "/shor-resource-lab" },
    ],
    faq: [
      { q: "Why use a range for the arrival time?", a: "Because nobody knows it, and a single date hides the uncertainty that drives the decision." },
      { q: "What is the chance of being late?", a: "The probability that z is less than x + y plus any delay in starting." },
      { q: "Does the triangular distribution reflect the truth?", a: "No. It is a simple convenience for showing how the calculation depends on the range." },
      { q: "What does a delay cost?", a: "In the lab's example, 33.1 percent starting now rises to 63.7 percent after a delay of 5 years." },
      { q: "Are expert surveys reliable?", a: "They are one input among several. They are opinions, and the lab does not use them as forecasts." },
    ],
    related: ["moscas-inequality-in-three-numbers", "migration-schedules-and-why-they-overrun", "reproduce-the-migration-lab-in-python"],
  },
  {
    slug: "confidentiality-versus-authenticity-two-different-deadlines",
    title: "Confidentiality versus authenticity: two different deadlines",
    summary: "Why encrypted data and signed data face a quantum threat on different timelines, what the shelf life means for each, which long-lived trust anchors are the hard cases, and how the lab treats both with one inequality.",
    minutes: 7,
    sections: [
      {
        h: "Two kinds of damage",
        p: [
          "A quantum computer that can run Shor's algorithm against the usual public-key schemes does two kinds of harm. It lets someone read what was encrypted with a quantum-vulnerable key exchange, and it lets someone forge what was signed with a quantum-vulnerable signature scheme. The two have different timelines, and mixing them is the commonest source of confusion in planning.",
          "Confidentiality is retroactive. A recording made years ago becomes readable the day the machine exists, so the clock runs from the moment of recording. Authenticity is not. A forgery needs the machine at the time of forgery, and only the signatures and keys that are still trusted when the machine arrives are at risk. If every signature scheme has been replaced and all old keys have been retired by then, an old signature with an old key is simply not accepted by anyone, and nothing is lost.",
        ],
      },
      {
        h: "What x means for signatures",
        p: [
          "In the lab, x for an authenticity asset is how long signatures or trust anchors made now are still relied upon. For a code-signing key that is replaced every few years, the answer is the interval at which relying parties stop accepting the old key. For a certificate authority root that is installed in devices and trusted for fifteen years, it is fifteen. For a land record whose signature must stay verifiable for forty years, it is forty, though in that case the better answer may be to re-sign the record with a new scheme before the old one falls, and to keep timestamps that prove the signature existed earlier.",
          "The same inequality then reads correctly. Migration takes y years. During that time, new signatures continue to be made with the old scheme. They must not be forgeable while they are still relied on, that is until y + x. If the machine arrives earlier, some trusted old signatures can be forged. The exposed share of the lab then means the share of the migration window in which a forgery would already be possible.",
        ],
        table: "inventory",
      },
      {
        h: "The hard cases are the ones that cannot be updated",
        list: [
          "Devices in the field with a root key embedded in hardware or read-only memory. Replacing the key means replacing the device or updating firmware that may no longer be possible.",
          "Trust anchors in software that is slow to update, such as the root stores of old operating systems.",
          "Long-lived documents that must be verifiable for decades without being re-signed.",
          "Firmware signing for products with long service lives, such as industrial and medical equipment.",
        ],
      },
      {
        h: "Worked example: from the lab's asset table",
        p: [
          "At z = 15 years the lab lists embedded device root keys with x = 20 and y = 6, giving a margin of 15 − 26 = −11, and certificate authority roots with x = 15 and y = 5, giving −5. Code-signing keys with x = 5 and y = 4 have a margin of +6. These are made-up values, but they show a pattern: authenticity assets with long lifetimes in the field are the hard ones, and short-lived signing keys can be changed quickly. A device whose firmware cannot be updated and whose root key cannot be changed has x equal to its service life, and if that service life is long, the inequality holds unless the arrival is late. For such devices the real action is at design time: build in the ability to change the key.",
          "Compare with the confidentiality asset of backups and archives, with x = 10 and y = 5, which sits exactly at margin zero. The margin is the same arithmetic. The consequence differs: for the backups, the data created before the migration ended was readable by a recorder, and for the device roots, a forger could issue a firmware update that the device accepts.",
        ],
      },
      {
        h: "Why signatures are often mentioned second",
        p: [
          "In public discussion, harvest now, decrypt later gets the attention, because it justifies action before the machine exists. The signature problem has a later deadline for a given system, but its cost is high when it arrives: forged software updates, certificates and legal documents. A planner who attends only to encryption can leave the signing infrastructure, which takes as long to change, until too late. The two projects are also tied together in practice, since the same libraries, protocols and certificates are involved.",
        ],
      },
      {
        h: "Trust anchors in the field",
        p: [
          "The sharpest authenticity problem is the root of trust that is baked into a product. A phone, a car, a meter or an industrial controller may check every software update against a public key stored at manufacture. If that key is a quantum-vulnerable one and cannot be changed, then the day a suitable machine exists, anyone who can compute the private key can sign an update that the device accepts. The defence has to be designed in before the product ships: a second key of a different kind, the ability to rotate keys by a signed command, or a hardware design that permits replacement. For products already in the field, the options are to replace them, to restrict what an update can do, or to monitor and accept the risk.",
          "The lab's embedded-device asset has x = 20 for this reason. It is long because the device stays in service and the root stays trusted. The margin of −11 at z = 15 says that, under those assumptions, about eleven years of the device life fall after the arrival. Whether that matters depends on what an attacker could do with a forged update to that class of device, which the lab does not know.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Applying harvest-now arguments to signatures. A forgery needs the machine at the time.",
          "Forgetting that a trust anchor's life is the time it is relied on, not the time it is valid in the certificate.",
          "Leaving embedded devices out of the inventory because they are out of sight.",
          "Treating re-signing as impossible. Timestamps and hash-based signatures can help for long-lived records, as I recall from the literature on archival signatures.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Asset classes tab, z = 15, compare embedded roots and code-signing keys", href: "/migration-timeline-lab" },
      { label: "Lab: the same tab, set the speed factor to 0.5 and see which assets change sign", href: "/migration-timeline-lab" },
      { label: "Post-Quantum Crypto Lab", href: "/post-quantum-crypto-lab" },
    ],
    faq: [
      { q: "Why are encryption and signatures on different timelines?", a: "A recording can be decrypted later. A signature can be forged only by a machine that exists when the forgery is made." },
      { q: "What is x for a signature?", a: "How long the signature or trust anchor made now is still relied on." },
      { q: "Which signature assets are hardest?", a: "Those that cannot be updated: embedded device keys, old root stores and long-lived records." },
      { q: "Does the same inequality apply?", a: "Yes, with the changed meaning of x. The exposed share becomes the share of the window in which forgery would already be possible." },
      { q: "Can a long-lived record be protected?", a: "Often by re-signing with a new scheme and keeping trusted timestamps. Hash-based signatures are one candidate. Cited from memory." },
    ],
    related: ["harvest-now-decrypt-later-and-why-the-clock-started-already", "building-a-cryptographic-inventory", "hybrid-modes-crypto-agility-and-the-standards-so-far"],
  },
  {
    slug: "building-a-cryptographic-inventory",
    title: "Building a cryptographic inventory",
    summary: "Why the first phase of a migration is finding out where public-key cryptography is used, what an inventory records, how to turn it into a ranked list with the lab's margin, and what makes the work harder than it looks.",
    minutes: 7,
    sections: [
      {
        h: "You cannot migrate what you cannot find",
        p: [
          "Most organisations do not have a list of every place they use public-key cryptography. It is built into protocols, libraries, hardware modules, appliances, mobile apps, firmware and third-party services, and the people who chose it may have left. Yet a migration plan needs three numbers for each use: how long the protected thing stays sensitive, how long it takes to change, and what depends on it. Without the list there are no numbers, and the inequality cannot be applied.",
          "That is why the lab's schedule tab starts with an inventory phase of a year, and why that phase is the one most often underestimated. The inventory is also the part with the best return, since it tells you which of the many uses matter most and which can wait.",
        ],
      },
      {
        h: "What to record",
        list: [
          "The system and its owner, so that someone is responsible for changing it.",
          "The algorithm and its key size, to tell quantum-vulnerable public-key uses from symmetric ones.",
          "What it protects, and for how long. This is x, and the hardest field to fill in honestly.",
          "Whether it provides confidentiality or authenticity, since the deadlines differ.",
          "How it can be changed: a configuration setting, a software update, a hardware replacement or not at all.",
          "Dependencies: other systems and vendors that must change first or at the same time.",
          "The time to change it, as a range. This is y for that item.",
        ],
      },
      {
        h: "From inventory to a ranking",
        p: [
          "Given those fields, the lab's calculation is applied to each item: margin = z − (x + y), with the same z for all. Sorting by margin puts the most urgent first. The lab's asset tab does this for ten made-up classes. At z = 15 years the most urgent are government secrets with a margin of −43, legal signatures at −31, medical records at −21, embedded device keys at −11 and certificate authority roots at −5. At the other end, web sessions have a margin of +11 and code-signing keys and corporate VPN traffic +6. Backups and archives sit at exactly zero.",
          "The order matters more than the numbers. It says that the items whose data must stay secret the longest, and which are slowest to change, come first, and that the fastest-to-change short-lived items can wait. A plan that starts with whatever is easiest, such as web servers, is not wrong, since it also builds experience, but it will not address the largest exposures first.",
        ],
        table: "inventory",
      },
      {
        h: "Worked example: how the ranking moves",
        p: [
          "Take the lab's list and change z from 15 to 25. The margin of every item rises by 10. Embedded device keys move from −11 to −1 and certificate authority roots from −5 to +5, so only government secrets, legal signatures, medical records and embedded keys remain negative. Now halve the migration times by setting the speed factor to 0.5 at z = 15. Medical records change from 15 − (30 + 3) = −18, an improvement of 3. Embedded device keys go from −11 to −8. Neither flips sign. The long shelf lives dominate, and speeding up migration helps less than one might hope when x is large. I computed these by hand and the lab shows them. The conclusion that shelf life dominates for long-lived data is a feature of the inequality, since y enters with the same weight as x and is much smaller.",
        ],
      },
      {
        h: "What makes inventories hard",
        list: [
          "Third parties. Cloud and software suppliers use cryptography you do not control, and you depend on their schedule.",
          "Hidden uses. Libraries and appliances embed public-key operations that no one records.",
          "Shelf lives that are guessed. People tend to give the life of the document and not of the secret.",
          "Scale. Large organisations have thousands of certificates and keys, and tools that scan networks and code are a help, though the scan finds only what it can see.",
          "Churn. The inventory is out of date as soon as it is finished, so it needs an owner and a process.",
        ],
      },
      {
        h: "A starting list of questions",
        list: [
          "Which of our systems use RSA, elliptic-curve Diffie-Hellman or elliptic-curve signatures, directly or through a library?",
          "Which of those protect information that must stay secret for more than ten years?",
          "Which can be changed by a configuration setting, which by a software update, and which only by replacing hardware?",
          "Which suppliers control the cryptography in the systems we depend on, and what is their stated plan?",
          "Who owns each item, and who would approve a change?",
        ],
        p: [
          "None of these questions needs a quantum computer or a standard. They can be asked tomorrow, and the answers make the later phases possible. Many organisations find that the inventory also exposes ordinary problems, such as expired certificates, weak algorithms still in use, and keys with no owner, so the work pays back even if the quantum threat is delayed.",
        ],
      },
      {
        h: "Keeping the inventory alive",
        p: [
          "An inventory that is a spreadsheet written once goes stale within months. The better pattern is to tie it to things that already change: the certificate management process, the software bill of materials, the procurement checklist and the design review. If every new system must declare its public-key uses and their shelf lives before it is approved, the inventory grows by itself, and the migration stops being a catch-up exercise. That is also how crypto-agility gets built in practice, as a requirement at the moment of design.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Starting the migration before the inventory and then discovering the long-lived items late.",
          "Treating the inventory as a one-off report.",
          "Recording the algorithm but not the shelf life of what it protects.",
          "Ranking by ease of change instead of by margin.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Asset classes tab, z = 15 then z = 25, and read which assets stay negative", href: "/migration-timeline-lab" },
      { label: "Lab: the same tab, speed factor 0.5 and 2", href: "/migration-timeline-lab" },
      { label: "Guide: Migration schedules and why they overrun", href: "/migration-timeline-lab/migration-schedules-and-why-they-overrun" },
    ],
    faq: [
      { q: "Why start with an inventory?", a: "A plan needs the shelf life, migration time and dependencies of each use of public-key cryptography, and most organisations do not have them." },
      { q: "What is the hardest field to fill in?", a: "The shelf life, since it is easy to confuse the life of a document with the life of the secret in it." },
      { q: "How do I rank items?", a: "By margin, z − (x + y), most negative first." },
      { q: "Are the lab's asset classes real data?", a: "No. They are illustrative assumptions about shelf lives and migration times." },
      { q: "Does speeding up migration fix the long-lived items?", a: "Only partly. When x is large, it dominates the margin." },
    ],
    related: ["confidentiality-versus-authenticity-two-different-deadlines", "migration-schedules-and-why-they-overrun", "hybrid-modes-crypto-agility-and-the-standards-so-far"],
  },
  {
    slug: "migration-schedules-and-why-they-overrun",
    title: "Migration schedules and why they overrun",
    summary: "How to build y from phases, what an overrun factor does to the latest start date, why cryptographic migrations are slow, and how the lab's schedule tab turns a plan into a deadline.",
    minutes: 7,
    sections: [
      {
        h: "y is a project, not a number",
        p: [
          "In Mosca's inequality the migration time y looks like a single number. In practice it is the length of a project with phases, and the phases differ in how well anyone can estimate them. The lab uses four. The inventory finds out what uses public-key cryptography, as the previous guide described. The pilot phase tests replacement algorithms and protocols on a few systems, finds the performance and compatibility problems, and builds the operational procedures. The roll-out changes the production systems, usually in waves. The retirement phase removes the old algorithms, so that nothing can be downgraded to them, which is the step that actually closes the exposure.",
          "The lab's defaults are 1, 1.5, 4 and 2 years, a total of 8.5 years. They are my placeholders. A small organisation with a few systems may need much less, and a large one with embedded devices much more. The point of the tab is the arithmetic that follows from whatever you put in.",
        ],
      },
      {
        h: "Why plans run over",
        p: [
          "Large technical projects rarely finish on the first plan, and cryptographic migrations have reasons of their own. Dependencies sit with other parties: a supplier's library, a standards body, a partner that must change at the same time. Compatibility problems turn up late, since a new algorithm has larger keys and signatures that break assumptions about message sizes in old protocols. Some systems need hardware changes. And the retirement phase has a long tail, because the last few percent of legacy systems take as long as the first ninety.",
          "I recall that past transitions in cryptography, such as the move away from the SHA-1 hash function, took many years from the first warnings to removal from common use, and I cite that loosely from memory. The lab does not contain data on durations. It gives you an overrun factor to multiply the plan by, with 1 meaning the plan is met and 2 meaning the project takes twice as long.",
        ],
        table: "plan",
      },
      {
        h: "What an overrun does to the deadline",
        p: [
          "The latest start is z − x − y. Every year that y grows pulls the latest start a year earlier. With the defaults, a plan of 8.5 years and a shelf life of 10 years, an arrival at 25 years gives a latest start of 25 − 10 − 8.5 = 6.5 years from now. With an overrun factor of 1.5 the duration is 12.75 years and the latest start is 2.25 years from now. With a factor of 2 it is 17 years and the latest start is 2 years ago. So an overrun of 100 percent moves the deadline by 8.5 years, more than the whole planned project.",
          "At an arrival of 15 years, the same plan with no overrun already gives a latest start of 15 − 10 − 8.5 = −3.5, that is 3.5 years ago, and with an overrun of 1.5 it is −7.75. The numbers are large because the inputs are, and the effect is not subtle: a migration that is on schedule is the best case, and for any plan whose latest start is close to now, the overrun decides whether it succeeds.",
        ],
      },
      {
        h: "Worked example: building the schedule backwards",
        p: [
          "Planners often work backwards from the deadline. If z is taken as 25 years and the shelf life is 10, the migration must finish by year 15. If the best estimate of the plan is 8.5 years and the overrun factor is 1.5, the duration is 12.75 and the start must be by year 2.25. If instead the organisation cannot start for three years, the chance of finishing in time is lower than the plan suggests, and the options are to shorten the plan, by dropping the scope or adding resources, or to reduce x by limiting the life of the data, or to accept the risk knowingly. These are the levers the inequality shows: shelf life, duration and start date. The fourth, arrival, is not in anyone's control.",
        ],
      },
      {
        h: "Ways to shorten y",
        list: [
          "Build cryptographic agility into new systems so that the algorithm is a setting, not a rebuild. The seventh guide treats this.",
          "Start the inventory immediately. It is cheap and it does not depend on any standard.",
          "Prioritise by margin, so that the long-lived items go first and the short-lived ones follow.",
          "Use hybrid modes so that deployment does not wait for confidence in the new algorithms.",
          "Ask suppliers for their dates early, since their schedule is part of yours.",
        ],
      },
      {
        h: "Reading the schedule table",
        p: [
          "The schedule table in the lab gives the latest start for three overrun factors and two arrival dates. The most useful feature is how the columns differ. With an arrival at 25 years a plan has room: even at an overrun of 1.5 the latest start is 2.25 years from now. With an arrival at 15 years there is no room at all, since the latest start is already in the past even for a plan that meets its schedule. The same project is comfortable or hopeless depending on a number that no one controls, which is the reason for planning against a range of arrival times and not one.",
          "A practical use is to find the project length that makes the latest start equal to today. For x = 10 and z = 25 that is y = 15, so a plan with an overrun-adjusted duration under 15 years leaves some slack, and one over it has none. For z = 15 the equivalent y is 5. Any real plan at that arrival must be shorter than five years, or the shelf life must be reduced.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Using the planned duration as y and not the expected duration.",
          "Counting the migration as finished when the new algorithm is deployed but the old one is still accepted.",
          "Leaving out the dependencies on suppliers and partners.",
          "Treating the overrun factor as pessimism. It is an allowance for a pattern that large projects show.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Schedule tab, x = 10, z = 25, overrun factor 1, then 1.5, then 2", href: "/migration-timeline-lab" },
      { label: "Lab: the same tab, shrink the inventory phase and see how little the deadline moves", href: "/migration-timeline-lab" },
      { label: "Guide: Nobody knows z", href: "/migration-timeline-lab/nobody-knows-z-planning-under-an-uncertain-arrival-date" },
    ],
    faq: [
      { q: "What are the phases?", a: "Inventory, pilot and test, roll-out, and retirement of the old algorithms, in the lab's model." },
      { q: "Why does a project overrun?", a: "Dependencies on others, compatibility problems found late, hardware that must change and a long tail of legacy systems." },
      { q: "How much does an overrun matter?", a: "In the lab's example, a factor of 2 moves the latest start from 6.5 years from now to 2 years ago." },
      { q: "Is the lab's overrun factor based on data?", a: "No. It is an input you choose." },
      { q: "What finishes a migration?", a: "Removing the old algorithms, so that the system can no longer be downgraded to them." },
    ],
    related: ["building-a-cryptographic-inventory", "hybrid-modes-crypto-agility-and-the-standards-so-far", "nobody-knows-z-planning-under-an-uncertain-arrival-date"],
  },
  {
    slug: "hybrid-modes-crypto-agility-and-the-standards-so-far",
    title: "Hybrid modes, crypto-agility and the standards so far",
    summary: "What hybrid key exchange does and why it is used during the transition, what crypto-agility means in practice, which standards exist as far as I recall, and what the lab leaves to the standards bodies.",
    minutes: 8,
    sections: [
      {
        h: "Why not just switch",
        p: [
          "The post-quantum schemes are newer than the ones they replace. RSA and elliptic-curve cryptography have been attacked for decades. The lattice-based schemes have also received heavy attention, and one candidate from the NIST process, SIKE, was broken by a classical attack on a laptop in 2022 after it had reached the final rounds, as I recall, which I cite from memory. The lesson drawn is not that the chosen schemes are weak, but that confidence in new mathematics takes time. A migration that replaces a well-tested scheme with a new one removes the protection of the old scheme if the new one fails.",
          "The usual answer is a hybrid. The two parties run both a classical key exchange and a post-quantum one, and combine the two resulting secrets so that the final key is safe if either is. An attacker with a quantum computer cannot break the post-quantum half, and an attacker who finds a flaw in the new scheme cannot break the classical half without a quantum computer. As I recall, hybrid key exchange has been deployed in major web browsers and servers, combining an elliptic-curve exchange with a lattice-based key-encapsulation mechanism, and I cite that from memory.",
        ],
      },
      {
        h: "What hybrid costs",
        list: [
          "Larger messages. The post-quantum public keys and ciphertexts are a kilobyte or more, against tens of bytes for elliptic-curve keys, which can break assumptions in protocols that fit a handshake in a few packets. The Post-Quantum Crypto Lab on this site shows the sizes.",
          "More computation, though modest for the lattice schemes.",
          "More code and more configuration, and so more places for mistakes.",
          "A longer transition, because the classical half cannot be removed until confidence in the new scheme is high.",
        ],
      },
      {
        h: "Crypto-agility",
        p: [
          "Crypto-agility is the ability to change cryptographic algorithms without rebuilding the system. It means that the algorithm is a parameter that can be negotiated or configured, that keys and certificates can be rotated, that message formats leave room for larger sizes, and that no part of the code depends on a particular algorithm's properties. Systems that have this can migrate in the time it takes to test and deploy a change. Systems that do not take as long as a redesign. In the lab's terms, agility reduces y, and it does so most for the items whose y is largest, the embedded and long-lived ones.",
          "The real test of agility is whether you have done it. An organisation that has never rotated a root certificate or changed a protocol version in production should not assume it can. A rehearsal, like replacing a signing key on a non-critical system, finds the hidden dependencies cheaply.",
        ],
      },
      {
        h: "The standards, as far as I recall",
        p: [
          "In August 2024, NIST published the first three post-quantum standards, as I recall: FIPS 203 for a key-encapsulation mechanism derived from CRYSTALS-Kyber, FIPS 204 for a lattice signature derived from CRYSTALS-Dilithium, and FIPS 205 for a hash-based signature derived from SPHINCS+. I recall that a further key-encapsulation scheme, HQC, based on error-correcting codes, was selected in 2025 as a backup, and that a draft guidance document, NIST IR 8547, proposed deprecating the quantum-vulnerable public-key algorithms around 2030 and disallowing them around 2035. I also recall that the National Security Agency published its own timetable for national security systems, known as CNSA 2.0. I cite all of this from memory, I do not quote dates or wording, and a planner should read the current documents, since final texts and schedules may differ from the drafts I recall.",
          "What the lab takes from them is a kind of input: if a standard sets a date after which an algorithm may not be used, then that date is a hard upper bound on the time available, whatever z turns out to be. For an organisation that must comply, the compliance date can be the binding constraint long before the quantum threat.",
        ],
      },
      {
        h: "Worked example: how agility changes the table",
        p: [
          "Take the embedded device root keys of the lab, with x = 20 and y = 6, so a margin of −11 at z = 15. Suppose a new product generation is built with a firmware-updatable root and a hybrid signature scheme, and the old devices stay in service for 20 years. For the new devices the key can be changed in software within a year, so y falls to 1 and the margin becomes 15 − (20 + 1) = −6 if x is still 20. But x for the new devices is no longer their service life, since the key can be replaced when needed: x becomes the time the key is relied on between replacements, say 5 years, and the margin is 15 − 6 = +9. The old devices are unchanged at −11. I computed these by hand, and the example is an illustration. The whole benefit of agility lies in changing what x means, and that is the design decision to make now.",
        ],
      },
      {
        h: "Reading the lab with the standards in mind",
        p: [
          "The lab is a planning aid and not a compliance tool. Its z is a number you choose, and a standards deadline is a separate number that may be earlier. A careful plan uses the earlier of the two as its binding constraint and keeps the other as a check. It also notes that a standard describes what is acceptable to use, and an organisation that moves faster than the standard, for its longest-lived data, may be doing the right thing. The rest of the plan, the inventory, the pilot and the rollout, is the same in either case.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Waiting for the final standard of every algorithm before doing any inventory or pilot.",
          "Replacing the classical scheme and the protocol together, so that a failure of either is a failure of everything.",
          "Assuming agility exists without a rehearsal.",
          "Treating a compliance date as a prediction of the quantum threat. They are different things.",
        ],
      },
    ],
    tryIt: [
      { label: "Post-Quantum Crypto Lab: compare key and ciphertext sizes", href: "/post-quantum-crypto-lab" },
      { label: "Lab: Asset classes tab, speed factor 0.5, to see the effect of a faster migration", href: "/migration-timeline-lab" },
      { label: "Dictionary: post-quantum cryptography", href: "/dictionary/post-quantum-cryptography" },
    ],
    faq: [
      { q: "What is a hybrid key exchange?", a: "One that runs a classical and a post-quantum exchange together and combines the results, so the key is safe if either holds." },
      { q: "What is crypto-agility?", a: "The ability to change algorithms without rebuilding the system." },
      { q: "Which standards exist?", a: "As I recall, FIPS 203, 204 and 205 from 2024, with a backup key-encapsulation scheme chosen later. Check the current NIST documents." },
      { q: "Why not drop the classical half at once?", a: "Because the new schemes are younger and confidence takes time. One candidate was broken late in the process, as I recall." },
      { q: "Does a compliance date replace the lab's z?", a: "No. It is a separate constraint, and it can bind first." },
    ],
    related: ["building-a-cryptographic-inventory", "migration-schedules-and-why-they-overrun", "reproduce-the-migration-lab-in-python"],
  },
  {
    slug: "reproduce-the-migration-lab-in-python",
    title: "Reproduce the migration lab in Python with NumPy",
    summary: "A script that simulates the arrival time, checks the chance of being late and the exposed share by random draws, computes schedule deadlines and ranks the illustrative asset classes, with its real output.",
    minutes: 6,
    sections: [
      {
        h: "Why a second implementation",
        p: [
          "The lab's formulas are short, so the risk is not subtle arithmetic. It is a wrong formula that looks plausible: an off-by-one in the exposed interval, a cumulative distribution with the wrong branch, a sign error in the margin. The check is to compute the same quantities by simulation, with no formulas at all. Draw two million arrival times from the triangular distribution and count how often they fall below x + y + delay. Draw 400,000 creation times and count how many of the data items are still sensitive when the machine arrives. If the formulas are right the simulated frequencies match them to within sampling error.",
          "They do. The chance of being late with x = 10, y = 6 and no delay is 33.1 percent by simulation and 33.1 percent by the lab's formula, and the exposed shares agree to within 0.002. The scheduling and ranking parts are plain arithmetic, repeated in the script for completeness.",
        ],
      },
      {
        h: "The script",
        code: DEMO,
      },
      {
        h: "Output from one run",
        p: [
          "This is the output from running the script for this guide, with the fixed seed in the first line of code. A rerun with the same library versions gives the same numbers. It takes a few seconds.",
        ],
        code: OUT,
      },
      {
        h: "How to read it",
        list: [
          "Arrival: the simulated 10th, 50th and 90th percentiles are 12.3, 18.6 and 27.7 years, which the lab's closed-form quantiles match to a tenth of a year.",
          "Chance of being late: for x = 10 and y = 6 it is 33.1, 46.4, 63.7 and 85.0 percent for delays of 0, 2, 5 and 10 years. The lab's table gives 33.1, 46.5, 63.7 and 85.0, the difference of 0.1 in one cell being sampling error in the simulation.",
          "Exposed share: for x = 10 and y = 6 it is 0.668 against 0.667 at z = 12, and 0.166 against 0.167 at z = 15. The extreme cases are exactly 0 and 1.",
          "Schedule and ranking: the duration is 8.5, 12.75 and 17 years for overrun factors of 1, 1.5 and 2, and the ranking at z = 15 puts government secrets first with a margin of −43 and web sessions last with +11.",
        ],
      },
      {
        h: "How the blocks fit together",
        p: [
          "The first block draws arrival times and counts. The cumulative distribution of the triangular shape has two branches, one below the most likely value and one above, and the simulation does not know about either, which is what makes it a test of both. The second block draws creation times uniformly in the migration window, adds the shelf life, and counts how many exceed the arrival time. It tests the interval argument of the second guide without using it. The third block sums the four phases and applies the overrun factor, and the fourth sorts the ten asset classes by margin. The first two blocks are statistical checks, and the last two are bookkeeping.",
          "Changing the script is the best way to learn the model. Try moving the most likely arrival to the earliest value, so that the distribution has its peak at the edge, and see that the formula's two branches still give the right answer. Try x = 0 and see the exposed share fall to zero for any z above 0. Try a negative margin of exactly zero and confirm that the share is zero at the boundary, which is the one case where a strict and a non-strict inequality differ. I ran none of these variants beyond the cases printed above.",
        ],
      },
      {
        h: "What the script does not show",
        p: [
          "It does not say anything about when a quantum computer will exist. The triangular distribution is a choice of shape, and the simulation only confirms that the lab computes the probabilities of that shape correctly. It does not test whether the shapes or the made-up asset lives describe any organisation. A script that agrees with the lab is evidence of correct arithmetic, not of a correct model.",
        ],
      },
      {
        h: "Worked example: how many draws are enough",
        p: [
          "A probability estimated from n independent draws has a standard error of the square root of p (1 − p) / n. For p = 0.46 and n = 2,000,000 that is 0.035 percentage points. The exact value for x = 10, y = 6 and a delay of 2 years is 1 − 17^2 / 540 = 0.4648, which the lab displays as 46.5 percent. The script with seed 11 printed 46.4, about 1.4 standard errors below, which is ordinary scatter. I also ran five other seeds separately for this guide, and they gave 46.45, 46.48, 46.49, 46.46 and 46.49 percent. The lesson is to expect differences in the last displayed digit and to size the number of draws to the precision you need: 2 million draws give about a tenth of a percentage point, and 20 million would give three hundredths.",
        ],
      },
      {
        h: "Limits and common mistakes",
        list: [
          "Reading agreement as evidence about the quantum threat. It checks the arithmetic.",
          "Using too few draws and mistaking sampling error for a formula error.",
          "Changing the distribution and forgetting that the closed form is for the triangular shape only.",
          "Treating the asset values as data. They are assumptions.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Uncertain arrival tab, 8, 15 and 35 years, to compare with the first block", href: "/migration-timeline-lab" },
      { label: "Lab: Schedule tab, to compare with the third block", href: "/migration-timeline-lab" },
      { label: "Guide: Mosca's inequality in three numbers", href: "/migration-timeline-lab/moscas-inequality-in-three-numbers" },
    ],
    faq: [
      { q: "Do I need a special library?", a: "No. The script uses NumPy only." },
      { q: "How long does it take?", a: "A few seconds." },
      { q: "Will I get the same numbers?", a: "With the same seed and library versions, yes." },
      { q: "Why simulate when there are formulas?", a: "Simulation uses no formulas, so it can catch a wrong one." },
      { q: "Does it validate the model?", a: "No. It validates the arithmetic of the lab, not the assumptions." },
    ],
    related: ["nobody-knows-z-planning-under-an-uncertain-arrival-date", "moscas-inequality-in-three-numbers", "migration-schedules-and-why-they-overrun"],
  },
];

export function getGuide(slug: string): MgGuide | undefined {
  return guides.find((g) => g.slug === slug);
}
