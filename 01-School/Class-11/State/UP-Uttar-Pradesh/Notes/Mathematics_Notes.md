---
notes_for: school|UP|Class-11|Science-PCM
board: UPMSP
level: Class 11 (Senior Secondary)
subject: Mathematics
textbook: NCERT Mathematics, Class 11
session: 2026-27
mnemonic_count: 9
last_written: 2026-10-14
---

# UPMSP Class 11 — Mathematics: Complete Study Notes
*Based on the syllabus in `../UP_Class-11_Science-PCM.md` · Textbook: NCERT Mathematics, Class 11 · 100 marks theory, 3 hours*

## How to use these notes
The syllabus lists five units (unit level only). Each is a `##` section; `###` headings are the standard NCERT chapters inside the unit. Mnemonics are marked with the brain symbol and collected at the end.

> ⚠️ Unverified — the board gives units and marks only; the chapter-to-unit mapping follows the NCERT sequence and is not a quoted UPMSP list. Whether Mathematical Reasoning and Three Dimensional Geometry are retained in the 2026-27 UP scheme (and under the possible reduced syllabus) is not established; they are included here for completeness. Marks are the 2025-26 scheme.

---

## Unit 1 — Sets and Functions (29 marks)

### 1.1 Sets

**Definition.** A **set** is a well-defined collection of objects.

**Key facts**
1. Types: empty (∅), singleton, finite, infinite, equal, equivalent, subset (⊂), universal set U. Power set of n elements has 2ⁿ subsets.
2. Number sets: N, W, Z, Q, R. Intervals: (a,b), [a,b], [a,b), (a,b].
3. Operations: union ∪, intersection ∩, difference A − B, complement A′ = U − A.
4. De Morgan: (A ∪ B)′ = A′ ∩ B′; (A ∩ B)′ = A′ ∪ B′.
5. n(A ∪ B) = n(A) + n(B) − n(A ∩ B).
6. Venn diagrams represent sets; distributive laws hold.

**Worked example.** In a class of 60, 35 like tea, 30 like coffee, 10 like both. n(T ∪ C) = 35 + 30 − 10 = 55; neither = 5.

**Common errors.** Writing ∅ as {∅} (that is a set with one element); confusing ⊂ with ∈.

> **🧠 Mnemonic — Number sets in order of inclusion**
> **"Never Waste Zero Quality Real"**
> N — Natural
> W — Whole
> Z — Integers
> Q — Rational
> R — Real
> *Why it sticks:* N ⊂ W ⊂ Z ⊂ Q ⊂ R, each set sits inside the next.

### 1.2 Relations and Functions

**Definition.** A **relation** from A to B is a subset of A × B. A **function** is a relation in which each element of A has exactly one image in B.

**Key facts**
1. n(A × B) = n(A) · n(B); number of relations from A to B = 2^(mn).
2. Domain, codomain, range. Vertical line test.
3. Standard functions: identity, constant, modulus |x|, signum, greatest integer [x], polynomial, rational.
4. Domain/range: √x: [0,∞); 1/x: R − {0}; |x|: range [0,∞); [x]: range Z.
5. Algebra of functions: (f ± g), fg, f/g (g ≠ 0).

**Worked example.** Domain of f(x) = √(x − 2)/(x − 5): x ≥ 2 and x ≠ 5, so [2, ∞) − {5}.

**Common errors.** Calling a relation a function when one element has two images.

### 1.3 Trigonometric Functions

**Definition.** For an angle θ in standard position, sin θ = y/r, cos θ = x/r, tan θ = y/x.

