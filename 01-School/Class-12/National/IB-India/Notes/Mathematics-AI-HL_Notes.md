---
notes_for: school|IB-India|Class-12|Commerce
board: IB-India
level: Class 12 (IB DP Year 2)
subject: IB Mathematics: Applications and Interpretation HL (2019 guide)
textbook: IB Mathematics AI HL course companion (2019 guide)
session: 2026-27
mnemonic_count: 7
last_written: 2026-10-15
---

# IB-India Class 12 (IB DP Year 2) — Mathematics: Applications and Interpretation HL: Complete Study Notes

*Based on the syllabus in `../IB-India_Class-12_Commerce.md`*

## How to use these notes
Five topics follow section 3.3 of the parent file; every named sub-area (financial mathematics, matrices, functions and modelling, Voronoi diagrams, graph theory, sampling, correlation and regression, chi-squared and t-tests, distributions, Markov chains, numerical methods, differential equations, phase portraits) has its own heading with definition, key facts, rules, a worked example with arithmetic, common errors and, where there is a list, a mnemonic. HL-only areas are marked (HL). Examples assume technology is available, as in the course.

---

## Topic 1 — Number and algebra

### 1.1 Financial mathematics — compound interest

**Definition.** **Compound interest** is interest calculated on the original principal plus previously accumulated interest. The **nominal annual rate** r% with k compounding periods per year gives r/k per period; the **effective annual rate** is the equivalent rate compounded once a year.

**Key facts**
1. Technology (the TVM solver on the GDC) is expected: N, I%, PV, PMT, FV, P/Y, C/Y.
2. Compounding more often raises the future value slightly (annually < quarterly < monthly).
3. Inflation: real value = nominal ÷ (1 + inflation)^t; **depreciation** uses the same formula with a negative rate.

**Rules.** FV = PV × (1 + r/(100k))^(kn), where n = years and k = compounding periods per year. Effective rate = (1 + r/(100k))^k − 1.

**Worked example.** Invest 5,000 at 6% nominal compounded quarterly for 3 years. Per quarter 1.5%; periods = 12. FV = 5,000 × (1.015)^12 = 5,000 × 1.195618 = 5,978.09. Effective annual rate = 1.015⁴ − 1 = 1.061364 − 1 = 6.136%.

**Common errors**
- Using the annual rate with the number of periods in months (rate and period must match).
- Using simple interest PV(1 + rn).

> **🧠 Mnemonic — TVM solver inputs**
> **"N I P P F P C"** → **"Nine Ices Pleased Peter's Fun, Please Come"**
> N — number of periods; I% — interest rate; PV — present value; PMT — payment; FV — future value; P/Y — payments per year; C/Y — compounding per year
> *Why it sticks:* the order follows the calculator screen.

### 1.2 Financial mathematics — amortisation and annuities

**Definition.** An **annuity** is a series of equal payments at regular intervals. **Amortisation** is repaying a loan by regular payments that cover interest and part of the principal.

**Key facts**
1. For an **ordinary annuity**, payments are at the end of each period.
2. In an amortisation schedule, interest each period = rate × outstanding balance; the rest of the payment reduces the balance.
3. Early payments are mostly interest; later payments mostly principal.
4. Use TVM with PV = loan (positive), FV = 0 and solve PMT; or solve N for the loan term.

**Rules.** Loan payment PMT = P·i ÷ [1 − (1 + i)^−n], where i = rate per period and n = number of payments. Future value of an annuity = PMT × [(1 + i)^n − 1] ÷ i.

**Worked example.** Loan 120,000 at 6% compounded monthly over 10 years: i = 0.005, n = 120. (1.005)^120 = 1.819397; (1.005)^−120 = 0.549633. PMT = 120,000 × 0.005 ÷ (1 − 0.549633) = 600 ÷ 0.450367 = 1,332.25. Month 1: interest 600.00, principal 732.25, balance 119,267.75. Annuity example: 1,000 deposited at the end of each year at 5% for 4 years: FV = 1,000 × (1.05⁴ − 1) ÷ 0.05 = 1,000 × 0.215506 ÷ 0.05 = 4,310.13.

**Common errors**
- Setting both PV and FV non-zero for a standard loan.
- Forgetting to set P/Y = C/Y = 12 for monthly payments.

### 1.3 Matrices (HL)

