---
notes_for: school|NIOS|Class-11|Science-PCM
board: NIOS
level: Class 11 (Senior Secondary)
subject: Mathematics (311)
textbook: NIOS Senior Secondary Mathematics (311), Book 1 and Book 2
session: 2026-27
mnemonic_count: 40
last_written: 2026-10-09
---

# NIOS Class 11 — Mathematics (311): Complete Study Notes
*Based on the syllabus in `../NIOS_Class-11_Science-PCM.md` (section 3.1) · Course: NIOS Mathematics (311), 38 lessons*

## How to use these notes
Each `##` heading is a "Thematic block" from the syllabus table; each `###` is one of the 38 lessons, numbered by lesson number. Every lesson runs Definition, Key facts, Rules/formulas, Worked example, Common errors, Mnemonic (where a list or sequence exists). Mnemonic blocks start with the brain symbol and are collected in the Master List at the end.

> ⚠️ Unverified — The NIOS lesson titles come from the syllabus table; the detailed sub-content of each lesson was not available, so the content follows standard senior-secondary mathematics (NCERT-aligned) for each title. Check formulas against the NIOS books before the exam. A first-year learner conventionally works Lessons 1–19; NIOS does not mandate the split.

---

## Sets, Relations & Functions

### 1. Sets

**Definition.** A **set** is a well-defined collection of distinct objects, called **elements** or members. "Well-defined" means we can decide for any object whether it belongs. Notation: `a ∈ A` (belongs), `a ∉ A` (does not).

**Key facts**
1. Representation: roster form `A = {1, 2, 3}`; set-builder form `A = {x : x is a natural number, x < 4}`.
2. Empty set `∅` has no element; a singleton has one; a finite set has a countable number of elements; an infinite set does not.
3. `A ⊆ B` (subset) if every element of A is in B; `A ⊂ B` proper subset if also A ≠ B. Equal sets: A ⊆ B and B ⊆ A.
4. A set with n elements has `2^n` subsets and `2^n − 1` proper subsets.
5. Standard sets: N (natural), W (whole), Z (integers), Q (rationals), R (reals). Intervals: `[a, b]` closed, `(a, b)` open.
6. Power set P(A) = set of all subsets of A; n(P(A)) = 2^n.
7. Universal set U contains all sets under discussion; complement `A′ = U − A`.

**Rules / formulas**
- Union `A ∪ B` = elements in A or B (or both). Intersection `A ∩ B` = elements in both. Difference `A − B` = in A, not in B. Disjoint if `A ∩ B = ∅`.
- `n(A ∪ B) = n(A) + n(B) − n(A ∩ B)`.
- For three sets: `n(A∪B∪C) = n(A)+n(B)+n(C) − n(A∩B) − n(B∩C) − n(A∩C) + n(A∩B∩C)`.
- De Morgan: `(A ∪ B)′ = A′ ∩ B′`; `(A ∩ B)′ = A′ ∪ B′`.
- Distributive: `A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C)`; `A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C)`.

**Worked example.** In a class of 60, 35 like tea, 30 like coffee, 12 like both. How many like at least one, and how many neither?
- n(T ∪ C) = 35 + 30 − 12 = 53.
- Neither = 60 − 53 = 7.

**Worked example 2.** If A = {1, 2, 3, 4}, B = {3, 4, 5}: A ∪ B = {1,2,3,4,5}; A ∩ B = {3,4}; A − B = {1,2}; B − A = {5}. Number of subsets of A = 2^4 = 16.

**Common errors**
- Writing `{∅}` as the empty set (it has one element, ∅).
- Counting a repeated element twice in roster form.
- Confusing `∈` (element of) with `⊆` (subset of): 2 ∈ {1,2} but {2} ⊆ {1,2}.
- Forgetting to subtract the intersection in n(A ∪ B).

> **🧠 Mnemonic — union vs intersection symbols**
> **"U for Union, ∩ is the Cap on a head (inter-section = common)"**
> ∪ — looks like the letter U = Union (all together)
> ∩ — like an arch where two things meet = Intersection (only common)
> *Why it sticks:* U holds everything in its cup; the arch shelters only what is under both.

### 2. Relations and Functions-I

**Definition.** The **Cartesian product** `A × B` is the set of all ordered pairs `(a, b)` with a ∈ A, b ∈ B. A **relation** R from A to B is any subset of A × B. A **function** f: A → B is a relation in which every element of A has exactly one image in B.

**Key facts**
1. `n(A × B) = n(A) · n(B)`; ordered pairs: (a, b) ≠ (b, a) unless a = b.
2. Number of relations from A to B = `2^(n(A)·n(B))`.
3. For R from A to B: **domain** = set of first components; **codomain** = B; **range** = set of actual second components used.
4. Types of function: one-one (injective), onto (surjective), bijective (both), constant, identity f(x) = x, modulus f(x) = |x|, greatest integer f(x) = [x].
5. Real-valued function: domain and range are subsets of R.
6. Domain restrictions: denominator ≠ 0; expression under an even root ≥ 0; log argument > 0.

**Rules / formulas**
- Algebra of functions: `(f ± g)(x) = f(x) ± g(x)`, `(fg)(x) = f(x)g(x)`, `(f/g)(x) = f(x)/g(x)` where g(x) ≠ 0.
- Vertical-line test: a graph is a function if no vertical line cuts it more than once.

**Worked example.** Find the domain and range of f(x) = √(x − 2).
- Need x − 2 ≥ 0 so x ≥ 2: domain = [2, ∞).
- √ gives non-negative values, and every value ≥ 0 is reached: range = [0, ∞).

**Worked example 2.** A = {1, 2}, B = {a, b, c}. n(A × B) = 2 × 3 = 6. Number of relations = 2^6 = 64.

**Common errors**
- Calling every relation a function (a function needs exactly one image for every domain element).
- Mixing up range with codomain.
- Ignoring the denominator in the domain of 1/(x − 3): x ≠ 3.

> **🧠 Mnemonic — domain, codomain, range**
> **"DCR: Dates, Choices, Results"**
> D — Domain: inputs (the Dates you may pick)
> C — Codomain: the whole set of allowed outputs (all Choices)
> R — Range: outputs actually Reached (Results)
> *Why it sticks:* Range is always inside Codomain, as Results lie within Choices.

---

## Trigonometry

### 3. Trigonometric Functions-I

**Definition.** An **angle** is the measure of rotation of a ray about its end point; positive if anticlockwise, negative if clockwise. In a right triangle, with respect to angle θ, the six trigonometric ratios are sin, cos, tan, cosec, sec, cot.

**Key facts**
1. Degree: 1 right angle = 90°; 1° = 60′; 1′ = 60″.
2. **Radian:** angle subtended at the centre of a circle by an arc equal in length to the radius. π radians = 180°.
3. Conversion: `radians = degrees × π/180`; `degrees = radians × 180/π`. 1 radian ≈ 57°17′45″.
4. Arc length `l = rθ` (θ in radians).
5. Reciprocals: cosec = 1/sin, sec = 1/cos, cot = 1/tan; tan = sin/cos.
6. Identities: `sin²θ + cos²θ = 1`; `1 + tan²θ = sec²θ`; `1 + cot²θ = cosec²θ`.
7. Standard values:

| θ | 0° | 30° | 45° | 60° | 90° |
|---|---|---|---|---|---|
| sin | 0 | 1/2 | 1/√2 | √3/2 | 1 |
| cos | 1 | √3/2 | 1/√2 | 1/2 | 0 |
| tan | 0 | 1/√3 | 1 | √3 | not defined |

8. Signs by quadrant: I all positive; II only sin (and cosec); III only tan (and cot); IV only cos (and sec).
9. Ranges: sin, cos ∈ [−1, 1]; periods: sin, cos, cosec, sec = 2π; tan, cot = π.

**Rules / formulas**
- Right triangle ratios: sin θ = opposite/hypotenuse, cos θ = adjacent/hypotenuse, tan θ = opposite/adjacent.
- Allied angles: `sin(−θ) = −sin θ`, `cos(−θ) = cos θ`; `sin(π − θ) = sin θ`; `cos(π − θ) = −cos θ`; `sin(90° − θ) = cos θ`; `sin(π + θ) = −sin θ`.

**Worked example.** Convert 135° to radians and find the arc length for r = 14 cm.
- 135 × π/180 = 3π/4 rad.
- l = rθ = 14 × 3π/4 = 21π/2 ≈ 21 × 3.1416/2 = 32.99 cm.

**Worked example 2.** If sin θ = 3/5 and θ is in quadrant II, find cos θ and tan θ.
- cos²θ = 1 − 9/25 = 16/25, so |cos θ| = 4/5; in quadrant II cos is negative: cos θ = −4/5.
- tan θ = sin/cos = (3/5)/(−4/5) = −3/4.

**Common errors**
- Using θ in degrees in l = rθ.
- Dropping the sign from the quadrant after taking a square root.
- Writing sin²θ as sin(θ²).
- tan 90° "= infinity": it is undefined.

> **🧠 Mnemonic — signs in the four quadrants (ASTC)**
> **ASTC — "All Silver Tea Cups"**
> A — All positive (quadrant I)
> S — Sin (and cosec) positive (quadrant II)
> T — Tan (and cot) positive (quadrant III)
> C — Cos (and sec) positive (quadrant IV)
> *Why it sticks:* read anticlockwise starting at the top right; you pass the quadrants in order.

> **🧠 Mnemonic — right-triangle ratios (SOH-CAH-TOA)**
> **SOH-CAH-TOA**
> SOH — Sin = Opposite / Hypotenuse
> CAH — Cos = Adjacent / Hypotenuse
> TOA — Tan = Opposite / Adjacent
> *Why it sticks:* it sounds like a chant and the three words give all three ratios.

> **🧠 Mnemonic — sin values at 0°, 30°, 45°, 60°, 90°**
> **√0, √1, √2, √3, √4, each over 2**
> sin 0° = √0/2 = 0; sin 30° = √1/2 = 1/2; sin 45° = √2/2; sin 60° = √3/2; sin 90° = √4/2 = 1
> (cos uses the same list in reverse order)
> *Why it sticks:* a counting pattern 0-1-2-3-4 inside the root.

### 4. Trigonometric Functions-II

**Definition.** This lesson deals with trigonometric ratios of sums, differences, multiple and sub-multiple angles and the conversion between sums and products.

**Key facts / formulas**
1. `sin(A ± B) = sin A cos B ± cos A sin B`.
2. `cos(A ± B) = cos A cos B ∓ sin A sin B` (sign flips).
3. `tan(A ± B) = (tan A ± tan B) / (1 ∓ tan A tan B)`.
4. Double angle: `sin 2A = 2 sin A cos A = 2tan A/(1 + tan²A)`; `cos 2A = cos²A − sin²A = 2cos²A − 1 = 1 − 2sin²A`; `tan 2A = 2tan A/(1 − tan²A)`.
5. Triple angle: `sin 3A = 3 sin A − 4 sin³A`; `cos 3A = 4cos³A − 3 cos A`.
6. Product to sum: `2 sin A cos B = sin(A+B) + sin(A−B)`; `2 cos A cos B = cos(A+B) + cos(A−B)`; `2 sin A sin B = cos(A−B) − cos(A+B)`.
7. Sum to product: `sin C + sin D = 2 sin((C+D)/2) cos((C−D)/2)`; `sin C − sin D = 2 cos((C+D)/2) sin((C−D)/2)`; `cos C + cos D = 2 cos((C+D)/2) cos((C−D)/2)`; `cos C − cos D = −2 sin((C+D)/2) sin((C−D)/2)`.
8. Half angle: `sin²(A/2) = (1 − cos A)/2`; `cos²(A/2) = (1 + cos A)/2`.
9. General solutions: `sin θ = 0 ⇒ θ = nπ`; `cos θ = 0 ⇒ θ = (2n+1)π/2`; `tan θ = 0 ⇒ θ = nπ`; `sin θ = sin α ⇒ θ = nπ + (−1)^n α`; `cos θ = cos α ⇒ θ = 2nπ ± α`; `tan θ = tan α ⇒ θ = nπ + α` (n is an integer).

