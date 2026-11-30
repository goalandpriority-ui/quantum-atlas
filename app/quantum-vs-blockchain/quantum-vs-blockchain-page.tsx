import Link from "next/link";
import CryptoThreatChecker from "@/components/CryptoThreatChecker";

export const metadata = {
  title: "Quantum Computing vs Blockchain: Risks, Myths and Migration | QuantumAtlas",
  description:
    "A deep, plain-language guide to how quantum computers could affect Bitcoin, Ethereum and other blockchains: signatures vs mining, exposed public keys, post-quantum signatures, migration challenges, myths and a timeline.",
};

export const revalidate = 86400;

const REVIEW = "November 2026";

const toc = [
  ["relies", "What blockchains rely on"],
  ["signatures", "The signature threat"],
  ["mining", "Mining and hashing"],
  ["exposure", "Which coins are exposed"],
  ["estimates", "How big a machine is needed"],
  ["solutions", "Post-quantum solutions"],
  ["tradeoffs", "Size and cost trade-offs"],
  ["migration", "Why migration is hard"],
  ["projects", "What projects are doing"],
  ["claims", "Quantum-resistant claims"],
  ["myths", "Myths"],
  ["checklist", "What you can do"],
  ["timeline", "Timeline"],
  ["faq", "FAQ"],
  ["sources", "Sources"],
] as const;

const compareRows = [
  { a: "Digital signatures (ECDSA, EdDSA)", b: "Prove ownership and authorise transactions", q: "Broken by Shor’s algorithm on a large fault-tolerant machine", risk: "High (long term)" },
  { a: "Hash functions (SHA-256, Keccak)", b: "Link blocks, proof-of-work, addresses", q: "Grover gives at most a quadratic speedup; larger outputs restore margin", risk: "Low" },
  { a: "Proof-of-work mining", b: "Competitive search for a valid hash", q: "Grover speedup is real in theory but hard to exploit; difficulty would adjust", risk: "Low" },
  { a: "Proof-of-stake validator keys", b: "Sign attestations and blocks", q: "Same signature exposure as above", risk: "High (long term)" },
  { a: "Address hashing", b: "Hides the public key until first spend", q: "Protects unspent coins to a degree; no protection once the key is revealed", risk: "Medium" },
  { a: "Zero-knowledge proof systems", b: "Privacy and scaling", q: "Varies by construction; some pairing-based schemes rely on elliptic curves", risk: "Varies" },
  { a: "Smart contract logic", b: "Programs executed by the network", q: "Not directly affected", risk: "None directly" },
];

const exposureRows = [
  { type: "Early pay-to-public-key outputs", exposed: "Public key sits on the chain from the start", note: "Includes some very early coins; the size of this group is estimated and debated." },
  { type: "Reused addresses", exposed: "Public key revealed once funds have been spent from the address", note: "Remaining funds at a reused address are exposed." },
  { type: "Hashed-key addresses, unspent and never reused", exposed: "Only a hash of the key is visible", note: "Better protected until the owner spends, when the key becomes visible in the transaction." },
  { type: "Taproot outputs", exposed: "A tweaked public key is on chain", note: "A design trade-off made before quantum threats were a priority; discussed in migration proposals." },
  { type: "Ethereum externally owned accounts", exposed: "Public key can be recovered from any transaction signature the account has sent", note: "Accounts that have only received funds and never sent are less exposed." },
];

const sigRows = [
  { s: "ECDSA (secp256k1)", pk: "33 bytes", sig: "about 64–72 bytes", base: "Elliptic curve", pq: "No" },
  { s: "ML-DSA-44 (Dilithium)", pk: "about 1,300 bytes", sig: "about 2,400 bytes", base: "Lattices", pq: "Yes (NIST FIPS 204)" },
  { s: "Falcon-512", pk: "about 900 bytes", sig: "about 650 bytes", base: "Lattices", pq: "Yes (NIST standard in progress)" },
  { s: "SLH-DSA (SPHINCS+), small variant", pk: "32 bytes", sig: "about 8,000 bytes", base: "Hash functions", pq: "Yes (NIST FIPS 205)" },
];

