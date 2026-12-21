import Link from "next/link";
import { courses } from "@/lib/content/courses";
import { getCourseExtra, mathLabels } from "@/lib/content/courseExtras";
import { COURSES_CHECKED } from "@/lib/content/courseGuides";

// The written guide under the course finder on /courses: how the list was
// checked, a comparison table built from the same data as the course pages,
// and learning paths for different readers.

const levelRank: Record<string, number> = { beginner: 0, intermediate: 1, advanced: 2 };

function C({ slug, children }: { slug: string; children: React.ReactNode }) {
  return (
    <Link href={`/courses/${slug}`} className="text-quantum hover:underline">
      {children}
    </Link>
  );
}

export function CompareTable() {
  const rows = [...courses].sort((a, b) => levelRank[a.level] - levelRank[b.level] || a.title.localeCompare(b.title));
  return (
    <div className="not-prose overflow-x-auto my-6">
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr className="text-left text-ink-soft font-mono text-[11px] uppercase tracking-wide">
            <th className="py-2 pr-3">Course</th>
            <th className="py-2 pr-3">Level</th>
            <th className="py-2 pr-3">Cost</th>
            <th className="py-2 pr-3">Our time estimate</th>
            <th className="py-2 pr-3">Maths</th>
            <th className="py-2 pr-3">Credential</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((c) => {
            const x = getCourseExtra(c.slug);
            return (
              <tr key={c.slug} className="border-t border-line align-top">
                <td className="py-2 pr-3">
                  <Link href={`/courses/${c.slug}`} className="text-quantum hover:underline">
                    {c.title}
                  </Link>
                  <span className="block text-xs text-ink-soft">{c.provider}</span>
                </td>
                <td className="py-2 pr-3 text-ink-muted capitalize">{c.level}</td>
                <td className="py-2 pr-3 text-ink-muted capitalize">{c.cost}</td>
                <td className="py-2 pr-3 text-ink-muted">{x ? `${x.durationWeeks} wk × ${x.weeklyHours} h` : "–"}</td>
                <td className="py-2 pr-3 text-ink-muted">{x ? mathLabels[x.mathReq] : "–"}</td>
                <td className="py-2 pr-3 text-ink-muted">{x ? x.certificate : "–"}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <p className="text-xs text-ink-soft mt-2">
        Level and cost are as each provider states them. The time estimates are ours, for doing the exercises properly, and are often longer than the provider&apos;s own figure, which usually counts only reading or video time.
      </p>
    </div>
  );
}

export default function CoursesGuide() {
  return (
    <section className="prose-quantum max-w-3xl">
      <h2>How we checked this list</h2>
      <p>
        On 20 and 21 {COURSES_CHECKED.split(" ").slice(1).join(" ")} we opened the official page of every course on this list and compared it with what we had written. Each course page now has a section called &quot;How we checked this course&quot; that names the page we read, lists what it showed, and says what it did not show. Where a provider&apos;s page leaves something out, such as a price or a length, we say so rather than fill the gap with a guess.
      </p>
      <p>
        The check found real mistakes, and we would rather tell you than quietly fix them:
      </p>
      <ul>
        <li>
          The course we listed as Harvard&apos;s <em>Quantum Mechanics and Quantum Computation</em> is in fact Umesh Vazirani&apos;s UC Berkeley course. It now has{" "}
          <C slug="berkeley-quantum-mechanics-and-quantum-computation">its own corrected page</C>.
        </li>
        <li>
          The edX course we described as a free, self-paced beginner course is Purdue&apos;s <C slug="edx-quantum-computing-fundamentals">Applied Quantum Computing I</C>, rated Advanced, instructor-led and $833.33 to buy.
        </li>
        <li>
          Our Coursera entry linked to a search page, not a course. It is replaced by a real beginner course on Coursera,{" "}
          <C slug="fractal-quantum-computing-for-everyone">Quantum Computing For Everyone</C> from Fractal Analytics.
        </li>
        <li>
          IBM&apos;s Qiskit Textbook is no longer in IBM&apos;s course catalogue, so that entry now describes <C slug="ibm-use-a-quantum-computer-today">Use a quantum computer today</C>, the beginner course IBM features for running real hardware.
        </li>
        <li>
          IBM retired the Qiskit v0.2X developer exam on 30 September 2025. The <C slug="ibm-quantum-developer-certification">certification page</C> now describes the v2.X exam.
        </li>
        <li>
          Microsoft&apos;s Quantum Katas repository was archived in August 2024. The <C slug="microsoft-quantum-katas">katas page</C> now points to where they live today, in the Quantum Development Kit extension for VS Code.
        </li>
      </ul>
      <p>
        We do not take payment from any provider, and none of the links on these pages earn us a commission. Our opinions are based on reading each course&apos;s page and materials, not on completing every course for a grade, and we say that on every page.
      </p>

      <h2>All courses at a glance</h2>
      <p>
        The table lists every course with the same facts, so you can compare them side by side. The finder above lets you filter the same list by cost, level, maths, credential and goal.
      </p>
      <CompareTable />

      <h2>Which course should you start with?</h2>
      <p>
        The right first course depends less on the course than on you: how much maths you are comfortable with, whether you want to write code, and what you want at the end. These paths are our suggestions, built only from the courses on this list.
      </p>

      <h3>If you have no maths beyond school</h3>
      <p>
        Start with <C slug="quantum-country">Quantum Country</C>, which teaches the vectors and matrices it needs as it goes and makes sure you remember them, or with <C slug="fractal-quantum-computing-for-everyone">Fractal&apos;s eight-hour Coursera course</C> if you prefer short videos. If you learn best by doing small problems, <C slug="brilliant-quantum-computing">Brilliant</C> or the free part of <C slug="qctrl-black-opal">Q-CTRL&apos;s Black Opal</C> suit you. In parallel, our <Link href="/learn/complex-numbers-and-the-unit-circle">complex numbers</Link> and <Link href="/learn/matrices-as-operators">matrices</Link> lessons fill the gaps that stop most people later.
      </p>

      <h3>If you can code and want to run real circuits</h3>
      <p>
        Take IBM&apos;s <C slug="ibm-use-a-quantum-computer-today">Use a quantum computer today</C> in your first week. It is about five hours, and you will see a circuit run on real hardware. Then work through <C slug="ibm-basics-of-quantum-information">Basics of Quantum Information</C> and <C slug="ibm-fundamentals-of-quantum-algorithms">Fundamentals of Quantum Algorithms</C>, about fifteen hours each by IBM&apos;s count and more with exercises. Alongside them, the <C slug="pennylane-codebook">PennyLane Codebook</C> or the <C slug="microsoft-quantum-katas">Microsoft Quantum Katas</C> give you exercises that check your code automatically.
      </p>

      <h3>If you are a student in India</h3>
      <p>
        The <C slug="nptel-iitm-quantum-algorithms-qiskit">NPTEL course from IIT Madras and IBM</C> is four weeks long, free to audit, and ends with an exam that gives an IIT certificate, and where your college accepts NPTEL credits it can count towards your degree. Prepare for it with IBM&apos;s Use a quantum computer today, and follow it with IBM&apos;s series for depth. If hardware interests you, <C slug="nptel-iitk-quantum-computing">IIT Kanpur&apos;s twelve-week course</C> is available to audit, though its last run was in 2019. Our guide to <Link href="/learn/india-national-quantum-mission-explained">India&apos;s National Quantum Mission</Link> explains where the jobs and research groups in India are.
      </p>

      <h3>If you want a developer job</h3>
      <p>
        Employers want to see that you can use current tools. A sensible order is IBM&apos;s Use a quantum computer today, Basics of Quantum Information, and <C slug="ibm-quantum-computing-in-practice">Quantum computing in practice</C>, then the <C slug="ibm-quantum-developer-certification">Qiskit v2.X certification</C> once you have written a lot of Qiskit. If your target team uses AWS, the short <C slug="aws-braket-learning-plan">Amazon Braket learning plan</C> adds a second badge. A small public project on GitHub is as persuasive as any certificate, and our <Link href="/jobs">jobs section</Link> lists the skills that real roles ask for.
      </p>

      <h3>If you are heading towards research</h3>
      <p>
        Take MIT&apos;s <C slug="mit-quantum-information-science">8.370x</C> for the theory, taught by Isaac Chuang and Peter Shor, and use Shor&apos;s older <C slug="mit-quantum-computation">18.435J problem sets and exams</C> to test yourself, since they come with full solutions. IBM&apos;s series continues with courses on the general formulation of quantum information and on error correction. Our labs check the numbers of many standard results with Qiskit, which makes them a useful second opinion while you work through proofs.
      </p>

      <h3>If you lead a team or make policy</h3>
      <p>
        TU Delft&apos;s <C slug="delft-quantum-internet-and-quantum-computers">Quantum Internet and Quantum Computers</C> is built for policy-makers and executives and needs no technical background. Our pages on <Link href="/learn/is-quantum-computing-real-or-hype">whether quantum computing is real or hype</Link> and on <Link href="/learn/what-quantum-computers-are-bad-at">what quantum computers are bad at</Link> are short companions to it.
      </p>

      <h3>If you want to understand the hardware</h3>
      <p>
        TU Delft&apos;s <C slug="delft-hardware-of-a-quantum-computer">Hardware of a Quantum Computer</C> explains how qubits are built on four platforms. Our transmon, trapped-ion, spin qubit, neutral-atom and photonic labs let you explore each platform&apos;s numbers, and our <Link href="/hardware">hardware section</Link> compares the companies building them.
      </p>

      <h3>If you live in Singapore</h3>
      <p>
        SUTD&apos;s <C slug="sutd-introduction-to-quantum-computing">two-day short course</C> and SIT&apos;s <C slug="sit-quantum-foundations-algorithms">60-hour Quantum Foundations and Algorithms</C> are classroom options that Singapore funding can make much cheaper. Neither had an upcoming run listed when we checked.
      </p>

      <h2>Free or paid: what the money buys</h2>
      <p>
        Almost everything you need to learn quantum computing is free. IBM&apos;s whole course library, MIT&apos;s archived courses, Quantum Country, the PennyLane Codebook and the Microsoft Katas cost nothing. What money buys is mostly three things: a schedule with deadlines, a person who answers your questions, and a credential with a university or company name on it. Purdue&apos;s edX course, for example, costs $833.33 for a five-week instructor-led run and an edX credential. That can be worth it if an employer values the name, but it is not the only way to learn the same material.
      </p>
      <p>
        Before you pay, audit. edX and Coursera usually let you watch a course without the certificate, NPTEL lets you audit and pay only for the exam, and Black Opal lets you try part of the course free.
      </p>

      <h2>Certificates and badges: which ones carry weight</h2>
      <p>
        A certificate tells an employer you finished something; it rarely tells them you can do the work. The ones that carry the most weight are those with a proctored exam, such as NPTEL&apos;s IIT certificate and IBM&apos;s Qiskit developer certification, because someone checked that it was you. Free Credly badges from IBM and AWS are useful as signals of initiative, especially early in a career. University-branded certificates from edX and Coursera fall in between. In every case, a link to code you wrote is the strongest evidence you can add.
      </p>

      <h2>How long it really takes</h2>
      <p>
        Providers usually state how long the videos or reading take. Doing the exercises properly takes longer, often twice as long. Our time estimates on each course page include the exercises. As a rough guide, a newcomer who studies five hours a week can reach the level of IBM&apos;s Fundamentals of Quantum Algorithms in three to four months, starting from Use a quantum computer today and Basics of Quantum Information.
      </p>

      <h2>Mistakes to avoid</h2>
      <ul>
        <li>Starting with the most famous university course. Without the linear algebra, most people stop in the first weeks.</li>
        <li>Studying from material older than 2024 for the Qiskit certification. The exam now covers Qiskit v2.X, and older functions it used to test no longer exist.</li>
        <li>Collecting courses instead of finishing one. One course finished with every exercise done is worth more than five started.</li>
        <li>Only watching. Build each circuit you meet in our <Link href="/circuit-builder">Circuit Builder</Link> or run it in Qiskit, and predict the result before you look.</li>
      </ul>

      <h2>Corrections</h2>
      <p>
        Courses change their dates, prices and content often. If you find something on these pages that no longer matches the provider&apos;s page, please tell us through our <Link href="/contact">contact page</Link>, and we will check it again and correct it.
      </p>
    </section>
  );
}
