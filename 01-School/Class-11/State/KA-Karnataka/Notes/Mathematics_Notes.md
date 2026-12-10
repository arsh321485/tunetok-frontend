---
notes_for: school|KA|Class-11|Science-PCM
board: KSEAB / DPUE (Karnataka)
unit_id: school|KA|Class-11|Science-PCM
level: Class 11 (I PUC, Science — PCM; fourth optional in PCMB)
subject: Mathematics
textbook: NCERT Mathematics, Class XI (current edition), as adopted by DPUE
session: 2026-27
mnemonic_count: 30
last_written: 2026-10-11
---

# Karnataka I PUC (Class 11) Science (PCM) — Mathematics: Complete Study Notes

*Based on the syllabus in `../KA_Class-11_Science-PCM.md` §3.3 (Mathematics; also the fourth-optional route in `../KA_Class-11_Science-PCB.md` §3.4) · Textbook: NCERT Mathematics, Class XI*

## How to use these notes

The Karnataka syllabus table has five units (I Sets and Functions; II Algebra; III Coordinate Geometry; IV Calculus; V Statistics and Probability) made up of 14 chapters; each chapter is a `##` section below (mapping table follows) and each semicolon-separated sub-topic has its own `###` heading, in syllabus order. Every sub-topic gives a definition, key facts or rules (plain-text formulas), a worked example and common errors; where there is a list, sequence or classification a mnemonic block follows. All mnemonics are collected in the master list at the end. Karnataka I PUC Mathematics is 100 marks: 80 theory + 20 internal assessment (no practical examination).

> ⚠️ Unverified — whether DPUE has adopted NCERT's rationalised Class XI Mathematics syllabus, which removed **Principle of Mathematical Induction** and **Mathematical Reasoning** as standalone chapters and trimmed parts of Statistics, is not confirmed; several Karnataka question banks continue to include mathematical induction. These notes cover every sub-topic in the Karnataka PCM table; Mathematical Induction and Mathematical Reasoning are *not* in that table and are not written up here. Confirm against the DPUE Mathematics blueprint for 2026-27.


**Mapping of the Karnataka (DPUE) units to the sections below**

| Karnataka unit | Chapters | Sections in these notes |
|---|---|---|
| I. Sets and Functions | Sets; Relations and Functions; Trigonometric Functions | Units 1, 2, 3 |
| II. Algebra | Complex Numbers and Quadratic Equations; Linear Inequalities; Permutations and Combinations; Binomial Theorem; Sequences and Series | Units 4 (incl. §4.6 square root of a complex number), 5, 6, 7, 8 |
| III. Coordinate Geometry | Straight Lines; Conic Sections; Introduction to Three-dimensional Geometry | Units 9 (incl. §9.6 recall of 2-D geometry), 10, 11 |
| IV. Calculus | Limits and Derivatives | Unit 12 (incl. §12.8 derivative from first principles) |
| V. Statistics and Probability | Statistics; Probability | Units 13, 14 |

---

## Unit 1 — Sets

### 1.1 Sets and their representation

**Definition.** A **set** is a well-defined collection of distinct objects, called elements or members. Membership: a ∈ A (belongs), a ∉ A (does not belong).

**Key facts**
1. Roster (tabular) form lists elements: A = {1, 2, 3}. Set-builder form states a property: A = {x : x is a natural number less than 4}.
2. Order and repetition do not matter: {1, 2, 2, 3} = {3, 1, 2}.
3. Standard sets: N (natural), Z (integers), Q (rationals), R (reals), Z⁺ (positive integers).

**Worked example.** Write A = {x : x ∈ Z, −2 < x ≤ 3} in roster form. Integers greater than −2 and at most 3: A = {−1, 0, 1, 2, 3}.

**Common errors.** Writing a repeated element as a new element; confusing 0 ∈ N (it is not, in NCERT's convention, N = {1, 2, 3, …}).

> **🧠 Mnemonic — standard number sets in order of inclusion**
> **N Z Q R**
> N — Natural numbers
> Z — Zahlen (integers)
> Q — Quotient (rationals)
> R — Real numbers
> *Why it sticks:* each letter's set sits inside the next: N ⊂ Z ⊂ Q ⊂ R.

### 1.2 Empty, finite, infinite and equal sets

**Definition.** The **empty set** ∅ = { } has no element. A **finite set** has a countable number of elements (n(A) = number of elements); otherwise it is **infinite**. Sets A and B are **equal** if they have exactly the same elements.

**Key facts**
1. {∅} is not empty: it has one element, ∅.
2. N, Z, R are infinite; the set of days in a week is finite.
3. A = B iff A ⊆ B and B ⊆ A.

**Worked example.** Is {x : x² = 4, x is odd} empty? x = ±2, neither is odd, so yes it is ∅.

**Common errors.** Writing ∅ = {0}. Treating {a, b} and {a, b, a} as different sets.

### 1.3 Subsets, power set and universal set

**Definition.** A is a **subset** of B (A ⊆ B) if every element of A is in B. The **power set** P(A) is the set of all subsets of A. The **universal set** U is the set containing all elements under discussion.

**Key facts**
1. ∅ ⊆ A and A ⊆ A for every A; these are the improper subsets.
2. If n(A) = n then n(P(A)) = 2ⁿ, and A has 2ⁿ − 1 proper subsets.
3. Intervals: [a, b], (a, b), [a, b), (a, b] are subsets of R.

**Worked example.** A = {1, 2, 3}. P(A) = {∅, {1}, {2}, {3}, {1,2}, {1,3}, {2,3}, {1,2,3}}, 2³ = 8 subsets.

**Common errors.** Forgetting ∅ and A itself in the power set; writing 1 ⊆ A instead of 1 ∈ A or {1} ⊆ A.

> **🧠 Mnemonic — number of subsets**
> **TWO to the n**
> Each element has two choices: IN the subset or OUT.
> n elements, 2 choices each: 2 × 2 × … × 2 = 2ⁿ.
> *Why it sticks:* picture n light switches, each ON or OFF.

### 1.4 Venn diagrams

**Definition.** A **Venn diagram** represents sets as regions (usually circles) inside a rectangle that stands for U.

**Key facts**
1. Overlapping circles show A ∩ B; disjoint circles show A ∩ B = ∅.
2. Shading identifies regions such as A ∪ B, A ∩ B, A − B, A′.
3. For finite sets: n(A ∪ B) = n(A) + n(B) − n(A ∩ B).

**Worked example.** In a class of 40, 25 play cricket, 20 play football, 10 play both. n(C ∪ F) = 25 + 20 − 10 = 35, so 5 play neither.

**Common errors.** Adding n(A) + n(B) without subtracting the overlap.

### 1.5 Union, intersection, difference and complement

**Definition.** A ∪ B = {x : x ∈ A or x ∈ B}; A ∩ B = {x : x ∈ A and x ∈ B}; A − B = {x : x ∈ A, x ∉ B}; A′ = U − A.

**Key facts**
1. Commutative, associative and distributive laws hold: A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C).
2. De Morgan's laws: (A ∪ B)′ = A′ ∩ B′ and (A ∩ B)′ = A′ ∪ B′.
3. A − B = A ∩ B′; A and B are disjoint if A ∩ B = ∅.

**Worked example.** U = {1..6}, A = {1,2,3}, B = {3,4}. A ∪ B = {1,2,3,4}; A ∩ B = {3}; A − B = {1,2}; B − A = {4}; A′ = {4,5,6}.

**Common errors.** Assuming A − B = B − A; mixing up "or" (union) with "and" (intersection).

> **🧠 Mnemonic — De Morgan's laws**
> **BREAK the bar, CHANGE the sign**
> Break the bar over the bracket, and flip ∪ to ∩ (or ∩ to ∪).
> *Why it sticks:* the complement bar "breaks" and the operation flips.

### 1.6 Properties of complement

**Definition.** The **complement** A′ contains elements of U not in A.

**Key facts**
1. (A′)′ = A (involution).
2. A ∪ A′ = U and A ∩ A′ = ∅.
3. ∅′ = U and U′ = ∅.
4. A ⊆ B implies B′ ⊆ A′.

**Worked example.** Prove (A′)′ = A: x ∈ (A′)′ iff x ∉ A′ iff x ∈ A.

**Common errors.** Forgetting that complement is always relative to a stated U.

---

## Unit 2 — Relations and Functions

### 2.1 Ordered pairs and Cartesian product