**Worked example.** Find sin 75°.
- sin 75° = sin(45° + 30°) = sin45 cos30 + cos45 sin30
- = (1/√2)(√3/2) + (1/√2)(1/2) = (√3 + 1)/(2√2) ≈ (1.732 + 1)/2.828 = 0.9659.

**Worked example 2.** Solve sin θ = 1/2 generally. sin θ = sin(π/6), so θ = nπ + (−1)^n π/6, n ∈ Z.

**Common errors**
- Writing cos(A + B) = cos A + cos B (never linear).
- Wrong sign in cos(A ± B): the sign is opposite.
- Forgetting "+ nπ" or "2nπ" in general solutions.
- Cancelling a common factor (like sin θ) from both sides, losing roots.

> **🧠 Mnemonic — compound-angle formulas**
> **"Sin: Sin-Cos, Cos-Sin (same sign); Cos: Cos-Cos, Sin-Sin (opposite sign)"**
> sin(A+B) = sinA cosB + cosA sinB (same sign kept)
> cos(A+B) = cosA cosB − sinA sinB (sign flips)
> *Why it sticks:* "sin keeps, cos changes" — cos is the contrary one.

### 5. Relation between Sides and Angles of a Triangle

**Definition.** For a triangle ABC with sides a, b, c opposite A, B, C, the sine rule, cosine rule and projection rule relate sides and angles; they solve triangles when some parts are known.

**Key facts / formulas**
1. **Sine rule:** `a/sin A = b/sin B = c/sin C = 2R` (R = circumradius).
2. **Cosine rule:** `a² = b² + c² − 2bc cos A`, so `cos A = (b² + c² − a²)/(2bc)` (and cyclic).
3. **Projection rule:** `a = b cos C + c cos B`.
4. **Tangent (Napier) rule:** `tan((B−C)/2) = ((b−c)/(b+c)) cot(A/2)`.
5. Area `Δ = ½ bc sin A`; Heron: `Δ = √(s(s−a)(s−b)(s−c))`, `s = (a+b+c)/2`.
6. Half-angle: `sin(A/2) = √((s−b)(s−c)/(bc))`; `cos(A/2) = √(s(s−a)/(bc))`.
7. A + B + C = 180°.

**Worked example.** In triangle ABC, a = 7, b = 8, c = 9. Find cos A.
- cos A = (b² + c² − a²)/(2bc) = (64 + 81 − 49)/(2·8·9) = 96/144 = 2/3.

**Worked example 2.** If A = 30°, B = 45°, a = 10: by sine rule b = a sin B/ sin A = 10 × (1/√2)/(1/2) = 10√2 ≈ 14.14.

**Common errors**
- Sine rule with sides and angles not opposite one another.
- Using the cosine rule with a minus sign missing (2bc cos A is subtracted).
- Ambiguous case: given two sides and a non-included angle there can be two triangles.

> **🧠 Mnemonic — which rule to use**
> **"AAS/ASA → Sine; SAS/SSS → Cosine"**
> Sine rule — when you know an angle and its opposite side pair
> Cosine rule — when the known sides enclose the angle, or all three sides are known
> *Why it sticks:* "Sine needs a matching pair, Cosine needs a corner."

---

## Algebra

### 6. Sequences and Series

**Definition.** A **sequence** is a function whose domain is the natural numbers, written a₁, a₂, a₃, … A **series** is the sum of the terms of a sequence. An **arithmetic progression (AP)** has a constant difference d between consecutive terms; a **geometric progression (GP)** has a constant ratio r.

**Key facts / formulas**
1. AP: `aₙ = a + (n − 1)d`; `Sₙ = n/2 [2a + (n − 1)d] = n/2 (a + l)`, l = last term.
2. Arithmetic mean of a and b: `A = (a + b)/2`. Three terms in AP: a − d, a, a + d.
3. GP: `aₙ = a rⁿ⁻¹`; `Sₙ = a(rⁿ − 1)/(r − 1)` for r ≠ 1 (or a(1 − rⁿ)/(1 − r)); if r = 1, Sₙ = na.
4. Infinite GP with |r| < 1: `S∞ = a/(1 − r)`.
5. Geometric mean of a, b: `G = √(ab)`. Three terms in GP: a/r, a, ar.
6. Relation for positive numbers: A ≥ G.

**Worked example.** Find the sum of the first 20 terms of 3, 7, 11, …
- a = 3, d = 4, n = 20. S₂₀ = 20/2 [2·3 + 19·4] = 10 [6 + 76] = 820.

**Worked example 2.** Sum of the GP 2, 6, 18, … up to 5 terms: a = 2, r = 3. S₅ = 2(3⁵ − 1)/(3 − 1) = 2 × 242/2 = 242.

**Common errors**
- Using aₙ = a + nd (should be n − 1).
- Using S∞ formula when |r| ≥ 1.
- Using the sum formula (rⁿ − 1)/(r − 1) when r = 1 (division by zero).

> **🧠 Mnemonic — AP vs GP**
> **"AP adds, GP grows (multiplies)"**
> A-P — Arithmetic: add the same d each step
> G-P — Geometric: multiply by the same r each step
> *Why it sticks:* A for Add, G for Grow (rabbits multiply).

### 7. Some Special Sequences

**Definition.** Special sequences are those whose sums have standard closed forms, including the sums of the first n natural numbers, their squares and cubes, and a **Harmonic progression (HP)**, whose reciprocals form an AP.

**Key facts / formulas**
1. `Σn = 1 + 2 + … + n = n(n + 1)/2`.
2. `Σn² = n(n + 1)(2n + 1)/6`.
3. `Σn³ = [n(n + 1)/2]²` (square of Σn).
4. Sum of first n odd numbers = n²; first n even numbers = n(n + 1).
5. HP: if a, b, c are in HP then b = 2ac/(a + c); nth term of HP = 1/(nth term of the corresponding AP).
6. Relation: for positive unequal numbers, `A > G > H` and `G² = A·H`.
7. Arithmetico-geometric and other series are handled by splitting using the above sums.

**Worked example.** Find 1² + 2² + … + 10².
- n = 10: 10 × 11 × 21 / 6 = 2310/6 = 385.

**Worked example 2.** Find the 6th term of the HP 1/2, 1/4, 1/6, … The AP is 2, 4, 6, … so a₆ = 12 and the HP term = 1/12.

**Common errors**
- Treating HP terms as AP (invert first).
- Confusing Σn³ = (Σn)² with Σn² formula.
- Using Σ formulas for sums that do not start at 1 without subtracting.

> **🧠 Mnemonic — sums of powers of natural numbers**
> **"Half, Sixth, Square-of-half"**
> Σn = ½ n(n+1)
> Σn² = ⅙ n(n+1)(2n+1)
> Σn³ = (½ n(n+1))²
> *Why it sticks:* the denominators go 2, 6, and the cube sum is simply the square of the first.

### 8. Complex Numbers

**Definition.** A **complex number** is `z = a + ib`, where a, b are real and `i = √−1` (i² = −1). a = Re(z), b = Im(z).

**Key facts / formulas**
1. Powers of i: i¹ = i, i² = −1, i³ = −i, i⁴ = 1; iⁿ depends on n mod 4.
2. Equality: a + ib = c + id iff a = c and b = d.
3. Conjugate `z̄ = a − ib`; `z·z̄ = a² + b²`.
4. Modulus `|z| = √(a² + b²)`; argument θ = tan⁻¹(b/a), adjusted for quadrant.
5. Polar form `z = r(cos θ + i sin θ)`, r = |z|.
6. Division: `(a + ib)/(c + id) = (a + ib)(c − id)/(c² + d²)`.
7. Argand plane: z plotted as the point (a, b).
8. Square root of a complex number: set √(a + ib) = x + iy and solve x² − y² = a, 2xy = b.
9. Cube roots of unity: 1, ω, ω² with `1 + ω + ω² = 0`, ω³ = 1.
10. |z₁z₂| = |z₁||z₂|; |z₁ + z₂| ≤ |z₁| + |z₂|.

**Worked example.** Express (2 + 3i)/(1 − i) in the form a + ib.
- Multiply by (1 + i)/(1 + i): numerator (2 + 3i)(1 + i) = 2 + 2i + 3i + 3i² = 2 + 5i − 3 = −1 + 5i.
- Denominator = 1 + 1 = 2. Result = −1/2 + (5/2)i.

**Worked example 2.** i²³: 23 mod 4 = 3, so i²³ = i³ = −i.

**Common errors**
- Treating i² as +1.
- Dividing without multiplying by the conjugate.
- Putting the argument in the wrong quadrant using only tan⁻¹(b/a).
- √(−a)·√(−b) = √(ab): false; it equals −√(ab) for a, b > 0.

> **🧠 Mnemonic — powers of i**
> **"i, −1, −i, 1 — IMIO cycle"**
> i¹ = i; i² = −1; i³ = −i; i⁴ = 1; then it repeats every 4
> *Why it sticks:* divide the power by 4 and use the remainder to pick from the cycle.

### 9. Quadratic Equations and Linear Inequalities

**Definition.** A **quadratic equation** has the form `ax² + bx + c = 0`, a ≠ 0. A **linear inequality** relates linear expressions using <, >, ≤, ≥.

**Key facts / formulas**
1. Roots: `x = [−b ± √(b² − 4ac)] / 2a`.
2. Discriminant `D = b² − 4ac`: D > 0 two distinct real roots; D = 0 equal real roots; D < 0 two complex conjugate roots (a, b, c real).
3. Sum of roots `α + β = −b/a`; product `αβ = c/a`. Equation from roots: `x² − (α + β)x + αβ = 0`.
4. Inequality rules: adding or subtracting the same number keeps the sign; multiplying or dividing by a **negative** number reverses the sign.
5. Solutions of linear inequalities in one variable are shown on the number line (open circle for strict, closed for ≤/≥) and as intervals.
6. Two variables: `ax + by ≤ c` is a half-plane; test with the origin (0, 0).
7. |x| < a ⇔ −a < x < a; |x| > a ⇔ x < −a or x > a (a > 0).
8. Quadratic inequality: factorise and use the sign of the product between the roots.

**Worked example.** Solve 2x² − 7x + 3 = 0.
- D = 49 − 24 = 25; x = (7 ± 5)/4 = 3 or 1/2.
- Check: sum = 3.5 = 7/2 = −b/a; product = 1.5 = 3/2 = c/a.

**Worked example 2.** Solve −3x + 5 < 14. −3x < 9, divide by −3 and reverse: x > −3. Interval (−3, ∞).

**Common errors**
- Not reversing the sign when dividing by a negative number.
- Wrong sign of b in the formula (−b).
- Writing roots of |x| < 3 as x < −3 or x > 3.

