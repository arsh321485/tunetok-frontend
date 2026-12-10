---
notes_for: school|JH|Class-11|Science-PCM
board: JAC
level: Class 11 (Senior Secondary)
subject: Mathematics
textbook: Mathematics, Class XI (NCERT); JCERT Hindi edition
session: 2026-27
mnemonic_count: 24
last_written: 2026-10-11
---

# JAC Class 11 Science (PCM) — Mathematics: Complete Study Notes

*Based on the syllabus in `../JH_Class-11_Science-PCM.md` (section 3.3) · Textbook: NCERT **Mathematics, Class XI***

## How to use these notes

Every unit and every comma/semicolon-separated sub-topic of the syllabus table has its own heading, in syllabus order. Each section gives definition, key facts, rules (plain-text formulas), a worked example, common errors and, where there is a list or sequence, a mnemonic marked 🧠. All mnemonics are collected in the master list at the end. The JAC Class 11 paper is objective (one-mark MCQ), so speed with formulas matters.

> ⚠️ Unverified — whether Jharkhand retains "Mathematical Reasoning" and the full "Sequences and Series"/"Statistics" content that NCERT rationalised. Verify against the JAC session syllabus.

---

## Unit I — Sets & Functions

### 1.1 Sets and representations

**Definition.** A **set** is a well-defined collection of distinct objects (elements). Written with capital letters; elements listed in { }.

**Key facts**
1. Roster (tabular) form: V = {a, e, i, o, u}. Set-builder form: V = {x : x is a vowel}.
2. x ∈ A: x belongs to A; x ∉ A: does not.
3. Standard sets: N (natural), W (whole), Z (integers), Q (rationals), R (reals).
4. Empty set ∅ has no element; finite set has countable elements; singleton has one element. Equal sets have exactly the same elements.

**Rules.** n(A) = number of elements. Order and repetition do not matter in a set.

**Worked example.** Write A = {x : x is an integer, −2 < x ≤ 3} in roster form. Integers greater than −2 and at most 3: −1, 0, 1, 2, 3. So A = {−1, 0, 1, 2, 3}, n(A) = 5.

**Common errors.** Writing {∅} as if it were empty (it has 1 element). Repeating elements and counting them twice.

> **🧠 Mnemonic — Number sets in nesting order**
> **"NWZQR" — "Naughty Wolves Zip Quietly Round"**
> N — Natural
> W — Whole
> Z — Integers (from German Zahlen)
> Q — Rational (Quotient)
> R — Real
> *Why it sticks:* each set sits inside the next: N ⊂ W ⊂ Z ⊂ Q ⊂ R.

### 1.2 Subsets

**Definition.** A is a **subset** of B (A ⊆ B) if every element of A is in B. If also A ≠ B, A is a **proper subset**.

**Key facts**
1. ∅ ⊆ A and A ⊆ A for every set A.
2. If A ⊆ B and B ⊆ A then A = B.
3. Intervals: (a, b) open, [a, b] closed, [a, b) and (a, b] semi-open.

**Rules.** A set with n elements has 2^n subsets and 2^n − 1 proper subsets.

**Worked example.** A = {1, 2, 3}: subsets are ∅, {1}, {2}, {3}, {1,2}, {1,3}, {2,3}, {1,2,3} = 8 = 2^3. Proper subsets = 7.

**Common errors.** Mixing ∈ (element) with ⊆ (subset): 1 ∈ A but {1} ⊆ A. Forgetting ∅ and A itself when counting subsets.

### 1.3 Power set

**Definition.** The **power set** P(A) is the set of all subsets of A.

**Key facts**
1. n(P(A)) = 2^n if n(A) = n.
2. ∅ and A are always members of P(A).

**Rules.** n(P(A)) = 2^n(A).

**Worked example.** A = {a, b}: P(A) = {∅, {a}, {b}, {a, b}}, so n(P(A)) = 2^2 = 4.

**Common errors.** Listing elements instead of subsets; leaving out ∅.

### 1.4 Venn diagrams

**Definition.** A **Venn diagram** shows sets as regions (usually circles) inside a rectangle representing the universal set U.

**Key facts**
1. Overlap of circles = intersection; both circles together = union.
2. Disjoint sets are drawn as non-overlapping circles.
3. The part of U outside A is A′.

**Rules.** For two sets, partition U into: only A, only B, A∩B, and neither.

**Worked example.** In a class of 40, 25 like tea (T), 20 like coffee (C), 10 like both. Only tea = 25 − 10 = 15; only coffee = 20 − 10 = 10; both = 10; neither = 40 − (15 + 10 + 10) = 5.

**Common errors.** Placing the full count (25) in the T-only region, forgetting the overlap is already inside it.

### 1.5 Union, intersection and complement

**Definition.** A ∪ B = {x : x ∈ A or x ∈ B}. A ∩ B = {x : x ∈ A and x ∈ B}. A′ = {x ∈ U : x ∉ A}. Difference A − B = {x : x ∈ A, x ∉ B}.

**Key facts**
1. Commutative, associative and distributive laws hold: A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C).
2. De Morgan: (A ∪ B)′ = A′ ∩ B′ and (A ∩ B)′ = A′ ∪ B′.
3. (A′)′ = A; A ∪ A′ = U; A ∩ A′ = ∅.

**Rules.** n(A ∪ B) = n(A) + n(B) − n(A ∩ B).

**Worked example.** A = {1,2,3,4}, B = {3,4,5}. A ∪ B = {1,2,3,4,5}; A ∩ B = {3,4}; A − B = {1,2}. Check: 4 + 3 − 2 = 5 = n(A ∪ B).

**Common errors.** Counting A ∩ B twice in the union. In De Morgan, forgetting to flip ∪ to ∩.

> **🧠 Mnemonic — De Morgan's laws**
> **"Break the bar, change the sign"**
> Break — split the complement over the bracket
> the bar — each set gets its own complement bar
> change the sign — ∪ becomes ∩ and ∩ becomes ∪
> *Why it sticks:* the bar breaks and the sign flips, like snapping a chocolate bar.

### 1.6 Ordered pairs

**Definition.** An **ordered pair** (a, b) is two elements written in a fixed order; (a, b) = (c, d) iff a = c and b = d.

**Key facts**
1. (a, b) ≠ (b, a) unless a = b.
2. The first component is the x-value (abscissa), the second the y-value (ordinate).

**Worked example.** If (x + 1, 3) = (4, y − 2), then x + 1 = 4 so x = 3, and y − 2 = 3 so y = 5.

**Common errors.** Treating (a, b) as unordered like {a, b}.

### 1.7 Cartesian product

**Definition.** The **Cartesian product** A × B = {(a, b) : a ∈ A, b ∈ B}.

**Key facts**
1. A × B ≠ B × A in general.
2. If A or B is empty, A × B = ∅.
3. n(A × B) = n(A) × n(B).

**Rules.** A × (B ∪ C) = (A × B) ∪ (A × C); A × (B ∩ C) = (A × B) ∩ (A × C).

**Worked example.** A = {1, 2}, B = {x, y, z}. A × B has 2 × 3 = 6 pairs: (1,x),(1,y),(1,z),(2,x),(2,y),(2,z).

**Common errors.** Writing only n(A) + n(B) for the count.

### 1.8 Relations

**Definition.** A **relation** R from A to B is any subset of A × B. Elements a R b mean (a, b) ∈ R.

**Key facts**
1. If n(A) = p and n(B) = q, the number of relations from A to B is 2^(pq).
2. Domain = set of first components; range = set of second components; codomain = B.
3. Relation can be shown as roster, set-builder, arrow diagram.

**Rules.** Domain(R) = {a : (a, b) ∈ R}; Range(R) = {b : (a, b) ∈ R}.

**Worked example.** A = {1,2,3}, R = {(a, b) : b = a + 1, b ∈ A}. Only (1,2), (2,3) qualify. R = {(1,2),(2,3)}.

**Common errors.** Confusing range with codomain; assuming a relation must use every element of A.

### 1.9 Domain and range

**Definition.** For a function or relation, **domain** is the set of allowed inputs and **range** the set of actual outputs.