**Definition.** An **ordered pair** (a, b) is a pair in which order matters. The **Cartesian product** A × B = {(a, b) : a ∈ A, b ∈ B}.

**Key facts**
1. (a, b) = (c, d) iff a = c and b = d.
2. n(A × B) = n(A)·n(B); in general A × B ≠ B × A.
3. R × R is the Cartesian plane.

**Worked example.** A = {1, 2}, B = {x, y}: A × B = {(1,x), (1,y), (2,x), (2,y)}, with 2 × 2 = 4 pairs.

**Common errors.** Treating (a, b) as the set {a, b}; thinking A × B = B × A.

### 2.2 Relation, domain, co-domain and range

**Definition.** A **relation** R from A to B is any subset of A × B. **Domain** = set of first elements; **co-domain** = B; **range** = set of second elements actually appearing.

**Key facts**
1. Number of relations from A to B is 2^(n(A)·n(B)).
2. Range ⊆ co-domain.
3. Arrow diagrams or roster form display a relation.

**Worked example.** R = {(1,2), (2,4), (3,6)} from A = {1,2,3} to B = {1..6}. Domain {1,2,3}; co-domain B; range {2,4,6}.

**Common errors.** Reporting the co-domain as the range.

> **🧠 Mnemonic — domain vs range**
> **D-I-F-R: Domain In First, Range second**
> Domain — all first coordinates (inputs)
> Range — all second coordinates that are actually hit (outputs)
> *Why it sticks:* you go in through the Door (Domain) and come out the Rear (Range).

### 2.3 Function as a special relation

**Definition.** A **function** f : A → B is a relation in which every element of A has exactly one image in B.

**Key facts**
1. Every element of the domain must be used; none may have two images.
2. Vertical-line test: a vertical line meets the graph of a function at most once.
3. Types: one-one (injective), onto (surjective), bijective.

**Worked example.** {(1,2), (1,3)} is not a function (1 has two images); {(1,2), (2,2)} is a function (many-one allowed).

**Common errors.** Believing two inputs may not share an output; they may, one input cannot have two outputs.

### 2.4 Real-valued functions

**Definition.** A **real-valued function** has R (or a subset) as its range. The standard ones:

**Key facts**
1. **Identity** f(x) = x: domain R, range R.
2. **Constant** f(x) = c: domain R, range {c}.
3. **Polynomial** f(x) = a₀ + a₁x + … + aₙxⁿ: domain R.
4. **Rational** f(x) = p(x)/q(x), q(x) ≠ 0: domain excludes zeros of q.
5. **Modulus** f(x) = |x|: domain R, range [0, ∞).
6. **Signum** f(x) = 1 (x > 0), 0 (x = 0), −1 (x < 0): range {−1, 0, 1}.
7. **Greatest integer** f(x) = [x]: largest integer ≤ x; domain R, range Z.
8. **Exponential** f(x) = aˣ (a > 0, a ≠ 1): domain R, range (0, ∞).
9. **Logarithmic** f(x) = logₐx: domain (0, ∞), range R.

**Worked example.** [3.7] = 3, [−2.3] = −3, [5] = 5. Domain of 1/(x − 2) is R − {2}.

**Common errors.** Writing [−2.3] = −2 (it is −3); taking logs of zero or negative numbers.

> **🧠 Mnemonic — the nine standard real functions**
> **I CAN PRe MoSt GEL**
> I — Identity
> C — Constant
> P — Polynomial
> R — Rational
> Mo — Modulus
> S — Signum
> G — Greatest integer
> E — Exponential
> L — Logarithmic
> *Why it sticks:* the phrase runs in the order the syllabus lists them.

### 2.5 Sum, difference, product and quotient of functions

**Definition.** For f, g with domains D_f, D_g: (f ± g)(x) = f(x) ± g(x); (fg)(x) = f(x)g(x); (f/g)(x) = f(x)/g(x).

**Key facts**
1. Domain of f ± g and fg is D_f ∩ D_g.
2. Domain of f/g is D_f ∩ D_g minus {x : g(x) = 0}.
3. (cf)(x) = c·f(x) for a real constant c.

**Worked example.** f(x) = x², g(x) = x − 1. (f + g)(x) = x² + x − 1; (f/g)(x) = x²/(x − 1) with domain R − {1}.

**Common errors.** Forgetting to exclude zeros of the denominator function g.

---

## Unit 3 — Trigonometric Functions

### 3.1 Positive and negative angles

**Definition.** An angle is the rotation of a ray from its initial to terminal side. **Positive** angles are anticlockwise; **negative** angles are clockwise.

**Key facts**
1. One full anticlockwise turn is 360° (2π rad).
2. Coterminal angles differ by multiples of 360°.
3. Quadrants I–IV span 0°–90°, 90°–180°, 180°–270°, 270°–360°.

**Worked example.** −60° is coterminal with 300°.

**Common errors.** Reading clockwise rotations as positive.

### 3.2 Radian and degree measure

**Definition.** One **radian** is the angle subtended at the centre of a circle by an arc equal in length to the radius.

**Rules**
- π radians = 180°; 1 rad = 180°/π ≈ 57°16′22″.
- Arc length l = rθ (θ in radians).
- Radians = (π/180) × degrees; degrees = (180/π) × radians.

**Worked example.** Convert 150° to radians: 150 × π/180 = 5π/6. Arc of radius 10 cm at θ = 0.5 rad: l = 10 × 0.5 = 5 cm.

**Common errors.** Applying l = rθ with θ in degrees.

> **🧠 Mnemonic — common conversions**
> **30-45-60 = π/6, π/4, π/3**
> 30° = π/6; 45° = π/4; 60° = π/3; 90° = π/2.
> *Why it sticks:* divide 180° by 6, 4, 3, 2.

### 3.3 Trigonometric functions and their graphs

**Definition.** For a point (x, y) on a circle of radius r at angle θ: sin θ = y/r, cos θ = x/r, tan θ = y/x; cosec, sec, cot are reciprocals.

**Key facts**
1. Domain of sin, cos: R; range [−1, 1].
2. tan θ undefined at odd multiples of π/2; range R.
3. Standard values: sin 0 = 0, sin 30° = ½, sin 45° = 1/√2, sin 60° = √3/2, sin 90° = 1; cos reverses this list.
4. Graphs of sin and cos are waves of amplitude 1 and period 2π; tan repeats every π with vertical asymptotes.

**Worked example.** tan 45° = 1; cos 60° = ½; sec 60° = 2.

**Common errors.** Mixing sin and cos values for 30° and 60°.

> **🧠 Mnemonic — sine values at 0, 30, 45, 60, 90**
> **0-1-2-3-4 under a root over 2**
> sin = √0/2, √1/2, √2/2, √3/2, √4/2 = 0, ½, 1/√2, √3/2, 1.
> *Why it sticks:* count 0 to 4, root it, halve it; cos reads the list backwards.

### 3.4 Sign and periodicity

**Definition.** The **sign** of a trig function depends on the quadrant. A function f is **periodic** with period p if f(x + p) = f(x).

**Key facts**
1. Quadrant I: all positive; II: sin (cosec); III: tan (cot); IV: cos (sec).
2. Periods: sin, cos, cosec, sec: 2π; tan, cot: π.
3. sin(−x) = −sin x; cos(−x) = cos x; tan(−x) = −tan x.
4. sin(π − x) = sin x; cos(π − x) = −cos x; sin(π/2 − x) = cos x.

**Worked example.** sin 210° = sin(180° + 30°) = −sin 30° = −½ (III quadrant: sin negative).

**Common errors.** Forgetting the sign after reducing to the first quadrant.

> **🧠 Mnemonic — ASTC signs**
> **All Students Take Coffee**
> A — All positive (I)
> S — Sin (and cosec) positive (II)
> T — Tan (and cot) positive (III)
> C — Cos (and sec) positive (IV)
> *Why it sticks:* read anticlockwise starting from quadrant I.

### 3.5 Identities for sin(x ± y), cos(x ± y)

**Rules**
- sin(x ± y) = sin x cos y ± cos x sin y
- cos(x ± y) = cos x cos y ∓ sin x sin y
- tan(x ± y) = (tan x ± tan y)/(1 ∓ tan x tan y)
- sin²x + cos²x = 1; 1 + tan²x = sec²x; 1 + cot²x = cosec²x
- cos x + cos y = 2 cos((x+y)/2) cos((x−y)/2); sin x + sin y = 2 sin((x+y)/2) cos((x−y)/2)

**Worked example.** sin 75° = sin(45° + 30°) = (1/√2)(√3/2) + (1/√2)(½) = (√3 + 1)/(2√2).

