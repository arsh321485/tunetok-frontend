---
notes_for: school|IB-India|Class-12|Science-PCB
board: IB-India
level: Class 12 (IB DP Year 2)
subject: Mathematics SL (Applications and Interpretation; Analysis and Approaches)
textbook: IB Mathematics: applications and interpretation guide and analysis and approaches guide (first assessment 2021); IB formula booklet
session: 2026-27
mnemonic_count: 16
last_written: 2026-10-15
---

# IB-India Class 12 (IB DP Year 2) — Mathematics SL: Complete Study Notes

*Based on section 3.3 of `../IB-India_Class-12_Science-PCB.md` · IB Mathematics guides (AI SL and AA SL)*

## How to use these notes
Section 3.3 describes two courses. Unit 1 covers **Applications and Interpretation (AI) SL** (financial mathematics, modelling with functions, geometry including Voronoi diagrams, statistics with hypothesis testing, chi-squared and Spearman, introductory calculus). Unit 2 covers **Analysis and Approaches (AA) SL** (sequences and series, functions, trigonometry, probability and distributions, differential and integral calculus). A student takes one course, not both. Each named content area has its own `###` heading; worked examples show the arithmetic. Calculator values are rounded to 3 significant figures unless stated. The exploration (internal assessment) and assessment overview close the file.

> ⚠️ Unverified — The syllabus file gives content areas only; finer sub-topic lists below follow the standard published guides and should be checked against the current guide.

---

## Unit 1 — Applications and Interpretation (AI) SL

### 1.1 Financial mathematics

**Definition.** **Financial mathematics** uses sequences and exponential models for interest, depreciation, loans and annuities.

**Key facts**
1. **Simple interest**: I = P r n / 100 (r in % per period).
2. **Compound interest**: FV = PV (1 + r / (100k))^(kn), with k compounding periods per year and n years.
3. Depreciation uses a negative rate, e.g. r = -15 for a 15% annual loss.
4. Inflation-adjusted (real) values divide by the cumulative inflation factor.
5. Annual percentage rate (APR) and effective rate differ when compounding more than once a year.
6. Amortisation and annuities are solved with the calculator's finance (TVM) solver: N, I%, PV, PMT, FV, P/Y, C/Y.

**Rules.** Always check that rate and periods match (monthly rate with number of months).

**Worked example.** 5000 invested at 4% per year compounded quarterly for 6 years: FV = 5000 (1 + 4/400)^24 = 5000 x 1.01^24 = 5000 x 1.26973 = 6348.67.
Depreciation: a car worth 20 000 depreciating 15% per year for 3 years: 20 000 x 0.85^3 = 20 000 x 0.614125 = 12 282.50.

**Common errors**
- Using k = 4 in the exponent but not dividing the rate by 4.
- Entering both PV and FV with the same sign in the TVM solver.

> **🧠 Mnemonic — TVM solver inputs**
> **"NIPPF"**
> N — Number of periods
> I — Interest rate % per year
> P — PV, present value
> P — PMT, payment per period
> F — FV, future value
> *Why it sticks:* the solver's own order of inputs.

### 1.2 Modelling with functions

**Definition.** **Mathematical modelling** fits a function (linear, quadratic, cubic, exponential, power, sinusoidal) to real data and interprets parameters.

**Key facts**
1. Linear f(x) = mx + c: constant rate of change m.
2. Quadratic f(x) = ax^2 + bx + c: vertex at x = -b / 2a, axis of symmetry, discriminant.
3. Exponential f(x) = a b^x or a e^(kx): growth if b > 1, decay if 0 < b < 1; horizontal asymptote.
4. Sinusoidal f(x) = a sin(b(x - c)) + d: amplitude a, period 360/b degrees (2pi/b rad), midline y = d.
5. Piecewise models; direct and inverse variation (y = kx, y = k / x).
6. Domain and range; intercepts; asymptotes; inverse function.
7. Model limitations: extrapolation unreliable.

**Rules.** Doubling time for growth rate 100(b - 1)%: t = ln 2 / ln b.

