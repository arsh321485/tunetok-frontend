---
notes_for: school|DNHDD|Class-12|Science-PCM
board: UT Directorate / CBSE (GSEB minority)
level: Class 12 (Senior Secondary / Board)
subject: Mathematics
textbook: Mathematics Part I & II, NCERT, Class XII (GSSTB translation on GSEB track)
session: 2026-27
mnemonic_count: 11
last_written: 2026-10-16
---

# DNH & DD Class 12 Science (PCM) — Mathematics: Complete Study Notes
*Based on the syllabus in `../DNHDD_Class-12_Science-PCM.md` §3.3 · Textbook: Mathematics Part I & II, NCERT, Class XII*

## How to use these notes
Six units (I–VI) are `##` sections; every sub-topic listed in the syllabus is a `###`. Blocks: Definition, Key facts, Rules, Worked example, Common errors, and a mnemonic block where there is a list or sequence. All mnemonics are collected at the end.

> ⚠️ Unverified — topics CBSE rationalised out (composition/invertible functions, binary operations, properties of determinants, Rolle/Lagrange MVT, scalar triple product, plane chapter, variance of a random variable, binomial distribution) may still be examined on the GSEB track. A few such topics are given short "extra" notes where they help; confirm against the GSEB syllabus PDF.

---

## Unit I — Relations and Functions (incl. Inverse Trigonometric Functions)

### 1.1 Types of relations — reflexive, symmetric, transitive, equivalence
**Definition.** A **relation** R on set A is a subset of A × A. R is **reflexive** if (a,a) ∈ R for all a; **symmetric** if (a,b) ∈ R ⇒ (b,a) ∈ R; **transitive** if (a,b),(b,c) ∈ R ⇒ (a,c) ∈ R. An **equivalence relation** is reflexive, symmetric and transitive.
**Key facts.**
1. Empty relation: no element related; universal relation: every element related to every other. Both are equivalence relations.
2. An equivalence relation partitions A into disjoint **equivalence classes**.
3. If |A| = n, number of relations = 2^(n²).
**Worked example.** On Z, R = {(a,b): a − b is divisible by 3}. Reflexive: a − a = 0, divisible. Symmetric: 3 | (a−b) ⇒ 3 | (b−a). Transitive: a−b = 3m, b−c = 3n ⇒ a−c = 3(m+n). So R is an equivalence relation; classes are [0],[1],[2].
**Common errors.** Checking only one pair for symmetry; forgetting that "<" is transitive but neither reflexive nor symmetric; not testing all three properties.

> **🧠 Mnemonic — equivalence relation**
> **"RST"**
> R — Reflexive (a,a)
> S — Symmetric (a,b) ⇒ (b,a)
> T — Transitive (a,b),(b,c) ⇒ (a,c)
> *Why it sticks:* "RST" is three letters in alphabet order; all three must hold.

### 1.2 One-to-one and onto functions
**Definition.** A **function** f: A → B assigns each element of A exactly one element of B. f is **one-one (injective)** if f(x₁) = f(x₂) ⇒ x₁ = x₂. f is **onto (surjective)** if every element of B is an image, i.e. range = codomain. **Bijective** = both.
**Key facts.**
1. Horizontal-line test: one-one if every horizontal line cuts the graph at most once.
2. For finite sets, |A| = |B| and one-one ⇔ onto.
3. Number of functions A→B = |B|^|A|; one-one functions (n(A)=m ≤ n(B)=n) = n!/(n−m)!; bijections (m = n) = n!.
**Worked example.** f: R → R, f(x) = 3x + 5. One-one: 3x₁+5 = 3x₂+5 ⇒ x₁ = x₂. Onto: for y, x = (y−5)/3 ∈ R. So f is bijective. By contrast f(x) = x² on R is neither (f(2)=f(−2); −1 has no preimage).
**Common errors.** Declaring a function onto without naming the codomain; proving one-one by showing x ≠ y ⇒ f(x) ≠ f(y) incorrectly with only one example.
*Extra (CBSE-rationalised, may appear on GSEB):* composition (g∘f)(x) = g(f(x)); f is invertible iff bijective, f⁻¹∘f = identity.