**Key facts**
1. π radians = 180°; arc length l = rθ (θ in radians).
2. Signs by quadrant; periods: sin, cos, cosec, sec 2π; tan, cot π.
3. sin²x + cos²x = 1; 1 + tan²x = sec²x; 1 + cot²x = cosec²x.
4. sin(A ± B) = sinA cosB ± cosA sinB; cos(A ± B) = cosA cosB ∓ sinA sinB; tan(A ± B) = (tanA ± tanB)/(1 ∓ tanA tanB).
5. sin2A = 2sinA cosA; cos2A = cos²A − sin²A = 2cos²A − 1 = 1 − 2sin²A; tan2A = 2tanA/(1 − tan²A); sin3A = 3sinA − 4sin³A; cos3A = 4cos³A − 3cosA.
6. Product-sum: sinC + sinD = 2 sin((C+D)/2) cos((C−D)/2), and similarly others.
7. General solutions: sinθ = sinα → θ = nπ + (−1)ⁿα; cosθ = cosα → θ = 2nπ ± α; tanθ = tanα → θ = nπ + α.
8. Values: sin 0°, 30°, 45°, 60°, 90° = 0, ½, 1/√2, √3/2, 1.

**Worked example.** Find sin 15° = sin(45° − 30°) = (1/√2)(√3/2) − (1/√2)(1/2) = (√3 − 1)/(2√2).

**Common errors.** Using degrees in l = rθ; dropping the quadrant sign.

> **🧠 Mnemonic — Signs of trigonometric functions by quadrant (ASTC)**
> **"All Students Take Chocolate"**
> A — All positive (Q1)
> S — Sine (and cosec) positive (Q2)
> T — Tangent (and cot) positive (Q3)
> C — Cosine (and sec) positive (Q4)
> *Why it sticks:* go anticlockwise from Q1 and read the initials.

> **🧠 Mnemonic — Trig ratios**
> **"SOH-CAH-TOA"**
> SOH — Sin = Opposite/Hypotenuse
> CAH — Cos = Adjacent/Hypotenuse
> TOA — Tan = Opposite/Adjacent
> *Why it sticks:* the standard chant.

---

## Unit 2 — Algebra (37 marks)

### 2.1 Complex Numbers and Quadratic Equations

**Definition.** A **complex number** is z = a + ib, with i² = −1; a = Re(z), b = Im(z).

**Key facts**
1. Powers of i: i = i, i² = −1, i³ = −i, i⁴ = 1; i^(4k+r) = i^r.
2. Conjugate z̄ = a − ib; modulus |z| = √(a² + b²); z z̄ = |z|²; 1/z = z̄/|z|².
3. Polar form z = r(cos θ + i sin θ), r = |z|, θ = arg z.
4. Argand plane: x-axis real, y-axis imaginary.
5. Quadratic ax² + bx + c = 0: x = [−b ± √(b² − 4ac)]/2a. D < 0 gives complex conjugate roots.
6. Sum of roots = −b/a; product = c/a.
7. |z1 z2| = |z1||z2|; |z1 + z2| ≤ |z1| + |z2|.

**Worked example.** (2 + 3i)/(1 − i) = (2 + 3i)(1 + i)/2 = (−1 + 5i)/2.

**Common errors.** Writing √(−a)·√(−b) = √(ab); it equals −√(ab). Taking arg in the wrong quadrant.

> **🧠 Mnemonic — Powers of i**
> **"i, −1, −i, 1"**
> i¹ = i; i² = −1; i³ = −i; i⁴ = 1 — then repeat
> *Why it sticks:* a four-step cycle like compass points; divide the power by 4 and use the remainder.

### 2.2 Linear Inequalities

**Definition.** A **linear inequality** relates two linear expressions with <, >, ≤, ≥.

**Key facts**
1. Adding/subtracting the same number keeps the sign; multiplying/dividing by a negative reverses it.
2. Solve in one variable: result as an interval on the number line.
3. In two variables, shade the half-plane; test with the origin. A system gives the feasible region (intersection).
4. |x| < a ⇔ −a < x < a; |x| > a ⇔ x < −a or x > a.

**Worked example.** −3x + 5 < 14 → −3x < 9 → x > −3, solution (−3, ∞).

**Common errors.** Not reversing the sign when dividing by a negative; shading the wrong side.

### 2.3 Permutations and Combinations

**Definition.** A **permutation** is an arrangement; a **combination** is a selection.

