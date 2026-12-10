---
notes_for: school|GJ|Class-11|Science-PCM
board: GSEB
level: Class 11 (Higher Secondary, Science Group A - PCM)
subject: Mathematics
textbook: Ganit / Mathematics, Standard 11 (GSSTB, NCERT-derived)
session: 2026-27
mnemonic_count: 17
last_written: 2026-10-11
---

# GSEB Class 11 Science (PCM) — Mathematics: Complete Study Notes
*Based on the syllabus in `../GJ_Class-11_Science-PCM.md` §3.3 · Textbook: Ganit / Mathematics, GSSTB (NCERT-derived) · 100 marks theory, no practical*

## How to use these notes
The GSEB Standard 11 Mathematics syllabus has six units: I Sets and Functions; II Algebra; III Coordinate Geometry; IV Calculus; V Mathematical Reasoning; VI Statistics and Probability. Each is a `##` unit with a `###` per sub-topic listed in the syllabus. Each sub-topic carries Definition, Key facts, Rules/formulas, Worked example (arithmetic shown), Common errors and a 🧠 mnemonic where a list or sequence occurs. All mnemonics are collected in the Master List at the end.

> ⚠️ Unverified — Mathematical Reasoning and parts of Statistics were removed from NCERT's rationalised Class 11 Mathematics syllabus, but Gujarat's own Standard 11 syllabus may retain them. Whether GSEB has adopted the rationalisation in full could not be confirmed from an official circular. These notes follow the fuller NCERT-derived structure on which GSSTB's Standard 11 Mathematics is built; check the current GSEB Standard 11 Mathematics syllabus PDF before excluding any unit from preparation.

---

## Unit 1 — Sets and Functions

### 1.1 Sets and their representation

**Definition.** A **set** is a well-defined collection of objects (elements). Written A = {1, 2, 3} (roster/tabular form) or A = {x : x is a natural number < 4} (set-builder form).

**Key facts**
1. Standard sets: N (naturals), W, Z (integers), Q (rationals), R (reals).
2. x ∈ A: x belongs to A; x ∉ A otherwise.
3. Intervals: (a, b) open; [a, b] closed; (a, b], [a, b).
4. Collections like "the best singers" are not sets (not well-defined).

**Worked example.** A = {x : x ∈ Z, −2 < x ≤ 3} = {−1, 0, 1, 2, 3}.

**Common errors.** Repeating elements or writing order as significant.

### 1.2 Empty, finite, infinite and equal sets

**Definition.** **Empty set** ∅ has no element. **Finite** set has a countable number of elements; **infinite** otherwise. Sets are **equal** if they have exactly the same elements.

**Key facts**
1. ∅ = { } but {∅} ≠ ∅ (it has one element).
2. n(A) = number of elements.
3. Equivalent sets: same cardinality (not necessarily equal).
4. {x : x ∈ N, x² = 4 and x odd} = ∅.

**Worked example.** {1, 2, 3} = {3, 1, 2, 2} (equal).

**Common errors.** Writing ∅ as {0}.

### 1.3 Subsets

**Definition.** A ⊂ B if every element of A is in B. Proper subset: A ≠ B.

**Key facts**
1. ∅ ⊂ A and A ⊂ A for all A.
2. A set of n elements has 2ⁿ subsets, 2ⁿ − 1 proper subsets.
3. Subsets of R: intervals.

**Worked example.** A = {a, b, c} has 8 subsets.

**Common errors.** Confusing ∈ (element) with ⊂ (subset).

### 1.4 Power set

**Definition.** P(A) = set of all subsets of A; n(P(A)) = 2ⁿ.

**Worked example.** A = {1, 2}: P(A) = {∅, {1}, {2}, {1, 2}}; n = 4.

**Key facts.** P(∅) = {∅}; if A has n elements, P(A) has 2ⁿ.

**Common errors.** Omitting ∅ or A itself.

### 1.5 Universal set and Venn diagrams

**Definition.** The **universal set** U contains all objects under consideration. **Venn diagrams** show sets as regions inside a rectangle.

**Key facts**
1. Circles overlapping show intersections.
2. A ⊂ B drawn as a circle inside another.
3. Disjoint sets: no overlap.

**Worked example.** U = {1,…,10}, A = even numbers: complement A′ = odd numbers.

**Common errors.** Not shading the correct region (e.g., A − B).

### 1.6 Union, intersection, difference and complement

**Rules.**
1. A ∪ B = {x : x ∈ A or x ∈ B}; A ∩ B = {x : x ∈ A and x ∈ B}; A − B = {x : x ∈ A, x ∉ B}; A′ = U − A.
2. De Morgan: (A ∪ B)′ = A′ ∩ B′; (A ∩ B)′ = A′ ∪ B′.
3. n(A ∪ B) = n(A) + n(B) − n(A ∩ B); n(A ∪ B ∪ C) = Σn − Σn(pair) + n(triple).
4. Distributive: A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C).

**Key facts.** A − B = A ∩ B′; A ∪ A′ = U; A ∩ A′ = ∅.

**Worked example.** In a class of 50, 30 take Maths, 25 Physics, 10 both: n(M ∪ P) = 45; neither = 5.

**Common errors.** Forgetting the subtraction of the intersection.

> **🧠 Mnemonic — De Morgan**
> **"Break the bar, change the sign"**
> (A ∪ B)′ = A′ ∩ B′; (A ∩ B)′ = A′ ∪ B′
> *Why it sticks:* the complement bar breaks over the bracket and ∪ flips to ∩.

### 1.7 Ordered pairs and Cartesian product

**Definition.** An **ordered pair** (a, b); (a, b) = (c, d) iff a = c and b = d. **Cartesian product** A × B = {(a, b) : a ∈ A, b ∈ B}.

**Key facts**
1. n(A × B) = n(A) n(B). A × B ≠ B × A generally.
2. A × ∅ = ∅.
3. R × R = plane.

**Worked example.** A = {1, 2}, B = {a}: A × B = {(1, a), (2, a)}.

**Common errors.** Treating (a, b) as set {a, b}.

### 1.8 Relations

**Definition.** A **relation** R from A to B is a subset of A × B.

**Key facts**
1. If n(A) = p, n(B) = q, number of relations = 2^(pq).
2. Arrow diagrams represent relations.
3. Relation on A: subset of A × A.