### 1.3 Inverse trigonometric functions — definition, domain, range, principal value branches
**Definition.** The inverse of a trig function, defined on a branch where the trig function is bijective. The **principal value** is the value in that branch.
**Key facts.**
| Function | Domain | Principal range |
|---|---|---|
| sin⁻¹x | [−1,1] | [−π/2, π/2] |
| cos⁻¹x | [−1,1] | [0, π] |
| tan⁻¹x | R | (−π/2, π/2) |
| cot⁻¹x | R | (0, π) |
| sec⁻¹x | R − (−1,1) | [0,π] − {π/2} |
| cosec⁻¹x | R − (−1,1) | [−π/2,π/2] − {0} |
**Rules.**
- sin⁻¹(−x) = −sin⁻¹x; tan⁻¹(−x) = −tan⁻¹x; cos⁻¹(−x) = π − cos⁻¹x.
- sin⁻¹x + cos⁻¹x = π/2; tan⁻¹x + cot⁻¹x = π/2 (x ∈ domain).
- tan⁻¹x + tan⁻¹y = tan⁻¹[(x+y)/(1−xy)] if xy < 1; add π if xy > 1 and x,y > 0.
- 2tan⁻¹x = sin⁻¹[2x/(1+x²)] = cos⁻¹[(1−x²)/(1+x²)] = tan⁻¹[2x/(1−x²)] (with respective conditions on x).
- sin(sin⁻¹x) = x for x ∈ [−1,1], but sin⁻¹(sin x) = x only for x ∈ [−π/2, π/2].
**Worked example.** Find sin⁻¹(sin 5π/6). 5π/6 lies outside [−π/2, π/2]; sin 5π/6 = sin(π/6) = 1/2, so the answer is π/6 (not 5π/6).
**Common errors.** Writing sin⁻¹x as 1/sin x; using the answer outside the principal range.

> **🧠 Mnemonic — principal value ranges**
> **"S and T go symmetric, C and Cot go 0 to π"**
> sin⁻¹, tan⁻¹ (and cosec⁻¹) take values around zero (−π/2 to π/2); cos⁻¹, cot⁻¹ (and sec⁻¹) take values 0 to π.
> *Why it sticks:* the "co-" functions start from 0 and go up to π.

### 1.4 Graphs of inverse trigonometric functions
**Definition.** The graph of y = f⁻¹(x) is the reflection of the graph of y = f(x) (restricted to its principal branch) in the line y = x.
**Key facts.**
1. sin⁻¹x: increasing, odd, passes (0,0), from (−1,−π/2) to (1,π/2).
2. cos⁻¹x: decreasing, from (−1,π) to (1,0), crosses y-axis at π/2.
3. tan⁻¹x: increasing, odd, asymptotes y = ±π/2.
4. cot⁻¹x: decreasing, asymptotes y = 0 and y = π.
**Worked example.** To sketch y = cos⁻¹x plot (−1,π), (0,π/2), (1,0) and join smoothly with a decreasing curve.
**Common errors.** Drawing the full periodic trig graph; making cos⁻¹ increasing.

---

## Unit II — Algebra (Matrices and Determinants)

### 2.1 Concept, notation, order and types of matrices
**Definition.** A **matrix** is a rectangular array of numbers in m rows and n columns; its **order** is m × n.
**Key facts.** Types: row (1×n), column (m×1), square (m=n), diagonal (non-diagonal entries 0), scalar (equal diagonal), identity I, zero/null. Two matrices are equal if same order and equal corresponding entries. Upper-triangular: entries below the diagonal are 0.
**Worked example.** A = [aᵢⱼ]₂ₓ₂ with aᵢⱼ = 2i − j gives [[1,0],[3,2]].
**Common errors.** Confusing order m × n (rows first) with n × m.

### 2.2 Addition, multiplication and scalar multiplication
**Definition.** Addition is entrywise for matrices of the same order. For A (m×n), B (n×p), AB is m×p with (AB)ᵢⱼ = Σₖ aᵢₖ bₖⱼ.
**Rules.**
- A + B = B + A; (A+B)+C = A+(B+C); k(A+B) = kA + kB.
- AB ≠ BA in general; AB = O does not imply A = O or B = O.
- A(BC) = (AB)C; A(B+C) = AB + AC; AI = IA = A.
**Worked example.** A = [[1,2],[3,4]], B = [[0,1],[1,0]]: AB = [[2,1],[4,3]], BA = [[3,4],[1,2]]. Hence AB ≠ BA.
**Common errors.** Multiplying entry by entry; multiplying matrices whose inner orders differ.

### 2.3 Transpose; symmetric and skew-symmetric matrices
**Definition.** The **transpose** Aᵀ swaps rows and columns. A is **symmetric** if Aᵀ = A and **skew-symmetric** if Aᵀ = −A.
**Rules.** (Aᵀ)ᵀ = A; (A+B)ᵀ = Aᵀ+Bᵀ; (kA)ᵀ = kAᵀ; (AB)ᵀ = BᵀAᵀ. Diagonal of a skew-symmetric matrix is 0. Every square matrix A = ½(A+Aᵀ) + ½(A−Aᵀ), a sum of a symmetric and a skew-symmetric matrix.
**Worked example.** A = [[2,4],[6,8]]: P = ½(A+Aᵀ) = [[2,5],[5,8]]; Q = ½(A−Aᵀ) = [[0,−1],[1,0]]; P + Q = A.
**Common errors.** Writing (AB)ᵀ = AᵀBᵀ (order reverses).

> **🧠 Mnemonic — transpose of a product**
> **"Socks and shoes"**
> Put on socks then shoes (AB); take off shoes first then socks (BᵀAᵀ).
> *Why it sticks:* reversing order is the same as for inverses: (AB)⁻¹ = B⁻¹A⁻¹.