**Common errors.** In cos(x + y) keeping a plus sign between the terms; the sign flips.

> **🧠 Mnemonic — cos(x ± y) sign flip**
> **Cos is Contrary**
> cos(x + y) = cos cos MINUS sin sin; cos(x − y) = cos cos PLUS sin sin.
> sin keeps the sign: sin(x + y) = sin cos PLUS cos sin.
> *Why it sticks:* cosine is "contrary" to its own sign.

### 3.6 Multiple and sub-multiple angles

**Rules**
- sin 2x = 2 sin x cos x = 2 tan x/(1 + tan²x)
- cos 2x = cos²x − sin²x = 2cos²x − 1 = 1 − 2sin²x = (1 − tan²x)/(1 + tan²x)
- tan 2x = 2 tan x/(1 − tan²x)
- sin 3x = 3 sin x − 4 sin³x; cos 3x = 4cos³x − 3 cos x; tan 3x = (3 tan x − tan³x)/(1 − 3tan²x)
- Sub-multiple: sin x = 2 sin(x/2)cos(x/2); cos x = 1 − 2sin²(x/2) = 2cos²(x/2) − 1

**Worked example.** If sin x = 3/5 (x acute), cos x = 4/5, so sin 2x = 2 × 3/5 × 4/5 = 24/25 and cos 2x = 1 − 2 × 9/25 = 7/25.

**Common errors.** Writing sin 2x = 2 sin x; choosing the wrong form of cos 2x for the data.

### 3.7 General solution of trigonometric equations

**Rules**
- sin x = 0 ⇒ x = nπ; cos x = 0 ⇒ x = (2n + 1)π/2; tan x = 0 ⇒ x = nπ.
- sin x = sin y ⇒ x = nπ + (−1)ⁿ y.
- cos x = cos y ⇒ x = 2nπ ± y.
- tan x = tan y ⇒ x = nπ + y. (n ∈ Z)

**Worked example.** Solve sin x = √3/2 = sin(π/3): x = nπ + (−1)ⁿ π/3, n ∈ Z. Principal solutions in [0, 2π): π/3 and 2π/3.

**Common errors.** Giving only the principal value; using 2nπ ± y for sine.

> **🧠 Mnemonic — general solution forms**
> **Sine-Alternates, Cos-Plus-minus, Tan-Plain**
> sin → nπ + (−1)ⁿ y; cos → 2nπ ± y; tan → nπ + y.
> *Why it sticks:* sine zig-zags (−1)ⁿ, cosine is symmetric (±), tangent is simply periodic.

---

## Unit 4 — Complex Numbers and Quadratic Equations

### 4.1 Need for complex numbers

**Definition.** The equation x² + 1 = 0 has no real root, so we define the **imaginary unit** i = √−1 with i² = −1. A **complex number** is z = a + ib, a, b ∈ R; a is the real part, b the imaginary part.

**Key facts**
1. Powers of i repeat: i¹ = i, i² = −1, i³ = −i, i⁴ = 1.
2. iⁿ depends on n mod 4.
3. Real numbers are complex numbers with b = 0.

**Worked example.** i²⁷ = i^(24+3) = i³ = −i.

**Common errors.** Writing √−a × √−b = √ab (it is −√ab for a, b > 0).

> **🧠 Mnemonic — powers of i**
> **i, −1, −i, 1 (I Never Insult Ones)**
> i¹ = i; i² = −1; i³ = −i; i⁴ = 1; then repeat.
> *Why it sticks:* a cycle of four.

### 4.2 Algebraic properties

**Rules**
- (a + ib) + (c + id) = (a + c) + i(b + d)
- (a + ib)(c + id) = (ac − bd) + i(ad + bc)
- Division: multiply numerator and denominator by the conjugate of the denominator.
- Addition and multiplication are commutative, associative and distributive; additive identity 0, multiplicative identity 1; inverse of z is z̄/|z|².
- a + ib = c + id iff a = c and b = d. Complex numbers are not ordered.

**Worked example.** (2 + 3i)/(1 − i) = (2 + 3i)(1 + i)/2 = (2 + 2i + 3i − 3)/2 = (−1 + 5i)/2.

**Common errors.** Sign slip: i² = −1 changes bd's sign in the product; trying "z₁ > z₂".

### 4.3 Argand plane and polar representation

**Definition.** In the **Argand plane**, z = x + iy is the point (x, y); the x-axis is real, the y-axis imaginary. **Polar form**: z = r(cos θ + i sin θ), r = |z|, θ = arg z.

**Key facts**
1. r = √(x² + y²); tan θ = y/x, with the quadrant read from the signs of x and y.
2. Principal argument −π < θ ≤ π.
3. Multiplying complex numbers multiplies moduli and adds arguments.

**Worked example.** z = 1 + i: r = √2, θ = π/4, so z = √2(cos π/4 + i sin π/4).

**Common errors.** Taking θ = tan⁻¹(y/x) without checking the quadrant (e.g. −1 + i has θ = 3π/4).

### 4.4 Modulus and conjugate

**Definition.** For z = a + ib: **modulus** |z| = √(a² + b²); **conjugate** z̄ = a − ib.

**Rules**
- z z̄ = |z|²; z + z̄ = 2a; z − z̄ = 2ib.
- |z₁z₂| = |z₁||z₂|; |z₁/z₂| = |z₁|/|z₂|; |z̄| = |z|.
- conj(z₁ ± z₂) = z̄₁ ± z̄₂; conj(z₁z₂) = z̄₁z̄₂.

**Worked example.** z = 3 − 4i: |z| = 5, z̄ = 3 + 4i, z z̄ = 25.

**Common errors.** Writing |z|² = a² − b²; conjugating the real part too.

### 4.5 Solution of a quadratic equation with complex roots

**Rules.** For ax² + bx + c = 0 (a ≠ 0) the roots are x = (−b ± √(b² − 4ac))/(2a). If the discriminant D = b² − 4ac < 0, then x = (−b ± i√(4ac − b²))/(2a), a conjugate pair.

**Key facts**
1. D > 0: two distinct real roots; D = 0: equal real roots; D < 0: complex conjugate pair.
2. Sum of roots = −b/a; product = c/a.

**Worked example.** x² + x + 1 = 0: D = 1 − 4 = −3, x = (−1 ± i√3)/2.

**Common errors.** Writing √−3 as −√3; forgetting the pair ± i.

> **🧠 Mnemonic — nature of roots**
> **D: Positive Pair, Zero Twin, Negative Imaginary**
> D > 0 — two real, distinct roots
> D = 0 — two equal real roots
> D < 0 — conjugate complex roots
> *Why it sticks:* the sign of D tells the story.

### 4.6 Square root of a complex number

**Definition.** A **square root** of z = a + ib is a complex number x + iy with (x + iy)² = a + ib.

**Key facts**
1. Every non-zero complex number has exactly two square roots, negatives of each other.
2. Equating real and imaginary parts of (x + iy)² = a + ib gives x² − y² = a and 2xy = b.
3. With |z| = √(a² + b²): x² = (|z| + a)/2 and y² = (|z| − a)/2.

**Rules.** √(a + ib) = ±[ √((|z| + a)/2) + i·s·√((|z| − a)/2) ], where s = +1 if b ≥ 0 and s = −1 if b < 0 (the sign of 2xy = b fixes the sign pairing of x and y).

**Worked example.** *Q: Find √(3 + 4i).* *Model answer:* |z| = √(9 + 16) = 5. x² = (5 + 3)/2 = 4 ⇒ x = ±2; y² = (5 − 3)/2 = 1 ⇒ y = ±1. Since b = 4 > 0, x and y have the same sign: √(3 + 4i) = ±(2 + i). Check: (2 + i)² = 4 + 4i − 1 = 3 + 4i.

**Common errors.** Taking x and y of independent signs (xy must have the sign of b); giving only one root; computing |z| as a + b.

> **🧠 Mnemonic — sign pairing in a complex square root**
> **"Same sign if b is positive"**
> b > 0 — x and y have the same sign (both + or both −)
> b < 0 — x and y have opposite signs
> *Why it sticks:* since 2xy = b, the sign of the product xy is the sign of b.

---
## Unit 5 — Linear Inequalities

### 5.1 Algebraic solution of linear inequalities in one variable and graphical representation on the number line

**Definition.** A **linear inequality** in one variable compares linear expressions using <, >, ≤, ≥, e.g. ax + b < c.

