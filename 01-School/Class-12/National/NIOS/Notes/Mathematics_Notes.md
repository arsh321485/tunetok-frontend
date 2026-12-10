---
notes_for: school|NIOS|Class-12|Science-PCM
board: NIOS
level: Class 12 (Senior Secondary)
subject: Mathematics (311)
textbook: NIOS self-learning material, Mathematics (311) Senior Secondary Course, Books 1-2
session: 2026-27
mnemonic_count: 26
last_written: 2026-10-15
---

# NIOS Class 12 Science (PCM) — Mathematics (311): Complete Study Notes

*Based on the syllabus in `../NIOS_Class-12_Science-PCM.md` (section 3.3) · Textbook: NIOS Mathematics (311), Senior Secondary Course, Books 1-2*

## How to use these notes

Ten modules (Units 1-10 here = Modules I-X) are covered in syllabus order; each semicolon-separated sub-topic of the parent syllabus has its own `###` heading. Formulas are in plain text. Mnemonics are in blockquotes marked with the brain symbol and are collected in the Master List at the end. Calculus is the heaviest module, so Unit 8 is the longest. Part 1 modules are assessed through TMA and Part 2 in the public examination (per the syllabus file).

> ⚠️ Unverified — The exact NIOS chapter-level content and notation of Mathematics (311) could not be checked against the self-learning books; the notes follow standard senior-secondary mathematics for the topics listed in the parent syllabus.

---

## Unit 1 — Sets, Relations and Functions

### 1.1 Sets and set operations

**Definition.** A **set** is a well-defined collection of objects (elements). Notation: x ∈ A (belongs), A ⊆ B (subset), ∅ (empty set), U (universal set).

**Key facts**
1. Representation: roster form {1,2,3}; set-builder form {x : x is a natural number < 4}.
2. Types: empty, singleton, finite, infinite, equal, equivalent, power set P(A) with 2^n elements if |A| = n.
3. Number sets: N ⊂ W ⊂ Z ⊂ Q ⊂ R.

**Rules**
- Union A ∪ B = {x : x ∈ A or x ∈ B}; Intersection A ∩ B = {x : x ∈ A and x ∈ B}; Difference A − B = {x : x ∈ A, x ∉ B}; Complement A′ = U − A.
- De Morgan: (A ∪ B)′ = A′ ∩ B′; (A ∩ B)′ = A′ ∪ B′.
- n(A ∪ B) = n(A) + n(B) − n(A ∩ B).

**Worked example.** A = {1,2,3,4}, B = {3,4,5}. A ∪ B = {1,2,3,4,5}; A ∩ B = {3,4}; A − B = {1,2}; n(A ∪ B) = 4 + 3 − 2 = 5. Verified.

**Common errors**
- Writing {∅} for the empty set (it has one element, so it is not empty).
- Confusing ∈ (element of) with ⊆ (subset of).

> **🧠 Mnemonic — Number-set chain**
> **NWZQR**
> N — Natural
> W — Whole
> Z — Integers (Zahlen)
> Q — Rational (Quotient)
> R — Real
> *Why it sticks:* each set sits inside the next, like nested boxes in alphabetical-ish order.

### 1.2 Venn diagrams

**Definition.** A **Venn diagram** represents sets as regions (usually circles) inside a rectangle that stands for the universal set U.

**Key facts**
1. Overlap of circles = intersection; total shaded area of both = union.
2. For three sets: n(A ∪ B ∪ C) = n(A) + n(B) + n(C) − n(A∩B) − n(B∩C) − n(A∩C) + n(A∩B∩C).

**Worked example.** In a class of 60, 35 like tea, 30 like coffee, 10 like both. Neither = 60 − (35 + 30 − 10) = 60 − 55 = 5.

**Common errors**
- Forgetting to subtract the overlap, which counts it twice.
- Forgetting the region outside all circles (inside the rectangle).

### 1.3 Cartesian products

**Definition.** The **Cartesian product** A × B = {(a, b) : a ∈ A, b ∈ B}, the set of all ordered pairs.

**Key facts**
1. (a, b) = (c, d) iff a = c and b = d; order matters, so A × B ≠ B × A in general.
2. n(A × B) = n(A) · n(B).
3. A × ∅ = ∅.

**Worked example.** A = {1,2}, B = {x,y,z}: A × B has 2 × 3 = 6 pairs: (1,x),(1,y),(1,z),(2,x),(2,y),(2,z).

**Common errors**
- Treating (a,b) as unordered; (1,2) ≠ (2,1).

### 1.4 Relations and their types

**Definition.** A **relation** R from A to B is a subset of A × B. If (a,b) ∈ R we write a R b. Domain = set of first elements; range = set of second elements; codomain = B.

**Key facts**
1. Number of relations from A to B = 2^(n(A)·n(B)).
2. **Reflexive**: (a,a) ∈ R for every a. **Symmetric**: (a,b) ∈ R ⇒ (b,a) ∈ R. **Transitive**: (a,b),(b,c) ∈ R ⇒ (a,c) ∈ R.
3. A relation that is reflexive, symmetric and transitive is an **equivalence relation**; it partitions the set into equivalence classes.
4. Other types: empty, universal, identity, inverse relation R⁻¹ = {(b,a) : (a,b) ∈ R}.

**Worked example.** On Z, R = {(a,b) : a − b is divisible by 3}. Reflexive: a − a = 0 divisible. Symmetric: if 3 | (a−b) then 3 | (b−a). Transitive: a−b = 3m, b−c = 3n ⇒ a−c = 3(m+n). So R is an equivalence relation.

**Common errors**
- Checking symmetry or transitivity only for one example; it must hold for all elements.
- Forgetting that a relation like "<" is transitive but neither reflexive nor symmetric.

> **🧠 Mnemonic — Three properties of an equivalence relation**
> **RST**
> R — Reflexive
> S — Symmetric
> T — Transitive
> *Why it sticks:* "RST" are consecutive letters of the alphabet, easy to recall in order.

### 1.5 Functions, domain, range, composition, inverse

**Definition.** A **function** f : A → B is a relation in which every element of A has exactly one image in B. A is the **domain**, B the **codomain**, and the set of actual images f(A) the **range**.

**Key facts**
1. Vertical-line test: a graph is a function iff no vertical line cuts it twice.
2. **Composition**: (g∘f)(x) = g(f(x)); generally g∘f ≠ f∘g; composition is associative.
3. **Inverse**: f⁻¹ exists iff f is one-one and onto (bijective); f⁻¹(f(x)) = x; graph of f⁻¹ is the reflection of f in y = x.
4. (g∘f)⁻¹ = f⁻¹∘g⁻¹.

**Worked example.** f(x) = 2x + 3, g(x) = x². (g∘f)(x) = (2x+3)²; (f∘g)(x) = 2x² + 3 — different. Inverse of f: y = 2x+3 ⇒ x = (y−3)/2, so f⁻¹(x) = (x−3)/2.

**Common errors**
- Writing g∘f when f∘g is meant; the inner function acts first.
- Treating f⁻¹(x) as 1/f(x).

### 1.6 Types of functions

**Definition.** Functions are classified by how they map elements.

**Key facts**
1. **One-one (injective)**: different inputs give different outputs.
2. **Onto (surjective)**: range = codomain.
3. **Bijective**: both one-one and onto.
4. If |A| = m, |B| = n: number of functions = n^m; one-one functions = nPm (m ≤ n); bijections (m = n) = n!.
5. Standard functions: constant, identity, modulus |x|, signum, greatest integer [x], polynomial, rational, exponential, logarithmic. Even: f(−x) = f(x); odd: f(−x) = −f(x).

**Worked example.** f : R → R, f(x) = x². f(2) = f(−2) = 4 so not one-one; negative numbers have no pre-image so not onto. Restricted to f : [0,∞) → [0,∞) it is bijective.

**Common errors**
- Declaring a function onto without checking the stated codomain.

> **🧠 Mnemonic — Injective / surjective / bijective**
> **"In-ject = IN once; Sur = ALL covered"**
> Injective — each output is hit by at most one input (one-one)
> Surjective — every codomain element is hit (onto)
> Bijective — both
> *Why it sticks:* "sur" sounds like "sure all are reached"; "bi" means two conditions.

---

## Unit 2 — Sequences and Series

### 2.1 AP and GP

**Definition.** An **arithmetic progression (AP)** has constant difference d between consecutive terms; a **geometric progression (GP)** has constant ratio r.

**Key facts**
1. AP: a_n = a + (n−1)d; S_n = n/2 [2a + (n−1)d] = n/2 (a + l).
2. GP: a_n = a·r^(n−1); S_n = a(r^n − 1)/(r − 1) for r ≠ 1 (use a(1 − r^n)/(1 − r) when r < 1).
3. Three terms in AP: a−d, a, a+d. Three in GP: a/r, a, ar.
4. Sum of first n natural numbers = n(n+1)/2.