**Worked example.** R = {(x, y) : y = x + 1, x ∈ {1, 2, 3}} = {(1,2), (2,3), (3,4)}.

**Common errors.** Counting only functions, not all relations.

### 1.9 Domain, co-domain and range

**Definition.** Domain = set of first components; co-domain = the set B; range = set of second components actually used.

**Key facts.** Range ⊂ co-domain.

**Worked example.** R = {(1,2), (2,4)}: domain {1, 2}, range {2, 4}.

**Common errors.** Taking range = co-domain.

### 1.10 Functions as special relations

**Definition.** A **function** f : A → B is a relation in which each element of A has exactly one image in B.

**Key facts**
1. Vertical line test.
2. Number of functions from A to B = n(B)^n(A).
3. Types (preview): one-one, onto.

**Worked example.** f(x) = x² is a function R → R; x = y² is not.

**Common errors.** Believing a function can't map two inputs to one output (it can).

### 1.11 Real-valued functions and their graphs

**Rules.**
1. Constant f(x) = c: horizontal line; identity f(x) = x.
2. Polynomial a₀ + a₁x + … + aₙxⁿ; rational f(x) = p(x)/q(x), q ≠ 0.
3. **Modulus** |x| = x (x ≥ 0), −x (x < 0); V-shaped graph.
4. **Signum** sgn(x) = 1, 0, −1 for x > 0, = 0, < 0.
5. **Greatest integer** [x] = largest integer ≤ x; step graph.

**Key facts**
1. Domain/range: |x|: R, [0, ∞); [x]: R, Z; sgn: R, {−1, 0, 1}; 1/x: R − {0}.
2. √x: domain [0, ∞).

**Worked example.** [−2.3] = −3; [4] = 4; |−5| = 5.

**Common errors.** Taking [−2.3] = −2.

> **🧠 Mnemonic — special functions**
> **"C-I-P-R-M-S-G"**
> Constant, Identity, Polynomial, Rational, Modulus, Signum, Greatest-integer
> *Why it sticks:* the NCERT order of real functions.

### 1.12 Sum, difference, product and quotient of functions

**Rules.** (f ± g)(x) = f(x) ± g(x); (fg)(x) = f(x)g(x); (f/g)(x) = f(x)/g(x), g(x) ≠ 0; (cf)(x) = c f(x). Domain is the common domain.

**Worked example.** f = x², g = x + 1: (f/g)(x) = x²/(x + 1), x ≠ −1.

**Common errors.** Ignoring points where g(x) = 0.

### 1.13 Positive and negative angles; degree and radian measure

**Definition.** Angle is positive anticlockwise, negative clockwise. 1 radian = angle subtended at centre by an arc equal to radius. π radian = 180°.

**Rules.** θ = l/r; radians = degrees × π/180; 1 rad = 57°17′45″; l = rθ.

**Worked example.** 60° = π/3; arc for r = 6, θ = 30° (π/6): l = π.

**Common errors.** Using l = rθ with θ in degrees.

### 1.14 Trigonometric functions and their graphs

**Rules.**
1. sin, cos, tan, cosec, sec, cot defined via unit circle: cos θ = x, sin θ = y.
2. Signs by quadrant; ranges: sin, cos ∈ [−1, 1]; tan, cot ∈ R.
3. Periods: sin, cos 2π; tan π.
4. Values: sin 30° = ½, cos 30° = √3/2, tan 45° = 1, sin 60° = √3/2.

**Key facts.** sin(−x) = −sin x; cos(−x) = cos x (even).

**Worked example.** sin 150° = sin(180° − 30°) = ½.

**Common errors.** Wrong sign in the 3rd/4th quadrant.

> **🧠 Mnemonic — signs by quadrant**
> **"All Students Take Chocolate" (ASTC)**
> I: All positive; II: Sin (cosec); III: Tan (cot); IV: Cos (sec)
> *Why it sticks:* standard ASTC anticlockwise from quadrant I.

### 1.15 Trigonometric identities

**Rules.**
1. sin²x + cos²x = 1; 1 + tan²x = sec²x; 1 + cot²x = cosec²x.
2. sin(x ± y) = sin x cos y ± cos x sin y; cos(x ± y) = cos x cos y ∓ sin x sin y; tan(x ± y) = (tan x ± tan y)/(1 ∓ tan x tan y).
3. sin 2x = 2 sin x cos x; cos 2x = cos²x − sin²x = 2cos²x − 1 = 1 − 2sin²x; tan 2x = 2tan x/(1 − tan²x).
4. sin 3x = 3 sin x − 4 sin³x; cos 3x = 4cos³x − 3 cos x.
5. Sum to product: sin x + sin y = 2 sin((x+y)/2) cos((x−y)/2); cos x + cos y = 2cos((x+y)/2)cos((x−y)/2); cos x − cos y = −2 sin((x+y)/2) sin((x−y)/2).
6. Reverse: 2 sin x cos y = sin(x+y) + sin(x−y), etc.

**Worked example.** sin 75° = sin(45° + 30°) = (√2/2)(√3/2) + (√2/2)(1/2) = (√6 + √2)/4.

**Common errors.** Sign swap in cos(x ± y) (negative for +).

> **🧠 Mnemonic — compound angle signs**
> **"Sin keeps, Cos flips"**
> sin(x ± y): same sign; cos(x ± y): opposite sign
> *Why it sticks:* cos "cosigns" the opposite way.

### 1.16 General solution of trigonometric equations

**Rules.**
1. sin x = 0 ⇒ x = nπ; cos x = 0 ⇒ x = (2n+1)π/2; tan x = 0 ⇒ x = nπ.
2. sin x = sin α ⇒ x = nπ + (−1)ⁿα; cos x = cos α ⇒ x = 2nπ ± α; tan x = tan α ⇒ x = nπ + α.
3. sin²x = sin²α ⇒ x = nπ ± α; same for cos² and tan².

**Worked example.** sin x = ½ = sin(π/6): x = nπ + (−1)ⁿ π/6. Solve 2cos x = 1: cos x = cos(π/3): x = 2nπ ± π/3.

**Common errors.** Giving only principal solutions.


---

## Unit 2 — Algebra