**Definition.** A **matrix** is a rectangular array of numbers; an m × n matrix has m rows and n columns.

**Key facts**
1. Addition requires the same order; multiplication AB requires columns of A = rows of B; matrix multiplication is **not commutative**.
2. **Determinant** of [[a, b],[c, d]] = ad − bc; inverse exists only if det ≠ 0.
3. Inverse of a 2×2: (1 ÷ det) × [[d, −b],[−c, a]]. For larger matrices use technology.
4. Systems of linear equations: Ax = b gives x = A⁻¹b.
5. **Eigenvalues** λ satisfy det(A − λI) = 0; **eigenvectors** v satisfy Av = λv.
6. **Diagonalisation**: A = PDP⁻¹, where D is diagonal of eigenvalues and P holds eigenvectors; then Aⁿ = PDⁿP⁻¹.

**Worked example.** A = [[2, 1],[1, 3]]: det = 6 − 1 = 5, A⁻¹ = (1/5)[[3, −1],[−1, 2]]. Solving 2x + y = 5, x + 3y = 10: x = (1/5)(3·5 − 1·10) = 1, y = (1/5)(−5 + 20) = 3. Check: 2 + 3 = 5 and 1 + 9 = 10. Eigenvalues of B = [[4, 1],[2, 3]]: det(B − λI) = (4 − λ)(3 − λ) − 2 = λ² − 7λ + 10 = 0, so λ = 5 or 2. For λ = 5: −x + y = 0, v = (1, 1). For λ = 2: 2x + y = 0, v = (1, −2).

**Common errors**
- Multiplying element by element.
- Taking AB = BA.
- Forgetting to normalise the sign pattern in the inverse.

> **🧠 Mnemonic — 2×2 inverse**
> **"Swap, Negate, Divide"**
> Swap a and d; negate b and c; divide by determinant
> *Why it sticks:* three verbs in order.

---

## Topic 2 — Functions

### 2.1 Functions and modelling

**Definition.** A **mathematical model** uses a function to represent a real situation; parameters are fitted from data, and the model is evaluated for validity and limitations.

**Key facts**
1. **Linear**: f(x) = mx + c. **Quadratic**: ax² + bx + c. **Exponential**: f(x) = a·bˣ (or a·e^(kx)); growth if b > 1, decay if 0 < b < 1, with horizontal asymptote.
2. **Power**: ax^b. **Sinusoidal**: f(x) = a sin(b(x − c)) + d: amplitude |a|, period 360°/b (or 2π/b), principal axis y = d.
3. **Logistic**: f(x) = L ÷ (1 + Ce^(−kx)): bounded growth with carrying capacity L.
4. **Piecewise** models and composite functions; inverse functions swap x and y.
5. Use regression on the GDC for best-fit models; check residuals and the domain; consider extrapolation risk.

**Worked example.** Tide depth d = 6 + 4cos(30t°) with t in hours: amplitude 4, principal axis 6, period 360 ÷ 30 = 12 hours. At t = 2: d = 6 + 4cos 60° = 8 m. High tide: cos = 1 gives 10 m; low tide: 2 m. Exponential: P = 200 × 1.05^t: after 10 years P = 200 × 1.628895 = 325.78.

**Common errors**
- Calculator in the wrong angle mode.
- Extrapolating a model far beyond the data range.

> **🧠 Mnemonic — Sinusoidal parameters**
> **"A B C D"** → **Amplitude, Beat (period via b), Cycle shift (horizontal c), Datum (vertical d)**
> *Why it sticks:* alphabetical order matches the parameters in a sin(b(x − c)) + d.

---

## Topic 3 — Geometry and trigonometry

### 3.1 Voronoi diagrams

**Definition.** A **Voronoi diagram** partitions a plane into cells so that each cell contains all points closer to its **site** than to any other site.

**Key facts**
1. Cell edges lie on **perpendicular bisectors** of pairs of sites.
2. **Vertices** are equidistant from three (or more) sites: centres of circles through those sites.
3. Applications: nearest-facility problems, "toxic waste dump" (the largest empty circle centred at a Voronoi vertex), territory estimation, interpolation (the nearest-neighbour method).
4. Constructing with three sites: draw the three bisectors; they meet at one point.

**Worked example.** Sites A(0, 0), B(4, 0), C(0, 4). Bisector of AB: x = 2. Bisector of AC: y = 2. Bisector of BC: midpoint (2, 2), BC has slope −1, so the bisector has slope 1: y = x. All meet at (2, 2); distance to each site = √(4 + 4) = √8 ≈ 2.83.