> **🧠 Mnemonic — nature of roots**
> **"D positive: two; D zero: one; D negative: none (real)"**
> D > 0 — two real roots
> D = 0 — one repeated root
> D < 0 — no real roots (complex pair)
> *Why it sticks:* it counts 2, 1, 0 as the discriminant falls.

### 10. Principle of Mathematical Induction

**Definition.** The **Principle of Mathematical Induction (PMI)** proves a statement P(n) for all natural numbers n ≥ n₀ in two steps: (i) basis, P(1) true; (ii) inductive step, if P(k) is true then P(k + 1) is true.

**Key facts**
1. Assuming P(k) is the **induction hypothesis**.
2. Typical uses: summation formulas, divisibility results, inequalities.
3. A statement can start at n₀ other than 1; then the basis is P(n₀).
4. Both steps are essential: the basis alone proves one case; the step alone proves nothing.

**Worked example.** Prove 1 + 2 + … + n = n(n + 1)/2.
- Basis n = 1: LHS = 1, RHS = 1·2/2 = 1. True.
- Assume 1 + … + k = k(k + 1)/2.
- Add (k + 1): k(k + 1)/2 + (k + 1) = (k + 1)(k/2 + 1) = (k + 1)(k + 2)/2, which is the formula for n = k + 1. Hence true for all n.

**Worked example 2.** Show 7ⁿ − 3ⁿ is divisible by 4. n=1: 4 ok. Assume 7ᵏ − 3ᵏ = 4m. Then 7ᵏ⁺¹ − 3ᵏ⁺¹ = 7(7ᵏ − 3ᵏ) + 4·3ᵏ = 28m + 4·3ᵏ = 4(7m + 3ᵏ). Divisible.

**Common errors**
- Skipping the basis step.
- Assuming the result for k + 1 instead of k.
- Not stating the conclusion.

> **🧠 Mnemonic — steps of induction**
> **"Domino: First falls, each knocks the next"**
> Basis — first domino falls (P(1))
> Hypothesis — assume the k-th falls
> Step — then the (k+1)-th falls too
> *Why it sticks:* a line of dominoes all fall only if the first is pushed and each pushes its neighbour.

---

## Combinatorics

### 11. Permutations and Combinations

**Definition.** A **permutation** is an arrangement of objects where order matters; a **combination** is a selection where order does not matter. `n!` = n(n − 1)…2·1, with 0! = 1.

**Key facts / formulas**
1. **Fundamental principle of counting:** if one task can be done in m ways and another in n ways, then both in sequence can be done in m × n ways (multiplication rule); either one, m + n ways (addition rule).
2. `ⁿPᵣ = n!/(n − r)!`; `ⁿPₙ = n!`.
3. `ⁿCᵣ = n!/[r!(n − r)!]`; `ⁿCᵣ = ⁿCₙ₋ᵣ`; `ⁿCᵣ + ⁿCᵣ₋₁ = ⁿ⁺¹Cᵣ`; `ⁿPᵣ = r! · ⁿCᵣ`.
4. Permutations with repetition (n objects with p alike of one kind, q of another): `n!/(p! q!)`.
5. Circular arrangements of n distinct objects: `(n − 1)!`.
6. With r allowed repetitions per place: nʳ arrangements.
7. `ⁿC₀ = ⁿCₙ = 1`; `ⁿC₁ = n`.

**Worked example.** Number of arrangements of the letters of MATHEMATICS (11 letters; M, A, T each twice).
- 11!/(2!·2!·2!) = 39916800/8 = 4989600.

**Worked example 2.** A committee of 3 from 7: 7C3 = 7·6·5/(3·2·1) = 35. As ordered offices (president, secretary, treasurer): 7P3 = 210 = 6 × 35.

**Common errors**
- Using permutations when order does not matter (committee) or vice-versa (arrangement/code).
- Forgetting to divide for repeated letters.
- Using n! rather than (n − 1)! for circular tables.
- Treating 0! as 0.

> **🧠 Mnemonic — permutation vs combination**
> **"PIN = Permutation, Panel = Combination"**
> Permutation — Position/order matters, like a PIN code
> Combination — Choice only, like picking a panel or team
> *Why it sticks:* 1-2-3-4 and 4-3-2-1 are different PINs but the same team.

### 12. Binomial Theorem

**Definition.** The **binomial theorem** expands `(a + b)ⁿ` for positive integer n.

**Key facts / formulas**
1. `(a + b)ⁿ = ⁿC₀ aⁿ + ⁿC₁ aⁿ⁻¹b + … + ⁿCₙ bⁿ`, n + 1 terms.
2. General term: `Tᵣ₊₁ = ⁿCᵣ aⁿ⁻ʳ bʳ`.
3. Middle term: if n even, the (n/2 + 1)th term; if n odd, two middle terms: ((n+1)/2)th and ((n+3)/2)th.
4. Coefficients are the rows of Pascal's triangle; `ⁿC₀ + ⁿC₁ + … + ⁿCₙ = 2ⁿ`.
5. `(a − b)ⁿ` alternates signs.
6. Power of the exponents in each term sums to n.
7. Binomial coefficient ratio: `Tᵣ₊₂/Tᵣ₊₁ = (n − r)/(r + 1) · (b/a)`.
8. Useful for approximations: (1 + x)ⁿ ≈ 1 + nx for small x.

**Worked example.** Expand (x + 2)⁴.
- Coefficients 1, 4, 6, 4, 1: x⁴ + 4x³(2) + 6x²(4) + 4x(8) + 16 = x⁴ + 8x³ + 24x² + 32x + 16.

**Worked example 2.** Coefficient of x³ in (1 + x)⁷: T₄ = 7C3 x³ = 35.

**Common errors**
- Using Tᵣ = ⁿCᵣ (the (r + 1)th term has ⁿCᵣ).
- Losing the signs in (a − b)ⁿ.
- Forgetting that the coefficient includes the constants (2ᵏ, etc.).

> **🧠 Mnemonic — general term**
> **"r+1 term, r on b"**
> Tᵣ₊₁ — the term number is one more than the power r
> r — power of the second quantity b
> n − r — power of the first quantity a
> *Why it sticks:* the first term has b⁰, so the term number is always one more than b's exponent.

---

## Coordinate Geometry

### 13. Cartesian System of Rectangular Co-ordinates

**Definition.** The **Cartesian plane** is formed by two perpendicular number lines, the x-axis and y-axis, meeting at the origin O(0, 0). A point is given by an ordered pair (x, y).

**Key facts / formulas**
1. Quadrants I (+,+), II (−,+), III (−,−), IV (+,−), anticlockwise.
2. **Distance:** `d = √[(x₂ − x₁)² + (y₂ − y₁)²]`.
3. **Section formula (internal, ratio m : n):** `((m x₂ + n x₁)/(m + n), (m y₂ + n y₁)/(m + n))`. External: replace + by − in the denominators and numerators.
4. Midpoint: `((x₁ + x₂)/2, (y₁ + y₂)/2)`.
5. Centroid of triangle: `((x₁ + x₂ + x₃)/3, (y₁ + y₂ + y₃)/3)`.
6. Area of triangle: `½ |x₁(y₂ − y₃) + x₂(y₃ − y₁) + x₃(y₁ − y₂)|`; area zero means collinear.
7. Shifting the origin to (h, k): `x = X + h`, `y = Y + k`.

**Worked example.** Distance between A(1, 2) and B(4, 6): √(9 + 16) = 5.

**Worked example 2.** Point dividing (2, 3) and (8, 9) internally 1 : 2: x = (1·8 + 2·2)/3 = 12/3 = 4; y = (1·9 + 2·3)/3 = 15/3 = 5. Point (4, 5).

**Common errors**
- Swapping m and n in the section formula (ratio m : n pairs m with the second point).
- Forgetting the absolute value in area.
- Subtracting coordinates in different orders for x and y.

> **🧠 Mnemonic — section formula**
> **"Cross-multiply: m goes with the far point"**
> m : n — m multiplies x₂ (the point near n), n multiplies x₁
> *Why it sticks:* the nearer point gets the smaller weight; criss-cross like an X.

### 14. Straight Lines

**Definition.** A **straight line** in the plane is the locus of a point whose coordinates satisfy a linear equation in x and y. The **slope** m = tan θ, θ being the inclination from the positive x-axis.

**Key facts / formulas**
1. Slope through two points: `m = (y₂ − y₁)/(x₂ − x₁)`.
2. Forms: slope-intercept `y = mx + c`; point-slope `y − y₁ = m(x − x₁)`; two-point `(y − y₁)/(y₂ − y₁) = (x − x₁)/(x₂ − x₁)`; intercept `x/a + y/b = 1`; general `Ax + By + C = 0` (slope −A/B); normal `x cos α + y sin α = p`.
3. Parallel lines: m₁ = m₂. Perpendicular: m₁m₂ = −1.
4. Angle between lines: `tan θ = |(m₁ − m₂)/(1 + m₁m₂)|`.
5. Distance of point (x₁, y₁) from Ax + By + C = 0: `|Ax₁ + By₁ + C|/√(A² + B²)`.
6. Distance between parallel lines Ax + By + C₁ = 0 and Ax + By + C₂ = 0: `|C₁ − C₂|/√(A² + B²)`.
7. x-axis: y = 0 (slope 0); y-axis: x = 0 (slope undefined).

**Worked example.** Line through (1, 2) and (3, 8): m = (8 − 2)/(3 − 1) = 3. y − 2 = 3(x − 1) → 3x − y − 1 = 0.

**Worked example 2.** Distance of (2, 3) from 3x + 4y − 5 = 0: |6 + 12 − 5|/√(9 + 16) = 13/5 = 2.6.

**Common errors**
- Using tan θ = (m₁ − m₂)/(1 + m₁m₂) without modulus when an acute angle is asked.
- Forgetting the equation must be in the form Ax + By + C = 0 before applying the distance formula.
- Taking the slope of a vertical line as 0.

> **🧠 Mnemonic — slope conditions**
> **"Parallel same, perpendicular flips and negates"**
> Parallel — m₁ = m₂
> Perpendicular — m₂ = −1/m₁
> *Why it sticks:* "flip and negate" gives the perpendicular slope (2/3 becomes −3/2).

### 15. Circles

**Definition.** A **circle** is the locus of points in a plane at a fixed distance (radius) from a fixed point (centre).

**Key facts / formulas**
1. Centre (h, k), radius r: `(x − h)² + (y − k)² = r²`; centre at origin: `x² + y² = r²`.
2. General form: `x² + y² + 2gx + 2fy + c = 0`; centre `(−g, −f)`, radius `√(g² + f² − c)`.
3. Diameter form: `(x − x₁)(x − x₂) + (y − y₁)(y − y₂) = 0` for end points (x₁, y₁), (x₂, y₂).
4. Point P lies outside, on, inside according as the power S₁ = x₁² + y₁² + 2gx₁ + 2fy₁ + c is >, =, < 0.
5. The line y = mx + c touches x² + y² = r² iff `c² = r²(1 + m²)`.
6. Tangent to x² + y² = r² at (x₁, y₁): `x x₁ + y y₁ = r²`.

**Worked example.** Find centre and radius of x² + y² − 6x + 4y − 12 = 0.
- 2g = −6 → g = −3; 2f = 4 → f = 2; c = −12. Centre (3, −2). r = √(9 + 4 + 12) = √25 = 5.

