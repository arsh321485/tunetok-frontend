---
notes_for: school|CISCE|Class-11|Science-PCM
board: CISCE
level: Class 11 (Senior Secondary, ISC Year 2028 cycle)
subject: Mathematics
textbook: ISC Mathematics Class 11 (O.P. Malhotra, S.K. Gupta, A. Gangal, S. Chand); Understanding ISC Mathematics (M.L. Aggarwal); NCERT Mathematics Class 11
session: 2026-27
units_covered: 8
mnemonic_count: 12
last_written: 2026-10-20
---

# CISCE ISC Class 11 — Mathematics: Complete Study Notes
*Based on the syllabus in `../CISCE_Class-11_Science-PCM.md` (section 3.3) · Theory 80 (Section A 65 + Section B or C 15) + Project 20*

## How to use these notes
Units 1–6 are Section A (compulsory). Unit 7 covers the Section B (Pure Mathematics) options and Unit 8 the Section C (Applied Mathematics) options; the parent syllabus flags that the exact B/C configuration for ISC 2028 is unconfirmed. Every listed sub-topic is its own heading. Mnemonics appear in quoted blocks and are collected in the Master List at the end.

---

## Unit 1 — Sets & Functions

### 1.1 Sets — representation, types, subsets, power set, universal set
**Definition.** A **set** is a well-defined collection of objects. Representations: roster {1, 2, 3} and set-builder {x : x is a natural number, x < 4}.
**Key facts**
1. Types: empty (∅), singleton, finite, infinite, equal, equivalent.
2. A ⊆ B if every element of A is in B; proper subset A ⊂ B if also A ≠ B.
3. **Power set** P(A) is the set of all subsets; if n(A) = n, n(P(A)) = 2ⁿ.
4. **Universal set** U contains all sets under discussion.
5. Number sets: N ⊂ W ⊂ Z ⊂ Q ⊂ R. Intervals: (a, b), [a, b], (a, b], [a, b).
**Worked example.** A = {1, 2, 3}: P(A) has 8 elements: ∅, {1}, {2}, {3}, {1,2}, {1,3}, {2,3}, {1,2,3}.
**Common errors.** Writing ∅ ∈ A when ∅ ⊆ A is meant; confusing {0} with ∅.

### 1.2 Venn diagrams, operations, complement, De Morgan's laws
**Rules**
1. A ∪ B, A ∩ B, A − B, A′ = U − A.
2. De Morgan: (A ∪ B)′ = A′ ∩ B′; (A ∩ B)′ = A′ ∪ B′.
3. Distributive: A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C); A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C).
4. A − B = A ∩ B′. Symmetric difference (A − B) ∪ (B − A).
**Worked example.** U = {1..6}, A = {1,2,3}, B = {3,4}: (A ∪ B)′ = {5,6} = A′ ∩ B′ = {4,5,6} ∩ {1,2,5,6} = {5,6}. ✓
**Common errors.** Not flipping ∪/∩ in De Morgan.
> **🧠 Mnemonic — De Morgan's laws**
> **"Break the bar, change the sign"**
> (A ∪ B)′ → A′ ∩ B′
> (A ∩ B)′ → A′ ∪ B′
> *Why it sticks:* Splitting the complement bar flips ∪ to ∩ and vice versa.

### 1.3 Practical problems on union and intersection
**Rules.** n(A ∪ B) = n(A) + n(B) − n(A ∩ B). Three sets: n(A∪B∪C) = n(A)+n(B)+n(C) − n(A∩B) − n(B∩C) − n(A∩C) + n(A∩B∩C).
**Worked example.** In a class of 60, 35 play cricket, 30 football, 10 both. Neither = 60 − (35 + 30 − 10) = 5.
**Common errors.** Not subtracting the overlap; counting "only A" as n(A).

### 1.4 Relations — ordered pairs, Cartesian product, domain, co-domain, range
**Definition.** **Cartesian product** A × B = {(a, b) : a ∈ A, b ∈ B}; n(A × B) = n(A) n(B). A **relation** R from A to B is a subset of A × B. Domain = set of first elements; range = set of second elements that appear; co-domain = B.
**Key facts.** Number of relations from A to B: 2^(n(A)n(B)). A × B ≠ B × A in general.
**Worked example.** A = {1,2}, B = {a}: A × B = {(1,a),(2,a)}.
**Common errors.** Confusing range with co-domain.

