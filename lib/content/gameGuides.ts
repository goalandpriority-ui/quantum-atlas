export const GAME_REVIEWED = "December 2026";

export type GmSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  code?: string;
  table?: "classical" | "payoff" | "equilibria" | "noise";
};

export type GmGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: GmSection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: { label: string; note: string; href?: string }[] = [
  { label: "J. Eisert, M. Wilkens and M. Lewenstein, “Quantum games and quantum strategies,” Physical Review Letters (1999)", note: "As I recall, the paper that introduced the entangled quantum Prisoner's Dilemma used in the lab, with the move family of two angles and a new equilibrium at maximal entanglement. Cited from memory." },
  { label: "D. A. Meyer, “Quantum strategies,” Physical Review Letters (1999)", note: "As I recall, a paper on a quantum version of a coin-flipping game in which a player with quantum moves beats one with classical moves. Cited from memory." },
  { label: "S. C. Benjamin and P. M. Hayden, “Comment on Quantum games and quantum strategies,” Physical Review Letters (2001)", note: "As I recall, a comment arguing that the equilibrium structure depends on the set of moves allowed. Cited from memory; I do not rely on its details." },
  { label: "S. J. van Enk and R. Pike, “Classical rules in quantum games,” Physical Review A (2002)", note: "As I recall, an argument that the quantum Prisoner's Dilemma can be reproduced by a classical game with a different set of moves. Cited from memory; I do not rely on its details." },
  { label: "J. Du and coauthors, “Experimental realization of quantum games on a quantum computer,” Physical Review Letters (2002)", note: "As I recall, a small nuclear-magnetic-resonance implementation of the quantum Prisoner's Dilemma. Cited from memory." },
  { label: "J. Nash, “Non-cooperative games,” Annals of Mathematics (1951)", note: "As I recall, the paper that proved every finite game has an equilibrium when mixed strategies are allowed. Cited from memory." },
];
const DEMO = `import numpy as np
from scipy.linalg import expm

D = np.array([[0, 1], [-1, 0]], complex)
J = lambda g: expm(1j * g / 2 * np.kron(D, D))

def U(theta, phi):
    return np.array([[np.exp(1j * phi) * np.cos(theta / 2), np.sin(theta / 2)],
                     [-np.sin(theta / 2), np.exp(-1j * phi) * np.cos(theta / 2)]])

C, Dm, Q = (0, 0), (np.pi, 0), (0, np.pi / 2)
PA = np.array([3, 0, 5, 1.0])   # Alice's payoff for outcomes CC, CD, DC, DD
PB = np.array([3, 5, 0, 1.0])

def play(g, a, b, noise=0.0):
    psi = J(g).conj().T @ np.kron(U(*a), U(*b)) @ J(g) @ np.array([1, 0, 0, 0], complex)
    p = (1 - noise) * np.abs(psi) ** 2 + noise * 0.25
    return p @ PA, p @ PB, p

moves = {"C": C, "D": Dm, "Q": Q}
for g in (0.0, np.pi / 2):
    print("gamma", round(g, 4))
    for x in "CDQ":
        print("  Alice", x, [tuple(round(float(v), 2) for v in play(g, moves[x], moves[y])[:2]) for y in "CDQ"])

grid = [C, Dm, Q] + [(np.pi * i / 24, (np.pi / 2) * j / 24) for i in range(25) for j in range(25)]
def gain(g, s, noise=0.0):
    base = play(g, s, s, noise)[0]
    return max(play(g, t, s, noise)[0] - base for t in grid)

def bisect(is_eq, lo, hi, want_eq_at_hi):
    for _ in range(40):
        mid = (lo + hi) / 2
        if is_eq(mid) == want_eq_at_hi:
            hi = mid
        else:
            lo = mid
    return hi if want_eq_at_hi else lo

dd = bisect(lambda g: gain(g, Dm) <= 1e-9, 0, np.pi / 2, False)
qq = bisect(lambda g: gain(g, Q) <= 1e-9, 0, np.pi / 2, True)
print("Defect,Defect stops being an equilibrium at", round(dd, 6), "arcsin sqrt(1/5) =", round(np.arcsin(np.sqrt(0.2)), 6))
print("Q,Q becomes an equilibrium at", round(qq, 6), "arcsin sqrt(2/5) =", round(np.arcsin(np.sqrt(0.4)), 6))
for p in (0.0, 0.3, 1.0):
    print("noise", p, "Q,Q payoff", round(play(np.pi / 2, Q, Q, p)[0], 3), "best gain", round(gain(np.pi / 2, Q, p), 6))`;

const OUT = `gamma 0.0
  Alice C [(3.0, 3.0), (0.0, 5.0), (3.0, 3.0)]
  Alice D [(5.0, 0.0), (1.0, 1.0), (5.0, 0.0)]
  Alice Q [(3.0, 3.0), (0.0, 5.0), (3.0, 3.0)]
gamma 1.5708
  Alice C [(3.0, 3.0), (0.0, 5.0), (1.0, 1.0)]
  Alice D [(5.0, 0.0), (1.0, 1.0), (0.0, 5.0)]
  Alice Q [(1.0, 1.0), (5.0, 0.0), (3.0, 3.0)]
Defect,Defect stops being an equilibrium at 0.463648 arcsin sqrt(1/5) = 0.463648
Q,Q becomes an equilibrium at 0.684719 arcsin sqrt(2/5) = 0.684719
noise 0.0 Q,Q payoff 3.0 best gain 0.0
noise 0.3 Q,Q payoff 2.775 best gain 0.0
noise 1.0 Q,Q payoff 2.25 best gain 0.0`;

