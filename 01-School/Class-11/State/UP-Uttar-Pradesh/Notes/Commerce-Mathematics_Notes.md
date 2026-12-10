---
notes_for: school|UP|Class-11|Commerce
board: UPMSP
level: Class 11 (Senior Secondary)
subject: Mathematics
textbook: NCERT Mathematics, Class 11
session: 2026-27
mnemonic_count: 10
last_written: 2026-10-14
---

# UPMSP Class 11 Commerce — Mathematics: Complete Study Notes

*Based on the syllabus in `../UP_Class-11_Commerce.md` §3.4 · Textbook: NCERT Mathematics, Class 11 · Subject code 131 · 100 marks theory*

## How to use these notes

Units follow the UPMSP marks table: Sets and Functions 28, Algebra 35, Coordinate Geometry 15, Calculus 10, Statistics and Probability 12. The syllabus lists eight topics (sets; relations and functions; trigonometric functions; algebra; coordinate geometry; calculus; statistics; probability). Each has its own `###` heading; the NCERT chapters inside the broad heads (Algebra, Coordinate Geometry, Calculus) appear as `####` sub-sections.

> ⚠️ Unverified — the chapter-to-unit mapping is not stated in the source; the grouping below follows standard NCERT Class 11 chapter order. Mnemonics (🧠) are collected at the end.

---

## Unit 1 — Sets and Functions (28 marks)

### 1.1 Sets

**Definition.** A **set** is a well-defined collection of objects (elements). Written A = {1, 2, 3}; x ∈ A means x belongs to A.

**Key facts**
1. Representations: roster (tabular) and set-builder: {x : x is a vowel}.
2. Types: empty (null) set ∅, singleton, finite, infinite, equal sets, equivalent sets, universal set U.
3. **Subset** A ⊆ B; **power set** P(A) has 2ⁿ elements when n(A) = n.
4. Intervals: (a, b) open, [a, b] closed.
5. **Operations:** union A ∪ B; intersection A ∩ B; difference A − B; complement A′ = U − A.
6. **Laws:** commutative, associative, distributive; De Morgan: (A ∪ B)′ = A′ ∩ B′ and (A ∩ B)′ = A′ ∪ B′.
7. **Venn formulas:** n(A ∪ B) = n(A) + n(B) − n(A ∩ B); for three sets n(A∪B∪C) = n(A)+n(B)+n(C) − n(A∩B) − n(B∩C) − n(C∩A) + n(A∩B∩C).

**Worked example.** In a class of 40, 25 take Maths and 20 take Economics, 10 take both. Neither = 40 − (25 + 20 − 10) = 5.

**Common errors.** Writing ∅ as {∅} (that is a set with one element); confusing ⊂ with ∈.

> **🧠 Mnemonic — set operations symbols**
> **"U for Union, upside-down U for Intersection"** (∪ vs ∩). "∩ looks like a cap = AND (common); ∪ looks like a cup = OR (everything)".
> *Why it sticks:* cup holds everything, cap covers only the common part.

### 1.2 Relations and functions

**Definition.** A **relation** R from A to B is a subset of A × B. A **function** f : A → B assigns exactly one element of B to each element of A.

**Key facts**
1. **Cartesian product** A × B = {(a, b) : a ∈ A, b ∈ B}; n(A × B) = n(A)·n(B).
2. Domain = set of first elements; **range** = set of second elements actually used; **codomain** = B.
3. Number of relations from A to B = 2^{mn}.
4. Types of function: one-one (injective), onto (surjective), constant, identity f(x) = x, modulus f(x) = |x|, signum, greatest integer [x], polynomial, rational.
5. Algebra of functions: (f ± g)(x), (fg)(x), (f/g)(x), g ≠ 0.
6. Standard graphs and domain/range: f(x)=x² domain R, range [0, ∞); f(x)=1/x domain R−{0}.

**Worked example.** f(x) = √(x − 2): domain x ≥ 2, i.e. [2, ∞); range [0, ∞).

**Common errors.** Calling a relation a function when one input has two outputs; including values outside the domain.

> **🧠 Mnemonic — domain/range/codomain**
> **"Domain Does the Driving; Range is Reached"**: domain = inputs, range = actually reached outputs, codomain = allowed outputs.

### 1.3 Trigonometric functions

**Definition.** For an angle θ in standard position with point (x, y) at distance r: sin θ = y/r, cos θ = x/r, tan θ = y/x.