**Worked example.** AP 3, 7, 11, ...: a = 3, d = 4. a_10 = 3 + 9·4 = 39. S_10 = 10/2 [6 + 36] = 210. GP 2, 6, 18: r = 3, S_5 = 2(3⁵ − 1)/2 = 242.

**Common errors**
- Using n instead of n−1 in the nth term.
- Using the S_n formula for r < 1 with sign reversed.

> **🧠 Mnemonic — AP vs GP**
> **"A-dd, G-ross (multiply)"**
> AP — Add a constant difference
> GP — multiply by a constant ratio (Grow by ×)
> *Why it sticks:* A = Add; G = Grow by multiplication.

### 2.2 Arithmetic and geometric means

**Definition.** The **arithmetic mean** of a and b is (a+b)/2; the **geometric mean** is √(ab) (a, b > 0).

**Key facts**
1. n AMs between a and b: common difference d = (b − a)/(n + 1).
2. n GMs between a and b: common ratio r = (b/a)^(1/(n+1)).
3. AM ≥ GM, with equality iff a = b. Also, GM² = AM × HM.

**Worked example.** Insert 3 AMs between 2 and 18: d = (18−2)/4 = 4, so terms 6, 10, 14.

**Common errors**
- Using n instead of n+1 in the denominator or exponent.

### 2.3 Sum to n terms and to infinity

**Definition.** The sum to infinity of a GP is the limit of S_n as n → ∞ when it converges.

**Key facts**
1. S_∞ = a/(1 − r), valid only if |r| < 1.
2. For |r| ≥ 1 the infinite GP does not have a finite sum.
3. Recurring decimals can be expressed using S_∞.

**Worked example.** 0.333... = 3/10 + 3/100 + ... : a = 0.3, r = 0.1, S_∞ = 0.3/0.9 = 1/3.

**Common errors**
- Applying S_∞ when |r| ≥ 1.

### 2.4 Special series

**Definition.** Series whose sums have standard closed forms.

**Key facts**
1. Σn = n(n+1)/2.
2. Σn² = n(n+1)(2n+1)/6.
3. Σn³ = [n(n+1)/2]²  (= (Σn)²).
4. Arithmetico-geometric and telescoping series (e.g. 1/(n(n+1)) = 1/n − 1/(n+1)) are summed by manipulation.

**Worked example.** 1² + 2² + ... + 10² = 10·11·21/6 = 385. Also Σ_{n=1}^{4} 1/(n(n+1)) = 1 − 1/5 = 4/5.

**Common errors**
- Dropping the factor 1/6 or squaring incorrectly in Σn³.

> **🧠 Mnemonic — Three sum formulas**
> **"n, n², n³ → 2, 6, square"**
> Σn — divide by 2: n(n+1)/2
> Σn² — divide by 6: n(n+1)(2n+1)/6
> Σn³ — square of Σn
> *Why it sticks:* denominators climb 2, 6; the cube is simply the square of the first.

### 2.5 Binomial theorem for positive integral index

**Definition.** For positive integer n: (a + b)^n = Σ_{r=0}^{n} nCr · a^(n−r) · b^r.

**Key facts**
1. There are n + 1 terms; the powers of a decrease and of b increase, total degree n.
2. nCr = n!/(r!(n−r)!); nCr = nC(n−r).
3. Sum of coefficients (put a = b = 1) = 2^n; (1+x)^n coefficients are rows of Pascal's triangle.
4. Σ nCr (even r) = Σ nCr (odd r) = 2^(n−1).

**Worked example.** (x + 2)^4 = x⁴ + 4·x³·2 + 6·x²·4 + 4·x·8 + 16 = x⁴ + 8x³ + 24x² + 32x + 16.

**Common errors**
- Forgetting to raise the coefficient inside b to the power r (e.g. (2x)^r).
- Sign errors in (a − b)^n: signs alternate.

### 2.6 General and middle terms

**Definition.** The **general term** of (a + b)^n is T_(r+1) = nCr · a^(n−r) · b^r.

**Key facts**
1. If n is even, there is one middle term: T_(n/2 + 1).
2. If n is odd, there are two middle terms: T_((n+1)/2) and T_((n+3)/2).
3. Term independent of x: set the power of x to zero in T_(r+1) and solve for r.

**Worked example.** Middle term of (x + y)^6: n even so T_4 = 6C3 x³ y³ = 20x³y³. Coefficient of x² in (1+x)^5: 5C2 = 10.

**Common errors**
- Writing T_r instead of T_(r+1) for the term with nCr.

> **🧠 Mnemonic — Middle term count**
> **"Even: One; Odd: Two"**
> n even — one middle term T_(n/2+1)
> n odd — two middle terms
> *Why it sticks:* odd count of terms (n+1 odd when n even) has a single centre; an even count has a pair.

---

## Unit 3 — Algebra-I

### 3.1 Complex numbers and their algebra

**Definition.** A **complex number** is z = a + ib with a, b real and i² = −1. a = Re(z), b = Im(z).

**Key facts**
1. i⁴ = 1; i^n repeats with period 4 (i, −1, −i, 1).
2. Conjugate z̄ = a − ib; modulus |z| = √(a²+b²); z·z̄ = |z|².
3. Division: z₁/z₂ = z₁·z̄₂ / |z₂|².
4. Polar form: z = r(cos θ + i sin θ), r = |z|, θ = arg z; Argand plane shows z as the point (a, b).
5. |z₁z₂| = |z₁||z₂|; triangle inequality |z₁+z₂| ≤ |z₁|+|z₂|.

**Worked example.** (2 + 3i)/(1 − i) = (2+3i)(1+i)/2 = (2 + 2i + 3i + 3i²)/2 = (−1 + 5i)/2. Modulus of 3 + 4i = 5; arg = tan⁻¹(4/3).

**Common errors**
- Writing i² = 1.
- Taking arg without checking the quadrant.

### 3.2 Quadratic equations

**Definition.** A **quadratic equation** is ax² + bx + c = 0, a ≠ 0.

**Key facts**
1. Roots: x = [−b ± √(b² − 4ac)] / 2a.
2. Discriminant D = b² − 4ac: D > 0 two distinct real roots; D = 0 equal real roots; D < 0 two conjugate complex roots.
3. Sum of roots = −b/a; product = c/a. Equation with roots α, β: x² − (α+β)x + αβ = 0.
4. If D is a perfect square (rational coefficients) roots are rational.

**Worked example.** x² − 5x + 6 = 0: D = 25 − 24 = 1 > 0; x = (5 ± 1)/2 = 3, 2. Sum 5 = −(−5)/1, product 6 = 6/1.

**Common errors**
- Losing the minus sign in −b.
- Forgetting a ≠ 0 or the 2a denominator for both terms.

> **🧠 Mnemonic — Nature of roots**
> **"D positive: Two; zero: One (twice); negative: None (real)"**
> D > 0 — two real distinct roots
> D = 0 — one repeated real root
> D < 0 — no real roots (complex pair)
> *Why it sticks:* the sign of D simply counts the real roots 2, 1, 0.

### 3.3 Linear inequalities

**Definition.** A **linear inequality** relates linear expressions with <, >, ≤ or ≥.

**Key facts**
1. Adding/subtracting the same number keeps the sign; multiplying or dividing by a negative number **reverses** the sign.
2. Solution of one variable is an interval on the number line; open circle for strict, closed for inclusive.
3. For two variables, the solution is a half-plane; the boundary line is dashed for strict inequalities. Test with the origin.
4. |x| < a ⇔ −a < x < a; |x| > a ⇔ x < −a or x > a.

**Worked example.** −3x + 5 ≤ 11 ⇒ −3x ≤ 6 ⇒ x ≥ −2 (sign reversed). Solution [−2, ∞).

**Common errors**
- Not reversing the sign on division by a negative.

### 3.4 Permutations and combinations

**Definition.** A **permutation** is an ordered arrangement; a **combination** is an unordered selection.

**Key facts**
1. Fundamental principle: multiplication (tasks in sequence) and addition (alternative tasks).
2. nPr = n!/(n−r)!; nCr = n!/(r!(n−r)!) = nPr/r!.
3. Arrangements of n objects with repeats: n!/(p!q!r!...). Circular arrangements: (n−1)!.
4. nCr + nC(r−1) = (n+1)Cr; 0! = 1.

**Worked example.** Letters of "LEVEL": 5!/(2!·2!) = 30. Choosing a committee of 3 from 8: 8C3 = 56.

**Common errors**
- Using permutations when order does not matter (or the reverse).
- Forgetting division for identical objects.

> **🧠 Mnemonic — Permutation vs Combination**
> **"P = Position matters; C = Committee (Choose)"**
> P — Permutation: order/position matters
> C — Combination: only choosing, like a committee
> *Why it sticks:* a committee ignores seating order.

### 3.5 Determinants and matrices

**Definition.** A **matrix** is a rectangular array of numbers with m rows and n columns. The **determinant** is a scalar defined for a square matrix.

