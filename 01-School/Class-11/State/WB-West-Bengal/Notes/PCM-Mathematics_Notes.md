---
notes_for: school|WB|Class-11|Science-PCM
board: WBCHSE
level: Class 11 (Senior Secondary)
subject: Mathematics
textbook: WBCHSE Class 11 Mathematics (Semesters I and II); standard Class 11 mathematics content
session: 2026-27
mnemonic_count: 9
last_written: 2026-10-14
---

# WBCHSE Class 11 — Mathematics (PCM): Complete Study Notes
*Based on the syllabus in `../WB_Class-11_Science-PCM.md` §3.3 · Semester I = Units 1-3, Semester II = Units 4-6 (the syllabus numbers each semester I-III; here Semester II is continued as 4-6)*

## How to use these notes
The syllabus names six units (three per semester, "Algebra" appearing twice). Each is a `##` section; because the syllabus gives no sub-topics, each unit is split into `###` sections covering the conventional Class 11 chapters its title contains. Mnemonics (🧠) are collected at the end.

> ⚠️ Unverified — the allocation of chapters to Semester I Algebra versus Semester II Algebra, and WBCHSE's own sub-topic list, were not retrieved. The split used here (Sem I Algebra: trigonometry, complex numbers, quadratics, inequalities; Sem II Algebra: permutations, binomial theorem, sequences and series) is a plausible reading, not an asserted one. Confirm against the WBCHSE Mathematics PDF.

---

## Unit 1 — Sets and Functions (Semester I, Unit I)

### 1.1 Sets and their operations

**Definition.** A **set** is a well-defined collection of objects. A is a **subset** of B (A ⊆ B) if every element of A is in B.

**Key facts**
1. Types: empty ∅, finite, infinite, singleton, universal U, power set P(A) with 2ⁿ elements.
2. Union A ∪ B, intersection A ∩ B, difference A − B, complement A′.
3. De Morgan: (A ∪ B)′ = A′ ∩ B′; (A ∩ B)′ = A′ ∪ B′.
4. n(A ∪ B) = n(A) + n(B) − n(A ∩ B).

**Worked example.** In a class of 40, 25 play cricket, 20 play football, 8 play both: n(either) = 25 + 20 − 8 = 37; neither = 3.

**Common errors.** Confusing ∈ (element) with ⊂ (subset); forgetting ∅ and A itself as subsets.

> **🧠 Mnemonic — De Morgan's laws**
> **"Break the bar, change the sign"**
> (A ∪ B)′ — break the bar → A′ ∩ B′
> (A ∩ B)′ — break the bar → A′ ∪ B′
> *Why it sticks:* splitting the complement flips ∪ to ∩ and ∩ to ∪.

### 1.2 Relations

**Definition.** A **relation** R from A to B is a subset of A × B. A × B = {(a, b): a ∈ A, b ∈ B}.

**Key facts**
1. n(A × B) = n(A) · n(B); number of relations = 2^(n(A)n(B)).
2. Domain = set of first elements; range = second elements; codomain = B.
3. Equivalence relation: reflexive, symmetric, transitive.

**Worked example.** R = {(x, y): y = x + 2, x ∈ {1, 2, 3}} = {(1, 3), (2, 4), (3, 5)}; domain {1, 2, 3}, range {3, 4, 5}.

**Common errors.** Treating (a, b) and (b, a) as the same ordered pair.

> **🧠 Mnemonic — equivalence relation**
> **"RST"**
> R — Reflexive (aRa)
> S — Symmetric (aRb ⇒ bRa)
> T — Transitive (aRb, bRc ⇒ aRc)
> *Why it sticks:* the letters R, S, T are consecutive in the alphabet.

### 1.3 Functions

**Definition.** A **function** f: A → B assigns each element of A exactly one element of B.

**Key facts**
1. Types: one-one, onto, constant, identity, modulus |x|, signum, greatest integer [x], polynomial, rational.
2. Domain/range of: √x, 1/x, |x|, [x], eˣ, log x.
3. Algebra of functions: (f ± g)(x), (fg)(x), (f/g)(x), f∘g.
4. Number of functions from A to B = n(B)^n(A).

**Worked example.** f(x) = √(x − 2): domain [2, ∞), range [0, ∞).

**Common errors.** Writing a function with one input mapped to two outputs; ignoring division by zero in the domain.

### 1.4 Trigonometric functions