**Key facts and formulas**
1. Radian measure: π radians = 180°; **arc length l = rθ**; 1° = π/180 rad.
2. Identities: sin²θ + cos²θ = 1; 1 + tan²θ = sec²θ; 1 + cot²θ = cosec²θ.
3. Values:

| θ | 0° | 30° | 45° | 60° | 90° |
|---|---|---|---|---|---|
| sin | 0 | 1/2 | 1/√2 | √3/2 | 1 |
| cos | 1 | √3/2 | 1/√2 | 1/2 | 0 |
| tan | 0 | 1/√3 | 1 | √3 | undefined |

4. Signs by quadrant: I all +; II sin +; III tan +; IV cos +.
5. Compound angles: sin(A±B) = sinA cosB ± cosA sinB; cos(A±B) = cosA cosB ∓ sinA sinB; tan(A±B) = (tanA ± tanB)/(1 ∓ tanA tanB).
6. Double angle: sin2A = 2 sinA cosA; cos2A = cos²A − sin²A = 2cos²A − 1 = 1 − 2sin²A; tan2A = 2tanA/(1 − tan²A).
7. Product-to-sum: 2 sinA cosB = sin(A+B) + sin(A−B), etc.
8. Trigonometric equations: sin x = sin y ⇒ x = nπ + (−1)ⁿy; cos x = cos y ⇒ x = 2nπ ± y; tan x = tan y ⇒ x = nπ + y.
9. Periods: sin, cos period 2π; tan period π. Range of sin/cos [−1, 1].

**Worked example.** sin 75° = sin(45° + 30°) = (1/√2)(√3/2) + (1/√2)(1/2) = (√3 + 1)/(2√2).

**Common errors.** Mixing degrees and radians; wrong sign in cos(A+B); losing general solutions.

> **🧠 Mnemonic — signs in quadrants**
> **"All Students Take Coffee"** — I: All; II: Sine (and cosec); III: Tan (and cot); IV: Cos (and sec) positive.
> *Why it sticks:* A-S-T-C goes anticlockwise from Quadrant I.

> **🧠 Mnemonic — ratios**
> **"SOH-CAH-TOA"** — Sin = Opp/Hyp; Cos = Adj/Hyp; Tan = Opp/Adj.

---

## Unit 2 — Algebra (35 marks)

### 2.1 Algebra — principle of mathematical induction

#### Principle of mathematical induction (NCERT Ch 4)

**Definition.** To prove P(n) for all natural n: (i) show P(1) true; (ii) assume P(k) true and show P(k+1) true.

**Worked example.** Prove 1 + 2 + … + n = n(n+1)/2. P(1): 1 = 1·2/2 ✓. Assume for k; then sum to k+1 = k(k+1)/2 + (k+1) = (k+1)(k+2)/2 ✓.

### 2.2 Algebra — complex numbers and quadratic equations

#### Complex numbers

**Definition.** A **complex number** is z = a + ib with i² = −1; Re(z) = a, Im(z) = b.

**Key facts**
1. Powers of i: i¹ = i, i² = −1, i³ = −i, i⁴ = 1 (repeat every 4).
2. Conjugate z̄ = a − ib; modulus |z| = √(a² + b²); z·z̄ = |z|².
3. Division: multiply numerator and denominator by the conjugate.
4. Argand plane; polar form z = r(cos θ + i sin θ).

**Worked example.** (2+3i)/(1−i) = (2+3i)(1+i)/2 = (2 + 2i + 3i + 3i²)/2 = (−1 + 5i)/2.

#### Quadratic equations

**Rules.** ax² + bx + c = 0 ⇒ x = [−b ± √(b² − 4ac)]/(2a). Discriminant D = b² − 4ac: D>0 real distinct; D=0 real equal; D<0 complex conjugate roots. Sum of roots = −b/a; product = c/a.

**Worked example.** x² − 5x + 6 = 0: D = 25 − 24 = 1; x = (5 ± 1)/2 = 3 or 2.

**Common errors.** Writing √(−1)·√(−1) = √1; missing the ± sign.

> **🧠 Mnemonic — powers of i**
> **"I Never Is, Never Is... Every fourth is One"**: i, −1, −i, 1.

### 2.3 Algebra — linear inequalities

**Rules.** Add/subtract the same number on both sides (sign unchanged). **Multiplying or dividing by a negative reverses the inequality.** Solve, then show the solution on the number line; for two variables, shade the half-plane.

**Worked example.** −3x + 2 < 8 ⇒ −3x < 6 ⇒ x > −2.

**Common errors.** Forgetting to reverse the sign.

