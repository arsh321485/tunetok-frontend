---
notes_for: school|TR|Class-11-Science-PCM
board: TBSE (Tripura Board of Secondary Education)
level: Class 11 (Higher Secondary Part I, Science-PCM, Tripura)
subject: Mathematics
textbook: Mathematics Part I and Part II (NCERT, Class XI; rationalised syllabus used by TBSE)
session: 2026-27
units_covered: 5
mnemonic_count: 21
last_written: 2026-10-14
---

# Tripura (TBSE) Class 11 Science (PCM) — Mathematics: Complete Study Notes

*Based on the syllabus in `../TR_Class-11_Science-PCM.md` §3.3 · Textbook: **Mathematics, Class XI (NCERT)** · 80 written + 20 internal*

## How to use these notes

TBSE splits the course: the **Half-Yearly** paper covers Trigonometric Functions, Complex Numbers and Quadratic Equations, Linear Inequalities, Permutations and Combinations, Straight Lines, Three-Dimensional Geometry, Limits and Statistics; the **Annual** paper covers Sets, Relations and Functions, Binomial Theorem, Sequences and Series, Conic Sections, Derivatives and Probability. The notes follow the five units (I Sets and Functions 23, II Algebra 25, III Coordinate Geometry 12, IV Calculus 8, V Statistics and Probability 12) and every sub-topic named in the TBSE syllabus has its own heading. Formulas are plain text: `^` is power, `sqrt` is square root, `C(n,r)` is nCr. Mnemonics carry a brain symbol and are collected at the end. An ordinary calculator is allowed in the TBSE paper; there is no overall choice (see the syllabus file for paper rules).

> ⚠️ Unverified — the TBSE syllabus names no Class XI Mathematics textbook; NCERT Class XI Mathematics is assumed (the Physics syllabus names NCERT/SCERT books). The syllabus itself is headed 2024-25 and is carried forward to 2026-27.

---

## Unit I — Sets and Functions (23 marks)

### 1.1 Sets — representations; empty, finite and infinite sets; equal sets; subsets; intervals of the reals; universal set

**Definition.** A **set** is a well-defined collection of distinct objects (called elements or members). "Well-defined" means it is always clear whether an object belongs to it.

**Key facts**
1. Notation: `a ∈ A` (belongs), `a ∉ A`. Sets are named by capital letters.
2. **Roster (tabular) form**: elements listed in braces, e.g. A = {1, 2, 3}. **Set-builder form**: A = {x : x is a natural number, x < 4}.
3. Standard sets: N (natural), W (whole), Z (integers), Q (rational), R (real).
4. Types: **empty set** (null, φ), **finite/infinite**, **singleton**, **equal sets** (same elements), **equivalent sets** (same number of elements), **subset** (A ⊂ B if every element of A is in B), **proper subset**, **power set** P(A) = set of all subsets, **universal set** U.
5. Intervals: (a, b) open, [a, b] closed, [a, b) and (a, b] semi-open.

**Rules**
- If n(A) = m, then number of subsets = 2^m, proper subsets = 2^m − 1, so n(P(A)) = 2^m.
- φ is a subset of every set; every set is a subset of itself.

**Worked example.** Write A = {x : x = 2n, n ∈ N, n ≤ 4} in roster form and find its number of subsets. For n = 1, 2, 3, 4: x = 2, 4, 6, 8. So A = {2, 4, 6, 8}, n(A) = 4, subsets = 2^4 = 16.

**Common errors**
- Writing φ = {0} or {φ}. The empty set has no element; {φ} has one element.
- Counting repeated elements twice: {1, 1, 2} = {1, 2}.
- Confusing ∈ (element of set) with ⊂ (set of set).

> **🧠 Mnemonic — number systems nested inside each other**
> **"N W Z Q R" — "Never Wear Zebra Quilts, Really"**
> N — Natural
> W — Whole
> Z — Integers (Zahlen)
> Q — Rational (Quotient)
> R — Real
> *Why it sticks:* each set sits inside the next one; the silly sentence keeps the order N ⊂ W ⊂ Z ⊂ Q ⊂ R.

### 1.2 Venn diagrams

**Definition.** A **Venn diagram** represents sets as regions (usually circles) inside a rectangle that stands for the universal set U.

**Key facts**
1. Overlap of circles = intersection; total area covered = union; area outside circles but inside rectangle = complement of the union.
2. Disjoint sets are drawn as non-overlapping circles; a subset is a circle inside another.
3. Useful for word problems: fill the innermost region (all sets) first and work outward.

**Rules**
- A − B is the part of A's circle outside B. Symmetric difference (A − B) ∪ (B − A) is the two crescents.
- Only-A = n(A) − n(A ∩ B).

**Worked example.** n(U) = 100, n(A) = 50, n(B) = 40, n(A ∩ B) = 15. Only A = 50 − 15 = 35; only B = 40 − 15 = 25; A ∪ B = 35 + 15 + 25 = 75; outside both = 100 − 75 = 25.

**Common errors**
- Putting the full n(A) in the A-only region when an overlap exists.
- Forgetting the region outside all circles (inside U).

### 1.3 Union, intersection, difference and complement of sets; properties of the complement

**Definition.** For sets A, B in universal set U: **Union** A ∪ B = {x : x ∈ A or x ∈ B}; **Intersection** A ∩ B = {x : x ∈ A and x ∈ B}; **Difference** A − B = {x : x ∈ A and x ∉ B}; **Complement** A' = U − A. Sets with A ∩ B = φ are **disjoint**.