**Worked example.** A population P = 200 x 1.05^t (t in years). Doubling time: 1.05^t = 2, t = ln 2 / ln 1.05 = 0.6931 / 0.04879 = 14.2 years.
Sinusoidal tide: height h = 2 sin(30t) + 5 (t in hours, degrees): amplitude 2 m; period 360/30 = 12 hours; maximum 7 m, minimum 3 m.

**Common errors**
- Using radians when the calculator is in degrees.
- Extrapolating far beyond the data.

> **🧠 Mnemonic — Sinusoidal parameters**
> **"ABCD"**
> a — Amplitude
> b — Bunching (frequency; period 360/b)
> c — Change in horizontal position (phase shift)
> d — Drift of midline (vertical shift)
> *Why it sticks:* ABCD in the formula order.

### 1.3 Geometry and trigonometry

**Definition.** **Geometry and trigonometry** covers distances, angles, areas and volumes in 2D and 3D, triangle trigonometry and circle measures.

**Key facts**
1. Right-angled: sin = O/H, cos = A/H, tan = O/A.
2. **Sine rule**: a / sin A = b / sin B (ambiguous case when two sides and a non-included angle are given).
3. **Cosine rule**: c^2 = a^2 + b^2 - 2ab cos C.
4. Area of triangle = (1/2) a b sin C.
5. Arc length l = (theta / 360) 2 pi r; sector area A = (theta / 360) pi r^2.
6. 3D: volumes of pyramid (1/3) A h, cone (1/3) pi r^2 h, sphere (4/3) pi r^3; angle between line and plane.
7. Bearings and angles of elevation/depression.

**Rules.** Use the cosine rule when given SAS or SSS; the sine rule for ASA, AAS (SSA ambiguous).

**Worked example.** Triangle with sides 7 and 9 and included angle 50 degrees. c^2 = 49 + 81 - 2(7)(9) cos 50 = 130 - 126(0.64279) = 130 - 80.99 = 49.01, so c = 7.00. Area = (1/2)(7)(9) sin 50 = 31.5 x 0.76604 = 24.1.

**Common errors**
- Calculator in radians for degree questions.
- Using sin rule for SAS.

> **🧠 Mnemonic — Trig ratios**
> **"SOH-CAH-TOA"**
> Sin = Opposite/Hypotenuse; Cos = Adjacent/Hypotenuse; Tan = Opposite/Adjacent
> *Why it sticks:* the standard chant.

### 1.4 Voronoi diagrams

**Definition.** A **Voronoi diagram** partitions the plane into cells, each containing all points closer to one **site** than to any other.

**Key facts**
1. Edges lie on **perpendicular bisectors** between neighbouring sites.
2. Vertices are equidistant from three (or more) sites: centres of circles through sites.
3. Used to model nearest-facility problems (nearest hospital, school catchment).
4. **Nearest-neighbour interpolation**: estimate a value from the nearest site.
5. Adding a site changes cells locally; "toxic waste dump" problem finds the vertex farthest from sites.
6. The bisector of A(x1, y1) and B(x2, y2) passes through the midpoint with gradient -1 / (gradient of AB).

**Rules.** Midpoint M = ((x1 + x2) / 2, (y1 + y2) / 2).

**Worked example.** Sites A(0, 0), B(4, 0), C(0, 4). Bisector AB: x = 2. Bisector AC: y = 2. Bisector BC: midpoint (2, 2), gradient of BC = -1, so perpendicular gradient 1: y = x. Vertex (2, 2). Check distances: to A sqrt 8, to B sqrt(4 + 4) = sqrt 8, to C sqrt 8. Points with x < 2 and y < 2 lie in A's cell.

**Common errors**
- Joining bisectors that do not meet at the vertex.
- Forgetting that the cell boundaries extend to infinity.

> **🧠 Mnemonic — Building a Voronoi diagram**
> **"MPV: Midpoint, Perpendicular, Vertex"**
> M — find midpoint; P — draw perpendicular bisector; V — mark vertices where three meet
> *Why it sticks:* MPV like "most valuable player".

