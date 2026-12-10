---
notes_for: school|AS|Class-11|Science-PCM
board: SEBA / AHSEC (ASSEB Division-II)
level: Class 11 (Senior Secondary, Science-PCM)
subject: Mathematics
textbook: Mathematics, Class XI (NCERT, as adopted by AHSEC)
session: 2025-26
units_covered: 5
mnemonic_count: 29
last_written: 2026-10-10
---

# UNIT I — SETS AND FUNCTIONS (23 marks)

## Unit I — Sets & Functions

**Chapter 1 — Sets**

### 1.1 Sets and their representations

**Definition.** A **set** is a well-defined collection of distinct objects; the objects are its **elements** (members). "Well-defined" means that for any object we can decide whether it belongs to the set. We write `a ∈ A` (belongs) and `a ∉ A`. Sets are named with capital letters.

**Key facts**
1. **Roster (tabular) form:** elements listed inside braces, separated by commas, each once, order irrelevant. `A = {1, 2, 3, 4, 5}`.
2. **Set-builder form:** a property common to all elements. `A = {x : x ∈ N, x < 6}` (read "the set of all x such that ...").
3. Standard number sets: N (natural numbers 1, 2, 3, ...), W (whole numbers, with 0), Z (integers), Q (rational numbers), R (real numbers), T (irrational numbers), Z⁺ (positive integers). N ⊂ W ⊂ Z ⊂ Q ⊂ R.
4. Types of sets: **empty (null) set** φ or { } (no element); **singleton** (one element); **finite** (countable elements); **infinite**; **equal sets** (same elements, A = B); **equivalent sets** (same number of elements); **universal set** U (all elements under discussion).
5. **Subset:** A ⊂ B if every element of A is in B. Every set is a subset of itself, and φ is a subset of every set. If A has n elements, it has 2ⁿ subsets and 2ⁿ − 1 proper subsets. The **power set** P(A) is the set of all subsets of A and has 2ⁿ elements.
6. **Intervals** (subsets of R): open (a, b) = {x : a < x < b}; closed [a, b] = {x : a ≤ x ≤ b}; half-open [a, b) and (a, b]. Length of each is b − a.

**Rules.** Two sets are equal iff A ⊂ B and B ⊂ A. Repeated elements are counted once: {1, 2, 2, 3} = {1, 2, 3}.

**Worked example.** Write A = {x : x is a letter of the word "SCHOOL"} in roster form and find its number of subsets and proper subsets. Letters: S, C, H, O, O, L. The repeated O is written once, so A = {S, C, H, O, L}, n = 5. Subsets = 2⁵ = 32; proper subsets = 32 − 1 = 31.

**Common errors.** Writing φ as {φ} (that is a singleton containing the empty set, not the empty set); counting a repeated letter twice; treating {a} ∈ A when the right symbol is {a} ⊂ A; forgetting that the empty set is always a subset.

> **🧠 Mnemonic — Number-set nesting N ⊂ W ⊂ Z ⊂ Q ⊂ R**
> **"Naughty Wolves Zip Quietly Round"**
> N — Natural
> W — Whole
> Z — Integers (German *Zahlen*)
> Q — Rational (*Quotient*)
> R — Real
> *Why it sticks:* each word is a bigger circle around the previous one, like ripples; read left to right as "inside → outside".

### 1.2 Operations on sets

**Definition.** The **union** A ∪ B = {x : x ∈ A or x ∈ B}. The **intersection** A ∩ B = {x : x ∈ A and x ∈ B}. The **difference** A − B = {x : x ∈ A and x ∉ B}. The **complement** A′ = U − A = {x : x ∈ U, x ∉ A}. Sets with A ∩ B = φ are **disjoint**.

**Key facts**
1. Commutative: A ∪ B = B ∪ A; A ∩ B = B ∩ A.
2. Associative: (A ∪ B) ∪ C = A ∪ (B ∪ C); same for ∩.
3. Distributive: A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C); A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C).
4. Identity and complement laws: A ∪ φ = A; A ∩ U = A; A ∪ A′ = U; A ∩ A′ = φ; (A′)′ = A; φ′ = U; U′ = φ.
5. **De Morgan's laws:** (A ∪ B)′ = A′ ∩ B′ and (A ∩ B)′ = A′ ∪ B′.
6. Number of elements: n(A ∪ B) = n(A) + n(B) − n(A ∩ B). For three sets: n(A ∪ B ∪ C) = n(A) + n(B) + n(C) − n(A ∩ B) − n(B ∩ C) − n(A ∩ C) + n(A ∩ B ∩ C).

**Worked example.** U = {1, 2, ..., 10}, A = {1, 2, 3, 4, 5}, B = {4, 5, 6, 7}. Verify (A ∪ B)′ = A′ ∩ B′.
A ∪ B = {1, 2, 3, 4, 5, 6, 7}, so (A ∪ B)′ = {8, 9, 10}.
A′ = {6, 7, 8, 9, 10}; B′ = {1, 2, 3, 8, 9, 10}; A′ ∩ B′ = {8, 9, 10}. Both sides equal. Also A − B = {1, 2, 3} and B − A = {6, 7}; note A − B ≠ B − A.

**Common errors.** Taking "A − B" to be symmetric; forgetting U when finding complements; in De Morgan's laws changing the bracket but not the operation (the ∪ must become ∩ and vice versa).

> **🧠 Mnemonic — De Morgan's laws**
> **"Break the line, change the sign"**
> Break the line — distribute the complement bar over each set
> Change the sign — ∪ becomes ∩, ∩ becomes ∪
> *Why it sticks:* picture the bar as a stick that snaps over the operator, flipping it.

### 1.3 Venn diagrams

**Definition.** A **Venn diagram** shows sets as closed curves (usually circles) inside a rectangle that represents the universal set; overlapping regions show intersections.

**Key facts**
1. Rectangle = U; circle = a set; overlap = A ∩ B; shaded outside of all circles = (A ∪ B)′.
2. For disjoint sets the circles do not overlap; if A ⊂ B, circle A lies wholly inside B.
3. Two sets split U into four regions: only A, only B, both, neither. Three sets give eight regions.
4. Regions: only A = n(A) − n(A ∩ B); neither = n(U) − n(A ∪ B).

**Rules.** Fill a Venn diagram from the innermost region (intersection) outwards, subtracting as you go.

**Worked example.** In a class of 60, 35 play cricket, 25 play hockey and 10 play both. Find how many play neither. n(C ∪ H) = 35 + 25 − 10 = 50. Neither = 60 − 50 = 10. Only cricket = 35 − 10 = 25; only hockey = 25 − 10 = 15. Check: 25 + 10 + 15 + 10 = 60.

**Common errors.** Placing 35 and 25 straight into the "only" regions (they already include the overlap); forgetting the "neither" region outside the circles.

---

### 1.4 Subsets

**Definition.** A set A is a **subset** of B (A ⊂ B) if every element of A is also an element of B. A is a **proper subset** if A ⊂ B and A ≠ B.

**Key facts**
1. Every set is a subset of itself; the empty set φ is a subset of every set.
2. A set with n elements has 2ⁿ subsets, 2ⁿ − 1 of them proper. The **power set** P(A) has 2ⁿ elements.
3. Transitivity: A ⊂ B and B ⊂ C imply A ⊂ C. Equal sets: A ⊂ B and B ⊂ A.
4. Intervals are subsets of R: (a, b), [a, b], [a, b), (a, b].

**Worked example.** B = {1, 2, 3}. Subsets: φ, {1}, {2}, {3}, {1,2}, {1,3}, {2,3}, {1,2,3} — 2³ = 8; proper subsets 7; P(B) has 8 elements.

**Common errors.** Writing 2 ⊂ B (an element is ∈, a set is ⊂); forgetting φ and the set itself when listing subsets.

> **🧠 Mnemonic — Counting subsets**
> **"Each element: IN or OUT"**
> n elements, 2 choices each (in or out) gives 2 × 2 × ... × 2 = 2ⁿ subsets.
> *Why it sticks:* picture a light switch per element.

**Chapter 2 — Relations and Functions**

### 2.1 Ordered pairs and Cartesian product

**Definition.** An **ordered pair** (a, b) has a first element a and second element b; (a, b) = (c, d) iff a = c and b = d. The **Cartesian product** A × B = {(a, b) : a ∈ A, b ∈ B}.

**Key facts**
1. (a, b) ≠ (b, a) unless a = b, so A × B ≠ B × A in general.
2. If n(A) = p and n(B) = q then n(A × B) = pq. If either set is empty, A × B = φ.
3. R × R is the plane; R × R × R is 3-space.
4. A × (B ∪ C) = (A × B) ∪ (A × C); A × (B ∩ C) = (A × B) ∩ (A × C).

**Worked example.** A = {1, 2}, B = {3, 4, 5}. A × B = {(1,3), (1,4), (1,5), (2,3), (2,4), (2,5)}, so n(A × B) = 2 × 3 = 6. B × A has the same count but different pairs, e.g. (3,1).

**Common errors.** Assuming A × B = B × A; writing pairs with braces (curly) instead of parentheses; listing only 5 of the pq pairs.

### 2.2 Relations

**Definition.** A **relation** R from A to B is any subset of A × B. If (a, b) ∈ R we write a R b. The set of first elements is the **domain**, the set of second elements actually used is the **range**, and B is the **co-domain**.

**Key facts**
1. If n(A) = p and n(B) = q, the number of possible relations from A to B is 2^(pq).
2. A relation can be shown as a set of pairs, a table, a roster rule, or an arrow diagram.
3. Range ⊂ co-domain.

**Worked example.** A = {1, 2, 3, 4}; R = {(x, y) : y = x + 2, x, y ∈ A}. Check pairs: x = 1 gives y = 3 ∈ A, x = 2 gives 4 ∈ A, x = 3 gives 5 ∉ A, x = 4 gives 6 ∉ A. R = {(1,3), (2,4)}. Domain = {1, 2}; range = {3, 4}; co-domain = {1, 2, 3, 4}. For A = {1, 2}, B = {3, 4, 5} the number of relations is 2⁶ = 64.

**Common errors.** Calling the co-domain the range; including pairs whose second element is outside B; not noticing that domain may be smaller than A.

### 2.3 Functions — domain and range

**Definition.** A **function** f from A to B is a relation in which every element of A has exactly one image in B. We write f : A → B and y = f(x).

**Key facts**
1. Domain = A (every element must be used); co-domain = B; range = set of actual images.
2. Vertical-line test: every vertical line meets the graph at most once.
3. Algebra of functions with domain D: (f ± g)(x) = f(x) ± g(x); (fg)(x) = f(x)g(x); (f/g)(x) = f(x)/g(x), g(x) ≠ 0; (kf)(x) = k f(x).
4. Natural domain: exclude values that make a denominator zero or an even-root radicand negative.