### 2.4 Invertible matrices
**Definition.** A square matrix A is **invertible** if there is B with AB = BA = I; then B = A⁻¹.
**Key facts.** Inverse, if it exists, is unique. (AB)⁻¹ = B⁻¹A⁻¹; (Aᵀ)⁻¹ = (A⁻¹)ᵀ. A is invertible iff |A| ≠ 0 (non-singular).
**Worked example.** A = [[2,1],[1,1]], |A| = 1, A⁻¹ = [[1,−1],[−1,2]]; check AA⁻¹ = I.
**Common errors.** Trying to invert a singular matrix; thinking A⁻¹ = 1/A entrywise.

### 2.5 Determinant of a square matrix (up to 3 × 3)
**Definition.** The **determinant** |A| is a scalar assigned to a square matrix. For 2×2: |a b; c d| = ad − bc. For 3×3 expand along any row/column using signed minors.
**Rules.**
- |A| = Σ aᵢⱼCᵢⱼ along a row; with a sign chequerboard (+ − +; − + −; + − +).
- |kA| = kⁿ|A| for order n; |AB| = |A||B|; |Aᵀ| = |A|.
- Area of triangle with vertices (x₁,y₁),(x₂,y₂),(x₃,y₃) = ½|det|; three points collinear iff determinant = 0.
**Worked example.** |1 2 3; 0 4 5; 1 0 6| expanding along first column: 1(24−0) − 0 + 1(10−12) = 24 − 2 = 22.
**Common errors.** Wrong cofactor signs; forgetting the ½ and absolute value in area.
*Extra (CBSE-rationalised):* swapping two rows changes sign; two equal rows give 0; adding a multiple of one row to another leaves |A| unchanged.

### 2.6 Minors and cofactors
**Definition.** The **minor** Mᵢⱼ is the determinant left after deleting row i and column j. The **cofactor** Cᵢⱼ = (−1)^(i+j) Mᵢⱼ.
**Key facts.** Sum of products of entries of a row with cofactors of another row = 0.
**Worked example.** A = [[2,3],[4,5]]: M₁₁ = 5, M₁₂ = 4, C₁₂ = −4.
**Common errors.** Forgetting (−1)^(i+j).

### 2.7 Adjoint and inverse
**Definition.** adj A is the transpose of the cofactor matrix. **A⁻¹ = adj A / |A|**, |A| ≠ 0.
**Rules.** A(adj A) = (adj A)A = |A|I; |adj A| = |A|^(n−1) for order n.
**Worked example.** A = [[1,2],[3,4]]: cofactor matrix [[4,−3],[−2,1]], adj A = [[4,−2],[−3,1]], |A| = −2, A⁻¹ = [[−2,1],[3/2,−1/2]].
**Common errors.** Forgetting to transpose the cofactor matrix; for 2×2 use the shortcut: swap diagonal, negate off-diagonal.

> **🧠 Mnemonic — 2×2 adjoint**
> **"Swap the main, change the sign of the other"**
> a and d swap places; b and c keep places but change sign.
> *Why it sticks:* a physical action: one swap, one sign flip.

### 2.8 Consistency and solution of systems of linear equations by the matrix method
**Definition.** For AX = B (n equations, n unknowns): **consistent** if solution exists; **inconsistent** otherwise.
**Rules.**
- |A| ≠ 0: unique solution X = A⁻¹B.
- |A| = 0 and (adj A)B ≠ O: inconsistent (no solution).
- |A| = 0 and (adj A)B = O: either infinitely many solutions or none.
**Worked example.** x + y = 3, 2x + 3y = 8. A = [[1,1],[2,3]], |A| = 1, A⁻¹ = [[3,−1],[−2,1]], X = A⁻¹[3,8]ᵀ = [9−8, −6+8]ᵀ = [1,2]ᵀ, so x = 1, y = 2.
**Common errors.** Writing X = BA⁻¹ (order matters: X = A⁻¹B).

---

## Unit III — Calculus

### 3.1 Continuity and differentiability
**Definition.** f is **continuous** at c if lim(x→c) f(x) = f(c) (left limit = right limit = value). f is **differentiable** at c if f′(c) = lim h→0 [f(c+h) − f(c)]/h exists.
**Key facts.**
1. Differentiable ⇒ continuous; converse false (e.g. |x| at 0).
2. Sum, difference, product, quotient (denominator ≠ 0) and composition of continuous functions are continuous.
3. Polynomials, sin, cos, exponentials are continuous everywhere.
**Worked example.** Find k so that f(x) = kx² (x ≤ 2), 3 (x > 2) is continuous at 2: 4k = 3, k = 3/4.
**Common errors.** Checking only the left limit; saying |x| is not continuous at 0.