**Worked example 2.** Circle with diameter ends (0, 0) and (4, 6): x(x − 4) + y(y − 6) = 0 → x² + y² − 4x − 6y = 0.

**Common errors**
- Reading centre as (g, f) instead of (−g, −f).
- Applying the general-form radius formula when the x² and y² coefficients are not 1 (divide first).
- r² negative (no real circle).

> **🧠 Mnemonic — centre and radius from general form**
> **"Minus half the coefficient, root of g² + f² − c"**
> Centre = (−g, −f) = (−½ coeff of x, −½ coeff of y)
> r = √(g² + f² − c)
> *Why it sticks:* "minus half" finds the centre; "g-f-c" is the radius under the root.

### 16. Conic Sections

**Definition.** A **conic** is the locus of a point whose distance from a fixed point (**focus**) is a constant ratio **e** (eccentricity) to its distance from a fixed line (**directrix**). e = 1 parabola; e < 1 ellipse; e > 1 hyperbola. They are sections of a double cone by planes.

**Key facts / formulas (standard forms)**

| Conic | Equation | Key quantities |
|---|---|---|
| Parabola | y² = 4ax | focus (a, 0), directrix x = −a, latus rectum 4a |
| Ellipse | x²/a² + y²/b² = 1 (a > b) | b² = a²(1 − e²), foci (±ae, 0), directrices x = ±a/e, major axis 2a, minor 2b, latus rectum 2b²/a |
| Hyperbola | x²/a² − y²/b² = 1 | b² = a²(e² − 1), foci (±ae, 0), transverse axis 2a, conjugate axis 2b, latus rectum 2b²/a |

1. Circle is a special ellipse with e = 0.
2. Parabola variants: y² = −4ax (opens left), x² = 4ay (opens up), x² = −4ay (down).
3. Ellipse: sum of focal distances = 2a. Hyperbola: difference of focal distances = 2a.

**Worked example.** Ellipse x²/25 + y²/9 = 1. a² = 25, b² = 9. e² = 1 − 9/25 = 16/25, e = 4/5. Foci (±ae, 0) = (±4, 0). Latus rectum = 2b²/a = 18/5 = 3.6.

**Worked example 2.** Parabola y² = 12x: 4a = 12, a = 3. Focus (3, 0), directrix x = −3, latus rectum 12.

**Common errors**
- Mixing the two relations: in the ellipse b² = a²(1 − e²), in the hyperbola b² = a²(e² − 1).
- Taking a as the larger of the denominators for a hyperbola (a² is under the positive term).
- Forgetting a parabola has e = 1 exactly.

> **🧠 Mnemonic — eccentricity of conics**
> **"E = 0 circle, E < 1 ellipse, E = 1 parabola, E > 1 hyperbola"**
> C, E, P, H in increasing order of e: **"Cats Eat Pink Hay"**
> C — Circle (e = 0); E — Ellipse (0 < e < 1); P — Parabola (e = 1); H — Hyperbola (e > 1)
> *Why it sticks:* the initials C-E-P-H climb with the eccentricity.

---

## Statistics

### 17. Measures of Dispersion

**Definition.** **Dispersion** measures how widely data are spread about a central value. Common measures: range, mean deviation, variance, standard deviation, coefficient of variation.

**Key facts / formulas**
1. Range = largest − smallest value.
2. Mean deviation about mean `x̄`: `MD = Σ|xᵢ − x̄| / n` (for frequency data `Σfᵢ|xᵢ − x̄| / Σfᵢ`); about median similarly.
3. **Variance** `σ² = Σ(xᵢ − x̄)² / n = Σxᵢ²/n − (x̄)²`.
4. **Standard deviation** `σ = √variance`; unit same as data.
5. Frequency data: `σ² = Σfᵢxᵢ²/N − (Σfᵢxᵢ/N)²`, N = Σfᵢ.
6. Step-deviation: `σ² = h² [Σfᵢuᵢ²/N − (Σfᵢuᵢ/N)²]`, u = (x − A)/h.
7. **Coefficient of variation** `CV = (σ / x̄) × 100`. The series with the smaller CV is more consistent.
8. Adding a constant leaves σ unchanged; multiplying by k multiplies σ by |k|.

**Worked example.** Data 2, 4, 6, 8, 10.
- x̄ = 30/5 = 6. Deviations² : 16, 4, 0, 4, 16 → sum 40. σ² = 40/5 = 8, σ = √8 ≈ 2.83.
- Check: Σx²/n − x̄² = (4 + 16 + 36 + 64 + 100)/5 − 36 = 44 − 36 = 8.
- MD = (4 + 2 + 0 + 2 + 4)/5 = 2.4. CV = 2.83/6 × 100 ≈ 47.1%.

**Common errors**
- Dividing by n − 1 (NIOS Class-11 style uses n for a given complete data set).
- Forgetting to take the square root for SD.
- Computing MD with signed deviations (sum would be zero).
- Comparing consistency using σ rather than CV when means differ.

> **🧠 Mnemonic — steps of standard deviation**
> **"MDSAR — Mean, Deviations, Square, Average, Root"**
> M — find the Mean
> D — Deviations from mean
> S — Square them
> A — Average the squares (variance)
> R — take the Root (SD)
> *Why it sticks:* the order is the whole procedure.

---

## Probability

### 18. Random Experiments and Events

**Definition.** A **random experiment** is a repeatable process whose outcome cannot be predicted with certainty though all possible outcomes are known. The **sample space S** is the set of all outcomes; an **event** is a subset of S.

**Key facts**
1. Examples: toss of a coin S = {H, T}; die S = {1, …, 6}; two coins S = {HH, HT, TH, TT}.
2. **Simple (elementary) event:** one outcome. **Compound event:** more than one.
3. **Sure event:** S itself; **impossible event:** ∅.
4. **Mutually exclusive events:** A ∩ B = ∅. **Exhaustive events:** A₁ ∪ … ∪ Aₙ = S. **Equally likely:** each has the same chance.
5. Complement `A′` (not A); A ∪ B (A or B); A ∩ B (A and B); A − B (A but not B).
6. Number of outcomes: two dice → 36; three coins → 8; n coins → 2ⁿ.

**Worked example.** Two dice thrown; A = sum is 7. A = {(1,6),(2,5),(3,4),(4,3),(5,2),(6,1)}, 6 outcomes of 36.

**Common errors**
- Listing HT and TH as one outcome.
- Confusing mutually exclusive with independent.
- Forgetting exhaustive events must cover S.

> **🧠 Mnemonic — mutually exclusive vs exhaustive**
> **"Exclusive = no overlap; Exhaustive = no gap"**
> Mutually exclusive — events cannot occur together
> Exhaustive — together they cover the whole sample space
> *Why it sticks:* "exclude overlap, exhaust all options".

### 19. Probability

**Definition.** The **classical probability** of an event E is `P(E) = n(E)/n(S)` = favourable outcomes ÷ total equally likely outcomes.

**Key facts / formulas**
1. `0 ≤ P(E) ≤ 1`; `P(S) = 1`; `P(∅) = 0`.
2. `P(E′) = 1 − P(E)`.
3. **Addition theorem:** `P(A ∪ B) = P(A) + P(B) − P(A ∩ B)`; for mutually exclusive events `P(A ∪ B) = P(A) + P(B)`.
4. Odds in favour = P(E)/P(E′).
5. Conditional probability: `P(A|B) = P(A ∩ B)/P(B)`, P(B) ≠ 0.
6. For independent events, `P(A ∩ B) = P(A)P(B)`.
7. Sum of probabilities of all simple events = 1.

> ⚠️ Unverified — Whether conditional probability and independence are examined within NIOS Lesson 19 or later lessons is not confirmed; they are given here as standard extensions.

**Worked example.** A card is drawn from 52. P(king or heart)? P(K) = 4/52, P(H) = 13/52, P(K ∩ H) = 1/52. P = 4/52 + 13/52 − 1/52 = 16/52 = 4/13.

**Worked example 2.** Two dice, sum 8: favourable (2,6),(3,5),(4,4),(5,3),(6,2) = 5; P = 5/36.

**Common errors**
- Adding probabilities of overlapping events without subtracting the intersection.
- Giving P > 1.
- Counting outcomes as equally likely when they are not (e.g., "number of heads" in 2 tosses: 0,1,2 are not equally likely).

> **🧠 Mnemonic — probability of events**
> **"Favourable over Total; OR adds, AND multiplies"**
> P(E) = Favourable / Total
> OR (union) — add, minus the overlap
> AND (independent) — multiply
> *Why it sticks:* a short rule per connecting word.

---

## Matrices & Determinants

### 20. Matrices

**Definition.** A **matrix** is a rectangular array of numbers arranged in m rows and n columns; its **order** is m × n. The entry in row i, column j is aᵢⱼ.

**Key facts / formulas**
1. Types: row matrix (1 × n), column matrix (m × 1), square (m = n), diagonal, scalar, identity I (1s on the diagonal), zero matrix O, symmetric (Aᵀ = A), skew-symmetric (Aᵀ = −A; diagonal zero).
2. Equality: same order and equal corresponding entries.
3. Addition/subtraction: only for matrices of the same order, entry by entry. Scalar multiple kA multiplies every entry.
4. **Multiplication:** AB defined only if columns of A = rows of B; if A is m × n and B is n × p then AB is m × p, and `(AB)ᵢⱼ = Σₖ aᵢₖ bₖⱼ`.
5. In general AB ≠ BA; (AB)C = A(BC); A(B + C) = AB + AC; AI = IA = A; AB = O does not imply A = O or B = O.
6. Transpose: `(Aᵀ)ᵀ = A`; `(A + B)ᵀ = Aᵀ + Bᵀ`; `(AB)ᵀ = BᵀAᵀ`.
7. Every square matrix = symmetric part + skew part: `A = ½(A + Aᵀ) + ½(A − Aᵀ)`.

**Worked example.** A = [[1, 2],[3, 4]], B = [[0, 1],[5, 2]].
- AB: row1·col1 = 1·0 + 2·5 = 10; row1·col2 = 1·1 + 2·2 = 5; row2·col1 = 3·0 + 4·5 = 20; row2·col2 = 3·1 + 4·2 = 11. AB = [[10, 5],[20, 11]].
- BA: [[0·1+1·3, 0·2+1·4],[5·1+2·3, 5·2+2·4]] = [[3, 4],[11, 18]] ≠ AB.

**Common errors**
- Multiplying entry by entry.
- Assuming AB = BA.
- Reversing order in (AB)ᵀ.
- Trying to multiply matrices with incompatible orders.

> **🧠 Mnemonic — matrix multiplication**
> **"Row by Column — RC (like the cola)"**
> R — take a Row of the first matrix
> C — multiply with a Column of the second, add the products
> *Why it sticks:* rows run across, columns down; the "dot" is across-and-down.

### 21. Determinants

**Definition.** The **determinant** of a square matrix A, written |A| or det A, is a scalar associated with it.