**Worked example.** f(x) = √(x − 2)/(x − 5). Need x − 2 ≥ 0 and x ≠ 5. Domain = [2, 5) ∪ (5, ∞). Also, if f(x) = x² on {−1, 0, 1}, the range is {0, 1}.

**Common errors.** Allowing one input to have two outputs (that is only a relation); forgetting to exclude the denominator zero; writing the range as the co-domain.

### 2.4 Graph of the identity function

**Definition.** **Identity function** f : R → R, f(x) = x.

**Key facts.** Domain R, range R. Graph is the straight line through the origin at 45° to the axes, slope 1, passing through (−2, −2), (0, 0), (3, 3).

**Worked example.** f(−4.5) = −4.5. Points (1, 1), (2, 2) lie on the graph; the graph is symmetric about the origin (odd function).

**Common errors.** Confusing y = x with y = |x| (the latter has no negative values).

### 2.5 Graph of the constant function

**Definition.** **Constant function** f(x) = c for all x ∈ R.

**Key facts.** Domain R, range {c}. Graph is a horizontal line y = c, parallel to the x-axis, slope 0.

**Worked example.** For f(x) = 3, f(−100) = 3 and f(0.5) = 3; graph passes through (0, 3), (5, 3).

**Common errors.** Drawing a vertical line x = c (that is not a function: one x gives many y).

### 2.6 Graph of polynomial functions

**Definition.** A **polynomial function** is f(x) = a₀ + a₁x + a₂x² + ... + aₙxⁿ, with real coefficients and non-negative integer powers (aₙ ≠ 0, degree n).

**Key facts**
1. Domain is always R. Degree 1: line (linear). Degree 2: **parabola** (quadratic). Degree 3: cubic.
2. f(x) = x²: range [0, ∞), even function, symmetric about the y-axis, vertex (0, 0).
3. f(x) = x³: range R, odd function, symmetric about the origin.
4. For f(x) = ax² + bx + c the vertex is at x = −b/(2a); opens upward if a > 0, downward if a < 0.

**Worked example.** Graph f(x) = x² − 4x + 3. Vertex x = 4/2 = 2, f(2) = 4 − 8 + 3 = −1. Zeros: (x − 1)(x − 3) = 0, x = 1, 3. y-intercept f(0) = 3. Range = [−1, ∞).

**Common errors.** Confusing odd and even symmetry; taking the range of every quadratic as [0, ∞); allowing negative or fractional powers inside a "polynomial".

### 2.7 Graph of rational functions

**Definition.** A **rational function** is f(x) = p(x)/q(x) where p and q are polynomials and q(x) ≠ 0.

**Key facts**
1. Domain excludes the zeros of q. For f(x) = 1/x the domain and range are both R − {0}.
2. The graph of 1/x has two branches (first and third quadrants) with the axes as asymptotes; it is an odd function.
3. For f(x) = 1/x, f(x) decreases from +∞ toward 0 as x goes 0⁺ → ∞.

**Worked example.** f(x) = (x + 1)/(x − 2). Domain R − {2}. Writing f(x) = 1 + 3/(x − 2) shows y never equals 1, so the range is R − {1}. f(0) = −1/2; f(3) = 4.

**Common errors.** Forgetting to exclude points from the domain; treating a vertical asymptote as part of the graph.

### 2.8 Graph of the modulus function

**Definition.** **Modulus function** f(x) = |x| = x if x ≥ 0, and −x if x < 0.

**Key facts**
1. Domain R, range [0, ∞). The graph is a "V" with vertex at the origin, symmetric about the y-axis (even function).
2. |x| < a ⇔ −a < x < a; |x| > a ⇔ x < −a or x > a (a > 0).
3. |xy| = |x||y|; |x + y| ≤ |x| + |y|.

**Worked example.** f(x) = |x − 2|. Equals x − 2 for x ≥ 2 and 2 − x for x < 2. Vertex at (2, 0). f(5) = 3, f(−1) = 3.

**Common errors.** Writing |−3| = −3; ignoring that |x − 2| shifts the V to the right.

### 2.9 Graph of the signum function

**Definition.** **Signum function** f(x) = |x|/x = 1 if x > 0; 0 if x = 0; −1 if x < 0.

**Key facts.** Domain R; range {−1, 0, 1}. Graph: horizontal ray at y = 1 for x > 0, ray at y = −1 for x < 0, and the single point (0, 0). It is an odd function.

**Worked example.** f(−7) = −1; f(0) = 0; f(0.001) = 1. Also f(x) · |x| = x for all x.

**Common errors.** Defining f(0) = |0|/0 as undefined; the signum function is defined to be 0 at x = 0.

### 2.10 Graph of the greatest integer function

**Definition.** **Greatest integer (floor) function** f(x) = [x] = the greatest integer less than or equal to x.

**Key facts**
1. Domain R; range Z. Graph is a staircase: on every interval [n, n + 1) the value is n; there is a closed dot on the left end and an open dot on the right end.
2. [x] = x iff x is an integer. [x + n] = [x] + n for an integer n.
3. x − 1 < [x] ≤ x.

**Worked example.** [2.7] = 2; [−1.3] = −2 (the greatest integer not exceeding −1.3 is −2, not −1); [5] = 5; [0.99] = 0; [−0.5] = −1.

**Common errors.** Rounding instead of flooring; [−1.3] = −1 (wrong; truncation is not flooring).

> **🧠 Mnemonic — The six special graphs in textbook order**
> **"I Can Predict Real Math Scores, Greatly"**
> I — Identity
> C — Constant
> P — Polynomial
> R — Rational
> M — Modulus
> S — Signum; G — Greatest integer
> *Why it sticks:* the sentence mirrors the NCERT order, so a missing graph shows up as a gap in the sentence.

---

### 2.11 Types of functions

**Definition.** A function f : A → B is **one-one (injective)** if different elements of A have different images; **onto (surjective)** if range = co-domain; **bijective** if both. A function is **many-one** if two inputs share an image; **into** if range is a proper subset of the co-domain.

**Key facts**
1. Horizontal-line test: a graph is one-one if every horizontal line meets it at most once.
2. If |A| = m and |B| = n, the number of functions A → B is nᵐ; one-one functions exist only if m ≤ n, and number nPm.
3. Special functions (previous sections): identity, constant, polynomial, rational, modulus, signum, greatest integer.
4. An **even** function has f(−x) = f(x); an **odd** function has f(−x) = −f(x).

**Worked example.** f : R → R, f(x) = x². f(2) = f(−2) = 4, so many-one; range [0, ∞) ≠ R so into. g : R → R, g(x) = 2x + 1 is one-one and onto (given y, x = (y − 1)/2): bijective.

**Common errors.** Calling a function onto without checking range against the stated co-domain; testing one-one by a vertical line (that tests function-hood).

> **🧠 Mnemonic — Types of functions**
> **"One-one = no sharing; Onto = no waste"**
> One-one: no two inputs share an output. Onto: no co-domain element is left unused.
> *Why it sticks:* a bus where each passenger has own seat (one-one) and no seat is empty (onto).

**Chapter 3 — Trigonometric Functions**

### 3.1 Radian measure

**Definition.** One **radian** is the angle subtended at the centre of a circle by an arc whose length equals the radius. An angle in radians is θ = s/r (arc length ÷ radius).

**Key facts**
1. One full turn = 360° = 2π radians; so π rad = 180°.
2. 1 radian = 180°/π ≈ 57°16′22″; 1° = π/180 rad ≈ 0.01745 rad.
3. Radian = (π/180) × degrees; degrees = (180/π) × radian.
4. 60′ = 1° and 60″ = 1′.
5. Anticlockwise angles are positive, clockwise negative.

**Rules.** Arc length s = rθ (θ in radians only). Common conversions: 30° = π/6, 45° = π/4, 60° = π/3, 90° = π/2, 180° = π, 270° = 3π/2, 360° = 2π.

**Worked example.** (a) Convert 40°20′ to radians: 20′ = 1/3°, so angle = 40 1/3 = 121/3 degrees; × π/180 = 121π/540 rad. (b) A wheel of radius 21 cm turns through 60°; arc = rθ = 21 × π/3 = 7π = 22 cm (using π = 22/7).

**Common errors.** Using s = rθ with θ in degrees; forgetting to convert minutes to degrees; writing 1 rad = 180°.

### 3.2 Trigonometric functions

**Definition.** For a point P(x, y) on the unit circle at angle θ from the positive x-axis, **cos θ = x** and **sin θ = y**. Then tan θ = sin θ/cos θ, cot θ = cos θ/sin θ, sec θ = 1/cos θ, cosec θ = 1/sin θ.

**Key facts**
1. Domains: sin and cos are defined for all real θ with range [−1, 1]; tan and sec are undefined when cos θ = 0 (θ = (2k + 1)π/2); cot and cosec are undefined when sin θ = 0 (θ = kπ). Range of tan, cot is R; of sec, cosec is (−∞, −1] ∪ [1, ∞).
2. Periods: sin, cos, sec, cosec have period 2π; tan and cot have period π.
3. Sin and tan (and cosec, cot) are odd: sin(−θ) = −sin θ; cos and sec are even: cos(−θ) = cos θ.
4. Values:

| θ | 0° | 30° | 45° | 60° | 90° |
|---|---|---|---|---|---|
| sin | 0 | 1/2 | 1/√2 | √3/2 | 1 |
| cos | 1 | √3/2 | 1/√2 | 1/2 | 0 |
| tan | 0 | 1/√3 | 1 | √3 | not defined |

5. Signs by quadrant: Q1 all positive; Q2 only sin (and cosec); Q3 only tan (and cot); Q4 only cos (and sec).
6. Reduction: sin(π − θ) = sin θ; cos(π − θ) = −cos θ; sin(π/2 − θ) = cos θ; sin(π + θ) = −sin θ; sin(2π − θ) = −sin θ.

**Worked example.** Find sin 150°, cos 210° and tan 315°. sin 150° = sin(180° − 30°) = sin 30° = 1/2. cos 210° = cos(180° + 30°) = −cos 30° = −√3/2. tan 315° = tan(360° − 45°) = −tan 45° = −1. Another: if cos x = −3/5 and x lies in Q3, sin x = −√(1 − 9/25) = −4/5 and tan x = 4/3.

**Common errors.** Wrong sign for the quadrant; mixing sin and cos columns of the table; reading sec as 1/sin.

