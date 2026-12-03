import type { Lesson } from "../lessonTypes";
import { p, h3, ul, ol, math, example, callout, diagram, table, check } from "../lessonBuild";

export const bitcoinQuantumLesson: Lesson = {
  slug: "will-quantum-computers-break-bitcoin",
  level: 7,
  levelTitle: "Capstone Topics",
  title: "Will Quantum Computers Break Bitcoin? Mining, Signatures, Exposed Coins and the Proposed Fixes",
  seoTitle: "Will Quantum Computers Break Bitcoin? Shor, Grover, ECDSA, Exposed Public Keys, Qubit Estimates and BIP-360 Explained",
  description:
    "A sourced, calm lesson on quantum computing and Bitcoin: why mining is far less exposed than signatures, how a public key becomes visible, published qubit estimates from several papers, the race between an attacker and block confirmation, which coins are at risk, and what the BIP-360 proposal does and does not change.",
  intro: [
    "Few questions about quantum computing are asked as often as this one: will a quantum computer break Bitcoin? The headlines tend to give one of two answers, either that Bitcoin is doomed or that the whole thing is a myth. Both are poor summaries. The accurate answer is a set of specific statements, and most of them depend on which part of Bitcoin you mean, because Bitcoin uses cryptography for several different jobs and a quantum computer affects each job differently.",
    "In this lesson we separate the parts. We look at mining, which depends on hashing and is only weakly affected. We look at digital signatures, which depend on elliptic curves and are the real point of exposure. We look at published estimates of how large a quantum computer would have to be, using the papers' own stated assumptions. We work out the timing race between an attacker and a block confirmation with actual numbers. We cover the uncomfortable question of old coins whose owners may never move them. And we describe the main proposed upgrade, BIP-360, including what it does not do.",
    "This is an educational lesson, not investment advice. It makes no price predictions and does not say when, or whether, a particular event will happen. Where a number comes from a paper I opened, I say so; where it is my own arithmetic, I say that too.",
  ],
  youWillLearn: [
    "Which parts of Bitcoin depend on hashing and which on elliptic-curve signatures",
    "Why a quantum computer is a minor threat to mining but a serious one to signatures",
    "How and when a Bitcoin public key becomes visible, and why address reuse matters",
    "What published papers estimate about the number of qubits and the time an attack would need",
    "How to compare an attack time against the ten-minute block interval",
    "What BIP-360 proposes, and which problems it leaves open",
  ],
  prerequisites: [
    { slug: "post-quantum-cryptography-nist-standards", title: "Post-Quantum Cryptography" },
    { slug: "shors-algorithm", title: "Shor's Algorithm" },
    { slug: "grovers-algorithm", title: "Grover's Algorithm" },
  ],
  next: [
    { slug: "quantum-computing-stocks-explained", title: "Quantum Computing Stocks Explained" },
    { slug: "path-to-fault-tolerance", title: "The Path to Fault Tolerance" },
    { slug: "quantum-computing-explained-simply", title: "Quantum Computing Explained Simply" },
  ],
  checkedOn: "December 2026",
  refsNote: "Papers were read at abstract level, plus the full text of the 2017 Bitcoin paper where indicated. Proposal details come from a mailing-list thread and a news article; the proposal text itself was not opened.",
  sections: [
    {
      id: "three-jobs",
      heading: "Three jobs cryptography does in Bitcoin",
      blocks: [
        p("Bitcoin is a ledger kept by thousands of computers that do not trust each other. To keep that ledger honest it relies on cryptography in three distinct ways, and it is important not to blur them."),
        ol(
          "Hashing for proof of work. Miners repeatedly compute the SHA-256 hash function on a candidate block until the output falls below a target. This is a search problem. Finding a valid hash by trial and error is expensive, but checking one is cheap. The work is what makes it costly to rewrite history.",
          "Digital signatures for spending. Each coin is locked to a public key. To spend it you produce a signature, made with the matching private key, that anyone can verify against the public key. Bitcoin uses elliptic-curve signatures on a curve called secp256k1, originally ECDSA and, since the Taproot upgrade, also Schnorr signatures. The curve name and the Taproot detail are general knowledge rather than facts I verified in this project; the key point is that both signature types rest on the elliptic-curve discrete logarithm problem.",
          "Hashing for addresses. A common kind of address is not the public key itself but a hash of it. The 2017 paper I opened, by Aggarwal and coauthors, notes that this hashing was done “not for security reasons but simply to save space”, and that it nevertheless has an impact on quantum security. That impact turns out to be useful, as we will see."
        ),
        p("Now recall from the cryptography lesson what quantum computers do to each tool. Shor's algorithm breaks the elliptic-curve discrete logarithm problem in polynomial time, so job 2 is the exposed one. Grover's algorithm gives only a square-root speed-up on search problems, which touches job 1 (a search) and, weakly, job 3 (hash preimages). So the split is clean: signatures are the serious issue, mining and address hashing are the minor ones."),
        table(
          ["Job", "Cryptography", "Quantum attack", "Severity (qualitative)"],
          [
            ["Proof of work (mining)", "SHA-256 hashing", "Grover search, quadratic speed-up", "Low; the 2017 paper calls mining relatively resistant for the next decade"],
            ["Spending authorisation", "Elliptic-curve signatures (secp256k1)", "Shor's algorithm, polynomial time", "High, once a large enough machine exists"],
            ["Address hashing", "Hash of the public key", "Grover on preimages", "Low; this layer actually hides the key until spending"],
          ],
          "The three cryptographic jobs in Bitcoin and how a quantum computer affects each one."),
      ],
    },
    {
      id: "mining",
      heading: "Mining: why Grover is a small problem",
      blocks: [
        p("Suppose the current difficulty means a miner needs, on average, about N trials to find a valid block. A classical miner makes N attempts in expectation. A quantum computer running Grover's algorithm needs about √N iterations. At first sight that looks like a large advantage, and you may wonder why the Aggarwal paper concludes that mining is relatively resistant. The reason is that the advantage is much smaller in practice than the formula suggests, for three reasons."),
        ul(
          "The speed-up is only quadratic. The square root of a very large number is still a large number.",
          "Grover's iterations are sequential. To get the √N behaviour, one machine must do them one after another. If you split the search among M machines, the time falls only by a factor of √M, not M, so a quantum miner cannot simply be scaled out as classical miners are.",
          "Each Grover iteration needs a complete SHA-256 evaluation (twice, in Bitcoin's double hashing) performed reversibly inside an error-corrected quantum computer. That is a deep circuit running on slow logical gates, compared with a classical chip that does it in nanoseconds."
        ),
        example("A back-of-the-envelope check (illustrative numbers)",
          "Assume, only for illustration, that the network must perform about 2^79 hash attempts per block. That is roughly 6 × 10^23, the order of magnitude you get from a hash rate near 10^21 per second over 600 seconds; I did not look up the current hash rate in this project, so treat 2^79 as a round illustrative figure. Grover needs about 2^39.5 iterations, which is about 7.8 × 10^11. To finish within one block time of 600 seconds, a single quantum machine would have to complete about 1.3 × 10^9 full, error-corrected double-SHA-256 evaluations per second, which is roughly one every 0.77 nanoseconds. Logical operations on error-corrected hardware are many orders of magnitude slower than that. The conclusion is not that a quantum miner is impossible in principle, but that the required speed per iteration is far beyond what error-corrected designs offer."),
        p("This is the same conclusion that the 2017 paper reaches in its abstract: Bitcoin's mining process is considered relatively resistant to quantum attack for the next decade, though that statement is a 2017 judgement and hardware has changed since. The paper's countermeasures section, as far as the part I could read goes, discusses alternative proof-of-work functions as a response to quantum miners, not signature changes."),
        callout("Mining is a competition, not a lock", "Even if a quantum miner became possible, it would not let someone steal coins. It would let a very fast miner win more blocks, which affects who earns rewards and, at the extreme, the ability to reorganise recent history. Stealing coins needs a signature forgery, which is the next topic."),
      ],
    },
    {
      id: "signatures",
      heading: "Signatures: where the real exposure is",
      blocks: [
        p("A Bitcoin coin, technically an unspent transaction output, is locked by a condition that, in the simplest case, says: whoever can produce a valid signature for this public key may spend it. The signature is made with the private key. The mathematical link between the public key and the private key is the elliptic-curve discrete logarithm problem: given the public point, find the number that produced it. Classical computers cannot do this for a 256-bit curve in any realistic time. Shor's algorithm, adapted to elliptic curves, can, on a large enough quantum computer."),
        p("Once an attacker knows the private key for a public key, they can sign anything with it. They can spend every coin locked to that key, and they can do it by publishing a normal-looking transaction. There is no second line of defence in the protocol itself, because the network can only check that the signature is valid, not who made it."),
        h3("When does a public key become visible?"),
        p("The attacker needs the public key first. Whether that key is visible depends on the address type, and this is where the address-hash layer matters."),
        table(
          ["Output type (simplified)", "What is on the chain before the coin is spent", "Exposure to a key-recovery attack"],
          [
            ["Pay to public key (old style)", "The public key itself", "Exposed from the start"],
            ["Pay to public key hash (common legacy and SegWit styles)", "A hash of the public key", "Hidden until the coin is spent; then the key is revealed"],
            ["Taproot key-path output", "A tweaked public key in the output", "Visible on chain; the news article I opened lists Taproot key-path spends among the exposure categories"],
          ],
          "A simplified view of public-key exposure by output type. The categories match the three risk groups named in the article I opened (reused addresses, old pay-to-public-key outputs and Taproot key-path spends)."),
        p("The 2017 paper states two things about this. First, spending requires revealing the public key, after which the address “should never be used again”. Second, it says that any address holding bitcoin whose public key has been revealed is “completely insecure”, in the quantum setting. So the advice has two layers: use each address once, and know that leftover change or reused addresses are exactly the case where a revealed key still holds money."),
      ],
    },
    {
      id: "attack-steps",
      heading: "What an attack on one signature actually involves",
      blocks: [
        p("It helps to see the attack as a sequence of concrete steps instead of a single magic event, because each step has its own cost and its own dependency. The sequence below is a conceptual outline that I wrote from the structure of the papers I opened; it is not a procedure, and it leaves out all engineering detail."),
        ol(
          "Find a target. The attacker scans the public ledger for outputs whose public key is visible, or watches for unconfirmed transactions that reveal one. This step needs no quantum computer.",
          "Run Shor's algorithm for the elliptic-curve discrete logarithm on that one public key. The machine prepares a superposition over many multiples of the curve's generator point, computes the corresponding curve points reversibly, and extracts a hidden period with a quantum Fourier transform, exactly as in the Shor lesson but with point additions instead of modular multiplications. The cost is dominated by the number of reversible additions on the curve, which is why the resource papers count Toffoli gates and logical qubits.",
          "Recover the private key. The classical post-processing is cheap. Once the private key is known it can be used forever, for every coin that key controls, with no further quantum computation.",
          "Build and broadcast a spending transaction. This is an ordinary transaction signed with the stolen key. In the short-exposure case, it must reach miners and be preferred over the victim's transaction, which is a network and fee competition and not a quantum problem.",
          "Repeat for the next target. In the long-exposure case, the same machine can work through many keys over time. In the short-exposure case, each new victim transaction is a new race."
        ),
        p("The papers I opened concentrate on step 2, because it is the only step that needs a machine that does not exist yet. The other steps are standard computing. This also explains why the two exposure situations are so different. A key that sits on the ledger for years needs one successful run of step 2 with no time limit. A key that appears in an unconfirmed transaction needs a run fast enough to fit in the window, and the faster the machine, the larger the number of transactions at risk."),
        h3("What about the address hash?"),
        p("Many address types commit to a hash of the public key, and a quantum attacker could in principle try to invert that hash with Grover's algorithm instead of attacking the curve. Grover's square-root speed-up applied to a 160-bit hash, a size I am quoting from general knowledge about the common legacy and SegWit address hashes and not from a page I opened, would need about 2^80 iterations, compared with about 2^160 classically (my arithmetic). Because the algorithm is sequential and each iteration needs error-corrected hash circuits, this is much less attractive than attacking a revealed public key with Shor, and nothing in the papers I opened treats it as the main danger. The hash layer is best seen as a speed bump that buys time for coins that have not yet been spent from, not as protection against everything."),
        table(
          ["Step", "Needs a large quantum computer?", "Main limiting factor"],
          [
            ["1. Find a target key", "No", "Reading the public ledger"],
            ["2. Recover the private key with Shor", "Yes", "Logical qubits, gate count, error correction, time per key"],
            ["3. Use the private key", "No", "Ordinary computation"],
            ["4. Publish a competing transaction", "No", "Network propagation, fees, miner choice"],
            ["5. Repeat", "Yes, for each new key", "Machine time"],
          ],
          "The steps of a hypothetical signature attack and which of them depend on quantum hardware. This is my own summary of the structure described in the papers."),
      ],
    },
    {
      id: "the-race",
      heading: "The race: attack time against the block interval",
      blocks: [
        p("There are two different attack situations, and the difference decides how serious they are. In the first, the public key has been sitting on the chain for years, because the owner reused an address or the output type exposes it. The attacker can take months to compute the private key and then sweep the coins whenever they like. In the second, the key is exposed only briefly: you broadcast a transaction that spends from a hidden-key address, the key appears in the transaction, and it waits in the pool of unconfirmed transactions until a miner includes it in a block. The attacker must derive the private key and publish a competing transaction that pays themselves, and have it confirmed first, all within that waiting window. The BIP-360 mailing-list discussion calls attacks of this second kind short-exposure attacks."),
        p("Average block time is about ten minutes, which is 600 seconds. The question for the second situation is therefore whether the attacker's machine can recover a key in less time than that, and, as the 2017 paper argues, the unconfirmed state is the most serious window because the attacker only needs to win a single race, not to outrun the honest network's accumulated work."),
        table(
          ["Scenario in the 2017 paper (Section III.2)", "Physical qubits", "Time per key", "Compared with 600 seconds (my arithmetic)"],
          [
            ["66.6 MHz gates, physical error rate 5 × 10^-4", "about 1.7 million", "about 6.49 days = 560,736 s", "about 935 times too slow"],
            ["10 GHz gates, physical error rate 10^-5", "485,550", "30 minutes = 1,800 s", "3 times too slow"],
            ["Most optimistic projection in the paper", "not stated in what I read", "under 10 minutes", "fast enough, in that scenario"],
          ],
          "Attack-time scenarios from the 2017 paper, compared with the ten-minute block interval. The figures come from my reading of the paper's Section III.2 and Figures 3 and 4; the last row says only what the paper's abstract states."),
        p("Read this table carefully. It shows that under the paper's own assumptions the answer to “can a quantum computer beat a block?” is no for the first two rows and yes for the most optimistic one. The paper's abstract says that, under the most optimistic assumptions, the signature scheme “could be completely broken by a quantum computer as early as 2027”. That is a 2017 projection from a paper that was examining the best case for the attacker, and it did not turn out to be a calendar prediction. It would be a mistake to present 2027 as a current forecast, and I do not."),
        callout("Pay attention to the assumptions", "Notice what the rows differ in: gate speed (66.6 MHz versus 10 GHz) and error rate. These are hardware properties of a machine that does not exist yet. The numbers say what such a machine could do if it were built, not that it will be."),
        h3("Trade-offs between qubits and time"),
        p("A recurring theme in all the estimates is the trade-off between the size of the machine and the time it takes. Webber, Elfving, Weidt and Hensinger (arXiv 2108.12371, 2021) estimated, for breaking Bitcoin's 256-bit elliptic-curve signature with surface-code error correction, about 317 million physical qubits to do it within one hour and about 13 million to do it within one day. Their stated assumptions were a surface-code cycle time of one microsecond, a reaction time of ten microseconds and a physical error rate of 10^-3. My arithmetic on those two figures: giving the attacker 24 times as much time (one day instead of one hour) cuts the qubit count by a factor of about 24.4 (317 divided by 13). The machine can be smaller if the attacker is patient, which is exactly why the short-exposure window and the long-exposure case are so different."),
        p("The 2021 estimates are for physical qubits with error correction included. The logical-qubit estimate from Roetteler and coauthors (arXiv 1706.06752) is a different quantity: for an n-bit prime curve, about 9n + O(log n) logical qubits. For n = 256 the leading term is 9 × 256 = 2,304 logical qubits (my arithmetic; there is also a lower-order term I do not compute). The authors conclude that elliptic-curve cryptography is an easier target than RSA at comparable classical security, because ECC achieves the same classical security with much smaller keys. Gidney's 2025 estimate for RSA-2048, fewer than a million noisy qubits in under a week, shows how quickly the numbers move. Estimates for elliptic curves have not been the subject of a comparably famous reduction in the papers I opened, so I will not guess how much they would fall."),
        table(
          ["Source", "Year", "Target", "Resources stated"],
          [
            ["Aggarwal et al., arXiv 1710.10377", "2017", "Bitcoin ECDSA signature", "485,550 qubits for 30 minutes at 10 GHz and 10^-5 error; about 1.7 million for 6.49 days at 66.6 MHz and 5 × 10^-4 error"],
            ["Roetteler et al., arXiv 1706.06752", "2017", "ECDLP on n-bit prime curve", "About 9n + O(log n) logical qubits"],
            ["Webber et al., arXiv 2108.12371", "2021", "Bitcoin 256-bit ECC", "About 317 million physical qubits for 1 hour; about 13 million for 1 day"],
            ["Gidney, arXiv 2505.15917", "2025", "RSA-2048 (not Bitcoin)", "Fewer than 1 million noisy qubits, under a week"],
          ],
          "Published resource estimates relevant to Bitcoin. They use different assumptions and different counting (logical versus physical), so their numbers should not be compared as if they were one scale."),
        p("What can one conclude? Three things. The needed machine is far larger than anything that exists today. The estimates vary by orders of magnitude depending on assumptions about error rates, gate speeds and time. And the direction of travel in the literature has been towards smaller requirements, which is a reason to plan, but not a reason to believe any specific date."),
      ],
    },
    {
      id: "old-coins",
      heading: "The hard problem: coins that cannot move",
      blocks: [
        p("If Bitcoin could be upgraded by a software update alone, the story would end here: switch to quantum-resistant signatures and move on. The complication is that a coin is protected by its owner's key and nothing else. A new signature scheme only protects coins that their owners move to new-style outputs. Coins that nobody moves stay locked under the old scheme."),
        p("That raises three groups of coins, each with a different set of problems."),
        ol(
          "Coins that will be moved. Active users will migrate to new-style addresses when wallets support them. This is a matter of software and fees, and of time: an enormous number of wallets must be updated.",
          "Coins that are lost. Some keys have been lost for ever. If the public key for such coins is exposed, a future quantum attacker could take them, even though the owner cannot. The owner cannot be harmed further, but a large sum would pass to the attacker, and markets could react.",
          "Coins that are dormant but not lost. Their owners are alive, but absent, or inattentive, or do not know about the migration. These are the difficult ones, because someone has a legitimate claim."
        ),
        p("The 2025 mailing-list thread on BIP-360 that I opened shows how the community discussed this. One participant, Matt Corallo, argued that the only remotely practical thing to do is to add something that we have high confidence will still be secure in two decades, and that the question of confiscating or freezing unmigrated coins “cannot be answered today”. Another participant claimed that between 1 and 6 million BTC (depending on the estimate) have known public keys. That figure was one commenter's claim in a discussion thread; I did not verify it and none of the papers I opened gives a count, so please treat it as unverified. The news article I opened also gives no numerical figures on exposed bitcoin, and describes the exposure only qualitatively."),
        callout("An open governance question", "Whether to let old coins remain spendable by anyone who can break the old scheme, to freeze them, or to offer owners a way to prove ownership in another way, is a social and political decision as much as a technical one. Reasonable people disagree, and as of the sources I opened there is no settled plan."),
        h3("Why you cannot just ‘patch the signature’"),
        p("A hard fork would make everyone adopt a new rule. A soft fork tightens the rules in a way that old software still accepts. Adding a new output type is normally done as a soft fork, and the news article I opened says that any rollout of BIP-360 would likely be a phased soft fork. That route protects only the new outputs. It cannot force old outputs to change without a much more controversial decision."),
      ],
    },
    {
      id: "bip-360",
      heading: "The proposed fixes: BIP-360 and post-quantum signatures",
      blocks: [
        p("A BIP, a Bitcoin Improvement Proposal, is a design document that the community discusses before any change is considered. BIP-360 is the main proposal about quantum resistance. It has changed over time, and I describe two stages, taken from two different sources I opened, because the proposal I read about in the mailing list is not the same as the one described in the later news article."),
        h3("The early version (2025)"),
        p("In a mailing-list post from February 2025, the author Hunter Beast described an output type called P2QRH (pay to quantum-resistant hash). Its output committed to a Merkle root of public key hashes, and spending required revealing public keys and signatures in a separate structure called an attestation, which received a larger weight discount than ordinary witness data. The discussion covered several signature algorithms. SQIsign was dropped because the author said its verification was 15,000 times slower than elliptic-curve verification, which raised denial-of-service concerns. Falcon was an early favourite because of its signature aggregation potential, with SPHINCS+ and Dilithium as secondary candidates. Later in the thread the proposal was described as offering three NIST-approved algorithms (SLH-DSA, ML-DSA and FN-DSA), with the aim of FIPS compliance, and with the option to combine them with Schnorr."),
        p("The thread also recorded unresolved issues. Jonas Nick raised concerns about a selective-disclosure forgery path, about unopened leaves being used to store arbitrary data, and about a collision attack on 256-bit multisig that he argued reduces effective security to about 128 bits. The proposal supported only n-of-n multisig at that time, and it was unclear how extended public keys and watch-only wallets would work. In short, it was a draft under serious review."),
        h3("The later version (2026)"),
        p("The news article I opened states that BIP-360 was published on 10 March 2026 and describes a new output type called Pay-to-Merkle-Root, P2MR. It is modelled on Taproot but without the key-path spending option. Because it commits only to the Merkle root of a script tree, every spend must reveal a script leaf and a Merkle proof, which removes the public-key spending route that the article identifies as the main quantum exposure. Multisig, timelocks and conditional payments remain possible through Tapscript trees. Wallets could offer opt-in P2MR addresses, probably with a bc1z prefix, and transactions would be somewhat larger and might cost more in fees than Taproot key-path spends."),
        p("The article is equally clear about what the proposal does not do. Existing coins are not upgraded automatically, and old outputs remain vulnerable until their owners move the funds. It does not introduce post-quantum signature schemes; ECDSA and Schnorr remain in use, and a complete move to post-quantum signatures would need a far larger change. And it does not make Bitcoin quantum-immune: a sudden breakthrough would still need coordination among miners, nodes, exchanges and custodians. Activation was not settled, and debate continued over urgency, fees and dormant coins."),
        table(
          ["Question", "Early P2QRH draft (mailing list, 2025)", "Later BIP-360 / P2MR (news article, 2026)"],
          [
            ["Main idea", "New output type with post-quantum signatures in an attestation", "New output type that removes the key-path spend, keeping script-path spends"],
            ["Post-quantum signatures", "Yes; SLH-DSA, ML-DSA and FN-DSA discussed", "Not introduced by this proposal, per the article"],
            ["Protects existing coins automatically", "No", "No"],
            ["Status in the source", "Draft under review, test vectors unfinished", "Published as a BIP; activation not settled"],
          ],
          "Two stages of the same proposal, as described in two different sources. Details may have changed again; check the BIP text itself."),
        callout("Verify at the source", "I opened a mailing-list thread and a news article, not the BIP text. The proposal has been renamed and reshaped, so the safest habit is to read the current version in the bitcoin/bips repository before drawing conclusions."),
        h3("The size problem"),
        p("Post-quantum signatures are large. Using the ML-DSA-44 sizes from the post-quantum lesson (2,420-byte signature, 1,312-byte public key), a spend that includes both would add about 3,732 bytes of witness data. A Schnorr key-path spend carries a 64-byte signature, a standard figure from general knowledge, so the ratio is about 58 times (my arithmetic). Now consider what that does to capacity. Bitcoin blocks are limited by weight, with a limit of four million weight units, a general-knowledge figure from the SegWit design. If only witness bytes counted, and each byte cost one unit, a block could hold at most about 4,000,000 / 3,732 ≈ 1,072 such spends, against 4,000,000 / 64 = 62,500 with 64-byte signatures. That is my own simplified calculation, which ignores every other part of a transaction. Its purpose is only to show why the discussion includes a bigger weight discount for the attestation data and why fees are part of the debate."),
      ],
    },
    {
      id: "what-it-means",
      heading: "What this means in practice",
      blocks: [
        p("The following is general education, not financial advice."),
        h3("For people who hold bitcoin"),
        ul(
          "Avoid reusing addresses. This is already the standard recommendation, and the 2017 paper stresses it for quantum reasons too: a spent-from address has revealed its key.",
          "Prefer wallets that are actively maintained and that publish their plans for new output types. When new quantum-resistant output types become available, moving funds will take a transaction and a fee, and wallets are how most people will do it.",
          "Do not act on panic. The estimates in this lesson describe machines far larger than anything built so far, and the sources I opened treat the matter as a long-term engineering and governance issue.",
          "Be wary of anyone selling ‘quantum-proof’ coins or wallets without naming a published, reviewed algorithm. Compare the claim with the NIST names from the post-quantum lesson."
        ),
        h3("For other cryptocurrencies"),
        p("Many other blockchains also use elliptic-curve signatures, and some use the same secp256k1 curve. The details differ from chain to chain: some reveal public keys earlier, some use different curves or signature schemes, and some already plan upgrades. I did not open sources about specific other chains, so I do not make claims about them here. The method in this lesson transfers: ask which cryptographic jobs the chain depends on, which of them are exposed to Shor, when public keys become visible, and what the upgrade path is for old funds."),
        h3("For people who are curious about the physics"),
        p("The whole discussion is a good example of how quantum computing meets the real world. The algorithm (Shor) is known. The question is engineering: how many high-quality qubits can be built and kept running with error correction, and how fast. That is the subject of the fault-tolerance lessons in this course. Watching those numbers, rather than headlines, is the way to judge how close any threat is."),
      ],
    },
    {
      id: "misconceptions",
      heading: "Common misconceptions",
      blocks: [
        ul(
          "“A quantum computer can mine all the remaining bitcoin at once.” Mining is a search with a difficulty adjusted by the network; Grover helps only quadratically and is hard to parallelise. Mining is not what the sources identify as the exposed part.",
          "“Bitcoin's encryption will be cracked.” Bitcoin does not encrypt the ledger; the data is public. What can be attacked is the signature that proves you own a coin.",
          "“Every coin is equally exposed.” No. Coins at addresses whose public key has never been revealed are protected by an extra hash layer until they are spent. Coins at reused addresses or old pay-to-public-key outputs are exposed already.",
          "“The 2027 figure is a prediction.” It is the most optimistic scenario in a 2017 paper. It is not a forecast and has not been updated by the authors in anything I opened.",
          "“BIP-360 fixes everything.” By the description in the article I opened, it adds an opt-in output type but leaves old outputs vulnerable and does not itself introduce post-quantum signatures."
        ),
      ],
    },
    {
      id: "check-yourself",
      heading: "Check your understanding",
      blocks: [
        check(
          ["Why is Bitcoin mining considered less exposed to quantum computers than Bitcoin signatures?", "Mining is a hash search where Grover gives only a quadratic speed-up, its iterations are sequential and each needs a full error-corrected hash evaluation. Signatures rest on the elliptic-curve discrete logarithm problem, which Shor's algorithm solves in polynomial time."],
          ["A coin sits at an address that has never spent, and the address is a hash of the public key. Is its public key visible?", "No. The public key is hidden behind the hash until the owner spends, at which point the transaction reveals it. This is the extra layer the 2017 paper says has an impact on quantum security."],
          ["An attack takes 1,800 seconds per key. Can it beat a ten-minute block by recovering the key from an unconfirmed transaction?", "No, in that scenario. 1,800 / 600 = 3, so it is three times too slow, unless a faster machine or a longer exposure window is assumed."],
          ["Using the Webber et al. figures, how does the qubit requirement change when the attacker has a day instead of an hour?", "From about 317 million to about 13 million physical qubits, a factor of about 24.4 smaller."],
          ["Name two things the article says BIP-360 does not do.", "It does not automatically upgrade existing coins, and it does not itself introduce post-quantum signature schemes (ECDSA and Schnorr remain)."],
          ["Why is the question of dormant coins hard?", "Their owners may be alive but absent, so freezing or confiscating them would take away a legitimate claim, while leaving them alone leaves them open to a future attacker. The discussion in the sources shows no settled answer."]
        ),
      ],
    },
  ],
  refs: [
    { title: "Quantum attacks on Bitcoin, and how to protect against them", url: "https://arxiv.org/abs/1710.10377", publisher: "arXiv (Aggarwal, Brennen, Lee, Santha, Tomamichel, 2017)", note: "Abstract and full text read. Mining relatively resistant; signatures exposed; address reuse; attack-time scenarios; most optimistic scenario of 2027 (a 2017 estimate)." },
    { title: "The impact of hardware specifications on reaching quantum advantage in the fault tolerant regime (Bitcoin estimates)", url: "https://arxiv.org/abs/2108.12371", publisher: "arXiv (Webber, Elfving, Weidt, Hensinger, 2021)", note: "Abstract opened. About 317 million physical qubits for one hour and about 13 million for one day, under stated assumptions." },
    { title: "Quantum resource estimates for computing elliptic curve discrete logarithms", url: "https://arxiv.org/abs/1706.06752", publisher: "arXiv (Roetteler, Naehrig, Svore, Lauter, 2017)", note: "Abstract opened. About 9n + O(log n) logical qubits for an n-bit prime curve." },
    { title: "How to factor 2048 bit RSA integers with less than a million noisy qubits", url: "https://arxiv.org/abs/2505.15917", publisher: "arXiv (C. Gidney, 2025)", note: "Abstract opened. Shows how quickly estimates fall; RSA, not Bitcoin." },
    { title: "P2QRH / BIP-360 Update (bitcoindev mailing list)", url: "https://groups.google.com/g/bitcoindev/c/oQKezDOc4us", publisher: "Bitcoin development mailing list, early 2025", note: "Opened. Early proposal details, signature-scheme discussion, open issues and review comments." },
    { title: "Bitcoin's quantum upgrade path: what BIP-360 changes and what it does not", url: "https://cointelegraph.com/features/bitcoin-s-quantum-upgrade-path-what-bip-360-changes-and-what-it-does-not", publisher: "Cointelegraph (news feature)", note: "Opened. Describes the P2MR version, published 10 March 2026; a news source, not the BIP itself." },
  ],
};