### 2.1 Complex numbers — algebraic properties

**Definition.** z = a + ib, i² = −1; Re z = a, Im z = b. Equal if both parts equal.

**Rules.**
1. (a + ib) + (c + id) = (a + c) + i(b + d); product = (ac − bd) + i(ad + bc).
2. Conjugate z̄ = a − ib; z z̄ = a² + b²; z⁻¹ = z̄/|z|².
3. Division: multiply numerator and denominator by the conjugate of the denominator.
4. Powers of i: i⁴ = 1; i^(4k+r) = i^r.

**Worked example.** (2 + 3i)/(1 − i) = (2 + 3i)(1 + i)/2 = (−1 + 5i)/2.

**Common errors.** Treating i² = 1.

> **🧠 Mnemonic — powers of i**
> **"i, −1, −i, 1"**
> i¹ = i, i² = −1, i³ = −i, i⁴ = 1 then repeat
> *Why it sticks:* a 4-beat cycle.

### 2.2 Argand plane, modulus and argument

**Definition.** The **Argand plane** plots z = a + ib as point (a, b). **Modulus** |z| = √(a² + b²). **Argument** θ: tan θ = b/a, with θ in the right quadrant; principal value −π < θ ≤ π.

**Key facts**
1. |z₁z₂| = |z₁||z₂|; |z₁/z₂| = |z₁|/|z₂|; |z₁ + z₂| ≤ |z₁| + |z₂| (triangle inequality).
2. |z̄| = |z|; z z̄ = |z|².

**Worked example.** z = −1 + i: |z| = √2; θ = 3π/4.

**Common errors.** Reporting arg using tan⁻¹ without checking the quadrant.

### 2.3 Polar representation

**Definition.** z = r(cos θ + i sin θ) = r cis θ = re^(iθ), r = |z|.

**Rules.** Product: multiply moduli, add arguments; quotient: divide moduli, subtract arguments. De Moivre: (cos θ + i sin θ)ⁿ = cos nθ + i sin nθ.

**Worked example.** 1 + i = √2(cos π/4 + i sin π/4).

**Common errors.** Mixing degrees and radians.

### 2.4 Square root of a complex number

**Rules.** √(a + ib) = ±[√((|z| + a)/2) + i·sgn(b)√((|z| − a)/2)], |z| = √(a² + b²).

**Worked example.** √(3 + 4i): |z| = 5; real part √((5 + 3)/2) = 2; imag √((5 − 3)/2) = 1; so ±(2 + i).

**Common errors.** Missing the ± and the sign of b.

### 2.5 Solution of quadratic equations in the complex number system

**Rules.** ax² + bx + c = 0 ⇒ x = [−b ± √(b² − 4ac)]/2a. If D < 0, roots are complex conjugates: (−b ± i√(4ac − b²))/2a.

**Key facts**
1. Sum of roots = −b/a; product = c/a.
2. For real coefficients, complex roots occur in conjugate pairs.
3. Cube roots of unity: 1, ω, ω²; 1 + ω + ω² = 0; ω³ = 1.

**Worked example.** x² + x + 1 = 0: x = (−1 ± i√3)/2.

**Common errors.** Writing √(−4) = −2 (it is 2i).

### 2.6 Linear inequalities in one and two variables and their graphical solution

**Rules.**
1. Adding/subtracting same number preserves sign; multiplying/dividing by a negative reverses the inequality.
2. One variable: solution on number line (open circle for strict).
3. Two variables ax + by ≤ c: draw the line (dashed for <, >; solid for ≤, ≥), test with origin and shade.

**Worked example.** 3x − 5 < 7 ⇒ x < 4 ⇒ (−∞, 4). For x + y ≤ 4: shade the side containing (0, 0).

**Common errors.** Not reversing the sign when multiplying by −1.

### 2.7 Systems of linear inequalities

**Key facts**
1. Draw each inequality; the solution is the common shaded region.
2. x ≥ 0, y ≥ 0 restrict to the first quadrant.
3. The region may be bounded or unbounded.

**Worked example.** x + y ≥ 2, x ≤ 3, y ≥ 0 → triangular/unbounded region above line x + y = 2 and left of x = 3.

**Common errors.** Shading the union instead of the intersection.

### 2.8 Fundamental principle of counting

**Definition.** **Multiplication principle:** if one task can be done in m ways and another in n ways, both together in m × n ways. **Addition principle:** either task in m + n ways.

**Worked example.** 3 shirts and 4 trousers give 12 outfits; 3 roads or 2 rails give 5 ways.

**Common errors.** Adding where multiplication is needed (AND vs OR).

> **🧠 Mnemonic — counting rule**
> **"AND multiplies, OR adds"**
> *Why it sticks:* AND means both steps happen, so combine multiplicatively.

### 2.9 Factorial

**Definition.** n! = n(n − 1)…2·1; 0! = 1.

**Key facts.** n! = n·(n − 1)!; number of trailing zeros of n! = ⌊n/5⌋ + ⌊n/25⌋ + ….

**Worked example.** 8!/(6!) = 8 × 7 = 56.

**Common errors.** Believing 0! = 0.

### 2.10 Permutations and combinations — formulae

**Rules.**
1. nPr = n!/(n − r)!; nCr = n!/[r!(n − r)!]; nPr = r!·nCr.
2. nCr = nC(n−r); nCr + nC(r−1) = (n+1)Cr.
3. Permutations of n objects with repeats: n!/(p!q!r!).
4. Circular arrangements: (n − 1)!.
5. nC₀ = nCn = 1.

**Worked example.** 5C2 = 10; 5P2 = 20.

**Common errors.** Using combination when order matters.

### 2.11 Applications of permutations and combinations

**Key facts**
1. Arranging letters of a word (repeats): MISSISSIPPI = 11!/(4!4!2!).
2. Items together: treat as a block. Never together: total − together.
3. Selecting committees with conditions; handshake: nC2.
4. Number of diagonals of n-gon: nC2 − n.
5. Rank of a word in dictionary.

**Worked example.** Arrangements of "DELHI" with vowels together: block EI (2!) and others: 4! × 2 = 48.

**Common errors.** Forgetting to arrange within a block.