**Definition.** For an angle θ in standard position, sin θ = y/r, cos θ = x/r, tan θ = y/x. π radians = 180°; arc length s = rθ.

**Key facts**
1. sin²θ + cos²θ = 1; 1 + tan²θ = sec²θ; 1 + cot²θ = cosec²θ.
2. sin(A ± B) = sinA cosB ± cosA sinB; cos(A ± B) = cosA cosB ∓ sinA sinB; tan(A ± B) = (tanA ± tanB)/(1 ∓ tanA tanB).
3. sin 2A = 2 sinA cosA; cos 2A = cos²A − sin²A = 1 − 2sin²A = 2cos²A − 1.
4. Sum-to-product: sinC + sinD = 2 sin((C+D)/2) cos((C−D)/2).
5. General solutions: sin x = sin α → x = nπ + (−1)ⁿα; cos x = cos α → x = 2nπ ± α; tan x = tan α → x = nπ + α.

**Worked example.** sin 75° = sin(45° + 30°) = (√2/2)(√3/2) + (√2/2)(1/2) = (√6 + √2)/4.

**Common errors.** Forgetting quadrant signs; mixing degrees and radians in a calculator.

> **🧠 Mnemonic — signs of trigonometric ratios by quadrant**
> **"All Students Take Chemistry"**
> A — All positive (I)
> S — Sin (and cosec) positive (II)
> T — Tan (and cot) positive (III)
> C — Cos (and sec) positive (IV)
> *Why it sticks:* A-S-T-C reads the quadrants anticlockwise from I to IV.

> **🧠 Mnemonic — basic ratios**
> **"SOH-CAH-TOA"**
> SOH — Sin = Opposite / Hypotenuse
> CAH — Cos = Adjacent / Hypotenuse
> TOA — Tan = Opposite / Adjacent
> *Why it sticks:* standard acronym for the right-triangle ratios.

---

## Unit 2 — Algebra (Semester I, Unit II)

### 2.1 Principle of mathematical induction

**Definition.** **Induction** proves P(n) for all n ∈ ℕ: (i) P(1) true; (ii) P(k) true ⇒ P(k + 1) true.

**Key facts**
1. Both base case and inductive step are required.
2. Typical uses: sums, divisibility, inequalities.

**Worked example.** 1 + 2 + … + n = n(n+1)/2. P(1): 1 = 1. Assume P(k); then 1 + … + k + (k+1) = k(k+1)/2 + (k+1) = (k+1)(k+2)/2 = P(k+1). ∎

**Common errors.** Omitting the base case; assuming P(k+1) in the proof.

### 2.2 Complex numbers

**Definition.** A **complex number** z = a + ib, i² = −1. Modulus |z| = √(a² + b²); conjugate z̄ = a − ib.

**Key facts**
1. i⁴ = 1; iⁿ cycles with period 4.
2. z·z̄ = |z|²; 1/z = z̄/|z|².
3. Polar form z = r(cosθ + i sinθ), θ = arg z, principal value −π < θ ≤ π.
4. |z₁z₂| = |z₁||z₂|; arg(z₁z₂) = arg z₁ + arg z₂.
5. Cube roots of unity: 1, ω, ω²; 1 + ω + ω² = 0, ω³ = 1.

**Worked example.** (2 + 3i)/(1 − i) = (2 + 3i)(1 + i)/2 = (2 + 2i + 3i − 3)/2 = (−1 + 5i)/2.

**Common errors.** Taking arg from tan⁻¹(b/a) without checking the quadrant.

### 2.3 Quadratic equations

**Definition.** A **quadratic** ax² + bx + c = 0 (a ≠ 0) has roots x = (−b ± √(b² − 4ac))/2a.

**Key facts**
1. Discriminant D = b² − 4ac: D > 0 two distinct real roots; D = 0 equal roots; D < 0 complex conjugate roots.
2. Sum of roots = −b/a; product = c/a.
3. Equation with roots α, β: x² − (α + β)x + αβ = 0.

**Worked example.** x² − 5x + 6 = 0: D = 1, roots 3 and 2; sum 5, product 6.

**Common errors.** Losing the sign in −b/a; forgetting that complex roots of real quadratics appear in pairs.

### 2.4 Linear inequalities

**Definition.** A **linear inequality** compares linear expressions: ax + b < 0 (or ≤, >, ≥).

**Key facts**
1. Multiplying or dividing by a negative number reverses the inequality.
2. Solution set shown on number line or as interval; two-variable inequality gives a half-plane.
3. A system of inequalities: shade the common region.