### 1.5 Statistics — descriptive, regression and distributions

**Definition.** **Statistics** collects, summarises and interprets data; includes measures of centre and spread, correlation, regression and probability distributions.

**Key facts**
1. Sampling: random, stratified, systematic, quota; bias.
2. Mean, median, mode; range, IQR, standard deviation; outliers at Q1 - 1.5 IQR and Q3 + 1.5 IQR.
3. Box plots, histograms, cumulative frequency.
4. **Pearson's r** measures linear correlation (-1 to 1); regression line y on x: y = a x + b.
5. **Normal distribution** X ~ N(mu, sigma^2): standardise z = (x - mu) / sigma; inverse normal.
6. **Binomial** X ~ B(n, p): P(X = r) = C(n, r) p^r (1 - p)^(n - r); mean np.
7. Probability: tree diagrams, Venn diagrams, conditional probability P(A|B) = P(A and B) / P(B).

**Rules.** Regression line passes through (mean x, mean y).

**Worked example.** Data (1,2), (2,4), (3,5), (4,4), (5,5): mean x = 3, mean y = 4. Sxy = (-2)(-2) + (-1)(0) + 0 + (1)(0) + (2)(1) = 6; Sxx = 10; slope = 0.6; intercept = 4 - 0.6(3) = 2.2: y = 0.6x + 2.2. Syy = 6; r = 6 / sqrt(10 x 6) = 0.775.
Normal: X ~ N(50, 8^2): P(X > 60): z = 1.25; P = 1 - 0.8944 = 0.1056.
Binomial: X ~ B(10, 0.3): P(X = 3) = 120 x 0.027 x 0.0823543 = 0.267.

**Common errors**
- Inferring causation from correlation.
- Regressing x on y when y on x is needed.

> **🧠 Mnemonic — Normal z-score**
> **"S-M-S"**
> S — Spot value x, minus M — Mean mu, over S — Spread sigma: z = (x - mu) / sigma
> *Why it sticks:* spot minus mean over spread.


### 1.6 Hypothesis testing (t-test, chi-squared, Spearman)

**Definition.** A **hypothesis test** decides whether sample evidence is strong enough to reject a null hypothesis H0 at a significance level (commonly 5%).

**Key facts**
1. State H0 and H1; compute test statistic; compare **p-value** with significance level: reject H0 if p < alpha.
2. **Chi-squared goodness of fit**: chi2 = sum (O - E)^2 / E; df = categories - 1 (minus parameters estimated).
3. **Chi-squared test for independence**: df = (rows - 1)(columns - 1); expected = (row total x column total) / N; all expected >= 5.
4. **t-test** compares means of two small samples (equal-variance assumption, normal populations); paired data use differences.
5. **Spearman's rank** correlation r_s = 1 - 6 sum d^2 / (n(n^2 - 1)) for monotonic relationships.
6. Critical values at 5%: chi2 for df 1: 3.84; df 2: 5.99; df 3: 7.81.

**Rules.** Type I error: rejecting true H0 (probability alpha).

**Worked example.** Independence test with observed table [30, 20 ; 20, 30], N = 100; row and column totals 50; each expected = 50 x 50 / 100 = 25. chi2 = 4 x (5^2 / 25) = 4. df = 1; critical 3.84; since 4 > 3.84 reject H0 (p about 0.0455): there is an association.
Spearman: x ranks 1,2,3,4,5; y ranks 1,3,2,5,4; d = 0, -1, 1, 0, 0; sum d^2 = 2; r_s = 1 - 12 / 120 = 0.9.

**Common errors**
- Saying "accept H0" (fail to reject).
- Using percentages instead of counts in chi-squared.

> **🧠 Mnemonic — Hypothesis test decision**
> **"If p is low, H0 must go"**
> p < alpha: reject H0; p >= alpha: fail to reject
> *Why it sticks:* rhyme.

### 1.7 Introductory calculus (differentiation, integration, optimisation)