### 1.5 Types of relations
**Definition.** A relation R on A is **reflexive** (a, a) ∈ R for all a; **symmetric** (a, b) ∈ R ⇒ (b, a) ∈ R; **transitive** (a, b), (b, c) ∈ R ⇒ (a, c) ∈ R. An **equivalence relation** is reflexive, symmetric and transitive. Also: universal, empty, identity relations.
**Worked example.** "a is parallel to b" on lines is equivalence (taking a line parallel to itself). "x < y" is transitive but neither reflexive nor symmetric.
**Common errors.** Calling a relation transitive because no counter-example was found in a partial check.
> **🧠 Mnemonic — Equivalence relation**
> **"RST"**
> R — Reflexive; S — Symmetric; T — Transitive
> *Why it sticks:* The three letters R-S-T in alphabetical sequence.

### 1.6 Functions — types
**Definition.** A **function** f: A → B assigns each element of A exactly one element of B. Types: identity f(x) = x; constant f(x) = c; polynomial; rational p(x)/q(x) (q ≠ 0); **modulus** |x| (domain R, range [0, ∞)); **signum** (1 for x > 0, 0 for x = 0, −1 for x < 0); **greatest integer** [x] (largest integer ≤ x; domain R, range Z).
**Key facts.** One-one (injective), onto (surjective), bijective. Vertical line test.
**Worked example.** [−2.3] = −3; [3.9] = 3.
**Common errors.** Taking [−2.3] = −2.

### 1.7 Algebra of real functions
**Rules.** (f ± g)(x) = f(x) ± g(x); (fg)(x) = f(x)g(x); (f/g)(x) = f(x)/g(x) for g(x) ≠ 0; (cf)(x) = c f(x). Domain of result = intersection of domains (excluding zeros of g).
**Worked example.** f(x) = √x, g(x) = x − 1: (f/g) domain {x ≥ 0, x ≠ 1}.

### 1.8 Graphs of functions
**Key facts.** y = |x| is a V with vertex at origin; y = [x] is a staircase; y = x² a parabola; y = 1/x a hyperbola in quadrants I and III; signum graph has three horizontal pieces. Transformations: f(x) + c shifts up; f(x − c) shifts right; −f(x) reflects in x-axis.
**Common errors.** Shifting the wrong way for f(x − c).

---

## Unit 2 — Algebra

### 2.1 Complex numbers — algebra
**Definition.** z = a + ib, i² = −1. Powers: i⁴ = 1, i⁴ⁿ⁺¹ = i, i⁴ⁿ⁺² = −1, i⁴ⁿ⁺³ = −i.
**Rules.** (a + ib) ± (c + id) = (a ± c) + i(b ± d); product = (ac − bd) + i(ad + bc); quotient: multiply by conjugate of denominator.
**Worked example.** (2 + 3i)/(1 − i) = (2 + 3i)(1 + i)/2 = (−1 + 5i)/2.
**Common errors.** Taking √(−a)√(−b) = √(ab).
> **🧠 Mnemonic — Powers of i**
> **"i, −1, −i, 1" — cycle of four**
> i¹ = i; i² = −1; i³ = −i; i⁴ = 1
> *Why it sticks:* Divide the exponent by 4 and use the remainder.

### 2.2 Modulus and conjugate
**Rules.** |z| = √(a² + b²); z̄ = a − ib; z z̄ = |z|²; |z₁z₂| = |z₁||z₂|; |z₁ + z₂| ≤ |z₁| + |z₂|; 1/z = z̄/|z|².
**Worked example.** |3 − 4i| = 5.

### 2.3 Argand plane
**Key facts.** z = a + ib is plotted as (a, b); real axis = x-axis, imaginary axis = y-axis; |z| is distance from origin; conjugate is reflection in the real axis.

### 2.4 Polar representation
**Rules.** z = r(cosθ + i sinθ), r = |z|, θ = arg z with −π < θ ≤ π (principal). Reduce angle by quadrant: tanα = |b/a|, then θ = α (I), π − α (II), −(π − α) (III), −α (IV).
**Worked example.** z = −1 + i: r = √2, θ = 3π/4.
**Common errors.** Taking θ = tan⁻¹(b/a) blindly without the quadrant.

### 2.5 Square root of a complex number
**Rules.** √(a + ib) = ±[ √((|z| + a)/2) + i sgn(b) √((|z| − a)/2) ].
**Worked example.** √(3 + 4i): |z| = 5, → ±(2 + i). Check: (2 + i)² = 3 + 4i ✓.
**Common errors.** Forgetting ±.

### 2.6 Quadratic equations with complex roots
**Rules.** ax² + bx + c = 0: x = [−b ± √(b² − 4ac)]/2a. If D < 0, roots are conjugate complex numbers.
**Worked example.** x² + 2x + 5 = 0: x = −1 ± 2i.