**Key facts**
1. For rational functions, exclude values making the denominator 0.
2. For square roots, the expression under the root must be ≥ 0.
3. Range ⊆ codomain.

**Rules.** f(x) = √(g(x)) needs g(x) ≥ 0; f(x) = 1/g(x) needs g(x) ≠ 0.

**Worked example.** f(x) = √(x − 2)/(x − 5). Need x − 2 ≥ 0 so x ≥ 2, and x ≠ 5. Domain = [2, ∞) − {5}.

**Common errors.** Forgetting the denominator restriction when a root is also present; stating codomain as range.

### 1.10 Types of functions

**Definition.** A **function** f: A → B assigns to every element of A exactly one element of B.

**Key facts**
1. Constant f(x) = c; identity f(x) = x; modulus f(x) = |x|; signum; greatest integer [x].
2. Polynomial and rational functions are also common; |x| has domain R, range [0, ∞).
3. One-one (injective), onto (surjective), both = bijective (as taught informally in Class 11).
4. Vertical line test: each vertical line cuts the graph at most once.

**Rules.** [x] = greatest integer ≤ x, so [−1.5] = −2. |x| = x if x ≥ 0, −x if x < 0.

**Worked example.** f(x) = |x − 3|. f(5) = |2| = 2; f(0) = |−3| = 3; range = [0, ∞).

**Common errors.** Reading [−1.5] as −1. Saying a vertical line in a relation graph is a function.

> **🧠 Mnemonic — Rounding for the greatest integer function**
> **"[x] goes DOWN to the floor"**
> [x] — greatest integer ≤ x
> DOWN — always round toward negative infinity
> floor — also called the floor function
> *Why it sticks:* negative numbers fall further down, not toward zero.

### 1.11 Algebra of real functions

**Definition.** For real functions f, g with common domain, new functions are formed by pointwise operations.

**Key facts**
1. (f ± g)(x) = f(x) ± g(x); (fg)(x) = f(x)g(x); (cf)(x) = c f(x).
2. (f/g)(x) = f(x)/g(x) with g(x) ≠ 0.
3. Domain of the result = D(f) ∩ D(g) (excluding zeros of g for the quotient).

**Rules.** As above.

**Worked example.** f(x) = x², g(x) = x + 1. (f + g)(2) = 4 + 3 = 7; (fg)(2) = 4 × 3 = 12; (f/g)(2) = 4/3.

**Common errors.** Ignoring the g(x) ≠ 0 restriction; adding domains instead of intersecting.

### 1.12 Positive and negative angles

**Definition.** An **angle** is the amount of rotation of a ray from initial to terminal side. Anticlockwise rotation is **positive**; clockwise is **negative**.

**Key facts**
1. Quadrants I–IV span 0–90°, 90–180°, 180–270°, 270–360°.
2. Coterminal angles differ by multiples of 360°.
3. 1° = 60′ (minutes), 1′ = 60″ (seconds).

**Rules.** Coterminal with θ: θ + 360°n.

**Worked example.** −60° lies in quadrant IV and is coterminal with −60° + 360° = 300°.

**Common errors.** Treating clockwise as positive; mixing minutes of angle with minutes of time.

### 1.13 Radian measure

**Definition.** One **radian** is the angle subtended at the centre of a circle by an arc equal in length to the radius.

**Key facts**
1. π radians = 180°; 1 rad ≈ 57°16′.
2. Angle in radians θ = l / r, where l is arc length and r radius.

**Rules**
- Radian = (π/180) × degree; Degree = (180/π) × radian.
- Arc length l = rθ (θ in radians).

**Worked example.** Convert 75° to radians: 75 × π/180 = 5π/12. Arc of a circle with r = 6 cm for θ = π/3: l = 6 × π/3 = 2π cm.

**Common errors.** Using l = rθ with θ in degrees. Writing π = 90° instead of 180°.

### 1.14 Trigonometric functions and identities

**Definition.** For a point (x, y) on a unit circle at angle θ: cos θ = x, sin θ = y, tan θ = y/x (x ≠ 0). cosec, sec, cot are reciprocals.

**Key facts**
1. sin²θ + cos²θ = 1; 1 + tan²θ = sec²θ; 1 + cot²θ = cosec²θ.
2. Range of sin, cos is [−1, 1]; period 2π. tan has period π.
3. Values: sin 0°,30°,45°,60°,90° = 0, 1/2, 1/√2, √3/2, 1.
4. Signs by quadrant: ASTC rule. sin(−θ) = −sin θ; cos(−θ) = cos θ.
5. sin(π/2 − θ) = cos θ; sin(π − θ) = sin θ; cos(π − θ) = −cos θ.

**Rules.** tan θ = sin θ / cos θ; sec θ = 1/cos θ; cosec θ = 1/sin θ; cot θ = 1/tan θ.

**Worked example.** If sin θ = 3/5 and θ in quadrant II: cos² = 1 − 9/25 = 16/25, cos θ = −4/5 (negative in II); tan θ = (3/5)/(−4/5) = −3/4.

**Common errors.** Forgetting the sign from the quadrant; writing sin²θ + cos²θ = 0.

> **🧠 Mnemonic — Signs of ratios in quadrants (ASTC)**
> **"All Students Take Coffee"**
> A — All positive (I)
> S — Sin (and cosec) positive (II)
> T — Tan (and cot) positive (III)
> C — Cos (and sec) positive (IV)
> *Why it sticks:* read anticlockwise starting from quadrant I.

> **🧠 Mnemonic — Basic ratios**
> **SOH-CAH-TOA**
> SOH — Sin = Opposite / Hypotenuse
> CAH — Cos = Adjacent / Hypotenuse
> TOA — Tan = Opposite / Adjacent
> *Why it sticks:* the standard chant for right triangles.

### 1.15 Sum and difference formulae

**Definition.** Formulae for trig ratios of x ± y in terms of ratios of x and y.

**Key facts**
1. sin(x + y) = sin x cos y + cos x sin y; sin(x − y) = sin x cos y − cos x sin y.
2. cos(x + y) = cos x cos y − sin x sin y; cos(x − y) = cos x cos y + sin x sin y.
3. tan(x ± y) = (tan x ± tan y)/(1 ∓ tan x tan y).
4. Double angle: sin 2x = 2 sin x cos x; cos 2x = cos²x − sin²x = 2cos²x − 1 = 1 − 2sin²x; tan 2x = 2tan x/(1 − tan²x).
5. Product to sum: 2 sin x cos y = sin(x+y) + sin(x−y); cos x + cos y = 2 cos((x+y)/2) cos((x−y)/2).

**Worked example.** sin 75° = sin(45° + 30°) = (1/√2)(√3/2) + (1/√2)(1/2) = (√3 + 1)/(2√2).

**Common errors.** Sign swap in cos(x ± y) (the sign in the middle is opposite to the one in the argument). Treating sin(x+y) as sin x + sin y.

> **🧠 Mnemonic — sin and cos addition formulae**
> **"Sin: sin-cos, cos-sin, same sign. Cos: cos-cos, sin-sin, opposite sign"**
> sin(x±y) — sin x cos y ± cos x sin y (same sign as in the bracket)
> cos(x±y) — cos x cos y ∓ sin x sin y (opposite sign to the bracket)
> *Why it sticks:* sin keeps its sign, cos flips it.

### 1.16 General solution of trigonometric equations

**Definition.** The **general solution** gives all angles satisfying the equation, using an integer n.

**Key facts**
1. sin θ = 0 ⇒ θ = nπ; cos θ = 0 ⇒ θ = (2n+1)π/2; tan θ = 0 ⇒ θ = nπ.
2. sin θ = sin α ⇒ θ = nπ + (−1)^n α.
3. cos θ = cos α ⇒ θ = 2nπ ± α.
4. tan θ = tan α ⇒ θ = nπ + α.
5. sin²θ = sin²α, cos²θ = cos²α, tan²θ = tan²α all give θ = nπ ± α.

**Worked example.** Solve sin x = √3/2. √3/2 = sin(π/3), so x = nπ + (−1)^n π/3, n ∈ Z. Check n=0: π/3; n=1: π − π/3 = 2π/3; both have sin = √3/2.

**Common errors.** Giving only the principal value; using 2nπ ± α for sine; omitting "n ∈ Z".