**Key facts**
1. Types: row, column, square, diagonal, scalar, identity I, zero, symmetric (A = Aᵀ), skew-symmetric (A = −Aᵀ).
2. Addition: same order, add entry-wise. Product AB defined only if columns of A = rows of B; AB ≠ BA generally.
3. 2×2: |a b; c d| = ad − bc. 3×3 by expansion along a row with signs + − +.
4. (AB)ᵀ = BᵀAᵀ.

**Worked example.** A = [1 2; 3 4], B = [0 1; 1 0]. AB = [1·0+2·1, 1·1+2·0; 3·0+4·1, 3·1+4·0] = [2 1; 4 3]. |A| = 4 − 6 = −2.

**Common errors**
- Assuming AB = BA.
- Wrong cofactor signs in a 3×3 expansion.

### 3.6 Solution of linear systems

**Definition.** A **system of linear equations** is solved by finding values satisfying all equations simultaneously.

**Key facts**
1. Methods: substitution, elimination, Cramer's rule.
2. Cramer's rule (2 unknowns): x = D_x/D, y = D_y/D, where D ≠ 0.
3. D ≠ 0: unique solution. D = 0: no solution or infinitely many (check D_x, D_y).

**Worked example.** 2x + y = 5, x − y = 1. D = |2 1; 1 −1| = −3; D_x = |5 1; 1 −1| = −6; D_y = |2 5; 1 1| = −3. x = 2, y = 1.

**Common errors**
- Replacing the wrong column when forming D_x or D_y.

---

## Unit 4 — Coordinate Geometry

### 4.1 Straight lines — slope, forms, distance, angle between lines

**Definition.** The **slope** of a line is m = tan θ = (y₂ − y₁)/(x₂ − x₁), where θ is the inclination from the positive x-axis.

**Key facts**
1. Forms: slope-intercept y = mx + c; point-slope y − y₁ = m(x − x₁); two-point; intercept x/a + y/b = 1; general Ax + By + C = 0 (slope −A/B).
2. Distance between points: √[(x₂−x₁)² + (y₂−y₁)²]. Section formula (internal, m:n): ((mx₂+nx₁)/(m+n), (my₂+ny₁)/(m+n)).
3. Distance of (x₁,y₁) from Ax+By+C = 0: |Ax₁+By₁+C| / √(A²+B²).
4. Angle between lines: tan θ = |(m₁ − m₂)/(1 + m₁m₂)|. Parallel: m₁ = m₂; perpendicular: m₁m₂ = −1.

**Worked example.** Line through (1,2) and (3,6): m = 4/2 = 2; equation y − 2 = 2(x − 1) ⇒ y = 2x. Distance of (0,5) from 2x − y = 0: |−5|/√5 = √5.

**Common errors**
- Forgetting the modulus in the distance formula.
- Using m₁m₂ = 1 for perpendicular lines.

> **🧠 Mnemonic — Line forms**
> **"SPITG"**
> S — Slope-intercept
> P — Point-slope (and two-Point)
> I — Intercept form
> T — Two-point
> G — General form
> *Why it sticks:* a short nonsense word listing the five forms.

### 4.2 Circles

**Definition.** A **circle** is the locus of points at a fixed distance (radius) from a fixed point (centre).

**Key facts**
1. Standard: (x − h)² + (y − k)² = r²; centre (h, k). At origin: x² + y² = r².
2. General: x² + y² + 2gx + 2fy + c = 0; centre (−g, −f); radius √(g² + f² − c).
3. A point lies outside, on, or inside according to whether (distance to centre)² is >, =, < r².
4. Tangent at (x₁,y₁) on x²+y²=r²: xx₁ + yy₁ = r².

**Worked example.** x² + y² − 6x + 4y − 12 = 0: g = −3, f = 2, c = −12; centre (3, −2); r = √(9 + 4 + 12) = 5.

**Common errors**
- Taking centre as (g, f) instead of (−g, −f).

### 4.3 Parabola, ellipse and hyperbola — standard equations and properties

**Definition.** Conics are the loci of points whose distance from a focus bears a constant ratio e (eccentricity) to the distance from a directrix: parabola e = 1, ellipse e < 1, hyperbola e > 1.

**Key facts**

| Conic | Equation | Focus | Key features |
|---|---|---|---|
| Parabola | y² = 4ax | (a, 0) | directrix x = −a; latus rectum 4a; axis y = 0 |
| Ellipse | x²/a² + y²/b² = 1 (a > b) | (±ae, 0) | b² = a²(1 − e²); major axis 2a; latus rectum 2b²/a |
| Hyperbola | x²/a² − y²/b² = 1 | (±ae, 0) | b² = a²(e² − 1); transverse axis 2a; asymptotes y = ±(b/a)x |

1. Ellipse: sum of focal distances = 2a. Hyperbola: difference of focal distances = 2a.
2. Other parabola orientations: x² = 4ay, y² = −4ax, x² = −4ay.

**Worked example.** y² = 12x: 4a = 12, a = 3; focus (3, 0), directrix x = −3, latus rectum 12. Ellipse x²/25 + y²/9 = 1: a = 5, b = 3, e = √(1 − 9/25) = 4/5, foci (±4, 0).

**Common errors**
- Mixing the ellipse and hyperbola relations (b² = a²(1−e²) versus a²(e²−1)).
- Taking the latus rectum of the parabola as a rather than 4a.

> **🧠 Mnemonic — Eccentricity of conics**
> **"PEH: 1, less, more"**
> P — Parabola e = 1
> E — Ellipse e < 1
> H — Hyperbola e > 1
> *Why it sticks:* the order P-E-H goes along the number line: equal, below, above.

---

## Unit 5 — Statistics and Probability

### 5.1 Measures of dispersion — range, mean deviation, variance, standard deviation

**Definition.** **Dispersion** measures how spread out data are around a central value.

**Key facts**
1. Range = maximum − minimum.
2. Mean deviation about a: MD = Σ|x_i − a| / n (or Σf|x−a|/Σf); a is usually the mean or the median.
3. Variance σ² = Σ(x_i − x̄)²/n = Σx²/n − (x̄)². Standard deviation σ = √variance.
4. Coefficient of variation CV = (σ/x̄) × 100; lower CV = more consistent.
5. Adding a constant leaves σ unchanged; multiplying by k multiplies σ by |k|.

**Worked example.** Data 2, 4, 6, 8: x̄ = 5; deviations −3, −1, 1, 3; squares 9, 1, 1, 9 sum 20. Variance = 5, σ = √5 ≈ 2.24. MD about mean = (3+1+1+3)/4 = 2. Range = 6.

**Common errors**
- Forgetting the square root to get SD from variance.
- Dividing by n−1 when the course formula divides by n.

> **🧠 Mnemonic — Order of calculation for SD**
> **"M-D-S-M-R"**
> M — find the Mean
> D — find Deviations
> S — Square them
> M — take the Mean of squares (variance)
> R — Root it (SD)
> *Why it sticks:* SD is literally "root-mean-square deviation" read backwards.

### 5.2 Random experiments and events

**Definition.** A **random experiment** has more than one possible outcome and the result cannot be predicted in advance. The set of all outcomes is the **sample space S**; an **event** is a subset of S.

**Key facts**
1. Types of events: simple, compound, sure (S), impossible (∅), complementary (E′), mutually exclusive (E ∩ F = ∅), exhaustive (union = S), independent.
2. Events "A or B" = A ∪ B; "A and B" = A ∩ B; "not A" = A′.

**Worked example.** Tossing two coins: S = {HH, HT, TH, TT}. Event "at least one head" = {HH, HT, TH}.

**Common errors**
- Confusing mutually exclusive (cannot occur together) with independent (one does not affect the other).

### 5.3 Classical and axiomatic probability

**Definition.** **Classical probability**: P(E) = n(E)/n(S) for equally likely outcomes. **Axiomatic probability** assigns P satisfying (i) P(E) ≥ 0, (ii) P(S) = 1, (iii) P(E ∪ F) = P(E) + P(F) for mutually exclusive E, F.

**Key facts**
1. 0 ≤ P(E) ≤ 1; P(∅) = 0; P(E′) = 1 − P(E).
2. Addition theorem: P(A ∪ B) = P(A) + P(B) − P(A ∩ B).
3. Odds in favour = P(E) : P(E′).

**Worked example.** Two dice thrown; P(sum = 7): favourable (1,6),(2,5),(3,4),(4,3),(5,2),(6,1) = 6 of 36 ⇒ 1/6.

**Common errors**
- Applying classical probability when outcomes are not equally likely.
- Adding probabilities of non-exclusive events without subtracting the overlap.

### 5.4 Conditional probability

**Definition.** The **conditional probability** of A given B (with P(B) > 0) is P(A|B) = P(A ∩ B)/P(B).

**Key facts**
1. Multiplication rule: P(A ∩ B) = P(A)·P(B|A) = P(B)·P(A|B).
2. A and B are **independent** iff P(A ∩ B) = P(A)·P(B), equivalently P(A|B) = P(A).
3. Total probability: P(B) = ΣP(E_i)·P(B|E_i) for a partition E_1...E_n.