**Definition.** The **derivative** f'(x) is the gradient of the tangent (instantaneous rate of change); the **definite integral** gives net area under a curve.

**Key facts**
1. d/dx (a x^n) = a n x^(n-1); sum of terms.
2. Tangent at x = a: y - f(a) = f'(a)(x - a); normal has gradient -1 / f'(a).
3. Stationary points where f' = 0; increasing where f' > 0; sign change in f' tells max/min.
4. Optimisation: set derivative to zero, check nature.
5. Integration: reverse of differentiation; area by calculator; **trapezoidal rule** estimate: A = (h / 2)[y0 + yn + 2(y1 + ... + y(n-1))].
6. Use technology for evaluation of definite integrals in AI.

**Rules.** Integral of x^n = x^(n+1) / (n + 1) + C (n not -1).

**Worked example.** f(x) = x^3 - 6x^2 + 9x. f'(x) = 3x^2 - 12x + 9 = 3(x - 1)(x - 3). x = 1: f = 4 (local max); x = 3: f = 0 (local min).
Trapezoidal for integral of x^2 from 0 to 2 with h = 0.5: y = 0, 0.25, 1, 2.25, 4. A = (0.5 / 2)[0 + 4 + 2(0.25 + 1 + 2.25)] = 0.25 x 11 = 2.75 (exact 8/3 = 2.667).

**Common errors**
- Forgetting + C.
- Reporting the gradient of the normal as that of the tangent.

> **🧠 Mnemonic — Power rule**
> **"Bring down, drop one"**
> d/dx x^n = n x^(n-1)
> *Why it sticks:* a two-step action.

---

## Unit 2 — Analysis and Approaches (AA) SL

### 2.1 Sequences and series

**Definition.** A **sequence** is an ordered list of numbers; a **series** is the sum of terms. Arithmetic sequences have a constant difference d, geometric a constant ratio r.

**Key facts**
1. Arithmetic: u_n = a + (n - 1)d; S_n = (n / 2)(2a + (n - 1)d) = (n / 2)(a + u_n).
2. Geometric: u_n = a r^(n-1); S_n = a(1 - r^n) / (1 - r); **sum to infinity** S = a / (1 - r) when |r| < 1.
3. Sigma notation; compound-interest and depreciation as geometric sequences.
4. **Binomial theorem**: (a + b)^n = sum C(n, k) a^(n-k) b^k, with C(n, k) = n! / (k!(n - k)!).
5. Exponent laws and logarithm laws underpin geometric problems.
6. Applications: loan repayment, population growth.

**Rules.** Convergence requires |r| < 1.

**Worked example.** Arithmetic: u3 = 11, u8 = 26: 5d = 15, d = 3, a = 5. S20 = 10(10 + 19 x 3) = 10 x 67 = 670.
Geometric: a = 6, r = 1/2: S infinity = 6 / (1 - 0.5) = 12.
Binomial: coefficient of x^3 in (2 + x)^6 = C(6, 3) x 2^3 = 20 x 8 = 160.

**Common errors**
- Using n instead of n - 1 in the nth term.
- Applying S infinity when |r| >= 1.

> **🧠 Mnemonic — Series formulas**
> **"Arithmetic adds, Geometric multiplies"**
> Arithmetic: add d each time; Geometric: multiply by r each time
> *Why it sticks:* A-adds, G-grows (multiplies).

### 2.2 Functions — graphs, quadratics, transformations

**Definition.** A **function** assigns each input in the domain exactly one output in the range; the **vertical line test** checks this on a graph.

**Key facts**
1. Quadratic forms: ax^2 + bx + c; (x - p)(x - q); a(x - h)^2 + k with vertex (h, k).
2. **Discriminant** D = b^2 - 4ac: D > 0 two real roots, D = 0 one repeated root, D < 0 none. Roots: x = (-b +/- sqrt D) / 2a.
3. **Composite**: (f o g)(x) = f(g(x)); **inverse**: f^-1 reflects f in y = x (domain of f becomes range).
4. Transformations: f(x) + k (vertical shift), f(x - h) (horizontal), a f(x) (vertical stretch), f(bx) (horizontal stretch by 1/b), -f(x), f(-x).
5. Rational functions: vertical and horizontal asymptotes.
6. Solving graphically with technology.

