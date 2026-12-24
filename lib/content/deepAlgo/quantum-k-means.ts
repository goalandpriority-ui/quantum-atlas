import type { DeepProfile } from "../deepTypes";

export const quantumKMeans: DeepProfile = {
  checkedOn: "December 24, 2026",
  sections: [
    {
      heading: "What the 2013 papers actually claimed",
      body: [
        "Lloyd, Mohseni and Rebentrost’s arXiv paper of July 2013 (revised November 2013) treats two tasks. The supervised one is cluster assignment: given a new vector u and a set of M vectors vⱼ that form a cluster, decide how far u is from the cluster’s average. The full text estimates the squared distance |u − (1/M)Σⱼvⱼ|² with a swap test on an ancilla that indexes M + 1 states, and gives the distance as a normalising factor Z times a measured probability, with Z = |u|² + (1/M)Σⱼ|vⱼ|². It states a cost of O(ε⁻¹ log(MN)) for accuracy ε, where N is the dimension, and compares this with O(poly(MN)) for the best known classical algorithm.",
        "The unsupervised task is cluster finding. Here the paper proposes an adiabatic algorithm that prepares a clustering state, a superposition (1/√M)Σⱼ|cⱼ⟩|j⟩ that pairs each vector index j with its cluster label cⱼ. The full text bounds the preparation time by O(ε⁻¹ k log kMN), and says it could be as small as O(ε⁻¹ log kMN) if the adiabatic gap stays of order one. It also says plainly that optimal k-means is NP-complete and that the minimum gap may scale exponentially. The output is a quantum state to be sampled, not a list of labels; reading out all M labels would take at least M measurements.",
        "Two other early lines of work used different tools. Aïmeur, Brassard and Gambs (Machine Learning, volume 90, pages 261 to 287, 2013) quantized subroutines of minimum-spanning-tree clustering, divisive clustering and k-medians with variants of Grover search, which gives at most quadratic gains in the number of items searched; their abstract adds that clustering quality does not improve. Wiebe, Kapoor and Svore (arXiv January 2014, Quantum Information and Computation 2015) computed inner products and Euclidean distances coherently for nearest-neighbour learning and, per their abstract, proved query-complexity upper bounds giving polynomial reductions in the worst case and larger reductions in some cases.",
      ],
      bullets: [
        "Lloyd–Mohseni–Rebentrost assignment: O(ε⁻¹ log(MN)) with qRAM and stored norms; the paper points to quantum counting for the estimate, which is what gives 1/ε, where plain repetition would give 1/ε².",
        "Lloyd–Mohseni–Rebentrost cluster finding: at most O(ε⁻¹ k log kMN) if the adiabatic gap behaves; no guarantee that it does.",
        "Aïmeur–Brassard–Gambs: Grover-type square-root savings in subroutines; same cluster quality as classical.",
        "Wiebe–Kapoor–Svore: coherent distance estimation with proven query bounds for nearest-neighbour classification.",
      ],
    },
    {
      heading: "The swap-test distance estimator, derived for two vectors",
      body: [
        "The distance trick used throughout this page needs only one data vector u and one stored centroid c, which is how q-means holds centroids. Write û and ĉ for the unit vectors. Prepare the two-register state |ψ⟩ = (|0⟩|û⟩ + |1⟩|ĉ⟩)/√2, where the first qubit is an index and the second register holds an amplitude-encoded vector. Separately prepare the one-qubit state |φ⟩ = (|u||0⟩ − |c||1⟩)/√Z with Z = |u|² + |c|². Now run a swap test between |φ⟩ and the index qubit of |ψ⟩.",
        "A swap test between a pure state and one part of a larger state passes with probability ½ + ½‖⟨φ|ψ⟩‖², where ⟨φ|ψ⟩ is the partial inner product over the index qubit. That partial inner product leaves (|u||û⟩ − |c||ĉ⟩)/√(2Z) = (u − c)/√(2Z) in the data register, whose squared length is |u − c|²/(2Z). So the pass probability is P₀ = ½ + |u − c|²/(4Z), and the squared distance is recovered as |u − c|² = 2Z(2P₀ − 1). The norms |u| and |c| must be known classically, which is why QRAM proposals store norms beside the vectors.",
        "With S shots and n₀ passes, the estimate 2Z(2n₀/S − 1) is unbiased, and its standard deviation is 4Z√(P₀(1 − P₀)/S). Because P₀ stays close to ½ when the distance is small compared with Z, the standard deviation is close to 2Z/√S. That is the whole story of the shot tables below: the error scales with Z, not with the distance being measured. Amplitude estimation replaces √S by a number of coherent repetitions, improving 1/√S to roughly 1/S, at the cost of a much deeper circuit; the quantum amplitude estimation page covers that routine.",
        "For this page’s 2D example the circuit needs four qubits: the swap-test ancilla, the qubit holding |φ⟩, the index qubit and one data qubit. A NumPy state-vector simulation of that four-qubit circuit (Hadamard, controlled swap, Hadamard) agreed with the formula for all 36 point–centroid pairs to within 4.4 × 10⁻¹⁶. Lloyd, Mohseni and Rebentrost’s cluster-average version uses (1/M)Σ|vⱼ|² in place of |c|², which is never smaller: for point 12 and cluster C it gives Z = 43.6625 instead of 42.7506.",
      ],
    },
    {
      heading: "Twelve points, three clusters: the exact Lloyd trace",
      body: [
        "The data set was chosen for this page so that one point sits near a boundary. Groups A and B have four points each, group C has three, and point 12 at (3.8, 2.3) lies between B and C. Lloyd’s algorithm is started from points 1, 2 and 9, that is (0.5, 1.0), (1.0, 0.5) and (2.5, 4.0). The table lists, for each assignment pass, the centroids in use, which points they collect, and the cost: the sum of squared distances from each point to the centroid it was assigned to. The run was done in NumPy on 24 December 2026.",
      ],
      table: {
        caption: "Exact Lloyd iterations on the 12-point example (QuantumAtlas calculation). Points numbered 1 to 12 in the order listed in the worked example.",
        headers: ["Pass", "Centroids used", "Points assigned to each centroid", "Cost at these centroids"],
        rows: [
          ["1", "(0.5, 1.0); (1.0, 0.5); (2.5, 4.0)", "{1, 3, 4}; {2, 5, 7}; {6, 8, 9, 10, 11, 12}", "67.2500"],
          ["2", "(1.0, 1.2333); (3.6667, 0.6); (3.7667, 2.8)", "{1, 2, 3, 4}; {5, 6, 7, 8}; {9, 10, 11, 12}", "16.6367"],
          ["3", "(1.0, 1.05); (4.95, 0.95); (3.2, 3.575)", "{1, 2, 3, 4}; {5, 6, 7, 8}; {9, 10, 11, 12} (unchanged, stop)", "5.7375"],
          ["Other start: points 4, 9, 10", "converges to (1.0, 1.05); (3.0, 4.0); (4.72, 1.22)", "{1, 2, 3, 4}; {9, 10, 11}; {5, 6, 7, 8, 12}", "5.6060 (global optimum)"],
        ],
      },
      after: [
        "In pass 1 the start is poor: two centroids sit inside group A, so point 2 is pulled toward the B side and the third centroid collects six points. One update fixes this, and pass 3 repeats pass 2’s assignment, so the algorithm stops. The final squared distances of point 12 are 9.4025 to A, 3.145 to B and 1.9856 to C, a margin of 1.1594. Every other point has a margin of at least 6.74.",
        "An exhaustive check over all labelings of the 12 points into three non-empty clusters found the minimum cost 5.6060, with point 12 in group B. The first run is therefore a local optimum 0.1315 above the best. This matters for reading quantum k-means claims: the quantum algorithms approximate Lloyd’s iterations and inherit the same dependence on the starting centroids.",
      ],
    },
    {
      heading: "How many shots before the assignments are right",
      body: [
        "To isolate the effect of measurement noise, the next experiment fixes the centroids at the exact final values (1.0, 1.05), (4.95, 0.95) and (3.2, 3.575) and redoes only the assignment step, with every one of the 36 squared distances replaced by a swap-test estimate from S simulated shots. Each setting was repeated 4,000 times with a fixed random seed. The raw columns encode the coordinates as given; the centred columns first subtract the data mean (3.05, 1.8583) from every point and centroid, which leaves all distances unchanged but makes the norms, and hence Z, smaller.",
      ],
      table: {
        caption: "Assignment errors against shots per distance, 12-point example, centroids fixed at the exact Lloyd result, 4,000 simulated repetitions per row (QuantumAtlas simulation, 24 December 2026).",
        headers: ["Shots per distance", "Raw: mean wrong points (of 12)", "Raw: runs with any error", "Centred: mean wrong points", "Centred: runs with any error"],
        rows: [
          ["16", "5.053", "99.9%", "0.724", "55.3%"],
          ["64", "3.138", "97.7%", "0.234", "23.3%"],
          ["256", "1.349", "79.2%", "0.065", "6.5%"],
          ["1,024", "0.474", "43.4%", "0.001", "0.1%"],
          ["4,096", "0.270", "26.9%", "0.000", "0.0%"],
          ["16,384", "0.117", "11.7%", "0.000", "0.0%"],
        ],
      },
      after: [
        "Two things stand out. First, in raw coordinates the errors are not spread evenly. Group A sits near the origin, so its Z values are small (3.4 to 6.6 against its own centroid) and at 256 shots only point 3 was ever misassigned, in 3.1 percent of runs, while group B points, with Z of 46 to 56 against their own centroid and 44 to 54 against C, were wrong 7 to 22 percent of the time. Point 12 was wrong 45.2 percent of the time at 256 shots and 37.6 percent at 1,024. Second, centring cut the error rate by more than a factor of 100 at 1,024 shots, with no change to the data or the algorithm. In a QRAM-based method the same effect would come from storing centred data, which is an ordinary preprocessing step but one the cost formulas hide inside η or ‖V‖F.",
        "A normal approximation gives the shots needed for point 12 alone. The estimated difference between its distances to B and C has standard deviation 124.3/√S in raw coordinates and 12.23/√S after centring; requiring the margin 1.1594 to be 1.645 standard deviations (95 percent, one-sided) gives about 31,100 and 301 shots per distance. The approximation predicts a 38.3 percent error at 1,024 raw shots, close to the simulated 37.6 percent.",
      ],
      code: {
        caption: "Run on 24 December 2026 with Python 3.13, NumPy 2.5.3. Swap-test distance estimates for point 12 only, 2,000 repetitions at 1,024 shots per distance; the output is shown below the listing.",
        lines: [
          "import numpy as np",
          "X = np.array([[0.5,1.0],[1.0,0.5],[1.5,1.5],[1.0,1.2],[4.5,0.8],[5.0,1.5],",
          "              [5.5,0.5],[4.8,1.0],[2.5,4.0],[3.0,3.5],[3.5,4.5],[3.8,2.3]])",
          "C = np.array([[1.0,1.05],[4.95,0.95],[3.2,3.575]])   # exact Lloyd centroids",
          "rng = np.random.default_rng(7)",
          "",
          "def swap_test_d2(u, c, shots):",
          "    Z = u @ u + c @ c                       # normalisation of the phi state",
          "    p0 = 0.5 + ((u - c) @ (u - c)) / (4 * Z)  # exact pass probability",
          "    n0 = rng.binomial(shots, p0)            # simulated measurement counts",
          "    return 2 * Z * (2 * n0 / shots - 1)     # unbiased estimate of |u - c|^2",
          "",
          "for label, shift in (('raw', 0), ('centred', X.mean(0))):",
          "    u, Cs = X[11] - shift, C - shift",
          "    wrong = sum(np.argmin([swap_test_d2(u, c, 1024) for c in Cs]) != 2",
          "                for _ in range(2000))",
          "    print(label, 'point 12, 1024 shots per distance: wrong in',",
          "          wrong, 'of 2000 runs')",
          "c2 = X[8:12].mean(0); m2 = (X[8:12]**2).sum(1).mean()",
          "print('Z with stored centroid %.4f, with cluster average of norms %.4f'",
          "      % (X[11] @ X[11] + c2 @ c2, X[11] @ X[11] + m2))",
        ],
      },
    },
    {
      heading: "Running the whole loop with noisy distances",
      body: [
        "Fixing the centroids shows the noise in one step; a real run feeds noisy assignments into the next centroid update. The next simulation runs Lloyd’s loop from the same start (points 1, 2 and 9) with every distance estimated from S shots and centroids computed exactly from the noisy labels, stopping when two passes in a row give the same labels or after 50 passes. Each row is 1,000 runs. The outcome is classified as the exact Lloyd result (cost 5.7375), the global optimum (cost 5.6060, point 12 in B) or some other partition.",
      ],
      table: {
        caption: "Final partitions of the noisy Lloyd loop, 1,000 simulated runs per row, start at points 1, 2 and 9 (QuantumAtlas simulation, 24 December 2026).",
        headers: ["Shots per distance", "Raw: exact Lloyd result", "Raw: global optimum", "Raw: other partition", "Centred: exact Lloyd result", "Centred: global optimum", "Centred: other partition"],
        rows: [
          ["64", "0.7%", "0.8%", "98.5%", "57.9%", "22.9%", "19.2%"],
          ["256", "33.6%", "33.0%", "33.4%", "76.8%", "6.8%", "16.4%"],
          ["1,024", "51.1%", "37.6%", "11.3%", "91.5%", "0.1%", "8.4%"],
          ["4,096", "62.1%", "26.9%", "11.0%", "97.0%", "0.0%", "3.0%"],
          ["16,384", "84.1%", "10.6%", "5.3%", "99.8%", "0.0%", "0.2%"],
        ],
      },
      after: [
        "At 64 raw shots, 95.6 percent of runs never settled within 50 passes, because the labels kept flipping. At 256 raw shots, 7.3 percent still hit the cap. From 1,024 shots upward every run stopped. In raw coordinates a sizeable share of runs ended at the global optimum, because noise sometimes pushes point 12 into B early and the loop then stays there; this is an accident of this data set, not a property to rely on, and from 256 shots up the same noise also produced other, worse partitions in 5 to 33 percent of runs. Centred data comes close to exact arithmetic from about 4,096 shots per distance, with 97.0 percent of runs ending at the exact Lloyd result.",
        "This is the behaviour the q-means analysis anticipates. Its δ-k-means rule says that when a point’s distances to two centroids differ by at most δ, either label is acceptable. In this example any δ above 1.16 makes point 12 a free choice, and then both the 5.7375 and the 5.6060 partitions are valid δ-k-means outputs.",
      ],
    },
    {
      heading: "q-means and δ-k-means: theorem and simulations",
      body: [
        "Kerenidis, Landman, Luongo and Prakash’s q-means paper (arXiv 1812.03584, whose full text was opened for this page) first defines a robust classical version of Lloyd’s algorithm. In δ-k-means, a point vᵢ may be given any label from the set of centroids whose squared distance to vᵢ is within δ of the nearest; the centroid update may add noise up to δ/2; and the stopping threshold is raised by δ/2. The quantum algorithm is then shown to output, with high probability, centroids consistent with δ-k-means.",
        "The paper’s Theorem 5.1 gives the cost per iteration as Õ(kd(η/δ²)κ(V)(μ(V) + kη/δ) + k²(η^1.5/δ²)κ(V)μ(V)). Here V is the N × d data matrix, η is the largest squared norm of a data vector after scaling so that every norm is at least 1, κ(V) is the condition number and μ(V) is a norm-like parameter from quantum linear algebra. The paper sets the distance-estimation error to δ/2 and the norm and tomography errors to δ/(4√η). For well-clusterable data (centroids well separated, most points close to a centroid, each cluster holding a constant fraction of points), Theorem 5.2 tightens this to Õ(k²dη^2.5/δ³ + k^2.5η²/δ³). Neither bound grows with N except through hidden logarithmic factors, and the paper sets this against O(kNd) for one classical iteration.",
        "The simulations are classical runs of δ-k-means, used to see whether the relaxation hurts accuracy. On MNIST (60,000 training images of 784 pixels, reduced by PCA to 40 dimensions) the authors report η = 8.25 and κ = 4.53, and test accuracies of 0.592 for k-means, 0.591 for δ = 0.2 and 0.584 for δ = 0.5. With a 9-dimensional supervised projection they report about 0.89 test accuracy for both. On 20,000 synthetic points in 10 dimensions with 4 Gaussian clusters, δ-k-means reached 100 percent accuracy up to η/δ = 3. The text gives η once as 8.25 and once as 8.3; this page uses 8.25.",
      ],
      bullets: [
        "Assumed: QRAM holding V and its norms; quantum linear algebra for matrix multiplication; vector state tomography to read centroids.",
        "Proved: convergence and precision guarantees similar to δ-k-means, with the per-iteration costs above.",
        "Simulated: δ-k-means accuracy on MNIST and Gaussian data, classically. No quantum circuit was run.",
        "Not addressed in the bounds: the time to fill the QRAM, and whether a classical algorithm with similar data access exists.",
      ],
    },
    {
      heading: "Dequantization: from nearest-centroid clustering to ε-k-means",
      body: [
        "The fair classical comparison came in steps. Ewin Tang’s preprint of October 2018, published in Physical Review Letters 127, 060503 in 2021, proposes a classical input model with efficient ℓ²-norm sampling of the data, the classical counterpart of quantum state preparation, and builds classical analogues of Lloyd, Mohseni and Rebentrost’s quantum PCA and nearest-centroid clustering that are only polynomially slower. Its abstract concludes that the exponential speed-ups come from the state-preparation assumptions. Chia, Gilyén, Li, Lin, Tang and Wang’s 2019 framework extends this to quantum singular value transformation and lists supervised clustering among the dequantized tasks.",
        "For k-means itself the decisive paper is Cornelissen, Doriguello, Luongo and Tang, Do you know what q-means? (arXiv August 2023, revised March 2025). Its abstract gives a classical algorithm, ε-k-means, that approximates one Lloyd iteration in Õ((‖V‖F²/n)(k²d/ε²)(k + log n)) time, where ‖V‖F is the Frobenius norm and n the number of points, so its dependence on n is only through log n and through the average squared norm ‖V‖F²/n. The same paper gives an improved quantum q-means using QRAM and multivariate amplitude estimation, with cost Õ((‖V‖F/√n)(k^1.5 d/ε)(√k + √d)(√k + log n)), and proves classical and quantum lower bounds showing both are optimal in most parameters.",
        "The table puts the formulas next to one another with illustrative numbers chosen for this page: n = 10⁶ points, d = 100, k = 10, average squared norm 1 (so ‖V‖F²/n = ‖V‖F/√n = 1), log n taken as log₂ 10⁶ ≈ 19.9, and all hidden constants and polylogarithmic factors set to 1. These are not running times. They show which parameter drives each cost.",
      ],
      table: {
        caption: "Per-iteration cost formulas and illustrative values (QuantumAtlas arithmetic; constants and polylog factors set to 1, so only ratios between rows are meaningful, and only roughly).",
        headers: ["Method", "Cost per iteration", "Assumes", "Value at ε = 0.1", "Value at ε = 0.01"],
        rows: [
          ["Classical Lloyd", "nkd", "data read in full", "1.0 × 10⁹", "1.0 × 10⁹"],
          ["Classical ε-k-means (2023)", "(‖V‖F²/n)(k²d/ε²)(k + log n)", "ℓ²-norm sampling access", "3.0 × 10⁷", "3.0 × 10⁹"],
          ["Improved q-means (2023)", "(‖V‖F/√n)(k^1.5 d/ε)(√k + √d)(√k + log n)", "QRAM, fault tolerance", "9.6 × 10⁶", "9.6 × 10⁷"],
          ["q-means, well-clusterable (2018)", "k²dη^2.5/δ³ + k^2.5η²/δ³", "QRAM; MNIST-like η = 8.25, k = 10, d = 40", "6.4 × 10⁶ at δ = 0.5", "1.0 × 10⁸ at δ = 0.2"],
          ["Classical Lloyd, MNIST size", "nkd with n = 60,000, k = 10, d = 40", "data read in full", "2.4 × 10⁷", "2.4 × 10⁷"],
        ],
      },
      after: [
        "Read across the rows. At ε = 0.1 the classical sampling algorithm already undercuts the full classical pass by a factor of about 33 in this illustration, and the improved quantum algorithm is about 3 times cheaper again. At ε = 0.01 the sampling algorithm is worse than simply reading the data, while the quantum one still has a factor of 10 over the full pass, because its precision cost is 1/ε rather than 1/ε². For MNIST-sized data the 2018 q-means bound comes out only about 3.7 times below one classical pass at δ = 0.5, and above it at δ = 0.2, before any constant factors, QRAM costs or error-correction overheads are counted.",
      ],
    },
    {
      heading: "Hardware runs: what was shown and what was not",
      body: [
        "Two experiments are often cited. Cai, Wu, Su, Chen, Wang, Li, Liu, Lu and Pan (arXiv September 2014; Physical Review Letters 114, 110504) used polarization-encoded photons from two down-conversion pairs, one ancilla photon and up to three vector photons, to estimate distances between vectors and assign them to one of two clusters. They worked with vector dimensions 2, 4 and 8, encoded in 2-, 3- and 4-photon entangled states, and report state fidelities of 0.94, 0.73 and 0.75. The paper notes that the scheme can in principle give an exponential speed-up in the dimension but not in the number of training samples.",
        "Khan, Awan and Vall-Llosera of Ericsson Research and KTH (arXiv September 2019) compared four distance circuits for k-means on IBM’s 5-qubit IBMQX2 device, running each circuit 8,192 times. Data sets were 100 random 2D vectors with k = 2, two features of the Iris data with k = 3, and MNIST digits 0, 3, 4 and 7 reduced to two features by PCA with k = 4. The paper states the Iris sample count in a way that does not match the standard data set, and does not state the MNIST sample count.",
      ],
      table: {
        caption: "Reported hardware results, as stated by the authors (Cai et al. 2014; Khan, Awan and Vall-Llosera 2019, Table III, accuracy in percent on IBMQX2).",
        headers: ["Experiment and method", "Task size", "Reported result", "Circuit depth"],
        rows: [
          ["Cai et al., photonic, 2D vectors", "two clusters", "2 of 100 test vectors misclassified", "not applicable"],
          ["Cai et al., photonic, 4D vectors", "two clusters", "1 of 17 misclassified", "not applicable"],
          ["Cai et al., photonic, 8D vectors", "two clusters", "1 of 9 misclassified", "not applicable"],
          ["Khan et al., basic interference circuit", "random k = 2; Iris k = 3; MNIST k = 4", "54.0; 42.0; 31.0", "37"],
          ["Khan et al., optimised interference", "same data sets", "76.0; 62.0; 72.6", "25"],
          ["Khan et al., negative rotations", "same data sets", "100; 80.0; 98.3", "2"],
          ["Khan et al., destructive interference", "same data sets", "100; 83.4; 98.3", "14"],
          ["scikit-learn k-means (classical)", "same data sets", "100; 83.0; 98.4", "none"],
        ],
      },
      after: [
        "Both experiments show that the distance-and-assign circuits work on small inputs, and the IBM study shows the strong effect of circuit depth on a noisy device: the two shallow circuits matched the classical results, while the depth-37 circuit fell to 31 percent on MNIST. Neither experiment loads data from a QRAM, uses amplitude estimation, or runs at a size where the quantum cost could be compared with a classical one. In the photonic case each vector state was prepared directly by optical elements, and in the IBM case two-dimensional data were written in with single-qubit rotation gates.",
      ],
    },
    {
      heading: "Open questions and how to read a quantum clustering claim",
      body: [
        "The theory leaves three questions open. Whether a QRAM with the error tolerance the bounds assume can be built at useful size is unanswered; the QRAM and Data Loading lesson summarises the noise analyses. Whether the remaining polynomial gap between ε-k-means and improved q-means survives realistic error-correction overheads has not been settled by a resource estimate for k-means specifically. And whether data sets of practical interest have small enough η, κ(V) or ‖V‖F²/n for either bound to be favourable is a property of the data that each claim has to show.",
        "The worked example on this page also suggests a practical check that the formulas hide: simple preprocessing, here subtracting the mean, changed the number of shots needed by a factor of about 100. A claim that reports shots or runtime without saying how the data were scaled cannot be compared with anything.",
      ],
      bullets: [
        "Data access: was the data loaded from a QRAM, prepared by a fixed circuit, or encoded as rotation angles? Is the loading time counted?",
        "Size: how many points and dimensions? Two-dimensional data with a few dozen points tests correctness, not speed.",
        "Precision: how many shots per distance, or what amplitude-estimation depth, and what margin between nearest centroids did the data have?",
        "Classical baseline: is the comparison with a full Lloyd pass, or with a sampling or mini-batch method that has comparable data access, such as ε-k-means?",
        "Output: centroids, labels for every point, or a quantum state that must be sampled? Reading N labels costs at least N measurements.",
        "Quality: is the result the same local optimum as classical Lloyd, a valid δ-k-means solution, or something else?",
      ],
    },
  ],
  refs: [
    {
      title: "Quantum algorithms for supervised and unsupervised machine learning",
      url: "https://arxiv.org/pdf/1307.0411",
      publisher: "arXiv (Lloyd, Mohseni, Rebentrost, 2013)",
      note: "Opened 24 December 2026. Full text and abstract page: authors, submission 1 July 2013 and revision 4 November 2013; swap test with normaliser Z = |u|² + (1/M)Σ|vⱼ|²; assignment cost O(ε⁻¹ log(MN)) against O(poly(MN)) classically; clustering state and adiabatic bound O(ε⁻¹ k log kMN); remarks that optimal k-means is NP-complete and the gap may scale exponentially.",
    },
    {
      title: "Quantum speed-up for unsupervised learning",
      url: "https://link.springer.com/doi/10.1007/s10994-012-5316-5",
      publisher: "Machine Learning, Springer (Aïmeur, Brassard, Gambs, 2013)",
      note: "Opened 24 December 2026. Journal page: volume 90, pages 261 to 287; abstract on Grover-based quantized minimum-spanning-tree clustering, divisive clustering and k-medians, neighbourhood graphs, outlier detection and centre initialisation, and the statement that clustering quality is not improved.",
    },
    {
      title: "Quantum Algorithms for Nearest-Neighbor Methods for Supervised and Unsupervised Learning",
      url: "https://arxiv.org/abs/1401.2142",
      publisher: "arXiv; Quantum Information and Computation 15 (2015) (Wiebe, Kapoor, Svore)",
      note: "Opened 24 December 2026. Abstract page only: authors, dates (January and July 2014), journal reference, coherent inner-product and Euclidean-distance computation, query-complexity upper bounds with polynomial worst-case reductions and larger reductions in some cases.",
    },
    {
      title: "Entanglement-Based Machine Learning on a Quantum Computer",
      url: "https://arxiv.org/pdf/1409.7770",
      publisher: "arXiv; Physical Review Letters 114, 110504 (Cai et al., USTC)",
      note: "Opened 24 December 2026. Full text and abstract page: authors, September 2014 submission and DOI; photonic setup with one ancilla and up to three vector photons; vector dimensions 2, 4 and 8; fidelities 0.94, 0.73, 0.75; misclassification counts 2 of 100, 1 of 17, 1 of 9; remark on exponential speed-up in dimension but not in sample number.",
    },
    {
      title: "q-means: A quantum algorithm for unsupervised machine learning",
      url: "https://arxiv.org/pdf/1812.03584",
      publisher: "arXiv (Kerenidis, Landman, Luongo, Prakash)",
      note: "Opened 24 December 2026. Full text and abstract page: δ-k-means definition; Theorem 5.1 cost and the error settings; well-clusterable bound; classical O(kNd) per iteration; MNIST results (η = 8.25, κ = 4.53, accuracies 0.592, 0.591, 0.584); Gaussian test with 20,000 points; discussion of quantum-inspired algorithms.",
    },
    {
      title: "Quantum principal component analysis only achieves an exponential speedup because of its state preparation assumptions",
      url: "https://arxiv.org/abs/1811.00414",
      publisher: "arXiv; Physical Review Letters 127, 060503 (2021) (Tang)",
      note: "Opened 24 December 2026. Abstract page only: ℓ²-norm sampling input model, classical analogues of quantum PCA and of nearest-centroid clustering from arXiv 1307.0411, polynomial slowdown only, journal reference, and the earlier title mentioning supervised clustering.",
    },
    {
      title: "Sampling-based sublinear low-rank matrix arithmetic framework for dequantizing quantum machine learning",
      url: "https://arxiv.org/abs/1910.06151",
      publisher: "arXiv (Chia, Gilyén, Li, Lin, Tang, Wang)",
      note: "Opened 24 December 2026. Abstract page only: October 2019 submission and 2023 revision, dimension-independent classical algorithms for singular value transformation under sampling assumptions, and the list of dequantized tasks including supervised clustering.",
    },
    {
      title: "Do you know what q-means?",
      url: "https://arxiv.org/abs/2308.09701v2",
      publisher: "arXiv (Cornelissen, Doriguello, Luongo, Tang)",
      note: "Opened 24 December 2026. Abstract page only: August 2023 submission and March 2025 revision; classical ε-k-means cost; improved quantum q-means cost using QRAM and multivariate amplitude estimation; quadratic improvement in several parameters; classical and quantum lower bounds.",
    },
    {
      title: "K-Means Clustering on Noisy Intermediate Scale Quantum Computers",
      url: "https://arxiv.org/pdf/1909.12183",
      publisher: "arXiv (Khan, Awan, Vall-Llosera, Ericsson Research and KTH)",
      note: "Opened 24 December 2026. Full text: IBMQX2 5-qubit device and noise-free simulator; 8,192 shots per circuit; data sets and k values; four distance circuits with depths 37, 25, 2 and 14; Table III accuracies against scikit-learn.",
    },
  ],
};