**Worked example.** Two cards drawn without replacement from 52; P(both kings) = (4/52)(3/51) = 1/221.

**Common errors**
- Using P(A)P(B) for dependent events (e.g. without replacement).

### 5.5 Bayes' theorem

**Definition.** For a partition E_1,...,E_n of S and event A with P(A) > 0: P(E_i | A) = P(E_i)·P(A|E_i) / Σ_j P(E_j)·P(A|E_j).

**Key facts**
1. Used to revise a "prior" P(E_i) into a "posterior" P(E_i|A) after observing A.
2. Steps: list the partition; write priors and likelihoods; compute the total probability of A; divide.

**Worked example.** Bag I has 3 red, 2 black; bag II has 2 red, 4 black. A bag is chosen at random and a red ball drawn. P(I|red) = (1/2·3/5) / (1/2·3/5 + 1/2·2/6) = (3/10)/(3/10 + 1/6) = (9/30)/(9/30 + 5/30) = 9/14.

**Common errors**
- Dropping the prior probability of each bag.
- Using the numerator alone as the answer.

> **🧠 Mnemonic — Bayes workflow**
> **"P-L-T-D"**
> P — Priors
> L — Likelihoods
> T — Total probability
> D — Divide (term / total)
> *Why it sticks:* the four steps read as a short abbreviation in the order you write them.

### 5.6 Bernoulli trials and binomial distribution

**Definition.** **Bernoulli trials** are independent trials, each with only two outcomes (success p, failure q = 1 − p), with constant p. The number of successes X in n trials follows the **binomial distribution** B(n, p).

**Key facts**
1. P(X = r) = nCr · p^r · q^(n−r), r = 0, 1, ..., n.
2. Mean = np; variance = npq; SD = √(npq).
3. Probabilities are the terms of (q + p)^n and sum to 1.

**Worked example.** A fair coin tossed 4 times: P(exactly 2 heads) = 4C2 (1/2)² (1/2)² = 6/16 = 3/8. Mean = 4 × 1/2 = 2.

**Common errors**
- Using the formula when trials are not independent or p changes.

---

## Unit 6 — Algebra-II

### 6.1 Matrices and determinants at an advanced level

**Definition.** Beyond basic operations, matrices are studied through transpose, symmetric/skew-symmetric decomposition, adjoint and invertibility.

**Key facts**
1. Every square matrix A = ½(A + Aᵀ) + ½(A − Aᵀ): symmetric plus skew-symmetric.
2. |AB| = |A||B|; |kA| = k^n |A| for an n×n matrix; |Aᵀ| = |A|.
3. Singular matrix: |A| = 0; non-singular: |A| ≠ 0.
4. Minor M_ij: determinant after deleting row i, column j; cofactor C_ij = (−1)^(i+j) M_ij.

**Worked example.** For a 3×3 matrix with |A| = 4, |2A| = 2³·4 = 32.

**Common errors**
- Using |kA| = k|A|.

### 6.2 Inverse of a matrix

**Definition.** The **inverse** A⁻¹ of a square matrix satisfies AA⁻¹ = A⁻¹A = I; it exists iff |A| ≠ 0.

**Key facts**
1. A⁻¹ = adj(A)/|A|, where adj(A) is the transpose of the cofactor matrix.
2. For 2×2 [a b; c d]: A⁻¹ = (1/(ad − bc)) [d −b; −c a].
3. (AB)⁻¹ = B⁻¹A⁻¹; (Aᵀ)⁻¹ = (A⁻¹)ᵀ; A·adj A = |A| I.

**Worked example.** A = [2 1; 5 3]: |A| = 1; A⁻¹ = [3 −1; −5 2]. Check: AA⁻¹ = [6−5, −2+2; 15−15, −5+6] = I.

**Common errors**
- Forgetting to transpose the cofactor matrix.
- Reversing the order in (AB)⁻¹.

> **🧠 Mnemonic — 2×2 inverse**
> **"Swap, Negate, Divide"**
> Swap — interchange the diagonal entries a and d
> Negate — change the signs of b and c
> Divide — by the determinant ad − bc
> *Why it sticks:* three verbs applied in order.

### 6.3 Applications to systems of equations

**Definition.** A system AX = B (A the coefficient matrix) is solved with matrices.

**Key facts**
1. If |A| ≠ 0, the system is **consistent** with the unique solution X = A⁻¹B.
2. If |A| = 0 and adj(A)·B ≠ 0: inconsistent (no solution). If |A| = 0 and adj(A)·B = 0: consistent with infinitely many solutions (or none, check).
3. Homogeneous system AX = 0 always has the trivial solution; non-trivial solutions exist iff |A| = 0.

**Worked example.** x + y = 3, x − y = 1: A = [1 1; 1 −1], |A| = −2, A⁻¹ = (−1/2)[−1 −1; −1 1]. X = A⁻¹[3;1] = (−1/2)[−4; −2] = [2; 1]. So x = 2, y = 1.

**Common errors**
- Multiplying B by A⁻¹ on the wrong side (must be X = A⁻¹B).

> ⚠️ Unverified — The exact treatment of the singular case (adj(A)B test) in the NIOS books was not checked.

### 6.4 Properties of determinants

**Definition.** Rules that simplify evaluation of determinants.

**Key facts**
1. Interchanging two rows (or columns) changes the sign.
2. Two identical (or proportional) rows/columns give determinant 0; a zero row gives 0.
3. Multiplying one row by k multiplies the determinant by k.
4. Adding a multiple of one row to another leaves the value unchanged.
5. If each element of a row is a sum of two terms, the determinant splits into a sum of two determinants.
6. Area of a triangle with vertices (x₁,y₁),(x₂,y₂),(x₃,y₃) = ½ |det [x₁ y₁ 1; x₂ y₂ 1; x₃ y₃ 1]|; three points are collinear iff this determinant is 0.

**Worked example.** |1 2 3; 2 4 6; 7 8 9| = 0 because row 2 = 2 × row 1. Triangle (0,0),(4,0),(0,3): area = ½|4·3| = 6.

**Common errors**
- Forgetting the modulus for area.
- Thinking R₁ → R₁ + kR₂ changes the value (it does not), while R₁ → kR₁ does.

---

## Unit 7 — Relations and Functions (advanced)

### 7.1 Inverse trigonometric functions — domains, ranges, principal values, properties

**Definition.** Inverse trigonometric functions are defined by restricting each trig function to an interval on which it is bijective; the output is the **principal value**.

**Key facts**

| Function | Domain | Range (principal value) |
|---|---|---|
| sin⁻¹ x | [−1, 1] | [−π/2, π/2] |
| cos⁻¹ x | [−1, 1] | [0, π] |
| tan⁻¹ x | R | (−π/2, π/2) |
| cot⁻¹ x | R | (0, π) |
| sec⁻¹ x | R − (−1, 1) | [0, π] − {π/2} |
| cosec⁻¹ x | R − (−1, 1) | [−π/2, π/2] − {0} |

1. sin⁻¹(−x) = −sin⁻¹x; tan⁻¹(−x) = −tan⁻¹x; cos⁻¹(−x) = π − cos⁻¹x.
2. sin⁻¹x + cos⁻¹x = π/2; tan⁻¹x + cot⁻¹x = π/2.
3. tan⁻¹x + tan⁻¹y = tan⁻¹[(x + y)/(1 − xy)] for xy < 1.
4. 2tan⁻¹x = sin⁻¹[2x/(1+x²)] = tan⁻¹[2x/(1−x²)] (|x| < 1).
5. sin(sin⁻¹x) = x for x in [−1,1], but sin⁻¹(sin x) = x only for x in [−π/2, π/2].

**Worked example.** sin⁻¹(1/2) = π/6. cos⁻¹(−1/2) = π − π/3 = 2π/3. tan⁻¹1 + tan⁻¹2 = tan⁻¹[(1+2)/(1−2)] adjusted: since xy = 2 > 1, the sum = π + tan⁻¹(−3) = π − tan⁻¹3.

**Common errors**
- Writing sin⁻¹(sin 4π/3) = 4π/3; the principal value must lie in [−π/2, π/2].
- Reading sin⁻¹x as 1/sin x.

> **🧠 Mnemonic — Principal value ranges**
> **"Sine/Tan/Cosec in the right half-plane; Cos/Cot/Sec on top"**
> sin⁻¹, tan⁻¹, cosec⁻¹ — range between −π/2 and π/2
> cos⁻¹, cot⁻¹, sec⁻¹ — range between 0 and π
> *Why it sticks:* the "co-" functions (cos, cot, sec) pair up, all starting at 0.

### 7.2 Trigonometric equations

**Definition.** A **trigonometric equation** involves trig functions of an unknown angle and is true only for particular values; its **general solution** gives all of them.