**Rules**
1. Adding or subtracting the same number on both sides preserves the sign.
2. Multiplying or dividing by a **positive** number preserves the sign.
3. Multiplying or dividing by a **negative** number **reverses** the sign.
4. Number line: open circle (○) for < or >, filled circle (●) for ≤ or ≥.

**Worked example.** Solve −3x + 2 ≥ 11: −3x ≥ 9, so x ≤ −3 (sign reversed). Solution set (−∞, −3], drawn as a filled dot at −3 with the line shaded leftward.

**Common errors.** Forgetting to reverse the sign when dividing by a negative; wrong dot type.

> **🧠 Mnemonic — the negative flip**
> **Negative = Nasty flip**
> Whenever you multiply or divide by a negative, flip the inequality sign.
> *Why it sticks:* a negative turns the number line around, so the order turns around.

### 5.2 Graphical solution of linear inequalities in two variables

**Definition.** The solution of ax + by + c < 0 (or >, ≤, ≥) is a **half-plane** bounded by the line ax + by + c = 0.

**Rules**
1. Draw the line: dashed for < or >, solid for ≤ or ≥.
2. Test a point not on the line (the origin if possible); if it satisfies the inequality, shade its side, else the other side.

**Worked example.** 2x + 3y ≤ 6: line through (3, 0) and (0, 2), solid. At (0, 0): 0 ≤ 6 true, so shade the origin side.

**Common errors.** Testing a point on the line; using a solid line for a strict inequality.

### 5.3 System of linear inequalities in two variables

**Definition.** A **system** requires all inequalities to hold at once; its solution is the **common (intersection) region** of the individual half-planes.

**Key facts**
1. x ≥ 0, y ≥ 0 restrict to the first quadrant.
2. If the regions do not overlap, there is no solution.

**Worked example.** x + y ≤ 4, x ≥ 0, y ≥ 0: the triangle with vertices (0,0), (4,0), (0,4).

**Common errors.** Shading the union instead of the intersection.

---

## Unit 6 — Permutations and Combinations

### 6.1 Fundamental principle of counting

**Definition.** **Multiplication principle:** if one task can be done in m ways and, following it, a second in n ways, both can be done in m × n ways. **Addition principle:** if either task (not both) can be done, in m or n ways, the total is m + n.

**Worked example.** 3 shirts and 4 trousers give 3 × 4 = 12 outfits. A student picks one book from 5 maths or 6 science books: 5 + 6 = 11.

**Common errors.** Adding where "and" demands multiplication.

> **🧠 Mnemonic — AND/OR**
> **AND multiplies, OR adds**
> Task 1 AND task 2 — multiply; task 1 OR task 2 — add.
> *Why it sticks:* AND is demanding, so the count grows (×); OR is a choice (+).

### 6.2 Factorial

**Definition.** n! = n(n − 1)(n − 2) … 3·2·1 for a positive integer n.

**Key facts**
1. 0! = 1 by definition; 1! = 1.
2. n! = n·(n − 1)!
3. 5! = 120, 6! = 720, 7! = 5040.

**Worked example.** 8!/(6!·2!) = (8 × 7)/2 = 28.

**Common errors.** Writing 0! = 0; expanding (a + b)! as a! + b!.

### 6.3 Permutations — ⁿPᵣ

**Definition.** A **permutation** is an arrangement in which order matters.

**Rules**
- ⁿPᵣ = n!/(n − r)!, 0 ≤ r ≤ n (arranging r of n distinct objects).
- ⁿPₙ = n!; ⁿP₀ = 1; ⁿP₁ = n.

**Worked example.** Number of 3-letter arrangements from 5 distinct letters: ⁵P₃ = 5!/2! = 60.

**Common errors.** Using ⁿCᵣ when order matters.

### 6.4 Permutations with repetition (and identical objects)

**Rules**
- Arrangements of r objects chosen from n with repetition allowed: nʳ.
- Arrangements of n objects of which p are alike of one kind, q alike of another, etc.: n!/(p! q! …).

**Worked example.** Arrangements of the letters of "MISSISSIPPI" (11 letters: I×4, S×4, P×2, M×1): 11!/(4! 4! 2!) = 34650. Four-digit PINs using digits 0–9 with repetition: 10⁴ = 10000.

**Common errors.** Not dividing for repeated letters.

> **🧠 Mnemonic — permutation vs combination**
> **PIN versus Pizza toppings**
> Permutation — order matters, like a PIN or a queue.
> Combination — order does not, like picking toppings or a committee.
> *Why it sticks:* 1-2-3-4 and 4-3-2-1 are different PINs, but pizza toppings are the same.

### 6.5 Combinations — ⁿCᵣ, simple applications and derivation of formulae

**Definition.** A **combination** is a selection in which order does not matter.

**Rules**
- ⁿCᵣ = n!/[r!(n − r)!] = ⁿPᵣ/r!
- Derivation: each combination of r objects can be arranged in r! ways, so ⁿPᵣ = ⁿCᵣ × r!.
- ⁿCᵣ = ⁿC_(n−r); ⁿCᵣ + ⁿC_(r−1) = ⁿ⁺¹Cᵣ; ⁿC₀ = ⁿCₙ = 1.

**Worked example.** A committee of 3 from 5 men and 4 women with exactly 2 women: ⁴C₂ × ⁵C₁ = 6 × 5 = 30.

**Common errors.** Forgetting ⁿCᵣ = ⁿC_(n−r) to shorten work; double-counting selections.

---

## Unit 7 — Binomial Theorem

### 7.1 Statement and proof of the binomial theorem for a positive integral index

**Statement.** For n ∈ N: (a + b)ⁿ = ⁿC₀aⁿ + ⁿC₁aⁿ⁻¹b + ⁿC₂aⁿ⁻²b² + … + ⁿCₙbⁿ.

**Proof (by induction).**
1. For n = 1: (a + b)¹ = ¹C₀a + ¹C₁b, true.
2. Assume true for n = k. Multiply both sides by (a + b).
3. Collecting like powers and using ᵏCᵣ + ᵏC_(r−1) = ᵏ⁺¹Cᵣ gives the expansion for k + 1. Hence true for all n ∈ N.

**Key facts**
1. n + 1 terms; powers of a fall, of b rise; sum of powers is n in every term.
2. (a − b)ⁿ alternates signs; sum of all coefficients = 2ⁿ.

**Worked example.** (x + 2)³ = x³ + 3·x²·2 + 3·x·4 + 8 = x³ + 6x² + 12x + 8.

**Common errors.** Dropping the signs in (a − b)ⁿ; wrong number of terms.

### 7.2 Pascal's triangle

**Definition.** A triangular array whose nth row (n = 0, 1, 2, …) lists the coefficients of (a + b)ⁿ; each entry is the sum of the two above it.

**Key facts**
1. Rows: 1; 1 1; 1 2 1; 1 3 3 1; 1 4 6 4 1; 1 5 10 10 5 1.
2. Row n sums to 2ⁿ and is symmetric.

**Worked example.** (a + b)⁴ = a⁴ + 4a³b + 6a²b² + 4ab³ + b⁴ (row 4).

**Common errors.** Starting the row count at 1 instead of 0.

> **🧠 Mnemonic — Pascal rule**
> **Each is the sum of the two shoulders above**
> Entry = left shoulder + right shoulder; the edges are always 1.
> *Why it sticks:* picture a person whose height is the sum of the two shoulders above.

### 7.3 General and middle terms

**Rules**
- General term of (a + b)ⁿ: T_(r+1) = ⁿCᵣ aⁿ⁻ʳ bʳ.
- n even: one middle term, T_(n/2 + 1).
- n odd: two middle terms, T_((n+1)/2) and T_((n+3)/2).

**Worked example.** Fourth term of (x + 2y)⁶: T₄ = ⁶C₃ x³(2y)³ = 20 · 8 x³y³ = 160x³y³. Middle term of (1 + x)⁸ is T₅ = ⁸C₄x⁴ = 70x⁴.

**Common errors.** Using T_r in place of T_(r+1); the wrong middle-term formula for odd n.

> **🧠 Mnemonic — which term**
> **r plus one**
> The term with bʳ is the (r + 1)th term.
> *Why it sticks:* counting starts at r = 0, so the first term is T₁.

### 7.4 Simple applications

**Key facts.** The theorem gives quick approximations and divisibility results.