---

## Unit II — Algebra

### 2.1 Modulus and conjugate

**Definition.** A **complex number** is z = a + ib with a, b real and i² = −1. a = Re(z), b = Im(z). **Conjugate** z̄ = a − ib. **Modulus** |z| = √(a² + b²).

**Key facts**
1. Powers of i: i = i, i² = −1, i³ = −i, i⁴ = 1; the cycle repeats every 4.
2. z · z̄ = |z|²; z + z̄ = 2a; z − z̄ = 2ib.
3. Reciprocal: 1/z = z̄/|z|².
4. |z1 z2| = |z1||z2|; z is real iff z = z̄.

**Rules.** (a+ib)(c+id) = (ac − bd) + i(ad + bc). Division: multiply top and bottom by the conjugate of the denominator.

**Worked example.** (3 + 4i)/(1 − 2i) = (3+4i)(1+2i)/(1+4) = (3 + 6i + 4i + 8i²)/5 = (3 − 8 + 10i)/5 = −1 + 2i. |3 + 4i| = √(9+16) = 5.

**Common errors.** Taking i² = 1. Forgetting that the conjugate changes only the sign of the imaginary part.

> **🧠 Mnemonic — Powers of i**
> **"i, −1, −i, 1"**
> i^1 = i
> i^2 = −1
> i^3 = −i
> i^4 = 1 (then repeat; use remainder of n ÷ 4)
> *Why it sticks:* a 4-step cycle like the four compass turns.

### 2.2 Argand plane

**Definition.** The **Argand (complex) plane** represents z = a + ib as the point (a, b); x-axis is the real axis and y-axis the imaginary axis.

**Key facts**
1. |z| is the distance of the point from the origin.
2. Polar form: z = r(cos θ + i sin θ), r = |z|, θ = argument.
3. z̄ is the mirror image of z in the real axis.

**Rules.** tan θ = b/a; choose θ in the quadrant of (a, b).

**Worked example.** z = 1 + i. r = √2; tan θ = 1 and the point is in quadrant I, so θ = π/4. z = √2(cos π/4 + i sin π/4).

**Common errors.** Taking θ = tan⁻¹(b/a) without checking the quadrant (e.g., −1 + i has θ = 3π/4, not −π/4).

### 2.3 Roots of a quadratic with negative discriminant

**Definition.** For ax² + bx + c = 0 (a ≠ 0), the **discriminant** D = b² − 4ac. If D < 0 the roots are non-real complex conjugates.

**Key facts**
1. Roots x = (−b ± √D) / 2a.
2. D > 0: two real distinct; D = 0: equal real; D < 0: complex conjugate pair.
3. Sum of roots = −b/a; product = c/a.

**Worked example.** x² + x + 1 = 0: D = 1 − 4 = −3. √D = i√3. x = (−1 ± i√3)/2.

**Common errors.** Writing √(−3) = −√3; dropping the ± .

> **🧠 Mnemonic — Nature of roots**
> **"D positive: Distinct; D zero: Double; D negative: Disappear (from the real line)"**
> D > 0 — two distinct real roots
> D = 0 — one repeated real root
> D < 0 — roots complex (not on the real line)
> *Why it sticks:* three D-words for three cases.

### 2.4 Algebraic solution and graphical representation of linear inequalities in one and two variables

**Definition.** A **linear inequality** compares linear expressions using <, >, ≤, ≥.

**Key facts**
1. Adding/subtracting the same number keeps the sign.
2. Multiplying or dividing by a **negative** number reverses the inequality.
3. One variable: solution is an interval on the number line (open circle for <, >; filled for ≤, ≥).
4. Two variables: graph the boundary line, test the origin, shade the half-plane. Dashed line for strict, solid for ≤, ≥.
5. System: shade the common (feasible) region.

**Worked example.** Solve −3x + 5 ≤ 14: −3x ≤ 9; divide by −3 and flip: x ≥ −3. Solution [−3, ∞). Graph 2x + y ≥ 4: line 2x + y = 4 (solid); at (0,0): 0 ≥ 4 false, so shade the side away from the origin.

**Common errors.** Not flipping the sign when dividing by a negative; shading toward the origin without testing.

### 2.5 Fundamental principle of counting

**Definition.** **Multiplication principle:** if one task can be done in m ways and a second in n ways, the two together in sequence can be done in m × n ways. **Addition principle:** if either (but not both) can be done, m + n ways.

**Key facts**
1. Extends to any number of tasks.
2. "And" (both, in sequence) multiplies; "or" (either) adds.
3. n! = n(n−1)...2·1, with 0! = 1.

**Worked example.** Number of 3-digit numbers with digits 1–5 repeated allowed: 5 × 5 × 5 = 125. Without repetition: 5 × 4 × 3 = 60.

**Common errors.** Adding where steps are in sequence; allowing zero as first digit in a number-forming problem.

### 2.6 nPr

**Definition.** A **permutation** is an arrangement in which order matters. nPr = number of arrangements of r objects chosen from n distinct objects.

**Key facts**
1. nPr = n! / (n − r)!; nPn = n!; nP0 = 1.
2. Arrangements of n objects with p alike of one kind, q of another: n!/(p! q!).
3. Circular arrangements of n distinct objects (textbook level): (n−1)!.

**Worked example.** Arrangements of the letters of MATH: 4! = 24. For 5P2 = 5!/3! = 5 × 4 = 20. Letters of "BANANA": 6!/(3! 2!) = 720/12 = 60.

**Common errors.** Not dividing for repeated letters; using nPr when order does not matter.

### 2.7 nCr and applications

**Definition.** A **combination** is a selection in which order does not matter. nCr = number of ways to choose r from n distinct objects.

**Key facts**
1. nCr = n! / (r!(n − r)!) = nPr / r!.
2. nCr = nC(n−r); nC0 = nCn = 1.
3. nCr + nC(r−1) = (n+1)Cr.
4. Number of diagonals of an n-sided polygon = nC2 − n.

**Worked example.** Choose a committee of 3 from 6: 6C3 = 6!/(3!3!) = (6×5×4)/(3×2×1) = 20. Diagonals of a hexagon: 6C2 − 6 = 15 − 6 = 9.

**Common errors.** Using permutation for a committee; forgetting nCr = nC(n−r) to simplify.

> **🧠 Mnemonic — Permutation vs combination**
> **"Permutation = Position; Combination = Committee"**
> P — Position matters (order counts)
> C — Committee (order does not count)
> *Why it sticks:* a queue has positions; a committee is just a group.

### 2.8 Binomial theorem for a positive integral index

**Definition.** For positive integer n: (a + b)^n = nC0 a^n + nC1 a^(n−1) b + ... + nCn b^n.

**Key facts**
1. There are n + 1 terms.
2. Powers of a fall from n to 0; powers of b rise from 0 to n; each term has total degree n.
3. Coefficients are in Pascal's triangle; they are symmetric.
4. Sum of all binomial coefficients = 2^n.
5. (a − b)^n has alternating signs.

**Worked example.** (x + 2)^4 = x⁴ + 4C1 x³(2) + 4C2 x²(4) + 4C3 x(8) + 16 = x⁴ + 8x³ + 24x² + 32x + 16. (Coefficients 1, 4, 6, 4, 1.)

**Common errors.** Forgetting to raise the numeric part (2) to the power; sign errors in (a − b)^n.

> **🧠 Mnemonic — Pascal's triangle rows**
> **Each number is the sum of the two above it**
> Row 0 — 1
> Row 1 — 1 1
> Row 2 — 1 2 1
> Row 3 — 1 3 3 1
> *Why it sticks:* it is a pyramid where every brick rests on two.

### 2.9 General and middle terms

**Definition.** The **general term** of (a + b)^n is T(r+1) = nCr a^(n−r) b^r.

**Key facts**
1. If n is even there is one middle term: T(n/2 + 1).
2. If n is odd there are two middle terms: T((n+1)/2) and T((n+3)/2).
3. The term index is always r + 1, not r.

**Worked example.** Fifth term of (x + 1/x)^8: T5 = 8C4 x⁴ (1/x)⁴ = 70 · x⁴ · x⁻⁴ = 70. Middle term for n = 8 is T5, so the same term, 70.

