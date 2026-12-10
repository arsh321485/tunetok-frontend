---
notes_for: school|NL|Class-11|Science-PCM
board: NBSE
level: Class 11 (Senior Secondary)
subject: Mathematics
textbook: Mathematics for Class XI (Bharati Bhawan); reference NCERT Mathematics Class XI
session: 2026-27
mnemonic_count: 30
last_written: 2026-10-12
---

# NBSE Class 11 Science (PCM) — Mathematics: Complete Study Notes

*Based on the syllabus in `../NL_Class-11_Science-PCM.md` §3.3 · Textbook: **Mathematics for Class XI**, Bharati Bhawan · Reference: NCERT Mathematics Class XI · Theory 80 marks, 3 hours*

## How to use these notes

The syllabus fixes five units (Sets and Functions 23, Algebra 27, Coordinate Geometry 12, Calculus 6, Statistics and Probability 12) and a long schedule of deleted contents. Each unit below is split into named sub-topics, in textbook order, each with its own heading. Every sub-topic gives the definition, key facts, rules, a worked example with arithmetic, common errors and, where there is a list or sequence, a memory trigger marked "Mnemonic". All mnemonics are collected in the table at the end.

> ⚠️ Unverified — The syllabus file names units and deleted chapters but does not list each sub-topic, and it does not give Bharati Bhawan chapter titles for the retained chapters. The sub-topic split below follows the standard NCERT/Bharati Bhawan Class XI sequence for the retained content. Check against your school's copy of the textbook.

### 0.1 Deleted contents — do not study for NBSE Class 11

The following are removed from the NBSE 2026-27 course and are **not taught here**:

- Full chapters deleted: Principle of Mathematical Induction; Linear Inequations (two variables); **Arithmetic Progression**; Some Special Series; **Trigonometric Equations**; Solution of Triangles; Mathematical Reasoning.
- Partly deleted (the deleted part is omitted below): power set; practical problems on union and intersection of two sets; polar form of a complex number; square roots of a complex number; general and middle terms of the binomial expansion; relation between AM and GM; collinearity of three points, normal form, family of lines, shifting of origin; section formulae in 3-D; coefficient of variation; comparison of distributions with the same mean; probability introduction and random experiment.

> ⚠️ Unverified — The syllabus lists "general equation of a line (Ex. 20G)" and "quadratic equations (Ex. 5E)" as deleted *exercises*. It is unclear whether the underlying concept is out of scope or only those exercise sets. These notes include the minimum needed for dependent topics (distance of a point from a line, real-coefficient quadratics) and mark it where used.

> Note for JEE aspirants: Arithmetic Progression and Trigonometric Equations are examinable nationally even though NBSE has deleted them. Study them from NCERT separately.

---

## Unit 1 — Sets and Functions (23 marks)

### 1.1 Sets and their representations

**Definition.** A **set** is a well-defined collection of distinct objects, called **elements** or **members**. "Well-defined" means that for any object we can decide whether it belongs to the set. We write `a ∈ A` for "a belongs to A" and `a ∉ A` for "a does not belong to A".

**Key facts**

1. Sets are named with capital letters; elements are listed inside braces `{ }`.
2. Standard sets: N = natural numbers {1, 2, 3, …}; W = whole numbers {0, 1, 2, …}; Z = integers; Q = rationals; R = reals.
3. Order and repetition do not matter: {1, 2, 3} = {3, 2, 1} = {1, 1, 2, 3}.
4. Two representations:
   - **Roster (tabular) form:** list the elements, e.g. A = {2, 4, 6, 8}.
   - **Set-builder form:** state the property, e.g. A = {x : x is an even natural number, x < 10}.
5. "The collection of the five best cricketers" is not a set (not well-defined).

**Rules**

- To convert from set-builder to roster, find all values satisfying the property.
- To convert back, find the common property of the listed elements.

**Worked example.** Write A = {x : x ∈ Z, x² ≤ 10} in roster form.
Integers whose square is at most 10: x = 0 gives 0; x = ±1 gives 1; x = ±2 gives 4; x = ±3 gives 9; x = ±4 gives 16 > 10, rejected.
So A = {−3, −2, −1, 0, 1, 2, 3}.

**Common errors**

- Writing a repeated element twice and counting it twice. {1, 1, 2} has two elements, not three.
- Treating {x : x is a tall boy} as a set. "Tall" is vague.

> **🧠 Mnemonic — number-system chain**
> **N W Z Q R**
> N — Natural
> W — Whole
> Z — Zahlen (integers)
> Q — Quotient (rationals)
> R — Real
> *Why it sticks:* each set sits inside the next, "Nine Wise Zebras Quietly Run" — read left to right, every set is a subset of the one after it.

### 1.2 Types of sets and subsets

**Definition.** A set A is a **subset** of B, written A ⊆ B, if every element of A is also in B. A is a **proper subset** (A ⊂ B) if A ⊆ B and A ≠ B.

**Key facts**

1. **Empty (null) set** ∅ or { }: no elements. It is a subset of every set.
2. **Singleton set:** exactly one element.
3. **Finite set:** the elements can be counted and the count ends. **Infinite set:** otherwise.
4. **Equal sets:** A = B if A ⊆ B and B ⊆ A.
5. **Equivalent sets:** same number of elements, n(A) = n(B).
6. **Universal set** U: the set that contains all the sets under discussion.
7. A set with n elements has 2ⁿ subsets and 2ⁿ − 1 proper subsets. (The word *power set* and its notation are deleted in NBSE; the count of subsets is still used.)
8. **Intervals** on the real line: open (a, b) = {x : a < x < b}; closed [a, b] = {x : a ≤ x ≤ b}; half-open [a, b) and (a, b].

**Rules**

- ∅ ≠ {∅}: the first has no element, the second has one element (namely ∅).
- Number of subsets of size r from n elements = nCr.

**Worked example.** List all subsets of A = {1, 2, 3} and verify the count.
Size 0: ∅ (1 subset)
Size 1: {1}, {2}, {3} (3 subsets)
Size 2: {1, 2}, {1, 3}, {2, 3} (3 subsets)
Size 3: {1, 2, 3} (1 subset)
Total = 1 + 3 + 3 + 1 = 8 = 2³ ✓. Proper subsets = 8 − 1 = 7.

**Common errors**

- Writing 2ⁿ proper subsets. Proper excludes A itself, so 2ⁿ − 1.
- Confusing ∈ and ⊆: 1 ∈ {1, 2} but {1} ⊆ {1, 2}.

> **🧠 Mnemonic — subset count**
> **"Each element: IN or OUT"**
> I — In the subset
> O — Out of the subset
> *Why it sticks:* every element has two choices, so n elements give 2 × 2 × … × 2 = 2ⁿ subsets.

### 1.3 Venn diagrams and operations on sets

**Definition.** A **Venn diagram** shows sets as regions (usually circles) inside a rectangle that stands for U. The four operations:

- **Union** A ∪ B = {x : x ∈ A or x ∈ B}
- **Intersection** A ∩ B = {x : x ∈ A and x ∈ B}
- **Difference** A − B = {x : x ∈ A and x ∉ B}
- **Complement** A′ = U − A = {x : x ∈ U, x ∉ A}

**Key facts**

1. A and B are **disjoint** if A ∩ B = ∅.
2. Commutative: A ∪ B = B ∪ A; A ∩ B = B ∩ A.
3. Associative: (A ∪ B) ∪ C = A ∪ (B ∪ C).
4. Distributive: A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C); A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C).
5. **De Morgan's laws:** (A ∪ B)′ = A′ ∩ B′ and (A ∩ B)′ = A′ ∪ B′.
6. Complement laws: A ∪ A′ = U; A ∩ A′ = ∅; (A′)′ = A.
7. Count formula (basic): n(A ∪ B) = n(A) + n(B) − n(A ∩ B). The word-problem sets ("practical problems on union and intersection of two sets") are deleted in NBSE, but the formula itself is the standard identity.