### 3.2 Derivatives of composite, implicit, inverse trigonometric, exponential and logarithmic functions
**Rules.**
- Chain rule: d/dx f(g(x)) = f′(g(x)) g′(x).
- Product: (uv)′ = u′v + uv′; Quotient: (u/v)′ = (u′v − uv′)/v².
- d/dx(sin⁻¹x) = 1/√(1−x²); d/dx(cos⁻¹x) = −1/√(1−x²); d/dx(tan⁻¹x) = 1/(1+x²); d/dx(cot⁻¹x) = −1/(1+x²); sec⁻¹: 1/(|x|√(x²−1)); cosec⁻¹: −1/(|x|√(x²−1)).
- d/dx(eˣ) = eˣ; d/dx(aˣ) = aˣ ln a; d/dx(ln x) = 1/x; d/dx(logₐx) = 1/(x ln a).
- Implicit: differentiate both sides w.r.t. x treating y as y(x); collect dy/dx.
**Worked example.** x² + y² = 25: 2x + 2y dy/dx = 0 ⇒ dy/dx = −x/y. For y = sin⁻¹(2x): dy/dx = 2/√(1−4x²).
**Common errors.** Forgetting the inner derivative; dropping dy/dx on y-terms.

### 3.3 Logarithmic differentiation
**Definition.** Take ln of both sides before differentiating when the function is a product/quotient of many factors or of the form u(x)^v(x).
**Rules.** y = u^v ⇒ ln y = v ln u ⇒ y′ = u^v [v′ ln u + v u′/u].
**Worked example.** y = xˣ: ln y = x ln x, y′/y = ln x + 1, y′ = xˣ(1 + ln x).
**Common errors.** Treating xˣ as a power rule x·x^(x−1) only.

### 3.4 Parametric forms and second-order derivatives
**Rules.** If x = f(t), y = g(t): dy/dx = (dy/dt)/(dx/dt). Second derivative d²y/dx² = d/dt(dy/dx) ÷ (dx/dt).
**Worked example.** x = a cosθ, y = a sinθ: dy/dx = (a cosθ)/(−a sinθ) = −cotθ. d²y/dx² = (cosec²θ)/(−a sinθ) = −cosec³θ / a.
**Common errors.** Differentiating dy/dx w.r.t. t and not dividing by dx/dt again.

### 3.5 Rate of change
**Definition.** dy/dx is the rate of change of y with respect to x. Related rates use the chain rule: dy/dt = (dy/dx)(dx/dt).
**Worked example.** Radius of a circle grows at 2 cm/s. Rate of area change at r = 5: A = πr², dA/dt = 2πr·dr/dt = 2π·5·2 = 20π cm²/s.
**Common errors.** Substituting numbers before differentiating (when the quantity varies).

### 3.6 Increasing and decreasing functions
**Definition.** f is increasing on an interval if f′(x) ≥ 0 (strictly if > 0); decreasing if f′(x) ≤ 0.
**Worked example.** f = x³ − 3x: f′ = 3(x²−1) > 0 for x < −1 or x > 1 (increasing), < 0 for −1 < x < 1 (decreasing).
**Common errors.** Ignoring end points; wrong sign diagram.

### 3.7 Maxima and minima
**Definition.** A **local maximum/minimum** is a point where f has the greatest/least value in a neighbourhood. **Critical point:** f′(c) = 0 or f′ not defined.
**Rules.**
- First derivative test: f′ changes + to − at c ⇒ local max; − to + ⇒ local min.
- Second derivative test: f′(c) = 0 and f″(c) < 0 ⇒ local max; f″(c) > 0 ⇒ local min; f″(c) = 0 inconclusive.
- Absolute extrema on [a,b]: compare f at critical points and at a, b.
**Worked example.** Sum of two numbers is 10; maximise product. P = x(10−x), P′ = 10 − 2x = 0 ⇒ x = 5, P″ = −2 < 0, max P = 25.
**Common errors.** Skipping end points for closed intervals; stopping at f′ = 0 without classification.

> **🧠 Mnemonic — second derivative test**
> **"Negative is a frown (max); positive is a smile (min)"**
> f″ < 0 : curve opens down (frown), top of a hill = maximum.
> f″ > 0 : curve opens up (smile), bottom of a valley = minimum.
> *Why it sticks:* the face shape matches the curve shape.

### 3.8 Integration by substitution, partial fractions and parts
**Definition.** Integration is the inverse of differentiation: ∫f′ = f + C.
**Rules.**
- Substitution: ∫f(g(x))g′(x)dx = ∫f(u)du, u = g(x).
- Parts: ∫u v dx = u∫v dx − ∫(u′ ∫v dx)dx. Useful: ∫eˣ[f(x) + f′(x)]dx = eˣ f(x) + C.
- Partial fractions: proper rational P(x)/Q(x) is split into A/(x−a), B/(x−b)², (Cx+D)/(x²+px+q) terms.
- Standard: ∫dx/(x²+a²) = (1/a)tan⁻¹(x/a); ∫dx/√(a²−x²) = sin⁻¹(x/a); ∫dx/(x²−a²) = (1/2a) ln|(x−a)/(x+a)|; ∫√(a²−x²)dx = (x/2)√(a²−x²) + (a²/2)sin⁻¹(x/a).
**Worked example.** ∫x eˣ dx: u = x, v = eˣ gives x eˣ − ∫eˣ dx = eˣ(x−1) + C. ∫dx/((x+1)(x+2)) = ln|(x+1)/(x+2)| + C by partial fractions 1/(x+1) − 1/(x+2).
**Common errors.** Forgetting +C; choosing u wrongly; not making an improper fraction proper by division first.

