import Link from "next/link";
import { entries, patterns, POP_REVIEWED, POP_GUIDE_REFERENCES, type Tone, type Source } from "@/lib/content/popCulture";
import { popGuide } from "@/lib/content/popCultureGuide";
import { GuideSections, ReferenceList } from "@/components/guide/GuideBlocks";
import { SITE_URL, SITE_NAME } from "@/lib/siteInfo";

export const metadata = {
  title: "Quantum Computing in Movies and TV: Fact-Checked",
  description:
    "What films, TV series and games say about quantum physics and quantum computers, and what is actually true. Ant-Man, Endgame, Devs, Dark Matter, Tenet, Constellation, Star Trek and more, each fact-checked against opened sources.",
  alternates: { canonical: "/pop-culture" },
};

const toneColor: Record<Tone, string> = { grounded: "text-quantum", mixed: "text-ink", magic: "text-collapse", none: "text-ink-muted" };

const faq = [
  { q: "Which movie has the most accurate quantum science?", a: "None of the titles here is fully accurate. Each entry lists what it gets right and what it invents, so you can compare them on the points that matter to you." },
  { q: "Is the Quantum Realm in Marvel films real?", a: "No. Quantum mechanics is a theory of how very small things behave, not a place. The films’ science consultant, Caltech physicist Spiros Michalakis, has written about how the name was chosen." },
  { q: "Can entanglement send messages as in the movies?", a: "No. The no-communication theorem says entanglement cannot be used to transmit information by itself." },
  { q: "Are there films about real quantum computers?", a: "Very few. Most fiction uses quantum as a label. Real machines today are noisy, limited in size and suited to narrow tasks." },
  { q: "Where do the plot details come from?", a: "From the published plot summaries listed under each entry. Expert comments come from the articles where those experts are quoted. Details we could not source were left out." },
  { q: "How are the verdicts decided?", a: "Each entry separates what the story says, what is real and what is invented. The verdict is a short summary of that comparison and reflects this page’s judgement." },
];

function allReferences(): Source[] {
  const seen = new Set<string>();
  const out: Source[] = [];
  for (const r of [...entries.flatMap((e) => e.sources), ...POP_GUIDE_REFERENCES]) {
    if (seen.has(r.url)) continue;
    seen.add(r.url);
    out.push(r);
  }
  return out;
}

export default function PopCulturePage() {
  const refs = allReferences();
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: "Quantum Computing in Movies and TV: Fact-Checked",
        description: metadata.description,
        url: `${SITE_URL}/pop-culture`,
        mainEntityOfPage: `${SITE_URL}/pop-culture`,
        publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
        citation: refs.map((r) => r.url),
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
        Hollywood loves the word “quantum”. This page fact-checks films, series and games one by one: what the story says, what is real, what is invented, and where to learn the real version. Every plot detail and expert comment is tied to a source listed under its entry.
      </p>
      <p className="text-xs text-ink-soft mb-10">Reviewed {POP_REVIEWED}. Sources were opened and checked at review.</p>

      <nav aria-label="Contents" className="rounded-2xl border border-line bg-surface p-6 mb-12 max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-widest text-ink-soft mb-3">On this page</p>
        <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-1 text-sm">
          {popGuide.map((s) => (
            <li key={s.id}><a href={`#${s.id}`} className="text-quantum hover:underline">{s.heading}</a></li>
          ))}
          <li><a href="#patterns" className="text-quantum hover:underline">Patterns that keep repeating</a></li>
          {entries.map((e) => (
            <li key={e.slug}><a href={`#${e.slug}`} className="text-quantum hover:underline">{e.title} ({e.year})</a></li>
          ))}
          <li><a href="#faq" className="text-quantum hover:underline">Frequently asked questions</a></li>
          <li><a href="#references" className="text-quantum hover:underline">References</a></li>
        </ul>
      </nav>

      <div className="max-w-3xl">
        <GuideSections sections={popGuide} />
      </div>

      <section id="patterns" className="mt-4 mb-14 scroll-mt-24">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-4">Patterns that keep repeating</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {patterns.map((p) => (
            <div key={p.h} className="rounded-xl border border-line bg-surface p-4">
              <h3 className="text-sm font-semibold text-ink mb-1">{p.h}</h3>
              <p className="text-sm text-ink-muted leading-relaxed">{p.p}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="space-y-12 max-w-3xl">
        {entries.map((e) => (
          <article key={e.slug} id={e.slug} className="scroll-mt-24 border-t border-line pt-10">
            <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-wide text-ink-soft">{e.kind} · {e.year}</span>
                <h2 className="font-serif text-2xl font-semibold text-ink mt-0.5">{e.title}</h2>
              </div>
              <span className={`font-mono text-[10px] uppercase tracking-wide rounded-full px-2.5 py-1 shrink-0 ${toneColor[e.tone]} bg-paper border border-line`}>{e.verdict}</span>
            </div>
            <p className="text-sm text-ink-muted leading-relaxed mb-5">{e.premise}</p>

            <h3 className="text-sm font-semibold text-ink mb-2">What the story says</h3>
            <ul className="list-disc pl-5 space-y-1 text-sm text-ink-muted mb-5">{e.says.map((x) => <li key={x}>{x}</li>)}</ul>

            <h3 className="text-sm font-semibold text-quantum mb-2">What is real</h3>
            <ul className="list-disc pl-5 space-y-1 text-sm text-ink-muted mb-5">{e.real.map((x) => <li key={x}>{x}</li>)}</ul>

            <h3 className="text-sm font-semibold text-collapse mb-2">What is invented</h3>
            <ul className="list-disc pl-5 space-y-1 text-sm text-ink-muted mb-5">{e.fiction.map((x) => <li key={x}>{x}</li>)}</ul>

            <p className="rounded-xl bg-quantum-50 border border-quantum-100 p-4 text-sm text-ink leading-relaxed mb-5"><span className="font-semibold">Takeaway: </span>{e.takeaway}</p>

            {e.faq.length > 0 && (
              <div className="space-y-3 mb-5">
                {e.faq.map((f) => (
                  <div key={f.q}><h4 className="text-sm font-semibold text-ink mb-1">{f.q}</h4><p className="text-sm text-ink-muted leading-relaxed">{f.a}</p></div>
                ))}
              </div>
            )}

            <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm mb-4">
              {e.learn.map((l) => (
                <Link key={l.href} href={l.href} className="text-quantum hover:underline">→ {l.label}</Link>
              ))}
            </div>

            <h3 className="font-mono text-[10px] uppercase tracking-widest text-ink-soft mb-2">Sources for this entry</h3>
            <ul className="space-y-1 text-xs text-ink-muted">
              {e.sources.map((s) => (
                <li key={s.url}><a href={s.url} className="text-quantum hover:underline" rel="noopener noreferrer" target="_blank">{s.label}</a> <span className="text-ink-soft">{s.note}</span></li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <section id="faq" className="mt-14 scroll-mt-24 max-w-3xl">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-4">Frequently asked questions</h2>
        <div className="space-y-4">
          {faq.map((f) => (
            <div key={f.q}><h3 className="text-sm font-semibold text-ink mb-1">{f.q}</h3><p className="text-sm text-ink-muted leading-relaxed">{f.a}</p></div>
          ))}
        </div>
      </section>

      <div className="max-w-3xl">
        <ReferenceList refs={refs} />
      </div>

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