**Worked example.** −3x + 4 ≤ 10 → −3x ≤ 6 → x ≥ −2, i.e. [−2, ∞).

**Common errors.** Not reversing the sign after division by a negative number.

---

## Unit 3 — Calculus (Semester I, Unit III)

### 3.1 Limits

**Definition.** lim x→a f(x) = L if f(x) gets arbitrarily close to L as x approaches a (from both sides).

**Key facts**
1. Algebra of limits: sum, product, quotient (denominator limit ≠ 0).
2. lim x→0 (sin x)/x = 1; lim x→0 (eˣ − 1)/x = 1; lim x→0 (aˣ − 1)/x = ln a; lim x→a (xⁿ − aⁿ)/(x − a) = naⁿ⁻¹.
3. lim x→0 (1 − cos x)/x² = ½; lim x→0 tan x / x = 1.
4. Left and right limits must match.

**Worked example.** lim x→2 (x² − 4)/(x − 2) = lim (x + 2) = 4.

**Common errors.** Substituting into 0/0 form without factoring; using the sin x/x = 1 limit when x is not in radians.

### 3.2 Derivatives

**Definition.** f′(x) = lim h→0 [f(x + h) − f(x)]/h.

**Key facts**
1. Power: d(xⁿ)/dx = nxⁿ⁻¹; sin x → cos x; cos x → −sin x; tan x → sec²x; eˣ → eˣ; ln x → 1/x.
2. Product: (uv)′ = u′v + uv′; quotient: (u/v)′ = (u′v − uv′)/v²; chain rule: dy/dx = (dy/du)(du/dx).
3. Differentiability implies continuity, but not the converse (|x| at 0).
4. Geometrical meaning: slope of the tangent.

**Worked example.** y = x² sin x: y′ = 2x sin x + x² cos x.

**Common errors.** Applying the product rule as (uv)′ = u′v′; forgetting the chain rule factor.

> **🧠 Mnemonic — quotient rule**
> **"Low d-High minus High d-Low, over Low squared"**
> (u/v)′ = (v·u′ − u·v′) / v²  (u = high, v = low)
> *Why it sticks:* a chant that fixes the order of the minus sign.

---

## Unit 4 — Algebra (Semester II, Unit I)

### 4.1 Permutations and combinations

**Definition.** A **permutation** is an ordered arrangement; a **combination** is an unordered selection. ⁿPᵣ = n!/(n − r)!; ⁿCᵣ = n!/(r!(n − r)!).

**Key facts**
1. Fundamental principle of counting: multiplication (and) and addition (or).
2. ⁿCᵣ = ⁿCₙ₋ᵣ; ⁿCᵣ + ⁿCᵣ₋₁ = ⁿ⁺¹Cᵣ; ⁿPᵣ = r!·ⁿCᵣ.
3. Circular arrangements: (n − 1)!; with n objects with repeats p, q, r: n!/(p! q! r!).
4. 0! = 1.

**Worked example.** Arrangements of the letters of MATHEMATICS: 11!/(2! 2! 2!) = 4,989,600.

**Common errors.** Using permutation when order does not matter; forgetting to divide for repeated letters.

> **🧠 Mnemonic — when to use P vs C**
> **"Position = Permutation, Collection = Combination"**
> Permutation — order matters (positions)
> Combination — order does not (collection/team)
> *Why it sticks:* the first letter of the key word matches the topic.

### 4.2 Binomial theorem

**Definition.** (a + b)ⁿ = Σ ⁿCᵣ aⁿ⁻ʳ bʳ, r = 0 to n (n a positive integer).

**Key facts**
1. General term T_{r+1} = ⁿCᵣ aⁿ⁻ʳ bʳ; n + 1 terms.
2. Middle term: n even → T_{n/2+1}; n odd → two middle terms T_{(n+1)/2}, T_{(n+3)/2}.
3. Sum of coefficients: put a = b = 1 → 2ⁿ. Σ ⁿCᵣ(−1)ʳ = 0.
4. Pascal's triangle gives the coefficients.

**Worked example.** (x + 2)⁴ = x⁴ + 8x³ + 24x² + 32x + 16.

**Common errors.** Using r instead of r + 1 for the term number; sign errors in (a − b)ⁿ.

### 4.3 Sequences and series

**Definition.** An **arithmetic progression (AP)** has constant difference d; a **geometric progression (GP)** has constant ratio r.