### 2.4 Algebra — permutations and combinations

**Rules**
1. **Fundamental principle of counting:** multiplication (m·n ways in sequence) and addition (m + n ways alternatives).
2. n! = n(n−1)…1; 0! = 1.
3. nPr = n!/(n−r)!; nCr = n!/[r!(n−r)!]; nCr = nC(n−r); nCr + nC(r−1) = (n+1)Cr.
4. Arrangements with repetition: n!/(p!q!…).

**Worked example.** Arrangements of letters of "LEVEL": 5!/(2!2!) = 30. Choose 3 from 6: 6C3 = 20.

**Common errors.** Using permutation when order does not matter.

> **🧠 Mnemonic — P vs C**
> **"P = Position matters, C = Committee (order doesn't)"**

### 2.5 Algebra — binomial theorem

**Rules.** (a + b)ⁿ = Σ nCr aⁿ⁻ʳ bʳ (r = 0 to n). General term T(r+1) = nCr aⁿ⁻ʳ bʳ. Number of terms = n + 1. Middle term: n even ⇒ T(n/2 + 1); n odd ⇒ two middle terms. Sum of binomial coefficients = 2ⁿ.

**Worked example.** (x + 2)³ = x³ + 6x² + 12x + 8.

### 2.6 Algebra — sequences and series

**Rules**
1. **AP:** aₙ = a + (n−1)d; Sₙ = n/2 [2a + (n−1)d] = n/2 (a + l); arithmetic mean A = (a+b)/2.
2. **GP:** aₙ = a rⁿ⁻¹; Sₙ = a(rⁿ−1)/(r−1) (r≠1); S∞ = a/(1−r) for |r|<1; geometric mean G = √(ab).
3. Relation: A ≥ G; A·H = G².
4. Σn = n(n+1)/2; Σn² = n(n+1)(2n+1)/6; Σn³ = [n(n+1)/2]².

**Worked example.** AP 3, 7, 11, …: a=3, d=4; S₁₀ = 10/2 [6 + 36] = 210.

**Common errors.** Using n instead of n−1 in aₙ; using S∞ when |r| ≥ 1.

> **🧠 Mnemonic — AP vs GP**
> **"AP adds, GP grows by multiplying"**: AP common difference d; GP common ratio r.

---

## Unit 3 — Coordinate Geometry (15 marks)

### 3.1 Coordinate geometry — straight lines

**Rules**
1. Distance: d = √[(x₂−x₁)² + (y₂−y₁)²]; section formula (internal m:n): ((mx₂+nx₁)/(m+n), (my₂+ny₁)/(m+n)); midpoint ((x₁+x₂)/2, (y₁+y₂)/2).
2. Slope m = tanθ = (y₂−y₁)/(x₂−x₁); parallel: m₁=m₂; perpendicular: m₁m₂ = −1.
3. Forms: slope-intercept y = mx + c; point-slope y − y₁ = m(x − x₁); two-point; intercept x/a + y/b = 1; normal form x cosα + y sinα = p.
4. Angle between lines: tanθ = |(m₂−m₁)/(1+m₁m₂)|.
5. Distance of point (x₁, y₁) from line Ax + By + C = 0: |Ax₁ + By₁ + C|/√(A²+B²).
6. Area of triangle = ½|x₁(y₂−y₃) + x₂(y₃−y₁) + x₃(y₁−y₂)|.

**Worked example.** Line through (1, 2) and (3, 6): m = 4/2 = 2 ⇒ y − 2 = 2(x − 1) ⇒ y = 2x.

### 3.2 Coordinate geometry — conic sections

**Key facts**
1. **Circle:** (x−h)² + (y−k)² = r²; general x² + y² + 2gx + 2fy + c = 0, centre (−g, −f), radius √(g²+f²−c).
2. **Parabola:** y² = 4ax: focus (a, 0), directrix x = −a, latus rectum 4a.
3. **Ellipse:** x²/a² + y²/b² = 1 (a > b): foci (±ae, 0); e = √(1 − b²/a²) < 1; latus rectum 2b²/a.
4. **Hyperbola:** x²/a² − y²/b² = 1: foci (±ae, 0); e = √(1 + b²/a²) > 1.
5. Eccentricity: circle 0, ellipse <1, parabola 1, hyperbola >1.

> **🧠 Mnemonic — eccentricity**
> **"Circle zero, Ellipse less, Parabola one, Hyperbola more"**: 0, <1, 1, >1.