> **🧠 Mnemonic — permutation vs combination**
> **"Pick = Combination, Place = Permutation"**
> *Why it sticks:* P for Place/Position, C for Choose/Committee.

### 2.12 Binomial theorem for a positive integral index

**Rules.** (a + b)ⁿ = Σ nCr aⁿ⁻ʳ bʳ (r from 0 to n), n + 1 terms.

**Key facts**
1. Σ nCr = 2ⁿ; Σ (−1)ʳ nCr = 0.
2. (1 + x)ⁿ = Σ nCr xʳ.
3. Coefficients of equidistant terms from ends are equal.

**Worked example.** (x + 2)³ = x³ + 6x² + 12x + 8.

**Common errors.** Using powers wrongly in the sign for (a − b).

### 2.13 Pascal's triangle

**Definition.** Triangular array where each entry is the sum of the two above; row n gives coefficients of (a + b)ⁿ.

**Key facts.** Rows: 1; 1 1; 1 2 1; 1 3 3 1; 1 4 6 4 1; sum of row n = 2ⁿ.

**Worked example.** (a + b)⁴ coefficients 1, 4, 6, 4, 1.

**Common errors.** Starting row index at 1 instead of 0.

### 2.14 General and middle terms

**Rules.** General term T(r+1) = nCr aⁿ⁻ʳ bʳ. Middle term: n even → term (n/2 + 1); n odd → two middle terms (n+1)/2 and (n+3)/2.

**Key facts.** Term independent of x: set the power of x to zero. Greatest coefficient: middle term.

**Worked example.** Coefficient of x² in (1 + x)⁵ = 5C2 = 10. Middle term of (x + y)⁶ is T₄ = 20x³y³.

**Common errors.** Using r instead of r + 1 for the term number.

### 2.15 Arithmetic progression

**Rules.** aₙ = a + (n − 1)d; Sₙ = n/2 [2a + (n − 1)d] = n/2 (a + l).

**Key facts**
1. Common difference d; if three numbers a − d, a, a + d are in AP.
2. aₙ = Sₙ − Sₙ₋₁.
3. Sum of first n natural numbers n(n+1)/2.

**Worked example.** 2, 5, 8,… a₁₀ = 2 + 27 = 29; S₁₀ = 5(4 + 27) = 155.

**Common errors.** Using n instead of n − 1.

### 2.16 Arithmetic mean

**Rules.** AM of a and b = (a + b)/2. n arithmetic means between a and b: d = (b − a)/(n + 1).

**Worked example.** Insert 3 AMs between 4 and 20: d = 4 → 8, 12, 16.

**Common errors.** Using n instead of n + 1 in the denominator.

### 2.17 Geometric progression

**Rules.** aₙ = arⁿ⁻¹; Sₙ = a(rⁿ − 1)/(r − 1) (r > 1) or a(1 − rⁿ)/(1 − r); S∞ = a/(1 − r), |r| < 1.

**Key facts.** Three terms a/r, a, ar. Product of equidistant terms constant.

**Worked example.** 3, 6, 12,…: S₆ = 3(63) = 189. 1 + ½ + ¼ + … = 2.

**Common errors.** Using S∞ when |r| ≥ 1.

### 2.18 Geometric mean

**Rules.** GM of a and b = √(ab). n GMs between a and b: ratio r = (b/a)^(1/(n+1)).

**Worked example.** GM of 4 and 9 = 6. Two GMs between 3 and 24: r = 2 → 6, 12.

**Common errors.** Using AM formula for GM.

### 2.19 Sum to n terms and infinite GP

**Key facts.** 0.333… = 0.3 + 0.03 + … = (3/10)/(1 − 1/10) = 1/3; recurring decimals as infinite GP. If the sum is infinite, converges iff |r| < 1.

**Worked example.** 0.7̄ = 0.7/(1 − 0.1) = 7/9.

**Common errors.** Forgetting that a is the first term in S∞.

### 2.20 Relation between AM and GM

**Rules.** AM ≥ GM, with equality iff a = b: (a + b)/2 ≥ √(ab) for positive a, b. Also AM · HM = GM² for two numbers.

**Key facts.** Useful for min/max: sum fixed → product max when equal.

**Worked example.** x + 1/x ≥ 2 for x > 0.

**Common errors.** Applying AM–GM for negative numbers.

> **🧠 Mnemonic — AM, GM, HM order**
> **"AGH: Arithmetic ≥ Geometric ≥ Harmonic"**
> *Why it sticks:* alphabetical order A, G, H equals the descending size order.


---

## Unit 3 — Coordinate Geometry

### 3.1 Brief recall of two-dimensional geometry

**Rules.**
1. Distance: d = √[(x₂ − x₁)² + (y₂ − y₁)²].
2. Section formula (internal, m:n): ((mx₂ + nx₁)/(m+n), (my₂ + ny₁)/(m+n)); midpoint ((x₁+x₂)/2, (y₁+y₂)/2); external: (mx₂ − nx₁)/(m − n).
3. Centroid ((x₁+x₂+x₃)/3, (y₁+y₂+y₃)/3).
4. Area of triangle = ½|x₁(y₂ − y₃) + x₂(y₃ − y₁) + x₃(y₁ − y₂)|.

**Worked example.** Distance from (1, 2) to (4, 6) = √(9 + 16) = 5.

**Common errors.** Forgetting the absolute value in the area formula.

### 3.1a Shifting of origin

**Definition.** **Shifting (translation) of origin** moves the origin O to a new point O′(h, k) while the axes stay parallel to the old ones.

**Key facts**
1. If a point has old coordinates (x, y) and new coordinates (X, Y), then x = X + h and y = Y + k.
2. Equivalently X = x − h and Y = y − k.
3. Distances, slopes and angles are unchanged by shifting the origin; only equations simplify.

**Worked example.** Origin shifted to (2, 3). New coordinates of (5, 7): X = 5 − 2 = 3, Y = 7 − 3 = 4, so (3, 4). The line y = 2x + 1 becomes Y + 3 = 2(X + 2) + 1, i.e. Y = 2X + 2.

**Common errors.** Adding h and k instead of subtracting when finding the new coordinates.

### 3.2 Slope of a line

**Definition.** m = tan θ = (y₂ − y₁)/(x₂ − x₁), θ is inclination (0° ≤ θ < 180°).