**Worked example.** (1.01)⁵ ≈ 1 + 5(0.01) + 10(0.0001) = 1.051. Divisibility: 11⁹ − 1 is divisible by 10 since (1 + 10)⁹ − 1 = 10(9 + …).
Coefficient of x⁴ in (1 + x)⁷ = ⁷C₄ = 35.

**Common errors.** Ignoring higher terms when the required accuracy needs them.

---

## Unit 8 — Sequences and Series

### 8.1 Sequence and series

**Definition.** A **sequence** is a function from N to R, written a₁, a₂, …, aₙ, …. A **series** is the sum a₁ + a₂ + … of its terms.

**Key facts**
1. Finite or infinite; the general term aₙ defines the sequence.
2. Fibonacci: a₁ = a₂ = 1, aₙ = aₙ₋₁ + aₙ₋₂.

**Worked example.** aₙ = 2n + 1 gives 3, 5, 7, …; the series is 3 + 5 + 7 + ….

**Common errors.** Calling the sequence and its sum by the same name.

### 8.2 Arithmetic progression — nth term and sum

**Definition.** An **AP** has constant common difference d = aₙ₊₁ − aₙ.

**Rules**
- aₙ = a + (n − 1)d
- Sₙ = (n/2)[2a + (n − 1)d] = (n/2)(a + l), l = last term.
- Three terms in AP: a − d, a, a + d.

**Worked example.** AP 3, 7, 11, …: a₁₀ = 3 + 9 × 4 = 39; S₁₀ = 5(3 + 39) = 210.

**Common errors.** Using n instead of (n − 1) in aₙ; using d = a₂ + a₁.

### 8.3 Arithmetic mean

**Definition.** The AM of a and b is A = (a + b)/2; for n numbers it is their sum divided by n.

**Key facts**
1. A is the term that makes a, A, b an AP.
2. n arithmetic means between a and b: common difference d = (b − a)/(n + 1).

**Worked example.** Insert 3 AMs between 2 and 18: d = 16/4 = 4, so 2, 6, 10, 14, 18.

**Common errors.** Dividing by n instead of (n + 1) for d.

### 8.4 Geometric progression — nth term and sum of n terms

**Definition.** A **GP** has constant common ratio r = aₙ₊₁/aₙ.

**Rules**
- aₙ = a rⁿ⁻¹
- Sₙ = a(rⁿ − 1)/(r − 1) for r ≠ 1 (or a(1 − rⁿ)/(1 − r)); Sₙ = na if r = 1.

**Worked example.** GP 2, 6, 18, …: a₅ = 2 × 3⁴ = 162; S₅ = 2(3⁵ − 1)/2 = 242.

**Common errors.** Using Sₙ with r < 1 as a(rⁿ − 1)/(r − 1) and then mis-signing; confusing d and r.

### 8.5 Sum of an infinite GP

**Rules.** If |r| < 1, S∞ = a/(1 − r). If |r| ≥ 1, the sum does not exist (diverges).

**Worked example.** 1 + ½ + ¼ + … = 1/(1 − ½) = 2. Recurring decimal 0.333… = 0.3/(1 − 0.1) = 1/3.

**Common errors.** Applying the formula when |r| ≥ 1.

### 8.6 Geometric mean

**Definition.** The GM of positive a and b is G = √(ab); of n numbers, the nth root of their product.

**Key facts**
1. a, G, b are in GP.
2. n GMs between a and b: ratio r = (b/a)^(1/(n+1)).

**Worked example.** GM of 4 and 9 is √36 = 6. Insert 2 GMs between 3 and 24: r³ = 8, r = 2, giving 3, 6, 12, 24.

**Common errors.** Applying GM to negative numbers.

### 8.7 Relation between AM and GM

**Rule.** For positive a, b: AM ≥ GM, i.e. (a + b)/2 ≥ √(ab), with equality iff a = b. Also G² = A·H for harmonic mean H.

**Proof.** (√a − √b)² ≥ 0 ⇒ a + b ≥ 2√(ab).

**Worked example.** a = 2, b = 8: AM = 5, GM = 4, so 5 ≥ 4.

**Common errors.** Reversing the inequality; using it for negative numbers.

> **🧠 Mnemonic — AM vs GM**
> **A-M ≥ G-M: Always Mightier**
> The Arithmetic Mean is always at least the Geometric Mean; they are equal only when the numbers are equal.
> *Why it sticks:* Add first (bigger), Multiply-root second (smaller).

---

## Unit 9 — Straight Lines

### 9.1 Slope of a line and angle between two lines

**Definition.** Slope m = tan θ, θ = inclination (angle from the positive x-axis, anticlockwise). Through (x₁, y₁), (x₂, y₂): m = (y₂ − y₁)/(x₂ − x₁).

**Rules**
- Parallel: m₁ = m₂. Perpendicular: m₁m₂ = −1.
- Angle between lines: tan θ = |(m₂ − m₁)/(1 + m₁m₂)|.
- Vertical line: slope undefined; horizontal: slope 0.

**Worked example.** Lines of slopes 1 and 3: tan θ = |(3 − 1)/(1 + 3)| = ½, θ = tan⁻¹(½).

**Common errors.** Dropping the modulus; mishandling vertical lines.

### 9.2 Forms of the equation of a line

**Rules**
- Horizontal/vertical: y = b; x = a.
- **Point-slope:** y − y₁ = m(x − x₁)
- **Two-point:** y − y₁ = [(y₂ − y₁)/(x₂ − x₁)](x − x₁)
- **Slope-intercept:** y = mx + c
- **Intercept:** x/a + y/b = 1
- **Normal:** x cos ω + y sin ω = p (p = perpendicular distance from the origin, ω = angle the normal makes with the +x axis)

**Worked example.** Line through (1, 2) and (3, 6): slope 2; y − 2 = 2(x − 1), i.e. y = 2x.

**Common errors.** Using the intercept form for a line through the origin.

> **🧠 Mnemonic — forms of a line**
> **PTSIN**
> P — Point-slope
> T — Two-point
> S — Slope-intercept
> I — Intercept
> N — Normal
> *Why it sticks:* "pins" — five pins hold a line in place.

### 9.3 General equation of a line

**Rules.** Ax + By + C = 0 (A, B not both zero). Slope = −A/B; x-intercept = −C/A; y-intercept = −C/B.

**Key facts.** Conversions: slope-intercept y = (−A/B)x − C/B; intercept form x/(−C/A) + y/(−C/B) = 1; normal form divides by ±√(A² + B²).

**Worked example.** 3x + 4y = 12 → x/4 + y/3 = 1, intercepts 4 and 3; slope −3/4.

**Common errors.** Sign errors in intercepts.

### 9.4 Distance of a point from a line

**Rule.** Distance of (x₁, y₁) from Ax + By + C = 0: d = |Ax₁ + By₁ + C|/√(A² + B²).

**Worked example.** Distance of (3, 4) from 3x + 4y − 10 = 0: |9 + 16 − 10|/5 = 3.

**Common errors.** Omitting the modulus or the square root.

### 9.5 Distance between parallel lines

**Rule.** For Ax + By + C₁ = 0 and Ax + By + C₂ = 0 (same A, B): d = |C₁ − C₂|/√(A² + B²).

**Worked example.** 3x + 4y + 5 = 0 and 3x + 4y − 10 = 0: d = 15/5 = 3.

**Common errors.** Using unequal coefficients A, B before making them identical.

### 9.6 Recall of two-dimensional coordinate geometry

**Definition.** In the **Cartesian plane** the position of a point is given by an ordered pair (x, y), its signed distances from the y-axis and x-axis; the axes divide the plane into four quadrants.

**Key facts**
1. Distance between P(x₁, y₁) and Q(x₂, y₂): PQ = √[(x₂ − x₁)² + (y₂ − y₁)²].
2. Section formula (internal, ratio m : n): ((m x₂ + n x₁)/(m + n), (m y₂ + n y₁)/(m + n)); midpoint when m = n.
3. Centroid of a triangle: ((x₁ + x₂ + x₃)/3, (y₁ + y₂ + y₃)/3).
4. Area of triangle: ½ |x₁(y₂ − y₃) + x₂(y₃ − y₁) + x₃(y₁ − y₂)|; three points are collinear if this area is 0.
5. Signs by quadrant: I (+, +), II (−, +), III (−, −), IV (+, −).

**Worked example.** *Q: Find the distance between (1, 2) and (4, 6) and the area of the triangle (0, 0), (4, 0), (0, 3).* *Model answer:* d = √(3² + 4²) = 5. Area = ½|0 + 4(3 − 0) + 0| = ½ × 12 = 6 square units.