### 2.7 Quadratic equations — nature of roots
**Rules.** Discriminant D = b² − 4ac. D > 0 real distinct; D = 0 real equal; D < 0 complex conjugate. If a, b, c rational and D a perfect square, roots rational; if D is not a square, irrational conjugate roots.
**Common errors.** Applying the conjugate property to a quadratic with non-real coefficients.

### 2.8 Relation between roots and coefficients
**Rules.** Sum = −b/a; product = c/a. Equation with roots α, β: x² − (α + β)x + αβ = 0. α² + β² = (α + β)² − 2αβ.
**Worked example.** 2x² − 5x + 3 = 0: sum 5/2, product 3/2.

### 2.9 Finite and infinite sequences — AP, GP
**Definition.** **AP:** aₙ = a + (n − 1)d. **GP:** aₙ = arⁿ⁻¹.
**Rules.** AP sum Sₙ = (n/2)[2a + (n − 1)d] = (n/2)(a + l). GP sum Sₙ = a(rⁿ − 1)/(r − 1), r ≠ 1.
**Worked example.** AP 3, 7, 11, … 10 terms: S = 5[6 + 36] = 210.
**Common errors.** Using the nth-term formula as the sum.

### 2.10 Arithmetic and geometric means
**Rules.** AM of a, b = (a + b)/2; GM = √(ab); AM ≥ GM; n AMs between a and b: d = (b − a)/(n + 1); n GMs: r = (b/a)^(1/(n+1)). Three terms in AP: a − d, a, a + d; in GP: a/r, a, ar.
**Worked example.** 3 AMs between 2 and 10: d = 2: 4, 6, 8.

### 2.11 Sum to n terms and sum of infinite GP
**Rules.** S∞ = a/(1 − r), |r| < 1.
**Worked example.** 1 + ½ + ¼ + … = 2. Recurring decimal 0.333… = 0.3/(1 − 0.1) = 1/3.
**Common errors.** Using the formula for |r| ≥ 1.

### 2.12 Special series (Σn, Σn², Σn³)
**Rules.** Σn = n(n + 1)/2; Σn² = n(n + 1)(2n + 1)/6; Σn³ = [n(n + 1)/2]².
**Worked example.** 1² + … + 10² = 10·11·21/6 = 385.
> **🧠 Mnemonic — Sum formulas**
> **"Σn³ is the square of Σn"**
> Σn = n(n+1)/2; Σn³ = (Σn)²
> *Why it sticks:* Only Σn² needs separate recall: n(n+1)(2n+1)/6.

### 2.13 Permutations and combinations — fundamental principle of counting
**Rules.** **Multiplication principle:** m ways then n ways = m × n; **addition principle:** m or n ways (exclusive) = m + n.
**Worked example.** 3 shirts × 4 trousers = 12 outfits.

### 2.14 Factorial
**Rules.** n! = n(n − 1)…1; 0! = 1; n! = n(n − 1)!.
**Worked example.** 6!/4! = 30.

### 2.15 ⁿPᵣ and ⁿCᵣ
**Rules.** ⁿPᵣ = n!/(n − r)!; ⁿCᵣ = n!/[r!(n − r)!]; ⁿCᵣ = ⁿCₙ₋ᵣ; ⁿCᵣ + ⁿCᵣ₋₁ = ⁿ⁺¹Cᵣ; ⁿPᵣ = r! ⁿCᵣ. Arrangements of n objects with repeats: n!/(p!q!r!). Circular arrangements: (n − 1)!.
**Worked example.** Arrange letters of MISSISSIPPI: 11!/(4!4!2!) = 34650.
**Common errors.** Using permutation when order does not matter.
> **🧠 Mnemonic — Permutation vs combination**
> **"Permutation = Position, Combination = Committee"**
> P — order matters (arrange, rank, code)
> C — order does not matter (select, choose, committee)
> *Why it sticks:* Both words start with the same letters.

### 2.16 Simple applications
**Worked example.** Committee of 3 from 5 men and 4 women with at least 1 woman: ⁹C₃ − ⁵C₃ = 84 − 10 = 74.
**Common errors.** Double counting when "at least" cases overlap; use complement.

### 2.17 Binomial theorem for a positive integral index
**Rules.** (a + b)ⁿ = Σ ⁿCᵣ aⁿ⁻ʳ bʳ, r = 0 to n; n + 1 terms; coefficients from Pascal's triangle; ⁿC₀ + ⁿC₁ + … = 2ⁿ.
**Worked example.** (1 + x)⁴ = 1 + 4x + 6x² + 4x³ + x⁴.
**Common errors.** Dropping the sign in (a − b)ⁿ.