**Key facts**
1. Fundamental principle: multiplication (tasks together), addition (alternative tasks).
2. n! = n(n−1)...1; 0! = 1.
3. ⁿPᵣ = n!/(n−r)!; ⁿCᵣ = n!/[r!(n−r)!]; ⁿPᵣ = r! · ⁿCᵣ; ⁿCᵣ = ⁿCₙ₋ᵣ; ⁿCᵣ + ⁿCᵣ₋₁ = ⁿ⁺¹Cᵣ.
4. Permutations with repetition: n!/(p!q!r!). Circular: (n − 1)!.
5. Arrangements of letters; numbers formed from digits.

**Worked example.** Letters of "MATHEMATICS" (11 letters; M, A, T repeated twice): 11!/(2!2!2!) = 4,989,600.

**Common errors.** Using permutation when order does not matter.

> **🧠 Mnemonic — Permutation or combination**
> **"Order matters: P; Pick only: C"**
> P — Permutation: arrangement, order matters
> C — Combination: Choosing, committee, order does not matter
> *Why it sticks:* P for Position, C for Committee.

### 2.4 Binomial Theorem

**Definition.** For positive integer n: (a + b)ⁿ = Σ ⁿCᵣ aⁿ⁻ʳ bʳ (r = 0 to n).

**Key facts**
1. n + 1 terms; general term T(r+1) = ⁿCᵣ aⁿ⁻ʳ bʳ.
2. Middle term: n even — one, the (n/2 + 1)th; n odd — two, the ((n+1)/2)th and ((n+3)/2)th.
3. Sum of coefficients: 2ⁿ (put a = b = 1). Sum of odd = sum of even coefficients = 2ⁿ⁻¹.
4. Pascal's triangle gives coefficients.
5. Coefficient ratio: T(r+1)/T(r) = [(n − r + 1)/r](b/a).

**Worked example.** Coefficient of x³ in (1 + x)⁵ = ⁵C₃ = 10.

**Common errors.** Off-by-one: the (r + 1)th term contains ⁿCᵣ.

### 2.5 Sequences and Series

**Definition.** A **sequence** is a list in a definite order; a **series** is the sum of its terms.

**Key facts**
1. AP: aₙ = a + (n − 1)d; Sₙ = n/2 [2a + (n − 1)d] = n/2 (a + l). AM of a, b = (a + b)/2.
2. GP: aₙ = a rⁿ⁻¹; Sₙ = a(rⁿ − 1)/(r − 1) (r ≠ 1); S∞ = a/(1 − r), |r| < 1. GM of a, b = √(ab).
3. AM ≥ GM; AM·HM = GM² for two numbers.
4. Σn = n(n+1)/2; Σn² = n(n+1)(2n+1)/6; Σn³ = [n(n+1)/2]².

**Worked example.** Sum of the first 20 terms of 3, 7, 11, ...: a = 3, d = 4: S₂₀ = 10[6 + 76] = 820.

**Common errors.** Using S∞ when |r| ≥ 1.

> **🧠 Mnemonic — Means inequality**
> **"A Great Hero"**
> A — Arithmetic mean ≥
> G — Geometric mean ≥
> H — Harmonic mean
> *Why it sticks:* AGH in alphabetical order is also descending size.

---

## Unit 3 — Coordinate Geometry (15 marks)

### 3.1 Straight Lines

**Definition.** A **straight line** is the locus of a point with a constant slope.

**Key facts**
1. Slope m = tan θ = (y2 − y1)/(x2 − x1).
2. Forms: slope-intercept y = mx + c; point-slope y − y1 = m(x − x1); two-point; intercept x/a + y/b = 1; normal x cos α + y sin α = p.
3. General: Ax + By + C = 0, slope −A/B.
4. Parallel: m1 = m2; perpendicular: m1 m2 = −1. Angle: tan θ = |(m1 − m2)/(1 + m1 m2)|.
5. Distance of (x1, y1) from line: |Ax1 + By1 + C|/√(A² + B²). Between parallel lines: |C1 − C2|/√(A² + B²).
6. Distance formula; section formula (m x2 + n x1)/(m + n); midpoint; area of triangle ½|x1(y2 − y3) + x2(y3 − y1) + x3(y1 − y2)|.