**Key facts**
1. sin θ = sin α ⇒ θ = nπ + (−1)^n α.
2. cos θ = cos α ⇒ θ = 2nπ ± α.
3. tan θ = tan α ⇒ θ = nπ + α. (n is an integer.)
4. sin θ = 0 ⇒ θ = nπ; cos θ = 0 ⇒ θ = (2n+1)π/2; tan θ = 0 ⇒ θ = nπ.
5. sin²θ = sin²α ⇒ θ = nπ ± α; likewise for cos² and tan².

**Worked example.** Solve 2cos²θ − 3cos θ + 1 = 0: (2cosθ − 1)(cosθ − 1) = 0 ⇒ cosθ = 1/2 or 1. cosθ = 1/2 = cos(π/3) ⇒ θ = 2nπ ± π/3; cosθ = 1 ⇒ θ = 2nπ.

**Common errors**
- Giving only the principal solution instead of the general one.
- Cancelling a common factor such as sin θ (losing roots) instead of factorising.

> **🧠 Mnemonic — General solutions**
> **"Sine: nπ and (−1)^n; Cos: 2nπ ±; Tan: nπ +"**
> sin θ = sin α — θ = nπ + (−1)^n α
> cos θ = cos α — θ = 2nπ ± α
> tan θ = tan α — θ = nπ + α
> *Why it sticks:* sine alternates sign, cosine is even (±), tangent repeats every π.

---

## Unit 8 — Calculus

### 8.1 Limits and continuity

**Definition.** lim_{x→a} f(x) = L if f(x) approaches L as x approaches a from both sides (left-hand limit = right-hand limit = L). f is **continuous** at a if lim_{x→a} f(x) = f(a).

**Key facts**
1. Algebra of limits: limit of sum, product, quotient (denominator limit ≠ 0) equals the same operation on limits.
2. Standard limits: lim sin x / x = 1; lim (1 − cos x)/x² = 1/2; lim tan x / x = 1 (x → 0); lim (e^x − 1)/x = 1; lim ln(1+x)/x = 1; lim (a^x − 1)/x = ln a; lim (x^n − a^n)/(x − a) = n a^(n−1); lim (1 + 1/x)^x = e (x → ∞).
3. Three conditions for continuity at a: f(a) defined; limit exists; limit = f(a).
4. Polynomials, sin, cos, e^x are continuous everywhere; sums, products, compositions of continuous functions are continuous.
5. Types of discontinuity: removable, jump, infinite.

**Worked example.** lim_{x→0} sin 3x / x = 3 · lim sin 3x / 3x = 3. For f(x) = (x² − 4)/(x − 2), x ≠ 2, with f(2) = k: limit at 2 = 4, so f is continuous at 2 iff k = 4.

**Common errors**
- Substituting directly in a 0/0 form instead of factorising or using a standard limit.
- Using degrees in sin x / x = 1 (x must be in radians).

> **🧠 Mnemonic — Continuity test**
> **"D-L-E"**
> D — f(a) is Defined
> L — Limit exists (left = right)
> E — Equal: limit = f(a)
> *Why it sticks:* three checks in the order you do them.

### 8.2 Differentiability

**Definition.** f is **differentiable** at a if f′(a) = lim_{h→0} [f(a+h) − f(a)]/h exists (left and right derivatives equal).

**Key facts**
1. Differentiable ⇒ continuous; the converse is false (e.g. f(x) = |x| at 0 is continuous but not differentiable).
2. Geometrically, f′(a) is the slope of the tangent at x = a.
3. Corners, cusps, vertical tangents and discontinuities are points of non-differentiability.

**Worked example.** f(x) = |x| at 0: right derivative = lim_{h→0+} h/h = 1; left derivative = lim_{h→0−} (−h)/h = −1. They differ, so not differentiable at 0.

**Common errors**
- Assuming continuity guarantees differentiability.

### 8.3 Differentiation of composite, implicit, parametric, logarithmic and inverse-trigonometric functions

**Definition.** The **derivative** dy/dx is the rate of change of y with respect to x.

**Key facts**
1. Standard: d(x^n) = n x^(n−1); d(sin x) = cos x; d(cos x) = −sin x; d(tan x) = sec²x; d(sec x) = sec x tan x; d(e^x) = e^x; d(a^x) = a^x ln a; d(ln x) = 1/x.
2. Product rule: (uv)′ = u′v + uv′. Quotient rule: (u/v)′ = (u′v − uv′)/v².
3. **Chain rule (composite)**: dy/dx = (dy/du)(du/dx).
4. **Implicit**: differentiate both sides w.r.t. x, treating y as a function of x, then solve for dy/dx.
5. **Parametric** x = f(t), y = g(t): dy/dx = (dy/dt)/(dx/dt).
6. **Logarithmic**: for y = u^v or products/quotients of many factors, take ln first.
7. Inverse trig: d(sin⁻¹x) = 1/√(1−x²); d(cos⁻¹x) = −1/√(1−x²); d(tan⁻¹x) = 1/(1+x²); d(cot⁻¹x) = −1/(1+x²); d(sec⁻¹x) = 1/(|x|√(x²−1)); d(cosec⁻¹x) = −1/(|x|√(x²−1)).

**Worked example.** (i) y = sin(x²): dy/dx = cos(x²)·2x. (ii) x² + y² = 25: 2x + 2y y′ = 0 ⇒ y′ = −x/y. (iii) x = a cos t, y = a sin t: dy/dx = (a cos t)/(−a sin t) = −cot t. (iv) y = x^x: ln y = x ln x ⇒ y′/y = ln x + 1 ⇒ y′ = x^x (1 + ln x).

**Common errors**
- Omitting the inner derivative in the chain rule.
- Forgetting y′ in implicit differentiation of y terms.

> **🧠 Mnemonic — Derivatives of the "co" functions**
> **"Co-functions carry a minus"**
> cos x → −sin x
> cot x → −cosec²x
> cosec x → −cosec x cot x
> cos⁻¹x, cot⁻¹x, cosec⁻¹x — negative of their partner
> *Why it sticks:* every function starting with "co" has a negative derivative.

### 8.4 Second-order derivatives

**Definition.** The **second derivative** d²y/dx² = d/dx (dy/dx) is the derivative of the first derivative.

**Key facts**
1. Parametric: d²y/dx² = d/dt(dy/dx) ÷ (dx/dt).
2. It measures the rate of change of the slope (concavity): positive means concave up.
3. Used in the second derivative test for maxima/minima.

**Worked example.** y = x⁴ + 2x²: y′ = 4x³ + 4x; y″ = 12x² + 4.

**Common errors**
- Writing d²y/dx² as (dy/dx)².

### 8.5 Rolle's and mean-value theorems

**Definition.** **Rolle's theorem**: if f is continuous on [a,b], differentiable on (a,b) and f(a) = f(b), there is c in (a,b) with f′(c) = 0. **Lagrange's mean value theorem (MVT)**: if f is continuous on [a,b] and differentiable on (a,b), there exists c in (a,b) with f′(c) = [f(b) − f(a)]/(b − a).