const myths = [
  ["Quantum computers will let someone mine all the remaining Bitcoin.", "Mining is a hash search where Grover’s speedup is small and hard to use. Mining difficulty also adjusts to total hash power, so any advantage would raise difficulty for everyone."],
  ["Bitcoin will be hacked next year by a quantum computer.", "No existing machine is anywhere near the size and quality needed. Published estimates call for machines far larger than anything built so far."],
  ["Quantum computers can break blockchain hashing.", "Hash functions are far less exposed than signatures. A larger output length is the standard answer to Grover’s algorithm."],
  ["Quantum computers can predict crypto prices.", "Price movements depend on human behaviour and information, not on a computation a quantum algorithm can shortcut."],
  ["A quantum-resistant coin uses quantum technology.", "It usually uses ordinary software with new signature mathematics. The word quantum refers to the attacker."],
  ["All blockchains are equally exposed.", "It depends on the signature scheme, address design and how often keys are revealed. Designs differ."],
  ["Nothing needs to be done until a quantum computer exists.", "Migration across a decentralised network takes years, so planning before the threat arrives is reasonable."],
  ["Quantum key distribution will secure Bitcoin.", "QKD needs special hardware and links and does not replace digital signatures on a public network. Post-quantum signatures are the practical route."],
];

const faq = [
  { q: "Can a quantum computer steal my Bitcoin?", a: "In principle, a large fault-tolerant quantum computer running Shor’s algorithm could derive a private key from an exposed public key. No machine today is close. Coins at addresses whose public key has never been revealed are better protected." },
  { q: "When will quantum computers break Bitcoin?", a: "Nobody knows. It requires machines with very many high-quality physical qubits or a large number of logical qubits. Estimates for when that might happen range widely, and published resource estimates have fallen over time, so planning ahead is sensible." },
  { q: "Is Ethereum quantum safe?", a: "Not today. Its account signatures use elliptic curves like Bitcoin. Researchers and developers have discussed post-quantum migration options, but they are not yet deployed on the main network." },
  { q: "Does quantum computing threaten proof of work?", a: "Only mildly. Grover’s algorithm gives a quadratic speedup against hash searches, which is difficult to realise in practice and is offset by difficulty adjustment." },
  { q: "What is a quantum-resistant blockchain?", a: "A blockchain that uses signature schemes believed to resist both classical and quantum attacks, such as hash-based or lattice-based signatures, rather than elliptic curves." },
  { q: "What are the NIST post-quantum standards?", a: "In August 2024, NIST published its first post-quantum standards: ML-KEM for key exchange (FIPS 203), ML-DSA for signatures (FIPS 204), and SLH-DSA for hash-based signatures (FIPS 205). More are being standardised." },
  { q: "Why not switch to post-quantum signatures now?", a: "They are much larger than current signatures, which raises costs and reduces throughput, and a decentralised network must agree on the change, update wallets and move funds. These are slow, contentious steps." },
  { q: "What about coins whose owners lost their keys?", a: "If their public keys are exposed, a future attacker could move them. Whether a network should freeze or restrict such coins is a contested governance question with strong arguments on several sides." },
  { q: "Can I protect myself as an individual?", a: "Avoid reusing addresses, keep funds at addresses whose public key has not been revealed, follow your wallet and network’s upgrade guidance, and be ready to move funds if a post-quantum option is introduced." },
  { q: "Is this financial advice?", a: "No. This guide is educational, and nothing here is investment advice." },
];