**Common errors.** Using T(r) instead of T(r+1); mixing up which part carries power r.

### 2.10 AP

**Definition.** An **arithmetic progression** has a constant common difference d between consecutive terms: a, a+d, a+2d, ...

**Key facts**
1. nth term an = a + (n − 1)d.
2. Sum Sn = (n/2)[2a + (n − 1)d] = (n/2)(a + l), where l is the last term.
3. If a, b, c are in AP then 2b = a + c.

**Worked example.** AP 3, 7, 11, ... Find 10th term and S10. a = 3, d = 4. a10 = 3 + 9 × 4 = 39. S10 = (10/2)(3 + 39) = 5 × 42 = 210.

**Common errors.** Using n instead of n − 1; mixing up a (first term) with a_n.

### 2.11 GP

**Definition.** A **geometric progression** has a constant common ratio r: a, ar, ar², ...

**Key facts**
1. nth term an = a r^(n−1).
2. Sn = a(r^n − 1)/(r − 1) for r ≠ 1 (or a(1 − r^n)/(1 − r)); Sn = na if r = 1.
3. If |r| < 1, S∞ = a/(1 − r).
4. If a, b, c are in GP then b² = ac.

**Worked example.** GP 2, 6, 18, ...: a = 2, r = 3. a5 = 2 × 3⁴ = 162. S5 = 2(3⁵ − 1)/(3 − 1) = 2 × 242/2 = 242.

**Common errors.** Using the AP formula; applying S∞ when |r| ≥ 1.

### 2.12 Arithmetic and geometric means

**Definition.** The **AM** of a and b is (a + b)/2; the **GM** is √(ab) (a, b > 0).

**Key facts**
1. AM ≥ GM, with equality iff a = b.
2. n AMs between a and b: common difference d = (b − a)/(n + 1).
3. n GMs between a and b: common ratio r = (b/a)^(1/(n+1)).
4. For two numbers, AM × HM = GM² (HM = 2ab/(a+b)).

**Worked example.** Insert 3 AMs between 4 and 20: d = (20 − 4)/4 = 4, AMs = 8, 12, 16. Insert 2 GMs between 3 and 24: r³ = 24/3 = 8, r = 2, GMs = 6, 12.

**Common errors.** Using n instead of n + 1 in the denominator; applying AM–GM to negative numbers.

> **🧠 Mnemonic — Inequality order of means**
> **"A Girl Hums" — AM ≥ GM ≥ HM**
> A — Arithmetic mean (largest)
> G — Geometric mean
> H — Harmonic mean (smallest)
> *Why it sticks:* the initials follow alphabetical order, biggest to smallest.

### 2.13 Sum to n terms of special series

**Definition.** Standard sums of natural-number powers.

**Key facts**
1. 1 + 2 + ... + n = n(n+1)/2.
2. 1² + 2² + ... + n² = n(n+1)(2n+1)/6.
3. 1³ + 2³ + ... + n³ = [n(n+1)/2]².
4. Sum of first n odd numbers = n².

**Worked example.** Find 1² + 2² + ... + 10². = 10 × 11 × 21 / 6 = 2310/6 = 385.

**Common errors.** Forgetting to square the bracket for cubes; omitting the 6 in the sum of squares.

> **🧠 Mnemonic — Sum of cubes**
> **"Cubes are the square of the sum"**
> Σn³ — equals (Σn)² = [n(n+1)/2]²
> *Why it sticks:* cubes become squares of the plain sum.

---

## Unit III — Coordinate Geometry

### 3.1 Slope

**Definition.** The **slope** m of a non-vertical line is tan θ, where θ is the angle the line makes with the positive x-axis (measured anticlockwise).

**Key facts**
1. Through (x1, y1) and (x2, y2): m = (y2 − y1)/(x2 − x1).
2. Horizontal line: m = 0; vertical line: slope undefined.
3. Parallel lines: m1 = m2. Perpendicular lines: m1 m2 = −1.
4. Angle between lines: tan θ = |(m2 − m1)/(1 + m1 m2)|.
5. Three points are collinear if the slopes of AB and BC are equal.

**Worked example.** Slope through (1, 2) and (4, 8): (8 − 2)/(4 − 1) = 6/3 = 2. A line perpendicular to it has slope −1/2.

**Common errors.** Subtracting coordinates in inconsistent order; saying a vertical line has slope 0.

### 3.2 Various forms of the equation of a line

**Definition.** Different algebraic forms describing the same straight line.

**Key facts**
1. Horizontal: y = b; vertical: x = a.
2. Point-slope: y − y1 = m(x − x1).
3. Two-point: y − y1 = [(y2 − y1)/(x2 − x1)](x − x1).
4. Slope-intercept: y = mx + c.
5. Intercept form: x/a + y/b = 1 (a, b are x- and y-intercepts).
6. Normal form: x cos ω + y sin ω = p.
7. General form: Ax + By + C = 0, slope = −A/B.

**Worked example.** Line through (2, 3) with slope 4: y − 3 = 4(x − 2) ⇒ y = 4x − 5, i.e. 4x − y − 5 = 0. Intercept form for 3x + 2y = 6: divide by 6: x/2 + y/3 = 1.

**Common errors.** Using the intercept form for lines through the origin (intercepts are 0); mixing up a and b.

> **🧠 Mnemonic — Forms of a line**
> **"Please Take My Interesting Notes Generally"**
> P — Point-slope
> T — Two-point
> M — slope-intercept (y = Mx + c)
> I — Intercept form
> N — Normal form
> G — General form
> *Why it sticks:* the initials in order of the NCERT chapter.

### 3.3 Distance from a point

**Definition.** The **distance of a point (x1, y1) from the line Ax + By + C = 0** is the length of the perpendicular from the point to the line.

**Key facts**
1. d = |A x1 + B y1 + C| / √(A² + B²).
2. Distance between parallel lines Ax + By + C1 = 0 and Ax + By + C2 = 0: |C1 − C2| / √(A² + B²).
3. Distance between two points: √[(x2−x1)² + (y2−y1)²].

**Worked example.** Distance of (3, 4) from 3x + 4y − 5 = 0: |9 + 16 − 5|/√(9+16) = 20/5 = 4.

**Common errors.** Forgetting the absolute value; not writing both lines with the same A, B before using the parallel-line formula.

### 3.4 Circle

**Definition.** A **circle** is the locus of points at a fixed distance (radius) from a fixed point (centre).

**Key facts**
1. Standard: (x − h)² + (y − k)² = r², centre (h, k).
2. Centre at origin: x² + y² = r².
3. General: x² + y² + 2gx + 2fy + c = 0, centre (−g, −f), radius √(g² + f² − c).

**Worked example.** x² + y² − 6x + 4y − 12 = 0: g = −3, f = 2, c = −12. Centre (3, −2); r = √(9 + 4 + 12) = 5.

**Common errors.** Taking the centre as (g, f) rather than (−g, −f); forgetting the square root.

### 3.5 Parabola

**Definition.** A **parabola** is the locus of points equidistant from a fixed point (focus) and a fixed line (directrix).

**Key facts**
1. y² = 4ax: focus (a, 0), directrix x = −a, axis the x-axis, vertex at origin.
2. Latus rectum length = 4a.
3. Other forms: y² = −4ax, x² = 4ay, x² = −4ay.

**Worked example.** y² = 12x: 4a = 12, a = 3. Focus (3, 0), directrix x = −3, latus rectum = 12.

**Common errors.** Reading a as the coefficient directly (it is coefficient/4); confusing which axis the parabola opens along.

### 3.6 Ellipse

**Definition.** An **ellipse** is the locus of points whose distances from two fixed points (foci) add to a constant 2a.

**Key facts**
1. x²/a² + y²/b² = 1 (a > b): foci (±c, 0), c² = a² − b².
2. Major axis length 2a; minor axis 2b.
3. Eccentricity e = c/a, 0 < e < 1.
4. Latus rectum length = 2b²/a.

**Worked example.** x²/25 + y²/9 = 1: a = 5, b = 3, c = √(25 − 9) = 4. Foci (±4, 0); e = 4/5; latus rectum = 2 × 9/5 = 18/5.