**Common errors.** Forgetting the modulus in the area formula; swapping x and y; mixing up the order (m : n) in the section formula.

> **🧠 Mnemonic — signs of (x, y) in the four quadrants**
> **"Plus-Plus, Minus-Plus, Minus-Minus, Plus-Minus"**
> I — (+, +)
> II — (−, +)
> III — (−, −)
> IV — (+, −)
> *Why it sticks:* counter-clockwise from the top right, only the sign of the first or second coordinate changes at a time.

---
## Unit 10 — Conic Sections

### 10.1 Sections of a cone — circle, ellipse, parabola, hyperbola

**Definition.** **Conic sections** are curves obtained by cutting a double right circular cone with a plane.

**Key facts**
1. Plane perpendicular to the axis: **circle**.
2. Plane tilted, cutting one nappe completely: **ellipse**.
3. Plane parallel to a generator: **parabola**.
4. Plane cutting both nappes: **hyperbola**.
5. Eccentricity e: circle e = 0; ellipse 0 < e < 1; parabola e = 1; hyperbola e > 1.

**Worked example.** A plane parallel to the slant side gives a parabola, e = 1.

**Common errors.** Mixing the parabola and hyperbola cases.

> **🧠 Mnemonic — eccentricity ladder**
> **0, <1, 1, >1: Circle, Ellipse, Parabola, Hyperbola**
> e = 0 circle; e < 1 ellipse; e = 1 parabola; e > 1 hyperbola.
> *Why it sticks:* the conics are listed in increasing eccentricity, CEPH.

### 10.2 Equation of a circle

**Definition.** A **circle** is the set of points at a fixed distance (radius r) from a fixed point (centre).

**Rules**
- Centre (h, k), radius r: (x − h)² + (y − k)² = r².
- Centre origin: x² + y² = r².
- General: x² + y² + 2gx + 2fy + c = 0, centre (−g, −f), r = √(g² + f² − c).

**Worked example.** x² + y² − 6x + 4y − 12 = 0: centre (3, −2); r = √(9 + 4 + 12) = 5.

**Common errors.** Sign of the centre coordinates; forgetting the square root in r.

### 10.3 Parabola — standard equation and properties

**Definition.** A **parabola** is the locus of a point equidistant from a fixed point (focus) and a fixed line (directrix).

**Rules (vertex at origin)**
| Equation | Focus | Directrix | Axis | Latus rectum |
|---|---|---|---|---|
| y² = 4ax | (a, 0) | x = −a | x-axis | 4a |
| y² = −4ax | (−a, 0) | x = a | x-axis | 4a |
| x² = 4ay | (0, a) | y = −a | y-axis | 4a |
| x² = −4ay | (0, −a) | y = a | y-axis | 4a |

**Worked example.** y² = 12x: 4a = 12, a = 3; focus (3, 0); directrix x = −3; latus rectum 12.

**Common errors.** Reading the latus rectum as a instead of 4a.

### 10.4 Ellipse — standard equation and properties

**Definition.** An **ellipse** is the locus of a point whose distances from two fixed points (foci) add to a constant 2a.

**Rules.** x²/a² + y²/b² = 1 (a > b): major axis along x; b² = a²(1 − e²), c² = a² − b² where foci (±c, 0); e = c/a; major axis length 2a, minor 2b; latus rectum 2b²/a. If b > a the major axis is along y.

**Worked example.** x²/25 + y²/16 = 1: a = 5, b = 4, c = 3; foci (±3, 0); e = 3/5; latus rectum 32/5.

**Common errors.** Using c² = a² + b² (that is the hyperbola).

### 10.5 Hyperbola — standard equation and properties

**Definition.** A **hyperbola** is the locus of a point whose distances from two fixed points differ by a constant 2a.

**Rules.** x²/a² − y²/b² = 1: foci (±c, 0), c² = a² + b²; e = c/a > 1; transverse axis 2a, conjugate axis 2b; latus rectum 2b²/a. Interchanging x and y gives y²/a² − x²/b² = 1.

**Worked example.** x²/9 − y²/16 = 1: a = 3, b = 4, c = 5; foci (±5, 0); e = 5/3.

**Common errors.** Confusing c² = a² − b² (ellipse) with c² = a² + b² (hyperbola).

> **🧠 Mnemonic — the c² relations**
> **Ellipse Minus, Hyperbola Plus**
> Ellipse: c² = a² − b². Hyperbola: c² = a² + b².
> *Why it sticks:* the hyperbola is the one that goes to infinity, so it adds.

### 10.6 Degenerate conics

**Definition.** A **degenerate conic** results when the cutting plane passes through the vertex of the cone.

**Key facts**
1. Plane through the vertex meeting only it: a **point** (degenerate circle or ellipse).
2. Plane containing a generator: a **straight line** (degenerate parabola).
3. Plane through the vertex cutting both nappes: a **pair of intersecting lines** (degenerate hyperbola).

**Worked example.** x² − y² = 0 is the pair of lines y = x and y = −x.

**Common errors.** Calling a pair of lines a hyperbola.

---

## Unit 11 — Introduction to Three-Dimensional Geometry

### 11.1 Coordinate axes and planes in space

**Definition.** Three mutually perpendicular lines x, y, z meet at the origin O; they form the **coordinate axes**. The **coordinate planes** XY, YZ, ZX divide space into **eight octants**.

**Key facts**
1. XY-plane: z = 0; YZ-plane: x = 0; ZX-plane: y = 0.
2. Right-handed system is the standard convention.

**Worked example.** (2, −1, 3) lies in the octant where x > 0, y < 0, z > 0.

**Common errors.** Calling the octants "quadrants".

### 11.2 Coordinates of a point

**Key facts**
1. A point P is written (x, y, z): signed perpendicular distances from the YZ, ZX and XY planes.
2. Points on the x-axis: (x, 0, 0); on the xy-plane: (x, y, 0).

**Worked example.** Distance of (3, 4, 5) from the xy-plane is 5, from the yz-plane 3, from the zx-plane 4.

**Common errors.** Mixing which coordinate is the distance from which plane.

### 11.3 Distance between two points

**Rule.** PQ = √[(x₂ − x₁)² + (y₂ − y₁)² + (z₂ − z₁)²]; distance from origin √(x² + y² + z²).

**Worked example.** (1, 2, 3) and (4, 6, 15): √(9 + 16 + 144) = √169 = 13.

**Common errors.** Omitting the z-term.

### 11.4 Section formula

**Rules**
- Internal division in ratio m : n: ((mx₂ + nx₁)/(m + n), (my₂ + ny₁)/(m + n), (mz₂ + nz₁)/(m + n)).
- External: replace n by −n (m ≠ n).
- Midpoint: m = n = 1, coordinates ((x₁ + x₂)/2, …).
- Centroid of a triangle: average of the three vertices.

**Worked example.** Point dividing (1, −2, 3) and (4, 7, −3) in 1 : 2: ((1·4 + 2·1)/3, (1·7 + 2·(−2))/3, (1·(−3) + 2·3)/3) = (2, 1, 1).

**Common errors.** Crossing the ratio terms (m with x₁).

---

## Unit 12 — Limits and Derivatives

### 12.1 Intuitive idea of a limit

**Definition.** lim_(x→a) f(x) = L if f(x) can be made as close to L as desired by taking x close enough to a (x ≠ a). Limit exists iff left-hand limit = right-hand limit.

**Rules (algebra of limits)**
- lim (f ± g) = lim f ± lim g; lim (fg) = lim f · lim g; lim (f/g) = lim f/lim g (lim g ≠ 0); lim (cf) = c lim f.

**Worked example.** lim_(x→2) (x² − 4)/(x − 2) = lim (x + 2) = 4 (cancel the common factor).

**Common errors.** Substituting and stopping at 0/0; ignoring one-sided limits.

### 12.2 Limits of polynomial and rational functions

**Rules**
- Polynomial: lim_(x→a) p(x) = p(a).
- Rational: lim p(x)/q(x) = p(a)/q(a) if q(a) ≠ 0; if 0/0, factorise and cancel.
- lim_(x→a) (xⁿ − aⁿ)/(x − a) = n aⁿ⁻¹.

**Worked example.** lim_(x→1) (x³ − 1)/(x − 1) = 3(1)² = 3.

**Common errors.** Treating 0/0 as 0 or as undefined without simplifying.

### 12.3 Limits of trigonometric functions