### 2.18 General and middle terms
**Rules.** Tᵣ₊₁ = ⁿCᵣ aⁿ⁻ʳ bʳ. Middle term: n even → T_(n/2+1); n odd → T_((n+1)/2) and T_((n+3)/2). Term independent of x: set the power of x to 0.
**Worked example.** Middle term of (x + 1/x)⁶: T₄ = ⁶C₃ = 20.
**Common errors.** Using r instead of r + 1 as the term number.

### 2.19 Simple applications of the binomial theorem
**Worked example.** (1.01)⁵ ≈ 1 + 0.05 + 0.001 = 1.051; remainder of 7⁹ on division by 6 = 1.
**Common errors.** Neglecting too few terms when approximating.

### 2.20 Mathematical induction (where retained in the cycle)
**Steps.** (1) Verify P(1). (2) Assume P(k) true. (3) Prove P(k + 1). Conclude P(n) for all n ∈ N.
**Worked example.** 1 + 2 + … + n = n(n + 1)/2: P(1) ✓; assume for k; add (k + 1): k(k+1)/2 + (k+1) = (k+1)(k+2)/2 ✓.
**Common errors.** Skipping the base case.
> ⚠️ Unverified — Mathematical induction's inclusion in the ISC 2028 cycle is not confirmed (see the parent syllabus).

---

## Unit 3 — Coordinate Geometry

### 3.1 Straight lines — slope
**Rules.** m = tanθ = (y₂ − y₁)/(x₂ − x₁). Parallel: m₁ = m₂; perpendicular: m₁m₂ = −1. Collinear points: equal slopes.
**Worked example.** Through (1, 2), (3, 6): m = 2.

### 3.2 Angle between lines
**Rules.** tanθ = |(m₁ − m₂)/(1 + m₁m₂)|.
**Worked example.** m₁ = 1, m₂ = 2: tanθ = |(1 − 2)/(1 + 2)| = 1/3.
**Common errors.** Not using modulus for the acute angle.

### 3.3 Various forms of the equation of a line
**Rules.** Slope-intercept y = mx + c; point-slope y − y₁ = m(x − x₁); two-point; intercepts x/a + y/b = 1; normal x cosα + y sinα = p; general Ax + By + C = 0 (m = −A/B).
**Worked example.** Line through (2, 3) with slope 2: y − 3 = 2(x − 2) → 2x − y − 1 = 0.

### 3.4 Distance of a point from a line
**Rules.** d = |Ax₁ + By₁ + C| / √(A² + B²).
**Worked example.** (1, 2) from 3x + 4y − 10 = 0: |3 + 8 − 10|/5 = 0.2.

### 3.5 Distance between parallel lines
**Rules.** For Ax + By + C₁ = 0 and Ax + By + C₂ = 0: d = |C₁ − C₂|/√(A² + B²).
**Common errors.** Not making coefficients of x and y identical first.

### 3.6 Circles — standard and general equation
**Rules.** Standard (x − h)² + (y − k)² = r². General x² + y² + 2gx + 2fy + c = 0: centre (−g, −f), radius √(g² + f² − c).
**Worked example.** x² + y² − 4x + 6y − 12 = 0: centre (2, −3), r = √(4 + 9 + 12) = 5.

### 3.7 Equation of circle given endpoints of a diameter
**Rules.** (x − x₁)(x − x₂) + (y − y₁)(y − y₂) = 0.
**Worked example.** Ends (0, 0) and (4, 6): x² − 4x + y² − 6y = 0.

### 3.8 Conic sections — parabola
**Rules.** y² = 4ax: focus (a, 0), directrix x = −a, latus rectum 4a, axis y = 0, e = 1. Similarly x² = 4ay.
**Worked example.** y² = 12x: a = 3, focus (3, 0), LR = 12.
**Common errors.** Taking latus rectum = a.

### 3.9 Conic sections — ellipse
**Rules.** x²/a² + y²/b² = 1 (a > b): foci (±ae, 0), e = √(1 − b²/a²), directrices x = ±a/e, LR = 2b²/a, major axis 2a, minor 2b.
**Worked example.** x²/25 + y²/9 = 1: e = 4/5, foci (±4, 0), LR = 18/5.