**Rules.** f(x + 2) shifts the graph left by 2.

**Worked example.** Solve 2x^2 - 5x - 3 = 0: D = 25 + 24 = 49; x = (5 +/- 7) / 4 = 3 or -1/2. Composite: f(x) = 2x + 1, g(x) = x^2: (f o g)(x) = 2x^2 + 1; f^-1(x) = (x - 1) / 2.

**Common errors**
- Shifting the wrong direction for f(x - h).
- Taking f^-1(x) as 1 / f(x).

> **🧠 Mnemonic — Transformations**
> **"Inside opposite, outside obvious"**
> Changes inside brackets (x - h) act opposite to sign; changes outside (+k, a f) act as seen
> *Why it sticks:* a one-line check.

### 2.3 Functions — exponentials and logarithms

**Definition.** The **logarithm** log_a x is the power to which a must be raised to give x: log_a x = y means a^y = x.

**Key facts**
1. Laws: log(xy) = log x + log y; log(x/y) = log x - log y; log x^m = m log x; change of base log_a x = ln x / ln a.
2. Exponential f(x) = a^x passes through (0, 1) with asymptote y = 0; ln is the inverse of e^x.
3. Exponential equations: take logs of both sides.
4. Exponent laws: a^m a^n = a^(m+n); (a^m)^n = a^(mn); a^-n = 1 / a^n.
5. Growth and decay models: N = N0 e^(kt).

**Rules.** log_a 1 = 0 and log_a a = 1; arguments must be positive.

**Worked example.** log_2 40 - log_2 5 = log_2 8 = 3. Solve e^(2x) = 7: 2x = ln 7 = 1.9459, x = 0.973.

**Common errors**
- Writing log(x + y) = log x + log y.
- Taking the log of a negative number.

> **🧠 Mnemonic — Log laws**
> **"Product Plus, Quotient Minus, Power Down"**
> log of a product: add; log of a quotient: subtract; power comes down as multiplier
> *Why it sticks:* three actions, three laws.

### 2.4 Trigonometry

**Definition.** **Trigonometric functions** are defined on the unit circle: for angle theta, cos theta is the x-coordinate and sin theta the y-coordinate; tan = sin / cos.

**Key facts**
1. Radians: pi rad = 180 degrees; arc length l = r theta, sector area A = (1/2) r^2 theta.
2. Identities: sin^2 theta + cos^2 theta = 1; tan theta = sin theta / cos theta; sin 2theta = 2 sin theta cos theta; cos 2theta = cos^2 theta - sin^2 theta = 2cos^2 theta - 1 = 1 - 2 sin^2 theta.
3. Exact values: sin 30 = 1/2; cos 60 = 1/2; sin 45 = cos 45 = sqrt 2 / 2; sin 60 = cos 30 = sqrt 3 / 2; tan 45 = 1.
4. Graphs: period 2pi for sin, cos; pi for tan; amplitude; phase shift.
5. Sine and cosine rules and area formula, as in 1.3.
6. Solving equations in a given interval using symmetry (sin: theta and pi - theta; cos: theta and -theta).
7. Reciprocal functions and inverse functions (arcsin etc.) are in the AA SL list in the full guide.

> ⚠️ Unverified — Inclusion of reciprocal trig functions, inverse trig functions and compound-angle identities at SL (versus HL) was not confirmed from the syllabus file.

**Rules.** Quadrant signs: all positive in quadrant 1; sin only in 2; tan only in 3; cos only in 4.

**Worked example.** Solve 2 sin x = 1 for 0 <= x <= 2pi: sin x = 1/2; x = pi/6 or 5pi/6. Arc: r = 5, theta = 1.2 rad: l = 5 x 1.2 = 6; sector area = 0.5 x 25 x 1.2 = 15.