**Key facts**
1. AP: aₙ = a + (n − 1)d; Sₙ = n/2 [2a + (n − 1)d].
2. GP: aₙ = arⁿ⁻¹; Sₙ = a(rⁿ − 1)/(r − 1); S_∞ = a/(1 − r) for |r| < 1.
3. Means: AM = (a + b)/2, GM = √(ab), HM = 2ab/(a + b); AM ≥ GM ≥ HM; GM² = AM × HM.
4. Σn = n(n+1)/2; Σn² = n(n+1)(2n+1)/6; Σn³ = [n(n+1)/2]².

**Worked example.** AP 3, 7, 11, …: S₁₀ = 5[6 + 36] = 210.

**Common errors.** Applying the infinite sum for |r| ≥ 1; confusing the number of terms with the last term.

> **🧠 Mnemonic — AM, GM, HM order**
> **"AGH — Always Greater, Higher to lower"**
> AM ≥ GM ≥ HM
> *Why it sticks:* alphabetical order A, G, H gives descending size.

---

## Unit 5 — Coordinate Geometry (2D) (Semester II, Unit II)

### 5.1 Straight lines

**Definition.** A **straight line** is the locus of a point satisfying a linear equation in x and y.

**Key facts**
1. Slope m = tan θ = (y₂ − y₁)/(x₂ − x₁).
2. Forms: point-slope y − y₁ = m(x − x₁); slope-intercept y = mx + c; two-point; intercept x/a + y/b = 1; normal x cosα + y sinα = p.
3. Parallel: m₁ = m₂; perpendicular: m₁m₂ = −1.
4. Angle between lines: tanθ = |(m₁ − m₂)/(1 + m₁m₂)|.
5. Distance of (x₁, y₁) from ax + by + c = 0: |ax₁ + by₁ + c|/√(a² + b²).
6. Distance between parallel lines: |c₁ − c₂|/√(a² + b²).

**Worked example.** Distance of (1, 2) from 3x + 4y − 5 = 0: |3 + 8 − 5|/5 = 6/5.

**Common errors.** Using the perpendicular condition for the product of slopes as +1; not normalising to the same coefficients for parallel-line distance.

### 5.2 Conic sections: circle

**Definition.** A **circle** is the locus of points at a fixed distance r from a centre (h, k): (x − h)² + (y − k)² = r².

**Key facts**
1. General form x² + y² + 2gx + 2fy + c = 0; centre (−g, −f); radius √(g² + f² − c).
2. Tangent length from (x₁, y₁): √(x₁² + y₁² + 2gx₁ + 2fy₁ + c).
3. Centre-radius form for diameter ends: (x − x₁)(x − x₂) + (y − y₁)(y − y₂) = 0.

**Worked example.** x² + y² − 6x + 4y − 12 = 0: centre (3, −2), r = √(9 + 4 + 12) = 5.

**Common errors.** Forgetting the signs of g and f for the centre.

### 5.3 Conic sections: parabola, ellipse, hyperbola

**Definition.** A **conic** is the locus of a point whose distance from a focus bears a constant ratio e (eccentricity) to its distance from a directrix.

**Key facts**
1. Parabola y² = 4ax: focus (a, 0), directrix x = −a, e = 1, latus rectum 4a.
2. Ellipse x²/a² + y²/b² = 1 (a > b): e = √(1 − b²/a²) < 1, foci (±ae, 0), latus rectum 2b²/a.
3. Hyperbola x²/a² − y²/b² = 1: e = √(1 + b²/a²) > 1, foci (±ae, 0), latus rectum 2b²/a.
4. Ellipse sum of focal distances = 2a; hyperbola difference = 2a.

**Worked example.** Ellipse x²/25 + y²/9 = 1: e = √(1 − 9/25) = 4/5; foci (±4, 0).

**Common errors.** Swapping a and b when the major axis is vertical; using the ellipse e formula for a hyperbola.

> **🧠 Mnemonic — eccentricity of conics**
> **"Circle Zero, Ellipse Less, Parabola One, Hyperbola More"**
> Circle — e = 0
> Ellipse — 0 < e < 1
> Parabola — e = 1
> Hyperbola — e > 1
> *Why it sticks:* the eccentricity climbs from 0 upward in that order.

### 5.4 Introduction to three-dimensional geometry

**Definition.** A point in space has coordinates (x, y, z) relative to three mutually perpendicular axes.