**Common errors.** Using c² = a² + b² (that is the hyperbola); mixing a and b when the major axis is vertical.

### 3.7 Hyperbola

**Definition.** A **hyperbola** is the locus of points whose distances from two fixed foci differ by a constant 2a.

**Key facts**
1. x²/a² − y²/b² = 1: foci (±c, 0), c² = a² + b².
2. Transverse axis length 2a; conjugate axis 2b.
3. Eccentricity e = c/a > 1.
4. Latus rectum length = 2b²/a.

**Worked example.** x²/16 − y²/9 = 1: a = 4, b = 3, c = √(16 + 9) = 5. Foci (±5, 0); e = 5/4; latus rectum = 18/4 = 9/2.

**Common errors.** Using c² = a² − b²; taking e < 1.

> **🧠 Mnemonic — c² relation for ellipse and hyperbola**
> **"Ellipse Minus, Hyperbola Plus"**
> Ellipse — c² = a² − b² (e < 1)
> Hyperbola — c² = a² + b² (e > 1)
> *Why it sticks:* the ellipse is "squeezed" (minus), the hyperbola "opens out" (plus).

### 3.8 Degenerate conics

**Definition.** A conic is **degenerate** when the plane passes through the vertex of the double cone, giving a point, a line or a pair of lines instead of a regular curve.

**Key facts**
1. Plane through the vertex meeting only the vertex: a point (point circle).
2. Plane containing a generator: a single straight line.
3. Plane through the vertex cutting both nappes: a pair of intersecting lines.
4. Non-degenerate conics (plane not through the vertex): circle, ellipse, parabola, hyperbola.

**Worked example.** x² − y² = 0 factorises as (x − y)(x + y) = 0, a pair of intersecting lines, i.e. a degenerate hyperbola.

**Common errors.** Treating x² − y² = 0 as a hyperbola; forgetting that a degenerate conic comes from a plane through the vertex.

> **🧠 Mnemonic — Plane angle and conic type**
> **"Perpendicular Circle, Tilted Ellipse, Parallel Parabola, Steep Hyperbola"**
> Plane perpendicular to axis — circle
> Tilted less than the slant — ellipse
> Parallel to the slant — parabola
> Steeper than the slant — hyperbola
> *Why it sticks:* the plane tilts progressively from flat to steep.

### 3.9 Coordinate axes and planes in space

**Definition.** Three mutually perpendicular axes X, Y, Z meeting at the origin O(0, 0, 0). They define three **coordinate planes**: XY, YZ, ZX, which divide space into 8 octants.

**Key facts**
1. A point is written (x, y, z).
2. XY-plane: z = 0; YZ-plane: x = 0; ZX-plane: y = 0.
3. On the x-axis: (x, 0, 0); on the y-axis: (0, y, 0); on the z-axis: (0, 0, z).
4. Octant signs: (+,+,+) is the first octant.

**Worked example.** Point (2, −3, 5): 2 units along x, 3 units in the negative y direction, 5 units up. It lies in the octant with signs (+, −, +).

**Common errors.** Saying XY-plane has equation x = 0; assuming only four regions as in 2D.

### 3.10 Distance between two points

**Definition.** The **distance** between P(x1, y1, z1) and Q(x2, y2, z2) is the length of PQ.

**Key facts**
1. PQ = √[(x2 − x1)² + (y2 − y1)² + (z2 − z1)²].
2. Distance of P from the origin: √(x² + y² + z²).

**Worked example.** A(1, 2, 3), B(4, 6, 15): differences 3, 4, 12. AB = √(9 + 16 + 144) = √169 = 13.

**Common errors.** Forgetting the z term; leaving out the square root.

### 3.11 Section formula

**Definition.** The **section formula** gives the point dividing the segment joining two points in a given ratio m : n.

**Key facts**
1. Internal division of P(x1,y1,z1), Q(x2,y2,z2) in ratio m : n: ( (mx2 + nx1)/(m+n), (my2 + ny1)/(m+n), (mz2 + nz1)/(m+n) ).
2. External division: replace m + n by m − n and use (mx2 − nx1), etc.
3. Midpoint: m = n = 1, giving the average of coordinates.
4. Centroid of a triangle: average of the three vertices.

**Worked example.** Divide A(1, 2, 3) and B(7, 8, 9) internally in 1 : 2. x = (1·7 + 2·1)/3 = 3; y = (1·8 + 2·2)/3 = 4; z = (1·9 + 2·3)/3 = 5. Point (3, 4, 5).

**Common errors.** Swapping m and n (the ratio m : n pairs m with the second point); using the internal formula for external division.

---

## Unit IV — Calculus

### 4.1 Intuitive idea of a limit

**Definition.** lim(x→a) f(x) = L means f(x) gets arbitrarily close to L as x approaches a (from both sides, with x ≠ a). The limit exists only if the left-hand and right-hand limits are equal.

**Key facts**
1. The value of f at a itself is irrelevant to the limit.
2. Left limit (x→a⁻) and right limit (x→a⁺) must agree.

**Worked example.** f(x) = (x² − 1)/(x − 1) is undefined at 1, but for x near 1, f(x) = x + 1 → 2. Table: x = 0.9 gives 1.9; x = 1.1 gives 2.1. So the limit is 2.

**Common errors.** Believing the limit must equal f(a); ignoring one side.

### 4.2 Algebra of limits

**Definition.** Rules for combining limits of f and g as x → a.

**Key facts**
1. lim (f ± g) = lim f ± lim g; lim (fg) = lim f · lim g; lim (cf) = c lim f.
2. lim (f/g) = lim f / lim g provided lim g ≠ 0.

**Worked example.** lim(x→2) (x² + 3x) = 4 + 6 = 10; lim(x→2) (x²)(x+1) = 4 × 3 = 12.

**Common errors.** Applying the quotient rule when the denominator tends to 0.

### 4.3 Limits of polynomial, rational and trigonometric functions

**Definition.** Evaluating limits for standard function types.

**Key facts**
1. Polynomial: lim(x→a) p(x) = p(a). Rational p/q: p(a)/q(a) if q(a) ≠ 0; if 0/0, factorise and cancel.
2. lim(x→a) (x^n − a^n)/(x − a) = n a^(n−1).
3. lim(x→0) sin x / x = 1; lim(x→0) tan x / x = 1; lim(x→0) (1 − cos x)/x = 0.
4. lim(x→0) sin(kx)/x = k.

**Worked example.** lim(x→2) (x² − 4)/(x − 2): substitution gives 0/0. Factorise: (x−2)(x+2)/(x−2) = x + 2 → 4. And lim(x→0) sin 3x/(2x) = (3/2)(sin 3x/3x) → 3/2.

**Common errors.** Stopping at 0/0; using sin x / x = 1 when x does not tend to 0.

> **🧠 Mnemonic — Standard trig limits**
> **"Small angle: sin x ≈ x ≈ tan x"**
> sin x / x → 1
> tan x / x → 1
> (1 − cos x) / x → 0
> *Why it sticks:* near zero sin, x and tan are almost the same number.

### 4.4 Derivative as rate of change and as a limit

**Definition.** The **derivative** of f at x is f′(x) = lim(h→0) [f(x + h) − f(x)] / h, if the limit exists. It is the instantaneous rate of change of f and the slope of the tangent.

**Key facts**
1. Notations: f′(x), dy/dx.
2. A differentiable function is continuous; the converse is false (e.g. |x| at 0).
3. Rate of change: dy/dx tells how y changes per unit change in x.

**Worked example.** f(x) = x². f′(x) = lim [(x+h)² − x²]/h = lim (2xh + h²)/h = lim (2x + h) = 2x. At x = 3 the slope is 6.

**Common errors.** Cancelling h before simplifying the numerator; treating dy/dx as a fraction in the definition.

### 4.5 Derivatives of polynomial and trigonometric functions

**Definition.** Standard results derived from the limit definition.

**Key facts**
1. d/dx (x^n) = n x^(n−1); d/dx (constant) = 0.
2. d/dx (sin x) = cos x; d/dx (cos x) = −sin x.
3. d/dx (tan x) = sec²x; d/dx (cot x) = −cosec²x.
4. d/dx (sec x) = sec x tan x; d/dx (cosec x) = −cosec x cot x.

