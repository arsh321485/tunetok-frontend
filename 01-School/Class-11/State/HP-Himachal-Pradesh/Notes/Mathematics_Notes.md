---
notes_for: school|HP|Class-11|Science-PCM
also_used_by: school|HP|Class-11|Commerce
board: HPBOSE
level: Class 11 (+1, Senior Secondary)
subject: Mathematics
textbook: Mathematics Textbook for Class XI, NCERT (14 chapters, rationalised)
session: 2026-27
mnemonic_count: 18
last_written: 2026-10-11
---

# HPBOSE Class 11 (+1) — Mathematics: Complete Study Notes
*Based on the syllabus in `../HP_Class-11_Science-PCM.md` §3.3 (shared with `../HP_Class-11_Commerce.md` §3.6) · Textbook: NCERT Mathematics Class XI*

## How to use these notes
HPBOSE prescribes one +1 Mathematics paper for both Science-PCM and Commerce candidates (the HP files show no separate Applied Mathematics paper). The notes follow the six units and 14 NCERT chapters of the HP file: I Sets and Functions (Ch 1-3), II Algebra (Ch 4-8), III Coordinate Geometry (Ch 9-11), IV Calculus (Ch 12), V Statistics (Ch 13), VI Probability (Ch 14). Each `###` heading is numbered chapter.section and corresponds to a sub-topic named in the HP table. Each section gives a definition, key facts, rules, worked example with arithmetic shown, common errors and, where a list or sequence occurs, a 🧠 mnemonic. All mnemonics are gathered in the Master List at the end.

> ⚠️ Unverified — the HP files do not give unit-wise marks, paper duration or internal-assessment details for +1 Mathematics, so none are stated here. The HP file confirms that Principle of Mathematical Induction and Mathematical Reasoning are **not** part of the 14-chapter course; they are therefore omitted as chapters (induction appears only as a proof tool in 7.2).

## Unit I — Sets and Functions

**Chapter 1 — Sets**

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

### 1.4 Subsets of ℝ as intervals

**Definition.** An **interval** is a subset of ℝ that contains every real number lying between any two of its members. Intervals are the standard subsets of ℝ and are written with end-points a < b.

**Key facts**
1. Open interval (a, b) = {x : a < x < b}; closed interval [a, b] = {x : a ≤ x ≤ b}.
2. Half-open: [a, b) = {x : a ≤ x < b}; (a, b] = {x : a < x ≤ b}.
3. Infinite intervals: (a, ∞), [a, ∞), (−∞, b), (−∞, b], and (−∞, ∞) = ℝ. The symbols ±∞ are never included with a square bracket.
4. Length of a bounded interval = b − a. On the number line a filled dot means the end-point is included and a hollow dot means it is excluded.
5. Set operations work on intervals: (1, 5) ∩ [3, 8] = [3, 5); (1, 5) ∪ [3, 8] = (1, 8].

**Worked example.** Write {x : x ∈ ℝ, −4 < x ≤ 6} as an interval and find its length. It is (−4, 6]; length = 6 − (−4) = 10.

**Common errors.** Writing [−4, ∞] (infinity is not a number, so the bracket must be round), or treating (a, b) as an ordered pair when it is an interval.

### 1.5 Power set

**Definition.** P(A) = set of all subsets of A; n(P(A)) = 2ⁿ.

**Worked example.** A = {1, 2}: P(A) = {∅, {1}, {2}, {1, 2}}; n = 4.

**Key facts.** P(∅) = {∅}; if A has n elements, P(A) has 2ⁿ.

**Common errors.** Omitting ∅ or A itself.

**Further example.** If A has 3 elements, P(A) has 8 members and P(P(A)) has 2⁸ = 256 members.

### 1.6 Universal set and Venn diagrams

**Definition.** The **universal set** U contains all objects under consideration. **Venn diagrams** show sets as regions inside a rectangle.

**Key facts**
1. Circles overlapping show intersections.
2. A ⊂ B drawn as a circle inside another.
3. Disjoint sets: no overlap.

**Worked example.** U = {1,…,10}, A = even numbers: complement A′ = odd numbers.

**Common errors.** Not shading the correct region (e.g., A − B).

### 1.7 Union, intersection and difference of sets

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

### 1.8 Complement of a set and its properties

**Definition.** For a universal set U and A ⊂ U, the **complement** A′ (also Aᶜ) = {x : x ∈ U and x ∉ A} = U − A.

**Properties of complements**
1. Complement laws: A ∪ A′ = U; A ∩ A′ = ∅.
2. De Morgan's laws: (A ∪ B)′ = A′ ∩ B′; (A ∩ B)′ = A′ ∪ B′.
3. Law of double complementation: (A′)′ = A.
4. Laws of empty set and universal set: ∅′ = U; U′ = ∅.
5. A − B = A ∩ B′; n(A′) = n(U) − n(A).

**Worked example.** U = {1, 2, …, 10}, A = {2, 3, 5, 7}, B = {1, 3, 5, 7, 9}. A′ = {1, 4, 6, 8, 9, 10}; B′ = {2, 4, 6, 8, 10}. A′ ∩ B′ = {4, 6, 8, 10}. A ∪ B = {1, 2, 3, 5, 7, 9}, so (A ∪ B)′ = {4, 6, 8, 10}. The two agree, verifying De Morgan.

**Common errors.** Taking a complement without naming U; the complement of A depends on the universal set chosen.

**Chapter 2 — Relations and Functions**

### 2.1 Ordered pairs

**Definition.** An **ordered pair** (a, b) is a pair of elements written in a fixed order, a first and b second.

**Key facts**
1. (a, b) = (c, d) if and only if a = c and b = d.
2. (a, b) ≠ (b, a) unless a = b. By contrast {a, b} = {b, a}.
3. In the plane, (a, b) are the coordinates of a point: a is the abscissa (x), b the ordinate (y).
4. An ordered triplet (a, b, c) is defined the same way and is used for points in space.

**Worked example.** If (x + 1, 3) = (4, y − 2), then x + 1 = 4 and y − 2 = 3, so x = 3, y = 5.

**Common errors.** Equating a pair to a set, so that the order is ignored.

### 2.2 Cartesian product

**Definition.** An **ordered pair** (a, b); (a, b) = (c, d) iff a = c and b = d. **Cartesian product** A × B = {(a, b) : a ∈ A, b ∈ B}.

**Key facts**
1. n(A × B) = n(A) n(B). A × B ≠ B × A generally.
2. A × ∅ = ∅.
3. R × R = plane.

**Worked example.** A = {1, 2}, B = {a}: A × B = {(1, a), (2, a)}.

**Common errors.** Treating (a, b) as set {a, b}.

**Further example.** If A = {1, 2, 3} and B = {x, y}, then n(A × B) = 6 and n(B × A) = 6, but (1, x) ∈ A × B while (1, x) ∉ B × A.

### 2.3 Relations

**Definition.** A **relation** R from A to B is a subset of A × B.

**Key facts**
1. If n(A) = p, n(B) = q, number of relations = 2^(pq).
2. Arrow diagrams represent relations.
3. Relation on A: subset of A × A.

**Worked example.** R = {(x, y) : y = x + 1, x ∈ {1, 2, 3}} = {(1,2), (2,3), (3,4)}.

**Common errors.** Counting only functions, not all relations.

### 2.4 Domain, co-domain and range

**Definition.** Domain = set of first components; co-domain = the set B; range = set of second components actually used.

**Key facts.** Range ⊂ co-domain.

**Worked example.** R = {(1,2), (2,4)}: domain {1, 2}, range {2, 4}.

**Common errors.** Taking range = co-domain.

### 2.5 Functions as special relations

**Definition.** A **function** f : A → B is a relation in which each element of A has exactly one image in B.

**Key facts**
1. Vertical line test.
2. Number of functions from A to B = n(B)^n(A).
3. Types (preview): one-one, onto.

**Worked example.** f(x) = x² is a function R → R; x = y² is not.

**Common errors.** Believing a function can't map two inputs to one output (it can).

### 2.6 Constant and identity functions

