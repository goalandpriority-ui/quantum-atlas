import Link from "next/link";
import InterviewExplorer from "@/components/InterviewExplorer";
import { topics, allQuestions, INTERVIEW_REVIEWED } from "@/lib/content/interviewQuestions";
import { SITE_URL, SITE_NAME } from "@/lib/siteInfo";

export const metadata = {
  title: `Quantum Computing Interview Questions and Answers (${allQuestions.length}+ by topic) | ${SITE_NAME}`,
  description: `${allQuestions.length} quantum computing interview questions with model answers across 12 topics: fundamentals, gates, entanglement, algorithms, error correction, hardware, cryptography, maths, coding and careers. Search, filter by level, and practise.`,
  alternates: { canonical: "/interview-questions" },
};

const faq = [
  { q: "What topics come up most in quantum computing interviews?", a: "Qubits and measurement, gates and circuits, entanglement, the main algorithms (Grover, Shor, phase estimation), noise and error correction, and one hands-on framework. Research roles add complexity theory and hardware; software roles add coding and compilation." },
  { q: "Do I need a physics PhD to pass a quantum interview?", a: "Not for every role. Research and hardware roles often expect advanced degrees, while software, developer-relations and applications roles frequently value strong programming, linear algebra and clear communication. Read each job description closely." },
  { q: "How should I prepare in one week?", a: "Spend two days on fundamentals and gates (including hand calculations), two on algorithms and entanglement, one on error correction and hardware, one building a small circuit in a framework, and one on mock answers out loud." },
  { q: "Are these the actual questions companies ask?", a: "No. They are model questions based on common themes in the field, written for study. Companies set their own questions, so use these to build understanding rather than to memorise." },
  { q: "How do I handle a question I cannot answer?", a: "Say what you do know, state the assumption you would check, and reason from first principles. Interviewers usually value a clear thought process and honest limits over a guess." },
  { q: "Can I use this site’s labs to prepare?", a: "Yes. The Bloch sphere, circuit builder, Grover, Shor, teleportation, error-correction, noise and VQE/QAOA labs let you test the ideas behind the answers." },
];

const plans = [
  { name: "One-week sprint", steps: ["Day 1–2: fundamentals, gates, Bell state by hand", "Day 3: entanglement, teleportation, CHSH", "Day 4: Grover, Shor, phase estimation", "Day 5: noise, error correction, hardware trade-offs", "Day 6: build one circuit in a framework and test it", "Day 7: mock answers out loud, review weak topics"] },
  { name: "Four-week plan", steps: ["Week 1: linear algebra, qubits, gates, measurement", "Week 2: entanglement, algorithms, complexity", "Week 3: noise, error correction, variational methods, cryptography", "Week 4: coding practice, project stories, mock interviews"] },
];

const framework = [
  { t: "Define", d: "State the term in one precise sentence." },
  { t: "Example", d: "Give a small numerical example or a two-qubit case." },
  { t: "Limit", d: "Say what it does not do, or what is assumed." },
  { t: "Connect", d: "Link it to an algorithm, a device or a real use." },
];

export default function InterviewPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "CollectionPage", name: "Quantum Computing Interview Questions", url: `${SITE_URL}/interview-questions`, publisher: { "@type": "Organization", name: SITE_NAME }, hasPart: topics.map((t) => ({ "@type": "Article", headline: t.title, url: `${SITE_URL}/interview-questions/${t.slug}` })) },
      { "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };
  return (
    <div className="max-w-content mx-auto px-6 py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <p className="font-mono text-xs uppercase tracking-widest text-quantum mb-2">Career Prep</p>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-3">Quantum Computing Interview Questions</h1>
      <p className="text-ink-muted max-w-2xl mb-2 leading-relaxed">
        {allQuestions.length} questions with model answers across {topics.length} topics. Each answer states what is proven, what is believed and where people commonly slip. Use the topic pages to study in order, or the explorer to search and practise.
      </p>
      <p className="text-xs text-ink-soft mb-10">Reviewed {INTERVIEW_REVIEWED}. These are study questions based on common themes, not questions from any particular company. Figures that change (standards, resource estimates) carry the source, so check the original before quoting them.</p>

      <section className="mb-14">
        <h2 className="font-serif text-xl font-semibold text-ink mb-4">Study by topic</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {topics.map((t) => (
            <Link key={t.slug} href={`/interview-questions/${t.slug}`} className="rounded-xl border border-line bg-surface p-5 hover:border-quantum">
              <h3 className="font-serif text-lg font-semibold text-ink mb-1">{t.title}</h3>
              <p className="text-sm text-ink-muted leading-relaxed mb-2">{t.summary}</p>
              <p className="font-mono text-xs text-quantum">{t.questions.length} questions →</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mb-14">
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Explorer and practice mode</h2>
        <InterviewExplorer
          items={allQuestions.map((q) => ({ q: q.q, a: q.a, level: q.level, follow: q.follow, mistake: q.mistake, links: q.links, topic: q.topic, topicTitle: q.topicTitle }))}
          topics={topics.map((t) => ({ slug: t.slug, title: t.title }))}
        />
      </section>

      <section className="mb-14">
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">A four-step answer structure</h2>
        <ol className="grid sm:grid-cols-4 gap-3">
          {framework.map((f, n) => (
            <li key={f.t} className="rounded-xl border border-line bg-surface p-4">
              <p className="font-mono text-xs text-quantum mb-1">Step {n + 1}</p>
              <p className="font-serif font-semibold text-ink">{f.t}</p>
              <p className="text-sm text-ink-muted">{f.d}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mb-14">
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Study plans</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {plans.map((p) => (
            <div key={p.name} className="rounded-xl border border-line bg-surface p-5">
              <h3 className="font-serif text-lg font-semibold text-ink mb-2">{p.name}</h3>
              <ul className="list-disc pl-5 text-sm text-ink-muted space-y-1">{p.steps.map((s) => <li key={s}>{s}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-14">
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Practise with the labs</h2>
        <ul className="grid sm:grid-cols-2 md:grid-cols-3 gap-2 text-sm">
          {[["/bloch-sphere", "Bloch Sphere"], ["/circuit-builder", "Circuit Builder"], ["/grovers-builder", "Grover’s Builder"], ["/shors-algorithm-lab", "Shor’s Lab"], ["/quantum-teleportation-lab", "Teleportation Lab"], ["/quantum-error-correction-lab", "Error Correction Lab"], ["/quantum-noise-lab", "Noise Lab"], ["/vqe-qaoa-playground", "VQE/QAOA Playground"], ["/bb84-quantum-key-lab", "BB84 Lab"]].map(([h, l]) => (
            <li key={h}><Link href={h} className="block rounded-lg border border-line bg-surface px-4 py-2 text-quantum hover:border-quantum">{l}</Link></li>
          ))}
        </ul>
      </section>

      <section className="mb-4">
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Frequently asked questions</h2>
        <div className="space-y-3">
          {faq.map((f) => (
            <details key={f.q} className="rounded-xl border border-line bg-surface p-4">
              <summary className="cursor-pointer text-sm font-medium text-ink">{f.q}</summary>
              <p className="mt-2 text-sm text-ink-muted leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
