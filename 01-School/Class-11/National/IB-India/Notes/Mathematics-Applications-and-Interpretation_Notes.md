---
notes_for: school|IB-India|Class-11|Commerce
board: IB-India
level: Class 11 (IB DP Year 1)
subject: Mathematics - Applications and Interpretation (HL/SL)
textbook: No prescribed text; commonly OUP (2019), Haese (2019), Hodder (2019) AI coursebooks
session: 2026-27
mnemonic_count: 9
last_written: 2026-10-20
---

# IB-India Class 11 (DP Year 1) — Mathematics: Applications and Interpretation: Complete Study Notes

*Based on the syllabus in `../IB-India_Class-11_Commerce.md` §3.3 · 2019 guide*

## How to use these notes

The five syllabus topics are the five units; each sub-topic row in the syllabus is its own heading. Items marked **(HL)** are Higher Level only. A graphic display calculator (GDC) is mandatory and allowed in every AI paper, so methods say where the GDC does the work; still show the setup (formula, values, or "GDC: command") in exam answers. Mnemonics are shown as blockquote boxes headed with the brain icon and collected at the end.

---

## Unit 1 — Number and algebra

### 1.1 Standard form

**Definition.** **Standard form** (scientific notation) writes a number as a × 10^k, with 1 ≤ a < 10 and k an integer.

**Key facts**
1. Large numbers: k positive; small numbers: k negative.
2. Multiplication: multiply the a's, add the exponents; division: divide a's, subtract exponents. Renormalise if a ≥ 10.
3. GDC displays as `E` notation (e.g. 3.2E5 = 3.2 × 10⁵).

**Worked example.** (3 × 10⁵) × (4 × 10⁻²) = 12 × 10³ = 1.2 × 10⁴.

**Common errors**
- Leaving a = 12 (not between 1 and 10).
- Writing 3.2E5 in an answer; write 3.2 × 10⁵.

### 1.2 Approximation, error bounds and percentage error

**Definition.** **Rounding** to decimal places (d.p.) or significant figures (s.f.). **Percentage error** compares an approximation to the exact value.

**Rules**
- Percentage error ε = |v_A − v_E| ÷ |v_E| × 100, where v_A = approximate, v_E = exact.
- Lower and upper bounds of a measurement are ± half of the unit of the last given digit (e.g. 12 cm → 11.5 ≤ x < 12.5).
- Do not round intermediate values; round only the final answer to 3 s.f. unless stated.

**Worked example.** Exact value 3.14159; approximation 3.14: ε = |3.14 − 3.14159| ÷ 3.14159 × 100 = 0.0506%.

**Common errors**
- Using the approximate value as denominator.
- Rounding too early.

### 1.3 Sequences and series, arithmetic and geometric

**Definition.** An **arithmetic sequence** has a constant difference d; a **geometric sequence** has a constant ratio r.

**Rules / formulas**
- Arithmetic: uₙ = u₁ + (n − 1)d; Sₙ = n/2 [2u₁ + (n − 1)d] = n/2 (u₁ + uₙ).
- Geometric: uₙ = u₁ rⁿ⁻¹; Sₙ = u₁(rⁿ − 1) ÷ (r − 1), r ≠ 1.
- Sum to infinity (|r| < 1): S∞ = u₁ ÷ (1 − r).
- Sigma notation Σ for series; GDC can generate terms and sums.

**Worked example.** Geometric: u₁ = 3, r = 2. u₆ = 3 × 2⁵ = 96. S₆ = 3(2⁶ − 1) ÷ (2 − 1) = 189. For u₁ = 8, r = ½: S∞ = 8 ÷ (1 − ½) = 16.

**Common errors**
- Using n instead of n − 1 in the exponent.
- Applying S∞ when |r| ≥ 1.

> **🧠 Mnemonic — which sequence adds, which multiplies**
> **"Arithmetic ADDS (common Difference); Geometric GROWS by multiplying (common Ratio)"**
> Arithmetic — add d each step
> Geometric — multiply by r each step
> *Why it sticks:* A and D go together; G and R (geometric ratio) go together.

### 1.4 Financial applications — compound interest, annuities, amortisation, depreciation

**Definition.** **Compound interest** earns interest on interest. An **annuity** is a series of equal payments at regular intervals. **Amortisation** repays a loan by regular payments covering interest and principal. **Depreciation** is loss of asset value over time.

**Rules / formulas**
- FV = PV × (1 + r ÷ (100k))^(kn), r = nominal annual rate (%), k = compounding periods per year, n = years.
- Depreciation: V = PV × (1 − r ÷ 100)ⁿ (reducing balance).
- Real value after inflation: adjust by dividing by (1 + inflation)ⁿ.
- Annuity/amortisation: use the GDC **TVM solver** with N (periods), I% (annual rate), PV, PMT, FV, P/Y, C/Y; enter cash received as positive, paid as negative.