**Definition.** A **constant function** is f : ℝ → ℝ, f(x) = c for every x. The **identity function** is f(x) = x for every x.

**Key facts**
1. Constant: domain ℝ, range {c}; graph is a horizontal line y = c.
2. Identity: domain ℝ, range ℝ; graph is the line y = x through the origin at 45° to the axes.
3. Both are special cases of the polynomial function (degree 0 and degree 1).

**Worked example.** For f(x) = 7, f(−3) = f(0) = f(100) = 7. For the identity function I(x) = x, I(−3) = −3.

**Common errors.** Calling the graph of a constant function a "point"; it is the whole horizontal line.

### 2.7 Polynomial and rational functions

**Definition.** A **polynomial function** is f(x) = a₀ + a₁x + a₂x² + … + aₙxⁿ with real coefficients and non-negative integer n (aₙ ≠ 0 gives degree n). A **rational function** is f(x) = p(x)/q(x) with polynomials p, q and q(x) ≠ 0.

**Key facts**
1. Domain of a polynomial is ℝ. Domain of a rational function is ℝ minus the zeros of q.
2. f(x) = x² has range [0, ∞); f(x) = x³ has range ℝ.
3. f(x) = 1/x has domain ℝ − {0}, range ℝ − {0}; its graph is a hyperbola in quadrants I and III.

**Worked example.** Domain of f(x) = (x + 2)/(x² − 9): q(x) = 0 when x = ±3, so the domain is ℝ − {−3, 3}.

**Common errors.** Cancelling a common factor first and then reading the domain from the simplified form; the original zeros of q remain excluded.

### 2.8 Modulus function

**Definition.** The **modulus (absolute value) function** is f(x) = |x| = x if x ≥ 0 and −x if x < 0.

**Key facts**
1. Domain ℝ; range [0, ∞). The graph is a V with vertex at the origin, made of the lines y = x (x ≥ 0) and y = −x (x < 0).
2. |x| is even: |−x| = |x|. |x| = √(x²).
3. |x| ≤ a (a > 0) ⇔ −a ≤ x ≤ a; |x| ≥ a ⇔ x ≤ −a or x ≥ a.

**Worked example.** Solve |x − 2| < 3: −3 < x − 2 < 3, so −1 < x < 5, i.e. x ∈ (−1, 5).

**Common errors.** Believing |x| = x always, or that |−x| = −|x|.

### 2.9 Signum function

**Definition.** The **signum function** is f(x) = |x|/x for x ≠ 0 and f(0) = 0; that is, f(x) = 1 for x > 0, 0 for x = 0, −1 for x < 0.

**Key facts**
1. Domain ℝ; range {−1, 0, 1}.
2. The graph is two horizontal rays at heights 1 and −1 with the origin as an isolated point.
3. x = |x|·sgn(x).

**Worked example.** sgn(−7) = −1, sgn(0) = 0, sgn(2.5) = 1; sgn(−3) + sgn(5) = 0.

**Common errors.** Defining sgn(0) as 1 or leaving it undefined; the NCERT definition sets it to 0.

### 2.10 Exponential and logarithmic functions

**Definition.** The **exponential function** is f(x) = aˣ (a > 0, a ≠ 1), commonly f(x) = eˣ with e ≈ 2.718. The **logarithmic function** is f(x) = logₐ x (x > 0), the inverse of aˣ.

**Key facts**
1. eˣ: domain ℝ, range (0, ∞); graph rises, passes through (0, 1), approaches the x-axis on the left, never touches it.
2. logₐ x: domain (0, ∞), range ℝ; graph passes through (1, 0); it is the reflection of aˣ in the line y = x.
3. Laws: logₐ(mn) = logₐ m + logₐ n; logₐ(m/n) = logₐ m − logₐ n; logₐ mᵏ = k logₐ m; logₐ a = 1; logₐ 1 = 0.

**Worked example.** log₁₀ 2 + log₁₀ 5 = log₁₀ 10 = 1. Domain of f(x) = log(x − 3) is (3, ∞).

**Common errors.** Writing log(m + n) = log m + log n, or giving log a domain that includes 0 or negatives.

### 2.11 Greatest integer function

**Definition.** The **greatest integer (floor) function** f(x) = [x] is the greatest integer less than or equal to x.

**Key facts**
1. Domain ℝ; range ℤ. For n ≤ x < n + 1, [x] = n. The graph is a staircase with a filled dot on the left of each step and a hollow dot on the right.
2. [x + n] = [x] + n for integer n; [x] ≤ x < [x] + 1.
3. [−2.3] = −3, not −2; [4] = 4; [0.99] = 0.

**Worked example.** For −1 ≤ x < 0, [x] = −1; for 0 ≤ x < 1, [x] = 0; for 1 ≤ x < 2, [x] = 1. So [2.7] + [−2.7] = 2 + (−3) = −1.

**Common errors.** Rounding instead of flooring, especially for negative numbers.

> **🧠 Mnemonic — NCERT order of real functions**
> **"Cats In Purple Raincoats Munch Salted Eggs, Licking Gravy"**
> C — Constant
> I — Identity
> P — Polynomial
> R — Rational
> M — Modulus
> S — Signum
> E — Exponential
> L — Logarithmic
> G — Greatest integer
> *Why it sticks:* a silly cat story walks through the functions in the order the chapter lists them.

### 2.12 Sum, difference, product and quotient of functions

**Rules.** (f ± g)(x) = f(x) ± g(x); (fg)(x) = f(x)g(x); (f/g)(x) = f(x)/g(x), g(x) ≠ 0; (cf)(x) = c f(x). Domain is the common domain.

**Worked example.** f = x², g = x + 1: (f/g)(x) = x²/(x + 1), x ≠ −1.

**Common errors.** Ignoring points where g(x) = 0.

**Chapter 3 — Trigonometric Functions**

### 3.1 Positive and negative angles

**Definition.** An **angle** is the amount of rotation of a ray about its initial point from its initial side to its terminal side. An angle is **positive** if the rotation is anticlockwise and **negative** if clockwise.

**Key facts**
1. A full anticlockwise rotation is 360°; a clockwise one is −360°.
2. Angles can be larger than 360° (any amount of rotation). Coterminal angles share the same terminal side: θ and θ + 360°k.
3. Angle −θ is the reflection of angle θ in the initial side.

**Worked example.** 405° = 360° + 45° is coterminal with 45°; −60° is coterminal with 300° (since −60° + 360° = 300°).

**Common errors.** Marking a clockwise rotation as positive.

### 3.2 Degree and radian measure

**Definition.** One **degree** is 1/360 of a complete rotation. One **radian** is the angle subtended at the centre of a circle by an arc whose length equals the radius.

**Rules**
1. θ (radians) = arc length l / radius r, so l = rθ (θ in radians only).
2. π radian = 180°; 1 radian = 180°/π ≈ 57°16′ (more precisely 57°17′45″).
3. Radians = degrees × π/180; degrees = radians × 180/π.

| Degrees | 0° | 30° | 45° | 60° | 90° | 180° | 270° | 360° |
|---|---|---|---|---|---|---|---|---|
| Radians | 0 | π/6 | π/4 | π/3 | π/2 | π | 3π/2 | 2π |

**Worked example.** (i) 150° = 150 × π/180 = 5π/6. (ii) 7π/12 rad = 7 × 180/12 = 105°. (iii) A wheel of radius 21 cm turns through 2π/3 rad; the arc = 21 × 2π/3 = 14π ≈ 44 cm (taking π = 22/7).

**Common errors.** Using l = rθ with θ in degrees.

### 3.3 Trigonometric functions and their graphs

**Definition.** For an angle θ in standard position meeting the unit circle at P(x, y), cos θ = x and sin θ = y; tan θ = sin θ/cos θ (cos θ ≠ 0), cot θ = cos θ/sin θ (sin θ ≠ 0), sec θ = 1/cos θ, cosec θ = 1/sin θ.