**Worked example.** Distance of (3, 4) from 3x + 4y − 5 = 0: |9 + 16 − 5|/5 = 4.

**Common errors.** Forgetting absolute value; inserting the wrong sign in intercepts.

### 3.2 Conic Sections

**Definition.** Conics are curves from a plane section of a double cone: circle, parabola, ellipse, hyperbola.

**Key facts**
1. Circle: (x − h)² + (y − k)² = r²; general x² + y² + 2gx + 2fy + c = 0, centre (−g, −f), r = √(g² + f² − c).
2. Parabola y² = 4ax: focus (a, 0), directrix x = −a, latus rectum 4a, e = 1.
3. Ellipse x²/a² + y²/b² = 1 (a > b): e = √(1 − b²/a²), foci (±ae, 0), latus rectum 2b²/a, major axis 2a.
4. Hyperbola x²/a² − y²/b² = 1: e = √(1 + b²/a²), foci (±ae, 0), latus rectum 2b²/a.
5. Eccentricity: circle 0; ellipse <1; parabola 1; hyperbola >1.

**Worked example.** x²/25 + y²/16 = 1: a = 5, b = 4, e = 3/5, foci (±3, 0).

**Common errors.** Using b² = a² − c² for a hyperbola (there c² = a² + b²).

> **🧠 Mnemonic — Eccentricity of conics**
> **"Circle Zero, Ellipse Less, Parabola One, Hyperbola More"**
> Circle e = 0; Ellipse e < 1; Parabola e = 1; Hyperbola e > 1
> *Why it sticks:* the words rise with e: zero, less, one, more.

### 3.3 Introduction to Three-Dimensional Geometry

**Definition.** A point in space is located by three coordinates (x, y, z) relative to three mutually perpendicular axes.

**Key facts**
1. Eight octants. Distance: √((x2 − x1)² + (y2 − y1)² + (z2 − z1)²).
2. Section formula (internal): ((m x2 + n x1)/(m + n), ...). Midpoint; centroid of a triangle.
3. Coordinate planes: xy (z = 0), yz (x = 0), zx (y = 0).

**Worked example.** Distance between (1, 2, 3) and (4, 6, 15): √(9 + 16 + 144) = 13.

**Common errors.** Treating z = 0 as a point rather than the xy-plane.

---

## Unit 4 — Calculus (7 marks)

### 4.1 Limits

**Definition.** lim_{x→a} f(x) = L means f(x) approaches L as x approaches a.

**Key facts**
1. The limit exists if LHL = RHL.
2. Algebra of limits: sum, product, quotient (denominator ≠ 0).
3. Standard limits: lim (xⁿ − aⁿ)/(x − a) = n aⁿ⁻¹; lim sin x/x = 1; lim (1 − cos x)/x = 0; lim tan x/x = 1.
4. Indeterminate forms 0/0 are resolved by factorising, rationalising or standard limits.

**Worked example.** lim_{x→2} (x² − 4)/(x − 2) = lim (x + 2) = 4.

**Common errors.** Substituting before simplifying 0/0; using sin x/x = 1 when x is in degrees.

### 4.2 Derivatives

**Definition.** f′(x) = lim_{h→0} [f(x + h) − f(x)]/h (first principle).

**Key facts**
1. d/dx (xⁿ) = n xⁿ⁻¹; sin x → cos x; cos x → −sin x; tan x → sec²x; cot x → −cosec²x; sec x → sec x tan x; cosec x → −cosec x cot x; constant → 0.
2. Sum, product (uv)′ = u′v + uv′, quotient (u/v)′ = (u′v − uv′)/v².
3. Geometric meaning: slope of tangent.

**Worked example.** d/dx [x² sin x] = 2x sin x + x² cos x.

**Common errors.** Differentiating a product as the product of derivatives; sign error in cos x derivative.

> **🧠 Mnemonic — Product and quotient rules**
> **"First dSecond plus Second dFirst; Low d-High minus High d-Low over Low-squared"**
> (uv)′ = u v′ + v u′
> (u/v)′ = (v u′ − u v′)/v²
> *Why it sticks:* the "low d-high" chant fixes the order of the minus.

