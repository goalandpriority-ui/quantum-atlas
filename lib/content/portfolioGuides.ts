export const PORTFOLIO_REVIEWED = "December 2026";

export type PfSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  code?: string;
  table?: "assets" | "subsets" | "grid" | "size" | "encoded" | "frontier";
};

export type PfGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: PfSection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: { label: string; note: string; href?: string }[] = [
  { label: "H. Markowitz, “Portfolio selection,” Journal of Finance (1952)", note: "As I recall, the paper that framed portfolio choice as a trade-off between expected return and variance. Cited from memory." },
  { label: "A. Lucas, “Ising formulations of many NP problems,” Frontiers in Physics (2014)", note: "As I recall, a survey of how combinatorial problems are written as Ising energies, including penalty constructions. Cited from memory." },
  { label: "M. Rosenberg and coauthors, “Solving the optimal trading trajectory problem using a quantum annealer” (2016)", note: "As I recall, an early study of a finance problem on an annealer. I mention it only as an example of the genre and do not rely on its results. Cited from memory." },
  { label: "D. Venturelli and A. Kondratyev, “Reverse quantum annealing approach to portfolio optimization problems,” Quantum Machine Intelligence (2019)", note: "As I recall, an annealing study of a discretised portfolio problem. I do not rely on its results. Cited from memory." },
  { label: "R. O. Michaud, “The Markowitz optimization enigma: is optimized optimal?” Financial Analysts Journal (1989)", note: "As I recall, an argument that optimisers magnify errors in estimated inputs. Cited from memory." },
  { label: "S. Boyd and L. Vandenberghe, Convex Optimization (Cambridge University Press, 2004)", note: "As I recall, a standard text that covers quadratic programs and why convex problems are tractable. Cited from memory." },
];
const DEMO = `import itertools
import numpy as np
from scipy.optimize import minimize

mu = np.array([0.06, 0.08, 0.10, 0.12, 0.07, 0.15])
sigma = np.array([0.10, 0.14, 0.18, 0.22, 0.12, 0.30])
load = np.array([0.6, 0.5, 0.7, 0.65, 0.4, 0.55])
rho = np.outer(load, load)
np.fill_diagonal(rho, 1.0)
S = np.outer(sigma, sigma) * rho
n = 6
q = 3.0

def cost(w):
    return q * w @ S @ w - mu @ w

# 1. the best possible long-only, fully invested portfolio (a convex problem)
res = minimize(cost, np.ones(n) / n, method="SLSQP", bounds=[(0, 1)] * n,
               constraints=[{"type": "eq", "fun": lambda w: w.sum() - 1}],
               options={"ftol": 1e-14, "maxiter": 1000})
print("best long-only cost", round(res.fun, 5), "weights", np.round(res.x, 3))

# 2. best equal-weight subset of each size, and the smallest penalty for exactly K assets
def eq(mask):
    w = np.array([(mask >> i) & 1 for i in range(n)], float)
    return w / w.sum() if w.sum() else w

best = {}
for K in range(1, n + 1):
    cands = [(cost(eq(m)), m) for m in range(1, 1 << n) if bin(m).count("1") == K]
    best[K] = min(cands)
for K in range(1, n + 1):
    need = 0.0
    for m in range(1 << n):
        d = bin(m).count("1") - K
        if d == 0:
            continue
        o = 0.0 if m == 0 else cost(eq(m))
        need = max(need, (best[K][0] - o) / d ** 2)
    letters = "".join("ABCDEF"[i] for i in range(n) if (best[K][1] >> i) & 1)
    print("K", K, "best", letters, "cost", round(best[K][0], 5), "smallest penalty", round(need, 5))

# 3. best allocation of T units of 1/T, trying every allocation
def grid(T):
    top, arg = 1e9, None
    for c in itertools.product(range(T + 1), repeat=n - 1):
        if sum(c) <= T:
            w = np.array(list(c) + [T - sum(c)]) / T
            v = cost(w)
            if v < top:
                top, arg = v, w
    return top, arg
for T in (4, 6, 8):
    v, w = grid(T)
    print("T", T, "best grid cost", round(v, 5), "units", np.round(w * T).astype(int))

# 4. the same problem on 12 qubits, two bits per asset, six units, budget penalty
U = 6
def ground(lam):
    top, arg = 1e9, None
    for m in range(1 << (2 * n)):
        u = np.array([((m >> (2 * i)) & 1) + 2 * ((m >> (2 * i + 1)) & 1) for i in range(n)], float)
        e = cost(u / U) + lam * (u.sum() - U) ** 2
        if e < top - 1e-12:
            top, arg = e, u
    return arg
for lam in (0.0015, 0.0045):
    u = ground(lam)
    print("penalty", lam, "units", u.astype(int), "spent", int(u.sum()))`;

const OUT = `best long-only cost -0.05615 weights [0.136 0.226 0.106 0.129 0.297 0.106]
K 1 best A cost -0.03 smallest penalty 0.01446
K 2 best BE cost -0.04446 smallest penalty 0.00459
K 3 best BCE cost -0.04905 smallest penalty 0.00267
K 4 best ABDE cost -0.05171 smallest penalty 0.00107
K 5 best ABDEF cost -0.05279 smallest penalty 0.00096
K 6 best ABCDEF cost -0.05375 smallest penalty 0.0
T 4 best grid cost -0.05171 units [1 1 0 1 1 0]
T 6 best grid cost -0.05455 units [1 1 0 1 2 1]
T 8 best grid cost -0.05592 units [1 2 1 1 2 1]
penalty 0.0015 units [1 2 0 1 2 1] spent 7
penalty 0.0045 units [1 1 0 1 2 1] spent 6`;