**Key facts**
1. Because x² + y² = 1 on the unit circle, sin²θ + cos²θ = 1.
2. Periods: sin, cos, cosec, sec have period 2π; tan and cot have period π.
3. Graphs: y = sin x and y = cos x are smooth waves between −1 and 1, cos x being sin x shifted left by π/2; y = tan x has vertical asymptotes at x = (2n + 1)π/2.
4. sin(−x) = −sin x (odd), cos(−x) = cos x (even), tan(−x) = −tan x.
5. Reduction: sin(π/2 − x) = cos x; cos(π/2 − x) = sin x; sin(π − x) = sin x; cos(π − x) = −cos x; sin(π + x) = −sin x; tan(π + x) = tan x.

| θ | 0° | 30° | 45° | 60° | 90° |
|---|---|---|---|---|---|
| sin | 0 | 1/2 | 1/√2 | √3/2 | 1 |
| cos | 1 | √3/2 | 1/√2 | 1/2 | 0 |
| tan | 0 | 1/√3 | 1 | √3 | not defined |

**Worked example.** sin 150° = sin(180° − 30°) = sin 30° = 1/2. cos 240° = cos(180° + 60°) = −cos 60° = −1/2. tan(−45°) = −1.

**Common errors.** Forgetting that tan has period π, not 2π, and misplacing signs in the second and third quadrants.

> **🧠 Mnemonic — special values of sin**
> **"√0, √1, √2, √3, √4 all over 2"**
> sin 0°, 30°, 45°, 60°, 90° = √0/2, √1/2, √2/2, √3/2, √4/2 = 0, 1/2, 1/√2, √3/2, 1. Reverse the list for cos.
> *Why it sticks:* the numbers under the root simply count 0 to 4.

### 3.4 Signs, domain and range of trigonometric functions

**Definition.** The sign of each trigonometric ratio depends on the quadrant in which the terminal side of the angle lies; its domain and range are fixed by the unit circle.

**Key facts**
1. Quadrant I (0 to π/2): all ratios positive. II (π/2 to π): sin and cosec positive. III (π to 3π/2): tan and cot positive. IV (3π/2 to 2π): cos and sec positive. (Remember with ASTC, below.)
2. Domain and range:

| Function | Domain | Range |
|---|---|---|
| sin x | ℝ | [−1, 1] |
| cos x | ℝ | [−1, 1] |
| tan x | ℝ − {(2n+1)π/2} | ℝ |
| cot x | ℝ − {nπ} | ℝ |
| sec x | ℝ − {(2n+1)π/2} | (−∞, −1] ∪ [1, ∞) |
| cosec x | ℝ − {nπ} | (−∞, −1] ∪ [1, ∞) |

3. Also SOH-CAH-TOA for acute angles: sin = opposite/hypotenuse, cos = adjacent/hypotenuse, tan = opposite/adjacent.

**Worked example.** If sin x = 3/5 and x is in quadrant II, then cos x = −√(1 − 9/25) = −4/5 and tan x = −3/4.

**Common errors.** Taking the positive root of cos x for an angle in quadrant II.

> **🧠 Mnemonic — signs by quadrant**
> **"All Students Take Chocolate" (ASTC)**
> A — all ratios positive in quadrant I
> S — sin (and cosec) positive in quadrant II
> T — tan (and cot) positive in quadrant III
> C — cos (and sec) positive in quadrant IV
> *Why it sticks:* read the words anticlockwise from quadrant I.

> **🧠 Mnemonic — ratios of a right triangle**
> **"SOH-CAH-TOA"**
> SOH — Sine = Opposite / Hypotenuse
> CAH — Cosine = Adjacent / Hypotenuse
> TOA — Tangent = Opposite / Adjacent
> *Why it sticks:* the standard chant used worldwide.

### 3.5 Identity sin²x + cos²x = 1

**Definition.** The fundamental identity sin²x + cos²x = 1 holds for every real x.

**Proof.** On the unit circle, P(cos x, sin x) lies at distance 1 from the origin, so cos²x + sin²x = 1. Dividing by cos²x (cos x ≠ 0) gives 1 + tan²x = sec²x; dividing by sin²x (sin x ≠ 0) gives 1 + cot²x = cosec²x.

**Key facts**
1. Equivalent forms: sin²x = 1 − cos²x; cos²x = 1 − sin²x.
2. From the identity, −1 ≤ sin x ≤ 1 and −1 ≤ cos x ≤ 1.

**Worked example.** Prove (1 − cos²x)(1 + cot²x) = 1. LHS = sin²x · cosec²x = sin²x × (1/sin²x) = 1.

**Common errors.** Writing sin²x + cos²x = 1 as sin x + cos x = 1.

### 3.6 Sum and difference formulae

**Rules**
1. cos(x + y) = cos x cos y − sin x sin y; cos(x − y) = cos x cos y + sin x sin y.
2. sin(x + y) = sin x cos y + cos x sin y; sin(x − y) = sin x cos y − cos x sin y.
3. tan(x + y) = (tan x + tan y)/(1 − tan x tan y); tan(x − y) = (tan x − tan y)/(1 + tan x tan y).

**Worked example.** sin 75° = sin(45° + 30°) = (1/√2)(√3/2) + (1/√2)(1/2) = (√3 + 1)/(2√2) = (√6 + √2)/4. Also cos 15° = cos(45° − 30°) = (1/√2)(√3/2) + (1/√2)(1/2) = (√6 + √2)/4. Since cos 15° = sin 75°, the two agree.

**Common errors.** The sign rule for cos is opposite to the sign in the angle.

> **🧠 Mnemonic — compound angle signs**
> **"Sin keeps, Cos flips"**
> sin(x ± y) = sin x cos y ± cos x sin y — same sign.
> cos(x ± y) = cos x cos y ∓ sin x sin y — opposite sign.
> *Why it sticks:* cos "co-signs" the other way.

### 3.7 Multiple and sub-multiple angles

**Rules**
1. sin 2x = 2 sin x cos x = 2 tan x/(1 + tan²x).
2. cos 2x = cos²x − sin²x = 2cos²x − 1 = 1 − 2 sin²x = (1 − tan²x)/(1 + tan²x).
3. tan 2x = 2 tan x/(1 − tan²x).
4. sin 3x = 3 sin x − 4 sin³x; cos 3x = 4 cos³x − 3 cos x; tan 3x = (3 tan x − tan³x)/(1 − 3 tan²x).
5. Sub-multiple (half-angle) forms: sin x = 2 sin(x/2) cos(x/2); cos x = 1 − 2 sin²(x/2) = 2 cos²(x/2) − 1; so sin²(x/2) = (1 − cos x)/2 and cos²(x/2) = (1 + cos x)/2.

**Worked example.** If cos x = 3/5 with x acute, then cos 2x = 2(9/25) − 1 = −7/25 and sin 2x = 2(4/5)(3/5) = 24/25. Check: (−7/25)² + (24/25)² = (49 + 576)/625 = 1.
Half-angle: sin²(x/2) = (1 − 3/5)/2 = 1/5, so sin(x/2) = 1/√5.

**Common errors.** Choosing the wrong sign for the half-angle square root; decide it from the quadrant of x/2.

### 3.8 Transformation formulae

**Rules**
1. Sum to product: sin x + sin y = 2 sin((x + y)/2) cos((x − y)/2); sin x − sin y = 2 cos((x + y)/2) sin((x − y)/2).
2. cos x + cos y = 2 cos((x + y)/2) cos((x − y)/2); cos x − cos y = −2 sin((x + y)/2) sin((x − y)/2).
3. Product to sum: 2 sin x cos y = sin(x + y) + sin(x − y); 2 cos x sin y = sin(x + y) − sin(x − y); 2 cos x cos y = cos(x + y) + cos(x − y); 2 sin x sin y = cos(x − y) − cos(x + y).

**Worked example.** sin 75° + sin 15° = 2 sin 45° cos 30° = 2 × (1/√2) × (√3/2) = √3/√2 = √6/2. Direct check: (√6 + √2)/4 + (√6 − √2)/4 = √6/2. ✓.

**Common errors.** Writing cos x − cos y = 2 sin(·) sin(·) and forgetting the minus sign.