**Key facts**
1. Distance formula: √((x₂ − x₁)² + (y₂ − y₁)² + (z₂ − z₁)²).
2. Section formula (internal, ratio m : n): ((mx₂ + nx₁)/(m + n), …).
3. Centroid of a triangle: average of the three vertex coordinates.
4. Eight octants; coordinate planes xy, yz, zx.

**Worked example.** Distance of (1, 2, 3) from the origin: √14.

**Common errors.** Dropping the z-term; swapping m and n in the section formula.

> ⚠️ Unverified — whether three-dimensional geometry is part of the WBCHSE Class 11 Coordinate Geometry unit was not established; the syllabus text names only "Coordinate Geometry (2D)". The 3D section is included because the syllabus's own orientation paragraph lists three-dimensional geometry.

---

## Unit 6 — Statistics and Probability (Semester II, Unit III)

### 6.1 Measures of dispersion

**Definition.** **Dispersion** measures the spread of data about a central value.

**Key facts**
1. Range = max − min. Mean deviation about a: (1/n)Σ|xᵢ − a|.
2. Variance σ² = (1/n)Σ(xᵢ − x̄)² = (Σxᵢ²/n) − x̄²; standard deviation σ = √variance.
3. Coefficient of variation CV = (σ/x̄) × 100 % (lower → more consistent).
4. Adding a constant leaves σ unchanged; multiplying by k multiplies σ by |k|.

**Worked example.** Data 2, 4, 6, 8: x̄ = 5; deviations² 9, 1, 1, 9 → variance 5, σ ≈ 2.24.

**Common errors.** Dividing by n − 1 (sample) when the board uses n; comparing consistency by σ alone instead of CV.

### 6.2 Probability

**Definition.** **Probability** P(E) = favourable outcomes / total outcomes (equally likely), 0 ≤ P(E) ≤ 1.

**Key facts**
1. Sample space, event, mutually exclusive, exhaustive events.
2. P(A ∪ B) = P(A) + P(B) − P(A ∩ B); P(A′) = 1 − P(A).
3. Axiomatic approach: P(S) = 1, P(E) ≥ 0, additivity for mutually exclusive events.
4. Odds in favour = P/(1 − P).

**Worked example.** Two dice sum to 7: 6/36 = 1/6.

**Common errors.** Treating "mutually exclusive" as "independent" (they are different).

> **🧠 Mnemonic — probability rules**
> **"Or means Add, And means Multiply"**
> A or B — add (subtract the overlap)
> A and B (independent) — multiply
> *Why it sticks:* a one-line reminder of when to add or multiply.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | De Morgan's laws | Break the bar, change the sign | (A ∪ B)′ — break the bar → A′ ∩ B′; (A ∩ B)′ — break the bar → A′ ∪ B′ |
| 2 | equivalence relation | RST | R — Reflexive (aRa); S — Symmetric (aRb ⇒ bRa); T — Transitive (aRb, bRc ⇒ aRc) |
| 3 | signs of trigonometric ratios by quadrant | All Students Take Chemistry | A — All positive (I); S — Sin (and cosec) positive (II); T — Tan (and cot) positive (III); C — Cos (and sec) positive (IV) |
| 4 | basic ratios | SOH-CAH-TOA | SOH — Sin = Opposite / Hypotenuse; CAH — Cos = Adjacent / Hypotenuse; TOA — Tan = Opposite / Adjacent |
| 5 | quotient rule | Low d-High minus High d-Low, over Low squared | (u/v)′ = (v·u′ − u·v′) / v²  (u = high, v = low) |
| 6 | when to use P vs C | Position = Permutation, Collection = Combination | Permutation — order matters (positions); Combination — order does not (collection/team) |
| 7 | AM, GM, HM order | AGH — Always Greater, Higher to lower | AM ≥ GM ≥ HM |
| 8 | eccentricity of conics | Circle Zero, Ellipse Less, Parabola One, Hyperbola More | Circle — e = 0; Ellipse — 0 < e < 1; Parabola — e = 1; Hyperbola — e > 1 |
| 9 | probability rules | Or means Add, And means Multiply | A or B — add (subtract the overlap); A and B (independent) — multiply |

---

## Sources
- Parent syllabus: `01-School/Class-11/State/WB-West-Bengal/WB_Class-11_Science-PCM.md` (§3.3 Mathematics).
- WBCHSE Class 11 Mathematics semester-wise syllabus (wbchse.wb.gov.in) — not opened.
- NCERT Mathematics, Class 11 — reference for content and formulas.