> **🧠 Mnemonic — Signs in the four quadrants**
> **ASTC — "All Students Take Coffee"**
> A — All positive (Q1)
> S — Sin (and cosec) positive (Q2)
> T — Tan (and cot) positive (Q3)
> C — Cos (and sec) positive (Q4)
> *Why it sticks:* read anticlockwise starting at Q1; the standard classroom acrostic.

> **🧠 Mnemonic — Standard angle values of sin**
> **"0, 1, 2, 3, 4 under the root, then divide by 2"**
> sin 0°, 30°, 45°, 60°, 90° = √0/2, √1/2, √2/2, √3/2, √4/2 (= 0, 1/2, 1/√2, √3/2, 1)
> cos is the same list read backwards.
> *Why it sticks:* counting 0 to 4 is trivial; the cos list is the mirror image.

### 3.3 Trigonometric identities

**Definition.** A **trigonometric identity** is an equation that holds for every value of the angle for which both sides are defined.

**Key facts**
1. sin²θ + cos²θ = 1.
2. 1 + tan²θ = sec²θ (θ ≠ (2k + 1)π/2).
3. 1 + cot²θ = cosec²θ (θ ≠ kπ).
4. **Double angle:** sin 2θ = 2 sin θ cos θ; cos 2θ = cos²θ − sin²θ = 2cos²θ − 1 = 1 − 2sin²θ; tan 2θ = 2 tan θ/(1 − tan²θ).
5. **Triple angle:** sin 3θ = 3 sin θ − 4 sin³θ; cos 3θ = 4cos³θ − 3 cos θ.
6. **Half-angle forms:** sin²θ = (1 − cos 2θ)/2; cos²θ = (1 + cos 2θ)/2.

**Rules.** To prove an identity, work on the more complicated side only and reduce to the other; convert everything to sin and cos if stuck.

**Worked example.** Prove (1 − cos θ)/(1 + cos θ) = tan²(θ/2). Using 1 − cos θ = 2sin²(θ/2) and 1 + cos θ = 2cos²(θ/2), the ratio is sin²(θ/2)/cos²(θ/2) = tan²(θ/2). Numerical check: if sin x = 3/5, x acute, then cos x = 4/5, sin 2x = 2 × 3/5 × 4/5 = 24/25 and cos 2x = 16/25 − 9/25 = 7/25. Check: (24/25)² + (7/25)² = (576 + 49)/625 = 1.

**Common errors.** Writing sin 2θ = 2 sin θ; cancelling a common term across a sum; dividing by cos θ where it could be zero without a note.

### 3.4 Compound-angle formulae

**Definition.** Formulae that express a trigonometric function of A ± B in terms of functions of A and B.

**Key facts**
1. sin(A + B) = sin A cos B + cos A sin B; sin(A − B) = sin A cos B − cos A sin B.
2. cos(A + B) = cos A cos B − sin A sin B; cos(A − B) = cos A cos B + sin A sin B.
3. tan(A ± B) = (tan A ± tan B)/(1 ∓ tan A tan B).
4. Product to sum: 2 sin A cos B = sin(A + B) + sin(A − B); 2 cos A cos B = cos(A + B) + cos(A − B); 2 sin A sin B = cos(A − B) − cos(A + B).
5. Sum to product: sin C + sin D = 2 sin((C + D)/2) cos((C − D)/2); cos C + cos D = 2 cos((C + D)/2) cos((C − D)/2).

**Worked example.** Find sin 15° and tan 75°. sin 15° = sin(45° − 30°) = sin45 cos30 − cos45 sin30 = (1/√2)(√3/2) − (1/√2)(1/2) = (√3 − 1)/(2√2) = (√6 − √2)/4 ≈ 0.2588. tan 75° = tan(45° + 30°) = (1 + 1/√3)/(1 − 1/√3) = (√3 + 1)/(√3 − 1) = (√3 + 1)²/2 = 2 + √3 ≈ 3.732.

**Common errors.** Mis-signing the cosine formula (sign changes); treating sin(A + B) as sin A + sin B; wrong denominator sign in tan(A + B).

> **🧠 Mnemonic — Compound-angle formulae**
> **"Sine: sin-cos, cos-sin, sign stays. Cosine: cos-cos, sin-sin, sign switches."**
> sin(A ± B) = sin A cos B ± cos A sin B
> cos(A ± B) = cos A cos B ∓ sin A sin B
> *Why it sticks:* "sine keeps its sign, cosine flips it" covers all four formulas.

### 3.5 Trigonometric equations

**Definition.** A **trigonometric equation** involves trigonometric functions of an unknown angle and is true only for particular angles. A **principal solution** lies in [0, 2π); a **general solution** gives all solutions with an integer n.

**Rules (general solutions)**
1. sin x = sin α ⇒ x = nπ + (−1)ⁿ α.
2. cos x = cos α ⇒ x = 2nπ ± α.
3. tan x = tan α ⇒ x = nπ + α.
4. sin²x = sin²α ⇒ x = nπ ± α (same for cos², tan²).
5. n ∈ Z in every case.

**Worked example.** (a) sin x = 1/2: α = π/6, so x = nπ + (−1)ⁿ π/6; principal solutions π/6 and 5π/6. (b) 2cos²x + cos x − 1 = 0 factorises as (2cos x − 1)(cos x + 1) = 0. cos x = 1/2 gives x = 2nπ ± π/3; cos x = −1 gives x = (2n + 1)π. (c) tan x = −1: tan(−π/4) = −1, so x = nπ − π/4.

**Common errors.** Giving only the principal solution when a general solution is asked; dividing both sides by a factor like cos x (losing roots); using ± in the sine formula.

> **🧠 Mnemonic — General solutions**
> **"Sine alternates, cosine plus-minus, tan just plus"**
> sin: nπ + (−1)ⁿ α — the sign alternates with n
> cos: 2nπ ± α — two-sided, full turns
> tan: nπ + α — repeats every half turn
> *Why it sticks:* the formula's shape matches the graph: sin zigzags, cos mirrors, tan repeats every π.

---

# UNIT II — ALGEBRA (25 marks)

### 3.6 Graphs of trigonometric functions

**Definition.** The graphs of sin, cos, tan, cot, sec, cosec plot y = f(x) against real x (radians).

**Key facts**
1. y = sin x and y = cos x: range [−1, 1], period 2π, amplitude 1; the cos graph is the sin graph shifted left by π/2.
2. sin x is zero at x = nπ and has maxima 1 at π/2 + 2nπ; cos x is zero at (2n + 1)π/2 and equals 1 at 2nπ.
3. y = tan x: period π, vertical asymptotes at x = (2n + 1)π/2, range R, increasing in each branch, zero at nπ.
4. y = cot x: period π, asymptotes at x = nπ, decreasing in each branch.
5. sec and cosec: period 2π, never between −1 and 1, asymptotes where cos / sin vanish.

**Worked example.** Sketch y = sin x on [0, 2π]: points (0,0), (π/2,1), (π,0), (3π/2,−1), (2π,0) joined by a smooth wave. y = 2 sin x doubles the height (amplitude 2) with same period 2π; y = sin 2x has period π.

**Common errors.** Using degrees on the x-axis with radian shapes; giving tan the range [−1, 1]; drawing tan continuous across its asymptotes.

> **🧠 Mnemonic — Five key points of sin on [0, 2π]**
> **"Zero, Up, Zero, Down, Zero"**
> 0 → +1 at π/2 → 0 at π → −1 at 3π/2 → 0 at 2π.
> *Why it sticks:* the rhythm of one wave: up, back, down, back.

## Unit II — Algebra

**Chapter 4 — Complex Numbers and Quadratic Equations**

### 4.1 Complex numbers — algebra

**Definition.** A **complex number** is z = a + ib, where a, b ∈ R and i = √(−1) (i² = −1). a is the **real part** Re(z), b the **imaginary part** Im(z). Two complex numbers are equal iff their real and imaginary parts are equal.

**Key facts**
1. Addition and subtraction: (a + ib) ± (c + id) = (a ± c) + i(b ± d).
2. Multiplication: (a + ib)(c + id) = (ac − bd) + i(ad + bc).
3. **Conjugate** z̄ = a − ib; z z̄ = a² + b²; z + z̄ = 2a.
4. Division: z₁/z₂ = z₁ z̄₂/(z₂ z̄₂): multiply numerator and denominator by the conjugate of the denominator.
5. Powers of i: i⁴ᵏ = 1, i⁴ᵏ⁺¹ = i, i⁴ᵏ⁺² = −1, i⁴ᵏ⁺³ = −i. The inverse of z is z̄/(a² + b²).
6. Complex numbers are not ordered: "z₁ < z₂" has no meaning.

**Worked example.** (a) (2 + 3i)(1 − 2i) = 2 − 4i + 3i − 6i² = 2 − i + 6 = 8 − i. (b) (3 + 2i)/(1 − i) = (3 + 2i)(1 + i)/(1 + 1) = (3 + 3i + 2i + 2i²)/2 = (1 + 5i)/2. (c) i⁵⁷ = i⁵⁶ · i = (i⁴)¹⁴ · i = i.

**Common errors.** Writing √(−4)·√(−9) = √36 = 6 (correct: 2i × 3i = −6); forgetting i² = −1; not rationalising the denominator.

> **🧠 Mnemonic — Powers of i cycle**
> **"i, minus one, minus i, one — then round again"**
> i¹ = i; i² = −1; i³ = −i; i⁴ = 1; cycle length 4
> *Why it sticks:* a quarter-turn each step round the Argand plane; remainder of n ÷ 4 picks the value.

### 4.2 Modulus and argument

**Definition.** The **modulus** of z = a + ib is |z| = √(a² + b²). The **argument** arg z is the angle θ that the line from the origin to (a, b) makes with the positive real axis; the **principal argument** lies in (−π, π].

**Key facts**
1. |z| ≥ 0; |z| = |z̄|; |z₁z₂| = |z₁||z₂|; |z₁/z₂| = |z₁|/|z₂|; |z₁ + z₂| ≤ |z₁| + |z₂|.
2. tan α = |b/a| defines the reference angle α. Then θ = α (Q1), π − α (Q2), −(π − α) (Q3), −α (Q4).
3. For z = 0 the argument is undefined.

**Worked example.** For z = −1 + i√3: |z| = √(1 + 3) = 2. tan α = √3/1 so α = π/3; the point is in Q2, so arg z = π − π/3 = 2π/3. For z = −1 − i: |z| = √2, α = π/4, Q3 so arg z = −3π/4.

**Common errors.** Using θ = tan⁻¹(b/a) blindly without checking the quadrant; writing |z| = a + b.

### 4.3 Argand plane and polar form

**Definition.** The **Argand (complex) plane** represents z = a + ib as the point (a, b); the x-axis is the real axis and the y-axis the imaginary axis. The **polar form** is z = r(cos θ + i sin θ), r = |z|, θ = arg z.