> **🧠 Mnemonic — choosing u in integration by parts**
> **"ILATE"**
> I — Inverse trig
> L — Logarithmic
> A — Algebraic
> T — Trigonometric
> E — Exponential
> *Why it sticks:* the earlier in the list, the better a choice for u.

### 3.9 Definite integrals as a limit of a sum
**Definition.** ∫ₐᵇ f(x)dx = lim(n→∞) h[f(a) + f(a+h) + … + f(a+(n−1)h)], h = (b−a)/n.
**Key facts.** Useful sums: Σk = n(n+1)/2; Σk² = n(n+1)(2n+1)/6.
**Worked example.** ∫₀² x dx: h = 2/n; sum = h·Σ(kh) = h²·(n−1)n/2 → (4/n²)(n²/2) = 2.
**Common errors.** Forgetting to take the limit; wrong h.

### 3.10 Fundamental theorem of calculus
**Definition.** (i) If F(x) = ∫ₐˣ f(t)dt then F′(x) = f(x). (ii) If ∫f = F then ∫ₐᵇ f(x)dx = F(b) − F(a).
**Worked example.** ∫₁² 2x dx = [x²]₁² = 4 − 1 = 3.
**Common errors.** Not changing limits when substituting in a definite integral; F(a) − F(b) reversed.

### 3.11 Properties of definite integrals
**Rules.**
- ∫ₐᵇ f(x)dx = ∫ₐᵇ f(t)dt = −∫ᵇₐ f.
- ∫ₐᵇ = ∫ₐᶜ + ∫ᶜᵇ.
- ∫ₐᵇ f(x)dx = ∫ₐᵇ f(a+b−x)dx.
- ∫₀ᵃ f(x)dx = ∫₀ᵃ f(a−x)dx.
- ∫₀²ᵃ f = 2∫₀ᵃ f if f(2a−x) = f(x); 0 if f(2a−x) = −f(x).
- ∫₋ₐᵃ f = 2∫₀ᵃ f if f is even; 0 if f is odd.
**Worked example.** I = ∫₀^(π/2) sin x/(sin x + cos x) dx. Using f(a−x), I = ∫ cos x/(sin x + cos x). Adding: 2I = ∫₀^(π/2) 1 dx = π/2, so I = π/4.
**Common errors.** Applying the even/odd rule to non-symmetric limits.

### 3.12 Area under simple curves and between two curves
**Rules.** Area under y = f(x) from a to b = ∫ₐᵇ |y| dx; along y-axis ∫ x dy. Between curves y = f(x) (upper) and y = g(x) (lower): ∫ₐᵇ [f(x) − g(x)]dx, limits at intersection points.
**Worked example.** Area of circle x²+y² = a² = 4∫₀ᵃ √(a²−x²)dx = 4·(a²/2)(π/2) = πa². Area between y = x and y = x² = ∫₀¹ (x − x²)dx = 1/2 − 1/3 = 1/6.
**Common errors.** Taking a signed area that cancels above/below the axis; wrong upper/lower order.

### 3.13 Order and degree of a differential equation
**Definition.** **Order** = order of the highest derivative. **Degree** = power of the highest-order derivative once the equation is a polynomial in derivatives; undefined if not polynomial (e.g. sin(dy/dx)).
**Worked example.** (d²y/dx²)³ + (dy/dx)⁴ + y = 0 has order 2, degree 3.
**Common errors.** Reading degree from a non-highest derivative; giving a degree to an equation involving sin(y′).

### 3.14 Separation of variables
**Definition.** For dy/dx = f(x)g(y), rewrite as dy/g(y) = f(x)dx and integrate both sides.
**Worked example.** dy/dx = xy ⇒ dy/y = x dx ⇒ ln|y| = x²/2 + C ⇒ y = Ae^(x²/2).
**Common errors.** Adding the constant on both sides separately; dividing by g(y) = 0 carelessly.

### 3.15 Homogeneous differential equations
**Definition.** dy/dx = F(y/x) (F homogeneous of degree 0). Substitute y = vx, then dy/dx = v + x dv/dx and separate variables.
**Worked example.** dy/dx = (x+y)/x = 1 + y/x. v + x dv/dx = 1 + v ⇒ x dv/dx = 1 ⇒ v = ln|x| + C ⇒ y = x(ln|x| + C).
**Common errors.** Forgetting to resubstitute v = y/x at the end.

### 3.16 Linear differential equations of first order
**Definition.** dy/dx + Py = Q (P, Q functions of x). **Integrating factor** IF = e^(∫P dx). Solution y·IF = ∫Q·IF dx + C. For dx/dy + P₁x = Q₁: IF = e^(∫P₁dy).
**Worked example.** dy/dx + y = eˣ: IF = eˣ; y eˣ = ∫e²ˣdx = e²ˣ/2 + C ⇒ y = eˣ/2 + Ce⁻ˣ.
**Common errors.** Not writing the equation in standard form (coefficient of dy/dx must be 1); dropping the absolute value in ln.