### 3.10 Conic sections — hyperbola
**Rules.** x²/a² − y²/b² = 1: foci (±ae, 0), e = √(1 + b²/a²) > 1, directrices x = ±a/e, LR = 2b²/a, asymptotes y = ±(b/a)x.
**Worked example.** x²/16 − y²/9 = 1: e = 5/4, foci (±5, 0).
> **🧠 Mnemonic — Eccentricity of conics**
> **"Parabola is Plain 1, Ellipse is Less, Hyperbola is Higher"**
> parabola e = 1; ellipse e < 1; hyperbola e > 1
> *Why it sticks:* P-E-H goes 1, below 1, above 1.

---

## Unit 4 — Calculus

### 4.1 Limits — intuitive idea
**Definition.** lim(x→a) f(x) = L if f(x) approaches L as x approaches a from both sides: left-hand limit = right-hand limit = L.
**Worked example.** lim(x→2) (x² − 4)/(x − 2) = lim (x + 2) = 4.
**Common errors.** Substituting x = a into 0/0 forms without simplification.

### 4.2 Algebra of limits
**Rules.** Limit of sum, difference, product, quotient (denominator limit ≠ 0) equals the same combination of limits; lim c·f = c·lim f.

### 4.3 Limits of polynomial and rational functions
**Rules.** Polynomial: substitute. Rational: substitute if denominator ≠ 0; else factorise/cancel. lim(x→a)(xⁿ − aⁿ)/(x − a) = naⁿ⁻¹.
**Worked example.** lim(x→1)(x³ − 1)/(x − 1) = 3.

### 4.4 Limits of trigonometric functions
**Rules.** lim(x→0) sinx/x = 1; lim tanx/x = 1; lim (1 − cosx)/x² = ½; x in radians.
**Worked example.** lim sin3x/x = 3.
**Common errors.** Using degrees.

### 4.5 Limits of exponential and logarithmic functions
**Rules.** lim(x→0) (eˣ − 1)/x = 1; lim (aˣ − 1)/x = ln a; lim ln(1 + x)/x = 1; lim(x→0)(1 + x)^(1/x) = e.

### 4.6 Standard limits
**Summary.** (xⁿ − aⁿ)/(x − a) → naⁿ⁻¹; sinx/x → 1; tanx/x → 1; (1 − cosx)/x² → ½; (eˣ − 1)/x → 1; ln(1+x)/x → 1; (aˣ − 1)/x → ln a.
> **🧠 Mnemonic — Standard limits at 0**
> **"sin, tan, e-minus-one, log-one-plus: all over x give 1"**
> sinx/x, tanx/x, (eˣ−1)/x, ln(1+x)/x → 1; (1−cosx)/x² → ½
> *Why it sticks:* Four "ones" and one half.

### 4.7 Derivatives — definition as a limit
**Definition.** f′(x) = lim(h→0) [f(x + h) − f(x)]/h. Geometric meaning: slope of the tangent.

### 4.8 Derivative from first principles
**Worked example.** f(x) = x²: [(x + h)² − x²]/h = 2x + h → 2x. For sinx: cosx; for √x: 1/(2√x).
**Common errors.** Expanding (x + h)² wrongly.

### 4.9 Algebra of derivatives
**Rules.** (u ± v)′ = u′ ± v′; (uv)′ = u′v + uv′; (u/v)′ = (u′v − uv′)/v²; (cu)′ = cu′.
**Worked example.** d/dx (x² sinx) = 2x sinx + x² cosx.
**Common errors.** (uv)′ = u′v′ is wrong.

### 4.10 Derivatives of polynomial and trigonometric functions
**Rules.** d/dx(xⁿ) = nxⁿ⁻¹; sinx → cosx; cosx → −sinx; tanx → sec²x; cotx → −cosec²x; secx → secx tanx; cosecx → −cosecx cotx.
**Worked example.** d/dx (3x⁴ − 2x + cosx) = 12x³ − 2 − sinx.
> **🧠 Mnemonic — Derivatives of trig functions with 'co' get a minus**
> **"Co-functions are negative"**
> cos → −sin; cot → −cosec²; cosec → −cosec cot
> *Why it sticks:* Every trig function starting with "co" has a negative derivative.

---

## Unit 5 — Statistics

### 5.1 Measures of dispersion — range
**Definition.** Range = largest − smallest. Coefficient of range = (L − S)/(L + S).
**Worked example.** 4, 9, 2, 12: range = 10.

### 5.2 Mean deviation about mean and median
**Rules.** M.D.(x̄) = Σ|xᵢ − x̄|/n; grouped: Σfᵢ|xᵢ − x̄|/Σfᵢ; same about median. Mean deviation is minimum about the median.
**Worked example.** 2, 4, 6: x̄ = 4; MD = (2 + 0 + 2)/3 = 4/3.
**Common errors.** Not using absolute values.