**Worked example.** U = {1, 2, …, 10}, A = {1, 2, 3, 4, 5}, B = {4, 5, 6, 7}. Verify (A ∪ B)′ = A′ ∩ B′.
A ∪ B = {1, 2, 3, 4, 5, 6, 7}, so (A ∪ B)′ = {8, 9, 10}.
A′ = {6, 7, 8, 9, 10}; B′ = {1, 2, 3, 8, 9, 10}.
A′ ∩ B′ = {8, 9, 10}. Both sides equal ✓.
Also A − B = {1, 2, 3} and n(A ∪ B) = 5 + 4 − 2 = 7 ✓.

**Common errors**

- Using A − B and B − A as if equal. They are different unless A = B.
- Forgetting to flip the sign in De Morgan: the complement turns ∪ into ∩ and ∩ into ∪.

> **🧠 Mnemonic — De Morgan's laws**
> **"Break the bar, change the sign"**
> B — Break the bar (complement) over the bracket
> C — Change ∪ to ∩ (or ∩ to ∪)
> S — Same complement on each piece
> *Why it sticks:* the bar breaks into two pieces and the sign switches like a flipped coin.

### 1.4 Relations

**Definition.** The **Cartesian product** A × B = {(a, b) : a ∈ A, b ∈ B} is the set of ordered pairs. A **relation** R from A to B is any subset of A × B. If (a, b) ∈ R we write a R b; b is the **image** of a; a is the **pre-image** of b.

**Key facts**

1. (a, b) ≠ (b, a) unless a = b: order matters in an ordered pair.
2. n(A × B) = n(A) × n(B). Number of relations from A to B = 2^(n(A)·n(B)).
3. **Domain** = set of all first elements; **range** = set of all second elements; **codomain** = B.
4. A × B ≠ B × A in general; A × ∅ = ∅.
5. A relation can be shown as a set of pairs, a table, or an arrow diagram.

**Worked example.** A = {1, 2}, B = {3, 4, 5}. Let R = {(a, b) : b = a + 2, a ∈ A, b ∈ B}.
A × B has 2 × 3 = 6 pairs: (1,3), (1,4), (1,5), (2,3), (2,4), (2,5).
Check b = a + 2: for a = 1, b = 3 ✓; for a = 2, b = 4 ✓.
R = {(1, 3), (2, 4)}. Domain = {1, 2}; range = {3, 4}; codomain = {3, 4, 5}.
Number of relations from A to B = 2⁶ = 64.

**Common errors**

- Calling the range the codomain. Range ⊆ codomain; they may differ (here range {3,4}, codomain {3,4,5}).
- Writing (3, 1) for the pair with a = 1, b = 3.

### 1.5 Functions

**Definition.** A **function** f from A to B is a relation in which every element of A has **exactly one** image in B. Written f : A → B, y = f(x).

**Key facts**

1. Vertical-line test: a graph is a function if every vertical line cuts it at most once.
2. **Domain** = all permitted inputs; **range** = all actual outputs.
3. Types: **constant** f(x) = c; **identity** f(x) = x; **modulus** f(x) = |x|; **signum**; **greatest integer** f(x) = [x] (largest integer ≤ x).
4. Real-valued functions: sum, difference, product and quotient (f/g defined where g(x) ≠ 0).
5. Domain restrictions: no division by zero; no square root of a negative number (in reals).
6. |x| = x if x ≥ 0 and −x if x < 0; the range of |x| is [0, ∞).

**Rules**

- (f + g)(x) = f(x) + g(x); (fg)(x) = f(x)·g(x); (f/g)(x) = f(x)/g(x), g(x) ≠ 0.

**Worked example.** Find the domain and range of f(x) = √(x − 2).
Need x − 2 ≥ 0, so x ≥ 2. Domain = [2, ∞).
When x = 2, f = 0; as x grows, f grows without bound. Range = [0, ∞).
Evaluate f(11) = √9 = 3; f(2) = 0; f(6) = √4 = 2.

Second example: f(x) = [x] at x = −1.5. Largest integer ≤ −1.5 is −2, so f(−1.5) = −2.

**Common errors**

- Saying [−1.5] = −1. The greatest integer function rounds *down*.
- A relation like {(1,2), (1,3)} is not a function (1 has two images).

> **🧠 Mnemonic — domain restrictions**
> **"No Zero below, No Negative inside"**
> Z — Zero denominator not allowed
> N — Negative inside an even root not allowed
> L — Log argument must be positive (for later classes)
> *Why it sticks:* "bottom can't be zero, root can't be negative" — check those two before writing a domain.

### 1.6 Trigonometric functions — angles, degree and radian measure

**Definition.** An **angle** is the amount of rotation of a ray about its starting point. Positive angles rotate anticlockwise; negative angles clockwise. One **degree** is 1/360 of a full rotation. One **radian** is the angle subtended at the centre of a circle by an arc whose length equals the radius.

**Key facts**

1. 1 rotation = 360° = 2π radians, so 180° = π radians.
2. 1 radian = 180°/π ≈ 57°17′45″; 1° = π/180 radian ≈ 0.01745 rad.
3. 1° = 60′ (minutes); 1′ = 60″ (seconds).
4. Arc length **l = rθ**, where θ is in radians and r is the radius.
5. The angle in radians = arc length ÷ radius = l/r (a pure ratio, so no unit is strictly needed).

**Rules**

- Degrees → radians: multiply by π/180.
- Radians → degrees: multiply by 180/π.

| Degrees | 30° | 45° | 60° | 90° | 180° | 270° | 360° |
|---|---|---|---|---|---|---|---|
| Radians | π/6 | π/4 | π/3 | π/2 | π | 3π/2 | 2π |

**Worked example.** (a) Convert 75° to radians. 75 × π/180 = 5π/12.
(b) Convert 7π/6 to degrees. (7π/6) × (180/π) = 7 × 30 = 210°.
(c) A wheel of radius 21 cm turns through 60°. Arc length: θ = 60 × π/180 = π/3. l = rθ = 21 × π/3 = 7π = 7 × 22/7 = 22 cm.

**Common errors**

- Using l = rθ with θ in degrees. θ must be in radians.
- Writing 180° = 2π. It is 360° = 2π.

> **🧠 Mnemonic — conversion direction**
> **"π over 180 to go to radians"**
> D — Degree × π/180 → Radian ("D to R, put π on top")
> R — Radian × 180/π → Degree
> *Why it sticks:* radians carry π; so when you want π in the answer, put π in the numerator.

### 1.7 Trigonometric ratios, signs and standard angles

**Definition.** For a point P(x, y) on a circle of radius r at angle θ from the positive x-axis, sin θ = y/r, cos θ = x/r, tan θ = y/x (x ≠ 0). Their reciprocals: cosec θ = r/y, sec θ = r/x, cot θ = x/y. In a right triangle: sin = opposite/hypotenuse, cos = adjacent/hypotenuse, tan = opposite/adjacent.

**Key facts**

1. **Signs by quadrant:** I — all positive; II — only sin (and cosec) positive; III — only tan (and cot) positive; IV — only cos (and sec) positive.
2. Ranges: −1 ≤ sin θ ≤ 1; −1 ≤ cos θ ≤ 1; tan θ takes every real value.
3. Periodicity: sin and cos have period 2π; tan has period π.
4. Even/odd: cos(−θ) = cos θ (even); sin(−θ) = −sin θ and tan(−θ) = −tan θ (odd).
5. Standard values:

| θ | 0° | 30° | 45° | 60° | 90° |
|---|---|---|---|---|---|
| sin | 0 | 1/2 | 1/√2 | √3/2 | 1 |
| cos | 1 | √3/2 | 1/√2 | 1/2 | 0 |
| tan | 0 | 1/√3 | 1 | √3 | not defined |