**Key facts**
1. Parallel: m₁ = m₂; perpendicular: m₁m₂ = −1.
2. Horizontal line m = 0; vertical line slope undefined.
3. Collinear points: equal slopes.

**Worked example.** Points (1, 2), (3, 8): m = 3.

**Common errors.** Using Δx/Δy.

### 3.3 Angle between two lines

**Rules.** tan θ = |(m₂ − m₁)/(1 + m₁m₂)|. Perpendicular if 1 + m₁m₂ = 0; parallel if m₁ = m₂.

**Worked example.** m₁ = 1, m₂ = 2: tan θ = |(2 − 1)/(1 + 2)| = 1/3.

**Common errors.** Dropping the modulus (angle between lines is acute by convention).

### 3.4 Various forms of the equation of a line

**Rules.**
1. Horizontal y = b, vertical x = a.
2. Point–slope: y − y₁ = m(x − x₁).
3. Two-point: y − y₁ = [(y₂ − y₁)/(x₂ − x₁)](x − x₁).
4. Slope–intercept: y = mx + c.
5. Intercept: x/a + y/b = 1.
6. Normal: x cos α + y sin α = p.

**Worked example.** Line through (1, 2) with m = 3: y − 2 = 3(x − 1) ⇒ y = 3x − 1.

**Common errors.** Mistaking intercept form for lines through the origin.

> **🧠 Mnemonic — forms of a line**
> **"P-T-S-I-N: Point-slope, Two-point, Slope-intercept, Intercept, Normal"**
> *Why it sticks:* a list in the order of increasing special data.

### 3.5 General equation of a line

**Rules.** Ax + By + C = 0; slope = −A/B; x-intercept −C/A; y-intercept −C/B. Reduce to normal form dividing by ±√(A² + B²).

**Key facts.** Family of lines through intersection of L₁ and L₂: L₁ + λL₂ = 0. Parallel lines Ax + By + C₁ = 0 and Ax + By + C₂ = 0 are at distance |C₁ − C₂|/√(A² + B²).

**Worked example.** 3x + 4y − 12 = 0: intercepts 4 and 3, slope −3/4.

**Common errors.** Forgetting to reduce to the same A and B before using the parallel distance.

### 3.6 Distance of a point from a line

**Rules.** d = |Ax₁ + By₁ + C|/√(A² + B²).

**Worked example.** Distance of (1, 2) from 3x + 4y − 10 = 0: |3 + 8 − 10|/5 = 0.2.

**Common errors.** Not putting the line in the form Ax + By + C = 0.

### 3.7 Sections of a cone — circle

**Definition.** A **circle** is the locus of points at a constant distance (radius) from a fixed point (centre).

**Rules.** (x − h)² + (y − k)² = r²; general x² + y² + 2gx + 2fy + c = 0 with centre (−g, −f), radius √(g² + f² − c).

**Key facts.** Obtained by cutting a cone with a plane perpendicular to the axis.

**Worked example.** x² + y² − 4x + 6y − 12 = 0: centre (2, −3), r = √(4 + 9 + 12) = 5.

**Common errors.** Missing the sign change in the centre.

### 3.8 Parabola

**Definition.** Locus of a point equidistant from a fixed point (focus) and a fixed line (directrix); e = 1.

**Rules.**
| Equation | Focus | Directrix | Axis | Latus rectum |
|---|---|---|---|---|
| y² = 4ax | (a, 0) | x = −a | x-axis | 4a |
| y² = −4ax | (−a, 0) | x = a | x-axis | 4a |
| x² = 4ay | (0, a) | y = −a | y-axis | 4a |
| x² = −4ay | (0, −a) | y = a | y-axis | 4a |

**Worked example.** y² = 12x: a = 3; focus (3, 0); directrix x = −3; LR = 12.

**Common errors.** Mixing 4a with a for the latus rectum.

### 3.9 Ellipse

**Definition.** Locus of points whose sum of distances from two foci is constant (2a).

**Rules.** x²/a² + y²/b² = 1 (a > b): foci (±ae, 0); e = √(1 − b²/a²) < 1; major axis 2a; minor 2b; LR = 2b²/a; directrices x = ±a/e. If b > a, major along y.

**Key facts.** c² = a² − b² with c = ae.

**Worked example.** x²/25 + y²/9 = 1: e = 4/5, foci (±4, 0), LR = 18/5.

**Common errors.** Using c² = a² + b² (that is for hyperbola).

### 3.10 Hyperbola

**Definition.** Locus of points whose difference of distances from two foci is constant (2a).

**Rules.** x²/a² − y²/b² = 1: foci (±ae, 0); e = √(1 + b²/a²) > 1; transverse axis 2a; conjugate 2b; LR = 2b²/a; asymptotes y = ±(b/a)x.

**Key facts.** c² = a² + b². Rectangular hyperbola: a = b, e = √2.

**Worked example.** x²/16 − y²/9 = 1: e = 5/4; foci (±5, 0).

**Common errors.** Taking c² = a² − b².

> **🧠 Mnemonic — conic eccentricity**
> **"Circle 0, Ellipse <1, Parabola 1, Hyperbola >1" (C-E-P-H = 0, <1, 1, >1)**
> *Why it sticks:* eccentricity rises in the order "CEPH".

### 3.11 Standard equations and simple properties of conics; degenerate cases

**Key facts**
1. Plane section of a double cone: perpendicular to axis → circle; inclined to axis but cutting only one nappe → ellipse; parallel to a generator → parabola; cutting both nappes → hyperbola.
2. **Degenerate** conics: a point (plane through vertex only), a single line (tangent to cone through vertex), a pair of intersecting lines (plane through vertex cutting both nappes).
3. General second degree equation Ax² + Bxy + Cy² + … ; discriminant B² − 4AC: < 0 ellipse/circle, = 0 parabola, > 0 hyperbola.

**Worked example.** x² − y² = 0 is a pair of lines y = ±x (degenerate hyperbola).

**Common errors.** Calling a pair of lines a hyperbola.

### 3.12 Coordinate axes and planes in three dimensions

**Key facts**
1. Three mutually perpendicular axes x, y, z meeting at the origin; three coordinate planes xy, yz, zx divide space into 8 octants.
2. Point on x-axis (x, 0, 0); on xy-plane (x, y, 0).
3. Right-handed system.