**Common errors**
- Using midpoints only (a bisector is perpendicular to the segment, not just through the midpoint).

### 3.2 Graph theory (HL)

**Definition.** A **graph** consists of **vertices** joined by **edges**; a **weighted graph** has numbers on edges; the **degree** of a vertex is the number of edge ends at it.

**Key facts**
1. Sum of degrees = 2 × number of edges.
2. **Walk, trail, path, cycle, circuit**; a graph is **connected** if every pair is linked; a **tree** is connected with no cycles (n vertices, n − 1 edges).
3. **Euler circuit** exists iff the graph is connected and all vertices have even degree; an **Euler trail** exists iff exactly two vertices have odd degree. **Hamiltonian cycle** visits each vertex once.
4. **Minimum spanning tree**: Kruskal's (add the shortest edge that does not make a cycle) or Prim's.
5. **Chinese postman**: traverse every edge at least once; add the shortest pairing of odd vertices.
6. **Travelling salesman**: upper bound by nearest neighbour; lower bound by deleting a vertex and finding the MST plus its two shortest edges; adjacency matrices count walks (entries of Aⁿ).

**Worked example.** Edges AB 4, AC 2, BC 5, BD 10, CD 3, CE 8, DE 6. Kruskal: AC 2 (accept), CD 3 (accept), AB 4 (accept), BC 5 (A, B, C already connected: reject), DE 6 (accept). Four edges join five vertices: weight = 2 + 3 + 4 + 6 = 15. Chinese postman: total edge weight 30; odd vertices B and D with shortest connection 6: route length = 30 + 6 = 36.

**Common errors**
- Applying Kruskal's rule without checking for cycles.
- Applying the Euler criterion without checking connectedness.

> **🧠 Mnemonic — Euler's rule**
> **"Zero or Two Odd"**
> 0 odd vertices → Euler circuit; 2 odd vertices → Euler trail
> *Why it sticks:* count the odd ones: zero or two works.

---

## Topic 4 — Statistics and probability

### 4.1 Sampling

**Definition.** A **sample** is a subset of a **population** used to make inferences.

**Key facts**
1. **Random**: every member equally likely. **Systematic**: every kth member. **Stratified**: proportional from subgroups. **Quota**: set numbers per group, not random. **Convenience**: easiest to reach.
2. Bias arises from non-random methods or non-response.
3. Larger samples give more reliable estimates.
4. Types of data: discrete, continuous; reliability and validity.

**Worked example.** A school has 600 students, 250 in Year 12. A stratified sample of 60: Year 12 share = 60 × 250 ÷ 600 = 25 students.

**Common errors**
- Calling a quota sample "random".

> **🧠 Mnemonic — Sampling methods**
> **"Real Students Study Quietly, Constantly"**
> R — Random; S — Systematic; S — Stratified; Q — Quota; C — Convenience
> *Why it sticks:* from most to least statistically rigorous.

### 4.2 Correlation and regression

**Definition.** **Correlation** measures the strength and direction of a linear relation; **regression** fits a line to predict y from x.

**Key facts**
1. **Pearson's r** is between −1 and 1; r near ±1 means a strong linear relationship; **Spearman's rank** r_s for monotonic relationships.
2. Least-squares line y = ax + b minimises squared residuals; interpolation is reliable, extrapolation is not.
3. r² = proportion of variation explained.
4. Correlation does not imply causation.
5. Non-linear models: use transformations or regression of other forms.

**Rules.** r = Sxy ÷ √(Sxx·Syy); slope = Sxy ÷ Sxx; line passes through (x̄, ȳ).

**Worked example.** x: 1, 2, 3, 4, 5; y: 2, 4, 5, 4, 5. x̄ = 3, ȳ = 4. Sxy = (−2)(−2) + (−1)(0) + 0 + (1)(0) + (2)(1) = 6; Sxx = 10; Syy = 4 + 0 + 1 + 0 + 1 = 6. r = 6 ÷ √60 = 0.775. Slope = 0.6; intercept = 4 − 0.6 × 3 = 2.2. The line is y = 0.6x + 2.2; at x = 6, y = 5.8. r² = 0.6, so 60% of variation is explained.