**Key facts**
1. Conjugate z̄ is the reflection of z in the real axis; −z is its reflection in the origin.
2. |z₁ − z₂| is the distance between the points z₁ and z₂.
3. Multiplying moduli and adding arguments: z₁z₂ has modulus r₁r₂ and argument θ₁ + θ₂ (mod 2π).
4. Pure real numbers lie on the real axis; pure imaginary numbers (a = 0) on the imaginary axis.

**Worked example.** Express z = 1 + i in polar form: r = √2, θ = π/4, so z = √2(cos π/4 + i sin π/4). Check: √2 × 1/√2 = 1 and √2 × 1/√2 = 1. Also z = −√3 + i = 2(cos 5π/6 + i sin 5π/6).

**Common errors.** Mistaking the polar form of a negative real number (z = −3 has θ = π, not 0); ignoring the quadrant.

### 4.4 Quadratic equations with complex roots

**Definition.** A **quadratic equation** ax² + bx + c = 0 (a ≠ 0) has the **discriminant** D = b² − 4ac and roots x = (−b ± √D)/(2a).

**Key facts**
1. D > 0: two distinct real roots; D = 0: equal real roots; D < 0: two complex conjugate roots (−b ± i√(4ac − b²))/(2a).
2. Sum of roots = −b/a; product = c/a.
3. For real coefficients, complex roots come in conjugate pairs.

**Worked example.** Solve x² + x + 1 = 0. D = 1 − 4 = −3, so x = (−1 ± i√3)/2. Sum = −1 (= −b/a), product = (1 + 3)/4 = 1 (= c/a). Another: 2x² − 4x + 3 = 0 gives D = 16 − 24 = −8, x = (4 ± 2i√2)/4 = 1 ± i/√2.

**Common errors.** Forgetting the ± or the 2a in the denominator; writing √D when D is negative as an error rather than as i√|D|.

---

**Chapter 5 — Linear Inequalities**

### 5.1 Linear inequalities in one variable

**Definition.** A **linear inequality** in one variable is an inequality of the form ax + b < 0 (or >, ≤, ≥), a ≠ 0. A solution is any real value that makes it true; the **solution set** is usually an interval.

**Key facts**
1. Equal numbers may be added to or subtracted from both sides without changing the sense.
2. Both sides may be multiplied or divided by a **positive** number without change.
3. Multiplying or dividing both sides by a **negative** number **reverses** the inequality.
4. Absolute value: |x| < a ⇔ −a < x < a; |x| ≥ a ⇔ x ≤ −a or x ≥ a (a > 0).
5. On a number line a filled dot means "included" (≤, ≥); an open dot means "excluded" (<, >). Over N the solution is a list of natural numbers; over R it is an interval.
6. Two inequalities in the same variable are solved together by taking the intersection of their solution sets (a system).

**Worked example.** (a) 3x − 2 < 2x + 1 ⇒ x < 3. Over R: (−∞, 3). Over N: {1, 2}. (b) −5 ≤ (2 − 3x)/4 ≤ 9 ⇒ −20 ≤ 2 − 3x ≤ 36 ⇒ −22 ≤ −3x ≤ 34 ⇒ (divide by −3, reverse) 22/3 ≥ x ≥ −34/3, i.e. x ∈ [−34/3, 22/3]. (c) |x − 2| ≤ 5 ⇒ −5 ≤ x − 2 ≤ 5 ⇒ x ∈ [−3, 7]. (d) System: x + 1 > 0 and 2x < 8 ⇒ x > −1 and x < 4 ⇒ (−1, 4).

**Common errors.** Not reversing the sign when dividing by a negative; using a filled dot for a strict inequality; writing the interval from large to small.

> **🧠 Mnemonic — Inequality sign reversal**
> **"Multiply by minus, flip the sign, or your answer won't be fine."**
> × or ÷ by a negative number reverses < to > and ≤ to ≥
> *Why it sticks:* the rhyme fires at exactly the step where marks are lost.

---

**Chapter 6 — Permutations and Combinations**

### 6.1 Fundamental principle of counting

**Definition.** The **multiplication principle:** if one job can be done in m ways and, after it, a second job in n ways, the two jobs in sequence can be done in m × n ways. The **addition principle:** if two jobs cannot be done together and can be done in m and n ways respectively, either job can be done in m + n ways.

**Key facts**
1. Extends to any number of jobs.
2. Factorial: n! = n(n − 1)(n − 2) ... 3·2·1, 0! = 1, n! = n (n − 1)!.
3. "And/then" means multiply; "or/either" means add.

**Worked example.** A 3-digit number is formed from the digits 1–5 with no repetition. Hundreds: 5 ways; tens: 4; units: 3. Total 5 × 4 × 3 = 60. With repetition allowed: 5 × 5 × 5 = 125. Even numbers (no repetition): units digit from {2, 4}: 2 ways, then hundreds 4, tens 3 ⇒ 2 × 4 × 3 = 24.

**Common errors.** Adding where jobs happen in sequence; ignoring the restricted position (choose the restricted place first); forgetting that 0! = 1.

> **🧠 Mnemonic — Multiply or add?**
> **"AND is a chain (×), OR is a fork (+)"**
> Steps one after another (this AND that) multiply
> Alternatives (this OR that) add
> *Why it sticks:* a chain joins links in sequence; a fork offers separate paths.

### 6.2 Permutations — nPr

**Definition.** A **permutation** is an arrangement of objects in a definite order. ⁿPᵣ is the number of arrangements of r objects chosen from n distinct objects (0 ≤ r ≤ n).

**Key facts**
1. ⁿPᵣ = n!/(n − r)! = n(n − 1)(n − 2) ... (n − r + 1).
2. ⁿPₙ = n!; ⁿP₀ = 1; ⁿP₁ = n.
3. With repetition allowed (r places): nʳ.
4. Arrangements of n objects where p are alike of one kind, q alike of another, r alike of a third: n!/(p! q! r!).

**Worked example.** (a) ⁷P₃ = 7 × 6 × 5 = 210. (b) Arrangements of the letters of MISSISSIPPI: 11 letters with I ×4, S ×4, P ×2, M ×1. Count = 11!/(4! 4! 2!) = 39916800/(24 × 24 × 2) = 39916800/1152 = 34650. (c) Words from the letters of "DELHI" (5 distinct) = 5! = 120.

**Common errors.** Using ⁿPᵣ when the order does not matter; forgetting to divide by the factorials of repeated letters; computing n! when only r are selected.

> **🧠 Mnemonic — Permutation vs combination**
> **"Permutation = Position, Combination = Committee"**
> P — Position matters (order counts: ranks, passwords, arrangements)
> C — Committee: no order (teams, hands of cards, selections)
> *Why it sticks:* a committee does not care who sits where; a queue does.

### 6.3 Combinations — nCr

**Definition.** A **combination** is a selection of objects where order is irrelevant. ⁿCᵣ is the number of ways to choose r objects from n distinct objects.