export const guides: PfGuide[] = [
  {
    slug: "mean-variance-portfolios-in-plain-words",
    title: "Mean-variance portfolios in plain words",
    summary: "Expected return, risk as variance, why mixing assets removes some risk, a two-asset hand calculation and a six-asset case, and the single cost function the lab minimises.",
    minutes: 7,
    sections: [
      {
        h: "Two numbers per portfolio",
        p: [
          "A portfolio is a way of splitting a fixed amount of money across several assets. The weights are the shares, and they add up to one. In the mean-variance view, associated with Markowitz's 1952 paper, as I recall, a portfolio is described by only two numbers. The first is its expected return, the weighted average of the assets' expected returns. The second is its risk, measured as the variance of its return, or equivalently the volatility, which is the square root of the variance. A good portfolio has a high expected return and a low volatility, and the two usually pull against each other.",
          "The lab uses six made-up assets. They are labelled A to F, with expected returns from 6 to 15 percent and volatilities from 10 to 30 percent, higher returns going with higher risk. They are not real securities and the numbers are not forecasts. All six are positively correlated through a single common factor, which stands in for the market as a whole. The correlation between two assets is the product of their loadings on that factor, so for A and B, with loadings of 0.6 and 0.5, it is 0.30.",
        ],
        table: "assets",
      },
      {
        h: "Why mixing helps",
        p: [
          "The variance of a mix is not the average of the variances. For two assets with weights w_1 and w_2, it is w_1² σ_1² + w_2² σ_2² + 2 w_1 w_2 ρ σ_1 σ_2, where ρ is the correlation. The last term is where the benefit lives: when ρ is below 1, it is smaller than it would be if the assets moved in lockstep, and the mix is less risky than the average of its parts.",
          "Work it through for assets A and B held in equal parts. Their volatilities are 10 and 14 percent and their correlation is 0.30. The variance is 0.25 × 0.01 + 0.25 × 0.0196 + 2 × 0.25 × 0.30 × 0.10 × 0.14 = 0.0025 + 0.0049 + 0.0021 = 0.0095. The volatility is the square root, 9.75 percent. The average of the two volatilities is 12 percent, so mixing has removed 2.25 percentage points of risk. The expected return is the average, 7 percent. The mix is less volatile than either asset alone, and has a return between the two.",
          "Now take all six assets in equal parts. The lab gives an expected return of 9.67 percent and a volatility of 11.96 percent. The average volatility of the six is 17.67 percent, so mixing removes about 5.7 points. It does not remove more because the common factor affects every asset: that part of the risk cannot be diversified away by holding more of them. This is the reason the lab's first tab reports the average volatility of the parts beside the volatility of the mix.",
        ],
      },
      {
        h: "One cost function",
        p: [
          "To compare portfolios with one number, the lab combines the two. The cost is q times the variance minus the expected return, where q is a risk-aversion parameter. A larger q punishes risk more heavily and favours cautious portfolios. A smaller q favours return. The best portfolio for a given q is the one with the lowest cost, and as q varies from small to large, the best portfolio traces out a curve of the best available trade-offs, which the sixth guide discusses.",
          "For the six assets in equal parts and q = 3, the variance is 0.1196 squared, 0.0143, so the cost is 3 × 0.0143 − 0.0967 = −0.0537. The lab gives −0.05375. The negative sign only reflects that the return term exceeds the risk term, and the cost is meaningful only in comparison with other portfolios, not on its own. The units of q are a matter of convention, and a value of 3 has no special significance.",
        ],
        formula: [
          "variance = sum_ij  w_i w_j sigma_i sigma_j rho_ij",
          "cost(w) = q * variance(w) - expected_return(w)",
        ],
      },
      {
        h: "Reading the lab's correlations",
        p: [
          "Because every correlation in the lab is the product of two loadings, the pairs run from 0.20, between B and E whose loadings are 0.5 and 0.4, to 0.455, between C and D whose loadings are 0.7 and 0.65. No pair is close to zero. That is a deliberate feature of the example and a common one in real markets, where many assets respond to the same broad influences. It means that no combination of these six can remove the common part of the risk, only the part that is specific to each asset. The covariance entries make this concrete: the covariance of A and B is 0.30 × 0.10 × 0.14 = 0.0042, which is their correlation of 0.30 times the product of their volatilities, 0.014.",
          "A real covariance matrix is estimated from past returns and has its own uncertainty. The lab skips that step. Its matrix is exact by construction, which is convenient for checking code and misleading as a picture of practice.",
        ],
      },
      {
        h: "What this model leaves out",
        list: [
          "Expected returns and covariances are estimates. In practice they are noisy, and small errors in them can change the best portfolio a great deal. The seventh guide returns to this.",
          "Risk is measured by variance, which treats a surprise gain like a surprise loss. Other measures exist.",
          "There are no trading costs, taxes, minimum lot sizes or limits on any one holding, except where the lab adds them as an example.",
          "The model looks at one period. Real investing continues over time.",
          "The data are synthetic. The lab teaches the structure of the problem and says nothing about any market.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Reading the cost as a return or a profit. It is a score for comparison.",
          "Assuming that more assets always means much less risk. A common factor limits the benefit.",
          "Treating the six assets as a recommendation. They are an invented example.",
          "Using volatility and variance interchangeably when comparing numbers. One is the square root of the other.",
          "Forgetting that the correlation of 0.30 for A and B is built from loadings and is not an independent input.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Assets and risk tab, tick A and B only and read the volatility of the mix", href: "/portfolio-optimization-lab" },
      { label: "Guide: The convex problem is already easy", href: "/portfolio-optimization-lab/the-convex-problem-is-already-easy" },
      { label: "Ising and QUBO Lab: how a cost over bits is written", href: "/ising-qubo-lab" },
    ],
    faq: [
      { q: "Why variance and not another measure of risk?", a: "It is the classical choice, it leads to a quadratic cost that is easy to analyse, and it is what a QUBO can express directly. Other measures need different models." },
      { q: "Where do the lab's numbers come from?", a: "I chose them. They are plausible in scale but are not estimates from any data." },
      { q: "What is a risk-aversion parameter?", a: "A weight that sets how much one unit of variance is worth against one unit of expected return." },
      { q: "Can the volatility of a mix be below every asset's volatility?", a: "Yes, when correlations are low enough. With the lab's correlations, subset ABE reaches 8.5 percent, below any single asset's 10 percent." },
      { q: "Is the equal-weight portfolio optimal?", a: "No. At q = 3 the best long-only portfolio has a cost of −0.05615 against −0.05375 for equal weights." },
    ],
    related: ["the-convex-problem-is-already-easy", "choosing-k-assets-as-a-qubo", "the-frontier-and-what-an-answer-means"],
  },
  {
    slug: "the-convex-problem-is-already-easy",
    title: "The convex problem is already easy",
    summary: "Why choosing continuous weights for a mean-variance portfolio is a convex problem that a classical computer solves quickly, what the lab's best weights look like at three risk levels, and where a QUBO form first becomes necessary.",
    minutes: 8,
    sections: [
      {
        h: "A problem without traps",
        p: [
          "If the weights can be any non-negative numbers that sum to one, the cost q × variance − return is a smooth bowl. Variance is a quadratic function of the weights with a positive semi-definite matrix, which means that its graph curves upward in every direction, and subtracting a linear return term does not change that. A function of this kind is called convex, and a convex function has no local minimum that is not also the global one. Any method that keeps moving downhill ends at the best answer.",
          "This is the main reason the unconstrained version of the problem is not a good showcase for quantum computing. As I recall from the optimisation literature, convex quadratic problems can be solved in polynomial time by interior-point methods, and software for them handles thousands of variables routinely. Cited from memory. The lab has only six variables and finds the best weights with a short projected-gradient loop, which I checked against SciPy's SLSQP optimiser. The two agree to 10^−15 in the cost at all three risk levels I tried.",
        ],
      },
      {
        h: "Worked example: three levels of caution",
        p: [
          "At q = 1, which favours return, the best long-only portfolio puts nothing in A or E and holds 7 percent in B, 19 percent in C, 38 percent in D and 36 percent in F. Its expected return is 12.4 percent and its volatility 18.2 percent. At q = 3 it spreads out: 14 percent in A, 23 in B, 11 in C, 13 in D, 30 in E and 11 in F, with a return of 8.9 percent and a volatility of 10.5 percent, and a cost of −0.05615. At q = 8, which favours safety, it holds 38 percent in A, 21 in B, 4 in C, 3 in D, 32 in E and 2 in F, with a return of 7.2 percent and a volatility of 8.5 percent. Percentages are rounded.",
          "Compare the q = 3 optimum with the equal-weight portfolio. Equal weights have a cost of −0.05375 and a volatility of 11.96 percent, against −0.05615 and 10.47 percent for the optimum. The optimum has lower risk and a slightly lower return, 8.9 against 9.67 percent, and a better overall cost. That is what optimising buys here: a small improvement in the score, mostly by shifting weight from A, C, D and F toward B and E.",
          "The pattern across q is the expected one. As q rises, the weight on the high-volatility assets C, D and F falls, from 19, 38 and 36 percent at q = 1 to 4, 3 and 2 percent at q = 8, while the weight on A and E rises. B holds 7, 23 and 21 percent at the three levels, so it does not move in one direction. At q = 1, two assets get no weight at all. This is a feature of the long-only constraint: when the best unconstrained weight would be negative, the constrained answer is zero.",
        ],
      },
      {
        h: "What a quantum computer would be for",
        p: [
          "None of the above needs a quantum computer, and the lab's grid and QUBO tabs are not trying to beat it. They show what happens when the problem is changed so that the smooth bowl disappears. The usual changes are integer constraints: hold exactly K assets, trade only in whole lots, pay a fixed fee for each asset held, or hold at least a minimum amount or none. Each makes the set of allowed portfolios a scattered set of points instead of a smooth region, and the problem is no longer convex.",
          "As I recall, adding a limit on the number of assets held makes the problem hard in general, in the sense of NP-hard, though practical solvers handle moderate sizes. Cited from memory. That is the setting in which the Ising and QUBO form, and with it quantum annealing and QAOA, enters the discussion. Whether those methods help is a separate question that the seventh guide takes up, and the lab does not answer it.",
        ],
      },
      {
        h: "A note on shorting",
        p: [
          "If weights may be negative, which means selling an asset short, and the only rule is that they sum to one, the minimum-variance portfolio has a closed form using the inverse of the covariance matrix. I computed it for the six assets: the weights are about 53 percent in A, 20 in B, 33 in E, and small negative holdings of about −3 percent in D and F and −0.1 percent in C, with a volatility of 8.08 percent. This is below the 8.46 percent of the q = 8 long-only portfolio, because the short positions give extra freedom. The lab does not implement shorting and I mention the number only to show that the constraint matters.",
        ],
      },
      {
        h: "How the lab finds the optimum",
        p: [
          "The lab uses projected gradient descent. At each step it moves the weights against the gradient of the cost, which is 2 q Σ w − μ, and then projects the result back onto the set of non-negative weights that sum to one, by sorting the values and subtracting the right threshold. The step size is one over 2 q L, where L is the largest absolute row sum of the covariance matrix, a safe bound on how sharply the cost curves. It runs 20,000 steps, far more than six assets need. Because the cost is convex, the result does not depend on the starting point.",
          "The independent check used SciPy's SLSQP routine with the same constraints. The two optimisers differ in method, and agree in the cost to about 10^−15 at three risk levels, which makes a coding error unlikely. They cannot detect a mistake in the model itself, since both use the same covariance and returns.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Assuming that every portfolio problem is hard because it involves many assets. The basic problem is convex and fast to solve.",
          "Comparing a quantum method with a grid search when a convex solver is the real baseline.",
          "Forgetting that the long-only constraint is what pushes some weights to zero.",
          "Reading the weights as advice. The inputs are invented.",
          "Treating a smooth problem and an integer problem as the same difficulty.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Weights on a grid tab, read the best possible weights below the table", href: "/portfolio-optimization-lab" },
      { label: "Guide: Choosing K assets as a QUBO", href: "/portfolio-optimization-lab/choosing-k-assets-as-a-qubo" },
      { label: "Guide: Classical baselines and where a quantum method could matter", href: "/portfolio-optimization-lab/classical-baselines-and-where-a-quantum-method-could-matter" },
    ],
    faq: [
      { q: "What does convex mean here?", a: "A bowl-shaped cost with one lowest region and no other dips, so a downhill search cannot get stuck." },
      { q: "Why did the optimiser put zero in some assets at q = 1?", a: "The best unconstrained weights for those assets would be negative, and long-only portfolios cannot go below zero." },
      { q: "How was the lab's optimum checked?", a: "Against SciPy's SLSQP routine, with agreement to 1e-15 in cost at q of 1, 3 and 8, and the weights agreed to the digits shown." },
      { q: "Is the lab's optimiser fast?", a: "For six assets, yes. It uses 20,000 simple steps, which is more than enough." },
      { q: "Does the size of the problem make it hard?", a: "Not in the convex case. Thousands of assets are routine for classical solvers, as I recall." },
    ],
    related: ["mean-variance-portfolios-in-plain-words", "weights-on-a-grid-and-integer-units", "classical-baselines-and-where-a-quantum-method-could-matter"],
  },
  {
    slug: "choosing-k-assets-as-a-qubo",
    title: "Choosing K assets as a QUBO",
    summary: "Write the problem of holding exactly K assets in equal parts as a QUBO with a penalty, derive the smallest penalty that works from a hand argument, and check it on every subset size.",
    minutes: 8,
    sections: [
      {
        h: "The problem",
        p: [
          "Suppose an investor wants to hold exactly K of the six assets, in equal parts, and to minimise the cost q times variance minus return. With bits x_i that are 1 when asset i is held, each held asset has weight 1/K. The variance is (1/K²) times the sum over pairs of x_i x_j times the covariance of the two assets, and the expected return is (1/K) times the sum of x_i times the asset's return. Both are quadratic in the bits, so the cost is already a QUBO, except for the requirement that exactly K bits be 1.",
          "That requirement is added with a penalty, as in the Ising and QUBO Lab: lambda times the square of (the number of ones minus K). The full energy is q/K² times x^T Σ x, minus (1/K) times μ·x, plus lambda (Σ x − K)². Expanding the square, the diagonal entry for asset i is q Σ_ii/K² − μ_i/K + lambda (1 − 2K), the entry for each pair is 2 q Σ_ij/K² + 2 lambda, and the constant is lambda K². The lab builds exactly this matrix and finds its lowest-energy bit string by trying all 64 strings.",
        ],
        formula: [
          "E(x) = (q / K^2) x^T S x - (1 / K) mu . x + lambda (sum x - K)^2",
          "Q_ii = q S_ii / K^2 - mu_i / K + lambda (1 - 2K),   Q_ij = 2 q S_ij / K^2 + 2 lambda",
        ],
      },
      {
        h: "Worked example: K = 3",
        p: [
          "At q = 3 the best three-asset portfolio is B, C and E in equal parts. Its expected return is 8.33 percent, its volatility 10.69 percent, and its cost −0.04905. The best four-asset portfolio, A, B, D and E, has a cost of −0.05171, which is lower. So if the penalty is tiny, the minimum of the QUBO will not be a three-asset portfolio at all: the larger set wins on the objective, and the penalty must pay for the difference. Moving from three assets to four makes the count off by one, which costs lambda times 1 squared, so the penalty must be at least the gap, 0.05171 − 0.04905 = 0.00266.",
          "The lab finds the smallest working penalty to be 0.00267, which agrees within rounding of the costs I quoted. Below that, the lowest-energy string holds four assets or more. Above it, the lowest-energy string is BCE. The Python script in the last guide computes the same value independently, 0.00267, by checking every bit string.",
          "The table gives all six sizes. In every row the smallest penalty equals the cost advantage of the next larger size, within rounding: 0.01446 for K = 1, from −0.03000 to −0.04446, then 0.00459, 0.00267, 0.00107, 0.00096, and 0 for K = 6, where there is no larger size and removing assets only hurts. That the one-step move always binds is a property of this data and not a theorem. A general rule must check moves of two or more assets as well, and the lab's method does, by taking the largest over every bit string of the cost advantage divided by the square of the count error.",
        ],
        table: "subsets",
      },
      {
        h: "What the penalty does to the numbers",
        p: [
          "The penalty is small compared with the costs here, a few thousandths against a cost of about −0.05, so the QUBO's coefficients stay modest. That would change if the data were scaled differently: if variances were quoted in percent squared instead of decimals, every number in the objective would be 10,000 times larger, and so would the smallest penalty. The ratio between the penalty and the objective is what matters. The Ising and QUBO Lab shows how a penalty that is far too large widens the range of coefficients.",
          "A second effect concerns the energy gaps. With a penalty barely above the smallest working value, the best legal portfolio is only just below the best illegal one, and any noise in a solver can flip the choice. With a larger penalty the gap grows but the objective's differences shrink in comparison. The usual practice is to pick a value comfortably above the smallest and check the result.",
        ],
      },
      {
        h: "How the answer is read",
        p: [
          "The answer is a set of assets and not a set of weights: the lab fixes equal weights. That is a restriction, and it costs something. At q = 3 the best equal-weight portfolio of four assets has a cost of −0.05171, while the best possible long-only portfolio has −0.05615. The difference, 0.00444, is the price of equal weights. The fourth guide lets the weights vary on a grid.",
          "The bit string must also be decoded and checked. Counting the ones and confirming that it equals K is the minimum. The lab shows the count and marks the string as illegal when the penalty is too small.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Setting the penalty by guess and not checking the count of assets in the result.",
          "Forgetting the division by K squared and K when building the matrix.",
          "Using a different scale of q or of returns and keeping the old penalty.",
          "Comparing a QUBO's lowest energy with the portfolio's cost without adding the constant lambda K squared. At a legal bit string the penalty is zero, so the two agree only when the constant is included.",
          "Treating the best equal-weight subset as the best portfolio of that size. Unequal weights can do better.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Choose K assets tab, set K to 3 and move the penalty across 0.00267", href: "/portfolio-optimization-lab" },
      { label: "Ising and QUBO Lab: constraints as penalties on a simpler problem", href: "/ising-qubo-lab" },
      { label: "Guide: Weights on a grid and integer units", href: "/portfolio-optimization-lab/weights-on-a-grid-and-integer-units" },
    ],
    faq: [
      { q: "Why equal weights?", a: "It keeps the problem purely about which assets to hold. Letting the weights vary needs more bits, as the later guides show." },
      { q: "Why does K = 6 need no penalty?", a: "Holding all six is the only way to have six assets, and holding fewer is worse on the objective, so the minimum is legal for any non-negative penalty." },
      { q: "Is the smallest penalty unique?", a: "It is the smallest value at which the lowest-energy string is legal. Any larger value also works for this data." },
      { q: "Can the penalty be derived without trying every string?", a: "In this data a hand argument gives it from the cost gaps between sizes. In general, bounds exist but they are looser than the exact value." },
      { q: "Does this scale to hundreds of assets?", a: "The QUBO form does, with a matrix of n squared entries. Finding its minimum is the hard part." },
    ],
    related: ["the-convex-problem-is-already-easy", "weights-on-a-grid-and-integer-units", "reproduce-the-portfolio-lab-in-python"],
  },
  {
    slug: "weights-on-a-grid-and-integer-units",
    title: "Weights on a grid and integer units",
    summary: "Let each asset take a whole number of units of 1/T, count the allocations, find the exact best for several T, and see why the best grid cost approaches the continuous optimum without improving at every step.",
    minutes: 8,
    sections: [
      {
        h: "From weights to units",
        p: [
          "Real portfolios are not continuous. Shares are bought in whole units, funds have minimum sizes, and an investor may prefer round fractions. A simple way to model this is to divide the budget into T equal units and let each asset hold a whole number of them, from zero up. Every unit must go somewhere and none can be borrowed. The weight of asset i is its unit count divided by T.",
          "The number of ways to split T units among six assets, allowing zero for any asset, is a standard count: it is the number of ways to choose 5 dividers among T + 5 places, written C(T + 5, 5). For T = 2 it is 21, for T = 4 it is 126, for T = 6 it is 462, for T = 8 it is 1,287, for T = 10 it is 3,003 and for T = 12 it is 6,188. The lab tries every allocation, so these are also the numbers of portfolios it checks. For six assets the counts are small. For 50 assets and T = 100 the count is C(149, 49), which I computed as about 7 times 10^39, and exhaustive search is not possible.",
        ],
      },
      {
        h: "Worked example: from T = 4 to T = 12",
        p: [
          "At q = 3 the best allocation with four units puts one unit each in A, B, D and E, which is equal weights on those four assets, with a cost of −0.05171. This is the same as the best equal-weight four-asset portfolio of the third guide, which it must be, since one unit each on four assets is that portfolio. With six units the best is 1, 1, 0, 1, 2, 1 for A to F, which is 17 percent each in A, B, D and F and 33 percent in E, with a cost of −0.05455. With eight units it is 1, 2, 1, 1, 2, 1 with a cost of −0.05592. With ten it is 2, 2, 1, 1, 3, 1, also −0.05592 to five decimals, and with twelve units it is 2, 3, 1, 2, 3, 1 with a cost of −0.05578.",
          "The best possible long-only cost is −0.05615. The gap from the best grid shrinks from 0.00444 at T = 4 to 0.00160 at T = 6 and 0.00023 at T = 8, then is about 0.00023 at T = 10 and 0.00037 at T = 12. The last step goes the wrong way. A grid of twelfths is finer than a grid of eighths, but it is not a refinement of it: the allocations of the grid of eighths, such as one eighth in A, are not multiples of one twelfth. The best point on the eighths grid has no counterpart on the twelfths grid, so the twelfths grid can be worse. Only grids where one T divides the other are nested: the grid of twelfths contains the grids of sixths, fourths, thirds and halves. This is why the lab says the cost does not fall at every step.",
        ],
        table: "grid",
      },
      {
        h: "Encoding units as bits",
        p: [
          "A quantum annealer or a QAOA circuit works on bits, so the unit counts must be written in binary. With two bits per asset, a unit count is x_0 + 2 x_1, which takes the values 0, 1, 2 or 3. Six assets then need twelve bits. The unit count of asset i appears in the cost through products of bits, and the cost is still quadratic, so it is still a QUBO. The rule that all units are spent adds a penalty on the square of the difference between the total and T, in the same way as the count of assets was constrained in the previous guide.",
          "Two limits come from the encoding. The cap: two bits allow at most three units per asset, which is half of six units. In the lab's best portfolios no asset needs more, so the cap does not bind, but it would for a portfolio that concentrates in a single asset. And the resolution: with T units the smallest change in a weight is 1/T, and more bits per asset or more units mean more qubits. The next guide counts them.",
        ],
      },
      {
        h: "What the grid teaches",
        p: [
          "Two things. First, discretising is cheap in accuracy: with eight units on six assets, the best allocation is within 0.00023 of the best possible in cost. That figure is small against typical errors in the inputs, as the seventh guide shows. Second, discretising is expensive in structure. The smooth bowl of the previous guide becomes a scattered set of points, the cost can have local minima on the grid, and the number of allocations grows with the number of assets as a power of T. A problem that was easy to solve exactly becomes one that is solved by search.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Assuming a finer grid always gives a lower cost. Only nested grids do.",
          "Counting allocations as if every asset could take any number of units. The total is fixed, which is why the count is a binomial coefficient.",
          "Forgetting the cap from the number of bits per asset.",
          "Treating the grid optimum as the best possible portfolio. It is the best on the grid.",
          "Using units without checking that the sum equals T.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Weights on a grid tab, slide T from 2 to 12 and watch the gap column", href: "/portfolio-optimization-lab" },
      { label: "Guide: Encoding the budget and counting qubits", href: "/portfolio-optimization-lab/encoding-the-budget-and-counting-qubits" },
      { label: "Guide: The convex problem is already easy", href: "/portfolio-optimization-lab/the-convex-problem-is-already-easy" },
    ],
    faq: [
      { q: "Why is the count a binomial coefficient?", a: "Splitting T units among six assets is the same as placing five dividers among T units, which is C(T + 5, 5) ways." },
      { q: "Is T = 8 special?", a: "No. It happens to give a cost within 0.00023 of the best. The result depends on the data and on q." },
      { q: "Does the lab allow short positions?", a: "No. Unit counts cannot be negative." },
      { q: "How are ties handled?", a: "The lab keeps the first allocation it finds at the lowest cost, with a small tolerance, and the table lists that one." },
      { q: "Why twelve bits for six assets?", a: "Two bits per asset, so each asset can hold zero to three units." },
    ],
    related: ["choosing-k-assets-as-a-qubo", "encoding-the-budget-and-counting-qubits", "the-frontier-and-what-an-answer-means"],
  },
  {
    slug: "encoding-the-budget-and-counting-qubits",
    title: "Encoding the budget and counting qubits",
    summary: "Put the six-unit allocation on twelve qubits, find the smallest budget penalty at three risk levels, see what the minimum looks like when the penalty is too small, and count qubits and pair terms for larger portfolios.",
    minutes: 8,
    sections: [
      {
        h: "The encoded problem",
        p: [
          "Each of the six assets gets two bits. Writing the unit count of asset i as u_i = x_i0 + 2 x_i1, the weight is u_i/6, and the six units must all be spent: the sum of the u_i equals 6. The cost is the usual q times variance minus return, with the weights replaced by u_i/6, plus a budget penalty lambda times the square of (the sum of the u_i minus 6). Everything is quadratic in the twelve bits, so the problem is a QUBO on twelve qubits with 66 pair terms, and 4,096 bit strings. The lab finds the lowest by trying all of them.",
          "Expanding the cost in bits requires a little care. Each product u_i u_j becomes a sum of products of bits with powers of two as coefficients. A term with a bit and itself collapses to the bit, since a bit is its own square. The lab's engine builds the full matrix from these rules and I checked it against an independent brute-force over all 4,096 strings in a separate script: the lowest energy and the unit counts agreed at all three penalties and both risk levels I tried, with energy differences of at most 10^−14.",
        ],
        table: "encoded",
      },
      {
        h: "Worked example: when the penalty is too small",
        p: [
          "At q = 3 the table gives a smallest penalty of 0.00302. Take 80 percent of that. The lowest-energy string then has unit counts 1, 2, 0, 1, 2, 1 for A to F, which add up to 7. One unit too many has been spent. The reason is the same as in the asset-count problem: the objective rewards spending the extra unit, and at this penalty the reward exceeds the cost of breaking the budget. The answer is not a portfolio. Its weights add up to 7/6.",
          "At 120 percent of the smallest penalty the lowest-energy string is 1, 1, 0, 1, 2, 1, which adds up to 6. This is the best six-unit allocation of the previous guide, with a cost of −0.05455. So the encoded problem recovers the grid optimum when the penalty is adequate, as it should, because the cap of three units per asset does not bind for this portfolio. At q = 1 the smallest penalty is 0.00916 and at q = 8 it is 0.00554. It is not monotonic in q, which shows that the right penalty depends on the data and on the risk level together.",
          "The python script in the last guide tries penalties of 0.0015 and 0.0045 at q = 3. It prints seven units spent at the first and six at the second, which brackets the smallest value of 0.00302.",
        ],
      },
      {
        h: "Counting qubits",
        p: [
          "With n assets and b bits each, the problem needs n b qubits and has n b (n b − 1)/2 pair terms. The table lists several sizes. Six assets with two bits is 12 qubits and 66 pair terms. Twenty assets with four bits, so that each can hold 0 to 15 units, is 80 qubits and 3,160 pair terms, with about 10^24 bit strings. A hundred assets with four bits is 400 qubits and 79,800 pair terms. Five hundred assets with four bits is 2,000 qubits and 1,999,000 pair terms.",
          "These are the counts for the plain encoding in the lab. A real model needs more. Inequality rules, such as a maximum share for one asset or a limit on turnover, need extra bits to turn them into equalities. Fixed trading costs need one bit per asset to say whether it is held at all. Finer weights need more bits per asset and more total units. And every pair term is a coupling that must be placed on hardware, so the dense covariance matrix, with a coupling between every pair of assets, needs a fully connected device or the chains described in the Ising and QUBO Lab. All the qubits in these counts are logical, and a device with limited connections would need more physical qubits.",
        ],
        table: "size",
      },
      {
        h: "What the counts say",
        p: [
          "They say that the problem is large before it is useful. A portfolio of 100 assets with a resolution of about one part in fifteen needs 400 logical qubits for the plain encoding, which is far beyond what the lab can simulate and, as far as I know, beyond what any device offers with the accuracy needed. I do not give figures for current devices, because they change and I would be citing them from memory.",
          "They also say that the dense couplings dominate the cost. The number of pair terms grows with the square of the number of qubits, and a dense covariance matrix fills all of them. A sparse problem, with few correlations, would be much cheaper to run. Real covariance matrices are rarely sparse, though factor models, as in the lab, can sometimes be rewritten with fewer terms by introducing extra variables for the factor, a standard trick that I mention without developing.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Counting qubits as the number of assets. Each asset needs several bits.",
          "Choosing one penalty for every risk level. The smallest working value changes with q.",
          "Ignoring the cap on units per asset that the number of bits imposes.",
          "Quoting logical qubit counts as if they were physical qubit counts.",
          "Leaving out the bits needed for other rules when estimating the size of a real model.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Encoded on qubits tab, move the penalty across 0.003 at q = 3", href: "/portfolio-optimization-lab" },
      { label: "Ising and QUBO Lab: precision and embedding", href: "/ising-qubo-lab/hardware-limits-precision-connectivity-and-embedding" },
      { label: "Guide: Weights on a grid and integer units", href: "/portfolio-optimization-lab/weights-on-a-grid-and-integer-units" },
    ],
    faq: [
      { q: "Why two bits per asset in the lab?", a: "It keeps the problem at twelve qubits, which can be searched exhaustively, and allows up to three units per asset." },
      { q: "Is the penalty too small if the units are over or under?", a: "Either can happen. Below the smallest working value, the minimum may spend too many or too few units." },
      { q: "How do I get finer weights?", a: "Use more units in total and more bits per asset. Both raise the qubit count." },
      { q: "Does the lab show a quantum speed-up?", a: "No. It tries all 4,096 strings. The point is to show the structure of the encoded problem." },
      { q: "Can the covariance matrix be sparse?", a: "Sometimes. Dense matrices need a coupling for every pair." },
    ],
    related: ["weights-on-a-grid-and-integer-units", "the-frontier-and-what-an-answer-means", "classical-baselines-and-where-a-quantum-method-could-matter"],
  },
  {
    slug: "the-frontier-and-what-an-answer-means",
    title: "The frontier and what an answer means",
    summary: "Which equal-weight portfolios are not beaten on both risk and return, why a constrained optimum can sit off the frontier, and why errors in the inputs matter more than the last digits of the optimiser.",
    minutes: 7,
    sections: [
      {
        h: "Efficient portfolios",
        p: [
          "A portfolio is called efficient when no other portfolio has both a higher expected return and a lower volatility. Plotted with volatility across and return up, the efficient portfolios form the upper-left edge of the set of all portfolios, a curve called the efficient frontier. Each value of the risk-aversion parameter q picks out one point on it, the one with the lowest cost. A very cautious investor sits at the left end and an aggressive one at the right.",
          "For the lab's six assets, there are 63 non-empty subsets, and holding the chosen assets in equal parts gives 63 points. The table lists the ones that no other equal-weight subset beats on both measures. There are 19. The lowest volatility among them is 8.50 percent, reached by A, B and E, with a return of 7.0 percent. The highest return is 15.0 percent, from F alone, with a volatility of 30 percent. In between, the frontier steps through subsets such as ABDE at 10.1 percent and 8.3 percent, all six assets at 11.96 percent and 9.67 percent, and CDF at 18.1 percent and 12.3 percent.",
        ],
        table: "frontier",
      },
      {
        h: "Worked example: a constrained optimum off the frontier",
        p: [
          "The best single asset at q = 3 is A, with a volatility of 10 percent, a return of 6 percent and a cost of −0.03. It is not on the frontier: the subset A, B and E has a lower volatility, 8.5 percent, and a higher return, 7.0 percent. Anyone able to hold three assets would prefer it. A is the best portfolio with exactly one asset, because the constraint leaves nothing else, but the constraint has put the answer off the frontier.",
          "This is a general point about constrained problems. The constraint K = 1 defines a smaller set of allowed portfolios, and the best of that set can be dominated by portfolios outside it. An answer from a QUBO with a cardinality constraint is the best among the allowed portfolios only. The same applies to the grid: the best six-unit allocation is the best on that grid, and a finer grid or a continuous weight can do better. The cost gap quantifies how much, and in the lab it is small.",
          "Check the claim with the table of costs. At q = 3 the best portfolios of sizes 1 to 6 have costs of −0.03000, −0.04446, −0.04905, −0.05171, −0.05279 and −0.05375, so the cost falls with each added asset. The best possible long-only cost, −0.05615, is lower still. Each added asset buys a smaller improvement, 0.01446, 0.00459, 0.00266, 0.00108, 0.00096 and then 0.00240 from the best equal-weight six-asset portfolio to the continuous optimum, which is larger than each of the last two steps.",
        ],
      },
      {
        h: "How precise should the answer be?",
        p: [
          "The lab's cost differences are in the third to fifth decimal. Ask what an error in the inputs does to them. Suppose the expected return of asset E, which holds 30 percent of the q = 3 portfolio, is off by one percentage point, which is small against the 7 percent figure. The portfolio's return changes by 0.30 × 0.01 = 0.003, and the cost by the same amount. That is about 13 times the gap of 0.00023 between the best T = 8 grid allocation and the best possible, and larger than the gap between the best five-asset and six-asset equal-weight portfolios, 0.00096. This is my own arithmetic from the lab's figures.",
          "As I recall, an argument made in the finance literature is that optimisers magnify errors in estimated returns and covariances, so the portfolios they produce can be unstable and perform worse than simple alternatives such as equal weights, even when the optimiser itself is exact. Michaud's 1989 paper is a well-known statement of the problem. Cited from memory. If so, the last few digits of the optimum matter little, and a method that finds a portfolio within 0.0005 of the best is as good for practical purposes as one that finds the best, so long as the inputs are no more accurate than that.",
        ],
      },
      {
        h: "Choosing q from a target volatility",
        p: [
          "In practice an investor rarely knows q. A more natural statement is a limit on volatility, such as no more than 12 percent. The lab's three optima give a rough guide: q = 1 has a volatility of 18.2 percent, q = 3 has 10.5 percent and q = 8 has 8.5 percent. A limit of 12 percent therefore lies between q = 1 and q = 3, and a search over q between those values would find the portfolio that just meets it. I did not run that search in the lab, so I cannot give its weights.",
          "The point is that q is a dial and not a fact. Two investors with the same beliefs about the assets will choose different q, and the model's job is to deliver the best portfolio for each.",
        ],
      },
      {
        h: "What a solver should report",
        list: [
          "The portfolio, as a set of weights that sum to one, not just a bit string.",
          "Its expected return, its volatility and its cost, and the value of q used.",
          "Whether every rule holds, and by how much any is violated.",
          "How far it is from the best known answer for the same problem, such as the convex optimum or the grid optimum.",
          "How sensitive it is to a small change in the inputs, which the lab does not compute but which any real use should.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Treating the best answer under a constraint as the best portfolio overall.",
          "Quoting costs to six decimals when the inputs are known to one or two.",
          "Reading the frontier of equal-weight subsets as the true efficient frontier. Unequal weights give a better one.",
          "Forgetting that the data are synthetic, so no real-world conclusion follows.",
          "Choosing q by the look of the result and then claiming the portfolio is optimal for the investor.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Assets and risk tab, tick A, B and E and compare with A alone", href: "/portfolio-optimization-lab" },
      { label: "Lab: Choose K assets tab, step K from 1 to 6 and watch the cost fall", href: "/portfolio-optimization-lab" },
      { label: "Guide: Classical baselines and where a quantum method could matter", href: "/portfolio-optimization-lab/classical-baselines-and-where-a-quantum-method-could-matter" },
    ],
    faq: [
      { q: "What is the efficient frontier?", a: "The set of portfolios that no other portfolio beats on both return and risk." },
      { q: "Why are only 19 of 63 subsets efficient?", a: "The rest are beaten by some other subset with lower volatility and higher return. For example, A alone is beaten by A, B and E." },
      { q: "Does the lab compute the continuous frontier?", a: "Only at three values of q, in the convex guide. The frontier table covers equal-weight subsets." },
      { q: "Is a lower cost always better?", a: "Within one value of q, yes. Costs at different q are not comparable." },
      { q: "How do I choose q?", a: "It expresses a preference, and is not computed. An investor picks it, or picks a target volatility, and the model finds the matching portfolio." },
    ],
    related: ["mean-variance-portfolios-in-plain-words", "choosing-k-assets-as-a-qubo", "classical-baselines-and-where-a-quantum-method-could-matter"],
  },
  {
    slug: "classical-baselines-and-where-a-quantum-method-could-matter",
    title: "Classical baselines and where a quantum method could matter",
    summary: "What the classical competition looks like for each version of the portfolio problem, which versions are hard in principle, what a fair claim about a quantum method must show, and what the lab does not show.",
    minutes: 8,
    sections: [
      {
        h: "Four versions, four baselines",
        p: [
          "The portfolio problem comes in versions of very different difficulty, and a claim about any method must say which version it addresses. Version one is continuous weights with a budget and a no-shorting rule. It is convex, and the classical baseline is a convex solver, which is fast and exact. Version two adds a limit on the number of assets held, and version three adds whole units of trading. These are integer problems, hard in general, and the baseline is a mixed-integer solver, which as I recall handles problems of a few hundred assets in practice, though how fast depends heavily on the data. Cited from memory. Version four adds fixed costs, minimum holdings and other rules, and the baseline is whatever commercial solver or heuristic a practitioner would use.",
          "The lab covers versions one to three on six assets, where every method is instant. Exhaustive search over the 63 subsets, or the 4,096 bit strings of the encoded problem, takes a fraction of a second. For six assets the lab shows no difference between a quantum method and a classical one because there is no difference to show.",
        ],
      },
      {
        h: "Worked example: how fast the search space grows",
        p: [
          "Count the subsets. With six assets, there are 2^6 − 1 = 63 non-empty subsets. With 20 assets, there are about a million, 1,048,575. With 50 assets, there are about 10^15, 1.1 quadrillion. With 100 assets, about 10^30. For the version that fixes the number held at K, there are C(n, K) subsets: C(50, 10) is about 1.0 × 10^10, and C(100, 10) about 1.7 × 10^13. I computed these in Python. Exhaustive search is possible at 20 assets and infeasible at 50 and above.",
          "Exhaustive search is not what practical solvers do. They exploit structure: bounds that discard whole branches, as in branch and bound, and relaxations that solve the continuous version first and round. The fact that the number of subsets is astronomical says nothing about how hard typical instances are for such a solver. It says only that blind search fails. The comparison that matters is with the best solver, not the blindest.",
        ],
      },
      {
        h: "What a quantum method would have to show",
        list: [
          "The version of the problem and its size. A claim at six assets is not a claim at six hundred.",
          "The classical baseline, tuned, given equal time and compared on the same instances. A grid search or a random search is not a baseline.",
          "Solution quality, measured as a gap to the best known answer, and not only whether a legal portfolio was found.",
          "The total cost, including encoding, embedding on hardware, repeated runs, and the classical optimisation of any parameters.",
          "Whether the quantum method's advantage grows with size, or only appears on a few instances.",
          "Whether the inputs are accurate enough that the extra precision matters, as the previous guide discussed.",
        ],
      },
      {
        h: "Search sizes for fixed K",
        p: [
          "For the version that holds exactly K of n assets, the number of subsets is C(n, K). I computed a few values: C(6, 3) = 20, C(20, 5) = 15,504, C(50, 10) = 10,272,278,170 and C(100, 10) = 17,310,309,456,440. The first two are trivial and the third is within reach of a fast program, which can check ten billion subsets in a matter of hours if each takes a few microseconds. The fourth is not within reach of blind search. These counts mark the sizes at which a lab-style exhaustive method stops working, and the sizes at which structure-exploiting methods, classical or quantum, become the point of the discussion.",
        ],
      },
      {
        h: "What the literature offers",
        p: [
          "As I recall, there are published studies that encode portfolio problems for annealers and for QAOA, often with a few dozen assets or fewer, and that report results compared with classical solvers on those sizes. I list two in the sources as examples of the genre and I do not rely on their results. Cited from memory. My understanding is that at present, claims of a practical advantage for portfolio optimisation are not established, though that is a statement about a moving field and should be checked against recent surveys. I did not search for them here.",
          "There are also proposals that apply other quantum ideas to finance, such as amplitude estimation for pricing, which the Amplitude Estimation Lab discusses. Those address different problems and carry their own caveats.",
        ],
      },
      {
        h: "What the lab does not show",
        p: [
          "It does not show any speed-up, since nothing in it is run on a quantum computer or simulated as one. The encoded problem is solved by trying every bit string, which is the classical brute-force baseline. What the lab shows is the translation: how a financial question becomes a cost over bits, what the penalty must be, how many qubits result, and why the encoded problem is larger and rougher than the convex one it came from. That translation is the first thing a reader needs in order to judge a claim, and it is the part that can be checked on the page.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Comparing a quantum method to brute force on a problem where a convex or mixed-integer solver is the real baseline.",
          "Reporting that a method found a legal portfolio without reporting its cost gap.",
          "Using an astronomical count of subsets as evidence that the problem is hard in practice.",
          "Mixing versions of the problem in one comparison.",
          "Assuming finance is a likely first application because the problem is easy to state.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Encoded on qubits tab, note that the whole search is 4,096 strings", href: "/portfolio-optimization-lab" },
      { label: "Amplitude Estimation Lab: a different finance-related quantum idea", href: "/amplitude-estimation-lab" },
      { label: "Quantum Annealing Lab: the fair-comparison guide", href: "/quantum-annealing-lab/simulated-annealing-and-fair-comparison" },
    ],
    faq: [
      { q: "Is portfolio optimisation a good quantum application?", a: "It is a commonly proposed one, but the convex version is easy classically and the integer versions face strong classical solvers. Advantage is not established, as far as I know." },
      { q: "Why does the lab use exhaustive search?", a: "At six assets it is instant and gives exact answers to check the encodings against." },
      { q: "What is a mixed-integer solver?", a: "A classical program that solves optimisation problems with some integer variables, using bounds and relaxations to avoid blind search." },
      { q: "How many assets does a real portfolio have?", a: "It varies from a handful to thousands. The lab's six are for teaching." },
      { q: "Does a larger covariance matrix make quantum methods more useful?", a: "Not by itself. It makes classical methods slower too." },
    ],
    related: ["the-convex-problem-is-already-easy", "encoding-the-budget-and-counting-qubits", "reproduce-the-portfolio-lab-in-python"],
  },
  {
    slug: "reproduce-the-portfolio-lab-in-python",
    title: "Reproduce the portfolio lab in Python",
    summary: "A NumPy and SciPy script that builds the six-asset covariance, solves the convex problem, finds the best subset of each size and its smallest penalty, searches the unit grid and tests the twelve-qubit encoding, with the real output explained.",
    minutes: 9,
    sections: [
      {
        h: "What the script does",
        p: [
          "The script uses NumPy, SciPy and the standard library. It builds the covariance matrix of the six made-up assets from their volatilities and their factor loadings. It solves the convex long-only problem with SciPy's SLSQP routine. It tries every subset of each size at q = 3 and prints the best, together with the smallest penalty that makes the QUBO's minimum legal. It searches every allocation of 4, 6 and 8 units. And it builds the twelve-qubit encoding with two bits per asset, tries all 4,096 bit strings at two penalty values and prints the unit counts.",
          "I ran it exactly as printed and copied its output without editing. It is written independently of the lab's TypeScript, and uses a different optimiser for the convex step and a different way of enumerating allocations. The two agreed to better than 10^−14 on every quantity I compared for q of 1, 3 and 8: the continuous optimum, the best subset of each size, the smallest penalty and the best grid cost for T of 2, 3, 4, 6, 8 and 10.",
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
          "The first line gives the best long-only cost, −0.05615, and weights of 0.136, 0.226, 0.106, 0.129, 0.297 and 0.106, which are the numbers in the second guide. The next six lines give the best equal-weight subset of each size and the smallest penalty, and they match the third guide: A alone at −0.03, then BE, BCE, ABDE, ABDEF and all six, with smallest penalties of 0.01446, 0.00459, 0.00267, 0.00107, 0.00096 and 0.",
          "The grid lines give −0.05171 with units 1, 1, 0, 1, 1, 0 at T = 4, −0.05455 with 1, 1, 0, 1, 2, 1 at T = 6 and −0.05592 with 1, 2, 1, 1, 2, 1 at T = 8, which are the values in the fourth guide. The last two lines test the encoding. At a penalty of 0.0015, below the smallest value of 0.00302, the lowest-energy string spends seven units. At 0.0045, above it, it spends six, with the allocation 1, 1, 0, 1, 2, 1. These are the lines to compare with the lab's last tab.",
        ],
      },
      {
        h: "How each part works",
        p: [
          "The covariance is the outer product of the volatilities times the correlation matrix, which is the outer product of the loadings with ones on its diagonal. The cost function is a single line. SLSQP is given the budget as an equality constraint and zero to one bounds on each weight. Because the problem is convex, any starting point reaches the same optimum.",
          "The subset search builds equal weights from each bit mask. The smallest penalty is found by taking, over every bit string that does not hold exactly K assets, the cost advantage over the best legal subset divided by the square of the count error, and keeping the largest, including the empty string whose cost is zero. The grid search loops over the first five unit counts and gives the last asset the remainder, skipping any that would exceed the total. The encoded search turns each of the 4,096 integers into two bits per asset and adds the budget penalty to the cost.",
        ],
      },
      {
        h: "Checks you can run",
        p: [
          "Change q to 1 and 8 and compare the convex weights with the second guide. At q = 1 the weights on A and E should be zero. Run the subset part for those values and see that the smallest penalties change. I did not run the printed script at those values, though the lab's engine, which was checked against an equivalent script, gives the numbers quoted in the guides.",
          "Change T to 10 and 12 in the grid part. The loop gets slower, since the count of allocations is 3,003 and 6,188. You should see the cost at T = 12 worse than at T = 10, as in the table of the fourth guide. I did not run T = 12 in the printed script.",
          "Add a seventh asset of your own, with its own volatility and loading, and look at how the penalties change. I did not do this.",
        ],
      },
      {
        h: "What the agreement does and does not prove",
        p: [
          "The script and the lab share the same data, the same cost function and the same encoding formulas, written by the same author. Their agreement shows that each is free of coding slips that the other does not have: a wrong index, a wrong sign in an expansion, a loop that skips a case. It does not show that the model is a good description of anything. If I had defined the covariance wrongly in both, both would agree and both would be wrong. That is why the first guide states every definition, so that you can check them.",
        ],
      },
      {
        h: "Extending it",
        list: [
          "Add a maximum weight per asset as a bound in the convex step and see how the optimum changes.",
          "Replace the single-factor correlation with a random positive semi-definite matrix.",
          "Write the bits-to-QUBO matrix explicitly and check its lowest energy against the loop.",
          "Time the encoded search for three bits per asset, which is 18 qubits and 262,144 strings.",
          "Perturb the expected returns by one percentage point and count how often the best subset changes.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Using different units of risk aversion in the script and the lab.",
          "Forgetting to include the empty bit string in the penalty search.",
          "Comparing costs with different constants, by leaving out the penalty constant.",
          "Reading the SLSQP result without checking that it reports success.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: compare the first line with the weights below the Weights on a grid table", href: "/portfolio-optimization-lab" },
      { label: "Lab: compare the last two lines with the Encoded on qubits tab", href: "/portfolio-optimization-lab" },
      { label: "Guide: Encoding the budget and counting qubits", href: "/portfolio-optimization-lab/encoding-the-budget-and-counting-qubits" },
    ],
    faq: [
      { q: "Do I need a finance library?", a: "No. NumPy and SciPy are enough." },
      { q: "How long does it take?", a: "A few seconds. The encoded search over 4,096 strings is the slowest part, and it uses a plain Python loop." },
      { q: "Will I get the same numbers?", a: "Yes, everything is deterministic. The printed costs are rounded to five decimals." },
      { q: "Why are the data made up?", a: "So that nothing in the lab can be mistaken for a forecast or advice." },
      { q: "Can I use real returns?", a: "You can, but then the numbers are yours and the result is only as good as your estimates." },
    ],
    related: ["choosing-k-assets-as-a-qubo", "weights-on-a-grid-and-integer-units", "encoding-the-budget-and-counting-qubits"],
  },
];

export function getGuide(slug: string): PfGuide | undefined {
  return guides.find((g) => g.slug === slug);
}