**Worked example.** ₹50,000 at 6% compounded quarterly for 3 years: FV = 50,000 × (1 + 6/400)^12 = 50,000 × 1.015^12 ≈ 50,000 × 1.19562 ≈ ₹59,781.

**Common errors**
- Using annual rate for each period without dividing by k.
- Wrong signs in TVM solver (PV and FV opposite signs).

### 1.5 Exponents and logarithms

**Definition.** A **logarithm** is the inverse of an exponential: log_a b = c ⇔ aᶜ = b (a > 0, a ≠ 1, b > 0).

**Rules**
- aᵐ × aⁿ = aᵐ⁺ⁿ; aᵐ ÷ aⁿ = aᵐ⁻ⁿ; (aᵐ)ⁿ = aᵐⁿ; a⁻ⁿ = 1/aⁿ; a^(1/n) = ⁿ√a.
- log(xy) = log x + log y; log(x/y) = log x − log y; log xᵖ = p log x.
- Solving aˣ = b: x = log b ÷ log a (or use the GDC solver).

**Worked example.** Solve 2ˣ = 50: x = log 50 ÷ log 2 = 5.64 (3 s.f.).

**Common errors**
- log(x + y) ≠ log x + log y.
- Taking the log of zero or a negative number.

### 1.6 Systems of linear equations

**Definition.** A **system** is two or more linear equations in the same unknowns.

**Key facts**
1. Methods: substitution, elimination, GDC (matrix or polynomial/simultaneous solver).
2. Outcomes: unique solution (lines intersect), none (parallel), infinitely many (same line).
3. AI SL: up to 3 equations in 3 unknowns by GDC; in matrix form A x = b → x = A⁻¹ b.

**Worked example.** x + y = 7, 2x − y = 2: add: 3x = 9 → x = 3, y = 4.

**Common errors**
- Misreading no-solution case as an error.
- Not checking by substitution.

### 1.7 (HL) Complex numbers and phase

**Definition.** A **complex number** z = a + bi, with i² = −1. a = real part, b = imaginary part.

**Rules**
- Modulus |z| = √(a² + b²); argument (phase) θ = arg z, tan θ = b ÷ a (check the quadrant).
- Polar (modulus-argument) form: z = r(cos θ + i sin θ) = r cis θ.
- Operations: add/subtract componentwise; multiply (a + bi)(c + di) = (ac − bd) + (ad + bc)i; conjugate z* = a − bi; z z* = |z|².
- Division: multiply numerator and denominator by the conjugate of the denominator.
- Phase appears in AC circuits and sinusoidal models: sum of sinusoids of the same frequency has a combined amplitude and phase.

**Worked example.** (2 + 3i)(1 − i) = 2 − 2i + 3i − 3i² = 2 + i + 3 = 5 + i.

**Common errors**
- Forgetting i² = −1.
- Using the wrong quadrant for θ.

> ⚠️ Unverified — the syllabus file lists "complex numbers and phase" without further detail; whether Euler form is required in the AI guide could not be confirmed. Treat polar form as the core; verify the rest.

### 1.8 (HL) Matrices, eigenvalues and eigenvectors

**Definition.** A **matrix** is a rectangular array of numbers. An **eigenvector** v of square matrix A satisfies A v = λ v for a scalar **eigenvalue** λ (v ≠ 0).

**Rules**
- Eigenvalues solve det(A − λI) = 0 (characteristic equation).
- For each λ, solve (A − λI) v = 0 to get an eigenvector.
- Matrix operations: add (same size), multiply (columns of first = rows of second; not commutative), determinant (2×2: ad − bc), inverse (2×2: (1/det) [[d, −b], [−c, a]]). GDC for larger matrices and powers.
- Applications: Markov chains (steady state is the eigenvector for λ = 1), coupled differential equations.

**Worked example.** A = [[2, 0], [0, 3]]: det(A − λI) = (2 − λ)(3 − λ) = 0 → λ = 2, 3. For λ = 2: v = (1, 0)ᵀ.

**Common errors**
- Multiplying matrices in the wrong order.
- Letting a zero vector count as an eigenvector.

---

## Unit 2 — Functions

### 2.1 Linear, quadratic, exponential, logarithmic, sinusoidal and piecewise models

**Definition.** A **function** assigns each input exactly one output. **Models** use functions to describe real situations.