**Key facts**
1. ⁿCᵣ = n!/(r!(n − r)!) = ⁿPᵣ/r!.
2. ⁿCᵣ = ⁿCₙ₋ᵣ; ⁿC₀ = ⁿCₙ = 1; ⁿC₁ = n.
3. ⁿCᵣ + ⁿCᵣ₋₁ = ⁿ⁺¹Cᵣ (Pascal's rule).
4. If ⁿCₐ = ⁿC_b then a = b or a + b = n.

**Worked example.** From 5 men and 4 women a committee of 3 is chosen. All: ⁹C₃ = 9·8·7/6 = 84. Exactly 2 men and 1 woman: ⁵C₂ × ⁴C₁ = 10 × 4 = 40. At least one woman = total − all men = 84 − ⁵C₃ = 84 − 10 = 74. Also check Pascal: ⁹C₃ = ⁸C₃ + ⁸C₂ = 56 + 28 = 84.

**Common errors.** Not applying "total minus complement" for "at least" problems; confusing ⁿCᵣ with ⁿPᵣ; adding instead of multiplying separate selections.

---

**Chapter 7 — Binomial Theorem**

### 7.1 Binomial theorem for positive integral indices

**Definition.** For any positive integer n, **(a + b)ⁿ = ⁿC₀aⁿ + ⁿC₁aⁿ⁻¹b + ⁿC₂aⁿ⁻²b² + ... + ⁿCₙbⁿ** = Σ ⁿCₖ aⁿ⁻ᵏ bᵏ (k = 0 to n).

**Key facts**
1. The expansion has n + 1 terms; the power of a falls from n to 0 while that of b rises from 0 to n; the powers in each term sum to n.
2. Coefficients ⁿCₖ are symmetric: ⁿCₖ = ⁿCₙ₋ₖ. They form row n of **Pascal's triangle** (1; 1 1; 1 2 1; 1 3 3 1; 1 4 6 4 1; 1 5 10 10 5 1).
3. (a − b)ⁿ has alternating signs: Σ (−1)ᵏ ⁿCₖ aⁿ⁻ᵏ bᵏ.
4. Sum of coefficients of (1 + x)ⁿ is 2ⁿ (put x = 1); ⁿC₀ − ⁿC₁ + ... = 0 (put x = −1).

**Worked example.** Expand (2x − 3)⁴. Terms: ⁴C₀(2x)⁴ = 16x⁴; −⁴C₁(2x)³(3) = −4 × 8x³ × 3 = −96x³; ⁴C₂(2x)²(9) = 6 × 4x² × 9 = 216x²; −⁴C₃(2x)(27) = −4 × 2x × 27 = −216x; ⁴C₄ × 81 = 81. Result: 16x⁴ − 96x³ + 216x² − 216x + 81. Check at x = 1: (2 − 3)⁴ = 1 and 16 − 96 + 216 − 216 + 81 = 1.

**Common errors.** Dropping the coefficient inside brackets (e.g. (2x)³ = 2x³ instead of 8x³); forgetting the alternating signs for (a − b)ⁿ; miscounting terms (n, not n + 1).

> **🧠 Mnemonic — Pascal's triangle**
> **"Each number is the sum of the two above it"**
> Row n of the triangle = ⁿC₀, ⁿC₁, ..., ⁿCₙ; edges are always 1
> *Why it sticks:* a pyramid of stones, each resting on the two beneath; it is Pascal's rule ⁿCᵣ + ⁿCᵣ₋₁ = ⁿ⁺¹Cᵣ drawn.

### 7.2 General term and middle term

**Definition.** The **general term** of (a + b)ⁿ is **Tᵣ₊₁ = ⁿCᵣ aⁿ⁻ʳ bʳ** (r = 0, 1, ..., n). The **middle term(s)** lie at the centre of the expansion.

**Key facts**
1. If n is even there is one middle term, the (n/2 + 1)th.
2. If n is odd there are two middle terms, the ((n + 1)/2)th and ((n + 3)/2)th.
3. The term independent of x is found by setting the power of x to 0 in the general term.
4. The ratio Tᵣ₊₁/Tᵣ = (n − r + 1)/r · b/a helps find the numerically greatest term.

**Worked example.** (a) 5th term of (x + 2)⁷ is T₅ = T₄₊₁ = ⁷C₄ x³ 2⁴ = 35 × 16 x³ = 560x³. (b) Term independent of x in (x² + 1/x)⁹: Tᵣ₊₁ = ⁹Cᵣ (x²)⁹⁻ʳ (1/x)ʳ = ⁹Cᵣ x¹⁸⁻³ʳ. Set 18 − 3r = 0 ⇒ r = 6, term = ⁹C₆ = 84. (c) Middle term of (1 + x)⁸: n = 8 even, T₅ = ⁸C₄ x⁴ = 70x⁴.

**Common errors.** Using Tᵣ instead of Tᵣ₊₁ (the "r + 1" trap); losing the sign of b; ignoring the coefficient of b when it is not 1.

> **🧠 Mnemonic — Which term is which**
> **"Tr-plus-one, r starts at zero"**
> T₁ is the term with r = 0, so the rth term is Tᵣ = ⁿCᵣ₋₁ aⁿ⁻ʳ⁺¹ bʳ⁻¹
> *Why it sticks:* the subscript is always one ahead of the b-power, as the first term has none.

---

**Chapter 8 — Sequences and Series**

### 8.1 Arithmetic progression (recap)

**Definition.** An **arithmetic progression (AP)** is a sequence in which the difference d between consecutive terms is constant: a, a + d, a + 2d, ...

**Key facts**
1. nth term: **aₙ = a + (n − 1)d**.
2. Sum of first n terms: **Sₙ = (n/2)[2a + (n − 1)d] = (n/2)(a + l)**, l = last term.
3. **Arithmetic mean** of a and b: A = (a + b)/2. n AMs between a and b: common difference d = (b − a)/(n + 1).
4. Three terms in AP: a − d, a, a + d. If a, b, c are in AP then 2b = a + c.
5. Sums: Σk = n(n + 1)/2; Σk² = n(n + 1)(2n + 1)/6; Σk³ = [n(n + 1)/2]².

**Worked example.** AP 3, 7, 11, ...: a = 3, d = 4. a₂₀ = 3 + 19 × 4 = 79. S₂₀ = (20/2)(2 × 3 + 19 × 4) = 10 × 82 = 820. Cross-check: (20/2)(a + l) = 10 × (3 + 79) = 820. Insert 3 AMs between 4 and 20: d = 16/4 = 4, giving 4, 8, 12, 16, 20.

**Common errors.** Using n instead of (n − 1) in aₙ; mixing S₂₀ with a₂₀; sign errors when d is negative.

### 8.2 Geometric progression — nth term and sum

**Definition.** A **geometric progression (GP)** has a constant ratio r between consecutive terms: a, ar, ar², ...

**Key facts**
1. nth term: **aₙ = a rⁿ⁻¹**.
2. Sum of n terms: Sₙ = a(rⁿ − 1)/(r − 1) for r ≠ 1 (or a(1 − rⁿ)/(1 − r)); Sₙ = na if r = 1.
3. **Geometric mean** of a and b (positive): G = √(ab). If a, b, c are in GP then b² = ac.
4. n GMs between a and b: ratio r = (b/a)^(1/(n + 1)).

**Worked example.** GP 2, 6, 18, ...: a = 2, r = 3. a₅ = 2 × 3⁴ = 162. S₆ = 2(3⁶ − 1)/(3 − 1) = 729 − 1 = 728. Check by adding: 2 + 6 + 18 + 54 + 162 + 486 = 728. Three numbers in GP with sum 14 and product 64: a/r, a, ar ⇒ a³ = 64, a = 4; 4/r + 4 + 4r = 14 ⇒ 2r² − 5r + 2 = 0 ⇒ r = 2 or 1/2; the numbers are 2, 4, 8.

**Common errors.** Using the AP formula; applying the sum formula with r = 1; writing aₙ = a rⁿ.

### 8.3 Infinite GP

**Definition.** An **infinite GP** a + ar + ar² + ... converges only if |r| < 1, and its sum to infinity is **S∞ = a/(1 − r)**.

**Key facts**
1. If |r| ≥ 1 the sum does not exist (diverges).
2. Recurring decimals can be converted: 0.333... = 0.3/(1 − 0.1) = 1/3.
3. As n → ∞, rⁿ → 0 when |r| < 1, so Sₙ → a/(1 − r).

**Worked example.** 8 + 4 + 2 + 1 + ...: a = 8, r = 1/2, S∞ = 8/(1 − 1/2) = 16. Recurring decimal 0.272727... = 27/100 + 27/10⁴ + ...: a = 0.27, r = 0.01, S = 0.27/0.99 = 27/99 = 3/11.

**Common errors.** Using the formula with r = 2 (it diverges); forgetting to state the condition |r| < 1.

### 8.4 Relationship between AM and GM

**Definition.** For positive real numbers a and b, AM = (a + b)/2 and GM = √(ab).

**Key facts**
1. **AM ≥ GM**, with equality iff a = b. Proof: (a + b)/2 − √(ab) = (√a − √b)²/2 ≥ 0.
2. For two positive numbers, AM · HM = GM² (HM = 2ab/(a + b)), hence AM ≥ GM ≥ HM.
3. If the sum of two positive numbers is fixed, their product is largest when they are equal; if the product is fixed, their sum is least when they are equal.
4. Generalisation: (a₁ + ... + aₙ)/n ≥ (a₁...aₙ)^(1/n).

**Worked example.** a = 4, b = 9: AM = 6.5, GM = √36 = 6, HM = 72/13 ≈ 5.54. So 6.5 > 6 > 5.54. Check AM · HM = 6.5 × 72/13 = 36 = GM². Application: for x > 0 the minimum of x + 1/x is 2 (when x = 1) because AM of x and 1/x is ≥ their GM = 1.

**Common errors.** Applying AM ≥ GM to negative numbers; reversing the inequality; assuming equality when a ≠ b.

> **🧠 Mnemonic — AM ≥ GM ≥ HM**
> **A ≥ G ≥ H — "Alphabetical order, biggest first"**
> A — Arithmetic mean (largest)
> G — Geometric mean
> H — Harmonic mean (smallest)
> *Why it sticks:* the means shrink in alphabetical order; equality only when the numbers are equal.

> **🧠 Mnemonic — AP versus GP**
> **"AP adds d, GP times r"**
> AP: aₙ = a + (n − 1)d (repeated addition, linear growth)
> GP: aₙ = a rⁿ⁻¹ (repeated multiplication, exponential growth)
> *Why it sticks:* the operation in the name of the step (Add or Multiply) matches the formula's shape.

---

# UNIT III — COORDINATE GEOMETRY (12 marks)

## Unit III — Coordinate Geometry

**Chapter 9 — Straight Lines**

### 9.1 Slope of a line

**Definition.** The **slope** m of a non-vertical line is tan θ, where θ (0° ≤ θ < 180°, θ ≠ 90°) is the angle the line makes with the positive x-axis measured anticlockwise. Through (x₁, y₁) and (x₂, y₂): m = (y₂ − y₁)/(x₂ − x₁).

**Key facts**
1. Horizontal line: m = 0; vertical line: slope undefined.
2. Parallel lines: m₁ = m₂. Perpendicular lines: m₁m₂ = −1.
3. Angle θ between lines of slopes m₁ and m₂: tan θ = |(m₂ − m₁)/(1 + m₁m₂)|.
4. Three points are collinear iff the slopes of two pairs are equal.

**Worked example.** Slope through (1, 2) and (3, 8) = 6/2 = 3, so θ = tan⁻¹3 ≈ 71.6°. Angle between lines of slopes m₁ = 2 and m₂ = 3: tan θ = |(3 − 2)/(1 + 6)| = 1/7. Perpendicular to the line of slope 3 has slope −1/3.

**Common errors.** Using (x₂ − x₁)/(y₂ − y₁); dropping the modulus in the angle formula; claiming a vertical line has slope 0.

### 9.2 Slope forms of the equation of a line

**Definition.** The equation of a straight line can be written in several forms, depending on the information given.

**Key facts**
1. **Point-slope:** y − y₁ = m(x − x₁).
2. **Two-point:** y − y₁ = [(y₂ − y₁)/(x₂ − x₁)](x − x₁).
3. **Slope-intercept:** y = mx + c (c = y-intercept).
4. **Intercept form:** x/a + y/b = 1 (x-intercept a, y-intercept b).
5. **Normal form:** x cos ω + y sin ω = p (p is the perpendicular distance from the origin, ω the angle of that perpendicular with the +x axis).
6. Axes: x-axis y = 0; y-axis x = 0; line parallel to the x-axis through (h, k): y = k; parallel to the y-axis: x = h.

**Worked example.** Line through (1, 2) and (3, 8): m = 3; y − 2 = 3(x − 1) ⇒ y = 3x − 1 ⇒ 3x − y − 1 = 0. Intercept form for a line cutting 4 on x and −3 on y: x/4 + y/(−3) = 1 ⇒ 3x − 4y = 12.

**Common errors.** Swapping the intercepts a and b; reading c as the x-intercept in y = mx + c.

> **🧠 Mnemonic — Five forms of a line**
> **"Priya Takes Some Idli Now"**
> P — Point-slope
> T — Two-point
> S — Slope-intercept
> I — Intercept form
> N — Normal form
> *Why it sticks:* the sentence matches the NCERT order, from the least to the most specialised data.

### 9.3 General equation of a line

**Definition.** The **general (standard) equation** is Ax + By + C = 0, where A and B are not both zero.

**Key facts**
1. Slope = −A/B; y-intercept = −C/B; x-intercept = −C/A.
2. Conversion to normal form: divide by ±√(A² + B²).
3. Line through the intersection of L₁ = 0 and L₂ = 0: L₁ + λL₂ = 0.
4. Parallel to Ax + By + C = 0: Ax + By + k = 0. Perpendicular: Bx − Ay + k = 0.

**Worked example.** For 3x − 4y + 12 = 0: slope = 3/4, y-intercept = 3, x-intercept = −4. Equation of the line through (2, 1) parallel to it: 3x − 4y + k = 0 with 6 − 4 + k = 0 ⇒ k = −2, i.e. 3x − 4y − 2 = 0.

**Common errors.** Using B/A as the slope; forgetting to keep C with the same sign convention.

### 9.4 Distance of a point from a line

**Definition.** The perpendicular distance of (x₁, y₁) from Ax + By + C = 0 is **d = |Ax₁ + By₁ + C|/√(A² + B²)**.

**Key facts**
1. Distance between parallel lines Ax + By + C₁ = 0 and Ax + By + C₂ = 0 is |C₁ − C₂|/√(A² + B²) (same A, B).
2. Distance of the origin: |C|/√(A² + B²).
3. d = 0 means the point lies on the line.

**Worked example.** Distance of (3, 4) from 3x + 4y − 5 = 0 is |9 + 16 − 5|/√(9 + 16) = 20/5 = 4. Distance between 3x + 4y + 7 = 0 and 3x + 4y − 3 = 0 is |7 − (−3)|/5 = 2.

**Common errors.** Dropping the modulus; not making the coefficients of x and y identical before using the parallel-line formula.

---

**Chapter 10 — Conic Sections**

### 10.1 Circle

**Definition.** A **circle** is the locus of points at a fixed distance r (radius) from a fixed point (h, k) (centre).

**Key facts**
1. Standard equation: **(x − h)² + (y − k)² = r²**. Centre at origin: x² + y² = r².
2. General form: x² + y² + 2gx + 2fy + c = 0, centre (−g, −f), radius √(g² + f² − c).
3. Conic sections arise when a double-napped cone is cut by a plane: a plane perpendicular to the axis gives a circle; slightly tilted gives an ellipse; parallel to a generator gives a parabola; a steeper plane cutting both nappes gives a hyperbola. Degenerate cases are a point, a line, a pair of lines.

**Worked example.** x² + y² − 4x + 6y − 12 = 0: 2g = −4, g = −2; 2f = 6, f = 3; centre (2, −3); r = √(4 + 9 + 12) = 5. Circle with centre (1, 2) through (4, 6): r = √(9 + 16) = 5, so (x − 1)² + (y − 2)² = 25.

**Common errors.** Taking the centre as (g, f); leaving r² on the right side but writing r instead; sign slip in (x − h).

### 10.2 Parabola

**Definition.** A **parabola** is the locus of a point equidistant from a fixed point (the **focus**) and a fixed line (the **directrix**); eccentricity e = 1.

**Key facts**
1. y² = 4ax (a > 0): vertex (0, 0), focus (a, 0), directrix x = −a, axis the x-axis, latus rectum length 4a, endpoints (a, ±2a).
2. y² = −4ax opens left; x² = 4ay opens upward (focus (0, a), directrix y = −a); x² = −4ay opens downward.
3. The latus rectum is the chord through the focus perpendicular to the axis.

**Worked example.** y² = 12x ⇒ 4a = 12 ⇒ a = 3. Focus (3, 0); directrix x = −3; latus rectum 12 (endpoints (3, ±6)). For x² = −8y: 4a = 8, a = 2, opens downward, focus (0, −2), directrix y = 2.

**Common errors.** Using the coefficient 4a as a; reversing direction of opening; mislocating the directrix.

### 10.3 Ellipse

**Definition.** An **ellipse** is the locus of a point whose distances from two fixed points (foci) have a constant sum 2a; equivalently e < 1.

**Key facts**
1. x²/a² + y²/b² = 1 with a > b: major axis along x (length 2a), minor axis 2b, centre origin, vertices (±a, 0), foci (±c, 0) with **c² = a² − b²**.
2. Eccentricity e = c/a = √(1 − b²/a²) (0 < e < 1). Latus rectum length 2b²/a.
3. If b > a, the major axis is along y: foci (0, ±c), c² = b² − a².
4. A circle is the limiting case e = 0 (a = b).

**Worked example.** x²/25 + y²/16 = 1: a = 5, b = 4, c² = 25 − 16 = 9, c = 3. Foci (±3, 0), vertices (±5, 0), e = 3/5, major axis 10, minor axis 8, latus rectum 2 × 16/5 = 32/5. Check: sum of distances from (0, 4) to the foci = 2 × √(9 + 16) = 10 = 2a.

**Common errors.** Using c² = a² + b²; picking the larger denominator for b² rather than a²; swapping the major axis when the larger denominator is under y².

### 10.4 Hyperbola

**Definition.** A **hyperbola** is the locus of a point whose distances from two fixed points (foci) have a constant difference 2a; equivalently e > 1.

**Key facts**
1. x²/a² − y²/b² = 1: transverse axis along x (length 2a), conjugate axis 2b, vertices (±a, 0), foci (±c, 0) with **c² = a² + b²**.
2. e = c/a = √(1 + b²/a²) > 1; latus rectum 2b²/a.
3. Asymptotes y = ±(b/a)x.
4. y²/a² − x²/b² = 1 has foci (0, ±c) and the transverse axis along y. A rectangular hyperbola has a = b, e = √2.

**Worked example.** x²/9 − y²/16 = 1: a = 3, b = 4, c² = 25, c = 5. Foci (±5, 0), vertices (±3, 0), e = 5/3, transverse axis 6, conjugate axis 8, latus rectum 32/3, asymptotes y = ±(4/3)x.

**Common errors.** Using the ellipse relation c² = a² − b²; assuming a is the larger of a and b (for hyperbolas a can be smaller); the positive term decides the axis.

> **🧠 Mnemonic — Eccentricity and the c-relation**
> **"Ellipse under one, Parabola exactly one, Hyperbola over one"**
> E: e < 1 and c² = a² − b² (Ellipse takes away)
> P: e = 1
> H: e > 1 and c² = a² + b² (Hyperbola helps, adds)
> *Why it sticks:* E-P-H is alphabetical order, and e rises through 1 in that order.

> **🧠 Mnemonic — Parabola y² = 4ax data**
> **"4a is the Latus, a is the Lead"**
> 4a — length of the latus rectum
> a — distance from the vertex to both focus and directrix
> *Why it sticks:* "a" leads you to the focus (a, 0); "4a" is the width.

---

**Chapter 11 — Introduction to Three-Dimensional Geometry**

### 11.1 Coordinate axes and planes in 3-D

**Definition.** Three mutually perpendicular lines X′OX, Y′OY, Z′OZ meeting at the origin O form the **coordinate axes**; the planes XY, YZ, ZX are the **coordinate planes**. A point is given as (x, y, z).

**Key facts**
1. The three planes divide space into **8 octants**.
2. Origin (0, 0, 0). x-axis points (x, 0, 0); y-axis (0, y, 0); z-axis (0, 0, z). XY-plane: z = 0; YZ-plane: x = 0; ZX-plane: y = 0.
3. Octant signs: the first octant is (+,+,+). NCERT numbers octants I to VIII with the signs of (x, y, z) = (+,+,+), (−,+,+), (−,−,+), (+,−,+), (+,+,−), (−,+,−), (−,−,−), (+,−,−).
4. x-coordinate = distance from the YZ-plane, etc.

**Worked example.** The point (3, −2, 5) has x = 3, y = −2, z = 5, and the signs (+,−,+) place it in octant IV. The foot of the perpendicular on the XY-plane is (3, −2, 0); distance from the XY-plane is 5.

**Common errors.** Mixing the plane equations (XY-plane is z = 0, not x = 0); wrong octant from sign pattern.

### 11.2 Distance between two points

**Definition.** The distance between P(x₁, y₁, z₁) and Q(x₂, y₂, z₂) is **PQ = √[(x₂ − x₁)² + (y₂ − y₁)² + (z₂ − z₁)²]**.

**Key facts**
1. Distance from the origin: √(x² + y² + z²).
2. **Section formula** (internal division in ratio m : n): ((mx₂ + nx₁)/(m + n), (my₂ + ny₁)/(m + n), (mz₂ + nz₁)/(m + n)); midpoint takes m = n = 1.
3. Centroid of a triangle: the average of the three vertices.

**Worked example.** Distance between (1, 2, 3) and (4, 6, 15): 3² + 4² + 12² = 9 + 16 + 144 = 169, distance = 13. Point dividing (1, 2, 3) and (7, 8, 9) in ratio 1 : 2: ((2·1 + 1·7)/3, (2·2 + 1·8)/3, (2·3 + 1·9)/3) = (3, 4, 5). Midpoint = (4, 5, 6).

**Common errors.** Swapping m and n in the section formula (the ratio m : n puts m with the second point); forgetting to square z-differences.

> **🧠 Mnemonic — Octant count**
> **"2 × 2 × 2 = 8"**
> Each of x, y, z is either + or −, giving 2 choices each; 2³ = 8 octants
> *Why it sticks:* counting by the multiplication principle, no table needed.

---

# UNIT IV — CALCULUS (8 marks)

## Unit IV — Calculus

**Chapter 12 — Limits and Derivatives**

### 12.1 Limits of polynomial, rational and trigonometric functions

**Definition.** The **limit** of f(x) as x approaches a is L, written lim(x→a) f(x) = L, if f(x) gets arbitrarily close to L as x gets close to a (from both sides), whether or not f(a) is defined. The **left-hand limit** (x → a⁻) and **right-hand limit** (x → a⁺) must be equal for the limit to exist.

**Key facts**
1. **Algebra of limits:** if lim f = l and lim g = m, then lim (f ± g) = l ± m; lim (fg) = lm; lim (f/g) = l/m (m ≠ 0); lim kf = kl.
2. Standard limits: lim(x→a) (xⁿ − aⁿ)/(x − a) = n aⁿ⁻¹; lim(x→0) sin x/x = 1 (x in radians); lim(x→0) (1 − cos x)/x = 0; lim(x→0) (1 − cos x)/x² = 1/2; lim(x→0) tan x/x = 1.
3. Evaluate by direct substitution; if the result is 0/0, factorise and cancel, rationalise, or use a standard limit.
4. For a polynomial p, lim(x→a) p(x) = p(a).
5. lim(x→a) f(x) can exist even if f(a) is undefined.

**Worked example.** (a) lim(x→3) (x² − 9)/(x − 3) = lim (x + 3) = 6. (b) lim(x→0) sin 3x/x = 3 × lim sin 3x/(3x) = 3 × 1 = 3. (c) lim(x→0) (√(1 + x) − 1)/x: multiply by the conjugate to get x/[x(√(1 + x) + 1)] = 1/(√(1 + x) + 1) → 1/2. (d) For f(x) = |x|/x, left limit at 0 is −1 and right limit is +1, so the limit does not exist.

**Common errors.** Substituting into 0/0 and writing "0" or "undefined" without simplifying; using sin x/x → 1 with x in degrees; ignoring one-sided limits.

> **🧠 Mnemonic — Standard limits**
> **"Sine over x is one; one-minus-cos over x-squared is a half"**
> lim sin x/x = 1; lim tan x/x = 1; lim (1 − cos x)/x² = 1/2; (xⁿ − aⁿ)/(x − a) → n aⁿ⁻¹
> *Why it sticks:* "half" matches 1 − cos x ≈ x²/2 for small x; the power rule limit is the derivative of xⁿ.

### 12.2 Derivative from first principles

**Definition.** The **derivative** of f at x is **f′(x) = lim(h→0) [f(x + h) − f(x)]/h**, provided the limit exists. It is the instantaneous rate of change and the slope of the tangent to the curve.

**Key facts**
1. Notation: f′(x), dy/dx, Dy.
2. The derivative at a point a: f′(a) = lim(x→a) [f(x) − f(a)]/(x − a).
3. Geometrically f′(a) = slope of the tangent at (a, f(a)).
4. Differentiability at a point implies continuity there, but not conversely (e.g. |x| at 0).

**Worked example.** (a) f(x) = x²: [(x + h)² − x²]/h = (2xh + h²)/h = 2x + h → 2x. (b) f(x) = sin x: [sin(x + h) − sin x]/h = [2cos(x + h/2) sin(h/2)]/h = cos(x + h/2) × [sin(h/2)/(h/2)] → cos x. (c) f(x) = 1/x: [1/(x + h) − 1/x]/h = −1/[x(x + h)] → −1/x².

**Common errors.** Cancelling h before it is factorised out; forgetting to take h → 0 at the end; confusing f′(x) with f(x + h) − f(x).

### 12.3 Algebra of derivatives

**Definition.** Rules that give the derivative of sums, products and quotients of differentiable functions u and v.

**Key facts**
1. Constant multiple: (ku)′ = k u′. Sum/difference: (u ± v)′ = u′ ± v′.
2. **Product rule:** (uv)′ = u′v + uv′.
3. **Quotient rule:** (u/v)′ = (v u′ − u v′)/v², v ≠ 0.
4. (constant)′ = 0; (x)′ = 1.

**Worked example.** (a) y = x² sin x: u = x², v = sin x; y′ = 2x sin x + x² cos x. (b) y = (x + 1)/(x − 1): u′ = 1, v′ = 1; y′ = [(x − 1) − (x + 1)]/(x − 1)² = −2/(x − 1)². Check at x = 2: slope −2/1 = −2; y goes from 3 at x = 2 to 2.5 at x = 2.2 approximately dropping by about 0.1 per 0.05, slope ≈ −2 (consistent).

**Common errors.** Writing (uv)′ = u′v′; reversing the numerator order in the quotient rule; forgetting to square the denominator.

> **🧠 Mnemonic — Quotient rule**
> **"Low d-High minus High d-Low, square the bottom and away we go"**
> Low = denominator v, High = numerator u: (v·u′ − u·v′)/v²
> *Why it sticks:* the chant gives the order of terms and the square in the denominator.

### 12.4 Derivatives of polynomial and trigonometric functions

**Definition.** Standard derivative formulae derived from first principles.

**Key facts**
1. Power rule: d/dx (xⁿ) = n xⁿ⁻¹ (n any real number in later classes; here positive integer or rational as in the text).
2. d/dx (sin x) = cos x; d/dx (cos x) = −sin x; d/dx (tan x) = sec²x; d/dx (cot x) = −cosec²x; d/dx (sec x) = sec x tan x; d/dx (cosec x) = −cosec x cot x.
3. For a polynomial a₀ + a₁x + ... + aₙxⁿ the derivative is a₁ + 2a₂x + ... + n aₙxⁿ⁻¹.

**Worked example.** (a) y = 3x⁴ − 5x² + 7x − 2 ⇒ y′ = 12x³ − 10x + 7. (b) y = tan x derived with the quotient rule: (cos x · cos x − sin x · (−sin x))/cos²x = 1/cos²x = sec²x. (c) y = 2 sin x − 3 cos x ⇒ y′ = 2 cos x + 3 sin x. At x = π/2, y′ = 3.

**Common errors.** Differentiating xⁿ as n xⁿ (not lowering the power); forgetting the minus sign for cos, cot and cosec; sec² vs sec.

> **🧠 Mnemonic — Signs of trig derivatives**
> **"Co-functions are negative"**
> cos x → −sin x; cot x → −cosec²x; cosec x → −cosec x cot x
> sin, tan, sec → positive derivatives
> *Why it sticks:* every function starting with "co" (cos, cot, cosec) carries a minus in its derivative.

---

# UNIT V — STATISTICS AND PROBABILITY (12 marks)

### 12.5 Derivative as rate of change

**Definition.** If y = f(x), the derivative dy/dx is the **instantaneous rate of change** of y with respect to x; the average rate over [x, x + h] is [f(x + h) − f(x)]/h.

**Key facts**
1. Velocity v = ds/dt; acceleration a = dv/dt.
2. Slope of the tangent at a point = f′(a).
3. For a circle of radius r: dA/dr = 2πr; for a sphere dV/dr = 4πr².
4. f′(x) > 0 means y increases as x increases; f′(x) < 0 means it decreases.

**Worked example.** A particle moves with s = t³ − 6t² + 9t (metres). v = ds/dt = 3t² − 12t + 9 = 3(t − 1)(t − 3). At t = 2, v = 12 − 24 + 9 = −3 m/s (moving backwards); v = 0 at t = 1 and t = 3.

**Common errors.** Confusing average rate (a ratio over an interval) with instantaneous rate (a limit); forgetting units of dy/dx are units of y per unit of x.

> **🧠 Mnemonic — Rate-of-change chain**
> **"Position, Velocity, Acceleration: each derivative steps down once"**
> s → v = ds/dt → a = dv/dt.
> *Why it sticks:* PVA — each differentiation moves one rung along.

## Unit V — Statistics & Probability

**Chapter 13 — Statistics**

### 13.1 Measures of dispersion — range and mean deviation

**Definition.** **Dispersion** measures how scattered the data are around a central value. The **range** = largest − smallest observation. The **mean deviation** about a central value a is the mean of the absolute deviations |xᵢ − a|.

**Key facts**
1. Ungrouped data: M.D.(a) = Σ|xᵢ − a|/n.
2. Discrete frequency distribution: M.D.(a) = Σfᵢ|xᵢ − a|/N, N = Σfᵢ.
3. Continuous distribution: use class mid-points xᵢ.
4. a is either the mean x̄ or the median M; M.D. is least about the median.
5. Quartile deviation is another measure; relative measure = M.D./(mean or median).

**Rules.** Steps: (i) find the mean (or median); (ii) find |xᵢ − a|; (iii) sum, weighting by frequency; (iv) divide by n or N.

**Worked example.** Data 6, 7, 10, 12, 13, 4, 8, 12 (n = 8). Σx = 72, so x̄ = 9. Deviations: −3, −2, 1, 3, 4, −5, −1, 3; absolute: 3, 2, 1, 3, 4, 5, 1, 3 sum = 22. M.D. = 22/8 = 2.75. Range = 13 − 4 = 9.

**Common errors.** Summing deviations without taking absolute values (the sum is 0 about the mean); dividing by N − 1; using class limits instead of mid-points.

### 13.2 Variance

**Definition.** The **variance** σ² is the mean of the squared deviations from the mean.

**Key facts**
1. Ungrouped: **σ² = Σ(xᵢ − x̄)²/n = Σxᵢ²/n − x̄²**.
2. Discrete: σ² = Σfᵢ(xᵢ − x̄)²/N = Σfᵢxᵢ²/N − x̄².
3. Continuous: use mid-points; step-deviation: with yᵢ = (xᵢ − A)/h, σ² = h²[Σfᵢyᵢ²/N − (Σfᵢyᵢ/N)²].
4. Adding a constant to every observation does not change σ²; multiplying every observation by k multiplies σ² by k².
5. The units of variance are squares of the data units.

**Worked example.** Same data (n = 8, x̄ = 9): squares of deviations 9, 4, 1, 9, 16, 25, 1, 9 sum = 74. σ² = 74/8 = 9.25. Check by the shortcut: Σx² = 36 + 49 + 100 + 144 + 169 + 16 + 64 + 144 = 722; 722/8 − 81 = 90.25 − 81 = 9.25.

**Common errors.** Forgetting to subtract the square of the mean; squaring the mean of deviations; reporting variance as if it were in data units.

> **🧠 Mnemonic — Variance shortcut**
> **"Mean of the squares minus the square of the mean"**
> σ² = Σx²/n − (x̄)²
> *Why it sticks:* the phrase names the two operations in their order.

### 13.3 Standard deviation

**Definition.** The **standard deviation** is the positive square root of the variance, **σ = √variance**, expressed in the same units as the data.

**Key facts**
1. For discrete data: σ = (1/N)√(NΣfᵢxᵢ² − (Σfᵢxᵢ)²).
2. **Coefficient of variation** C.V. = (σ/x̄) × 100%. The series with the smaller C.V. is more consistent (less variable).
3. Rule of thumb: for a normal-looking series most data lie within x̄ ± 2σ (qualitative remark only, not examined).

**Worked example.** (a) Data above: σ = √9.25 ≈ 3.04, C.V. = 3.04/9 × 100 ≈ 33.8%. (b) Grouped data: classes 0–10, 10–20, 20–30 with f = 2, 5, 3; mid-points 5, 15, 25; N = 10. x̄ = (10 + 75 + 75)/10 = 16. σ² = (2 × 121 + 5 × 1 + 3 × 81)/10 = (242 + 5 + 243)/10 = 49, so σ = 7. (c) Consistency: Series A has x̄ = 50, σ = 5 (C.V. 10%); series B has x̄ = 20, σ = 3 (C.V. 15%). A is more consistent.

**Common errors.** Comparing σ values directly when the means differ (use C.V.); not taking the square root; using class limits as x.

---

**Chapter 14 — Probability**

### 14.1 Random experiments

**Definition.** A **random experiment** is an experiment whose outcome cannot be predicted with certainty but whose possible outcomes are known and which can be repeated under identical conditions. Each result is an **outcome**; the set of all outcomes is the **sample space** S; any subset of S is an **event**.

**Key facts**
1. Sample spaces: one coin {H, T}; two coins {HH, HT, TH, TT} (4 outcomes); n coins 2ⁿ; one die {1, ..., 6}; two dice 36; n dice 6ⁿ.
2. Types of events: **simple** (one outcome), **compound** (more than one), **sure** (the whole S), **impossible** (φ), **mutually exclusive** (A ∩ B = φ), **exhaustive** (A ∪ B ∪ ... = S), **complementary** (A′ = S − A).
3. Playing cards: 52 cards = 4 suits (spades, hearts, diamonds, clubs) × 13; 26 red, 26 black; 12 face cards (J, Q, K), 4 aces.
4. Equally likely outcomes: P(E) = n(E)/n(S).

**Worked example.** Two dice are thrown. S has 6 × 6 = 36 outcomes. E = "sum is 8": (2,6), (3,5), (4,4), (5,3), (6,2) ⇒ 5 outcomes, P(E) = 5/36. Two coins: E = "at least one head" = {HH, HT, TH}, P = 3/4.

**Common errors.** Treating HT and TH as the same outcome; counting a sample space of two dice as 21 or 12; calling mutually exclusive events "independent" (they are different ideas).

> **🧠 Mnemonic — Sample space sizes and cards**
> **"Coins double (2ⁿ), dice sixfold (6ⁿ); cards are 4 × 13 = 52"**
> Each extra coin doubles the outcomes; each extra die multiplies them by 6
> Cards: four suits of thirteen; face cards J-Q-K in each suit = 12
> *Why it sticks:* growth rate is the number of faces on the object.

### 14.2 Axiomatic probability

**Definition.** **Probability** is a function P that assigns to each event E of a sample space S a real number P(E) satisfying the **axioms** (Kolmogorov): (1) 0 ≤ P(E) ≤ 1; (2) P(S) = 1; (3) if E and F are mutually exclusive, P(E ∪ F) = P(E) + P(F).

**Key facts**
1. If S = {ω₁, ..., ωₙ}, the probabilities pᵢ = P(ωᵢ) satisfy pᵢ ≥ 0 and Σpᵢ = 1; P(E) = sum of probabilities of outcomes in E.
2. For equally likely outcomes pᵢ = 1/n and P(E) = n(E)/n(S).
3. P(φ) = 0; P(A′) = 1 − P(A).
4. Odds in favour of E = P(E)/P(E′).

**Worked example.** A die is loaded so that P(1) = 0.1, P(2) = 0.2, P(3) = 0.2, P(4) = 0.2, P(5) = 0.1 and P(6) = x. Axiom (2) gives x = 1 − 0.8 = 0.2. P(even) = 0.2 + 0.2 + 0.2 = 0.6; P(odd) = 1 − 0.6 = 0.4 = 0.1 + 0.2 + 0.1. Odds in favour of even = 0.6/0.4 = 3 : 2.

**Common errors.** Probabilities that exceed 1 or sum to more than 1; adding probabilities for events that are not mutually exclusive.

### 14.3 Algebra of events

**Definition.** Using set language on events: A ∪ B = "A or B (or both) occurs"; A ∩ B = "both occur"; A′ = "A does not occur"; A − B = A ∩ B′ = "A occurs but not B"; "neither" = A′ ∩ B′.

**Key facts**
1. **Addition theorem:** P(A ∪ B) = P(A) + P(B) − P(A ∩ B).
2. If A, B are mutually exclusive: P(A ∪ B) = P(A) + P(B).
3. P(A′ ∩ B′) = P((A ∪ B)′) = 1 − P(A ∪ B) (De Morgan).
4. P(A − B) = P(A) − P(A ∩ B).
5. Three events: P(A ∪ B ∪ C) = ΣP(A) − ΣP(A ∩ B) + P(A ∩ B ∩ C).

**Worked example.** A card is drawn from a pack of 52. A = king, B = heart. P(A) = 4/52, P(B) = 13/52, P(A ∩ B) = 1/52 (king of hearts). P(A ∪ B) = (4 + 13 − 1)/52 = 16/52 = 4/13. P(neither) = 1 − 4/13 = 9/13. Another: if P(A) = 0.5, P(B) = 0.4 and P(A ∪ B) = 0.7, then P(A ∩ B) = 0.5 + 0.4 − 0.7 = 0.2 and P(A − B) = 0.5 − 0.2 = 0.3.

**Common errors.** Forgetting to subtract the overlap; using P(A ∩ B) = P(A)P(B) (independence is not part of this course); mixing "A or B" with "A xor B".

> **🧠 Mnemonic — Addition theorem**
> **"Add both, then take off the overlap you counted twice"**
> P(A ∪ B) = P(A) + P(B) − P(A ∩ B)
> *Why it sticks:* two overlapping circles: the lens-shaped overlap is covered twice, so remove it once.


---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Number-set nesting N ⊂ W ⊂ Z ⊂ Q ⊂ R | "Naughty Wolves Zip Quietly Round" | N — Natural ; W — Whole ; Z — Integers (German *Zahlen*) ; Q — Rational (*Quotient*) ; R — Real |
| 2 | De Morgan's laws | "Break the line, change the sign" | Break the line — distribute the complement bar over each set ; Change the sign — ∪ becomes ∩, ∩ becomes ∪ |
| 3 | The six special graphs in textbook order | "I Can Predict Real Math Scores, Greatly" | I — Identity ; C — Constant ; P — Polynomial ; R — Rational ; M — Modulus ; S — Signum; G — Greatest integer |
| 4 | Signs in the four quadrants | ASTC — "All Students Take Coffee" | A — All positive (Q1) ; S — Sin (and cosec) positive (Q2) ; T — Tan (and cot) positive (Q3) ; C — Cos (and sec) positive (Q4) |
| 5 | Standard angle values of sin | "0, 1, 2, 3, 4 under the root, then divide by 2" | sin 0°, 30°, 45°, 60°, 90° = √0/2, √1/2, √2/2, √3/2, √4/2 (= 0, 1/2, 1/√2, √3/2, 1) ; cos is the same list read backwards. |
| 6 | Compound-angle formulae | "Sine: sin-cos, cos-sin, sign stays. Cosine: cos-cos, sin-sin, sign switches." | sin(A ± B) = sin A cos B ± cos A sin B ; cos(A ± B) = cos A cos B ∓ sin A sin B |
| 7 | General solutions | "Sine alternates, cosine plus-minus, tan just plus" | sin: nπ + (−1)ⁿ α — the sign alternates with n ; cos: 2nπ ± α — two-sided, full turns ; tan: nπ + α — repeats every half turn |
| 8 | Powers of i cycle | "i, minus one, minus i, one — then round again" | i¹ = i; i² = −1; i³ = −i; i⁴ = 1; cycle length 4 |
| 9 | Inequality sign reversal | "Multiply by minus, flip the sign, or your answer won't be fine." | × or ÷ by a negative number reverses < to > and ≤ to ≥ |
| 10 | Multiply or add? | "AND is a chain (×), OR is a fork (+)" | Steps one after another (this AND that) multiply ; Alternatives (this OR that) add |
| 11 | Permutation vs combination | "Permutation = Position, Combination = Committee" | P — Position matters (order counts: ranks, passwords, arrangements) ; C — Committee: no order (teams, hands of cards, selections) |
| 12 | Pascal's triangle | "Each number is the sum of the two above it" | Row n of the triangle = ⁿC₀, ⁿC₁, ..., ⁿCₙ; edges are always 1 |
| 13 | Which term is which | "Tr-plus-one, r starts at zero" | T₁ is the term with r = 0, so the rth term is Tᵣ = ⁿCᵣ₋₁ aⁿ⁻ʳ⁺¹ bʳ⁻¹ |
| 14 | AM ≥ GM ≥ HM | A ≥ G ≥ H — "Alphabetical order, biggest first" | A — Arithmetic mean (largest) ; G — Geometric mean ; H — Harmonic mean (smallest) |
| 15 | AP versus GP | "AP adds d, GP times r" | AP: aₙ = a + (n − 1)d (repeated addition, linear growth) ; GP: aₙ = a rⁿ⁻¹ (repeated multiplication, exponential growth) |
| 16 | Five forms of a line | "Priya Takes Some Idli Now" | P — Point-slope ; T — Two-point ; S — Slope-intercept ; I — Intercept form ; N — Normal form |
| 17 | Eccentricity and the c-relation | "Ellipse under one, Parabola exactly one, Hyperbola over one" | E: e < 1 and c² = a² − b² (Ellipse takes away) ; P: e = 1 ; H: e > 1 and c² = a² + b² (Hyperbola helps, adds) |
| 18 | Parabola y² = 4ax data | "4a is the Latus, a is the Lead" | 4a — length of the latus rectum ; a — distance from the vertex to both focus and directrix |
| 19 | Octant count | "2 × 2 × 2 = 8" | Each of x, y, z is either + or −, giving 2 choices each; 2³ = 8 octants |
| 20 | Standard limits | "Sine over x is one; one-minus-cos over x-squared is a half" | lim sin x/x = 1; lim tan x/x = 1; lim (1 − cos x)/x² = 1/2; (xⁿ − aⁿ)/(x − a) → n aⁿ⁻¹ |
| 21 | Quotient rule | "Low d-High minus High d-Low, square the bottom and away we go" | Low = denominator v, High = numerator u: (v·u′ − u·v′)/v² |
| 22 | Signs of trig derivatives | "Co-functions are negative" | cos x → −sin x; cot x → −cosec²x; cosec x → −cosec x cot x ; sin, tan, sec → positive derivatives |
| 23 | Variance shortcut | "Mean of the squares minus the square of the mean" | σ² = Σx²/n − (x̄)² |
| 24 | Sample space sizes and cards | "Coins double (2ⁿ), dice sixfold (6ⁿ); cards are 4 × 13 = 52" | Each extra coin doubles the outcomes; each extra die multiplies them by 6 ; Cards: four suits of thirteen; face cards J-Q-K in each suit = 12 |
| 25 | Addition theorem | "Add both, then take off the overlap you counted twice" | P(A ∪ B) = P(A) + P(B) − P(A ∩ B) |
| 26 | Counting subsets | "Each element: IN or OUT" | n elements, 2 choices each, 2ⁿ subsets |
| 27 | Types of functions | "One-one = no sharing; Onto = no waste" | One-one: no two inputs share an output ; Onto: every co-domain element is used |
| 28 | Shape of sin over [0, 2π] | "Zero, Up, Zero, Down, Zero" | 0, +1 at π/2, 0 at π, −1 at 3π/2, 0 at 2π |
| 29 | Rate-of-change chain | "Position, Velocity, Acceleration" | s → v = ds/dt → a = dv/dt |


---

## Sources
- *Mathematics Part I and Part II — Textbook for Class XI*, NCERT (chapters 1-14 as mapped above).
- Parent syllabus file: `../AS_Class-11_Science-PCM.md` §3.3 Mathematics; AHSEC Mathematics 1st-year syllabus (https://ahsec.assam.gov.in/wp-content/uploads/2023/05/Mathematics-First-Year_syllabus.pdf, not machine-verified); Content adapted from the CBSE-based NCERT notes and aligned to the AHSEC syllabus table.
- Section formula in 3-D, middle-term rules and the extra identities included here follow the NCERT text; confirm against the annual curriculum if a topic is declared deleted.