6. **Reduction:** sin(π − θ) = sin θ; cos(π − θ) = −cos θ; sin(π + θ) = −sin θ; tan(π + θ) = tan θ; sin(π/2 − θ) = cos θ; cos(π/2 − θ) = sin θ.

**Rules**

- To reduce an angle such as 180° ± θ or 360° ± θ, the function name stays the same; for 90° ± θ or 270° ± θ it changes (sin ↔ cos, tan ↔ cot). The sign is that of the original function in the quadrant where the angle lies.

**Worked example.** Find sin 150°, cos 225° and tan 300°.
- 150° is in quadrant II, 150° = 180° − 30°. sin is positive in II. sin 150° = sin 30° = 1/2.
- 225° = 180° + 45°, quadrant III, where cos is negative. cos 225° = −cos 45° = −1/√2.
- 300° = 360° − 60°, quadrant IV, where tan is negative. tan 300° = −tan 60° = −√3.

Second example: if sin θ = 3/5 and θ is in quadrant II, find cos θ and tan θ.
cos²θ = 1 − sin²θ = 1 − 9/25 = 16/25, so |cos θ| = 4/5. In quadrant II, cos is negative: cos θ = −4/5.
tan θ = sin θ / cos θ = (3/5)/(−4/5) = −3/4.

**Common errors**

- Dropping the sign. Always decide the quadrant first.
- Saying tan 90° = 0. It is undefined (cos 90° = 0 in the denominator).
- Mixing up the sin and cos columns in the table.

> **🧠 Mnemonic — ratios in a right triangle**
> **SOH-CAH-TOA**
> SOH — Sin = Opposite / Hypotenuse
> CAH — Cos = Adjacent / Hypotenuse
> TOA — Tan = Opposite / Adjacent
> *Why it sticks:* a single chant gives all three ratios; say it as "so-kah-toa".

> **🧠 Mnemonic — signs in the four quadrants**
> **ASTC — "All Silver Tea Cups"**
> A — All ratios positive (quadrant I)
> S — Sin (and cosec) positive (quadrant II)
> T — Tan (and cot) positive (quadrant III)
> C — Cos (and sec) positive (quadrant IV)
> *Why it sticks:* go anticlockwise from quadrant I, spelling A-S-T-C around the axes.

> **🧠 Mnemonic — standard sine values**
> **"√0, √1, √2, √3, √4 over 2"**
> 0° — √0/2 = 0
> 30° — √1/2 = 1/2
> 45° — √2/2 = 1/√2
> 60° — √3/2
> 90° — √4/2 = 1
> *Why it sticks:* the numbers under the root simply count 0 to 4. For cosine, read the list backwards.

### 1.8 Trigonometric identities and compound angles

**Definition.** A trigonometric **identity** is an equation true for every value of the angle where both sides are defined. **Compound angles** are sums or differences A ± B.

**Key facts / formulas**

1. sin²θ + cos²θ = 1; 1 + tan²θ = sec²θ; 1 + cot²θ = cosec²θ.
2. sin(A + B) = sin A cos B + cos A sin B
3. sin(A − B) = sin A cos B − cos A sin B
4. cos(A + B) = cos A cos B − sin A sin B
5. cos(A − B) = cos A cos B + sin A sin B
6. tan(A + B) = (tan A + tan B) / (1 − tan A tan B); tan(A − B) = (tan A − tan B) / (1 + tan A tan B)
7. Conditions: the tan formulas need A, B, A ± B not odd multiples of π/2.

**Worked example.** Find sin 75° and cos 15°.
sin 75° = sin(45° + 30°) = sin 45° cos 30° + cos 45° sin 30°
= (1/√2)(√3/2) + (1/√2)(1/2) = (√3 + 1)/(2√2).
Rationalise: (√3 + 1)√2 / 4 = (√6 + √2)/4 ≈ (2.449 + 1.414)/4 = 0.9659.
cos 15° = cos(45° − 30°) = cos 45° cos 30° + sin 45° sin 30° = (√3 + 1)/(2√2) = same value, as expected since cos 15° = sin 75°.

Second example: prove (1 − cos 2x)/(sin 2x) = tan x. Using cos 2x = 1 − 2sin²x and sin 2x = 2 sin x cos x: numerator 2 sin²x, so ratio = 2 sin²x / (2 sin x cos x) = sin x / cos x = tan x ✓.

**Common errors**

- Writing sin(A + B) = sin A + sin B. This is false: test A = B = 90°, giving sin 180° = 0 but sin 90° + sin 90° = 2.
- Using the same sign in cos(A + B): the middle sign flips for cosine.

> **🧠 Mnemonic — sign pattern in sum and difference**
> **"Sin keeps, Cos flips"**
> S — Sin(A ± B): middle sign stays the same as in A ± B
> C — Cos(A ± B): middle sign flips to the opposite
> *Why it sticks:* sin is "same", cos is "contrary" — S for same, C for change.

> **🧠 Mnemonic — expansion pattern**
> **"Sin cos, cos sin; cos cos, sin sin"**
> sin(A ± B) = sin·cos ± cos·sin
> cos(A ± B) = cos·cos ∓ sin·sin
> *Why it sticks:* the chant mirrors the order of the terms exactly as they are written.

### 1.9 Multiple angles, sub-multiple angles and transformation formulae

**Definition.** **Multiple angles** are 2A, 3A, … in terms of A; **sub-multiple angles** are A/2, A/3, … Transformation formulae convert sums of ratios into products and vice versa.

**Key facts / formulas**

1. sin 2A = 2 sin A cos A = 2 tan A / (1 + tan²A)
2. cos 2A = cos²A − sin²A = 2cos²A − 1 = 1 − 2sin²A = (1 − tan²A)/(1 + tan²A)
3. tan 2A = 2 tan A / (1 − tan²A)
4. sin 3A = 3 sin A − 4 sin³A; cos 3A = 4 cos³A − 3 cos A; tan 3A = (3 tan A − tan³A)/(1 − 3tan²A)
5. Half-angle: 2sin²A = 1 − cos 2A; 2cos²A = 1 + cos 2A.
6. Product to sum: 2 sin A cos B = sin(A + B) + sin(A − B); 2 cos A sin B = sin(A + B) − sin(A − B); 2 cos A cos B = cos(A + B) + cos(A − B); 2 sin A sin B = cos(A − B) − cos(A + B).
7. Sum to product: sin C + sin D = 2 sin((C+D)/2) cos((C−D)/2); sin C − sin D = 2 cos((C+D)/2) sin((C−D)/2); cos C + cos D = 2 cos((C+D)/2) cos((C−D)/2); cos C − cos D = −2 sin((C+D)/2) sin((C−D)/2).

**Worked example.** (a) If sin x = 3/5 with x acute, find sin 2x and cos 2x.
cos x = 4/5. sin 2x = 2 × (3/5) × (4/5) = 24/25. cos 2x = 1 − 2(9/25) = 1 − 18/25 = 7/25. Check: (24/25)² + (7/25)² = (576 + 49)/625 = 1 ✓.
(b) Evaluate sin 75° + sin 15°. = 2 sin 45° cos 30° = 2 × (1/√2) × (√3/2) = √3/√2 = √6/2 ≈ 1.2247. Direct check: 0.9659 + 0.2588 = 1.2247 ✓.

**Common errors**

- Writing sin 2A = 2 sin A. Correct: 2 sin A cos A.
- Writing cos C − cos D without the leading minus sign.

> **🧠 Mnemonic — cos 2A has three forms**
> **"C-S-two-C-one-one-two-S"**
> cos²A − sin²A
> 2cos²A − 1
> 1 − 2sin²A
> *Why it sticks:* "cos-squared first, then 2cos less one, one less 2sin" — the three forms in the order of increasing sin.

---

## Unit 2 — Algebra (27 marks)

