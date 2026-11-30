import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How to Read Quantum Computing News Without Falling for Hype | QuantumAtlas",
  description:
    "A practical guide to judging quantum computing headlines: qubit counts, quantum advantage claims, preprints versus peer review, funding news and press releases.",
};

const faq = [
  { q: "Is a bigger qubit count always better?", a: "No. Error rates, connectivity and how long qubits stay coherent usually matter more than the raw number of qubits." },
  { q: "Is an arXiv preprint reliable?", a: "A preprint is a paper shared before peer review. It can be excellent, but it has not yet been checked by independent reviewers, so treat it as a claim to verify." },
  { q: "What does quantum advantage mean?", a: "It means a quantum computer did a defined task faster or better than the best known classical method. Always ask which task and which classical baseline was used." },
];

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <article className="max-w-content mx-auto px-6 py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <p className="font-mono text-xs uppercase tracking-widest text-quantum mb-2">News guide</p>
      <h1 className="font-serif text-4xl font-semibold text-ink mb-3">How to Read Quantum Computing News Without Falling for Hype</h1>
      <p className="text-lg text-ink-muted max-w-2xl mb-10">
        Quantum headlines move fast and often overpromise. This guide gives you a short checklist for deciding what a story really tells you.
      </p>

      <div className="prose-quantum max-w-2xl">
        <h2>Why quantum news is hard to read</h2>
        <p>
          Quantum computing sits between physics, computer science and business. A single announcement can mix a laboratory result, a product
          plan and a funding pitch in one paragraph. Headlines are written to attract clicks, and press releases are written to attract
          investors, so the most dramatic version of a result is usually the one that travels furthest. Reading well means separating three
          things: what was measured, what was claimed, and what is only hoped for.
        </p>

        <h2>Step 1: Find the original source</h2>
        <p>
          Most news articles summarise a paper, a company blog post or a press release. Look for the link to that original. If there is none,
          be cautious. A paper has authors, methods and data. A press release has a communications team. Neither is wrong, but they answer
          different questions, and the paper is where limitations are stated honestly. Our <Link href="/research">Research Explained</Link> section
          shows how we turn papers into plain language.
        </p>

        <h2>Step 2: Check whether it is a preprint</h2>
        <p>
          Many quantum results first appear on arXiv, a public archive where researchers post papers before review. Preprints are valuable
          because they make science fast and open. They are also unchecked. When a headline says researchers have achieved something, see
          whether the work has since been published in a peer-reviewed journal, and whether other groups have reproduced it. Reproduction is
          the strongest signal in experimental science.
        </p>

        <h2>Step 3: Read qubit numbers carefully</h2>
        <p>
          A qubit count alone says little. Ask what kind of qubits they are. Physical qubits are the noisy hardware units. Logical qubits are
          error-corrected units built from many physical ones, and they are what useful algorithms need. A machine with fewer, better qubits
          can outperform one with many poor ones. Look for two-qubit gate fidelity, coherence time, readout error and how the qubits are
          connected. See <Link href="/news/topic/hardware">hardware news</Link> and <Link href="/news/topic/error-correction">error correction news</Link> for
          what to watch in each area.
        </p>

        <h2>Step 4: Treat quantum advantage claims as questions</h2>
        <p>
          Quantum advantage means a quantum device beat classical methods on a defined task. The important words are defined task and
          classical methods. Some demonstrations use problems chosen because they suit quantum hardware and have little practical use. Later,
          improved classical algorithms sometimes close the gap. A careful reader asks which task was solved, which classical baseline was
          used, how much effort went into that baseline, and whether the task matters outside the experiment.
        </p>

        <h2>Step 5: Separate funding news from technical progress</h2>
        <p>
          A large funding round shows investor confidence, not a working machine. Likewise, a listing, merger or partnership says something
          about business plans. These stories matter, especially if you are thinking about careers or investment, but they are not evidence
          that a technical milestone was reached. Compare them with the company profile on our <Link href="/companies">companies pages</Link> and
          read <Link href="/news/topic/industry">industry news</Link> with that distinction in mind.
        </p>

        <h2>Step 6: Understand security headlines</h2>
        <p>
          Stories about quantum computers breaking encryption are often misread. Today&apos;s machines are far too small to break the encryption
          used on the internet. The real action is the move to post-quantum cryptography, standards designed to resist future attacks. When you
          read a security story, ask whether it is about an actual break, a resource estimate for a future machine, or a migration plan.
          Our <Link href="/news/topic/security">security news</Link> page gives context for these terms.
        </p>

        <h2>Step 7: Watch the language</h2>
        <ul>
          <li>Words like breakthrough, revolutionary and unprecedented are signals to slow down, not speed up.</li>
          <li>Phrases like could, may in the future and potentially describe hopes, not results.</li>
          <li>Comparisons such as millions of years faster usually describe one narrow benchmark.</li>
          <li>Be alert when numbers appear without units, error bars or a comparison point.</li>
        </ul>

        <h2>A quick checklist</h2>
        <ul>
          <li>Did I find the original paper or announcement?</li>
          <li>Is it peer reviewed, or a preprint?</li>
          <li>Are the qubits physical or logical, and what are the error rates?</li>
          <li>What exactly was compared, and against what?</li>
          <li>Is this a technical result, a business announcement, or a prediction?</li>
          <li>Have independent groups confirmed it?</li>
        </ul>

        <h2>How QuantumAtlas helps</h2>
        <p>
          Our <Link href="/news">news page</Link> collects headlines automatically from several outlets and research feeds, groups stories
          covered by multiple sources, and links each topic to a background guide. We show only headlines and short excerpts and always link
          to the publisher. You can also follow news by <Link href="/news/country/india">country</Link> and see matching
          <Link href="/jobs"> jobs</Link> and <Link href="/tracks"> learning tracks</Link>. For definitions of unfamiliar terms, use
          the <Link href="/glossary">glossary</Link>.
        </p>

        <h2>Frequently asked questions</h2>
        {faq.map((f) => (
          <div key={f.q}>
            <h3>{f.q}</h3>
            <p>{f.a}</p>
          </div>
        ))}
      </div>
    </article>
  );
}