**Common errors**
- Calculator in degree mode for radian questions.
- Dropping the second solution in the interval.

> **🧠 Mnemonic — Signs by quadrant (CAST)**
> **"All Students Take Calculus"**
> A — All positive (Q1); S — Sin positive (Q2); T — Tan positive (Q3); C — Cos positive (Q4)
> *Why it sticks:* anticlockwise from Q1 reads A-S-T-C.

### 2.5 Probability and distributions

**Definition.** **Probability** measures the likelihood of an event between 0 and 1; **conditional probability** is P(A|B) = P(A and B) / P(B).

**Key facts**
1. P(A or B) = P(A) + P(B) - P(A and B); independent events: P(A and B) = P(A)P(B); mutually exclusive: P(A and B) = 0.
2. Tree diagrams, Venn diagrams, tables, sample space diagrams; Bayes-type reversals via conditional probability.
3. **Discrete random variable**: sum of P(X = x) = 1; E(X) = sum x P(x); Var(X) = E(X^2) - [E(X)]^2.
4. **Binomial** X ~ B(n, p): mean np, variance np(1 - p).
5. **Normal** X ~ N(mu, sigma^2): symmetric, 68-95-99.7 rule (about 68%, 95% and 99.7% within 1, 2, 3 sigma); standardise; inverse normal.
6. Expected value in games and fairness.

**Rules.** Binomial conditions: fixed n, independent trials, two outcomes, constant p.

**Worked example.** Disease prevalence 1%; test positive with probability 0.95 if diseased and 0.10 if not. P(+) = 0.01 x 0.95 + 0.99 x 0.10 = 0.0095 + 0.099 = 0.1085. P(D|+) = 0.0095 / 0.1085 = 0.0876 (about 8.8%).
Discrete: P(1) = 0.2, P(2) = 0.5, P(3) = 0.3: E = 0.2 + 1.0 + 0.9 = 2.1; E(X^2) = 0.2 + 2.0 + 2.7 = 4.9; Var = 4.9 - 4.41 = 0.49.
Inverse normal: X ~ N(100, 15^2), P(X < k) = 0.9: z = 1.2816; k = 100 + 1.2816 x 15 = 119.2.

**Common errors**
- Treating P(A|B) and P(B|A) as equal.
- Adding probabilities of non-exclusive events without subtracting the overlap.

> **🧠 Mnemonic — Normal 68-95-99.7**
> **"68-95-99.7"**
> within 1 sigma about 68%; 2 sigma about 95%; 3 sigma about 99.7%
> *Why it sticks:* pairs of numbers with sigma count.

### 2.6 Differential calculus

**Definition.** The **derivative** f'(x) = lim (h to 0) [f(x + h) - f(x)] / h is the instantaneous rate of change and the gradient of the tangent.

**Key facts**
1. Power rule; derivatives: (sin x)' = cos x; (cos x)' = -sin x; (e^x)' = e^x; (ln x)' = 1/x.
2. **Chain rule**: dy/dx = dy/du x du/dx. **Product rule**: (uv)' = u'v + uv'. **Quotient rule**: (u/v)' = (u'v - uv') / v^2.
3. Tangent and normal equations.
4. Increasing/decreasing; stationary points; second derivative f'' > 0 minimum, f'' < 0 maximum; points of inflection where f'' changes sign.
5. Optimisation problems.
6. Kinematics: v = ds/dt; a = dv/dt.

**Rules.** Tangent gradient m; normal gradient -1/m.

**Worked example.** y = (3x^2 + 1)^4: dy/dx = 4(3x^2 + 1)^3 x 6x = 24x(3x^2 + 1)^3.
Tangent to y = x^2 at x = 3: gradient 6, point (3, 9): y - 9 = 6(x - 3), so y = 6x - 9.
Kinematics: s = t^3 - 6t^2: v = 3t^2 - 12t = 3t(t - 4); at rest at t = 0 and t = 4; a = 6t - 12 (a = 12 at t = 4).
Optimisation: a rectangle with perimeter 40 has area A = x(20 - x); A' = 20 - 2x = 0, x = 10: maximum area 100 (a square).