> **🧠 Mnemonic — linear DE steps**
> **"S-P-I-S"**
> S — Standard form (dy/dx + Py = Q)
> P — read P, find IF = e^(∫P dx)
> I — Integrate ∫Q·IF dx
> S — Solve y·IF = result + C
> *Why it sticks:* "spis" sounds like "spice" — add the spice (C) at the end.

---

## Unit IV — Vectors and Three-Dimensional Geometry

### 4.1 Vectors and scalars; magnitude and direction
**Definition.** A **scalar** has magnitude only; a **vector** has magnitude and direction. For a = xî + yĵ + zk̂, |a| = √(x²+y²+z²). Unit vector â = a/|a|.
**Worked example.** a = 2î − 3ĵ + 6k̂: |a| = √(4+9+36) = 7, â = (2î − 3ĵ + 6k̂)/7.
**Common errors.** Dropping squares of negative components' signs; treating a vector's length as zero.

### 4.2 Direction cosines and ratios
**Definition.** If a vector makes angles α, β, γ with the axes, l = cosα, m = cosβ, n = cosγ are the **direction cosines**; any numbers a, b, c proportional to l, m, n are **direction ratios**.
**Rules.** l² + m² + n² = 1; (l,m,n) = (a,b,c)/√(a²+b²+c²). For the line through (x₁,y₁,z₁), (x₂,y₂,z₂), DRs are (x₂−x₁, y₂−y₁, z₂−z₁).
**Worked example.** DRs (1,2,2): DCs = (1/3, 2/3, 2/3).
**Common errors.** Using DRs where DCs are needed; sign ambiguity (reverse direction gives −l, −m, −n).

### 4.3 Types of vectors
**Definition.** Zero vector (0); unit vector; **coinitial** (same start); **collinear** (parallel to same line); **equal** (same magnitude and direction); **negative** (same magnitude, opposite direction); **free** vectors.
**Common errors.** Calling vectors equal because magnitudes match.

### 4.4 Components, addition and scalar multiplication
**Rules.** a + b = (a₁+b₁)î + …; triangle law (AB + BC = AC); parallelogram law; ka = (ka₁, ka₂, ka₃), |ka| = |k||a|. a ∥ b iff a = λb.
**Worked example.** a = î + 2ĵ − k̂, b = 3î − ĵ + 2k̂: a + b = 4î + ĵ + k̂.
**Common errors.** Adding magnitudes instead of components.

### 4.5 Position vector and section formula
**Rules.** Position vector of P(x,y,z) is OP = xî + yĵ + zk̂; AB = OB − OA (head minus tail). Point dividing AB internally in ratio m : n: (n a + m b)/(m + n); externally: (m b − n a)/(m − n). Midpoint: (a + b)/2.
**Worked example.** Divide A(1,2,3), B(4,5,6) in 1 : 2: ((2·1+4)/3, (2·2+5)/3, (2·3+6)/3) = (2,3,4).
**Common errors.** Mixing m and n in the numerator; reversing AB.

> **🧠 Mnemonic — section formula**
> **"Cross-multiply, divide by the sum"**
> Point dividing in m : n has the opposite ratio part on each end: n a + m b over m + n.
> *Why it sticks:* the closer end gets the larger weight from the other end's share.

### 4.6 Scalar (dot) product and projection of a vector on a line
**Definition.** a·b = |a||b|cosθ = a₁b₁ + a₂b₂ + a₃b₃.
**Rules.** cosθ = a·b/(|a||b|); a ⊥ b iff a·b = 0; a·a = |a|². Projection of a on b = a·b/|b|; vector projection = (a·b/|b|²)b.
**Worked example.** a = 2î + 3ĵ + k̂, b = î − ĵ + 2k̂: a·b = 2 − 3 + 2 = 1; projection of a on b = 1/√6.
**Common errors.** Calling the dot product a vector; dividing by |b|² for a scalar projection.

### 4.7 Vector (cross) product
**Definition.** a × b = |a||b| sinθ n̂, perpendicular to both (right-hand rule); in components = det [î ĵ k̂; a₁ a₂ a₃; b₁ b₂ b₃].
**Rules.** a × b = −(b × a); a × a = 0; a ∥ b iff a × b = 0; area of parallelogram with adjacent sides a, b = |a × b|; area of triangle = ½|a × b|. î×ĵ = k̂, ĵ×k̂ = î, k̂×î = ĵ.
**Worked example.** a = î + ĵ, b = ĵ + k̂: a×b = î(1) − ĵ(1) + k̂(1) = î − ĵ + k̂; parallelogram area √3.
**Common errors.** Commuting a × b; sign slip in the ĵ component of the determinant.

> **🧠 Mnemonic — cross-product cycle**
> **"i j k, i j k"**
> Going forward around î → ĵ → k̂ gives positive (î×ĵ = k̂); going backward gives negative.
> *Why it sticks:* a clock-like cycle of three.