**Key facts**
1. Laws: commutative, associative, distributive: A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C); A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C).
2. **De Morgan's laws**: (A ∪ B)' = A' ∩ B'; (A ∩ B)' = A' ∪ B'.
3. A ∪ A' = U, A ∩ A' = φ, (A')' = A.

**Rules**
- n(A ∪ B) = n(A) + n(B) − n(A ∩ B).
- n(A ∪ B ∪ C) = n(A) + n(B) + n(C) − n(A∩B) − n(B∩C) − n(A∩C) + n(A∩B∩C).

**Worked example.** In a class of 60, 35 like tea (T), 30 like coffee (C), 10 like both. Neither? n(T ∪ C) = 35 + 30 − 10 = 55. Neither = 60 − 55 = 5.

**Common errors**
- Forgetting to subtract the overlap n(A ∩ B) (double counting).
- De Morgan: the sign flips (∪ becomes ∩) when the complement is taken, students keep it unchanged.
- A − B ≠ B − A in general.

> **🧠 Mnemonic — De Morgan's laws**
> **"Break the bar, change the sign"**
> Break the bar — distribute the complement over each set
> Change the sign — ∪ turns into ∩, ∩ turns into ∪
> *Why it sticks:* a three-word action you can picture on the line over (A ∪ B).

### 1.4 Ordered pairs; Cartesian product of sets; number of elements in A × B; R × R × R

**Definition.** An **ordered pair** (a, b) has a first and second element; (a, b) = (c, d) iff a = c and b = d. The **Cartesian product** A × B = {(a, b) : a ∈ A, b ∈ B}.

**Key facts**
1. A × B ≠ B × A unless A = B (or one is empty).
2. If n(A) = p, n(B) = q then n(A × B) = pq.
3. A × φ = φ. R × R is the whole plane.
4. A × (B ∩ C) = (A × B) ∩ (A × C); A × (B ∪ C) = (A × B) ∪ (A × C).
5. **R × R × R** = {(x, y, z) : x, y, z ∈ R}, the set of ordered triples, i.e. all points of 3-D space; for finite sets n(A × B × C) = pqr.

**Worked example.** A = {1, 2}, B = {3, 4, 5}. A × B = {(1,3), (1,4), (1,5), (2,3), (2,4), (2,5)}; n = 2 × 3 = 6. B × A also has 6 pairs but different, e.g. (3, 1).

**Common errors**
- Treating (1, 3) and (3, 1) as the same pair.
- Dropping pairs: always pair each element of A with every element of B.

### 1.5 Relation — pictorial diagrams, domain, co-domain and range

**Definition.** A **relation** R from A to B is any subset of A × B. **Domain** = set of first elements; **range** = set of second elements actually used; **codomain** = B.

**Key facts**
1. If n(A) = p, n(B) = q, the number of relations from A to B = 2^(pq).
2. Relation can be written in roster form or as a rule, e.g. R = {(x, y) : y = x + 2}.
3. Inverse relation R^(-1) = {(b, a) : (a, b) ∈ R}.

**Worked example.** A = {1, 2, 3}, R = {(x, y) : y = x + 1, x, y ∈ A}. Pairs: x = 1 gives y = 2 ✓.; x = 2 gives 3 ✓.; x = 3 gives 4 ∉ A. So R = {(1,2), (2,3)}, domain {1, 2}, range {2, 3}, codomain {1, 2, 3}.

**Common errors**
- Confusing range with codomain.
- Including pairs whose second element is outside the set.

### 1.6 Function as a special relation; real-valued functions — domain and range

**Definition.** A **function** f from A to B is a relation in which every element of A has exactly one image in B. Written f : A → B, y = f(x).

**Key facts**
1. **Vertical line test**: each vertical line cuts the graph at most once.
2. Domain = allowed inputs; range = outputs obtained.
3. Algebra of functions: (f ± g)(x) = f(x) ± g(x); (fg)(x) = f(x)g(x); (f/g)(x) = f(x)/g(x), g(x) ≠ 0.
4. Real-valued functions need: no division by zero, no even root of a negative.

**Worked example.** Domain and range of f(x) = sqrt(x − 2). Need x − 2 ≥ 0, so domain [2, ∞). Output of square root is ≥ 0, so range [0, ∞).

**Common errors**
- Saying one input may have two outputs (that is not a function). Two inputs sharing one output is allowed.
- Ignoring the denominator when finding the domain.

### 1.7 Standard functions with graphs — constant, identity, polynomial, rational, modulus, signum, exponential, logarithmic and greatest-integer

**Definition.** A **real function** f : D → R is *standard* when it is one of the named families below; each has a characteristic graph.

**Key facts**

| Function | Rule | Domain | Range / graph |
|---|---|---|---|
| Constant | f(x) = c | R | {c}; horizontal line |
| Identity | f(x) = x | R | R; line through origin at 45 degrees |
| Polynomial | f(x) = a0 + a1x + ... + an x^n | R | depends on degree |
| Rational | f(x) = p(x)/q(x), q(x) ≠ 0 | R minus zeros of q | depends |
| Modulus | f(x) = abs(x) = x if x ≥ 0; −x if x < 0 | R | [0, ∞); V-shape |
| Signum | f(x) = 1 if x > 0; 0 if x = 0; −1 if x < 0 | R | {−1, 0, 1}; three horizontal pieces |
| Exponential | f(x) = a^x, a > 0, a ≠ 1 | R | (0, ∞); passes through (0, 1); rises if a > 1, falls if 0 < a < 1 |
| Logarithmic | f(x) = log_a x, a > 0, a ≠ 1 | (0, ∞) | R; passes through (1, 0); mirror image of a^x in y = x |
| Greatest integer | f(x) = [x] = greatest integer ≤ x | R | Z; step graph |

**Rules**
- log_a x = y means a^y = x. Hence a^x and log_a x are inverses of each other.
- [x + n] = [x] + n for an integer n; [x] = x exactly when x is an integer.

**Worked example.** [3.7] = 3, [−2.3] = −3, [5] = 5, signum(−8) = −1, abs(−8) = 8, 2^3 = 8 so log_2 8 = 3. Domain of f(x) = log(x − 1) is x − 1 > 0, i.e. (1, ∞).

**Common errors**
- [−2.3] = −2 is wrong; the greatest integer not exceeding −2.3 is −3.
- Allowing log of zero or a negative number, or a base ≤ 0 or equal to 1.
- Treating signum as x/abs(x) at x = 0 (value defined as 0 there).

> **🧠 Mnemonic — the nine standard functions**
> **"Cats In Pink Raincoats Make Silly Elephants Look Great"**
> C — Constant
> I — Identity
> P — Polynomial
> R — Rational
> M — Modulus
> S — Signum
> E — Exponential
> L — Logarithmic
> G — Greatest integer
> *Why it sticks:* a silly picture of cats in raincoats, in the syllabus order.

### 1.8 Sum, difference, product and quotient of functions

**Definition.** For real functions f and g with domains D_f and D_g, the **sum, difference, product and quotient** are defined point by point on the common domain D_f ∩ D_g.

**Key facts**
1. (f + g)(x) = f(x) + g(x); (f − g)(x) = f(x) − g(x); (fg)(x) = f(x) g(x).
2. (f/g)(x) = f(x)/g(x), only where g(x) ≠ 0, so the domain is D_f ∩ D_g minus the zeros of g.
3. For a real number c: (cf)(x) = c f(x).

**Worked example.** f(x) = x + 1 and g(x) = x − 1 on R. (f + g)(x) = 2x; (f − g)(x) = 2; (fg)(x) = x² − 1; (f/g)(x) = (x + 1)/(x − 1), domain R − {1}.

**Common errors**
- Forgetting to remove the zeros of g from the domain of f/g.
- Using the domain of only one of the two functions.
- Confusing (fg)(x) (product) with f(g(x)) (composition, not in this syllabus).

### 1.9 Positive and negative angles; measuring angles in radians and degrees and conversion from one measure to another

**Definition.** One **radian** is the angle subtended at the centre of a circle by an arc equal in length to the radius.

**Key facts**
0. An angle is **positive** when the rotation from the initial side is anticlockwise and **negative** when clockwise; angles of any size, positive or negative, are allowed.
1. 2π radians = 360 degrees, so π radians = 180 degrees.
2. 1 radian ≈ 57°16' (approx 57.3 degrees).
3. Angle in radians θ = l / r (arc length / radius).

**Rules**
- Radians = degrees × π/180; Degrees = radians × 180/π.
- Arc length l = rθ (θ in radians).

**Worked example.** Convert 75° to radians: 75 × π/180 = 5π/12. Arc of radius 6 cm with θ = π/3: l = 6 × π/3 = 2π cm.

**Common errors**
- Using l = rθ with θ in degrees.
- Forgetting that radian has no unit "degrees" attached.

### 1.10 Definition of trigonometric functions with the help of the unit circle; sin²x + cos²x = 1 for all x; signs, domain, range and graphs

**Definition.** For a point P(x, y) on the unit circle at angle θ: sin θ = y, cos θ = x, tan θ = y/x (x ≠ 0). Reciprocals: cosec = 1/sin, sec = 1/cos, cot = 1/tan.

**Key facts**
1. Signs by quadrant (ASTC); periods: sin, cos, cosec, sec = 2π; tan, cot = π.
2. Ranges: sin, cos in [−1, 1]; tan, cot in R; sec, cosec outside (−1, 1).
3. Even/odd: cos(−θ) = cos θ; sin(−θ) = −sin θ; tan(−θ) = −tan θ.
4. Reduction: sin(π/2 − θ) = cos θ, cos(π/2 − θ) = sin θ, sin(π − θ) = sin θ, cos(π − θ) = −cos θ.
5. Graphs: sin and cos are smooth waves of period 2π between −1 and 1 (cos is sin shifted left by π/2); tan is repeated branches with vertical asymptotes at odd multiples of π/2. Domains: sin, cos on R; tan, sec excluding (2n+1)π/2; cot, cosec excluding nπ.

| θ | 0 | 30 | 45 | 60 | 90 |
|---|---|---|---|---|---|
| sin | 0 | 1/2 | 1/sqrt2 | sqrt3/2 | 1 |
| cos | 1 | sqrt3/2 | 1/sqrt2 | 1/2 | 0 |
| tan | 0 | 1/sqrt3 | 1 | sqrt3 | not defined |

**Rules (identities)**
- sin²θ + cos²θ = 1; 1 + tan²θ = sec²θ; 1 + cot²θ = cosec²θ.

**Worked example.** If sin θ = 3/5, θ in quadrant II, find cos θ and tan θ. cos²θ = 1 − 9/25 = 16/25, cos θ = −4/5 (cos negative in II). tan θ = (3/5)/(−4/5) = −3/4.

**Common errors**
- Wrong sign in the quadrant.
- Writing sin²θ + cos²θ = 1 as sinθ + cosθ = 1.

> **🧠 Mnemonic — ratios in a right triangle**
> **SOH-CAH-TOA**
> SOH — Sin = Opposite / Hypotenuse
> CAH — Cos = Adjacent / Hypotenuse
> TOA — Tan = Opposite / Adjacent
> *Why it sticks:* three chunks that sound like a word.

> **🧠 Mnemonic — signs in the four quadrants**
> **ASTC — "All Students Take Coffee"** (anticlockwise from quadrant I)
> A — All positive (I)
> S — Sin (and cosec) positive (II)
> T — Tan (and cot) positive (III)
> C — Cos (and sec) positive (IV)
> *Why it sticks:* read round the circle starting top-right going anticlockwise.

> **🧠 Mnemonic — sin values at 0, 30, 45, 60, 90**
> **"0, 1, 2, 3, 4 under root, over 2"**
> sin = sqrt(0)/2, sqrt(1)/2, sqrt(2)/2, sqrt(3)/2, sqrt(4)/2 = 0, 1/2, 1/sqrt2, sqrt3/2, 1
> cos is the same list written backwards
> *Why it sticks:* a counting pattern 0 to 4 replaces five values.

### 1.11 Expressing sin(x ± y) and cos(x ± y) in terms of sin x, sin y, cos x, cos y; deducing the tan(x ± y) and cot(x ± y) identities

**Definition.** **Compound angles** are sums or differences x ± y; their ratios are expressed through those of x and y.

**Rules**
1. sin(x + y) = sin x cos y + cos x sin y; sin(x − y) = sin x cos y − cos x sin y.
2. cos(x + y) = cos x cos y − sin x sin y; cos(x − y) = cos x cos y + sin x sin y.
3. tan(x + y) = (tan x + tan y)/(1 − tan x tan y); tan(x − y) = (tan x − tan y)/(1 + tan x tan y). (Divide the sin and cos formulae and then numerator and denominator by cos x cos y.)
4. cot(x + y) = (cot x cot y − 1)/(cot y + cot x); cot(x − y) = (cot x cot y + 1)/(cot y − cot x).

**Worked example.** sin 75° = sin(45° + 30°) = sin 45° cos 30° + cos 45° sin 30° = (1/sqrt2)(sqrt3/2) + (1/sqrt2)(1/2) = (sqrt3 + 1)/(2 sqrt2). tan 15° = tan(45° − 30°) = (1 − 1/sqrt3)/(1 + 1/sqrt3) = (sqrt3 − 1)/(sqrt3 + 1) = 2 − sqrt3.

**Common errors**
- sin(x + y) = sin x + sin y (false).
- Sign mix-up: cos(x + y) has a minus, cos(x − y) has a plus.
- Writing the tan formula with the wrong sign in the denominator.

> **🧠 Mnemonic — sin and cos addition formulae**
> **"Sin cos, cos sin — same sign; Cos cos, sin sin — sign changes"**
> sin(x±y): sin x cos y ± cos x sin y (same sign as in the angle)
> cos(x±y): cos x cos y ∓ sin x sin y (opposite sign)
> *Why it sticks:* sin keeps its sign, cos flips it.

### 1.12 Sum-to-product identities for sin α ± sin β and cos α ± cos β

**Definition.** The **transformation formulae** convert a sum or difference of two sines or cosines into a product.

**Rules**
1. sin α + sin β = 2 sin((α+β)/2) cos((α−β)/2).
2. sin α − sin β = 2 cos((α+β)/2) sin((α−β)/2).
3. cos α + cos β = 2 cos((α+β)/2) cos((α−β)/2).
4. cos α − cos β = −2 sin((α+β)/2) sin((α−β)/2).

(They follow by putting x = (α+β)/2, y = (α−β)/2 in the addition formulae and adding or subtracting.)

**Worked example.** sin 75° + sin 15° = 2 sin 45° cos 30° = 2 (1/sqrt2)(sqrt3/2) = sqrt3/sqrt2 = sqrt6/2.

**Common errors**
- Dropping the minus sign in the cos α − cos β formula.
- Writing the half-angles as α+β and α−β instead of their halves.
- Putting sin α − sin β as sin·sin instead of cos·sin.

### 1.13 Identities for sin 2x, cos 2x, tan 2x, sin 3x, cos 3x and tan 3x

**Definition.** **Multiple-angle identities** express trigonometric ratios of 2x and 3x through those of x.

**Rules**
1. sin 2x = 2 sin x cos x = 2 tan x/(1 + tan²x).
2. cos 2x = cos²x − sin²x = 2cos²x − 1 = 1 − 2sin²x = (1 − tan²x)/(1 + tan²x).
3. tan 2x = 2 tan x/(1 − tan²x).
4. sin 3x = 3 sin x − 4 sin³x; cos 3x = 4 cos³x − 3 cos x; tan 3x = (3 tan x − tan³x)/(1 − 3 tan²x).

**Worked example.** If sin x = 3/5 (x acute) then cos x = 4/5, sin 2x = 2(3/5)(4/5) = 24/25, cos 2x = 1 − 2(9/25) = 7/25. sin 3x = 3(3/5) − 4(27/125) = 9/5 − 108/125 = (225 − 108)/125 = 117/125.

**Common errors**
- Writing sin 2x = 2 sin x (the factor cos x is lost).
- Mixing the three forms of cos 2x; pick the one that matches the given data.
- Sign error in sin 3x = 3 sin x − 4 sin³x.


---

## Unit II — Algebra (25 marks)

### 2.1 Complex numbers — need for complex numbers (from quadratics with no real roots) and algebraic properties

**Definition.** A **complex number** is z = a + ib, a, b real, i = sqrt(−1), i² = −1. a = Re(z), b = Im(z). Two complex numbers are equal iff real and imaginary parts are equal. **Need:** x² + 1 = 0 (or any quadratic with D < 0) has no real root; introducing i with i² = −1 makes every quadratic solvable.

**Key facts**
1. Powers of i: i¹ = i, i² = −1, i³ = −i, i⁴ = 1; i^n repeats with period 4.
2. **Conjugate** of z = a + ib is z̄ = a − ib. z + z̄ = 2a, z z̄ = a² + b².
3. Addition/multiplication follow ordinary algebra with i² = −1.
4. Division: z1/z2 = z1 z̄2 / (z2 z̄2) (multiply top and bottom by the conjugate).
5. Reciprocal: 1/z = z̄ / (a² + b²).

**Worked example.** (2 + 3i)/(1 − i) = (2 + 3i)(1 + i)/((1 − i)(1 + i)) = (2 + 2i + 3i + 3i²)/(1 + 1) = (2 − 3 + 5i)/2 = (−1 + 5i)/2. Also i^27: 27 = 4×6 + 3, so i^27 = i³ = −i.

**Common errors**
- Writing i² = 1.
- sqrt(−a) × sqrt(−b) = sqrt(ab) is false; use i first: sqrt(−4) × sqrt(−9) = 2i × 3i = −6.
- Not rationalising the denominator.

> **🧠 Mnemonic — powers of i**
> **"i, −1, −i, 1 — then repeat"**
> i¹ = i
> i² = −1
> i³ = −i
> i⁴ = 1
> *Why it sticks:* a 4-beat loop; divide the power by 4 and use the remainder.

### 2.2 The Argand plane

**Definition.** In the **Argand plane** z = a + ib is plotted as the point (a, b); x-axis = real axis, y-axis = imaginary axis. **Modulus** |z| = sqrt(a² + b²). **Argument** θ = angle from positive real axis with tan θ = b/a (quadrant of (a, b) decides θ); **principal argument** −π < θ ≤ π.

**Key facts**
1. **Polar form**: z = r(cos θ + i sin θ), r = |z|. (Retained in the rationalised syllabus, as the syllabus note states.)
2. |z1 z2| = |z1||z2|; |z1/z2| = |z1|/|z2|; |z̄| = |z|; z z̄ = |z|².
3. |z1 + z2| ≤ |z1| + |z2| (triangle inequality).
4. arg(z1 z2) = arg z1 + arg z2 (mod 2π).

**Worked example.** z = 1 + i. |z| = sqrt(1 + 1) = sqrt2. tan θ = 1, point in quadrant I, θ = π/4. So z = sqrt2 (cos π/4 + i sin π/4).

**Common errors**
- Taking θ = tan⁻¹(b/a) blindly: for −1 + i the answer is 3π/4, not −π/4.
- Writing |z| = a + b.

### 2.3 Quadratic equations (solution in the complex number system)

**Definition.** A **quadratic equation** is ax² + bx + c = 0, a ≠ 0. Over complex numbers it always has two roots.

**Rules**
1. Roots x = (−b ± sqrt(D)) / 2a, **discriminant** D = b² − 4ac.
2. D > 0: two distinct real roots; D = 0: equal real roots; D < 0: two non-real conjugate complex roots, x = (−b ± i sqrt(−D))/2a.
3. Sum of roots = −b/a; product = c/a.

**Worked example.** x² + x + 1 = 0: D = 1 − 4 = −3. x = (−1 ± i sqrt3)/2.

**Common errors**
- Using sqrt(D) with D negative as real.
- Forgetting that complex roots of real-coefficient quadratics come in conjugate pairs.

> **🧠 Mnemonic — nature of roots from D**
> **"Positive Pair, Zero Twin, Negative Imaginary"**
> D > 0 — Positive: pair of distinct real roots
> D = 0 — Zero: twin (equal) roots
> D < 0 — Negative: imaginary (complex) roots
> *Why it sticks:* three signs map to three outcomes.

### 2.4 Linear inequalities — algebraic solution in one variable and representation on the number line

**Definition.** A **linear inequality** in one variable is of the form ax + b < 0 (or >, ≤, ≥). Its solution is the set of values making it true.

**Rules**
1. Adding/subtracting the same number to both sides keeps the sign.
2. Multiplying/dividing by a **positive** number keeps the sign; by a **negative** number **reverses** it.
3. Graph on number line: open circle for < or >; filled for ≤ or ≥. |x| < a means −a < x < a; |x| > a means x < −a or x > a.

**Worked example.** −3x + 5 ≤ 11. −3x ≤ 6. Divide by −3 and reverse: x ≥ −2. Solution [−2, ∞).

**Common errors**
- Not reversing the sign on dividing by a negative.
- Using a filled circle for strict inequality.

> **🧠 Mnemonic — when does the inequality flip?**
> **"Negative flips, Positive stays"**
> Multiply or divide by a negative — turn the sign around
> Multiply or divide by a positive — leave the sign
> *Why it sticks:* a negative sign "flips" the sign.

### 2.5 Fundamental principle of counting; factorial n

**Definition.** **Multiplication principle**: if one event can occur in m ways and, following it, another in n ways, the two together occur in m × n ways. **Addition principle**: if events are mutually exclusive, with m or n ways, total = m + n.

**Rules**
- "AND" (both, one after the other) multiply; "OR" (either) add.
- **Factorial**: n! = n(n−1)...1, 0! = 1.

**Worked example.** 3 shirts and 4 trousers: outfits = 3 × 4 = 12. 5 boys or 3 girls as captain: 5 + 3 = 8.

**Common errors**
- Adding where multiplication is needed.
- Forgetting that digits cannot repeat, or leading zero is not allowed, in number-forming.

### 2.6 Derivation of the formulae for nPr and nCr and the connection between them; simple applications

**Definition.** **Permutation** nPr = number of arrangements of r objects chosen from n (order matters). **Combination** nCr = number of selections (order does not matter).

**Rules**
1. nPr = n!/(n−r)!; nCr = n!/(r!(n−r)!) so nPr = r! × nCr.
2. nCr = nC(n−r); nCr + nC(r−1) = (n+1)Cr; nC0 = nCn = 1.
3. Permutations of n objects with p alike of one kind, q of another: n!/(p! q!).
4. Circular arrangements of n objects: (n−1)!.

**Worked example.** (a) 5P2 = 5!/3! = 5×4 = 20. (b) Committee of 3 from 6: 6C3 = 6×5×4/(3×2×1) = 20. (c) Letters of "MISSISSIPPI": 11!/(4! 4! 2!) = 34650.

**Common errors**
- Using permutation when order does not matter.
- Treating repeated letters as distinct.

> **🧠 Mnemonic — permutation vs combination**
> **"Permutation = Position, Combination = Committee"**
> P — Position matters (arrangement, rank, lock code)
> C — Committee: just who is chosen
> *Why it sticks:* both words start with the same letter as the idea.

### 2.7 Binomial theorem — historical perspective; statement and proof for positive integral indices; Pascal's triangle

**Definition.** For positive integer n: (a + b)^n = C(n,0)a^n + C(n,1)a^(n−1)b + ... + C(n,n)b^n = sum over r = 0..n of nCr a^(n−r) b^r.

**Key facts**
1. n + 1 terms; sum of the powers in each term = n.
2. Coefficients are row n of **Pascal's triangle**: 1; 1 1; 1 2 1; 1 3 3 1; 1 4 6 4 1.
3. Sum of coefficients: 2^n (put a = b = 1). (a − b)^n alternates signs.
4. **Middle term**: n even: one, the (n/2 + 1)th; n odd: two, the ((n+1)/2)th and ((n+3)/2)th.

**Historical note.** Binomial expansions for small powers and the triangle of coefficients were known to early Indian mathematicians (Pingala's Chandahshastra; Halayudha's Meru Prastara) and later in Persia and China; in Europe the triangle is named after Blaise Pascal.

> ⚠️ Unverified — the attributions in the historical note are textbook-level; check dates and names against the prescribed text.

**Proof (induction).** For n = 1: (a + b)¹ = C(1,0)a + C(1,1)b. Assume the result for n = k. Multiply by (a + b) and collect like terms; using C(k,r) + C(k,r−1) = C(k+1,r) the coefficients become C(k+1,r), which is the result for n = k + 1.

**Worked example.** (x + 2)^4 = x⁴ + 4x³(2) + 6x²(4) + 4x(8) + 16 = x⁴ + 8x³ + 24x² + 32x + 16.

**Common errors**
- Dropping the sign in (x − 2)^4.
- Using n terms instead of n + 1.

### 2.8 General term and middle term; simple applications

**Definition.** The **general term** of (a + b)^n is T(r+1) = nCr a^(n−r) b^r (the (r + 1)th term, r = 0, 1, ..., n).

**Worked example.** Coefficient of x³ in (1 + x)^6 using the general term T(r+1) = 6Cr x^r; r = 3 gives 6C3 = 20. For (x + 1/x)^6 constant term: T(r+1) = 6Cr x^(6−r) x^(−r) = 6Cr x^(6−2r); constant when 6 − 2r = 0, r = 3, value 6C3 = 20.

Middle term: (1 + x)^8 has n = 8 (even), one middle term, the (8/2 + 1) = 5th: T5 = C(8,4) x⁴ = 70x⁴. For (a + b)^7 there are two middle terms, the 4th and 5th.

**Common errors**
- Calling the term with r the "rth term"; it is the (r + 1)th.
- Not equating the exponent of x to the required power.

> **🧠 Mnemonic — general term of the binomial**
> **"T r-plus-1 = n C r, a down, b up"**
> T(r+1) — the term number is one more than r
> nCr — choose r
> a^(n−r) — power of first falls from n
> b^r — power of second rises from 0
> *Why it sticks:* "a down, b up" matches the power pattern.

### 2.9 Arithmetic mean (and arithmetic progression)

**Definition.** A **sequence** is an ordered list of numbers; a **series** is the sum of its terms. An **arithmetic progression (AP)** has a constant common difference d: a, a + d, a + 2d, ...

**Rules**
1. nth term: an = a + (n − 1)d.
2. Sum of n terms: Sn = n/2 [2a + (n − 1)d] = n/2 (a + l), l = last term.
3. Arithmetic mean of a and b: (a + b)/2. Three terms in AP: a − d, a, a + d.
4. Sum of first n natural numbers: n(n+1)/2.

**Worked example.** AP 3, 7, 11, ... : a = 3, d = 4. a10 = 3 + 9×4 = 39. S10 = 10/2 [6 + 36] = 5 × 42 = 210.

**Common errors**
- Using n instead of (n − 1) with d.
- Writing the sum formula with l when only the nth term index is known.

### 2.10 Geometric progression — general term, sum of n terms, infinite G.P. and its sum

**Definition.** A **geometric progression (GP)** has a constant common ratio r: a, ar, ar², ...

**Rules**
1. nth term: an = a r^(n−1).
2. Sum of n terms: Sn = a(r^n − 1)/(r − 1) for r > 1 (or a(1 − r^n)/(1 − r) for r < 1); Sn = na if r = 1.
3. **Infinite GP**: converges if |r| < 1, S∞ = a/(1 − r).
4. Three terms in GP: a/r, a, ar.

**Worked example.** GP 2, 6, 18, ...: a = 2, r = 3. a5 = 2 × 3⁴ = 162; S5 = 2(3⁵ − 1)/2 = 242. Infinite GP 8, 4, 2, ...: r = 1/2, S∞ = 8/(1 − 1/2) = 16.

**Common errors**
- Applying the infinite sum when |r| ≥ 1.
- Using r^n instead of r^(n−1) for the nth term.

> **🧠 Mnemonic — AP vs GP**
> **"AP adds, GP grows by multiplying"**
> AP — Add d each step (an = a + (n−1)d)
> GP — Geometric: multiply by r each step (an = a r^(n−1))
> *Why it sticks:* "Add" starts with A for AP; "Geometric" growth is multiplication.

### 2.11 Geometric mean; relation between A.M. and G.M.

**Definition.** For positive reals a and b: **AM** = (a + b)/2, **GM** = sqrt(ab). For n positive numbers AM = (sum)/n, GM = (product)^(1/n).

**Rules**
1. **AM ≥ GM**, with equality iff all numbers are equal.
2. For a, b: AM × HM = GM² (HM = 2ab/(a + b)); the NCERT chapter works AM-GM only; the HM relation is supplementary.
3. For a, b: arithmetic means inserted between them form an AP; geometric means form a GP.

**Worked example.** a = 4, b = 9: AM = 6.5, GM = sqrt36 = 6. 6.5 ≥ 6. Verified. Insert 2 GMs between 3 and 24: r³ = 24/3 = 8, r = 2; terms 3, 6, 12, 24.

**Common errors**
- Applying AM ≥ GM to negative numbers.
- Reversing the inequality.

> **🧠 Mnemonic — AM-GM order**
> **"AM is Always More"**
> A — Arithmetic mean
> M — Is More than or equal to
> G — Geometric mean
> *Why it sticks:* AM comes first alphabetically and is the larger.


---

## Unit III — Coordinate Geometry (12 marks)

### 3.1 Brief recall of two-dimensional geometry; slope of a line and angle between two lines

**Definition.** The **slope** of a line is m = tan θ, where θ is its **inclination** (angle with the positive x-axis, 0 ≤ θ < 180°).

**Key facts**
1. Through (x1, y1) and (x2, y2): m = (y2 − y1)/(x2 − x1); x-axis has m = 0, a vertical line has no slope.
2. Parallel lines: m1 = m2. Perpendicular lines: m1 m2 = −1.
3. General form Ax + By + C = 0 has slope −A/B.
4. Recall: distance between two points = sqrt[(x2 − x1)² + (y2 − y1)²]; midpoint = average of coordinates.

**Rules**
- Acute angle θ between lines of slopes m1, m2: tan θ = |(m1 − m2)/(1 + m1 m2)|. Lines are parallel if the angle is 0 and perpendicular if 1 + m1 m2 = 0.

**Worked example.** Slope of the line through (1, 2) and (3, 8) is (8 − 2)/(3 − 1) = 3. Angle between slopes 3 and 1/2: tan θ = |(3 − 1/2)/(1 + 3/2)| = (5/2)/(5/2) = 1, so θ = 45°.

**Common errors**
- Inverting the slope fraction (run over rise).
- Saying a vertical line has slope 0 (it is undefined).
- Dropping the modulus and getting an obtuse angle.

### 3.2 Equations of a line — parallel to an axis, point-slope, slope-intercept, two-point and intercept forms

**Definition.** The **equation of a line** is a linear relation satisfied by exactly the points on it.

**Rules (forms of equation)**
1. Parallel to an axis: y = b (horizontal, slope 0); x = a (vertical).
2. Point-slope: y − y1 = m(x − x1).
3. Two-point: y − y1 = [(y2 − y1)/(x2 − x1)](x − x1).
4. Slope-intercept: y = mx + c.
5. Intercept form: x/a + y/b = 1 (x-intercept a, y-intercept b).
6. (Beyond the TBSE list, in the NCERT chapter) Normal form: x cos α + y sin α = p.

**Worked example.** Line through (1, 2) and (3, 8): m = 3, so y − 2 = 3(x − 1), i.e. y = 3x − 1. A line with x-intercept 4 and y-intercept −3: x/4 + y/(−3) = 1, i.e. 3x − 4y = 12.

**Common errors**
- Using the intercept form for a line through the origin (both intercepts zero).
- Sign slip when converting y − y1 = m(x − x1) to slope-intercept form.

> **🧠 Mnemonic — forms of a straight line**
> **"Please Take Some Interesting Notes"**
> P — Point-slope
> T — Two-point
> S — Slope-intercept
> I — Intercept form
> N — Normal form (NCERT extra)
> *Why it sticks:* the sentence gives the textbook order of the five forms.

### 3.3 Distance of a point from a line

**Definition.** The **perpendicular distance** of point (x1, y1) from line Ax + By + C = 0 is the length of the perpendicular from the point to the line.

**Rules**
1. d = |A x1 + B y1 + C| / sqrt(A² + B²).
2. Distance between parallel lines Ax + By + C1 = 0 and Ax + By + C2 = 0: d = |C1 − C2| / sqrt(A² + B²) (coefficients of x and y must be the same first).

**Worked example.** Distance of (2, 3) from 3x + 4y − 5 = 0: |6 + 12 − 5| / sqrt(9 + 16) = 13/5 = 2.6.

**Common errors**
- Forgetting the modulus or the square root.
- Using parallel-line formula when coefficients of x, y have not been equalised.

### 3.4 Sections of a cone — circle, ellipse, parabola, hyperbola; a point, a straight line and a pair of intersecting lines as degenerate cases

**Definition.** A **conic section** is the curve in which a plane cuts a right circular double cone.

**Key facts**
1. Plane perpendicular to the axis: **circle**. Plane tilted so it cuts one nappe completely: **ellipse**. Plane parallel to a generator: **parabola**. Plane cutting both nappes: **hyperbola**.
2. **Degenerate cases** (plane through the vertex): a **point** (plane meets the cone only at the vertex), a **straight line** (plane touches along a generator, the parabola case), a **pair of intersecting lines** (the hyperbola case).
3. Focus-directrix definition: the ratio of distance from the focus to distance from the directrix is the eccentricity e.

**Rules**
- Eccentricity: circle e = 0, ellipse 0 < e < 1, parabola e = 1, hyperbola e > 1.

**Worked example.** A plane through the vertex of a double cone at an angle greater than the semi-vertical angle gives a single point; at exactly the semi-vertical angle, one line; at a smaller angle, a pair of intersecting lines.

**Common errors**
- Calling the degenerate cases true conics; they are limiting positions with the plane through the vertex.
- Mixing which tilt gives parabola (exactly parallel to a generator) and hyperbola (steeper, cuts both nappes).

> **🧠 Mnemonic — eccentricity of conics**
> **"Circle zero, Ellipse less, Parabola one, Hyperbola more"**
> Circle — e = 0
> Ellipse — e < 1
> Parabola — e = 1
> Hyperbola — e > 1
> *Why it sticks:* e climbs from 0 upwards in the same order as the curves open out.

### 3.5 Standard equation of a circle

**Definition.** A **circle** is the locus of points at a fixed distance r (radius) from a fixed point (centre).

**Rules**
1. Centre (h, k): (x − h)² + (y − k)² = r²; centre at origin: x² + y² = r².
2. General form: x² + y² + 2gx + 2fy + c = 0, centre (−g, −f), radius sqrt(g² + f² − c).

**Worked example.** x² + y² − 6x + 4y − 12 = 0: 2g = −6, 2f = 4 so g = −3, f = 2; centre (3, −2); r = sqrt(9 + 4 + 12) = 5.

**Common errors**
- Taking the centre as (g, f) instead of (−g, −f).
- Forgetting the square root in the radius.

### 3.6 Standard equation and simple properties of the parabola

**Definition.** A **parabola** is the locus of points equidistant from a fixed point (focus) and a fixed line (directrix).

**Rules**
1. y² = 4ax (opens right): focus (a, 0), directrix x = −a, axis the x-axis. y² = −4ax opens left.
2. x² = 4ay (opens up): focus (0, a), directrix y = −a. x² = −4ay opens down.
3. Latus rectum length = 4a; vertex at the origin; e = 1.

**Worked example.** y² = 12x: 4a = 12, a = 3; focus (3, 0); directrix x = −3; latus rectum 12.

**Common errors**
- Reading 4a as a.
- Placing the focus on the wrong axis (the squared variable's *other* axis is where it opens along).

### 3.7 Standard equation and simple properties of the ellipse

**Definition.** An **ellipse** is the locus of points the sum of whose distances from two fixed points (foci) is a constant 2a.

**Rules**
1. x²/a² + y²/b² = 1 with a > b: major axis 2a along the x-axis, minor axis 2b.
2. c² = a² − b²; foci (±c, 0); e = c/a < 1; latus rectum 2b²/a.
3. If b > a the major axis lies along the y-axis and foci are (0, ±c) with c² = b² − a².

**Worked example.** x²/25 + y²/9 = 1: a = 5, b = 3, c² = 16, c = 4; foci (±4, 0); e = 4/5; latus rectum = 2 × 9/5 = 18/5.

**Common errors**
- Using c² = a² + b² (that is the hyperbola).
- Taking a² to be the first denominator regardless of which is larger.

### 3.8 Standard equation and simple properties of the hyperbola

**Definition.** A **hyperbola** is the locus of points the difference of whose distances from two fixed points (foci) is a constant 2a.

**Rules**
1. x²/a² − y²/b² = 1: transverse axis 2a along the x-axis, conjugate axis 2b.
2. c² = a² + b²; foci (±c, 0); e = c/a > 1; latus rectum 2b²/a.
3. Asymptotes y = ±(b/a)x.

**Worked example.** x²/16 − y²/9 = 1: a = 4, b = 3, c² = 25, c = 5; foci (±5, 0); e = 5/4; latus rectum 2 × 9/4 = 9/2.

**Common errors**
- Using c² = a² − b² (that is the ellipse).
- Mixing up a² with the denominator of the *negative* term.

### 3.9 Coordinate axes and coordinate planes in three dimensions; coordinates of a point

**Definition.** In three dimensions the position of a point is given by (x, y, z) with respect to three mutually perpendicular axes X, Y, Z meeting at the origin O. They determine the **XY-, YZ- and ZX-planes**, which divide space into **eight octants**.

**Key facts**
1. Origin (0, 0, 0); a point on the x-axis is (a, 0, 0); in the XY-plane (x, y, 0).
2. z = 0 is the XY-plane; x = 0 the YZ-plane; y = 0 the ZX-plane.
3. Signs of (x, y, z) fix the octant; the first octant is (+, +, +).

**Worked example.** (−2, 3, −5) lies in the octant with signs (−, +, −). The foot of the perpendicular from (4, 3, 2) to the XY-plane is (4, 3, 0).

**Common errors**
- Putting a point on the z-axis as (0, 0, 0) plus a nonzero y or x.
- Forgetting that coordinates come in the order x, y, z.

### 3.10 Distance between two points in space

**Rules**
1. Distance between P(x1, y1, z1) and Q(x2, y2, z2): PQ = sqrt[(x2 − x1)² + (y2 − y1)² + (z2 − z1)²].
2. Distance of P from the origin = sqrt(x² + y² + z²).
3. (Extra, NCERT) Section formula, internal ratio m:n: ((m x2 + n x1)/(m + n), (m y2 + n y1)/(m + n), (m z2 + n z1)/(m + n)); midpoint = averages.

**Definition.** The distance formula is Pythagoras' theorem applied twice, first in the base plane and then vertically.

**Worked example.** Distance between (1, 2, 3) and (4, 6, 15): sqrt(9 + 16 + 144) = sqrt169 = 13. Midpoint = (2.5, 4, 9).

**Common errors**
- Forgetting the z-term.
- Mixing m and n in the section formula (m goes with the second point's coordinates).


---

## Unit IV — Calculus (8 marks)

### 4.1 Intuitive idea of limit

**Definition.** The **limit** of f(x) as x approaches a is L, written lim(x→a) f(x) = L, if f(x) gets arbitrarily close to L as x gets close to a (x ≠ a), approaching from either side.

**Key facts**
1. The **left-hand limit** (x → a⁻) and **right-hand limit** (x → a⁺) must be equal for the limit to exist.
2. The value of f at a itself is irrelevant to the limit.
3. Limit is a statement about nearness, not about the value at the point.

**Worked example.** f(x) = (x² − 1)/(x − 1) is undefined at x = 1, yet for x near 1 it equals x + 1, so lim(x→1) f(x) = 2. For f(x) = |x|/x: left limit −1, right limit +1, so the limit at 0 does not exist.

**Common errors**
- Equating the limit with f(a).
- Checking only one side.

### 4.2 Limits of polynomial, rational, trigonometric, exponential and logarithmic functions; algebra of limits

**Definition.** The **limit** of f(x) as x approaches a is L, written lim(x→a) f(x) = L, if f(x) gets arbitrarily close to L as x gets close to a (x ≠ a). It exists iff the left-hand limit equals the right-hand limit.

**Key facts**
1. Algebra of limits: limit of sum, difference, product, quotient (denominator limit ≠ 0) is the sum, difference, product, quotient of limits.
2. Method order: direct substitution; if 0/0, factorise and cancel, or rationalise.
3. Standard limits: lim(x→a) (x^n − a^n)/(x − a) = n a^(n−1); lim(x→0) sin x / x = 1 (x in radians); lim(x→0) (1 − cos x)/x = 0; lim(x→0) tan x / x = 1.
4. Limit of a polynomial at a = its value at a; limit of a rational function p/q at a = p(a)/q(a) if q(a) ≠ 0.
5. Exponential and logarithmic standard limits: lim(x→0) (e^x − 1)/x = 1; lim(x→0) log(1 + x)/x = 1; lim(x→0) (a^x − 1)/x = log_e a.

**Worked example.** lim(x→2) (x² − 4)/(x − 2): direct substitution gives 0/0. Factorise: (x − 2)(x + 2)/(x − 2) = x + 2 → 4. Also lim(x→0) sin 3x / x = 3 × (sin 3x)/(3x) → 3 × 1 = 3.

**Common errors**
- Cancelling before checking the form; or stopping at 0/0 and calling it 0 or undefined.
- Using sin x / x = 1 with x in degrees.
- Forgetting the left and right limits for modulus or greatest-integer functions.

> **🧠 Mnemonic — limit-evaluation routine**
> **"Sub, Factor, Rationalise"**
> S — Substitute directly
> F — Factorise and cancel if 0/0
> R — Rationalise (roots) if still 0/0
> *Why it sticks:* three verbs in the order you try them.

### 4.3 Derivative as a rate of change of a distance function and geometrically; definition of the derivative related to the slope of a tangent

**Definition.** The **derivative** of f at x is f'(x) = lim(h→0) [f(x + h) − f(x)] / h, if the limit exists. Geometrically it is the slope of the tangent to y = f(x) at that point.

**Key facts**
1. Alternative notations: dy/dx, f'(x), y'.
2. **Rate of change:** if s = f(t) is distance at time t, then ds/dt is the velocity; in general dy/dx is the instantaneous rate of change of y with respect to x.
3. Differentiable at a point means the limit exists; a differentiable function is continuous (not the reverse).

**Worked example.** f(x) = x²: f'(x) = lim [(x + h)² − x²]/h = lim (2xh + h²)/h = lim (2x + h) = 2x. For f(x) = sin x one gets cos x using sin(x + h) − sin x = 2 cos(x + h/2) sin(h/2).

**Common errors**
- Dividing by h before cancelling it from the numerator.
- Forgetting to take the limit h → 0 at the end.

### 4.4 Derivative of the sum, difference, product and quotient of functions

**Rules** (u, v functions of x, c constant)
1. (c)' = 0; (cu)' = c u'.
2. (u ± v)' = u' ± v'.
3. **Product rule**: (uv)' = u'v + uv'.
4. **Quotient rule**: (u/v)' = (u'v − uv')/v², v ≠ 0.

**Worked example.** y = (x² + 1)(x³ − 2): u = x² + 1, v = x³ − 2. y' = 2x(x³ − 2) + (x² + 1)(3x²) = 2x⁴ − 4x + 3x⁴ + 3x² = 5x⁴ + 3x² − 4x. Quotient: d/dx [x/(x + 1)] = [(1)(x + 1) − x(1)]/(x + 1)² = 1/(x + 1)².

**Common errors**
- (uv)' = u'v' (false).
- Quotient rule numerator order reversed (it is u'v − uv').

> **🧠 Mnemonic — quotient rule**
> **"Low d-High minus High d-Low, over Low squared"**
> Low = denominator v, High = numerator u
> (v u' − u v') / v²
> *Why it sticks:* a chant; "minus" keeps the order fixed.

### 4.5 Derivatives of polynomial and trigonometric functions

**Rules**
1. d/dx (x^n) = n x^(n−1); d/dx (constant) = 0.
2. d/dx (sin x) = cos x; d/dx (cos x) = −sin x.
3. d/dx (tan x) = sec²x; d/dx (cot x) = −cosec²x.
4. d/dx (sec x) = sec x tan x; d/dx (cosec x) = −cosec x cot x.

**Worked example.** y = 3x⁴ − 5x² + 7 + 2 sin x: y' = 12x³ − 10x + 2 cos x. y = tan x: y' = sec²x. y = x sin x: y' = sin x + x cos x (product rule).

**Common errors**
- d/dx (cos x) = sin x (sign lost).
- Differentiating a constant term as 1.
- Treating (sin x)² as sin x².

> **🧠 Mnemonic — which trig derivatives are negative**
> **"Co- means minus"**
> cos, cot, cosec — derivative carries a minus sign
> sin, tan, sec — derivative positive
> *Why it sticks:* every "co-" function gets a minus.


---

## Unit V — Statistics and Probability (12 marks)

### 5.1 Measures of dispersion — range and mean deviation of ungrouped and grouped data

**Definition.** **Dispersion** is the spread of data about a central value. **Range** = largest − smallest value. **Mean deviation** about a (mean or median) is the average of the absolute deviations from a.

**Rules**
1. Ungrouped: MD(a) = Σ|xi − a| / n.
2. Discrete frequency data: MD(a) = Σ fi|xi − a| / N, N = Σfi.
3. Continuous: use class marks xi. Mean x̄ = Σ fi xi / N.
4. Mean deviation is least about the median.

**Worked example.** Data 3, 5, 7, 9, 11. Mean = 35/5 = 7. Deviations |xi − 7|: 4, 2, 0, 2, 4, sum = 12. MD = 12/5 = 2.4.

**Common errors**
- Not taking absolute values (deviations about the mean sum to zero).
- Using the wrong centre (mean vs median).

### 5.2 Variance of ungrouped and grouped data

**Definition.** **Variance** σ² is the mean of the squared deviations from the mean.

**Rules**
1. Ungrouped: σ² = Σ(xi − x̄)² / n = Σxi²/n − (x̄)².
2. Frequency: σ² = Σ fi(xi − x̄)² / N = Σfi xi²/N − (x̄)².
3. Shortcut with assumed mean A and step h: σ² = h² [Σfi di²/N − (Σfi di/N)²], di = (xi − A)/h.

**Worked example.** Data 3, 5, 7, 9, 11 (mean 7): squares of deviations 16, 4, 0, 4, 16 = 40. σ² = 40/5 = 8.

**Common errors**
- Dividing by n − 1 (this is for sample estimates in higher classes; the NCERT Class XI formula uses n).
- Forgetting to subtract the square of the mean in the short formula.

### 5.3 Standard deviation of ungrouped and grouped data

**Definition.** **Standard deviation** σ = sqrt(variance), in the same units as the data.

**Key facts**
1. Adding a constant to every item does not change σ; multiplying every item by k multiplies σ by |k|.
2. **Coefficient of variation** CV = (σ / x̄) × 100 (percent); the series with the smaller CV is more consistent.

**Worked example.** From above σ = sqrt8 = 2√2 ≈ 2.83. Series A: mean 50, σ = 5, CV = 10%; series B: mean 40, σ = 6, CV = 15%. A is more consistent.

**Common errors**
- Forgetting the square root.
- Comparing σ values instead of CVs when the means differ.

> **🧠 Mnemonic — steps for variance and SD**
> **"Mean, Minus, Multiply (square), Mean again, Root"**
> Mean — find x̄
> Minus — deviations xi − x̄
> Multiply — square them
> Mean again — divide the sum by n (variance)
> Root — square root gives SD
> *Why it sticks:* the five words are the order of work, M-M-M-M-R, "mean of the squares of the minus from the mean".

### 5.4 Events and occurrence of events

**Definition.** A **random experiment** is an experiment whose outcome cannot be predicted in advance but all possible outcomes are known. The set of all outcomes is the **sample space** S; each outcome is a **sample point**. An **event** is a subset of S.

**Key facts**
1. Examples: tossing a coin S = {H, T}; throwing a die S = {1,...,6}; two coins n(S) = 4; two dice n(S) = 36.
2. **Simple/elementary event**: one sample point. **Sure event**: S. **Impossible event**: φ.
3. Mutually exclusive events cannot occur together; exhaustive events together cover S.

**Worked example.** Three coins tossed: n(S) = 2³ = 8. Event "exactly two heads" = {HHT, HTH, THH}, 3 outcomes.

**Common errors**
- Listing HT and TH as the same outcome for two distinct coins.
- Calling mutually exclusive events "independent".

### 5.5 'Not', 'and' and 'or' events

**Definition.** Events are sets, so set operations apply: **A or B** = A ∪ B; **A and B** = A ∩ B; **not A** = A'; **A but not B** = A − B = A ∩ B'; **neither** = A' ∩ B' = (A ∪ B)'.

**Rules**
1. P(A') = 1 − P(A); P(A − B) = P(A) − P(A ∩ B).
2. P(neither) = 1 − P(A ∪ B).
3. For mutually exclusive and exhaustive events E1,...,En: ΣP(Ei) = 1.
4. De Morgan's laws hold: (A ∪ B)' = A' ∩ B'.

**Worked example.** P(A) = 0.5, P(B) = 0.4, P(A ∩ B) = 0.2. P(A ∪ B) = 0.5 + 0.4 − 0.2 = 0.7. P(neither) = 1 − 0.7 = 0.3. P(A only) = 0.5 − 0.2 = 0.3.

**Common errors**
- Treating "or" as exclusive.
- Mixing P(A ∩ B') with P(A') ∩ P(B').

> **🧠 Mnemonic — event words to set symbols**
> **"OR = Union (∪, Unite), AND = Intersection (∩, Intersect), NOT = Complement (')"**
> OR — ∪ (the cup holds both)
> AND — ∩ (the cap covers only the common part)
> NOT — ' (outside)
> *Why it sticks:* ∪ looks like a cup that collects everything; ∩ like an arch where only those in both stand.

### 5.6 Exhaustive events and mutually exclusive events

**Definition.** Events E1, E2, ..., En are **mutually exclusive** if no two can occur together (Ei ∩ Ej = φ); they are **exhaustive** if E1 ∪ E2 ∪ ... ∪ En = S, i.e. at least one must occur.

**Key facts**
1. Events that are both mutually exclusive and exhaustive form a **partition** of S; their probabilities sum to 1.
2. E and E' (complement) are always mutually exclusive and exhaustive.
3. Mutually exclusive does not mean independent.

**Worked example.** A die is thrown. A = {1, 2, 3}, B = {4, 5, 6}: A ∩ B = φ and A ∪ B = S, so mutually exclusive and exhaustive. C = {2, 4, 6} and D = {4, 5, 6}: not mutually exclusive (4, 6 common) and not exhaustive (1, 3 missing from C ∪ D).

**Common errors**
- Treating "exhaustive" as "covers some outcomes" (it must cover every outcome).
- Calling mutually exclusive events independent.

### 5.7 Axiomatic (set-theoretic) probability

**Definition.** The **probability** P is a function giving each event E a number P(E) satisfying the Kolmogorov axioms: (i) 0 ≤ P(E) ≤ 1; (ii) P(S) = 1; (iii) for mutually exclusive A, B: P(A ∪ B) = P(A) + P(B). For equally likely outcomes P(E) = n(E)/n(S).

**Rules**
1. P(φ) = 0; P(E') = 1 − P(E).
2. Addition law: P(A ∪ B) = P(A) + P(B) − P(A ∩ B).
3. Sum of probabilities of all elementary events = 1.
4. Odds in favour of E = P(E) : P(E').

**Worked example.** Two dice thrown; P(sum = 7). Favourable: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1) = 6; P = 6/36 = 1/6.

**Common errors**
- Probability above 1 or negative.
- Using P(A) + P(B) for overlapping events without subtracting P(A ∩ B).

### 5.8 Probability of an event and of 'not', 'and' and 'or' events

**Definition.** For a finite sample space with equally likely outcomes, **P(E) = n(E)/n(S)**; the probabilities of 'not', 'and', 'or' events follow from the axioms.

**Rules**
1. P(not E) = P(E') = 1 − P(E).
2. P(A or B) = P(A ∪ B) = P(A) + P(B) − P(A ∩ B) (the last term is zero for mutually exclusive events).
3. P(A and B) = P(A ∩ B); P(A but not B) = P(A) − P(A ∩ B).
4. P(neither A nor B) = 1 − P(A ∪ B).

**Worked example.** A card is drawn from a pack of 52. A = heart (13), B = king (4), A ∩ B = king of hearts (1). P(A or B) = 13/52 + 4/52 − 1/52 = 16/52 = 4/13. P(not a heart) = 1 − 1/4 = 3/4.

**Common errors**
- Adding P(A) + P(B) without subtracting the overlap.
- Applying P(E) = n(E)/n(S) when outcomes are not equally likely.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Number systems N ⊂ W ⊂ Z ⊂ Q ⊂ R | Never Wear Zebra Quilts, Really | Natural, Whole, Integers, Rational, Real |
| 2 | De Morgan's laws | Break the bar, change the sign | Complement splits across; ∪ and ∩ swap |
| 3 | Nine standard functions | Cats In Pink Raincoats Make Silly Elephants Look Great | Constant, Identity, Polynomial, Rational, Modulus, Signum, Exponential, Logarithmic, Greatest integer |
| 4 | Trig ratios in a right triangle | SOH-CAH-TOA | Sin=O/H, Cos=A/H, Tan=O/A |
| 5 | Signs in quadrants | ASTC — All Students Take Coffee | All (I), Sin (II), Tan (III), Cos (IV) |
| 6 | sin values at 0,30,45,60,90 | 0,1,2,3,4 under root over 2 | sqrt(k)/2 for k = 0..4; cos reversed |
| 7 | Sin/cos addition formulae | Sin cos, cos sin same sign; cos cos, sin sin sign changes | sin(x±y) keeps sign; cos(x±y) flips it |
| 8 | Powers of i | i, −1, −i, 1 | Cycle of period 4 |
| 9 | Nature of quadratic roots | Positive Pair, Zero Twin, Negative Imaginary | D>0 real distinct; D=0 equal; D<0 complex |
| 10 | Inequality sign flip | Negative flips, Positive stays | Reverse only when multiplying/dividing by a negative |
| 11 | Permutation vs combination | Permutation = Position, Combination = Committee | Order matters vs order does not |
| 12 | Binomial general term | T r-plus-1 = nCr, a down, b up | T(r+1) = nCr a^(n−r) b^r |
| 13 | AP vs GP | AP adds, GP multiplies | an = a+(n−1)d vs an = a r^(n−1) |
| 14 | AM-GM | AM is Always More | AM ≥ GM |
| 15 | Forms of a line | Please Take Some Interesting Notes | Point-slope, Two-point, Slope-intercept, Intercept, Normal |
| 16 | Eccentricity of conics | Circle zero, Ellipse less, Parabola one, Hyperbola more | e = 0, <1, =1, >1 |
| 17 | Limit routine | Sub, Factor, Rationalise | Substitute, factorise, rationalise |
| 18 | Quotient rule | Low d-High minus High d-Low, over Low squared | (vu' − uv')/v² |
| 19 | Signs of trig derivatives | Co- means minus | cos, cot, cosec derivatives are negative |
| 20 | Variance/SD procedure | Mean, Minus, Multiply, Mean again, Root | Mean, deviations, squares, average, square root |
| 21 | Event words to set symbols | OR = ∪, AND = ∩, NOT = ' | Union, intersection, complement |

---

## Sources

- NCERT, *Mathematics, Class XI* (Sets; Relations and Functions; Trigonometric Functions; Complex Numbers and Quadratic Equations; Linear Inequalities; Permutations and Combinations; Binomial Theorem; Sequences and Series; Straight Lines; Conic Sections; Introduction to Three Dimensional Geometry; Limits and Derivatives; Statistics; Probability). Content outside the TBSE syllabus (e.g. mathematical induction as a topic, trigonometric equations) is not covered as separate headings.
- Parent syllabus: `01-School/Class-11/State/TR-Tripura/TR_Class-11_Science-PCM.md` §3.3 (Mathematics, TBSE).
- Structure adapted from the CBSE-adopted Sikkim notes `../../SK-Sikkim/Notes/Mathematics_Notes.md`; TBSE-specific sub-topics (degenerate conics, exponential/logarithmic functions, R × R × R, exhaustive events, rate of change, historical note on the binomial theorem) were written afresh.
- Standard mnemonics (SOH-CAH-TOA, ASTC) are widely taught conventions; others are original aids.

> ⚠️ Unverified — the Tripura syllabus is headed 2024-25 and no 2026-27 revision was retrieved; no TBSE textbook is named for Mathematics. Verify against the TBSE Class XI Mathematics syllabus PDF.