**Common errors**
- Regressing x on y when predicting y.
- Reading correlation as proof of cause.

### 4.3 Chi-squared (χ²) tests

**Definition.** The **χ² test** compares observed frequencies with expected frequencies. A **goodness of fit** test checks whether data follow a distribution; a **test for independence** examines two categorical variables in a contingency table.

**Key facts**
1. χ² = Σ (O − E)² ÷ E; expected frequencies should be at least 5 (merge classes if not).
2. Independence: E = (row total × column total) ÷ grand total; df = (rows − 1)(columns − 1).
3. Goodness of fit: df = categories − 1 − parameters estimated.
4. Reject H₀ if χ² > critical value or p < significance level.

**Worked example.** Independence, 2×2 table [[30, 20],[20, 30]], N = 100: each expected count = 50 × 50 ÷ 100 = 25. χ² = 4 × (5² ÷ 25) = 4. df = 1; critical value at 5% = 3.841. Since 4 > 3.841, reject H₀ (association). Goodness of fit: a die rolled 60 times gives 5, 8, 9, 8, 10, 20; expected 10 each. χ² = (25 + 4 + 1 + 4 + 0 + 100) ÷ 10 = 13.4; df = 5; critical value 11.07: reject fairness.

**Common errors**
- Using percentages instead of counts.
- Wrong degrees of freedom.

### 4.4 t-tests

**Definition.** A **t-test** tests hypotheses about means when the population standard deviation is unknown (using the sample standard deviation).

**Key facts**
1. **One-sample**, **two-sample** (pooled variance, equal-variance assumption) and **paired** (on differences).
2. Assumption: approximately normal data.
3. Hypotheses H₀ and H₁; one-tailed vs two-tailed; the p-value is compared with the significance level.

**Rules.** One-sample: t = (x̄ − μ₀) ÷ (s/√n), df = n − 1. Two-sample pooled: s_p² = [(n₁ − 1)s₁² + (n₂ − 1)s₂²] ÷ (n₁ + n₂ − 2); t = (x̄₁ − x̄₂) ÷ (s_p√(1/n₁ + 1/n₂)).

**Worked example.** One-sample: n = 16, x̄ = 52, s = 8, H₀: μ = 50. t = 2 ÷ (8/4) = 1.0, df 15, critical value (two-tail 5%) 2.131: do not reject. Two-sample: n₁ = n₂ = 10, x̄₁ = 12, x̄₂ = 10, s₁ = s₂ = 2: s_p² = (9·4 + 9·4) ÷ 18 = 4, s_p = 2; SE = 2 × √0.2 = 0.894; t = 2 ÷ 0.894 = 2.236; df 18; critical value 2.101: reject H₀.

**Common errors**
- Using the paired test for independent samples.
- Using n instead of n − 1 for degrees of freedom.

### 4.5 Distributions

**Definition.** A **probability distribution** gives probabilities of the values of a random variable.

**Key facts**
1. **Binomial** X ~ B(n, p): fixed trials, two outcomes, constant p, independence; mean np, variance np(1 − p).
2. **Normal** X ~ N(μ, σ²): symmetric bell; z = (x − μ) ÷ σ; use the inverse normal on the GDC.
3. **Poisson** X ~ Po(λ): events at a constant average rate; mean = variance = λ.
4. Expected value E(X) = Σ x·P(x); variance Var(X) = E(X²) − [E(X)]².
5. Central limit theorem: sample means approach normal for large n.

**Rules.** Binomial: P(X = r) = C(n, r) pʳ (1 − p)^(n−r). Poisson: P(X = r) = e^(−λ) λʳ ÷ r!.

**Worked example.** Binomial n = 10, p = 0.3: P(X = 3) = 120 × 0.027 × 0.0823543 = 0.2668. Normal N(100, 15²): P(X > 130): z = 2, so P = 0.0228. Poisson λ = 3: P(X = 2) = e^(−3) × 9 ÷ 2 = 0.04979 × 4.5 = 0.2240.

**Common errors**
- Using a binomial when trials are not independent.
- Reading P(X ≥ r) as P(X ≤ r) on the GDC.

> **🧠 Mnemonic — Binomial conditions**
> **"BINS"**
> B — Binary outcomes; I — Independent trials; N — fixed Number of trials; S — constant Success probability
> *Why it sticks:* drop each trial into one of two bins.

### 4.6 Markov chains and transition matrices (HL)