### 3.9 General solution of trigonometric equations

**Rules.**
1. sin x = 0 ⇒ x = nπ; cos x = 0 ⇒ x = (2n+1)π/2; tan x = 0 ⇒ x = nπ.
2. sin x = sin α ⇒ x = nπ + (−1)ⁿα; cos x = cos α ⇒ x = 2nπ ± α; tan x = tan α ⇒ x = nπ + α.
3. sin²x = sin²α ⇒ x = nπ ± α; same for cos² and tan².

**Worked example.** sin x = ½ = sin(π/6): x = nπ + (−1)ⁿ π/6. Solve 2cos x = 1: cos x = cos(π/3): x = 2nπ ± π/3.

**Common errors.** Giving only principal solutions.

**Further example.** Solve sin 2x = sin x in [0, 2π]. 2 sin x cos x − sin x = 0 gives sin x (2cos x − 1) = 0, so sin x = 0 (x = 0, π, 2π) or cos x = 1/2 (x = π/3, 5π/3).

> **🧠 Mnemonic — general solutions**
> **"Sine alternates, Cosine doubles-plus-minus, Tan is plain"**
> sin x = sin α: x = nπ + (−1)ⁿ α
> cos x = cos α: x = 2nπ ± α
> tan x = tan α: x = nπ + α
> *Why it sticks:* only sine carries the alternating (−1)ⁿ; cos has the 2nπ ± pair; tan has period π so only nπ.


---

## Unit II — Algebra

**Chapter 4 — Complex Numbers and Quadratic Equations**

### 4.1 Need for complex numbers

**Definition.** A **complex number** is a number of the form z = a + ib where a, b ∈ ℝ and i = √(−1), so i² = −1. The set of complex numbers is ℂ.

**Why they are needed.** The equation x² + 1 = 0 has no real solution because the square of a real number is never negative. Extending ℝ to ℂ makes every quadratic equation solvable: for ax² + bx + c = 0 with b² − 4ac < 0, the roots exist in ℂ. Real numbers are the special case b = 0; purely imaginary numbers have a = 0.

**Key facts**
1. a is the real part Re(z) and b the imaginary part Im(z).
2. Two complex numbers are equal iff their real parts and imaginary parts are both equal.
3. ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ ⊂ ℂ.

**Worked example.** Find x, y if (x + 2) + i(y − 3) = 5 + 4i. Then x + 2 = 5 and y − 3 = 4, so x = 3, y = 7.

**Common errors.** Writing √(−a)√(−b) = √(ab); this is false for positive a, b (√(−4)√(−9) = 2i × 3i = −6).

### 4.2 Algebraic properties of complex numbers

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

### 4.3 Argand plane and modulus

**Definition.** The **Argand plane** plots z = a + ib as point (a, b). **Modulus** |z| = √(a² + b²). **Argument** θ: tan θ = b/a, with θ in the right quadrant; principal value −π < θ ≤ π.

**Key facts**
1. |z₁z₂| = |z₁||z₂|; |z₁/z₂| = |z₁|/|z₂|; |z₁ + z₂| ≤ |z₁| + |z₂| (triangle inequality).
2. |z̄| = |z|; z z̄ = |z|².

**Worked example.** z = −1 + i: |z| = √2; θ = 3π/4.

**Common errors.** Reporting arg using tan⁻¹ without checking the quadrant.

### 4.4 Conjugate of a complex number

**Definition.** The **conjugate** of z = a + ib is z̄ = a − ib. The **modulus** is |z| = √(a² + b²).

**Key facts**
1. z + z̄ = 2a (real); z − z̄ = 2ib; z z̄ = a² + b² = |z|².
2. z = z̄ iff z is real. Conjugate of z̄ is z.
3. conj(z₁ + z₂) = z̄₁ + z̄₂; conj(z₁z₂) = z̄₁z̄₂; conj(z₁/z₂) = z̄₁/z̄₂.
4. On the Argand plane z̄ is the mirror image of z in the real axis.

**Worked example.** For z = 3 − 4i: z̄ = 3 + 4i; |z| = √(9 + 16) = 5; z z̄ = 9 + 16 = 25 = |z|². ✓

**Common errors.** Conjugating only the imaginary part's sign in a product incorrectly, e.g. forgetting that the conjugate of i is −i.

### 4.5 Polar representation

**Definition.** z = r(cos θ + i sin θ) = r cis θ = re^(iθ), r = |z|.

**Rules.** Product: multiply moduli, add arguments; quotient: divide moduli, subtract arguments. De Moivre: (cos θ + i sin θ)ⁿ = cos nθ + i sin nθ.

**Worked example.** 1 + i = √2(cos π/4 + i sin π/4).

**Common errors.** Mixing degrees and radians.

### 4.6 Square root of a complex number

**Rules.** √(a + ib) = ±[√((|z| + a)/2) + i·sgn(b)√((|z| − a)/2)], |z| = √(a² + b²).

**Worked example.** √(3 + 4i): |z| = 5; real part √((5 + 3)/2) = 2; imag √((5 − 3)/2) = 1; so ±(2 + i).

**Common errors.** Missing the ± and the sign of b.

### 4.7 Solution of quadratic equations in the complex number system

**Rules.** ax² + bx + c = 0 ⇒ x = [−b ± √(b² − 4ac)]/2a. If D < 0, roots are complex conjugates: (−b ± i√(4ac − b²))/2a.

**Key facts**
1. Sum of roots = −b/a; product = c/a.
2. For real coefficients, complex roots occur in conjugate pairs.
3. Cube roots of unity: 1, ω, ω²; 1 + ω + ω² = 0; ω³ = 1.

**Worked example.** x² + x + 1 = 0: x = (−1 ± i√3)/2.

**Common errors.** Writing √(−4) = −2 (it is 2i).

**Chapter 5 — Linear Inequalities**

### 5.1 Algebraic solution of linear inequalities in one variable

**Definition.** A **linear inequality in one variable** is an inequality of the form ax + b < 0 (or >, ≤, ≥) with a ≠ 0.

**Rules**
1. The same number may be added to or subtracted from both sides.
2. Both sides may be multiplied or divided by the same positive number.
3. Multiplying or dividing by a **negative** number **reverses** the inequality sign.
4. The solution set is an interval; show it on the number line (hollow dot for < or >, filled dot for ≤ or ≥).

**Worked example.** Solve 2(x − 3) ≥ 5x + 9, x ∈ ℝ. Expand: 2x − 6 ≥ 5x + 9. Then −3x ≥ 15, and dividing by −3 flips the sign: x ≤ −5. Solution: (−∞, −5]. Test x = −6: 2(−9) = −18 ≥ −30 + 9 = −21 ✓.
For integers: if x ∈ ℤ the solutions are −5, −6, −7, …

**Common errors.** Forgetting to reverse the sign on division by a negative; reading the domain (ℕ, ℤ, ℝ) wrongly.

### 5.2 Graphical solution of linear inequalities in two variables

**Rules.**
1. Adding/subtracting same number preserves sign; multiplying/dividing by a negative reverses the inequality.
2. One variable: solution on number line (open circle for strict).
3. Two variables ax + by ≤ c: draw the line (dashed for <, >; solid for ≤, ≥), test with origin and shade.

**Worked example.** 3x − 5 < 7 ⇒ x < 4 ⇒ (−∞, 4). For x + y ≤ 4: shade the side containing (0, 0).

**Common errors.** Not reversing the sign when multiplying by −1.

### 5.3 Systems of linear inequalities

**Key facts**
1. Draw each inequality; the solution is the common shaded region.
2. x ≥ 0, y ≥ 0 restrict to the first quadrant.
3. The region may be bounded or unbounded.

**Worked example.** x + y ≥ 2, x ≤ 3, y ≥ 0 → triangular/unbounded region above line x + y = 2 and left of x = 3.

**Common errors.** Shading the union instead of the intersection.

**Chapter 6 — Permutations and Combinations**

### 6.1 Fundamental principle of counting

**Definition.** **Multiplication principle:** if one task can be done in m ways and another in n ways, both together in m × n ways. **Addition principle:** either task in m + n ways.