**Key facts / formulas**
1. 2 × 2: `|a b; c d| = ad − bc`.
2. 3 × 3 (expanding along first row): `a₁(b₂c₃ − b₃c₂) − b₁(a₂c₃ − a₃c₂) + c₁(a₂b₃ − a₃b₂)`.
3. **Minor** Mᵢⱼ: determinant left on deleting row i and column j. **Cofactor** `Cᵢⱼ = (−1)^(i+j) Mᵢⱼ`. Value = sum of (element × cofactor) along any row or column.
4. Properties: |Aᵀ| = |A|; swapping two rows (columns) changes the sign; two identical rows give 0; a row of zeros gives 0; multiplying a row by k multiplies |A| by k; adding a multiple of one row to another leaves |A| unchanged; |AB| = |A||B|; |kA| = kⁿ|A| for order n.
5. Area of triangle with vertices (x₁,y₁), (x₂,y₂), (x₃,y₃) = ½ |det [[x₁,y₁,1],[x₂,y₂,1],[x₃,y₃,1]]|.
6. A matrix is **singular** if |A| = 0, **non-singular** otherwise.
7. Cramer's rule for a₁x + b₁y = c₁, a₂x + b₂y = c₂: `x = Dₓ/D`, `y = D_y/D`, D = a₁b₂ − a₂b₁ ≠ 0.

**Worked example.** Evaluate |[[2, 1, 3],[0, 4, 1],[5, 2, 0]]|.
- = 2(4·0 − 1·2) − 1(0·0 − 1·5) + 3(0·2 − 4·5) = 2(−2) − 1(−5) + 3(−20) = −4 + 5 − 60 = −59.

**Worked example 2 (Cramer).** 2x + y = 5, x − y = 1. D = −2 − 1 = −3; Dₓ = |5 1; 1 −1| = −5 − 1 = −6; D_y = |2 5; 1 1| = 2 − 5 = −3. x = 2, y = 1.

**Common errors**
- Forgetting the alternating signs +, −, + in expansion.
- Treating a determinant as a matrix (it is a number).
- Using |kA| = k|A|.

> **🧠 Mnemonic — sign pattern of cofactors**
> **"Chessboard: + − + / − + − / + − +"**
> Position (i, j) sign = (−1)^(i+j); top-left is +
> *Why it sticks:* it alternates like squares on a chessboard.

### 22. Inverse of a Matrix and its Applications

**Definition.** The **inverse** of a square matrix A is the matrix A⁻¹ such that `AA⁻¹ = A⁻¹A = I`. It exists only if A is non-singular (|A| ≠ 0).

**Key facts / formulas**
1. `A⁻¹ = adj A / |A|`. **Adjoint** adj A = transpose of the cofactor matrix.
2. For 2 × 2 A = [[a, b],[c, d]]: adj A = [[d, −b],[−c, a]], so `A⁻¹ = 1/(ad − bc) · [[d, −b],[−c, a]]`.
3. `A(adj A) = (adj A)A = |A| I`.
4. `(AB)⁻¹ = B⁻¹A⁻¹`; `(Aᵀ)⁻¹ = (A⁻¹)ᵀ`; `(A⁻¹)⁻¹ = A`; the inverse, if it exists, is unique.
5. **Solving a system AX = B:** `X = A⁻¹B` when |A| ≠ 0 (unique solution). If |A| = 0: consistent only if (adj A)B = O (infinite solutions) otherwise inconsistent.
6. Elementary row operations can also give A⁻¹ ([A | I] → [I | A⁻¹]).

**Worked example.** Solve x + 2y = 4, 3x + 5y = 9.
- A = [[1, 2],[3, 5]], |A| = 5 − 6 = −1. A⁻¹ = (1/−1)[[5, −2],[−3, 1]] = [[−5, 2],[3, −1]].
- X = A⁻¹B = [[−5·4 + 2·9],[3·4 − 1·9]] = [[−2],[3]]. So x = −2, y = 3. Check: −2 + 6 = 4; −6 + 15 = 9.

**Common errors**
- Forgetting to transpose the cofactor matrix to get the adjoint.
- Writing (AB)⁻¹ = A⁻¹B⁻¹.
- Computing X = BA⁻¹ instead of A⁻¹B.

> **🧠 Mnemonic — inverse of a 2 × 2 matrix**
> **"Swap a and d, negate b and c, divide by determinant"**
> [[a, b],[c, d]] → [[d, −b],[−c, a]] ÷ (ad − bc)
> *Why it sticks:* "swap the main diagonal, negate the other".

---

## Relations & Functions II

### 23. Relations and Functions-II

**Definition.** This lesson extends Lesson 2 to types of relations and to operations on functions: composition and inverse. A relation on A is a subset of A × A.

**Key facts / formulas**
1. **Reflexive:** (a, a) ∈ R for all a. **Symmetric:** (a, b) ∈ R ⇒ (b, a) ∈ R. **Transitive:** (a, b), (b, c) ∈ R ⇒ (a, c) ∈ R. A relation that is all three is an **equivalence relation**.
2. **One-one:** f(x₁) = f(x₂) ⇒ x₁ = x₂. **Onto:** range = codomain. Bijective = one-one and onto.
3. **Composition:** `(g ∘ f)(x) = g(f(x))`; generally g∘f ≠ f∘g; associative.
4. **Inverse:** f⁻¹ exists iff f is bijective; `f⁻¹(f(x)) = x`; `(g∘f)⁻¹ = f⁻¹ ∘ g⁻¹`. To find f⁻¹: put y = f(x), solve for x, then interchange x and y.
5. Graph of f⁻¹ is the reflection of the graph of f in the line y = x.
6. Even function f(−x) = f(x); odd f(−x) = −f(x).
7. If |A| = n then number of bijections A → A is n!.

**Worked example.** f(x) = 2x + 3, g(x) = x². (g∘f)(x) = (2x + 3)². (f∘g)(x) = 2x² + 3. Inverse of f: y = 2x + 3 → x = (y − 3)/2, so f⁻¹(x) = (x − 3)/2.

**Worked example 2.** R on {1,2,3}: R = {(1,1),(2,2),(3,3),(1,2),(2,1)} is reflexive, symmetric and transitive: an equivalence relation. Add only (1,2): not symmetric.

**Common errors**
- Reading g∘f as "f first then g" backwards: g∘f means f is applied first.
- Claiming an inverse exists for a function that is not one-one.
- Reversing order in (g∘f)⁻¹.

> **🧠 Mnemonic — equivalence relation**
> **RST — "Really Stable Table"**
> R — Reflexive
> S — Symmetric
> T — Transitive
> *Why it sticks:* a table is stable only if all three legs (R, S, T) are present.

### 24. Inverse Trigonometric Functions

**Definition.** The **inverse trigonometric functions** (sin⁻¹, cos⁻¹, tan⁻¹, cosec⁻¹, sec⁻¹, cot⁻¹) are inverses of the trigonometric functions restricted to intervals where they are bijective. sin⁻¹x means the angle whose sine is x (not 1/sin x).

**Key facts: principal value branches**

| Function | Domain | Range (principal value) |
|---|---|---|
| sin⁻¹ x | [−1, 1] | [−π/2, π/2] |
| cos⁻¹ x | [−1, 1] | [0, π] |
| tan⁻¹ x | R | (−π/2, π/2) |
| cot⁻¹ x | R | (0, π) |
| sec⁻¹ x | R − (−1, 1) | [0, π], not π/2 |
| cosec⁻¹ x | R − (−1, 1) | [−π/2, π/2], not 0 |

**Rules / formulas**
- `sin⁻¹(−x) = −sin⁻¹x`; `cos⁻¹(−x) = π − cos⁻¹x`; `tan⁻¹(−x) = −tan⁻¹x`.
- `sin⁻¹x + cos⁻¹x = π/2` (x ∈ [−1, 1]); `tan⁻¹x + cot⁻¹x = π/2`.
- `sin(sin⁻¹x) = x` for x ∈ [−1, 1], but `sin⁻¹(sin x) = x` only for x ∈ [−π/2, π/2].
- `tan⁻¹x + tan⁻¹y = tan⁻¹[(x + y)/(1 − xy)]` if xy < 1.
- `2 tan⁻¹x = sin⁻¹[2x/(1 + x²)] = tan⁻¹[2x/(1 − x²)]`.

**Worked example.** Find sin⁻¹(1/2) + cos⁻¹(1/2): π/6 + π/3 = π/2 (consistent with the identity).

**Worked example 2.** tan⁻¹(1/2) + tan⁻¹(1/3): xy = 1/6 < 1; sum = tan⁻¹[(5/6)/(1 − 1/6)] = tan⁻¹(1) = π/4.

**Common errors**
- Giving a value outside the principal range (cos⁻¹(−1/2) = 2π/3, not −π/3).
- Writing sin⁻¹x = 1/sin x.
- Using sin⁻¹(sin x) = x for any x (e.g. sin⁻¹(sin 2π/3) = π/3).

> **🧠 Mnemonic — principal value ranges**
> **"Sin, Tan, Cosec go around zero; Cos, Cot, Sec stay up top"**
> sin⁻¹, tan⁻¹, cosec⁻¹ — range straddles zero (−π/2 to π/2)
> cos⁻¹, cot⁻¹, sec⁻¹ — range lies in 0 to π
> *Why it sticks:* the "co-" functions (cos, cot) and sec share the upper half.

---

## Calculus

### 25. Limits and Continuity

**Definition.** The **limit** of f(x) as x → a is L, written `lim(x→a) f(x) = L`, if f(x) gets arbitrarily close to L as x approaches a (from both sides). f is **continuous** at a if `lim(x→a) f(x) = f(a)`.

**Key facts / formulas**
1. Limit exists iff left-hand limit = right-hand limit.
2. Algebra of limits: limit of sum, difference, product, quotient (denominator limit ≠ 0) equals the same operation on the limits.
3. Standard limits: `lim(x→a) (xⁿ − aⁿ)/(x − a) = n aⁿ⁻¹`; `lim(x→0) sin x / x = 1` (x in radians); `lim(x→0) tan x / x = 1`; `lim(x→0) (1 − cos x)/x² = 1/2`; `lim(x→0) (eˣ − 1)/x = 1`; `lim(x→0) (aˣ − 1)/x = ln a`; `lim(x→0) ln(1 + x)/x = 1`; `lim(x→∞) (1 + 1/x)ˣ = e`.
4. Indeterminate forms 0/0, ∞/∞: factorise, rationalise or divide by the highest power.
5. Continuity needs three things: f(a) defined, limit exists, they are equal. Sum, product and composition of continuous functions are continuous; polynomials and sin, cos are continuous everywhere.

**Worked example.** `lim(x→2) (x² − 4)/(x − 2)` = lim (x + 2) = 4.

**Worked example 2.** `lim(x→0) sin 3x / x` = 3 · (sin 3x / 3x) → 3 × 1 = 3.

**Worked example 3.** f(x) = x + 1 for x < 1, 3 − x for x ≥ 1. LHL = 2; RHL = f(1) = 2. Continuous at 1.

**Common errors**
- Substituting directly into 0/0 and reporting "undefined" or 0.
- Using sin x/x → 1 with degrees.
- Checking continuity from one side only.

> **🧠 Mnemonic — conditions of continuity**
> **"LRV — Left = Right = Value"**
> L — left-hand limit
> R — right-hand limit
> V — the Value f(a)
> *Why it sticks:* all three must be equal: the curve can be drawn without lifting the pen.

### 26. Differentiation

**Definition.** The **derivative** of y = f(x) at x is `f′(x) = dy/dx = lim(h→0) [f(x + h) − f(x)] / h`, the instantaneous rate of change and slope of the tangent.