### 2.1 Complex numbers — definition and algebra

**Definition.** A **complex number** is a number z = a + ib where a, b are real and i = √(−1), so i² = −1. a is the **real part** Re(z); b is the **imaginary part** Im(z).

**Key facts**

1. Equality: a + ib = c + id if and only if a = c and b = d.
2. Addition: (a + ib) + (c + id) = (a + c) + i(b + d).
3. Multiplication: (a + ib)(c + id) = (ac − bd) + i(ad + bc).
4. Division: multiply numerator and denominator by the conjugate of the denominator.
5. Powers of i repeat with period 4: i¹ = i, i² = −1, i³ = −i, i⁴ = 1. For any integer n, iⁿ = i^(n mod 4).
6. Every real number is complex (b = 0); there is no order relation (< or >) for complex numbers.
7. Properties of addition and multiplication: closure, commutative, associative, distributive, additive identity 0, multiplicative identity 1, additive inverse −z, multiplicative inverse 1/z (z ≠ 0).

**Worked example.** (a) Simplify (3 + 2i)(1 − 4i).
= 3·1 + 3(−4i) + 2i·1 + 2i(−4i) = 3 − 12i + 2i − 8i² = 3 − 10i + 8 = 11 − 10i.
(b) Express (2 + 3i)/(1 − i) in the form a + ib.
Multiply by (1 + i)/(1 + i): numerator (2 + 3i)(1 + i) = 2 + 2i + 3i + 3i² = 2 + 5i − 3 = −1 + 5i. Denominator (1 − i)(1 + i) = 1 − i² = 2. Result = −1/2 + (5/2)i.
(c) Find i²⁰²⁶. 2026 ÷ 4 leaves remainder 2 (4 × 506 = 2024). So i²⁰²⁶ = i² = −1.

**Common errors**

- Writing i² = 1. It is −1.
- Writing √(−2)·√(−3) = √6. Correct: (i√2)(i√3) = i²√6 = −√6.

> **🧠 Mnemonic — powers of i**
> **"i, −1, −i, 1"**
> i¹ = i
> i² = −1
> i³ = −i
> i⁴ = 1
> *Why it sticks:* the cycle is like a clock with four stops; reduce the power modulo 4 to land on the stop.

### 2.2 Complex numbers — conjugate, modulus and the Argand plane

**Definition.** The **conjugate** of z = a + ib is z̄ = a − ib. The **modulus** is |z| = √(a² + b²), the distance of the point (a, b) from the origin. The **Argand plane** plots z = a + ib as the point (a, b); the x-axis is the real axis, the y-axis the imaginary axis. (Polar form is deleted in NBSE and is not taught here.)

**Key facts**

1. z · z̄ = a² + b² = |z|².
2. z + z̄ = 2a (real); z − z̄ = 2ib (purely imaginary).
3. z = z̄ if and only if z is real.
4. |z₁z₂| = |z₁||z₂|; |z₁/z₂| = |z₁|/|z₂|; the conjugate of z₁z₂ is z̄₁ z̄₂.
5. The multiplicative inverse of z is z̄/|z|².

**Worked example.** Let z = 3 − 4i.
|z| = √(9 + 16) = √25 = 5. z̄ = 3 + 4i. z · z̄ = (3 − 4i)(3 + 4i) = 9 + 16 = 25 = |z|² ✓.
1/z = z̄/|z|² = (3 + 4i)/25 = 3/25 + (4/25)i.
Check: (3 − 4i)(3 + 4i)/25 = 1 ✓.

**Common errors**

- Taking |z| = a + b, or √(a² − b²). There is no i inside the square root: |z| = √(a² + b²).
- Conjugating the real part. Only the sign of the imaginary part changes.

> **🧠 Mnemonic — conjugate and modulus**
> **"Flip the i-sign; square, add, root"**
> F — Flip the sign of the imaginary part for the conjugate
> S — Square both parts
> A — Add them
> R — Root the sum for the modulus
> *Why it sticks:* the modulus is Pythagoras on the Argand plane.

### 2.3 Quadratic equations

**Definition.** A **quadratic equation** is ax² + bx + c = 0 with a ≠ 0. Its solutions are called **roots**.

> ⚠️ Unverified — The syllabus deletes "quadratic equations (Ex. 5E)" from the complex-number chapter. These notes teach only the standard formula and the discriminant, which are needed for coordinate geometry and calculus; complex roots are shown only as the result of a negative discriminant.

**Key facts**

1. **Quadratic formula:** x = (−b ± √(b² − 4ac)) / 2a.
2. **Discriminant** D = b² − 4ac.
3. D > 0: two distinct real roots. D = 0: two equal real roots. D < 0: two complex conjugate roots (no real roots).
4. Sum of roots α + β = −b/a; product αβ = c/a.
5. A quadratic with roots α, β is x² − (α + β)x + αβ = 0.
6. Complex roots of a real-coefficient quadratic come in conjugate pairs.

**Worked example.** (a) Solve 2x² − 7x + 3 = 0. D = 49 − 24 = 25. x = (7 ± 5)/4 = 3 or 1/2. Check sum: 3 + 1/2 = 7/2 = −b/a ✓. Product: 3/2 = c/a ✓.
(b) Solve x² + 2x + 5 = 0. D = 4 − 20 = −16. √D = 4i. x = (−2 ± 4i)/2 = −1 ± 2i.
(c) Form a quadratic with roots 4 and −1: sum 3, product −4, so x² − 3x − 4 = 0.

**Common errors**

- Forgetting the ± and giving only one root.
- Using −b/a for the *product*; sum is −b/a, product is c/a.

> **🧠 Mnemonic — nature of roots**
> **"D positive, zero, negative: Two, One, None"**
> P — D > 0: two real roots
> Z — D = 0: one repeated real root
> N — D < 0: no real roots (a conjugate pair of complex roots)
> *Why it sticks:* the count of real roots falls 2, 1, 0 as D falls.

### 2.4 Fundamental principle of counting and factorial

**Definition.** **Multiplication principle:** if one task can be done in m ways and, after it, a second task in n ways, the two together can be done in m × n ways. **Addition principle:** if two tasks cannot happen together, one *or* the other can be done in m + n ways. **n factorial** n! = n(n − 1)(n − 2)…3·2·1.

**Key facts**

1. 0! = 1 (by convention); 1! = 1.
2. n! = n × (n − 1)!
3. 5! = 120; 6! = 720; 7! = 5040.
4. "AND" means multiply; "OR" (exclusive choices) means add.

**Worked example.** How many 3-digit numbers can be formed from digits 1 to 5 (a) with repetition (b) without repetition?
(a) Each of three places has 5 choices: 5 × 5 × 5 = 125.
(b) Hundreds 5 choices; tens 4; units 3: 5 × 4 × 3 = 60.
Evaluate 8!/(6!·2!) = (8 × 7 × 6!)/(6! × 2) = 56/2 = 28.

**Common errors**

- Adding where the tasks are done together (use multiplication).
- Setting 0! = 0.

> **🧠 Mnemonic — which principle**
> **"AND multiplies, OR adds"**
> A — AND (both steps) → multiply
> O — OR (either) → add
> *Why it sticks:* AND builds up (times); OR is a choice of one (plus).

### 2.5 Permutations

**Definition.** A **permutation** is an arrangement of objects in a definite order. ⁿPᵣ is the number of arrangements of r objects chosen from n distinct objects.

**Key facts / formulas**

1. ⁿPᵣ = n! / (n − r)!, with 0 ≤ r ≤ n. ⁿPₙ = n!. ⁿP₁ = n. ⁿP₀ = 1.
2. With repetition allowed: nʳ arrangements.
3. When p objects are alike of one kind, q alike of another: n! / (p! q!).
4. **Circular arrangement** of n distinct objects: (n − 1)!.
5. Conditions such as "two particular items together" — tie them into one block and multiply by the internal arrangements.