**Worked example.** (−2, 3, 4) lies in the octant with x < 0, y > 0, z > 0.

**Common errors.** Forgetting the third coordinate of a point in a plane.

### 3.13 Coordinates of a point; distance between two points

**Rules.** Distance = √[(x₂ − x₁)² + (y₂ − y₁)² + (z₂ − z₁)²]; distance from origin √(x² + y² + z²).

**Worked example.** (1, 2, 3) to (4, 6, 15): √(9 + 16 + 144) = 13.

**Common errors.** Omitting the z difference.

### 3.14 Section formula (3D)

**Rules.** Internal m:n: ((mx₂ + nx₁)/(m+n), (my₂ + ny₁)/(m+n), (mz₂ + nz₁)/(m+n)); midpoint average; centroid of a triangle average of three vertices.

**Worked example.** Point dividing (1, 2, 3) and (7, 8, 9) in 1:2: (3, 4, 5).

**Common errors.** Swapping m and n.


---

## Unit 4 — Calculus

### 4.1 Intuitive idea of a limit

**Definition.** lim(x→a) f(x) = L if f(x) approaches L as x approaches a (from both sides; left- and right-hand limits equal).

**Key facts**
1. Limit need not equal f(a); f(a) may be undefined.
2. Algebra: sum, product, quotient (denominator limit ≠ 0).
3. Standard: lim(x→a) (xⁿ − aⁿ)/(x − a) = n aⁿ⁻¹.

**Worked example.** lim(x→2) (x² − 4)/(x − 2) = lim(x + 2) = 4.

**Common errors.** Substituting x = a into 0/0 without simplifying.

### 4.2 Limits of polynomial and rational functions

**Rules.** For a polynomial, lim(x→a) p(x) = p(a). For rational p/q: p(a)/q(a) if q(a) ≠ 0; if 0/0, factorise and cancel.

**Worked example.** lim(x→1) (x³ − 1)/(x − 1) = 3.

**Common errors.** Cancelling terms rather than factors.

### 4.3 Limits of trigonometric, exponential and logarithmic functions

**Rules.**
1. lim(x→0) sin x/x = 1; lim tan x/x = 1; lim (1 − cos x)/x² = ½; lim (1 − cos x)/x = 0.
2. lim(x→0) (eˣ − 1)/x = 1; lim (aˣ − 1)/x = ln a.
3. lim(x→0) ln(1 + x)/x = 1.
4. lim(x→0) (1 + x)^(1/x) = e.

**Worked example.** lim(x→0) sin 3x/x = 3. lim(x→0) sin 5x/sin 2x = 5/2.

**Common errors.** Using sin x/x = 1 when x does not tend to 0 (x in degrees too).

> **🧠 Mnemonic — standard limits**
> **"SET-L: Sin, Exp, Tan, Log all give 1 (or ln a)"**
> sin x/x → 1; tan x/x → 1; (eˣ − 1)/x → 1; ln(1+x)/x → 1
> *Why it sticks:* all four standard limits are 1 at x → 0 (radians).

### 4.4 Derivative as rate of change and slope of a tangent

**Definition.** f′(x) = lim(h→0) [f(x + h) − f(x)]/h, the instantaneous rate of change; geometrically the slope of the tangent to y = f(x).

**Key facts**
1. Notation dy/dx; v = dx/dt; a = dv/dt.
2. Tangent at (x₁, y₁): y − y₁ = f′(x₁)(x − x₁).
3. Differentiable at a ⇒ continuous at a (not conversely, e.g. |x| at 0).

**Worked example.** y = x² at x = 3: slope = 6; tangent y − 9 = 6(x − 3).

**Common errors.** Using the secant slope for the tangent slope.

### 4.5 Derivative from first principles

**Rules.** Compute [f(x + h) − f(x)]/h and take h → 0.

**Worked example.** f = x²: (2xh + h²)/h → 2x. f = sin x: f′ = cos x; f = 1/x: −1/x².

**Common errors.** Setting h = 0 before simplifying.

### 4.6 Derivatives of polynomial and trigonometric functions

**Rules.**
| f(x) | f′(x) |
|---|---|
| c | 0 |
| xⁿ | n xⁿ⁻¹ |
| sin x | cos x |
| cos x | −sin x |
| tan x | sec²x |
| cot x | −cosec²x |
| sec x | sec x tan x |
| cosec x | −cosec x cot x |

**Worked example.** d/dx(x³ + 2 sin x) = 3x² + 2 cos x.

**Common errors.** Missing the negative sign for cos, cot and cosec.

> **🧠 Mnemonic — "co" functions are negative**
> **"Co- means minus"**
> cos, cot, cosec derivatives carry a minus sign
> *Why it sticks:* the 'co' functions all take a negative.

### 4.7 Algebra of derivatives

**Rules.** (u ± v)′ = u′ ± v′; (uv)′ = u′v + uv′ (product); (u/v)′ = (u′v − uv′)/v² (quotient); (cu)′ = cu′.

**Worked example.** d/dx[x² sin x] = 2x sin x + x² cos x.

**Common errors.** Writing (uv)′ = u′v′.

> **🧠 Mnemonic — quotient rule**
> **"Low d-high minus high d-low, over the square of what's below"**
> (u/v)′ = (v u′ − u v′)/v²
> *Why it sticks:* a rhyme.


---

## Unit 5 — Mathematical Reasoning

### 5.1 Mathematically acceptable statements

**Definition.** A **statement** (proposition) is a sentence that is either true or false, but not both.

**Key facts**
1. Questions, commands, exclamations and opinions are not statements.
2. "Open" sentences such as "x + 2 = 5" are not statements until x is given a value.
3. A statement is acceptable only if its truth value can be decided.

**Worked example.** "The sum of 3 and 4 is 8" is a (false) statement. "Close the door" is not a statement. "What is your name?" is not a statement.

**Common errors.** Treating a false sentence as "not a statement"; false statements are still statements.

### 5.2 Connecting words and phrases: "and", "or", "if and only if", "implies", "implied by", "there exists"

**Definition.** **Compound statements** are formed from simple statements using connectives; "and" (conjunction), "or" (disjunction), "implies / if-then" (conditional), "if and only if" (biconditional) and the quantifiers "for all" and "there exists".