**Key facts**
1. Linear: f(x) = mx + c (gradient m, y-intercept c).
2. Quadratic: f(x) = ax² + bx + c; vertex at x = −b ÷ 2a; roots by factorising, formula x = (−b ± √(b² − 4ac)) ÷ 2a or GDC; discriminant Δ = b² − 4ac decides number of real roots.
3. Exponential: f(x) = k aˣ + c (growth a > 1, decay 0 < a < 1; horizontal asymptote y = c). Also f(x) = k e^(rx).
4. Logarithmic: inverse of exponential; vertical asymptote.
5. Sinusoidal: f(x) = a sin(b(x − c)) + d; amplitude |a|, period 360° ÷ b (or 2π ÷ b), principal axis y = d, phase shift c.
6. Piecewise: different rules on different domains (e.g. tax bands, taxi fares).
7. Domain = allowable inputs; range = outputs.

**Worked example.** Sinusoidal tide model h(t) = 2 sin(30t) + 5 (t in hours, degrees): amplitude 2 m, mean depth 5 m, period 360 ÷ 30 = 12 hours.

**Common errors**
- Setting calculator to degrees when radians are needed (or vice versa).
- Ignoring the domain restriction of a model.

> **🧠 Mnemonic — sinusoidal parameters**
> **"A-B-C-D: Amplitude, Bend (period), Cross (shift), Depth (axis)"**
> a — amplitude
> b — frequency factor (period = 360/b)
> c — horizontal shift
> d — vertical shift / principal axis
> *Why it sticks:* The letters run alphabetically in f(x) = a sin(b(x − c)) + d.

### 2.2 Direct and inverse variation

**Definition.** y varies **directly** with x if y = kx; **inversely** if y = k ÷ x (k constant).

**Key facts**
1. Direct: graph a straight line through origin. Inverse: hyperbola.
2. Also y ∝ xⁿ (power functions) and y = k/xⁿ.
3. Find k from given data, then predict.

**Worked example.** y ∝ 1/x; y = 6 when x = 4 → k = 24. Then x = 8 → y = 3.

**Common errors**
- Using direct variation for inverse situations.

### 2.3 Graphing with technology

**Definition.** Using a GDC or software to plot, trace and analyse functions.

**Key facts**
1. Find intercepts, vertex (min/max), intersection points, asymptotes with GDC tools.
2. Choose a viewing window to show key features; sketch with labelled axes and key points.
3. "Sketch" = general shape with key features; "draw" = accurate; "plot" = points.
4. Solve f(x) = g(x) by intersection of graphs.

**Worked example.** Solve x² − 3x = 2ˣ − 4: graph both, find intersections.

**Common errors**
- Window too small to see all roots.
- Reporting rounded GDC values to fewer than 3 s.f.

### 2.4 Transformations

**Definition.** Operations that change a graph's position, shape or orientation.

**Rules**
- y = f(x) + b: translate up b. y = f(x − a): translate right a.
- y = a f(x): vertical stretch factor a. y = f(bx): horizontal stretch factor 1/b.
- y = −f(x): reflect in x-axis. y = f(−x): reflect in y-axis.

**Worked example.** y = (x − 2)² + 3 is y = x² shifted 2 right and 3 up; vertex (2, 3).

**Common errors**
- Getting the direction wrong for horizontal shifts.

> **🧠 Mnemonic — inside vs outside transformations**
> **"Outside is Obvious, Inside is Inverse"**
> f(x) + b, a f(x), −f(x) — outside the bracket: does what it says (up, taller, flip)
> f(x − a), f(bx), f(−x) — inside the bracket: does the opposite (x − a moves right; bx compresses by 1/b)
> *Why it sticks:* Two O's for outside, two I's for inside.

### 2.5 (HL) Modelling with logistic and other functions

**Definition.** The **logistic function** models growth with a limit: f(x) = L ÷ (1 + C e^(−kx)), L = carrying capacity.

**Key facts**
1. Starts exponentially, then slows; S-shaped; horizontal asymptotes y = 0 and y = L; inflection (fastest growth) at y = L/2.
2. Other models: cubic, quartic, power, trig. Fit using GDC regression.
3. Evaluate a model by fit, context and limitations (domain, extrapolation).

**Worked example.** Population f(t) = 1000 ÷ (1 + 9e^(−0.5t)): at t = 0, f = 100; limit 1000.

**Common errors**
- Treating the maximum rate as at y = L rather than L/2.

### 2.6 Composite and inverse functions

**Definition.** **Composite** (f ∘ g)(x) = f(g(x)). **Inverse** f⁻¹ undoes f: f⁻¹(f(x)) = x.

**Rules**
- To find f⁻¹: write y = f(x), swap x and y, solve for y.
- Graph of f⁻¹ is the reflection of f in y = x. Domain of f⁻¹ = range of f.
- Only one-to-one functions have inverses.