**Worked example.** y = 3x⁴ − 2x + 5. dy/dx = 12x³ − 2. y = sin x + 2 cos x: dy/dx = cos x − 2 sin x.

**Common errors.** Positive sign for d(cos x); forgetting that derivative of a constant is 0.

> **🧠 Mnemonic — Derivatives of "co" functions**
> **"Co-functions get a minus"**
> cos x — −sin x
> cot x — −cosec²x
> cosec x — −cosec x cot x
> *Why it sticks:* every trig function starting with "co" has a negative derivative.

### 4.6 Algebra of derivatives

**Definition.** Rules that give the derivative of sums, products and quotients of differentiable functions u, v.

**Key facts**
1. Sum/difference: (u ± v)′ = u′ ± v′.
2. Constant multiple: (cu)′ = c u′.
3. Product: (uv)′ = u′v + uv′.
4. Quotient: (u/v)′ = (u′v − uv′)/v², v ≠ 0.

**Worked example.** y = x² sin x: y′ = 2x sin x + x² cos x. y = x/(x + 1): y′ = [1·(x+1) − x·1]/(x+1)² = 1/(x+1)².

**Common errors.** Writing (uv)′ = u′v′; getting the order wrong in the quotient numerator.

> **🧠 Mnemonic — Quotient rule**
> **"Low d-High minus High d-Low, over Low squared"**
> Low d-High — v × u′
> minus High d-Low — u × v′
> over Low squared — divide by v²
> *Why it sticks:* a chant; "Low" is the denominator, "High" the numerator.

---

## Unit V — Mathematical Reasoning

### 5.1 Statements

**Definition.** A **statement** (proposition) is a sentence that is either true or false, but not both.

**Key facts**
1. Questions, commands, exclamations and opinions are not statements.
2. A sentence with a variable (x + 2 = 5) is not a statement until x is given a value.

**Worked example.** "5 is a prime number" is a statement (true). "Close the door" is not. "x > 3" is not a statement without a value of x.

**Common errors.** Calling a true-or-false-depending-on-x sentence a statement.

### 5.2 Negation

**Definition.** The **negation** of p, written ~p, is the statement "it is not the case that p".

**Key facts**
1. If p is true, ~p is false and vice versa.
2. ~(~p) = p.
3. Negate by inserting "not" or "it is false that".

**Worked example.** p: "Every square is a rectangle." ~p: "There is a square that is not a rectangle."

**Common errors.** Writing "No square is a rectangle" as the negation of "Every square is a rectangle".

### 5.3 Compound statements

**Definition.** A **compound statement** joins two or more simple statements (components) with connectives.

**Key facts**
1. Components can be found by breaking at "and", "or", "if...then".
2. Its truth value depends on those of its components.

**Worked example.** "5 is odd and 5 is prime" has components p: "5 is odd", q: "5 is prime", both true, so the compound is true.

**Common errors.** Treating "1 and 2 are natural numbers" as always meaning a single statement without checking each component.

### 5.4 Connectives

**Definition.** **Connectives** are words joining statements: **and** (∧), **or** (∨), **if...then** (⇒), **if and only if** (⇔).

**Key facts**
1. p ∧ q is true only when both are true.
2. p ∨ q is false only when both are false (inclusive or).
3. p ⇒ q is false only when p is true and q is false.
4. p ⇔ q is true when p and q have the same truth value.
5. Negation: ~(p ∧ q) = ~p ∨ ~q; ~(p ∨ q) = ~p ∧ ~q.

**Worked example.** p true, q false. p ∧ q = F; p ∨ q = T; p ⇒ q = F; q ⇒ p = T.

**Common errors.** Believing "or" is exclusive in logic; calling p ⇒ q true when p is true and q is false.

> **🧠 Mnemonic — When is each connective false/true**
> **"AND needs all, OR needs one"**
> AND — true only if both true
> OR — true if at least one true
> IF–THEN — false only for True → False
> *Why it sticks:* AND is strict, OR is generous.

### 5.5 Quantifiers

**Definition.** **Quantifiers** state how many elements satisfy a property: **for all** (∀, universal) and **there exists** (∃, existential).

**Key facts**
1. Negation of "for all x, p(x)" is "there exists x with ~p(x)".
2. Negation of "there exists x, p(x)" is "for all x, ~p(x)".
3. A single counterexample disproves a universal statement.

**Worked example.** "All primes are odd." Counterexample: 2 is a prime and even. So the statement is false.

**Common errors.** Negating "all" as "none".

### 5.6 Implication

**Definition.** An **implication** "if p then q" (p ⇒ q) has hypothesis p and conclusion q.

**Key facts**
1. Read as: p implies q; p only if q; q if p; p is sufficient for q; q is necessary for p.
2. p ⇔ q means p ⇒ q and q ⇒ p.
3. Methods of proof: direct, contrapositive, contradiction, counterexample.

**Worked example.** "If x is divisible by 4 then x is even" is true. Writing it as "x is even if x is divisible by 4" says the same.

**Common errors.** Reversing "only if" (p only if q means p ⇒ q, not q ⇒ p).

### 5.7 Converse and contrapositive

**Definition.** For p ⇒ q: **converse** is q ⇒ p; **contrapositive** is ~q ⇒ ~p; inverse is ~p ⇒ ~q.

**Key facts**
1. An implication and its contrapositive are logically equivalent.
2. The converse is not equivalent to the original.
3. Converse and inverse are contrapositives of each other.

**Worked example.** p ⇒ q: "If it rains, the road is wet." Contrapositive: "If the road is not wet, it did not rain." Converse: "If the road is wet, it rained" (not necessarily true).

**Common errors.** Assuming the converse follows; forgetting to negate both parts in the contrapositive.

> **🧠 Mnemonic — Converse, inverse, contrapositive**
> **"Converse = Change places; Inverse = Insert nots; Contrapositive = Change and Complement"**
> Converse — swap p and q
> Inverse — negate both, keep order
> Contrapositive — swap and negate both
> *Why it sticks:* each word says what you do to p ⇒ q.

### 5.8 Validity of statements

**Definition.** Checking whether a statement is **valid** (true) by a logical argument.

**Key facts**
1. For "p and q": show p true and q true.
2. For "p or q": show p true, or if p is false show q true (contradiction approach).
3. For "if p then q": direct (assume p, derive q), contrapositive, or contradiction.
4. For "p if and only if q": prove both p ⇒ q and q ⇒ p.
5. Disproof of universal claims: a counterexample.

**Worked example.** Show "If x² is even then x is even" by contrapositive: if x is odd, x = 2k + 1, x² = 4k² + 4k + 1 = odd. So when x is not even, x² is not even. Statement valid.

**Common errors.** Trying to prove a general statement by giving examples only.

---

## Unit VI — Statistics & Probability

### 6.1 Range

**Definition.** **Range** = largest observation − smallest observation. It is the simplest measure of dispersion (spread).

**Key facts**
1. Dispersion measures how scattered data are around a central value.
2. Coefficient of range = (L − S)/(L + S).
3. Range depends only on two extreme values, so it is sensitive to outliers.

**Worked example.** Data 4, 9, 15, 22, 30: range = 30 − 4 = 26. Coefficient = 26/34 ≈ 0.76.

**Common errors.** Adding the extremes instead of subtracting.

### 6.2 Mean deviation

**Definition.** **Mean deviation** about a, MD(a), is the average of the absolute deviations of observations from a (mean or median).

**Key facts**
1. Ungrouped: MD(x̄) = Σ|xi − x̄| / n.
2. Grouped (discrete or continuous with class marks): MD(x̄) = Σ fi|xi − x̄| / N, N = Σ fi.
3. Using the median M: replace x̄ by M.
4. Absolute value is essential; otherwise Σ(xi − x̄) = 0.

**Worked example.** Data 2, 4, 6, 8, 10: x̄ = 30/5 = 6. Deviations |−4|, |−2|, 0, 2, 4, sum = 12. MD = 12/5 = 2.4.

**Common errors.** Not taking absolute values; dividing by the number of classes instead of N.

