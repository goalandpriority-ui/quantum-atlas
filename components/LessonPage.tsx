import Link from "next/link";
import type { Lesson, LessonBlock } from "@/lib/content/lessonTypes";
import { LessonDiagram } from "@/components/lesson/LessonDiagrams";
import { termsForLesson } from "@/lib/content/glossaryLinks";
import LessonCircuit from "@/components/LessonCircuit";

function wordCount(l: Lesson): number {
  const parts: string[] = [...l.intro, ...l.youWillLearn];
  for (const s of l.sections) {
    parts.push(s.heading);
    for (const b of s.blocks) {
      if (b.t === "p" || b.t === "h3") parts.push(b.text);
      else if (b.t === "ul" || b.t === "ol") parts.push(...b.items);
      else if (b.t === "math") parts.push(...b.lines);
      else if (b.t === "example") parts.push(b.title, ...b.steps);
      else if (b.t === "callout") parts.push(b.title, b.text);
      else if (b.t === "table") parts.push(...b.head, ...b.rows.flat());
      else if (b.t === "check") parts.push(...b.items.flatMap((i) => [i.q, i.a]));
      else if (b.t === "circuit") parts.push(b.title, b.predict, b.explain);
    }
  }
  return parts.join(" ").split(/\s+/).filter(Boolean).length;
}