### 5.3 Variance and standard deviation for ungrouped data
**Rules.** σ² = Σ(xᵢ − x̄)²/n = Σxᵢ²/n − x̄²; σ = √σ².
**Worked example.** 2, 4, 6: σ² = (4 + 0 + 4)/3 = 8/3.
**Common errors.** Dividing by n − 1 (sample variance) instead of n at this level.

### 5.4 Variance and standard deviation for grouped data
**Rules.** Σfᵢ(xᵢ − x̄)²/N. Step-deviation: σ = h·√[Σfu²/N − (Σfu/N)²] with u = (x − A)/h. Adding a constant leaves σ unchanged; multiplying by k multiplies σ by |k|.
**Common errors.** Not multiplying back by class width h.

### 5.5 Coefficient of variation and comparison of variability
**Rules.** C.V. = (σ/x̄) × 100 %. Lower C.V. = more consistent.
**Worked example.** Team A mean 50, σ 5 (CV 10 %); Team B mean 40, σ 6 (CV 15 %): A is more consistent.
**Common errors.** Comparing σ values directly when means differ.

---

## Unit 6 — Probability

### 6.1 Random experiments, sample space, events
**Definition.** A **random experiment** has more than one outcome and the result cannot be predicted. The **sample space** S is the set of all outcomes. An **event** is a subset of S.
**Worked example.** Two coins: S = {HH, HT, TH, TT}, 4 outcomes. Dice: 6 outcomes; two dice: 36.
**Common errors.** Missing ordering (HT ≠ TH).

### 6.2 Types of events
**Key facts.** Impossible (∅), sure (S), simple (elementary), compound; mutually exclusive (A ∩ B = ∅); exhaustive (union = S); complementary A′; independent (P(A ∩ B) = P(A)P(B)).
**Common errors.** Mixing mutually exclusive with independent.

### 6.3 Axiomatic approach
**Axioms.** (i) 0 ≤ P(E) ≤ 1; (ii) P(S) = 1; (iii) P(A ∪ B) = P(A) + P(B) if A ∩ B = ∅.

### 6.4 Probability of an event
**Rules.** P(E) = n(E)/n(S) for equally likely outcomes. Odds in favour = P(E) : P(E′).
**Worked example.** Sum 7 with two dice: 6/36 = 1/6.

### 6.5 Addition theorem
**Rules.** P(A ∪ B) = P(A) + P(B) − P(A ∩ B).
**Worked example.** Card is a king or a heart: 4/52 + 13/52 − 1/52 = 16/52 = 4/13.
**Common errors.** Forgetting the overlap.

### 6.6 Mutually exclusive and exhaustive events
**Rules.** Mutually exclusive: P(A ∪ B) = P(A) + P(B). Exhaustive and exclusive events sum to 1.

### 6.7 Complementary events
**Rules.** P(A′) = 1 − P(A). Useful for "at least one".
**Worked example.** At least one head in 3 tosses: 1 − 1/8 = 7/8.
> **🧠 Mnemonic — "At least one" problems**
> **"At least one = 1 minus none"**
> P(at least one) = 1 − P(none)
> *Why it sticks:* Count the single bad case instead of many good ones.

---

## Unit 7 — Section B: Pure Mathematics options (choose B or C)

### 7.1 Conic Sections (extended) — further properties and applications
**Key facts.** Focal distances: ellipse |PF₁| + |PF₂| = 2a; hyperbola ||PF₁| − |PF₂|| = 2a. Parametric forms: parabola (at², 2at); ellipse (a cosθ, b sinθ); hyperbola (a secθ, b tanθ). Condition for line y = mx + c to be tangent: parabola y² = 4ax: c = a/m; ellipse: c² = a²m² + b²; hyperbola: c² = a²m² − b². Applications: reflecting property of parabola (headlights, dishes), elliptical orbits, hyperbolic navigation.
**Worked example.** Tangent to y² = 8x with slope 1: a = 2, c = 2, y = x + 2.
> ⚠️ Unverified — The syllabus table gives only "further properties and applications" for this item; the specific content (tangents, parametric forms) is the standard textbook extension and should be checked against the Council's ISC 2028 document.

### 7.2 Introduction to 3-D Geometry — coordinate axes and planes in three dimensions
**Key facts.** Three mutually perpendicular axes (x, y, z) divide space into eight octants; the coordinate planes are xy (z = 0), yz (x = 0), zx (y = 0). The right-hand rule fixes orientation.
> **🧠 Mnemonic — Plane equations**
> **"The missing letter is zero"**
> xy-plane: z = 0; yz-plane: x = 0; zx-plane: y = 0
> *Why it sticks:* The coordinate left out of the plane's name is the one that equals zero.