### 6.3 Variance

**Definition.** **Variance** σ² is the mean of the squared deviations from the mean.

**Key facts**
1. Ungrouped: σ² = Σ(xi − x̄)²/n = Σxi²/n − x̄².
2. Grouped: σ² = Σ fi(xi − x̄)²/N = Σ fi xi²/N − x̄².
3. Adding a constant to every value leaves variance unchanged; multiplying by k multiplies variance by k².

**Worked example.** Data 2, 4, 6, 8, 10: x̄ = 6. Squares of deviations: 16, 4, 0, 4, 16, sum 40. σ² = 40/5 = 8. Check: Σx² = 4+16+36+64+100 = 220; 220/5 − 36 = 44 − 36 = 8 ✓.

**Common errors.** Forgetting to subtract x̄² in the shortcut formula; mixing n and n − 1 (Class 11 uses n).

### 6.4 Standard deviation for grouped and ungrouped data

**Definition.** **Standard deviation** σ = √variance, the positive square root, in the same unit as the data.

**Key facts**
1. Ungrouped: σ = √[Σ(xi − x̄)²/n].
2. Grouped: σ = √[Σ fi(xi − x̄)²/N].
3. Step-deviation: with d = (x − A)/h, σ = h × √[Σ f d²/N − (Σ f d/N)²].
4. σ is never negative.

**Worked example.** From 6.3, σ² = 8 so σ = √8 ≈ 2.83. Grouped: x = 2, 4, 6 with f = 1, 2, 1: N = 4, x̄ = (2 + 8 + 6)/4 = 4. Σ f(x−x̄)² = 1(4) + 2(0) + 1(4) = 8. σ² = 8/4 = 2, σ = √2 ≈ 1.41.

**Common errors.** Reporting variance as SD; skipping the square root.

> **🧠 Mnemonic — Order of operations for SD**
> **"Deviate, Square, Mean, Root" (DSMR)**
> D — find deviations from the mean
> S — square them
> M — take their mean (divide by n or N)
> R — take the square root
> *Why it sticks:* SD's name is the recipe, "root of the mean of the squares of deviations".

### 6.5 Coefficient of variation

**Definition.** The **coefficient of variation** CV = (σ / x̄) × 100, expressed as a percentage; used to compare variability of two data sets.

**Key facts**
1. It has no unit.
2. The set with the smaller CV is more consistent (less variable); larger CV means more variable.
3. Valid when x̄ ≠ 0.

**Worked example.** A: x̄ = 50, σ = 5 gives CV = 10%. B: x̄ = 20, σ = 3 gives CV = 15%. A is more consistent although its σ is larger.

**Common errors.** Comparing SDs directly when the means differ; forgetting × 100.

### 6.6 Random experiments

**Definition.** A **random experiment** is a process whose outcome cannot be predicted with certainty, though all possible outcomes are known and it can be repeated under the same conditions.

**Key facts**
1. Each result is an **outcome**.
2. Examples: tossing a coin, rolling a die, drawing a card.

**Worked example.** Rolling a die is a random experiment; possible outcomes 1, 2, 3, 4, 5, 6.

**Common errors.** Calling a deterministic process (such as heating water to 100°C) a random experiment.

### 6.7 Sample space

**Definition.** The **sample space** S is the set of all possible outcomes of a random experiment; each element is a **sample point**.

**Key facts**
1. Tossing a coin twice: S = {HH, HT, TH, TT}, n(S) = 4.
2. n(S) for n coin tosses = 2^n; for two dice = 36.
3. Order matters in listing outcomes (HT ≠ TH).

**Worked example.** Three coins tossed: n(S) = 2³ = 8; S = {HHH, HHT, HTH, HTT, THH, THT, TTH, TTT}.

**Common errors.** Treating HT and TH as one outcome; missing outcomes.

### 6.8 Events

**Definition.** An **event** is any subset of the sample space. A **simple event** has one sample point; a **compound event** has more.

**Key facts**
1. Sure event = S; impossible event = ∅.
2. Complement event "not A" = A′ = S − A.
3. Mutually exclusive events cannot occur together: A ∩ B = ∅.
4. Exhaustive events: A1 ∪ A2 ∪ ... = S.

**Worked example.** Die: A = "even number" = {2, 4, 6}; B = "greater than 4" = {5, 6}. A ∩ B = {6}; A ∪ B = {2, 4, 5, 6}.

**Common errors.** Confusing mutually exclusive with exhaustive.

### 6.9 Axiomatic probability

**Definition.** **Probability** P assigns to each event A a number P(A) satisfying: (i) 0 ≤ P(A) ≤ 1; (ii) P(S) = 1; (iii) for mutually exclusive A, B: P(A ∪ B) = P(A) + P(B).

**Key facts**
1. P(∅) = 0.
2. For equally likely outcomes: P(A) = n(A)/n(S).
3. Sum of probabilities of all simple events = 1.

**Worked example.** A fair die; P(prime) = n{2, 3, 5}/6 = 3/6 = 1/2.

**Common errors.** Using n(A)/n(S) when outcomes are not equally likely; giving probabilities above 1 or negative.

### 6.10 Probability of "not", "and", "or" events

**Definition.** Rules for combining events.

**Key facts**
1. P(not A) = P(A′) = 1 − P(A).
2. P(A or B) = P(A ∪ B) = P(A) + P(B) − P(A ∩ B).
3. P(A and B) = P(A ∩ B); for mutually exclusive A, B it is 0 and P(A ∪ B) = P(A) + P(B).

**Worked example.** Die: A = even {2,4,6}, B = greater than 4 {5,6}. P(A) = 1/2, P(B) = 1/3, P(A ∩ B) = 1/6. P(A ∪ B) = 1/2 + 1/3 − 1/6 = 3/6 + 2/6 − 1/6 = 4/6 = 2/3. P(not A) = 1/2.

**Common errors.** Not subtracting P(A ∩ B); using addition rule for non-exclusive events without correction.

> **🧠 Mnemonic — Combining probabilities**
> **OR = Add and subtract overlap**
> OR — P(A) + P(B) − P(A ∩ B)
> NOT — 1 − P(A)
> *Why it sticks:* the overlap is counted twice, so remove it once.

---

## Unit VII — Statistics (as an alternative to Mathematics)

JAC lists "Mathematics / Statistics" as a single slot. Where a school offers Statistics, the Class 11 paper covers the topics below. Only a structural outline is available for this option.

> ⚠️ Unverified — the detailed JAC Class 11 Statistics syllabus could not be retrieved; the outline is structural and the notes below are standard introductory content, not confirmed against the JAC paper.

### 7.1 Collection and organisation of data

**Definition.** **Primary data** is collected first-hand; **secondary data** is taken from existing sources. **Organisation** arranges raw data into a frequency distribution.

**Key facts**
1. Frequency = number of times a value occurs; tally marks count in groups of five.
2. Class width = upper limit − lower limit; class mark = (lower + upper)/2.
3. Cumulative frequency: running total of frequencies.

**Worked example.** Marks 2, 3, 3, 4, 3, 2: frequency of 2 = 2, of 3 = 3, of 4 = 1; total 6.

**Common errors.** Overlapping or gapped classes; wrong total frequency.

### 7.2 Measures of central tendency

**Definition.** A **central tendency** is a single value summarising the data's centre: mean, median, mode.

**Key facts**
1. Mean = Σx / n (grouped: Σ f x / N).
2. Median = middle value of ordered data (average of two middle values if n is even).
3. Mode = most frequent value.
4. Empirical relation for moderately skewed data: Mode ≈ 3 Median − 2 Mean.

**Worked example.** Data 3, 5, 5, 7, 10: mean = 30/5 = 6; median = 5; mode = 5.

**Common errors.** Not sorting before finding the median; calling mean the "middle value".

> **🧠 Mnemonic — Mean, median, mode**
> **"Mean = Math average, Median = Middle, Mode = Most"**
> Mean — add all, divide by count
> Median — middle after sorting
> Mode — most frequent
> *Why it sticks:* each M-word names its job.

### 7.3 Measures of dispersion

**Definition.** Measures of spread: range, mean deviation, variance, standard deviation and coefficient of variation.