---

## Unit 5 — Statistics and Probability (12 marks)

### 5.1 Statistics

**Definition.** **Measures of dispersion** show how spread out the data are.

**Key facts**
1. Range = max − min. Mean deviation about a: (1/n) Σ|xᵢ − a|.
2. Variance σ² = (1/n) Σ (xᵢ − x̄)² = (Σxᵢ²/n) − x̄². Standard deviation σ = √variance.
3. Grouped: σ² = (1/N) Σ fᵢ (xᵢ − x̄)²; shortcut with assumed mean.
4. Coefficient of variation CV = (σ/x̄) × 100; lower CV = more consistent.
5. For a continuous distribution, use class marks.

**Worked example.** Data 2, 4, 6, 8: mean 5, σ² = (9 + 1 + 1 + 9)/4 = 5, σ = √5.

**Common errors.** Dividing by n − 1 (sample variance is not in the Class 11 syllabus); forgetting to square.

### 5.2 Probability

**Definition.** **Probability** P(E) = favourable outcomes / total outcomes for equally likely outcomes.

**Key facts**
1. 0 ≤ P(E) ≤ 1; P(S) = 1; P(∅) = 0; P(E′) = 1 − P(E).
2. Addition rule: P(A ∪ B) = P(A) + P(B) − P(A ∩ B). Mutually exclusive: P(A ∩ B) = 0.
3. Sample space for a coin (2), die (6), two dice (36), cards (52).
4. Axiomatic approach: P(E) ≥ 0; P(S) = 1; additivity for exclusive events.
5. "A or B" = A ∪ B; "A and B" = A ∩ B; "not A" = A′.

**Worked example.** P(sum 8 on two dice) = 5/36; P(king or heart) = 4/52 + 13/52 − 1/52 = 16/52 = 4/13.

**Common errors.** Adding probabilities of non-exclusive events without subtracting the overlap.

> **🧠 Mnemonic — Mean, variance and CV formulas**
> **"Mean of squares minus Square of mean"**
> σ² = mean of the squares − (mean)²
> *Why it sticks:* the phrase itself is the formula.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Number sets in order of inclusion | "Never Waste Zero Quality Real" | N — Natural; W — Whole; Z — Integers; Q — Rational; R — Real |
| 2 | Signs of trigonometric functions by quadrant (ASTC) | "All Students Take Chocolate" | A — All positive (Q1); S — Sine (and cosec) positive (Q2); T — Tangent (and cot) positive (Q3); C — Cosine (and sec) positive (Q4) |
| 3 | Trig ratios | "SOH-CAH-TOA" | SOH — Sin = Opposite/Hypotenuse; CAH — Cos = Adjacent/Hypotenuse; TOA — Tan = Opposite/Adjacent |
| 4 | Powers of i | "i, −1, −i, 1" | i¹ = i; i² = −1; i³ = −i; i⁴ = 1 — then repeat |
| 5 | Permutation or combination | "Order matters: P; Pick only: C" | P — Permutation: arrangement, order matters; C — Combination: Choosing, committee, order does not matter |
| 6 | Means inequality | "A Great Hero" | A — Arithmetic mean ≥; G — Geometric mean ≥; H — Harmonic mean |
| 7 | Eccentricity of conics | "Circle Zero, Ellipse Less, Parabola One, Hyperbola More" | Circle e = 0; Ellipse e < 1; Parabola e = 1; Hyperbola e > 1 |
| 8 | Product and quotient rules | "First dSecond plus Second dFirst; Low d-High minus High d-Low over Low-squared" | (uv)′ = u v′ + v u′; (u/v)′ = (v u′ − u v′)/v² |
| 9 | Mean, variance and CV formulas | "Mean of squares minus Square of mean" | σ² = mean of the squares − (mean)² |

---

## Sources
- NCERT Mathematics, Class 11 (NCERT).
- UPMSP Class 11 Mathematics unit-wise weightage, session 2025-26 (via Careers360) as recorded in `../UP_Class-11_Science-PCM.md`.