function Block({ b }: { b: LessonBlock }) {
  switch (b.t) {
    case "p":
      return <p>{b.text}</p>;
    case "h3":
      return <h3>{b.text}</h3>;
    case "ul":
      return (
        <ul>
          {b.items.map((x, i) => (
            <li key={i}>{x}</li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol>
          {b.items.map((x, i) => (
            <li key={i}>{x}</li>
          ))}
        </ol>
      );
    case "math":
      return (
        <figure className="my-6">
          <pre className="overflow-x-auto rounded-lg border border-line bg-quantum-50 px-4 py-3 font-mono text-[0.92rem] leading-7 text-ink">{b.lines.join("\n")}</pre>
          {b.caption ? <figcaption className="mt-2 text-sm text-ink-muted">{b.caption}</figcaption> : null}
        </figure>
      );
    case "example":
      return (
        <div className="my-6 rounded-xl border border-line bg-surface p-5">
          <p className="font-mono text-xs uppercase tracking-widest text-quantum mb-2">Worked example</p>
          <h3 className="!mt-0">{b.title}</h3>
          <ol>
            {b.steps.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ol>
        </div>
      );
    case "callout":
      return (
        <div className="my-6 rounded-xl border border-collapse bg-collapse-50 p-5">
          <p className="font-semibold text-ink mb-1">{b.title}</p>
          <p className="!mb-0">{b.text}</p>
        </div>
      );
    case "diagram":
      return <LessonDiagram id={b.id} caption={b.caption} />;
    case "table":
      return (
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr>
                {b.head.map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.rows.map((r, i) => (
                <tr key={i}>
                  {r.map((c, j) => (
                    <td key={j}>{c}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          {b.caption ? <p className="text-sm text-ink-muted">{b.caption}</p> : null}
        </div>
      );
    case "circuit":
      return <LessonCircuit b={b} />;
    case "check":
      return (
        <div className="my-6 space-y-2">
          <p className="font-mono text-xs uppercase tracking-widest text-quantum">Check yourself</p>
          {b.items.map((it, i) => (
            <details key={i} className="rounded-lg border border-line bg-surface px-4 py-3">
              <summary className="cursor-pointer font-medium text-ink">{it.q}</summary>
              <p className="mt-2 !mb-0">{it.a}</p>
            </details>
          ))}
        </div>
      );
    default:
      return null;
  }
}

export default function LessonPage({ lesson }: { lesson: Lesson }) {
  const words = wordCount(lesson);
  const glossaryTerms = termsForLesson(lesson.slug);
  const minutes = Math.max(1, Math.round(words / 220));
  return (
    <article className="max-w-content mx-auto px-6 py-14">
      <p className="font-mono text-xs uppercase tracking-widest text-quantum mb-2">
        Level {lesson.level} · {lesson.levelTitle}
      </p>
      <h1 className="font-serif text-4xl md:text-5xl font-semibold text-ink mb-3">{lesson.title}</h1>
      <p className="font-mono text-xs text-ink-soft mb-8">
        About {words.toLocaleString("en-US")} words · roughly {minutes} minute read · sources checked {lesson.checkedOn}
      </p>

      <div className="prose-quantum max-w-2xl">
        {lesson.intro.map((p, i) => (
          <p key={i}>{p}</p>
        ))}

        <div className="my-6 rounded-xl border border-line bg-quantum-50 p-5">
          <p className="font-mono text-xs uppercase tracking-widest text-quantum mb-2">What you will learn</p>
          <ul className="!mb-0">
            {lesson.youWillLearn.map((x, i) => (
              <li key={i}>{x}</li>
            ))}
          </ul>
        </div>

        {lesson.prerequisites.length > 0 ? (
          <p className="text-sm text-ink-muted">
            Helpful first:{" "}
            {lesson.prerequisites.map((p, i) => (
              <span key={p.slug}>
                {i > 0 ? ", " : ""}
                <Link href={`/learn/${p.slug}`} className="text-quantum hover:underline">{p.title}</Link>
              </span>
            ))}
            .
          </p>
        ) : null}

        <nav aria-label="On this page" className="my-6 rounded-xl border border-line p-5">
          <p className="font-mono text-xs uppercase tracking-widest text-quantum mb-2">On this page</p>
          <ol className="!mb-0 text-sm">
            {lesson.sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="text-quantum hover:underline">{s.heading}</a>
              </li>
            ))}
            <li>
              <a href="#references" className="text-quantum hover:underline">References and further reading</a>
            </li>
          </ol>
        </nav>

        {lesson.sections.map((s) => (
          <section key={s.id} id={s.id}>
            <h2>{s.heading}</h2>
            {s.blocks.map((b, i) => (
              <Block key={i} b={b} />
            ))}
          </section>
        ))}

        <section id="references">
          <h2>References and further reading</h2>
          <p className="text-sm text-ink-muted">
            {lesson.refsNote ??
              "Sources opened and checked on " + lesson.checkedOn + ". The explanations on this page are written for this site; the references are where to go for the full derivations and for the original statements."}
          </p>
          <ol>
            {lesson.refs.map((r) => (
              <li key={r.url}>
                <a href={r.url} target="_blank" rel="noopener noreferrer" className="text-quantum hover:underline">{r.title}</a>{" "}
                <span className="text-ink-soft">({r.publisher})</span>
                {r.note ? <span className="text-ink-soft"> {r.note}</span> : null}
              </li>
            ))}
          </ol>
        </section>
      </div>

      {glossaryTerms.length > 0 ? (
        <div className="mt-12 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-quantum mb-3">Key terms in the dictionary</p>
          <div className="flex flex-wrap gap-2 text-sm">
            {glossaryTerms.map((t) => (
              <Link
                key={t.slug}
                href={`/dictionary/${t.slug}`}
                className="rounded-full border border-quantum-100 bg-quantum-50 px-3 py-1 text-quantum hover:underline"
              >
                {t.term}
              </Link>
            ))}
          </div>
        </div>
      ) : null}

      {lesson.next.length > 0 ? (
        <div className="mt-12 rounded-2xl bg-quantum-50 border border-quantum-100 p-8 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-quantum mb-2">Continue learning</p>
          <div className="flex flex-col gap-2 text-sm">
            {lesson.next.map((n) => (
              <Link key={n.slug} href={`/learn/${n.slug}`} className="text-quantum hover:underline">→ {n.title}</Link>
            ))}
            <Link href="/learn" className="text-quantum hover:underline">→ All levels</Link>
          </div>
        </div>
      ) : null}
    </article>
  );
}