**Key facts**
1. p and q is true only when both p and q are true.
2. p or q is false only when both are false. The "or" is inclusive unless stated otherwise.
3. p implies q (p => q) is false only when p is true and q is false.
4. p if and only if q (p <=> q) is true when p and q have the same truth value; it means p => q and q => p.
5. "q is implied by p" means p => q. "There exists" asserts at least one example; "for all" asserts every case.

**Worked example.** Let p: 2 is even, q: 3 is even. p and q: false. p or q: true. p => q: true => false, so false. q => p: false => true, so true.

**Common errors.** Reading "p or q" as "exactly one"; saying p => q is false when p is false (it is true).

> **🧠 Mnemonic — when each connective is false**
> **"AND needs Both; OR fails only on Neither; IF-THEN fails on True-then-False"**
> AND — false unless both true
> OR — false only if both false
> IF p THEN q — false only for p true, q false
> *Why it sticks:* a promise is broken only when the condition happened and the result did not.

### 5.3 Validating statements involving these connectives

**Definition.** **Validating** a statement means deciding whether it is true, using a direct proof, a proof by contradiction, or a counter-example.

**Key facts**
1. To prove "p and q": prove each of p and q.
2. To prove "p or q": show that if p is false then q is true (or the reverse).
3. To prove "p => q": assume p and show q (direct), or assume not q and show not p (contrapositive), or assume p and not q and reach a contradiction.
4. To prove "p <=> q": prove p => q and q => p.
5. "There exists x" is proved by one example; "for all x" is disproved by one counter-example.

**Worked example.** Show "if x is an integer and x^2 is even then x is even" using the contrapositive: if x is odd, x = 2k + 1 and x^2 = 4k^2 + 4k + 1 is odd. So not q => not p holds, hence the statement is true.

**Common errors.** Trying to prove a "for all" statement with a single example.

### 5.4 Negation and contradiction

**Definition.** The **negation** of a statement p, written ~p, is the statement that is true when p is false and false when p is true. **Proof by contradiction** assumes the negation of the claim and derives an impossibility.

**Key facts**
1. ~(p and q) = ~p or ~q; ~(p or q) = ~p and ~q.
2. ~(for all x, P(x)) = there exists x with not P(x); ~(there exists x, P(x)) = for all x, not P(x).
3. ~(p => q) = p and ~q.

**Worked example.** Negate "All primes are odd": there exists a prime that is not odd (true, e.g. 2).

**Common errors.** Negating "all are" as "none are"; the correct negation is "at least one is not".

### 5.5 Converse and contrapositive

**Definition.** For the conditional p => q, the **converse** is q => p, the **contrapositive** is ~q => ~p, and the **inverse** is ~p => ~q.

**Key facts**
1. A conditional and its contrapositive are logically equivalent.
2. The converse and the inverse are equivalent to each other, but not to the original.
3. p <=> q is true when both p => q and its converse hold.

**Worked example.** p => q: "If it rains, the ground is wet". Converse: "If the ground is wet, it rains". Contrapositive: "If the ground is not wet, it does not rain".

**Common errors.** Assuming the converse of a true statement is also true.

> **🧠 Mnemonic — converse vs contrapositive**
> **"Converse Flips, Contrapositive Flips and Negates"**
> Converse — swap the parts: q => p
> Contrapositive — swap and negate both: ~q => ~p
> *Why it sticks:* only the doubly-changed version stays equivalent to the original.

---

## Unit 6 — Statistics and Probability

### 6.1 Measures of dispersion — range

**Definition.** **Dispersion** measures the spread of data. **Range** = maximum − minimum; coefficient of range = (L − S)/(L + S).

**Key facts.** Easy but depends only on extremes.

**Worked example.** Data 5, 9, 12, 20: range = 15.

**Common errors.** Using range for grouped data without class limits.

### 6.2 Mean deviation

**Rules.** M.D.(x̄) = Σ|xᵢ − x̄|/n (ungrouped); Σfᵢ|xᵢ − x̄|/Σfᵢ (grouped). Can be about median (M.D. is minimum about the median).

**Key facts.** Coefficient of M.D. = M.D./(mean or median).

**Worked example.** Data 2, 4, 6, 8, 10: mean 6; deviations 4, 2, 0, 2, 4 → M.D. = 12/5 = 2.4.

**Common errors.** Not taking absolute values.

### 6.3 Variance and standard deviation of ungrouped data

**Rules.** σ² = Σ(xᵢ − x̄)²/n = Σxᵢ²/n − x̄²; σ = √σ².

**Key facts**
1. Adding a constant leaves σ unchanged; multiplying by k multiplies σ by |k|.
2. Coefficient of variation C.V. = (σ/x̄) × 100%; lower C.V. = more consistent.

**Worked example.** Data 2, 4, 6, 8, 10: Σx² = 220; σ² = 44 − 36 = 8; σ = 2.83.

**Common errors.** Dividing by n − 1 (not used in Class 11).

> **🧠 Mnemonic — variance formula**
> **"Mean of squares minus square of mean"**
> σ² = Σx²/n − (Σx/n)²
> *Why it sticks:* the phrase order matches the formula.

### 6.4 Variance and standard deviation of grouped data

**Rules.**
1. Discrete: σ² = Σfᵢ(xᵢ − x̄)²/N = Σfᵢxᵢ²/N − x̄².
2. Step deviation: with d = (x − A)/h, σ² = h²[Σfd²/N − (Σfd/N)²].

**Worked example.** x: 1, 2, 3 with f: 1, 2, 1; N = 4; x̄ = 2; Σfx² = 1 + 8 + 9 = 18; σ² = 4.5 − 4 = 0.5.

**Common errors.** Forgetting to multiply by h² in step-deviation.

### 6.5 Analysis of frequency distributions with equal means but different variances

**Key facts**
1. Two distributions with same mean are compared using C.V.; the smaller C.V. is more consistent/stable.
2. For unequal means, always use C.V.

**Worked example.** A: mean 50, σ = 10 (C.V. 20%); B: mean 50, σ = 5 (C.V. 10%) → B more consistent.

**Common errors.** Comparing σ alone when means differ.

### 6.6 Random experiments and sample space