**Key facts / formulas**
1. Power: `d/dx (xⁿ) = n xⁿ⁻¹`; constant → 0; `d/dx (c f) = c f′`.
2. Sum: (u ± v)′ = u′ ± v′.
3. **Product rule:** `(uv)′ = u′v + uv′`.
4. **Quotient rule:** `(u/v)′ = (u′v − uv′)/v²`.
5. **Chain rule:** `dy/dx = (dy/du)(du/dx)`; i.e., `d/dx f(g(x)) = f′(g(x))·g′(x)`.
6. Differentiable at a point ⇒ continuous there; converse false (|x| at 0).
7. Implicit differentiation: differentiate both sides w.r.t. x and treat y as a function of x. Parametric: `dy/dx = (dy/dt)/(dx/dt)`.
8. Second derivative `d²y/dx² = d/dx (dy/dx)`.

**Worked example.** Differentiate y = (3x² + 1)(x − 4). u = 3x² + 1, v = x − 4; y′ = 6x(x − 4) + (3x² + 1)(1) = 6x² − 24x + 3x² + 1 = 9x² − 24x + 1.

**Worked example 2.** y = (2x + 5)⁴. y′ = 4(2x + 5)³ · 2 = 8(2x + 5)³.

**Worked example 3.** From first principles f(x) = x²: [(x + h)² − x²]/h = (2xh + h²)/h = 2x + h → 2x.

**Common errors**
- Product rule as (uv)′ = u′v′.
- Forgetting the inner derivative in the chain rule.
- Reversing the numerator terms in the quotient rule (it is u′v − uv′).

> **🧠 Mnemonic — quotient rule**
> **"Low d-High minus High d-Low, over Low squared"**
> Low = denominator v, High = numerator u
> (v·u′ − u·v′)/v²
> *Why it sticks:* a spoken rhyme; the order "low d-high" comes first.

### 27. Differentiation of Trigonometric Functions

**Definition.** Derivatives of the six trigonometric functions follow from the limit sin x / x → 1 (x in radians).

**Key facts / formulas**
1. `d/dx sin x = cos x`; `d/dx cos x = −sin x`; `d/dx tan x = sec²x`.
2. `d/dx cot x = −cosec²x`; `d/dx sec x = sec x tan x`; `d/dx cosec x = −cosec x cot x`.
3. Inverse: `d/dx sin⁻¹x = 1/√(1 − x²)`; `d/dx cos⁻¹x = −1/√(1 − x²)`; `d/dx tan⁻¹x = 1/(1 + x²)`; `d/dx cot⁻¹x = −1/(1 + x²)`; `d/dx sec⁻¹x = 1/(|x|√(x² − 1))`; `d/dx cosec⁻¹x = −1/(|x|√(x² − 1))`.
4. Chain: `d/dx sin(ax + b) = a cos(ax + b)`.

> ⚠️ Unverified — Whether inverse-trig derivatives (item 3) fall in this lesson or only in Lesson 24/26 of the NIOS books is not confirmed; included for completeness.

**Worked example.** y = sin x cos x → y′ = cos²x − sin²x = cos 2x.

**Worked example 2.** y = tan(3x²) → y′ = sec²(3x²) · 6x = 6x sec²(3x²).

**Common errors**
- Sign error: derivative of cos x is −sin x.
- Writing d/dx tan x = sec x.
- Differentiating the argument but not multiplying by its derivative.

> **🧠 Mnemonic — "co" functions have a minus sign**
> **"Co-functions are negative"**
> cos → −sin; cot → −cosec²; cosec → −cosec cot
> (cos⁻¹ and cot⁻¹ also carry a minus sign)
> *Why it sticks:* every function starting with "co" has a negative derivative.

### 28. Differentiation of Exponential and Logarithmic Functions

**Definition.** The **exponential function** eˣ (e ≈ 2.71828) is its own derivative; the **natural logarithm** ln x is its inverse, defined for x > 0.

**Key facts / formulas**
1. `d/dx eˣ = eˣ`; `d/dx aˣ = aˣ ln a` (a > 0, a ≠ 1).
2. `d/dx ln x = 1/x` (x > 0); `d/dx logₐ x = 1/(x ln a)`.
3. Chain: `d/dx e^{f(x)} = f′(x) e^{f(x)}`; `d/dx ln f(x) = f′(x)/f(x)`.
4. Log rules: ln(ab) = ln a + ln b; ln(a/b) = ln a − ln b; ln aⁿ = n ln a; ln e = 1; ln 1 = 0.
5. **Logarithmic differentiation** for y = f(x)^{g(x)}: take ln of both sides, then differentiate.
6. `d/dx xˣ = xˣ(1 + ln x)`.

**Worked example.** y = e^{3x²} → y′ = 6x e^{3x²}.

**Worked example 2.** y = ln(x² + 1) → y′ = 2x/(x² + 1).

**Worked example 3.** y = xˣ: ln y = x ln x; (1/y)y′ = ln x + 1; y′ = xˣ(ln x + 1).

**Common errors**
- d/dx aˣ = x aˣ⁻¹ (power rule misapplied).
- Forgetting ln a in the derivative of aˣ.
- Taking ln of a non-positive number.

> **🧠 Mnemonic — derivative of aˣ and logₐ x**
> **"Exponential multiplies by ln a; log divides by x ln a"**
> aˣ → aˣ · ln a
> logₐ x → 1/(x · ln a)
> *Why it sticks:* the ln a travels upstairs for the exponential and downstairs for the log.

### 29. Application of Derivatives

**Definition.** Derivatives describe rates of change, tangents/normals and monotonicity, and are used to find maxima and minima.

**Key facts / formulas**
1. **Rate of change:** dy/dx; if x and y both depend on t, `dy/dt = (dy/dx)(dx/dt)`.
2. Slope of tangent at (x₁, y₁) = f′(x₁); tangent: `y − y₁ = f′(x₁)(x − x₁)`; normal slope = −1/f′(x₁).
3. f is **increasing** where f′(x) > 0 and **decreasing** where f′(x) < 0.
4. **Critical points:** f′(x) = 0 (or undefined).
5. **First-derivative test:** f′ changes + to − at c → local maximum; − to + → local minimum.
6. **Second-derivative test:** f′(c) = 0 and f″(c) < 0 → maximum; f″(c) > 0 → minimum; f″(c) = 0 → inconclusive.
7. Area of circle A = πr²: dA/dt = 2πr dr/dt. Sphere: V = 4πr³/3, S = 4πr².
8. Approximations: `Δy ≈ f′(x) Δx`.

**Worked example.** The radius of a circle increases at 2 cm/s. Rate of area change when r = 5 cm: dA/dt = 2π(5)(2) = 20π cm²/s.

**Worked example 2.** Maximise/minimise f(x) = x³ − 3x. f′ = 3x² − 3 = 0 → x = ±1. f″ = 6x: at x = 1, f″ = 6 > 0 minimum, f(1) = −2; at x = −1, f″ = −6 < 0 maximum, f(−1) = 2.

**Common errors**
- Treating the critical point as a maximum without a test.
- Using the tangent slope for the normal.
- Forgetting units in rate problems.

> **🧠 Mnemonic — second derivative test**
> **"Positive = Pit (min), Negative = Peak (max)"**
> f″ > 0 — curve opens like a cup, minimum
> f″ < 0 — hill, maximum
> *Why it sticks:* "Smile = min, Frown = max".

### 30. Integration

**Definition.** **Integration** is the reverse of differentiation. If F′(x) = f(x), then `∫ f(x) dx = F(x) + C` (the **indefinite integral**, C the constant of integration).

**Key facts / formulas**
1. `∫ xⁿ dx = xⁿ⁺¹/(n + 1) + C` (n ≠ −1); `∫ (1/x) dx = ln|x| + C`.
2. `∫ eˣ dx = eˣ + C`; `∫ aˣ dx = aˣ/ln a + C`.
3. `∫ sin x dx = −cos x + C`; `∫ cos x dx = sin x + C`; `∫ sec²x dx = tan x + C`; `∫ cosec²x dx = −cot x + C`; `∫ sec x tan x dx = sec x + C`.
4. `∫ dx/√(1 − x²) = sin⁻¹x + C`; `∫ dx/(1 + x²) = tan⁻¹x + C`.
5. Linearity: ∫(af ± bg) = a∫f ± b∫g.
6. **Substitution:** let t = g(x), dt = g′(x) dx.
7. **By parts:** `∫ u v dx = u∫v dx − ∫ (u′ ∫v dx) dx`.
8. Standard: `∫ f′(x)/f(x) dx = ln|f(x)| + C`.
9. Partial fractions for rational functions.

**Worked example.** ∫ (3x² + 2x + 1) dx = x³ + x² + x + C.

**Worked example 2 (substitution).** ∫ 2x cos(x²) dx: t = x², dt = 2x dx → ∫ cos t dt = sin t + C = sin(x²) + C.

**Worked example 3 (parts).** ∫ x eˣ dx: u = x, v = eˣ: x eˣ − ∫ eˣ dx = x eˣ − eˣ + C = eˣ(x − 1) + C.

**Common errors**
- Omitting + C.
- Using the power rule for 1/x (n = −1).
- ∫ sin x dx = cos x (sign missing).
- Choosing u badly in parts.

> **🧠 Mnemonic — choosing u in integration by parts (ILATE)**
> **ILATE**
> I — Inverse trigonometric
> L — Logarithmic
> A — Algebraic
> T — Trigonometric
> E — Exponential
> *Why it sticks:* choose u as the function that comes first in this list; v is the one that comes later.

### 31. Definite Integrals

**Definition.** The **definite integral** `∫ₐᵇ f(x) dx = F(b) − F(a)` where F is an antiderivative of f (Fundamental Theorem of Calculus). It gives the signed area under y = f(x) between x = a and x = b above the x-axis.

**Key facts / formulas**
1. `∫ₐᵇ f dx = −∫ᵇₐ f dx`; `∫ₐᵃ f dx = 0`.
2. `∫ₐᵇ f dx = ∫ₐᶜ f dx + ∫ᶜᵇ f dx`.
3. `∫ₐᵇ f(x) dx = ∫ₐᵇ f(a + b − x) dx`.
4. `∫₋ₐᵃ f dx = 2∫₀ᵃ f dx` if f even; `0` if f odd.
5. Area under y = f(x) from a to b (f ≥ 0): `A = ∫ₐᵇ f(x) dx`. Area between two curves: `∫ (upper − lower) dx`.
6. Substitution: change the limits with the variable.

**Worked example.** ∫₁³ (2x + 1) dx = [x² + x]₁³ = (9 + 3) − (1 + 1) = 10.

**Worked example 2.** Area under y = x² from 0 to 3: [x³/3]₀³ = 9 − 0 = 9 square units.

**Worked example 3.** ∫₋₂² x³ dx = 0 (odd function).

**Common errors**
- Forgetting to change the limits after substitution.
- Evaluating F(a) − F(b) (reversed).
- Counting area below the axis as positive.

> **🧠 Mnemonic — Fundamental Theorem**
> **"Top minus bottom"**
> ∫ₐᵇ f dx = F(upper limit b) − F(lower limit a)
> *Why it sticks:* always upper minus lower, like subtracting the start from the end.

### 32. Differential Equations

**Definition.** A **differential equation** involves a function and its derivatives. The **order** is the highest derivative present; the **degree** is the power of the highest-order derivative once the equation is a polynomial in derivatives.