**Worked example.** f(x) = 2x + 3, g(x) = x². (f ∘ g)(x) = 2x² + 3; (g ∘ f)(x) = (2x + 3)². f⁻¹(x) = (x − 3) ÷ 2.

**Common errors**
- Confusing f⁻¹ with 1/f.
- Reversing the order of composition.

---

## Unit 3 — Geometry and trigonometry

### 3.1 Distance, midpoint and volume/surface area of 3-D solids

**Rules / formulas** (in the formula booklet)
- Distance between (x₁, y₁), (x₂, y₂): d = √((x₂ − x₁)² + (y₂ − y₁)²); midpoint ((x₁ + x₂)/2, (y₁ + y₂)/2). 3-D: add z terms.
- Prism/cylinder V = base area × height; cylinder V = πr²h, curved SA = 2πrh.
- Pyramid/cone: V = ⅓ × base area × h; cone V = ⅓πr²h, curved SA = πrl (l = slant height).
- Sphere: V = 4/3 πr³; SA = 4πr².

**Worked example.** Cone r = 3, h = 4: V = ⅓π(9)(4) = 12π ≈ 37.7; slant l = 5, curved SA = π(3)(5) = 15π.

**Common errors**
- Using height instead of slant height in curved SA.
- Forgetting the ⅓ for cones/pyramids.

### 3.2 Right-angled and non-right-angled trigonometry — sine rule, cosine rule, area formula

**Rules**
- Right triangle: sin θ = opp/hyp, cos θ = adj/hyp, tan θ = opp/adj.
- Sine rule: a/sin A = b/sin B = c/sin C (use with angle–side pairs; ambiguous case possible for SSA).
- Cosine rule: c² = a² + b² − 2ab cos C; rearranged cos C = (a² + b² − c²) ÷ 2ab.
- Area = ½ ab sin C.

**Worked example.** a = 7, b = 9, C = 50°: c² = 49 + 81 − 2(7)(9)cos 50° = 130 − 80.99 = 49.0 → c ≈ 7.00. Area = ½(7)(9) sin 50° = 24.1.

**Common errors**
- GDC in radian mode when angles are in degrees.
- Using the sine rule when you have no angle–side pair (use cosine rule).

> **🧠 Mnemonic — right-angle trig ratios**
> **SOH-CAH-TOA**
> SOH — Sin = Opposite / Hypotenuse
> CAH — Cos = Adjacent / Hypotenuse
> TOA — Tan = Opposite / Adjacent
> *Why it sticks:* Chant it as one Sanskrit-sounding word.

> **🧠 Mnemonic — which rule to use**
> **"Sine needs a pair; Cosine needs the rest" **
> Sine rule — a matching side and angle known
> Cosine rule — SAS (two sides and included angle) or SSS
> *Why it sticks:* Pairs go with sine; everything else is cosine.

### 3.3 Bearings

**Definition.** A **bearing** is an angle measured **clockwise from north**, written with three digits (e.g. 045°).

**Key facts**
1. Draw a north line at each point; angles on the same side add to 180° (co-interior).
2. Back bearing = bearing ± 180°.
3. Combine with sine/cosine rule for navigation.

**Worked example.** Bearing of B from A is 065°; bearing of A from B = 065° + 180° = 245°.

**Common errors**
- Measuring anticlockwise or from the wrong north line.
- Dropping the leading zero (write 045°).

### 3.4 Radian measure

**Definition.** One **radian** is the angle subtended at the centre of a circle by an arc equal in length to the radius. 180° = π radians.

**Rules**
- Degrees × π/180 = radians; radians × 180/π = degrees.
- Arc length l = rθ; sector area A = ½ r² θ (θ in radians).

**Worked example.** r = 6, θ = 2 rad: l = 12; A = ½(36)(2) = 36.

**Common errors**
- Using degrees in l = rθ.
- Wrong calculator mode.

### 3.5 Voronoi diagrams

**Definition.** A **Voronoi diagram** partitions the plane into cells, each containing the points closer to one **site** than to any other.

**Key facts**
1. Cell edges are on **perpendicular bisectors** between neighbouring sites; vertices are where three or more edges meet (equidistant from the sites).
2. Uses: nearest facility (hospital, shop), territory allocation.
3. **Toxic waste dump problem**: the best location (farthest from all sites) lies at a Voronoi vertex.
4. Construct by drawing perpendicular bisectors and keeping only the relevant sections. Added sites ("incremental" method) change local cells.

**Worked example.** Sites A(0,0), B(4,0): bisector is x = 2; points with x < 2 are nearer A.

**Common errors**
- Drawing a bisector across the whole plane instead of only where those two sites are the nearest.