### 7.3 Coordinates of a point
**Key facts.** P(x, y, z): distances from yz, zx, xy planes. Signs fix the octant (+, +, +) is the first octant. Points on x-axis (x, 0, 0); on xy-plane (x, y, 0).
**Common errors.** Assigning wrong octant to negative coordinates.

### 7.4 Distance between two points
**Rules.** d = √[(x₂ − x₁)² + (y₂ − y₁)² + (z₂ − z₁)²]; distance from origin √(x² + y² + z²).
**Worked example.** (1, 2, 3) to (4, 6, 15): √(9 + 16 + 144) = 13.

### 7.5 Section formula
**Rules.** Internal division in ratio m : n: ((mx₂ + nx₁)/(m + n), (my₂ + ny₁)/(m + n), (mz₂ + nz₁)/(m + n)). Midpoint: m = n. External: replace n with −n. Centroid of triangle: average of vertices.
**Worked example.** Divide (1, 2, 3) and (7, 8, 9) in ratio 1 : 2: (3, 4, 5).
**Common errors.** Swapping m and n.

### 7.6 Mathematical Reasoning — statements, negation
**Definition.** A **statement** is a sentence that is either true or false but not both. Questions, commands, exclamations are not statements. **Negation** ~p: "It is not the case that p."
**Worked example.** p: "7 is prime"; ~p: "7 is not prime".

### 7.7 Compound statements and connectives
**Key facts.** "And" (∧): true only when both true. "Or" (∨): inclusive, true when at least one true; exclusive "or" also possible. Truth tables: p ∧ q TT→T; p ∨ q FF→F.
**Common errors.** Negating "and" as "and not"; De Morgan: ~(p ∧ q) ≡ ~p ∨ ~q.

### 7.8 Quantifiers
**Key facts.** "For all" (∀), "there exists" (∃). Negation: ~(∀x p(x)) ≡ ∃x ~p(x); ~(∃x p(x)) ≡ ∀x ~p(x).
**Common errors.** Negating "all" as "none".

### 7.9 Implication, converse, contrapositive
**Rules.** p ⇒ q ("if p then q"). Converse: q ⇒ p. Contrapositive: ~q ⇒ ~p (logically equivalent to p ⇒ q). Inverse: ~p ⇒ ~q. Biconditional p ⇔ q ("if and only if").
**Worked example.** "If a number is divisible by 4 then it is even." Converse: if even then divisible by 4 (false). Contrapositive: if not even then not divisible by 4 (true).
**Common errors.** Treating the converse as equivalent.
> **🧠 Mnemonic — Converse, inverse, contrapositive**
> **"Converse Changes places, Inverse Is Negated, Contrapositive does Both"**
> Converse: q ⇒ p (swap)
> Inverse: ~p ⇒ ~q (negate)
> Contrapositive: ~q ⇒ ~p (swap and negate; equivalent to the original)
> *Why it sticks:* Only the "do both" form keeps the truth value.

### 7.10 Validating statements
**Methods.** Direct proof; contrapositive; contradiction; counter-example (one counter-example disproves a "for all" statement); showing "p if and only if q" by proving both directions.
**Worked example.** "√2 is irrational" by contradiction: assume √2 = a/b in lowest terms ⇒ a² = 2b² ⇒ 2 | a ⇒ 2 | b, contradicting lowest terms.

---

## Unit 8 — Section C: Applied Mathematics options (choose B or C)

### 8.1 Statistics (applied) — Karl Pearson's coefficient of correlation
**Rules.** r = Σ(x − x̄)(y − ȳ)/√[Σ(x − x̄)²Σ(y − ȳ)²] = Cov(x, y)/(σₓσ_y); −1 ≤ r ≤ 1. r = +1 perfect positive, −1 perfect negative, 0 no linear correlation. Unchanged by change of origin and scale (positive).
**Worked example.** x = 1, 2, 3; y = 2, 4, 6: r = 1.
**Common errors.** Interpreting correlation as causation.

### 8.2 Spearman's rank correlation
**Rules.** R = 1 − 6Σd²/[n(n² − 1)], d = rank difference. For tied ranks add m(m² − 1)/12 to Σd² for each tie group of m.
**Worked example.** n = 5, Σd² = 4: R = 1 − 24/120 = 0.8.
**Common errors.** Forgetting to average ranks for ties.