**Worked example.** 3 shirts and 4 trousers give 12 outfits; 3 roads or 2 rails give 5 ways.

**Common errors.** Adding where multiplication is needed (AND vs OR).

> **🧠 Mnemonic — counting rule**
> **"AND multiplies, OR adds"**
> *Why it sticks:* AND means both steps happen, so combine multiplicatively.

### 6.2 Factorial

**Definition.** n! = n(n − 1)…2·1; 0! = 1.

**Key facts.** n! = n·(n − 1)!; number of trailing zeros of n! = ⌊n/5⌋ + ⌊n/25⌋ + ….

**Worked example.** 8!/(6!) = 8 × 7 = 56.

**Common errors.** Believing 0! = 0.

### 6.3 Permutations ⁿPᵣ

**Definition.** A **permutation** is an arrangement of objects in a definite order. ⁿPᵣ is the number of permutations of n different objects taken r at a time (0 ≤ r ≤ n), without repetition.

**Rules**
1. ⁿPᵣ = n!/(n − r)! = n(n − 1)(n − 2)…(n − r + 1).
2. ⁿPₙ = n!; ⁿP₀ = 1; ⁿP₁ = n.
3. With repetition allowed, the number of r-letter arrangements is nʳ.
4. If p objects alike, q alike, r alike: n!/(p! q! r!).

**Worked example.** How many 3-digit numbers with distinct digits can be formed from 1, 2, 3, 4, 5? ⁵P₃ = 5 × 4 × 3 = 60. How many if digits may repeat? 5³ = 125.

**Common errors.** Using ⁿPᵣ where repetition is allowed.

### 6.4 Combinations ⁿCᵣ

**Definition.** A **combination** is a selection of objects where order does not matter. ⁿCᵣ is the number of ways of choosing r objects out of n distinct objects.

**Rules**
1. ⁿCᵣ = n!/[r!(n − r)!] = ⁿPᵣ/r!.
2. ⁿCᵣ = ⁿCₙ₋ᵣ; ⁿC₀ = ⁿCₙ = 1; if ⁿCₐ = ⁿC_b then a = b or a + b = n.
3. ⁿCᵣ + ⁿCᵣ₋₁ = ⁿ⁺¹Cᵣ.

**Worked example.** A committee of 3 is chosen from 6 people: ⁶C₃ = 6!/(3!3!) = 720/36 = 20. Choosing 2 women from 4 and 1 man from 3: ⁴C₂ × ³C₁ = 6 × 3 = 18.

**Common errors.** Computing ⁿCᵣ with ⁿPᵣ and forgetting to divide by r!.

### 6.5 Derivations of formulae

**Rules.**
1. nPr = n!/(n − r)!; nCr = n!/[r!(n − r)!]; nPr = r!·nCr.
2. nCr = nC(n−r); nCr + nC(r−1) = (n+1)Cr.
3. Permutations of n objects with repeats: n!/(p!q!r!).
4. Circular arrangements: (n − 1)!.
5. nC₀ = nCn = 1.

**Worked example.** 5C2 = 10; 5P2 = 20.

**Common errors.** Using combination when order matters.

### 6.6 Simple applications of permutations and combinations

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

**Chapter 7 — Binomial Theorem**

### 7.1 Binomial theorem for positive integral indices (statement)

**Rules.** (a + b)ⁿ = Σ nCr aⁿ⁻ʳ bʳ (r from 0 to n), n + 1 terms.

**Key facts**
1. Σ nCr = 2ⁿ; Σ (−1)ʳ nCr = 0.
2. (1 + x)ⁿ = Σ nCr xʳ.
3. Coefficients of equidistant terms from ends are equal.

**Worked example.** (x + 2)³ = x³ + 6x² + 12x + 8.

**Common errors.** Using powers wrongly in the sign for (a − b).

**Further example.** The expansion of (x − 1/x)⁴ = x⁴ − 4x² + 6 − 4/x² + 1/x⁴; the constant term is 6.

### 7.2 Proof of the binomial theorem

**Statement.** For any positive integer n and real a, b: (a + b)ⁿ = ⁿC₀aⁿ + ⁿC₁aⁿ⁻¹b + ⁿC₂aⁿ⁻²b² + … + ⁿCₙbⁿ.

