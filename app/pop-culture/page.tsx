import Link from "next/link";
import { entries, patterns, TONE_LABEL, POP_REVIEWED, type Tone } from "@/lib/content/popCulture";
import { SITE_URL, SITE_NAME } from "@/lib/siteInfo";

export const metadata = {
  title: "Quantum Computing in Movies and TV: Fact-Checked | QuantumAtlas",
  description:
    "What films and TV shows say about quantum physics and quantum computers, and what is actually true. Ant-Man, Endgame, Devs, Dark Matter, Interstellar, Star Trek and more, each with a detailed fact-check.",
  alternates: { canonical: "/pop-culture" },
};

const toneColor: Record<Tone, string> = { grounded: "text-quantum", mixed: "text-ink", magic: "text-collapse", none: "text-ink-muted" };

const faq = [
  { q: "Which movie has the most accurate quantum science?", a: "None is fully accurate. Among the titles here, Interstellar and The Big Bang Theory used science advisers and are the closest to real physics, though Interstellar is about gravity rather than quantum computing." },
  { q: "Is the Quantum Realm in Marvel films real?", a: "No. Quantum mechanics is a theory of how very small things behave, not a place. The name was chosen for the films, with input from Caltech physicist Spiros Michalakis." },
  { q: "Can entanglement send messages as in the movies?", a: "No. Entanglement does not carry information by itself." },
  { q: "Are there movies about real quantum computers?", a: "Very few. Most fiction uses quantum as a label, and real machines are small, noisy and good at specific tasks." },
  { q: "Why do films use the word quantum so often?", a: "It sounds scientific and mysterious, and it is hard for most viewers to check." },
  { q: "Do these pages cover every film that mentions quantum?", a: "No. They cover a selection that has been checked against sources. More titles are added over time." },
  { q: "How are the verdicts decided?", a: "Each entry separates what the story says, what is real, and what is invented. The verdict is a short summary of that comparison and reflects the page’s judgement." },
  { q: "Is plot information on these pages reliable?", a: "Plot points are written from memory unless a source is listed. Check the film or series for exact details." },
];

export default function PopCulturePage() {
  const count = (t: Tone) => entries.filter((e) => e.tone === t).length;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: "Quantum Computing in Movies and TV",
        url: `${SITE_URL}/pop-culture`,
        publisher: { "@type": "Organization", name: SITE_NAME },
        hasPart: entries.map((e) => ({ "@type": "Article", headline: `${e.title} (${e.year}): quantum science fact-check`, url: `${SITE_URL}/pop-culture/${e.slug}` })),
      },
      { "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };
  return (
    <div className="max-w-content mx-auto px-6 py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <p className="font-mono text-xs uppercase tracking-widest text-quantum mb-2">Fact-Checking Fiction</p>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-3">Quantum Computing in Movies and TV</h1>
      <p className="text-ink-muted max-w-2xl mb-2 leading-relaxed">
        Hollywood loves the word “quantum”. Here are {entries.length} films, series and games, each with a full page: what the story says, what is real, what is invented, and where to learn the real version.
      </p>
      <p className="text-xs text-ink-soft mb-10">Reviewed {POP_REVIEWED}. Plot details are written from memory unless a source is listed; check the film or series for exact wording.</p>

      <div className="grid sm:grid-cols-4 gap-3 mb-12 max-w-3xl">
        {(["grounded", "mixed", "magic", "none"] as Tone[]).map((t) => (
          <div key={t} className="rounded-xl border border-line bg-surface p-4 text-center">
            <p className={`font-mono text-2xl font-bold ${toneColor[t]}`}>{count(t)}</p>
            <p className="text-xs text-ink-muted">{TONE_LABEL[t]}</p>
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {entries.map((e) => (
          <Link key={e.slug} href={`/pop-culture/${e.slug}`} className="rounded-xl border border-line bg-surface p-5 hover:border-quantum">
            <div className="flex items-start justify-between gap-3 mb-2">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-wide text-ink-soft">{e.kind} · {e.year}</span>
                <h2 className="font-serif text-lg font-semibold text-ink mt-0.5">{e.title}</h2>
              </div>
              <span className={`font-mono text-[10px] uppercase tracking-wide rounded-full px-2.5 py-1 shrink-0 text-right ${toneColor[e.tone]} bg-paper border border-line`}>{e.verdict}</span>
            </div>
            <p className="text-sm text-ink-muted leading-relaxed">{e.premise}</p>
            <p className="text-xs text-quantum mt-3">Read the full fact-check →</p>
          </Link>
        ))}
      </div>

      <section className="mt-14">
        <h2 className="font-serif text-xl font-semibold text-ink mb-4">Five patterns that keep repeating</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {patterns.map((p) => (
            <div key={p.h} className="rounded-xl border border-line bg-surface p-4">
              <h3 className="text-sm font-semibold text-ink mb-1">{p.h}</h3>
              <p className="text-sm text-ink-muted leading-relaxed">{p.p}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <h2 className="font-serif text-xl font-semibold text-ink mb-4">Frequently asked questions</h2>
        <div className="space-y-4">
          {faq.map((f) => (
            <div key={f.q}><h3 className="text-sm font-semibold text-ink mb-1">{f.q}</h3><p className="text-sm text-ink-muted leading-relaxed">{f.a}</p></div>
          ))}
        </div>
      </section>

      <div className="mt-12 rounded-2xl bg-quantum-50 border border-quantum-100 p-8 max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-widest text-quantum mb-2">Want the real science?</p>
        <div className="flex flex-col gap-2 text-sm">
          <Link href="/myths" className="text-quantum hover:underline">→ Quantum computing myths, debunked</Link>
          <Link href="/learn" className="text-quantum hover:underline">→ Learning Center: start from the basics</Link>
          <Link href="/entanglement-visualizer" className="text-quantum hover:underline">→ Entanglement Visualizer</Link>
          <Link href="/quantum-teleportation-lab" className="text-quantum hover:underline">→ Teleportation Lab</Link>
          <Link href="/dictionary/superposition" className="text-quantum hover:underline">→ What superposition actually is</Link>
        </div>
      </div>
    </div>
  );
}