**Key facts / formulas**
1. A **general solution** has as many arbitrary constants as the order; a **particular solution** has the constants fixed using given conditions.
2. **Variables separable:** dy/dx = f(x)g(y) → `∫ dy/g(y) = ∫ f(x) dx + C`.
3. **Homogeneous:** dy/dx = F(y/x); substitute y = vx.
4. **Linear first order:** `dy/dx + Py = Q`; integrating factor `IF = e^{∫P dx}`; solution `y·IF = ∫ Q·IF dx + C`.
5. Formation: differentiate the family of curves and eliminate the constants.

**Worked example.** Solve dy/dx = 2xy. Separate: dy/y = 2x dx → ln|y| = x² + C → y = A e^{x²}.

**Worked example 2.** dy/dx + y = e^{−x}. IF = e^{x}; y·eˣ = ∫ e^{−x}eˣ dx = ∫ 1 dx = x + C; y = (x + C)e^{−x}.

**Worked example 3.** Order and degree of (d²y/dx²)³ + (dy/dx)⁴ = 0: order 2, degree 3.

**Common errors**
- Counting degree from the lower-order term.
- Missing the arbitrary constant.
- Forgetting the integrating factor multiplies the right side as well.

> **🧠 Mnemonic — order and degree**
> **"Order = highest derivative; degree = its power"**
> Order — how many primes (d²y/dx² → 2)
> Degree — the exponent on that highest derivative
> *Why it sticks:* "O for the Order of the highest, D for the Degree of the same."

---

## Vectors & 3-D Geometry

### 33. Introduction to 3-D

**Definition.** In three dimensions a point is fixed by an ordered triple (x, y, z) relative to three mutually perpendicular axes OX, OY, OZ meeting at the origin O. The three coordinate planes (XY, YZ, ZX) divide space into **eight octants**.

**Key facts / formulas**
1. Origin (0, 0, 0). Any point on the x-axis is (x, 0, 0); in the XY-plane (x, y, 0).
2. **Distance:** `d = √[(x₂ − x₁)² + (y₂ − y₁)² + (z₂ − z₁)²]`; distance from the origin √(x² + y² + z²).
3. **Section formula (internal, m : n):** `((m x₂ + n x₁)/(m + n), (m y₂ + n y₁)/(m + n), (m z₂ + n z₁)/(m + n))`. Midpoint: halves of the sums.
4. Centroid of triangle: average of the three coordinates in each axis.
5. Octant signs: (+,+,+) is the first octant.
6. Perpendicular distance of (x, y, z) from the x-axis is √(y² + z²); from the XY-plane is |z|.

**Worked example.** Distance between A(1, 2, 3) and B(4, 6, 15): √(9 + 16 + 144) = √169 = 13.

**Worked example 2.** Midpoint of (2, −4, 6) and (8, 2, −2): (5, −1, 2).

**Common errors**
- Dropping the z-term in the distance formula.
- Mixing which coordinate is zero on an axis vs a plane (x-axis has y = z = 0; XY-plane has only z = 0).
- Misreading the signs for octants.

> **🧠 Mnemonic — points on axes and planes**
> **"Axis: two zeros; Plane: one zero"**
> On an axis — two coordinates are 0
> On a coordinate plane — one coordinate is 0
> *Why it sticks:* a line has one degree of freedom, a plane two.

### 34. Vectors

**Definition.** A **vector** has both magnitude and direction (a **scalar** has magnitude only). A vector `a = a₁i + a₂j + a₃k` has **magnitude** `|a| = √(a₁² + a₂² + a₃²)`; i, j, k are unit vectors along the axes.

**Key facts / formulas**
1. Position vector of P(x, y, z) is `OP = xi + yj + zk`. Vector AB = (position of B) − (position of A).
2. Unit vector: `â = a/|a|`.
3. Addition: triangle law (AB + BC = AC) and parallelogram law; subtraction is a + (−b).
4. Scalar multiple λa: magnitude |λ||a|, parallel to a.
5. **Dot (scalar) product:** `a·b = |a||b| cos θ = a₁b₁ + a₂b₂ + a₃b₃` (a scalar); a·b = 0 iff perpendicular; i·i = 1, i·j = 0; a·a = |a|².
6. **Cross (vector) product:** `a × b = |a||b| sin θ n̂`; in components `a × b = det |i j k; a₁ a₂ a₃; b₁ b₂ b₃|`; a × b = 0 iff parallel; i × j = k, j × k = i, k × i = j; b × a = −(a × b).
7. Area of parallelogram with sides a, b = |a × b|; area of triangle = ½|a × b|.
8. Angle: `cos θ = a·b / (|a||b|)`; projection of a on b = (a·b)/|b|.
9. Section formula for vectors: point dividing A, B in ratio m : n has position vector `(m b + n a)/(m + n)`.

**Worked example.** a = 2i + 3j + k, b = i − j + 2k.
- a·b = 2 − 3 + 2 = 1; |a| = √14, |b| = √6; cos θ = 1/√84.
- a × b = i(3·2 − 1·(−1)) − j(2·2 − 1·1) + k(2·(−1) − 3·1) = 7i − 3j − 5k. |a × b| = √(49 + 9 + 25) = √83.

**Worked example 2.** Unit vector of 3i + 4j: magnitude 5, so (3i + 4j)/5.

**Common errors**
- Writing a·b as a vector or a × b as a scalar.
- Forgetting that a × b is anti-commutative while a·b is commutative.
- Wrong middle sign in the determinant expansion of the cross product.

> **🧠 Mnemonic — cross product of unit vectors**
> **"i-j-k cycle: forward gives plus, backward gives minus"**
> i × j = k; j × k = i; k × i = j (cyclic forward is +)
> j × i = −k; k × j = −i; i × k = −j
> *Why it sticks:* go round the circle i → j → k → i with the arrow for positive.

### 35. Plane

**Definition.** A **plane** is a surface such that the line joining any two of its points lies wholly in it. Its general equation is linear in x, y, z.

**Key facts / formulas**
1. General: `ax + by + cz + d = 0`; (a, b, c) are direction ratios of the normal.
2. Plane through (x₁, y₁, z₁) with normal direction ratios (a, b, c): `a(x − x₁) + b(y − y₁) + c(z − z₁) = 0`.
3. Normal form: `lx + my + nz = p`, (l, m, n) direction cosines of the unit normal, p the perpendicular distance from the origin.
4. Intercept form: `x/a + y/b + z/c = 1`.
5. Vector form: `r·n = d`.
6. Angle between two planes = angle between their normals: `cos θ = |a₁a₂ + b₁b₂ + c₁c₂| / (√(a₁² + b₁² + c₁²) √(a₂² + b₂² + c₂²))`. Perpendicular if a₁a₂ + b₁b₂ + c₁c₂ = 0; parallel if coefficients are proportional.
7. Distance of (x₁, y₁, z₁) from the plane: `|ax₁ + by₁ + cz₁ + d| / √(a² + b² + c²)`.
8. Coordinate planes: x = 0 (YZ), y = 0 (ZX), z = 0 (XY).

**Worked example.** Distance of (1, 2, 3) from 2x − y + 2z + 4 = 0: |2 − 2 + 6 + 4|/√(4 + 1 + 4) = 10/3 ≈ 3.33.

**Worked example 2.** Plane with intercepts 2, 3, 6: x/2 + y/3 + z/6 = 1 → 3x + 2y + z = 6.

**Common errors**
- Using the plane's constant d in the direction ratios of the normal.
- Dropping the absolute value in the distance formula.
- Forgetting to bring the equation to ax + by + cz + d = 0 first.

> **🧠 Mnemonic — equation of a plane**
> **"abc is the normal, d is the leftover"**
> (a, b, c) — direction ratios of the normal
> d — constant fixing the position
> *Why it sticks:* the coefficients of x, y, z always point straight out of the plane.

### 36. Straight Line (in space)

**Definition.** A line in 3-D is determined by a point and a direction, given by **direction cosines** (l, m, n) = (cos α, cos β, cos γ) with `l² + m² + n² = 1`, or direction ratios (a, b, c) proportional to them.

**Key facts / formulas**
1. Direction cosines from ratios: `l = a/√(a² + b² + c²)`, and similarly m, n.
2. Direction ratios of the line through P(x₁, y₁, z₁) and Q(x₂, y₂, z₂): (x₂ − x₁, y₂ − y₁, z₂ − z₁).
3. **Cartesian form:** `(x − x₁)/a = (y − y₁)/b = (z − z₁)/c`. **Vector form:** `r = a₀ + λ b`.
4. Two points: `(x − x₁)/(x₂ − x₁) = (y − y₁)/(y₂ − y₁) = (z − z₁)/(z₂ − z₁)`.
5. Angle between lines: `cos θ = |a₁a₂ + b₁b₂ + c₁c₂| / (√(a₁² + b₁² + c₁²) √(a₂² + b₂² + c₂²))`; perpendicular iff a₁a₂ + b₁b₂ + c₁c₂ = 0; parallel iff ratios proportional.
6. Axes: x-axis has direction cosines (1, 0, 0), etc.; for the diagonal of a cube, (1/√3, 1/√3, 1/√3).
7. Angle between line and plane (normal ratios a, b, c; line ratios l′, m′, n′): `sin φ = |al′ + bm′ + cn′| / (√(a² + b² + c²) √(l′² + m′² + n′²))`.

**Worked example.** Direction cosines of the line with ratios (2, −3, 6): √(4 + 9 + 36) = 7; (2/7, −3/7, 6/7). Check: 4/49 + 9/49 + 36/49 = 1.

**Worked example 2.** Line through A(1, 2, 3), B(3, 5, 9): ratios (2, 3, 6); equation (x − 1)/2 = (y − 2)/3 = (z − 3)/6.

**Common errors**
- Treating direction ratios as cosines without dividing by the root.
- Sign slip in (x − x₁) when x₁ is negative.
- Confusing the angle with a plane using cos instead of sin.

> **🧠 Mnemonic — direction cosines**
> **"l² + m² + n² = 1 — LMN squares to one"**
> l, m, n — cosines of the angles with the x, y, z axes
> Their squares always add to 1
> *Why it sticks:* the 3-D echo of sin²θ + cos²θ = 1.

---

## Linear Programming

### 37. Linear Programming

**Definition.** **Linear programming** optimises (maximises or minimises) a linear **objective function** `Z = ax + by` subject to linear **constraints** (inequalities) and non-negativity `x ≥ 0, y ≥ 0`.

**Key facts**
1. The set of points satisfying all constraints is the **feasible region** (a convex polygon).
2. A point in the region is a **feasible solution**; the one giving the optimal Z is the **optimal solution**.
3. **Corner-point theorem:** if an optimum exists it occurs at a corner (vertex) of the feasible region. A bounded region always has both a maximum and a minimum.
4. If the region is unbounded, a maximum or minimum may not exist; check by drawing the half-plane Z < M (or > m) to see if it meets the region.
5. If two corner points give the same optimal value, every point on the segment joining them is optimal.

**Method (graphical)**
1. Convert each inequality to an equation and draw the line.
2. Shade the half-plane using a test point (usually the origin).
3. Mark the feasible region; find the corner points (solve pairs of line equations).
4. Evaluate Z at each corner; pick the largest/smallest.

**Worked example.** Maximise Z = 3x + 2y subject to x + y ≤ 4, x ≤ 3, x, y ≥ 0.
- Corners: (0,0), (3,0), (3,1) (from x = 3, x + y = 4), (0,4).
- Z: 0; 9; 9 + 2 = 11; 8. Maximum Z = 11 at (3, 1).