export const guides: GmGuide[] = [
  {
    slug: "game-theory-in-plain-words",
    title: "Game theory in plain words",
    summary: "Payoff tables, dominant strategies, the Nash equilibrium and why the Prisoner's Dilemma is a dilemma, with the lab's payoff numbers worked by hand.",
    minutes: 7,
    sections: [
      {
        h: "A game is a table",
        p: [
          "Game theory studies situations in which several people each choose an action and the outcome for each depends on all the choices. The simplest case has two players with two actions each. It is written as a table with one row for each action of the first player and one column for each action of the second. Each cell holds two numbers: what the first player gets and what the second gets. The numbers are payoffs, in whatever unit of value the players care about. Each player wants a high payoff for themselves and is not concerned with the other's, unless the game makes it so.",
          "The lab's first game is the Prisoner's Dilemma, with payoffs 3 and 3 if both cooperate, 1 and 1 if both defect, and 5 for a lone defector with 0 for the player who cooperated and was betrayed. The story is of two suspects questioned separately, where staying silent is cooperation with each other and talking is defection, but the structure applies to any pair of parties who gain from working together and can each gain more by cheating.",
        ],
        table: "classical",
      },
      {
        h: "Dominant strategies",
        p: [
          "A strategy is a rule for choosing an action. A strategy is dominant if it gives a player at least as much as any other whatever the opponent does. Look at the first player in the Prisoner's Dilemma. If the second player cooperates, defecting pays 5 and cooperating pays 3, so defecting is better. If the second player defects, defecting pays 1 and cooperating pays 0, so defecting is better again. Defecting wins in both cases, so it is dominant. The game is symmetric, so the same holds for the second player.",
          "Two players who each follow their dominant strategy both defect, and each gets 1. Both would be better off with the 3 that mutual cooperation pays, and yet neither can reach it alone, because from the cooperating state each has an incentive to defect for 5. That is the dilemma. Individual rationality leads to an outcome that both players prefer to avoid.",
        ],
      },
      {
        h: "Nash equilibrium",
        p: [
          "An outcome is a Nash equilibrium if no player can do better by changing their own action while the others keep theirs. John Nash showed, as I recall, that every game with a finite number of actions has at least one such outcome if players are allowed to randomise. Cited from memory. In the Prisoner's Dilemma the only one is the pair of defections. The lab's table of classical games lists the pure equilibria of each of four games, which the next guide extends to randomised play.",
          "An equilibrium is not necessarily good for the players, and it need not be the only one. It is a stable point: a pair of choices that each player is content with, given what the other does. Whether the players would actually reach it is another matter, and depends on what they know and how they communicate.",
        ],
      },
      {
        h: "Worked example: checking an equilibrium by hand",
        p: [
          "Check that mutual cooperation is not an equilibrium. At that outcome each player gets 3. Suppose the first player switches to defect while the second keeps cooperating: the first player's payoff rises from 3 to 5, so the switch pays and the outcome is not stable. Now check mutual defection. Each gets 1. If the first player switches to cooperate while the second keeps defecting, the first player's payoff falls from 1 to 0, so the switch does not pay. The same holds for the second player. Neither can gain, so mutual defection is an equilibrium.",
          "The lab's classical tab runs this check on every cell of each game and reports the cells that pass. For the Prisoner's Dilemma it reports only the defect and defect cell. The calculation uses nothing beyond comparing numbers, which is why the lab can do it exactly.",
        ],
      },
      {
        h: "Symmetric and lopsided games",
        p: [
          "The Prisoner's Dilemma is symmetric: swap the two players and the table looks the same. Many games are not. In the lab's Battle of the Sexes, the two matching cells pay 3 and 2 at the opera and 2 and 3 at football, so each player has a favourite place. That asymmetry is why two different pure equilibria exist and why neither player can claim the other should give way. A symmetric game can have asymmetric equilibria too, as in Chicken, where the two pure equilibria have one player daring and the other swerving.",
          "The lab's quantum game is symmetric, and the equilibria it tests are symmetric: both players use the same move. It does not look for asymmetric pairs. That is a limit worth remembering when reading the results, and the seventh guide returns to it.",
        ],
      },
      {
        h: "Why this matters for the quantum version",
        p: [
          "The quantum versions of games that the lab studies keep the same payoff table and change how the players choose and how the outcome is produced. The question is whether the new way of playing changes which outcomes are equilibria, and what that would mean. To judge that, one needs to be clear about the classical baseline: in the classical Prisoner's Dilemma the equilibrium is mutual defection with payoffs of 1 each, and the 3 each of mutual cooperation is out of reach. Any claim that a quantum version reaches the 3 must say what has changed in the rules of the game.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Reading the dilemma as irrationality. Each player's choice is rational given the other's.",
          "Assuming an equilibrium is the best outcome. It is only stable.",
          "Confusing a dominant strategy with a good one. It is the best response to every choice of the opponent, whatever the total result.",
          "Treating the payoff numbers as money. They are utilities, and the game depends only on their order and size.",
          "Forgetting that payoffs are symmetric here. In other games the two players want different things.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Classical 2 by 2 games tab, select the Prisoner's Dilemma and read its equilibrium", href: "/quantum-game-theory-lab" },
      { label: "Guide: Mixed strategies and the classical games", href: "/quantum-game-theory-lab/mixed-strategies-and-the-classical-games" },
      { label: "Max-Cut Lab: another problem in which the best result is easy to state and hard to reach", href: "/max-cut-lab" },
    ],
    faq: [
      { q: "What is a payoff?", a: "A number measuring how much a player values an outcome. Only the order and the relative sizes matter in the lab." },
      { q: "Is the Prisoner's Dilemma realistic?", a: "It captures a pattern found in many settings, but real players can talk, repeat the game, and build trust. The classical game strips that away." },
      { q: "Can there be more than one equilibrium?", a: "Yes. Chicken has two pure equilibria and a mixed one, as the lab shows." },
      { q: "Why does the lab use these payoffs?", a: "They are the usual numbers used in the quantum version, 3, 0, 5 and 1, which I recall from the original paper. Cited from memory." },
      { q: "What is a mixed strategy?", a: "A random choice between actions with fixed probabilities. The next guide covers it." },
    ],
    related: ["mixed-strategies-and-the-classical-games", "the-eisert-wilkens-lewenstein-quantum-prisoners-dilemma", "what-the-quantum-advantage-really-is"],
  },
  {
    slug: "mixed-strategies-and-the-classical-games",
    title: "Mixed strategies and the classical games",
    summary: "How a player randomises to make the opponent indifferent, the exact mixed equilibria of Chicken, the Battle of the Sexes and the Stag Hunt, and what they say about games with no stable pure choice.",
    minutes: 8,
    sections: [
      {
        h: "Randomising on purpose",
        p: [
          "In some games no pure choice is stable. In the Battle of the Sexes, two people each prefer to be together rather than apart, but one prefers the opera and the other football. Both pairs of matching choices are equilibria, and neither player can safely insist. A player can instead randomise: choose opera with some probability p and football otherwise. A mixed strategy is such a rule. An equilibrium in mixed strategies is a pair of rules from which neither player gains by switching.",
          "The key fact is that a player who mixes between two actions must be indifferent between them. If one gave a higher expected payoff, the player would use it always. So the equilibrium mixing probability of one player is set by the requirement that the other is indifferent. The result is a pair of equations that the lab solves exactly for any two-by-two game.",
        ],
        formula: [
          "Row player's payoffs a_rc, column player's payoffs b_rc.",
          "Column player plays the first column with probability q = (a_11 - a_01) / (a_00 - a_01 - a_10 + a_11),",
          "which makes the row player indifferent between rows. The row player's probability p follows from b in the same way.",
        ],
      },
      {
        h: "Worked example: Chicken",
        p: [
          "In Chicken, two drivers head toward each other. Each can swerve or dare. If both swerve each gets 3. If one dares and the other swerves, the one who dares gets 4 and the one who swerved gets 1. If both dare, each gets 0. Writing the first action as swerve, the row player's payoffs are a_00 = 3, a_01 = 1, a_10 = 4 and a_11 = 0.",
          "The pure equilibria are the two cells where one swerves and the other dares. Check one: if the row player swerves and the column player dares, the row player gets 1. Switching to dare would give 0, so the row player stays. The column player gets 4 and has no better option. The same holds for the mirror cell. Now the mixed one. The column player's probability of swerving is q = (a_11 − a_01)/(a_00 − a_01 − a_10 + a_11) = (0 − 1)/(3 − 1 − 4 + 0) = −1/−2 = 0.5. By symmetry p = 0.5 too. Each player's expected payoff is 0.5 × 3 + 0.5 × 1 = 2 from swerving, and 0.5 × 4 + 0.5 × 0 = 2 from daring. Equal, as required. The mixed equilibrium pays 2 each, which is between the 1 of the loser and the 4 of the winner in the pure equilibria.",
        ],
        table: "classical",
      },
      {
        h: "The other two games",
        p: [
          "In the Battle of the Sexes the lab uses payoffs 3 and 2 when both choose opera, 2 and 3 when both choose football, and 0 and 0 when they differ. The mixed equilibrium has the row player choosing opera with probability 0.6 and the column player choosing it with probability 0.4. Check the row player's side: the column player goes to the opera with probability 0.4, so the row player's expected payoff from opera is 3 × 0.4 = 1.2, and from football it is 2 × 0.6 = 1.2. Equal. Each gets 1.2, which is lower than the 2 or 3 available at the matching outcomes. Randomising costs both players, because they sometimes miss each other.",
          "The Stag Hunt has payoffs of 4 each for hunting stag together, 3 each for both hunting hare, and for a lone stag hunter 0 while the hare hunter gets 3. The pure equilibria are both on stag and both on hare. The mixed one has each player choosing stag with probability 0.75, and the expected payoff is 3 for each. Check: hare pays 3 regardless, and stag pays 4 × 0.75 = 3 when the other plays stag with probability 0.75. Equal. The mixed equilibrium is not an attractive outcome: both players could be at 4 in the stag equilibrium, but the 3 from hare is safe.",
        ],
      },
      {
        h: "What the lab shows and does not show",
        p: [
          "The lab shows exact pure and mixed equilibria for these four games, including the fact that the Prisoner's Dilemma has no mixed equilibrium. Defect is dominant, so no player has a reason to randomise, and the lab reports none. It does not simulate play: it says nothing about which equilibrium real players choose, or whether they would find a mixed one. Experiments on human subjects show that behaviour often departs from equilibrium, as I recall, but the lab has no data and I give none here.",
          "It also sets up the contrast needed for the quantum version. In the classical Prisoner's Dilemma, randomising over cooperate and defect gives no way to reach 3 each. A mixed strategy is a probability distribution over the two actions, and a classical player's expected payoff against a defector is lower if they cooperate more. The quantum version enlarges what a player can do, as the third guide shows, and it matters that the classical baseline is fully understood first.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Confusing a player's own mixing probabilities with the opponent's. A player's mix makes the opponent indifferent, not themselves.",
          "Assuming mixed equilibria exist in every game. The Prisoner's Dilemma has none that is fully mixed.",
          "Treating the mixed equilibrium as the likely outcome. It is one of several.",
          "Forgetting the check that the probabilities lie strictly between 0 and 1.",
          "Reading the payoffs 1.2, 2 and 3 as dollars.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Classical 2 by 2 games tab, select Chicken and then the Battle of the Sexes", href: "/quantum-game-theory-lab" },
      { label: "Guide: Game theory in plain words", href: "/quantum-game-theory-lab/game-theory-in-plain-words" },
      { label: "Guide: The Eisert, Wilkens and Lewenstein quantum Prisoner's Dilemma", href: "/quantum-game-theory-lab/the-eisert-wilkens-lewenstein-quantum-prisoners-dilemma" },
    ],
    faq: [
      { q: "Why must a mixing player be indifferent?", a: "If one action paid more than the other against the opponent's strategy, the player would always take it and would not mix." },
      { q: "How are the probabilities found?", a: "By solving two linear equations, one for each player's indifference. The lab uses the closed form for two by two games." },
      { q: "Does every game have a mixed equilibrium?", a: "Nash's theorem guarantees one equilibrium, possibly pure, as I recall. A game may have no fully mixed one, as in the Prisoner's Dilemma." },
      { q: "Do players really randomise?", a: "Sometimes, for example in sports. In many settings a mixed equilibrium is better read as the population's mix of choices." },
      { q: "Which equilibrium will be played?", a: "Equilibrium theory alone does not say. The lab does not model how players choose." },
    ],
    related: ["game-theory-in-plain-words", "the-eisert-wilkens-lewenstein-quantum-prisoners-dilemma", "what-the-quantum-advantage-really-is"],
  },
  {
    slug: "the-eisert-wilkens-lewenstein-quantum-prisoners-dilemma",
    title: "The Eisert, Wilkens and Lewenstein quantum Prisoner's Dilemma",
    summary: "The circuit step by step, the one-qubit moves, three outcomes worked out by hand at maximal entanglement, and the full payoff tables that the lab computes.",
    minutes: 9,
    sections: [
      {
        h: "The construction",
        p: [
          "In the quantum version proposed by Eisert, Wilkens and Lewenstein in 1999, as I recall, each player controls one qubit. The two qubits start in the state |00>, where 0 stands for cooperate. A referee applies an entangling gate J that depends on one number, gamma, between 0 and π/2. Each player then applies a one-qubit operation of their choice to their own qubit. The referee undoes the entangling gate. Finally both qubits are measured and the result is read as a pair of choices: 0 means cooperate and 1 means defect. The payoffs are those of the classical table, 3, 0, 5 and 1.",
          "The entangling gate is J = cos(γ/2) I + i sin(γ/2) D⊗D, where D is the matrix with rows (0, 1) and (−1, 0), which turns |0> into minus |1> and |1> into |0>. Acting on |00>, it gives cos(γ/2)|00> + i sin(γ/2)|11>. At γ = 0 this is |00> and nothing is entangled. At γ = π/2 it is (|00> + i|11>)/√2, a maximally entangled state of the two qubits. Because J is built from D⊗D, it commutes with any operation of the form D⊗D, which the examples below use.",
          "Each player's move is a one-qubit matrix with two angles, θ between 0 and π and φ between 0 and π/2: the first row is (e^{iφ} cos(θ/2), sin(θ/2)) and the second row is (−sin(θ/2), e^{−iφ} cos(θ/2)). Three moves are special. Cooperate is θ = 0 and φ = 0, the identity. Defect is θ = π and φ = 0, which is the matrix D itself and flips the qubit. And Q is θ = 0 and φ = π/2, the matrix with i and −i on the diagonal, which has no classical counterpart: it leaves the outcome probabilities of an unentangled game unchanged but changes the phases.",
        ],
      },
      {
        h: "Worked example 1: both defect",
        p: [
          "Take D for both players. The operation D⊗D acts on the state J|00>. Because J is a function of D⊗D, the two commute, so the sequence J† (D⊗D) J applied to |00> is just D⊗D applied to |00>, since J† J is the identity. That gives |11>. The measured result is 11 with probability 1, so both defect and each gets 1. This holds for every γ, which matches the table of the lab, where the defect against defect payoff is 1.000 at all entanglement values.",
        ],
      },
      {
        h: "Worked example 2: both play Q",
        p: [
          "Take Q for both players, where Q = diag(i, −i). Applied to the two qubits, Q⊗Q multiplies |00> by i × i = −1 and |11> by (−i) × (−i) = −1. The state J|00> is a combination of |00> and |11> only, so Q⊗Q multiplies the whole state by −1. Then J† acts on −J|00>, giving −|00>. The measured result is 00 with probability 1: both cooperate, and each gets 3. This holds at every γ, again matching the lab's table, where Q against Q gives 3.000 throughout.",
          "At γ = 0, though, Q is not a new move. The state is |00> before any move, Q multiplies it by −1, and the outcome is cooperate. Q and Cooperate give the same results at γ = 0, as the lab's first payoff table shows: the row for Q is identical to the row for Cooperate. Only entanglement makes Q different.",
        ],
      },
      {
        h: "Worked example 3: Q against Defect at maximal entanglement",
        p: [
          "Let Alice play Q and Bob play D, with γ = π/2. The state J|00> is (|00> + i|11>)/√2. Apply Q⊗D. Q takes |0> to i|0> and |1> to −i|1>. D takes |0> to −|1> and |1> to |0>. So |00> becomes i|0> ⊗ (−|1>) = −i|01>, and |11> becomes (−i|1>) ⊗ |0> = −i|10>. The state is (−i|01> + i·(−i)|10>)/√2 = (−i|01> + |10>)/√2.",
          "Now apply J†, which at γ = π/2 is (I − i D⊗D)/√2. The operation D⊗D takes |01> to −|10> and |10> to −|01>, so on the state it gives (i|10> − |01>)/√2. Then J† of the state is (1/2)[(−i|01> + |10>) − i(i|10> − |01>)] = (1/2)[−i|01> + |10> + |10> + i|01>] = |10>. The result is 10 with probability 1: Alice defects and Bob cooperates, Alice gets 5 and Bob 0. The lab agrees: its table at maximal entanglement lists 5, 0 for Alice playing Q against Bob playing Defect. At γ = π/2, a player who plays Q beats a player who defects.",
        ],
        table: "payoff",
      },
      {
        h: "Reading the two payoff tables",
        p: [
          "At γ = 0 the table is the classical game with a redundant third row and column: Q duplicates Cooperate. At γ = π/2 it is a different game. Cooperating against Q now gives each player 1, defecting against Q gives the defector 0 and the Q player 5, and Q against Q gives 3 each. In this three-move table, mutual defection pays 1 each as before, but a player at that outcome can switch to Q and get 5, so defect and defect is no longer an equilibrium. Q against Q pays 3 each, and a player there who switches to Cooperate gets 1 and to Defect gets 0, so Q against Q is an equilibrium in this table. The next guide examines the intermediate values of γ and the full family of moves.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Treating Q as a mixed strategy. It is a quantum operation, and the outcome is a definite one for this pair of moves.",
          "Assuming entanglement alone gives cooperation. The result depends on the moves as well: at γ = π/2, Q against Q gives 3 each, but Cooperate against Q gives only 1 each.",
          "Forgetting that the referee applies the entangling gate and its inverse. That is part of the game's rules.",
          "Confusing the label 0 for cooperate with the qubit value. The mapping is a convention.",
          "Reading the table at γ = π/2 as a statement about real prisoners.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Quantum Prisoner's Dilemma tab, set gamma to 1.57 and try Q against Q, then Q against Defect", href: "/quantum-game-theory-lab" },
      { label: "Guide: Entanglement and the equilibrium shift", href: "/quantum-game-theory-lab/entanglement-and-the-equilibrium-shift" },
      { label: "Density Matrix Lab: states of two qubits", href: "/density-matrix-lab" },
    ],
    faq: [
      { q: "Why is Defect the matrix D?", a: "It flips the qubit from 0 to 1, up to a sign, so it turns a cooperate into a defect. The family of moves includes it at theta equal to pi." },
      { q: "Why does the referee undo the entangling gate?", a: "So that without entanglement the game reduces to the classical one. It is part of the construction." },
      { q: "Can a player do anything more than the two-angle moves?", a: "In principle yes. The lab uses the original two-angle family, and the answer to which pairs are equilibria depends on that choice." },
      { q: "Is Q a real action a player could take?", a: "In the model it is a gate. Whether it corresponds to anything in a real strategic situation is a question for the interpretation, covered in a later guide." },
      { q: "How was the lab checked?", a: "Against an independent NumPy calculation using a matrix exponential for the entangling gate, to 1.3e-15 in probabilities and payoffs on a range of moves and entanglement values." },
    ],
    related: ["mixed-strategies-and-the-classical-games", "entanglement-and-the-equilibrium-shift", "reproduce-the-quantum-game-lab-in-python"],
  },
  {
    slug: "entanglement-and-the-equilibrium-shift",
    title: "Entanglement and the equilibrium shift",
    summary: "How the stable outcomes change as the entanglement parameter grows: where Defect against Defect stops being an equilibrium, where Q against Q starts, and what happens in between, with the lab's numbers.",
    minutes: 8,
    sections: [
      {
        h: "What the lab tests",
        p: [
          "For each value of the entanglement gamma, the lab asks of a pair of moves whether either player could do better by changing alone. It tries every move on a grid of 25 values of θ and 25 of φ, together with the three named moves Cooperate, Defect and Q, and keeps the largest improvement. A gain of zero means that no move on the grid does better, so the pair is an equilibrium of the game restricted to those moves. The grid is fine, but it is still a grid, so the result is an equilibrium test on that move set and not a proof over all possible moves.",
          "Two things are checked. The first is the pair Defect and Defect, the classical equilibrium. The second is Q and Q, the pair that gives 3 each. At every gamma the pair Defect and Defect gives 1 each, and Q and Q gives 3 each, as the hand calculations of the previous guide showed. What changes with gamma is whether a player could do better by deviating.",
        ],
        table: "equilibria",
      },
      {
        h: "Reading the table",
        p: [
          "At γ = 0 Defect against Defect is an equilibrium with a deviation gain of 0, as in the classical game. Q against Q is not: it is the same as both cooperating, and a player who defects gets 5 instead of 3, a gain of 2. As gamma rises, the gain from deviating at Q and Q falls: 1.803 at 0.2, 1.242 at 0.4, 1.000 at 0.4636, 0.851 at 0.5 and 0.406 at 0.6. It reaches zero at γ = 0.6847 and stays zero beyond.",
          "The gain at Defect against Defect behaves the other way. It is zero up to γ = 0.4636, where Defect against Defect remains an equilibrium. Beyond that value, a player can profit by deviating, by 0.149 at 0.5, 0.594 at 0.6, 1.0 at 0.6847, 2.068 at 0.9 and 4.0 at π/2. Defect against Defect stops being an equilibrium at 0.4636 and does not return.",
          "So there are three regimes. Below 0.4636 the only equilibrium of the pair kind that we test is Defect against Defect, with payoffs of 1 each. Above 0.6847 the only one is Q against Q, with payoffs of 3 each. Between the two values neither pair is an equilibrium, so a pure pairing of these moves is not stable. I did not search for other equilibria in that range, such as pairs of other moves or mixed ones, and the lab does not claim there are none.",
        ],
      },
      {
        h: "Worked example: where the numbers come from",
        p: [
          "The thresholds were found by bisection on the grid: repeatedly halve an interval of gamma, test whether the pair is an equilibrium at the midpoint, and keep the half that contains the change. For Defect against Defect the result is 0.4636476, and for Q against Q it is 0.6847192, each stable to seven digits when the grid is refined from 10 by 10 up to 120 by 120.",
          "These numbers are recognisable. The first equals the arcsine of the square root of one fifth, 0.4636476, which is a value I recall from the original paper as the point where the classical equilibrium is lost, cited from memory. The lab's value agrees to nine digits. The second equals the arcsine of the square root of two fifths, 0.6847192, and the match is to nine digits as well. I did not derive that second expression and I did not recall it from the literature: it is a pattern I noticed in the numbers, and I label it as an observation, not a result. The Python script in the last guide prints both comparisons.",
        ],
      },
      {
        h: "What the middle regime looks like",
        p: [
          "Take γ = 0.5, which is between the two thresholds. Defect against Defect pays 1 each and a player who deviates to a suitable move gains up to 0.149. Q against Q pays 3 each and a player who deviates gains up to 0.851. Both pairs are unstable, but the second is far more unstable than the first. At γ = 0.6 the gains are 0.594 and 0.406, and the order has reversed. The two curves cross between 0.5 and 0.6. In that range the lab shows that no symmetric pair of these two moves is stable, and a different kind of equilibrium, such as one in which the players use different moves or randomise over several, would be needed. I did not search for one.",
        ],
      },
      {
        h: "The equilibrium is a property of the whole game",
        p: [
          "Three things shape these results. The payoff table: with different numbers the thresholds would move. The move family: with a smaller or larger family of moves, a deviation that helps could be missing or present. The lab's grid includes moves between the named ones, so it is a test against many possible deviations, but all of them belong to the two-angle family. And the referee's gate: the whole construction depends on the entangling gate being applied and undone, and on the players having no access to the entangled state beyond their own move.",
          "That last point is the one most often overlooked. The new equilibrium is an equilibrium of a different game, one with a different set of moves and a referee that entangles the qubits. It does not mean that two prisoners in the original dilemma would escape it by sharing entanglement. The fifth guide discusses what the result does and does not show.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Reading a zero gain as a proof that no deviation exists. It means none on the grid.",
          "Assuming that Q against Q is stable at every gamma. It is stable only above 0.6847.",
          "Assuming that Defect against Defect is lost the moment entanglement is added. It survives up to 0.4636.",
          "Missing the middle regime where neither pair is stable.",
          "Quoting a threshold without stating the move family.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Entanglement and equilibria tab, sweep gamma from 0 to 1.57 and watch both gains", href: "/quantum-game-theory-lab" },
      { label: "Guide: What the quantum advantage really is", href: "/quantum-game-theory-lab/what-the-quantum-advantage-really-is" },
      { label: "Guide: Reproduce the quantum game lab in Python", href: "/quantum-game-theory-lab/reproduce-the-quantum-game-lab-in-python" },
    ],
    faq: [
      { q: "What is the entanglement gamma?", a: "A number from 0 to pi over 2 that sets how strongly the referee's gate entangles the qubits. Zero is none and pi over 2 is maximal." },
      { q: "Is the threshold exact?", a: "It is found numerically to about ten digits and does not change when the grid is refined. It matches a closed form for the first threshold that I recall." },
      { q: "What happens in the middle range?", a: "Neither tested pair is an equilibrium. The lab does not look for others." },
      { q: "Does a different payoff table change this?", a: "Yes. The thresholds depend on the numbers in the table." },
      { q: "Could the players choose other moves?", a: "In principle. A larger set of moves could change which pairs are equilibria." },
    ],
    related: ["the-eisert-wilkens-lewenstein-quantum-prisoners-dilemma", "what-the-quantum-advantage-really-is", "reproduce-the-quantum-game-lab-in-python"],
  },
  {
    slug: "what-the-quantum-advantage-really-is",
    title: "What the quantum advantage really is",
    summary: "What the new equilibrium shows and does not show, how it depends on the moves allowed, a classical three-move table with the same equilibrium, and the objections raised in the literature.",
    minutes: 9,
    sections: [
      {
        h: "The headline result",
        p: [
          "The headline is that in the quantum Prisoner's Dilemma, with maximal entanglement, both players can reach the cooperative payoff of 3 each as an equilibrium, escaping the dilemma. The lab confirms the calculation: at γ = π/2, Q against Q pays 3 each and no move on the lab's grid gives a player more. But what does it mean? The question has a precise answer and it is narrower than the headline suggests.",
          "The new equilibrium belongs to a different game. The players have a larger set of moves, including Q, which has no classical counterpart in the original game. And a referee entangles their qubits before they move and undoes the entanglement afterwards, which the original game does not have. The result says that in this game the equilibrium is cooperative. It does not say that the original dilemma has been solved.",
        ],
      },
      {
        h: "Worked example: a classical game with the same equilibrium",
        p: [
          "Take the lab's payoff table at maximal entanglement, restricted to the three named moves, and read it as a plain classical game with three actions. Alice's payoffs, with Bob's in brackets, are: Cooperate against Cooperate, Defect and Q gives 3 (3), 0 (5) and 1 (1). Defect gives 5 (0), 1 (1) and 0 (5). Q gives 1 (1), 5 (0) and 3 (3). Check Q against Q. Alice's alternatives, with Bob playing Q, are Cooperate for 1 and Defect for 0, both below 3. By symmetry the same holds for Bob. So Q against Q is a pure equilibrium of this classical three-by-three game, with 3 each.",
          "That is my own observation from the lab's table, and it is limited to three moves. It shows that the equilibrium can arise in a purely classical game that has a third action with these payoffs. Whether such a game is a reasonable model of anything is another question. The point is that the cooperative outcome comes from the structure of the payoff table, which the entanglement and the extra move produce, and not from any property that classical games lack.",
          "As I recall, objections along these lines were made in the literature after the original paper: that the extension of the move set accounts for the result, and that a classical game with a suitably extended set of moves gives the same equilibrium. I recall comments by Benjamin and Hayden and a paper by van Enk and Pike making such arguments. Cited from memory, and I do not rely on their details. Proponents responded that the quantum construction produces the extended game naturally. I do not take a side. The lab's observation supports the narrower point that the equilibrium by itself does not require quantum mechanics.",
        ],
      },
      {
        h: "What is genuinely different",
        list: [
          "The extra moves come from a single construction with one parameter, not from an arbitrary list. At γ = 0 the game is exactly the classical one, and at larger γ it moves continuously toward the cooperative structure. That continuity is a feature of the quantum model.",
          "The referee has a role. In the classical game nobody sets up correlations between the two players' choices. Here the referee's entangling gate does. A classical referee could correlate the players' outcomes in other ways, such as a shared random signal, and the literature on correlated equilibrium, as I recall, studies exactly that. The lab does not cover it.",
          "Players are constrained to local moves. Each acts on only their own qubit, with no communication. That is the same restriction as in the classical game, and it is what keeps the comparison fair.",
        ],
      },
      {
        h: "What it does not show",
        list: [
          "That real prisoners, firms or countries could reach cooperation by sharing entangled qubits. No real situation is described by the construction.",
          "That quantum mechanics is needed to model cooperation. Many classical mechanisms achieve it: repetition, reputation, contracts, and a referee who offers a binding agreement.",
          "That the lab's grid covers every possible move. It covers a two-angle family, and the equilibrium is for that family.",
          "That the result is robust to every kind of noise. The noise tab uses only the simplest model, as the next guide explains.",
          "That the payoffs, which are 3, 0, 5 and 1, are special. Other tables behave differently.",
        ],
      },
      {
        h: "Why it is still worth studying",
        p: [
          "Quantum game theory is a research area, as I recall, in which people ask how strategic situations change when players or referees have access to quantum resources, and which results survive when the move set is held fixed. The lab's models are the simplest introduction to it. They show how a game is defined by its rules, including the referee's, and how small changes to the rules can change which outcomes are stable. That lesson applies in the classical world too, in the design of auctions and markets, which is called mechanism design in economics.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Saying that quantum mechanics solves the Prisoner's Dilemma. It changes the game.",
          "Dismissing the result as a trick. It is a clear demonstration of how the equilibrium depends on the move set.",
          "Forgetting the referee and the undoing of the gate.",
          "Comparing the quantum game with a classical game of only two moves.",
          "Treating the three-by-three table as a proof that no quantum effect exists. It shows the equilibrium alone does not need it.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Quantum Prisoner's Dilemma tab, read the payoff table at gamma 0 and gamma 1.57", href: "/quantum-game-theory-lab" },
      { label: "Guide: The Eisert, Wilkens and Lewenstein quantum Prisoner's Dilemma", href: "/quantum-game-theory-lab/the-eisert-wilkens-lewenstein-quantum-prisoners-dilemma" },
      { label: "Guide: Noise and measurement", href: "/quantum-game-theory-lab/noise-and-measurement" },
    ],
    faq: [
      { q: "Did the quantum version solve the dilemma?", a: "Not the original one. It defines a game with more moves and a referee, and in that game the cooperative outcome is an equilibrium." },
      { q: "Is the result trivial?", a: "No, but it is narrower than the headline. The equilibrium follows from the payoffs of the extended game." },
      { q: "What is a correlated equilibrium?", a: "An outcome that can be reached when a referee sends each player a signal, drawn from a shared distribution, and recommends a move. As I recall, it is a classical idea and can sometimes reproduce results attributed to entanglement." },
      { q: "Does this have practical use?", a: "I do not know of an established one. It is a conceptual study." },
      { q: "Where are the objections?", a: "In the comment and the follow-up papers listed in the sources, which I cite from memory." },
    ],
    related: ["entanglement-and-the-equilibrium-shift", "noise-and-measurement", "the-limits-of-quantum-games"],
  },
  {
    slug: "noise-and-measurement",
    title: "Noise and measurement",
    summary: "A simple noise model for the quantum game, how it changes payoffs and leaves the equilibrium in place, what finite measurements add, and what the model cannot say about real devices.",
    minutes: 8,
    sections: [
      {
        h: "The simplest noise",
        p: [
          "Real qubits do not follow the ideal circuit. They lose information to their surroundings, and gates are imperfect. The lab uses the simplest model that captures a loss of order: with probability p, the final state is replaced by a completely random one, in which each of the four outcomes has a chance of one quarter. With probability 1 − p nothing goes wrong. Physicists call this global depolarisation. It is one model among many, and a crude one, but it has the virtue that everything can be worked out by hand.",
          "Under this noise the chance of each outcome is (1 − p) times the noiseless chance plus p/4. A player's payoff is the average over outcomes, so it is (1 − p) times the noiseless payoff plus p times the plain average of the four payoffs. For Alice the plain average is (3 + 0 + 5 + 1)/4 = 2.25. For Bob it is the same, since the table is symmetric.",
        ],
        formula: [
          "payoff(p) = (1 - p) * payoff(0) + p * 2.25",
          "gain from a deviation(p) = (1 - p) * gain from the same deviation(0)",
        ],
      },
      {
        h: "Worked example: Q against Q with noise",
        p: [
          "Without noise, Q against Q at any gamma gives outcome 00 with probability 1, so each player gets 3. With p = 0.3 the chance of outcome 00 is 0.7 + 0.075 = 0.775, and each of the other three outcomes has chance 0.075. Alice's payoff is 0.775 × 3 + 0.075 × 0 + 0.075 × 5 + 0.075 × 1 = 2.325 + 0 + 0.375 + 0.075 = 2.775. The formula gives 0.7 × 3 + 0.3 × 2.25 = 2.1 + 0.675 = 2.775. They agree. The lab reports 2.775 and the independent Python script also prints 2.775.",
          "For Defect against Defect the noiseless payoff is 1, so with p = 0.3 it is 0.7 × 1 + 0.3 × 2.25 = 1.375. The noise raises it because the random outcomes sometimes land on a cooperative cell. At p = 1 both pairs give 2.25. The table gives these values for six noise levels. The payoff for Q against Q falls in a straight line from 3 to 2.25 and the payoff for Defect against Defect rises in a straight line from 1 to 2.25.",
        ],
        table: "noise",
      },
      {
        h: "Does the equilibrium survive?",
        p: [
          "Take any deviation. Its gain at noise p is (1 − p) times its gain at p = 0, since both the old and the new payoff are blends with the same constant 2.25 and the constant cancels in the difference. So a deviation that gives no gain without noise gives none with noise. Under this model, Q against Q stays an equilibrium at maximal entanglement for every p below 1, and at p = 1 every pair is trivially one because all payoffs are equal. The lab's last column shows this and the best gain is zero in every row.",
          "That is a result about this noise model. It does not say that the equilibrium survives real noise. Other models act differently: noise that affects each qubit separately, noise that is stronger for some gates than for others, or noise that favours one outcome, such as energy loss pushing qubits toward 0. For such models the payoffs are not a fixed blend, deviation gains need not scale uniformly, and the equilibrium could be lost or could move. I did not test them. The lab does not include them and I do not claim robustness beyond the model stated.",
        ],
      },
      {
        h: "Finite measurements",
        p: [
          "A real device does not report probabilities. It returns one outcome per run, and payoffs are averages over many runs. Take Q against Q at p = 0.3. The payoff of one run is 3, 0, 5 or 1 with chances 0.775, 0.075, 0.075 and 0.075. The mean is 2.775 and the standard deviation of one run, which I computed, is 1.107. To estimate the mean to within a standard error of 0.05 needs about (1.107/0.05)² = 490 runs. Without noise the outcome is always 3, the standard deviation is 0, and a single run suffices.",
          "This matters for the claim that a pair is an equilibrium. To test it on a device, one would compare the payoff of the pair with the payoff of deviations, and each comparison needs enough runs to see a gain. In the lab's model with p = 0.3, the gain from a deviation is scaled by 0.7, so gains are smaller and need more runs to see. For a deviation that would gain only 0.1 without noise, the noisy gain would be 0.07, and the standard error of 0.05 would not resolve it with 490 runs. This is my own arithmetic from the lab's numbers.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Concluding that the equilibrium survives noise in general because it does in one model.",
          "Reading the payoff of a noisy run as a probability. It is an average.",
          "Forgetting that a payoff measured from a finite number of runs has a standard error.",
          "Assuming noise always lowers the payoff of every pair. Defect against Defect rises here.",
          "Treating p as a physical error rate of a particular device. It is a model parameter.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Noise tab, set gamma to 1.57 and slide the noise from 0 to 1", href: "/quantum-game-theory-lab" },
      { label: "Quantum Noise Lab: other noise models in more detail", href: "/quantum-noise-lab" },
      { label: "Guide: The limits of quantum games", href: "/quantum-game-theory-lab/the-limits-of-quantum-games" },
    ],
    faq: [
      { q: "What is depolarisation?", a: "A noise process that replaces the state with a completely random one with some probability. The lab uses the global version on both qubits together." },
      { q: "Why does Defect against Defect improve under noise?", a: "Its noiseless payoff of 1 is below the average payoff of 2.25, and noise blends the two." },
      { q: "Is the lab's noise realistic?", a: "No. It is a simple model chosen so that results can be worked out exactly." },
      { q: "How many runs would an experiment need?", a: "About 490 for a standard error of 0.05 at p = 0.3 for the Q against Q pair, by my own calculation. Other settings need different numbers." },
      { q: "Does noise break the equilibrium?", a: "Not in the lab's model, except trivially at p = 1. In other models it could." },
    ],
    related: ["what-the-quantum-advantage-really-is", "the-limits-of-quantum-games", "reproduce-the-quantum-game-lab-in-python"],
  },
  {
    slug: "the-limits-of-quantum-games",
    title: "The limits of quantum games",
    summary: "What the lab covers and leaves out, the questions to ask of any quantum game claim, what the classical alternatives for cooperation are, and how to read the small experiments reported in the literature.",
    minutes: 8,
    sections: [
      {
        h: "What the lab covers",
        p: [
          "The lab covers four things. Exact pure and mixed equilibria of four classical two-by-two games. One quantum game, the Prisoner's Dilemma in the Eisert, Wilkens and Lewenstein form, with its payoffs for any pair of moves in a two-angle family and any entanglement from none to maximal. An equilibrium test on a grid of moves, with the two thresholds for the pairs Defect and Defect and Q and Q. And one simple noise model. Each of these is computed exactly and was checked against an independent implementation.",
          "It leaves out a great deal. There are no games with more than two players or more than two actions. There is no repeated play, where the same game is played many times and reputation matters. There are no mixed strategies in the quantum game, and no search for equilibria other than the two tested pairs. There are no hardware effects beyond the single noise model. And there is no data on human behaviour. The list is long on purpose, since the claims in this area are easily overstated.",
        ],
      },
      {
        h: "Questions for any quantum game claim",
        list: [
          "What are the players' moves, and is the family restricted? A bigger family changes which outcomes are equilibria.",
          "What does the referee do? Entangling and disentangling gates are part of the rules.",
          "What is the classical baseline, with the same payoffs and the same freedom to randomise or correlate?",
          "Is the claim about an equilibrium, a payoff, or a speed? These are different things.",
          "How was the equilibrium checked: against all moves, or against a grid or a family?",
          "Is noise included, and by what model?",
          "Has it been run on a device, and how many runs were taken?",
        ],
      },
      {
        h: "Size of the move set",
        p: [
          "A classical player in the Prisoner's Dilemma has two pure moves, and a mixed strategy adds one more number, the probability of cooperating, so the player picks a point on a line. A player in the quantum construction picks two angles, a point on a surface, and in the lab's test the grid has 628 candidate moves, of which only 3 are named. A fair comparison between a classical and a quantum game must say how large each set of moves is, since enlarging it, in either world, can change the equilibria. The lab does not compare classical games with equal sets of moves, apart from the single three-move table of the fifth guide.",
        ],
      },
      {
        h: "Classical routes to cooperation",
        p: [
          "People and organisations escape the Prisoner's Dilemma in many ways that need no quantum mechanics. Repetition is the best known: if the game is played again and again, a player who defects can be punished later, and cooperation can be an equilibrium of the repeated game. I recall this as a standard result in game theory, the folk theorem, and I cite it from memory. Reputation and communication help. Binding contracts change the payoffs directly by adding a penalty for defecting. A trusted referee who recommends moves can produce correlated equilibria, which can include outcomes with higher payoffs than any of the pure or mixed equilibria of the original game.",
          "These mechanisms are the real competition for any claim that a quantum game improves outcomes. The lab does not implement them, but the classical three-by-three observation of the fifth guide shows the principle in the smallest case: an enlarged set of actions can create a cooperative equilibrium without anything quantum.",
        ],
      },
      {
        h: "Worked example: what a contract does",
        p: [
          "Add a penalty of 3 to the payoff of any player who defects while the other cooperates, as if a binding contract were in force. In the Prisoner's Dilemma, a lone defector's 5 becomes 2. Now check the first player's choice when the second cooperates: cooperate pays 3 and defect pays 2, so cooperating is better. When the second defects, cooperate pays 0 and defect pays 1, so defecting is better. There is no longer a dominant strategy. The pair of cooperations is an equilibrium: each gets 3, and switching to defect would give 2. The pair of defections is also an equilibrium, with 1 each, since switching to cooperate gives 0. So the contract creates a second, cooperative equilibrium, without any quantum mechanics.",
          "This is a plain classical change of the rules, comparable in kind to the quantum construction's change of the rules, and it gives a result with the same flavour. That does not make the quantum construction uninteresting. It shows what kind of thing it is: a change to the game that creates a new stable outcome. The interest lies in which changes quantum mechanics makes natural, and that is a research question the lab cannot settle.",
        ],
      },
      {
        h: "Experiments in the literature",
        p: [
          "As I recall, there are small experiments that implemented the quantum Prisoner's Dilemma on a nuclear-magnetic-resonance system and on optical setups, with two qubits and a handful of settings. Cited from memory, and I do not recall their numbers. Experiments of this kind are best read as demonstrations that the circuit can be run and that the measured payoffs match the calculated ones. They do not test any claim about behaviour, since nothing in them is a decision-maker. If you read one, check how many runs were taken, what the measured payoffs were, and whether the deviations that would break the equilibrium were tested or only the pair itself.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Reading a game-theory paper's quantum language as evidence of a real-world mechanism.",
          "Comparing with only the simplest classical baseline.",
          "Believing an experiment on two qubits shows how strategic agents behave.",
          "Assuming that a lab model with one noise type covers real devices.",
          "Forgetting that every game is defined by its rules, and that the rules are the part that changed.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Classical 2 by 2 games tab, compare the Prisoner's Dilemma with the Stag Hunt", href: "/quantum-game-theory-lab" },
      { label: "Guide: What the quantum advantage really is", href: "/quantum-game-theory-lab/what-the-quantum-advantage-really-is" },
      { label: "Future: benchmarking and verification", href: "/future/benchmarking-verification-future" },
    ],
    faq: [
      { q: "Is quantum game theory useful?", a: "As a way of studying how rules and resources shape stable outcomes, yes. As a source of practical applications, I do not know of an established one." },
      { q: "What is the folk theorem?", a: "As I recall, a family of results saying that in infinitely repeated games many outcomes, including cooperative ones, can be equilibria. Cited from memory." },
      { q: "What is a correlated equilibrium?", a: "A distribution over move pairs, from which a referee draws and privately recommends each player a move, such that no player gains by ignoring it." },
      { q: "Does the contract example prove the quantum result is trivial?", a: "No. It shows that changing the rules can create cooperative equilibria in classical games too, which puts the quantum result in context." },
      { q: "Where can I read more?", a: "The sources list the original paper, comments on it and a small experiment, all cited from memory." },
    ],
    related: ["what-the-quantum-advantage-really-is", "noise-and-measurement", "reproduce-the-quantum-game-lab-in-python"],
  },
  {
    slug: "reproduce-the-quantum-game-lab-in-python",
    title: "Reproduce the quantum game lab in Python",
    summary: "A NumPy and SciPy script that builds the entangling gate from a matrix exponential, prints the payoff tables at two entanglement values, finds both equilibrium thresholds by bisection and tests the noise model, with the real output explained.",
    minutes: 9,
    sections: [
      {
        h: "What the script does",
        p: [
          "The script uses NumPy and SciPy's matrix exponential. It builds the entangling gate J as the exponential of i gamma over two times the matrix D tensor D, builds the one-qubit moves from their two angles, and plays the game by applying J, the two moves, and the inverse of J to |00>. It prints the payoffs of every pair among Cooperate, Defect and Q at gamma = 0 and gamma = π/2. It then tries a grid of 25 by 25 moves plus the three named ones as deviations, finds the two thresholds by bisection, and checks the noise model at three values of p.",
          "I ran it exactly as printed and copied the output without editing. It is written independently of the lab's TypeScript. The lab writes the entangling gate in closed form, cosine and sine, and works with complex numbers by hand. The script uses a general matrix exponential and complex arrays. The two agreed to 1.3 times 10^−15 in outcome probabilities and payoffs for six entanglement values and six random pairs of moves, and gave the same two thresholds to 16 digits on the same grid.",
        ],
      },
      {
        h: "The script",
        code: DEMO,
      },
      {
        h: "What I got",
        code: OUT,
        p: [
          "The first block is the payoff table at γ = 0. Each row lists, for Alice's move, the pair of payoffs against Bob's Cooperate, Defect and Q. The rows for Cooperate and Q are identical, so Q is not a new move without entanglement, as the third guide showed. The second block, at γ = π/2, matches the lab's second table: Q against Q is 3 and 3, Q against Defect is 5 and 0, and Cooperate against Q is 1 and 1.",
          "The two threshold lines print 0.463648 and 0.684719, next to the arcsine of the square root of 1/5 and of 2/5, which agree to the six digits shown. In the lab these are 0.4636 and 0.6847 on its own grid. The first expression I recall from the original paper, cited from memory. The second is a pattern I noticed, and the script shows only that the numbers agree. The last three lines test the noise model at p of 0, 0.3 and 1: the payoff of Q against Q is 3, 2.775 and 2.25 and the best deviation gain is zero each time, the values of the sixth guide.",
        ],
      },
      {
        h: "How each part works",
        p: [
          "The gate. The matrix D has rows (0, 1) and (−1, 0). The Kronecker product of D with itself is a four-by-four matrix, and its exponential with the factor i gamma over two is the entangling gate. Because the square of that matrix is the identity, the exponential has the closed form that the lab uses. The script does not use it, which makes it a real independent check of the algebra in the third guide.",
          "The moves. Each is a two-by-two matrix with entries built from cosines and sines of the angles and complex phases. The state is a vector of four complex numbers, ordered 00, 01, 10 and 11, and the Kronecker product places Alice's qubit first. The payoff vectors list the payoff for each outcome in the same order: 3, 0, 5, 1 for Alice and 3, 5, 0, 1 for Bob.",
          "The deviation test. For a pair in which both players use the same move, the function plays every grid move against it as Alice and takes the largest gain over the pair's own payoff. By symmetry of the game, Bob's gain is the same, which the lab confirms by computing both. The bisection function halves an interval of gamma, tests the equilibrium condition at the midpoint, and keeps the half where it changes. It assumes the pair is an equilibrium at one end and not the other, which the output of the lab confirms. The noise model blends the outcome probabilities with the uniform one, exactly as in the sixth guide.",
        ],
      },
      {
        h: "Checks you can run",
        p: [
          "Change the grid to 12 by 12 or 50 by 50 and rerun the thresholds. The lab's table gave identical thresholds for grids from 10 by 10 to 120 by 120. The printed script uses 24, and I did not rerun it at the other sizes.",
          "Change the payoff vectors, for example to 4, 0, 6, 1 for Alice, with Bob's mirror image, and see where the two thresholds go. I did not run this, and I would not guess the closed forms. If you find a pattern, treat it as an observation.",
          "Add a move of your own, such as θ = π/2 and φ = 0, to the list of named moves and print its payoffs against the others.",
        ],
      },
      {
        h: "Extending it",
        list: [
          "Replace the global noise by independent noise on each qubit and see whether the equilibrium survives. I did not do this.",
          "Add a third strategy parameter to the move family and see whether the equilibrium regions change.",
          "Implement a classical correlated equilibrium for the Prisoner's Dilemma, with a referee who recommends moves, and compare its payoffs with the quantum game.",
          "Try another payoff table, such as Chicken, in the quantum construction.",
          "Estimate payoffs from simulated runs instead of exact probabilities and see how many are needed.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Getting the order of the outcomes wrong. The script uses 00, 01, 10, 11 with Alice first.",
          "Forgetting the inverse of J. Without it the game is not the classical one at gamma = 0.",
          "Using strategies outside the angle ranges and mixing them with the grid.",
          "Reading the bisection result as exact. It is accurate to the tolerance and the grid.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: compare the two payoff tables with the Quantum Prisoner's Dilemma tab", href: "/quantum-game-theory-lab" },
      { label: "Lab: compare the thresholds with the Entanglement and equilibria tab", href: "/quantum-game-theory-lab" },
      { label: "Guide: Entanglement and the equilibrium shift", href: "/quantum-game-theory-lab/entanglement-and-the-equilibrium-shift" },
    ],
    faq: [
      { q: "Do I need a quantum library?", a: "No. NumPy and SciPy's matrix exponential are enough." },
      { q: "How long does it take?", a: "About a minute, mostly in the bisection loops, which test a grid of 628 moves at each step." },
      { q: "Will I get the same numbers?", a: "Yes. Nothing in the script is random." },
      { q: "Why compare with arcsine formulas?", a: "To show that the numerical thresholds match closed forms. One I recall from the literature and the other I noticed in the numbers." },
      { q: "Can I change the number of players?", a: "Not without rewriting the construction. The script is for two players and two qubits." },
    ],
    related: ["entanglement-and-the-equilibrium-shift", "noise-and-measurement", "the-eisert-wilkens-lewenstein-quantum-prisoners-dilemma"],
  },
];

export function getGuide(slug: string): GmGuide | undefined {
  return guides.find((g) => g.slug === slug);
}