**Worked example.** (a) Arrangements of the letters of MATHEMATICS. 11 letters: M twice, A twice, T twice, others H, E, I, C, S once. Number = 11!/(2!·2!·2!) = 39916800/8 = 4989600.
(b) In how many ways can 5 people sit in a row if two particular people must sit together? Treat the pair as one block: 4 units → 4! = 24. The pair can swap in 2! = 2 ways. Total 24 × 2 = 48.
(c) ⁸P₃ = 8 × 7 × 6 = 336.

**Common errors**

- Using permutations when order does not matter.
- Forgetting to multiply by the internal arrangements of a block.

> **🧠 Mnemonic — permutation vs combination**
> **"Permutation = Position"**
> P — Position matters (arrangement, lock code, queue)
> C — Choice only (committee, team, hand of cards)
> *Why it sticks:* P and P go together: Permutation, Position.

### 2.6 Combinations

**Definition.** A **combination** is a selection in which order does not matter. ⁿCᵣ is the number of ways of choosing r objects from n distinct objects.

**Key facts / formulas**

1. ⁿCᵣ = n! / (r!(n − r)!) = ⁿPᵣ / r!.
2. ⁿCᵣ = ⁿCₙ₋ᵣ. ⁿC₀ = ⁿCₙ = 1.
3. ⁿCᵣ + ⁿCᵣ₋₁ = ⁿ⁺¹Cᵣ (Pascal).
4. If ⁿCₐ = ⁿC_b then a = b or a + b = n.
5. Total selections of any number of items from n: 2ⁿ − 1 (at least one).

**Worked example.** (a) Choose a committee of 3 from 5 men and 4 women with exactly 1 woman: 4C1 × 5C2 = 4 × 10 = 40.
(b) At least one woman: total 9C3 = 84 minus all men 5C3 = 10 → 74.
(c) Find n if ⁿC₂ = 45: n(n − 1)/2 = 45 → n(n − 1) = 90 = 10 × 9 → n = 10.
(d) 10C7 = 10C3 = (10 × 9 × 8)/(3 × 2 × 1) = 120.

**Common errors**

- Using ⁿPᵣ in place of ⁿCᵣ.
- Forgetting the complement method for "at least one" problems.

> **🧠 Mnemonic — "at least" counting**
> **"At least one = All minus None"**
> A — All possible selections
> M — Minus
> N — None of the required kind
> *Why it sticks:* counting the single bad case is much shorter than counting every good case.

### 2.7 Binomial theorem for positive integral index