### 3.6 (HL) Vectors, vector equations of lines, scalar and vector products

**Rules**
- Vector v = (v₁, v₂, v₃); magnitude |v| = √(v₁² + v₂² + v₃²).
- Line: r = a + λd (a = position vector of a point, d = direction vector, λ scalar).
- Scalar (dot) product: v · w = |v||w| cos θ = v₁w₁ + v₂w₂ + v₃w₃; perpendicular if v · w = 0.
- Vector (cross) product: |v × w| = |v||w| sin θ; magnitude = area of the parallelogram on v and w.
- Two lines in 3-D: parallel, intersecting, or skew.

**Worked example.** v = (1, 2, 3), w = (4, −1, 2): v · w = 4 − 2 + 6 = 8.

**Common errors**
- Assuming lines in 3-D that do not meet must be parallel (they may be skew).
- Forgetting the cross product is not commutative.

### 3.7 (HL) Graph theory — adjacency matrices, minimum spanning trees, Chinese postman, travelling salesman

**Definition.** A **graph** has vertices joined by edges (weighted, directed or undirected).

**Key facts**
1. **Adjacency matrix**: entry (i, j) = number of edges between i and j; powers Mⁿ count walks of length n.
2. **Minimum spanning tree** (MST): connects all vertices with least total weight; algorithms: **Kruskal** (add smallest edge not forming a cycle) and **Prim**.
3. **Eulerian circuit** exists if all vertices have even degree; Eulerian trail if exactly two odd.
4. **Chinese postman**: shortest route that traverses every edge at least once and returns; repeat the cheapest pairing of odd vertices.
5. **Travelling salesman (TSP)**: visit every vertex once, return to start; no known efficient exact method; use **nearest neighbour** for an upper bound and **deleted vertex** with MST for a lower bound.
6. Hamiltonian cycle visits each vertex once.

**Worked example.** Graph with 4 odd-degree vertices: pair them to minimise added repeated edges, add that to total edge weight.

**Common errors**
- Confusing Eulerian (every edge) with Hamiltonian (every vertex).
- Applying nearest neighbour and claiming optimality.

---

## Unit 4 — Statistics and probability

### 4.1 Sampling, reliability and bias

**Definition.** A **population** is the whole group; a **sample** is a subset used to infer about it.

**Key facts**
1. Methods: simple random, systematic, stratified, quota, convenience; non-random methods risk bias.
2. Reliability: repeated measurements give consistent results; validity: measures what is intended.
3. Bias sources: sampling bias, non-response, leading questions.
4. Larger and more representative samples improve reliability.

**Worked example.** Surveying only the first 50 shoppers at one mall is convenience sampling: biased.

**Common errors**
- Confusing quota sampling (non-random) with stratified (random within strata).

### 4.2 Descriptive statistics, outliers, box plots

**Rules**
- Mean x̄ = Σx ÷ n; median = middle; mode = most frequent; range = max − min; IQR = Q3 − Q1.
- Standard deviation σ measures spread (use GDC); variance = σ².
- **Outlier** if value < Q1 − 1.5 × IQR or > Q3 + 1.5 × IQR.
- Box-and-whisker: min, Q1, median, Q3, max (whiskers stop at the last non-outlier; outliers marked).
- Grouped data: use midpoints for estimating mean; cumulative frequency graph for median/quartiles.

**Worked example.** Q1 = 20, Q3 = 30: IQR = 10; outlier bounds: 20 − 15 = 5 and 30 + 15 = 45.

**Common errors**
- Using range (not IQR) in the outlier test.
- Reading the median from frequency instead of cumulative frequency.

### 4.3 Linear correlation, Pearson's r, regression

**Definition.** **Correlation** measures linear association; **Pearson's product-moment coefficient r** ranges from −1 to +1.

**Key facts**
1. r near +1 strong positive; near −1 strong negative; near 0 weak/no linear relationship. Correlation ≠ causation.
2. Regression line y on x: y = a x + b (GDC); use to predict y from x within the data range (interpolation); extrapolation is less reliable.
3. Gradient = change in y per unit of x; intercept = predicted y when x = 0 (may be meaningless).
4. Use y on x to predict y; do not use it to predict x.

**Worked example.** Advertising spend (x) vs sales (y): y = 3.2x + 15, r = 0.92: strong positive; each extra unit of spend predicts 3.2 more sales.

**Common errors**
- Concluding causation from correlation.
- Extrapolating far beyond the data.

### 4.4 Probability, conditional probability, Venn and tree diagrams