**Key facts**
1. Defined and used exactly as in sections 6.1–6.5 above.
2. Smaller dispersion means data are closer to the centre.

**Worked example.** See 6.3: for 2, 4, 6, 8, 10, range = 8, MD = 2.4, variance = 8, SD ≈ 2.83.

**Common errors.** Confusing variance with standard deviation.

### 7.4 Correlation

**Definition.** **Correlation** measures the strength and direction of a linear relationship between two variables.

**Key facts**
1. Karl Pearson's coefficient r = Cov(x, y)/(σx σy), with −1 ≤ r ≤ 1.
2. r > 0 positive, r < 0 negative, r = 0 no linear correlation.
3. Spearman's rank correlation rs = 1 − 6Σd²/[n(n² − 1)], d = rank difference.
4. Correlation does not prove causation.

**Worked example.** Ranks differences d = 1, −1, 0, 0 for n = 4: Σd² = 2. rs = 1 − 6·2/[4·15] = 1 − 12/60 = 0.8.

**Common errors.** Reading a high r as cause and effect; r outside [−1, 1].

### 7.5 Index numbers

**Definition.** An **index number** measures the relative change in a variable (price, quantity) between a base period and a current period.

**Key facts**
1. Simple price index = (p1/p0) × 100.
2. Laspeyres (base-year weights): ΣP1Q0 / ΣP0Q0 × 100.
3. Paasche (current-year weights): ΣP1Q1 / ΣP0Q1 × 100.
4. Base-year index is taken as 100.

**Worked example.** Price of a good rises from Rs 40 to Rs 50: index = 50/40 × 100 = 125, a 25 per cent rise.

**Common errors.** Using the wrong base; treating Laspeyres and Paasche as the same.

### 7.6 Time series

**Definition.** A **time series** is a set of observations of a variable recorded at successive time intervals.

**Key facts**
1. Components: secular trend (T), seasonal variation (S), cyclical variation (C), irregular variation (I).
2. Trend may be fitted by free-hand, semi-averages or moving averages.
3. Additive model: Y = T + S + C + I; multiplicative: Y = T × S × C × I.

**Worked example.** 3-year moving average of 10, 12, 14, 16: (10+12+14)/3 = 12; (12+14+16)/3 = 14.

**Common errors.** Placing a moving average at the wrong period (put it at the middle).

> **🧠 Mnemonic — Components of a time series**
> **"TSCI — The Sun Comes In"**
> T — Trend
> S — Seasonal
> C — Cyclical
> I — Irregular
> *Why it sticks:* a four-word sentence matching the four letters.

### 7.7 Elementary probability

**Definition.** Probability of an event = favourable outcomes / total equally likely outcomes.

**Key facts**
1. 0 ≤ P(A) ≤ 1; P(A′) = 1 − P(A).
2. P(A ∪ B) = P(A) + P(B) − P(A ∩ B).
3. See sections 6.6–6.10 for the full treatment.

**Worked example.** Two coins tossed: P(at least one head) = 3/4 (HH, HT, TH out of 4) = 1 − P(TT) = 1 − 1/4.

**Common errors.** Treating HT and TH as one outcome.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Number sets in nesting order | "NWZQR" — "Naughty Wolves Zip Quietly Round" | N — Natural; W — Whole; Z — Integers (from German Zahlen); Q — Rational (Quotient); R — Real |
| 2 | De Morgan's laws | "Break the bar, change the sign" | Break — split the complement over the bracket; the bar — each set gets its own complement bar; change the sign — ∪ becomes ∩ and ∩ becomes ∪ |
| 3 | Rounding for the greatest integer function | "[x] goes DOWN to the floor" | [x] — greatest integer ≤ x; DOWN — always round toward negative infinity; floor — also called the floor function |
| 4 | Signs of ratios in quadrants (ASTC) | "All Students Take Coffee" | A — All positive (I); S — Sin (and cosec) positive (II); T — Tan (and cot) positive (III); C — Cos (and sec) positive (IV) |
| 5 | Basic ratios | SOH-CAH-TOA | SOH — Sin = Opposite / Hypotenuse; CAH — Cos = Adjacent / Hypotenuse; TOA — Tan = Opposite / Adjacent |
| 6 | sin and cos addition formulae | "Sin: sin-cos, cos-sin, same sign. Cos: cos-cos, sin-sin, opposite sign" | sin(x±y) — sin x cos y ± cos x sin y (same sign as in the bracket); cos(x±y) — cos x cos y ∓ sin x sin y (opposite sign to the bracket) |
| 7 | Powers of i | "i, −1, −i, 1" | i^1 = i; i^2 = −1; i^3 = −i; i^4 = 1 (then repeat; use remainder of n ÷ 4) |
| 8 | Nature of roots | "D positive: Distinct; D zero: Double; D negative: Disappear (from the real line)" | D > 0 — two distinct real roots; D = 0 — one repeated real root; D < 0 — roots complex (not on the real line) |
| 9 | Permutation vs combination | "Permutation = Position; Combination = Committee" | P — Position matters (order counts); C — Committee (order does not count) |
| 10 | Pascal's triangle rows | Each number is the sum of the two above it | Row 0 — 1; Row 1 — 1 1; Row 2 — 1 2 1; Row 3 — 1 3 3 1 |
| 11 | Inequality order of means | "A Girl Hums" — AM ≥ GM ≥ HM | A — Arithmetic mean (largest); G — Geometric mean; H — Harmonic mean (smallest) |
| 12 | Sum of cubes | "Cubes are the square of the sum" | Σn³ — equals (Σn)² = [n(n+1)/2]² |
| 13 | Forms of a line | "Please Take My Interesting Notes Generally" | P — Point-slope; T — Two-point; M — slope-intercept (y = Mx + c); I — Intercept form; N — Normal form; G — General form |
| 14 | c² relation for ellipse and hyperbola | "Ellipse Minus, Hyperbola Plus" | Ellipse — c² = a² − b² (e < 1); Hyperbola — c² = a² + b² (e > 1) |
| 15 | Plane angle and conic type | "Perpendicular Circle, Tilted Ellipse, Parallel Parabola, Steep Hyperbola" | Plane perpendicular to axis — circle; Tilted less than the slant — ellipse; Parallel to the slant — parabola; Steeper than the slant — hyperbola |
| 16 | Standard trig limits | "Small angle: sin x ≈ x ≈ tan x" | sin x / x → 1; tan x / x → 1; (1 − cos x) / x → 0 |
| 17 | Derivatives of "co" functions | "Co-functions get a minus" | cos x — −sin x; cot x — −cosec²x; cosec x — −cosec x cot x |
| 18 | Quotient rule | "Low d-High minus High d-Low, over Low squared" | Low d-High — v × u′; minus High d-Low — u × v′; over Low squared — divide by v² |
| 19 | When is each connective false/true | "AND needs all, OR needs one" | AND — true only if both true; OR — true if at least one true; IF–THEN — false only for True → False |
| 20 | Converse, inverse, contrapositive | "Converse = Change places; Inverse = Insert nots; Contrapositive = Change and Complement" | Converse — swap p and q; Inverse — negate both, keep order; Contrapositive — swap and negate both |
| 21 | Order of operations for SD | "Deviate, Square, Mean, Root" (DSMR) | D — find deviations from the mean; S — square them; M — take their mean (divide by n or N); R — take the square root |
| 22 | Combining probabilities | OR = Add and subtract overlap | OR — P(A) + P(B) − P(A ∩ B); NOT — 1 − P(A) |
| 23 | Mean, median, mode | "Mean = Math average, Median = Middle, Mode = Most" | Mean — add all, divide by count; Median — middle after sorting; Mode — most frequent |
| 24 | Components of a time series | "TSCI — The Sun Comes In" | T — Trend; S — Seasonal; C — Cyclical; I — Irregular |

---

## Sources

- NCERT, *Mathematics, Class XI* (Part I and II); JCERT Hindi edition (*गणित, कक्षा 11*).
- Parent syllabus: `../JH_Class-11_Science-PCM.md`, section 3.3 (JAC, session 2026-27).
- Unit VII (Statistics option): structural outline in the parent syllabus; content is standard introductory material, unverified against JAC.