**Proof (by induction on n).** For n = 1: (a + b)¹ = ¹C₀a + ¹C₁b = a + b, true. Assume the result for n = k. Then (a + b)ᵏ⁺¹ = (a + b)·Σ ᵏCᵣ aᵏ⁻ʳ bʳ. Collecting the coefficient of aᵏ⁺¹⁻ʳ bʳ gives ᵏCᵣ + ᵏCᵣ₋₁ = ᵏ⁺¹Cᵣ (Pascal's identity). So the expansion holds for n = k + 1 with ᵏ⁺¹C₀ = ᵏ⁺¹Cₖ₊₁ = 1 at the ends. Hence it holds for every n.

> ⚠️ Unverified — HPBOSE lists "statement and proof"; the HP syllabus file notes that the chapter on Principle of Mathematical Induction itself was removed from the rationalised NCERT textbook. The proof above uses ordinary induction as a tool; whether HPBOSE asks for the proof in the examination was not established.

**Worked example.** Expand (1 + 2x)⁴ = 1 + 4(2x) + 6(4x²) + 4(8x³) + 16x⁴ = 1 + 8x + 24x² + 32x³ + 16x⁴. Setting x = 1 gives 81 = 3⁴ ✓ (1 + 8 + 24 + 32 + 16 = 81).

### 7.3 Pascal's triangle

**Definition.** Triangular array where each entry is the sum of the two above; row n gives coefficients of (a + b)ⁿ.

**Key facts.** Rows: 1; 1 1; 1 2 1; 1 3 3 1; 1 4 6 4 1; sum of row n = 2ⁿ.

**Worked example.** (a + b)⁴ coefficients 1, 4, 6, 4, 1.

**Common errors.** Starting row index at 1 instead of 0.

### 7.4 General and middle terms

**Rules.** General term T(r+1) = nCr aⁿ⁻ʳ bʳ. Middle term: n even → term (n/2 + 1); n odd → two middle terms (n+1)/2 and (n+3)/2.

**Key facts.** Term independent of x: set the power of x to zero. Greatest coefficient: middle term.

**Worked example.** Coefficient of x² in (1 + x)⁵ = 5C2 = 10. Middle term of (x + y)⁶ is T₄ = 20x³y³.

**Common errors.** Using r instead of r + 1 for the term number.

### 7.5 Simple applications of the binomial theorem

**Key facts**
1. Approximations: (1 + x)ⁿ ≈ 1 + nx for small x.
2. Divisibility and remainders: 11ⁿ = (10 + 1)ⁿ.
3. Comparing numbers: (1.01)¹⁰ > 1 + 10 × 0.01 = 1.1.
4. Sum identities: ⁿC₀ + ⁿC₁ + … + ⁿCₙ = 2ⁿ; ⁿC₀ − ⁿC₁ + ⁿC₂ − … = 0.

**Worked example.** Find (98)³ using the binomial theorem: (100 − 2)³ = 10⁶ − 3(10⁴)(2) + 3(100)(4) − 8 = 1,000,000 − 60,000 + 1,200 − 8 = 941,192.
Check 98 × 98 = 9604; 9604 × 98 = 941,192 ✓.

**Common errors.** Dropping alternate signs when the second term is negative.

**Chapter 8 — Sequences and Series**

### 8.1 Sequences and series

**Definition.** A **sequence** is a function whose domain is ℕ (or its first n members); its values a₁, a₂, a₃, … are the terms. A **series** is the sum of the terms: a₁ + a₂ + … + aₙ. A sequence is finite or infinite.

**Key facts**
1. The nth term is aₙ; series sum Sₙ = a₁ + … + aₙ, so aₙ = Sₙ − Sₙ₋₁ (n ≥ 2).
2. A sequence may be given by a formula (aₙ = n² + 1) or recursively (a₁ = 1, aₙ₊₁ = 2aₙ).
3. A sequence is not necessarily a progression; AP and GP are the two special types studied.

**Worked example.** If aₙ = n² + 1: a₁ = 2, a₂ = 5, a₃ = 10; S₃ = 17.

**Common errors.** Confusing the sequence (list) with the series (sum).

### 8.2 Arithmetic progression — nth term and sum

**Rules.** aₙ = a + (n − 1)d; Sₙ = n/2 [2a + (n − 1)d] = n/2 (a + l).

**Key facts**
1. Common difference d; if three numbers a − d, a, a + d are in AP.
2. aₙ = Sₙ − Sₙ₋₁.
3. Sum of first n natural numbers n(n+1)/2.

**Worked example.** 2, 5, 8,… a₁₀ = 2 + 27 = 29; S₁₀ = 5(4 + 27) = 155.

**Common errors.** Using n instead of n − 1.

### 8.3 Arithmetic mean

**Rules.** AM of a and b = (a + b)/2. n arithmetic means between a and b: d = (b − a)/(n + 1).

**Worked example.** Insert 3 AMs between 4 and 20: d = 4 → 8, 12, 16.

**Common errors.** Using n instead of n + 1 in the denominator.

### 8.4 Geometric progression — nth term and sum

**Rules.** aₙ = arⁿ⁻¹; Sₙ = a(rⁿ − 1)/(r − 1) (r > 1) or a(1 − rⁿ)/(1 − r); S∞ = a/(1 − r), |r| < 1.

**Key facts.** Three terms a/r, a, ar. Product of equidistant terms constant.

**Worked example.** 3, 6, 12,…: S₆ = 3(63) = 189. 1 + ½ + ¼ + … = 2.

**Common errors.** Using S∞ when |r| ≥ 1.

### 8.5 Geometric mean

**Rules.** GM of a and b = √(ab). n GMs between a and b: ratio r = (b/a)^(1/(n+1)).

**Worked example.** GM of 4 and 9 = 6. Two GMs between 3 and 24: r = 2 → 6, 12.

**Common errors.** Using AM formula for GM.

### 8.6 Infinite GP

**Key facts.** 0.333… = 0.3 + 0.03 + … = (3/10)/(1 − 1/10) = 1/3; recurring decimals as infinite GP. If the sum is infinite, converges iff |r| < 1.

**Worked example.** 0.777… (7 repeating) = 0.7/(1 − 0.1) = 7/9.

**Common errors.** Forgetting that a is the first term in S∞.

### 8.7 Relation between AM and GM

**Rules.** AM ≥ GM, with equality iff a = b: (a + b)/2 ≥ √(ab) for positive a, b. Also AM · HM = GM² for two numbers.

**Key facts.** Useful for min/max: sum fixed → product max when equal.

**Worked example.** x + 1/x ≥ 2 for x > 0.

**Common errors.** Applying AM–GM for negative numbers.

> **🧠 Mnemonic — AM, GM, HM order**
> **"AGH: Arithmetic ≥ Geometric ≥ Harmonic"**
> *Why it sticks:* alphabetical order A, G, H equals the descending size order.


---

## Unit III — Coordinate Geometry

**Chapter 9 — Straight Lines**

### 9.1 Brief recall of two-dimensional geometry

**Rules.**
1. Distance: d = √[(x₂ − x₁)² + (y₂ − y₁)²].
2. Section formula (internal, m:n): ((mx₂ + nx₁)/(m+n), (my₂ + ny₁)/(m+n)); midpoint ((x₁+x₂)/2, (y₁+y₂)/2); external: (mx₂ − nx₁)/(m − n).
3. Centroid ((x₁+x₂+x₃)/3, (y₁+y₂+y₃)/3).
4. Area of triangle = ½|x₁(y₂ − y₃) + x₂(y₃ − y₁) + x₃(y₁ − y₂)|.

**Worked example.** Distance from (1, 2) to (4, 6) = √(9 + 16) = 5.

**Common errors.** Forgetting the absolute value in the area formula.

### 9.2 Slope of a line

**Definition.** m = tan θ = (y₂ − y₁)/(x₂ − x₁), θ is inclination (0° ≤ θ < 180°).

**Key facts**
1. Parallel: m₁ = m₂; perpendicular: m₁m₂ = −1.
2. Horizontal line m = 0; vertical line slope undefined.
3. Collinear points: equal slopes.

**Worked example.** Points (1, 2), (3, 8): m = 3.

**Common errors.** Using Δx/Δy.

### 9.3 Angle between two lines

**Rules.** tan θ = |(m₂ − m₁)/(1 + m₁m₂)|. Perpendicular if 1 + m₁m₂ = 0; parallel if m₁ = m₂.

**Worked example.** m₁ = 1, m₂ = 2: tan θ = |(2 − 1)/(1 + 2)| = 1/3.

**Common errors.** Dropping the modulus (angle between lines is acute by convention).

### 9.4 Various forms of the equation of a line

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

**Further example.** Line through (2, 3) and (4, 7): slope = 4/2 = 2; y − 3 = 2(x − 2), i.e. y = 2x − 1; intercept form x/(1/2) + y/(−1) = 1.

### 9.5 General equation of a line

**Rules.** Ax + By + C = 0; slope = −A/B; x-intercept −C/A; y-intercept −C/B. Reduce to normal form dividing by ±√(A² + B²).

**Key facts.** Family of lines through intersection of L₁ and L₂: L₁ + λL₂ = 0. Parallel lines Ax + By + C₁ = 0 and Ax + By + C₂ = 0 are at distance |C₁ − C₂|/√(A² + B²).

**Worked example.** 3x + 4y − 12 = 0: intercepts 4 and 3, slope −3/4.

**Common errors.** Forgetting to reduce to the same A and B before using the parallel distance.

### 9.6 Distance of a point from a line

**Rules.** d = |Ax₁ + By₁ + C|/√(A² + B²).

**Worked example.** Distance of (1, 2) from 3x + 4y − 10 = 0: |3 + 8 − 10|/5 = 0.2.

**Common errors.** Not putting the line in the form Ax + By + C = 0.

**Chapter 10 — Conic Sections**

### 10.1 Sections of a cone — circle

**Definition.** A **circle** is the locus of points at a constant distance (radius) from a fixed point (centre).

**Rules.** (x − h)² + (y − k)² = r²; general x² + y² + 2gx + 2fy + c = 0 with centre (−g, −f), radius √(g² + f² − c).

**Key facts.** Obtained by cutting a cone with a plane perpendicular to the axis.

**Worked example.** x² + y² − 4x + 6y − 12 = 0: centre (2, −3), r = √(4 + 9 + 12) = 5.

**Common errors.** Missing the sign change in the centre.

### 10.2 Parabola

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

### 10.3 Ellipse

**Definition.** Locus of points whose sum of distances from two foci is constant (2a).

**Rules.** x²/a² + y²/b² = 1 (a > b): foci (±ae, 0); e = √(1 − b²/a²) < 1; major axis 2a; minor 2b; LR = 2b²/a; directrices x = ±a/e. If b > a, major along y.

**Key facts.** c² = a² − b² with c = ae.

**Worked example.** x²/25 + y²/9 = 1: e = 4/5, foci (±4, 0), LR = 18/5.

**Common errors.** Using c² = a² + b² (that is for hyperbola).

### 10.4 Hyperbola

**Definition.** Locus of points whose difference of distances from two foci is constant (2a).

**Rules.** x²/a² − y²/b² = 1: foci (±ae, 0); e = √(1 + b²/a²) > 1; transverse axis 2a; conjugate 2b; LR = 2b²/a; asymptotes y = ±(b/a)x.

**Key facts.** c² = a² + b². Rectangular hyperbola: a = b, e = √2.

**Worked example.** x²/16 − y²/9 = 1: e = 5/4; foci (±5, 0).

**Common errors.** Taking c² = a² − b².

> **🧠 Mnemonic — conic eccentricity**
> **"Circle 0, Ellipse <1, Parabola 1, Hyperbola >1" (C-E-P-H = 0, <1, 1, >1)**
> *Why it sticks:* eccentricity rises in the order "CEPH".

### 10.5 Standard equations, simple properties and degenerate cases

**Key facts**
1. Plane section of a double cone: perpendicular to axis → circle; inclined to axis but cutting only one nappe → ellipse; parallel to a generator → parabola; cutting both nappes → hyperbola.
2. **Degenerate** conics: a point (plane through vertex only), a single line (tangent to cone through vertex), a pair of intersecting lines (plane through vertex cutting both nappes).
3. General second degree equation Ax² + Bxy + Cy² + … ; discriminant B² − 4AC: < 0 ellipse/circle, = 0 parabola, > 0 hyperbola.

**Worked example.** x² − y² = 0 is a pair of lines y = ±x (degenerate hyperbola).

**Common errors.** Calling a pair of lines a hyperbola.

**Chapter 11 — Introduction to Three Dimensional Geometry**

### 11.1 Coordinate axes and planes in three dimensions

**Key facts**
1. Three mutually perpendicular axes x, y, z meeting at the origin; three coordinate planes xy, yz, zx divide space into 8 octants.
2. Point on x-axis (x, 0, 0); on xy-plane (x, y, 0).
3. Right-handed system.

**Worked example.** (−2, 3, 4) lies in the octant with x < 0, y > 0, z > 0.

**Common errors.** Forgetting the third coordinate of a point in a plane.

### 11.2 Coordinates of a point and distance between two points

**Rules.** Distance = √[(x₂ − x₁)² + (y₂ − y₁)² + (z₂ − z₁)²]; distance from origin √(x² + y² + z²).

**Worked example.** (1, 2, 3) to (4, 6, 15): √(9 + 16 + 144) = 13.

**Common errors.** Omitting the z difference.

### 11.3 Section formula in three dimensions

**Rules.** Internal m:n: ((mx₂ + nx₁)/(m+n), (my₂ + ny₁)/(m+n), (mz₂ + nz₁)/(m+n)); midpoint average; centroid of a triangle average of three vertices.

**Worked example.** Point dividing (1, 2, 3) and (7, 8, 9) in 1:2: (3, 4, 5).

**Common errors.** Swapping m and n.


---

## Unit IV — Calculus

**Chapter 12 — Limits and Derivatives**

### 12.1 Intuitive idea of a limit

**Definition.** lim(x→a) f(x) = L if f(x) approaches L as x approaches a (from both sides; left- and right-hand limits equal).

**Key facts**
1. Limit need not equal f(a); f(a) may be undefined.
2. Algebra: sum, product, quotient (denominator limit ≠ 0).
3. Standard: lim(x→a) (xⁿ − aⁿ)/(x − a) = n aⁿ⁻¹.

**Worked example.** lim(x→2) (x² − 4)/(x − 2) = lim(x + 2) = 4.

**Common errors.** Substituting x = a into 0/0 without simplifying.

### 12.2 Limits of polynomial and rational functions

**Rules.** For a polynomial, lim(x→a) p(x) = p(a). For rational p/q: p(a)/q(a) if q(a) ≠ 0; if 0/0, factorise and cancel.

**Worked example.** lim(x→1) (x³ − 1)/(x − 1) = 3.

**Common errors.** Cancelling terms rather than factors.

**Further example.** lim(x→3) (x² − 9)/(x − 3) = lim(x + 3) = 6.

### 12.3 Limits of trigonometric, exponential and logarithmic functions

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

### 12.4 Derivative as rate of change and as slope of a tangent

**Definition.** f′(x) = lim(h→0) [f(x + h) − f(x)]/h, the instantaneous rate of change; geometrically the slope of the tangent to y = f(x).

**Key facts**
1. Notation dy/dx; v = dx/dt; a = dv/dt.
2. Tangent at (x₁, y₁): y − y₁ = f′(x₁)(x − x₁).
3. Differentiable at a ⇒ continuous at a (not conversely, e.g. |x| at 0).

**Worked example.** y = x² at x = 3: slope = 6; tangent y − 9 = 6(x − 3).

**Common errors.** Using the secant slope for the tangent slope.

### 12.5 Derivative from first principles

**Rules.** Compute [f(x + h) − f(x)]/h and take h → 0.

**Worked example.** f = x²: (2xh + h²)/h → 2x. f = sin x: f′ = cos x; f = 1/x: −1/x².

**Common errors.** Setting h = 0 before simplifying.

### 12.6 Derivatives of polynomial and trigonometric functions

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

### 12.7 Algebra of derivatives

**Rules.** (u ± v)′ = u′ ± v′; (uv)′ = u′v + uv′ (product); (u/v)′ = (u′v − uv′)/v² (quotient); (cu)′ = cu′.

**Worked example.** d/dx[x² sin x] = 2x sin x + x² cos x.

**Common errors.** Writing (uv)′ = u′v′.

> **🧠 Mnemonic — quotient rule**
> **"Low d-high minus high d-low, over the square of what's below"**
> (u/v)′ = (v u′ − u v′)/v²
> *Why it sticks:* a rhyme.


---

## Unit V — Statistics

**Chapter 13 — Statistics**

### 13.1 Range

**Definition.** **Dispersion** measures the spread of data. **Range** = maximum − minimum; coefficient of range = (L − S)/(L + S).

**Key facts.** Easy but depends only on extremes.

**Worked example.** Data 5, 9, 12, 20: range = 15.

**Common errors.** Using range for grouped data without class limits.

### 13.2 Mean deviation

**Rules.** M.D.(x̄) = Σ|xᵢ − x̄|/n (ungrouped); Σfᵢ|xᵢ − x̄|/Σfᵢ (grouped). Can be about median (M.D. is minimum about the median).

**Key facts.** Coefficient of M.D. = M.D./(mean or median).

**Worked example.** Data 2, 4, 6, 8, 10: mean 6; deviations 4, 2, 0, 2, 4 → M.D. = 12/5 = 2.4.

**Common errors.** Not taking absolute values.

**Further example (grouped).** x: 3, 5, 7 with f: 2, 3, 1. N = 6; x̄ = (6 + 15 + 7)/6 = 28/6 = 14/3 ≈ 4.67; M.D. = [2(1.67) + 3(0.33) + 1(2.33)]/6 = (3.33 + 1 + 2.33)/6 = 6.67/6 ≈ 1.11.

### 13.3 Variance and standard deviation of ungrouped data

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

### 13.4 Variance and standard deviation of grouped data

**Rules.**
1. Discrete: σ² = Σfᵢ(xᵢ − x̄)²/N = Σfᵢxᵢ²/N − x̄².
2. Step deviation: with d = (x − A)/h, σ² = h²[Σfd²/N − (Σfd/N)²].

**Worked example.** x: 1, 2, 3 with f: 1, 2, 1; N = 4; x̄ = 2; Σfx² = 1 + 8 + 9 = 18; σ² = 4.5 − 4 = 0.5.

**Common errors.** Forgetting to multiply by h² in step-deviation.

### 13.5 Frequency distributions with equal means but different variances

**Key facts**
1. Two distributions with same mean are compared using C.V.; the smaller C.V. is more consistent/stable.
2. For unequal means, always use C.V.

**Worked example.** A: mean 50, σ = 10 (C.V. 20%); B: mean 50, σ = 5 (C.V. 10%) → B more consistent.

**Common errors.** Comparing σ alone when means differ.


---

## Unit VI — Probability

**Chapter 14 — Probability**

### 14.1 Random experiments, outcomes and sample space

**Definition.** A **random experiment** has well-defined outcomes but unpredictable result. The **sample space** S is the set of all possible outcomes.

**Key facts**
1. Coin: S = {H, T}; die: {1,…,6}; two coins: 4 outcomes; two dice: 36.
2. n(S) for n coins = 2ⁿ.
3. Each outcome is a sample point.

**Worked example.** Two coins tossed: S = {HH, HT, TH, TT}.

**Common errors.** Treating HT and TH as the same outcome.

### 14.2 Events and occurrence of events

**Definition.** An **event** is a subset of S. Simple (one outcome) vs compound; sure event S; impossible event ∅.

**Key facts**
1. "A or B" = A ∪ B; "A and B" = A ∩ B; "not A" = A′.
2. Event A occurs when the outcome lies in A.

**Worked example.** Die: A = even {2, 4, 6}, B = > 3 {4, 5, 6}: A ∩ B = {4, 6}.

**Common errors.** Mistaking an event for an outcome.

### 14.3 Exhaustive and mutually exclusive events

**Definition.** **Mutually exclusive:** A ∩ B = ∅. **Exhaustive:** A ∪ B ∪ … = S. Both ⇒ partition.

**Key facts**
1. A and A′ are mutually exclusive and exhaustive.
2. Mutually exclusive ≠ independent.

**Worked example.** Die: {1, 2}, {3, 4}, {5, 6} partition S.

**Common errors.** Confusing mutually exclusive with independent events.

### 14.4 Axiomatic probability

**Rules.** (i) 0 ≤ P(E) ≤ 1; (ii) P(S) = 1; (iii) for mutually exclusive events P(A ∪ B) = P(A) + P(B).

**Key facts.** P(∅) = 0; classical P(E) = n(E)/n(S) for equally likely outcomes; ΣP(ωᵢ) = 1.

**Worked example.** P(getting a head) = ½.

**Common errors.** Probability outside [0, 1] after assigning values.

### 14.5 Connection with classical and empirical definitions

**Definition.** The **classical (a priori) definition**: if a random experiment has n equally likely outcomes and m of them favour event E, then P(E) = m/n. The **empirical (statistical) definition**: if an experiment is repeated N times and E occurs f times, the relative frequency f/N approaches P(E) as N becomes large.

**Connection with axiomatic probability.** Both are special cases of the axiomatic approach: the classical method assigns P(ωᵢ) = 1/n to each of n outcomes, and the empirical method assigns P(ωᵢ) = relative frequency; in each case the three axioms hold (probabilities in [0, 1], sum to 1, additivity for exclusive events).

**Worked example.** A coin is tossed 500 times and shows 262 heads. Empirical P(head) = 262/500 = 0.524, close to the classical value 0.5. Assigning P(1) = 0.1, P(2) = 0.2, P(3) = 0.3, P(4) = 0.4 to the four outcomes of an experiment is valid because the sum is 1.0.

**Common errors.** Applying the classical rule when outcomes are not equally likely (e.g. "sum 7 or sum 2" with two dice).

### 14.6 Probability of an event

**Rules.** P(E) = favourable outcomes/total outcomes. Odds in favour = P(E)/P(E′).

**Worked example.** Two dice: sum 7 has 6 outcomes → 6/36 = 1/6. Card: P(king) = 4/52 = 1/13.

**Common errors.** Counting unequal-likelihood outcomes as equally likely (sum of dice).

### 14.7 Probability of "not", "and" and "or" events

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

## Applications for Commerce candidates
The HP Commerce file singles out Sequences and Series, Statistics, Probability, Linear Inequalities and Limits and Derivatives as the units with direct commercial meaning. The notes above carry these links:

1. **Sequences and Series (Ch 8):** simple interest is an AP, compound interest a GP. With principal P, rate r per period, amount after n periods = P(1 + r)ⁿ. Example: ₹5,000 at 8% for 2 years gives 5000 × 1.08 × 1.08 = ₹5,832.
2. **Linear Inequalities (Ch 5):** constraints such as "at most 40 hours of labour and 30 kg of material" are inequalities in two variables; the feasible region is the common shaded area.
3. **Statistics (Ch 13):** the coefficient of variation compares the consistency of two share prices or two branches' sales even when their means differ.
4. **Probability (Ch 14):** risk and insurance use P(not A) = 1 − P(A) and P(A ∪ B).
5. **Limits and Derivatives (Ch 12):** the derivative of a cost function C(x) gives marginal cost C′(x), the instantaneous rate of change of cost with output. Example: C(x) = 500 + 20x + 0.5x² gives C′(x) = 20 + x, so C′(10) = 30.

## Exam strategy (general)
- Show every step; method marks are awarded in board mathematics papers.
- Keep radians and degrees separate; check the quadrant before stating a sign or an argument.
- For limits, never substitute into 0/0 without simplifying; for probability, check that every answer lies in [0, 1].
- Re-do each worked example in these notes without looking, then verify with the stated answer.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | De Morgan | "Break the bar, change the sign" | (A ∪ B)′ = A′ ∩ B′; (A ∩ B)′ = A′ ∪ B′ |
| 2 | NCERT order of real functions | "Cats In Purple Raincoats Munch Salted Eggs, Licking Gravy" | C — Constant; I — Identity; P — Polynomial; R — Rational; M — Modulus; S — Signum; E — Exponential; L — Logarithmic; G — Greatest integer |
| 3 | special values of sin | "√0, √1, √2, √3, √4 all over 2" | sin 0°, 30°, 45°, 60°, 90° = √0/2, √1/2, √2/2, √3/2, √4/2 = 0, 1/2, 1/√2, √3/2, 1. Reverse the list for cos. |
| 4 | signs by quadrant | "All Students Take Chocolate" (ASTC) | A — all ratios positive in quadrant I; S — sin (and cosec) positive in quadrant II; T — tan (and cot) positive in quadrant III; C — cos (and sec) positive in quadrant IV |
| 5 | ratios of a right triangle | "SOH-CAH-TOA" | SOH — Sine = Opposite / Hypotenuse; CAH — Cosine = Adjacent / Hypotenuse; TOA — Tangent = Opposite / Adjacent |
| 6 | compound angle signs | "Sin keeps, Cos flips" | sin(x ± y) = sin x cos y ± cos x sin y — same sign.; cos(x ± y) = cos x cos y ∓ sin x sin y — opposite sign. |
| 7 | general solutions | "Sine alternates, Cosine doubles-plus-minus, Tan is plain" | sin x = sin α: x = nπ + (−1)ⁿ α; cos x = cos α: x = 2nπ ± α; tan x = tan α: x = nπ + α |
| 8 | powers of i | "i, −1, −i, 1" | i¹ = i, i² = −1, i³ = −i, i⁴ = 1 then repeat |
| 9 | counting rule | "AND multiplies, OR adds" |  |
| 10 | permutation vs combination | "Pick = Combination, Place = Permutation" |  |
| 11 | AM, GM, HM order | "AGH: Arithmetic ≥ Geometric ≥ Harmonic" |  |
| 12 | forms of a line | "P-T-S-I-N: Point-slope, Two-point, Slope-intercept, Intercept, Normal" |  |
| 13 | conic eccentricity | "Circle 0, Ellipse <1, Parabola 1, Hyperbola >1" (C-E-P-H = 0, <1, 1, >1) |  |
| 14 | standard limits | "SET-L: Sin, Exp, Tan, Log all give 1 (or ln a)" | sin x/x → 1; tan x/x → 1; (eˣ − 1)/x → 1; ln(1+x)/x → 1 |
| 15 | "co" functions are negative | "Co- means minus" | cos, cot, cosec derivatives carry a minus sign |
| 16 | quotient rule | "Low d-high minus high d-low, over the square of what's below" | (u/v)′ = (v u′ − u v′)/v² |
| 17 | variance formula | "Mean of squares minus square of mean" | σ² = Σx²/n − (Σx/n)² |
| 18 | probability rules | "NOT: one minus; OR: add minus overlap" | P(A′) = 1 − P(A); P(A ∪ B) = P(A) + P(B) − P(A ∩ B) |

---

## Sources
- NCERT Mathematics Textbook for Class XI (rationalised edition).
- Parent syllabus: `../HP_Class-11_Science-PCM.md` §3.3 and `../HP_Class-11_Commerce.md` §3.6.
- Content adapted from the Delhi notes `../../DL-Delhi/Notes/Mathematics_Notes.md`, with HP-specific sub-topics (intervals, complement properties, individual real functions, trigonometric formula groups, binomial proof, classical and empirical probability, etc.) added.
- Board: https://hpbose.org