**Rules**
- P(A) = n(A) ÷ n(U); P(A′) = 1 − P(A).
- Union: P(A ∪ B) = P(A) + P(B) − P(A ∩ B). Mutually exclusive: P(A ∩ B) = 0.
- Conditional: P(A | B) = P(A ∩ B) ÷ P(B). Independent: P(A ∩ B) = P(A)P(B).
- Tree diagrams: multiply along branches; add between branches. Venn diagrams for sets.

**Worked example.** P(A) = 0.5, P(B) = 0.4, P(A ∩ B) = 0.2: P(A ∪ B) = 0.7; P(A | B) = 0.2/0.4 = 0.5 = P(A) so A and B are independent.

**Common errors**
- Assuming events are independent without checking.
- Confusing "mutually exclusive" with "independent".

### 4.5 Discrete and continuous random variables, expectation

**Definition.** A **discrete random variable** takes countable values with probabilities summing to 1. A **continuous** one takes values in an interval (probability by area under a density curve).

**Rules**
- Σ P(X = x) = 1.
- Expected value E(X) = Σ x P(X = x).
- Fair game if E(gain) = 0.

**Worked example.** X: 1, 2, 3 with P = 0.2, 0.5, 0.3 → E(X) = 0.2 + 1.0 + 0.9 = 2.1.

**Common errors**
- Probabilities not summing to 1.
- Treating E(X) as a value X must take.

### 4.6 Binomial and normal distributions

**Rules**
- **Binomial** X ~ B(n, p): fixed n independent trials, two outcomes, constant p. P(X = r) = ⁿCᵣ pʳ (1 − p)ⁿ⁻ʳ; E(X) = np; Var(X) = np(1 − p). GDC: binompdf, binomcdf.
- **Normal** X ~ N(μ, σ²): symmetric, bell-shaped. z = (x − μ) ÷ σ. GDC: normalcdf, invNorm.
- About 68%, 95%, 99.7% of data lie within 1, 2, 3 standard deviations of the mean.

**Worked example.** X ~ B(10, 0.3): P(X = 3) = 120 × 0.027 × 0.7⁷ = 0.267 (3 s.f.).

**Common errors**
- Using normalcdf bounds the wrong way round.
- Using binomial when trials are not independent.

> **🧠 Mnemonic — normal empirical rule**
> **68 – 95 – 99.7**
> 1σ — about 68% within
> 2σ — about 95% within
> 3σ — about 99.7% within
> *Why it sticks:* Read the numbers like a short phone code.

### 4.7 Hypothesis testing — χ² test for independence and goodness of fit, t-tests

**Definition.** A **hypothesis test** decides whether sample data give enough evidence to reject a **null hypothesis H₀** in favour of the alternative H₁.

**Rules**
- Steps: state H₀ and H₁; significance level α (often 5%); compute test statistic and **p-value** (GDC); if p < α reject H₀, else do not reject; state conclusion in context.
- **χ² independence**: H₀ the variables are independent. Expected = (row total × column total) ÷ grand total. χ² = Σ (O − E)² ÷ E. Degrees of freedom = (rows − 1)(columns − 1). Condition: all expected values ≥ 5.
- **χ² goodness of fit**: compare observed with expected distribution; df = categories − 1 (minus parameters estimated).
- **t-test**: one-sample (mean against a value); two-sample (compare two means; GDC); assumes roughly normal populations.

**Worked example.** χ² test: p-value = 0.03 < 0.05: reject H₀; there is evidence the variables are associated.

**Common errors**
- Writing "accept H₀" (say "do not reject").
- Not checking expected frequencies ≥ 5.

> **🧠 Mnemonic — p-value decision rule**
> **"If p is low, H₀ must go"**
> p < α — reject H₀
> p ≥ α — do not reject H₀
> *Why it sticks:* A two-line rhyme taught widely in statistics classes.

### 4.8 (HL) Non-linear regression, transformations to linearity

**Definition.** Fitting curves (exponential, power, quadratic, cubic, sinusoidal) to data.

**Key facts**
1. Use the GDC regression tool; compare **R²** (coefficient of determination; closer to 1 means better fit).
2. **Linearise**: for y = a bˣ take ln y vs x (linear); for y = a xᵏ take ln y vs ln x (slope k).
3. Residual plots show whether the model suits the data.

**Worked example.** Data fit y = 2·1.5ˣ; plotting ln y against x gives a line with gradient ln 1.5 and intercept ln 2.

**Common errors**
- Choosing the highest R² without considering context or extrapolation.

### 4.9 (HL) Confidence intervals, Poisson distribution, Type I and II errors

**Definition.** A **confidence interval** (CI) is a range likely to contain a population parameter at a stated confidence level (e.g. 95%).