### 8.3 Index numbers
**Rules.** Simple price index = (p₁/p₀) × 100. Laspeyres: Σp₁q₀/Σp₀q₀ × 100; Paasche: Σp₁q₁/Σp₀q₁ × 100; Fisher: √(Laspeyres × Paasche). Weighted average of price relatives. Cost of living index.
**Worked example.** Price 20 → 25: index = 125.
**Common errors.** Mixing base-year and current-year quantities between Laspeyres and Paasche.
> **🧠 Mnemonic — Laspeyres vs Paasche**
> **"Laspeyres = Last year's quantities, Paasche = Present quantities"**
> Laspeyres uses base-year quantities q₀; Paasche uses current-year quantities q₁
> *Why it sticks:* L for Last (base), P for Present.

### 8.4 Moving averages
**Rules.** n-period moving average = mean of n consecutive values, placed at the middle (for odd n). For even n, centre by averaging adjacent averages. Smooths short-term fluctuation to show trend.
**Worked example.** Data 3, 5, 7, 9, 11: 3-point MA: 5, 7, 9.
**Common errors.** Misplacing the averages against time points.

### 8.5 Numerical / Commercial applications
> ⚠️ Unverified — The syllabus lists this item only as "as notified for the cycle". Typical ISC Applied Mathematics content includes simple and compound interest, annuities, loans and EMI, depreciation, and percentages; these notes cover the common formulas but the Council's list for ISC 2028 must be confirmed.
**Rules.** SI = PRT/100. Amount A = P(1 + r/100)ⁿ (compound annually); CI = A − P. Depreciation: V = P(1 − r/100)ⁿ. EMI = P r (1 + r)ⁿ/[(1 + r)ⁿ − 1] with monthly rate r.
**Worked example.** ₹10,000 at 10 % for 2 years compounded annually: A = 10,000 × 1.21 = ₹12,100; CI = ₹2,100.
**Common errors.** Using years for n with monthly rate r.

---

## Project work (20 marks)
Two projects of 10 marks each on Council-suggested topics (graphical study of functions, conics in architecture, applications of derivatives, a statistical survey). Assessed internally and moderated by a visiting examiner.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | De Morgan's laws | "Break the bar, change the sign" | (A ∪ B)′ → A′ ∩ B′; (A ∩ B)′ → A′ ∪ B′ |
| 2 | Equivalence relation | "RST" | R — Reflexive; S — Symmetric; T — Transitive |
| 3 | Powers of i | "i, −1, −i, 1" — cycle of four | i¹ = i; i² = −1; i³ = −i; i⁴ = 1 |
| 4 | Sum formulas | "Σn³ is the square of Σn" | Σn = n(n+1)/2; Σn³ = (Σn)² |
| 5 | Permutation vs combination | "Permutation = Position, Combination = Committee" | P — order matters (arrange, rank, code); C — order does not matter (select, choose, committee) |
| 6 | Eccentricity of conics | "Parabola is Plain 1, Ellipse is Less, Hyperbola is Higher" | parabola e = 1; ellipse e < 1; hyperbola e > 1 |
| 7 | Standard limits at 0 | "sin, tan, e-minus-one, log-one-plus: all over x give 1" | sinx/x, tanx/x, (eˣ−1)/x, ln(1+x)/x → 1; (1−cosx)/x² → ½ |
| 8 | Derivatives of trig functions with 'co' get a minus | "Co-functions are negative" | cos → −sin; cot → −cosec²; cosec → −cosec cot |
| 9 | "At least one" problems | "At least one = 1 minus none" | P(at least one) = 1 − P(none) |
| 10 | Plane equations | "The missing letter is zero" | xy-plane: z = 0; yz-plane: x = 0; zx-plane: y = 0 |
| 11 | Converse, inverse, contrapositive | "Converse Changes places, Inverse Is Negated, Contrapositive does Both" | Converse: q ⇒ p (swap); Inverse: ~p ⇒ ~q (negate); Contrapositive: ~q ⇒ ~p (swap and negate; equivalent to the original) |
| 12 | Laspeyres vs Paasche | "Laspeyres = Last year's quantities, Paasche = Present quantities" | Laspeyres uses base-year quantities q₀; Paasche uses current-year quantities q₁ |

---

## Sources
- NCERT, *Mathematics* Class 11.
- O.P. Malhotra, S.K. Gupta, A. Gangal, *ISC Mathematics Class 11* (S. Chand); M.L. Aggarwal, *Understanding ISC Mathematics Class 11* (Avichal).
- CISCE *Regulations and Syllabuses, ISC Year 2028* (as summarised in the parent syllabus; Section B/C configuration unconfirmed).
- Parent syllabus: `../CISCE_Class-11_Science-PCM.md` section 3.3.