**Definition.** A **Markov chain** models a system moving between states where the next state depends only on the present state; a **transition matrix** T holds the probabilities.

**Key facts**
1. State vector sₙ = Tⁿ s₀ (columns of T sum to 1 under this convention).
2. **Steady state** (long-run distribution): s with Ts = s, entries summing to 1; it corresponds to the eigenvalue 1.
3. Regular chains reach a unique steady state regardless of the start.
4. **Absorbing** states cannot be left.
5. > ⚠️ Unverified — some textbooks use row-stochastic matrices (rows sum to 1) and row vectors; this file uses the column convention consistent with s_{n+1} = T sₙ.

**Worked example.** T = [[0.7, 0.4],[0.3, 0.6]] and s₀ = (1, 0). s₁ = (0.7, 0.3). s₂ = (0.7·0.7 + 0.4·0.3, 0.3·0.7 + 0.6·0.3) = (0.61, 0.39). Steady state: 0.3a = 0.4b, a + b = 1: b = 3/7, a = 4/7 ≈ (0.571, 0.429).

**Common errors**
- Multiplying in the wrong order (sT instead of Ts).
- Mixing the row and column conventions halfway through a question.

---

## Topic 5 — Calculus

### 5.1 Numerical methods

**Definition.** **Numerical methods** approximate solutions where exact answers are hard.

**Key facts**
1. **Euler's method**: y_{n+1} = y_n + h·f(x_n, y_n). Smaller h gives better accuracy. For systems, update each variable in the same step.
2. **Trapezoidal rule**: ∫ f ≈ (h/2)[f₀ + 2(f₁ + … + f_{n−1}) + f_n].
3. Root finding with the GDC solver.
4. Errors accumulate; choose h to balance accuracy and effort.

**Worked example.** dy/dx = x + y, y(0) = 1, h = 0.1. y₁ = 1 + 0.1(0 + 1) = 1.1; y₂ = 1.1 + 0.1(0.1 + 1.1) = 1.22; y₃ = 1.22 + 0.1(0.2 + 1.22) = 1.362. Exact solution y = 2eˣ − x − 1 gives y(0.3) = 1.3997; error ≈ 0.038. Trapezoid: ∫₀¹ x² dx with n = 4, h = 0.25: 0.125 × [0 + 2(0.0625 + 0.25 + 0.5625) + 1] = 0.125 × 2.75 = 0.34375 (exact 0.3333).

**Common errors**
- Using the new y when computing f within the same step.

### 5.2 Differential equations

**Definition.** A **differential equation** relates a function to its derivatives; a solution is a function satisfying it.

**Key facts**
1. **Separable**: dy/dx = f(x)g(y) → ∫ dy/g(y) = ∫ f(x) dx; include the constant and use the initial condition.
2. **Exponential growth/decay**: dy/dt = ky gives y = Ae^(kt).
3. **Coupled (systems) of first-order equations**: dx/dt = ax + by, dy/dt = cx + dy; written as X′ = AX, with solution built from eigenvalues and eigenvectors: X = c₁e^(λ₁t)v₁ + c₂e^(λ₂t)v₂.
4. Slope fields visualise solutions.

**Worked example.** dy/dx = 2xy, y(0) = 3: ln y = x² + c, so y = Ae^(x²), A = 3, giving y = 3e^(x²). System: X′ = [[1, 2],[2, 1]]X, X(0) = (3, 1). Eigenvalues: (1 − λ)² − 4 = 0, λ = 3 or −1, with v₁ = (1, 1), v₂ = (1, −1). c₁ + c₂ = 3 and c₁ − c₂ = 1 give c₁ = 2, c₂ = 1. X = 2e^(3t)(1, 1) + e^(−t)(1, −1).

**Common errors**
- Dropping the constant of integration before applying the initial condition.

### 5.3 Phase portraits

**Definition.** A **phase portrait** plots trajectories of a system in the (x, y) plane; **equilibrium points** occur where all derivatives are zero.

**Key facts**
1. For X′ = AX the origin is the equilibrium; classify using eigenvalues:
 - both real positive: **unstable node (source)**
 - both real negative: **stable node (sink)**
 - real of opposite sign: **saddle**
 - complex with positive real part: **unstable spiral**; negative real part: **stable spiral**
 - purely imaginary: **centre** (closed orbits)