**Key facts**
1. Mean CI: x̄ ± t × s ÷ √n (GDC: TInterval). Wider for higher confidence and smaller n.
2. **Poisson** X ~ Po(m): counts of random events in a fixed interval; mean = variance = m; P(X = r) = e⁻ᵐ mʳ ÷ r!. GDC: poissonpdf/cdf.
3. **Type I error**: reject H₀ when it is true (probability α). **Type II error**: fail to reject H₀ when it is false (probability β).

**Worked example.** Calls average 4 per hour: P(X = 2) = e⁻⁴ × 16 ÷ 2 = 0.147.

**Common errors**
- Interpreting 95% CI as "95% chance the sample mean is in the interval".
- Mixing up Type I and Type II.

> **🧠 Mnemonic — Type I vs Type II errors**
> **"Type I = False alarm; Type II = Missed alarm"**
> Type I (α) — reject H₀ though it is true (a false alarm)
> Type II (β) — keep H₀ though it is false (a missed detection)
> *Why it sticks:* The fire-alarm image makes the two mistakes distinct.

### 4.10 (HL) Markov chains

**Definition.** A **Markov chain** is a sequence of states where the next state depends only on the current one. A **transition matrix** T holds the probabilities.

**Rules**
- Each column (or row, check the convention in the question) sums to 1.
- State after n steps: sₙ = Tⁿ s₀ (with column convention).
- **Steady state** s: T s = s with entries summing to 1 (eigenvector for λ = 1).
- Regular chains converge to the same steady state.

**Worked example.** T = [[0.9, 0.5], [0.1, 0.5]] (columns sum to 1). Steady state: 0.9a + 0.5b = a → 0.5b = 0.1a → a = 5b; a + b = 1 → (5/6, 1/6).

**Common errors**
- Row/column convention mix-up.
- Forgetting the entries must sum to 1.

---

## Unit 5 — Calculus

### 5.1 Differentiation and the derivative as a rate of change

**Definition.** The **derivative** f′(x) = dy/dx is the instantaneous rate of change (gradient of the tangent).

**Rules**
- d/dx (axⁿ) = n a xⁿ⁻¹; derivative of a constant = 0; sums differentiate term by term.
- f′ > 0 increasing; f′ < 0 decreasing; f′ = 0 stationary point; use f″ or sign change to classify (f″ > 0 minimum, f″ < 0 maximum).
- GDC can compute derivative at a point.

**Worked example.** f(x) = 3x⁴ − 2x² + 5: f′(x) = 12x³ − 4x.

**Common errors**
- Forgetting to reduce the power by one.
- Not stating units for a rate of change.

> **🧠 Mnemonic — power rule**
> **"Bring down the power, take one off"**
> d/dx xⁿ = n xⁿ⁻¹
> *Why it sticks:* Two physical actions you can picture on the exponent.

### 5.2 Tangents and normals

**Rules**
- Tangent at (x₁, y₁): y − y₁ = f′(x₁)(x − x₁).
- Normal: perpendicular to the tangent; gradient = −1 ÷ f′(x₁).

**Worked example.** f(x) = x² at x = 3: point (3, 9); f′ = 6; tangent y − 9 = 6(x − 3); normal gradient −1/6.

**Common errors**
- Using the tangent gradient for the normal.
- Using f′ with the wrong x-value.

### 5.3 Optimisation

**Definition.** Finding maximum or minimum values of a quantity subject to constraints.

**Steps**
1. Write the quantity to optimise as a function of one variable (use constraints).
2. Differentiate and set f′(x) = 0; solve.
3. Verify max/min (f″ or sign change); check domain and endpoints.
4. Answer in context with units.

**Worked example.** Fence 40 m for a rectangle: A = x(20 − x) = 20x − x²; A′ = 20 − 2x = 0 → x = 10; A = 100 m² (maximum, A″ = −2 < 0).

**Common errors**
- Forgetting to check that the stationary point is a max/min.
- Not using the constraint to reduce variables.

### 5.4 Integration, area under a curve

**Rules**
- ∫ xⁿ dx = xⁿ⁺¹ ÷ (n + 1) + C, n ≠ −1.
- Definite integral: ∫ₐᵇ f(x) dx = F(b) − F(a); gives net signed area.
- Area between curve and x-axis: split where the curve crosses the axis and take absolute values. Area between curves: ∫ (top − bottom) dx. GDC can evaluate definite integrals.

**Worked example.** ∫₀² 3x² dx = [x³]₀² = 8.

**Common errors**
- Omitting + C in indefinite integrals.
- Counting area below the axis as negative without noting it.

### 5.5 The trapezoidal rule

**Definition.** Approximates the area under a curve using trapezoids.

**Rules**
- A ≈ (h ÷ 2)[y₀ + yₙ + 2(y₁ + y₂ + … + yₙ₋₁)], with h = (b − a) ÷ n, n strips.