**Key facts**
1. Rolle's is the special case of MVT with f(a) = f(b).
2. Geometrically, some tangent is parallel to the chord joining the endpoints (horizontal in Rolle's).
3. All three conditions (continuity, differentiability, equal ends) must be checked.

**Worked example.** f(x) = x² − 4x + 3 on [1,3]: f(1) = f(3) = 0, so Rolle's applies; f′(c) = 2c − 4 = 0 ⇒ c = 2 ∈ (1,3). MVT for f(x) = x² on [1,3]: slope = (9−1)/2 = 4; 2c = 4 ⇒ c = 2.

**Common errors**
- Applying the theorem to |x| on [−1,1] (not differentiable at 0).

> **🧠 Mnemonic — Conditions for Rolle's theorem**
> **"C-D-E"**
> C — Continuous on [a,b]
> D — Differentiable on (a,b)
> E — Equal end values f(a) = f(b)
> *Why it sticks:* three letters, same order as the hypotheses.

### 8.6 Applications — rate of change

**Definition.** dy/dx is the **rate of change** of y with respect to x; if both depend on time, dy/dt = (dy/dx)(dx/dt).

**Key facts**
1. Area of circle A = πr²: dA/dt = 2πr dr/dt. Sphere volume V = (4/3)πr³: dV/dt = 4πr² dr/dt; surface area S = 4πr².
2. Positive rate means increasing; negative means decreasing.

**Worked example.** Radius of a circle grows at 2 cm/s. At r = 5 cm, dA/dt = 2π·5·2 = 20π cm²/s.

**Common errors**
- Substituting the value of r before differentiating.

### 8.7 Applications — tangents and normals

**Definition.** The **tangent** at (x₁,y₁) touches the curve there with slope m = (dy/dx) at that point; the **normal** is perpendicular to the tangent.

**Key facts**
1. Tangent: y − y₁ = m(x − x₁). Normal: y − y₁ = −(1/m)(x − x₁).
2. Tangent is horizontal if m = 0; vertical if m is infinite (normal horizontal).
3. Angle between two curves = angle between their tangents at the point of intersection.

**Worked example.** Curve y = x² at (1,1): m = 2x = 2. Tangent: y − 1 = 2(x − 1) ⇒ y = 2x − 1. Normal: y − 1 = −½(x − 1).

**Common errors**
- Using the normal slope as m instead of −1/m.

### 8.8 Applications — increasing/decreasing functions

**Definition.** f is **increasing** on an interval if x₁ < x₂ ⇒ f(x₁) ≤ f(x₂) (strictly if <); **decreasing** if the inequality reverses.

**Key facts**
1. f′(x) > 0 on an interval ⇒ strictly increasing; f′(x) < 0 ⇒ strictly decreasing.
2. Find intervals: solve f′(x) = 0, mark critical points on the number line, test the sign in each interval.

**Worked example.** f(x) = x³ − 3x: f′ = 3(x² − 1) = 3(x − 1)(x + 1). f′ > 0 for x < −1 and x > 1 (increasing); f′ < 0 on (−1, 1) (decreasing).

**Common errors**
- Not testing the sign in each interval.

### 8.9 Applications — maxima and minima

**Definition.** A **local maximum** (minimum) is a point where f is greater (less) than all nearby values. **Critical points** satisfy f′(x) = 0 (or f′ undefined).

**Key facts**
1. First derivative test: f′ changes + to − at c: maximum; − to +: minimum; no change: neither (point of inflection).
2. Second derivative test: f′(c) = 0 and f″(c) < 0 ⇒ maximum; f″(c) > 0 ⇒ minimum; f″(c) = 0 ⇒ inconclusive.
3. Absolute extrema on [a,b]: compare f at critical points and the end points.
4. Optimisation: build a single-variable function (using constraint), differentiate, test.

**Worked example.** A rectangle of perimeter 40 m: l + w = 20, A = l(20 − l); A′ = 20 − 2l = 0 ⇒ l = 10; A″ = −2 < 0 ⇒ maximum; A = 100 m² (a square).

**Common errors**
- Skipping the second test and treating every f′ = 0 as an extremum (e.g. f = x³ at 0).
- Ignoring end points for absolute extrema.

> **🧠 Mnemonic — Second derivative test**
> **"Negative = Nod down (max); Positive = Pit (min)"**
> f″ < 0 — curve is a cap, maximum
> f″ > 0 — curve is a cup, minimum
> *Why it sticks:* a frowning face (negative) has a peak; a smile (positive) has a valley.

### 8.10 Indefinite integration by substitution, parts and partial fractions

**Definition.** The **indefinite integral** ∫ f(x) dx = F(x) + C where F′(x) = f(x); C is the constant of integration.

**Key facts**
1. Standard: ∫x^n dx = x^(n+1)/(n+1) + C (n ≠ −1); ∫1/x dx = ln|x| + C; ∫e^x dx = e^x + C; ∫a^x dx = a^x/ln a + C; ∫sin x = −cos x; ∫cos x = sin x; ∫sec²x = tan x; ∫cosec²x = −cot x; ∫sec x tan x = sec x; ∫1/(1+x²) = tan⁻¹x; ∫1/√(1−x²) = sin⁻¹x.
2. **Substitution**: put u = g(x), replace dx; useful when the integrand has the form f(g(x))g′(x). Also ∫f′(x)/f(x) dx = ln|f(x)| + C.
3. **Parts**: ∫u v dx = u∫v dx − ∫[u′ ∫v dx] dx. Choose u by the ILATE order (first in the list is u).
4. ∫e^x [f(x) + f′(x)] dx = e^x f(x) + C.
5. **Partial fractions** for rational functions: split P(x)/Q(x) into simpler fractions (linear factors: A/(x−a); repeated: A/(x−a) + B/(x−a)²; quadratic: (Ax+B)/(x²+bx+c)). Divide first if degree P ≥ degree Q.
6. Useful forms: ∫dx/(x²+a²) = (1/a)tan⁻¹(x/a); ∫dx/(x²−a²) = (1/2a) ln|(x−a)/(x+a)|; ∫dx/√(a²−x²) = sin⁻¹(x/a).

**Worked example.** (i) ∫2x cos(x²) dx: u = x², du = 2x dx ⇒ sin(x²) + C. (ii) ∫x e^x dx: u = x, v = e^x ⇒ x e^x − ∫e^x dx = e^x(x − 1) + C. (iii) ∫dx/((x−1)(x−2)) = ∫[1/(x−2) − 1/(x−1)] dx = ln|(x−2)/(x−1)| + C.

**Common errors**
- Forgetting + C.
- Choosing u badly in integration by parts (e.g. u = e^x with x² as v).

> **🧠 Mnemonic — Choosing u in integration by parts**
> **ILATE**
> I — Inverse trigonometric
> L — Logarithmic
> A — Algebraic
> T — Trigonometric
> E — Exponential
> *Why it sticks:* take as u whichever appears first in the word ILATE.

### 8.11 Definite integrals and properties

**Definition.** The **definite integral** ∫_a^b f(x) dx = F(b) − F(a) (Fundamental Theorem of Calculus), also the limit of Riemann sums.

**Key facts**
1. ∫_a^b f = −∫_b^a f; ∫_a^a f = 0.
2. ∫_a^b f(x)dx = ∫_a^c f + ∫_c^b f.
3. ∫_a^b f(x)dx = ∫_a^b f(a + b − x)dx.
4. ∫_0^a f(x)dx = ∫_0^a f(a − x)dx.
5. ∫_{−a}^{a} f dx = 2∫_0^a f dx if f is even; = 0 if f is odd.
6. ∫_0^{2a} f(x)dx = 2∫_0^a f(x)dx if f(2a − x) = f(x); 0 if f(2a − x) = −f(x).
7. When substituting, change the limits too.

**Worked example.** ∫_0^{π/2} sin x/(sin x + cos x) dx = I. Using property 4, I = ∫ cos x/(sin x + cos x) dx. Adding: 2I = ∫_0^{π/2} 1 dx = π/2, so I = π/4. Also ∫_1^2 x² dx = (8 − 1)/3 = 7/3.

**Common errors**
- Not changing limits after substitution.
- Applying the even/odd property to a function that is neither.

### 8.12 Area under curves

**Definition.** The area bounded by y = f(x), the x-axis and the lines x = a, x = b (with f ≥ 0) is ∫_a^b y dx.

**Key facts**
1. Area with respect to the y-axis: ∫_c^d x dy.
2. If the curve is below the x-axis, the integral is negative; take the modulus; split at the x-intercepts.
3. Area between curves y = f(x) and y = g(x), f ≥ g on [a,b]: ∫_a^b [f(x) − g(x)] dx.
4. Area of a circle x² + y² = a² = 4∫_0^a √(a² − x²) dx = πa².

**Worked example.** Area under y = x² from 0 to 3 = [x³/3]_0^3 = 9 sq units. Area between y = x and y = x² (intersect at 0,1) = ∫_0^1 (x − x²)dx = 1/2 − 1/3 = 1/6.

**Common errors**
- Adding signed areas that cancel instead of taking absolute values region by region.
- Swapping upper and lower curves.

### 8.13 Differential equations — order, degree, variable separable, homogeneous and linear first-order equations

**Definition.** A **differential equation** involves derivatives. The **order** is that of the highest derivative; the **degree** is the power of the highest-order derivative once the equation is a polynomial in derivatives (undefined if it is not).

**Key facts**
1. General solution has as many arbitrary constants as the order; a particular solution fixes them using initial conditions.
2. **Variable separable**: dy/dx = f(x)g(y) ⇒ ∫ dy/g(y) = ∫ f(x)dx + C.
3. **Homogeneous**: dy/dx = F(y/x); put y = vx, dy/dx = v + x dv/dx and separate.
4. **Linear first-order**: dy/dx + Py = Q (P, Q functions of x). Integrating factor IF = e^{∫P dx}; solution y·IF = ∫Q·IF dx + C. For dx/dy + Px = Q (functions of y), use IF = e^{∫P dy}.

**Worked example.** (i) dy/dx = xy: dy/y = x dx ⇒ ln|y| = x²/2 + C ⇒ y = A e^{x²/2}. (ii) dy/dx + y = e^{−x}... IF = e^x; y e^x = ∫1 dx = x + C ⇒ y = (x + C)e^{−x}. (iii) (d²y/dx²)³ + (dy/dx)² = 0 has order 2, degree 3.

**Common errors**
- Reading order and degree off the wrong term.
- Omitting the arbitrary constant or forgetting to multiply the right-hand side by the integrating factor.

> **🧠 Mnemonic — Solving first-order linear DE**
> **"P → IF → Q·IF"**
> P — read off the coefficient P
> IF — find e^{∫P dx}
> Q·IF — integrate Q times IF, then y·IF = that integral + C
> *Why it sticks:* the three pieces appear in the order you compute them.

---

## Unit 9 — Vectors and Three-Dimensional Geometry

### 9.1 Vectors, magnitude and direction

**Definition.** A **vector** has both magnitude and direction; a **scalar** has only magnitude. Position vector of P(x,y,z) is r = xi + yj + zk.

**Key facts**
1. Magnitude |r| = √(x² + y² + z²). Unit vector â = a/|a|.
2. Types: zero, unit, equal, negative, collinear (parallel), coinitial.
3. Vector AB = position vector of B − position vector of A.
4. Section formula (internal, m:n): r = (m b + n a)/(m + n); midpoint (a + b)/2.

**Worked example.** a = 3i + 4j − 12k: |a| = √(9 + 16 + 144) = 13; unit vector â = (3i + 4j − 12k)/13.

**Common errors**
- Treating a vector as a scalar and adding magnitudes.
- AB computed as A − B (sign reversed).

### 9.2 Addition and scalar multiplication

**Definition.** Vector addition follows the **triangle law** (AB + BC = AC) and the **parallelogram law**. Scalar multiple λa has magnitude |λ||a| and the direction of a if λ > 0, opposite if λ < 0.

**Key facts**
1. Addition is commutative and associative; a + (−a) = 0.
2. In components: (a₁i + a₂j + a₃k) + (b₁i + b₂j + b₃k) = (a₁+b₁)i + (a₂+b₂)j + (a₃+b₃)k.
3. a and b are collinear iff b = λa.
4. |a + b| ≤ |a| + |b|.

**Worked example.** a = 2i + j − k, b = i − 3j + 2k: a + b = 3i − 2j + k; 2a − b = 3i + 5j − 4k.

**Common errors**
- Subtracting only some components.

### 9.3 Scalar and vector products

**Definition.** **Scalar (dot) product**: a·b = |a||b| cos θ (a scalar). **Vector (cross) product**: a × b = |a||b| sin θ n̂ (a vector perpendicular to both, by the right-hand rule).

**Key facts**
1. a·b = a₁b₁ + a₂b₂ + a₃b₃; commutative. a ⊥ b ⇔ a·b = 0. a·a = |a|².
2. cos θ = a·b/(|a||b|). Projection of a on b = a·b/|b|.
3. a × b = det [i j k; a₁ a₂ a₃; b₁ b₂ b₃]; anti-commutative: a × b = −(b × a). a ∥ b ⇔ a × b = 0.
4. Area of parallelogram with adjacent sides a, b = |a × b|; area of triangle = ½|a × b|.
5. i·i = 1, i·j = 0; i × j = k, j × k = i, k × i = j.

**Worked example.** a = i + 2j + 3k, b = 2i − j + k. a·b = 2 − 2 + 3 = 3. a × b = i(2·1 − 3·(−1)) − j(1·1 − 3·2) + k(1·(−1) − 2·2) = 5i + 5j − 5k. Triangle area = ½√75 = 5√3/2.

**Common errors**
- Missing the minus sign on the j-component of the determinant.
- Using sin in the dot product or cos in the cross product.

> **🧠 Mnemonic — Dot vs Cross**
> **"Dot → Cos → Scalar; Cross → Sin → Vector"**
> Dot product — involves cos θ, gives a scalar
> Cross product — involves sin θ, gives a vector
> *Why it sticks:* D, C, S are in the order Dot-Cos-Scalar; the other product gets the remaining Sin and Vector.

> **🧠 Mnemonic — Cross products of unit vectors**
> **i → j → k → i (cyclic)**
> i × j = k
> j × k = i
> k × i = j (reverse order gives a minus)
> *Why it sticks:* going round the circle i-j-k forwards is positive, backwards is negative.

### 9.4 Direction cosines and ratios

**Definition.** If a line makes angles α, β, γ with the x, y, z axes, then l = cos α, m = cos β, n = cos γ are its **direction cosines**. Numbers a, b, c proportional to (l, m, n) are **direction ratios**.

**Key facts**
1. l² + m² + n² = 1.
2. From ratios a, b, c: l = a/√(a²+b²+c²), etc.
3. Direction ratios of the line through P(x₁,y₁,z₁) and Q(x₂,y₂,z₂): x₂−x₁, y₂−y₁, z₂−z₁.
4. Direction cosines of the axes: x (1,0,0), y (0,1,0), z (0,0,1).

**Worked example.** Ratios 2, −1, −2: √(4+1+4) = 3; direction cosines 2/3, −1/3, −2/3. Check: 4/9 + 1/9 + 4/9 = 1.

**Common errors**
- Treating direction ratios as direction cosines without normalising.

### 9.5 Equations of lines and planes in space

**Definition.** A **line** is determined by a point and a direction; a **plane** by a point and a normal vector.

**Key facts**
1. Line through a with direction b: r = a + λb. Cartesian: (x − x₁)/a = (y − y₁)/b = (z − z₁)/c.
2. Line through two points: (x − x₁)/(x₂−x₁) = (y − y₁)/(y₂−y₁) = (z − z₁)/(z₂−z₁).
3. Plane with normal n through point a: (r − a)·n = 0; Cartesian: A(x − x₁) + B(y − y₁) + C(z − z₁) = 0, i.e. Ax + By + Cz + D = 0 with normal ratios (A,B,C).
4. Intercept form: x/a + y/b + z/c = 1.
5. Plane through three points: determinant |x−x₁ y−y₁ z−z₁; x₂−x₁ ... ; x₃−x₁ ...| = 0.

**Worked example.** Plane through (1,2,3) with normal 2i + j − k: 2(x−1) + (y−2) − (z−3) = 0 ⇒ 2x + y − z − 1 = 0. Line through (1,2,3) with ratios 2,1,−1: (x−1)/2 = (y−2)/1 = (z−3)/(−1).

**Common errors**
- Using direction ratios of the line as the normal of a plane (or the reverse).

### 9.6 Angle between lines and planes

**Definition.** The angle between two lines is the angle between their direction vectors; between two planes it is the angle between their normals; between a line and a plane it is the complement of the angle between the line and the normal.

**Key facts**
1. Lines with ratios (a₁,b₁,c₁), (a₂,b₂,c₂): cos θ = |a₁a₂ + b₁b₂ + c₁c₂| / (√(a₁²+b₁²+c₁²) √(a₂²+b₂²+c₂²)).
2. Perpendicular lines: a₁a₂ + b₁b₂ + c₁c₂ = 0; parallel: a₁/a₂ = b₁/b₂ = c₁/c₂.
3. Between planes: cos θ = |n₁·n₂| / (|n₁||n₂|). Line (direction b) and plane (normal n): sin θ = |b·n| / (|b||n|).
4. Line is parallel to plane iff b·n = 0; perpendicular if b ∥ n.

**Worked example.** Lines with ratios (1,1,0) and (0,1,1): dot = 1; magnitudes √2·√2 = 2; cos θ = 1/2 ⇒ θ = 60°.

**Common errors**
- Using cos for the line-plane angle instead of sin.

### 9.7 Shortest distance

**Definition.** The **shortest distance** between two lines is the length of the common perpendicular. Skew lines are non-parallel, non-intersecting lines.

**Key facts**
1. Skew lines r = a₁ + λb₁, r = a₂ + μb₂: d = |(a₂ − a₁)·(b₁ × b₂)| / |b₁ × b₂|.
2. Parallel lines (same b): d = |(a₂ − a₁) × b| / |b|.
3. Distance of point (x₁,y₁,z₁) from plane Ax+By+Cz+D=0: |Ax₁ + By₁ + Cz₁ + D| / √(A²+B²+C²).
4. Two lines intersect iff d = 0 (coplanar).

**Worked example.** Distance of (1,2,3) from plane x + 2y + 2z = 3: |1 + 4 + 6 − 3| / 3 = 8/3.

**Common errors**
- Forgetting to divide by |b₁ × b₂|.
- Forgetting the modulus.

---

## Unit 10 — Linear Programming and Mathematical Reasoning

### 10.1 Formulation of LPP

**Definition.** A **linear programming problem (LPP)** optimises (maximises or minimises) a linear **objective function** Z = ax + by subject to linear **constraints** (inequalities) and **non-negativity restrictions** x, y ≥ 0.

**Key facts**
1. Steps: identify decision variables; write the objective; write constraints from the available resources; add x, y ≥ 0.
2. Typical types: diet, manufacturing, transportation problems.

**Worked example.** A factory makes products A and B. A needs 2 h machine time and B 3 h; 120 h available; profit ₹5 per A and ₹7 per B. Max Z = 5x + 7y subject to 2x + 3y ≤ 120, x, y ≥ 0.

**Common errors**
- Reversing the inequality direction (resources give ≤, minimum requirements give ≥).

> **🧠 Mnemonic — Parts of an LPP**
> **"O-C-N"**
> O — Objective function
> C — Constraints
> N — Non-negativity
> *Why it sticks:* three ingredients to write down in this order.

### 10.2 Graphical solution

**Definition.** The **graphical method** plots the constraints in the plane and finds the optimum at a corner of the feasible region.

**Key facts**
1. Draw each constraint as a line (convert ≤/≥ to =), shade the half-plane satisfying it (test the origin).
2. The common shaded region in the first quadrant is the **feasible region**.
3. **Corner-point theorem**: if the feasible region is bounded, the optimum of Z occurs at a corner (vertex). Evaluate Z at all corners.
4. If the region is unbounded, a maximum (minimum) exists only if the open half-plane Z > M (Z < m) has no point in common with the feasible region.

**Worked example.** Max Z = 3x + 2y; x + y ≤ 4, x ≤ 3, x, y ≥ 0. Corners: (0,0) Z=0; (3,0) Z=9; (3,1) Z=11; (0,4) Z=8. Maximum Z = 11 at (3,1).

**Common errors**
- Missing a corner point of intersection of two constraints.
- Assuming a minimum always exists for an unbounded region.

> **🧠 Mnemonic — Graphical method steps**
> **"G-S-C-E"**
> G — Graph the constraint lines
> S — Shade the feasible region
> C — find the Corner points
> E — Evaluate Z at each corner
> *Why it sticks:* four verbs in sequence.

### 10.3 Feasible and optimal solutions

**Definition.** A **feasible solution** satisfies all constraints and non-negativity; the **feasible region** is the set of all such points. An **optimal solution** is a feasible solution giving the best (max or min) value of Z.

**Key facts**
1. If the feasible region is empty, the problem is **infeasible**.
2. If two adjacent corners give the same optimum, every point on the segment joining them is optimal (multiple optimal solutions).
3. Unbounded region: Z may have no maximum.
4. The feasible region of an LPP is always convex.

**Worked example.** Max Z = x + y; x + y ≤ 5, x, y ≥ 0: corners (0,0), (5,0), (0,5) give Z = 0, 5, 5. Both (5,0) and (0,5) are optimal, so the whole segment between them is optimal.

**Common errors**
- Reporting the corner point instead of the value of Z (or vice versa).

### 10.4 Statements, logical connectives, quantifiers, validity of statements

**Definition.** A **statement** (proposition) is a sentence that is either true or false but not both. Questions, commands and exclamations are not statements.

**Key facts**
1. **Negation** ~p: "not p". **Conjunction** p ∧ q (and): true only when both true. **Disjunction** p ∨ q (or): false only when both false. **Implication** p ⇒ q (if p then q): false only when p true, q false. **Biconditional** p ⇔ q: true when both have the same truth value.
2. Converse of p ⇒ q: q ⇒ p; inverse: ~p ⇒ ~q; **contrapositive**: ~q ⇒ ~p (logically equivalent to the original).
3. De Morgan: ~(p ∧ q) = ~p ∨ ~q; ~(p ∨ q) = ~p ∧ ~q.
4. **Quantifiers**: ∀ ("for all", universal), ∃ ("there exists", existential). Negation: ~(∀x p(x)) = ∃x ~p(x); ~(∃x p(x)) = ∀x ~p(x).
5. A **tautology** is always true; a **contradiction** always false.
6. **Validity** methods: direct method; contrapositive; contradiction (assume the statement false and reach an absurdity); counter-example (to show a statement is false); mathematical induction.

**Worked example.** Statement: "If x is divisible by 4, then x is even." Converse: "If x is even, then x is divisible by 4" (false, e.g. x = 2). Contrapositive: "If x is not even, then x is not divisible by 4" (true). Negation of "all primes are odd" is "there exists a prime that is not odd" (true: 2).

**Common errors**
- Treating the converse as equivalent to the original.
- Negating "all" as "none" instead of "at least one not".

> **🧠 Mnemonic — Truth table rules**
> **"AND needs both; OR needs one; IF fails only on T→F"**
> p ∧ q — true only if both true
> p ∨ q — true if at least one true
> p ⇒ q — false only when p is true and q is false
> *Why it sticks:* the implication is a "broken promise" only when the condition is met but the result fails.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Number-set chain | NWZQR | N — Natural; W — Whole; Z — Integers (Zahlen); Q — Rational (Quotient); R — Real |
| 2 | Three properties of an equivalence relation | RST | R — Reflexive; S — Symmetric; T — Transitive |
| 3 | Injective / surjective / bijective | "In-ject = IN once; Sur = ALL covered" | Injective — each output is hit by at most one input (one-one); Surjective — every codomain element is hit (onto); Bijective — both |
| 4 | AP vs GP | "A-dd, G-ross (multiply)" | AP — Add a constant difference; GP — multiply by a constant ratio (Grow by ×) |
| 5 | Three sum formulas | "n, n², n³ → 2, 6, square" | Σn — divide by 2: n(n+1)/2; Σn² — divide by 6: n(n+1)(2n+1)/6; Σn³ — square of Σn |
| 6 | Middle term count | "Even: One; Odd: Two" | n even — one middle term T_(n/2+1); n odd — two middle terms |
| 7 | Nature of roots | "D positive: Two; zero: One (twice); negative: None (real)" | D > 0 — two real distinct roots; D = 0 — one repeated real root; D < 0 — no real roots (complex pair) |
| 8 | Permutation vs Combination | "P = Position matters; C = Committee (Choose)" | P — Permutation: order/position matters; C — Combination: only choosing, like a committee |
| 9 | Line forms | "SPITG" | S — Slope-intercept; P — Point-slope (and two-Point); I — Intercept form; T — Two-point; G — General form |
| 10 | Eccentricity of conics | "PEH: 1, less, more" | P — Parabola e = 1; E — Ellipse e < 1; H — Hyperbola e > 1 |
| 11 | Order of calculation for SD | "M-D-S-M-R" | M — find the Mean; D — find Deviations; S — Square them; M — take the Mean of squares (variance); R — Root it (SD) |
| 12 | Bayes workflow | "P-L-T-D" | P — Priors; L — Likelihoods; T — Total probability; D — Divide (term / total) |
| 13 | 2×2 inverse | "Swap, Negate, Divide" | Swap — interchange the diagonal entries a and d; Negate — change the signs of b and c; Divide — by the determinant ad − bc |
| 14 | Principal value ranges | "Sine/Tan/Cosec in the right half-plane; Cos/Cot/Sec on top" | sin⁻¹, tan⁻¹, cosec⁻¹ — range between −π/2 and π/2; cos⁻¹, cot⁻¹, sec⁻¹ — range between 0 and π |
| 15 | General solutions | "Sine: nπ and (−1)^n; Cos: 2nπ ±; Tan: nπ +" | sin θ = sin α — θ = nπ + (−1)^n α; cos θ = cos α — θ = 2nπ ± α; tan θ = tan α — θ = nπ + α |
| 16 | Continuity test | "D-L-E" | D — f(a) is Defined; L — Limit exists (left = right); E — Equal: limit = f(a) |
| 17 | Derivatives of the "co" functions | "Co-functions carry a minus" | cos x → −sin x; cot x → −cosec²x; cosec x → −cosec x cot x; cos⁻¹x, cot⁻¹x, cosec⁻¹x — negative of their partner |
| 18 | Conditions for Rolle's theorem | "C-D-E" | C — Continuous on [a,b]; D — Differentiable on (a,b); E — Equal end values f(a) = f(b) |
| 19 | Second derivative test | "Negative = Nod down (max); Positive = Pit (min)" | f″ < 0 — curve is a cap, maximum; f″ > 0 — curve is a cup, minimum |
| 20 | Choosing u in integration by parts | ILATE | I — Inverse trigonometric; L — Logarithmic; A — Algebraic; T — Trigonometric; E — Exponential |
| 21 | Solving first-order linear DE | "P → IF → Q·IF" | P — read off the coefficient P; IF — find e^{∫P dx}; Q·IF — integrate Q times IF, then y·IF = that integral + C |
| 22 | Dot vs Cross | "Dot → Cos → Scalar; Cross → Sin → Vector" | Dot product — involves cos θ, gives a scalar; Cross product — involves sin θ, gives a vector |
| 23 | Cross products of unit vectors | i → j → k → i (cyclic) | i × j = k; j × k = i; k × i = j (reverse order gives a minus) |
| 24 | Parts of an LPP | "O-C-N" | O — Objective function; C — Constraints; N — Non-negativity |
| 25 | Graphical method steps | "G-S-C-E" | G — Graph the constraint lines; S — Shade the feasible region; C — find the Corner points; E — Evaluate Z at each corner |
| 26 | Truth table rules | "AND needs both; OR needs one; IF fails only on T→F" | p ∧ q — true only if both true; p ∨ q — true if at least one true; p ⇒ q — false only when p is true and q is false |

---

## Sources

- NIOS, *Mathematics (311), Senior Secondary Course*, self-learning material, Books 1-2 (module structure as listed in the parent syllabus).
- Standard senior-secondary mathematics (NCERT Class XI-XII Mathematics) for the established results used.
- Parent syllabus file: `01-School/Class-12/National/NIOS/NIOS_Class-12_Science-PCM.md` (section 3.3).