### 4.8 Equation of a line in space
**Rules.**
- Vector form: r = a + λb (through point a, parallel to b).
- Cartesian: (x−x₁)/l = (y−y₁)/m = (z−z₁)/n, with (l,m,n) DRs.
- Through two points: r = a + λ(b − a).
**Worked example.** Line through (1,2,3) with DRs (2,−1,4): (x−1)/2 = (y−2)/(−1) = (z−3)/4.
**Common errors.** Using point coordinates as DRs.

### 4.9 Angle between two lines
**Rules.** For lines with DRs (a₁,b₁,c₁), (a₂,b₂,c₂): cosθ = |a₁a₂ + b₁b₂ + c₁c₂| / (√(a₁²+b₁²+c₁²)·√(a₂²+b₂²+c₂²)). Perpendicular iff dot = 0; parallel iff ratios equal. In vector form cosθ = |b₁·b₂|/(|b₁||b₂|).
**Worked example.** DRs (1,1,2) and (√3−1, −√3−1, 4): dot = (√3−1) − (√3+1) + 8 = 6, product of magnitudes √6·√24 = 12, so cosθ = 1/2, θ = 60°.
**Common errors.** Using the point coordinates instead of DRs.

### 4.10 Skew lines and shortest distance between two lines
**Definition.** **Skew lines** are non-parallel, non-intersecting lines in 3-D. Shortest distance is along the common perpendicular.
**Rules.** For r = a₁ + λb₁ and r = a₂ + μb₂: d = |(b₁ × b₂)·(a₂ − a₁)| / |b₁ × b₂|. For parallel lines (same b): d = |b × (a₂ − a₁)| / |b|. d = 0 means the lines intersect.
**Worked example.** a₁ = î+ĵ, b₁ = 2î−ĵ+k̂; a₂ = 2î+ĵ−k̂, b₂ = 3î−5ĵ+2k̂. b₁×b₂ = 3î − ĵ − 7k̂ (|·| = √59). a₂−a₁ = î − k̂. Dot = 3 + 7 = 10. d = 10/√59.
**Common errors.** Forgetting the modulus on the numerator; mixing which vector is crossed.

---

## Unit V — Linear Programming

### 5.1 Constraints, objective function and optimisation
**Definition.** A **linear programming problem (LPP)** optimises (maximises/minimises) a linear **objective function** Z = ax + by subject to linear inequalities (**constraints**) including non-negativity x, y ≥ 0.
**Key facts.** Steps to formulate: define decision variables; write the objective; write constraints; add x, y ≥ 0.
**Worked example.** A firm makes tables (x) and chairs (y); profit ₹50 and ₹30; time constraint 3x + 2y ≤ 60. Maximise Z = 50x + 30y subject to 3x+2y ≤ 60, x,y ≥ 0.
**Common errors.** Omitting non-negativity; wrong inequality direction for "at least"/"at most".

### 5.2 Graphical solution in two variables; feasible and infeasible regions, bounded and unbounded
**Definition.** The **feasible region** is the set of points satisfying all constraints; points outside are **infeasible**. A region is **bounded** if it fits inside a circle, else **unbounded**.
**Rules (Corner point method).**
1. Draw lines for each constraint, shade the feasible region.
2. Find the corner points (vertices).
3. Evaluate Z at each corner.
4. Bounded region: the largest/smallest Z is the max/min.
   Unbounded region: the max/min exists only if the half-plane Z > M (or Z < m) has no point in common with the feasible region.
**Worked example.** Maximise Z = 3x + 2y, x + y ≤ 4, x ≤ 3, x,y ≥ 0. Corners (0,0),(3,0),(3,1),(0,4): Z = 0, 9, 11, 8. Max Z = 11 at (3,1).
**Common errors.** Shading the wrong side (test with the origin); taking the corner of a line pair not both in the region.

### 5.3 Optimal feasible solutions with up to three non-trivial constraints
**Definition.** An **optimal feasible solution** is a feasible point where Z is greatest/least. Non-trivial constraints are those other than x, y ≥ 0.
**Key facts.** If two adjacent corners give the same optimum, every point on the line segment joining them is optimal (infinitely many solutions). If feasible region is empty, no solution.
**Worked example.** Min Z = 4x + 6y, x + y ≥ 3, 2x + y ≥ 4, x,y ≥ 0 (unbounded). Corners (0,4),(1,2),(3,0): Z = 24, 16, 12. Check 4x+6y < 12 has no common point with region; min Z = 12 at (3,0).
**Common errors.** Declaring the minimum of an unbounded region without the half-plane check.

> **🧠 Mnemonic — LPP steps**
> **"F-C-E-C" : Feasible, Corners, Evaluate, Conclude**
> F — shade Feasible region; C — mark Corner points; E — Evaluate Z at corners; C — Conclude max/min.
> *Why it sticks:* "Face" your corners before concluding.

---

## Unit VI — Probability

### 6.1 Conditional probability
**Definition.** **P(A|B)** = P(A ∩ B)/P(B), P(B) ≠ 0 — probability of A given B has occurred.
**Key facts.** P(A′|B) = 1 − P(A|B); for disjoint A, B, P(A|B) = 0; P(S|B) = 1.
**Worked example.** A die is thrown. Find P(2 | even) = (1/6)/(3/6) = 1/3.
**Common errors.** Swapping P(A|B) and P(B|A); dividing by P(A) instead of P(B).