**Common errors**
- Forgetting the inner derivative in the chain rule.
- Mistaking a stationary point for a maximum without testing.

> **🧠 Mnemonic — Chain rule**
> **"Outside derivative, inside copy, times inside derivative"**
> d/dx f(g(x)) = f'(g(x)) x g'(x)
> *Why it sticks:* a three-part recital.

### 2.7 Integral calculus

**Definition.** **Integration** is the reverse of differentiation (antiderivative); the **definite integral** from a to b gives the signed area between curve and x-axis.

**Key facts**
1. Integral of x^n = x^(n+1) / (n + 1) + C (n not -1); integral of 1/x = ln|x| + C; integral of e^x = e^x + C; sin and cos reverse.
2. Fundamental theorem: integral from a to b of f = F(b) - F(a).
3. Area between curves = integral of (upper - lower).
4. **Substitution** (inverse chain rule): integral of f'(g(x)) g'(x) dx.
5. **Volume of revolution** about the x-axis: V = pi times integral of y^2 dx.
6. Kinematics: s = integral of v dt; displacement vs distance.
7. Areas below the axis are negative; split at roots for total area.

**Rules.** Integration constant is determined by a boundary condition.

**Worked example.** Integral of (3x^2 + 2) dx = x^3 + 2x + C.
Area under y = 4 - x^2 from 0 to 2: [4x - x^3 / 3] = 8 - 8/3 = 16/3 = 5.33.
Substitution: integral of 2x(x^2 + 1)^3 dx, u = x^2 + 1, du = 2x dx: u^4 / 4 + C = (x^2 + 1)^4 / 4 + C.
Volume: y = sqrt x for 0 <= x <= 4: V = pi integral of x dx = pi [x^2 / 2] = pi x 8 = 8 pi = 25.1.

**Common errors**
- Omitting + C in indefinite integrals.
- Squaring after integrating in volume problems (square y first).

> **🧠 Mnemonic — Power rule integral**
> **"Raise it, divide by the new power"**
> x^n becomes x^(n+1) / (n + 1)
> *Why it sticks:* mirror of "bring down, drop one".

---

## Exploration (Internal Assessment)

**Definition.** The **mathematical exploration** is an individual piece of written work (a report, typically about 12 to 20 pages) that investigates an area of mathematics of the student's choice, worth **20%** of the final grade for both AI SL and AA SL.

**Key facts**
1. Submitted in Class 12 (per the syllabus file); internally marked and externally moderated.
2. Choose a topic of personal interest where mathematics can be applied with real data or developed from an idea.
3. Assessment criteria (as commonly published): A Presentation, B Mathematical communication, C Personal engagement, D Reflection, E Use of mathematics.
4. Must show appropriate notation, definitions, diagrams and labelled graphs; technology (spreadsheet, graphing software) is encouraged.
5. Reflection should consider limitations, extensions and meaning of results; sources cited; academic honesty.
6. Avoid copying textbook derivations; show own working.

> ⚠️ Unverified — The marks per criterion (commonly 4, 4, 3, 3, 6 for a total of 20) and the page range are from the standard guides and are not in the syllabus file.

**Worked example (planning).** Topic: "How does the shape of a cup affect cooling?" Collect temperature-time data; fit an exponential decay T = T_room + A e^(-kt); estimate k from regression of ln(T - T_room); compare cups; evaluate error sources. This uses functions (AA 2.3) or modelling (AI 1.2).

**Common errors**
- A topic too broad (e.g. "history of pi") with no real mathematics.
- Using advanced mathematics that the student cannot explain.
- Graphs without axes labels or units.

> **🧠 Mnemonic — IA criteria**
> **"PM-PRU"**
> P — Presentation; M — Mathematical communication; P — Personal engagement; R — Reflection; U — Use of mathematics
> *Why it sticks:* the five criteria in the order lettered A to E.

---

## Assessment overview — Mathematics SL