**Definition.** The **binomial theorem** gives the expansion of (a + b)ⁿ for a positive integer n:
(a + b)ⁿ = ⁿC₀ aⁿ + ⁿC₁ aⁿ⁻¹b + ⁿC₂ aⁿ⁻²b² + … + ⁿCₙ bⁿ.
(The general term and middle term are deleted in NBSE; only the expansion and Pascal's triangle are required.)

**Key facts**

1. There are **n + 1** terms.
2. The power of a falls from n to 0; the power of b rises from 0 to n; the sum of powers in each term is n.
3. The coefficients ⁿC₀, ⁿC₁, …, ⁿCₙ are symmetric.
4. Sum of coefficients: put a = b = 1, giving 2ⁿ.
5. (a − b)ⁿ has alternating signs.
6. **Pascal's triangle** rows: 1; 1 1; 1 2 1; 1 3 3 1; 1 4 6 4 1; 1 5 10 10 5 1; each entry is the sum of the two above.

**Worked example.** (a) Expand (x + 2)⁴.
= x⁴ + 4x³(2) + 6x²(4) + 4x(8) + 16 = x⁴ + 8x³ + 24x² + 32x + 16.
Check at x = 1: 3⁴ = 81; 1 + 8 + 24 + 32 + 16 = 81 ✓.
(b) Compute 101³ = (100 + 1)³ = 10⁶ + 3·10⁴ + 3·10² + 1 = 1000000 + 30000 + 300 + 1 = 1030301.
(c) (2x − 3)³ = 8x³ − 3·4x²·3 + 3·2x·9 − 27 = 8x³ − 36x² + 54x − 27.

**Common errors**

- Forgetting to raise the coefficient: (2x)² = 4x², not 2x².
- Dropping the negative sign in (a − b)ⁿ: signs alternate + − + −.

> **🧠 Mnemonic — Pascal's triangle**
> **"Each is the sum of the two above"**
> E — Edge entries are 1
> S — Sum of the two numbers directly above gives the entry
> *Why it sticks:* row 4 is 1 4 6 4 1 because 1+3 = 4 and 3+3 = 6; read the row as coefficients of (a + b)⁴.

### 2.8 Geometric progression

**Definition.** A **geometric progression (G.P.)** is a sequence in which each term, after the first, is obtained by multiplying the previous term by a constant **common ratio r**. (A.P. and special series are deleted in NBSE; the relation between A.M. and G.M. is also deleted.)

**Key facts / formulas**

1. Terms: a, ar, ar², ar³, … where a = first term.
2. nth term: **Tₙ = a rⁿ⁻¹**.
3. Sum of first n terms: Sₙ = a(rⁿ − 1)/(r − 1) for r > 1; Sₙ = a(1 − rⁿ)/(1 − r) for r < 1; Sₙ = na if r = 1.
4. Sum to infinity (|r| < 1): S∞ = a/(1 − r).
5. **Geometric mean** of two positive numbers a and b: G = √(ab).
6. Three numbers in G.P.: a/r, a, ar. If a, b, c are in G.P., then b² = ac.
7. r = T₂/T₁ = T₃/T₂ (any term over the previous one).

**Worked example.** (a) Find the 8th term and sum of the first 8 terms of 3, 6, 12, …
a = 3, r = 2. T₈ = 3 × 2⁷ = 3 × 128 = 384. S₈ = 3(2⁸ − 1)/(2 − 1) = 3 × 255 = 765.
(b) Sum to infinity of 8, 4, 2, 1, …: a = 8, r = 1/2. S∞ = 8/(1 − 1/2) = 16.
(c) Insert the G.M. between 4 and 9: √36 = 6; the sequence 4, 6, 9 has r = 3/2 each step ✓.

**Common errors**

- Using r = T₂ − T₁ (that is the common *difference*, which belongs to an A.P.).
- Applying S∞ when |r| ≥ 1 — the sum does not exist.

> **🧠 Mnemonic — G.P. formulas**
> **"a r to the n minus one"**
> T — Term: a·rⁿ⁻¹ (power is one less than the term number)
> S — Sum: a(rⁿ − 1)/(r − 1)
> I — Infinity: a/(1 − r), only if |r| < 1
> *Why it sticks:* first term has power 0, second has 1: always one behind n.

---

## Unit 3 — Coordinate Geometry (12 marks)

### 3.1 Straight lines — slope and forms of the equation

**Definition.** The **slope** (gradient) of a line is m = tan θ, where θ is the angle the line makes with the positive x-axis measured anticlockwise. Through two points (x₁, y₁), (x₂, y₂): m = (y₂ − y₁)/(x₂ − x₁).

**Key facts**

1. Horizontal line: m = 0 (y = k). Vertical line: slope undefined (x = h).
2. Parallel lines have equal slopes m₁ = m₂.
3. Perpendicular lines satisfy m₁ m₂ = −1.
4. **Forms of equation:**
   - Slope-intercept: y = mx + c (c = y-intercept).
   - Point-slope: y − y₁ = m(x − x₁).
   - Two-point: y − y₁ = [(y₂ − y₁)/(x₂ − x₁)](x − x₁).
   - Intercept: x/a + y/b = 1 (a, b are the x- and y-intercepts).
5. Angle between lines with slopes m₁, m₂: tan θ = |(m₁ − m₂)/(1 + m₁ m₂)|.
6. Distance of the point (x₁, y₁) from the line Ax + By + C = 0: d = |Ax₁ + By₁ + C| / √(A² + B²).
7. Deleted in NBSE: collinearity exercises, normal form, family of lines through an intersection, shifting of origin, general-equation exercises. Use the forms above.

> ⚠️ Unverified — The syllabus deletes the general-equation exercises (Ex. 20G). The point-to-line distance formula is shown in general form because it is standard; confirm with your teacher whether it is examined.

**Worked example.** (a) Line through (2, 3) and (6, 11). m = (11 − 3)/(6 − 2) = 8/4 = 2. Equation: y − 3 = 2(x − 2) → y = 2x − 1.
(b) Line with x-intercept 3 and y-intercept −4: x/3 + y/(−4) = 1 → 4x − 3y = 12.
(c) Angle between y = x and y = 3x: tan θ = |(1 − 3)/(1 + 3)| = 2/4 = 0.5 → θ = tan⁻¹(0.5) ≈ 26.57°.
(d) Distance of (1, 2) from 3x + 4y − 10 = 0: |3 + 8 − 10|/√(9 + 16) = 1/5 = 0.2.

**Common errors**

- Using (x₂ − x₁)/(y₂ − y₁) for slope (inverts it).
- Using m₁m₂ = 1 for perpendicular lines; the product is −1.

> **🧠 Mnemonic — slope**
> **"Rise over run"**
> R — Rise: change in y
> R — Run: change in x
> *Why it sticks:* a hill's steepness is how high you climb for each step forward.

### 3.2 Circles

**Definition.** A **circle** is the set of all points in a plane at a fixed distance (the **radius**) from a fixed point (the **centre**).

**Key facts / formulas**

1. Centre (h, k), radius r: **(x − h)² + (y − k)² = r²**.
2. Centre at origin: x² + y² = r².
3. General form: x² + y² + 2gx + 2fy + c = 0, centre (−g, −f), radius √(g² + f² − c) (requires g² + f² − c > 0).
4. A diameter with end points (x₁, y₁), (x₂, y₂): (x − x₁)(x − x₂) + (y − y₁)(y − y₂) = 0.
5. Distance formula between points: d = √((x₂ − x₁)² + (y₂ − y₁)²). Section formula (internal, ratio m : n): ((mx₂ + nx₁)/(m + n), (my₂ + ny₁)/(m + n)). Mid-point: ((x₁ + x₂)/2, (y₁ + y₂)/2).

**Worked example.** (a) Equation of the circle with centre (2, −3), radius 5: (x − 2)² + (y + 3)² = 25, i.e. x² + y² − 4x + 6y − 12 = 0.
(b) Find centre and radius of x² + y² − 6x + 4y − 12 = 0. 2g = −6 → g = −3; 2f = 4 → f = 2; centre = (3, −2). r = √(9 + 4 + 12) = √25 = 5.
(c) Circle with diameter ends (1, 2) and (5, 6): centre = (3, 4); radius = ½ × √(16 + 16) = ½ × 4√2 = 2√2. Equation: (x − 3)² + (y − 4)² = 8.

**Common errors**

- Using centre (g, f) instead of (−g, −f).
- Forgetting to square the radius in the standard equation.

> **🧠 Mnemonic — circle from the general form**
> **"Centre: minus half; radius: root of the excess"**
> M — Minus half the coefficient of x and of y give the centre
> R — Root of (g² + f² − c) gives the radius
> *Why it sticks:* completing the square always subtracts half the coefficient.

### 3.3 Conic sections — parabola, ellipse and hyperbola

**Definition.** A **conic section** is the curve cut by a plane on a double right circular cone. In terms of a fixed point (**focus**), fixed line (**directrix**) and constant ratio **eccentricity e** (distance to focus ÷ distance to directrix): parabola e = 1; ellipse e < 1; hyperbola e > 1; circle e = 0.

**Key facts / standard forms (axes along coordinates)**

| Curve | Equation | Key data |
|---|---|---|
| Parabola | y² = 4ax | focus (a, 0); directrix x = −a; latus rectum length 4a |
| Ellipse | x²/a² + y²/b² = 1 (a > b) | foci (±ae, 0); b² = a²(1 − e²); length of major axis 2a, minor axis 2b; latus rectum 2b²/a |
| Hyperbola | x²/a² − y²/b² = 1 | foci (±ae, 0); b² = a²(e² − 1); transverse axis 2a, conjugate axis 2b; latus rectum 2b²/a |

Other parabolas: y² = −4ax (opens left); x² = 4ay (opens up); x² = −4ay (opens down).

**Worked example.** (a) Parabola y² = 12x: 4a = 12 → a = 3. Focus (3, 0); directrix x = −3; latus rectum 12.
(b) Ellipse x²/25 + y²/16 = 1: a² = 25, b² = 16. e² = 1 − 16/25 = 9/25, e = 3/5. Foci (±ae, 0) = (±3, 0). Major axis 10, minor axis 8. Latus rectum 2b²/a = 32/5 = 6.4.
(c) Hyperbola x²/9 − y²/16 = 1: a = 3, b = 4. e² = 1 + 16/9 = 25/9, e = 5/3. Foci (±5, 0).

**Common errors**

- Mixing up the relations: ellipse b² = a²(1 − e²), hyperbola b² = a²(e² − 1).
- Taking a as the larger denominator for a hyperbola. In a hyperbola a² is the term under the positive x² (not necessarily the larger).

> **🧠 Mnemonic — eccentricity**
> **"Parabola is exactly one; ellipse is less; hyperbola goes over"**
> P — Parabola: e = 1
> E — Ellipse: e < 1
> H — Hyperbola: e > 1
> *Why it sticks:* the order P-E-H marks 1, below 1, above 1 (circle sits at 0).

### 3.4 Introduction to three-dimensional geometry

**Definition.** In space, a point is located by three numbers (x, y, z) measured along three mutually perpendicular axes OX, OY, OZ meeting at the origin O. The three **coordinate planes** XY, YZ, ZX divide space into **eight octants**.

**Key facts / formulas**

1. Distance from origin: OP = √(x² + y² + z²).
2. Distance between P(x₁, y₁, z₁) and Q(x₂, y₂, z₂): PQ = √((x₂ − x₁)² + (y₂ − y₁)² + (z₂ − z₁)²).
3. On the XY-plane z = 0; on the YZ-plane x = 0; on the ZX-plane y = 0. The x-axis points are (x, 0, 0).
4. Section formulae in 3-D are deleted in NBSE.
5. Mid-point of PQ: ((x₁ + x₂)/2, (y₁ + y₂)/2, (z₁ + z₂)/2) (mid-point is the simplest special case and used with distance).

> ⚠️ Unverified — The syllabus deletes "section formulae (Ex. 26C)". Whether the mid-point formula in 3-D is also out of scope is not stated; it is included as a safe minimum.

**Worked example.** (a) Distance between P(1, 2, 3) and Q(4, 6, 15). Differences: 3, 4, 12. d = √(9 + 16 + 144) = √169 = 13.
(b) Distance of (2, −3, 6) from the origin: √(4 + 9 + 36) = √49 = 7.
(c) Which octant is (−2, 3, −1) in? Signs (−, +, −): the octant with x < 0, y > 0, z < 0.

**Common errors**

- Forgetting the z-term in the distance formula.
- Writing z = 0 for a point on the x-axis; on the x-axis both y = 0 and z = 0.

> **🧠 Mnemonic — which coordinate is zero**
> **"The plane's missing letter is zero"**
> X — YZ-plane has x = 0
> Y — ZX-plane has y = 0
> Z — XY-plane has z = 0
> *Why it sticks:* the plane named by two letters sets the third (absent) letter to zero.

---

## Unit 4 — Calculus (6 marks)

### 4.1 Limits

**Definition.** The **limit** of f(x) as x approaches a is L, written lim(x→a) f(x) = L, if f(x) gets as close to L as we like when x is taken sufficiently close to a (x ≠ a). The **left-hand limit** (x→a⁻) and **right-hand limit** (x→a⁺) must both exist and be equal for the limit to exist.

**Key facts / rules**

1. lim(x→a) [f(x) ± g(x)] = lim f ± lim g; product and quotient (denominator limit ≠ 0) work the same way; a constant k comes out.
2. If direct substitution gives 0/0, factorise or rationalise to cancel the zero factor.
3. Standard limits:
   - lim(x→a) (xⁿ − aⁿ)/(x − a) = n aⁿ⁻¹
   - lim(x→0) sin x / x = 1 (x in radians)
   - lim(x→0) (1 − cos x)/x = 0
   - lim(x→0) tan x / x = 1
4. A polynomial's limit at a is its value at a.

**Worked example.** (a) lim(x→2) (x² − 4)/(x − 2): direct substitution gives 0/0. Factorise: (x − 2)(x + 2)/(x − 2) = x + 2 → 4.
(b) lim(x→3) (x³ − 27)/(x − 3) = 3 × 3² = 27. (Check: factor (x − 3)(x² + 3x + 9) gives 9 + 9 + 9 = 27 ✓.)
(c) lim(x→0) sin 5x / 2x = (5/2) × lim sin 5x/(5x) = 5/2 × 1 = 5/2.
(d) lim(x→0) (√(1 + x) − 1)/x: multiply by (√(1 + x) + 1): numerator becomes x, so limit = 1/(√1 + 1) = 1/2.

**Common errors**

- Treating 0/0 as 0 or as undefined with no further work.
- Using lim sin x / x = 1 with x in degrees. It needs radians.

> **🧠 Mnemonic — dealing with 0/0**
> **"Factor, Rationalise, Standard"**
> F — Factorise and cancel
> R — Rationalise square roots
> S — Use a Standard limit (sin x/x, (xⁿ − aⁿ)/(x − a))
> *Why it sticks:* try the three tools in that order and one of them breaks the 0/0.

### 4.2 Derivatives

**Definition.** The **derivative** of f at x is f′(x) = lim(h→0) [f(x + h) − f(x)] / h (first principle), the instantaneous rate of change; it is the slope of the tangent to y = f(x) at x. Written dy/dx.

**Key facts / rules**

1. d/dx (c) = 0; d/dx (xⁿ) = n xⁿ⁻¹.
2. d/dx (sin x) = cos x; d/dx (cos x) = −sin x; d/dx (tan x) = sec²x.
3. Sum rule: (u ± v)′ = u′ ± v′. Constant multiple: (ku)′ = k u′.
4. **Product rule:** (uv)′ = u′v + uv′.
5. **Quotient rule:** (u/v)′ = (u′v − uv′) / v², v ≠ 0.
6. Derivative at a point gives the slope of the tangent there.

**Worked example.** (a) From first principles, f(x) = x²: [(x + h)² − x²]/h = (2xh + h²)/h = 2x + h → 2x as h → 0.
(b) y = 3x⁴ − 5x² + 7: dy/dx = 12x³ − 10x.
(c) y = x² sin x: u = x², v = sin x; y′ = 2x sin x + x² cos x.
(d) y = x/(x + 1): u = x, v = x + 1; y′ = (1·(x+1) − x·1)/(x+1)² = 1/(x + 1)².
(e) Slope of tangent to y = x³ at x = 2: 3x² = 12.

**Common errors**

- Applying (uv)′ = u′v′. Correct: u′v + uv′.
- Reversing the numerator of the quotient rule: it is u′v − uv′, not uv′ − u′v.
- Forgetting the minus sign in the derivative of cos x.

> **🧠 Mnemonic — quotient rule**
> **"Low d-high minus high d-low, over low squared"**
> L — Low (denominator) times derivative of High (numerator)
> H — minus High times derivative of Low
> S — all over Low squared
> *Why it sticks:* a classic chant; the minus is always "high d-low" second.

> **🧠 Mnemonic — product rule**
> **"First d-second plus second d-first"**
> F — first function times derivative of the second
> S — plus second function times derivative of the first
> *Why it sticks:* each factor takes its turn being differentiated.

---

## Unit 5 — Statistics and Probability (12 marks)

### 5.1 Measures of dispersion — range and mean deviation

**Definition.** **Dispersion** is the scatter of observations about a central value. The **range** = largest value − smallest value. The **mean deviation (M.D.)** about a point a is the mean of the absolute deviations |xᵢ − a| from a; a is usually the mean x̄ or the median.

**Key facts / formulas**

1. Range = Max − Min.
2. Ungrouped data: M.D.(a) = Σ|xᵢ − a| / n.
3. Discrete frequency data: M.D.(a) = Σ fᵢ|xᵢ − a| / Σ fᵢ.
4. Mean x̄ = Σ xᵢ / n (ungrouped) or Σ fᵢxᵢ / Σ fᵢ (grouped).
5. Mean deviation is least when measured about the median.
6. Use absolute values; signed deviations about the mean always sum to zero.

**Worked example.** Find the mean deviation about the mean for 3, 6, 6, 7, 8, 11, 15, 16.
n = 8; Σx = 72; x̄ = 9.
|x − 9|: 6, 3, 3, 2, 1, 2, 6, 7 → sum = 30.
M.D. = 30/8 = 3.75.
Range = 16 − 3 = 13.

**Common errors**

- Not taking absolute values, which yields 0 about the mean.
- Dividing by the number of distinct values rather than Σf.

> **🧠 Mnemonic — steps for mean deviation**
> **"Mean, Minus, Mod, Mean"**
> M — find the Mean of the data
> M — Minus it from every value
> M — take the Modulus (absolute value)
> M — find the Mean of those
> *Why it sticks:* the name itself is the recipe: mean of the moduli of deviations from the mean.

### 5.2 Variance and standard deviation

**Definition.** The **variance** σ² is the mean of the squared deviations from the mean; the **standard deviation (S.D.)** σ is its positive square root. (Coefficient of variation and comparison of distributions with the same mean are deleted in NBSE.)

**Key facts / formulas**

1. Ungrouped: σ² = Σ(xᵢ − x̄)² / n = (Σxᵢ²/n) − x̄².
2. Discrete frequency: σ² = Σ fᵢ(xᵢ − x̄)² / N = (Σ fᵢxᵢ²/N) − x̄², where N = Σ fᵢ.
3. Step-deviation method: with d = (x − A)/h, σ = h × √[ (Σ f d²/N) − (Σ f d/N)² ].
4. Adding a constant to every observation leaves the variance unchanged; multiplying every observation by k multiplies σ by |k| and σ² by k².
5. Variance of the first n natural numbers is (n² − 1)/12 (standard result).

**Worked example.** Find the variance and S.D. of 2, 4, 6, 8, 10.
n = 5; x̄ = 30/5 = 6.
Squared deviations: (2−6)² = 16; (4−6)² = 4; 0; 4; 16. Sum = 40.
σ² = 40/5 = 8; σ = √8 = 2√2 ≈ 2.83.
Check with the shortcut: Σx² = 4 + 16 + 36 + 64 + 100 = 220; 220/5 − 36 = 44 − 36 = 8 ✓.

Second example (frequency data): x = 2, 4, 6 with f = 1, 2, 1. N = 4; Σfx = 2 + 8 + 6 = 16; x̄ = 4. Σfx² = 4 + 32 + 36 = 72. σ² = 72/4 − 16 = 18 − 16 = 2; σ = √2 ≈ 1.414.

**Common errors**

- Forgetting to subtract x̄² in the shortcut formula.
- Giving the variance as the S.D. (forgetting the square root).

> **🧠 Mnemonic — variance shortcut**
> **"Mean of squares minus square of mean"**
> M — Mean of the squares: Σx²/n
> S — minus the Square of the mean: x̄²
> *Why it sticks:* the order of the words is the order of the symbols; variance can never be negative.

### 5.3 Probability — events and the axiomatic approach

**Definition.** The **sample space** S is the set of all possible outcomes of an experiment; an **event** is a subset of S. The **probability** of an event E is P(E) = n(E)/n(S) when all outcomes are equally likely. (The introduction and "random experiment" definitions are deleted in NBSE; the working rules below are what is examined.)

**Key facts**

1. 0 ≤ P(E) ≤ 1; P(S) = 1; P(∅) = 0.
2. Types: **simple (elementary)** event — one outcome; **compound** event — several; **certain** (E = S) and **impossible** (E = ∅); **mutually exclusive** (E ∩ F = ∅); **exhaustive** (their union is S); **complementary** event E′ or "not E".
3. P(E′) = 1 − P(E).
4. Sum of probabilities of all elementary events is 1.
5. Common sample sizes: coin tossed n times: 2ⁿ outcomes; die thrown n times: 6ⁿ; pack of cards: 52 (4 suits × 13).

**Worked example.** Two fair coins are tossed. S = {HH, HT, TH, TT}, n(S) = 4.
P(two heads) = 1/4. P(at least one head) = 3/4 (HH, HT, TH). P(no head) = 1 − 3/4 = 1/4 ✓.
A single die: P(prime) — primes 2, 3, 5 → 3/6 = 1/2.

**Common errors**

- Listing HT and TH as the same outcome for two distinct coins.
- Quoting a probability larger than 1 or negative — a sure check of an error.

> **🧠 Mnemonic — probability facts**
> **"Zero to One, Sure is One, Never is Zero"**
> Z — Zero: impossible event
> S — Sure: certain event has probability 1
> N — Never: impossible event has probability 0
> *Why it sticks:* the whole scale fits between 0 and 1; anything outside means a mistake.

### 5.4 Probability — addition theorem

**Definition.** The **addition theorem** gives the probability that at least one of two events occurs: P(A ∪ B) = P(A) + P(B) − P(A ∩ B).

**Key facts**

1. If A and B are mutually exclusive, P(A ∩ B) = 0 and P(A ∪ B) = P(A) + P(B).
2. P(not A and not B) = 1 − P(A ∪ B).
3. P(A − B) = P(A) − P(A ∩ B) (A but not B).
4. For three events: P(A ∪ B ∪ C) = ΣP − ΣP(pairs) + P(A ∩ B ∩ C).

**Worked example.** From a pack of 52 cards one card is drawn. Find P(king or heart).
P(king) = 4/52; P(heart) = 13/52; P(king of hearts) = 1/52.
P(king or heart) = 4/52 + 13/52 − 1/52 = 16/52 = 4/13.

Second: P(A) = 0.4, P(B) = 0.5, P(A ∩ B) = 0.2. P(A ∪ B) = 0.4 + 0.5 − 0.2 = 0.7. P(neither) = 1 − 0.7 = 0.3. P(A only) = 0.4 − 0.2 = 0.2.

**Common errors**

- Dropping the −P(A ∩ B) term for events that overlap, which double-counts.
- Assuming "or" means mutually exclusive.

> **🧠 Mnemonic — addition theorem**
> **"Add both, take off the overlap"**
> A — Add P(A) and P(B)
> T — Take away the overlap P(A ∩ B)
> *Why it sticks:* the common part of two Venn circles was counted twice, so remove it once.

---

## Exam strategy for the 80-mark paper

- Weighting: Algebra 27 and Sets and Functions 23 together make 50 of 80 marks; secure these two units first.
- Check every trig answer against ASTC and every limit against a direct-substitution test.
- Show formula, substitution and units/sign at each step; marks are given per step.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | number-system chain | N W Z Q R | Natural, Whole, Zahlen (integers), Quotient (rationals), Real; each set inside the next |
| 2 | number of subsets | Each element: IN or OUT | two choices per element, so 2ⁿ subsets |
| 3 | De Morgan's laws | Break the bar, change the sign | complement over a bracket splits; ∪ becomes ∩ and vice versa |
| 4 | domain restrictions | No Zero below, No Negative inside | denominator ≠ 0; even-root argument ≥ 0 |
| 5 | degree–radian conversion | π over 180 to go to radians | D to R multiply by π/180; R to D multiply by 180/π |
| 6 | right-triangle ratios | SOH-CAH-TOA | Sin = O/H; Cos = A/H; Tan = O/A |
| 7 | signs by quadrant | ASTC — All Silver Tea Cups | All (I), Sin (II), Tan (III), Cos (IV) positive |
| 8 | standard sine values | √0, √1, √2, √3, √4 over 2 | sin 0°, 30°, 45°, 60°, 90° = 0, 1/2, 1/√2, √3/2, 1 |
| 9 | sign in sin/cos of A ± B | Sin keeps, Cos flips | sine keeps the middle sign, cosine reverses it |
| 10 | compound-angle layout | Sin cos, cos sin; cos cos, sin sin | order of products in sin(A ± B) and cos(A ± B) |
| 11 | forms of cos 2A | C-S-two-C-one-one-two-S | cos²−sin²; 2cos²−1; 1−2sin² |
| 12 | powers of i | i, −1, −i, 1 | i¹, i², i³, i⁴; period 4 |
| 13 | conjugate and modulus | Flip the i-sign; square, add, root | conjugate flips imaginary sign; modulus = √(a² + b²) |
| 14 | nature of roots | D positive, zero, negative: Two, One, None | D>0 two real roots; D=0 one repeated; D<0 none real |
| 15 | counting principle | AND multiplies, OR adds | both steps multiply; either step adds |
| 16 | permutation vs combination | Permutation = Position | order matters for P, not for C |
| 17 | "at least one" counting | At least one = All minus None | total minus the case with none |
| 18 | Pascal's triangle | Each is the sum of the two above | edges are 1; interior entry = sum of two above |
| 19 | G.P. formulas | a r to the n minus one | Tₙ = arⁿ⁻¹; Sₙ = a(rⁿ−1)/(r−1); S∞ = a/(1−r) |
| 20 | slope | Rise over run | change in y over change in x |
| 21 | circle from general form | Centre: minus half; radius: root of the excess | centre (−g, −f); r = √(g²+f²−c) |
| 22 | eccentricity | Parabola is exactly one; ellipse is less; hyperbola goes over | e = 1; e < 1; e > 1 |
| 23 | coordinate planes in 3-D | The plane's missing letter is zero | XY: z=0; YZ: x=0; ZX: y=0 |
| 24 | evaluating 0/0 limits | Factor, Rationalise, Standard | factorise, rationalise, standard limit |
| 25 | quotient rule | Low d-high minus high d-low, over low squared | (u′v − uv′)/v² |
| 26 | product rule | First d-second plus second d-first | (uv)′ = uv′ + vu′ |
| 27 | mean deviation steps | Mean, Minus, Mod, Mean | mean, subtract, absolute value, mean |
| 28 | variance shortcut | Mean of squares minus square of mean | σ² = Σx²/n − x̄² |
| 29 | probability scale | Zero to One, Sure is One, Never is Zero | 0 ≤ P ≤ 1; certain = 1; impossible = 0 |
| 30 | addition theorem | Add both, take off the overlap | P(A∪B) = P(A) + P(B) − P(A∩B) |

---

## Sources

- Parent syllabus: `../NL_Class-11_Science-PCM.md` §3.3 (Nagaland Board of School Education, NBSE, Rationalised Higher Secondary Syllabus with Reduced/Deleted Contents).
- Prescribed textbook: *Mathematics for Class XI*, Bharati Bhawan, New Delhi. Reference: NCERT, *Mathematics Textbook for Class XI* (content base of the retained chapters).
- Sub-topic divisions follow the standard NCERT/Bharati Bhawan Class XI sequence; see the unverified note near the top.