### 6.2 Multiplication theorem on probability
**Rules.** P(A ∩ B) = P(A)P(B|A) = P(B)P(A|B). Three events: P(A∩B∩C) = P(A)P(B|A)P(C|A∩B).
**Worked example.** Two cards drawn without replacement from 52; both kings: (4/52)(3/51) = 1/221.
**Common errors.** Forgetting the first draw changes the sample space.

### 6.3 Independent events
**Definition.** A and B are **independent** if P(A ∩ B) = P(A)P(B) (equivalently P(A|B) = P(A)).
**Key facts.** If A, B independent, so are A and B′, A′ and B, A′ and B′. Independent ≠ mutually exclusive (disjoint events with nonzero probabilities are dependent).
**Worked example.** P(A)=0.4, P(B)=0.5, P(A∩B)=0.2 ⇒ independent. P(A∪B) = 0.4+0.5−0.2 = 0.7.
**Common errors.** Confusing independent with mutually exclusive.

### 6.4 Total probability
**Definition.** If E₁,…,Eₙ partition S (mutually exclusive, exhaustive, P(Eᵢ) > 0), then for any event A: P(A) = Σ P(Eᵢ)P(A|Eᵢ).
**Worked example.** Bag I has 3 red 4 black, bag II 5 red 6 black; a bag is chosen at random, then a ball. P(red) = ½·3/7 + ½·5/11 = ½(33+35)/77 = 34/77.
**Common errors.** Using unequal prior weights as equal; partitions that do not add to 1.

### 6.5 Bayes' theorem
**Rules.** P(Eᵢ|A) = P(Eᵢ)P(A|Eᵢ) / Σⱼ P(Eⱼ)P(A|Eⱼ).
**Worked example.** Same bags, ball is red; P(bag I | red) = (½·3/7)/(34/77) = (33/154)/(68/154) = 33/68.
**Common errors.** Forgetting that the denominator is the total probability, not P(Eᵢ).

> **🧠 Mnemonic — Bayes structure**
> **"Prior × Likelihood ÷ Evidence"**
> Prior P(Eᵢ), Likelihood P(A|Eᵢ), Evidence P(A) = total probability.
> *Why it sticks:* three words in one line, same as the formula's three parts.

### 6.6 Random variable and its probability distribution
**Definition.** A **random variable** X is a real-valued function on the sample space. Its **probability distribution** lists xᵢ with pᵢ = P(X = xᵢ), where pᵢ ≥ 0 and Σpᵢ = 1.
**Worked example.** Two coins; X = number of heads: P(0)=¼, P(1)=½, P(2)=¼.
**Common errors.** Probabilities not summing to 1; omitting a value of X.

### 6.7 Mean of a random variable
**Definition.** Mean (expectation) **E(X) = μ = Σ xᵢpᵢ**.
**Worked example.** From the table above: E(X) = 0·¼ + 1·½ + 2·¼ = 1.
**Common errors.** Dividing by n again after weighting by pᵢ.
*Extra (CBSE-rationalised; GSEB may retain):* Var(X) = Σxᵢ²pᵢ − μ²; binomial distribution B(n,p): P(X=r) = ⁿCᵣ pʳ qⁿ⁻ʳ, mean np, variance npq.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Equivalence relation | RST | Reflexive, Symmetric, Transitive |
| 2 | Principal value ranges | S and T symmetric, C and Cot 0 to π | sin⁻¹/tan⁻¹ in (−π/2, π/2); cos⁻¹/cot⁻¹ in (0, π) |
| 3 | Transpose of product | Socks and shoes | (AB)ᵀ = BᵀAᵀ; reverse order |
| 4 | 2×2 adjoint | Swap the main, change sign of the other | swap a,d; negate b,c |
| 5 | Second derivative test | Frown is max, smile is min | f″<0 max; f″>0 min |
| 6 | Integration by parts | ILATE | Inverse trig, Log, Algebraic, Trig, Exponential |
| 7 | Linear DE steps | S-P-I-S | Standard form, P → IF, Integrate, Solve |
| 8 | Section formula | Cross-multiply, divide by sum | (n a + m b)/(m+n) |
| 9 | Cross-product cycle | i j k, i j k | î×ĵ = k̂ cyclic positive |
| 10 | LPP steps | F-C-E-C | Feasible region, Corners, Evaluate, Conclude |
| 11 | Bayes | Prior × Likelihood ÷ Evidence | P(Eᵢ)·P(A|Eᵢ) / P(A) |

---

## Sources
- NCERT Mathematics Part I & II, Class XII (GSSTB translation for the GSEB track).
- Parent syllabus: `../DNHDD_Class-12_Science-PCM.md` §3.3.
- CBSE Academic Senior Secondary Curriculum 2026-27 (unit weightages: I 8, II 10, III 35, IV 14, V 5, VI 8).