**Worked example.** y-values 2, 4, 5, 3 at equal spacing h = 1 (3 strips): A ≈ ½[2 + 3 + 2(4 + 5)] = ½(23) = 11.5.

**Common errors**
- Doubling the end ordinates.
- Using the number of ordinates instead of strips for h.

### 5.6 Kinematics

**Rules**
- Velocity v = ds/dt; acceleration a = dv/dt = d²s/dt².
- Displacement s = ∫ v dt; change in displacement over [t₁, t₂] = ∫ v dt; total **distance** = ∫ |v| dt.
- Stationary when v = 0; speed = |v|.

**Worked example.** s = t³ − 6t² : v = 3t² − 12t; v = 0 at t = 0, 4; a = 6t − 12.

**Common errors**
- Mixing displacement and distance.
- Forgetting initial conditions for constants.

### 5.7 (HL) Differential equations and slope fields

**Definition.** A **differential equation** relates a function to its derivatives. A **slope field** shows the gradient dy/dx at grid points.

**Key facts**
1. Separable: dy/dx = f(x)g(y) → ∫ dy/g(y) = ∫ f(x) dx.
2. Slope fields: sketch solution curves following the segments; isoclines where the gradient is constant.
3. A **particular solution** uses an initial condition.

**Worked example.** dy/dx = 2y, y(0) = 1: ∫ dy/y = ∫ 2 dx → ln y = 2x + C; y = e^(2x).

**Common errors**
- Forgetting the constant of integration.

### 5.8 (HL) Euler's method and coupled systems

**Rules**
- Euler: xₙ₊₁ = xₙ + h, yₙ₊₁ = yₙ + h f(xₙ, yₙ) for dy/dx = f(x, y).
- Coupled system: dx/dt = ax + by, dy/dt = cx + dy, written as ẋ = A x. Eigenvalues of A determine the long-term behaviour (real negative → decay; positive → growth/instability).

**Worked example.** dy/dx = x + y, y(0) = 1, h = 0.1: y₁ = 1 + 0.1(0 + 1) = 1.1; x₁ = 0.1.

**Common errors**
- Using a step size that is too large and trusting the result.

> ⚠️ Unverified — the depth of coupled-system analysis (phase portraits, stability types) required in the AI HL guide could not be confirmed; the above covers the standard core.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | which sequence adds, which multiplies | "Arithmetic ADDS (common Difference); Geometric GROWS by multiplying (common Ratio)" | Arithmetic — add d each step; Geometric — multiply by r each step |
| 2 | sinusoidal parameters | "A-B-C-D: Amplitude, Bend (period), Cross (shift), Depth (axis)" | a — amplitude; b — frequency factor (period = 360/b); c — horizontal shift; d — vertical shift / principal axis |
| 3 | inside vs outside transformations | "Outside is Obvious, Inside is Inverse" | f(x) + b, a f(x), −f(x) — outside the bracket: does what it says (up, taller, flip); f(x − a), f(bx), f(−x) — inside the bracket: does the opposite (x − a moves right; bx compresses by 1/b) |
| 4 | right-angle trig ratios | SOH-CAH-TOA | SOH — Sin = Opposite / Hypotenuse; CAH — Cos = Adjacent / Hypotenuse; TOA — Tan = Opposite / Adjacent |
| 5 | which rule to use | "Sine needs a pair; Cosine needs the rest"  | Sine rule — a matching side and angle known; Cosine rule — SAS (two sides and included angle) or SSS |
| 6 | normal empirical rule | 68 – 95 – 99.7 | 1σ — about 68% within; 2σ — about 95% within; 3σ — about 99.7% within |
| 7 | p-value decision rule | "If p is low, H₀ must go" | p < α — reject H₀; p ≥ α — do not reject H₀ |
| 8 | Type I vs Type II errors | "Type I = False alarm; Type II = Missed alarm" | Type I (α) — reject H₀ though it is true (a false alarm); Type II (β) — keep H₀ though it is false (a missed detection) |
| 9 | power rule | "Bring down the power, take one off" | d/dx xⁿ = n xⁿ⁻¹ |

---

## Sources
- Parent syllabus: `../IB-India_Class-11_Commerce.md` §3.3 (IB Mathematics: Applications and Interpretation, 2019 guide; subject guide is restricted, so structure follows the syllabus file and the public IB subject brief).
- Commonly used texts: Oxford (2019), Haese Mathematics (2019), Hodder Education (2019) AI coursebooks.
- IB public subject brief for Mathematics: Applications and Interpretation.
- ⚠️ Unverified — hour allocations and component weightings follow the syllabus file's flags.