**Rules**
- lim_(x→0) sin x/x = 1; lim_(x→0) tan x/x = 1; lim_(x→0) (1 − cos x)/x = 0.
- lim_(x→0) sin(kx)/x = k. (x in radians.)

**Worked example.** lim_(x→0) sin 3x/(5x) = (3/5)·lim sin 3x/(3x) = 3/5.

**Common errors.** Using the result in degrees; using sin x/x = 1 when x does not tend to 0.

> **🧠 Mnemonic — standard limits**
> **Sine, Tangent, One; Cosine, Zero**
> sin x/x → 1; tan x/x → 1; (1 − cos x)/x → 0.
> *Why it sticks:* "sine over x is one" is the key; cosine's deficit gives zero.

### 12.4 Limits of exponential and logarithmic functions

**Rules**
- lim_(x→0) (eˣ − 1)/x = 1; lim_(x→0) (aˣ − 1)/x = loge a.
- lim_(x→0) log(1 + x)/x = 1.
- e = lim_(n→∞) (1 + 1/n)ⁿ ≈ 2.718.

**Worked example.** lim_(x→0) (e^(2x) − 1)/x = 2 · lim (e^(2x) − 1)/(2x) = 2.

**Common errors.** Forgetting the scaling factor.

### 12.5 Derivative as rate of change and geometrically

**Definition.** f′(x) = lim_(h→0) [f(x + h) − f(x)]/h, if it exists.

**Key facts**
1. **Rate of change:** dy/dx is the instantaneous rate of change of y with respect to x.
2. **Geometric:** f′(a) is the slope of the tangent to y = f(x) at x = a.
3. Differentiable ⇒ continuous (the converse is false, e.g. |x| at 0).

**Worked example.** f(x) = x²: f′(x) = lim (2xh + h²)/h = 2x. Tangent slope at x = 3 is 6.

**Common errors.** Cancelling h before simplifying the numerator.

### 12.6 Algebra of derivatives

**Rules**
- (u ± v)′ = u′ ± v′
- (uv)′ = u′v + uv′ (product rule)
- (u/v)′ = (u′v − uv′)/v² (quotient rule, v ≠ 0)
- (cu)′ = cu′

**Worked example.** d/dx[x² sin x] = 2x sin x + x² cos x.

**Common errors.** Writing (uv)′ = u′v′.

> **🧠 Mnemonic — quotient rule**
> **Low d-High minus High d-Low, over Low squared**
> (u/v)′ = (v·u′ − u·v′)/v², numerator = bottom × d(top) − top × d(bottom).
> *Why it sticks:* a chant — "low d high minus high d low, over the square of what's below".

### 12.7 Derivatives of polynomial and trigonometric functions

**Rules**
- d/dx(xⁿ) = n xⁿ⁻¹; d/dx(c) = 0.
- (sin x)′ = cos x; (cos x)′ = −sin x; (tan x)′ = sec²x; (cot x)′ = −cosec²x; (sec x)′ = sec x tan x; (cosec x)′ = −cosec x cot x.

**Worked example.** d/dx(3x⁴ − 5x + 2 − cos x) = 12x³ − 5 + sin x.

**Common errors.** Forgetting the minus sign for the "co-" functions.

> **🧠 Mnemonic — "co-" means minus**
> **Co-functions are Cranky (negative)**
> Derivatives of cos, cot and cosec each carry a minus sign.
> *Why it sticks:* every function starting with "co" is negative when differentiated.

### 12.8 The derivative from first principles

**Definition.** The **derivative** of f at x is f′(x) = lim_{h→0} [f(x + h) − f(x)]/h, provided the limit exists; it is the instantaneous rate of change of f and the slope of the tangent to y = f(x) at that point.

**Key facts**
1. The quotient [f(x + h) − f(x)]/h is the slope of the secant through (x, f(x)) and (x + h, f(x + h)); as h → 0 the secant becomes the tangent.
2. Using standard limits: lim_{h→0} (sin h)/h = 1 and lim_{h→0} (cos h − 1)/h = 0.
3. Four-step method: write f(x + h); subtract f(x); divide by h and simplify; take the limit.

**Worked example.** *Q: Differentiate f(x) = x² from first principles.* *Model answer:* [ (x + h)² − x² ]/h = (2xh + h²)/h = 2x + h → 2x as h → 0. So f′(x) = 2x. For f(x) = sin x: [sin(x + h) − sin x]/h = cos x·(sin h/h) + sin x·(cos h − 1)/h → cos x·1 + sin x·0 = cos x.

**Common errors.** Cancelling h before simplifying the numerator; substituting h = 0 too early (giving 0/0); omitting the limit sign at intermediate steps.

> **🧠 Mnemonic — first-principles recipe**
> **PSDL**
> P — Plug in x + h
> S — Subtract f(x)
> D — Divide by h and simplify
> L — take the Limit as h → 0
> *Why it sticks:* four steps in the order you write them.

---

## Unit 13 — Statistics

### 13.1 Measures of dispersion — range

**Definition.** **Dispersion** measures how spread out data are. **Range** = largest value − smallest value; coefficient of range = (L − S)/(L + S).

**Worked example.** Data 5, 9, 12, 20, 25: range = 25 − 5 = 20.

**Common errors.** Range depends only on two values, so it is sensitive to outliers.

### 13.2 Mean deviation

**Rules**
- About a (mean or median): M.D.(a) = Σ|xᵢ − a|/n for ungrouped data.
- Grouped (discrete/continuous): M.D.(a) = Σfᵢ|xᵢ − a|/Σfᵢ, using class marks for continuous data.
- Coefficient = M.D./(mean or median).

**Worked example.** 2, 4, 6, 8, 10 (mean 6): deviations 4, 2, 0, 2, 4; M.D. = 12/5 = 2.4.

**Common errors.** Dropping the modulus (the deviations then sum to zero).

### 13.3 Variance and standard deviation (ungrouped data)

**Rules**
- σ² = Σ(xᵢ − x̄)²/n = Σxᵢ²/n − (x̄)²
- σ = √σ²

**Worked example.** 2, 4, 6, 8, 10: x̄ = 6; squared deviations 16 + 4 + 0 + 4 + 16 = 40; σ² = 8; σ = 2√2 ≈ 2.83.

**Common errors.** Reporting variance as standard deviation; dividing by n − 1 (NCERT uses n).

### 13.4 Variance and standard deviation (grouped data)

**Rules**
- Discrete frequency: σ² = Σfᵢ(xᵢ − x̄)²/N, N = Σfᵢ.
- Step-deviation: σ² = h²/N² [NΣfᵢyᵢ² − (Σfᵢyᵢ)²], where yᵢ = (xᵢ − A)/h.

**Worked example.** x: 2, 4 with f: 1, 3. N = 4; x̄ = (2 + 12)/4 = 3.5; σ² = [1(1.5)² + 3(0.5)²]/4 = (2.25 + 0.75)/4 = 0.75.

**Common errors.** Using class limits instead of class marks; forgetting h².

> **🧠 Mnemonic — variance shortcut**
> **Mean of Squares minus Square of Mean**
> σ² = (Σx²/n) − (x̄)².
> *Why it sticks:* the order of words matches the order of operations.

### 13.5 Analysis of frequency distributions with equal means but different variances

**Definition.** Coefficient of variation C.V. = (σ/x̄) × 100 compares variability.

**Key facts**
1. For equal means, the series with smaller σ (or C.V.) is more consistent; larger C.V. is more variable.
2. Adding a constant to all items leaves σ unchanged; multiplying by k multiplies σ by |k|.

**Worked example.** Series A: mean 50, σ = 5, C.V. = 10%. Series B: mean 50, σ = 8, C.V. = 16%. A is more consistent.

**Common errors.** Comparing standard deviations directly when means differ.

---

## Unit 14 — Probability

### 14.1 Random experiments, outcomes and sample space

**Definition.** A **random experiment** has more than one possible outcome and the result cannot be predicted in advance. The **sample space** S is the set of all possible outcomes; each element is a sample point.

**Worked example.** Two coins: S = {HH, HT, TH, TT}, n(S) = 4. Rolling one die: S = {1,…,6}.

**Common errors.** Treating HT and TH as the same outcome.

### 14.2 Events — occurrence, exhaustive, mutually exclusive

**Definition.** An **event** is a subset of S.

**Key facts**
1. **Occurrence:** event E occurs if the outcome lies in E.
2. Simple (one outcome) and compound events; impossible event ∅; sure event S.
3. **Mutually exclusive:** A ∩ B = ∅. **Exhaustive:** A₁ ∪ A₂ ∪ … = S.
4. "Not A" = A′; "A or B" = A ∪ B; "A and B" = A ∩ B.