2. Eigenvectors give the straight-line trajectories.
3. For non-linear systems (e.g. predator–prey), find equilibria and linearise; Lotka–Volterra gives closed cycles.
4. Trajectories do not cross.

**Worked example.** For the system above, λ = 3 and −1 (opposite signs): saddle. Trajectories approach along (1, −1) (stable direction, λ = −1) and leave along (1, 1) (unstable direction, λ = 3). For B = [[4, 1],[2, 3]], λ = 5 and 2 are both positive: unstable node.

**Common errors**
- Mixing up "stable" with "positive eigenvalue".

> **🧠 Mnemonic — Phase portrait classification**
> **"Plus Plus Pushes Out; Minus Minus Mops In; Mixed is a Saddle"**
> both eigenvalues positive → source (unstable); both negative → sink (stable); mixed signs → saddle
> *Why it sticks:* sign tells direction of flow along each eigenvector.


### Paper 3 and exploration toolkit

**Definition.** Paper 3 (HL only) consists of two extended problem-solving investigations; the exploration is a written piece of mathematics on a topic of the candidate's choice.

**Key facts**
1. Paper 3 questions are structured: explore a few cases, spot a pattern, form a conjecture, justify or prove it, then apply or extend it. Technology (GDC, spreadsheets) is expected.
2. A good modelling approach: define the real problem, choose variables, state assumptions, build the model, solve, interpret, test against data, refine.
3. Typical HL tools that recur: matrices and eigenvalues (Markov chains, systems), regression and hypothesis tests, numerical methods, graph algorithms.
4. The exploration is assessed on communication, mathematical presentation, personal engagement, reflection and use of mathematics; it should use topics beyond a plain textbook exercise.

**Worked example.** Investigation on loan repayment: compute PMT for 10 years (1,332.25), then for 15 years at 6% (i = 0.005, n = 180: (1.005)^−180 = 0.407482, PMT = 600 ÷ 0.592518 = 1,012.63); compare the total paid: 120 × 1,332.25 = 159,870 against 180 × 1,012.63 = 182,273. The longer loan costs about 22,400 more in interest.

**Common errors**
- Stating a conjecture without testing enough cases.
- Giving a numerical answer without interpreting it.

---

## Assessment overview (HL, 2019 guide)

| Component | Format |
|---|---|
| Paper 1 | Short response, technology required |
| Paper 2 | Extended response, technology required |
| Paper 3 | HL only, two extended problem-solving investigations |
| Internal Assessment | Mathematical exploration, 20% |

> ⚠️ Unverified — durations and weightings of Papers 1 to 3 are not stated in the parent file; only the 20% weight of the exploration is given there.

**Exam tips.** Show method and write answers to three significant figures unless told otherwise. State the model, the parameters and the assumptions. Interpret each result in context.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | TVM solver inputs | "N I P P F P C"** → **"Nine Ices Pleased Peter's Fun, Please Come" | N — number of periods; I% — interest rate; PV — present value; PMT — payment; FV — future value; P/Y — payments per year; C/Y — compounding per year |
| 2 | 2×2 inverse | "Swap, Negate, Divide" | Swap a and d; negate b and c; divide by determinant |
| 3 | Sinusoidal parameters | "A B C D"** → **Amplitude, Beat (period via b), Cycle shift (horizontal c), Datum (vertical d) |  |
| 4 | Euler's rule | "Zero or Two Odd" | 0 odd vertices → Euler circuit; 2 odd vertices → Euler trail |
| 5 | Sampling methods | "Real Students Study Quietly, Constantly" | R — Random; S — Systematic; S — Stratified; Q — Quota; C — Convenience |
| 6 | Binomial conditions | "BINS" | B — Binary outcomes; I — Independent trials; N — fixed Number of trials; S — constant Success probability |
| 7 | Phase portrait classification | "Plus Plus Pushes Out; Minus Minus Mops In; Mixed is a Saddle" | both eigenvalues positive → source (unstable); both negative → sink (stable); mixed signs → saddle |

---

## Sources
- Parent syllabus: `../IB-India_Class-12_Commerce.md` section 3.3 (Mathematics AI HL, 2019 guide).
- IB Mathematics: Applications and Interpretation guide (first assessment 2021) and standard HL textbooks.
> ⚠️ Unverified — the parent file gives topic lists but not the sub-topic wording of the guide; headings here follow the parent file's named areas.