- **Paper 1** and **Paper 2**: calculator required in both for AI SL; Paper 1 is non-calculator for AA SL (per the syllabus file).
- **Exploration IA**: 20%, submitted in Class 12.
- Grades 1 to 7 contribute to the 45-point Diploma total (per the syllabus file).
- A formula booklet is provided in the examination.

> ⚠️ Unverified — Paper durations (commonly 90 minutes each), marks (80 each) and weightings (40% each) are from the standard guides, not the syllabus file.

**Quick formula sheet**
- Compound interest: FV = PV (1 + r / 100k)^(kn).
- Arithmetic: u_n = a + (n - 1)d; S_n = (n / 2)(2a + (n - 1)d).
- Geometric: u_n = a r^(n-1); S infinity = a / (1 - r).
- Quadratic formula: x = (-b +/- sqrt(b^2 - 4ac)) / 2a.
- Chi-squared: sum (O - E)^2 / E.
- Spearman: 1 - 6 sum d^2 / (n(n^2 - 1)).

> **🧠 Mnemonic — Quadratic formula**
> **"Minus b, plus or minus..."**
> x = (-b +/- sqrt(b^2 - 4ac)) / 2a
> *Why it sticks:* sung to a familiar tune.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | TVM solver inputs | NIPPF | N — Number of periods; I — Interest rate % per year; P — PV, present value; P — PMT, payment per period; F — FV, future value |
| 2 | Sinusoidal parameters | ABCD | a — Amplitude; b — Bunching (frequency; period 360/b); c — Change in horizontal position (phase shift); d — Drift of midline (vertical shift) |
| 3 | Trig ratios | SOH-CAH-TOA | Sin = Opposite/Hypotenuse; Cos = Adjacent/Hypotenuse; Tan = Opposite/Adjacent |
| 4 | Building a Voronoi diagram | MPV: Midpoint, Perpendicular, Vertex | M — find midpoint; P — draw perpendicular bisector; V — mark vertices where three meet |
| 5 | Normal z-score | S-M-S | S — Spot value x, minus M — Mean mu, over S — Spread sigma: z = (x - mu) / sigma |
| 6 | Hypothesis test decision | If p is low, H0 must go | p < alpha: reject H0; p >= alpha: fail to reject |
| 7 | Power rule | Bring down, drop one | d/dx x^n = n x^(n-1) |
| 8 | Series formulas | Arithmetic adds, Geometric multiplies | Arithmetic: add d each time; Geometric: multiply by r each time |
| 9 | Transformations | Inside opposite, outside obvious | Changes inside brackets (x - h) act opposite to sign; changes outside (+k, a f) act as seen |
| 10 | Log laws | Product Plus, Quotient Minus, Power Down | log of a product: add; log of a quotient: subtract; power comes down as multiplier |
| 11 | Signs by quadrant (CAST) | All Students Take Calculus | A — All positive (Q1); S — Sin positive (Q2); T — Tan positive (Q3); C — Cos positive (Q4) |
| 12 | Normal 68-95-99.7 | 68-95-99.7 | within 1 sigma about 68%; 2 sigma about 95%; 3 sigma about 99.7% |
| 13 | Chain rule | Outside derivative, inside copy, times inside derivative | d/dx f(g(x)) = f'(g(x)) x g'(x) |
| 14 | Power rule integral | Raise it, divide by the new power | x^n becomes x^(n+1) / (n + 1) |
| 15 | IA criteria | PM-PRU | P — Presentation; M — Mathematical communication; P — Personal engagement; R — Reflection; U — Use of mathematics |
| 16 | Quadratic formula | Minus b, plus or minus... | x = (-b +/- sqrt(b^2 - 4ac)) / 2a |

---

## Sources
- Parent syllabus: `../IB-India_Class-12_Science-PCB.md` (section 3.3)
- International Baccalaureate, Mathematics: applications and interpretation guide and Mathematics: analysis and approaches guide (first assessment 2021); IB formula booklet
- Standard IB Mathematics SL course companions (general reference)