const sources = [
  { t: "Aggarwal, Brennen, Lee, Santha, Tomamichel (2018). Quantum attacks on Bitcoin, and how to protect against them. Ledger 3.", u: "https://arxiv.org/abs/1710.10377" },
  { t: "Webber et al. (2022). The impact of hardware specifications on reaching quantum advantage in the fault tolerant regime. AVS Quantum Science 4.", u: "https://arxiv.org/abs/2108.12371" },
  { t: "Litinski, D. (2023). How to compute a 256-bit elliptic curve private key with only 50 million Toffoli gates.", u: "https://arxiv.org/abs/2306.08585" },
  { t: "Gidney, C. (2025). How to factor 2048 bit RSA integers with less than a million noisy qubits.", u: "https://arxiv.org/abs/2505.15917" },
  { t: "Shor, P. W. (1997). Polynomial-time algorithms for prime factorization and discrete logarithms on a quantum computer. SIAM Journal on Computing 26.", u: "https://arxiv.org/abs/quant-ph/9508027" },
  { t: "Grover, L. K. (1996). A fast quantum mechanical algorithm for database search.", u: "https://arxiv.org/abs/quant-ph/9605043" },
  { t: "NIST (2024). FIPS 203, FIPS 204 and FIPS 205: first post-quantum cryptography standards.", u: "https://csrc.nist.gov/projects/post-quantum-cryptography" },
  { t: "Bitcoin Improvement Proposals repository (search for quantum-resistant output proposals).", u: "https://github.com/bitcoin/bips" },
];