**Definition.** A **random experiment** has well-defined outcomes but unpredictable result. The **sample space** S is the set of all possible outcomes.

**Key facts**
1. Coin: S = {H, T}; die: {1,…,6}; two coins: 4 outcomes; two dice: 36.
2. n(S) for n coins = 2ⁿ.
3. Each outcome is a sample point.

**Worked example.** Two coins tossed: S = {HH, HT, TH, TT}.

**Common errors.** Treating HT and TH as the same outcome.

### 6.7 Events and occurrence of events

**Definition.** An **event** is a subset of S. Simple (one outcome) vs compound; sure event S; impossible event ∅.

**Key facts**
1. "A or B" = A ∪ B; "A and B" = A ∩ B; "not A" = A′.
2. Event A occurs when the outcome lies in A.

**Worked example.** Die: A = even {2, 4, 6}, B = > 3 {4, 5, 6}: A ∩ B = {4, 6}.

**Common errors.** Mistaking an event for an outcome.

### 6.8 Exhaustive and mutually exclusive events

**Definition.** **Mutually exclusive:** A ∩ B = ∅. **Exhaustive:** A ∪ B ∪ … = S. Both ⇒ partition.

**Key facts**
1. A and A′ are mutually exclusive and exhaustive.
2. Mutually exclusive ≠ independent.

**Worked example.** Die: {1, 2}, {3, 4}, {5, 6} partition S.

**Common errors.** Confusing mutually exclusive with independent events.

### 6.9 Axiomatic probability

**Rules.** (i) 0 ≤ P(E) ≤ 1; (ii) P(S) = 1; (iii) for mutually exclusive events P(A ∪ B) = P(A) + P(B).

**Key facts.** P(∅) = 0; classical P(E) = n(E)/n(S) for equally likely outcomes; ΣP(ωᵢ) = 1.

**Worked example.** P(getting a head) = ½.

**Common errors.** Probability outside [0, 1] after assigning values.

### 6.10 Probability of an event

**Rules.** P(E) = favourable outcomes/total outcomes. Odds in favour = P(E)/P(E′).

**Worked example.** Two dice: sum 7 has 6 outcomes → 6/36 = 1/6. Card: P(king) = 4/52 = 1/13.

**Common errors.** Counting unequal-likelihood outcomes as equally likely (sum of dice).

### 6.11 Probability of "not", "and" and "or" events

**Rules.**
1. P(not A) = 1 − P(A).
2. P(A or B) = P(A) + P(B) − P(A and B); for mutually exclusive: P(A) + P(B).
3. P(A and B): for independent events P(A)P(B) (beyond the Class 11 core, shown for completeness).
4. P(A − B) = P(A) − P(A ∩ B); P(neither) = 1 − P(A ∪ B).

**Worked example.** From a deck: P(heart or king) = 13/52 + 4/52 − 1/52 = 16/52 = 4/13. P(at least one head in 3 tosses) = 1 − 1/8 = 7/8.

**Common errors.** Adding probabilities of non-exclusive events without subtracting the overlap.

> **🧠 Mnemonic — probability rules**
> **"NOT: one minus; OR: add minus overlap"**
> P(A′) = 1 − P(A); P(A ∪ B) = P(A) + P(B) − P(A ∩ B)
> *Why it sticks:* overlapped area is counted twice, so subtract once.


---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | De Morgan | "Break the bar, change the sign" | (A ∪ B)′ = A′ ∩ B′; (A ∩ B)′ = A′ ∪ B′ |
| 2 | special functions | "C-I-P-R-M-S-G" | Constant, Identity, Polynomial, Rational, Modulus, Signum, Greatest-integer |
| 3 | signs by quadrant | "All Students Take Chocolate" (ASTC) | I: All positive; II: Sin (cosec); III: Tan (cot); IV: Cos (sec) |
| 4 | compound angle signs | "Sin keeps, Cos flips" | sin(x ± y): same sign; cos(x ± y): opposite sign |
| 5 | powers of i | "i, −1, −i, 1" | i¹ = i, i² = −1, i³ = −i, i⁴ = 1 then repeat |
| 6 | counting rule | "AND multiplies, OR adds" |  |
| 7 | permutation vs combination | "Pick = Combination, Place = Permutation" |  |
| 8 | AM, GM, HM order | "AGH: Arithmetic ≥ Geometric ≥ Harmonic" |  |
| 9 | forms of a line | "P-T-S-I-N: Point-slope, Two-point, Slope-intercept, Intercept, Normal" |  |
| 10 | conic eccentricity | "Circle 0, Ellipse <1, Parabola 1, Hyperbola >1" (C-E-P-H = 0, <1, 1, >1) |  |
| 11 | standard limits | "SET-L: Sin, Exp, Tan, Log all give 1 (or ln a)" | sin x/x → 1; tan x/x → 1; (eˣ − 1)/x → 1; ln(1+x)/x → 1 |
| 12 | "co" functions are negative | "Co- means minus" | cos, cot, cosec derivatives carry a minus sign |
| 13 | quotient rule | "Low d-high minus high d-low, over the square of what's below" | (u/v)′ = (v u′ − u v′)/v² |
| 14 | variance formula | "Mean of squares minus square of mean" | σ² = Σx²/n − (Σx/n)² |
| 15 | probability rules | "NOT: one minus; OR: add minus overlap" | P(A′) = 1 − P(A); P(A ∪ B) = P(A) + P(B) − P(A ∩ B) |
| 16 | connectives false when | "AND needs Both; OR fails only on Neither; IF-THEN fails on True-then-False" | AND false unless both true ; OR false only if both false ; p => q false only for p true, q false |
| 17 | converse vs contrapositive | "Converse Flips, Contrapositive Flips and Negates" | converse q => p ; contrapositive ~q => ~p (equivalent to original) |

---

## Sources
- *Ganit / Mathematics*, Standard 11, GSSTB (NCERT-derived); supplementary *Mathematics Exemplar*, GSSTB; NCERT Mathematics Textbook for Class XI for the underlying content. Adapted from the Goa and Delhi notes and restructured to the Gujarat syllabus rows.
- Parent syllabus: `../GJ_Class-11_Science-PCM.md` §3.3.
- GSEB: https://www.gseb.org