### 3.3 Coordinate geometry — introduction to three-dimensional geometry

**Rules.** Axes OX, OY, OZ; octants (8). Distance: √[(x₂−x₁)² + (y₂−y₁)² + (z₂−z₁)²]. Section formula extends with z.

**Worked example.** Distance between (1, 2, 3) and (4, 6, 15): √(9 + 16 + 144) = 13.

---

## Unit 4 — Calculus (10 marks)

### 4.1 Calculus — limits

**Definition.** lim(x→a) f(x) = L if f(x) approaches L as x approaches a.

**Rules.** Sum/product/quotient laws; lim(x→a)(xⁿ − aⁿ)/(x − a) = n aⁿ⁻¹; lim(x→0) sinx/x = 1; lim(x→0)(eˣ−1)/x = 1; lim(x→0)(1 − cosx)/x = 0. Evaluate by factorising, rationalising or substitution.

**Worked example.** lim(x→2)(x²−4)/(x−2) = lim (x+2) = 4.

**Common errors.** Substituting when form is 0/0 without simplifying.

### 4.2 Calculus — derivatives

**Definition.** f′(x) = lim(h→0)[f(x+h) − f(x)]/h.

**Rules.** d/dx(xⁿ) = nxⁿ⁻¹; (sinx)′ = cosx; (cosx)′ = −sinx; (tanx)′ = sec²x; (eˣ)′ = eˣ; (ln x)′ = 1/x. Sum rule; product (uv)′ = u′v + uv′; quotient (u/v)′ = (u′v − uv′)/v².

**Worked example.** y = x³ sinx ⇒ y′ = 3x² sinx + x³ cosx.

**Common errors.** Applying the product as (u′)(v′).

> **🧠 Mnemonic — derivative of trig**
> **"Sin goes Cos; Cos goes negative Sin"**: (sin)′ = cos; (cos)′ = −sin.

---

## Unit 5 — Statistics and Probability (12 marks)

### 5.1 Statistics

**Rules**
1. Mean deviation about mean: Σ|x − x̄|/n; about median likewise.
2. Variance σ² = Σ(x − x̄)²/n = Σx²/n − x̄²; standard deviation σ = √variance.
3. Grouped data: σ² = Σf(x − x̄)²/Σf.
4. Coefficient of variation CV = (σ/x̄) × 100 (lower CV = more consistent).

**Worked example.** Data 2, 4, 6: x̄ = 4; deviations −2, 0, 2 ⇒ σ² = (4+0+4)/3 = 8/3.

**Common errors.** Dividing by n−1 here (NCERT uses n); forgetting the square root.

### 5.2 Probability

**Definition.** P(E) = favourable outcomes ÷ total equally likely outcomes; 0 ≤ P(E) ≤ 1.

**Rules.** P(E′) = 1 − P(E); P(A ∪ B) = P(A) + P(B) − P(A ∩ B); mutually exclusive: P(A∪B) = P(A)+P(B); sample space and events; odds.

**Worked example.** Two coins: S = {HH, HT, TH, TT}; P(at least one head) = 3/4.

**Common errors.** Counting HT and TH as one outcome.

> **🧠 Mnemonic — probability limits**
> **"Zero is Impossible, One is Sure"**

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Union/intersection symbols | Cup = OR, Cap = AND | ∪ everything; ∩ common |
| 2 | Domain/range | Domain Does the Driving | inputs, reached outputs, codomain |
| 3 | Quadrant signs | All Students Take Coffee | All, Sin, Tan, Cos |
| 4 | Ratios | SOH-CAH-TOA | Opp/Hyp, Adj/Hyp, Opp/Adj |
| 5 | Powers of i | Every fourth is One | i, −1, −i, 1 |
| 6 | P vs C | Position vs Committee | order matters vs not |
| 7 | AP/GP | AP adds, GP multiplies | d vs r |
| 8 | Eccentricity | Circle zero, Ellipse less, Parabola one, Hyperbola more | 0, <1, 1, >1 |
| 9 | Trig derivatives | Sin goes Cos | (sin)′ = cos, (cos)′ = −sin |
| 10 | Probability limits | Zero Impossible, One Sure | 0 ≤ P ≤ 1 |

---

## Sources

- NCERT, *Mathematics*, Class 11.
- UPMSP Class 11 Mathematics syllabus 2026-27 (code 131), as transcribed in the parent syllabus file.
- Parent syllabus: `01-School/Class-11/State/UP-Uttar-Pradesh/UP_Class-11_Commerce.md` §3.4.