**Common errors**
- Shading the wrong side of a line.
- Forgetting non-negativity constraints.
- Computing a corner point wrongly; evaluating Z at a non-corner point.
- Calling the optimal value the optimal point.

> **🧠 Mnemonic — steps of the graphical method**
> **"DSCE — Draw, Shade, Corners, Evaluate"**
> D — Draw the constraint lines
> S — Shade the feasible region
> C — find the Corner points
> E — Evaluate Z at each corner
> *Why it sticks:* the letters run in the order you work.

---

## Mathematical Reasoning

### 38. Mathematical Reasoning

**Definition.** A **statement** (proposition) is a sentence that is either true or false but not both. Questions, commands and exclamations are not statements.

**Key facts**
1. **Negation** ~p: "not p"; it has the opposite truth value.
2. **Connectives:** conjunction `p ∧ q` (and), disjunction `p ∨ q` (or), implication `p ⇒ q` (if p then q), biconditional `p ⇔ q` (p if and only if q).
3. Truth tables: p ∧ q true only when both are true; p ∨ q false only when both are false; p ⇒ q false only when p is true and q is false; p ⇔ q true when p, q have the same value.
4. **De Morgan:** `~(p ∧ q) ≡ ~p ∨ ~q`; `~(p ∨ q) ≡ ~p ∧ ~q`.
5. Negation of implication: `~(p ⇒ q) ≡ p ∧ ~q`.
6. For p ⇒ q: **converse** q ⇒ p; **inverse** ~p ⇒ ~q; **contrapositive** ~q ⇒ ~p (equivalent to the original).
7. **Quantifiers:** "for all" (∀) and "there exists" (∃); negation of "all" is "some … not", of "there exists" is "for all … not".
8. **Tautology:** always true; **contradiction:** always false.
9. Methods of proof: direct, contrapositive, contradiction, counter-example (to disprove).
10. "Or" can be inclusive (both allowed) or exclusive.

**Worked example.** Truth table of p ⇒ q: (T,T) → T; (T,F) → F; (F,T) → T; (F,F) → T.

**Worked example 2.** Statement: "If a number is divisible by 4, it is even." Converse: "If a number is even, it is divisible by 4" (false: 6). Contrapositive: "If a number is not even, it is not divisible by 4" (true).

**Worked example 3.** Negation of "All birds fly" is "Some bird does not fly".

**Common errors**
- Treating the converse as equivalent to the original.
- Negating "all" as "none".
- Calling an open sentence ("x + 2 = 5") a statement without specifying x.
- Saying p ⇒ q is false when p is false.

> **🧠 Mnemonic — converse, inverse, contrapositive**
> **"Converse Swaps, Inverse Negates, Contrapositive Does Both"**
> Converse — swap: q ⇒ p
> Inverse — negate both: ~p ⇒ ~q
> Contrapositive — swap and negate: ~q ⇒ ~p
> *Why it sticks:* only the contrapositive (both moves) is logically the same as the original.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | union vs intersection symbols | "U for Union, ∩ is the Cap on a head (inter-section = common)" | ∪ — looks like the letter U = Union (all together); ∩ — like an arch where two things meet = Intersection (only common) |
| 2 | domain, codomain, range | "DCR: Dates, Choices, Results" | D — Domain: inputs (the Dates you may pick); C — Codomain: the whole set of allowed outputs (all Choices); R — Range: outputs actually Reached (Results) |
| 3 | signs in the four quadrants (ASTC) | ASTC — "All Silver Tea Cups" | A — All positive (quadrant I); S — Sin (and cosec) positive (quadrant II); T — Tan (and cot) positive (quadrant III); C — Cos (and sec) positive (quadrant IV) |
| 4 | right-triangle ratios (SOH-CAH-TOA) | SOH-CAH-TOA | SOH — Sin = Opposite / Hypotenuse; CAH — Cos = Adjacent / Hypotenuse; TOA — Tan = Opposite / Adjacent |
| 5 | sin values at 0°, 30°, 45°, 60°, 90° | √0, √1, √2, √3, √4, each over 2 | sin 0° = √0/2 = 0; sin 30° = √1/2 = 1/2; sin 45° = √2/2; sin 60° = √3/2; sin 90° = √4/2 = 1; (cos uses the same list in reverse order) |
| 6 | compound-angle formulas | "Sin: Sin-Cos, Cos-Sin (same sign); Cos: Cos-Cos, Sin-Sin (opposite sign)" | sin(A+B) = sinA cosB + cosA sinB (same sign kept); cos(A+B) = cosA cosB − sinA sinB (sign flips) |
| 7 | which rule to use | "AAS/ASA → Sine; SAS/SSS → Cosine" | Sine rule — when you know an angle and its opposite side pair; Cosine rule — when the known sides enclose the angle, or all three sides are known |
| 8 | AP vs GP | "AP adds, GP grows (multiplies)" | A-P — Arithmetic: add the same d each step; G-P — Geometric: multiply by the same r each step |
| 9 | sums of powers of natural numbers | "Half, Sixth, Square-of-half" | Σn = ½ n(n+1); Σn² = ⅙ n(n+1)(2n+1); Σn³ = (½ n(n+1))² |
| 10 | powers of i | "i, −1, −i, 1 — IMIO cycle" | i¹ = i; i² = −1; i³ = −i; i⁴ = 1; then it repeats every 4 |
| 11 | nature of roots | "D positive: two; D zero: one; D negative: none (real)" | D > 0 — two real roots; D = 0 — one repeated root; D < 0 — no real roots (complex pair) |
| 12 | steps of induction | "Domino: First falls, each knocks the next" | Basis — first domino falls (P(1)); Hypothesis — assume the k-th falls; Step — then the (k+1)-th falls too |
| 13 | permutation vs combination | "PIN = Permutation, Panel = Combination" | Permutation — Position/order matters, like a PIN code; Combination — Choice only, like picking a panel or team |
| 14 | general term | "r+1 term, r on b" | Tᵣ₊₁ — the term number is one more than the power r; r — power of the second quantity b; n − r — power of the first quantity a |
| 15 | section formula | "Cross-multiply: m goes with the far point" | m : n — m multiplies x₂ (the point near n), n multiplies x₁ |
| 16 | slope conditions | "Parallel same, perpendicular flips and negates" | Parallel — m₁ = m₂; Perpendicular — m₂ = −1/m₁ |
| 17 | centre and radius from general form | "Minus half the coefficient, root of g² + f² − c" | Centre = (−g, −f) = (−½ coeff of x, −½ coeff of y); r = √(g² + f² − c) |
| 18 | eccentricity of conics | "E = 0 circle, E < 1 ellipse, E = 1 parabola, E > 1 hyperbola" | C, E, P, H in increasing order of e: "Cats Eat Pink Hay"; C — Circle (e = 0); E — Ellipse (0 < e < 1); P — Parabola (e = 1); H — Hyperbola (e > 1) |
| 19 | steps of standard deviation | "MDSAR — Mean, Deviations, Square, Average, Root" | M — find the Mean; D — Deviations from mean; S — Square them; A — Average the squares (variance); R — take the Root (SD) |
| 20 | mutually exclusive vs exhaustive | "Exclusive = no overlap; Exhaustive = no gap" | Mutually exclusive — events cannot occur together; Exhaustive — together they cover the whole sample space |
| 21 | probability of events | "Favourable over Total; OR adds, AND multiplies" | P(E) = Favourable / Total; OR (union) — add, minus the overlap; AND (independent) — multiply |
| 22 | matrix multiplication | "Row by Column — RC (like the cola)" | R — take a Row of the first matrix; C — multiply with a Column of the second, add the products |
| 23 | sign pattern of cofactors | "Chessboard: + − + / − + − / + − +" | Position (i, j) sign = (−1)^(i+j); top-left is + |
| 24 | inverse of a 2 × 2 matrix | "Swap a and d, negate b and c, divide by determinant" | [[a, b],[c, d]] → [[d, −b],[−c, a]] ÷ (ad − bc) |
| 25 | equivalence relation | RST — "Really Stable Table" | R — Reflexive; S — Symmetric; T — Transitive |
| 26 | principal value ranges | "Sin, Tan, Cosec go around zero; Cos, Cot, Sec stay up top" | sin⁻¹, tan⁻¹, cosec⁻¹ — range straddles zero (−π/2 to π/2); cos⁻¹, cot⁻¹, sec⁻¹ — range lies in 0 to π |
| 27 | conditions of continuity | "LRV — Left = Right = Value" | L — left-hand limit; R — right-hand limit; V — the Value f(a) |
| 28 | quotient rule | "Low d-High minus High d-Low, over Low squared" | Low = denominator v, High = numerator u; (v·u′ − u·v′)/v² |
| 29 | "co" functions have a minus sign | "Co-functions are negative" | cos → −sin; cot → −cosec²; cosec → −cosec cot; (cos⁻¹ and cot⁻¹ also carry a minus sign) |
| 30 | derivative of aˣ and logₐ x | "Exponential multiplies by ln a; log divides by x ln a" | aˣ → aˣ · ln a; logₐ x → 1/(x · ln a) |
| 31 | second derivative test | "Positive = Pit (min), Negative = Peak (max)" | f″ > 0 — curve opens like a cup, minimum; f″ < 0 — hill, maximum |
| 32 | choosing u in integration by parts (ILATE) | ILATE | I — Inverse trigonometric; L — Logarithmic; A — Algebraic; T — Trigonometric; E — Exponential |
| 33 | Fundamental Theorem | "Top minus bottom" | ∫ₐᵇ f dx = F(upper limit b) − F(lower limit a) |
| 34 | order and degree | "Order = highest derivative; degree = its power" | Order — how many primes (d²y/dx² → 2); Degree — the exponent on that highest derivative |
| 35 | points on axes and planes | "Axis: two zeros; Plane: one zero" | On an axis — two coordinates are 0; On a coordinate plane — one coordinate is 0 |
| 36 | cross product of unit vectors | "i-j-k cycle: forward gives plus, backward gives minus" | i × j = k; j × k = i; k × i = j (cyclic forward is +); j × i = −k; k × j = −i; i × k = −j |
| 37 | equation of a plane | "abc is the normal, d is the leftover" | (a, b, c) — direction ratios of the normal; d — constant fixing the position |
| 38 | direction cosines | "l² + m² + n² = 1 — LMN squares to one" | l, m, n — cosines of the angles with the x, y, z axes; Their squares always add to 1 |
| 39 | steps of the graphical method | "DSCE — Draw, Shade, Corners, Evaluate" | D — Draw the constraint lines; S — Shade the feasible region; C — find the Corner points; E — Evaluate Z at each corner |
| 40 | converse, inverse, contrapositive | "Converse Swaps, Inverse Negates, Contrapositive Does Both" | Converse — swap: q ⇒ p; Inverse — negate both: ~p ⇒ ~q; Contrapositive — swap and negate: ~q ⇒ ~p |

---

## Sources
- NIOS Senior Secondary Mathematics (311), Books 1 and 2 (official lesson list: 38 lessons) as listed in `../NIOS_Class-11_Science-PCM.md` section 3.1.
- Content follows standard NCERT-aligned senior-secondary mathematics for each lesson title; exact NIOS sub-content not independently verified (see the notice at the top).
- Parent syllabus file: `../NIOS_Class-11_Science-PCM.md`.