**Worked example.** Die: A = even = {2,4,6}, B = odd = {1,3,5} are mutually exclusive and exhaustive.

**Common errors.** Calling every pair of events that cannot both occur "exhaustive".

> **🧠 Mnemonic — exclusive vs exhaustive**
> **Exclusive = No overlap; Exhaustive = No gaps**
> Mutually exclusive — events do not overlap (∩ = ∅).
> Exhaustive — events cover everything (∪ = S).
> *Why it sticks:* "ex-clusive" excludes each other; "ex-haustive" exhausts the sample space.

### 14.3 Axiomatic probability

**Rules.** Probability P assigns to each outcome a number such that
1. 0 ≤ P(ωᵢ) ≤ 1;
2. ΣP(ωᵢ) = 1 over the sample space;
3. for mutually exclusive A, B: P(A ∪ B) = P(A) + P(B).
For equally likely outcomes P(E) = n(E)/n(S).

**Worked example.** Die: P(even) = 3/6 = ½.

**Common errors.** Applying n(E)/n(S) when outcomes are not equally likely.

### 14.4 Probability of an event, of "not", "and", "or"

**Rules**
- P(not A) = P(A′) = 1 − P(A)
- P(A or B) = P(A ∪ B) = P(A) + P(B) − P(A ∩ B)
- P(A and B) = P(A ∩ B)
- Mutually exclusive: P(A ∩ B) = 0
- P(∅) = 0; P(S) = 1.

**Worked example.** P(A) = 0.5, P(B) = 0.4, P(A ∩ B) = 0.2. P(A ∪ B) = 0.7; P(neither) = 0.3.

**Common errors.** Not subtracting the overlap; computing P(A ∩ B) as P(A)P(B) without independence.

> **🧠 Mnemonic — OR rule**
> **Add, then take away the double count**
> P(A ∪ B) = P(A) + P(B) − P(A ∩ B).
> *Why it sticks:* the overlap is counted twice when you add, so remove it once.

### 14.5 Connection with the set-theoretic approach

**Key facts**
1. Event language maps to set language: "A or B" ↔ A ∪ B; "A and B" ↔ A ∩ B; "not A" ↔ A′; "A but not B" ↔ A − B.
2. Sample space ↔ universal set; impossible event ↔ empty set.
3. De Morgan's laws carry over: (A ∪ B)′ = A′ ∩ B′.

**Worked example.** "Neither A nor B" = A′ ∩ B′ = (A ∪ B)′, so its probability is 1 − P(A ∪ B).

**Common errors.** Confusing "A but not B" (A − B) with "not A and B".

> ⚠️ Unverified — NCERT rationalisation (2023 onwards) trimmed parts of Sets, Sequences, Straight Lines and Probability; whether DPUE has adopted this is unconfirmed. These notes follow the fuller pre-rationalisation content base used in the syllabus table.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | standard number sets in order of inclusion | N Z Q R | N — Natural numbers; Z — Zahlen (integers); Q — Quotient (rationals); R — Real numbers |
| 2 | number of subsets | TWO to the n | Each element has two choices: IN the subset or OUT.; n elements, 2 choices each: 2 × 2 × … × 2 = 2ⁿ. |
| 3 | De Morgan's laws | BREAK the bar, CHANGE the sign | Break the bar over the bracket, and flip ∪ to ∩ (or ∩ to ∪). |
| 4 | domain vs range | D-I-F-R: Domain In First, Range second | Domain — all first coordinates (inputs); Range — all second coordinates that are actually hit (outputs) |
| 5 | the nine standard real functions | I CAN PRe MoSt GEL | I — Identity; C — Constant; P — Polynomial; R — Rational; Mo — Modulus; S — Signum; G — Greatest integer; E — Exponential; L — Logarithmic |
| 6 | common conversions | 30-45-60 = π/6, π/4, π/3 | 30° = π/6; 45° = π/4; 60° = π/3; 90° = π/2. |
| 7 | sine values at 0, 30, 45, 60, 90 | 0-1-2-3-4 under a root over 2 | sin = √0/2, √1/2, √2/2, √3/2, √4/2 = 0, ½, 1/√2, √3/2, 1. |
| 8 | ASTC signs | All Students Take Coffee | A — All positive (I); S — Sin (and cosec) positive (II); T — Tan (and cot) positive (III); C — Cos (and sec) positive (IV) |
| 9 | cos(x ± y) sign flip | Cos is Contrary | cos(x + y) = cos cos MINUS sin sin; cos(x − y) = cos cos PLUS sin sin.; sin keeps the sign: sin(x + y) = sin cos PLUS cos sin. |
| 10 | general solution forms | Sine-Alternates, Cos-Plus-minus, Tan-Plain | sin → nπ + (−1)ⁿ y; cos → 2nπ ± y; tan → nπ + y. |
| 11 | powers of i | i, −1, −i, 1 (I Never Insult Ones) | i¹ = i; i² = −1; i³ = −i; i⁴ = 1; then repeat. |
| 12 | nature of roots | D: Positive Pair, Zero Twin, Negative Imaginary | D > 0 — two real, distinct roots; D = 0 — two equal real roots; D < 0 — conjugate complex roots |
| 13 | the negative flip | Negative = Nasty flip | Whenever you multiply or divide by a negative, flip the inequality sign. |
| 14 | AND/OR | AND multiplies, OR adds | Task 1 AND task 2 — multiply; task 1 OR task 2 — add. |
| 15 | permutation vs combination | PIN versus Pizza toppings | Permutation — order matters, like a PIN or a queue.; Combination — order does not, like picking toppings or a committee. |
| 16 | Pascal rule | Each is the sum of the two shoulders above | Entry = left shoulder + right shoulder; the edges are always 1. |
| 17 | which term | r plus one | The term with bʳ is the (r + 1)th term. |
| 18 | AM vs GM | A-M ≥ G-M: Always Mightier | The Arithmetic Mean is always at least the Geometric Mean; they are equal only when the numbers are equal. |
| 19 | forms of a line | PTSIN | P — Point-slope; T — Two-point; S — Slope-intercept; I — Intercept; N — Normal |
| 20 | eccentricity ladder | 0, <1, 1, >1: Circle, Ellipse, Parabola, Hyperbola | e = 0 circle; e < 1 ellipse; e = 1 parabola; e > 1 hyperbola. |
| 21 | the c² relations | Ellipse Minus, Hyperbola Plus | Ellipse: c² = a² − b². Hyperbola: c² = a² + b². |
| 22 | standard limits | Sine, Tangent, One; Cosine, Zero | sin x/x → 1; tan x/x → 1; (1 − cos x)/x → 0. |
| 23 | quotient rule | Low d-High minus High d-Low, over Low squared | (u/v)′ = (v·u′ − u·v′)/v², numerator = bottom × d(top) − top × d(bottom). |
| 24 | "co-" means minus | Co-functions are Cranky (negative) | Derivatives of cos, cot and cosec each carry a minus sign. |
| 25 | variance shortcut | Mean of Squares minus Square of Mean | σ² = (Σx²/n) − (x̄)². |
| 26 | exclusive vs exhaustive | Exclusive = No overlap; Exhaustive = No gaps | Mutually exclusive — events do not overlap (∩ = ∅).; Exhaustive — events cover everything (∪ = S). |
| 27 | OR rule | Add, then take away the double count | P(A ∪ B) = P(A) + P(B) − P(A ∩ B). |
| 28 | sign rule for √(a + ib) | "Same sign if b is positive" | If b > 0, x and y share a sign; if b < 0 they have opposite signs (from 2xy = b) |
| 29 | quadrant signs | "Plus-Plus, Minus-Plus, Minus-Minus, Plus-Minus" | I (+,+); II (−,+); III (−,−); IV (+,−), going counter-clockwise |
| 30 | steps to differentiate from first principles | PSDL | P — Plug in x + h; S — Subtract f(x); D — Divide by h and simplify; L — take the Limit as h → 0 |

---

## Sources

- Parent syllabi: `../KA_Class-11_Science-PCM.md` §3.3 (Karnataka DPUE) and `../KA_Class-11_Science-PCB.md` §3.4; adapted from the sibling Jammu & Kashmir Mathematics notes on the same NCERT base, then checked against the table and extended
- NCERT, *Mathematics*, Class XI (Part I, current edition): <https://ncert.nic.in/textbook.php>