export default function QuantumVsBlockchainPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
      { "@type": "Article", headline: "Quantum Computing vs Blockchain: Risks, Myths and Migration", author: { "@type": "Organization", name: "QuantumAtlas" }, dateModified: "2026-11-30" },
    ],
  };

  return (
    <article className="max-w-content mx-auto px-6 py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <p className="font-mono text-xs uppercase tracking-widest text-quantum mb-2">Comparison guide</p>
      <h1 className="font-serif text-4xl md:text-5xl font-semibold text-ink mb-5 max-w-3xl">Quantum Computing vs Blockchain: Risks, Myths and Migration</h1>
      <p className="text-lg text-ink-muted leading-relaxed max-w-2xl mb-3">
        Quantum computing and blockchain are not alternatives. They are two separate technologies with one important
        meeting point: a large quantum computer could break the digital signatures that protect most cryptocurrencies. This
        guide explains exactly which parts are at risk, which are not, what the numbers say, and what is being done about it.
      </p>
      <p className="text-sm text-ink-soft max-w-2xl mb-10">About a 22 minute read. Last reviewed {REVIEW}. Educational only; this is not financial advice.</p>

      <nav aria-label="Contents" className="rounded-xl border border-line bg-paper p-5 max-w-2xl mb-12">
        <p className="font-mono text-[11px] uppercase tracking-widest text-ink-soft mb-3">In this guide</p>
        <ol className="grid sm:grid-cols-2 gap-x-6 gap-y-1.5 text-sm list-decimal list-inside">
          {toc.map(([id, label]) => (<li key={id}><a href={`#${id}`} className="text-quantum hover:underline">{label}</a></li>))}
        </ol>
      </nav>

      <div className="prose-quantum max-w-2xl">
        <blockquote>
          <strong>The short version.</strong> The real quantum risk to blockchains is to <em>signatures</em>, not to mining.
          Shor’s algorithm could let a large fault-tolerant quantum computer derive a private key from a public key. No
          such machine exists today, but blockchains are slow to change, so migration planning is reasonable now. The fix
          is ordinary software using post-quantum signatures, which have trade-offs in size and cost.
        </blockquote>

        <h2 id="relies">What blockchains rely on</h2>
        <p>
          A blockchain is a shared ledger kept consistent by cryptography and incentives. Two kinds of cryptographic tools do
          most of the work, and quantum computers affect them very differently.
        </p>
        <ul>
          <li><strong>Hash functions</strong> such as SHA-256 turn data into a short fingerprint. They link blocks together, drive proof-of-work mining, and are used to derive addresses from public keys.</li>
          <li><strong>Digital signatures</strong> such as ECDSA prove that the owner of a private key authorised a transaction. Anyone can check a signature using the public key, but producing one requires the private key.</li>
        </ul>
        <p>
          A quick recap of the quantum side: <Link href="/algorithms/shors-algorithm">Shor’s algorithm</Link> solves the maths problems behind elliptic
          curve and RSA cryptography efficiently, and <Link href="/algorithms/grovers-algorithm">Grover’s algorithm</Link> speeds up brute-force
          search quadratically. These two results give very different outcomes. Learn more in{" "}
          <Link href="/quantum-vs-classical">quantum vs classical computing</Link>.
        </p>
      </div>

      <CryptoThreatChecker />

      <div className="prose-quantum max-w-2xl">
        <h2 id="signatures">The signature threat</h2>
        <p>
          Your wallet’s private key is a large number. Your public key is derived from it using elliptic curve mathematics
          that is easy to compute in one direction and, for classical computers, infeasible to reverse. Shor’s algorithm
          (adapted to elliptic curves) removes that one-way property: given a public key, a sufficiently large and reliable
          quantum computer could compute the private key. Anyone with the private key can sign transactions that move the funds.
        </p>
        <p>
          The key phrase is <strong>given the public key</strong>. The attack needs the public key to be known. This is why
          address design matters so much.
        </p>

        <h2 id="mining">Mining and hashing: much less affected</h2>
        <p>
          Proof-of-work mining is a race to find a number that makes a block’s hash start with enough zeros. Grover’s
          algorithm can in theory search faster, with a quadratic speedup. In practice several things limit this.
        </p>
        <ul>
          <li><strong>Serial nature.</strong> Grover’s algorithm needs a long sequence of steps that cannot be split across machines efficiently, so its advantage over huge parallel arrays of specialised mining chips (ASICs) is small.</li>
          <li><strong>Slow operations.</strong> Quantum gates, especially error-corrected ones, are far slower than classical hash circuits.</li>
          <li><strong>Difficulty adjustment.</strong> If someone mined faster, the network would raise difficulty so blocks still arrive at the target rate.</li>
          <li><strong>Simple mitigation.</strong> Longer hash outputs restore the security margin.</li>
        </ul>
        <p>
          A 2018 study by Aggarwal and colleagues examined Bitcoin in detail and concluded that quantum miners would face
          serious practical obstacles, while signatures were the real concern. This matches the general view in the field.
        </p>

        <h2 id="table">Summary by component</h2>
      </div>

      <div className="overflow-x-auto my-8 max-w-4xl">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-quantum-50">
              <th className="text-left p-3 border border-line font-semibold text-ink">Component</th>
              <th className="text-left p-3 border border-line font-semibold text-ink">Role</th>
              <th className="text-left p-3 border border-line font-semibold text-ink">Quantum effect</th>
              <th className="text-left p-3 border border-line font-semibold text-ink">Long-term risk</th>
            </tr>
          </thead>
          <tbody>
            {compareRows.map((r, i) => (
              <tr key={r.a} className={i % 2 === 0 ? "bg-surface" : "bg-paper"}>
                <td className="p-3 border border-line font-semibold text-ink">{r.a}</td>
                <td className="p-3 border border-line text-ink-muted">{r.b}</td>
                <td className="p-3 border border-line text-ink-muted">{r.q}</td>
                <td className="p-3 border border-line text-ink-muted">{r.risk}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="prose-quantum max-w-2xl">
        <h2 id="exposure">Which coins are actually exposed?</h2>
        <p>
          Exposure depends on whether the public key is visible. Because most Bitcoin addresses are hashes of public keys,
          a coin sitting at a fresh, never-spent address shows only the hash. The public key appears when the owner spends,
          and from that point it is public.
        </p>
      </div>

      <div className="overflow-x-auto my-8 max-w-4xl">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-quantum-50">
              <th className="text-left p-3 border border-line font-semibold text-ink">Type</th>
              <th className="text-left p-3 border border-line font-semibold text-ink">What is visible</th>
              <th className="text-left p-3 border border-line font-semibold text-ink">Notes</th>
            </tr>
          </thead>
          <tbody>
            {exposureRows.map((r, i) => (
              <tr key={r.type} className={i % 2 === 0 ? "bg-surface" : "bg-paper"}>
                <td className="p-3 border border-line font-semibold text-ink">{r.type}</td>
                <td className="p-3 border border-line text-ink-muted">{r.exposed}</td>
                <td className="p-3 border border-line text-ink-muted">{r.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="prose-quantum max-w-2xl">
        <h3>Two attack styles</h3>
        <ul>
          <li><strong>Long-range attack:</strong> target a public key that has been visible for a long time, and take as long as needed to compute the private key. This applies to already-exposed keys.</li>
          <li><strong>Short-range attack:</strong> when you broadcast a transaction from a hashed address, your public key becomes visible while the transaction waits to be confirmed. An attacker would need to compute the private key within that window and race to replace your transaction. This needs a much faster quantum computer.</li>
        </ul>
        <p>
          The first of these links to the idea of <Link href="/dictionary/harvest-now-decrypt-later">harvest now, decrypt later</Link>. For encrypted
          secrets that is a serious concern. For blockchains the data is already public, so the question is simply whether keys
          that are exposed today could be attacked later.
        </p>

        <h2 id="estimates">How big a machine is needed?</h2>
        <p>
          Estimates depend on the algorithm, error-correction method and hardware quality, and they keep improving. Two
          rules of thumb help.
        </p>
        <ul>
          <li>Breaking a 256-bit elliptic curve key needs fewer quantum resources than breaking RSA-2048, because the keys are shorter. Work by Litinski in 2023 showed that the number of fundamental gate operations required could be reduced substantially.</li>
          <li>A 2022 study by Webber and colleagues estimated physical qubit counts in the millions for an attack taking a day, and far more for an attack fast enough to threaten a transaction in flight, under their hardware assumptions.</li>
        </ul>
        <p>
          For comparison, an analysis by Craig Gidney in 2025 estimated that RSA-2048 could be factored with fewer than a million
          noisy qubits in under a week. Today’s largest devices have thousands of physical qubits, with much higher error rates
          than these studies assume. Resource estimates have trended downward as methods improve, which is one reason experts
          advise not waiting. Treat all such figures as estimates that may change, and check the newest papers.
        </p>

        <h2 id="solutions">Post-quantum solutions</h2>
        <p>
          The answer is to replace elliptic curve signatures with schemes built on problems that quantum computers are not known to
          solve efficiently. In August 2024, NIST published its first{" "}
          <Link href="/dictionary/post-quantum-cryptography">post-quantum cryptography</Link> standards, including ML-DSA (based on lattices, from the
          Dilithium family) and SLH-DSA (hash-based, from SPHINCS+). A lattice-based scheme called Falcon was also selected, and
          its standard was still in progress when this guide was last reviewed.
        </p>
        <h3>Main families</h3>
        <ul>
          <li><strong>Lattice-based:</strong> fast and relatively compact. ML-DSA and Falcon belong here. Security rests on problems about high-dimensional grids.</li>
          <li><strong>Hash-based:</strong> rely only on the security of hash functions, which makes them conservative, but signatures are larger. Some designs are stateful and require careful key management.</li>
          <li><strong>Others:</strong> code-based, multivariate and isogeny-based schemes are under study, with varying levels of confidence and some past breaks.</li>
        </ul>

        <h2 id="tradeoffs">Size and cost trade-offs</h2>
        <p>
          The main obstacle to switching is that post-quantum signatures are bigger. Every transaction carries a signature
          and usually a public key, so bigger signatures mean fewer transactions per block and higher fees, unless the system
          compensates with design changes.
        </p>
      </div>

      <div className="overflow-x-auto my-8 max-w-4xl">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-quantum-50">
              <th className="text-left p-3 border border-line font-semibold text-ink">Scheme</th>
              <th className="text-left p-3 border border-line font-semibold text-ink">Public key</th>
              <th className="text-left p-3 border border-line font-semibold text-ink">Signature</th>
              <th className="text-left p-3 border border-line font-semibold text-ink">Basis</th>
              <th className="text-left p-3 border border-line font-semibold text-ink">Quantum-resistant</th>
            </tr>
          </thead>
          <tbody>
            {sigRows.map((r, i) => (
              <tr key={r.s} className={i % 2 === 0 ? "bg-surface" : "bg-paper"}>
                <td className="p-3 border border-line font-semibold text-ink">{r.s}</td>
                <td className="p-3 border border-line text-ink-muted">{r.pk}</td>
                <td className="p-3 border border-line text-ink-muted">{r.sig}</td>
                <td className="p-3 border border-line text-ink-muted">{r.base}</td>
                <td className="p-3 border border-line text-ink-muted">{r.pq}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="text-xs text-ink-soft mt-2">Sizes are approximate and depend on the parameter set. Check the standards for exact values.</p>
      </div>

      <div className="prose-quantum max-w-2xl">
        <p>
          That is roughly 30 to more than 100 times larger than an ECDSA signature, depending on the scheme. Ideas to reduce
          the burden include signature aggregation, moving some data off-chain, and designs that commit to keys in advance
          so only a compact proof appears on chain. None is free of trade-offs.
        </p>

        <h2 id="migration">Why migration is hard for blockchains</h2>
        <p>
          A company can upgrade its cryptography by decision. A decentralised network cannot.
        </p>
        <ol>
          <li><strong>Consensus.</strong> Changes to the rules need broad agreement among developers, miners or validators, and users. Even small upgrades can take years.</li>
          <li><strong>User action.</strong> Owners of exposed coins must move them to new address types. Many holders are inactive or have lost their keys.</li>
          <li><strong>Abandoned coins.</strong> Coins whose keys are lost and whose public keys are exposed could be taken by a future attacker. Whether to freeze them, let them be, or offer recovery is a contested question involving property rights, supply and security. Reasonable people disagree.</li>
          <li><strong>Throughput.</strong> Larger signatures reduce capacity, so the change affects fees and scaling.</li>
          <li><strong>Hardware and software.</strong> Wallets, exchanges, hardware devices and smart contracts all need updating.</li>
          <li><strong>Cryptographic maturity.</strong> Post-quantum schemes are newer and less battle-tested than elliptic curves, so choosing too early or too late both carry risks.</li>
        </ol>
        <p>
          A broader look at these coordination problems appears in our{" "}
          <Link href="/research/post-quantum-migration-case-study">post-quantum migration case study</Link> and the{" "}
          <Link href="/industries/cybersecurity">cybersecurity industry page</Link>.
        </p>

        <h2 id="projects">What projects are doing</h2>
        <p>
          Approaches differ, and the situation changes quickly, so verify details with each project’s own documentation.
        </p>
        <ul>
          <li><strong>Bitcoin:</strong> developers have discussed proposals for new quantum-resistant output types and possible phase-out plans for vulnerable ones. As of this review, no such change had been activated on the main network. Search the Bitcoin Improvement Proposals repository for the latest.</li>
          <li><strong>Ethereum:</strong> researchers have written about post-quantum migration and emergency recovery options. Account abstraction is often mentioned as a path to flexible signature schemes. Check Ethereum research forums for current status.</li>
          <li><strong>Purpose-built chains:</strong> some projects launched with hash-based or lattice-based signatures, for example the Quantum Resistant Ledger, which uses a hash-based scheme. Others use post-quantum signatures in specific components.</li>
          <li><strong>Standards bodies:</strong> NIST and other agencies have published guidance and migration timelines for governments and industry, which indirectly shapes exchanges and custodians.</li>
        </ul>

        <h2 id="claims">What “quantum-resistant” really means</h2>
        <p>
          The phrase is a marketing term that deserves scrutiny. In most cases it means that a project uses a post-quantum signature
          scheme. That is meaningful, but it does not make a coin immune to every risk, and it does not mean the project uses
          quantum technology. When you see a claim, ask:
        </p>
        <ul>
          <li>Which signature scheme is used, and is it a NIST standard or well-reviewed?</li>
          <li>Does it cover all keys, including validator keys and bridges?</li>
          <li>Has the implementation been audited?</li>
          <li>What are the signature sizes and costs?</li>
          <li>Is it live, or only a roadmap item?</li>
        </ul>
        <p>
          Terms like “quantum blockchain” or “quantum AI crypto” are often used for ordinary products with no quantum component.
          See also <Link href="/quantum-vs-ai">quantum vs AI</Link> for how to spot similar hype.
        </p>

        <h2 id="myths">Myths about quantum computing and blockchain</h2>
        {myths.map(([m, c], i) => (
          <div key={i}>
            <h3>{i + 1}. “{m}”</h3>
            <p>{c}</p>
          </div>
        ))}

        <h2 id="checklist">What you can do</h2>
        <h3>As an individual holder</h3>
        <ul>
          <li>Avoid reusing addresses. Use a fresh address for each receipt where your wallet supports it.</li>
          <li>Understand whether your funds sit at an address whose public key has been revealed.</li>
          <li>Keep software and hardware wallets updated and follow your wallet maker’s guidance.</li>
          <li>Be ready to move funds if a quantum-resistant option is introduced and recommended.</li>
          <li>Ignore urgent messages that claim quantum computers are about to steal your coins. These are common scam hooks.</li>
        </ul>
        <h3>As a developer or business</h3>
        <ul>
          <li>Inventory where signatures and key exchange are used in your systems, including wallets, custody and bridges.</li>
          <li>Design for crypto-agility, meaning the ability to swap algorithms without rebuilding everything.</li>
          <li>Follow NIST and your chain’s research channels, and test post-quantum libraries in non-production environments.</li>
        </ul>
        <p>
          Our <Link href="/dictionary/post-quantum-cryptography">post-quantum cryptography</Link> entry and the <Link href="/learn/quantum-cryptography-lesson">quantum cryptography lesson</Link> give
          the technical background.
        </p>

        <h2 id="timeline">A realistic timeline</h2>
        <p>
          No one can give a reliable date for a cryptographically relevant quantum computer. It helps to think about the
          sequence of events instead.
        </p>
        <ol>
          <li><strong>Now:</strong> standards exist, research proposals are circulating, and no network-wide migration has completed on the largest chains.</li>
          <li><strong>Next several years:</strong> more quantum-resistant output types and account schemes appear, tested on smaller chains and testnets, while quantum hardware demonstrates error correction at larger scale.</li>
          <li><strong>When resource estimates and hardware roadmaps converge:</strong> the pressure to migrate rises sharply. Because decentralised upgrades are slow, starting before this point is the cautious path.</li>
        </ol>
        <p>
          Follow progress on the <Link href="/news">quantum news</Link> page, and see how timelines are discussed in the{" "}
          <Link href="/hype-cycle">hype cycle</Link>.
        </p>

        <h2 id="faq">Frequently asked questions</h2>
        {faq.map((f) => (
          <div key={f.q}>
            <h3>{f.q}</h3>
            <p>{f.a}</p>
          </div>
        ))}

        <h2 id="sources">Sources and further reading</h2>
        <p>
          Resource estimates, standards and project plans change quickly. Verify specific figures and project status against current primary sources before acting on them.
        </p>
        <ul>
          {sources.map((s) => (<li key={s.t}>{s.u ? <a href={s.u} target="_blank" rel="noopener noreferrer">{s.t}</a> : s.t}</li>))}
        </ul>
        <blockquote>
          This guide is educational and was last reviewed in {REVIEW}. It is not financial, investment or security advice. If you
          spot an error, tell us through the <Link href="/contact">contact page</Link>.
        </blockquote>
      </div>

      <div className="mt-12 rounded-2xl bg-quantum-50 border border-quantum-100 p-8 max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-widest text-quantum mb-2">Related comparisons</p>
        <div className="flex flex-col gap-2 text-sm">
          <Link href="/quantum-vs-classical" className="text-quantum hover:underline">→ Quantum vs classical computing</Link>
          <Link href="/quantum-vs-supercomputers" className="text-quantum hover:underline">→ Quantum vs supercomputers</Link>
          <Link href="/quantum-vs-ai" className="text-quantum hover:underline">→ Quantum vs AI</Link>
          <Link href="/industries/cybersecurity" className="text-quantum hover:underline">→ Quantum for cybersecurity</Link>
        </div>
      </div>
    </article>
  );
}
